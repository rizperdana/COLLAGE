// COLLAGE — generates compact original practice content for worldwide
// university-entrance exams. Deterministic and idempotent: existing Indonesia
// content is untouched; every cataloged exam gets 4 lessons, 4 drill packs,
// 2 mock tryouts, and a blueprint. Run: node scripts/generate-world-content.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, 'site');
const VERSION = '2027-r1';
const YEAR = 2027;
const UPDATED = '2026-12-26';
const TIMING_PROVENANCE = 'pc-training';
const TIMING_LABEL = 'COLLAGE self-study practice: question count, section names, and timing are training references; check the latest official rules with the exam board.';
const LETTERS = 'abcde';

// Native-language default titles for the four generic skill sections.
const LOCAL_SUBTESTS = {
  ms: ['Bahasa & Bacaan', 'Matematik', 'Penaakulan & Data', 'Penulisan'],
  id: ['Bahasa & Bacaan', 'Matematika', 'Penalaran & Data', 'Menulis'],
  th: ['ภาษาและการอ่าน', 'คณิตศาสตร์', 'การให้เหตุผลและข้อมูล', 'การเขียน'],
  vi: ['Ngôn ngữ & Đọc hiểu', 'Toán học', 'Tư duy & Dữ liệu', 'Viết luận'],
  ja: ['日本語・読解', '数学', '論理・データ', '小論文'],
  ko: ['국어·독해', '수학', '추론·자료', '논술'],
  zh: ['语文·阅读', '数学', '推理与数据', '写作'],
  hi: ['भाषा और पठन', 'गणित', 'तर्क और डेटा', 'लेखन'],
  bn: ['ভাষা ও পাঠ', 'গণিত', 'যুক্তি ও তথ্য', 'লেখন'],
  en: ['Language & Reading', 'Mathematics', 'Reasoning & Data', 'Writing & Analysis'],
  ar: ['اللغة والقراءة', 'الرياضيات', 'التفكير والبيانات', 'الكتابة'],
  es: ['Lengua y lectura', 'Matemáticas', 'Razonamiento y datos', 'Redacción'],
  pt: ['Língua e leitura', 'Matemática', 'Raciocínio e dados', 'Redação'],
  fr: ['Langue et lecture', 'Mathématiques', 'Raisonnement et données', 'Rédaction'],
  de: ['Sprache und Lesen', 'Mathematik', 'Denken und Daten', 'Schreiben'],
  it: ['Lingua e lettura', 'Matematica', 'Ragionamento e dati', 'Scrittura'],
  nl: ['Taal en lezen', 'Wiskunde', 'Redeneren en data', 'Schrijven'],
  sv: ['Språk och läsning', 'Matematik', 'Resonemang och data', 'Skrivande'],
  no: ['Språk og lesing', 'Matematikk', 'Resonnement og data', 'Skriving'],
  da: ['Sprog og læsning', 'Matematik', 'Ræsonnement og data', 'Skrivning'],
  fi: ['Kieli ja luetunymmärtäminen', 'Matematiikka', 'Päättely ja data', 'Kirjoittaminen'],
  pl: ['Język i czytanie', 'Matematyka', 'Rozumowanie i dane', 'Pisanie'],
  cs: ['Jazyk a čtení', 'Matematika', 'Uvažování a data', 'Psaní'],
  sk: ['Jazyk a čítanie', 'Matematika', 'Uvažovanie a dáta', 'Písanie'],
  hu: ['Nyelv és olvasás', 'Matematika', 'Érvelés és adatok', 'Írás'],
  ro: ['Limbă și lectură', 'Matematică', 'Raționament și date', 'Scriere'],
  bg: ['Език и четене', 'Математика', 'Логика и данни', 'Писане'],
  el: ['Γλώσσα και ανάγνωση', 'Μαθηματικά', 'Συλλογισμός και δεδομένα', 'Γραφή'],
  tr: ['Dil ve Okuma', 'Matematik', 'Akıl Yürütme ve Veri', 'Yazma'],
  ru: ['Язык и чтение', 'Математика', 'Логика и данные', 'Письмо'],
  uk: ['Мова та читання', 'Математика', 'Логіка та дані', 'Письмо'],
  he: ['שפה וקריאה', 'מתמטיקה', 'חשיבה ונתונים', 'כתיבה'],
  fa: ['زبان و درک مطلب', 'ریاضی', 'استدلال و داده', 'نگارش'],
  kk: ['Тіл және оқу', 'Математика', 'Логика және деректер', 'Жазу'],
  uz: ['Til va o‘qish', 'Matematika', 'Mantiq va ma’lumotlar', 'Yozish'],
  mn: ['Хэл ба уншлага', 'Математик', 'Сэтгэн бодох ба өгөгдөл', 'Бичих'],
  ky: ['Тил жана окуу', 'Математика', 'Логика жана маалымат', 'Жазуу'],
  sw: ['Lugha na Kusoma', 'Hisabati', 'Mantiki na Data', 'Uandishi'],
  af: ['Taal en Lees', 'Wiskunde', 'Redenering en Data', 'Skryf'],
  am: ['ቋንቋና ንባብ', 'ሒሳብ', 'አመክንዮና መረጃ', 'ጽሕፈት'],
  ga: ['Teanga agus Léitheoireacht', 'Matamaitic', 'Réasúnaíocht agus Sonraí', 'Scríbhneoireacht'],
  mi: ['Reo me te Pānui', 'Pāngarau', 'Whakaaro me te Raraunga', 'Tuhituhi'],
  fil: ['Wika at Pagbasa', 'Matematika', 'Pangangatwiran at Datos', 'Pagsulat'],
  ur: ['زبان اور مطالعہ', 'ریاضی', 'منطق اور ڈیٹا', 'تحریر'],
  si: ['භාෂාව සහ කියවීම', 'ගණිතය', 'තර්කය සහ දත්ත', 'ලිවීම'],
  ta: ['மொழி மற்றும் வாசிப்பு', 'கணிதம்', 'தர்க்கம் மற்றும் தரவு', 'எழுத்து'],
  ne: ['भाषा र पठन', 'गणित', 'तर्क र डेटा', 'लेखन']
};

// Native-language section overrides for exams with distinctive structures.
const EXAM_SUBTEST_OVERRIDES = {
  'cn/gaokao': ['语文·阅读', '数学', '理科/文科综合', '英语·写作'],
  'jp/eju': ['日本語・読解', '数学', '総合科目（理科・社会）', '小論文'],
  'kr/suneung': ['국어·독해', '수학', '탐구·자료', '논술'],
  'tw/gsat': ['國文·閱讀', '數學', '自然/社會探究', '英文寫作'],
  'hk/hkdse': ['中文·閱讀', '數學', '通識與數據', '英文寫作'],
  'us/sat': ['Reading & Writing', 'Mathematics', 'Data & Reasoning', 'Essay & Grammar'],
  'gb/a-levels': ['Subject Reading', 'Mathematics', 'Science & Data', 'Extended Writing'],
  'pk/ecat': ['English', 'Mathematics', 'Physics & Chemistry', 'Writing'],
  'in/cuet': ['Language & Reading', 'Domain Mathematics', 'General Test & Data', 'Writing'],
  'fr/bac': ['Français & Lecture', 'Mathématiques', 'Spécialités & Données', 'Dissertation'],
  'de/abitur': ['Deutsch & Lesen', 'Mathematik', 'Sachfach & Daten', 'Aufsatz'],
  'ru/ege': ['Русский язык и чтение', 'Математика', 'Предметы и данные', 'Сочинение'],
  'ua/nmt': ['Українська мова та читання', 'Математика', 'Історія та природничі науки', 'Письмо'],
  'tr/yks': ['Türkçe & Okuma', 'Matematik', 'Fen ve Veri', 'Yazma'],
  'br/enem': ['Linguagens e Leitura', 'Matemática', 'Ciências & Dados', 'Redação']
};

// ISO-2 country/exam catalog. Titles are official names where commonly known;
// sections are original practice approximations, never copied official papers.
const COUNTRIES = [
  // Asia-Pacific
  ['sg', 'Singapore', 'gce-a', 'Singapore-Cambridge GCE A-Level', 'en-SG', ['en'], 'University entrance'],
  ['my', 'Malaysia', 'stpm', 'STPM', 'ms-MY', ['ms', 'en'], 'University entrance'],
  ['th', 'Thailand', 'tcas', 'TCAS University Admission', 'th-TH', ['th', 'en'], 'University entrance'],
  ['vn', 'Vietnam', 'thpt', 'Kỳ thi tốt nghiệp THPT', 'vi-VN', ['vi', 'en'], 'National graduation'],
  ['ph', 'Philippines', 'upcat', 'UPCAT', 'en-PH', ['en', 'fil'], 'University entrance'],
  ['jp', 'Japan', 'eju', 'EJU — Examination for Japanese University Admission', 'ja-JP', ['ja', 'en'], 'International admission'],
  ['kr', 'South Korea', 'suneung', 'Suneung (CSAT)', 'ko-KR', ['ko', 'en'], 'University entrance'],
  ['cn', 'China', 'gaokao', 'Gaokao', 'zh-CN', ['zh', 'en'], 'National college entrance'],
  ['hk', 'Hong Kong', 'hkdse', 'HKDSE', 'zh-HK', ['zh', 'en'], 'Secondary diploma'],
  ['tw', 'Taiwan', 'gsat', 'GSAT (學科能力測驗)', 'zh-TW', ['zh', 'en'], 'University entrance'],
  ['in', 'India', 'cuet', 'CUET-UG', 'en-IN', ['en', 'hi'], 'Central university entrance'],
  ['pk', 'Pakistan', 'ecat', 'ECAT', 'en-PK', ['en', 'ur'], 'Engineering admission'],
  ['bd', 'Bangladesh', 'uat', 'University Admission Test', 'bn-BD', ['bn', 'en'], 'Public university entrance'],
  ['lk', 'Sri Lanka', 'gce-al', 'GCE Advanced Level', 'en-LK', ['si', 'ta', 'en'], 'University entrance'],
  ['np', 'Nepal', 'neb', 'NEB Grade 12 / University Entrance', 'ne-NP', ['ne', 'en'], 'Higher secondary'],
  ['au', 'Australia', 'atar', 'ATAR — Senior Secondary', 'en-AU', ['en'], 'University admission rank'],
  ['nz', 'New Zealand', 'ncea', 'NCEA Level 3 / University Entrance', 'en-NZ', ['en', 'mi'], 'University entrance'],
  // Europe
  ['gb', 'United Kingdom', 'a-levels', 'A-Levels (UCAS)', 'en-GB', ['en'], 'University entrance'],
  ['ie', 'Ireland', 'leaving-cert', 'Leaving Certificate', 'en-IE', ['en', 'ga'], 'State examination'],
  ['fr', 'France', 'bac', 'Baccalauréat', 'fr-FR', ['fr', 'en'], 'University entrance'],
  ['de', 'Germany', 'abitur', 'Abitur', 'de-DE', ['de', 'en'], 'University entrance'],
  ['es', 'Spain', 'ebau', 'EBAU / Selectividad', 'es-ES', ['es', 'en'], 'University entrance'],
  ['pt', 'Portugal', 'exame-nacional', 'Exame Nacional', 'pt-PT', ['pt', 'en'], 'Higher education access'],
  ['it', 'Italy', 'maturita', 'Esame di Stato (Maturità)', 'it-IT', ['it', 'en'], 'State examination'],
  ['nl', 'Netherlands', 'vwo', 'Eindexamen (VWO)', 'nl-NL', ['nl', 'en'], 'Secondary diploma'],
  ['be', 'Belgium', 'cess', 'Secondary Certificate / University Entrance', 'fr-BE', ['fr', 'nl', 'en'], 'University entrance'],
  ['ch', 'Switzerland', 'matura', 'Matura / Maturité', 'de-CH', ['de', 'fr', 'it', 'en'], 'University entrance'],
  ['at', 'Austria', 'matura-at', 'Matura', 'de-AT', ['de', 'en'], 'University entrance'],
  ['se', 'Sweden', 'hogskoleprovet', 'Högskoleprovet', 'sv-SE', ['sv', 'en'], 'University admission'],
  ['no', 'Norway', 'opptak', 'Opptak til høyere utdanning', 'nb-NO', ['no', 'en'], 'University admission'],
  ['dk', 'Denmark', 'stx', 'Gymnasium — STX', 'da-DK', ['da', 'en'], 'University entrance'],
  ['fi', 'Finland', 'ylioppilas', 'Ylioppilastutkinto', 'fi-FI', ['fi', 'en'], 'Matriculation examination'],
  ['pl', 'Poland', 'matura-pl', 'Matura', 'pl-PL', ['pl', 'en'], 'University entrance'],
  ['cz', 'Czechia', 'maturita-cz', 'Maturita', 'cs-CZ', ['cs', 'en'], 'Secondary leaving'],
  ['sk', 'Slovakia', 'maturita-sk', 'Maturita', 'sk-SK', ['sk', 'en'], 'Secondary leaving'],
  ['hu', 'Hungary', 'erettsegi', 'Érettségi', 'hu-HU', ['hu', 'en'], 'University entrance'],
  ['ro', 'Romania', 'bacalaureat', 'Bacalaureat', 'ro-RO', ['ro', 'en'], 'University entrance'],
  ['bg', 'Bulgaria', 'dzi', 'ДЗИ (Matura)', 'bg-BG', ['bg', 'en'], 'State examination'],
  ['gr', 'Greece', 'panhellenic', 'Πανελλαδικές (Panhellenic Exams)', 'el-GR', ['el', 'en'], 'University entrance'],
  ['tr', 'Türkiye', 'yks', 'YKS', 'tr-TR', ['tr', 'en'], 'University entrance'],
  ['ru', 'Russia', 'ege', 'ЕГЭ (USE)', 'ru-RU', ['ru', 'en'], 'Unified state examination'],
  ['ua', 'Ukraine', 'nmt', 'НМТ (NMT)', 'uk-UA', ['uk', 'en'], 'University entrance'],
  // Americas
  ['us', 'United States', 'sat', 'SAT', 'en-US', ['en'], 'University entrance'],
  ['ca', 'Canada', 'diploma', 'Provincial Diploma / University Admission', 'en-CA', ['en', 'fr'], 'University entrance'],
  ['mx', 'Mexico', 'exani-ii', 'EXANI-II', 'es-MX', ['es', 'en'], 'University entrance'],
  ['br', 'Brazil', 'enem', 'ENEM', 'pt-BR', ['pt', 'en'], 'National exam'],
  ['ar', 'Argentina', 'ingreso', 'Ingreso Universitario', 'es-AR', ['es', 'en'], 'University admission'],
  ['cl', 'Chile', 'paes', 'PAES', 'es-CL', ['es', 'en'], 'University admission'],
  ['co', 'Colombia', 'saber-11', 'Saber 11 (ICFES)', 'es-CO', ['es', 'en'], 'National examination'],
  ['pe', 'Peru', 'admision', 'Examen de Admisión', 'es-PE', ['es', 'en'], 'University admission'],
  ['cr', 'Costa Rica', 'ucr-admision', 'Examen de Admisión UCR', 'es-CR', ['es', 'en'], 'University admission'],
  ['do', 'Dominican Republic', 'prueba-nacional', 'Prueba Nacional', 'es-DO', ['es', 'en'], 'National examination'],
  ['uy', 'Uruguay', 'ingreso-udelar', 'Ingreso a la UdelaR', 'es-UY', ['es', 'en'], 'University admission'],
  // Africa & Middle East
  ['ng', 'Nigeria', 'jamb', 'JAMB UTME', 'en-NG', ['en'], 'University entrance'],
  ['ke', 'Kenya', 'kcse', 'KCSE / KUCCPS', 'en-KE', ['en', 'sw'], 'University entrance'],
  ['za', 'South Africa', 'nsc', 'National Senior Certificate (Matric)', 'en-ZA', ['en', 'af'], 'University entrance'],
  ['gh', 'Ghana', 'wassce', 'WASSCE', 'en-GH', ['en'], 'University entrance'],
  ['et', 'Ethiopia', 'euee', 'University Entrance Examination', 'am-ET', ['am', 'en'], 'University entrance'],
  ['eg', 'Egypt', 'thanaweya', 'Thanaweya Amma', 'ar-EG', ['ar', 'en'], 'University entrance'],
  ['ma', 'Morocco', 'bac-ma', 'Baccalauréat', 'fr-MA', ['fr', 'ar', 'en'], 'University entrance'],
  ['tn', 'Tunisia', 'bac-tn', 'Baccalauréat Tunisien', 'ar-TN', ['ar', 'fr', 'en'], 'University entrance'],
  ['dz', 'Algeria', 'bac-dz', 'Baccalauréat', 'ar-DZ', ['ar', 'fr', 'en'], 'University entrance'],
  ['sa', 'Saudi Arabia', 'gat', 'Qudurat / Tahsili (GAT)', 'ar-SA', ['ar', 'en'], 'University entrance'],
  ['ae', 'United Arab Emirates', 'emsat', 'EmSAT / University Entrance', 'ar-AE', ['ar', 'en'], 'University entrance'],
  ['il', 'Israel', 'pet', 'Psychometric Entrance Test (PET)', 'he-IL', ['he', 'en'], 'University entrance'],
  ['ir', 'Iran', 'konkur', 'Konkur (کنکور)', 'fa-IR', ['fa', 'en'], 'University entrance'],
  // Central Asia
  ['kz', 'Kazakhstan', 'unt', 'ҰБТ (UNT)', 'kk-KZ', ['kk', 'ru', 'en'], 'University entrance'],
  ['uz', 'Uzbekistan', 'dtm', 'DTM University Entrance Test', 'uz-UZ', ['uz', 'ru', 'en'], 'University entrance'],
  ['mn', 'Mongolia', 'eesh', 'ЭЕШ (University Entrance Exam)', 'mn-MN', ['mn', 'en'], 'University entrance'],
  ['kg', 'Kyrgyzstan', 'ort', 'ОРТ (ORT)', 'ky-KG', ['ky', 'ru', 'en'], 'University entrance']
];

// UI grouping region per catalog country; one valid region per exam.
const REGIONS = {
  id: 'asia', sg: 'asia', my: 'asia', th: 'asia', vn: 'asia', ph: 'asia', jp: 'asia',
  kr: 'asia', cn: 'asia', hk: 'asia', tw: 'asia', in: 'asia', pk: 'asia', bd: 'asia',
  lk: 'asia', np: 'asia',
  au: 'oceania', nz: 'oceania',
  gb: 'europe', ie: 'europe', fr: 'europe', de: 'europe', es: 'europe', pt: 'europe',
  it: 'europe', nl: 'europe', be: 'europe', ch: 'europe', at: 'europe', se: 'europe',
  no: 'europe', dk: 'europe', fi: 'europe', pl: 'europe', cz: 'europe', sk: 'europe',
  hu: 'europe', ro: 'europe', bg: 'europe', gr: 'europe', ru: 'europe', ua: 'europe',
  us: 'americas', ca: 'americas', mx: 'americas', br: 'americas', ar: 'americas',
  cl: 'americas', co: 'americas', pe: 'americas', cr: 'americas', do: 'americas', uy: 'americas',
  ng: 'africa', ke: 'africa', za: 'africa', gh: 'africa', et: 'africa',
  eg: 'middle-east', ma: 'middle-east', tn: 'middle-east', dz: 'middle-east', sa: 'middle-east',
  ae: 'middle-east', il: 'middle-east', ir: 'middle-east', tr: 'middle-east',
  kz: 'central-asia', uz: 'central-asia', mn: 'central-asia', kg: 'central-asia'
};
const CURATED_EXAM = 'id/utbk-snbt';

function regionFor(cc) {
  const region = REGIONS[cc];
  if (!region) throw new Error(`No region mapped for country ${cc}`);
  return region;
}

// ---------------------------------------------------------------------------
// Deterministic RNG + question builders
// ---------------------------------------------------------------------------
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rand, arr) => arr[Math.floor(rand() * arr.length) % arr.length];
const int = (rand, lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));

function expl(steps, conclusion, trap) {
  return { steps, conclusion, commonTrap: trap };
}
function single(prompt, options, correctIndex, explanation, passage) {
  const q = { type: 'single', prompt, options: options.map((text, i) => ({ id: LETTERS[i], text })), correctOptionId: LETTERS[correctIndex], explanation };
  if (passage) q.passage = passage;
  return q;
}
function complex(prompt, statements, explanation, passage) {
  const q = {
    type: 'complex', prompt,
    statements: statements.map((s, i) => ({ id: 's' + (i + 1), text: s[0], correct: !!s[1] })),
    explanation
  };
  if (passage) q.passage = passage;
  return q;
}
function numeric(prompt, answers, explanation, passage) {
  const q = { type: 'numeric', prompt, acceptedAnswers: answers.map(String), explanation };
  if (passage) q.passage = passage;
  return q;
}

// ---------------------------------------------------------------------------
// Original passage bank (reused across exams with varied questions)
// ---------------------------------------------------------------------------
const PASSAGES = [
  {
    text: 'Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.',
    main: 'Urban trees provide long-term cooling, but require care before benefits appear.',
    wrong: ['Planting trees is pointless in hot cities.', 'Pavement always lowers the air temperature.', 'Watering trees is the only cost of urban forests.', 'Trees cool streets only by blocking wind.'],
    purpose: 'explain both the benefits and the care needed for urban trees',
    trueFact: 'Young trees need watering and pruning before they deliver full cooling benefits.',
    falseFact: 'Trees cool streets only through wind blocking.'
  },
  {
    text: 'Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.',
    main: 'Digital museum tours widen access while remaining different from visiting in person.',
    wrong: ['Museums should stop holding physical exhibitions.', 'Digital tours are identical to visiting a museum.', 'Only students use digital museum tours.', 'Artworks look better on a computer screen.'],
    purpose: 'present both advantages and limits of digital museum tours',
    trueFact: 'Digital tours can help people who find travel difficult.',
    falseFact: 'The passage says digital tours fully replace in-person visits.'
  },
  {
    text: 'Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.',
    main: 'Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.',
    wrong: ['Remote work always reduces total emissions.', 'Commuting has no environmental cost.', 'Office buildings never use electricity.', 'Home energy use is unrelated to remote work.'],
    purpose: 'show that the environmental effect of remote work is conditional',
    trueFact: 'Home energy use can offset emissions saved from commuting.',
    falseFact: 'The passage says remote work always lowers total emissions.'
  },
  {
    text: 'Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.',
    main: 'Consistent sleep timing may support memory in addition to total sleep length.',
    wrong: ['Sleep length never affects memory.', 'Irregular sleep is better for memory than regular sleep.', 'People need exactly eight hours of sleep.', 'Memory depends only on what one studies before bed.'],
    purpose: 'summarise research on sleep regularity and memory',
    trueFact: 'Regular sleep timing appears to support memory.',
    falseFact: 'The passage says total hours are the only thing that matters.'
  },
  {
    text: 'Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.',
    main: 'Expanded library lending offers practical benefits but raises resource questions.',
    wrong: ['Libraries should stop lending books.', 'Every library has enough staff for tool lending.', 'Seeds are more popular than books everywhere.', 'Critics want libraries to lend more equipment.'],
    purpose: 'compare support for and concern about expanded library collections',
    trueFact: 'Some residents can try costly items before buying them through the library.',
    falseFact: 'The passage says all libraries have enough staff to maintain tool collections.'
  },
  {
    text: 'Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.',
    main: 'Solar power needs storage or backup sources to supply electricity after dark.',
    wrong: ['Solar panels generate electricity best at night.', 'Energy storage is unrelated to solar power.', 'Grids should never use other energy sources.', 'Daytime electricity demand is always zero.'],
    purpose: 'explain why storage matters for solar-heavy electricity grids',
    trueFact: 'Solar panels do not generate electricity at night.',
    falseFact: 'The passage says solar power needs no storage or backup.'
  }
];

const VOCAB = [
  { word: 'mitigate', sentence: 'New shade trees were planted to mitigate the heat on the schoolyard.', correct: 'lessen', wrong: ['measure', 'celebrate', 'hide', 'multiply'] },
  { word: 'tentative', sentence: 'The committee reached a tentative agreement that still needs member approval.', correct: 'provisional', wrong: ['final', 'angry', 'secret', 'impossible'] },
  { word: 'obsolete', sentence: 'Once a common tool, the device became obsolete after the new system arrived.', correct: 'outdated', wrong: ['popular', 'expensive', 'delicate', 'essential'] },
  { word: 'derive', sentence: 'Students derive useful rules from comparing several worked examples.', correct: 'obtain', wrong: ['lose', 'forget', 'avoid', 'repeat'] },
  { word: 'coherent', sentence: 'A coherent paragraph presents ideas in a clear and logical order.', correct: 'logically connected', wrong: ['very colourful', 'short enough', 'written in dialect', 'free of examples'] },
  { word: 'scarce', sentence: 'During the dry season, clean water becomes scarce in several villages.', correct: 'rare', wrong: ['polluted', 'cheap', 'plentiful', 'frozen'] }
];

const LOGIC_TERMS = [
  ['plants', 'living things', 'ferns'], ['mammals', 'warm-blooded animals', 'whales'], ['metals', 'conductors', 'copper'],
  ['birds', 'animals that lay eggs', 'owls'], ['readers', 'people who use information', 'students']
];

function presencePrompt(template, ctx, v) {
  const tags = ['Practice', 'Drill', 'Exercise', 'Check', 'Review', 'Warm-up', 'Skill', 'Core', 'Focus'];
  return `${tags[v % tags.length]}: ${template}`;
}

// ---------------------------------------------------------------------------
// Question banks: 9 distinct templates per subtest
//   templates 0-4 -> lesson drills; 5-6 -> mock-01; 7-8 -> mock-02
// ---------------------------------------------------------------------------
function verbalQuestion(v, ctx) {
  const rand = rng(ctx.seed * 97 + v * 31 + 7);
  const p = PASSAGES[(ctx.seed + v) % PASSAGES.length];
  if (v === 0) {
    const opts = [p.main, ...p.wrong].slice(0, 5);
    // rotate correct position deterministically
    const ci = (ctx.seed + v) % 5;
    const rotated = [opts[0]];
    const others = opts.slice(1);
    const out = [];
    let oi = 0;
    for (let i = 0; i < 5; i++) { if (i === ci) out.push(opts[0]); else out.push(others[oi++]); }
    return single(presencePrompt(`For ${ctx.title}, what is the main idea of the passage?`, ctx, v), out, ci, expl([
      'The correct option states the central claim, not a supporting detail.',
      'Reject options that go beyond the text or contradict it.'
    ], p.main, 'Choosing a true detail that does not cover the whole passage.'), p.text);
  }
  if (v === 1) {
    const item = VOCAB[(ctx.seed + v) % VOCAB.length];
    const options = [item.correct, ...item.wrong.slice(0, 4)];
    const ci = (v + ctx.seed) % 5;
    const rotated = [];
    let oi = 1;
    for (let i = 0; i < 5; i++) { if (i === ci) rotated.push(options[0]); else rotated.push(options[oi++]); }
    return single(`In the sentence "${item.sentence}" the word "${item.word}" most nearly means —`, rotated, ci, expl([
      `The surrounding words ("${item.sentence.split(' ').slice(0, 3).join(' ')}…") point to "${item.correct}".`,
      'Substitute each option into the sentence and choose the one that keeps the meaning.'
    ], `"${item.word}" means ${item.correct} here.`, 'Picking a familiar but unrelated dictionary meaning.'), null);
  }
  if (v === 2) {
    return single('Which sentence best completes the paragraph?', [
      'The plan was revised after residents reported the problem.',
      'The plan was never discussed by anyone.',
      'Residents reported the problem, so the plan was revised.',
      'Researchers dislike all local plans.',
      'The problem was revised after residents reported the plan.'
    ], 2, expl([
      'The blank follows a problem report, so the sentence must show the cause-effect link.',
      'Option C states the logical result clearly and uses correct grammar.'
    ], 'Residents reported the problem, so the plan was revised.', 'Choosing a sentence that repeats words but breaks the cause-effect logic.'), 'Residents reported that the crossing was unsafe during the morning rush. As a result, the city reviewed its traffic plan.');
  }
  if (v === 3) {
    return complex('Read the passage and decide whether each statement is true or false.', [
      [p.trueFact, true],
      [p.falseFact, false]
    ], expl([
      'Check each statement against the exact wording of the passage.',
      'One statement restates a supported fact; the other adds a limit the passage rejects.'
    ], 'Only the first statement is supported by the passage.', 'Treating a partial claim as if it represented the whole passage.'), p.text);
  }
  if (v === 4) {
    return single(`According to the passage, why ${p.purpose.replace(/^.*? of /, 'about ')}?`.replace('why about', 'what does the passage do for'), [
      `It ${p.purpose}.`,
      'It argues that the topic has no costs or limits.',
      'It proves that experts always disagree.',
      'It lists a single number without explanation.',
      'It tells a personal holiday story.'
    ], 1 - 1, expl(['The passage explains the topic in balanced terms.', 'The best answer stays within the scope of the text.'], `The passage's purpose is to ${p.purpose}.`, 'Choosing an extreme claim the passage never makes.'), p.text);
  }
  if (v === 5) {
    const subject = pick(rand, ['The report', 'The students', 'A group of teachers', 'The new schedule']);
    return single('Choose the sentence with correct subject–verb agreement.', [
      `${subject} were reviewed carefully.`,
      `${subject} was reviewed carefully.`,
      `${subject} are reviewed carefully yesterday.`,
      `${subject} have reviewed carefully by the panel.`,
      `${subject} reviewing carefully.`
    ], 1, expl(['A singular subject takes "was"; "The students" would take "were".', 'The other options use an impossible tense or missing auxiliary.'], `${subject} is singular here, so "${subject} was reviewed carefully" is correct.`, 'Matching the verb to the word closest to it instead of the subject.'), null);
  }
  if (v === 6) {
    return single(`What is the author's main purpose in writing the passage?`, [
      `To ${p.purpose}.`,
      'To advertise a product.',
      'To insult readers who disagree.',
      'To give a list of unrelated statistics.',
      'To retell a well-known fiction story.'
    ], 0, expl(['The author explains the topic and acknowledges a limit or condition.', 'That matches the purpose option, not an unrelated aim.'], `The author writes to ${p.purpose}.`, 'Confusing the topic with the author’s purpose.'), p.text);
  }
  if (v === 7) {
    return complex('Which claims are supported by the passage? Mark each statement true or false.', [
      [p.main, true],
      ['The passage claims the topic has only one side and no trade-offs.', false]
    ], expl(['The passage presents a nuance or trade-off.', 'A statement that removes every limitation is unsupported.'], 'The main claim is supported; the absolute claim is false.', 'Accepting an absolute statement because it sounds confident.'), p.text);
  }
  return single('Which description best matches the structure of the passage?', [
    'It states a main idea and adds a limit or condition.',
    'It is a numbered list of unrelated facts.',
    'It is a letter to the editor with no main claim.',
    'It asks a question and never answers it.',
    'It tells a story in reverse chronological order.'
  ], 0, expl(['The passage introduces a claim and then qualifies it.', 'A claim-plus-qualification structure is the best description.'], 'The passage states a main idea and adds a condition.', 'Mistaking a qualifier for a completely new topic.'), p.text);
}

function mathQuestion(v, ctx) {
  const rand = rng(ctx.seed * 131 + v * 17 + 3);
  if (v === 0) {
    const a = int(rand, 2, 6), x = int(rand, 2, 9), b = int(rand, 1, 9);
    const c = a * x + b;
    const wrong = [x + 1, x - 1, x + 2, a + b].filter((n) => n !== x && n >= 0).slice(0, 4);
    while (wrong.length < 4) wrong.push(x + wrong.length + 3);
    const opts = [String(x), ...wrong.map(String)].slice(0, 5);
    const ci = (ctx.seed + v) % 5;
    const arranged = [];
    let oi = 1;
    for (let i = 0; i < 5; i++) { if (i === ci) arranged.push(opts[0]); else arranged.push(opts[oi++]); }
    return single(presencePrompt(`Solve for x: ${a}x + ${b} = ${c}`, ctx, v), arranged, ci, expl([
      `Subtract ${b} from both sides: ${a}x = ${c - b}.`,
      `Divide both sides by ${a}: x = ${x}.`
    ], `x = ${x}.`, 'Adding instead of subtracting the constant when moving it across the equals sign.'), null);
  }
  if (v === 1) {
    const x = int(rand, 2, 10), a = int(rand, 2, 5), b = int(rand, 1, 8);
    const c = a * (x + b);
    return numeric(presencePrompt(`If ${a}(x + ${b}) = ${c}, what is the value of x?`, ctx, v), [x], expl([
      `Divide both sides by ${a}: x + ${b} = ${x + b}.`,
      `Subtract ${b}: x = ${x}.`
    ], `x = ${x}.`, 'Distributing only to x and forgetting to multiply b by the outside number.'), null);
  }
  if (v === 2) {
    const price = int(rand, 40, 200) * 1, pct = pick(rand, [10, 20, 25, 50]);
    const sale = price - (price * pct) / 100;
    const wrong = [sale + 10, sale - 5, price, price + pct];
    const arranged = [String(sale), ...wrong.map(String)].slice(0, 5);
    const ci = (ctx.seed + v) % 5;
    const out = [];
    let oi = 1;
    for (let i = 0; i < 5; i++) { if (i === ci) out.push(arranged[0]); else out.push(arranged[oi++]); }
    return single(`A jacket costs $${price}. It is discounted by ${pct}%. What is the sale price in dollars?`, out, ci, expl([
      `The discount is ${pct}% of $${price} = $${(price * pct) / 100}.`,
      `Sale price = $${price} − $${(price * pct) / 100} = $${sale}.`
    ], `The sale price is $${sale}.`, 'Taking the discount amount as the final price.'), null);
  }
  if (v === 3) {
    const total = int(rand, 3, 7) * 12;
    const a = int(rand, 1, 3), b = 4 - a || 1;
    const share = (total * a) / (a + b);
    const wrong = [share + 4, share - 2, total / 2, total - share];
    const arranged = [String(share), ...wrong.map(String)].slice(0, 5);
    return single(`$${total} is shared in the ratio ${a}:${b}. How much is the smaller share?`, arranged, 0, expl([
      `Total parts = ${a} + ${b} = ${a + b}.`,
      `One part = $${total} ÷ ${a + b} = $${total / (a + b)}; the smaller share = ${Math.min(a, b)} part(s) = $${share}.`
    ], `The smaller share is $${share}.`, 'Dividing the total by the number of people without using the ratio parts.'), null);
  }
  if (v === 4) {
    const first = int(rand, 2, 9), d = int(rand, 2, 6);
    const fourth = first + 3 * d;
    return complex(`A sequence starts ${first}, ${first + d}, ${first + 2 * d}, … Determine each statement.`, [
      [`The common difference is ${d}.`, true],
      [`The next term is ${fourth + 2}.`, false]
    ], expl([
      `Subtract consecutive terms: (${first + d}) − ${first} = ${d}.`,
      `The next term is ${fourth} + ${d} = ${fourth + d}, not ${fourth + 2}.`
    ], `Only the first statement is true; the next term is ${fourth + d}.`, 'Adding the wrong difference when predicting the next term.'), null);
  }
  if (v === 5) {
    const w = int(rand, 3, 12), h = int(rand, 2, 9);
    const area = w * h;
    return single(`A rectangle has length ${w} cm and width ${h} cm. What is its area in cm²?`, [String(area), String(2 * (w + h)), String(w + h), String(area + 2), String(w * h + 4)], 0, expl([
      'Area of a rectangle = length × width.',
      `${w} × ${h} = ${area}.`
    ], `The area is ${area} cm².`, 'Using the perimeter formula instead of length × width.'), null);
  }
  if (v === 6) {
    const speed = pick(rand, [40, 50, 60, 80]), hours = int(rand, 2, 5);
    const dist = speed * hours;
    return single(`A bus travels at a constant ${speed} km/h for ${hours} hours. How far does it travel?`, [String(dist), String(dist + speed), String(speed * (hours + 1)), String(dist / 2), String(speed + hours)], 0, expl([
      'Distance = speed × time.',
      `${speed} km/h × ${hours} h = ${dist} km.`
    ], `The bus travels ${dist} km.`, 'Adding speed and time instead of multiplying them.'), null);
  }
  if (v === 7) {
    const nums = [int(rand, 2, 9), int(rand, 3, 10), int(rand, 4, 11), int(rand, 5, 12)];
    const sum = nums.reduce((a, b) => a + b, 0);
    const avg = sum / 4;
    return numeric(`What is the mean of these four numbers: ${nums.join(', ')}?`, [avg], expl([
      `Add the numbers: ${nums.join(' + ')} = ${sum}.`,
      `Divide by 4: ${sum} ÷ 4 = ${avg}.`
    ], `The mean is ${avg}.`, 'Dividing by the wrong count or forgetting one number.'), null);
  }
  const blue = int(rand, 3, 8), red = int(rand, 2, 7);
  return single(`A bag has ${blue} blue and ${red} red marbles. If one marble is drawn at random, what is the probability it is blue?`, [`${blue}/${blue + red}`, `${red}/${blue + red}`, `${blue}/${red}`, `${blue + red}/${blue}`, '1/2'], 0, expl([
    'Probability = favourable outcomes ÷ total outcomes.',
    `Total = ${blue} + ${red} = ${blue + red}; blue = ${blue}, so probability = ${blue}/${blue + red}.`
  ], `The probability is ${blue}/${blue + red}.`, 'Putting the total over the favourable count.'), null);
}

function reasoningQuestion(v, ctx) {
  const rand = rng(ctx.seed * 173 + v * 23 + 11);
  if (v === 0) {
    const [group, spec, member] = pick(rand, LOGIC_TERMS);
    const opts = [`The ${member} are ${spec}.`, `All ${spec} are ${group}.`, `No ${group} are ${spec}.`, `Only ${member} are ${spec}.`, `Some ${spec} are not ${group} in every case.`];
    return single(`All ${group} are ${spec}. Every ${member} is one of the ${group}. Which conclusion must be true?`, opts, 0, expl([
      'From "All A are B" and "x is A", it follows that x is B.',
      `So ${member} are ${spec}.`
    ], `The ${member} are ${spec}.`, 'Reversing the universal statement ("All B are A").'), null);
  }
  if (v === 1) {
    const total = int(rand, 20, 60), part = int(rand, 5, total - 5);
    const pct = Math.round((part / total) * 100);
    const correct = `${part} of ${total} students (${pct}%)`;
    return single(`In a class of ${total} students, ${part} chose mathematics as their favourite subject. Which statement best describes the data?`, [
      correct, `${total - part} of ${total} students chose mathematics.`, `${part} of ${total} students chose science.`, `More than half chose mathematics.`, `Exactly ${pct} students chose mathematics.`
    ], 0, expl([
      `The count is ${part}; the fraction is ${part}/${total}, about ${pct}%.`,
      'Percentage describes a share, not a raw count of students.'
    ], correct, 'Treating the percentage as the number of students.'), null);
  }
  if (v === 2) {
    const start = int(rand, 2, 9), step = int(rand, 3, 9);
    const next = start + 4 * step;
    return numeric(`A sequence is ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, … What is the next number?`, [next], expl([
      `The common difference is ${step}.`,
      `${start + 3 * step} + ${step} = ${next}.`
    ], `The next number is ${next}.`, 'Multiplying the position by the step and forgetting the starting value.'), null);
  }
  if (v === 3) {
    return complex('Evaluate each claim about evidence.', [
      ['A correlation between two variables does not by itself prove that one causes the other.', true],
      ['If two variables are correlated, one must always cause the other.', false]
    ], expl(['Correlation can be produced by a third factor or coincidence.', 'A causal claim needs stronger evidence than correlation alone.'], 'The first statement is true; the second is false.', 'Converting a correlation directly into a cause-and-effect claim.'), null);
  }
  if (v === 4) {
    const facts = [
      ['Which process converts light energy into chemical energy in plants?', ['Photosynthesis', 'Respiration', 'Digestion', 'Evaporation', 'Condensation'], 0, 'Photosynthesis uses light, water, and carbon dioxide to make sugars.'],
      ['Which gas do plants release during photosynthesis?', ['Oxygen', 'Nitrogen', 'Methane', 'Helium', 'Hydrogen'], 0, 'Water is split during the light reactions and oxygen is released.'],
      ['What changes state from gas to liquid when cooled?', ['Condensation', 'Melting', 'Sublimation', 'Freezing', 'Combustion'], 0, 'Condensation turns a gas into a liquid as energy is removed.'],
      ['Which force keeps the Moon in orbit around Earth?', ['Gravity', 'Magnetism', 'Friction', 'Elasticity', 'Buoyancy'], 0, 'Gravity provides the inward pull for orbital motion.']
    ];
    const f = pick(rand, facts);
    const order = f[1].map((text, i) => ({ text, i }));
    const rotated = order.slice(1).concat(order.slice(0, 1));
    return single(f[0], rotated.map((o) => o.text), rotated.findIndex((o) => o.i === 0), expl(['Recall the scientific process or law named in the question.', f[3]], f[1][0], 'Choosing a process that sounds related but does not answer the question.'), null);
  }
  if (v === 5) {
    const pairs = [['hand', 'finger'], ['tree', 'branch'], ['book', 'page'], ['house', 'room'], ['river', 'tributary']];
    const [whole, part] = pick(rand, pairs);
    return single(`Complete the analogy: ${whole} is to ${part} as chapter is to —`, ['book', 'word', 'page', 'author', 'library'], 0, expl([`${part} is a part of a ${whole}; a chapter is a part of a book.`, 'Keep the part–whole relationship the same in both pairs.'], 'Chapter is a part of a book.', 'Matching the words by sound or topic instead of relationship.'), null);
  }
  if (v === 6) {
    const games = [['basketball', 4], ['football', 3], ['volleyball', 2]];
    const team = pick(rand, games);
    const wins = int(rand, 3, 8);
    const points = team[1] * wins;
    return single(`A team scores ${team[1]} points per ${team[0]} win. If it wins ${wins} games, how many points does it score?`, [String(points), String(points + team[1]), String(wins), String(team[1] + wins), String(points / 2)], 0, expl([`Multiply the points per win by the number of wins: ${team[1]} × ${wins} = ${points}.`, 'Check that the units (points) match what the question asks.'], `${points} points.`, 'Adding the two numbers instead of multiplying.'), null);
  }
  if (v === 7) {
    const a = int(rand, 10, 30), b = int(rand, 5, 15);
    const total = a + b;
    return numeric(`A survey reports ${a} passes and ${b} fails. How many total responses were recorded?`, [total], expl([`Total = passes + fails = ${a} + ${b} = ${total}.`, 'The question asks for a total, so add the parts.'], `${total} responses.`, 'Subtracting the two numbers when a total is requested.'), null);
  }
  return complex('A researcher tests whether a new study method improves scores. Decide each statement.', [
    ['A control group helps separate the effect of the new method from other factors.', true],
    ['A larger sample with the same design always guarantees zero bias.', false]
  ], expl(['Controls hold other conditions steady while the treatment changes.', 'A larger sample reduces random error but cannot remove every source of bias.'], 'The first statement is true; the second overstates the benefit.', 'Believing that sample size alone removes all bias.'), null);
}

function writingQuestion(v, ctx) {
  const rand = rng(ctx.seed * 199 + v * 29 + 5);
  if (v === 0) {
    return single('Which sentence is the best topic sentence for a paragraph about effective exam preparation?', [
      'Effective exam preparation combines regular practice, review of mistakes, and timed rehearsal.',
      'I once took an exam on a rainy Tuesday.',
      'Many people enjoy listening to music.',
      'Mistakes are bad and should be ignored.',
      'Exams are always easy if you are lucky.'
    ], 0, expl(['A topic sentence states the paragraph’s main idea in a general but specific form.', 'The first option previews the main supporting points (practice, review, timing).'], 'The first option is the clearest topic sentence.', 'Choosing an interesting detail instead of a controlling idea.'), null);
  }
  if (v === 1) {
    const sentences = [
      ['Its primary feature, one that distinguishes it from older models, is the longer battery life.', true],
      ['Its primary feature, one that distinguishes it from older models is the longer battery life.', false],
      ['Its primary feature one that distinguishes it from older models, is the longer battery life.', false],
      ['Its primary feature one that distinguishes it from older models is the longer battery life.', false],
      ['Its primary feature; one that distinguishes it from older models is the longer battery life.', false]
    ];
    return single('Choose the sentence with correct punctuation.', sentences.map((s) => s[0]), 0, expl(['An appositive phrase needs a comma before and after it when it interrupts the sentence.', 'Only the first sentence places both commas correctly.'], sentences[0][0], 'Using only one comma around a nonessential phrase.'), null);
  }
  if (v === 2) {
    return single('Which sentence best paraphrases: "Regular review prevents small gaps in knowledge from becoming larger."', [
      'Reviewing regularly keeps minor knowledge gaps from growing bigger.',
      'Small gaps disappear on their own without any review.',
      'Knowledge always becomes larger when it is reviewed.',
      'Regular review makes every gap impossible to fix.',
      'Reviewing once is enough for the whole year.'
    ], 0, expl(['A paraphrase keeps the original meaning and changes the wording.', 'Only the first sentence preserves both "regular" and "prevents gaps from growing".'], 'Reviewing regularly keeps minor knowledge gaps from growing bigger.', 'Changing the logical meaning while using similar words.'), null);
  }
  if (v === 3) {
    return complex('Judge each thesis statement for an argumentative essay.', [
      ['School libraries should extend opening hours because students need quiet study space after class.', true],
      ['Education is a very nice thing in the world.', false]
    ], expl(['A strong thesis is specific and arguable.', 'A vague statement of approval is not a defensible claim.'], 'Only the first statement works as a thesis.', 'Mistaking a broad opinion for a focused thesis.'), null);
  }
  if (v === 4) {
    return single('Which order makes the paragraph most logical? (1) The data showed a problem. (2) A solution was proposed. (3) The results improved.', [
      '1 → 2 → 3', '3 → 1 → 2', '2 → 3 → 1', '3 → 2 → 1', '1 → 3 → 2'
    ], 0, expl(['A problem-solution-result order moves from evidence to action to outcome.', '1 → 2 → 3 follows that logical sequence.'], '1 → 2 → 3.', 'Starting with the outcome before the problem is introduced.'), null);
  }
  if (v === 5) {
    return single('Which transition word best shows a contrast between the two sentences? "The first plan was cheap. ___, it did not solve the main problem."', [
      'However', 'Therefore', 'Similarly', 'First', 'For example'
    ], 0, expl(['"However" signals a contrast between cheapness and failing to solve the problem.', 'The other connectors show cause, similarity, sequence, or example.'], 'However', 'Choosing "therefore" when the second sentence opposes the first.'), null);
  }
  if (v === 6) {
    return single('Which revision is the most concise without changing the meaning? Original: "Due to the fact that the bus arrived late, we were late as well."', [
      'Because the bus arrived late, we were late too.',
      'Due to the fact that the bus was late, we were late also as well.',
      'The bus arrived late and we were late because of the fact.',
      'Being late, the bus arrived.',
      'We were late as well because of the arrival of the bus being late.'
    ], 0, expl(['"Due to the fact that" can be replaced by "Because" without changing meaning.', 'The first revision removes wordiness and keeps the causal link.'], 'Because the bus arrived late, we were late too.', 'Deleting words until the cause-effect meaning is lost.'), null);
  }
  if (v === 7) {
    return complex('A paragraph contains a claim and an example. Decide each statement.', [
      ['An example should clarify or support the claim, not contradict it.', true],
      ['A paragraph with many adjectives is always well written.', false]
    ], expl(['Examples serve the claim; they must be relevant.', 'Quantity of adjectives is not a criterion for clear writing.'], 'The first statement is true; the second is false.', 'Equating decoration with good style.'), null);
  }
  const form = pick(rand, ['a formal report', 'a class newsletter', 'a science summary', 'a letter to the school board']);
  return single(`Which tone is most appropriate for ${form}?`, [
    'Clear, respectful, and focused on evidence',
    'Heavy slang and personal insults',
    'Secret codes understood by no reader',
    'Rhyming jokes for every sentence',
    'All-caps slogans without explanation'
  ], 0, expl([`${form} calls for a clear purpose and a respectful tone toward the audience.`, 'Slang, insults, and all-caps slogans would distract from the message.'], 'Clear, respectful, and evidence-focused.', 'Choosing a playful tone for an audience that expects evidence.'), null);
}

const SUBTEST_BUILDERS = { verbal: verbalQuestion, math: mathQuestion, reasoning: reasoningQuestion, writing: writingQuestion };
const SUBTEST_IDS = ['verbal', 'math', 'reasoning', 'writing'];

// ---------------------------------------------------------------------------
// Lesson content
// ---------------------------------------------------------------------------
function lessonFor(ctx, subtestId, subtestTitle) {
  const subtitle = ctx.title;
  const isVerbal = subtestId === 'verbal';
  const isMath = subtestId === 'math';
  const isReasoning = subtestId === 'reasoning';
  const focus = isVerbal ? 'Reading, vocabulary, and structure' : isMath ? 'Algebra, arithmetic, and data' : isReasoning ? 'Logic, science, and evidence' : 'Clear writing and argument';
  const title = `${subtestTitle}: ${focus}`;
  const examples = isMath
    ? [
        { prompt: 'Solve 3x + 5 = 20.', steps: ['Subtract 5 from both sides: 3x = 15.', 'Divide both sides by 3: x = 5.', 'Check: 3(5) + 5 = 20.'], conclusion: 'x = 5.' },
        { prompt: 'A $80 jacket is discounted by 25%. What is the sale price?', steps: ['Discount = 25% of $80 = $20.', 'Sale price = $80 − $20 = $60.'], conclusion: 'The sale price is $60.' }
      ]
    : isReasoning
      ? [
          { prompt: 'All mammals are warm-blooded. A whale is a mammal. What follows?', steps: ['Use the universal rule: every mammal is warm-blooded.', 'A whale belongs to mammals.', 'Therefore the whale is warm-blooded.'], conclusion: 'A whale is warm-blooded.' },
          { prompt: 'A class has 12 students: 7 choose math and 5 choose science. What share chose math?', steps: ['Total = 12; math = 7.', 'Share = 7/12 ≈ 58%.', 'The other share is 5/12 ≈ 42%.'], conclusion: 'About 58% chose math.' }
        ]
      : isVerbal
        ? [
            { prompt: 'A passage says a new library policy gives residents more access, but staff worry about workload. What is the main idea?', steps: ['The first clause gives a benefit; the second gives a concern.', 'A main idea covers both sides, not only one detail.', 'Choose the balanced summary.'], conclusion: 'The main idea is the expanded access plus the staffing concern.' },
            { prompt: 'In "The weather was mild, so we ate outside", what does mild mean?', steps: ['Look for a cause-effect clue: mild weather allows eating outside.', 'Substitute options; only "not extreme" fits.', 'Check that the sentence still makes sense.'], conclusion: 'Mild means moderate or not extreme.' }
          ]
        : [
            { prompt: 'Write a topic sentence for a paragraph about reviewing mistakes.', steps: ['State a controlling idea: reviewing mistakes turns errors into learning.', 'Preview the support: correction, reflection, and retry.', 'Keep it specific but not a list of details.'], conclusion: 'Reviewing mistakes systematically improves exam preparation.' },
            { prompt: 'Choose the clearer revision: "Due to the fact that it rained, we stayed in."', steps: ['Notice wordy phrase "due to the fact that".', 'Replace with "Because".', 'Keep the cause-effect relation intact.'], conclusion: 'Because it rained, we stayed in.' }
          ];

  const figure = {
    kind: isMath ? 'steps' : isReasoning ? 'flow' : isWritingLike(subtestId) ? 'steps' : 'concept',
    title: subtestTitle,
    caption: `Quick visual map for the ${subtestTitle} section of ${subtitle}.`,
    items: isVerbal
      ? ['Read the question', 'Find the key clue', 'Eliminate extremes', 'Choose the best fit']
      : isMath
        ? ['Identify the unknown', 'Write the equation', 'Solve step by step', 'Check the answer']
        : isReasoning
          ? ['State the given fact', 'Test each option', 'Watch for assumptions', 'Conclude']
          : ['Know the task', 'State one idea', 'Support with evidence', 'Revise clearly']
  };

  return {
    id: `${ctx.examKey}/${VERSION}/${subtestId}`,
    examKey: ctx.examKey,
    contentVersion: VERSION,
    subtestId,
    title,
    objectives: [
      `Understand the ${subtestTitle} format in ${subtitle}.`,
      `Apply a reliable step-by-step method for ${focus.toLowerCase()}.`,
      `Avoid the most common distractor traps in ${subtitle}.`
    ],
    sections: [
      {
        heading: `Focus ${subtestTitle}`,
        paragraphs: [
          `${subtitle} includes a ${subtestTitle} section under this practice blueprint. Questions are designed to test reasoning and transfer, not memorised facts from a single textbook.`,
          'Read each question once for the task, then again for the evidence. The answer should be supported by the material in the question — not by a guess about the examiner.'
        ]
      },
      {
        heading: isMath ? 'Formula map' : isReasoning ? 'Evidence map' : isVerbal ? 'Reading map' : 'Writing map',
        paragraphs: [
          isMath
            ? 'Translate words into an equation before calculating. Keep units attached to every value and check whether the question asks for a number, a ratio, or a percentage.'
            : isReasoning
              ? 'Separate what is stated from what is assumed. A valid conclusion must follow from the premises; plausible conclusions that add unsupported details fail.'
              : isVerbal
                ? 'Main-idea questions ask what the whole passage supports. Vocabulary questions rely on nearby clues, and structure questions ask how a paragraph builds its point.'
                : 'A strong paragraph has one controlling idea, clear support, and a logical order. Revision means cutting repetition and fixing vague references.',
          isMath
            ? `For linear equations, do the same operation on both sides. For percentages, distinguish the original amount from the final amount.`
            : 'When two options seem close, compare them against the exact wording of the prompt instead of choosing the longest or most impressive phrase.'
        ]
      },
      {
        heading: 'Answer steps',
        paragraphs: [
          'First pass: answer questions you can solve immediately. Mark any question that needs a second move. On the second pass, return to the marked items with a fixed time budget.',
          'Eliminate clearly wrong options before comparing the remaining ones. Two distractors often reverse a relationship, add an absolute word, or report the wrong unit.',
          'For numeric answers, enter only the number requested. For multi-statement items, judge each statement separately before choosing your final response.'
        ]
      },
      {
        heading: 'Final check',
        paragraphs: [
          'Substitute your answer back into the original condition. Re-read your selected option together with the question to hear how it sounds.',
          'Keep a short error log after practice: label each miss as detail, misread, concept, or time pressure. Fix one label at a time.'
        ]
      }
    ],
    workedExamples: examples,
    commonMistakes: [
      'Picking an answer because it repeats a word from the passage.',
      'Skipping the final check after an arithmetic step.',
      isReasoning ? 'Assuming a cause from a correlation.' : isWritingLike(subtestId) ? 'Writing a broad opinion instead of a focused claim.' : 'Answering before identifying what the question actually asks.'
    ],
    recap: [
      'Read the task and find the key clue first.',
      'Eliminate extremes and unsupported options.',
      'Check units, wording, and the final answer.',
      'Log mistakes by type and review them later.'
    ],
    questionIds: [1, 2, 3, 4, 5].map((n) => `${ctx.examKey}/${VERSION}/drill-${subtestId}-0${n}`),
    sources: ctx.sources.map((s) => ({ title: s.title, url: s.url })),
    figure
  };
}

function isWritingLike(subtestId) { return subtestId === 'writing'; }

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const catalogPath = resolve(SITE, 'data/catalog.json');
  const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const existing = new Map(catalog.exams.map((e) => [`${e.countryCode}/${e.examId}`, e]));
  const entries = [];
  let generated = 0;

  for (const entry of catalog.exams) {
    const examKey = `${entry.countryCode}/${entry.examId}`;
    entries.push({ ...entry, region: regionFor(entry.countryCode), contentKind: examKey === CURATED_EXAM ? 'curated' : 'practice-preview' });
  }

  for (let ci = 0; ci < COUNTRIES.length; ci++) {
    const [cc, country, examId, title, locale, langs, category] = COUNTRIES[ci];
    const examKey = `${cc}/${examId}`;
    if (existing.has(examKey)) continue; // preserve richer authored content (Indonesia)
    const base = `data/${examKey}/${VERSION}`;
    const absBase = resolve(SITE, base);
    await mkdir(resolve(absBase, 'lessons'), { recursive: true });
    await mkdir(resolve(absBase, 'drills'), { recursive: true });

    const nativeLang = langs[0] || 'en';
    const defaultTitles = LOCAL_SUBTESTS[nativeLang] || LOCAL_SUBTESTS.en;
    const subtestTitles = EXAM_SUBTEST_OVERRIDES[examKey] || defaultTitles;
    const wikiUrl = `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(title)}`;
    const sources = [{ title: `${title} — general reference (verify official rules with the exam board)`, url: wikiUrl, verifiedAt: UPDATED }];
    const subtests = SUBTEST_IDS.map((id, i) => ({ id, title: subtestTitles[i] || LOCAL_SUBTESTS.en[i] }));
    const blocks = SUBTEST_IDS.map((id, i) => ({ id, subtestId: id, questionCount: 2, durationSeconds: [900, 1200, 900, 900][i] }));
    const lessons = SUBTEST_IDS.map((id, i) => ({
      id, title: `${subtestTitles[i] || LOCAL_SUBTESTS.en[i]}: ${id === 'verbal' ? 'Reading & Structure' : id === 'math' ? 'Algebra & Data' : id === 'reasoning' ? 'Logic & Evidence' : 'Clear Writing'}`,
      subtestId: id, url: `${base}/lessons/${id}.json`, drillPackId: `drill-${id}`
    }));
    const packs = [];
    for (const id of SUBTEST_IDS) packs.push({ id: `drill-${id}`, kind: 'drill', title: `${subtests.find((s) => s.id === id).title} — practice`, url: `${base}/drills/${id}.json` });
    packs.push({ id: 'mock-01', kind: 'mock', title: 'Tryout Lengkap 01', url: `${base}/mock-01.json` });
    packs.push({ id: 'mock-02', kind: 'mock', title: 'Tryout Lengkap 02', url: `${base}/mock-02.json` });
    const totalQuestions = blocks.reduce((n, b) => n + b.questionCount, 0);
    const totalSeconds = blocks.reduce((n, b) => n + b.durationSeconds, 0);
    const blueprint = {
      examKey, contentVersion: VERSION, year: YEAR, title, locale,
      category, timingProvenance: TIMING_PROVENANCE, timingLabel: TIMING_LABEL,
      resultLabel: `Hasil latihan — bukan skor resmi ${title}`,
      totalQuestions, totalSeconds, sources, subtests, blocks, lessons, packs
    };
    const ctx = { seed: ci + 1, title, country, examKey, sources };

    // Lessons
    for (let i = 0; i < SUBTEST_IDS.length; i++) {
      const id = SUBTEST_IDS[i];
      const lesson = lessonFor(ctx, id, subtests[i].title);
      await writeFile(resolve(absBase, 'lessons', `${id}.json`), JSON.stringify(lesson));
    }

    // Drill packs: 5 questions per lesson from templates 0..4
    for (const id of SUBTEST_IDS) {
      const builder = SUBTEST_BUILDERS[id];
      const questions = [];
      for (let v = 0; v < 5; v++) {
        const q = builder(v, ctx);
        questions.push({
          id: `${examKey}/${VERSION}/drill-${id}-0${v + 1}`,
          examKey, contentVersion: VERSION, subtestId: id, blockId: id, lessonId: id,
          difficulty: ['easy', 'medium', 'medium', 'hard', 'medium'][v],
          ...q,
          source: { kind: 'original', references: [{ title: sources[0].title, url: sources[0].url }] }
        });
      }
      await writeFile(resolve(absBase, 'drills', `${id}.json`), JSON.stringify({ id: `drill-${id}`, examKey, contentVersion: VERSION, questions }));
    }

    // Mock packs: 2 blocks per subtest x 2 = 8 questions per mock
    const complexTemplate = { verbal: 3, math: 4, reasoning: 3, writing: 3 };
    for (let m = 0; m < 2; m++) {
      const mockId = `mock-0${m + 1}`;
      const questions = [];
      for (const id of SUBTEST_IDS) {
        const builder = SUBTEST_BUILDERS[id];
        for (let i = 0; i < 2; i++) {
          const v = i === 1 ? complexTemplate[id] : (m === 0 ? 5 : 8);
          const q = builder(v, ctx);
          questions.push({
            id: `${examKey}/${VERSION}/${mockId}-${id}-0${i + 1}`,
            examKey, contentVersion: VERSION, subtestId: id, blockId: id, lessonId: id,
            difficulty: m === 0 ? (i === 0 ? 'easy' : 'medium') : (i === 0 ? 'medium' : 'hard'),
            ...q,
            source: { kind: 'original', references: [{ title: sources[0].title, url: sources[0].url }] }
          });
        }
      }
      await writeFile(resolve(absBase, `${mockId}.json`), JSON.stringify({ id: mockId, examKey, contentVersion: VERSION, questions }));
    }

    await writeFile(resolve(absBase, 'blueprint.json'), JSON.stringify(blueprint));
    entries.push({
      countryCode: cc, countryName: country, examId, title, locale,
      contentVersion: VERSION, blueprintUrl: `${base}/blueprint.json`,
      year: YEAR, category, languages: langs, updatedAt: UPDATED,
      region: regionFor(cc), contentKind: 'practice-preview'
    });
    generated++;
  }

  catalog.exams = entries;
  await writeFile(catalogPath, JSON.stringify(catalog) + '\n');
  console.log(`generated ${generated} new exams; catalog now ${catalog.exams.length} entries`);
}

main().catch((err) => { console.error(err); process.exit(1); });
