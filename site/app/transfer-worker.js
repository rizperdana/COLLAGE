// COLLAGE — transfer codec worker. Handles serialization, compression and
// Web Crypto off the UI thread. Lazily started by transfer.js and terminated
// after each operation.
import { encodeCore, decodeCore, TransferError } from './transfer.js';

self.onmessage = async (event) => {
  const data = event && event.data;
  const id = data && data.id;
  try {
    if (!data || (data.op !== 'encode' && data.op !== 'decode')) {
      throw new TransferError('worker', 'Operasi pemroses kode tidak dikenal.');
    }
    const result = data.op === 'encode' ? await encodeCore(data.payload) : await decodeCore(data.payload);
    self.postMessage({ id, ok: true, result });
  } catch (err) {
    const code = err instanceof TransferError ? err.code : 'invalid';
    self.postMessage({ id, ok: false, code, errorMessage: err && err.message ? err.message : 'Pemrosesan kode gagal.' });
  }
};
