// Live-deployment smoke check for https://rizperdana.github.io/COLLAGE/.
// Usage: node scripts/smoke-live.mjs [--base <url>]   (or SMOKE_BASE env)
const ATTEMPTS = 5;
const RETRY_DELAY_MS = 5000;
const TIMEOUT_MS = 15000;

function parseBase(argv) {
  const i = argv.indexOf('--base');
  const raw = i >= 0 ? argv[i + 1] : process.env.SMOKE_BASE;
  return (raw || 'https://rizperdana.github.io/COLLAGE').replace(/\/+$/, '');
}

const base = parseBase(process.argv.slice(2));

class CheckError extends Error {}

function fail(reason) {
  throw new CheckError(reason);
}

function expect(cond, reason) {
  if (!cond) fail(reason);
}

async function fetchText(url) {
  let lastError = 'unknown error';
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    if (attempt > 1) await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, { signal: controller.signal, redirect: 'follow' });
      if (res.status === 200) return await res.text();
      lastError = `HTTP ${res.status}`;
    } catch (err) {
      lastError = err.name === 'AbortError' ? `timeout after ${TIMEOUT_MS}ms` : `network error: ${err.message}`;
    } finally {
      clearTimeout(timer);
    }
  }
  fail(lastError);
}

async function fetchJson(url) {
  const text = await fetchText(url);
  try {
    return JSON.parse(text);
  } catch (err) {
    fail(`invalid JSON: ${err.message}`);
  }
}

function absolute(pathOrUrl) {
  return new URL(pathOrUrl, `${base}/`).href;
}

const checks = [];
function check(name, fn) {
  checks.push({ name, fn });
}

check(`${base}/`, async (url) => {
  const html = await fetchText(url);
  expect(html.includes('app/main.js'), 'HTML missing app/main.js');
  expect(html.includes('COLLAGE'), 'HTML missing COLLAGE');
});

let catalog = null;
check(`${base}/data/catalog.json`, async (url) => {
  catalog = await fetchJson(url);
  expect(Array.isArray(catalog.exams), 'catalog.exams is not an array');
  expect(catalog.exams.length >= 70, `catalog.exams.length ${catalog.exams.length} < 70`);
});

check(`${base}/data/countries/index.json`, async (url) => {
  const index = await fetchJson(url);
  expect(catalog, 'catalog check did not produce data');
  expect(index.examCount === catalog.exams.length, `examCount ${index.examCount} != catalog exams ${catalog.exams.length}`);
});

check(`${base}/data/id/utbk-snbt/2027-r1/blueprint.json`, async (url) => {
  const blueprint = await fetchJson(url);
  expect(blueprint.totalQuestions > 0, 'totalQuestions is not positive');
});

check(`${base}/data/id/utbk-snbt/2027-r1/lessons/pu-induktif.json`, async (url) => {
  const lesson = await fetchJson(url);
  expect(Array.isArray(lesson.sections) && lesson.sections.length > 0, 'lesson has no sections');
});

check(`${base}/data/id/utbk-snbt/2027-r1/mock-01.json`, async (url) => {
  const blueprint = await fetchJson(`${base}/data/id/utbk-snbt/2027-r1/blueprint.json`);
  const mock = await fetchJson(url);
  expect(Array.isArray(mock.questions), 'mock.questions is not an array');
  expect(
    mock.questions.length === blueprint.totalQuestions,
    `mock questions ${mock.questions.length} != blueprint totalQuestions ${blueprint.totalQuestions}`,
  );
});

let nonIdBlueprintUrl = '';
check(`${base}/data/catalog.json#first-non-indonesia`, async () => {
  expect(catalog, 'catalog check did not produce data');
  const entry = catalog.exams.find((exam) => exam.countryCode !== 'id');
  expect(entry, 'catalog has no non-Indonesia exam');
  expect(typeof entry.blueprintUrl === 'string' && entry.blueprintUrl, 'non-Indonesia entry has no blueprintUrl');
  nonIdBlueprintUrl = absolute(entry.blueprintUrl);
  const url = nonIdBlueprintUrl;
  const blueprint = await fetchJson(url);
  expect(Array.isArray(blueprint.lessons), 'blueprint has no lessons array');
  return url;
});

check(`${base}/app/i18n.js`, async (url) => {
  const src = await fetchText(url);
  expect(src.includes('resolveLanguage'), 'i18n.js missing resolveLanguage');
  expect(src.includes('export function t('), 'i18n.js missing t()');
});

check(`${base}/data/i18n/locales/u1/languages.json`, async (url) => {
  const list = await fetchJson(url);
  expect(Array.isArray(list) && list.length >= 5, 'language list too small');
  expect(list.some((row) => row.code === 'en') && list.some((row) => row.code === 'id'), 'language list missing en/id');
});

check(`${base}/data/i18n/locales/u1/en.json`, async (url) => {
  const dict = await fetchJson(url);
  expect(dict && typeof dict === 'object', 'en dictionary is not an object');
  expect(Object.keys(dict).length >= 400, 'en dictionary has too few keys');
  expect(typeof dict['Beranda'] === 'string' && dict['Beranda'] !== 'Beranda', 'en dictionary does not translate Beranda');
});

check(`${base}/data/i18n/locales/u1/native.json`, async (url) => {
  const map = await fetchJson(url);
  expect(map && typeof map === 'object', 'native map is not an object');
  expect(map.id === 'id' && map.ph === 'tl' && map.ke === 'sw', 'native map missing expected entries');
});


let passed = 0;
let failed = 0;
for (const { name, fn } of checks) {
  try {
    const used = (await fn(name)) ?? name;
    passed++;
    console.log(`PASS ${used}`);
  } catch (err) {
    failed++;
    console.log(`FAIL ${nonIdBlueprintUrl || name} ${err.message}`);
  }
}

if (failed > 0) {
  console.log(`Live smoke failed: ${failed} of ${checks.length} checks failed`);
  process.exit(1);
}
console.log(`Live smoke passed: ${passed} checks`);
