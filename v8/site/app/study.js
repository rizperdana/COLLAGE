import * as content from './content.js';
import * as storage from './storage.js';
import * as exam from './exam.js';
import { safeUrl, validateExternalUrl, timingLabelFor, resultLabelFor, DEFAULT_EXAM_KEY } from './validate.js';
import { requestPrecache, checkPrecache } from './register-sw.js';
import { createIcon, subtestChip, subtestMeta } from './ui.js';
import { createContentFigure, createMindMap } from './figures.js';
import { detectLocation } from './geo.js';
import { t, tr, dateLocale, resultLabelText, timingLabelText, currentLanguage, preferredLanguage, languageOptions } from './i18n.js';

const STORAGE_WARNING = 'Penyimpanan perangkat tidak tersedia. Progres hanya bertahan selama tab ini terbuka.';
const OFFLINE_TEXT = 'Materi belum tersedia offline';
const DIFFICULTY_LABEL = { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit' };


function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.attrs) {
    for (const key of Object.keys(options.attrs)) {
      const value = options.attrs[key];
      if (value !== undefined && value !== null && value !== false) {
        node.setAttribute(key, (key === 'placeholder' || key === 'aria-label' || key === 'title') && typeof value === 'string' ? t(value) : value);
      }
    }
  }
  if (options.text !== undefined) node.textContent = typeof options.text === 'string' ? t(options.text) : options.text;
  if (options.hidden) node.hidden = true;
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.append(child);
  }
  return node;
}

function clear(node) {
  node.replaceChildren();
}

function stripStepPrefix(text) {
  return typeof text === 'string' ? text.replace(/^\s*Langkah\s*\d+\s*[:.]\s*/i, '') : text;
}

function getTabId() {
  try {
    const key = 'collage-tab-id';
    let id = window.sessionStorage.getItem(key);
    if (!id) {
      id = window.crypto.randomUUID();
      window.sessionStorage.setItem(key, id);
    }
    return id;
  } catch (_) {
    if (!getTabId.fallback) getTabId.fallback = window.crypto.randomUUID();
    return getTabId.fallback;
  }
}

function formatPercent(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '0%';
  return `${Math.round(value)}%`;
}

function formatDuration(seconds) {
  const minutes = Math.round(seconds / 60);
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? tr`${h} jam ${m} menit` : tr`${h} jam`;
  }
  return tr`${minutes} menit`;
}

function formatDateTime(ms) {
  try {
    return new Date(ms).toLocaleString(dateLocale(), { dateStyle: 'medium', timeStyle: 'short' });
  } catch (_) {
    return String(ms);
  }
}

function storageWarningNode() {
  if (storage.isStorageAvailable()) return null;
  return el('p', { className: 'banner banner-warn', attrs: { role: 'status' }, text: STORAGE_WARNING });
}

function notify(ctx, text, kind) {
  if (ctx && typeof ctx.notify === 'function') ctx.notify(text, kind);
}

function retryView(root, ctx, message, retryFn) {
  const wrap = el('div', { className: 'view stack' });
  const box = el('div', { className: 'banner banner-error stack' }, [
    el('p', { text: message })
  ]);
  if (retryFn) {
    const retry = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Coba lagi' });
    retry.addEventListener('click', retryFn);
    box.append(retry);
  } else {
    const retry = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Coba lagi' });
    retry.addEventListener('click', () => {
      if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
      else window.location.reload();
    });
    box.append(retry);
  }
  wrap.append(box, el('p', {}, [el('a', { attrs: { href: '#/beranda' }, text: 'Beranda' })]));
  clear(root);
  root.append(wrap);
}

function loadingView(root, text = 'Memuat…') {
  clear(root);
  root.append(el('div', { className: 'view stack' }, [
    el('p', { className: 'muted', attrs: { role: 'status' }, text })
  ]));
}

function errorMessage(err) {
  if (err && err.code === 'offline') return OFFLINE_TEXT;
  if (err && err.message) return err.message;
  return 'Terjadi kesalahan saat memuat halaman.';
}

function externalLinks(container, items) {
  for (const item of items) {
    const url = safeUrl(item.url);
    if (!url) continue;
    const li = el('li');
    li.append(el('a', {
      attrs: { href: url, target: '_blank', rel: 'noopener noreferrer' },
      text: item.title
    }));
    container.append(li);
  }
}

function dialogEl(titleText) {
  const dialog = el('dialog', { className: 'dialog-native' });
  const panel = el('div', { className: 'dialog-panel stack' });
  const heading = el('h2', { className: 'card-title', text: titleText });
  panel.append(heading);
  dialog.append(panel);
  return { dialog, panel, heading };
}

function openNativeDialog(dialog, opener) {
  if (!dialog.isConnected) document.body.append(dialog);
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', 'open');
  }
  const close = () => {
    try { dialog.close(); } catch (_) { dialog.removeAttribute('open'); }
    dialog.remove();
    if (opener && typeof opener.focus === 'function') {
      try { opener.focus(); } catch (_) {}
    }
  };
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  return close;
}

function getSnapshotSafe() {
  return storage.readProgressSnapshot().catch(() => null);
}

function activeSessionDialog(ctx, session, onDiscardConfirmed) {
  const { dialog, panel } = dialogEl('Sesi yang belum selesai');
  const opener = document.activeElement;
  const label = session.mode === 'mock' ? 'tryout' : 'latihan';
  panel.append(el('p', { text: tr`Kamu masih memiliki sesi ${t(label)} yang aktif. Pilih untuk melanjutkan atau membuang sesi itu sebelum memulai yang baru.` }));
  const row = el('div', { className: 'row' });
  const continueBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Lanjutkan' });
  const close = openNativeDialog(dialog, opener);
  continueBtn.addEventListener('click', () => {
    close();
    ctx.navigate('#/run/' + encodeURIComponent(session.id));
  });
  row.append(continueBtn);
  const ownerHere = session.ownerTabId === null || session.ownerTabId === getTabId();
  if (!ownerHere) {
    panel.append(el('p', { className: 'banner banner-warn', text: 'Sesi sedang dibuka di tab lain. Sesi tidak dapat dibuang dari tab ini.' }));
  } else {
    const discardBtn = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Buang sesi lalu mulai baru' });
    discardBtn.addEventListener('click', async () => {
      discardBtn.disabled = true;
      try {
        await storage.discardSession(session.id, getTabId(), session.revision);
        const latest = await storage.readProgressSnapshot();
        close();
        await onDiscardConfirmed(latest.session || null);
      } catch (err) {
        discardBtn.disabled = false;
        panel.append(el('p', { className: 'banner banner-error', text: err && err.message ? err.message : 'Gagal membuang sesi.' }));
      }
    });
    row.append(discardBtn);
  }
  const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
  cancel.addEventListener('click', close);
  row.append(cancel);
  panel.append(row);
  return close;
}

function timingNoticeNodes(blueprint) {
  return [
    el('p', { className: 'supporting', text: timingLabelText(timingLabelFor(blueprint)) }),
    el('p', { className: 'muted supporting', text: resultLabelText(resultLabelFor(blueprint)) + '. ' + t('COLLAGE adalah aplikasi belajar mandiri.') })
  ];
}

function lessonFigureBlock(lesson) {
  if (!lesson || !lesson.figure) return null;
  return createContentFigure(lesson.figure);
}

function flagEmoji(code) {
  const cc = String(code || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '🌐';
  return String.fromCodePoint(...[...cc].map((ch) => 127397 + ch.charCodeAt(0)));
}
const REGION_LABELS = {
  asia: 'Asia-Pasifik',
  'central-asia': 'Asia Tengah',
  europe: 'Eropa',
  americas: 'Amerika',
  africa: 'Afrika',
  'middle-east': 'Timur Tengah',
  oceania: 'Oseania'
};

function contentBadge(entry) {
  if (entry && entry.contentKind === 'curated') {
    return el('span', { className: 'content-badge is-curated', text: 'Kurikulum lengkap' });
  }
  return el('span', { className: 'content-badge', text: 'Latihan preview' });
}


function countrySection(catalog, snapshot, ctx, opts = {}) {
  const selectedExamKey = snapshot.settings.selectedExamKey || DEFAULT_EXAM_KEY;
  const onPick = typeof opts.onPick === 'function' ? opts.onPick : null;
  const section = el('section', { className: 'country-panel card stack', attrs: { 'aria-label': 'Pilih ujian' } });
  const head = el('div', { className: 'country-head' });
  const titleBox = el('div', { className: 'stack-sm' });
  titleBox.append(
    el('h2', { className: 'card-title', text: 'Pilih ujian masuk' }),
    el('p', { className: 'supporting', text: 'Cari dan pilih ujian dari semua negara yang tersedia. Sistem merekomendasikan ujian berdasarkan lokasi IP-mu; materi dan tryout mengikuti ujian yang dipilih.' })
  );
  const detectIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': 'sky' } });
  detectIcon.append(createIcon('globe', 20));
  head.append(titleBox, detectIcon);
  section.append(head);

  const detectChip = el('p', { className: 'detect-chip', attrs: { role: 'status', 'aria-live': 'polite' } });
  detectChip.append(createIcon('compass', 16), el('span', { text: 'Mendeteksi lokasi dari IP…' }));
  section.append(detectChip);

  const searchField = el('div', { className: 'field' });
  const searchInput = el('input', {
    className: 'input',
    attrs: { id: 'country-exam-search', type: 'search', autocomplete: 'off', placeholder: 'Ketik nama ujian atau negara, lalu pilih dari daftar' }
  });
  searchField.append(el('label', { attrs: { for: 'country-exam-search' }, text: 'Cari ujian' }), searchInput);
  section.append(searchField);

  const regionChips = el('div', { className: 'region-chips', attrs: { role: 'group', 'aria-label': 'Filter wilayah' } });
  const regions = [];
  for (const entry of catalog) if (entry.region && !regions.includes(entry.region)) regions.push(entry.region);
  let activeRegion = '';
  const regionButtons = [];
  for (const value of ['', ...regions]) {
    const chip = el('button', {
      className: 'chip',
      attrs: { type: 'button', 'aria-pressed': value === '' ? 'true' : 'false', 'data-region': value },
      text: value === '' ? 'Semua wilayah' : t(REGION_LABELS[value] || value)
    });
    chip.addEventListener('click', () => {
      activeRegion = value;
      for (const button of regionButtons) button.setAttribute('aria-pressed', button === chip ? 'true' : 'false');
      applyFilter();
    });
    regionButtons.push(chip);
    regionChips.append(chip);
  }
  section.append(regionChips);

  const grid = el('div', { className: 'country-grid' });
  const cards = [];
  for (const entry of catalog) {
    const key = `${entry.countryCode}/${entry.examId}`;
    const active = key === selectedExamKey;
    const card = el('button', {
      className: 'country-card',
      attrs: { type: 'button', 'aria-pressed': active ? 'true' : 'false', 'data-country': entry.countryCode, 'data-region': entry.region || '' }
    });
    const flag = el('span', { className: 'flag-badge', attrs: { 'aria-hidden': 'true' }, text: flagEmoji(entry.countryCode) });
    const body = el('span', { className: 'country-card-body' });
    const meta = [entry.countryName, entry.year || entry.contentVersion, entry.category].filter(Boolean).join(' · ');
    body.append(
      el('b', { text: entry.title }),
      contentBadge(entry),
      el('span', { className: 'muted supporting', text: meta })
    );
    const mark = el('span', { className: 'country-mark', attrs: { 'aria-hidden': 'true' }, text: active ? '✓' : '→' });
    card.append(flag, body, mark);
    card.addEventListener('click', async () => {
      if (card.disabled) return;
      if (active && !onPick) return;
      card.disabled = true;
      try {
        await storage.saveSettings({ countryCode: entry.countryCode, selectedExamKey: key });
        notify(ctx, tr`Ujian dipilih: ${entry.title} (${entry.countryName})`, 'success');
        if (onPick) onPick(entry);
        else if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
      } catch (err) {
        card.disabled = false;
        notify(ctx, tr`Gagal menyimpan pilihan: ${err && err.message ? err.message : t('kesalahan')}`, 'error');
      }
    });
    cards.push({ card, key, entry, active });
    grid.append(card);
  }
  section.append(grid);

  const listStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  const rec = el('div', { className: 'detect-rec stack-sm', hidden: true });
  section.append(listStatus, rec);

  function applyFilter() {
    const query = searchInput.value.trim().toLowerCase();
    let shown = 0;
    for (const row of cards) {
      const hay = `${row.entry.title} ${row.entry.countryName} ${row.entry.examId} ${row.entry.countryCode} ${row.entry.category || ''}`.toLowerCase();
      const matchesQuery = !query || hay.includes(query);
      const matchesRegion = !activeRegion || row.entry.region === activeRegion;
      const visible = matchesQuery && matchesRegion;
      row.card.hidden = !visible;
      if (visible) shown++;
    }
    listStatus.textContent = query
      ? tr`${shown} ujian tersedia untuk pencarian "${searchInput.value.trim()}"`
      : tr`${shown} ujian tersedia`;
  }
  searchInput.addEventListener('input', applyFilter);
  applyFilter();

  detectLocation().then((loc) => {
    if (!section.isConnected) return;
    detectChip.replaceChildren();
    if (!loc) {
      detectChip.append(createIcon('compass', 16), el('span', { text: 'Lokasi IP tidak dapat dideteksi — pilih ujian secara manual.' }));
      return;
    }
    detectChip.append(
      createIcon('compass', 16),
      el('span', { text: tr`Terdeteksi dari IP: ${loc.countryName} (${loc.countryCode.toUpperCase()})` })
    );
    const matches = cards.filter((row) => row.entry.countryCode === loc.countryCode);
    rec.hidden = false;
    rec.replaceChildren();
    if (matches.length > 0) {
      rec.append(el('p', { className: 'supporting', text: tr`Rekomendasi berdasarkan IP: ${loc.countryName} — pilih salah satu ujian berikut.` }));
      for (const match of matches) {
        if (match.key === selectedExamKey) {
          rec.append(el('p', { className: 'badge', text: tr`✓ ${match.entry.title} sedang dipilih` }));
        } else {
          const pick = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: tr`Pilih ${match.entry.title} (${match.entry.countryName})` });
          pick.addEventListener('click', () => match.card.click());
          rec.append(pick);
        }
      }
    } else {
      const available = catalog.map((e) => `${e.countryName} — ${e.title}`).join(', ');
      rec.append(el('p', { className: 'banner banner-warn', text: tr`Kamu terdeteksi di ${loc.countryName}, tetapi belum ada materi negara itu. Yang tersedia: ${available}.` }));
    }
  });

  return section;
}

// Landing (#/): country + exam picker only; picking opens Beranda (#/beranda).
export async function renderLanding(root, ctx) {
  loadingView(root);
  let catalog;
  let snapshot;
  try {
    catalog = await content.loadCatalog();
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;
  const wrap = el('div', { className: 'view stack landing' });
  const landingHeader = el('header', { className: 'view-header stack' });
  landingHeader.append(
    el('h1', { className: 'page-title', text: 'COLLAGE' }),
    el('p', { className: 'lede', text: 'Belajar mandiri dan tryout untuk persiapan masuk perguruan tinggi. Pilih negara dan ujian untuk mulai.' })
  );
  // Language switcher: default is the IP country's native language.
  const langField = el('div', { className: 'field' });
  const langSelect = el('select', { className: 'input', attrs: { id: 'landing-language', 'aria-label': 'Bahasa tampilan' } });
  langSelect.append(el('option', { attrs: { value: '' }, text: 'Otomatis — bahasa negara dari IP' }));
  langField.append(el('label', { attrs: { for: 'landing-language' }, text: 'Bahasa tampilan' }), langSelect);
  landingHeader.append(langField);
  wrap.append(landingHeader);
  languageOptions().then((options) => {
    if (!langSelect.isConnected) return;
    for (const opt of options) langSelect.append(el('option', { attrs: { value: opt.code }, text: opt.label }));
    langSelect.value = preferredLanguage();
  }).catch(() => {});
  langSelect.addEventListener('change', async () => {
    const value = langSelect.value || '';
    try {
      await storage.saveSettings({ language: value });
      if (ctx && typeof ctx.applyLanguage === 'function') await ctx.applyLanguage(value);
      else if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
    } catch (err) {
      notify(ctx, tr`Gagal menyimpan pengaturan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`, 'error');
    }
  });
  wrap.append(countrySection(catalog, snapshot, ctx, {
    onPick: (entry) => {
      if (ctx && typeof ctx.navigate === 'function') ctx.navigate('#/beranda');
      else window.location.hash = '#/beranda';
    }
  }));
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);
  clear(root);
  root.append(wrap);
}

function aggregateSubtests(snapshot, examKey) {
  const map = new Map();
  for (const attempt of snapshot.attempts || []) {
    if (examKey && attempt.examKey !== examKey) continue;
    if (!attempt.summary || !Array.isArray(attempt.summary.bySubtest)) continue;
    for (const row of attempt.summary.bySubtest) {
      const current = map.get(row.subtestId) || { subtestId: row.subtestId, correct: 0, total: 0 };
      current.correct += row.correct;
      current.total += row.total;
      map.set(row.subtestId, current);
    }
  }
  return map;
}

export async function renderDashboard(root, ctx) {
  loadingView(root);
  let snapshot;
  let blueprint;
  let catalog;
  try {
    snapshot = await storage.readProgressSnapshot();
    catalog = await content.loadCatalog();
    const fallbackKey = catalog[0] ? `${catalog[0].countryCode}/${catalog[0].examId}` : DEFAULT_EXAM_KEY;
    const examKey = snapshot.settings.selectedExamKey || fallbackKey;
    blueprint = await loadPublishedBlueprint(examKey).catch(async (err) => {
      if (err && err.code === 'not-found') return loadPublishedBlueprint(fallbackKey);
      throw err;
    });
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;
  const wrap = el('div', { className: 'view stack' });
  const settings = snapshot.settings || {};
  const examKey = settings.selectedExamKey || `${blueprint.examKey}`;
  const lessons = (snapshot.lessons || []).filter((row) => row.examKey === blueprint.examKey && row.contentVersion === blueprint.contentVersion);
  const completedIds = new Set(lessons.map((row) => row.id));
  const totalLessons = blueprint.lessons.length;
  const completedCount = blueprint.lessons.filter((l) => completedIds.has(`${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`)).length;

  const attempts = (snapshot.attempts || []).slice().sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
  const latest = attempts.find((a) => a.examKey === blueprint.examKey) || null;
  const subtestTotals = aggregateSubtests(snapshot, blueprint.examKey);
  let weak = null;
  for (const subtest of blueprint.subtests) {
    const row = subtestTotals.get(subtest.id);
    if (!row || row.total === 0) continue;
    const accuracy = row.correct / row.total;
    if (!weak || accuracy < weak.accuracy) weak = { subtest, accuracy };
  }

  const hero = el('section', { className: 'hero stack-sm', attrs: { 'aria-label': 'Ringkasan belajar' } });
  hero.append(el('span', { className: 'hero-eyebrow' }));
  const entryForHero = catalog.find((e) => `${e.countryCode}/${e.examId}` === blueprint.examKey) || null;
  hero.lastChild.append(createIcon('spark', 14), el('span', { text: `${blueprint.title}${blueprint.year ? ' ' + blueprint.year : ''}${entryForHero && entryForHero.category ? ' · ' + entryForHero.category : ''}` }));
  hero.append(el('h1', { className: 'hero-title', text: tr`Belajar ${blueprint.title}, satu soal demi satu soal.` }));
  const mockCount = blueprint.packs.filter((p) => p.kind === 'mock').length;
  hero.append(el('p', { className: 'hero-sub', text: tr`Ruang belajar mandiri untuk ${blueprint.title} — materi ringkas, latihan langsung, dan ${mockCount} paket tryout. Progres tersimpan di perangkat ini.` }));
  const heroActions = el('div', { className: 'hero-actions' });
  if (snapshot.session && snapshot.session.status === 'active') {
    const label = snapshot.session.mode === 'mock' ? 'Lanjutkan tryout' : 'Lanjutkan latihan';
    const go = el('a', { className: 'btn btn-primary', attrs: { href: '#/run/' + encodeURIComponent(snapshot.session.id) } });
    go.append(createIcon('play', 18), el('span', { text: label }));
    heroActions.append(go);
  } else {
    const start = el('a', { className: 'btn btn-primary', attrs: { href: '#/exam/' + examKey } });
    start.append(createIcon('play', 18), el('span', { text: attempts.length ? 'Mulai latihan baru' : 'Mulai belajar' }));
    heroActions.append(start);
  }
  const examBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/exam/' + examKey } });
  examBtn.append(createIcon('clipboard', 18), el('span', { text: 'Lihat tryout' }));
  heroActions.append(examBtn);
  const progressLink = el('a', { className: 'btn btn-secondary', attrs: { href: '#/progress' } });
  progressLink.append(createIcon('chart', 18), el('span', { text: 'Progres' }));
  heroActions.append(progressLink);
  const changeExam = el('a', { className: 'btn btn-secondary', attrs: { href: '#/' } });
  changeExam.append(createIcon('globe', 18), el('span', { text: 'Ganti ujian' }));
  heroActions.append(changeExam);
  hero.append(heroActions);
  const heroStats = el('div', { className: 'hero-stats' });
  const statItem = (value, label) => {
    const b = el('div', { className: 'hero-stat' });
    b.append(el('b', { text: value }), el('span', { text: label }));
    return b;
  };
  heroStats.append(
    statItem(`${completedCount}/${totalLessons}`, t('Materi selesai')),
    statItem(latest ? formatPercent(latest.summary.accuracy) : '—', t('Akurasi terakhir')),
    statItem(String(attempts.length), t('Sesi tercatat')),
    statItem(formatDuration(blueprint.totalSeconds), t('Durasi tryout'))
  );
  hero.append(heroStats);
  wrap.append(hero);
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);

  const grid = el('div', { className: 'bento' });

  const continueCard = el('section', { className: 'card bento-card bento-4', attrs: { 'data-accent': 'primary' } });
  const continueHead = el('div', { className: 'card-head' });
  continueHead.append(el('h2', { className: 'card-title', text: snapshot.session && snapshot.session.status === 'active' ? 'Lanjutkan' : 'Mulai sekarang' }));
  const continueIcon = el('span', { className: 'card-icon' });
  continueIcon.append(createIcon(snapshot.session && snapshot.session.status === 'active' ? 'play' : 'spark', 20));
  continueHead.append(continueIcon);
  continueCard.append(continueHead);
  if (snapshot.session && snapshot.session.status === 'active') {
    const label = snapshot.session.mode === 'mock' ? 'Lanjutkan tryout' : 'Lanjutkan latihan';
    continueCard.append(el('p', { text: tr`Ada sesi ${snapshot.session.mode === 'mock' ? t('tryout') : t('latihan')} yang belum selesai (${snapshot.session.questionIds.length} ${t('soal')}).` }));
    const go = el('a', { className: 'btn btn-primary', attrs: { href: '#/run/' + encodeURIComponent(snapshot.session.id) } });
    go.append(createIcon('play', 18), el('span', { text: label }));
    continueCard.append(go);
  } else if (attempts.length === 0) {
    continueCard.append(el('p', { text: 'Belum ada riwayat. Mulai dari materi atau langsung latihan.' }));
    const go = el('a', { className: 'btn btn-primary', attrs: { href: '#/exam/' + examKey } });
    go.append(createIcon('play', 18), el('span', { text: 'Mulai dari materi' }));
    continueCard.append(go);
  } else {
    continueCard.append(el('p', { text: 'Tidak ada sesi aktif. Mulai latihan atau tryout baru.' }));
    const go = el('a', { className: 'btn btn-primary', attrs: { href: '#/practice/' + examKey } });
    go.append(createIcon('play', 18), el('span', { text: 'Mulai latihan' }));
    continueCard.append(go);
  }
  grid.append(continueCard);

  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
  const progressCard = el('section', { className: 'card bento-card bento-4' });
  const progressHead = el('div', { className: 'card-head' });
  progressHead.append(el('h2', { className: 'card-title', text: 'Materi selesai' }));
  const progressIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': 'lime' } });
  progressIcon.append(createIcon('book', 20));
  progressHead.append(progressIcon);
  progressCard.append(progressHead);
  const ringRow = el('div', { className: 'ring-row' });
  const ring = el('div', { className: 'ring', attrs: { role: 'progressbar', 'aria-label': 'Materi selesai', 'aria-valuemin': '0', 'aria-valuemax': String(totalLessons), 'aria-valuenow': String(completedCount) } });
  ring.style.setProperty('--p', String(pct));
  ring.append(el('b', { text: `${pct}%` }));
  const ringMeta = el('div', { className: 'ring-meta' });
  ringMeta.append(
    el('b', { text: `${completedCount} / ${totalLessons}` }),
    el('span', { className: 'muted supporting', text: completedCount === 0 ? 'Belum ada materi selesai' : 'Materi selesai' })
  );
  ringRow.append(ring, ringMeta);
  progressCard.append(ringRow);
  const catalogBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/exams' } });
  catalogBtn.append(createIcon('layers', 18), el('span', { text: 'Buka katalog materi' }));
  progressCard.append(catalogBtn);
  grid.append(progressCard);

  const weakCard = el('section', { className: 'card bento-card bento-4' });
  const weakHead = el('div', { className: 'card-head' });
  weakHead.append(el('h2', { className: 'card-title', text: 'Topik terlemah' }));
  const weakIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': 'peach' } });
  weakIcon.append(createIcon('target', 20));
  weakHead.append(weakIcon);
  weakCard.append(weakHead);
  weakCard.append(el('p', { className: 'muted supporting', text: 'Topik dinilai dari akurasi latihan tersimpan; bukan prediksi kelulusan.' }));
  if (weak) {
    weakCard.append(el('p', { text: tr`${weak.subtest.title} — akurasi ${formatPercent(weak.accuracy * 100)}` }));
    const practiceBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/practice/' + examKey } });
    practiceBtn.append(createIcon('rotate', 18), el('span', { text: 'Latih topik ini' }));
    weakCard.append(practiceBtn);
  } else {
    weakCard.append(el('p', { text: 'Belum dilatih' }));
    const practiceBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/practice/' + examKey } });
    practiceBtn.append(createIcon('play', 18), el('span', { text: 'Mulai latihan' }));
    weakCard.append(practiceBtn);
  }
  grid.append(weakCard);

  const examCard = el('section', { className: 'card bento-card bento-6' });
  const examHead = el('div', { className: 'card-head' });
  examHead.append(el('h2', { className: 'card-title', text: 'Ujian terpilih' }));
  const examIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': 'sky' } });
  examIcon.append(createIcon('clipboard', 20));
  examHead.append(examIcon);
  examCard.append(examHead);
  examCard.append(el('p', { text: `${blueprint.title}${entryForHero ? ' — ' + entryForHero.countryName : ''}${blueprint.locale ? ' (' + blueprint.locale + ')' : ''}` }));
  const summaryPills = el('div', { className: 'exam-summary-card' });
  const pill = (icon, text) => {
    const p = el('span', { className: 'summary-pill' });
    p.append(createIcon(icon, 15), el('span', { text }));
    return p;
  };
  summaryPills.append(pill('layers', tr`${blueprint.totalQuestions} soal`), pill('clock', formatDuration(blueprint.totalSeconds)), pill('book', tr`${totalLessons} materi`));
  examCard.append(summaryPills);
  examCard.append(el('p', { className: 'muted supporting', text: timingLabelText(timingLabelFor(blueprint)) }));
  const subtestList = el('ul', { className: 'subtest-chips' });
  for (const subtest of blueprint.subtests) {
    const li = el('li');
    li.append(subtestChip(subtest.id, subtest.title));
    subtestList.append(li);
  }
  examCard.append(subtestList);
  const examLink = el('a', { className: 'btn btn-secondary', attrs: { href: '#/exam/' + examKey } });
  examLink.append(createIcon('arrowRight', 18), el('span', { text: 'Lihat materi dan tryout' }));
  examCard.append(examLink);
  grid.append(examCard);

  const accuracyCard = el('section', { className: 'card bento-card bento-6' });
  const accuracyHead = el('div', { className: 'card-head' });
  accuracyHead.append(el('h2', { className: 'card-title', text: 'Akurasi terakhir' }));
  const accuracyIcon = el('span', { className: 'card-icon' });
  accuracyIcon.append(createIcon('trophy', 20));
  accuracyHead.append(accuracyIcon);
  accuracyCard.append(accuracyHead);
  if (latest) {
    accuracyCard.append(el('p', { className: 'score big-score', text: formatPercent(latest.summary.accuracy) }));
    accuracyCard.append(el('p', { className: 'supporting', text: tr`${latest.summary.correct} benar, ${latest.summary.wrong} salah, ${latest.summary.unanswered} tidak dijawab dari ${latest.summary.total} soal.` }));
    accuracyCard.append(el('p', { className: 'muted supporting', text: `${resultLabelText(resultLabelFor(blueprint))}. ${formatDateTime(latest.submittedAt)}` }));
    const resultBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/result/' + encodeURIComponent(latest.id) } });
    resultBtn.append(createIcon('chart', 18), el('span', { text: 'Lihat hasil terakhir' }));
    accuracyCard.append(resultBtn);
  } else {
    accuracyCard.append(el('p', { text: 'Belum ada riwayat' }));
    const practiceBtn = el('a', { className: 'btn btn-secondary', attrs: { href: '#/practice/' + examKey } });
    practiceBtn.append(createIcon('play', 18), el('span', { text: 'Mulai latihan' }));
    accuracyCard.append(practiceBtn);
  }
  grid.append(accuracyCard);

  wrap.append(grid);
  clear(root);
  root.append(wrap);
}


export async function renderExams(root, ctx) {
  loadingView(root);
  let catalog;
  try {
    catalog = await content.loadCatalog();
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  const wrap = el('div', { className: 'view stack' });
  wrap.append(el('header', { className: 'view-header stack' }, [
    el('h1', { className: 'page-title', text: 'Belajar' }),
    el('p', { className: 'lede', text: 'Pilih negara dan ujian yang tersedia. Semua ujian di katalog sudah memiliki materi, latihan bab, dan paket tryout sendiri.' })
  ]));

  const form = el('form', { className: 'filters', attrs: { role: 'search', 'aria-label': 'Cari ujian' } });
  const searchField = el('div', { className: 'field' });
  const searchInput = el('input', {
    className: 'input',
    attrs: { id: 'exam-search', type: 'search', autocomplete: 'off', placeholder: 'Cari nama ujian atau negara' }
  });
  searchField.append(el('label', { attrs: { for: 'exam-search' }, text: 'Cari ujian' }), searchInput);
  const countryField = el('div', { className: 'field' });
  const countrySelect = el('select', { className: 'input', attrs: { id: 'exam-country' } });
  countrySelect.append(el('option', { attrs: { value: '' }, text: 'Semua negara' }));
  const countries = [];
  for (const entry of catalog) if (!countries.includes(entry.countryName)) countries.push(entry.countryName);
  for (const name of countries) countrySelect.append(el('option', { attrs: { value: name }, text: name }));
  countryField.append(el('label', { attrs: { for: 'exam-country' }, text: 'Negara' }), countrySelect);
  form.append(searchField, countryField);
  wrap.append(form);

  const listHost = el('div', { className: 'stack' });
  wrap.append(listHost);
  const status = el('p', { className: 'muted', attrs: { role: 'status', 'aria-live': 'polite' } });
  wrap.append(status);

  function draw() {
    clear(listHost);
    const query = searchInput.value.trim().toLowerCase();
    const country = countrySelect.value;
    const filtered = catalog.filter((entry) => {
      if (country && entry.countryName !== country) return false;
      if (!query) return true;
      return `${entry.title} ${entry.countryName} ${entry.examId} ${entry.category || ''} ${(entry.languages || []).join(' ')}`.toLowerCase().includes(query);
    });
    status.textContent = tr`${filtered.length} ujian ditemukan`;
    if (filtered.length === 0) {
      const empty = el('div', { className: 'empty stack' }, [
        el('p', { text: 'Tidak ada ujian yang cocok dengan filter.' })
      ]);
      const reset = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Atur ulang filter' });
      reset.addEventListener('click', () => {
        searchInput.value = '';
        countrySelect.value = '';
        draw();
      });
      empty.append(reset);
      listHost.append(empty);
      return;
    }
    const grouped = new Map();
    for (const entry of filtered) {
      if (!grouped.has(entry.countryName)) grouped.set(entry.countryName, []);
      grouped.get(entry.countryName).push(entry);
    }
    for (const [countryName, entries] of grouped) {
      const group = el('section', { className: 'section stack' }, [
        el('h2', { text: countryName })
      ]);
      const grid = el('div', { className: 'grid bento' });
      for (const entry of entries) {
        const examKey = `${entry.countryCode}/${entry.examId}`;
        const card = el('article', { className: 'card bento-card' }, [
          el('h3', { className: 'card-title', text: entry.title }),
          contentBadge(entry),
          el('p', { className: 'supporting', text: `${entry.countryName} — ${entry.locale}${entry.year ? ' · ' + entry.year : ''}` }),
          el('p', { className: 'supporting', text: tr`Versi ${entry.contentVersion}${entry.category ? ' · ' + entry.category : ''}${entry.languages ? ' · ' + t('Bahasa') + ': ' + entry.languages.join(', ') : ''}.` })
        ]);
        card.append(el('a', { className: 'btn btn-primary', attrs: { href: '#/exam/' + examKey }, text: 'Buka ujian' }));
        grid.append(card);
      }
      group.append(grid);
      listHost.append(group);
    }
  }

  searchInput.addEventListener('input', draw);
  countrySelect.addEventListener('change', draw);
  form.addEventListener('submit', (event) => event.preventDefault());
  draw();
  clear(root);
  root.append(wrap);
}


function splitExamKey(examKey) {
  if (typeof examKey !== 'string') return null;
  const parts = examKey.split('/');
  if (parts.length !== 2) return null;
  if (!parts.every((p) => /^[a-z0-9_][a-z0-9_-]*$/.test(p))) return null;
  return { country: parts[0], exam: parts[1] };
}

function findCatalogEntry(catalog, examKey) {
  const parsed = splitExamKey(examKey);
  if (!parsed) return null;
  return catalog.find((entry) => entry.countryCode === parsed.country && entry.examId === parsed.exam) || null;
}

async function loadPublishedBlueprint(examKey) {
  const catalog = await content.loadCatalog();
  const parsed = splitExamKey(examKey);
  const entry = parsed && catalog.find((e) => e.countryCode === parsed.country && e.examId === parsed.exam);
  if (!entry) throw new content.ContentError('not-found', 'Ujian tidak ditemukan di katalog.');
  return content.loadBlueprint(examKey, entry.contentVersion);
}

function mockStartFlow(root, ctx, blueprint, mockPack, snapshot, onStarted, dialogHost) {
  const opener = document.activeElement;
  const parsed = splitExamKey(blueprint.examKey);

  async function confirmAndStart() {
    const { dialog, panel } = dialogEl(tr`Mulai ${mockPack.title}?`);
    const close = openNativeDialog(dialog, opener);
    panel.append(
      el('p', { text: `${blueprint.title} — ${mockPack.title}` }),
      el('p', { text: tr`${blueprint.totalQuestions} soal, ${formatDuration(blueprint.totalSeconds)}, ${blueprint.blocks.length} bagian berurutan.` }),
      el('p', { className: 'supporting', text: timingLabelText(timingLabelFor(blueprint)) }),
      el('p', { className: 'supporting', text: tr`Aturan aplikasi: soal dibagi menjadi ${blueprint.blocks.length} bagian berurutan. Kamu dapat berpindah soal dan mengubah jawaban hanya di bagian yang sedang aktif; bagian sebelumnya dan berikutnya terkunci. Waktu setiap bagian berjalan terus dan tidak dapat dijeda.` }),
      el('p', { className: 'banner banner-warn', text: 'Mode integritas aktif: keluar dari tab, keluar layar penuh, menyalin/menempel teks soal, menu klik kanan, dan pintasan inspeksi dicatat. Pelanggaran berpoin membuat hasil ditandai dan tidak masuk peringkat.' })
    );
    const errorBox = el('div', { className: 'banner banner-error', hidden: true });
    panel.append(errorBox);
    const row = el('div', { className: 'row' });
    const startBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Mulai tryout' });
    const cancelBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
    cancelBtn.addEventListener('click', close);
    startBtn.addEventListener('click', async () => {
      startBtn.disabled = true;
      startBtn.textContent = t('Menyiapkan…');
      errorBox.hidden = true;
      try {
        const pack = await content.loadQuestionPack(blueprint, mockPack.id);
        const questionIds = pack.questions.map((q) => q.id);
        if (questionIds.length !== blueprint.totalQuestions) throw new Error('Jumlah soal paket tidak sesuai blueprint.');
        const session = exam.createSession({
          blueprint,
          packIds: [mockPack.id],
          questionIds,
          mode: 'mock',
          now: Date.now(),
          id: window.crypto.randomUUID(),
          ownerTabId: getTabId()
        });
        await storage.saveSession(session);
        close();
        onStarted(session.id);
      } catch (err) {
        startBtn.disabled = false;
        startBtn.textContent = t('Mulai tryout');
        errorBox.hidden = false;
        errorBox.textContent = tr`Gagal memulai tryout: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
        const retry = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Coba lagi' });
        retry.addEventListener('click', () => startBtn.click());
        errorBox.append(el('div', {}), retry);
      }
    });
    row.append(startBtn, cancelBtn);
    panel.append(row);
  }

  if (snapshot.session && snapshot.session.status === 'active') {
    activeSessionDialog(ctx, snapshot.session, async () => {
      await confirmAndStart();
    });
    return;
  }
  confirmAndStart();
}

export async function renderExam(root, ctx, examKey) {
  loadingView(root);
  let catalog;
  let blueprint;
  let snapshot;
  try {
    catalog = await content.loadCatalog();
    const entry = findCatalogEntry(catalog, examKey);
    if (!entry) {
      if (!root.isConnected) return;
      retryView(root, ctx, 'Ujian tidak ditemukan di katalog.');
      return;
    }
    blueprint = await content.loadBlueprint(examKey, entry.contentVersion);
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  const entry = findCatalogEntry(catalog, examKey);
  const wrap = el('div', { className: 'view stack' });
  wrap.append(el('header', { className: 'view-header stack' }, [
    el('p', { className: 'muted', text: tr`${entry.countryName} — ${entry.locale}${entry.updatedAt ? ' · ' + t('diperbarui') + ' ' + entry.updatedAt : ''}${entry.languages ? ' · ' + t('bahasa') + ': ' + entry.languages.join(', ') : ''}` }),
    contentBadge(entry),
    el('h1', { className: 'page-title', text: `${blueprint.title} ${blueprint.year}` }),
    el('p', { className: 'lede', text: tr`Versi konten ${blueprint.contentVersion}${blueprint.year ? ' (' + blueprint.year + ')' : ''}. Materi dan tryout latihan untuk persiapan masuk perguruan tinggi.` })
  ]));
  if (entry.contentKind !== 'curated') {
    wrap.append(el('p', { className: 'banner banner-warn', text: 'Paket negara ini adalah latihan ringkas (preview). Jumlah bagian, soal, dan waktu adalah acuan belajar, bukan format resmi ujian.' }));
  }
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);
  const overview = el('section', { className: 'card stack', attrs: { 'aria-label': 'Susunan ujian' } });
  const overviewHead = el('div', { className: 'card-head' });
  overviewHead.append(el('h2', { className: 'card-title', text: 'Susunan ujian' }));
  const overviewIcon = el('span', { className: 'card-icon' });
  overviewIcon.append(createIcon('clipboard', 20));
  overviewHead.append(overviewIcon);
  overview.append(overviewHead);
  const pills = el('div', { className: 'exam-summary-card' });
  const pill = (icon, text) => {
    const p = el('span', { className: 'summary-pill' });
    p.append(createIcon(icon, 15), el('span', { text }));
    return p;
  };
  pills.append(pill('layers', tr`${blueprint.totalQuestions} soal`), pill('clock', formatDuration(blueprint.totalSeconds)), pill('book', tr`${blueprint.lessons.length} materi`), pill('trophy', tr`${blueprint.packs.filter((p) => p.kind === 'mock').length} paket tryout`));
  overview.append(pills);
  overview.append(...timingNoticeNodes(blueprint));
  wrap.append(overview);

  const subtestGrid = el('div', { className: 'subtest-grid' });
  for (const subtest of blueprint.subtests) {
    const blocks = blueprint.blocks.filter((b) => b.subtestId === subtest.id);
    const count = blocks.reduce((sum, b) => sum + b.questionCount, 0);
    const seconds = blocks.reduce((sum, b) => sum + b.durationSeconds, 0);
    const meta = subtestMeta(subtest.id);
    const row = el('div', { className: 'subtest-row-card' });
    const icon = el('span', { className: 'card-icon', attrs: { 'data-tone': meta.tone } });
    icon.append(createIcon(meta.icon, 18));
    const body = el('div');
    body.append(el('b', { text: subtest.title }), el('span', { text: tr`${count} soal · ${formatDuration(seconds)}` }));
    row.append(icon, body);
    subtestGrid.append(row);
  }
  wrap.append(subtestGrid);

  const mockSection = el('section', { className: 'section stack' }, [
    el('h2', { text: 'Tryout' }),
    el('p', { className: 'supporting', text: tr`${blueprint.packs.filter((p) => p.kind === 'mock').length} paket tryout lengkap. Soal latihan mandiri, bukan ujian resmi; kunci jawaban tersedia setelah selesai.` }),
    el('p', { className: 'banner banner-warn', text: 'Mode integritas tryout: keluar tab, keluar layar penuh, menyalin atau menempel teks, menu klik kanan, dan pintasan inspeksi dicatat. Hasil dengan pelanggaran ditandai dan dikeluarkan dari peringkat lokal.' })
  ]);
  const mockGrid = el('div', { className: 'bento' });
  for (const pack of blueprint.packs.filter((p) => p.kind === 'mock')) {
    const isActiveSession = snapshot.session && snapshot.session.mode === 'mock' && snapshot.session.packIds.includes(pack.id);
    const card = el('article', { className: 'card bento-card bento-6 pack-card', attrs: { 'data-pack': pack.id } });
    const packHead = el('div', { className: 'card-head' });
    packHead.append(el('h3', { className: 'card-title', text: pack.title || pack.id }));
    const packIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': pack.id === 'mock-02' ? 'lime' : 'teal' } });
    packIcon.append(createIcon('clipboard', 20));
    packHead.append(packIcon);
    card.append(packHead);
    const packMeta = el('div', { className: 'pack-meta' });
    const metaItem = (icon, text) => {
      const s = el('span');
      s.append(createIcon(icon, 15), el('span', { text }));
      return s;
    };
    packMeta.append(metaItem('layers', tr`${blueprint.totalQuestions} soal`), metaItem('clock', formatDuration(blueprint.totalSeconds)), metaItem('list', tr`${blueprint.blocks.length} bagian berurutan`));
    card.append(packMeta);
    card.append(el('p', { className: 'muted supporting', text: timingLabelText(timingLabelFor(blueprint)) }));
    if (isActiveSession) card.append(el('p', { className: 'supporting', text: 'Ada sesi tryout yang belum selesai untuk paket ini.' }));
    const btn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' } });
    btn.append(createIcon('play', 18), el('span', { text: 'Mulai tryout' }));
    btn.addEventListener('click', () => {
      mockStartFlow(root, ctx, blueprint, pack, snapshot, (attemptId) => {
        ctx.navigate('#/run/' + encodeURIComponent(attemptId));
      });
    });
    card.append(btn);
    mockGrid.append(card);
  }
  mockSection.append(mockGrid);
  wrap.append(mockSection);

  const offlineSection = el('section', { className: 'card stack' });
  offlineSection.append(el('h2', { className: 'card-title', text: 'Simpan offline' }));
  const offlineText = el('p', { className: 'supporting', text: 'Unduh semua materi, latihan, dan dua paket tryout untuk versi konten ini agar dapat dibuka tanpa jaringan.' });
  const offlineStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  const offlineBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Simpan offline' });
  const offlineUrls = [
    `data/${blueprint.examKey}/${blueprint.contentVersion}/blueprint.json`,
    ...blueprint.lessons.map((l) => l.url),
    ...blueprint.packs.map((p) => p.url)
  ];
  async function refreshOfflineState() {
    try {
      const res = await checkPrecache({ examKey: blueprint.examKey, contentVersion: blueprint.contentVersion, urls: offlineUrls });
      if (res && res.ok) offlineStatus.textContent = tr`Tersedia offline (${offlineUrls.length} berkas).`;
      else if (res && res.unavailable) offlineStatus.textContent = t('Penyimpanan offline tidak didukung peramban ini.');
      else offlineStatus.textContent = t('Materi belum tersimpan offline.');
    } catch (_) {
      offlineStatus.textContent = '';
    }
  }
  offlineBtn.addEventListener('click', async () => {
    offlineBtn.disabled = true;
    offlineText.textContent = t('Menyiapkan materi…');
    try {
      for (const lesson of blueprint.lessons) await content.loadLesson(blueprint, lesson.id);
      for (const pack of blueprint.packs) await content.loadQuestionPack(blueprint, pack.id);
      offlineText.textContent = t('Menyimpan ke cache offline…');
      const res = await requestPrecache({
        examKey: blueprint.examKey,
        contentVersion: blueprint.contentVersion,
        urls: offlineUrls,
        onProgress: (info) => {
          if (info.phase === 'start') offlineStatus.textContent = tr`Menyimpan ${info.total} berkas…`;
        }
      });
      if (res && res.ok) {
        offlineStatus.textContent = tr`Tersedia offline (${res.cached ? res.cached.length : offlineUrls.length} berkas).`;
        offlineText.textContent = t('Semua materi versi ini tersimpan untuk dipakai tanpa jaringan.');
      } else if (res && res.unavailable) {
        offlineStatus.textContent = t('Penyimpanan offline tidak tersedia di peramban ini. Gunakan online.');
      } else {
        offlineStatus.textContent = tr`Gagal menyimpan offline: ${res && res.failed ? res.failed.length : 0} berkas gagal.`;
        offlineText.textContent = t('Materi belum lengkap tersimpan offline. Coba lagi saat koneksi stabil.');
        offlineBtn.disabled = false;
      }
    } catch (err) {
      offlineStatus.textContent = tr`Gagal menyimpan offline: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      offlineBtn.disabled = false;
    }
  });
  offlineSection.append(offlineText, offlineBtn, offlineStatus);
  wrap.append(offlineSection);
  refreshOfflineState();

  const lessonSection = el('section', { className: 'section stack' });
  lessonSection.append(el('h2', { text: 'Materi' }));
  const completedIds = new Set((snapshot.lessons || []).map((row) => row.id));
  const progressWrap = el('div', { className: 'card lesson-progress-card stack-sm' });
  const progressHead = el('div', { className: 'card-head' });
  const progressTitle = el('h3', { className: 'card-title', text: 'Progres materi' });
  const checkAllBtn = el('button', { className: 'btn btn-secondary btn-sm', attrs: { type: 'button' } });
  progressHead.append(progressTitle, checkAllBtn);
  progressWrap.append(progressHead);
  const progressText = el('p', { className: 'supporting' });
  const progressBar = el('progress', { className: 'progress lesson-progress-bar', attrs: { 'aria-label': 'Progres materi selesai', 'aria-valuemin': '0', 'aria-valuemax': String(blueprint.lessons.length) } });
  progressWrap.append(progressBar, progressText);
  lessonSection.append(progressWrap);
  function updateLessonProgress() {
    const done = blueprint.lessons.filter((l) => completedIds.has(`${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`)).length;
    const total = blueprint.lessons.length;
    const left = total - done;
    progressBar.value = done;
    progressBar.max = total;
    progressBar.setAttribute('aria-valuenow', String(done));
    progressText.textContent = left
      ? tr`${done} dari ${total} materi selesai (${Math.round((done / total) * 100)}%) · ${left} tersisa`
      : tr`${done} dari ${total} materi selesai (${Math.round((done / total) * 100)}%) · semua materi selesai!`;
    checkAllBtn.textContent = left === 0 ? t('Batalkan semua centang') : t('Centang semua tersisa');
    checkAllBtn.disabled = total === 0;
  }
  checkAllBtn.addEventListener('click', async () => {
    const allDone = blueprint.lessons.every((l) => completedIds.has(`${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`));
    const targets = blueprint.lessons.filter((l) => (allDone ? completedIds.has(`${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`) : !completedIds.has(`${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`)));
    if (targets.length === 0) return;
    checkAllBtn.disabled = true;
    checkAllBtn.textContent = t('Menyimpan…');
    try {
      for (const lesson of targets) {
        const fullId = `${blueprint.examKey}/${blueprint.contentVersion}/${lesson.id}`;
        await storage.setLessonComplete(fullId, !allDone);
        if (allDone) completedIds.delete(fullId);
        else completedIds.add(fullId);
      }
      notify(ctx, allDone ? t('Semua centang materi dibatalkan.') : t('Semua materi ditandai selesai.'), 'success');
      drawLessons();
      updateLessonProgress();
    } catch (err) {
      notify(ctx, tr`Gagal menyimpan: ${err && err.message ? err.message : t('kesalahan')}`, 'error');
      updateLessonProgress();
    }
  });
  const viewMode = snapshot.settings && snapshot.settings.listView === 'list' ? 'list' : 'cards';
  const filterRow = el('div', { className: 'filters' });
  const searchField = el('div', { className: 'field' });
  const searchInput = el('input', { className: 'input', attrs: { id: 'lesson-search', type: 'search', placeholder: 'Cari judul materi', autocomplete: 'off' } });
  searchField.append(el('label', { attrs: { for: 'lesson-search' }, text: 'Cari materi' }), searchInput);
  const subtestField = el('div', { className: 'field' });
  const subtestSelect = el('select', { className: 'input', attrs: { id: 'lesson-subtest' } });
  subtestSelect.append(el('option', { attrs: { value: '' }, text: 'Semua subtes' }));
  for (const subtest of blueprint.subtests) subtestSelect.append(el('option', { attrs: { value: subtest.id }, text: subtest.title }));
  subtestField.append(el('label', { attrs: { for: 'lesson-subtest' }, text: 'Subtes' }), subtestSelect);
  const completionField = el('div', { className: 'field' });
  const completionSelect = el('select', { className: 'input', attrs: { id: 'lesson-completion' } });
  completionSelect.append(
    el('option', { attrs: { value: '' }, text: 'Semua status' }),
    el('option', { attrs: { value: 'incomplete' }, text: 'Belum selesai' }),
    el('option', { attrs: { value: 'complete' }, text: 'Selesai' })
  );
  completionField.append(el('label', { attrs: { for: 'lesson-completion' }, text: 'Status' }), completionSelect);
  const viewToggle = el('div', { className: 'field' });
  const toggleRow = el('div', { className: 'row', attrs: { role: 'group', 'aria-label': 'Tampilan daftar materi' } });
  const cardsBtn = el('button', { className: 'chip', attrs: { type: 'button', 'aria-pressed': viewMode === 'cards' ? 'true' : 'false' }, text: 'Kartu' });
  const listBtn = el('button', { className: 'chip', attrs: { type: 'button', 'aria-pressed': viewMode === 'list' ? 'true' : 'false' }, text: 'Daftar' });
  toggleRow.append(cardsBtn, listBtn);
  viewToggle.append(el('span', { className: 'field-label', text: 'Tampilan' }), toggleRow);
  filterRow.append(searchField, subtestField, completionField, viewToggle);
  lessonSection.append(filterRow);
  const lessonHost = el('div', { className: 'stack' });
  const lessonStatus = el('p', { className: 'muted', attrs: { role: 'status', 'aria-live': 'polite' } });
  lessonSection.append(lessonHost, lessonStatus);

  let currentView = viewMode;
  const lessonKeyPrefix = `${blueprint.examKey}/${blueprint.contentVersion}/`;
  function mapLesson(lesson) {
    const localId = lesson.id;
    const fullId = `${lessonKeyPrefix}${localId}`;
    return {
      ...lesson,
      fullId,
      localId,
      subtest: blueprint.subtests.find((s) => s.id === lesson.subtestId),
      complete: completedIds.has(fullId)
    };
  }
  function setView(mode) {
    currentView = mode;
    cardsBtn.setAttribute('aria-pressed', mode === 'cards' ? 'true' : 'false');
    listBtn.setAttribute('aria-pressed', mode === 'list' ? 'true' : 'false');
    storage.saveSettings({ listView: mode }).catch((err) => {
      notify(ctx, tr`Gagal menyimpan tampilan: ${err && err.message ? err.message : t('kesalahan')}`, 'error');
    });
    drawLessons();
  }
  cardsBtn.addEventListener('click', () => setView('cards'));
  listBtn.addEventListener('click', () => setView('list'));

  function drawLessons() {
    clear(lessonHost);
    const query = searchInput.value.trim().toLowerCase();
    const subtestId = subtestSelect.value;
    const completion = completionSelect.value;
    const rows = blueprint.lessons.map(mapLesson).filter((lesson) => {
      if (subtestId && lesson.subtestId !== subtestId) return false;
      if (completion === 'complete' && !lesson.complete) return false;
      if (completion === 'incomplete' && lesson.complete) return false;
      if (query && !`${lesson.title} ${lesson.subtest ? lesson.subtest.title : ''}`.toLowerCase().includes(query)) return false;
      return true;
    });
    lessonStatus.textContent = tr`${rows.length} materi cocok`;
    if (rows.length === 0) {
      const empty = el('div', { className: 'empty stack' }, [el('p', { text: 'Tidak ada materi yang cocok dengan filter.' })]);
      const reset = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Atur ulang filter' });
      reset.addEventListener('click', () => {
        searchInput.value = '';
        subtestSelect.value = '';
        completionSelect.value = '';
        drawLessons();
      });
      empty.append(reset);
      lessonHost.append(empty);
      updateLessonProgress();
      return;
    }
    const host = el('div', { className: currentView === 'list' ? 'lesson-rows' : 'bento' });
    for (const lesson of rows) {
      const card = el('article', { className: `card bento-card lesson-card${currentView === 'cards' ? ' bento-4' : ''}${lesson.complete ? ' is-completed' : ''}` });
      const meta = subtestMeta(lesson.subtestId);
      const top = el('div', { className: 'card-top' });
      const subChip = el('span', { className: 'subtest-chip', attrs: { 'data-tone': meta.tone } });
      subChip.append(createIcon(meta.icon, 15), el('span', { text: lesson.subtest ? lesson.subtest.title : lesson.subtestId }));
      const statusPill = el('span', { className: 'status-pill' });
      statusPill.append(createIcon(lesson.complete ? 'check' : 'book', 13), el('span', { text: lesson.complete ? 'Selesai' : 'Belum selesai' }));
      top.append(subChip, statusPill);
      const body = el('div', { className: 'card-body' });
      body.append(el('h3', { className: 'card-title', text: lesson.title }));
      const bar = el('progress', { className: 'progress lesson-card-bar', attrs: { value: lesson.complete ? '1' : '0', max: '1', 'aria-label': tr`Progres materi ${lesson.title}` } });
      body.append(bar);
      card.append(top, body);
      const actions = el('div', { className: 'row lesson-card-actions' });
      const openBtn = el('a', { className: 'btn btn-primary', attrs: { href: `#/study/${blueprint.examKey}/${lesson.localId}` } });
      openBtn.append(createIcon('book', 17), el('span', { text: lesson.complete ? 'Buka lagi' : 'Buka materi' }));
      const checkBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button', 'aria-pressed': lesson.complete ? 'true' : 'false' } });
      checkBtn.append(createIcon('check', 17), el('span', { text: lesson.complete ? 'Batalkan centang' : 'Tandai selesai' }));
      checkBtn.addEventListener('click', async () => {
        checkBtn.disabled = true;
        try {
          await storage.setLessonComplete(lesson.fullId, !lesson.complete);
          lesson.complete = !lesson.complete;
          if (lesson.complete) completedIds.add(lesson.fullId);
          else completedIds.delete(lesson.fullId);
          card.classList.toggle('is-completed', lesson.complete);
          statusPill.replaceChildren(createIcon(lesson.complete ? 'check' : 'book', 13), el('span', { text: lesson.complete ? 'Selesai' : 'Belum selesai' }));
          checkBtn.replaceChildren(createIcon('check', 17), el('span', { text: lesson.complete ? 'Batalkan centang' : 'Tandai selesai' }));
          checkBtn.setAttribute('aria-pressed', lesson.complete ? 'true' : 'false');
          bar.value = lesson.complete ? 1 : 0;
          checkBtn.disabled = false;
          updateLessonProgress();
        } catch (err) {
          checkBtn.disabled = false;
          notify(ctx, tr`Gagal menyimpan: ${err && err.message ? err.message : t('kesalahan')}`, 'error');
        }
      });
      const practiceBtn = el('a', { className: 'btn btn-secondary', attrs: { href: `#/practice/${blueprint.examKey}?lesson=${lesson.localId}&chapter=1` } });
      practiceBtn.append(createIcon('play', 17), el('span', { text: 'Latihan bab ini' }));
      actions.append(openBtn, checkBtn, practiceBtn);
      card.append(actions);
      host.append(card);
    }
    lessonHost.append(host);
    updateLessonProgress();
  }
  searchInput.addEventListener('input', drawLessons);
  subtestSelect.addEventListener('change', drawLessons);
  completionSelect.addEventListener('change', drawLessons);
  drawLessons();
  wrap.append(lessonSection);

  const sourceSection = el('section', { className: 'card stack' });
  sourceSection.append(el('h2', { className: 'card-title', text: 'Sumber & format' }));
  sourceSection.append(el('p', { className: 'supporting', text: 'Tautan berikut membuka situs eksternal hanya ketika kamu mengeklik. COLLAGE tidak mengambil soal dari situs tersebut.' }));
  const sourceList = el('ul');
  externalLinks(sourceList, blueprint.sources.map((s) => ({ title: tr`${s.title} (diakses ${s.verifiedAt})`, url: s.url })));
  sourceSection.append(sourceList);
  wrap.append(sourceSection);

  clear(root);
  root.append(wrap);
}


export async function renderLesson(root, ctx, examKey, lessonLocalId) {
  loadingView(root);
  let blueprint;
  let lesson;
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
    blueprint = await loadPublishedBlueprint(examKey);
    lesson = await content.loadLesson(blueprint, lessonLocalId);
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  const fullId = lesson.id;
  const wrap = el('div', { className: 'view lesson stack' });
  const header = el('header', { className: 'view-header stack' });
  const subtest = blueprint.subtests.find((s) => s.id === lesson.subtestId);
  header.append(el('p', { className: 'muted', text: `${blueprint.title} — ${subtest ? subtest.title : lesson.subtestId}` }));
  header.append(el('h1', { className: 'page-title', text: lesson.title }));
  const stateRow = el('div', { className: 'row' });
  const completionBadge = el('span', { className: 'badge', text: '' });
  stateRow.append(completionBadge);
  header.append(stateRow);
  const lessonIndex = blueprint.lessons.findIndex((l) => l.id === lessonLocalId);
  const lessonTotal = blueprint.lessons.length;
  const pageProgressWrap = el('div', { className: 'stack-sm lesson-page-progress' });
  const pageProgressText = el('p', { className: 'muted supporting' });
  const pageProgress = el('progress', { className: 'progress lesson-progress-bar', attrs: { 'aria-label': 'Materi selesai', 'aria-valuemin': '0', 'aria-valuemax': String(lessonTotal) } });
  pageProgressWrap.append(pageProgressText, pageProgress);
  header.append(pageProgressWrap);
  function paintPageProgress(lessonsDone) {
    pageProgress.value = lessonsDone;
    pageProgress.max = lessonTotal;
    pageProgress.setAttribute('aria-valuenow', String(lessonsDone));
    pageProgressText.textContent = tr`Materi ${lessonIndex >= 0 ? lessonIndex + 1 : '?'} dari ${lessonTotal} · ${lessonsDone} materi sudah selesai (${Math.round((lessonsDone / lessonTotal) * 100)}%)`;
  }
  paintPageProgress((snapshot.lessons || []).filter((row) => row.examKey === blueprint.examKey && row.contentVersion === blueprint.contentVersion).length);
  wrap.append(header);

  const figureBlock = lessonFigureBlock(lesson);
  if (figureBlock) wrap.append(figureBlock);
  const mindMap = createMindMap(lesson);
  if (mindMap) wrap.append(mindMap);

  let isComplete = (snapshot.lessons || []).some((row) => row.id === fullId);
  let isBookmarked = (snapshot.bookmarks || []).some((row) => row.id === fullId);
  function paintState() {
    completionBadge.textContent = isComplete ? t('Selesai') : t('Belum selesai');
  }
  paintState();

  const toc = el('nav', { className: 'card toc', attrs: { 'aria-label': 'Daftar isi materi' } });
  toc.append(el('h2', { className: 'card-title', text: 'Daftar isi' }));
  const tocList = el('ol');
  lesson.sections.forEach((section, index) => {
    const li = el('li');
    const link = el('a', { attrs: { href: `#section-${index + 1}` }, text: section.heading });
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.getElementById(`section-${index + 1}`);
      if (target) target.scrollIntoView({ block: 'start' });
    });
    li.append(link);
    tocList.append(li);
  });
  toc.append(tocList);
  wrap.append(toc);

  const objectives = el('section', { className: 'section stack' }, [
    el('h2', { text: 'Tujuan pembelajaran' })
  ]);
  const objList = el('ul');
  for (const item of lesson.objectives) objList.append(el('li', { text: item }));
  objectives.append(objList);
  wrap.append(objectives);

  lesson.sections.forEach((section, index) => {
    const sec = el('section', { className: 'section reading stack reveal-up', attrs: { id: `section-${index + 1}` } });
    sec.style.setProperty('--reveal-delay', `${index * 60}ms`);
    sec.append(el('h2', { text: section.heading }));
    for (const paragraph of section.paragraphs) sec.append(el('p', { text: paragraph }));
    if (section.figure) {
      const inlineFigure = createContentFigure(section.figure);
      if (inlineFigure) sec.append(inlineFigure);
    }
    wrap.append(sec);
  });

  const examples = el('section', { className: 'section stack reveal-up' });
  examples.append(el('h2', { text: 'Contoh soal dan pembahasan' }));
  lesson.workedExamples.forEach((example, index) => {
    const box = el('article', { className: 'card example stack' });
    box.append(el('h3', { className: 'card-title', text: tr`Contoh ${index + 1}` }));
    box.append(el('p', { text: example.prompt }));
    const steps = el('ol');
    for (const step of example.steps) steps.append(el('li', { text: stripStepPrefix(step) }));
    box.append(steps);
    box.append(el('p', { className: 'example-conclusion', text: example.conclusion }));
    examples.append(box);
  });
  wrap.append(examples);

  const mistakes = el('section', { className: 'section stack' }, [el('h2', { text: 'Kesalahan yang sering terjadi' })]);
  const mistakeList = el('ul');
  for (const item of lesson.commonMistakes) mistakeList.append(el('li', { text: item }));
  mistakes.append(mistakeList);
  wrap.append(mistakes);

  const recap = el('section', { className: 'section stack' }, [el('h2', { text: 'Rangkuman' })]);
  const recapList = el('ul');
  for (const item of lesson.recap) recapList.append(el('li', { text: item }));
  recap.append(recapList);
  wrap.append(recap);

  const actions = el('section', { className: 'card stack' });
  const actionRow = el('div', { className: 'row' });
  const completeBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: '' });
  const bookmarkBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: '' });
  const message = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  function paintButtons() {
    completeBtn.textContent = isComplete ? t('Batalkan selesai') : t('Tandai selesai');
    bookmarkBtn.textContent = isBookmarked ? t('Hapus bookmark') : t('Simpan ke bookmark');
    bookmarkBtn.setAttribute('aria-pressed', isBookmarked ? 'true' : 'false');
  }
  paintButtons();
  completeBtn.addEventListener('click', async () => {
    completeBtn.disabled = true;
    message.textContent = t('Menyimpan…');
    try {
      const next = !isComplete;
      await storage.setLessonComplete(fullId, next);
      isComplete = next;
      completeBtn.disabled = false;
      const updated = await storage.readProgressSnapshot().catch(() => null);
      if (updated) paintPageProgress((updated.lessons || []).filter((row) => row.examKey === blueprint.examKey && row.contentVersion === blueprint.contentVersion).length);
      paintState();
      paintButtons();
      message.textContent = next ? t('Materi ditandai selesai.') : t('Tanda selesai dibatalkan.');
      notify(ctx, message.textContent, 'success');
    } catch (err) {
      completeBtn.disabled = false;
      message.textContent = tr`Gagal menyimpan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      notify(ctx, message.textContent, 'error');
    }
  });
  bookmarkBtn.addEventListener('click', async () => {
    bookmarkBtn.disabled = true;
    message.textContent = t('Menyimpan…');
    try {
      const next = !isBookmarked;
      await storage.setBookmark(fullId, next);
      isBookmarked = next;
      bookmarkBtn.disabled = false;
      paintButtons();
      message.textContent = next ? t('Materi ditambahkan ke bookmark.') : t('Bookmark materi dihapus.');
      notify(ctx, message.textContent, 'success');
    } catch (err) {
      bookmarkBtn.disabled = false;
      message.textContent = tr`Gagal menyimpan bookmark: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      notify(ctx, message.textContent, 'error');
    }
  });

  const practiceLink = el('a', { className: 'btn btn-primary', attrs: { href: `#/practice/${blueprint.examKey}?lesson=${lessonLocalId}&chapter=1` }, text: 'Latihan bab ini' });
  actionRow.append(completeBtn, bookmarkBtn, practiceLink);
  actions.append(actionRow, message);

  const index = blueprint.lessons.findIndex((l) => l.id === lessonLocalId);
  const navRow = el('div', { className: 'row lesson-nav' });
  if (index > 0) {
    const prev = blueprint.lessons[index - 1];
    navRow.append(el('a', { className: 'btn btn-secondary', attrs: { href: `#/study/${blueprint.examKey}/${prev.id}` }, text: `Materi sebelumnya: ${prev.title}` }));
  }
  if (index >= 0 && index < blueprint.lessons.length - 1) {
    const next = blueprint.lessons[index + 1];
    navRow.append(el('a', { className: 'btn btn-secondary', attrs: { href: `#/study/${blueprint.examKey}/${next.id}` }, text: `Materi berikutnya: ${next.title}` }));
  }
  actions.append(navRow);
  wrap.append(actions);

  const sourceSection = el('section', { className: 'card stack' });
  sourceSection.append(el('h2', { className: 'card-title', text: 'Sumber & format' }));
  const sourceList = el('ul');
  externalLinks(sourceList, lesson.sources);
  sourceSection.append(sourceList);
  wrap.append(sourceSection);

  clear(root);
  root.append(wrap);
  const syncFromStorage = async () => {
    try {
      const snap = await storage.readProgressSnapshot();
      isComplete = (snap.lessons || []).some((row) => row.id === fullId);
      isBookmarked = (snap.bookmarks || []).some((row) => row.id === fullId);
      paintState();
      paintButtons();
    } catch (_) {}
  };
  const onFocus = () => syncFromStorage();
  window.addEventListener('focus', onFocus);
  root.addEventListener('collage-view-destroy', () => window.removeEventListener('focus', onFocus), { once: true });
}


function shuffle(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function parsePracticeQuery() {
  const hash = window.location.hash || '';
  const qi = hash.indexOf('?');
  if (qi === -1) return new URLSearchParams();
  return new URLSearchParams(hash.slice(qi + 1));
}

export async function renderPracticeSetup(root, ctx, examKey) {
  loadingView(root);
  let blueprint;
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
    blueprint = await loadPublishedBlueprint(examKey);
  } catch (err) {
    if (!root.isConnected) return;
    retryView(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  const query = parsePracticeQuery();
  const chapterLessonId = query.get('chapter') === '1' ? query.get('lesson') : null;
  const chapterManifest = chapterLessonId ? blueprint.lessons.find((l) => l.id === chapterLessonId) : null;
  const chapterMode = !!(chapterLessonId && chapterManifest);

  const wrap = el('div', { className: 'view stack' });
  wrap.append(el('header', { className: 'view-header stack' }, [
    el('h1', { className: 'page-title', text: chapterMode ? tr`Latihan bab: ${chapterManifest.title}` : t('Latihan') }),
    el('p', { className: 'lede', text: chapterMode ? 'Lima soal pemeriksaan untuk bab ini. Jawaban diperiksa langsung setelah kamu menekan Periksa jawaban.' : 'Pilih subtes, materi, tingkat kesulitan, dan jumlah soal. Latihan tidak memakai hitungan waktu.' })
  ]));
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);

  const form = el('div', { className: 'filters' });
  const subtestField = el('div', { className: 'field' });
  const subtestSelect = el('select', { className: 'input', attrs: { id: 'practice-subtest' } });
  subtestField.append(el('label', { attrs: { for: 'practice-subtest' }, text: 'Subtes' }), subtestSelect);
  const lessonField = el('div', { className: 'field' });
  const lessonSelect = el('select', { className: 'input', attrs: { id: 'practice-lesson' } });
  lessonField.append(el('label', { attrs: { for: 'practice-lesson' }, text: 'Materi' }), lessonSelect);
  const difficultyField = el('div', { className: 'field' });
  const difficultySelect = el('select', { className: 'input', attrs: { id: 'practice-difficulty' } });
  difficultySelect.append(
    el('option', { attrs: { value: '' }, text: 'Semua tingkat' }),
    el('option', { attrs: { value: 'easy' }, text: 'Mudah' }),
    el('option', { attrs: { value: 'medium' }, text: 'Sedang' }),
    el('option', { attrs: { value: 'hard' }, text: 'Sulit' })
  );
  difficultyField.append(el('label', { attrs: { for: 'practice-difficulty' }, text: 'Tingkat kesulitan' }), difficultySelect);
  const countField = el('div', { className: 'field' });
  const countSelect = el('select', { className: 'input', attrs: { id: 'practice-count' } });
  countSelect.append(
    el('option', { attrs: { value: '5' }, text: '5 soal' }),
    el('option', { attrs: { value: '10' }, text: '10 soal' }),
    el('option', { attrs: { value: '20' }, text: '20 soal' }),
    el('option', { attrs: { value: 'all' }, text: 'Semua' })
  );
  countField.append(el('label', { attrs: { for: 'practice-count' }, text: 'Jumlah soal' }), countSelect);
  if (!chapterMode) form.append(subtestField, lessonField, difficultyField, countField);
  wrap.append(form);

  if (chapterMode) {
    subtestSelect.value = chapterManifest.subtestId;
    subtestSelect.disabled = true;
    lessonSelect.disabled = true;
    countSelect.value = '5';
    countSelect.disabled = true;
    form.append(subtestField, lessonField, countField);
  }

  const status = el('p', { className: 'muted', attrs: { role: 'status', 'aria-live': 'polite' }, text: 'Memuat paket soal…' });
  wrap.append(status);
  const actions = el('div', { className: 'row' });
  const startBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: chapterMode ? 'Mulai latihan bab' : 'Mulai latihan' });
  startBtn.disabled = true;
  const resetBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Atur ulang filter' });
  const msg = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  actions.append(startBtn, resetBtn);
  wrap.append(actions, msg);
  clear(root);
  root.append(wrap);

  subtestSelect.append(el('option', { attrs: { value: '' }, text: 'Semua subtes' }));
  for (const subtest of blueprint.subtests) subtestSelect.append(el('option', { attrs: { value: subtest.id }, text: subtest.title }));
  if (chapterMode) {
    for (const subtest of blueprint.subtests) {
      if (subtest.id !== chapterManifest.subtestId) subtestSelect.querySelector(`option[value="${subtest.id}"]`)?.remove();
    }
  }

  let packsBySubtest = new Map();
  let loadingAll = null;
  let loadToken = 0;

  function fillLessonOptions() {
    const subtestId = subtestSelect.value;
    const previous = lessonSelect.value;
    clear(lessonSelect);
    lessonSelect.append(el('option', { attrs: { value: '' }, text: 'Semua materi' }));
    for (const lesson of blueprint.lessons) {
      if (subtestId && lesson.subtestId !== subtestId) continue;
      lessonSelect.append(el('option', { attrs: { value: lesson.id }, text: lesson.title }));
    }
    if (chapterMode) {
      clear(lessonSelect);
      lessonSelect.append(el('option', { attrs: { value: chapterManifest.id }, text: chapterManifest.title }));
      lessonSelect.value = chapterManifest.id;
      return;
    }
    if ([...lessonSelect.options].some((opt) => opt.value === previous)) lessonSelect.value = previous;
  }
  fillLessonOptions();

  async function ensurePacks() {
    const subtestId = subtestSelect.value;
    const needed = subtestId ? [subtestId] : blueprint.subtests.map((s) => s.id);
    const missing = needed.filter((id) => !packsBySubtest.has(id));
    if (missing.length === 0) return;
    status.textContent = t('Memuat paket soal…');
    for (const id of missing) {
      const pack = await content.loadQuestionPack(blueprint, 'drill-' + id);
      packsBySubtest.set(id, pack);
    }
  }

  function collectQuestions() {
    const all = [];
    const seen = new Set();
    const subtestId = subtestSelect.value;
    const subtestList = subtestId ? blueprint.subtests.filter((s) => s.id === subtestId) : blueprint.subtests;
    const lessonId = chapterMode ? chapterManifest.id : lessonSelect.value;
    const lessonList = blueprint.lessons.filter((l) => {
      if (lessonId && l.id !== lessonId) return false;
      return subtestList.some((s) => s.id === l.subtestId);
    });
    for (const lesson of lessonList) {
      const pack = packsBySubtest.get(lesson.subtestId);
      if (!pack) continue;
      const lessonQs = pack.questions.filter((q) => q.lessonId === lesson.id);
      for (const q of lessonQs) {
        if (seen.has(q.id)) continue;
        seen.add(q.id);
        all.push({ ...q, packId: pack.id });
      }
    }
    const difficulty = difficultySelect.value;
    const filtered = all.filter((q) => {
      if (difficulty && q.difficulty !== difficulty) return false;
      if (chapterMode && q.lessonId !== chapterManifest.id) return false;
      return true;
    });
    return filtered;
  }

  let matches = [];
  async function refreshMatches() {
    const token = ++loadToken;
    startBtn.disabled = true;
    try {
      await ensurePacks();
      if (token !== loadToken) return;
      matches = collectQuestions();
      const limit = chapterMode ? 5 : (countSelect.value === 'all' ? matches.length : Math.min(Number(countSelect.value), matches.length));
      if (matches.length === 0) {
        status.textContent = t('0 soal cocok. Atur ulang filter untuk melihat pilihan lain.');
        startBtn.disabled = true;
        startBtn.textContent = t('Mulai latihan');
        return;
      }
      startBtn.disabled = false;
      startBtn.textContent = chapterMode ? t('Mulai latihan bab') : tr`Mulai latihan (${limit} soal)`;
      status.textContent = limit < matches.length ? tr`${matches.length} soal cocok, ${limit} akan dipakai.` : tr`${matches.length} soal cocok.`;
    } catch (err) {
      if (token !== loadToken) return;
      status.textContent = err && err.code === 'offline' ? t(OFFLINE_TEXT) : tr`Gagal memuat soal: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      startBtn.disabled = true;
      const retry = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Coba lagi' });
      retry.addEventListener('click', () => refreshMatches());
      if (err && err.code !== 'offline') msg.replaceChildren(retry);
      else {
        const retryOffline = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Coba lagi' });
        retryOffline.addEventListener('click', () => refreshMatches());
        msg.replaceChildren(retryOffline);
      }
    }
  }

  subtestSelect.addEventListener('change', () => {
    fillLessonOptions();
    refreshMatches();
  });
  lessonSelect.addEventListener('change', refreshMatches);
  difficultySelect.addEventListener('change', refreshMatches);
  countSelect.addEventListener('change', refreshMatches);
  resetBtn.addEventListener('click', () => {
    subtestSelect.value = '';
    fillLessonOptions();
    difficultySelect.value = '';
    countSelect.value = '5';
    refreshMatches();
  });

  startBtn.addEventListener('click', async () => {
    startBtn.disabled = true;
    msg.textContent = t('Menyiapkan sesi…');
    try {
      const latest = await storage.readProgressSnapshot();
      const begin = async () => {
        const limit = chapterMode ? 5 : (countSelect.value === 'all' ? matches.length : Math.min(Number(countSelect.value), matches.length));
        const chosen = shuffle(matches).slice(0, limit);
        if (chosen.length === 0) throw new Error('Tidak ada soal yang dipilih.');
        const packIds = [];
        for (const q of chosen) if (!packIds.includes(q.packId)) packIds.push(q.packId);
        const session = exam.createSession({
          blueprint,
          packIds,
          questionIds: chosen.map((q) => q.id),
          mode: 'practice',
          now: Date.now(),
          id: window.crypto.randomUUID(),
          ownerTabId: getTabId()
        });
        await storage.saveSession(session);
        ctx.navigate('#/run/' + encodeURIComponent(session.id));
      };
      if (latest.session && latest.session.status === 'active') {
        activeSessionDialog(ctx, latest.session, async () => {
          await begin();
        });
      } else {
        await begin();
      }
    } catch (err) {
      msg.textContent = tr`Gagal memulai latihan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      startBtn.disabled = false;
    }
  });

  refreshMatches();
}
