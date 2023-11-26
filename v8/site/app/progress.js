import * as storage from './storage.js';
import { createIcon } from './ui.js';
import * as content from './content.js';
import * as exam from './exam.js';
import { encodeTransfer, decodeTransfer } from './transfer.js';
import { validateUsername, timingLabelFor, resultLabelFor, DEFAULT_EXAM_KEY } from './validate.js';
import { clearContentCaches } from './register-sw.js';
import { violationLabel } from './integrity.js';
import { t, tr, dateLocale, preferredLanguage, languageOptions, resultLabelText, timingLabelText } from './i18n.js';

const STORAGE_WARNING = 'Penyimpanan perangkat tidak tersedia. Progres hanya bertahan selama tab ini terbuka.';
const OFFLINE_TEXT = 'Materi belum tersedia offline';
const UNAVAILABLE_TEXT = 'Konten versi ini belum tersedia — progres tersimpan, hasil belum dinilai';
const RESULT_LABEL = 'Hasil latihan — bukan skor resmi ujian';
const TRANSFER_WARNING = 'Siapa pun yang memiliki kode ini dapat membuka progresmu. Simpan pribadi. Kode tidak kedaluwarsa dan panjangnya bertambah sesuai riwayat.';
const DIFFICULTY_LABEL = { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit' };
const diffLabel = (d) => t(DIFFICULTY_LABEL[d] || d);
const TYPE_LABEL = { single: 'Pilihan tunggal', complex: 'Pernyataan Benar/Salah', numeric: 'Isian angka' };
const typeLabel = (ty) => t(TYPE_LABEL[ty] || ty);
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const HISTORY_PAGE = 20;
const ITEM_REVIEW_PAGE = 20;


function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.attrs) {
    for (const key of Object.keys(options.attrs)) {
      const v = options.attrs[key];
      if (v !== undefined && v !== null && v !== false) node.setAttribute(key, (key === 'placeholder' || key === 'aria-label' || key === 'title') && typeof v === 'string' ? t(v) : v);
    }
  }
  if (options.text !== undefined) node.textContent = typeof options.text === 'string' ? t(options.text) : options.text;
  if (options.hidden) node.hidden = true;
  for (const child of children) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

function clear(node) {
  node.replaceChildren();
}

function fmtPercent(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '0%';
  return `${Math.round(value)}%`;
}

function fmtDuration(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) ms = 0;
  const total = Math.round(ms / 1000);
  if (total >= 3600) {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    return tr`${h} j ${String(m).padStart(2, '0')} mnt`;
  }
  if (total >= 60) return tr`${Math.floor(total / 60)} mnt ${String(total % 60).padStart(2, '0')} dtk`;
  return tr`${total} dtk`;
}

function fmtDateTime(ms) {
  try {
    return new Date(ms).toLocaleString(dateLocale(), { dateStyle: 'medium', timeStyle: 'short' });
  } catch (_) {
    return String(ms);
  }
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

function storageWarningNode() {
  if (storage.isStorageAvailable()) return null;
  return el('p', { className: 'banner banner-warn', attrs: { role: 'status' }, text: STORAGE_WARNING });
}

function notify(ctx, text, kind) {
  if (ctx && typeof ctx.notify === 'function') ctx.notify(text, kind);
}

function loadingView(root, text = 'Memuat…') {
  clear(root);
  root.append(el('div', { className: 'view stack' }, [
    el('p', { className: 'muted', attrs: { role: 'status' }, text })
  ]));
}

function errorPanel(root, ctx, message) {
  clear(root);
  const box = el('div', { className: 'view stack' });
  box.append(el('h1', { className: 'page-title', text: 'Terjadi kesalahan' }));
  box.append(el('p', { className: 'banner banner-error', text: message || 'Terjadi kesalahan saat memuat halaman.' }));
  const retry = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Coba lagi' });
  retry.addEventListener('click', () => {
    if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
    else window.location.reload();
  });
  box.append(retry);
  box.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/beranda' }, text: 'Beranda' }));
  root.append(box);
}

function errorMessage(err) {
  if (err && err.code === 'offline') return OFFLINE_TEXT;
  if (err && err.message) return err.message;
  return 'Terjadi kesalahan saat memuat halaman.';
}

function dialogShell(titleText, opener) {
  const dialog = el('dialog', { className: 'dialog-native' });
  const panel = el('div', { className: 'dialog-panel dialog-wide stack' });
  panel.append(el('h2', { className: 'card-title', text: titleText }));
  dialog.append(panel);
  let closed = false;
  let allowEscape = () => true;
  const close = () => {
    if (closed) return;
    closed = true;
    try { dialog.close(); } catch (_) { dialog.removeAttribute('open'); }
    dialog.remove();
    if (opener && typeof opener.focus === 'function') {
      try { opener.focus(); } catch (_) {}
    }
  };
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    if (allowEscape()) close();
  });
  document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', 'open');
  return { dialog, panel, close, setEscapeGuard(fn) { allowEscape = fn; } };
}

async function copyText(text) {
  try {
    if (typeof navigator === 'undefined' || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    return false;
  }
}


function startNewPracticeFromIds(ctx, blueprint, questions, snapshot, onDone) {
  const opener = document.activeElement;

  async function start() {
    const latest = await storage.readProgressSnapshot();
    const begin = async () => {
      const packIds = [];
      for (const q of questions) {
        const packId = packIdForQuestion(blueprint, q.id);
        if (packId && !packIds.includes(packId)) packIds.push(packId);
      }
      const session = exam.createSession({
        blueprint,
        packIds,
        questionIds: questions.map((q) => q.id),
        mode: 'practice',
        now: Date.now(),
        id: window.crypto.randomUUID(),
        ownerTabId: getTabId()
      });
      await storage.saveSession(session);
      onDone(session.id);
    };
    if (latest.session && latest.session.status === 'active') {
      const active = latest.session;
      const { panel, close } = dialogShell('Sesi yang belum selesai', opener);
      panel.append(el('p', { text: 'Masih ada sesi aktif. Lanjutkan sesi itu atau buang sesi tersebut sebelum memulai latihan baru.' }));
      const row = el('div', { className: 'row' });
      const cont = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Lanjutkan' });
      cont.addEventListener('click', () => {
        close();
        ctx.navigate('#/run/' + encodeURIComponent(active.id));
      });
      row.append(cont);
      if (active.ownerTabId === null || active.ownerTabId === getTabId()) {
        const discard = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Buang sesi lalu mulai baru' });
        discard.addEventListener('click', async () => {
          discard.disabled = true;
          try {
            await storage.discardSession(active.id, getTabId(), active.revision);
            close();
            await begin();
          } catch (err) {
            discard.disabled = false;
            panel.append(el('p', { className: 'banner banner-error', text: err && err.message ? err.message : 'Gagal membuang sesi.' }));
          }
        });
        row.append(discard);
      } else {
        panel.append(el('p', { className: 'banner banner-warn', text: 'Sesi sedang dibuka di tab lain.' }));
      }
      const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
      cancel.addEventListener('click', close);
      row.append(cancel);
      panel.append(row);
      return;
    }
    await begin();
  }
  start().catch((err) => notify(ctx, err && err.message ? err.message : t('Gagal memulai latihan.'), 'error'));
}

function packIdForQuestion(blueprint, questionId) {
  const local = String(questionId).split('/').pop();
  const drill = /^drill-([a-z0-9_][a-z0-9_-]*)-0[1-5]$/.exec(local);
  if (drill) {
    const lesson = blueprint.lessons.find((l) => l.id === drill[1]);
    return lesson ? lesson.drillPackId : null;
  }
  const mock = /^mock-(0[12])-/.exec(local);
  if (mock) return `mock-${mock[1]}`;
  return null;
}


function subtestName(blueprint, id) {
  if (!blueprint) return id;
  const s = blueprint.subtests.find((x) => x.id === id);
  return s ? s.title : id;
}

function attemptModeLabel(mode) {
  return mode === 'mock' ? t('Tryout') : t('Latihan');
}

const INTEGRITY_STATUS_LABEL = {
  clean: 'Bersih',
  flagged: 'Ditandai — tidak masuk peringkat',
  disqualified: 'Didiskualifikasi — tidak masuk peringkat'
};
const integrityStatusLabel = (st) => t(INTEGRITY_STATUS_LABEL[st] || st);

function integrityResultCard(attempt) {
  const integrity = attempt.integrity;
  if (!integrity) return null;
  const card = el('section', { className: 'card stack-sm integrity-result', attrs: { 'data-status': integrity.status } });
  const head = el('div', { className: 'card-head' });
  head.append(el('h2', { className: 'card-title', text: 'Status integritas tryout' }));
  const icon = el('span', { className: 'card-icon', attrs: { 'data-tone': integrity.status === 'clean' ? 'lime' : 'peach' } });
  icon.append(createIcon('shield', 20));
  head.append(icon);
  card.append(head);
  card.append(el('p', { className: 'badge integrity-status-' + integrity.status, text: INTEGRITY_STATUS_LABEL[integrity.status] || integrity.status }));
  card.append(el('p', { className: 'supporting', text: tr`Poin pelanggaran: ${integrity.points}. Pemeriksaan ini berjalan di peramban untuk pencegahan kecurangan ringan, bukan sertifikasi resmi.` }));
  if (integrity.violations.length > 0) {
    const list = el('ul', { className: 'integrity-list' });
    for (const item of integrity.violations.slice(0, 12)) {
      list.append(el('li', { text: `${violationLabel(item.type)} · ${fmtDateTime(item.at)}` }));
    }
    if (integrity.violations.length > 12) list.append(el('li', { className: 'muted supporting', text: tr`… dan ${integrity.violations.length - 12} catatan lain` }));
    card.append(list);
  }
  return card;
}

function leaderboardRows(attempts) {
  const valid = attempts.filter((a) => a.mode === 'mock' && a.integrity && a.integrity.status === 'clean');
  valid.sort((a, b) => {
    if (b.summary.correct !== a.summary.correct) return b.summary.correct - a.summary.correct;
    if (b.summary.accuracy !== a.summary.accuracy) return b.summary.accuracy - a.summary.accuracy;
    return (a.totalElapsedMs || 0) - (b.totalElapsedMs || 0);
  });
  return valid.slice(0, 10);
}

function leaderboardSection(attempts, highlightId) {
  const section = el('section', { className: 'section stack', attrs: { 'aria-label': 'Peringkat tryout lokal' } });
  section.append(el('h2', { text: 'Peringkat tryout (lokal)' }));
  section.append(el('p', { className: 'supporting', text: 'Peringkat tersimpan di perangkat ini dari hasil tryout berstatus integritas bersih. Bukan peringkat nasional atau resmi.' }));
  const rows = leaderboardRows(attempts);
  if (rows.length === 0) {
    section.append(el('p', { className: 'muted supporting', text: 'Belum ada hasil tryout berstatus bersih.' }));
    return section;
  }
  const wrap = el('div', { className: 'table-wrap', attrs: { role: 'region', 'aria-label': 'Tabel peringkat tryout lokal', tabindex: '0' } });
  const table = el('table', { className: 'table leaderboard-table' });
  const thead = el('thead');
  const hrow = el('tr');
  for (const label of ['Peringkat', 'Nama', 'Benar', 'Akurasi', 'Waktu', 'Paket', 'Tanggal']) hrow.append(el('th', { attrs: { scope: 'col' }, text: label }));
  thead.append(hrow);
  const tbody = el('tbody');
  rows.forEach((a, i) => {
    const rowEl = el('tr', { className: a.id === highlightId ? 'is-current-user' : '' });
    rowEl.append(el('td', { text: i === 0 ? '🥇 1' : i === 1 ? '🥈 2' : i === 2 ? '🥉 3' : String(i + 1) }));
    rowEl.append(el('th', { attrs: { scope: 'row' }, text: a.username || 'pelajar' }));
    rowEl.append(el('td', { text: String(a.summary.correct) }));
    rowEl.append(el('td', { text: fmtPercent(a.summary.accuracy) }));
    rowEl.append(el('td', { text: fmtDuration(a.totalElapsedMs) }));
    rowEl.append(el('td', { text: (a.packIds || []).join(', ') }));
    rowEl.append(el('td', { text: fmtDateTime(a.submittedAt) }));
    if (a.id === highlightId) rowEl.append(el('td', { text: '← hasil ini' }));
    tbody.append(rowEl);
  });
  table.append(thead, tbody);
  wrap.append(table);
  section.append(wrap);
  return section;
}

function buildAnswerSummaryRow(q, answer) {
  const box = el('div', { className: 'answer-review stack-sm' });
  if (q.type === 'single') {
    for (let i = 0; i < q.options.length; i++) {
      const option = q.options[i];
      const isUser = answer && answer.type === 'single' && answer.optionId === option.id;
      const isCorrect = option.id === q.correctOptionId;
      const row = el('div', { className: 'review-option' });
      if (isCorrect) row.classList.add('is-correct');
      if (isUser && !isCorrect) row.classList.add('is-wrong');
      if (isUser && isCorrect) row.classList.add('is-user-correct');
      const tags = [];
      if (isCorrect) tags.push('✓ Jawaban benar');
      if (isUser) tags.push(isCorrect ? '✓ Jawabanmu' : '✗ Jawabanmu');
      if (isUser || isCorrect) {
        row.append(
          el('span', { className: 'option-letter', text: LETTERS[i] || option.id.toUpperCase() }),
          el('span', { className: 'option-text', text: option.text }),
          el('span', { className: 'muted supporting', text: tags.join(' · ') })
        );
        box.append(row);
      }
    }
    if (!answer) box.append(el('p', { className: 'muted supporting', text: 'Tidak dijawab.' }));
    return box;
  }
  if (q.type === 'complex') {
    const values = answer && answer.type === 'complex' ? answer.values : [];
    for (const statement of q.statements) {
      const given = values.find((v) => v.statementId === statement.id);
      const userText = given ? (given.value ? 'Benar' : 'Salah') : 'Tidak dijawab';
      const correct = userText === (statement.correct ? 'Benar' : 'Salah');
      const row = el('div', { className: 'review-statement' });
      row.classList.add(correct ? 'is-correct' : 'is-wrong');
      row.append(
        el('span', { className: 'statement-text', text: statement.text }),
        el('span', { className: `status-${correct ? 'correct' : 'wrong'}`, text: correct ? `✓ ${userText}` : `✗ Jawabanmu: ${userText} · Seharusnya: ${statement.correct ? 'Benar' : 'Salah'}` })
      );
      box.append(row);
    }
    return box;
  }
  const raw = answer && answer.type === 'numeric' ? answer.value : '';
  box.append(el('p', { text: raw.trim() === '' ? 'Tidak dijawab.' : `Jawabanmu: ${raw}` }));
  box.append(el('p', { className: 'supporting', text: tr`Jawaban diterima: ${q.acceptedAnswers.join(' ' + t('atau') + ' ')}` }));
  return box;
}

function feedbackNode(q) {
  const box = el('div', { className: 'explanation' });
  box.append(el('h3', { text: 'Pembahasan' }));
  const steps = el('ol');
  for (const step of q.explanation.steps) steps.append(el('li', { text: String(step).replace(/^\s*Langkah\s*\d+\s*[:.]\s*/i, '') }));
  box.append(steps);
  box.append(el('p', { className: 'explanation-conclusion', text: q.explanation.conclusion }));
  box.append(el('p', { className: 'muted supporting', text: tr`Jebakan umum: ${q.explanation.commonTrap}` }));
  return box;
}

export async function renderResult(root, ctx, attemptId) {
  loadingView(root);
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    if (!root.isConnected) return;
    errorPanel(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;
  const attempt = (snapshot.attempts || []).find((a) => a.id === attemptId);
  const wrap = el('div', { className: 'view stack' });
  const header = el('header', { className: 'view-header stack' });
  header.append(el('h1', { className: 'page-title', text: 'Hasil latihan' }));
  wrap.append(header);
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);

  if (!attempt) {
    wrap.append(el('div', { className: 'empty stack' }, [
      el('p', { text: 'Hasil ini tidak ditemukan di riwayat perangkat ini.' }),
      el('a', { className: 'btn btn-secondary', attrs: { href: '#/progress' }, text: 'Kembali ke Progres' })
    ]));
    clear(root);
    root.append(wrap);
    return;
  }

  const summary = attempt.summary;
  const bookmarkSet = new Set((snapshot.bookmarks || []).filter((b) => b.kind === 'question').map((b) => b.id));
  header.append(el('p', { className: 'muted', text: `${attemptModeLabel(attempt.mode)} · ${fmtDateTime(attempt.submittedAt)} · ${attempt.examKey}` }));
  const resultLede = el('p', { className: 'lede', text: RESULT_LABEL });
  header.append(resultLede);

  const grid = el('div', { className: 'bento' });
  const statCard = (label, value, extra, icon, tone) => {
    const card = el('div', { className: 'card stat bento-card bento-4', attrs: tone ? { 'data-tone': tone } : {} });
    const head = el('div', { className: 'card-head' });
    head.append(el('p', { className: 'muted supporting', text: label }));
    const ic = el('span', { className: 'card-icon', attrs: tone ? { 'data-tone': tone } : {} });
    ic.append(createIcon(icon, 18));
    head.append(ic);
    card.append(head, el('p', { className: 'score big-score', text: value }));
    if (extra) card.append(el('p', { className: 'muted supporting', text: extra }));
    return card;
  };
  grid.append(
    statCard('Akurasi', fmtPercent(summary.accuracy), tr`${summary.correct} benar dari ${summary.total} soal`, 'target', 'primary'),
    statCard('Benar', String(summary.correct), 'jawaban tepat', 'check', 'lime'),
    statCard('Salah', String(summary.wrong), 'jawaban keliru', 'x', 'danger'),
    statCard('Tidak dijawab', String(summary.unanswered), 'soal kosong', 'clock', 'warning'),
    statCard('Total waktu', fmtDuration(attempt.totalElapsedMs), attemptModeLabel(attempt.mode), 'clock', null)
  );
  wrap.append(grid);

  const integrityCard = integrityResultCard(attempt);
  if (integrityCard) wrap.append(integrityCard);

  if (attempt.mode === 'mock') wrap.append(leaderboardSection(snapshot.attempts || [], attempt.id));

  let blueprint = null;
  let questionsById = null;
  let contentUnavailable = false;
  try {
    blueprint = await content.loadBlueprint(attempt.examKey, attempt.contentVersion);
    resultLede.textContent = resultLabelText(resultLabelFor(blueprint));
    questionsById = new Map();
    for (const packId of attempt.packIds) {
      const pack = await content.loadQuestionPack(blueprint, packId);
      for (const q of pack.questions) questionsById.set(q.id, q);
    }
    if (attempt.questionIds.some((qid) => !questionsById.has(qid))) throw new Error('missing');
  } catch (err) {
    contentUnavailable = true;
    blueprint = null;
    questionsById = null;
  }
  if (!root.isConnected) return;

  const tableWrap = el('div', { className: 'table-wrap', attrs: { role: 'region', 'aria-label': 'Rekap per subtes', tabindex: '0' } });
  const table = el('table', { className: 'table' });
  const thead = el('thead');
  const hrow = el('tr');
  for (const label of ['Subtes', 'Benar', 'Salah', 'Tidak dijawab', 'Total', 'Akurasi', 'Waktu']) hrow.append(el('th', { attrs: { scope: 'col' }, text: label }));
  thead.append(hrow);
  const tbody = el('tbody');
  for (const row of summary.bySubtest) {
    const rowEl = el('tr');
    rowEl.append(el('th', { attrs: { scope: 'row' }, text: subtestName(blueprint, row.subtestId) }));
    rowEl.append(el('td', { text: String(row.correct) }), el('td', { text: String(row.wrong) }), el('td', { text: String(row.unanswered) }), el('td', { text: String(row.total) }));
    const acc = row.total > 0 ? (row.correct / row.total) * 100 : 0;
    const accCell = el('td');
    const accWrap = el('div', { className: 'stack-sm' });
    accWrap.append(el('span', { text: fmtPercent(acc) }));
    accWrap.append(el('progress', { className: 'progress', attrs: { value: String(row.correct), max: String(row.total || 1), 'aria-label': tr`Akurasi ${row.subtestId}`, 'aria-valuemin': '0', 'aria-valuemax': String(row.total || 1), 'aria-valuenow': String(row.correct) } }));
    accCell.append(accWrap);
    rowEl.append(accCell);
    rowEl.append(el('td', { text: fmtDuration(row.elapsedMs) }));
    tbody.append(rowEl);
  }
  table.append(thead, tbody);
  tableWrap.append(table);
  wrap.append(tableWrap);

  const reviewSection = el('section', { className: 'section stack' });
  reviewSection.append(el('h2', { text: 'Tinjauan soal' }));
  if (contentUnavailable) {
    reviewSection.append(el('p', { className: 'banner banner-warn', text: UNAVAILABLE_TEXT }));
    reviewSection.append(el('p', { className: 'muted supporting', text: 'Rincian per soal dan pembahasan tidak dapat ditampilkan tanpa konten versi ini. Ringkasan di atas adalah data latihan tersimpan.' }));
  } else {
    let shown = 0;
    const listHost = el('div', { className: 'stack' });
    const moreRow = el('div', { className: 'row' });
    const moreBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: tr`Tampilkan ${ITEM_REVIEW_PAGE} soal berikutnya` });
    const countLabel = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
    const flaggedSet = new Set(attempt.flaggedIds);

    function addItem(index) {
      const qid = attempt.questionIds[index];
      const q = questionsById.get(qid);
      if (!q) return;
      const answer = attempt.answers[qid];
      const status = exam.gradeQuestion(q, answer);
      const details = el('details', { className: 'card review-item' });
      const summaryEl = el('summary');
      const statusText = status === 'correct' ? '✓ Benar' : status === 'wrong' ? '✗ Salah' : '— Tidak dijawab';
      const statusCls = status === 'correct' ? 'status-correct' : status === 'wrong' ? 'status-wrong' : 'status-unanswered';
      summaryEl.append(
        el('span', { text: tr`Soal ${index + 1}` }),
        el('span', { className: statusCls, text: statusText })
      );
      if (flaggedSet.has(qid)) summaryEl.append(el('span', { className: 'badge', text: '⚑ Ditandai' }));
      summaryEl.append(el('span', { className: 'muted supporting', text: ` · ${subtestName(blueprint, q.subtestId)} · ${diffLabel(q.difficulty)}` }));
      details.append(summaryEl);
      const body = el('div', { className: 'stack review-body' });
      body.append(el('p', { className: 'muted supporting', text: typeLabel(q.type) }));
      if (q.passage) {
        const passage = el('section', { className: 'passage', attrs: { 'aria-label': 'Teks bacaan' } });
        passage.append(el('p', { text: q.passage }));
        body.append(passage);
      }
      body.append(el('p', { className: 'question-prompt', text: q.prompt }));
      body.append(buildAnswerSummaryRow(q, answer));
      body.append(feedbackNode(q));
      const flagBox = el('div', { className: 'row' });
      let bookmarked = bookmarkSet.has(qid);
      const flagBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: bookmarked ? 'Hapus bookmark soal' : 'Simpan soal ke bookmark' });
      flagBtn.addEventListener('click', async () => {
        flagBtn.disabled = true;
        try {
          const next = !bookmarked;
          await storage.setBookmark(qid, next);
          bookmarked = next;
          if (next) bookmarkSet.add(qid); else bookmarkSet.delete(qid);
          flagBtn.textContent = next ? t('Hapus bookmark soal') : t('Simpan soal ke bookmark');
        } catch (err) {
          notify(ctx, err && err.message ? err.message : t('Gagal menyimpan bookmark.'), 'error');
        }
        flagBtn.disabled = false;
      });
      flagBox.append(flagBtn);
      body.append(flagBox);
      details.append(body);
      listHost.append(details);
    }

    function showMore() {
      const target = Math.min(attempt.questionIds.length, shown + ITEM_REVIEW_PAGE);
      for (let i = shown; i < target; i++) addItem(i);
      shown = target;
      countLabel.textContent = tr`Menampilkan ${shown} dari ${attempt.questionIds.length} soal.`;
      if (shown >= attempt.questionIds.length) {
        moreRow.remove();
      } else {
        moreBtn.textContent = tr`Tampilkan ${Math.min(ITEM_REVIEW_PAGE, attempt.questionIds.length - shown)} soal berikutnya`;
      }
    }
    moreBtn.addEventListener('click', showMore);
    showMore();
    reviewSection.append(listHost, countLabel, moreRow);
    if (shown < attempt.questionIds.length) moreRow.append(moreBtn);
    else moreRow.remove();

    const retryIds = [];
    attempt.questionIds.forEach((qid) => {
      const q = questionsById.get(qid);
      const status = exam.gradeQuestion(q, attempt.answers[qid]);
      if (status === 'wrong' || flaggedSet.has(qid)) retryIds.push(qid);
    });
    const retryRow = el('div', { className: 'row' });
    const retryBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Ulangi soal salah dan ditandai' });
    if (retryIds.length === 0) {
      retryBtn.disabled = true;
      retryRow.append(retryBtn, el('p', { className: 'muted supporting', text: 'Tidak ada soal salah atau ditandai di hasil ini.' }));
    } else {
      retryRow.append(retryBtn, el('p', { className: 'muted supporting', text: tr`${retryIds.length} soal akan dimulai sebagai sesi latihan baru.` }));
      retryBtn.addEventListener('click', () => {
        const questions = retryIds.map((qid) => questionsById.get(qid));
        startNewPracticeFromIds(ctx, blueprint, questions, snapshot, (newId) => ctx.navigate('#/run/' + encodeURIComponent(newId)));
      });
    }
    reviewSection.append(retryRow);
  }
  wrap.append(reviewSection);

  const backRow = el('div', { className: 'row' });
  backRow.append(
    el('a', { className: 'btn btn-secondary', attrs: { href: '#/progress' }, text: 'Kembali ke Progres' }),
    el('a', { className: 'btn btn-secondary', attrs: { href: '#/beranda' }, text: 'Beranda' })
  );
  wrap.append(backRow);

  clear(root);
  root.append(wrap);
}


export async function renderProgress(root, ctx) {
  loadingView(root);
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    if (!root.isConnected) return;
    errorPanel(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  let blueprint = null;
  let catalogEntries = [];
  try {
    const examKey = (snapshot.settings && snapshot.settings.selectedExamKey) || DEFAULT_EXAM_KEY;
    const catalog = await content.loadCatalog();
    catalogEntries = catalog;
    const parsed = examKey.split('/');
    const entry = parsed.length === 2 ? catalog.find((e) => e.countryCode === parsed[0] && e.examId === parsed[1]) : null;
    if (entry) blueprint = await content.loadBlueprint(examKey, entry.contentVersion);
  } catch (_) {
    blueprint = null;
  }
  if (!root.isConnected) return;

  const wrap = el('div', { className: 'view stack' });
  wrap.append(el('header', { className: 'view-header stack' }, [
    el('h1', { className: 'page-title', text: 'Progres' }),
    el('p', { className: 'lede', text: 'Ringkasan hasil latihan dan materi yang tersimpan di perangkat ini.' })
  ]));
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);

  const attempts = (snapshot.attempts || []).slice().sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));

  const grid = el('div', { className: 'bento' });
  const attemptsCount = attempts.length;
  const latestAttempt = attempts[0] || null;
  const summaryCard = el('section', { className: 'card bento-card bento-6' });
  const sumHead = el('div', { className: 'card-head' });
  sumHead.append(el('h2', { className: 'card-title', text: 'Ringkasan' }));
  const sumIcon = el('span', { className: 'card-icon' });
  sumIcon.append(createIcon('chart', 20));
  sumHead.append(sumIcon);
  summaryCard.append(sumHead);
  summaryCard.append(el('p', { className: 'supporting', text: tr`${attemptsCount} sesi tersimpan` }));
  if (latestAttempt) {
    const scoreRow = el('div', { className: 'ring-row' });
    const accPct = Math.round(latestAttempt.summary.accuracy);
    const ring = el('div', { className: 'ring', attrs: { role: 'progressbar', 'aria-label': 'Akurasi terakhir', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(accPct) } });
    ring.style.setProperty('--p', String(accPct));
    ring.append(el('b', { text: `${accPct}%` }));
    const meta = el('div', { className: 'ring-meta' });
    meta.append(
      el('b', { text: `${latestAttempt.summary.correct} / ${latestAttempt.summary.total}` }),
      el('span', { className: 'muted supporting', text: tr`${latestAttempt.summary.wrong} salah · ${latestAttempt.summary.unanswered} tidak dijawab` })
    );
    scoreRow.append(ring, meta);
    summaryCard.append(scoreRow);
    summaryCard.append(el('p', { className: 'muted supporting', text: blueprint ? resultLabelText(resultLabelFor(blueprint)) : t(RESULT_LABEL) }));
  } else {
    summaryCard.append(el('p', { text: 'Belum ada riwayat' }));
    const startBtn = el('a', { className: 'btn btn-primary', attrs: { href: '#/exam/' + ((snapshot.settings && snapshot.settings.selectedExamKey) || DEFAULT_EXAM_KEY) } });
    startBtn.append(createIcon('play', 18), el('span', { text: 'Mulai dari materi' }));
    summaryCard.append(startBtn);
  }
  grid.append(summaryCard);

  const currentLessonIds = blueprint ? new Set(blueprint.lessons.map((l) => `${blueprint.examKey}/${blueprint.contentVersion}/${l.id}`)) : null;
  const lessonCount = (snapshot.lessons || []).filter((row) => !currentLessonIds || currentLessonIds.has(row.id)).length;
  const totalLessons = blueprint ? blueprint.lessons.length : null;
  const lessonCard = el('section', { className: 'card bento-card bento-6' });
  const lessonHead = el('div', { className: 'card-head' });
  lessonHead.append(el('h2', { className: 'card-title', text: 'Materi selesai' }));
  const lessonIcon = el('span', { className: 'card-icon', attrs: { 'data-tone': 'lime' } });
  lessonIcon.append(createIcon('book', 20));
  lessonHead.append(lessonIcon);
  lessonCard.append(lessonHead);
  lessonCard.append(el('p', { className: 'supporting', text: totalLessons ? tr`${lessonCount} dari ${totalLessons} materi` : tr`${lessonCount} materi ditandai selesai` }));
  if (totalLessons) {
    const lessonPct = totalLessons ? Math.round((lessonCount / totalLessons) * 100) : 0;
    const lRow = el('div', { className: 'ring-row' });
    const lRing = el('div', { className: 'ring', attrs: { role: 'progressbar', 'aria-label': 'Materi selesai', 'aria-valuemin': '0', 'aria-valuemax': String(totalLessons), 'aria-valuenow': String(lessonCount) } });
    lRing.style.setProperty('--p', String(lessonPct));
    lRing.append(el('b', { text: `${lessonPct}%` }));
    const lMeta = el('div', { className: 'ring-meta' });
    lMeta.append(
      el('b', { text: `${lessonCount} / ${totalLessons}` }),
      el('span', { className: 'muted supporting', text: 'materi ditandai selesai' })
    );
    lRow.append(lRing, lMeta);
    lessonCard.append(lRow);
  }
  grid.append(lessonCard);

  wrap.append(grid);

  const leaderboardAttempts = blueprint ? attempts.filter((a) => a.examKey === blueprint.examKey) : attempts;
  wrap.append(leaderboardSection(leaderboardAttempts, null));

  const topicSection = el('section', { className: 'section stack' }, [
    el('h2', { text: 'Akurasi per topik' })
  ]);
  const subtestAgg = new Map();
  for (const attempt of attempts) {
    for (const row of attempt.summary.bySubtest) {
      const cur = subtestAgg.get(row.subtestId) || { correct: 0, total: 0 };
      cur.correct += row.correct;
      cur.total += row.total;
      subtestAgg.set(row.subtestId, cur);
    }
  }
  const order = blueprint ? blueprint.subtests.map((s) => s.id) : Array.from(subtestAgg.keys());
  const practiced = [];
  const unpracticed = [];
  for (const id of order) {
    const row = subtestAgg.get(id);
    if (row && row.total > 0) practiced.push({ id, ...row, accuracy: row.correct / row.total });
    else unpracticed.push(id);
  }
  practiced.sort((a, b) => a.accuracy - b.accuracy);
  if (practiced.length > 0) {
    const tableWrap = el('div', { className: 'table-wrap', attrs: { role: 'region', 'aria-label': 'Akurasi per topik', tabindex: '0' } });
    const table = el('table', { className: 'table' });
    const thead = el('thead');
    const hrow = el('tr');
    for (const label of ['Topik', 'Akurasi', 'Benar', 'Total']) hrow.append(el('th', { attrs: { scope: 'col' }, text: label }));
    thead.append(hrow);
    const tbody = el('tbody');
    for (const row of practiced) {
      const rowEl = el('tr');
      rowEl.append(el('th', { attrs: { scope: 'row' }, text: subtestName(blueprint, row.id) }));
      const accCell = el('td');
      const box = el('div', { className: 'stack-sm' });
      box.append(el('span', { text: fmtPercent(row.accuracy * 100) }));
      box.append(el('progress', { className: 'progress', attrs: { value: String(row.correct), max: String(row.total || 1), 'aria-label': tr`Akurasi ${row.id}`, 'aria-valuemin': '0', 'aria-valuemax': String(row.total || 1), 'aria-valuenow': String(row.correct) } }));
      accCell.append(box);
      rowEl.append(accCell, el('td', { text: String(row.correct) }), el('td', { text: String(row.total) }));
      tbody.append(rowEl);
    }
    table.append(thead, tbody);
    tableWrap.append(table);
    topicSection.append(tableWrap);
  }
  if (unpracticed.length > 0) {
    const list = el('ul');
    for (const id of unpracticed) list.append(el('li', { text: tr`${subtestName(blueprint, id)} — Belum dilatih` }));
    topicSection.append(el('p', { className: 'supporting', text: 'Belum dilatih (bukan 0% penguasaan):' }), list);
  }
  if (practiced.length === 0 && unpracticed.length === 0) {
    topicSection.append(el('p', { text: 'Belum ada riwayat' }));
  }
  wrap.append(topicSection);

  const historySection = el('section', { className: 'section stack' }, [el('h2', { text: 'Riwayat terbaru' })]);
  if (attempts.length === 0) {
    historySection.append(el('p', { text: 'Belum ada riwayat' }));
  } else {
    const host = el('div', { className: 'stack' });
    const moreRow = el('div', { className: 'row' });
    const moreBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Tampilkan lebih banyak' });
    let shown = 0;
    const countLabel = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
    function addAttempts(count) {
      for (let i = shown; i < Math.min(attempts.length, shown + count); i++) {
        const a = attempts[i];
        const card = el('article', { className: 'card stack-sm' });
        card.append(el('p', { className: 'muted supporting', text: `${attemptModeLabel(a.mode)} · ${fmtDateTime(a.submittedAt)}` }));
        card.append(el('p', { className: 'card-title', text: tr`${fmtPercent(a.summary.accuracy)} · ${a.summary.correct} benar / ${a.summary.wrong} salah / ${a.summary.unanswered} tidak dijawab` }));
        card.append(el('p', { className: 'supporting', text: tr`Total ${a.summary.total} soal · waktu ${fmtDuration(a.totalElapsedMs)}` }));
        if (a.integrity) card.append(el('p', { className: 'muted supporting', text: tr`Integritas: ${integrityStatusLabel(a.integrity.status)} (${a.integrity.points} poin)` }));
        card.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/result/' + encodeURIComponent(a.id) }, text: 'Lihat hasil' }));
        host.append(card);
      }
      shown = Math.min(attempts.length, shown + count);
      countLabel.textContent = tr`Menampilkan ${shown} dari ${attempts.length} sesi.`;
      if (shown >= attempts.length) moreRow.remove();
    }
    moreBtn.addEventListener('click', () => addAttempts(HISTORY_PAGE));
    addAttempts(HISTORY_PAGE);
    historySection.append(host, countLabel);
    if (shown < attempts.length) {
      moreRow.append(moreBtn);
      historySection.append(moreRow);
    }
  }
  wrap.append(historySection);

  const completedSection = el('section', { className: 'section stack' }, [el('h2', { text: 'Materi selesai' })]);
  if ((snapshot.lessons || []).length === 0) {
    completedSection.append(el('p', { text: 'Belum ada materi yang ditandai selesai.' }));
  } else {
    const list = el('ul');
    for (const record of snapshot.lessons) {
      const local = record.id.split('/').pop();
      const manifest = blueprint ? blueprint.lessons.find((l) => l.id === local) : null;
      const li = el('li');
      if (manifest && blueprint && record.examKey === blueprint.examKey && record.contentVersion === blueprint.contentVersion) {
        li.append(el('a', { attrs: { href: `#/study/${blueprint.examKey}/${local}` }, text: manifest.title || local }));
      } else {
        li.append(el('span', { text: record.id }));
      }
      li.append(el('span', { className: 'muted supporting', text: ` · ${fmtDateTime(record.completedAt)}` }));
      list.append(li);
    }
    completedSection.append(list);
  }
  wrap.append(completedSection);

  const bookmarkSection = el('section', { className: 'section stack' }, [el('h2', { text: 'Bookmark' })]);
  const bookmarks = snapshot.bookmarks || [];
  if (bookmarks.length === 0) {
    bookmarkSection.append(el('p', { text: 'Belum ada bookmark.' }));
  } else {
    const list = el('ul');
    for (const b of bookmarks) {
      const local = b.id.split('/').pop();
      const li = el('li');
      if (b.kind === 'lesson') {
        const manifest = blueprint ? blueprint.lessons.find((l) => l.id === local) : null;
        if (manifest && blueprint) li.append(el('a', { attrs: { href: `#/study/${blueprint.examKey}/${local}` }, text: tr`Materi: ${manifest.title || local}` }));
        else li.append(el('span', { text: tr`Materi: ${b.id}` }));
      } else {
        const attempt = attempts.find((a) => a.questionIds.includes(b.id));
        if (attempt) li.append(el('a', { attrs: { href: '#/result/' + encodeURIComponent(attempt.id) }, text: tr`Soal: ${local} (lihat hasil ${fmtDateTime(attempt.submittedAt)})` }));
        else li.append(el('span', { text: tr`Soal: ${local}` }));
      }
      list.append(li);
    }
    bookmarkSection.append(list);
  }
  wrap.append(bookmarkSection);

  const wrongSection = el('section', { className: 'section stack' }, [el('h2', { text: 'Tinjauan soal salah' })]);
  const questionMap = new Map();
  try {
    const versions = new Map();
    for (const attempt of attempts) {
      const key = `${attempt.examKey}@${attempt.contentVersion}`;
      if (!versions.has(key)) versions.set(key, { examKey: attempt.examKey, contentVersion: attempt.contentVersion, packIds: new Set() });
      for (const packId of attempt.packIds) versions.get(key).packIds.add(packId);
    }
    for (const info of versions.values()) {
      const bp2 = await content.loadBlueprint(info.examKey, info.contentVersion);
      for (const packId of info.packIds) {
        const pack = await content.loadQuestionPack(bp2, packId);
        for (const q of pack.questions) questionMap.set(q.id, q);
      }
    }
  } catch (_) {
    questionMap.clear();
  }
  if (!root.isConnected) return;
  const seen = new Map();
  for (const attempt of attempts) {
    const flagged = attempt.flaggedIds || [];
    for (const qid of attempt.questionIds) {
      if (seen.has(qid)) continue;
      const q = questionMap.get(qid);
      const isFlagged = flagged.includes(qid);
      if (q) {
        const status = exam.gradeQuestion(q, attempt.answers[qid]);
        if (status === 'wrong' || isFlagged) {
          seen.set(qid, { qid, attemptId: attempt.id, submittedAt: attempt.submittedAt, flagged: isFlagged });
        }
      } else if (isFlagged) {
        seen.set(qid, { qid, attemptId: attempt.id, submittedAt: attempt.submittedAt, flagged: true });
      }
    }
  }
  if (seen.size === 0) {
    wrongSection.append(el('p', { text: questionMap.size === 0 ? 'Konten versi ini belum tersedia; hanya soal bertanda yang dapat didaftar.' : 'Belum ada soal salah atau ditandai yang tercatat.' }));
  } else {
    wrongSection.append(el('p', { className: 'supporting', text: 'Soal salah atau ditandai dari riwayat terakhir per soal. Buka hasil untuk melihat pembahasan lengkap.' }));
    const host = el('div', { className: 'stack' });
    const moreRow = el('div', { className: 'row' });
    const moreBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Tampilkan lebih banyak' });
    const entries = Array.from(seen.values());
    let shown = 0;
    function addWrong(count) {
      for (let i = shown; i < Math.min(entries.length, shown + count); i++) {
        const item = entries[i];
        const card = el('article', { className: 'card stack-sm' });
        card.append(el('p', { text: `${item.qid.split('/').pop()}${item.flagged ? ' · ⚑ ' + t('Ditandai') : ''}` }));
        card.append(el('p', { className: 'muted supporting', text: tr`Sesi ${fmtDateTime(item.submittedAt)}` }));
        card.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/result/' + encodeURIComponent(item.attemptId) }, text: 'Buka hasil' }));
        host.append(card);
      }
      shown = Math.min(entries.length, shown + count);
      if (shown >= entries.length) moreRow.remove();
    }
    moreBtn.addEventListener('click', () => addWrong(HISTORY_PAGE));
    addWrong(HISTORY_PAGE);
    wrongSection.append(host);
    if (shown < entries.length) {
      moreRow.append(moreBtn);
      wrongSection.append(moreRow);
    }
  }
  wrap.append(wrongSection);

  clear(root);
  root.append(wrap);
}


export async function renderSettings(root, ctx) {
  loadingView(root);
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    if (!root.isConnected) return;
    errorPanel(root, ctx, errorMessage(err));
    return;
  }
  if (!root.isConnected) return;

  const wrap = el('div', { className: 'view stack' });
  wrap.append(el('header', { className: 'view-header stack' }, [
    el('h1', { className: 'page-title', text: 'Pengaturan' }),
    el('p', { className: 'lede', text: 'Profil lokal, tampilan, pemindahan progres, dan penyimpanan di perangkat ini.' })
  ]));
  const warning = storageWarningNode();
  if (warning) wrap.append(warning);

  const profileSection = el('section', { className: 'card stack' });
  profileSection.append(el('h2', { className: 'card-title', text: 'Profil lokal' }));
  const profileField = el('div', { className: 'field' });
  const usernameInput = el('input', {
    className: 'input',
    attrs: { id: 'profile-username', type: 'text', maxlength: '24', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'profile-hint profile-error' }
  });
  usernameInput.value = snapshot.profile.username;
  const profileHint = el('p', { className: 'muted supporting', attrs: { id: 'profile-hint' }, text: 'Hanya label lokal, bukan login. Huruf kecil, angka, atau garis bawah, 3–24 karakter.' });
  const profileError = el('p', { className: 'field-error', attrs: { id: 'profile-error', role: 'alert', hidden: 'hidden' } });
  profileField.append(el('label', { attrs: { for: 'profile-username' }, text: 'Nama panggilan lokal' }), usernameInput, profileHint, profileError);
  const profileRow = el('div', { className: 'row' });
  const saveProfileBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Simpan nama' });
  const profileStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  saveProfileBtn.addEventListener('click', async () => {
    const value = usernameInput.value.trim();
    try {
      validateUsername(value);
    } catch (err) {
      profileError.hidden = false;
      profileError.textContent = t('Nama harus 3–24 karakter dan hanya berisi a-z, 0-9, atau garis bawah.');
      usernameInput.setAttribute('aria-invalid', 'true');
      return;
    }
    usernameInput.removeAttribute('aria-invalid');
    profileError.hidden = true;
    saveProfileBtn.disabled = true;
    profileStatus.textContent = t('Menyimpan…');
    try {
      await storage.saveProfile({ username: value });
      saveProfileBtn.disabled = false;
      profileStatus.textContent = t('Tersimpan.');
      notify(ctx, t('Nama lokal tersimpan.'), 'success');
    } catch (err) {
      saveProfileBtn.disabled = false;
      profileStatus.textContent = '';
      profileError.hidden = false;
      profileError.textContent = tr`Gagal menyimpan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
    }
  });
  profileRow.append(saveProfileBtn, profileStatus);
  profileSection.append(profileField, profileRow);
  wrap.append(profileSection);

  // Language + country selection. Language '' = auto (native language of the
  // IP-detected country). Country selection changes the active exam.
  const regionSection = el('section', { className: 'card stack' });
  regionSection.append(
    el('h2', { className: 'card-title', text: 'Bahasa dan negara' }),
    el('p', { className: 'supporting', text: 'Bahasa tampilan mengikuti bahasa asli negara yang terdeteksi dari IP. Kamu dapat memilih bahasa lain, dan mengganti negara atau ujian kapan saja.' })
  );
  const regionStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });

  const langField = el('div', { className: 'field' });
  const langSelect = el('select', { className: 'input', attrs: { id: 'settings-language' } });
  langSelect.append(el('option', { attrs: { value: '' }, text: 'Otomatis — bahasa negara dari IP' }));
  langField.append(el('label', { attrs: { for: 'settings-language' }, text: 'Bahasa tampilan' }), langSelect);
  regionSection.append(langField);

  const countryField = el('div', { className: 'field' });
  const countrySelect = el('select', { className: 'input', attrs: { id: 'settings-country' } });
  countryField.append(el('label', { attrs: { for: 'settings-country' }, text: 'Negara' }), countrySelect);
  regionSection.append(countryField);

  const examField = el('div', { className: 'field' });
  const examSelect = el('select', { className: 'input', attrs: { id: 'settings-exam' } });
  examField.append(el('label', { attrs: { for: 'settings-exam' }, text: 'Ujian aktif' }), examSelect);
  regionSection.append(examField);

  const applyRow = el('div', { className: 'row' });
  const applyBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Terapkan bahasa dan negara' });
  applyRow.append(applyBtn);
  regionSection.append(applyRow, regionStatus);

  let settingsCatalog = [];
  const initialSettings = snapshot.settings || {};
  const activeExamKey = initialSettings.selectedExamKey || DEFAULT_EXAM_KEY;
  const activeCountry = initialSettings.countryCode || activeExamKey.split('/')[0] || '';

  function fillExamOptions(entries, selectedKey) {
    examSelect.replaceChildren();
    if (!entries || entries.length === 0) {
      examSelect.append(el('option', { attrs: { value: '' }, text: 'Tidak ada ujian untuk negara ini' }));
      examSelect.disabled = true;
      return;
    }
    examSelect.disabled = false;
    for (const entry of entries) {
      const key = `${entry.countryCode}/${entry.examId}`;
      examSelect.append(el('option', { attrs: { value: key }, text: `${entry.title} — ${entry.countryName}` }));
    }
    if (entries.some((e) => `${e.countryCode}/${e.examId}` === selectedKey)) examSelect.value = selectedKey;
    else examSelect.value = `${entries[0].countryCode}/${entries[0].examId}`;
  }

  function fillCountryOptions(catalog, selectedCountry) {
    const codes = [];
    for (const entry of catalog) if (entry.countryCode && !codes.includes(entry.countryCode)) codes.push(entry.countryCode);
    countrySelect.replaceChildren();
    countrySelect.append(el('option', { attrs: { value: '' }, text: 'Semua negara' }));
    for (const code of codes) {
      const entry = catalog.find((e) => e.countryCode === code) || {};
      countrySelect.append(el('option', { attrs: { value: code }, text: entry.countryName || code.toUpperCase() }));
    }
    if (codes.includes(selectedCountry)) countrySelect.value = selectedCountry;
  }

  // Populate the language list from the generated data file (native names).
  const languageOptionsPromise = languageOptions().then((options) => {
    if (langSelect.isConnected) {
      for (const opt of options) langSelect.append(el('option', { attrs: { value: opt.code }, text: opt.label }));
    }
    if (langSelect.isConnected) langSelect.value = preferredLanguage() || '';
  }).catch(() => {});
  langSelect.value = preferredLanguage() || '';

  content.loadCatalog().then((catalog) => {
    settingsCatalog = catalog;
    if (countrySelect.isConnected) fillCountryOptions(catalog, activeCountry);
    if (examSelect.isConnected) {
      const entries = activeCountry ? catalog.filter((e) => e.countryCode === activeCountry) : catalog;
      fillExamOptions(entries, activeExamKey);
    }
  }).catch(() => {});

  countrySelect.addEventListener('change', () => {
    const code = countrySelect.value;
    const entries = code ? settingsCatalog.filter((e) => e.countryCode === code) : settingsCatalog;
    fillExamOptions(entries, '');
  });

  applyBtn.addEventListener('click', async () => {
    applyBtn.disabled = true;
    regionStatus.textContent = t('Menyimpan…');
    try {
      const language = langSelect.value || '';
      const countryCode = countrySelect.value || '';
      const examKey = examSelect.value || activeExamKey;
      await storage.saveSettings({ language, selectedExamKey: examKey, countryCode: countryCode || (examKey.split('/')[0] || '') });
      regionStatus.textContent = t('Tersimpan.');
      notify(ctx, t('Pengaturan bahasa dan negara tersimpan.'), 'success');
      if (ctx && typeof ctx.applyLanguage === 'function') await ctx.applyLanguage(language);
      else if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
    } catch (err) {
      regionStatus.textContent = tr`Gagal menyimpan pengaturan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      notify(ctx, regionStatus.textContent, 'error');
    } finally {
      applyBtn.disabled = false;
    }
  });
  wrap.append(regionSection);

  const appearance = el('section', { className: 'card stack' });
  appearance.append(el('h2', { className: 'card-title', text: 'Tampilan' }));
  const appearanceStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });

  function radioGroup(name, legend, options, current, onChange) {
    const fs = el('fieldset', { className: 'field radio-group' });
    fs.append(el('legend', { text: legend }));
    const row = el('div', { className: 'row' });
    for (const option of options) {
      const label = el('label', { className: 'choice-inline' });
      const input = el('input', { attrs: { type: 'radio', name, value: option.value } });
      if (option.value === current) input.checked = true;
      input.addEventListener('change', () => {
        if (input.checked) onChange(option.value);
      });
      label.append(input, el('span', { text: option.label }));
      row.append(label);
    }
    fs.append(row);
    return fs;
  }

  async function persistSetting(patch, applyVisual) {
    if (applyVisual) applyVisual();
    appearanceStatus.textContent = t('Menyimpan…');
    try {
      await storage.saveSettings(patch);
      appearanceStatus.textContent = t('Tersimpan.');
    } catch (err) {
      appearanceStatus.textContent = tr`Gagal menyimpan pengaturan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      notify(ctx, appearanceStatus.textContent, 'error');
    }
  }

  const settings = snapshot.settings;
  appearance.append(radioGroup('theme', 'Tema', [
    { value: 'light', label: 'Terang' },
    { value: 'system', label: 'Ikuti sistem' },
    { value: 'dark', label: 'Gelap' }
  ], settings.theme, (value) => {
    if (ctx && typeof ctx.applyTheme === 'function') ctx.applyTheme(value);
    else document.documentElement.setAttribute('data-theme', value === 'light' || value === 'dark' || value === 'system' ? value : 'light');
    persistSetting({ theme: value });
  }));

  appearance.append(radioGroup('textSize', 'Ukuran teks bacaan', [
    { value: 'normal', label: 'Normal' },
    { value: 'large', label: 'Besar' }
  ], settings.textSize, (value) => {
    document.documentElement.setAttribute('data-text-size', value);
    persistSetting({ textSize: value });
  }));

  appearance.append(radioGroup('listView', 'Tampilan daftar materi', [
    { value: 'cards', label: 'Kartu' },
    { value: 'list', label: 'Daftar' }
  ], settings.listView, (value) => {
    persistSetting({ listView: value });
  }));

  appearance.append(el('p', { className: 'muted supporting', text: tr`Ujian terpilih: ${settings.selectedExamKey}. Tema dan preferensi hanya disimpan di IndexedDB perangkat ini, bukan localStorage atau cookie.` }));
  appearance.append(appearanceStatus);
  wrap.append(appearance);

  const transferSection = el('section', { className: 'card stack' });
  transferSection.append(el('h2', { className: 'card-title', text: 'Pindahkan progres' }));
  transferSection.append(el('p', { className: 'supporting', text: 'Buat kode dari progres di perangkat ini lalu tempel di perangkat lain untuk memulihkannya. Tidak ada akun, kata sandi, atau server; kode memuat kunci enkripsinya sendiri.' }));
  transferSection.append(el('p', { className: 'banner banner-warn', text: TRANSFER_WARNING }));
  const transferRow = el('div', { className: 'row' });
  const exportBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Buat kode' });
  const importBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Pulihkan dari kode' });
  transferRow.append(exportBtn, importBtn);
  transferSection.append(transferRow);
  wrap.append(transferSection);

  exportBtn.addEventListener('click', () => openExportDialog(ctx));
  importBtn.addEventListener('click', () => openImportDialog(ctx));

  const offlineSection = el('section', { className: 'card stack' });
  offlineSection.append(el('h2', { className: 'card-title', text: 'Konten offline' }));
  offlineSection.append(el('p', { className: 'supporting', text: 'Materi yang pernah dibuka tersimpan otomatis di cache. Menghapus konten offline hanya menghapus cache materi COLLAGE, bukan progres.' }));
  const clearRow = el('div', { className: 'row' });
  const clearBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Hapus konten offline' });
  const clearStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  clearBtn.addEventListener('click', async () => {
    const opener = document.activeElement;
    const { panel, close } = dialogShell('Hapus konten offline?', opener);
    panel.append(el('p', { text: 'Cache materi COLLAGE akan dihapus. Progres, riwayat, dan pengaturan tidak terhapus.' }));
    const row = el('div', { className: 'row' });
    const confirm = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Hapus konten offline' });
    const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
    cancel.addEventListener('click', close);
    confirm.addEventListener('click', async () => {
      confirm.disabled = true;
      try {
        const res = await clearContentCaches();
        close();
        clearStatus.textContent = res && res.ok ? t('Konten offline dihapus.') : t('Konten offline tidak dapat dihapus atau tidak didukung peramban ini.');
      } catch (err) {
        confirm.disabled = false;
        panel.append(el('p', { className: 'banner banner-error', text: err && err.message ? err.message : 'Gagal menghapus konten offline.' }));
      }
    });
    row.append(confirm, cancel);
    panel.append(row);
  });
  clearRow.append(clearBtn, clearStatus);
  offlineSection.append(clearRow);
  wrap.append(offlineSection);

  const about = el('section', { className: 'card stack' });
  about.append(el('h2', { className: 'card-title', text: 'Tentang dan batasan' }));
  const aboutList = el('ul');
  for (const line of [
    'COLLAGE adalah aplikasi belajar mandiri, bukan aplikasi resmi penyelenggara ujian mana pun. Hasil latihan bukan skor resmi.',
    'Jumlah soal, nama bagian, dan alokasi waktu mengikuti blueprint tiap ujian di katalog. Keterangan versi dan sumber ada di halaman ujian masing-masing.',
    'Progres tersimpan di penyimpanan peramban perangkat ini dan dapat terhapus jika data situs dibersihkan, mode privat ditutup, atau perangkat kehabisan ruang. Ini bukan vault terenkripsi: aplikasi lain di origin yang sama secara teknis dapat mengakses penyimpanan ini.',
    'Tidak ada sinkronisasi otomatis antarperangkat. Gunakan kode transfer untuk cadangan manual.',
    'Kunci jawaban ikut terkirim ke peramban untuk belajar mandiri; kunci dapat dilihat pengguna yang bertekad. Aplikasi ini tidak menjanjikan kerahasiaan ujian.',
    'Kode transfer tidak dapat dicabut tanpa server dan tidak kedaluwarsa. Simpan kode seperti kunci cadangan.'
  ]) aboutList.append(el('li', { text: line }));
  about.append(aboutList);
  wrap.append(about);

  const danger = el('section', { className: 'card stack' });
  danger.append(el('h2', { className: 'card-title', text: 'Hapus progres' }));
  danger.append(el('p', { className: 'supporting', text: 'Menghapus progres hanya menghapus data COLLAGE di perangkat ini: pengaturan, materi selesai, bookmark, riwayat, dan sesi aktif. Salin cadangan kode terlebih dahulu bila perlu.' }));
  const deleteBtn = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Hapus progres' });
  danger.addEventListener('click', () => {});
  danger.append(deleteBtn);
  deleteBtn.addEventListener('click', () => openDeleteDialog(ctx));
  wrap.append(danger);

  document.documentElement.setAttribute('data-text-size', settings.textSize === 'large' ? 'large' : 'normal');

  clear(root);
  root.append(wrap);
}


function openExportDialog(ctx) {
  const opener = document.activeElement;
  const { panel, close, setEscapeGuard } = dialogShell('Buat kode transfer', opener);
  let busy = true;
  setEscapeGuard(() => !busy);

  let code = null;
  let capturedVersions = null;
  let stale = false;
  let unsubscribe = null;
  let revealed = false;

  const busyText = el('p', { className: 'muted', attrs: { role: 'status', 'aria-live': 'polite' }, text: 'Menyiapkan kode…' });
  panel.append(busyText);
  const body = el('div', { className: 'stack' });
  panel.append(body);
  const footer = el('div', { className: 'row' });
  const closeBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Tutup' });
  closeBtn.addEventListener('click', () => {
    code = null;
    cleanup();
    close();
  });
  footer.append(closeBtn);
  panel.append(footer);

  function cleanup() {
    if (unsubscribe) {
      try { unsubscribe(); } catch (_) {}
      unsubscribe = null;
    }
  }

  function checkStale() {
    if (!code || !capturedVersions) return;
    const versions = storage.getProgressVersions();
    if (versions.revision !== capturedVersions.revision || versions.dirtyRevision !== capturedVersions.dirtyRevision) {
      if (!stale) {
        stale = true;
        const banner = el('p', { className: 'banner banner-warn', text: 'Kode sudah tidak sesuai progres terbaru. Buat kode baru.' });
        body.prepend(banner);
        const copy = body.querySelector('.copy-code');
        if (copy) copy.disabled = true;
      }
    }
  }

  async function generate() {
    busy = true;
    stale = false;
    revealed = false;
    code = null;
    clear(body);
    busyText.hidden = false;
    busyText.textContent = t('Menyiapkan kode…');
    const capture = storage.getProgressVersions();
    try {
      const snapshot = await storage.readRecoverySnapshot();
      const generated = await encodeTransfer(snapshot);
      code = generated;
      capturedVersions = capture;
      busyText.hidden = true;
      paint(snapshot, generated);
      checkStale();
    } catch (err) {
      busyText.hidden = false;
      busyText.textContent = tr`Gagal membuat kode: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      const retry = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Coba lagi' });
      retry.addEventListener('click', () => generate());
      body.append(retry);
    } finally {
      busy = false;
    }
  }

  function paint(snapshot, generatedCode) {
    clear(body);
    body.append(el('p', { className: 'banner banner-warn', text: TRANSFER_WARNING }));
    const meta = el('ul');
    meta.append(
      el('li', { text: tr`Username: ${snapshot.profile.username}` }),
      el('li', { text: tr`Dibuat: ${fmtDateTime(snapshot.createdAt)}` }),
      el('li', { text: tr`Materi selesai: ${snapshot.lessons.length}` }),
      el('li', { text: tr`Bookmark: ${snapshot.bookmarks.length}` }),
      el('li', { text: tr`Riwayat: ${snapshot.attempts.length} sesi` }),
      el('li', { text: snapshot.session ? tr`Sesi aktif: ${(snapshot.session.mode === 'mock' ? t('tryout') : t('latihan')) + ' — ' + snapshot.session.questionIds.length + ' ' + t('soal')}` : t('Sesi aktif: tidak ada') }),
      el('li', { text: tr`Panjang kode: ${generatedCode.length} karakter` })
    );
    body.append(meta);

    const codeField = el('textarea', {
      className: 'textarea code-field',
      attrs: { id: 'export-code', readonly: 'readonly', rows: '3', spellcheck: 'false', autocomplete: 'off' }
    });
    codeField.value = revealed ? generatedCode : '';
    if (!revealed) codeField.setAttribute('aria-label', tr`Kode tersembunyi, ${generatedCode.length} karakter`);
    else codeField.setAttribute('aria-label', t('Kode transfer'));
    body.append(codeField);

    const row = el('div', { className: 'row' });
    const revealBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: revealed ? 'Sembunyikan kode' : 'Tampilkan kode' });
    const copyBtn = el('button', { className: 'btn btn-primary copy-code', attrs: { type: 'button' }, text: 'Salin kode' });
    const regenBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Buat kode baru' });
    const copyStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
    revealBtn.addEventListener('click', () => {
      revealed = !revealed;
      if (revealed) {
        codeField.value = generatedCode;
        revealBtn.textContent = t('Sembunyikan kode');
        codeField.setAttribute('aria-label', t('Kode transfer'));
      } else {
        codeField.value = '';
        revealBtn.textContent = t('Tampilkan kode');
        codeField.setAttribute('aria-label', tr`Kode tersembunyi, ${generatedCode.length} karakter`);
      }
    });
    copyBtn.addEventListener('click', async () => {
      const ok = await copyText(generatedCode);
      if (ok) {
        copyStatus.textContent = t('Tersalin.');
      } else {
        revealed = true;
        codeField.value = generatedCode;
        revealBtn.textContent = t('Sembunyikan kode');
        codeField.focus();
        try { codeField.select(); } catch (_) {}
        copyStatus.textContent = t('Penyalinan otomatis tidak tersedia. Pilih semua kode lalu salin manual.');
        codeField.setAttribute('aria-label', t('Kode transfer (pilih semua lalu salin manual)'));
      }
    });
    regenBtn.addEventListener('click', () => generate());
    row.append(revealBtn, copyBtn, regenBtn);
    body.append(row, copyStatus);
  }

  unsubscribe = storage.onStorageChange(() => checkStale());
  generate();
}


function openImportDialog(ctx) {
  const opener = document.activeElement;
  const { panel, close, setEscapeGuard } = dialogShell('Pulihkan dari kode', opener);
  let busy = false;
  let destructivePending = false;
  setEscapeGuard(() => !busy && !destructivePending);

  const body = el('div', { className: 'stack' });
  panel.append(body);

  function showInput(message) {
    clear(body);
    const field = el('div', { className: 'field' });
    const textarea = el('textarea', { className: 'textarea', attrs: { id: 'import-code', rows: '5', spellcheck: 'false', autocomplete: 'off', placeholder: 'Tempel kode username-KEY-PAYLOAD di sini' } });
    field.append(el('label', { attrs: { for: 'import-code' }, text: 'Kode transfer' }), textarea);
    const hint = el('p', { className: 'muted supporting', text: 'Tempel seluruh kode dari perangkat lain. Kode tidak dikirim ke mana pun; enkripsi dan validasi berjalan di peramban ini.' });
    const status = el('p', { className: 'muted', attrs: { role: 'status', 'aria-live': 'polite' } });
    const row = el('div', { className: 'row' });
    const checkBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Periksa kode' });
    const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Tutup' });
    cancel.addEventListener('click', close);
    row.append(checkBtn, cancel);
    body.append(field, hint);
    if (message) body.append(el('p', { className: 'banner banner-error', text: message }));
    body.append(row, status);
    checkBtn.addEventListener('click', async () => {
      const raw = textarea.value;
      if (raw.trim() === '') {
        status.textContent = t('Tempel kode terlebih dahulu.');
        return;
      }
      busy = true;
      checkBtn.disabled = true;
      status.textContent = t('Memeriksa kode…');
      try {
        const imported = await decodeTransfer(raw);
        busy = false;
        await showPreview(imported);
      } catch (err) {
        busy = false;
        checkBtn.disabled = false;
        status.textContent = '';
        const msg = tr`Kode tidak dapat dipakai: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
        const errBox = el('p', { className: 'banner banner-error', text: msg });
        body.append(errBox);
      }
    });
  }

  async function showPreview(imported) {
    clear(body);
    const current = await storage.readProgressSnapshot();
    const preview = el('div', { className: 'stack' });
    preview.append(el('p', { className: 'banner banner-warn', text: 'Memulihkan kode akan MENGGANTI seluruh progres COLLAGE di perangkat ini, bukan menggabungkan.' }));
    const table = el('table', { className: 'table' });
    const thead = el('thead');
    const hrow = el('tr');
    for (const label of ['Data', 'Saat ini', 'Dari kode']) hrow.append(el('th', { attrs: { scope: 'col' }, text: label }));
    thead.append(hrow);
    const tbody = el('tbody');
    const rows = [
      ['Materi selesai', current.lessons.length, imported.lessons.length],
      ['Bookmark', current.bookmarks.length, imported.bookmarks.length],
      ['Riwayat', current.attempts.length, imported.attempts.length],
      ['Sesi aktif', current.session ? '1' : 'tidak ada', imported.session ? '1' : 'tidak ada']
    ];
    for (const [label, cur, imp] of rows) {
      const rowEl = el('tr');
      rowEl.append(el('th', { attrs: { scope: 'row' }, text: label }), el('td', { text: String(cur) }), el('td', { text: String(imp) }));
      tbody.append(rowEl);
    }
    table.append(thead, tbody);
    preview.append(el('div', { className: 'table-wrap', attrs: { role: 'region', 'aria-label': 'Perbandingan progres', tabindex: '0' } }, [table]));
    preview.append(el('ul', {}, [
      el('li', { text: tr`Username: ${imported.profile.username}` }),
      el('li', { text: tr`Dibuat: ${fmtDateTime(imported.createdAt)}` }),
      el('li', { text: imported.session ? tr`Sesi aktif: ${imported.session.mode === 'mock' ? t('tryout') : t('latihan')}, ${imported.session.questionIds.length} soal, konten ${imported.session.examKey} ${imported.session.contentVersion}` : t('Tidak ada sesi aktif.') })
    ]));

    if (imported.session) {
      try {
        const bp = await content.loadBlueprint(imported.session.examKey, imported.session.contentVersion);
        for (const packId of imported.session.packIds) await content.loadQuestionPack(bp, packId);
      } catch (_) {
        preview.append(el('p', { className: 'banner banner-warn', text: UNAVAILABLE_TEXT }));
        preview.append(el('p', { className: 'muted supporting', text: 'Sesi aktif dipertahankan apa adanya tanpa tenggat baru atau penilaian. Kamu perlu konten versi itu untuk melanjutkannya.' }));
      }
    }

    body.append(preview);

    const backupBox = el('details', { className: 'card stack-sm' });
    backupBox.append(el('summary', { text: 'Salin cadangan progres saat ini' }));
    const backupStatus = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
    const backupBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Buat kode cadangan saat ini' });
    backupBox.append(backupBtn, backupStatus);
    backupBtn.addEventListener('click', async () => {
      backupBtn.disabled = true;
      backupStatus.textContent = t('Menyiapkan cadangan…');
      try {
        const snap = await storage.readRecoverySnapshot();
        const backupCode = await encodeTransfer(snap);
        backupStatus.textContent = '';
        const ta = el('textarea', { className: 'textarea code-field', attrs: { rows: '3', readonly: 'readonly', spellcheck: 'false' } });
        ta.value = backupCode;
        ta.focus();
        try { ta.select(); } catch (_) {}
        const copy = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Salin cadangan' });
        copy.addEventListener('click', async () => {
          const ok = await copyText(backupCode);
          backupStatus.textContent = ok ? t('Cadangan tersalin.') : t('Pilih semua isi kotak lalu salin manual.');
        });
        backupBox.append(ta, copy);
      } catch (err) {
        backupBtn.disabled = false;
        backupStatus.textContent = tr`Gagal membuat cadangan: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      }
    });
    body.append(backupBox);

    const errorBox = el('div', { className: 'banner banner-error', hidden: true });
    body.append(errorBox);

    const row = el('div', { className: 'row' });
    const confirmBtn = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Ganti progres perangkat ini' });
    const cancelBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
    cancelBtn.addEventListener('click', () => {
      if (busy) return;
      close();
    });
    confirmBtn.addEventListener('click', async () => {
      destructivePending = true;
      busy = true;
      confirmBtn.disabled = true;
      cancelBtn.disabled = true;
      errorBox.hidden = true;
      try {
        storage.freezeRecoveryCandidate();
        await storage.replaceProgressSnapshot(imported);
        busy = false;
        destructivePending = false;
        close();
        notify(ctx, t('Progres berhasil diganti.'), 'success');
        if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
      } catch (err) {
        busy = false;
        destructivePending = false;
        confirmBtn.disabled = false;
        cancelBtn.disabled = false;
        errorBox.hidden = false;
        errorBox.textContent = tr`Gagal mengganti progres: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
      }
    });
    row.append(confirmBtn, cancelBtn);
    body.append(row);
  }

  showInput(null);
}


function openDeleteDialog(ctx) {
  const opener = document.activeElement;
  const { panel, close, setEscapeGuard } = dialogShell('Hapus progres perangkat ini?', opener);
  let busy = false;
  setEscapeGuard(() => !busy);
  panel.append(
    el('p', { text: 'Semua progres COLLAGE di perangkat ini akan diganti menjadi kosong: pengaturan, materi selesai, bookmark, riwayat, dan sesi aktif.' }),
    el('p', { className: 'supporting', text: 'Cache materi, data situs lain di origin yang sama, dan apa pun di luar COLLAGE tidak disentuh. Tindakan ini tidak dapat dibatalkan.' })
  );
  const backupHint = el('p', { className: 'muted supporting', text: 'Jika perlu cadangan, tutup dialog ini lalu gunakan Buat kode di Pindahkan progres.' });
  panel.append(backupHint);
  const errorBox = el('div', { className: 'banner banner-error', hidden: true });
  panel.append(errorBox);
  const row = el('div', { className: 'row' });
  const confirm = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Hapus progres' });
  const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
  cancel.addEventListener('click', close);
  confirm.addEventListener('click', async () => {
    busy = true;
    confirm.disabled = true;
    cancel.disabled = true;
    try {
      const fresh = {
        app: 'COLLAGE',
        schemaVersion: 1,
        createdAt: Date.now(),
        profile: { username: 'pelajar' },
        settings: { theme: 'light', textSize: 'normal', listView: 'cards', selectedExamKey: DEFAULT_EXAM_KEY, countryCode: '', language: '' },
        lessons: [],
        bookmarks: [],
        attempts: [],
        session: null
      };
      storage.freezeRecoveryCandidate();
      await storage.replaceProgressSnapshot(fresh);
      busy = false;
      close();
      notify(ctx, t('Progres di perangkat ini dihapus.'), 'success');
      if (ctx && typeof ctx.requestRefresh === 'function') ctx.requestRefresh();
    } catch (err) {
      busy = false;
      confirm.disabled = false;
      cancel.disabled = false;
      errorBox.hidden = false;
      errorBox.textContent = tr`Gagal menghapus progres: ${err && err.message ? err.message : t('kesalahan tidak dikenal')}`;
    }
  });
  row.append(confirm, cancel);
  panel.append(row);
}
