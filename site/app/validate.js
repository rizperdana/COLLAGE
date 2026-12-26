// COLLAGE — whitelisted validation shared by content loading, storage, transfer and
// the self-check. Zero dependencies; importable in browsers and Node 24.
// Never mutates input. All failures throw ValidationError.
import { isIntegrityType, MAX_INTEGRITY_VIOLATIONS } from './integrity.js';

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

const PROTO_KEYS = new Set(['__proto__', 'prototype', 'constructor']);
const SEG_RE = /^[a-z0-9_][a-z0-9_-]*$/;
const USERNAME_RE = /^[a-z0-9_]{3,24}$/;
const EPOCH_MAX = 8640000000000000;
const MAX_ID = 200;
const MAX_NUMERIC = 64;
const MAX_STR = 256;
const MAX_SNAPSHOT_BYTES = 16 * 1024 * 1024;

export const EXAM_KEY = 'id/utbk-snbt';
export const CONTENT_VERSION = '2027-r1';
export const NS_PREFIX = 'id/utbk-snbt/2027-r1/';
export const TIMING_LABEL = 'Jumlah soal dan nama subtes: SNPMB 2027. Alokasi waktu per bagian: acuan latihan 2026; menunggu rincian resmi 2027.';

const SUBTESTS = [
  { id: 'pu', title: 'Penalaran Umum' },
  { id: 'ppu', title: 'Pengetahuan dan Pemahaman Umum' },
  { id: 'pbm', title: 'Pemahaman Bacaan dan Menulis' },
  { id: 'pk', title: 'Pengetahuan Kuantitatif' },
  { id: 'lip', title: 'Literasi Ilmu Pengetahuan' },
  { id: 'lbe', title: 'Literasi Bahasa Inggris' },
  { id: 'pm', title: 'Penalaran Matematika' }
];

const BLOCKS = [
  { id: 'pu-induktif', subtestId: 'pu', questionCount: 10, durationSeconds: 600 },
  { id: 'pu-deduktif', subtestId: 'pu', questionCount: 10, durationSeconds: 600 },
  { id: 'pu-kuantitatif', subtestId: 'pu', questionCount: 10, durationSeconds: 600 },
  { id: 'ppu', subtestId: 'ppu', questionCount: 20, durationSeconds: 900 },
  { id: 'pbm', subtestId: 'pbm', questionCount: 20, durationSeconds: 1500 },
  { id: 'pk', subtestId: 'pk', questionCount: 20, durationSeconds: 1200 },
  { id: 'lip', subtestId: 'lip', questionCount: 30, durationSeconds: 2550 },
  { id: 'lbe', subtestId: 'lbe', questionCount: 20, durationSeconds: 1200 },
  { id: 'pm', subtestId: 'pm', questionCount: 20, durationSeconds: 2550 }
];

const LESSONS = [
  ['pu-induktif', 'pu', 'drill-pu'],
  ['pu-deduktif', 'pu', 'drill-pu'],
  ['pu-kuantitatif', 'pu', 'drill-pu'],
  ['ppu-makna', 'ppu', 'drill-ppu'],
  ['ppu-hubungan', 'ppu', 'drill-ppu'],
  ['ppu-simpulan', 'ppu', 'drill-ppu'],
  ['pbm-gagasan', 'pbm', 'drill-pbm'],
  ['pbm-susunan', 'pbm', 'drill-pbm'],
  ['pbm-sunting', 'pbm', 'drill-pbm'],
  ['pk-bilangan', 'pk', 'drill-pk'],
  ['pk-aljabar', 'pk', 'drill-pk'],
  ['pk-geometri', 'pk', 'drill-pk'],
  ['pk-data', 'pk', 'drill-pk'],
  ['lip-informasi', 'lip', 'drill-lip'],
  ['lip-inferensi', 'lip', 'drill-lip'],
  ['lip-evaluasi', 'lip', 'drill-lip'],
  ['lbe-main-idea', 'lbe', 'drill-lbe'],
  ['lbe-inference', 'lbe', 'drill-lbe'],
  ['lbe-evidence', 'lbe', 'drill-lbe'],
  ['pm-model', 'pm', 'drill-pm'],
  ['pm-terapkan', 'pm', 'drill-pm'],
  ['pm-evaluasi', 'pm', 'drill-pm']
].map(([id, subtestId, drillPackId]) => ({ id, subtestId, drillPackId }));

const PACKS = [
  ...['pu', 'ppu', 'pbm', 'pk', 'lip', 'lbe', 'pm'].map((s) => ({
    id: 'drill-' + s,
    kind: 'drill',
    url: `data/${EXAM_KEY}/${CONTENT_VERSION}/drills/${s}.json`
  })),
  { id: 'mock-01', kind: 'mock', url: `data/${EXAM_KEY}/${CONTENT_VERSION}/mock-01.json` },
  { id: 'mock-02', kind: 'mock', url: `data/${EXAM_KEY}/${CONTENT_VERSION}/mock-02.json` }
];

const MOCK_SUBTEST_MIX = {
  pu: { single: 24, complex: 3, numeric: 3 },
  ppu: { single: 18, complex: 2, numeric: 0 },
  pbm: { single: 18, complex: 2, numeric: 0 },
  pk: { single: 14, complex: 2, numeric: 4 },
  lip: { single: 26, complex: 4, numeric: 0 },
  lbe: { single: 18, complex: 2, numeric: 0 },
  pm: { single: 14, complex: 2, numeric: 4 }
};
const MOCK_DIFFICULTY = { easy: 48, medium: 80, hard: 32 };

function fail(message) {
  throw new ValidationError(message);
}

function isInt(value, min = 0, max = Number.MAX_SAFE_INTEGER) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= min && value <= max;
}

function isEpoch(value) {
  return isInt(value, 0, EPOCH_MAX);
}

function str(value, label, { min = 1, max = MAX_STR } = {}) {
  if (typeof value !== 'string') fail(`${label} must be a string`);
  if (value.length < min || value.length > max) fail(`${label} length out of bounds`);
  return value;
}

function assertArray(value, label, { min = 0, max = 100000 } = {}) {
  if (!Array.isArray(value)) fail(`${label} must be an array`);
  if (value.length < min || value.length > max) fail(`${label} length out of bounds`);
  return value;
}

export function isPlainObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) return false;
  for (const key of Object.keys(value)) {
    if (PROTO_KEYS.has(key)) return false;
  }
  return true;
}

export function assertSafeKeys(obj, allowedKeys) {
  if (!isPlainObject(obj)) fail('Expected a plain object');
  const keys = Object.keys(obj);
  for (const key of keys) {
    if (PROTO_KEYS.has(key)) fail(`Forbidden key: ${key}`);
  }
  if (allowedKeys) {
    const allowed = new Set(allowedKeys);
    for (const key of keys) {
      if (!allowed.has(key)) fail(`Unknown key: ${key}`);
    }
  }
  return obj;
}

function exactKeys(obj, keys, label) {
  assertSafeKeys(obj, keys);
  const own = Object.keys(obj);
  if (own.length !== keys.length) fail(`${label} is missing required keys`);
  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) fail(`${label} is missing ${key}`);
  }
  return obj;
}

function exactKeysOptional(obj, required, optional, label) {
  assertSafeKeys(obj, [...required, ...optional]);
  for (const key of required) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) fail(`${label} is missing ${key}`);
  }
  return obj;
}

export function validateUsername(value) {
  if (typeof value !== 'string' || !USERNAME_RE.test(value)) fail('Username must match ^[a-z0-9_]{3,24}$');
  return value;
}

export function isNamespacedId(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > MAX_ID) return false;
  const parts = value.split('/');
  if (parts.length < 1) return false;
  for (const part of parts) {
    if (!SEG_RE.test(part)) return false;
  }
  return true;
}

export function normalizeNumeric(value) {
  if (typeof value !== 'string') return null;
  let s = value.trim();
  if (s === '') return null;
  const commas = (s.match(/,/g) || []).length;
  if (commas > 1) return null;
  if (commas === 1) s = s.replace(',', '.');
  if (!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(s)) return null;
  let sign = '';
  if (s[0] === '+' || s[0] === '-') {
    if (s[0] === '-') sign = '-';
    s = s.slice(1);
  }
  let [intPart, fracPart = ''] = s.split('.');
  intPart = intPart.replace(/^0+(?=\d)/, '');
  if (intPart === '') intPart = '0';
  fracPart = fracPart.replace(/0+$/, '');
  let out = sign + intPart + (fracPart ? '.' + fracPart : '');
  if (out === '-0') out = '0';
  return out;
}

// ---------------------------------------------------------------------------
// URLs and paths
// ---------------------------------------------------------------------------

export function validateExternalUrl(url) {
  if (typeof url !== 'string' || url.length === 0 || url.length > 2000) fail('External URL is invalid');
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    fail('External URL is malformed');
  }
  if (parsed.protocol !== 'https:') fail('External URL must use https');
  if (!parsed.hostname) fail('External URL must have a host');
  return url;
}

export function safeUrl(url) {
  try {
    return validateExternalUrl(url);
  } catch {
    return null;
  }
}

function isContentPath(url, label = 'Content URL') {
  str(url, label, { max: 500 });
  if (url.startsWith('/') || url.includes('\\') || url.includes('://') || url.includes('?') || url.includes('#')) {
    fail(`${label} must be a same-origin relative path`);
  }
  const parts = url.split('/');
  for (const part of parts) {
    if (part === '' || part === '.' || part === '..' || !/^[A-Za-z0-9_.-]+$/.test(part)) fail(`${label} has an unsafe segment`);
  }
  if (parts[0] !== 'data' || !url.endsWith('.json')) fail(`${label} must be a data JSON path`);
  return url;
}

// ---------------------------------------------------------------------------
// Response drafts
// ---------------------------------------------------------------------------

function statementIdsOf(question) {
  if (question && Array.isArray(question.statements)) return question.statements.map((s) => s && s.id);
  return null;
}

function optionIdsOf(question) {
  if (question && Array.isArray(question.options)) return question.options.map((o) => o && o.id);
  return null;
}

export function validateResponse(question, response) {
  if (!question || typeof question !== 'object') fail('Question is required to validate response');
  if (response === undefined || response === null) return;
  if (!isPlainObject(response)) fail('Response must be an object');
  if (question.type === 'single') {
    exactKeys(response, ['type', 'optionId'], 'Response');
    if (response.type !== 'single') fail('Response type mismatch');
    str(response.optionId, 'optionId', { max: 64 });
    const ids = optionIdsOf(question);
    if (ids && !ids.includes(response.optionId)) fail('Unknown option id');
  } else if (question.type === 'complex') {
    exactKeys(response, ['type', 'values'], 'Response');
    if (response.type !== 'complex') fail('Response type mismatch');
    assertArray(response.values, 'values', { max: 16 });
    const ids = statementIdsOf(question);
    const seen = new Set();
    for (const item of response.values) {
      exactKeys(item, ['statementId', 'value'], 'Complex value');
      str(item.statementId, 'statementId', { max: 64 });
      if (typeof item.value !== 'boolean') fail('Complex value must be boolean');
      if (ids && !ids.includes(item.statementId)) fail('Unknown statement id');
      if (seen.has(item.statementId)) fail('Duplicate statement id');
      seen.add(item.statementId);
    }
  } else if (question.type === 'numeric') {
    exactKeys(response, ['type', 'value'], 'Response');
    if (response.type !== 'numeric') fail('Response type mismatch');
    if (typeof response.value !== 'string' || response.value.length > MAX_NUMERIC) fail('Numeric value must be a string of at most 64 characters');
  } else {
    fail('Unknown question type');
  }
}

function validateGenericResponse(questionId, response) {
  if (response === undefined || response === null) return;
  if (!isPlainObject(response)) fail(`Answer for ${questionId} must be an object`);
  if (response.type === 'single') {
    exactKeys(response, ['type', 'optionId'], 'Response');
    str(response.optionId, 'optionId', { max: 64 });
  } else if (response.type === 'complex') {
    exactKeys(response, ['type', 'values'], 'Response');
    assertArray(response.values, 'values', { max: 16 });
    const seen = new Set();
    for (const item of response.values) {
      exactKeys(item, ['statementId', 'value'], 'Complex value');
      str(item.statementId, 'statementId', { max: 64 });
      if (typeof item.value !== 'boolean') fail('Complex value must be boolean');
      if (seen.has(item.statementId)) fail('Duplicate statement id');
      seen.add(item.statementId);
    }
  } else if (response.type === 'numeric') {
    exactKeys(response, ['type', 'value'], 'Response');
    if (typeof response.value !== 'string' || response.value.length > MAX_NUMERIC) fail('Numeric value must be a string of at most 64 characters');
  } else {
    fail('Unknown response type');
  }
}

// ---------------------------------------------------------------------------
// Catalog and blueprint
// ---------------------------------------------------------------------------

export function validateCatalog(value) {
  exactKeys(value, ['schemaVersion', 'exams'], 'Catalog');
  if (value.schemaVersion !== 1) fail('Catalog schemaVersion must be 1');
  assertArray(value.exams, 'exams', { min: 1, max: 100 });
  const seen = new Set();
  for (const entry of value.exams) {
    exactKeys(entry, ['countryCode', 'countryName', 'examId', 'title', 'locale', 'contentVersion', 'blueprintUrl'], 'Catalog entry');
    for (const key of ['countryCode', 'examId', 'contentVersion']) {
      if (typeof entry[key] !== 'string' || !SEG_RE.test(entry[key])) fail(`Catalog ${key} is invalid`);
    }
    str(entry.countryName, 'countryName', { max: 100 });
    str(entry.title, 'title', { max: 200 });
    str(entry.locale, 'locale', { max: 32 });
    const derived = `data/${entry.countryCode}/${entry.examId}/${entry.contentVersion}/blueprint.json`;
    if (entry.blueprintUrl !== derived) fail('Catalog blueprintUrl must match the derived path');
    const examKey = `${entry.countryCode}/${entry.examId}`;
    if (seen.has(examKey)) fail('Duplicate catalog exam');
    seen.add(examKey);
  }
  return value;
}

export function validateBlueprint(value) {
  exactKeys(value, ['examKey', 'contentVersion', 'year', 'title', 'locale', 'sources', 'timingProvenance', 'totalQuestions', 'totalSeconds', 'subtests', 'blocks', 'lessons', 'packs'], 'Blueprint');
  if (value.examKey !== EXAM_KEY) fail('Blueprint examKey mismatch');
  if (value.contentVersion !== CONTENT_VERSION) fail('Blueprint contentVersion mismatch');
  if (value.year !== 2027) fail('Blueprint year must be 2027');
  str(value.title, 'Blueprint title', { max: 200 });
  if (value.locale !== 'id-ID') fail('Blueprint locale must be id-ID');
  if (value.timingProvenance !== '2026-training') fail('Blueprint timingProvenance mismatch');
  assertArray(value.sources, 'sources', { min: 1, max: 50 });
  const seenSources = new Set();
  for (const source of value.sources) {
    exactKeys(source, ['title', 'url', 'verifiedAt'], 'Blueprint source');
    str(source.title, 'source title');
    validateExternalUrl(source.url);
    if (typeof source.verifiedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(source.verifiedAt)) fail('Blueprint source verifiedAt must be YYYY-MM-DD');
    if (seenSources.has(source.url)) fail('Duplicate blueprint source');
    seenSources.add(source.url);
  }
  if (value.totalQuestions !== 160) fail('Blueprint totalQuestions must be 160');
  if (value.totalSeconds !== 11700) fail('Blueprint totalSeconds must be 11700');
  assertArray(value.subtests, 'subtests', { min: 7, max: 7 });
  value.subtests.forEach((subtest, index) => {
    exactKeys(subtest, ['id', 'title'], 'Subtest');
    if (subtest.id !== SUBTESTS[index].id || subtest.title !== SUBTESTS[index].title) fail('Blueprint subtest mismatch');
  });
  assertArray(value.blocks, 'blocks', { min: 9, max: 9 });
  let totalQ = 0;
  let totalS = 0;
  value.blocks.forEach((block, index) => {
    exactKeys(block, ['id', 'subtestId', 'questionCount', 'durationSeconds'], 'Block');
    const expected = BLOCKS[index];
    if (block.id !== expected.id || block.subtestId !== expected.subtestId || block.questionCount !== expected.questionCount || block.durationSeconds !== expected.durationSeconds) {
      fail('Blueprint block mismatch');
    }
    totalQ += block.questionCount;
    totalS += block.durationSeconds;
  });
  if (totalQ !== value.totalQuestions || totalS !== value.totalSeconds) fail('Blueprint totals do not reconcile');
  assertArray(value.lessons, 'lessons', { min: 22, max: 22 });
  value.lessons.forEach((lesson, index) => {
    exactKeys(lesson, ['id', 'title', 'subtestId', 'url', 'drillPackId'], 'Lesson manifest');
    const expected = LESSONS[index];
    if (lesson.id !== expected.id || lesson.subtestId !== expected.subtestId || lesson.drillPackId !== expected.drillPackId) fail('Blueprint lesson mismatch');
    str(lesson.title, 'Lesson manifest title', { max: 200 });
    if (lesson.url !== `data/${EXAM_KEY}/${CONTENT_VERSION}/lessons/${lesson.id}.json`) fail('Lesson manifest url mismatch');
  });
  assertArray(value.packs, 'packs', { min: 9, max: 9 });
  value.packs.forEach((pack, index) => {
    exactKeys(pack, ['id', 'kind', 'title', 'url'], 'Pack manifest');
    const expected = PACKS[index];
    if (pack.id !== expected.id || pack.kind !== expected.kind || pack.url !== expected.url) fail('Blueprint pack mismatch');
    str(pack.title, 'Pack title', { max: 200 });
  });
  return value;
}

// ---------------------------------------------------------------------------
// IDs
// ---------------------------------------------------------------------------

function splitNamespace(id) {
  if (!isNamespacedId(id)) fail('ID must be a bounded slash-separated namespace');
  const parts = id.split('/');
  if (parts.length !== 4) fail('ID must have four namespace segments');
  return { country: parts[0], exam: parts[1], version: parts[2], localId: parts[3], examKey: parts[0] + '/' + parts[1], contentVersion: parts[2] };
}

export function validateLessonId(id) {
  const info = splitNamespace(id);
  if (/^(drill|mock)-/.test(info.localId)) fail('Lesson ID cannot use a question prefix');
  return { examKey: info.examKey, contentVersion: info.contentVersion, localId: info.localId };
}

export function validateQuestionId(id) {
  const info = splitNamespace(id);
  if (!/^drill-[a-z0-9_][a-z0-9_-]*-0[1-5]$/.test(info.localId) && !/^mock-0[12]-[a-z0-9_][a-z0-9_-]*-[0-9]{2}$/.test(info.localId)) {
    fail('Question ID has an invalid local shape');
  }
  return { examKey: info.examKey, contentVersion: info.contentVersion, localId: info.localId };
}

// ---------------------------------------------------------------------------
// Lesson and question content
// ---------------------------------------------------------------------------

function strArray(value, label, { min = 1, max = 100, maxLen = 2000 } = {}) {
  assertArray(value, label, { min, max });
  value.forEach((item, i) => str(item, `${label}[${i}]`, { max: maxLen }));
  return value;
}

function validateHttpsRefs(refs, label, { min = 0, max = 10 } = {}) {
  assertArray(refs, label, { min, max });
  for (const ref of refs) {
    exactKeys(ref, ['title', 'url'], label + ' reference');
    str(ref.title, label + ' title', { max: 300 });
    validateExternalUrl(ref.url);
  }
}

export function validateLesson(value, blueprint, lessonLocalId) {
  exactKeys(value, ['id', 'examKey', 'contentVersion', 'subtestId', 'title', 'objectives', 'sections', 'workedExamples', 'commonMistakes', 'recap', 'questionIds', 'sources'], 'Lesson');
  const info = splitNamespace(value.id);
  if (value.examKey !== info.examKey || value.examKey !== EXAM_KEY) fail('Lesson examKey mismatch');
  if (value.contentVersion !== info.contentVersion || value.contentVersion !== CONTENT_VERSION) fail('Lesson contentVersion mismatch');
  const localId = lessonLocalId || info.localId;
  if (info.localId !== localId) fail('Lesson ID does not match its requested local ID');
  if (value.id !== NS_PREFIX + localId) fail('Lesson ID must use the published namespace');
  const manifest = LESSONS.find((l) => l.id === localId);
  if (!manifest) fail('Unknown lesson ID');
  if (value.subtestId !== manifest.subtestId) fail('Lesson subtest mismatch');
  str(value.title, 'Lesson title', { max: 300 });
  strArray(value.objectives, 'objectives', { min: 1, max: 12, maxLen: 500 });
  assertArray(value.sections, 'sections', { min: 3, max: 6 });
  for (const section of value.sections) {
    exactKeys(section, ['heading', 'paragraphs'], 'Lesson section');
    str(section.heading, 'Section heading', { max: 300 });
    strArray(section.paragraphs, 'Section paragraphs', { min: 1, max: 30, maxLen: 3000 });
  }
  assertArray(value.workedExamples, 'workedExamples', { min: 2, max: 12 });
  for (const example of value.workedExamples) {
    exactKeys(example, ['prompt', 'steps', 'conclusion'], 'Worked example');
    str(example.prompt, 'Example prompt', { max: 3000 });
    strArray(example.steps, 'Example steps', { min: 1, max: 20, maxLen: 1500 });
    str(example.conclusion, 'Example conclusion', { max: 1500 });
  }
  strArray(value.commonMistakes, 'commonMistakes', { min: 1, max: 12, maxLen: 500 });
  strArray(value.recap, 'recap', { min: 1, max: 12, maxLen: 500 });
  assertArray(value.questionIds, 'questionIds', { min: 5, max: 5 });
  for (let i = 0; i < 5; i++) {
    const expected = `${NS_PREFIX}drill-${localId}-0${i + 1}`;
    if (value.questionIds[i] !== expected) fail('Lesson questionIds must be its five drill IDs in order');
  }
  validateHttpsRefs(value.sources, 'sources', { min: 1, max: 10 });
  if (blueprint !== undefined) {
    validateBlueprint(blueprint);
    const entry = blueprint.lessons.find((l) => l.id === localId);
    if (!entry || entry.subtestId !== value.subtestId) fail('Lesson not in blueprint');
  }
  return value;
}

function validateQuestionCommon(question) {
  if (!isPlainObject(question)) fail('Question must be an object');
  const common = ['id', 'examKey', 'contentVersion', 'subtestId', 'blockId', 'lessonId', 'difficulty', 'type', 'prompt', 'explanation', 'source'];
  const allowed = question.type === 'single' ? [...common, 'options', 'correctOptionId']
    : question.type === 'complex' ? [...common, 'statements']
      : question.type === 'numeric' ? [...common, 'acceptedAnswers']
        : [...common, 'passage'];
  assertSafeKeys(question, [...new Set([...allowed, 'passage'])]);
  for (const key of common) {
    if (!(key in question)) fail(`Question is missing ${key}`);
  }
  if (!['single', 'complex', 'numeric'].includes(question.type)) fail('Unknown question type');
  if (!['easy', 'medium', 'hard'].includes(question.difficulty)) fail('Invalid difficulty');
  const info = splitNamespace(question.id);
  if (question.examKey !== info.examKey || question.examKey !== EXAM_KEY) fail('Question examKey mismatch');
  if (question.contentVersion !== info.contentVersion || question.contentVersion !== CONTENT_VERSION) fail('Question contentVersion mismatch');
  if (!SUBTESTS.some((s) => s.id === question.subtestId)) fail('Unknown subtest');
  if (!BLOCKS.some((b) => b.id === question.blockId && b.subtestId === question.subtestId)) fail('Question block does not match its subtest');
  if (!LESSONS.some((l) => l.id === question.lessonId && l.subtestId === question.subtestId)) fail('Question lesson does not match its subtest');
  if (question.passage !== undefined) str(question.passage, 'passage', { max: 20000 });
  str(question.prompt, 'prompt', { max: 5000 });
  exactKeys(question.explanation, ['steps', 'conclusion', 'commonTrap'], 'Explanation');
  strArray(question.explanation.steps, 'explanation.steps', { min: 1, max: 20, maxLen: 2000 });
  str(question.explanation.conclusion, 'explanation.conclusion', { max: 2000 });
  str(question.explanation.commonTrap, 'explanation.commonTrap', { max: 1000 });
  exactKeys(question.source, ['kind', 'references'], 'Question source');
  if (question.source.kind !== 'original') fail('Question source.kind must be original');
  validateHttpsRefs(question.source.references, 'Question source references', { min: 1, max: 10 });
  if (question.type === 'single') {
    assertArray(question.options, 'options', { min: 5, max: 5 });
    const ids = new Set();
    for (const option of question.options) {
      exactKeys(option, ['id', 'text'], 'Option');
      str(option.id, 'option id', { max: 16 });
      str(option.text, 'option text', { max: 1500 });
      if (ids.has(option.id)) fail('Duplicate option id');
      ids.add(option.id);
    }
    if (typeof question.correctOptionId !== 'string' || !ids.has(question.correctOptionId)) fail('correctOptionId must reference an option');
  } else if (question.type === 'complex') {
    assertArray(question.statements, 'statements', { min: 2, max: 4 });
    const ids = new Set();
    let trues = 0;
    let falses = 0;
    for (const statement of question.statements) {
      exactKeys(statement, ['id', 'text', 'correct'], 'Statement');
      str(statement.id, 'statement id', { max: 16 });
      str(statement.text, 'statement text', { max: 1500 });
      if (typeof statement.correct !== 'boolean') fail('Statement correct must be boolean');
      if (ids.has(statement.id)) fail('Duplicate statement id');
      ids.add(statement.id);
      if (statement.correct) trues++; else falses++;
    }
    if (trues < 1 || falses < 1) fail('Complex questions need at least one true and one false statement');
  } else if (question.type === 'numeric') {
    assertArray(question.acceptedAnswers, 'acceptedAnswers', { min: 1, max: 20 });
    for (const answer of question.acceptedAnswers) {
      if (typeof answer !== 'string' || answer.length > MAX_NUMERIC || normalizeNumeric(answer) === null) fail('acceptedAnswers must be canonical decimals');
    }
  }
  return question;
}

export function validateQuestion(value, blueprint, packKind) {
  validateQuestionCommon(value);
  const local = value.id.startsWith(NS_PREFIX) ? value.id.slice(NS_PREFIX.length) : '';
  if (!local) fail('Question ID must use the published namespace');
  if (local.startsWith('drill-')) {
    if (packKind === 'mock') fail('Mock pack cannot contain drill questions');
    const match = /^drill-([a-z0-9_][a-z0-9_-]*)-0([1-5])$/.exec(local);
    if (!match) fail('Invalid drill question ID');
    if (value.lessonId !== match[1]) fail('Drill question lessonId does not match its ID');
  } else if (local.startsWith('mock-')) {
    if (packKind === 'drill') fail('Drill pack cannot contain mock questions');
    const match = /^mock-(0[12])-([a-z0-9_][a-z0-9_-]*)-([0-9]{2})$/.exec(local);
    if (!match) fail('Invalid mock question ID');
    if (value.blockId !== match[2]) fail('Mock question blockId does not match its ID');
  } else {
    fail('Question ID must start with drill- or mock-');
  }
  if (blueprint !== undefined) {
    validateBlueprint(blueprint);
  }
  return value;
}

export function validateQuestionPack(value, blueprint) {
  exactKeys(value, ['id', 'examKey', 'contentVersion', 'questions'], 'QuestionPack');
  if (value.examKey !== EXAM_KEY) fail('Pack examKey mismatch');
  if (value.contentVersion !== CONTENT_VERSION) fail('Pack contentVersion mismatch');
  const manifest = PACKS.find((p) => p.id === value.id);
  if (!manifest) fail('Unknown pack ID');
  const packKind = manifest.kind;
  assertArray(value.questions, 'questions', { min: 1, max: 2000 });
  const ids = new Set();
  const prompts = new Set();
  for (const question of value.questions) {
    validateQuestion(question, undefined, packKind);
    if (ids.has(question.id)) fail('Duplicate question id in pack');
    ids.add(question.id);
    const normPrompt = question.prompt.trim().toLowerCase();
    if (prompts.has(normPrompt)) fail('Duplicate question stem in pack');
    prompts.add(normPrompt);
  }
  if (packKind === 'drill') {
    const subtestId = value.id.slice('drill-'.length);
    const lessons = LESSONS.filter((l) => l.subtestId === subtestId);
    const expectedCount = lessons.length * 5;
    if (value.questions.length !== expectedCount) fail(`Drill pack must contain ${expectedCount} questions`);
    lessons.forEach((lesson, li) => {
      for (let i = 0; i < 5; i++) {
        const q = value.questions[li * 5 + i];
        const expectedId = `${NS_PREFIX}drill-${lesson.id}-0${i + 1}`;
        if (!q || q.id !== expectedId || q.lessonId !== lesson.id) fail('Drill pack order or IDs are wrong');
      }
    });
  } else if (packKind === 'mock') {
    const prefix = value.id === 'mock-01' ? 'mock-01' : 'mock-02';
    if (value.questions.length !== 160) fail('Mock pack must contain 160 questions');
    let cursor = 0;
    const typeBySubtest = {};
    const difficultyCount = { easy: 0, medium: 0, hard: 0 };
    for (const block of BLOCKS) {
      for (let i = 0; i < block.questionCount; i++) {
        const q = value.questions[cursor];
        const expectedId = `${NS_PREFIX}${prefix}-${block.id}-${String(i + 1).padStart(2, '0')}`;
        if (q.id !== expectedId) fail('Mock question ID or order is wrong');
        if (q.blockId !== block.id || q.subtestId !== block.subtestId) fail('Mock question block mismatch');
        const key = q.subtestId;
        if (!typeBySubtest[key]) typeBySubtest[key] = { single: 0, complex: 0, numeric: 0 };
        typeBySubtest[key][q.type] += 1;
        difficultyCount[q.difficulty] += 1;
        cursor++;
      }
    }
    for (const subtest of SUBTESTS) {
      const mix = MOCK_SUBTEST_MIX[subtest.id];
      const got = typeBySubtest[subtest.id] || { single: 0, complex: 0, numeric: 0 };
      if (got.single !== mix.single || got.complex !== mix.complex || got.numeric !== mix.numeric) fail('Mock type mix mismatch');
    }
    for (const level of Object.keys(MOCK_DIFFICULTY)) {
      if (difficultyCount[level] !== MOCK_DIFFICULTY[level]) fail('Mock difficulty mix mismatch');
    }
  }
  if (blueprint !== undefined) {
    validateBlueprint(blueprint);
    const entry = blueprint.packs.find((p) => p.id === value.id);
    if (!entry) fail('Pack not in blueprint');
  }
  return value;
}

// ---------------------------------------------------------------------------
// Progress records
// ---------------------------------------------------------------------------

function validateQuestionIdArray(value, label, questionCount) {
  assertArray(value, label, { max: Math.max(questionCount, 2000) });
  const seen = new Set();
  for (const id of value) {
    validateQuestionId(id);
    if (seen.has(id)) fail(`Duplicate id in ${label}`);
    seen.add(id);
  }
  return seen;
}

function validateViolationList(value, label) {
  assertArray(value, label, { max: MAX_INTEGRITY_VIOLATIONS });
  for (const item of value) {
    exactKeys(item, ['type', 'at'], `${label} item`);
    str(item.type, `${label} type`, { max: 40 });
    if (!isIntegrityType(item.type)) fail(`${label} has an unknown type`);
    if (!isEpoch(item.at)) fail(`${label} timestamp invalid`);
  }
  return value;
}

function validateSessionShape(value) {
  const sessionKeys = ['id', 'examKey', 'contentVersion', 'packIds', 'mode', 'questionIds', 'blockIndex', 'questionIndex', 'answers', 'flaggedIds', 'checkedIds', 'elapsedByQuestion', 'startedAt', 'blockStartedAt', 'blockDeadlineAt', 'lastSeenAt', 'status', 'ownerTabId', 'revision'];
  exactKeysOptional(value, sessionKeys, ['integrity'], 'Session');
  if (Object.prototype.hasOwnProperty.call(value, 'integrity')) {
    exactKeys(value.integrity, ['violations'], 'Session integrity');
    validateViolationList(value.integrity.violations, 'Session integrity violations');
  }
  str(value.id, 'Session id', { max: MAX_ID });
  if (!isNamespacedId(value.examKey)) fail('Session examKey invalid');
  if (value.examKey.split('/').length < 2) fail('Session examKey must have two segments');
  if (typeof value.contentVersion !== 'string' || !SEG_RE.test(value.contentVersion)) fail('Session contentVersion invalid');
  assertArray(value.packIds, 'packIds', { max: 100 });
  for (const packId of value.packIds) str(packId, 'packId', { max: MAX_ID });
  if (value.mode !== 'practice' && value.mode !== 'mock') fail('Session mode invalid');
  validateQuestionIdArray(value.questionIds, 'questionIds', 2000);
  if (value.questionIds.length === 0) fail('Session must contain questions');
  if (!isInt(value.blockIndex, 0, 99)) fail('Session blockIndex invalid');
  if (!isInt(value.questionIndex, 0, value.questionIds.length - 1)) fail('Session questionIndex invalid');
  if (!isPlainObject(value.answers)) fail('Session answers must be an object');
  if (!isPlainObject(value.elapsedByQuestion)) fail('Session elapsedByQuestion must be an object');
  const qset = new Set(value.questionIds);
  for (const key of Object.keys(value.answers)) {
    if (!qset.has(key)) fail('Session answer references an unknown question');
    validateGenericResponse(key, value.answers[key]);
  }
  for (const key of Object.keys(value.elapsedByQuestion)) {
    if (!qset.has(key)) fail('Session timing references an unknown question');
    if (!isInt(value.elapsedByQuestion[key])) fail('Session elapsed value invalid');
  }
  const flagged = validateQuestionIdArray(value.flaggedIds, 'flaggedIds', 2000);
  for (const id of flagged) if (!qset.has(id)) fail('Flagged id not in session');
  const checked = validateQuestionIdArray(value.checkedIds, 'checkedIds', 2000);
  for (const id of checked) if (!qset.has(id)) fail('Checked id not in session');
  if (value.mode === 'practice' && checked.size > 0) {
    // allowed: checked items in practice
  }
  if (!isEpoch(value.startedAt) || !isEpoch(value.blockStartedAt) || !isEpoch(value.lastSeenAt)) fail('Session timestamps invalid');
  if (value.blockDeadlineAt !== null && !isEpoch(value.blockDeadlineAt)) fail('Session blockDeadlineAt invalid');
  if (value.status !== 'active' && value.status !== 'completed') fail('Session status invalid');
  if (value.ownerTabId !== null) str(value.ownerTabId, 'ownerTabId', { max: MAX_ID });
  if (!isInt(value.revision)) fail('Session revision invalid');
  return value;
}

export function validateSession(value) {
  if (!isPlainObject(value)) fail('Session must be a plain object');
  return validateSessionShape(value);
}

export function validateAttempt(value) {
  exactKeysOptional(value, ['id', 'examKey', 'contentVersion', 'packIds', 'mode', 'questionIds', 'answers', 'flaggedIds', 'checkedIds', 'elapsedByQuestion', 'startedAt', 'submittedAt', 'totalElapsedMs', 'summary'], ['integrity', 'username'], 'Attempt');
  if (Object.prototype.hasOwnProperty.call(value, 'username')) {
    if (typeof value.username !== 'string' || !USERNAME_RE.test(value.username)) fail('Attempt username invalid');
  }
  if (Object.prototype.hasOwnProperty.call(value, 'integrity')) {
    exactKeys(value.integrity, ['violations', 'points', 'status'], 'Attempt integrity');
    validateViolationList(value.integrity.violations, 'Attempt integrity violations');
    if (!isInt(value.integrity.points)) fail('Attempt integrity points invalid');
    if (!['clean', 'flagged', 'disqualified'].includes(value.integrity.status)) fail('Attempt integrity status invalid');
  }
  str(value.id, 'Attempt id', { max: MAX_ID });
  if (!isNamespacedId(value.examKey) || value.examKey.split('/').length < 2) fail('Attempt examKey invalid');
  if (typeof value.contentVersion !== 'string' || !SEG_RE.test(value.contentVersion)) fail('Attempt contentVersion invalid');
  assertArray(value.packIds, 'packIds', { max: 100 });
  for (const packId of value.packIds) str(packId, 'packId', { max: MAX_ID });
  if (value.mode !== 'practice' && value.mode !== 'mock') fail('Attempt mode invalid');
  const qset = validateQuestionIdArray(value.questionIds, 'questionIds', 2000);
  if (value.questionIds.length === 0) fail('Attempt must contain questions');
  if (!isPlainObject(value.answers)) fail('Attempt answers invalid');
  for (const key of Object.keys(value.answers)) {
    if (!qset.has(key)) fail('Attempt answer references unknown question');
    validateGenericResponse(key, value.answers[key]);
  }
  for (const id of validateQuestionIdArray(value.flaggedIds, 'flaggedIds', 2000)) if (!qset.has(id)) fail('Attempt flagged id not in attempt');
  for (const id of validateQuestionIdArray(value.checkedIds, 'checkedIds', 2000)) if (!qset.has(id)) fail('Attempt checked id not in attempt');
  if (!isPlainObject(value.elapsedByQuestion)) fail('Attempt elapsedByQuestion invalid');
  for (const key of Object.keys(value.elapsedByQuestion)) {
    if (!qset.has(key)) fail('Attempt timing references unknown question');
    if (!isInt(value.elapsedByQuestion[key])) fail('Attempt elapsed value invalid');
  }
  if (!isEpoch(value.startedAt) || !isEpoch(value.submittedAt)) fail('Attempt timestamps invalid');
  if (!isInt(value.totalElapsedMs)) fail('Attempt totalElapsedMs invalid');
  exactKeys(value.summary, ['correct', 'wrong', 'unanswered', 'total', 'accuracy', 'bySubtest'], 'Attempt summary');
  const s = value.summary;
  for (const key of ['correct', 'wrong', 'unanswered', 'total']) if (!isInt(s[key])) fail('Attempt summary counter invalid');
  if (typeof s.accuracy !== 'number' || !Number.isFinite(s.accuracy) || s.accuracy < 0 || s.accuracy > 100) fail('Attempt accuracy invalid');
  if (s.correct + s.wrong + s.unanswered !== s.total) fail('Attempt summary counters do not reconcile');
  if (s.total !== value.questionIds.length) fail('Attempt summary total does not match question count');
  const expectedAccuracy = s.total > 0 ? (s.correct / s.total) * 100 : 0;
  if (Math.abs(s.accuracy - expectedAccuracy) > 1e-6) fail('Attempt summary accuracy does not reconcile');
  assertArray(s.bySubtest, 'bySubtest', { max: 100 });
  let sumCorrect = 0; let sumWrong = 0; let sumUnanswered = 0; let sumTotal = 0;
  const seenSubtests = new Set();
  for (const row of s.bySubtest) {
    exactKeys(row, ['subtestId', 'correct', 'wrong', 'unanswered', 'total', 'elapsedMs'], 'Subtest summary');
    str(row.subtestId, 'subtestId', { max: 64 });
    if (seenSubtests.has(row.subtestId)) fail('Duplicate subtest summary');
    seenSubtests.add(row.subtestId);
    for (const key of ['correct', 'wrong', 'unanswered', 'total', 'elapsedMs']) if (!isInt(row[key])) fail('Subtest summary value invalid');
    if (row.correct + row.wrong + row.unanswered !== row.total) fail('Subtest summary counters do not reconcile');
    sumCorrect += row.correct; sumWrong += row.wrong; sumUnanswered += row.unanswered; sumTotal += row.total;
  }
  if (sumCorrect !== s.correct || sumWrong !== s.wrong || sumUnanswered !== s.unanswered || sumTotal !== s.total) fail('Subtest summaries do not reconcile with totals');
  return value;
}

const SETTINGS_KEYS = ['theme', 'textSize', 'listView', 'selectedExamKey', 'countryCode'];
export function validateSettings(value, { partial = false } = {}) {
  if (!isPlainObject(value)) fail('Settings must be a plain object');
  assertSafeKeys(value, SETTINGS_KEYS);
  if (!partial) exactKeys(value, SETTINGS_KEYS, 'Settings');
  if ('theme' in value && !['system', 'light', 'dark'].includes(value.theme)) fail('Invalid theme');
  if ('textSize' in value && !['normal', 'large'].includes(value.textSize)) fail('Invalid textSize');
  if ('listView' in value && !['cards', 'list'].includes(value.listView)) fail('Invalid listView');
  if ('countryCode' in value) {
    if (typeof value.countryCode !== 'string' || (value.countryCode !== '' && !/^[a-z]{2}$/.test(value.countryCode))) fail('Invalid countryCode');
  }
  if ('selectedExamKey' in value) {
    if (typeof value.selectedExamKey !== 'string' || !isNamespacedId(value.selectedExamKey) || value.selectedExamKey.split('/').length !== 2) fail('Invalid selectedExamKey');
  }
  return value;
}

export function validateProfile(value) {
  exactKeys(value, ['username'], 'Profile');
  validateUsername(value.username);
  return value;
}

function jsonByteLength(value) {
  const text = JSON.stringify(value);
  if (typeof text !== 'string') fail('Snapshot is not serializable');
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(text).length;
  return Buffer.byteLength(text, 'utf8');
}

function maxDepth(value, depth = 0) {
  if (depth > 12) return depth;
  if (value === null || typeof value !== 'object') return depth;
  if (depth > 13) return depth;
  let deepest = depth;
  if (Array.isArray(value)) {
    for (const item of value) {
      const d = maxDepth(item, depth + 1);
      if (d > deepest) deepest = d;
      if (deepest > 12) return deepest;
    }
  } else {
    for (const key of Object.keys(value)) {
      const d = maxDepth(value[key], depth + 1);
      if (d > deepest) deepest = d;
      if (deepest > 12) return deepest;
    }
  }
  return deepest;
}

export function validateSnapshot(value) {
  exactKeys(value, ['app', 'schemaVersion', 'createdAt', 'profile', 'settings', 'lessons', 'bookmarks', 'attempts', 'session'], 'Snapshot');
  if (value.app !== 'COLLAGE') fail('Snapshot app mismatch');
  if (value.schemaVersion !== 1) fail('Snapshot schemaVersion must be 1');
  if (!isEpoch(value.createdAt)) fail('Snapshot createdAt invalid');
  validateProfile(value.profile);
  validateSettings(value.settings);
  assertArray(value.lessons, 'lessons', { max: 100000 });
  const lessonIds = new Set();
  for (const record of value.lessons) {
    exactKeys(record, ['id', 'examKey', 'contentVersion', 'completedAt'], 'Lesson record');
    const info = validateLessonId(record.id);
    if (record.examKey !== info.examKey) fail('Lesson record examKey mismatch');
    if (record.contentVersion !== info.contentVersion) fail('Lesson record contentVersion mismatch');
    if (!isEpoch(record.completedAt)) fail('Lesson completedAt invalid');
    if (lessonIds.has(record.id)) fail('Duplicate lesson record');
    lessonIds.add(record.id);
  }
  assertArray(value.bookmarks, 'bookmarks', { max: 100000 });
  const bookmarkIds = new Set();
  for (const record of value.bookmarks) {
    exactKeys(record, ['id', 'kind', 'examKey', 'contentVersion', 'createdAt'], 'Bookmark record');
    if (record.kind !== 'lesson' && record.kind !== 'question') fail('Bookmark kind invalid');
    let info;
    if (record.kind === 'question') {
      info = validateQuestionId(record.id);
    } else {
      info = validateLessonId(record.id);
    }
    if (record.examKey !== info.examKey) fail('Bookmark examKey mismatch');
    if (record.contentVersion !== info.contentVersion) fail('Bookmark contentVersion mismatch');
    if (!isEpoch(record.createdAt)) fail('Bookmark createdAt invalid');
    if (bookmarkIds.has(record.id)) fail('Duplicate bookmark record');
    bookmarkIds.add(record.id);
  }
  assertArray(value.attempts, 'attempts', { max: 20000 });
  const attemptIds = new Set();
  for (const attempt of value.attempts) {
    validateAttempt(attempt);
    if (attemptIds.has(attempt.id)) fail('Duplicate attempt record');
    attemptIds.add(attempt.id);
  }
  if (value.session !== null) {
    validateSessionShape(value.session);
    if (value.session.status !== 'active') fail('Snapshot session must be active or null');
  }
  if (maxDepth(value) > 12) fail('Snapshot nesting depth exceeds 12');
  if (jsonByteLength(value) > MAX_SNAPSHOT_BYTES) fail('Snapshot exceeds 16 MiB');
  return value;
}

export const LIMITS = {
  EPOCH_MAX,
  MAX_ID,
  MAX_NUMERIC,
  MAX_STR,
  MAX_SNAPSHOT_BYTES,
  SUBTESTS,
  BLOCKS,
  LESSONS,
  PACKS,
  MOCK_SUBTEST_MIX,
  MOCK_DIFFICULTY
};
