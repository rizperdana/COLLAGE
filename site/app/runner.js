// COLLAGE — shared timed/untimed question runner.
// One active visible countdown interval only for an active owned mock; all
// remaining time is derived from the stored absolute deadline.
import * as storage from './storage.js';
import * as content from './content.js';
import * as exam from './exam.js';
import { createIcon } from './ui.js';
import { evaluateIntegrity, violationLabel } from './integrity.js';

const STORAGE_WARNING = 'Penyimpanan perangkat tidak tersedia. Progres hanya bertahan selama tab ini terbuka.';
const OFFLINE_TEXT = 'Materi belum tersedia offline';
const UNAVAILABLE_TEXT = 'Konten versi ini belum tersedia — progres tersimpan, hasil belum dinilai';
const WALL_CLOCK_NOTE = 'Waktu diambil dari jam perangkat lokal; hasil adalah perkiraan latihan, bukan sertifikasi anti-kecurangan.';
const DIFFICULTY_LABEL = { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit' };
const TYPE_LABEL = { single: 'Pilihan tunggal', complex: 'Pernyataan Benar/Salah', numeric: 'Isian angka' };
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const NUMERIC_DEBOUNCE_MS = 250;

// ---------------------------------------------------------------------------
// DOM helpers
// ---------------------------------------------------------------------------

function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.attrs) {
    for (const key of Object.keys(options.attrs)) {
      const v = options.attrs[key];
      if (v !== undefined && v !== null && v !== false) node.setAttribute(key, v);
    }
  }
  if (options.text !== undefined) node.textContent = options.text;
  if (options.hidden) node.hidden = true;
  for (const child of children) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

function clear(node) {
  node.replaceChildren();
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

function formatRemaining(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  if (total >= 3600) {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    return `${h} j ${String(m).padStart(2, '0')} mnt`;
  }
  if (total >= 60) return `${Math.floor(total / 60)} mnt ${String(total % 60).padStart(2, '0')} dtk`;
  return `${total} dtk`;
}

function openNativeDialog(dialog, opener) {
  if (!dialog.isConnected) document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', 'open');
  const close = () => {
    try { dialog.close(); } catch (_) { dialog.removeAttribute('open'); }
    dialog.remove();
    if (opener && typeof opener.focus === 'function') {
      try { opener.focus(); } catch (_) {}
    }
  };
  return close;
}

function buildDialog(titleText) {
  const dialog = el('dialog', { className: 'dialog-native' });
  const panel = el('div', { className: 'dialog-panel stack' });
  panel.append(el('h2', { className: 'card-title', text: titleText }));
  dialog.append(panel);
  return { dialog, panel };
}

// ---------------------------------------------------------------------------
// Pure-ish helpers for read-only / unavailable views
// ---------------------------------------------------------------------------

async function discardWithConfirm(ctx, session) {
  const opener = document.activeElement;
  const { dialog, panel } = buildDialog('Buang sesi ini?');
  const close = openNativeDialog(dialog, opener);
  panel.append(
    el('p', { text: 'Sesi aktif akan dibuang dari perangkat ini. Riwayat hasil yang sudah selesai tidak ikut terhapus.' }),
    el('p', { className: 'supporting', text: 'Jika kamu punya jawaban yang belum tersimpan, buat kode cadangan lewat Pengaturan → Pindahkan progres terlebih dahulu.' })
  );
  const errBox = el('div', { className: 'banner banner-error', hidden: true });
  panel.append(errBox);
  const row = el('div', { className: 'row' });
  const confirm = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Buang sesi' });
  const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
  cancel.addEventListener('click', close);
  confirm.addEventListener('click', async () => {
    confirm.disabled = true;
    try {
      await storage.discardSession(session.id, getTabId(), session.revision);
      close();
      if (ctx && typeof ctx.notify === 'function') ctx.notify('Sesi dibuang.', 'success');
      ctx.navigate('#/progress');
    } catch (err) {
      confirm.disabled = false;
      errBox.hidden = false;
      errBox.textContent = err && err.message ? err.message : 'Gagal membuang sesi.';
    }
  });
  row.append(confirm, cancel);
  panel.append(row);
}

// ---------------------------------------------------------------------------
// reconcileActiveSession — used by main.js on bootstrap/focus/visibility
// ---------------------------------------------------------------------------

export async function reconcileActiveSession() {
  let snapshot;
  try {
    snapshot = await storage.readProgressSnapshot();
  } catch (err) {
    return { session: null, finalized: false, error: err && err.message ? err.message : 'storage' };
  }
  const session = snapshot.session;
  if (!session || session.status !== 'active') return { session: session || null, finalized: false };

  let blueprint;
  let questionsById;
  try {
    blueprint = await content.loadBlueprint(session.examKey, session.contentVersion);
    questionsById = new Map();
    for (const packId of session.packIds) {
      const pack = await content.loadQuestionPack(blueprint, packId);
      for (const q of pack.questions) questionsById.set(q.id, q);
    }
    for (const qid of session.questionIds) {
      if (!questionsById.has(qid)) throw new Error('missing-question');
    }
  } catch (err) {
    return { session, finalized: false, unavailable: true, error: err && err.message ? err.message : 'unavailable' };
  }

  if (session.mode !== 'mock') return { session, finalized: false };

  const now = Math.max(Date.now(), session.lastSeenAt || 0);
  let next;
  try {
    next = exam.advanceExpiredBlocks(session, blueprint, now);
  } catch (err) {
    return { session, finalized: false, error: err && err.message ? err.message : 'invalid' };
  }
  if (next === session) return { session, finalized: false };

  if (next.status === 'completed') {
    try {
      return await finalizeSession(next, questionsById, now);
    } catch (err) {
      return { session: next, finalized: false, error: err && err.message ? err.message : 'finalize' };
    }
  }
  try {
    await storage.saveSession(next);
  } catch (err) {
    if (err && err.code === 'ownership' && session.ownerTabId === null) {
      // An imported unclaimed session cannot be written without an owner. The
      // block advance is deterministic from the stored deadline, so leaving the
      // stored record untouched grants no fresh time.
      return { session: next, finalized: false };
    }
    if (err && (err.code === 'ownership' || err.code === 'stale')) {
      return { session: next, finalized: false, error: err.message };
    }
    return { session: next, finalized: false, error: err && err.message ? err.message : 'save' };
  }
  return { session: next, finalized: false };
}

async function finalizeSession(session, questionsById, now) {
  const questions = session.questionIds.map((qid) => questionsById.get(qid));
  const result = exam.summarizeAttempt(session, questions, now);
  await storage.finishSession(session, result);
  return { session: null, finalized: true, completedId: result.id };
}

// ---------------------------------------------------------------------------
// renderRun
// ---------------------------------------------------------------------------

export async function renderRun(root, ctx, attemptId) {
  const state = {
    destroyed: false,
    root,
    ctx,
    attemptId,
    tabId: getTabId(),
    blueprint: null,
    questionsById: new Map(),
    session: null,
    readOnly: false,
    logicalNow: 0,
    previousMono: 0,
    tickHandle: null,
    saveState: 'saved',
    saveError: null,
    finalizing: false,
    finalized: false,
    numericTimer: null,
    numericQid: null,
    unavailable: false,
    fullscreenEngaged: false,
    allowFullscreenExit: false,
    lastIntegrityAt: {}
  };

  function readLogicalNow() {
    const mono = performance.now();
    state.logicalNow = Math.max(Date.now(), Math.floor(state.logicalNow + Math.max(0, mono - state.previousMono)));
    state.previousMono = mono;
    return state.logicalNow;
  }

  // Local mutable reference for the render closure.
  let session = null;

  // -------------------------------------------------------------------------
  // Save lifecycle
  // -------------------------------------------------------------------------
  let saveChain = Promise.resolve();
  let saveIndicatorEl = null;

  function paintSaveIndicator() {
    if (!saveIndicatorEl) return;
    clear(saveIndicatorEl);
    if (state.saveState === 'saving') {
      saveIndicatorEl.append(el('span', { className: 'badge', text: 'Menyimpan…' }));
    } else if (state.saveState === 'failed') {
      saveIndicatorEl.append(el('span', { className: 'badge badge-danger', text: 'Gagal menyimpan' }));
      const retry = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Coba simpan lagi' });
      retry.addEventListener('click', () => {
        if (session && !state.readOnly) persistSession(session);
      });
      saveIndicatorEl.append(retry);
      if (state.saveError) {
        saveIndicatorEl.append(el('span', { className: 'muted supporting', text: state.saveError }));
      }
    } else {
      saveIndicatorEl.append(el('span', { className: 'badge', text: 'Tersimpan' }));
    }
  }

  function persistSession(next) {
    session = next;
    state.session = next;
    state.saveState = 'saving';
    state.saveError = null;
    paintSaveIndicator();
    saveChain = saveChain.then(async () => {
      if (state.destroyed || state.finalized || state.readOnly) return;
      try {
        await storage.saveSession(session);
        state.saveState = 'saved';
        paintSaveIndicator();
      } catch (err) {
        if (err && (err.code === 'ownership' || err.code === 'stale')) {
          state.readOnly = true;
          state.saveState = 'failed';
          state.saveError = err.message || 'Sesi diambil alih tab lain.';
          paintSaveIndicator();
          showReadOnlyBanner(state.saveError);
        } else {
          state.saveState = 'failed';
          state.saveError = err && err.message ? err.message : 'Gagal menyimpan.';
          paintSaveIndicator();
        }
      }
    }, () => {});
    return saveChain;
  }

  // -------------------------------------------------------------------------
  // Root layout elements (persistent across in-view updates)
  // -------------------------------------------------------------------------
  const wrap = el('div', { className: 'view runner stack' });
  const header = el('header', { className: 'runner-header' });
  const titleBox = el('div', { className: 'stack-sm' });
  const h1 = el('h1', { className: 'page-title' });
  const subtitle = el('p', { className: 'muted supporting' });
  titleBox.append(h1, subtitle);
  const statusBox = el('div', { className: 'runner-status row' });
  saveIndicatorEl = el('div', { className: 'save-state row' });
  const timerEl = el('div', { className: 'timer-box', hidden: true });
  const integrityBadge = el('div', { className: 'integrity-badge', hidden: true });
  const fullscreenBtn = el('button', { className: 'btn btn-secondary btn-sm', attrs: { type: 'button' }, text: 'Layar penuh' });
  fullscreenBtn.hidden = true;
  statusBox.append(saveIndicatorEl, timerEl, integrityBadge, fullscreenBtn);
  header.append(titleBox, statusBox);
  wrap.append(header);

  const bannerBox = el('div', { className: 'stack-sm' });
  wrap.append(bannerBox);

  const grid = el('div', { className: 'runner-grid' });
  const questionPanel = el('section', { className: 'question-panel', attrs: { 'aria-label': 'Soal aktif' } });
  const navPanel = el('aside', { className: 'nav-panel card stack', attrs: { 'aria-label': 'Navigasi soal' } });
  grid.append(questionPanel, navPanel);
  wrap.append(grid);

  const statusRegion = el('p', { className: 'muted supporting', attrs: { role: 'status', 'aria-live': 'polite' } });
  wrap.append(statusRegion);

  function announce(text) {
    statusRegion.textContent = text;
  }

  function showReadOnlyBanner(reason) {
    // Rebuild the read-only banner in place.
    const existing = bannerBox.querySelector('.readonly-banner');
    if (existing) existing.remove();
    const banner = el('div', { className: 'banner banner-warn readonly-banner stack' });
    const text = reason || (state.unclaimed
      ? 'Sesi hasil pemulihan belum dimiliki tab ini. Ambil alih untuk mulai mengerjakan; tenggat yang tersimpan tidak berubah.'
      : 'Sesi sedang dibuka di tab lain. Tampilan ini hanya-baca sampai kamu mengambil alih sesi.');
    banner.append(el('p', { text }));
    const row = el('div', { className: 'row' });
    const claimBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Ambil alih' });
    claimBtn.addEventListener('click', () => claimFlow(claimBtn));
    row.append(claimBtn);
    banner.append(row);
    bannerBox.append(banner);
  }

  // -------------------------------------------------------------------------
  // Timer
  // -------------------------------------------------------------------------
  function paintTimer() {
    if (!session || session.mode !== 'mock' || session.status !== 'active') {
      timerEl.hidden = true;
      return;
    }
    timerEl.hidden = false;
    const now = state.logicalNow;
    const remaining = session.blockDeadlineAt === null ? 0 : session.blockDeadlineAt - now;
    clear(timerEl);
    timerEl.append(
      el('span', { className: 'supporting muted', text: 'Sisa waktu' }),
      el('span', { className: 'timer score', attrs: { role: 'timer', 'aria-live': 'off' }, text: formatRemaining(remaining) }),
      el('span', { className: 'muted supporting', text: `Bagian ${session.blockIndex + 1} dari ${state.blueprint.blocks.length}` })
    );
  }

  function stopTimer() {
    if (state.tickHandle !== null) {
      clearInterval(state.tickHandle);
      state.tickHandle = null;
    }
  }

  function paintIntegrity() {
    if (!session || session.mode !== 'mock') {
      integrityBadge.hidden = true;
      fullscreenBtn.hidden = true;
      return;
    }
    fullscreenBtn.hidden = !(session.status === 'active' && !state.readOnly);
    fullscreenBtn.textContent = document.fullscreenElement ? 'Keluar layar penuh' : 'Layar penuh';
    const info = evaluateIntegrity(session.integrity);
    integrityBadge.hidden = false;
    integrityBadge.dataset.status = info.status;
    clear(integrityBadge);
    let text = 'Integritas bersih';
    if (info.status === 'flagged') text = `${info.points} poin pelanggaran — hasil ditandai`;
    else if (info.status === 'disqualified') text = `${info.points} poin pelanggaran — hasil didiskualifikasi`;
    integrityBadge.append(createIcon('shield', 16), el('span', { text }));
  }

  // Record a client-side integrity violation. Advisory only: this deters casual
  // cheating, but the local app cannot stop a determined user (rules are public).
  function recordIntegrity(type) {
    if (!session || session.mode !== 'mock' || session.status !== 'active') return false;
    if (state.readOnly || state.finalizing || state.finalized || state.destroyed) return false;
    const now = Date.now();
    const last = state.lastIntegrityAt[type] || 0;
    if (type === 'window-blur' || type === 'fullscreen-exit' || type === 'print') {
      if (now - last < 700) return false;
    }
    state.lastIntegrityAt[type] = now;
    let next;
    try {
      next = exam.recordViolation(session, type, readLogicalNow());
    } catch (_) {
      return false;
    }
    persistSession(next);
    paintIntegrity();
    const info = evaluateIntegrity(session.integrity);
    const tail = info.status === 'disqualified'
      ? 'Hasil akan didiskualifikasi dari peringkat.'
      : info.status === 'flagged' ? 'Hasil akan ditandai.' : '';
    announce(`${violationLabel(type)} dicatat (${info.points} poin). ${tail}`.trim());
    return true;
  }

  function startTimer() {
    stopTimer();
    if (!session || session.mode !== 'mock' || session.status !== 'active') return;
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
    state.tickHandle = setInterval(() => {
      if (state.destroyed || state.finalized || !session || session.mode !== 'mock' || session.status !== 'active') return;
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        stopTimer();
        return;
      }
      const now = readLogicalNow();
      paintTimer();
      if (state.readOnly) return;
      if (session.blockDeadlineAt !== null && now >= session.blockDeadlineAt) {
        const beforeBlock = session.blockIndex;
        session = exam.advanceExpiredBlocks(session, state.blueprint, now);
        state.session = session;
        if (session.status === 'completed') {
          stopTimer();
          finalizeCurrent();
        } else if (session.blockIndex !== beforeBlock) {
          persistSession(session);
          announce('Bagian berikutnya dimulai.');
          renderAll();
        }
      }
    }, 250);
  }

  // -------------------------------------------------------------------------
  // Reconcile
  // -------------------------------------------------------------------------
  async function reconcileNow() {
    if (!session || session.mode !== 'mock' || session.status !== 'active') return;
    const now = readLogicalNow();
    const beforeBlock = session.blockIndex;
    const next = exam.advanceExpiredBlocks(session, state.blueprint, now);
    if (next !== session) {
      session = next;
      state.session = next;
      if (state.readOnly) {
        // Read-only tabs show the advanced block but never write or finalize.
        if (session.status === 'completed') { stopTimer(); paintTimer(); return; }
        renderAll();
        return;
      }
      if (session.status === 'completed') {
        stopTimer();
        await finalizeCurrent();
        return;
      }
      if (session.blockIndex !== beforeBlock) {
        persistSession(session);
        announce('Bagian berikutnya dimulai.');
        renderAll();
      }
    }
    paintTimer();
  }

  // -------------------------------------------------------------------------
  // Finalize
  // -------------------------------------------------------------------------
  async function finalizeCurrent() {
    if (state.finalizing || state.finalized) return;
    state.finalizing = true;
    stopTimer();
    const now = readLogicalNow();
    try {
      const latest = session;
      const result = exam.summarizeAttempt(latest, Array.from(state.questionsById.values()), now);
      // Stamp the local profile name so the local tryout ranking can show a name.
      try {
        const snap = await storage.readProgressSnapshot();
        if (snap && snap.profile && typeof snap.profile.username === 'string') result.username = snap.profile.username;
      } catch (_) {}
      await storage.finishSession(latest, result);
      state.finalized = true;
      state.finalizing = false;
      state.session = null;
      if (ctx && typeof ctx.notify === 'function') ctx.notify('Hasil tersimpan.', 'success');
      ctx.navigate('#/result/' + encodeURIComponent(result.id));
    } catch (err) {
      state.finalizing = false;
      state.saveState = 'failed';
      state.saveError = err && err.message ? err.message : 'Gagal menyimpan hasil.';
      paintSaveIndicator();
      announce(`Gagal menyimpan hasil: ${state.saveError}. Coba lagi lewat tombol Selesaikan.`);
    }
  }

  // -------------------------------------------------------------------------
  // Question rendering
  // -------------------------------------------------------------------------
  function currentQuestion() {
    return state.questionsById.get(session.questionIds[session.questionIndex]) || null;
  }

  function questionNumberInBlock() {
    if (session.mode !== 'mock') return session.questionIndex + 1;
    const ranges = exam.sessionBlocks(session);
    const range = ranges[session.blockIndex];
    return range ? session.questionIndex - range.start + 1 : session.questionIndex + 1;
  }

  function blockRange() {
    if (session.mode !== 'mock') return { start: 0, end: session.questionIds.length - 1 };
    const ranges = exam.sessionBlocks(session);
    return ranges[session.blockIndex] || { start: 0, end: session.questionIds.length - 1 };
  }

  function isChecked(qid) {
    return session.checkedIds.includes(qid);
  }

  function applySingleChange(optionId) {
    if (state.readOnly) return;
    const q = currentQuestion();
    if (!q || q.type !== 'single' || isChecked(q.id)) return;
    let next;
    try {
      next = exam.applyAnswer(session, q.id, { type: 'single', optionId }, readLogicalNow());
    } catch (err) {
      announce(err && err.message ? err.message : 'Jawaban tidak dapat disimpan.');
      return;
    }
    persistSession(next);
    paintQuestionVisuals();
    paintNav();
  }

  function applyComplexChange() {
    if (state.readOnly) return;
    const q = currentQuestion();
    if (!q || q.type !== 'complex' || isChecked(q.id)) return;
    const values = [];
    for (const statement of q.statements) {
      const checked = questionPanel.querySelector(`input[name="stmt-${statement.id}"]:checked`);
      if (!checked) continue;
      values.push({ statementId: statement.id, value: checked.value === 'true' });
    }
    if (values.length === 0) return;
    let next;
    try {
      next = exam.applyAnswer(session, q.id, { type: 'complex', values }, readLogicalNow());
    } catch (err) {
      announce(err && err.message ? err.message : 'Jawaban tidak dapat disimpan.');
      return;
    }
    persistSession(next);
    paintQuestionVisuals();
    paintNav();
  }

  function readNumericInput() {
    const input = questionPanel.querySelector('input.numeric-input');
    return input ? input.value : null;
  }

  function flushNumericDraft() {
    if (state.numericTimer !== null) {
      clearTimeout(state.numericTimer);
      state.numericTimer = null;
    }
    const q = currentQuestion();
    if (!q || q.type !== 'numeric' || isChecked(q.id) || state.readOnly) return false;
    const input = questionPanel.querySelector('input.numeric-input');
    if (!input) return false;
    const raw = input.value.slice(0, 64);
    const existing = session.answers[q.id];
    if (existing && existing.type === 'numeric' && existing.value === raw) return false;
    let next;
    try {
      next = exam.applyAnswer(session, q.id, { type: 'numeric', value: raw }, readLogicalNow());
    } catch (err) {
      announce(err && err.message ? err.message : 'Jawaban tidak dapat disimpan.');
      return false;
    }
    persistSession(next);
    return true;
  }

  function numericInputChanged() {
    if (state.readOnly) return;
    const q = currentQuestion();
    if (!q || q.type !== 'numeric' || isChecked(q.id)) return;
    if (state.numericTimer !== null) clearTimeout(state.numericTimer);
    state.numericTimer = setTimeout(() => {
      state.numericTimer = null;
      flushNumericDraft();
      paintNav();
    }, NUMERIC_DEBOUNCE_MS);
  }

  function buildResponseWidget(question, checked) {
    const answer = session.answers[question.id];
    const disabledAttr = (state.readOnly || checked) ? { disabled: 'disabled' } : {};
    if (question.type === 'single') {
      const fs = el('fieldset', { className: 'options-fieldset' });
      fs.append(el('legend', { className: 'sr-only', text: 'Pilih satu jawaban' }));
      const list = el('div', { className: 'options' });
      question.options.forEach((option, index) => {
        const selected = answer && answer.type === 'single' && answer.optionId === option.id;
        const label = el('label', { className: 'option' });
        const input = el('input', {
          attrs: {
            type: 'radio',
            name: 'answer',
            value: option.id,
            ...disabledAttr
          }
        });
        if (selected) input.checked = true;
        input.addEventListener('change', () => applySingleChange(option.id));
        const letter = el('span', { className: 'option-letter', text: LETTERS[index] || option.id.toUpperCase() });
        const text = el('span', { className: 'option-text', text: option.text });
        const mark = el('span', { className: 'option-mark', hidden: true });
        label.append(input, letter, text, mark);
        list.append(label);
      });
      fs.append(list);
      return fs;
    }
    if (question.type === 'complex') {
      const list = el('div', { className: 'statements' });
      const values = new Map();
      if (answer && answer.type === 'complex') for (const v of answer.values) values.set(v.statementId, v.value);
      for (const statement of question.statements) {
        const row = el('fieldset', { className: 'statement' });
        row.append(el('legend', { className: 'statement-text', text: statement.text }));
        const group = el('div', { className: 'row' });
        for (const [val, labelText] of [[true, 'Benar'], [false, 'Salah']]) {
          const id = `stmt-${statement.id}-${val ? 'true' : 'false'}`;
          const label = el('label', { className: 'choice-inline' });
          const input = el('input', {
            attrs: {
              type: 'radio',
              name: `stmt-${statement.id}`,
              id,
              value: val ? 'true' : 'false',
              ...disabledAttr
            }
          });
          if (values.has(statement.id) && values.get(statement.id) === val) input.checked = true;
          input.addEventListener('change', () => applyComplexChange());
          label.append(input, el('span', { text: labelText }));
          group.append(label);
        }
        row.append(group);
        row.append(el('span', { className: 'statement-mark', hidden: true }));
        list.append(row);
      }
      return list;
    }
    // numeric
    const field = el('div', { className: 'field' });
    const hintId = 'numeric-hint-' + question.id.split('/').pop();
    field.append(el('label', { attrs: { for: 'numeric-input' }, text: 'Jawaban angka' }));
    const input = el('input', {
      className: 'input numeric-input',
      attrs: {
        id: 'numeric-input',
        type: 'text',
        inputmode: 'decimal',
        autocomplete: 'off',
        maxlength: '64',
        'aria-describedby': hintId,
        ...disabledAttr
      }
    });
    input.value = answer && answer.type === 'numeric' ? answer.value : '';
    input.addEventListener('input', numericInputChanged);
    input.addEventListener('change', () => flushNumericDraft());
    input.addEventListener('blur', () => flushNumericDraft());
    field.append(input, el('p', { className: 'muted supporting', attrs: { id: hintId }, text: 'Tulis angka desimal. Koma atau titik desimal diterima.' }));
    return field;
  }

  function paintQuestionVisuals() {
    const q = currentQuestion();
    if (!q) return;
    const checked = isChecked(q.id);
    const answer = session.answers[q.id];
    const showFeedback = session.mode === 'practice' && checked;
    const status = showFeedback ? exam.gradeQuestion(q, answer) : null;

    if (q.type === 'single') {
      const labels = questionPanel.querySelectorAll('.option');
      q.options.forEach((option, index) => {
        const label = labels[index];
        if (!label) return;
        const selected = answer && answer.type === 'single' && answer.optionId === option.id;
        label.classList.toggle('is-selected', !!selected);
        if (showFeedback) {
          const isCorrectOption = option.id === q.correctOptionId;
          label.classList.toggle('is-correct', isCorrectOption);
          label.classList.toggle('is-wrong', !!selected && !isCorrectOption);
          const mark = label.querySelector('.option-mark');
          if (mark) {
            mark.hidden = !isCorrectOption && !(selected && !isCorrectOption);
            mark.textContent = isCorrectOption ? '✓ Jawaban benar' : (selected ? '✗ Jawabanmu salah' : '');
          }
        } else {
          const mark = label.querySelector('.option-mark');
          if (mark) { mark.hidden = true; mark.textContent = ''; }
        }
      });
    } else if (q.type === 'complex') {
      const rows = questionPanel.querySelectorAll('.statement');
      q.statements.forEach((statement, index) => {
        const row = rows[index];
        if (!row) return;
        const mark = row.querySelector('.statement-mark');
        if (showFeedback) {
          const options = answer && answer.type === 'complex' ? answer.values : [];
          const given = options.find((v) => v.statementId === statement.id);
          const userVal = given ? given.value : null;
          const correct = userVal === statement.correct;
          row.classList.toggle('is-correct', correct);
          row.classList.toggle('is-wrong', !correct);
          if (mark) {
            mark.hidden = false;
            mark.textContent = correct ? '✓ Benar' : `✗ Salah (seharusnya ${statement.correct ? 'Benar' : 'Salah'})`;
          }
        } else {
          row.classList.remove('is-correct', 'is-wrong');
          if (mark) { mark.hidden = true; mark.textContent = ''; }
        }
      });
    }

    const feedbackHost = questionPanel.querySelector('.feedback-host');
    if (feedbackHost) {
      clear(feedbackHost);
      if (showFeedback) {
        feedbackHost.append(buildFeedbackNode(q, status));
      } else if (session.mode === 'practice') {
        feedbackHost.append(el('p', { className: 'muted supporting', text: 'Tekan Periksa jawaban untuk melihat benar/salah dan pembahasan. Jawaban yang sudah diperiksa terkunci.' }));
      }
    }
    paintActionButtons();
  }

  function buildFeedbackNode(q, status) {
    const box = el('div', { className: 'feedback stack', attrs: { tabindex: '-1' } });
    const cls = status === 'correct' ? 'status-correct' : status === 'wrong' ? 'status-wrong' : 'status-unanswered';
    const label = status === 'correct' ? '✓ Benar' : status === 'wrong' ? '✗ Salah' : '— Tidak dijawab';
    const statusEl = el('p', { className: cls, text: label });
    box.append(statusEl);
    const exp = el('div', { className: 'explanation' });
    exp.append(el('h3', { text: 'Pembahasan' }));
    const steps = el('ol');
    for (const step of q.explanation.steps) steps.append(el('li', { text: String(step).replace(/^\s*Langkah\s*\d+\s*[:.]\s*/i, '') }));
    exp.append(steps);
    exp.append(el('p', { className: 'explanation-conclusion', text: q.explanation.conclusion }));
    exp.append(el('p', { className: 'muted supporting', text: `Jebakan umum: ${q.explanation.commonTrap}` }));
    box.append(exp);
    return box;
  }

  function renderQuestionPanel(focusHeading = false) {
    const q = currentQuestion();
    clear(questionPanel);
    if (!q) {
      questionPanel.append(el('p', { className: 'empty', text: 'Soal tidak tersedia.' }));
      return;
    }
    const checked = isChecked(q.id);
    const metaRow = el('div', { className: 'question-meta row' });
    const subtest = state.blueprint.subtests.find((s) => s.id === q.subtestId);
    metaRow.append(
      el('span', { className: 'badge', text: subtest ? subtest.title : q.subtestId }),
      el('span', { className: 'badge', text: DIFFICULTY_LABEL[q.difficulty] || q.difficulty }),
      el('span', { className: 'badge', text: TYPE_LABEL[q.type] || q.type })
    );
    const heading = el('h2', {
      className: 'question-heading',
      attrs: { tabindex: '-1' },
      text: session.mode === 'mock'
        ? `Soal ${questionNumberInBlock()} dari ${blockRange().end - blockRange().start + 1} — bagian ini`
        : `Soal ${session.questionIndex + 1} dari ${session.questionIds.length}`
    });
    questionPanel.append(metaRow, heading);
    if (q.passage) {
      const passage = el('section', { className: 'passage', attrs: { 'aria-label': 'Teks bacaan' } });
      passage.append(el('h3', { className: 'sr-only', text: 'Teks bacaan' }));
      passage.append(el('p', { text: q.passage }));
      questionPanel.append(passage);
    }
    const card = el('div', { className: 'question-card stack' });
    card.append(el('p', { className: 'question-prompt', text: q.prompt }));
    card.append(buildResponseWidget(q, checked));
    const feedbackHost = el('div', { className: 'feedback-host' });
    card.append(feedbackHost);
    questionPanel.append(card);
    paintQuestionVisuals();
    if (focusHeading) {
      try { heading.focus(); } catch (_) {}
    }
  }

  // -------------------------------------------------------------------------
  // Nav panel
  // -------------------------------------------------------------------------
  let navGridEl = null;
  let prevBtn = null;
  let nextBtn = null;
  let flagBtn = null;
  let checkBtn = null;
  let finishBlockBtn = null;
  let finishPracticeBtn = null;

  function buildNavPanel() {
    clear(navPanel);
    navPanel.append(el('h2', { className: 'card-title', text: 'Navigasi soal' }));
    navGridEl = el('div', { className: 'question-nav', attrs: { role: 'group', 'aria-label': 'Peta soal' } });
    navPanel.append(navGridEl);

    const navRow = el('div', { className: 'row' });
    prevBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Sebelumnya' });
    nextBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Berikutnya' });
    prevBtn.addEventListener('click', () => goRelative(-1));
    nextBtn.addEventListener('click', () => goRelative(1));
    navRow.append(prevBtn, nextBtn);
    navPanel.append(navRow);

    flagBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' } });
    flagBtn.addEventListener('click', toggleFlagCurrent);
    navPanel.append(flagBtn);

    if (session.mode === 'practice') {
      checkBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Periksa jawaban' });
      checkBtn.addEventListener('click', checkCurrentAnswer);
      navPanel.append(checkBtn);
      finishPracticeBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Selesaikan latihan' });
      finishPracticeBtn.addEventListener('click', finishPracticeFlow);
      navPanel.append(finishPracticeBtn);
    } else {
      finishBlockBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Selesaikan bagian' });
      finishBlockBtn.addEventListener('click', finishBlockFlow);
      navPanel.append(finishBlockBtn);
    }
    navPanel.append(el('p', { className: 'muted supporting', text: WALL_CLOCK_NOTE }));
    paintNav();
  }

  function paintNav() {
    if (!navGridEl) return;
    clear(navGridEl);
    const range = blockRange();
    const flagged = new Set(session.flaggedIds);
    session.questionIds.forEach((qid, index) => {
      const inBlock = session.mode !== 'mock' || (index >= range.start && index <= range.end);
      const answered = !!session.answers[qid];
      const isFlagged = flagged.has(qid);
      const isCurrent = index === session.questionIndex;
      const classes = ['q-tile'];
      if (isCurrent) classes.push('is-current');
      if (answered) classes.push('is-answered');
      if (isFlagged) classes.push('is-flagged');
      if (!inBlock) classes.push('is-locked');
      const marks = [];
      if (answered) marks.push('✓');
      if (isFlagged) marks.push('⚑');
      const label = `Soal ${index + 1}${answered ? ', sudah dijawab' : ', belum dijawab'}${isFlagged ? ', ditandai' : ''}${isCurrent ? ', soal aktif' : ''}${inBlock ? '' : ', terkunci'}`;
      const btn = el('button', {
        className: classes.join(' '),
        attrs: {
          type: 'button',
          'aria-label': label,
          'aria-current': isCurrent ? 'true' : undefined
        },
        text: `${index + 1}${marks.length ? ' ' + marks.join('') : ''}`
      });
      if (inBlock && !state.readOnly) {
        btn.addEventListener('click', () => goTo(index));
      } else {
        btn.disabled = true;
      }
      navGridEl.append(btn);
    });
    if (prevBtn) prevBtn.disabled = state.readOnly || session.questionIndex <= range.start;
    if (nextBtn) nextBtn.disabled = state.readOnly || session.questionIndex >= range.end;
    if (flagBtn) {
      const qid = session.questionIds[session.questionIndex];
      const isFlagged = flagged.has(qid);
      flagBtn.disabled = state.readOnly;
      flagBtn.textContent = isFlagged ? 'Hapus tanda ragu-ragu' : 'Tandai ragu-ragu';
      flagBtn.setAttribute('aria-pressed', isFlagged ? 'true' : 'false');
    }
    paintActionButtons();
  }

  function paintActionButtons() {
    if (!session) return;
    if (checkBtn) {
      const qid = session.questionIds[session.questionIndex];
      const checked = session.checkedIds.includes(qid);
      checkBtn.hidden = checked;
      checkBtn.disabled = state.readOnly || checked;
    }
    if (finishBlockBtn) finishBlockBtn.disabled = state.readOnly || state.finalizing;
    if (finishPracticeBtn) finishPracticeBtn.disabled = state.finalizing;
  }

  // -------------------------------------------------------------------------
  // Navigation and actions
  // -------------------------------------------------------------------------
  async function goTo(index) {
    if (state.readOnly || state.finalizing) return;
    flushNumericDraft();
    await reconcileNow();
    if (state.finalized || !session || session.status !== 'active') return;
    const range = blockRange();
    if (index < range.start || index > range.end) return;
    if (index === session.questionIndex) return;
    let next;
    try {
      next = exam.moveToQuestion(session, index, readLogicalNow());
    } catch (err) {
      announce(err && err.message ? err.message : 'Tidak dapat berpindah soal.');
      return;
    }
    persistSession(next);
    renderQuestionPanel(true);
    paintNav();
  }

  function goRelative(delta) {
    if (!session) return;
    const range = blockRange();
    const target = session.questionIndex + delta;
    if (target < range.start || target > range.end) return;
    goTo(target);
  }

  async function toggleFlagCurrent() {
    if (state.readOnly || !session) return;
    flushNumericDraft();
    await reconcileNow();
    if (state.finalized || !session || session.status !== 'active') return;
    const qid = session.questionIds[session.questionIndex];
    let next;
    try {
      next = exam.toggleFlag(session, qid, readLogicalNow());
    } catch (err) {
      announce(err && err.message ? err.message : 'Tidak dapat menandai soal.');
      return;
    }
    persistSession(next);
    paintNav();
  }

  async function checkCurrentAnswer() {
    if (state.readOnly || !session || session.mode !== 'practice') return;
    flushNumericDraft();
    await reconcileNow();
    if (state.finalized || !session) return;
    const q = currentQuestion();
    if (!q) return;
    if (session.checkedIds.includes(q.id)) return;
    const answer = session.answers[q.id];
    if (!answer) {
      announce('Pilih jawaban terlebih dahulu.');
      return;
    }
    if (q.type === 'complex') {
      if (answer.type !== 'complex' || answer.values.length < q.statements.length) {
        announce('Lengkapi semua pernyataan (Benar/Salah) sebelum memeriksa.');
        return;
      }
    }
    if (q.type === 'numeric') {
      if (answer.type !== 'numeric' || answer.value.trim() === '') {
        announce('Tulis jawaban terlebih dahulu.');
        return;
      }
    }
    let next;
    try {
      next = exam.markChecked(session, q.id);
    } catch (err) {
      announce(err && err.message ? err.message : 'Tidak dapat memeriksa jawaban.');
      return;
    }
    persistSession(next);
    renderQuestionPanel(false);
    paintNav();
    const feedback = questionPanel.querySelector('.feedback');
    if (feedback) {
      try { feedback.focus(); } catch (_) {}
    }
  }

  async function finishPracticeFlow() {
    if (!session || session.mode !== 'practice' || state.finalizing) return;
    flushNumericDraft();
    await reconcileNow();
    if (state.finalized || !session) return;
    const unanswered = [];
    const unchecked = [];
    for (const qid of session.questionIds) {
      const q = state.questionsById.get(qid);
      const answer = session.answers[qid];
      let isUnanswered = !answer;
      if (answer) {
        if (q.type === 'complex') isUnanswered = answer.type !== 'complex' || answer.values.length < q.statements.length;
        else if (q.type === 'numeric') isUnanswered = answer.type !== 'numeric' || answer.value.trim() === '';
      }
      if (isUnanswered) unanswered.push(qid);
      if (!session.checkedIds.includes(qid)) unchecked.push(qid);
    }
    const opener = document.activeElement;
    const { dialog, panel } = buildDialog('Selesaikan latihan?');
    const close = openNativeDialog(dialog, opener);
    const needsConfirm = unanswered.length > 0 || unchecked.length > 0;
    if (needsConfirm) {
      panel.append(el('p', { text: `Masih ada ${unchecked.length} soal belum diperiksa dan ${unanswered.length} soal belum dijawab. Soal yang belum dijawab dihitung tidak dijawab.` }));
    } else {
      panel.append(el('p', { text: 'Semua soal sudah diperiksa dan dijawab. Hasil akan disimpan ke riwayat.' }));
    }
    const errBox = el('div', { className: 'banner banner-error', hidden: true });
    panel.append(errBox);
    const row = el('div', { className: 'row' });
    const confirmBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Selesaikan' });
    const backBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Kembali' });
    backBtn.addEventListener('click', close);
    confirmBtn.addEventListener('click', async () => {
      confirmBtn.disabled = true;
      try {
        await finalizeCurrent();
        close();
      } catch (err) {
        confirmBtn.disabled = false;
        errBox.hidden = false;
        errBox.textContent = err && err.message ? err.message : 'Gagal menyelesaikan latihan.';
      }
    });
    row.append(confirmBtn, backBtn);
    panel.append(row);
  }

  function finishBlockCounts() {
    const range = blockRange();
    const flagged = new Set(session.flaggedIds);
    let unanswered = 0;
    let flaggedCount = 0;
    for (let i = range.start; i <= range.end; i++) {
      const qid = session.questionIds[i];
      if (!session.answers[qid]) unanswered++;
      if (flagged.has(qid)) flaggedCount++;
    }
    return { unanswered, flaggedCount, total: range.end - range.start + 1 };
  }

  async function finishBlockFlow() {
    if (!session || session.mode !== 'mock' || state.readOnly || state.finalizing) return;
    flushNumericDraft();
    await reconcileNow();
    if (state.finalized || !session || session.status !== 'active') return;
    const counts = finishBlockCounts();
    const opener = document.activeElement;
    const { dialog, panel } = buildDialog('Selesaikan bagian ini?');
    const close = openNativeDialog(dialog, opener);
    panel.append(
      el('p', { text: `Bagian ${session.blockIndex + 1} dari ${state.blueprint.blocks.length}: ${counts.unanswered} soal belum dijawab dan ${counts.flaggedCount} soal ditandai ragu-ragu dari ${counts.total} soal.` }),
      el('p', { className: 'supporting', text: 'Sisa waktu bagian ini akan hangus. Bagian berikutnya dimulai saat kamu menekan Selesaikan bagian.' })
    );
    const errBox = el('div', { className: 'banner banner-error', hidden: true });
    panel.append(errBox);
    const row = el('div', { className: 'row' });
    const confirmBtn = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Selesaikan bagian' });
    const backBtn = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Kembali' });
    backBtn.addEventListener('click', close);
    confirmBtn.addEventListener('click', async () => {
      confirmBtn.disabled = true;
      try {
        const now = readLogicalNow();
        let next = exam.finishBlock(session, state.blueprint, now);
        close();
        if (next.status === 'completed') {
          session = next;
          state.session = next;
          stopTimer();
          await finalizeCurrent();
          return;
        }
        persistSession(next);
        announce(`Bagian ${next.blockIndex + 1} dimulai.`);
        renderAll();
        startTimer();
      } catch (err) {
        confirmBtn.disabled = false;
        errBox.hidden = false;
        errBox.textContent = err && err.message ? err.message : 'Gagal menyelesaikan bagian.';
      }
    });
    row.append(confirmBtn, backBtn);
    panel.append(row);
  }

  // -------------------------------------------------------------------------
  // Claim flow
  // -------------------------------------------------------------------------
  async function claimFlow(opener) {
    const { dialog, panel } = buildDialog('Ambil alih sesi?');
    const close = openNativeDialog(dialog, opener);
    panel.append(
      el('p', { text: 'Tab lain yang sedang membuka sesi ini akan kehilangan kemampuan menyimpan. Waktu tidak bertambah: tenggat yang tersimpan tetap dipakai.' })
    );
    const errBox = el('div', { className: 'banner banner-error', hidden: true });
    panel.append(errBox);
    const row = el('div', { className: 'row' });
    const confirm = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Ambil alih' });
    const cancel = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Batal' });
    cancel.addEventListener('click', close);
    confirm.addEventListener('click', async () => {
      confirm.disabled = true;
      try {
        const latest = await storage.readProgressSnapshot();
        if (!latest.session || latest.session.id !== state.attemptId) throw new Error('Sesi tidak ditemukan.');
        const claimed = await storage.claimSession(state.attemptId, state.tabId, latest.session.revision);
        session = claimed;
        state.session = claimed;
        state.readOnly = false;
        state.unclaimed = false;
        const banner = bannerBox.querySelector('.readonly-banner');
        if (banner) banner.remove();
        close();
        announce('Sesi diambil alih. Kamu dapat mengubah jawaban lagi.');
        renderAll();
        startTimer();
      } catch (err) {
        confirm.disabled = false;
        errBox.hidden = false;
        errBox.textContent = err && err.message ? err.message : 'Gagal mengambil alih sesi.';
      }
    });
    row.append(confirm, cancel);
    panel.append(row);
  }

  // -------------------------------------------------------------------------
  // Full in-view render
  // -------------------------------------------------------------------------
  function renderAll() {
    if (!session) return;
    const isMock = session.mode === 'mock';
    h1.textContent = isMock ? 'Tryout' : 'Latihan';
    const subtest = state.blueprint.subtests.find((s) => s.id === (currentQuestion() || {}).subtestId);
    if (isMock) {
      const block = state.blueprint.blocks[session.blockIndex];
      subtitle.textContent = `Bagian ${session.blockIndex + 1} dari ${state.blueprint.blocks.length}: ${subtest ? subtest.title : ''} — ${block ? block.id : ''}`;
    } else {
      subtitle.textContent = `${state.blueprint.title} — sesi latihan tanpa hitungan waktu`;
    }
    paintTimer();
    paintSaveIndicator();
    paintIntegrity();
    if (state.readOnly) showReadOnlyBanner();
    renderQuestionPanel(false);
    buildNavPanel();
    paintNav();
  }

  // -------------------------------------------------------------------------
  // Load data
  // -------------------------------------------------------------------------
  async function loadAll() {
    let snapshot;
    try {
      snapshot = await storage.readProgressSnapshot();
    } catch (err) {
      renderFatal('Penyimpanan tidak dapat dibaca.', err);
      return false;
    }
    const active = snapshot.session;
    if (!active || active.id !== state.attemptId) {
      renderMissing();
      return false;
    }
    state.session = active;
    session = active;
    let blueprint;
    let questionsById;
    try {
      blueprint = await content.loadBlueprint(active.examKey, active.contentVersion);
      questionsById = new Map();
      for (const packId of active.packIds) {
        const pack = await content.loadQuestionPack(blueprint, packId);
        for (const q of pack.questions) questionsById.set(q.id, q);
      }
      if (active.questionIds.some((qid) => !questionsById.has(qid))) throw new Error('missing');
    } catch (err) {
      renderUnavailable(active, err);
      return false;
    }
    state.blueprint = blueprint;
    state.questionsById = questionsById;
    state.logicalNow = Math.max(Date.now(), active.lastSeenAt || 0);
    state.previousMono = performance.now();
    state.readOnly = active.ownerTabId === null || active.ownerTabId !== state.tabId;
    state.unclaimed = active.ownerTabId === null;
    state.otherOwner = active.ownerTabId !== null && active.ownerTabId !== state.tabId;
    if (active.mode === 'mock' && active.status === 'active' && !state.readOnly) {
      // Reconcile expired blocks against the stored schedule before first paint.
      // Read-only tabs only display; main's reconcileActiveSession handles expiry.
      const now = readLogicalNow();
      const beforeBlock = session.blockIndex;
      const next = exam.advanceExpiredBlocks(session, blueprint, now);
      if (next !== session) {
        session = next;
        state.session = next;
        if (session.status === 'completed') {
          await finalizeCurrent();
          return true;
        }
        if (session.blockIndex !== beforeBlock) persistSession(session);
      }
    }
    return true;
  }

  function renderMissing() {
    clear(root);
    const box = el('div', { className: 'view stack' });
    box.append(el('h1', { className: 'page-title', text: 'Sesi tidak ditemukan' }));
    box.append(el('p', { text: 'Sesi ini sudah selesai, dibuang, atau tidak ada di perangkat ini.' }));
    box.append(el('a', { className: 'btn btn-primary', attrs: { href: '#/progress' }, text: 'Buka Progres' }));
    box.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/' }, text: 'Beranda' }));
    root.append(box);
  }

  function renderFatal(message, err) {
    clear(root);
    const box = el('div', { className: 'view stack' });
    box.append(el('h1', { className: 'page-title', text: 'Terjadi kesalahan' }));
    box.append(el('p', { className: 'banner banner-error', text: `${message} ${err && err.message ? err.message : ''}` }));
    const retry = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Coba lagi' });
    retry.addEventListener('click', () => ctx.requestRefresh && ctx.requestRefresh());
    box.append(retry);
    box.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/' }, text: 'Beranda' }));
    root.append(box);
  }

  function renderUnavailable(active, err) {
    state.unavailable = true;
    clear(root);
    const box = el('div', { className: 'view stack' });
    box.append(el('h1', { className: 'page-title', text: active.mode === 'mock' ? 'Tryout' : 'Latihan' }));
    box.append(el('p', { className: 'banner banner-warn', text: UNAVAILABLE_TEXT }));
    box.append(el('p', { className: 'supporting', text: err && err.code === 'offline' ? OFFLINE_TEXT : 'Konten versi ini tidak dapat dimuat. Sesi disimpan apa adanya tanpa tenggat baru atau hasil buatan.' }));
    const info = el('div', { className: 'card stack' });
    info.append(el('p', { text: `Mode: ${active.mode === 'mock' ? 'Tryout' : 'Latihan'}` }));
    info.append(el('p', { text: `Konten: ${active.examKey} versi ${active.contentVersion}` }));
    info.append(el('p', { text: `Jumlah soal: ${active.questionIds.length}` }));
    info.append(el('p', { text: `Dimulai: ${new Date(active.startedAt).toLocaleString('id-ID')}` }));
    box.append(info);
    const row = el('div', { className: 'row' });
    const retry = el('button', { className: 'btn btn-primary', attrs: { type: 'button' }, text: 'Coba muat lagi' });
    retry.addEventListener('click', () => ctx.requestRefresh && ctx.requestRefresh());
    row.append(retry);
    if (active.ownerTabId === null || active.ownerTabId === state.tabId) {
      const discard = el('button', { className: 'btn btn-danger', attrs: { type: 'button' }, text: 'Buang sesi ini' });
      discard.addEventListener('click', () => discardWithConfirm(ctx, active));
      row.append(discard);
    }
    if (ctx && typeof ctx.openTransfer === 'function') {
      const backup = el('button', { className: 'btn btn-secondary', attrs: { type: 'button' }, text: 'Buka Pengaturan → Pindahkan progres' });
      backup.addEventListener('click', () => ctx.openTransfer());
      row.append(backup);
    }
    box.append(row);
    box.append(el('a', { className: 'btn btn-secondary', attrs: { href: '#/' }, text: 'Beranda' }));
    root.append(box);
  }

  // -------------------------------------------------------------------------
  // Lifecycle listeners
  // -------------------------------------------------------------------------
  const onVisibility = () => {
    if (state.destroyed) return;
    if (document.visibilityState === 'hidden') {
      stopTimer();
      if (session && !state.readOnly && session.status === 'active' && !state.finalized) {
        flushNumericDraft();
        const now = readLogicalNow();
        let next = session;
        try {
          next = exam.recordVisibleTime(next, now);
        } catch (_) {}
        if (next !== session) persistSession(next);
        else persistSession({ ...session, lastSeenAt: now });
      }
    } else {
      if (session && session.status === 'active' && !state.finalized) {
        readLogicalNow();
        reconcileNow().then(() => {
          if (session && session.status === 'active') {
            renderAll();
            startTimer();
          }
        });
      }
    }
  };

  const onFocus = () => {
    if (state.destroyed || state.finalized || !session) return;
    readLogicalNow();
    reconcileNow().then(() => {
      if (!state.destroyed && !state.finalized && session && session.status === 'active') {
        paintTimer();
        if (session.mode === 'mock' && !state.readOnly) startTimer();
      }
    });
  };

  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('focus', onFocus);

  // ---- Integrity listeners (mock sessions only) -----------------------------
  const activeMock = () => !!(session && session.mode === 'mock' && session.status === 'active' && !state.readOnly && !state.finalized && !state.destroyed);

  fullscreenBtn.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (activeMock()) {
        state.fullscreenEngaged = true;
        await document.documentElement.requestFullscreen();
      }
    } catch (_) {
      state.fullscreenEngaged = false;
    }
    paintIntegrity();
  });

  const onIntegrityVisibility = () => {
    if (document.visibilityState === 'hidden' && activeMock()) {
      // If fullscreen was requested, leaving the tab also leaves fullscreen; count one
      // violation, not two for the same switch.
      state.allowFullscreenExit = !!document.fullscreenElement;
      recordIntegrity('tab-hidden');
    }
  };
  document.addEventListener('visibilitychange', onIntegrityVisibility);

  const onFullscreenChange = () => {
    if (!document.fullscreenElement) {
      if (state.allowFullscreenExit || document.visibilityState === 'hidden') {
        // Tab switch already handles one violation; do not double-count.
        state.allowFullscreenExit = false;
      } else if (state.fullscreenEngaged && activeMock()) {
        recordIntegrity('fullscreen-exit');
      }
      state.fullscreenEngaged = false;
    }
    paintIntegrity();
  };
  document.addEventListener('fullscreenchange', onFullscreenChange);

  const onIntegrityBlur = () => {
    if (activeMock() && document.visibilityState === 'visible' && !document.querySelector('dialog[open]')) {
      if (!document.hasFocus || !document.hasFocus()) recordIntegrity('window-blur');
    }
  };
  window.addEventListener('blur', onIntegrityBlur);

  const onCopyCut = (event) => {
    if (!activeMock()) return;
    const target = event.target && event.target.closest ? event.target.closest('input, textarea') : null;
    const tag = target ? target.tagName : '';
    const selection = typeof window.getSelection === 'function' ? window.getSelection().toString() : '';
    if (event.type === 'cut') {
      event.preventDefault();
      if (tag === 'INPUT' || tag === 'TEXTAREA') return; // allow editing own numeric answer
      if (selection.trim().length > 0) recordIntegrity('cut');
      return;
    }
    if (selection.trim().length > 0 && !(tag === 'INPUT' || tag === 'TEXTAREA')) {
      event.preventDefault();
      recordIntegrity('copy');
    }
  };
  document.addEventListener('copy', onCopyCut);
  document.addEventListener('cut', onCopyCut);

  const onPaste = (event) => {
    if (!activeMock()) return;
    const target = event.target && event.target.closest ? event.target.closest('input, textarea') : null;
    const tag = target ? target.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      event.preventDefault();
      recordIntegrity('paste');
    }
  };
  document.addEventListener('paste', onPaste);

  const onContextMenu = (event) => {
    if (!activeMock()) return;
    event.preventDefault();
    recordIntegrity('context-menu');
  };
  document.addEventListener('contextmenu', onContextMenu);

  const onKeydown = (event) => {
    if (!activeMock()) return;
    const key = String(event.key || '').toLowerCase();
    const mod = event.ctrlKey || event.metaKey;
    if (event.key === 'F12' || (mod && event.shiftKey && (key === 'j' || key === 'c' || key === 'i'))) {
      event.preventDefault();
      recordIntegrity('devtools-key');
      return;
    }
    if (mod && (key === 'u' || key === 's')) {
      event.preventDefault();
      recordIntegrity('devtools-key');
      return;
    }
    if (event.key === 'PrintScreen') recordIntegrity('print');
  };
  document.addEventListener('keydown', onKeydown);

  const onBeforePrint = () => {
    if (activeMock()) recordIntegrity('print');
  };
  window.addEventListener('beforeprint', onBeforePrint);

  function destroy() {
    state.destroyed = true;
    stopTimer();
    if (state.numericTimer !== null) {
      clearTimeout(state.numericTimer);
      state.numericTimer = null;
    }
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onIntegrityVisibility);
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    window.removeEventListener('blur', onIntegrityBlur);
    document.removeEventListener('copy', onCopyCut);
    document.removeEventListener('cut', onCopyCut);
    document.removeEventListener('paste', onPaste);
    document.removeEventListener('contextmenu', onContextMenu);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('beforeprint', onBeforePrint);
    try {
      root.dispatchEvent(new CustomEvent('collage-view-destroy'));
    } catch (_) {}
  }

  // -------------------------------------------------------------------------
  // Boot
  // -------------------------------------------------------------------------
  clear(root);
  root.append(wrap);
  renderBoot();
  const ok = await loadAll();
  if (state.destroyed) return { destroy };
  if (!ok) return { destroy };
  if (state.finalized) return { destroy };
  renderAll();
  if (!state.readOnly) startTimer();
  return { destroy };
}

function renderBoot() {
  // Placeholder while content loads; caller replaces root on completion.
}
