// COLLAGE — UI language resolution and translation lookup.
// Indonesian source copy is the lookup key: t('Beranda'), tr`... ${x}`.
// Dictionaries: data/i18n/locales/u1/<code>.json (lazy, content-cached).
// Missing keys fall back to English, then the source copy. Default language =
// native language of the IP-detected country; settings.language overrides.
import { detectLocation } from './geo.js';

const CODE_LIST = 'id en ms th vi ja ko zh bn ne fr de es pt it nl sv nb da fi pl cs sk hu ro bg el tr ru uk am ar he fa kk uz mn ky hi ur tl si ta mi ga sw af'.split(' ');
const KNOWN = new Set(CODE_LIST);
const RTL = new Set(['ar', 'fa', 'he', 'ur']);
const DIR = '../data/i18n/locales/u1/';

let current = 'id';
let preference = '';
let dict = null;
let english = null;
const cache = new Map();
let pending = null;
let nativeMap = null;

function normalizeSubtag(raw) {
  const base = String(raw || '').toLowerCase().split('-')[0];
  if (base === 'in') return 'id';
  if (base === 'fil' || base === 'tl') return 'tl';
  if (base === 'no') return 'nb';
  if (base === 'iw') return 'he';
  return base;
}

export function isSupportedLanguage(code) {
  return KNOWN.has(normalizeSubtag(code));
}

export async function loadNativeMap() {
  if (nativeMap) return nativeMap;
  try {
    const res = await fetch(new URL(DIR + 'native.json', import.meta.url), { headers: { Accept: 'application/json' } });
    if (res && res.ok) {
      const parsed = await res.json();
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) nativeMap = parsed;
    }
  } catch (_) {
    nativeMap = null;
  }
  return nativeMap;
}

// Native language of a country: explicit native map first (PH -> tl, KE -> sw,
// MA -> ar), else the base subtag of the catalogue locale.
export function languageForCountry(countryCode, catalog, map = nativeMap) {
  const cc = String(countryCode || '').toLowerCase();
  const source = map && typeof map === 'object' ? map : nativeMap;
  if (source && typeof source[cc] === 'string' && KNOWN.has(source[cc])) return source[cc];
  if (!Array.isArray(catalog)) return '';
  const entry = catalog.find((e) => e && e.countryCode === cc);
  if (!entry || typeof entry.locale !== 'string') return '';
  const code = normalizeSubtag(entry.locale);
  return KNOWN.has(code) ? code : '';
}

function browserLanguage() {
  try {
    const list = (typeof navigator !== 'undefined' && Array.isArray(navigator.languages) && navigator.languages.length)
      ? navigator.languages
      : (typeof navigator !== 'undefined' && navigator.language ? [navigator.language] : []);
    for (const raw of list) {
      const base = normalizeSubtag(raw);
      if (KNOWN.has(base)) return base;
    }
  } catch (_) {
    // ignore: fall through to English
  }
  return '';
}

export function currentLanguage() {
  return current;
}

export function preferredLanguage() {
  return preference;
}

export function isRtl(code = current) {
  return RTL.has(code);
}

export function dateLocale() {
  return current;
}

export function applyDocumentLang() {
  try {
    document.documentElement.lang = current;
    document.documentElement.dir = isRtl() ? 'rtl' : 'ltr';
  } catch (_) {
    // non-DOM environment
  }
}

async function loadDict(code) {
  if (cache.has(code)) return cache.get(code);
  let data = null;
  try {
    const res = await fetch(new URL(DIR + code + '.json', import.meta.url), { headers: { Accept: 'application/json' } });
    if (res && res.ok) {
      const parsed = await res.json();
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) data = parsed;
    }
  } catch (_) {
    data = null;
  }
  cache.set(code, data);
  return data;
}

async function applyLanguage(code) {
  if (code === 'id') {
    current = 'id';
    dict = null;
    english = null;
    return current;
  }
  const loaded = await loadDict(code);
  english = await loadDict('en');
  if (!loaded) {
    // No dictionary for this code yet: render English copy.
    current = 'en';
    dict = english;
    return current;
  }
  current = code;
  dict = loaded;
  return current;
}

// Resolve and load the UI language. `preference` is settings.language
// ('' = auto). `catalog` is the catalog exam array (for country locales).
export function resolveLanguage(pref, catalog) {
  preference = typeof pref === 'string' && KNOWN.has(normalizeSubtag(pref)) ? normalizeSubtag(pref) : '';
  pending = (async () => {
    if (preference) return applyLanguage(preference);
    let code = '';
    try {
      await loadNativeMap();
      const loc = await detectLocation({ timeoutMs: 3000 });
      if (loc) code = languageForCountry(loc.countryCode, catalog);
    } catch (_) {
      // ignore: fall through to browser language
    }
    if (!code) code = browserLanguage();
    if (!code) code = 'en';
    return applyLanguage(code);
  })();
  return pending;
}

export async function ready() {
  if (pending) await pending;
  return current;
}

function lookup(key) {
  if (dict && Object.prototype.hasOwnProperty.call(dict, key) && typeof dict[key] === 'string') return dict[key];
  if (english && Object.prototype.hasOwnProperty.call(english, key) && typeof english[key] === 'string') return english[key];
  return null;
}

function interpolate(template, params) {
  return template.replace(/\{(\d+)\}/g, (match, i) => {
    const idx = Number(i);
    const value = params && idx < params.length ? params[idx] : undefined;
    return value === undefined || value === null ? match : String(value);
  });
}

// t(key): key is the Indonesian source copy. Returns the translated string, or
// the key itself (with any {0} params substituted) when no translation exists.
export function t(key, params) {
  if (typeof key !== 'string' || !key) return key;
  const found = lookup(key);
  return interpolate(found === null ? key : found, params);
}

// Tagged template: tr`Bagian ${a} dari ${b}` -> key "Bagian {0} dari {1}".
// Without a translation, the original interpolated source is returned.
export function tr(strings, ...values) {
  let key = strings[0];
  for (let i = 0; i < values.length; i++) key += '{' + i + '}' + strings[i + 1];
  const found = lookup(key);
  if (found !== null) return interpolate(found, values);
  let out = strings[0];
  for (let i = 0; i < values.length; i++) out += (values[i] === undefined || values[i] === null ? '' : String(values[i])) + strings[i + 1];
  return out;
}

const RESULT_PREFIX = 'Hasil latihan — bukan skor resmi ';

// Blueprint resultLabel values are authored content ("Hasil latihan — bukan
// skor resmi <exam>"). Translate the fixed prefix and keep the exam name.
export function resultLabelText(raw) {
  if (typeof raw !== 'string' || !raw) return raw;
  if (raw.startsWith(RESULT_PREFIX)) return tr`Hasil latihan — bukan skor resmi ${raw.slice(RESULT_PREFIX.length)}`;
  return t(raw);
}

// Blueprint timingLabel values are a couple of fixed sentences.
export function timingLabelText(raw) {
  return typeof raw === 'string' && raw ? t(raw) : raw;
}

// Native language names for the language picker (data file, not shell).
export async function languageOptions() {
  let list = null;
  try {
    const res = await fetch(new URL(DIR + 'languages.json', import.meta.url), { headers: { Accept: 'application/json' } });
    if (res && res.ok) list = await res.json();
  } catch (_) {
    list = null;
  }
  if (!Array.isArray(list)) list = CODE_LIST.map((code) => ({ code, label: code.toUpperCase() }));
  return list.filter((row) => row && typeof row.code === 'string' && KNOWN.has(row.code) && typeof row.label === 'string');
}
