// COLLAGE — content resolver. Fetches and validates catalog, blueprint, lessons
// and question packs relative to the app base. Bounded in-memory cache:
// catalog + active blueprint + at most two question packs (LRU).
import {
  ValidationError,
  validateCatalog,
  validateBlueprint,
  validateLesson,
  validateQuestionPack
} from './validate.js';

export class ContentError extends Error {
  constructor(code, message, cause) {
    super(message);
    this.name = 'ContentError';
    this.code = code;
    if (cause !== undefined) this.cause = cause;
  }
}

const APP_BASE = new URL('../', import.meta.url);

let catalogCache = null;
const blueprintCache = new Map();
const BLUEPRINT_CACHE_LIMIT = 4;
const packCache = new Map();
const packOrder = [];
const LESSON_CACHE_LIMIT = 4;
const lessonCache = new Map();

function resolveUrl(relative) {
  if (typeof relative !== 'string' || relative.length === 0) throw new ContentError('invalid', 'Path konten tidak valid.');
  let url;
  try {
    url = new URL(relative, APP_BASE);
  } catch (cause) {
    throw new ContentError('invalid', 'Path konten tidak valid.', cause);
  }
  if (url.origin !== APP_BASE.origin) throw new ContentError('invalid', 'Path konten harus berasal dari situs yang sama.');
  if (!url.pathname.startsWith(APP_BASE.pathname)) throw new ContentError('invalid', 'Path konten keluar dari folder aplikasi.');
  return url.href;
}

async function fetchJson(relative) {
  const href = resolveUrl(relative);
  let response;
  try {
    response = await fetch(href, { headers: { Accept: 'application/json' }, cache: 'no-store' });
  } catch (cause) {
    throw new ContentError('offline', 'Materi belum tersedia offline', cause);
  }
  if (response.status === 404) {
    throw new ContentError('not-found', 'Materi tidak ditemukan.', { status: 404 });
  }
  if (!response.ok) {
    throw new ContentError('http', `Gagal memuat materi (HTTP ${response.status}).`, { status: response.status });
  }
  let payload;
  try {
    payload = await response.json();
  } catch (cause) {
    throw new ContentError('invalid', 'Isi materi bukan JSON yang valid.', cause);
  }
  return payload;
}

function validateOrThrow(fn, label) {
  try {
    return fn();
  } catch (err) {
    if (err instanceof ValidationError) {
      throw new ContentError('invalid', `${label} tidak valid: ${err.message}`, err);
    }
    throw err;
  }
}

function deepFreeze(value) {
  if (value === null || typeof value !== 'object') return value;
  if (Object.isFrozen(value)) return value;
  Object.freeze(value);
  if (Array.isArray(value)) {
    for (const item of value) deepFreeze(item);
  } else {
    for (const key of Object.keys(value)) deepFreeze(value[key]);
  }
  return value;
}

export async function loadCatalog() {
  if (catalogCache) return catalogCache;
  const payload = await fetchJson('data/catalog.json');
  const catalog = validateOrThrow(() => validateCatalog(payload), 'Katalog');
  catalogCache = deepFreeze(catalog.exams.slice());
  return catalogCache;
}

function splitExamKey(examKey) {
  if (typeof examKey !== 'string') throw new ContentError('invalid', 'Kunci ujian tidak valid.');
  const parts = examKey.split('/');
  if (parts.length !== 2 || parts.some((p) => !/^[a-z0-9_][a-z0-9_-]*$/.test(p))) {
    throw new ContentError('invalid', 'Kunci ujian tidak valid.');
  }
  return { country: parts[0], exam: parts[1] };
}

export async function loadBlueprint(examKey, contentVersion) {
  const { country, exam } = splitExamKey(examKey);
  if (typeof contentVersion !== 'string' || !/^[a-z0-9_][a-z0-9_-]*$/.test(contentVersion)) {
    throw new ContentError('invalid', 'Versi konten tidak valid.');
  }
  const key = `${examKey}@${contentVersion}`;
  if (blueprintCache.has(key)) return blueprintCache.get(key);
  const derived = `data/${country}/${exam}/${contentVersion}/blueprint.json`;
  const payload = await fetchJson(derived);
  const blueprint = validateOrThrow(() => validateBlueprint(payload), 'Blueprint');
  if (payload.examKey !== examKey) throw new ContentError('invalid', 'Blueprint examKey tidak sesuai.');
  if (payload.contentVersion !== contentVersion) throw new ContentError('invalid', 'Blueprint contentVersion tidak sesuai.');
  blueprintCache.set(key, deepFreeze(blueprint));
  if (blueprintCache.size > BLUEPRINT_CACHE_LIMIT) {
    const oldest = blueprintCache.keys().next().value;
    blueprintCache.delete(oldest);
  }
  return blueprintCache.get(key);
}

function findLessonManifest(blueprint, lessonId) {
  if (!blueprint || !Array.isArray(blueprint.lessons)) throw new ContentError('invalid', 'Blueprint belum dimuat.');
  if (typeof lessonId !== 'string' || lessonId.includes('/')) throw new ContentError('invalid', 'ID materi tidak valid.');
  const entry = blueprint.lessons.find((lesson) => lesson.id === lessonId);
  if (!entry) throw new ContentError('not-found', 'Materi tidak ditemukan di blueprint.');
  return entry;
}

export async function loadLesson(blueprint, lessonId) {
  const entry = findLessonManifest(blueprint, lessonId);
  const key = `${blueprint.examKey}@${blueprint.contentVersion}/${lessonId}`;
  if (lessonCache.has(key)) return lessonCache.get(key);
  const payload = await fetchJson(entry.url);
  const lesson = validateOrThrow(() => validateLesson(payload, blueprint, lessonId), 'Materi');
  deepFreeze(lesson);
  lessonCache.set(key, lesson);
  if (lessonCache.size > LESSON_CACHE_LIMIT) {
    const oldest = lessonCache.keys().next().value;
    lessonCache.delete(oldest);
  }
  return lesson;
}

function findPackManifest(blueprint, packId) {
  if (!blueprint || !Array.isArray(blueprint.packs)) throw new ContentError('invalid', 'Blueprint belum dimuat.');
  const entry = blueprint.packs.find((pack) => pack.id === packId);
  if (!entry) throw new ContentError('not-found', 'Paket soal tidak ditemukan di blueprint.');
  return entry;
}

export async function loadQuestionPack(blueprint, packId) {
  const entry = findPackManifest(blueprint, packId);
  const key = `${blueprint.examKey}@${blueprint.contentVersion}/${packId}`;
  if (packCache.has(key)) {
    const index = packOrder.indexOf(key);
    if (index !== -1) {
      packOrder.splice(index, 1);
      packOrder.push(key);
    }
    return packCache.get(key);
  }
  const payload = await fetchJson(entry.url);
  const pack = validateOrThrow(() => validateQuestionPack(payload, blueprint), 'Paket soal');
  deepFreeze(pack);
  packCache.set(key, pack);
  packOrder.push(key);
  while (packOrder.length > 2) {
    const oldest = packOrder.shift();
    packCache.delete(oldest);
  }
  return pack;
}

export async function loadAllQuestionPacks(blueprint) {
  if (!blueprint || !Array.isArray(blueprint.packs)) throw new ContentError('invalid', 'Blueprint belum dimuat.');
  const packs = [];
  for (const entry of blueprint.packs) {
    packs.push(await loadQuestionPack(blueprint, entry.id));
  }
  return packs;
}

export function clearContentCache() {
  catalogCache = null;
  blueprintCache.clear();
  packCache.clear();
  packOrder.length = 0;
  lessonCache.clear();
}
