// COLLAGE — passwordless transfer codec.
// Envelope: username-KEY-PAYLOAD, standard RFC 4648 Base64 without padding.
// KEY bytes: version byte 1 + 32 raw AES-GCM key bytes.
// PAYLOAD bytes: codec byte (0 JSON UTF-8, 1 gzip JSON) + 12-byte IV +
// AES-GCM ciphertext including the 128-bit tag.
// The key is carried in the code: it is an opaque authenticated backup, not
// password protection or proof of identity.
import { validateSnapshot, validateUsername, ValidationError } from './validate.js';

export class TransferError extends Error {
  constructor(code, message, cause) {
    super(message);
    this.name = 'TransferError';
    this.code = code;
    if (cause !== undefined) this.cause = cause;
  }
}

const MAX_CODE_CHARS = 24 * 1024 * 1024; // 25,165,824
const MAX_BYTES = 16 * 1024 * 1024; // 16,777,216
const KEY_BYTES = 33;
const IV_BYTES = 12;
const TAG_BYTES = 16;
const B64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const B64_DECODE = new Int16Array(128).fill(-1);
for (let i = 0; i < B64_ALPHABET.length; i++) B64_DECODE[B64_ALPHABET.charCodeAt(i)] = i;

// ---------------------------------------------------------------------------
// Base64 (standard alphabet, no padding)
// ---------------------------------------------------------------------------

export function base64Encode(bytes) {
  const len = bytes.length;
  let out = '';
  let i = 0;
  while (i + 2 < len) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
    out += B64_ALPHABET[(n >> 18) & 63] + B64_ALPHABET[(n >> 12) & 63] + B64_ALPHABET[(n >> 6) & 63] + B64_ALPHABET[n & 63];
    i += 3;
  }
  if (i < len) {
    const b0 = bytes[i];
    if (i + 1 < len) {
      const b1 = bytes[i + 1];
      out += B64_ALPHABET[b0 >> 2] + B64_ALPHABET[((b0 & 3) << 4) | (b1 >> 4)] + B64_ALPHABET[(b1 & 15) << 2];
    } else {
      out += B64_ALPHABET[b0 >> 2] + B64_ALPHABET[(b0 & 3) << 4];
    }
  }
  return out;
}

// Preflight decoded byte length without allocating the decoded buffer.
export function preflightBase64Length(segment) {
  if (typeof segment !== 'string') throw new TransferError('invalid', 'Segmen kode tidak valid.');
  const n = segment.length;
  if (n === 0) throw new TransferError('invalid', 'Segmen kode kosong.');
  if (n % 4 === 1) throw new TransferError('invalid', 'Panjang segmen Base64 tidak valid.');
  for (let i = 0; i < n; i++) {
    const code = segment.charCodeAt(i);
    if (code > 127 || B64_DECODE[code] === -1) {
      throw new TransferError('invalid', 'Kode berisi karakter di luar Base64 standar (tanpa padding).');
    }
  }
  const tail = n % 4;
  const decodedLength = 3 * Math.floor(n / 4) + (tail === 2 ? 1 : tail === 3 ? 2 : 0);
  if (decodedLength > MAX_BYTES) {
    throw new TransferError('oversize', 'Kode terlalu besar (melebihi 16 MiB data). Riwayat tidak dipotong otomatis.');
  }
  return decodedLength;
}

export function base64Decode(segment, expectedLength) {
  const declared = preflightBase64Length(segment);
  if (expectedLength !== undefined && declared !== expectedLength) {
    throw new TransferError('invalid', 'Panjang data kode tidak sesuai.');
  }
  const n = segment.length;
  const out = new Uint8Array(declared);
  let oi = 0;
  let i = 0;
  while (i + 3 < n) {
    const n0 = B64_DECODE[segment.charCodeAt(i)];
    const n1 = B64_DECODE[segment.charCodeAt(i + 1)];
    const n2 = B64_DECODE[segment.charCodeAt(i + 2)];
    const n3 = B64_DECODE[segment.charCodeAt(i + 3)];
    const triple = (n0 << 18) | (n1 << 12) | (n2 << 6) | n3;
    out[oi++] = (triple >> 16) & 255;
    out[oi++] = (triple >> 8) & 255;
    out[oi++] = triple & 255;
    i += 4;
  }
  const tail = n % 4;
  if (tail === 2) {
    const n0 = B64_DECODE[segment.charCodeAt(i)];
    const n1 = B64_DECODE[segment.charCodeAt(i + 1)];
    out[oi++] = (n0 << 2) | (n1 >> 4);
  } else if (tail === 3) {
    const n0 = B64_DECODE[segment.charCodeAt(i)];
    const n1 = B64_DECODE[segment.charCodeAt(i + 1)];
    const n2 = B64_DECODE[segment.charCodeAt(i + 2)];
    out[oi++] = (n0 << 2) | (n1 >> 4);
    out[oi++] = ((n1 & 15) << 4) | (n2 >> 2);
  }
  if (oi !== declared) throw new TransferError('invalid', 'Dekode Base64 tidak lengkap.');
  return out;
}

// ---------------------------------------------------------------------------
// Bytes helpers
// ---------------------------------------------------------------------------

function bytesEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function utf8(text) {
  return new TextEncoder().encode(text);
}

function fromUtf8(bytes) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch (cause) {
    throw new TransferError('invalid', 'Isi kode bukan teks UTF-8 yang valid.', cause);
  }
}

function aadFor(username, codec) {
  return utf8(`COLLAGE:transfer:v1:${username}:${codec}`);
}

function subtleCrypto() {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (!c || !c.subtle || typeof c.getRandomValues !== 'function') return null;
  return c;
}

// ---------------------------------------------------------------------------
// Gzip helpers (native Compression Streams)
// ---------------------------------------------------------------------------

async function gzipBytes(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  const stream = new CompressionStream('gzip');
  const writer = stream.writable.getWriter();
  const writeAll = (async () => {
    await writer.write(bytes);
    await writer.close();
  })();
  const chunks = [];
  let total = 0;
  const reader = stream.readable.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      try { await reader.cancel(); } catch (_) {}
      throw new TransferError('oversize', 'Data terkompresi melebihi batas 16 MiB.');
    }
    chunks.push(value);
  }
  await writeAll;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

async function gunzipBytes(bytes) {
  if (typeof DecompressionStream === 'undefined') {
    throw new TransferError('codec', 'Kode ini memakai kompresi gzip yang tidak didukung peramban ini.');
  }
  const stream = new DecompressionStream('gzip');
  const writer = stream.writable.getWriter();
  const writeAll = (async () => {
    try {
      await writer.write(bytes);
      await writer.close();
    } catch (_) {
      // A malformed gzip stream surfaces through the reader below.
    }
  })();
  const chunks = [];
  let total = 0;
  const reader = stream.readable.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        try { await reader.cancel(); } catch (_) {}
        throw new TransferError('oversize', 'Isi kode setelah dekompresi melebihi 16 MiB.');
      }
      chunks.push(value);
    }
  } catch (err) {
    if (err instanceof TransferError) throw err;
    throw new TransferError('invalid', 'Isi kode tidak dapat didekompresi.', err);
  }
  try { await writeAll; } catch (_) {}
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Core encode/decode (shared by main thread and worker)
// ---------------------------------------------------------------------------

export async function encodeCore(snapshot) {
  let validated;
  try {
    validated = validateSnapshot(snapshot);
  } catch (err) {
    if (err instanceof ValidationError) throw new TransferError('invalid', err.message, err);
    throw err;
  }
  const c = subtleCrypto();
  if (!c) throw new TransferError('crypto', 'Web Crypto tidak tersedia; kode transfer tidak dapat dibuat tanpa enkripsi yang aman.');
  let snapshotObject;
  try {
    snapshotObject = JSON.parse(JSON.stringify(validated));
  } catch (err) {
    throw new TransferError('invalid', 'Progres tidak dapat diserialisasi.', err);
  }
  const username = snapshotObject.profile.username;
  validateUsername(username);
  const jsonBytes = utf8(JSON.stringify(snapshotObject));
  if (jsonBytes.byteLength > MAX_BYTES) {
    throw new TransferError('oversize', 'Progres melebihi 16 MiB. Riwayat tidak dipotong otomatis.');
  }

  let codec = 0;
  let body = jsonBytes;
  const gz = await gzipBytes(jsonBytes).catch((err) => {
    if (err instanceof TransferError) throw err;
    return null;
  });
  if (gz) {
    codec = 1;
    body = gz;
  }

  let key;
  try {
    key = await c.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  } catch (err) {
    throw new TransferError('crypto', 'Gagal membuat kunci enkripsi.', err);
  }
  let rawKey;
  try {
    rawKey = new Uint8Array(await c.subtle.exportKey('raw', key));
  } catch (err) {
    throw new TransferError('crypto', 'Gagal mengekspor kunci enkripsi.', err);
  }
  if (rawKey.byteLength !== 32) throw new TransferError('crypto', 'Kunci enkripsi tidak valid.');
  const iv = new Uint8Array(IV_BYTES);
  c.getRandomValues(iv);
  let ciphertext;
  try {
    ciphertext = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aadFor(username, codec), tagLength: 128 }, key, body));
  } catch (err) {
    throw new TransferError('crypto', 'Gagal mengenkripsi progres.', err);
  }
  const payload = new Uint8Array(1 + IV_BYTES + ciphertext.byteLength);
  payload[0] = codec;
  payload.set(iv, 1);
  payload.set(ciphertext, 1 + IV_BYTES);
  const keyBytes = new Uint8Array(KEY_BYTES);
  keyBytes[0] = 1;
  keyBytes.set(rawKey, 1);
  const code = `${username}-${base64Encode(keyBytes)}-${base64Encode(payload)}`;
  if (code.length > MAX_CODE_CHARS) {
    throw new TransferError('oversize', 'Kode transfer melebihi 24 MiB karakter. Riwayat tidak dipotong otomatis.');
  }
  return code;
}

export async function decodeCore(code) {
  if (typeof code !== 'string') throw new TransferError('invalid', 'Kode transfer harus berupa teks.');
  const trimmed = code.trim();
  if (trimmed.length === 0) throw new TransferError('invalid', 'Kode transfer kosong.');
  if (trimmed.length > MAX_CODE_CHARS) {
    throw new TransferError('oversize', 'Kode transfer melebihi 24 MiB karakter.');
  }
  const parts = trimmed.split('-');
  if (parts.length !== 3 || parts.some((p) => p.length === 0)) {
    throw new TransferError('invalid', 'Kode transfer harus berbentuk username-KEY-PAYLOAD.');
  }
  const [username, keySegment, payloadSegment] = parts;
  try {
    validateUsername(username);
  } catch (err) {
    throw new TransferError('invalid', 'Username di dalam kode tidak valid.', err);
  }
  const keyLength = preflightBase64Length(keySegment);
  if (keyLength !== KEY_BYTES) throw new TransferError('invalid', 'Panjang kunci pada kode tidak valid.');
  const payloadLength = preflightBase64Length(payloadSegment);
  if (payloadLength < 1 + IV_BYTES + TAG_BYTES) {
    throw new TransferError('invalid', 'Isi kode terlalu pendek.');
  }
  const keyBytes = base64Decode(keySegment, KEY_BYTES);
  if (keyBytes[0] !== 1) throw new TransferError('version', 'Versi kode transfer tidak didukung.');
  const payload = base64Decode(payloadSegment, payloadLength);
  const codec = payload[0];
  if (codec !== 0 && codec !== 1) throw new TransferError('codec', 'Codec kode transfer tidak dikenal.');
  const iv = payload.subarray(1, 1 + IV_BYTES);
  const ciphertext = payload.subarray(1 + IV_BYTES);
  if (ciphertext.byteLength < TAG_BYTES) throw new TransferError('invalid', 'Isi kode terlalu pendek.');
  const c = subtleCrypto();
  if (!c) throw new TransferError('crypto', 'Web Crypto tidak tersedia; kode transfer tidak dapat dibuka tanpa enkripsi yang aman.');
  let plain;
  try {
    const key = await c.subtle.importKey('raw', keyBytes.subarray(1), 'AES-GCM', false, ['decrypt']);
    plain = new Uint8Array(await c.subtle.decrypt(
      { name: 'AES-GCM', iv, additionalData: aadFor(username, codec), tagLength: 128 },
      key,
      ciphertext
    ));
  } catch (err) {
    throw new TransferError('auth', 'Kode transfer rusak, diubah, atau kuncinya tidak cocok.', err);
  }
  if (plain.byteLength > MAX_BYTES) throw new TransferError('oversize', 'Isi kode melebihi 16 MiB.');
  let jsonBytes = plain;
  if (codec === 1) {
    jsonBytes = await gunzipBytes(plain);
    if (jsonBytes.byteLength > MAX_BYTES) throw new TransferError('oversize', 'Isi kode setelah dekompresi melebihi 16 MiB.');
  }
  let snapshot;
  try {
    snapshot = JSON.parse(fromUtf8(jsonBytes));
  } catch (err) {
    if (err instanceof TransferError) throw err;
    throw new TransferError('invalid', 'Isi kode bukan JSON yang valid.', err);
  }
  try {
    validateSnapshot(snapshot);
  } catch (err) {
    if (err instanceof ValidationError) throw new TransferError('invalid', 'Data di dalam kode tidak valid: ' + err.message, err);
    throw err;
  }
  if (snapshot.profile.username !== username) {
    throw new TransferError('invalid', 'Username pada kode dan isi progres tidak cocok.');
  }
  return snapshot;
}

// ---------------------------------------------------------------------------
// Worker plumbing (lazy; terminated after each operation)
// ---------------------------------------------------------------------------

const WORKER_TIMEOUT_MS = 120000;

function canUseWorker() {
  return typeof Worker !== 'undefined' && typeof import.meta !== 'undefined' && import.meta.url;
}

async function runInWorker(op, payload) {
  if (!canUseWorker()) return { unavailable: true };
  let worker;
  try {
    worker = new Worker(new URL('./transfer-worker.js', import.meta.url), { type: 'module' });
  } catch (_) {
    return { unavailable: true };
  }
  try {
    const result = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new TransferError('worker', 'Pemrosesan kode melewati batas waktu.')), WORKER_TIMEOUT_MS);
      worker.onmessage = (event) => {
        clearTimeout(timer);
        const data = event && event.data;
        if (!data || data.id !== 1) {
          reject(new TransferError('worker', 'Balasan pemroses kode tidak dikenal.'));
          return;
        }
        if (data.ok) resolve(data.result);
        else reject(new TransferError(data.code || 'worker', (data.error && data.errorMessage) || 'Pemrosesan kode gagal.'));
      };
      worker.onerror = () => {
        clearTimeout(timer);
        reject(new TransferError('worker', 'Pemroses kode gagal dijalankan.'));
      };
      try {
        worker.postMessage({ id: 1, op, payload });
      } catch (err) {
        clearTimeout(timer);
        reject(new TransferError('worker', 'Gagal mengirim data ke pemroses kode.', err));
      }
    });
    return { unavailable: false, result };
  } catch (err) {
    if (err instanceof TransferError && err.code === 'worker') {
      // Worker failure falls back to the bounded main-thread codec.
      return { unavailable: true };
    }
    throw err;
  } finally {
    try { worker.terminate(); } catch (_) {}
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function encodeTransfer(snapshot) {
  const viaWorker = await runInWorker('encode', snapshot);
  if (!viaWorker.unavailable) return viaWorker.result;
  return encodeCore(snapshot);
}

export async function decodeTransfer(code) {
  // Cheap structural checks before spawning a worker.
  if (typeof code !== 'string') throw new TransferError('invalid', 'Kode transfer harus berupa teks.');
  const trimmed = code.trim();
  if (trimmed.length === 0) throw new TransferError('invalid', 'Kode transfer kosong.');
  if (trimmed.length > MAX_CODE_CHARS) throw new TransferError('oversize', 'Kode transfer melebihi 24 MiB karakter.');
  const viaWorker = await runInWorker('decode', trimmed);
  if (!viaWorker.unavailable) return viaWorker.result;
  return decodeCore(trimmed);
}

export const TRANSFER_LIMITS = { MAX_CODE_CHARS, MAX_BYTES, KEY_BYTES, IV_BYTES, TAG_BYTES };
