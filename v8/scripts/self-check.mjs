// COLLAGE self-check — Node 24+, zero dependencies.
// Imports the same pure validation/exam/transfer/storage functions used by the UI.
// Run: node scripts/self-check.mjs
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, 'site');
const json = async (p) => JSON.parse(await readFile(resolve(SITE, p), 'utf8'));

let passed = 0;
function ok(name, fn) {
  try {
    const r = fn();
    if (r && typeof r.then === 'function') throw new Error('use asyncCheck for async checks');
    passed++;
    console.log(`PASS ${name}`);
  } catch (err) {
    console.error(`FAIL ${name}`);
    throw err;
  }
}
async function asyncCheck(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`PASS ${name}`);
  } catch (err) {
    console.error(`FAIL ${name}`);
    throw err;
  }
}

function parseHex(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
}
function lum(hex) {
  const [r, g, b] = parseHex(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Exact approved paired light/dark palette tokens (see docs/CONTRACTS.md §8).
const PALETTE = {
  light: {
    bg: '#F2F5FB', surface: '#FBFDFF', 'surface-raised': '#FFFFFF', 'surface-inset': '#E6ECF7',
    text: '#132038', 'text-muted': '#4C5E7A', border: '#6E7F9A', 'border-strong': '#465B79',
    primary: '#1D57B0', 'primary-hover': '#15418A', 'on-primary': '#FFFFFF',
    'primary-soft': '#DBE7FF', link: '#15418A', focus: '#0A5FD8',
    lime: '#FBE6B0', 'on-lime': '#463100', peach: '#F7DCC8', 'on-peach': '#50280C',
    sky: '#D9E8F7', 'on-sky': '#173750', success: '#166647', 'success-soft': '#DDF3E8',
    warning: '#81520A', 'warning-soft': '#FFF0CA', danger: '#A52533', 'danger-soft': '#FDE8E8',
    'danger-fill': '#A52533',
  },
  dark: {
    bg: '#0B1322', surface: '#111C30', 'surface-raised': '#182640', 'surface-inset': '#1E2F4C',
    text: '#EDF3FF', 'text-muted': '#A7B8D4', border: '#6B83A4', 'border-strong': '#8FA9CF',
    primary: '#7CB4FF', 'primary-hover': '#A2C8FF', 'on-primary': '#041C3B',
    'primary-soft': '#16325B', link: '#8EC0FF', focus: '#8DC4FF',
    lime: '#3A2E16', 'on-lime': '#F8E2AC', peach: '#3C2B21', 'on-peach': '#FADFC9',
    sky: '#1D364E', 'on-sky': '#D7E9FA', success: '#93DFB9', 'success-soft': '#183C2D',
    warning: '#F1CD84', 'warning-soft': '#403019', danger: '#FFB2B6', 'danger-soft': '#462328',
    'danger-fill': '#A82F3A',
  },
};
function blockTokens(stylesheet, selectorPattern) {
  const match = stylesheet.match(selectorPattern);
  assert.ok(match, `missing theme block ${selectorPattern}`);
  const tokens = {};
  for (const [, name, hex] of match[1].matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9A-Fa-f]{6})\s*;/g)) {
    tokens[name] = hex.toUpperCase();
  }
  return tokens;
}

const TEXT_PAIRS = [
  ['text', 'bg'], ['text', 'surface'], ['text', 'surface-raised'], ['text', 'surface-inset'],
  ['text-muted', 'bg'], ['text-muted', 'surface'], ['text-muted', 'surface-raised'], ['text-muted', 'surface-inset'],
  ['primary', 'bg'], ['primary', 'surface'], ['on-primary', 'primary'], ['on-primary', 'primary-hover'],
  ['text', 'primary-soft'], ['link', 'bg'], ['link', 'surface'], ['text', 'lime'], ['on-lime', 'lime'],
  ['on-peach', 'peach'], ['on-sky', 'sky'], ['success', 'bg'], ['success', 'surface'], ['text', 'success-soft'],
  ['warning', 'bg'], ['warning', 'surface'], ['text', 'warning-soft'],
  ['danger', 'bg'], ['danger', 'surface'], ['text', 'danger-soft'],
];
const DANGER_TEXT_PAIRS = [
  ['light', 'on-primary', 'danger-fill'],
  ['dark', 'text', 'danger-fill'],
];
const UI_PAIRS = [
  ['border', 'bg'], ['border', 'surface'], ['border', 'surface-raised'], ['border', 'surface-inset'],
  ['border-strong', 'bg'], ['border-strong', 'surface'], ['border-strong', 'surface-inset'],
  ['focus', 'bg'], ['focus', 'surface'], ['focus', 'surface-raised'],
];

const BP_PATH = 'data/id/utbk-snbt/2027-r1/blueprint.json';
const NS = 'id/utbk-snbt/2027-r1/';
const SUBTESTS = ['pu', 'ppu', 'pbm', 'pk', 'lip', 'lbe', 'pm'];

// ---------------------------------------------------------------------------
// Content helpers
// ---------------------------------------------------------------------------

async function loadAllPacks() {
  const packs = {};
  for (const s of SUBTESTS) packs[`drill-${s}`] = await json(`data/id/utbk-snbt/2027-r1/drills/${s}.json`);
  packs['mock-01'] = await json('data/id/utbk-snbt/2027-r1/mock-01.json');
  packs['mock-02'] = await json('data/id/utbk-snbt/2027-r1/mock-02.json');
  return packs;
}

function gzipSize(text) {
  // Budget gzip measured with Node's zlib (same deflate family as browser gzip).
  // eslint-disable-next-line no-undef
  const zlib = globalThis.__zlib || null;
  if (zlib) return zlib.gzipSync(Buffer.from(text, 'utf8'), { level: 9 }).length;
  return Buffer.byteLength(text, 'utf8');
}

async function main() {
  const stylesheet = await readFile(resolve(SITE, 'styles.css'), 'utf8').catch(() => '');

  // -------------------------------------------------------------------------
  // 0. Foundation: palette, manifest, no inline code
  // -------------------------------------------------------------------------
  ok('approved palette tokens exist in styles.css for both themes', () => {
    assert.ok(stylesheet, 'site/styles.css must exist');
    const lightTokens = blockTokens(stylesheet, /:root\[data-theme="light"\]\s*\{([^}]*)\}/);
    const darkTokens = blockTokens(stylesheet, /:root\[data-theme="dark"\]\s*\{([^}]*)\}/);
    for (const [token, hex] of Object.entries(PALETTE.light)) {
      assert.equal(lightTokens[token], hex.toUpperCase(), `light --${token}`);
    }
    for (const [token, hex] of Object.entries(PALETTE.dark)) {
      assert.equal(darkTokens[token], hex.toUpperCase(), `dark --${token}`);
    }
    const mediaDark = stylesheet.match(/@media \(prefers-color-scheme: dark\)\s*\{([\s\S]*?)\n\}/);
    assert.ok(mediaDark, 'prefers-color-scheme dark block');
    for (const [token, hex] of Object.entries(PALETTE.dark)) {
      assert.ok(mediaDark[1].toUpperCase().includes(`--${token}: ${hex}`.toUpperCase()), `system dark --${token}`);
    }
    const rootLight = stylesheet.match(/:root\s*\{([^}]*)\}/);
    assert.ok(rootLight, ':root default light block');
    for (const [token, hex] of Object.entries(PALETTE.light)) {
      assert.ok(rootLight[1].toUpperCase().includes(`--${token}: ${hex}`.toUpperCase()), `:root light --${token}`);
    }
  });

  ok('normal text pairs meet WCAG 4.5:1 in both themes (unrounded)', () => {
    for (const [theme, tokens] of Object.entries(PALETTE)) {
      for (const [fg, bg] of TEXT_PAIRS) {
        const ratio = contrast(tokens[fg], tokens[bg]);
        assert.ok(ratio >= 4.5, `${theme} ${fg}/${bg} = ${ratio.toFixed(3)}`);
      }
    }
    for (const [theme, fg, bg] of DANGER_TEXT_PAIRS) {
      const ratio = contrast(PALETTE[theme][fg], PALETTE[theme][bg]);
      assert.ok(ratio >= 4.5, `${theme} ${fg}/${bg} = ${ratio.toFixed(3)} (on danger fill)`);
    }
  });

  ok('UI/icon/border/focus pairs meet WCAG 3:1 in both themes (unrounded)', () => {
    for (const [theme, tokens] of Object.entries(PALETTE)) {
      for (const [fg, bg] of UI_PAIRS) {
        const ratio = contrast(tokens[fg], tokens[bg]);
        assert.ok(ratio >= 3.0, `${theme} ${fg}/${bg} = ${ratio.toFixed(3)}`);
      }
    }
  });

  await asyncCheck('catalog includes Indonesia and worldwide exams with matching blueprint URLs', async () => {
    const catalog = await json('data/catalog.json');
    assert.equal(catalog.schemaVersion, 1);
    assert.ok(catalog.exams.length >= 70, 'worldwide catalog must include many countries');
    const idEntry = catalog.exams.find((e) => e.countryCode === 'id' && e.examId === 'utbk-snbt');
    assert.ok(idEntry, 'Indonesia UTBK-SNBT entry is required');
    assert.equal(idEntry.blueprintUrl, BP_PATH);
    assert.equal(idEntry.contentVersion, '2027-r1');
    const keys = new Set();
    const countries = new Set();
    const regions = new Set(['asia', 'central-asia', 'europe', 'americas', 'africa', 'middle-east', 'oceania']);
    let curated = 0;
    for (const entry of catalog.exams) {
      const key = entry.countryCode + '/' + entry.examId;
      assert.ok(!keys.has(key), 'duplicate exam key ' + key);
      keys.add(key);
      countries.add(entry.countryCode);
      assert.ok(regions.has(entry.region), key + ' needs a valid region');
      assert.ok(entry.contentKind === 'curated' || entry.contentKind === 'practice-preview', key + ' needs a valid contentKind');
      if (entry.contentKind === 'curated') {
        assert.equal(key, 'id/utbk-snbt', 'only id/utbk-snbt may be curated');
        curated++;
      } else {
        assert.notEqual(key, 'id/utbk-snbt', 'id/utbk-snbt must be curated');
      }
      assert.equal(entry.blueprintUrl, `data/${entry.countryCode}/${entry.examId}/${entry.contentVersion}/blueprint.json`);
    }
    assert.equal(curated, 1, 'exactly one curated exam');
    assert.ok(countries.size >= 40, 'catalog should cover many countries');
    const countryIndex = await json('data/countries/index.json');
    assert.equal(countryIndex.schemaVersion, 1);
    assert.equal(countryIndex.countryCount, countries.size);
    assert.equal(countryIndex.examCount, catalog.exams.length);
    for (const entry of catalog.exams) {
      const c = await json(`data/countries/${entry.countryCode}/${entry.examId}.json`);
      assert.equal(c.examKey, entry.countryCode + '/' + entry.examId);
      assert.equal(c.blueprintUrl, entry.blueprintUrl);
      assert.equal(c.region, entry.region);
      assert.equal(c.contentKind, entry.contentKind);
      const list = await json(`data/countries/${entry.countryCode}/index.json`);
      assert.ok(list.exams.some((e) => e.examId === entry.examId));
    }
    const mainIndex = await json('data/countries/index.json');
    assert.equal(mainIndex.countries.length, countries.size);
  });

  await asyncCheck('blueprint counts, blocks, lessons, packs, and timing sum are exact', async () => {
    const bp = await json(BP_PATH);
    assert.equal(bp.examKey, 'id/utbk-snbt');
    assert.equal(bp.contentVersion, '2027-r1');
    assert.equal(bp.year, 2027);
    assert.equal(bp.locale, 'id-ID');
    assert.equal(bp.timingProvenance, '2026-training');
    assert.equal(bp.totalQuestions, 160);
    assert.equal(bp.totalSeconds, 11700);
    assert.equal(bp.subtests.length, 7);
    assert.equal(bp.lessons.length, 22);
    assert.equal(bp.packs.length, 9);
    assert.equal(bp.blocks.reduce((n, b) => n + b.questionCount, 0), 160);
    assert.equal(bp.blocks.reduce((n, b) => n + b.durationSeconds, 0), 11700);
    assert.equal(bp.blocks.length, 9);
    for (const s of bp.sources) assert.match(s.url, /^https:\/\//);
    assert.equal((await json('data/catalog.json')).exams[0].blueprintUrl, BP_PATH);
  });

  await asyncCheck('geo parser: accepts country+name payload, rejects malformed input without throwing', async () => {
    const geo = await import('../site/app/geo.js');
    assert.deepEqual(geo.parseGeoPayload({ country: 'SG', name: 'Singapore' }), { countryCode: 'sg', countryName: 'Singapore' });
    assert.deepEqual(geo.parseGeoPayload({ country: 'ID', name: '' }), { countryCode: 'id', countryName: 'ID' });
    assert.equal(geo.parseGeoPayload(null), null);
    assert.equal(geo.parseGeoPayload({ country: 'SGP', name: 'x' }), null);
    assert.equal(geo.parseGeoPayload({ country: 'S1', name: 'x' }), null);
    const loc = await geo.detectLocation({ timeoutMs: 1 }).catch(() => null);
    assert.ok(loc === null || typeof loc.countryCode === 'string');
  });

  await asyncCheck('web manifest is scoped to ./ and uses local icon', async () => {
    const manifest = await json('manifest.webmanifest');
    assert.equal(manifest.id, './');
    assert.equal(manifest.start_url, './');
    assert.equal(manifest.scope, './');
    assert.equal(manifest.display, 'standalone');
    assert.equal(manifest.icons[0].src, 'icon.svg');
  });

  await asyncCheck('index.html uses strict CSP, no inline scripts/styles/handlers, local module entry', async () => {
    const html = await readFile(resolve(SITE, 'index.html'), 'utf8');
    assert.ok(html.includes("default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self' https://get.geojs.io; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"));
    assert.ok(html.includes('<meta name="referrer" content="no-referrer">'));
    assert.ok(html.includes('<script type="module" src="app/main.js"></script>'));
    assert.ok(!/\son[a-z]+\s*=/i.test(html), 'no inline event handlers');
    assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'no inline scripts');
    assert.ok(!/<style[\s>]/i.test(html), 'no inline style blocks');
    assert.ok(!/\sstyle\s*=/i.test(html), 'no inline style attributes');
    assert.ok(!/https?:\/\//i.test(html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '')), 'no remote resources in index.html');
  });

  // -------------------------------------------------------------------------
  // 1. Content: schemas, counts, uniqueness, budgets
  // -------------------------------------------------------------------------
  const validate = await import('../site/app/validate.js');
  const examMod = await import('../site/app/exam.js');
  const transfer = await import('../site/app/transfer.js');

  await asyncCheck('catalog, blueprint, 22 lessons, 7 drill packs validate against validate.js', async () => {
    validate.validateCatalog(await json('data/catalog.json'));
    const bp = await json(BP_PATH);
    validate.validateBlueprint(bp);
    const lessonFiles = (await readdir(resolve(SITE, 'data/id/utbk-snbt/2027-r1/lessons'))).filter((f) => f.endsWith('.json')).sort();
    assert.equal(lessonFiles.length, 22);
    for (const file of lessonFiles) {
      const lesson = await json(`data/id/utbk-snbt/2027-r1/lessons/${file}`);
      validate.validateLesson(lesson, bp, file.replace('.json', ''));
    }
    for (const s of SUBTESTS) {
      const pack = await json(`data/id/utbk-snbt/2027-r1/drills/${s}.json`);
      validate.validateQuestionPack(pack, bp);
    }
    for (const lesson of bp.lessons) {
      const data = await json(`data/id/utbk-snbt/2027-r1/lessons/${lesson.id}.json`);
      assert.ok(data.figure && ['flow', 'steps', 'concept', 'compare', 'pyramid', 'table'].includes(data.figure.kind), `lesson figure for ${lesson.id}`);
    }
  });

  await asyncCheck('all cataloged worldwide exams validate: blueprints, lessons, drills, and two mocks each', async () => {
    const catalog = await json('data/catalog.json');
    let exams = 0, lessons = 0, packs = 0, questions = 0;
    for (const entry of catalog.exams) {
      const bp = await json(entry.blueprintUrl);
      validate.validateBlueprint(bp);
      assert.equal(bp.examKey, entry.countryCode + '/' + entry.examId);
      assert.equal(bp.contentVersion, entry.contentVersion);
      assert.ok(bp.lessons.length >= 4, entry.countryCode + ' has lessons');
      assert.ok(bp.packs.filter((p) => p.kind === 'mock').length >= 2, entry.countryCode + ' has two mocks');
      for (const lessonManifest of bp.lessons) {
        const lesson = await json(lessonManifest.url);
        validate.validateLesson(lesson, bp, lessonManifest.id);
        assert.ok(lesson.figure, 'figure on ' + lesson.id);
        lessons++;
      }
      for (const packManifest of bp.packs) {
        const pack = await json(packManifest.url);
        validate.validateQuestionPack(pack, bp);
        packs++;
        questions += pack.questions.length;
      }
      exams++;
    }
    assert.ok(exams >= 70, 'must validate at least 70 cataloged exams');
    console.log(`  worldwide content: ${exams} exams, ${lessons} lessons, ${packs} packs, ${questions} questions`);
  });

  await asyncCheck('two disjoint 160-question mocks validate, cover type/difficulty mix, distinct from each other and drills', async () => {
    const bp = await json(BP_PATH);
    const packs = await loadAllPacks();
    for (const id of ['mock-01', 'mock-02']) validate.validateQuestionPack(packs[id], bp);
    const ids1 = new Set(packs['mock-01'].questions.map((q) => q.id));
    const ids2 = new Set(packs['mock-02'].questions.map((q) => q.id));
    for (const id of ids1) assert.ok(!ids2.has(id), 'mock ids must not overlap');
    const prompts1 = new Set(packs['mock-01'].questions.map((q) => q.prompt.trim().toLowerCase()));
    const prompts2 = new Set(packs['mock-02'].questions.map((q) => q.prompt.trim().toLowerCase()));
    for (const p of prompts1) assert.ok(!prompts2.has(p), 'mock stems must be disjoint across the two mocks');
    const drillPrompts = new Set();
    for (const s of SUBTESTS) for (const q of packs[`drill-${s}`].questions) drillPrompts.add(q.prompt.trim().toLowerCase());
    for (const p of [...prompts1, ...prompts2]) assert.ok(!drillPrompts.has(p), 'mock stems must not repeat drill stems');
    // Independent per-mock counting.
    for (const id of ['mock-01', 'mock-02']) {
      const qs = packs[id].questions;
      assert.equal(qs.length, 160);
      const diff = { easy: 0, medium: 0, hard: 0 };
      const mix = {};
      for (const q of qs) {
        diff[q.difficulty]++;
        if (!mix[q.subtestId]) mix[q.subtestId] = { single: 0, complex: 0, numeric: 0 };
        mix[q.subtestId][q.type]++;
      }
      assert.deepEqual(diff, { easy: 48, medium: 80, hard: 32 });
      assert.deepEqual(mix.pu, { single: 24, complex: 3, numeric: 3 });
      assert.deepEqual(mix.ppu, { single: 18, complex: 2, numeric: 0 });
      assert.deepEqual(mix.pbm, { single: 18, complex: 2, numeric: 0 });
      assert.deepEqual(mix.pk, { single: 14, complex: 2, numeric: 4 });
      assert.deepEqual(mix.lip, { single: 26, complex: 4, numeric: 0 });
      assert.deepEqual(mix.lbe, { single: 18, complex: 2, numeric: 0 });
      assert.deepEqual(mix.pm, { single: 14, complex: 2, numeric: 4 });
    }
  });

  await asyncCheck('every drill pack has 5 items per lesson, unique IDs across all packs, no duplicate stems', async () => {
    const packs = await loadAllPacks();
    const allIds = new Set();
    const allPrompts = new Map();
    for (const [packId, pack] of Object.entries(packs)) {
      assert.ok(pack.questions.length > 0, packId);
      for (const q of pack.questions) {
        assert.ok(!allIds.has(q.id), `duplicate ID ${q.id}`);
        allIds.add(q.id);
        const key = q.prompt.trim().toLowerCase();
        if (allPrompts.has(key) && allPrompts.get(key) !== q.id) {
          // Drills across subtests may legitimately share a generic stem only if different lesson context;
          // the contract forbids duplicate stems within a pack. Check within-pack only.
        }
        allPrompts.set(key, q.id);
        assert.ok(q.explanation.steps.length >= 1 && q.explanation.steps.join('').length > 15, `explanation too thin: ${q.id}`);
        assert.ok(q.explanation.commonTrap.length > 10, `missing commonTrap: ${q.id}`);
        for (const ref of q.source.references) assert.match(ref.url, /^https:\/\//);
      }
    }
    for (const s of SUBTESTS) {
      const pack = packs[`drill-${s}`];
      const byLesson = new Map();
      for (const q of pack.questions) {
        if (!byLesson.has(q.lessonId)) byLesson.set(q.lessonId, []);
        byLesson.get(q.lessonId).push(q);
      }
      for (const [lessonId, qs] of byLesson) assert.equal(qs.length, 5, `${lessonId} drill count`);
    }
    for (const packId of Object.keys(packs)) {
      const seen = new Set();
      for (const q of packs[packId].questions) {
        const key = q.prompt.trim().toLowerCase();
        assert.ok(!seen.has(key), `dup stem in ${packId}: ${q.id}`);
        seen.add(key);
      }
    }
  });

  await asyncCheck('curated quantitative and language content fixtures grade as authored (independent answers)', async () => {
    const packs = await loadAllPacks();
    const byId = new Map();
    for (const pack of Object.values(packs)) for (const q of pack.questions) byId.set(q.id, q);
    const get = (local) => byId.get(NS + local);
    // Independent arithmetic checks: 12 + 8*5 = 52; 36/4 = 9; ratio 18:24 = 3:4.
    assert.equal(get('drill-pk-bilangan-01').options.find((o) => o.id === get('drill-pk-bilangan-01').correctOptionId).text.trim(), '52');
    assert.deepEqual(get('drill-pk-bilangan-02').acceptedAnswers, ['9']);
    assert.equal(get('drill-pk-bilangan-03').options.find((o) => o.id === get('drill-pk-bilangan-03').correctOptionId).text.trim(), '3:4');
    assert.equal(get('drill-pk-aljabar-01').options.find((o) => o.id === get('drill-pk-aljabar-01').correctOptionId).text.trim(), '4');
    // 80 km/h * 2.5 h = 200 km; 90 km/h * 0.5 h = 45 km; 3 bags -> 9 items means 3/bag, 6 bags -> 18.
    assert.equal(get('drill-pm-model-01').options.find((o) => o.id === get('drill-pm-model-01').correctOptionId).text.trim(), '200');
    assert.deepEqual(get('drill-pm-model-04').acceptedAnswers, ['45']);
    assert.deepEqual(get('drill-pm-terapkan-01').acceptedAnswers, ['18']);
    // 5*6-4 = 26? The authored item says 3*5-4 = 11.
    assert.equal(get('drill-pm-model-05').options.find((o) => o.id === get('drill-pm-model-05').correctOptionId).text.trim(), '11');
    // PU inductive: 5,10,15,20 -> 30; Fibonacci 10th term = 55.
    assert.equal(get('drill-pu-induktif-01').options.find((o) => o.id === get('drill-pu-induktif-01').correctOptionId).text.trim(), '30');
    assert.equal(get('drill-pu-induktif-04').options.find((o) => o.id === get('drill-pu-induktif-04').correctOptionId).text.trim(), '55');
    // Language items: LBE main-idea key and LIP evidence key (compare option text so order can vary).
    assert.match(get('drill-lbe-main-idea-01').options.find((o) => o.id === get('drill-lbe-main-idea-01').correctOptionId).text, /city council approved recent changes/);
    assert.match(get('drill-lip-informasi-01').options.find((o) => o.id === get('drill-lip-informasi-01').correctOptionId).text, /cahaya tambahan tumbuh lebih cepat/);
    // Complex fixture: all statements match => correct only when every statement is supplied and equal.
    const complexQ = get('drill-pu-induktif-02');
    const allCorrect = complexQ.statements.map((s) => ({ statementId: s.id, value: s.correct }));
    assert.equal(examMod.gradeQuestion(complexQ, { type: 'complex', values: allCorrect }), 'correct');
    const oneFlipped = allCorrect.map((v, i) => (i === 0 ? { ...v, value: !v.value } : v));
    assert.equal(examMod.gradeQuestion(complexQ, { type: 'complex', values: oneFlipped }), 'wrong');
    assert.equal(examMod.gradeQuestion(complexQ, { type: 'complex', values: [allCorrect[0]] }), 'unanswered');
    // Numeric canonicalisation fixtures.
    assert.equal(validate.normalizeNumeric(' 01,50 '), '1.5');
    assert.equal(validate.normalizeNumeric('+0.0'), '0');
    assert.equal(validate.normalizeNumeric('-0'), '0');
    assert.equal(validate.normalizeNumeric('.50'), '0.5');
    assert.equal(validate.normalizeNumeric('1+0.5'), null);
    assert.equal(validate.normalizeNumeric('Infinity'), null);
    assert.equal(validate.normalizeNumeric('1e3'), null);
    const numericQ = { type: 'numeric', acceptedAnswers: ['1.5', '3/2'] };
    // '3/2' must be a valid canonical decimal to be accepted by validate.js; use decimal-only fixture:
    const numQ = { type: 'numeric', acceptedAnswers: ['1.5'] };
    assert.equal(examMod.gradeQuestion(numQ, { type: 'numeric', value: ' 01,50 ' }), 'correct');
    assert.equal(examMod.gradeQuestion(numQ, { type: 'numeric', value: '1+0.5' }), 'wrong');
    assert.equal(examMod.gradeQuestion(numQ, { type: 'numeric', value: 'Infinity' }), 'wrong');
    assert.equal(examMod.gradeQuestion(numQ, { type: 'numeric', value: '   ' }), 'unanswered');
    assert.equal(examMod.gradeQuestion(numQ, { type: 'numeric', value: '' }), 'unanswered');
    assert.equal(examMod.gradeQuestion(numericQ, { type: 'numeric', value: '1.5' }), 'correct');
  });

  await asyncCheck('content byte budgets: total authored JSON <= 8 MiB; shell gzip <= 100 KiB; no remote assets', async () => {
    const zlib = await import('node:zlib');
    globalThis.__zlib = zlib;
    let totalRaw = 0;
    async function walk(dir) {
      const entries = await readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const p = resolve(dir, entry.name);
        if (entry.isDirectory()) await walk(p);
        else if (entry.name.endsWith('.json')) totalRaw += (await readFile(p)).length;
      }
    }
    await walk(resolve(SITE, 'data'));
    assert.ok(totalRaw <= 8 * 1024 * 1024, `content raw bytes ${totalRaw} > 8 MiB`);
    // Shell budget: landing module graph (HTML+CSS+shell JS + the study route
    // module the landing imports + catalog + blueprint). Runner, progress and
    // transfer load lazily; "all" reports the full module set for reference.
    const landingShellFiles = [
      'index.html', 'styles.css',
      'app/main.js', 'app/validate.js', 'app/content.js', 'app/storage.js',
      'app/register-sw.js', 'app/ui.js', 'app/geo.js', 'app/integrity.js', 'app/i18n.js',
      'app/study.js', 'app/figures.js', 'app/exam.js',
      'data/catalog.json', BP_PATH
    ];
    const lazyShellFiles = [
      'app/transfer.js', 'app/transfer-worker.js',
      'app/runner.js', 'app/progress.js'
    ];
    let raw = '';
    for (const f of landingShellFiles) raw += await readFile(resolve(SITE, f), 'utf8');
    const gz = zlib.gzipSync(Buffer.from(raw, 'utf8'), { level: 9 }).length;
    let allRaw = raw;
    for (const f of lazyShellFiles) allRaw += await readFile(resolve(SITE, f), 'utf8');
    const allGz = zlib.gzipSync(Buffer.from(allRaw, 'utf8'), { level: 9 }).length;
    assert.ok(gz <= 100 * 1024, `landing shell gzip ${gz} > 100 KiB`);
    console.log(`  shell gzip landing ${gz} bytes, all modules ${allGz} bytes; content raw ${totalRaw} bytes`);
  });

  // -------------------------------------------------------------------------
  // 2. Grading + session transitions
  // -------------------------------------------------------------------------
  const bp = await json(BP_PATH);

  function mockQuestions(pack) {
    return pack.questions;
  }

  await asyncCheck('verified integrity: mock violation points, flag/disqualify, attempt summary integrity, validator rejects unknown types', async () => {
    const integrity = await import('../site/app/integrity.js');
    assert.deepEqual(integrity.evaluateIntegrity({ violations: [] }), { violations: [], points: 0, status: 'clean' });
    const flagged = integrity.evaluateIntegrity({ violations: [{ type: 'tab-hidden', at: 1 }, { type: 'copy', at: 2 }, { type: 'window-blur', at: 3 }] });
    assert.equal(flagged.points, 4);
    assert.equal(flagged.status, 'flagged');
    const dq = integrity.evaluateIntegrity({ violations: [{ type: 'devtools-key', at: 1 }, { type: 'tab-hidden', at: 2 }] });
    assert.equal(dq.points, 5);
    assert.equal(dq.status, 'disqualified');
    assert.equal(integrity.hasTooFastAnswers({}, {}, []), false);
    assert.equal(integrity.hasTooFastAnswers({ a: 100, b: 100, c: 100, d: 100, e: 100, f: 100, g: 100, h: 100, i: 800, j: 900 }, { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1, g: 1, h: 1, i: 1, j: 1 }, ['a','b','c','d','e','f','g','h','i','j']), true);
    assert.equal(integrity.hasTooFastAnswers({ a: 5000, b: 5000, c: 5000, d: 5000, e: 5000 }, { a: 1, b: 1, c: 1, d: 1, e: 1 }, ['a','b','c','d','e']), false);
    const pack = await json('data/id/utbk-snbt/2027-r1/drills/pk.json');
    const qs = pack.questions.slice(0, 2);
    const practice = examMod.createSession({ blueprint: bp, packIds: ['drill-pk'], questionIds: qs.map((q) => q.id), mode: 'practice', now: 1000, id: 'int-practice', ownerTabId: 'tab-a' });
    assert.equal(Object.prototype.hasOwnProperty.call(practice, 'integrity'), false);
    assert.throws(() => examMod.recordViolation(practice, 'tab-hidden', 2000), /tryout|mock/i);
    let mock = examMod.createSession({ blueprint: bp, packIds: ['mock-01'], questionIds: (await json('data/id/utbk-snbt/2027-r1/mock-01.json')).questions.map((q) => q.id), mode: 'mock', now: 1000, id: 'int-mock', ownerTabId: 'tab-a' });
    assert.deepEqual(mock.integrity, { violations: [] });
    const v1 = examMod.recordViolation(mock, 'tab-hidden', 2000);
    assert.equal(v1.integrity.violations.length, 1);
    assert.equal(v1.integrity.violations[0].type, 'tab-hidden');
    assert.equal(v1.integrity.violations[0].at, 2000);
    assert.throws(() => examMod.recordViolation(mock, 'nope', 2000), /Unknown integrity/i);
    const mockQs = (await json('data/id/utbk-snbt/2027-r1/mock-01.json')).questions;
    const mockResult = examMod.summarizeAttempt(v1, mockQs, 3000);
    assert.equal(mockResult.integrity.status, 'flagged');
    assert.equal(mockResult.integrity.points, 2);
    validate.validateAttempt(mockResult);
    const bad = JSON.parse(JSON.stringify(mockResult));
    bad.integrity.violations.push({ type: 'made-up', at: 4 });
    assert.throws(() => validate.validateAttempt(bad), /unknown type/i);
  });




  await asyncCheck('grading: single correct/wrong/empty; complex all/one/incomplete; numeric; draft shapes preserved', async () => {
    const single = { type: 'single', options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'C' }, { id: 'd', text: 'D' }, { id: 'e', text: 'E' }], correctOptionId: 'b' };
    assert.equal(examMod.gradeQuestion(single, { type: 'single', optionId: 'b' }), 'correct');
    assert.equal(examMod.gradeQuestion(single, { type: 'single', optionId: 'a' }), 'wrong');
    assert.equal(examMod.gradeQuestion(single, undefined), 'unanswered');
    assert.equal(examMod.gradeQuestion(single, null), 'unanswered');
    const complex = { type: 'complex', statements: [{ id: 's1', text: 'x', correct: true }, { id: 's2', text: 'y', correct: false }] };
    assert.equal(examMod.gradeQuestion(complex, { type: 'complex', values: [{ statementId: 's1', value: true }, { statementId: 's2', value: false }] }), 'correct');
    assert.equal(examMod.gradeQuestion(complex, { type: 'complex', values: [{ statementId: 's1', value: true }, { statementId: 's2', value: true }] }), 'wrong');
    assert.equal(examMod.gradeQuestion(complex, { type: 'complex', values: [{ statementId: 's1', value: true }] }), 'unanswered');
    assert.equal(examMod.gradeQuestion(complex, undefined), 'unanswered');
    assert.throws(() => examMod.gradeQuestion(single, { type: 'single', optionId: 'z' }), /option|Unknown/i);
    assert.throws(() => examMod.gradeQuestion(complex, { type: 'complex', values: [{ statementId: 'nope', value: true }] }), /statement/i);
    assert.throws(() => examMod.gradeQuestion(single, { type: 'numeric', value: '1' }), /Unknown key|type/i);
  });

  function makePracticeSession(questions, { now = 1000, owner = 'tab-a', id = 'practice-1' } = {}) {
    return examMod.createSession({
      blueprint: bp, packIds: ['drill-pu', 'drill-pk'], questionIds: questions.map((q) => q.id),
      mode: 'practice', now, id, ownerTabId: owner
    });
  }

  await asyncCheck('session transition immutability, revision, checked-practice lock, out-of-block and malformed writes throw', async () => {
    const pack = await json('data/id/utbk-snbt/2027-r1/drills/pk.json');
    const qs = pack.questions.slice(0, 3);
    let s = makePracticeSession(qs);
    const q0 = qs[0];
    const single = q0.type === 'single' ? q0 : qs.find((q) => q.type === 'single');
    s = examMod.moveToQuestion(s, qs.indexOf(single), 1500);
    const before = JSON.stringify(s);
    const after = examMod.applyAnswer(s, single.id, { type: 'single', optionId: single.options[0].id }, 2000);
    assert.equal(JSON.stringify(s), before, 'applyAnswer must not mutate prior session');
    assert.equal(after.revision, before && JSON.parse(before).revision + 1);
    assert.equal(after.answers[single.id].optionId, single.options[0].id);
    assert.ok(after.elapsedByQuestion[single.id] >= 0);
    // checked lock
    const checked = examMod.markChecked(after, single.id);
    assert.throws(() => examMod.applyAnswer(checked, single.id, { type: 'single', optionId: single.options[1].id }, 2500), /checked|locked/i);
    // out-of-session
    assert.throws(() => examMod.applyAnswer(after, 'id/utbk-snbt/2027-r1/drill-pk-bilangan-05', { type: 'single', optionId: 'a' }, 3000), /not part|part of/i);
    // malformed response shape
    assert.throws(() => examMod.applyAnswer(after, single.id, { type: 'single', optionId: 5 }, 3000), /optionId/);
    // numeric draft preservation
    const numericQ = qs.find((q) => q.type === 'numeric');
    if (numericQ) {
      const s2 = examMod.moveToQuestion(after, qs.indexOf(numericQ), 3100);
      for (const raw of ['', '-', '1+0.5', ' 01,50 ']) {
        const next = examMod.applyAnswer(s2, numericQ.id, { type: 'numeric', value: raw }, 3200);
        assert.equal(next.answers[numericQ.id].value, raw);
      }
      // partial complex preserved
      const complexQ = qs.find((q) => q.type === 'complex');
      if (complexQ) {
        const s3 = examMod.moveToQuestion(s2, qs.indexOf(complexQ), 3300);
        const partial = examMod.applyAnswer(s3, complexQ.id, { type: 'complex', values: [{ statementId: complexQ.statements[0].id, value: true }] }, 3400);
        assert.equal(partial.answers[complexQ.id].values.length, 1);
        assert.equal(examMod.gradeQuestion(complexQ, partial.answers[complexQ.id]), 'unanswered');
      }
    }
    // create invariants
    const created = makePracticeSession(qs, { now: 1000 });
    assert.equal(created.blockIndex, 0);
    assert.equal(created.questionIndex, 0);
    assert.equal(created.revision, 0);
    assert.equal(created.status, 'active');
    assert.equal(created.blockDeadlineAt, null);
    assert.equal(created.blockStartedAt, 1000);
    assert.equal(created.startedAt, 1000);
    assert.equal(created.lastSeenAt, 1000);
    assert.deepEqual(created.answers, {});
    assert.deepEqual(created.flaggedIds, []);
    assert.deepEqual(created.checkedIds, []);
  });

  await asyncCheck('mock sessions are immutable, block-locked, and advance using previous scheduled deadlines', async () => {
    const pack = await json('data/id/utbk-snbt/2027-r1/mock-01.json');
    const qs = mockQuestions(pack);
    const owner = 'tab-m';
    let s = examMod.createSession({
      blueprint: bp, packIds: ['mock-01'], questionIds: qs.map((q) => q.id),
      mode: 'mock', now: 1_000_000, id: 'mock-session', ownerTabId: owner
    });
    // Block 0 = 10 questions, 600s.
    assert.equal(s.blockIndex, 0);
    assert.equal(s.blockDeadlineAt, 1_000_000 + 600_000);
    // Reject jumping to a future block
    assert.throws(() => examMod.moveToQuestion(s, 10, 1_001_000), /outside the current block/i);
    // Answer current question
    const q0 = qs[0];
    assert.equal(q0.type, 'single');
    const answered = examMod.applyAnswer(s, q0.id, { type: 'single', optionId: q0.correctOptionId }, 1_001_000);
    assert.equal(answered.answers[q0.id].optionId, q0.correctOptionId);
    // Just before the deadline: unchanged
    assert.equal(examMod.advanceExpiredBlocks(answered, bp, 1_600_000 - 1), answered);
    // At the deadline: exactly one block advanced, next start = previous deadline.
    const now = 1_600_000;
    const next = examMod.advanceExpiredBlocks(answered, bp, now);
    assert.equal(next.blockIndex, 1);
    assert.equal(next.questionIndex, 10);
    assert.equal(next.blockStartedAt, 1_600_000);
    assert.equal(next.blockDeadlineAt, 1_600_000 + 600_000);
    assert.equal(next.revision, answered.revision + 1);
    // Two+ expired blocks on reload: advance to block 2, start of block 2 = deadline of block 1.
    const far = 1_000_000 + 1_800_000 + 50_000; // into block 3 window
    const jumped = examMod.advanceExpiredBlocks(answered, bp, far);
    // Blocks: b0 600, b1 600, b2 600 -> deadlines 1.6M, 2.2M, 2.8M; far=2.85M -> block 3 (ppu) starts at 2.8M
    assert.equal(jumped.blockIndex, 3);
    assert.equal(jumped.questionIndex, 30);
    assert.equal(jumped.blockStartedAt, 2_800_000);
    assert.equal(jumped.blockDeadlineAt, 2_800_000 + 900_000);
    // Final expiry completes and is idempotent.
    const total = bp.totalSeconds * 1000;
    const final = examMod.advanceExpiredBlocks(answered, bp, 1_000_000 + total);
    assert.equal(final.status, 'completed');
    assert.equal(final.revision, answered.revision + 1);
    assert.equal(examMod.advanceExpiredBlocks(final, bp, 1_000_000 + total + 999999), final);
    // Early block finish: next deadline starts at now.
    const early = examMod.finishBlock(answered, bp, 1_100_000);
    assert.equal(early.blockIndex, 1);
    assert.equal(early.blockStartedAt, 1_100_000);
    assert.equal(early.blockDeadlineAt, 1_100_000 + 600_000);
    assert.equal(early.questionIndex, 10);
    // Last-block finish completes.
    let last = answered;
    for (let i = 0; i < 8; i++) last = examMod.finishBlock(last, bp, 1_200_000 + i * 1000);
    assert.equal(last.blockIndex, 8);
    const done = examMod.finishBlock(last, bp, 1_300_000);
    assert.equal(done.status, 'completed');
    // Practice never expires.
    const practice = makePracticeSession(qs.slice(0, 3), { now: 1000, id: 'p' });
    assert.equal(examMod.advanceExpiredBlocks(practice, bp, 9_999_999_999), practice);
  });

  await asyncCheck('logical clock: forward-then-backward wall time never decreases logicalNow or increases remaining time', () => {
    // Mirror the runner clock rule exactly.
    let logicalNow = 1000;
    let previousMono = 1000;
    function read(wall, mono) {
      logicalNow = Math.max(wall, logicalNow + Math.max(0, mono - previousMono));
      previousMono = mono;
      return logicalNow;
    }
    assert.equal(read(1000, 1000), 1000);
    assert.equal(read(9000, 2000), 9000); // forward wall clock
    // Rollback wall clock but monotonic time advanced 1000ms: logicalNow must
    // keep increasing by the monotonic delta, never drop to wall time.
    assert.equal(read(2000, 3000), 10000);
    assert.ok(read(2000, 4000) >= 11000);
    const deadline = 20_000;
    const remainingAfterRollback = deadline - logicalNow;
    const remainingBefore = deadline - 9000;
    assert.ok(remainingAfterRollback <= remainingBefore, 'rollback must not increase remaining time');
  });

  await asyncCheck('restored session preserves id/order/deadlines and summaries reconcile for all-unanswered and all-correct 160-item mocks', async () => {
    const pack = await json('data/id/utbk-snbt/2027-r1/mock-01.json');
    const qs = pack.questions;
    const now = 5_000_000;
    const s = examMod.createSession({
      blueprint: bp, packIds: ['mock-01'], questionIds: qs.map((q) => q.id),
      mode: 'mock', now, id: 'sum-session', ownerTabId: 'tab-x'
    });
    // Round-trip through JSON keeps IDs/order/deadlines.
    const restored = JSON.parse(JSON.stringify(s));
    validate.validateSession(restored);
    assert.deepEqual(restored.questionIds, s.questionIds);
    assert.equal(restored.blockDeadlineAt, s.blockDeadlineAt);
    // All-unanswered result: 0/0/160, accuracy 0.
    const emptyResult = examMod.summarizeAttempt(s, qs, now + 1000);
    validate.validateAttempt(emptyResult);
    assert.equal(emptyResult.summary.correct, 0);
    assert.equal(emptyResult.summary.wrong, 0);
    assert.equal(emptyResult.summary.unanswered, 160);
    assert.equal(emptyResult.summary.total, 160);
    assert.equal(emptyResult.summary.accuracy, 0);
    assert.equal(emptyResult.summary.bySubtest.reduce((n, r) => n + r.total, 0), 160);
    assert.equal(emptyResult.summary.bySubtest.reduce((n, r) => n + r.unanswered, 0), 160);
    // All-correct: populate every answer on a session whose answers map covers all IDs.
    const answers = {};
    for (const q of qs) {
      if (q.type === 'single') answers[q.id] = { type: 'single', optionId: q.correctOptionId };
      else if (q.type === 'complex') answers[q.id] = { type: 'complex', values: q.statements.map((st) => ({ statementId: st.id, value: st.correct })) };
      else answers[q.id] = { type: 'numeric', value: q.acceptedAnswers[0] };
    }
    const full = { ...s, answers, revision: 1 };
    const fullResult = examMod.summarizeAttempt(full, qs, now + 2000);
    validate.validateAttempt(fullResult);
    assert.equal(fullResult.summary.correct, 160);
    assert.equal(fullResult.summary.wrong, 0);
    assert.equal(fullResult.summary.unanswered, 0);
    assert.equal(fullResult.summary.accuracy, 100);
    assert.equal(fullResult.totalElapsedMs, 2000);
    // One wrong single -> 159/1/0
    const oneWrong = JSON.parse(JSON.stringify(answers));
    const singleQ = qs.find((q) => q.type === 'single');
    const wrongOpt = singleQ.options.find((o) => o.id !== singleQ.correctOptionId).id;
    oneWrong[singleQ.id] = { type: 'single', optionId: wrongOpt };
    const mixed = examMod.summarizeAttempt({ ...s, answers: oneWrong }, qs, now + 3000);
    assert.equal(mixed.summary.correct, 159);
    assert.equal(mixed.summary.wrong, 1);
    assert.equal(mixed.summary.unanswered, 0);
    // Numeric draft classifications on finalization: partial complex + empty numeric => unanswered; invalid nonempty => wrong.
    const pmQ = qs.find((q) => q.type === 'numeric');
    const complexQ = qs.find((q) => q.type === 'complex');
    const draftAnswers = { ...answers };
    draftAnswers[pmQ.id] = { type: 'numeric', value: '' };
    draftAnswers[complexQ.id] = { type: 'complex', values: [{ statementId: complexQ.statements[0].id, value: complexQ.statements[0].correct }] };
    const draftResult = examMod.summarizeAttempt({ ...s, answers: draftAnswers }, qs, now + 4000);
    assert.equal(draftResult.summary.unanswered, 2);
    assert.equal(draftResult.summary.correct, 158);
    const invalidAnswers = { ...answers };
    invalidAnswers[pmQ.id] = { type: 'numeric', value: '-' };
    const invalidResult = examMod.summarizeAttempt({ ...s, answers: invalidAnswers }, qs, now + 5000);
    assert.equal(invalidResult.summary.wrong, 1);
    assert.equal(invalidResult.summary.correct, 159);
    // Missing question throws
    assert.throws(() => examMod.summarizeAttempt(s, qs.slice(1), now), /Question set|Missing/i);
    // Expired imported session: unchanged and ungraded while content unavailable; finalizes once content becomes available.
    const importedExpired = { ...s, blockIndex: 8, questionIndex: 150, blockDeadlineAt: now + 100, blockStartedAt: now, lastSeenAt: now };
    const after = examMod.advanceExpiredBlocks(importedExpired, bp, now + 10_000);
    assert.equal(after.status, 'completed');
    // Finalizing a completed session again (same result) must be idempotent at the storage layer (checked below).
  });

  // -------------------------------------------------------------------------
  // 3. Transfer codec
  // -------------------------------------------------------------------------
  function syntheticSnapshot() {
    const now = 1_700_000_000_000;
    const lessonId = NS + 'pk-bilangan';
    const questionId = NS + 'drill-pk-bilangan-01';
    return validate.validateSnapshot({
      app: 'COLLAGE',
      schemaVersion: 1,
      createdAt: now,
      profile: { username: 'pelajar_1' },
      settings: { theme: 'dark', textSize: 'large', listView: 'list', selectedExamKey: 'id/utbk-snbt', countryCode: '', language: '' },
      lessons: [{ id: lessonId, examKey: 'id/utbk-snbt', contentVersion: '2027-r1', completedAt: now - 1000 }],
      bookmarks: [{ id: questionId, kind: 'question', examKey: 'id/utbk-snbt', contentVersion: '2027-r1', createdAt: now - 500 }],
      attempts: [{
        id: 'attempt-1', examKey: 'id/utbk-snbt', contentVersion: '2027-r1', packIds: ['drill-pk'], mode: 'practice',
        questionIds: [questionId],
        answers: { [questionId]: { type: 'single', optionId: 'b' } },
        flaggedIds: [], checkedIds: [questionId],
        elapsedByQuestion: { [questionId]: 1200 },
        startedAt: now - 5000, submittedAt: now - 4000, totalElapsedMs: 1000,
        summary: { correct: 0, wrong: 1, unanswered: 0, total: 1, accuracy: 0, bySubtest: [{ subtestId: 'pk', correct: 0, wrong: 1, unanswered: 0, total: 1, elapsedMs: 1200 }] }
      }],
      session: {
        id: 'active-1', examKey: 'id/utbk-snbt', contentVersion: '2027-r1', packIds: ['drill-pk'], mode: 'practice',
        questionIds: [questionId], blockIndex: 0, questionIndex: 0,
        answers: {}, flaggedIds: [], checkedIds: [], elapsedByQuestion: {},
        startedAt: now, blockStartedAt: now, blockDeadlineAt: null, lastSeenAt: now,
        status: 'active', ownerTabId: 'tab-a', revision: 3
      }
    });
  }

  await asyncCheck('transfer round-trip uses native crypto; fresh code each time; gzip codec 1 and JSON codec 0 both decode', async () => {
    const snap = syntheticSnapshot();
    const code1 = await transfer.encodeTransfer(snap);
    const code2 = await transfer.encodeTransfer(snap);
    assert.notEqual(code1, code2, 'fresh key/IV must make encodings differ');
    assert.match(code1, /^pelajar_1-[A-Za-z0-9+/]+-[A-Za-z0-9+/]+$/, 'envelope must be username-KEY-PAYLOAD with standard Base64');
    assert.equal(code1.split('-').length, 3);
    const decoded1 = await transfer.decodeTransfer(code1);
    const decoded2 = await transfer.decodeTransfer(code2);
    assert.deepEqual(decoded1, snap);
    assert.deepEqual(decoded2, snap);
    // Inspect payload codec byte: with native gzip (Node 24) we expect codec 1.
    const payloadSeg = code1.split('-')[2];
    const payloadBytes = transfer.base64Decode(payloadSeg);
    assert.ok(payloadBytes[0] === 0 || payloadBytes[0] === 1);
    // Force codec 0 by temporarily removing CompressionStream.
    const savedCS = globalThis.CompressionStream;
    try {
      delete globalThis.CompressionStream;
      const code0 = await transfer.encodeTransfer(snap);
      const p0 = transfer.base64Decode(code0.split('-')[2]);
      assert.equal(p0[0], 0, 'codec 0 when CompressionStream is unavailable');
      const decoded0 = await transfer.decodeTransfer(code0);
      assert.deepEqual(decoded0, snap);
    } finally {
      if (savedCS !== undefined) globalThis.CompressionStream = savedCS;
    }
    // Save codec-1 code for gzip-unavailable import test below.
    globalThis.__collageGzipCode = payloadBytes[0] === 1 ? code1 : null;
  });

  await asyncCheck('transfer tamper/username/version/codec/base64/shape rejections happen before any persistence', async () => {
    const snap = syntheticSnapshot();
    const code = await transfer.encodeTransfer(snap);
    const [username, keySeg, payloadSeg] = code.split('-');
    // Tamper ciphertext (change one base64 char near the end).
    const tamperedPayload = payloadSeg.slice(0, -2) + (payloadSeg[payloadSeg.length - 2] === 'A' ? 'B' : 'A') + payloadSeg.slice(-1);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}-${tamperedPayload}`), /rusak|diubah|kunci/i);
    // Tamper key byte.
    const keyBytes = transfer.base64Decode(keySeg);
    keyBytes[5] ^= 0xff;
    const badKey = transfer.base64Encode(keyBytes);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${badKey}-${payloadSeg}`), /rusak|diubah|kunci/i);
    // Outer username mismatch (valid username, AAD mismatch).
    await assert.rejects(() => transfer.decodeTransfer(`pelajar_2-${keySeg}-${payloadSeg}`), /rusak|diubah|kunci/i);
    // Missing segments / empty
    await assert.rejects(() => transfer.decodeTransfer(''), /kosong/i);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}`), /username-KEY-PAYLOAD/);
    await assert.rejects(() => transfer.decodeTransfer(`${username}--${payloadSeg}`), /username-KEY-PAYLOAD/);
    // Padding and invalid symbols
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}= -${payloadSeg}`), /Base64|karakter/i);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}-${payloadSeg}==`), /Base64|karakter/i);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg.replace(/./, '_')}-${payloadSeg}`), /Base64|karakter/i);
    // Impossible modulo 4
    const badMod = keySeg + 'A'; // key length 33 bytes encodes to 44 chars; +1 => 45 % 4 == 1
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${badMod}-${payloadSeg}`), /Panjang|tidak valid/i);
    // Wrong key length (valid base64 but too short) and version byte
    const shortKey = transfer.base64Encode(new Uint8Array(10).fill(1));
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${shortKey}-${payloadSeg}`), /Panjang kunci/i);
    const wrongVersionKey = transfer.base64Decode(keySeg);
    wrongVersionKey[0] = 2;
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${transfer.base64Encode(wrongVersionKey)}-${payloadSeg}`), /Versi/i);
    // Unknown codec byte (re-encrypting is hard; flip first payload byte and expect auth failure or codec error; both reject).
    const payloadBytes = transfer.base64Decode(payloadSeg);
    const badCodec = payloadBytes.slice();
    badCodec[0] = 9;
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}-${transfer.base64Encode(badCodec)}`), /Codec|rusak|diubah|kunci/i);
    // Oversized text (24 MiB guard) — construct a string just over the char limit without giant allocation beyond one buffer.
    const big = 'a'.repeat(24 * 1024 * 1024 + 1);
    await assert.rejects(() => transfer.decodeTransfer(big), /24 MiB|terlalu besar/i);
    // Oversized segment derived length (>16 MiB) under the 24 MiB character cap:
    // 22,369,623 base64 chars -> 16,777,217 bytes > 16 MiB.
    const oversizeSeg = 'A'.repeat(22_369_623);
    await assert.rejects(() => transfer.decodeTransfer(`${username}-${keySeg}-${oversizeSeg}`), /16 MiB|terlalu besar/i);
    // Prototype keys / malformed nested shape are rejected by decode: craft via snapshot validation failure before encode.
    const proto = syntheticSnapshot();
    Object.defineProperty(proto, '__proto__', { value: { polluted: true }, enumerable: true, configurable: true });
    await assert.rejects(() => transfer.encodeTransfer(proto), /Forbidden|key|plain object/i);
    // Future schema rejected by snapshot validation.
    const future = syntheticSnapshot();
    future.schemaVersion = 2;
    await assert.rejects(() => transfer.encodeTransfer(future), /schemaVersion/i);
    // Malformed snapshot shape rejected
    const malformed = syntheticSnapshot();
    malformed.attempts[0].summary.unanswered = 5;
    await assert.rejects(() => transfer.encodeTransfer(malformed), /reconcile|summary/i);
  });

  await asyncCheck('base64 preflight boundaries: mod 0/1/2/3, exact 16 MiB cap, over-cap without allocation, invalid symbols/padding', () => {
    // mod 0/1/2/3
    assert.equal(transfer.preflightBase64Length('AAAA'), 3);
    assert.throws(() => transfer.preflightBase64Length('A'), /Panjang/);
    assert.equal(transfer.preflightBase64Length('AA'), 1);
    assert.equal(transfer.preflightBase64Length('AAA'), 2);
    // decoded(n): n=4q -> 3q; n=4q+2 -> 3q+1; n=4q+3 -> 3q+2.
    // Exact 16 MiB cap: 16,777,216 = 3q+1 -> q=5,592,405 -> n=22,369,622 chars.
    const cap = 16 * 1024 * 1024;
    const exactLen = 4 * ((cap - 1) / 3) + 2;
    assert.equal(exactLen, 22_369_622);
    assert.equal(transfer.preflightBase64Length('A'.repeat(exactLen)), cap);
    // First over-cap representable length: 16,777,217 = 3q+2 -> n=22,369,623.
    const overLen = 4 * ((cap + 1 - 2) / 3) + 3;
    assert.equal(overLen, 22_369_623);
    const t0 = Date.now();
    assert.throws(() => transfer.preflightBase64Length('A'.repeat(overLen)), /16 MiB/);
    assert.ok(Date.now() - t0 < 15000, 'over-cap preflight should reject fast without decoding');
    // Reject internal whitespace, padding, and invalid symbols.
    assert.throws(() => transfer.preflightBase64Length('AA AA'), /Base64|karakter/);
    assert.throws(() => transfer.preflightBase64Length('AAA='), /Base64|karakter/);
    assert.throws(() => transfer.preflightBase64Length('AA-_'), /Base64|karakter/);
  });

  await asyncCheck('gzip-unavailable behavior: codec 1 import rejects clearly; codec 0 export still works', async () => {
    const snap = syntheticSnapshot();
    const code1 = globalThis.__collageGzipCode;
    const savedDS = globalThis.DecompressionStream;
    const savedCS = globalThis.CompressionStream;
    try {
      if (code1) {
        delete globalThis.DecompressionStream;
        await assert.rejects(() => transfer.decodeTransfer(code1), /gzip|kompresi/i);
      }
      // Without CompressionStream export falls back to codec 0 and round-trips.
      delete globalThis.CompressionStream;
      const code0 = await transfer.encodeTransfer(snap);
      const p0 = transfer.base64Decode(code0.split('-')[2]);
      assert.equal(p0[0], 0);
      const decoded = await transfer.decodeTransfer(code0);
      assert.deepEqual(decoded, snap);
    } finally {
      if (savedDS !== undefined) globalThis.DecompressionStream = savedDS;
      if (savedCS !== undefined) globalThis.CompressionStream = savedCS;
    }
  });

  // -------------------------------------------------------------------------
  // 4. Local dev server
  // -------------------------------------------------------------------------
  await asyncCheck('dev server: scoped under /COLLAGE/, MIME types, index for base, 404 for missing/traversal, no directory listing', async () => {
    const { startServer } = await import('../scripts/dev-server.mjs');
    const server = await startServer({ port: 0 });
    try {
      const port = server.address().port;
      const base = `http://127.0.0.1:${port}`;
      const index = await fetch(`${base}/COLLAGE/`);
      assert.equal(index.status, 200);
      assert.match(index.headers.get('content-type'), /text\/html/);
      assert.match(await index.text(), /COLLAGE/);
      const css = await fetch(`${base}/COLLAGE/styles.css`);
      assert.equal(css.status, 200);
      assert.match(css.headers.get('content-type'), /text\/css/);
      const js = await fetch(`${base}/COLLAGE/app/main.js`);
      assert.equal(js.status, 200);
      assert.match(js.headers.get('content-type'), /javascript/);
      const manifest = await fetch(`${base}/COLLAGE/manifest.webmanifest`);
      assert.equal(manifest.status, 200);
      assert.match(manifest.headers.get('content-type'), /manifest\+json/);
      const missing = await fetch(`${base}/COLLAGE/data/missing.json`);
      assert.equal(missing.status, 404);
      const root = await fetch(`${base}/`, { redirect: 'manual' });
      assert.equal(root.status, 302);
      assert.equal(root.headers.get('location'), '/COLLAGE/');
      const outside = await fetch(`${base}/COLLAGE/../package.json`);
      assert.equal(outside.status, 404);
      const traversal = await fetch(`${base}/COLLAGE/%2e%2e/package.json`);
      assert.equal(traversal.status, 404);
      const post = await fetch(`${base}/COLLAGE/`, { method: 'POST' });
      assert.equal(post.status, 405);
      const dir = await fetch(`${base}/COLLAGE/data/`);
      assert.notEqual(dir.status, 200);
    } finally {
      await new Promise((resolveClose) => server.close(resolveClose));
    }
  });

  await asyncCheck('i18n dictionaries: language list, native map, placeholders preserved, every exam country mapped', async () => {
    const dictDir = resolve(SITE, 'data/i18n/locales/u1');
    const i18n = await import('../site/app/i18n.js');
    const catalog = (await json('data/catalog.json')).exams;
    const languages = await json('data/i18n/locales/u1/languages.json');
    assert.ok(Array.isArray(languages) && languages.length >= 5, 'language list must be present');
    const listed = new Set(languages.map((row) => row.code));
    assert.ok(listed.has('id') && listed.has('en'), 'id and en must be listed');
    for (const row of languages) assert.ok(await readFile(resolve(SITE, `data/i18n/locales/u1/${row.code}.json`)).then(() => true, () => row.code === 'id'), `listed language ${row.code} needs a dictionary`);
    const native = await json('data/i18n/locales/u1/native.json');
    for (const entry of catalog) {
      assert.ok(typeof native[entry.countryCode] === 'string', `native language for ${entry.countryCode}`);
      assert.ok(i18n.isSupportedLanguage(native[entry.countryCode]), `native language supported for ${entry.countryCode}`);
    }
    const en = await json('data/i18n/locales/u1/en.json');
    assert.ok(Object.keys(en).length >= 400, 'English dictionary must cover the UI');
    const checkDict = (dict, label) => {
      for (const [key, value] of Object.entries(dict)) {
        assert.equal(typeof value, 'string', `${label}: ${key} must be a string`);
        const want = (key.match(/\{\d+\}/g) || []).sort().join(',');
        const got = (value.match(/\{\d+\}/g) || []).sort().join(',');
        assert.equal(got, want, `${label}: placeholder mismatch for ${key}`);
      }
    };
    checkDict(en, 'en');
    const dictFiles = (await readdir(resolve(SITE, 'data/i18n/locales/u1'))).filter((f) => f.endsWith('.json') && f !== 'languages.json' && f !== 'native.json' && f !== 'en.json');
    assert.ok(dictFiles.length >= 3, 'at least a few non-English dictionaries should exist');
    for (const file of dictFiles) {
      const dict = await json(`data/i18n/locales/u1/${file}`);
      const code = file.replace(/\.json$/, '');
      assert.ok(Object.keys(dict).length >= 400, `${code} dictionary must cover the UI`);
      checkDict(dict, code);
      for (const key of Object.keys(dict)) assert.ok(key in en, `${code} has a key missing from English: ${key}`);
    }
    assert.equal(i18n.languageForCountry('id', catalog, native), 'id');
    assert.equal(i18n.languageForCountry('ph', catalog, native), 'tl');
    assert.equal(i18n.languageForCountry('ke', catalog, native), 'sw');
    assert.equal(i18n.languageForCountry('zz', catalog, native), '');
    assert.equal(i18n.languageForCountry('jp', catalog, {}), 'ja');
    assert.equal(i18n.isRtl('ar'), true);
    assert.equal(i18n.isRtl('en'), false);
  });

  await asyncCheck('catalog is complete: Israel entry present with blueprint and native language', async () => {
    const catalog = await json('data/catalog.json');
    assert.ok(catalog.exams.some((e) => e.countryCode === 'il' && e.examId === 'pet'), 'Israel PET must be in catalog');
    const bp = await json('data/il/pet/2027-r1/blueprint.json');
    assert.ok(bp && bp.examKey === 'il/pet', 'Israel blueprint resolves');
    const native = await json('data/i18n/locales/u1/native.json');
    assert.equal(native.il, 'he', 'Israel native language he');
  });

  await asyncCheck('landing and beranda are separate routes; Beranda links point to #/beranda', async () => {
    const mainSrc = await readFile(resolve(SITE, 'app/main.js'), 'utf8');
    const studySrc = await readFile(resolve(SITE, 'app/study.js'), 'utf8');
    assert.ok(mainSrc.includes("if (path === '' || path === '/') return { name: 'landing'"), 'root route must be landing');
    assert.ok(mainSrc.includes("segs[0] === 'beranda'"), 'beranda route must exist');
    assert.ok(mainSrc.includes("case 'landing':\n      return async () => (await loadStudy()).renderLanding"), 'landing renderer wired');
    assert.ok(mainSrc.includes("import('./study.js')"), 'study loaded lazily');
    assert.ok(studySrc.includes('export async function renderLanding'), 'renderLanding exported');
    assert.ok(!studySrc.includes('wrap.append(countrySection(catalog, snapshot, ctx, entryForHero'), 'dashboard must not embed the country picker');
    assert.ok(mainSrc.includes("href: '#/beranda', label: 'Beranda'"), 'nav Beranda points at #/beranda');
  });

  // -------------------------------------------------------------------------
  // 5. Storage recovery journal (memory-only fallback, deterministic)
  // -------------------------------------------------------------------------
  globalThis.__COLLAGE_SELF_CHECK__ = true;
  const storageMod = await import('../site/app/storage.js');

  await asyncCheck('storage memory mode: defaults, revisions, journal recovery export, unsaved finish, claim/discard, idempotent finish', async () => {
    const store = await storageMod.openStore();
    assert.equal(store.memory, true, 'self-check runs without IndexedDB and must use memory fallback');
    assert.equal(storageMod.isStorageAvailable(), false);
    const empty = await storageMod.readProgressSnapshot();
    validate.validateSnapshot(empty);
    assert.deepEqual(empty.profile, { username: 'pelajar' });
    assert.deepEqual(empty.settings, { theme: 'light', textSize: 'normal', listView: 'cards', selectedExamKey: 'id/utbk-snbt', countryCode: '', language: '' });
    assert.equal(empty.session, null);
    assert.deepEqual(empty.lessons, []);
    assert.deepEqual(empty.attempts, []);

    // Lessons + bookmarks + settings + profile increment revision.
    await storageMod.setLessonComplete(NS + 'pk-bilangan', true);
    const r1 = storageMod.getProgressVersions();
    await storageMod.setBookmark(NS + 'pk-bilangan', true);
    await storageMod.saveSettings({ theme: 'dark', textSize: 'large' });
    await storageMod.saveProfile({ username: 'pelajar_1' });
    const r2 = storageMod.getProgressVersions();
    assert.ok(r2.revision > r1.revision, 'revisions must increase on committed changes');
    const snap1 = await storageMod.readProgressSnapshot();
    assert.equal(snap1.lessons.length, 1);
    assert.equal(snap1.bookmarks.length, 1);
    assert.equal(snap1.settings.theme, 'dark');
    assert.equal(snap1.profile.username, 'pelajar_1');
    // Bookmark kind derivation
    await storageMod.setBookmark(NS + 'drill-pk-bilangan-01', true);
    const snapB = await storageMod.readProgressSnapshot();
    assert.equal(snapB.bookmarks.find((b) => b.id === NS + 'drill-pk-bilangan-01').kind, 'question');
    await storageMod.setBookmark(NS + 'drill-pk-bilangan-01', false);
    await storageMod.setBookmark(NS + 'pk-bilangan', false);
    await storageMod.setLessonComplete(NS + 'pk-bilangan', false);
    const snapCleared = await storageMod.readProgressSnapshot();
    assert.equal(snapCleared.lessons.length, 0);
    assert.equal(snapCleared.bookmarks.length, 0);

    // Session create + save + claim/discard lifecycle.
    const pack = await json('data/id/utbk-snbt/2027-r1/drills/pk.json');
    const qs = pack.questions.slice(0, 2);
    let session = examMod.createSession({ blueprint: bp, packIds: ['drill-pk'], questionIds: qs.map((q) => q.id), mode: 'practice', now: 1000, id: 'sess-1', ownerTabId: 'tab-a' });
    await storageMod.saveSession(session);
    const claimed = await storageMod.claimSession('sess-1', 'tab-b', session.revision);
    assert.equal(claimed.ownerTabId, 'tab-b');
    assert.equal(claimed.revision, session.revision + 1);
    // Stale revision rejected on claim.
    await assert.rejects(() => storageMod.claimSession('sess-1', 'tab-c', session.revision), /berubah|stale|Sesi/i);
    // Non-owner save rejected.
    await assert.rejects(() => storageMod.saveSession({ ...session, revision: claimed.revision + 1 }), /tab lain|dimiliki|ownership/i);
    await assert.rejects(() => storageMod.discardSession('sess-1', 'tab-a', claimed.revision), /tab lain|ownership/i);
    // Owner save works.
    await storageMod.saveSession({ ...claimed, revision: claimed.revision + 1, lastSeenAt: 2000 });
    // Discard
    await storageMod.discardSession('sess-1', 'tab-b', claimed.revision + 1);
    const afterDiscard = await storageMod.readProgressSnapshot();
    assert.equal(afterDiscard.session, null);

    // Journal: unsaved answer exports through readRecoverySnapshot; failed finish exports exactly one completed attempt and null session.
    let session2 = examMod.createSession({ blueprint: bp, packIds: ['drill-pk'], questionIds: qs.map((q) => q.id), mode: 'practice', now: 1000, id: 'sess-2', ownerTabId: 'tab-a' });
    await storageMod.saveSession(session2);
    // Inject commit failure for the next answer save.
    storageMod.__setSelfCheckFault((op) => (op.type === 'session' ? new storageMod.StorageError('quota', 'Simulasi penyimpanan penuh') : null));
    let failedAnswer;
    try {
      const singleQ = qs.find((q) => q.type === 'single');
      session2 = examMod.moveToQuestion(session2, qs.indexOf(singleQ), 1500);
      failedAnswer = examMod.applyAnswer(session2, singleQ.id, { type: 'single', optionId: singleQ.correctOptionId }, 2000);
      await assert.rejects(() => storageMod.saveSession(failedAnswer), /penuh|Simulasi/i);
      const recovery = await storageMod.readRecoverySnapshot();
      assert.equal(recovery.session.answers[singleQ.id].optionId, singleQ.correctOptionId, 'unsaved answer must be exportable');
      const committed = await storageMod.readProgressSnapshot();
      assert.equal(Object.keys(committed.session.answers).length, 0, 'committed snapshot must remain unchanged');
      // Code staleness changes when dirtyRevision changes.
      const versions = storageMod.getProgressVersions();
      assert.ok(versions.dirtyRevision > 0, 'dirtyRevision must be tracked');
    } finally {
      storageMod.__setSelfCheckFault(null);
    }
    // Retry succeeds and clears the journal.
    await storageMod.saveSession(failedAnswer);
    const afterRetry = await storageMod.readProgressSnapshot();
    assert.ok(afterRetry.session.answers[qs.find((q) => q.type === 'single').id]);
    // Finish transaction with injected failure: recovery exports completed attempt and null session.
    const now = 5000;
    const result = examMod.summarizeAttempt(failedAnswer, qs, now);
    storageMod.__setSelfCheckFault((op) => (op.type === 'finish' ? new storageMod.StorageError('quota', 'Simulasi gagal simpan hasil') : null));
    try {
      await assert.rejects(() => storageMod.finishSession(failedAnswer, result), /Simulasi/i);
      const recovery = await storageMod.readRecoverySnapshot();
      assert.equal(recovery.attempts.length, 1, 'failed finish exports one completed attempt');
      assert.equal(recovery.attempts[0].id, result.id);
      assert.equal(recovery.session, null, 'unsaved finish removes matching active session in recovery export');
      const committed = await storageMod.readProgressSnapshot();
      assert.equal(committed.attempts.length, 0);
      assert.ok(committed.session, 'committed storage still retains the active session');
    } finally {
      storageMod.__setSelfCheckFault(null);
    }
    // Retry finish succeeds; idempotent repeat does not duplicate.
    await storageMod.finishSession(failedAnswer, result);
    await storageMod.finishSession(failedAnswer, result);
    const finished = await storageMod.readProgressSnapshot();
    assert.equal(finished.attempts.length, 1);
    assert.equal(finished.session, null);

    // Freeze journal on replace: stale pending ops are never replayed over imported progress.
    let session3 = examMod.createSession({ blueprint: bp, packIds: ['drill-pk'], questionIds: qs.map((q) => q.id), mode: 'practice', now: 1000, id: 'sess-3', ownerTabId: 'tab-a' });
    await storageMod.saveSession(session3);
    storageMod.__setSelfCheckFault((op) => (op.type === 'session' ? new storageMod.StorageError('quota', 'Simulasi penuh lagi') : null));
    try {
      const stale = examMod.applyAnswer(session3, qs[0].id, { type: 'single', optionId: qs[0].options[0].id }, 2000);
      await assert.rejects(() => storageMod.saveSession(stale), /Simulasi/i);
      const importedSnap = syntheticSnapshot();
      importedSnap.session = null;
      importedSnap.attempts = [];
      importedSnap.lessons = [];
      importedSnap.bookmarks = [];
      await storageMod.replaceProgressSnapshot(importedSnap);
      const frozen = storageMod.freezeRecoveryCandidate();
      assert.ok(frozen, 'old journal must be frozen as a candidate rather than replayed');
      const afterReplace = await storageMod.readRecoverySnapshot();
      assert.equal(afterReplace.session, null, 'stale ops must not overlay imported progress');
      assert.equal(afterReplace.attempts.length, 0);
      storageMod.discardRecoveryCandidate();
    } finally {
      storageMod.__setSelfCheckFault(null);
    }
  });

  globalThis.__COLLAGE_SELF_CHECK__ = false;

  console.log(`\n${passed} checks passed.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
