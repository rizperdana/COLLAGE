// COLLAGE — local progress storage.
// IndexedDB `collage-progress` v1 with a typed recovery journal so unsaved
// state can still be exported, plus an in-memory fallback when IndexedDB is
// unavailable. Success is only reported after a transaction commits.
import {
  ValidationError,
  validateUsername,
  validateSettings,
  validateLessonId,
  validateQuestionId,
  validateSession,
  validateAttempt,
  validateSnapshot
} from './validate.js';

export class StorageError extends Error {
  constructor(code, message, cause) {
    super(message);
    this.name = 'StorageError';
    this.code = code;
    if (cause !== undefined) this.cause = cause;
  }
}

const DB_NAME = 'collage-progress';
const DB_VERSION = 1;
const STORES = ['meta', 'lessons', 'bookmarks', 'attempts', 'session'];
const DEFAULT_USERNAME = 'pelajar';
const DEFAULT_SETTINGS = {
  theme: 'light',
  textSize: 'normal',
  listView: 'cards',
  selectedExamKey: 'id/utbk-snbt',
  countryCode: '',
  language: ''
};

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

let opened = false;
let openPromise = null;
let db = null;
let memoryMode = false;
let unavailableReason = null;

let committed = null; // last known committed snapshot (plain object)
let revision = 0;
let dirtyRevision = 0;
let journal = [];
let frozenCandidate = null;
let opSeq = 0;
let writeChain = Promise.resolve();
let channel = null;
let selfCheckFault = null; // test-only fault injector; active only when globalThis.__COLLAGE_SELF_CHECK__ is true

// Test-only hook used by scripts/self-check.mjs to simulate commit failures
// (quota, ownership) without touching production routes or storage layout.
export function __setSelfCheckFault(fn) {
  selfCheckFault = globalThis.__COLLAGE_SELF_CHECK__ === true && typeof fn === 'function' ? fn : null;
}

function runSelfCheckFault(op) {
  if (!selfCheckFault) return;
  const err = selfCheckFault(op);
  if (err) throw err;
}

const listeners = new Set();

function defaultSnapshot() {
  return {
    app: 'COLLAGE',
    schemaVersion: 1,
    createdAt: Date.now(),
    profile: { username: DEFAULT_USERNAME },
    settings: { ...DEFAULT_SETTINGS },
    lessons: [],
    bookmarks: [],
    attempts: [],
    session: null
  };
}

function cloneSnapshot(snap) {
  if (snap === null) return null;
  // Snapshots contain only JSON-safe data; a JSON round-trip keeps copies honest.
  return JSON.parse(JSON.stringify(snap));
}

function sortRecords(list, key) {
  return list.slice().sort((a, b) => (a[key] || 0) - (b[key] || 0));
}

// ---------------------------------------------------------------------------
// IndexedDB helpers
// ---------------------------------------------------------------------------

function idbRequest(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Transaction failed'));
    tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
  });
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined' || indexedDB === null) {
      reject(new Error('IndexedDB tidak tersedia'));
      return;
    }
    let req;
    try {
      req = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
      reject(err);
      return;
    }
    req.onupgradeneeded = () => {
      const database = req.result;
      if (!database.objectStoreNames.contains('meta')) {
        database.createObjectStore('meta', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('lessons')) {
        database.createObjectStore('lessons', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('bookmarks')) {
        database.createObjectStore('bookmarks', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('attempts')) {
        const store = database.createObjectStore('attempts', { keyPath: 'id' });
        store.createIndex('submittedAt', 'submittedAt', { unique: false });
      }
      if (!database.objectStoreNames.contains('session')) {
        database.createObjectStore('session', { keyPath: 'slot' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Gagal membuka IndexedDB'));
    req.onblocked = () => reject(new Error('IndexedDB terblokir'));
  });
}

async function readFromDb() {
  const tx = db.transaction(STORES, 'readonly');
  const metaStore = tx.objectStore('meta');
  const [metaAll, lessons, bookmarks, attempts, sessionRow] = await Promise.all([
    idbRequest(metaStore.getAll()),
    idbRequest(tx.objectStore('lessons').getAll()),
    idbRequest(tx.objectStore('bookmarks').getAll()),
    idbRequest(tx.objectStore('attempts').getAll()),
    idbRequest(tx.objectStore('session').get('active'))
  ]);
  await txDone(tx);
  const meta = new Map(metaAll.map((row) => [row.id, row]));
  const snapshot = defaultSnapshot();
  const profile = meta.get('profile');
  if (profile && typeof profile.username === 'string') snapshot.profile = { username: profile.username };
  const settings = meta.get('settings');
  if (settings) {
    const merged = { ...DEFAULT_SETTINGS };
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      if (settings[key] !== undefined) merged[key] = settings[key];
    }
    snapshot.settings = merged;
  }
  const rev = meta.get('revision');
  revision = rev && Number.isInteger(rev.value) ? rev.value : 0;
  snapshot.lessons = sortRecords(lessons, 'completedAt');
  snapshot.bookmarks = sortRecords(bookmarks, 'createdAt');
  snapshot.attempts = sortRecords(attempts, 'submittedAt');
  snapshot.session = sessionRow && sessionRow.value ? sessionRow.value : null;
  snapshot.createdAt = Date.now();
  return snapshot;
}

function memorySnapshot() {
  if (!committed) committed = defaultSnapshot();
  return committed;
}

// ---------------------------------------------------------------------------
// Public state helpers
// ---------------------------------------------------------------------------

export function isStorageAvailable() {
  return !memoryMode;
}

export function getStorageStatus() {
  return memoryMode ? { available: false, reason: unavailableReason || 'unavailable' } : { available: true };
}

export function getProgressVersions() {
  return { revision, dirtyRevision };
}

export function onStorageChange(cb) {
  if (typeof cb !== 'function') return () => {};
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function emitChange() {
  for (const cb of Array.from(listeners)) {
    try {
      cb({ revision });
    } catch (_) {
      // listener failures must not break storage writes
    }
  }
}

function broadcast() {
  if (!channel) return;
  try {
    channel.postMessage({ type: 'revision', revision });
  } catch (_) {
    // BroadcastChannel failure is non-fatal; focus refresh covers it
  }
}

if (typeof BroadcastChannel !== 'undefined') {
  try {
    channel = new BroadcastChannel('collage-progress');
    channel.onmessage = (event) => {
      if (event && event.data && event.data.type === 'revision') {
        emitChange();
      }
    };
    if (typeof channel.unref === 'function') channel.unref();
  } catch (_) {
    channel = null;
  }
}

// ---------------------------------------------------------------------------
// Open
// ---------------------------------------------------------------------------

export async function openStore() {
  if (opened) return { idb: db, memory: memoryMode };
  if (openPromise) return openPromise;
  openPromise = (async () => {
    try {
      const database = await openDb();
      db = database;
      memoryMode = false;
      unavailableReason = null;
      committed = await readFromDb();
      validateSnapshot(committed);
    } catch (err) {
      db = null;
      memoryMode = true;
      unavailableReason = err && err.message ? err.message : 'unavailable';
      committed = defaultSnapshot();
      revision = 0;
    }
    opened = true;
    return { idb: db, memory: memoryMode };
  })();
  try {
    return await openPromise;
  } finally {
    openPromise = null;
  }
}

async function ensureOpen() {
  if (!opened) await openStore();
}

// ---------------------------------------------------------------------------
// Journal application (shared by recovery snapshot and memory fallback)
// ---------------------------------------------------------------------------

function applyOpToSnapshot(snapshot, op) {
  const payload = op.payload;
  switch (op.type) {
    case 'lesson': {
      const index = snapshot.lessons.findIndex((row) => row.id === payload.record.id);
      if (payload.complete) {
        if (index === -1) snapshot.lessons.push({ ...payload.record });
        else snapshot.lessons[index] = { ...payload.record };
      } else if (index !== -1) {
        snapshot.lessons.splice(index, 1);
      }
      return snapshot;
    }
    case 'bookmark': {
      const index = snapshot.bookmarks.findIndex((row) => row.id === payload.record.id);
      if (payload.enabled) {
        if (index === -1) snapshot.bookmarks.push({ ...payload.record });
        else snapshot.bookmarks[index] = { ...payload.record };
      } else if (index !== -1) {
        snapshot.bookmarks.splice(index, 1);
      }
      return snapshot;
    }
    case 'profile': {
      snapshot.profile = { username: payload.username };
      return snapshot;
    }
    case 'settings': {
      snapshot.settings = { ...snapshot.settings, ...payload.patch };
      return snapshot;
    }
    case 'session': {
      snapshot.session = payload.session ? cloneSnapshot(payload.session) : null;
      return snapshot;
    }
    case 'finish': {
      const attemptIndex = snapshot.attempts.findIndex((row) => row.id === payload.result.id);
      if (attemptIndex === -1) snapshot.attempts.push(cloneSnapshot(payload.result));
      else snapshot.attempts[attemptIndex] = cloneSnapshot(payload.result);
      if (snapshot.session && snapshot.session.id === payload.result.id) {
        snapshot.session = null;
      }
      return snapshot;
    }
    default:
      throw new StorageError('validation', 'Operasi jurnal tidak dikenal');
  }
}

function snapshotWithPending(base) {
  const out = cloneSnapshot(base) || defaultSnapshot();
  for (const op of journal) applyOpToSnapshot(out, op);
  return out;
}

// ---------------------------------------------------------------------------
// Transaction runner
// ---------------------------------------------------------------------------

function normalizeError(err, fallbackCode) {
  if (err instanceof StorageError) return err;
  if (err instanceof ValidationError) return new StorageError('validation', err.message, err);
  const name = err && err.name ? err.name : '';
  const message = err && err.message ? err.message : 'Penyimpanan gagal';
  if (name === 'QuotaExceededError' || /quota/i.test(message)) {
    return new StorageError('quota', 'Penyimpanan perangkat penuh. Ekspor progres lalu kosongkan ruang.', err);
  }
  return new StorageError(fallbackCode || 'unavailable', message, err);
}

function enqueue(task) {
  const run = writeChain.then(task, task);
  writeChain = run.then(() => undefined, () => undefined);
  return run;
}

// ---------------------------------------------------------------------------
// Journaling + commit pipeline
// ---------------------------------------------------------------------------

function recordOp(type, payload) {
  const op = { opId: ++opSeq, type, payload };
  journal.push(op);
  dirtyRevision += 1;
  return op;
}

function ackOp(op) {
  const index = journal.indexOf(op);
  if (index !== -1) journal.splice(index, 1);
}

function freezePending() {
  if (journal.length === 0) return frozenCandidate;
  const base = committed || defaultSnapshot();
  const candidate = snapshotWithPending(base);
  try {
    frozenCandidate = validateSnapshot(candidate);
  } catch (_) {
    frozenCandidate = candidate;
  }
  journal = [];
  return frozenCandidate;
}

function handleCommitError(op, err) {
  const error = normalizeError(err, 'commit');
  if (error.code === 'ownership' || error.code === 'stale') {
    // The tab lost ownership: never replay these pending operations later.
    frozenCandidate = freezePending();
    return error;
  }
  // Keep the op in the journal so a recovery export still contains it.
  return error;
}

function commitMemoryOp(op) {
  runSelfCheckFault(op);
  const snap = memorySnapshot();
  if (op.type === 'session') {
    const session = op.payload.session;
    const current = snap.session;
    if (session.ownerTabId === null) throw new StorageError('ownership', 'Sesi tidak dimiliki tab ini.');
    if (current) {
      if (current.id !== session.id) throw new StorageError('ownership', 'Sesi lain sedang aktif.');
      if (current.ownerTabId !== null && current.ownerTabId !== session.ownerTabId) throw new StorageError('ownership', 'Sesi sedang dibuka di tab lain.');
      if (session.revision < current.revision) throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
    }
  }
  applyOpToSnapshot(snap, op);
  snap.createdAt = Date.now();
  revision += 1;
  ackOp(op);
  return snap;
}

// Runs a write task for an op. `work(tx)` performs the IDB transaction.
// `after()` applies the op to the committed cache once the transaction commits.
function submitOp(op, work, after) {
  ensureOpenIfNeeded();
  return enqueue(async () => {
    if (memoryMode) {
      try {
        const snap = commitMemoryOp(op);
        emitChange();
        return snap;
      } catch (err) {
        throw handleCommitError(op, err);
      }
    }
    try {
      const tx = db.transaction(STORES, 'readwrite');
      const result = await work(tx);
      await txDone(tx);
      // Committed: acknowledge and update the local committed cache.
      ackOp(op);
      const snap = committed || defaultSnapshot();
      if (after) after(snap, result);
      else applyOpToSnapshot(snap, op);
      snap.createdAt = Date.now();
      emitChange();
      broadcast();
      return result;
    } catch (err) {
      throw handleCommitError(op, err);
    }
  });
}

function ensureOpenIfNeeded() {
  if (!opened) {
    // Kick off open in the background; submitOp's task waits in the queue.
    openStore().catch(() => {});
  }
}

async function withTransaction(fn) {
  await ensureOpen();
  return enqueue(fn);
}

// ---------------------------------------------------------------------------
// Meta helpers inside a transaction
// ---------------------------------------------------------------------------

async function bumpRevision(tx) {
  const metaStore = tx.objectStore('meta');
  const revRow = await idbRequest(metaStore.get('revision'));
  const next = (revRow && Number.isInteger(revRow.value) ? revRow.value : 0) + 1;
  metaStore.put({ id: 'revision', value: next });
  return next;
}

// ---------------------------------------------------------------------------
// Required exports
// ---------------------------------------------------------------------------

export async function readProgressSnapshot() {
  await ensureOpen();
  if (memoryMode) {
    const snap = cloneSnapshot(memorySnapshot());
    snap.createdAt = Date.now();
    return validateSnapshot(snap);
  }
  return enqueue(async () => {
    const snap = await readFromDb();
    validateSnapshot(snap);
    committed = snap;
    return cloneSnapshot(snap);
  });
}

export async function readRecoverySnapshot() {
  await ensureOpen();
  if (memoryMode) {
    const snap = cloneSnapshot(snapshotWithPending(memorySnapshot()));
    snap.createdAt = Date.now();
    return validateSnapshot(snap);
  }
  return enqueue(async () => {
    const base = await readFromDb();
    committed = base;
    const snap = snapshotWithPending(base);
    snap.createdAt = Date.now();
    return validateSnapshot(snap);
  });
}

export async function saveSession(session) {
  validateSession(session);
  const op = recordOp('session', { session: cloneSnapshot(session) });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const sessionStore = tx.objectStore('session');
    const currentRow = await idbRequest(sessionStore.get('active'));
    const current = currentRow && currentRow.value ? currentRow.value : null;
    if (session.ownerTabId === null) {
      throw new StorageError('ownership', 'Sesi tidak dimiliki tab ini.');
    }
    if (current) {
      if (current.id !== session.id) {
        throw new StorageError('ownership', 'Sesi lain sedang aktif.');
      }
      if (current.ownerTabId !== null && current.ownerTabId !== session.ownerTabId) {
        throw new StorageError('ownership', 'Sesi sedang dibuka di tab lain.');
      }
      if (session.revision < current.revision) {
        throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
      }
    }
    sessionStore.put({ slot: 'active', value: cloneSnapshot(session) });
    await bumpRevision(tx);
    return session;
  });
}

export async function finishSession(session, result) {
  validateSession(session);
  validateAttempt(result);
  if (result.id !== session.id) {
    throw new StorageError('validation', 'Hasil tidak cocok dengan sesi.');
  }
  const op = recordOp('finish', { session: cloneSnapshot(session), result: cloneSnapshot(result) });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const attemptsStore = tx.objectStore('attempts');
    const sessionStore = tx.objectStore('session');
    const existing = await idbRequest(attemptsStore.get(result.id));
    const currentRow = await idbRequest(sessionStore.get('active'));
    let changed = false;
    if (!existing) {
      attemptsStore.put(cloneSnapshot(result));
      changed = true;
    }
    if (currentRow && currentRow.value && currentRow.value.id === session.id) {
      sessionStore.delete('active');
      changed = true;
    }
    if (changed) await bumpRevision(tx);
    return { id: result.id, changed };
  });
}

export async function setLessonComplete(id, complete) {
  const info = validateLessonId(id);
  if (typeof complete !== 'boolean') throw new StorageError('validation', 'complete harus boolean.');
  const record = { id, examKey: info.examKey, contentVersion: info.contentVersion, completedAt: Date.now() };
  const op = recordOp('lesson', { complete, record });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const store = tx.objectStore('lessons');
    if (complete) store.put({ ...record });
    else store.delete(id);
    await bumpRevision(tx);
    return record;
  });
}

export async function setBookmark(id, enabled) {
  if (typeof enabled !== 'boolean') throw new StorageError('validation', 'enabled harus boolean.');
  const localId = typeof id === 'string' ? id.split('/').pop() : '';
  let kind;
  let info;
  if (/^(drill|mock)-/.test(localId)) {
    kind = 'question';
    info = validateQuestionId(id);
  } else {
    kind = 'lesson';
    info = validateLessonId(id);
  }
  const record = { id, kind, examKey: info.examKey, contentVersion: info.contentVersion, createdAt: Date.now() };
  const op = recordOp('bookmark', { enabled, record });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const store = tx.objectStore('bookmarks');
    if (enabled) store.put({ ...record });
    else store.delete(id);
    await bumpRevision(tx);
    return record;
  });
}

export async function saveSettings(patch) {
  validateSettings(patch, { partial: true });
  if (Object.keys(patch).length === 0) throw new StorageError('validation', 'Tidak ada pengaturan yang diubah.');
  const op = recordOp('settings', { patch: { ...patch } });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const metaStore = tx.objectStore('meta');
    const current = await idbRequest(metaStore.get('settings'));
    const merged = { ...DEFAULT_SETTINGS };
    if (current) {
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (current[key] !== undefined) merged[key] = current[key];
      }
    }
    for (const key of Object.keys(patch)) merged[key] = patch[key];
    validateSettings(merged);
    metaStore.put({ id: 'settings', ...merged });
    await bumpRevision(tx);
    return merged;
  });
}

export async function saveProfile(profile) {
  if (!profile || typeof profile.username !== 'string') throw new StorageError('validation', 'Nama pengguna wajib diisi.');
  validateUsername(profile.username);
  const op = recordOp('profile', { username: profile.username });
  await ensureOpen();
  return submitOp(op, async (tx) => {
    const metaStore = tx.objectStore('meta');
    metaStore.put({ id: 'profile', username: profile.username });
    await bumpRevision(tx);
    return { username: profile.username };
  });
}

export async function claimSession(attemptId, ownerTabId, expectedRevision) {
  if (typeof attemptId !== 'string' || attemptId.length === 0) throw new StorageError('validation', 'attemptId tidak valid.');
  if (typeof ownerTabId !== 'string' || ownerTabId.length === 0) throw new StorageError('validation', 'ownerTabId tidak valid.');
  if (!Number.isInteger(expectedRevision)) throw new StorageError('validation', 'expectedRevision tidak valid.');
  await ensureOpen();
  if (memoryMode) {
    const snap = memorySnapshot();
    if (!snap.session) throw new StorageError('not-found', 'Sesi tidak ditemukan.');
    if (snap.session.id !== attemptId) throw new StorageError('ownership', 'Sesi tidak cocok.');
    if (snap.session.revision !== expectedRevision) throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
    const next = cloneSnapshot(snap.session);
    next.ownerTabId = ownerTabId;
    next.revision = next.revision + 1;
    snap.session = next;
    revision += 1;
    emitChange();
    return cloneSnapshot(next);
  }
  return enqueue(async () => {
    try {
      const tx = db.transaction(STORES, 'readwrite');
      const sessionStore = tx.objectStore('session');
      const row = await idbRequest(sessionStore.get('active'));
      if (!row || !row.value) throw new StorageError('not-found', 'Sesi tidak ditemukan.');
      if (row.value.id !== attemptId) throw new StorageError('ownership', 'Sesi tidak cocok.');
      if (row.value.revision !== expectedRevision) throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
      const next = cloneSnapshot(row.value);
      next.ownerTabId = ownerTabId;
      next.revision = next.revision + 1;
      validateSession(next);
      sessionStore.put({ slot: 'active', value: next });
      await bumpRevision(tx);
      await txDone(tx);
      const snap = committed || defaultSnapshot();
      snap.session = cloneSnapshot(next);
      snap.createdAt = Date.now();
      emitChange();
      broadcast();
      return cloneSnapshot(next);
    } catch (err) {
      throw normalizeError(err, 'commit');
    }
  });
}

export async function discardSession(attemptId, ownerTabId, expectedRevision) {
  if (typeof attemptId !== 'string' || attemptId.length === 0) throw new StorageError('validation', 'attemptId tidak valid.');
  if (!Number.isInteger(expectedRevision)) throw new StorageError('validation', 'expectedRevision tidak valid.');
  await ensureOpen();
  if (memoryMode) {
    const snap = memorySnapshot();
    if (!snap.session) throw new StorageError('not-found', 'Sesi tidak ditemukan.');
    if (snap.session.id !== attemptId) throw new StorageError('ownership', 'Sesi tidak cocok.');
    if (snap.session.revision !== expectedRevision) throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
    if (snap.session.ownerTabId !== null && snap.session.ownerTabId !== ownerTabId) throw new StorageError('ownership', 'Sesi sedang dibuka di tab lain.');
    snap.session = null;
    revision += 1;
    emitChange();
    return;
  }
  return enqueue(async () => {
    try {
      const tx = db.transaction(STORES, 'readwrite');
      const sessionStore = tx.objectStore('session');
      const row = await idbRequest(sessionStore.get('active'));
      if (!row || !row.value) throw new StorageError('not-found', 'Sesi tidak ditemukan.');
      if (row.value.id !== attemptId) throw new StorageError('ownership', 'Sesi tidak cocok.');
      if (row.value.revision !== expectedRevision) throw new StorageError('stale', 'Sesi sudah berubah di tab lain.');
      if (row.value.ownerTabId !== null && row.value.ownerTabId !== ownerTabId) throw new StorageError('ownership', 'Sesi sedang dibuka di tab lain.');
      sessionStore.delete('active');
      await bumpRevision(tx);
      await txDone(tx);
      const snap = committed || defaultSnapshot();
      snap.session = null;
      snap.createdAt = Date.now();
      emitChange();
      broadcast();
    } catch (err) {
      throw normalizeError(err, 'commit');
    }
  });
}

export async function replaceProgressSnapshot(snapshot) {
  validateSnapshot(snapshot);
  await ensureOpen();
  // Freeze any pending journal before replacing so it can never replay over imported data.
  if (journal.length > 0) freezePending();
  const incoming = cloneSnapshot(snapshot);
  if (incoming.session) {
    // Ownership is assigned only when the session is explicitly resumed.
    incoming.session = { ...incoming.session, ownerTabId: null };
  }
  if (memoryMode) {
    const next = cloneSnapshot(incoming);
    next.createdAt = Date.now();
    committed = next;
    revision += 1;
    journal = [];
    emitChange();
    return;
  }
  return enqueue(async () => {
    try {
      const tx = db.transaction(STORES, 'readwrite');
      for (const name of STORES) tx.objectStore(name).clear();
      const metaStore = tx.objectStore('meta');
      metaStore.put({ id: 'profile', username: incoming.profile.username });
      metaStore.put({ id: 'settings', ...incoming.settings });
      const lessonStore = tx.objectStore('lessons');
      for (const record of incoming.lessons) lessonStore.put({ ...record });
      const bookmarkStore = tx.objectStore('bookmarks');
      for (const record of incoming.bookmarks) bookmarkStore.put({ ...record });
      const attemptStore = tx.objectStore('attempts');
      for (const attempt of incoming.attempts) attemptStore.put(cloneSnapshot(attempt));
      if (incoming.session) tx.objectStore('session').put({ slot: 'active', value: cloneSnapshot(incoming.session) });
      const revRow = await idbRequest(metaStore.get('revision'));
      let nextRevision = (revRow && Number.isInteger(revRow.value) ? revRow.value : revision) + 1;
      nextRevision = Math.max(nextRevision, revision + 1);
      metaStore.put({ id: 'revision', value: nextRevision });
      await txDone(tx);
      revision = nextRevision;
      const nextSnap = cloneSnapshot(incoming);
      nextSnap.createdAt = Date.now();
      committed = nextSnap;
      journal = [];
      emitChange();
      broadcast();
    } catch (err) {
      throw normalizeError(err, 'commit');
    }
  });
}

// ---------------------------------------------------------------------------
// Recovery candidate helpers
// ---------------------------------------------------------------------------

export function freezeRecoveryCandidate() {
  if (journal.length === 0) return frozenCandidate;
  return freezePending();
}

export function discardRecoveryCandidate() {
  frozenCandidate = null;
}
