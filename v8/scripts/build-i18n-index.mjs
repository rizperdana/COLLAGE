// COLLAGE — regenerate the language picker index from generated dictionaries.
// A language appears in the picker only when its dictionary file exists, so
// every choice renders real translated copy. Run after adding dictionaries:
//   node scripts/build-i18n-index.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/data/i18n/locales/u1');
const SOURCE = resolve(ROOT, 'site/data/i18n/locales/u1/languages.json');

// Native names live in the checked-in source list; keep them in one place.
const NAMES = {
  id: 'Bahasa Indonesia', en: 'English', ms: 'Bahasa Melayu', th: 'ไทย', vi: 'Tiếng Việt',
  ja: '日本語', ko: '한국어', zh: '中文', bn: 'বাংলা', ne: 'नेपाली', fr: 'Français',
  de: 'Deutsch', es: 'Español', pt: 'Português', it: 'Italiano', nl: 'Nederlands',
  sv: 'Svenska', nb: 'Norsk bokmål', da: 'Dansk', fi: 'Suomi', pl: 'Polski',
  cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', ro: 'Română', bg: 'Български',
  el: 'Ελληνικά', tr: 'Türkçe', ru: 'Русский', uk: 'Українська', am: 'አማርኛ',
  ar: 'العربية', he: 'עברית', fa: 'فارسی', kk: 'Қазақша', uz: 'Oʻzbekcha',
  mn: 'Монгол', ky: 'Кыргызча', hi: 'हिन्दी', ur: 'اردو', tl: 'Filipino',
  si: 'සිංහල', ta: 'தமிழ்', mi: 'Te Reo Māori', ga: 'Gaeilge', sw: 'Kiswahili',
  af: 'Afrikaans'
};

const files = (await readdir(DIR)).filter((name) => name.endsWith('.json'));
const dictCodes = new Set(files.filter((name) => !['languages.json', 'native.json'].includes(name)).map((name) => name.replace(/\.json$/, '')));
dictCodes.add('id'); // source copy, no dictionary file needed

// Keep the previous order from the existing index when possible.
let prev = [];
try { prev = JSON.parse(await readFile(SOURCE, 'utf8')); } catch (_) { prev = []; }
const order = [];
for (const row of prev) if (row && dictCodes.has(row.code) && !order.includes(row.code)) order.push(row.code);
for (const code of [...dictCodes].sort()) if (!order.includes(code)) order.push(code);
if (!dictCodes.has('en')) throw new Error('en.json dictionary is required');

const index = order.map((code) => ({ code, label: NAMES[code] || code.toUpperCase() }));
await writeFile(SOURCE, JSON.stringify(index));
console.log(`language index: ${index.length} languages (${index.map((row) => row.code).join(' ')})`);
