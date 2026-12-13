import { loadQuestions, QUESTION_MANIFEST } from "../data/questions.js";
import { TRACKS } from "../data/tracks.js";
import { store } from "../store.js";
import { estimateUtbkIrt, scoreSkdPassing, computeNationalPercentile } from "../engine/bloodBridge.js";
import { scheduleMathRender } from "../engine/katex.js";

const UTBK_BLOCKS = [
  { subtest: "Penalaran Umum", seconds: 30 * 60 },
  { subtest: "Pengetahuan dan Pemahaman Umum", seconds: 15 * 60 },
  { subtest: "Pemahaman Bacaan dan Menulis", seconds: 25 * 60 },
  { subtest: "Pengetahuan Kuantitatif", seconds: 20 * 60 },
  { subtest: "Literasi Bahasa Indonesia", seconds: 42.5 * 60 },
  { subtest: "Literasi Bahasa Inggris", seconds: 20 * 60 },
  { subtest: "Penalaran Matematika", seconds: 42.5 * 60 }
];

const SKD_BLOCKS = [
  { subtest: "TWK", seconds: 30 * 60 },
  { subtest: "TIU", seconds: 30 * 60 },
  { subtest: "TKP", seconds: 40 * 60 }
];
// Deterministic per-package shuffle: same package always yields the same order.
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = (seed * 2654435761) >>> 0;
  for (let i = a.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const session = {
  active: false,
  finished: false,
  mode: "study", // study | exam | full
  filterTrack: "focus",
  filterSubtest: "All",
  items: [],
  currentIndex: 0,
  answers: {},
  checked: new Set(),
  flagged: new Set(),
  scratchpad: "",
  secondsLeft: 0,
  totalSeconds: 0,
  timerHandle: null,
  lastXpEarned: 0,
  loading: false,
  blocks: [], // [{subtest, start, end, seconds, label}]
  blockIndex: 0,
  blockSecondsLeft: 0,
  deadlineAt: 0,
  blockDeadlineAt: 0,
  fullLabel: ""
};

let loadToken = 0;
let resultsFilter = "all"; // all | wrong | flagged

function clearTimer() {
  if (session.timerHandle) {
    clearInterval(session.timerHandle);
    session.timerHandle = null;
  }
}
function fmt(sec) {
  const safe = Math.max(0, Math.round(sec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return h > 0
    ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
export function cleanupPracticeTimer() {
  clearTimer();
}

export function presetPracticeFilter(track, subtest) {
  if (track) session.filterTrack = track;
  session.filterSubtest = subtest || "All";
}

// Drilling Harian: 10 mixed questions from the focus track, seeded by date so
// everyone gets the same set all day.
export async function startDailyDrill(container, ctx) {
  const target = store.state.focusTrack;
  const all = await loadQuestions(target);
  if (!all.length) return;
  const today = new Date().toISOString().slice(0, 10);
  const seed = Number(today.replace(/-/g, "")) + target.length;
  const order = seededShuffle(all, seed);
  // Round-robin across subtests so the 10 are mixed, not all from one subtest.
  const bySub = new Map();
  order.forEach((q) => {
    if (!bySub.has(q.subtest)) bySub.set(q.subtest, []);
    bySub.get(q.subtest).push(q);
  });
  const buckets = [...bySub.values()];
  const picked = [];
  for (let i = 0; picked.length < Math.min(10, all.length); i += 1) {
    for (const b of buckets) {
      if (picked.length >= 10) break;
      if (b[i]) picked.push(b[i]);
    }
  }
  session.mode = "study";
  startSession(picked, { mode: "study", blocks: [], label: "Drilling Harian" }, container, ctx);
}

export function renderPracticeView(container, ctx) {
  if (!session.active) {
    if (ctx.pendingDailyDrill) {
      ctx.pendingDailyDrill = false;
      startDailyDrill(container, ctx);
      return;
    }
    renderLobby(container, ctx);
    return;
  }
  if (session.finished) {
    renderResults(container, ctx);
    return;
  }
  if ((session.mode === "exam" || session.mode === "full") && !session.timerHandle) {
    session.timerHandle = setInterval(() => tickTimer(container, ctx), 500);
    tickTimer(container, ctx);
  }
  renderActiveQuestion(container, ctx);
}

function currentTrackForLoad() {
  const target = session.filterTrack === "focus" ? store.state.focusTrack : session.filterTrack;
  return target;
}

function getBlockForIndex(index) {
  if (!session.blocks.length) return null;
  return session.blocks.find((b) => index >= b.start && index < b.end) || null;
}

function isInActiveBlock(index) {
  if (session.mode !== "full" || !session.blocks.length) return true;
  const block = session.blocks[session.blockIndex];
  return block ? index >= block.start && index < block.end : true;
}

/* ---------------- question helpers ---------------- */

function normalizeShort(s) {
  return String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/^rp\.?\s*/i, "")
    .replace(/[_\s]/g, "")
    .replace(/,/g, ".");
}

function isAnswered(q, ans) {
  if (q.type === "complex") {
    return Array.isArray(ans) && q.statements.every((_, i) => typeof ans[i] === "boolean");
  }
  if (q.type === "short") return typeof ans === "string" && ans.trim() !== "";
  return ans !== undefined;
}

function gradeQuestion(q, ans) {
  if (!isAnswered(q, ans)) return { correct: false, partial: 0, total: q.type === "complex" ? q.statements.length : 1 };
  if (q.type === "complex") {
    let matched = 0;
    q.statements.forEach((st, i) => {
      if (ans[i] === st.answer) matched += 1;
    });
    return { correct: matched === q.statements.length, partial: matched, total: q.statements.length };
  }
  if (q.type === "short") {
    const a = normalizeShort(ans);
    const b = normalizeShort(q.shortAnswer);
    if (a === b) return { correct: true, partial: 1, total: 1 };
    const na = Number(a);
    const nb = Number(b);
    const numericMatch = Number.isFinite(na) && Number.isFinite(nb) && Math.abs(na - nb) < 1e-6;
    return { correct: numericMatch, partial: numericMatch ? 1 : 0, total: 1 };
  }
  return { correct: ans === q.correctIndex, partial: ans === q.correctIndex ? 1 : 0, total: 1 };
}

function formatAnswer(q, ans) {
  if (!isAnswered(q, ans)) return "Kosong";
  if (q.type === "complex") {
    return q.statements.map((_, i) => `P${i + 1}: ${ans[i] ? "Benar" : "Salah"}`).join(", ");
  }
  if (q.type === "short") return String(ans).trim();
  return `${String.fromCharCode(65 + ans)}) ${q.options[ans]}`;
}

function formatKey(q) {
  if (q.type === "complex") {
    return q.statements.map((st, i) => `P${i + 1}: ${st.answer ? "Benar" : "Salah"}`).join(", ");
  }
  if (q.type === "short") return q.shortAnswer;
  return `${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`;
}

function isRevealed(q, ans) {
  if (session.mode !== "study") return false;
  if (q.type === "single") return ans !== undefined;
  return session.checked.has(q.id);
}

/* ---------------- lobby ---------------- */

async function renderLobby(container, ctx) {
  clearTimer();
  if (session.mode === "full") session.mode = "study";
  const token = ++loadToken;
  const target = currentTrackForLoad();
  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">⚡ ARENA TRYOUT CBT • IRT & PASSING GRADE SKD 2026</div>
      <h1 class="hero-title">Simulasi Tryout CBT dengan Penilaian Real-Time</h1>
      <p class="hero-desc">Memuat bank soal ${target === "all" ? "semua jalur" : target.toUpperCase()}...</p>
    </section>
    <div class="empty-state">⏳ Mengambil paket soal JSON (lazy-loaded)...</div>
  `;

  let qs = [];
  try {
    qs = target === "all" ? await loadQuestions("all") : await loadQuestions(target);
  } catch {
    qs = [];
  }
  if (token !== loadToken || session.active || !container.isConnected) return;

  const focusObj = TRACKS.find((t) => t.id === store.state.focusTrack) || TRACKS[0];
  const subtests = ["All", ...new Set(qs.map((q) => q.subtest))];
  const subcats = [...new Set(qs.map((q) => q.subcategory).filter(Boolean))];
  if (session.filterSubtest.startsWith("cat:")) {
    const c = session.filterSubtest.slice(4);
    if (!subcats.includes(c)) session.filterSubtest = "All";
  } else if (!subtests.includes(session.filterSubtest)) session.filterSubtest = "All";
  const subPool = session.filterSubtest === "All" ? qs : session.filterSubtest.startsWith("cat:") ? qs.filter((q) => q.subcategory === session.filterSubtest.slice(4)) : qs.filter((q) => q.subtest === session.filterSubtest);
  const totalCount = QUESTION_MANIFEST.total;
  const typeCounts = subPool.reduce((acc, q) => {
    acc[q.type || "single"] = (acc[q.type || "single"] || 0) + 1;
    return acc;
  }, {});
  const estMinutes = Math.max(1, Math.round(subPool.reduce((a, q) => a + q.timeTargetSec, 0) / 60));

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">⚡ ARENA TRYOUT CBT • IRT & PASSING GRADE SKD 2026</div>
      <h1 class="hero-title">Simulasi Tryout CBT dengan Penilaian Real-Time</h1>
      <p class="hero-desc">
        Bank soal dimuat per jalur (JSON lazy-load) dengan dukungan soal <strong>Pilihan Ganda</strong>, <strong>Pilihan Majemuk Kompleks (tabel Benar/Salah)</strong>, dan <strong>Isian Singkat</strong> sesuai format UTBK 2026. Dilengkapi scratchpad, navigasi nomor, penanda ragu, estimasi IRT, dan passing grade SKD 2026.
      </p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px; margin-top:18px;">
        <div class="card" style="background:var(--bg-canvas);">
          <span class="nav-section-label" style="padding:0;">1. Mode Pengerjaan</span>
          <div style="display:flex; gap:8px;">
            <button class="pill ${session.mode === "study" ? "active" : ""}" data-mode="study">Latihan</button>
            <button class="pill ${session.mode === "exam" ? "active" : ""}" data-mode="exam">Tryout CBT</button>
          </div>
          <span style="font-size:12px; color:var(--text-muted);">${session.mode === "study" ? "Pembahasan & jebakan muncul setelah menjawab." : "Timer ketat + evaluasi penuh di akhir."}</span>
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <span class="nav-section-label" style="padding:0;">2. Paket Jalur</span>
          <select id="track-pool-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
            <option value="focus" ${session.filterTrack === "focus" ? "selected" : ""}>🎯 Fokus Saya (${focusObj.shortCode} • ${QUESTION_MANIFEST[focusObj.id] || 0} soal)</option>
            <option value="all" ${session.filterTrack === "all" ? "selected" : ""}>🌐 Campuran Semua (${totalCount} Soal)</option>
            ${TRACKS.map((t) => `<option value="${t.id}" ${session.filterTrack === t.id ? "selected" : ""}>${t.icon} ${t.shortCode} (${QUESTION_MANIFEST[t.id] || 0} soal)</option>`).join("")}
          </select>
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <span class="nav-section-label" style="padding:0;">3. Filter Subtes</span>
          <select id="subtest-pool-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
            ${subtests.map((s) => `<option value="${ctx.escapeHtml(s)}" ${session.filterSubtest === s ? "selected" : ""}>${s === "All" ? "Semua Subtes" : ctx.escapeHtml(s)}</option>`).join("")}
            ${subcats.length ? `<optgroup label="Sub-kategori">${subcats.map((c) => `<option value="cat:${ctx.escapeHtml(c)}" ${session.filterSubtest === "cat:" + c ? "selected" : ""}>↳ ${ctx.escapeHtml(c)}</option>`).join("")}</optgroup>` : ""}
          </select>
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <span class="nav-section-label" style="padding:0;">4. Jalur PG SKD 2026</span>
          <select id="skd-cat-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
            <option value="0" ${store.state.skdCategory === 0 ? "selected" : ""}>Umum (65/80/166)</option>
            <option value="1" ${store.state.skdCategory === 1 ? "selected" : ""}>Cumlaude/Diaspora (311, TIU≥85)</option>
            <option value="2" ${store.state.skdCategory === 2 ? "selected" : ""}>Disabilitas/Papua (286, TIU≥60)</option>
          </select>
        </div>
      </div>

      <div style="margin-top:20px; display:flex; align-items:center; flex-wrap:wrap; gap:12px;">
        <button class="btn btn-primary" id="start-cbt-btn" ${subPool.length === 0 ? "disabled" : ""}>
          Mulai Sesi (${subPool.length} Soal) →
        </button>
        <button class="btn btn-secondary" id="start-daily-drill">🔥 Drilling Harian (10 soal campur)</button>
        <span class="mono" style="font-size:12px; color:var(--text-muted);">
          Estimasi: ~${estMinutes} menit • PG ${typeCounts.single || 0} • Kompleks ${typeCounts.complex || 0} • Isian ${typeCounts.short || 0} • Shortcut: 1–5 jawab, N lanjut
        </span>
      </div>
    </section>

    <section class="card" style="margin-bottom:20px; border-color:var(--accent-cyan);">
      <div class="card-top">
        <div>
          <span class="tag tag-cyan">SIMULATOR PENUH • BLOCKING TIME</span>
          <h3 style="margin:6px 0 4px;">Simulasi Penuh UTBK 7 Subtes & SKD CAT BKN</h3>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">
            UTBK: 7 blok subtes berurutan dengan timer blok masing-masing (total 195 menit, bank tersedia ${QUESTION_MANIFEST.utbk} soal). SKD: simulasi CAT BKN 100 menit (bank tersedia ${QUESTION_MANIFEST.cpns} soal lintas TWK/TIU/TKP).
          </p>
        </div>
      </div>
      <div style="margin-top:14px;">
        <span class="nav-section-label" style="padding:0;">Paket Tryout SKD (1–20)</span>
        <select id="skd-package-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
          ${Array.from({ length: 20 }, (_, i) => `<option value="${i + 1}" ${(store.state.skdPackage || 1) === i + 1 ? "selected" : ""}>Paket ${i + 1}</option>`).join("")}
        </select>
        <p style="margin:8px 0 0; font-size:12px; color:var(--text-secondary);">Tiap paket mengacak urutan 110 soal SKD dengan seed berbeda — jawaban tidak bisa dihafal berdasarkan nomor.</p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
        <button class="btn btn-primary" id="start-full-utbk">🎓 Mulai UTBK 7 Subtes (195 menit)</button>
        <button class="btn btn-secondary" id="start-full-skd">🏛️ Mulai SKD CAT BKN (100 menit)</button>
      </div>
    </section>
    ${
      store.state.reviewQuestions.length > 0
        ? (() => {
            const due = store.getDueReviews();
            const total = store.state.reviewQuestions.length;
            const schedCount = total - due.length;
            return `
    <section class="card" style="margin-bottom:20px; border-color:var(--accent-coral);">
      <div class="card-top">
        <div>
          <span class="tag tag-coral">ULANG SOAL SALAH</span>
          <h3 style="margin:6px 0 4px;">${due.length > 0 ? `${due.length} soal salah siap diulang` : `${total} soal salah terjadwal`}</h3>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">Soal salah dijadwalkan ulang dengan pengulangan berjarak (1→3→7→14 hari). Benar 4x berurutan = hafal.${schedCount > 0 ? ` ${schedCount} soal menunggu giliran.` : ""}</p>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
        ${due.length > 0 ? `<button class="btn btn-primary" id="start-review">🔁 Ulangi ${due.length} soal salah hari ini</button>` : `<span class="tag tag-lime">✅ Semua selesai untuk hari ini</span>`}
        <button class="btn btn-secondary" id="clear-review">Bersihkan</button>
      </div>
    </section>`;
          })()
        : ""
    }

    ${
      store.state.quizHistory.length > 0
        ? `
      <h3 style="margin-bottom:12px;">Riwayat Tryout Terakhir</h3>
      <div class="card-grid">
        ${store.state.quizHistory.slice(0, 6).map((h) => `
          <div class="card">
            <div class="card-top">
              <span class="tag ${h.mode === "full" ? "tag-violet" : h.mode === "exam" ? "tag-amber" : "tag-cyan"}">${String(h.mode).toUpperCase()}</span>
              <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${new Date(h.date).toLocaleDateString("id-ID")}</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:baseline;">
              <strong style="font-size:24px; font-family:var(--font-display);">${h.accuracy}%</strong>
              <span class="mono" style="font-size:12.5px; color:var(--text-secondary);">${h.score}/${h.total} benar</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${h.accuracy}%;"></div></div>
            <span style="font-size:12px; color:var(--text-muted);">${h.summaryLabel || h.track}</span>
          </div>`).join("")}
      </div>`
        : ""
    }
  `;

  container.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => { session.mode = btn.dataset.mode; renderLobby(container, ctx); });
  });
  container.querySelector("#track-pool-select")?.addEventListener("change", (e) => {
    session.filterTrack = e.target.value; session.filterSubtest = "All"; renderLobby(container, ctx);
  });
  container.querySelector("#subtest-pool-select")?.addEventListener("change", (e) => {
    session.filterSubtest = e.target.value; renderLobby(container, ctx);
  });
  container.querySelector("#skd-cat-select")?.addEventListener("change", (e) => {
    store.setSkdCategory(e.target.value);
  });
  container.querySelector("#skd-package-select")?.addEventListener("change", (e) => {
    store.setSkdPackage(e.target.value);
  });
  container.querySelector("#start-cbt-btn")?.addEventListener("click", () => {
  container.querySelector("#start-daily-drill")?.addEventListener("click", () => startDailyDrill(container, ctx));
    if (!subPool.length) return;
    const items = [...subPool];
    startSession(items, { mode: session.mode, blocks: [], label: "" }, container, ctx);
  });
  container.querySelector("#start-full-utbk")?.addEventListener("click", async () => {
    const all = await loadQuestions("utbk");
    if (!all.length) return;
    const items = [];
    const blocks = [];
    for (const def of UTBK_BLOCKS) {
      const sub = def.subtest;
      const matches = all.filter((q) => q.subtest === sub);
      if (!matches.length) continue;
      const start = items.length;
      items.push(...matches);
      blocks.push({ subtest: sub, start, end: items.length, seconds: def.seconds, label: `Blok ${blocks.length + 1}/${UTBK_BLOCKS.length}: ${sub}` });
    }
    if (!items.length) return;
    session.mode = "full";
    startSession(items, { mode: "full", blocks, label: "Simulasi Penuh UTBK 7 Subtes" }, container, ctx);
  });
  container.querySelector("#start-full-skd")?.addEventListener("click", async () => {
    const all = await loadQuestions("cpns");
    if (!all.length) return;
    const items = [];
    const blocks = [];
    const order = ["TWK", "TIU", "TKP"];
    const pkg = Math.min(20, Math.max(1, Number(store.state.skdPackage) || 1));
    const seed = 1000 + pkg;
    for (const def of SKD_BLOCKS) {
      const matches = all.filter((q) => q.subtest === def.subtest);
      if (!matches.length) continue;
      const ordered = seededShuffle(matches, seed + SKD_BLOCKS.indexOf(def));
      const start = items.length;
      items.push(...ordered);
      blocks.push({ subtest: def.subtest, start, end: items.length, seconds: def.seconds, label: `Subtes ${order.indexOf(def.subtest) + 1}/3: ${def.subtest} • Paket ${pkg}` });
    }
    if (!items.length) return;
    session.mode = "full";
    startSession(items, { mode: "full", blocks, label: `Simulasi Penuh SKD CAT BKN • Paket ${pkg}` }, container, ctx);
  });
  container.querySelector("#start-review")?.addEventListener("click", () => {
    const items = store.getDueReviews();
    if (!items.length) return;
    session.mode = "study";
    startSession(items, { mode: "study", blocks: [], label: "Ulangi soal salah" }, container, ctx);
  });
  container.querySelector("#clear-review")?.addEventListener("click", () => {
    store.clearReview();
    renderLobby(container, ctx);
  });
}

/* ---------------- session lifecycle ---------------- */

function startSession(items, opts, container, ctx) {
  clearTimer();
  session.active = true;
  session.finished = false;
  session.mode = opts.mode;
  session.items = items;
  session.currentIndex = 0;
  session.answers = {};
  session.checked = new Set();
  session.flagged = new Set();
  session.scratchpad = "";
  session.blocks = opts.blocks || [];
  session.blockIndex = 0;
  session.fullLabel = opts.label || "";
  session.lastMeta = null;
  resultsFilter = "all";

  if (opts.blocks && opts.blocks.length) {
    session.totalSeconds = opts.blocks.reduce((a, b) => a + b.seconds, 0);
    session.secondsLeft = session.totalSeconds;
    session.deadlineAt = Date.now() + session.totalSeconds * 1000;
    session.blockDeadlineAt = Date.now() + session.blocks[0].seconds * 1000;
    session.blockSecondsLeft = session.blocks[0].seconds;
    session.currentIndex = session.blocks[0].start;
  } else if (opts.mode === "exam") {
    session.totalSeconds = items.reduce((a, q) => a + q.timeTargetSec, 0);
    session.secondsLeft = session.totalSeconds;
    session.deadlineAt = Date.now() + session.totalSeconds * 1000;
    session.blockDeadlineAt = 0;
    session.blockSecondsLeft = 0;
  } else {
    session.totalSeconds = 0;
    session.secondsLeft = 0;
    session.deadlineAt = 0;
    session.blockDeadlineAt = 0;
    session.blockSecondsLeft = 0;
  }

  if (opts.mode === "exam" || opts.mode === "full") {
    session.timerHandle = setInterval(() => tickTimer(container, ctx), 500);
  }
  renderActiveQuestion(container, ctx);
}

function tickTimer(container, ctx) {
  if (!session.active || session.finished) return;
  const now = Date.now();
  if (session.deadlineAt) {
    session.secondsLeft = Math.max(0, Math.ceil((session.deadlineAt - now) / 1000));
  }
  if (session.mode === "full" && session.blocks.length) {
    session.blockSecondsLeft = Math.max(0, Math.ceil((session.blockDeadlineAt - now) / 1000));
    if (session.blockSecondsLeft <= 0) {
      advanceBlock(container, ctx);
      return;
    }
  }
  const totalEl = document.getElementById("cbt-timer-display");
  if (totalEl) totalEl.textContent = fmt(session.secondsLeft);
  const blockEl = document.getElementById("cbt-block-timer");
  if (blockEl) blockEl.textContent = fmt(session.blockSecondsLeft);
  if (session.secondsLeft <= 0) finishSession(container, ctx);
}

function advanceBlock(container, ctx, manual = false) {
  if (session.mode !== "full") return;
  if (session.blockIndex >= session.blocks.length - 1) {
    finishSession(container, ctx);
    return;
  }
  if (manual) {
    const unanswered = session.blocks[session.blockIndex];
    const left = [];
    for (let i = unanswered.start; i < unanswered.end; i++) {
      const q = session.items[i];
      if (!isAnswered(q, session.answers[q.id])) left.push(i);
    }
    if (left.length && !confirm(`Masih ada ${left.length} soal belum terjawab di blok ini. Lanjut ke blok berikutnya?`)) return;
  }
  session.blockIndex += 1;
  const block = session.blocks[session.blockIndex];
  session.currentIndex = block.start;
  session.blockDeadlineAt = Date.now() + block.seconds * 1000;
  session.blockSecondsLeft = block.seconds;
  renderActiveQuestion(container, ctx);
}

function finishSession(container, ctx) {
  clearTimer();
  session.finished = true;

  let correct = 0, easyC = 0, medC = 0, hardC = 0, maxW = 0;
  let twkRaw = 0, twkMax = 0, tiuRaw = 0, tiuMax = 0, tkpRaw = 0, tkpMax = 0;
  const correctIds = [], missedSubtests = [], missedIds = [];

  session.items.forEach((q) => {
    const w = q.difficulty === "Advanced" ? 3 : q.difficulty === "Standard" ? 2 : 1;
    maxW += w;
    const picked = session.answers[q.id];
    const graded = gradeQuestion(q, picked);
    if (graded.correct) {
      correct += 1; correctIds.push(q.id);
      if (w === 1) easyC++; else if (w === 2) medC++; else hardC++;
    } else {
      missedSubtests.push(q.subtest);
      missedIds.push(q.id);
    }

    if (q.subtest.includes("TWK")) { twkMax += 5; if (graded.correct) twkRaw += 5; }
    if (q.subtest.includes("TIU")) { tiuMax += 5; if (graded.correct) tiuRaw += 5; }
    if (q.subtest.includes("TKP")) {
      tkpMax += 5;
      if (q.type === "single" && picked !== undefined) {
        tkpRaw += q.tkpScores ? (q.tkpScores[picked] || 1) : (graded.correct ? 5 : 2);
      }
    }
  });
  if (session.label && session.label.includes("soal salah")) {
    session.items.forEach((q) => store.gradeReview(q.id, gradeQuestion(q, session.answers[q.id]).correct));
  }

  const hasFullSkdMix = twkMax > 0 && tiuMax > 0 && tkpMax > 0;
  const skdProj = hasFullSkdMix
    ? scoreSkdPassing(
        Math.round((twkRaw / twkMax) * 150),
        Math.round((tiuRaw / tiuMax) * 175),
        Math.round((tkpRaw / tkpMax) * 225),
        store.state.skdCategory
      )
    : null;

  const accuracy = session.items.length ? Math.round((correct / session.items.length) * 100) : 0;
  const irtScore = estimateUtbkIrt(easyC, medC, hardC, Math.max(1, maxW));
  const elapsed = session.totalSeconds > 0 ? Math.max(10, session.totalSeconds - session.secondsLeft) : Math.max(10, session.items.reduce((a, q) => a + q.timeTargetSec, 0));
  const avgSec = Math.round(elapsed / Math.max(1, session.items.length));
  const percentile = computeNationalPercentile(accuracy, Math.max(1, avgSec), store.state.streakDays);

  const activeTrack = session.mode === "full"
    ? (session.items[0]?.track || store.state.focusTrack)
    : (session.filterTrack === "focus" ? store.state.focusTrack : session.filterTrack);
  const summaryLabel = activeTrack === "utbk" || session.items.some((q) => q.track === "utbk" && session.mode === "full")
    ? `Est. IRT: ${irtScore} • Persentil ${percentile}%`
    : skdProj
      ? `Proyeksi SKD: ${skdProj.total}/550 (${skdProj.passedAll ? "LOLOS PG" : "BELUM PG"})`
      : `Persentil Nasional: Top ${100 - percentile}%`;

  session.lastMeta = { accuracy, correct, irtScore, percentile, skdProj, activeTrack };
  session.lastXpEarned = store.recordQuizResult({
    track: activeTrack.toUpperCase(),
    mode: session.mode,
    score: correct,
    total: session.items.length,
    accuracy,
    correctIds,
    missedSubtests,
    missedIds,
    bySubtest: skdProj ? { TWK: skdProj.twk, TIU: skdProj.tiu, TKP: skdProj.tkp } : undefined,
    summaryLabel
  });
  if (!(session.label && session.label.includes("soal salah"))) {
    session.items.forEach((q) => {
      if (gradeQuestion(q, session.answers[q.id]).correct) store.removeReview(q.id);
      else store.queueReview(q);
    });
  }
  ctx.syncSidebarProgress();
  renderResults(container, ctx);
}

/* ---------------- active question ---------------- */

function renderStatementRow(st, i, ans, revealed) {
  const picked = Array.isArray(ans) ? ans[i] : undefined;
  let rowCls = "";
  if (revealed) {
    if (picked === st.answer) rowCls = "complex-row correct";
    else rowCls = "complex-row wrong";
  }
  return `
    <div class="complex-row ${rowCls}" data-statement-row="${i}">
      <div class="complex-text"><span class="mono" style="color:var(--text-muted);">P${i + 1}.</span> ${st.text}</div>
      <div class="complex-choices">
        <button class="pill ${picked === true ? "active" : ""}" data-complex-opt="${i}" data-complex-val="1" ${revealed ? "disabled" : ""}>Benar</button>
        <button class="pill ${picked === false ? "active" : ""}" data-complex-opt="${i}" data-complex-val="0" ${revealed ? "disabled" : ""}>Salah</button>
      </div>
    </div>`;
}

function renderActiveQuestion(container, ctx) {
  const q = session.items[session.currentIndex];
  if (!q) return;
  const ans = session.answers[q.id];
  const revealed = isRevealed(q, ans);
  const flagged = session.flagged.has(q.id);
  const graded = revealed ? gradeQuestion(q, ans) : null;
  const block = getBlockForIndex(session.currentIndex);
  const inFull = session.mode === "full" && session.blocks.length > 0;
  const blockStart = inFull ? session.blocks[session.blockIndex].start : 0;
  const blockEnd = inFull ? session.blocks[session.blockIndex].end : session.items.length;

  let answerArea = "";
  if (q.type === "complex") {
    const arr = Array.isArray(ans) ? ans : [];
    answerArea = `
      <div class="complex-table" role="group" aria-label="Pernyataan Benar atau Salah">
        ${q.statements.map((st, i) => renderStatementRow(st, i, arr, revealed)).join("")}
      </div>
      ${
        session.mode === "study" && !revealed
          ? `<div style="margin-top:12px;">
               <button class="btn btn-primary" id="check-answer-btn" ${isAnswered(q, arr) ? "" : "disabled"}>Periksa Jawaban</button>
               <span style="font-size:12px; color:var(--text-muted); margin-left:8px;">Tandai semua pernyataan dulu.</span>
             </div>`
          : ""
      }
    `;
  } else if (q.type === "short") {
    answerArea = `
      <div class="short-answer-box">
        <label class="nav-section-label" style="padding:0;" for="short-answer-input">Jawaban Isian Singkat ${q.unit ? `(satuan: ${q.unit})` : ""}</label>
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <input type="text" id="short-answer-input" class="short-input" inputmode="decimal" autocomplete="off"
            placeholder="Tulis angka saja, contoh: 204000" value="${revealed ? ctx.escapeHtml(String(ans ?? "")) : ctx.escapeHtml(String(ans ?? ""))}" ${revealed ? "disabled" : ""} />
          ${session.mode === "study" && !revealed ? `<button class="btn btn-primary" id="check-answer-btn" ${typeof ans === "string" && ans.trim() !== "" ? "" : "disabled"}>Periksa Jawaban</button>` : ""}
        </div>
        <span style="font-size:12px; color:var(--text-muted);">Format isian singkat UTBK: angka tanpa spasi/satuan; desimal pakai titik atau koma.</span>
      </div>
    `;
  } else {
    answerArea = `
      <div class="options-stack">
        ${q.options.map((opt, idx) => {
          let cls = "";
          if (revealed) {
            if (idx === q.correctIndex) cls = "correct";
            else if (idx === ans) cls = "wrong";
          } else if (idx === ans) cls = "selected";
          return `
            <button class="option-btn ${cls}" data-pick="${idx}" ${revealed ? "disabled" : ""}>
              <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
              <span class="math-text">${opt}</span>
            </button>`;
        }).join("")}
      </div>
    `;
  }

  let feedback = "";
  if (revealed) {
    const ok = graded.correct;
    const partialNote = q.type === "complex" ? ` — ${graded.partial}/${graded.total} pernyataan tepat` : "";
    let complexDetail = "";
    if (q.type === "complex") {
      complexDetail = `<div style="margin-top:8px; font-size:13px;">${q.statements.map((st, i) => {
        const userAns = ans[i];
        return `<div>P${i + 1}: <strong>${userAns ? "Benar" : "Salah"}</strong> • Kunci: <strong style="color:var(--accent-emerald);">${st.answer ? "Benar" : "Salah"}</strong></div>`;
      }).join("")}</div>`;
    }
    feedback = `
      <div style="margin-top:16px; display:grid; gap:10px;">
        <div class="callout ${ok ? "callout-emerald" : "callout-coral"}">
          <strong>${ok ? "✅ Benar!" : `❌ Belum tepat${partialNote} — Jawaban terbaik: ${ctx.escapeHtml(formatKey(q))}`}</strong>
          ${complexDetail}
          <ol style="margin:6px 0 0; padding-left:20px; font-size:14px;">${q.stepByStep.map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
        <div class="callout callout-amber"><strong>Analisis Jebakan:</strong> <span style="font-size:13.5px;">${q.distractorAnalysis}</span></div>
        <div class="callout callout-cyan"><strong>Inti Hafalan:</strong> <span style="font-size:13.5px;">${q.keyTakeaway}</span></div>
      </div>
    `;
  }

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div style="display:flex; align-items:center; gap:8px;">
        <button class="btn btn-ghost btn-sm" id="exit-cbt-btn">← Keluar</button>
        <span class="tag tag-lime">${session.mode === "full" ? "SIMULASI PENUH" : session.mode === "exam" ? "TRYOUT CBT" : session.fullLabel === "Drilling Harian" ? "DRILLING HARIAN" : "LATIHAN"}</span>
        ${inFull ? `<span class="tag tag-violet">${ctx.escapeHtml(session.fullLabel)} • ${ctx.escapeHtml(block ? block.label : "")}</span>` : ""}
      </div>
      <span class="mono" style="font-size:13px; color:var(--text-secondary);">Soal ${session.currentIndex + 1} / ${session.items.length}</span>
    </div>

    <div class="cbt-layout">
      <div class="question-card">
        <div class="card-top" style="margin-bottom:12px;">
          <div class="tag-row">
            <span class="tag tag-cyan">${q.track.toUpperCase()}</span>
            <span class="tag tag-violet">${q.subtest}</span>
            <span class="tag tag-amber">${q.difficulty}</span>
            <span class="tag tag-lime">${q.type === "complex" ? "MAJEMUK KOMPLEKS" : q.type === "short" ? "ISIAN SINGKAT" : "PILIHAN GANDA"}</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="flag-btn">${flagged ? "🚩 Ragu-ragu" : "⚑ Tandai Ragu"}</button>
        </div>

        ${q.passage ? `<div class="passage-box">${q.passage}</div>` : ""}
        <h3 style="font-size:17px; line-height:1.5; white-space:pre-line; font-family:var(--font-sans); font-weight:700;">${q.stem}</h3>

        ${answerArea}
        ${feedback}

        <div style="display:flex; justify-content:space-between; margin-top:20px; padding-top:14px; border-top:1px solid var(--border-subtle); gap:10px; flex-wrap:wrap;">
          <button class="btn btn-secondary" id="prev-q" ${session.currentIndex <= blockStart ? "disabled" : ""}>← Sebelumnya</button>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            ${inFull && session.blockIndex < session.blocks.length - 1 ? `<button class="btn btn-secondary" id="end-block-btn">Selesai Blok →</button>` : ""}
            ${
              session.currentIndex < blockEnd - 1
                ? `<button class="btn btn-primary" id="next-q">Berikutnya →</button>`
                : `<button class="btn btn-primary" id="finish-q">Selesai & Nilai ✓</button>`
            }
          </div>
        </div>
      </div>

      <aside class="card">
        ${
          inFull
            ? `<div>
                 <div class="nav-section-label" style="padding:0 0 5px;">Waktu Blok Ini</div>
                 <div class="timer-box" id="cbt-block-timer">${fmt(session.blockSecondsLeft)}</div>
                 <div class="nav-section-label" style="padding:8px 0 5px;">Total Simulasi</div>
                 <div class="mono" id="cbt-timer-display" style="text-align:center; font-size:15px; color:var(--text-secondary);">${fmt(session.secondsLeft)}</div>
               </div>`
            : session.mode === "exam"
              ? `<div>
                   <div class="nav-section-label" style="padding:0 0 5px;">Sisa Waktu CBT</div>
                   <div class="timer-box" id="cbt-timer-display">${fmt(Math.max(0, session.secondsLeft))}</div>
                 </div>`
              : `<div class="callout callout-cyan" style="padding:10px 12px;">
                   <strong style="font-size:12.5px;">Target Kecepatan</strong>
                   <div class="mono" style="font-size:17px; font-weight:800;">${q.timeTargetSec} detik / soal</div>
                 </div>`
        }
        <div>
          <div class="nav-section-label" style="padding:0;">Navigasi Soal${inFull ? " (blok aktif)" : ""}</div>
          <div class="palette-grid">
            ${session.items.slice(blockStart, blockEnd).map((it, localIdx) => {
              const globalIdx = blockStart + localIdx;
              const isCur = globalIdx === session.currentIndex;
              const isAns = isAnswered(it, session.answers[it.id]);
              const isFlg = session.flagged.has(it.id);
              return `<button class="palette-cell ${isCur ? "current" : ""} ${isAns ? "answered" : ""} ${isFlg ? "flagged" : ""}" data-jump-q="${globalIdx}">${globalIdx + 1}</button>`;
            }).join("")}
          </div>
        </div>
        <div class="divider"></div>
        <div>
          <div class="nav-section-label" style="padding:0 0 5px;">Coretan Hitung (Scratchpad)</div>
          <textarea class="scratchpad-box" id="cbt-scratchpad" placeholder="Tulis hitungan cepat di sini...">${ctx.escapeHtml(session.scratchpad)}</textarea>
        </div>
        <div style="font-size:12px; color:var(--text-secondary); display:flex; justify-content:space-between;">
          <span>Terjawab: <strong>${Object.values(session.items.reduce((acc, it) => { if (isAnswered(it, session.answers[it.id])) acc[it.id] = 1; return acc; }, {})).length}/${session.items.length}</strong></span>
          <span>Ragu: <strong>${session.flagged.size}</strong></span>
        </div>
        <button class="btn btn-secondary btn-sm" id="side-finish" style="width:100%;">Kumpulkan Sekarang</button>
      </aside>
    </div>
  `;

  scheduleMathRender(container);
  container.querySelector("#cbt-scratchpad")?.addEventListener("input", (e) => { session.scratchpad = e.target.value; });
  container.querySelector("#exit-cbt-btn").addEventListener("click", () => {
    if ((session.mode === "exam" || session.mode === "full") && !confirm("Keluar dari sesi? Jawaban sesi ini tidak akan dinilai.")) return;
    clearTimer(); session.active = false; session.finished = false; renderLobby(container, ctx);
  });
  container.querySelector("#flag-btn").addEventListener("click", () => {
    if (session.flagged.has(q.id)) session.flagged.delete(q.id); else session.flagged.add(q.id);
    renderActiveQuestion(container, ctx);
  });

  // single-choice
  container.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.answers[q.id] = Number(btn.dataset.pick);
      session.checked.add(q.id);
      renderActiveQuestion(container, ctx);
    });
  });

  // complex table
  container.querySelectorAll("[data-complex-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.complexOpt);
      const val = btn.dataset.complexVal === "1";
      const arr = Array.isArray(session.answers[q.id]) ? [...session.answers[q.id]] : new Array(q.statements.length).fill(undefined);
      arr[idx] = val;
      session.answers[q.id] = arr;
      renderActiveQuestion(container, ctx);
    });
  });

  // short input
  const shortInput = container.querySelector("#short-answer-input");
  if (shortInput) {
    shortInput.addEventListener("input", (e) => {
      session.answers[q.id] = e.target.value;
      const btn = container.querySelector("#check-answer-btn");
      if (btn) btn.disabled = e.target.value.trim() === "";
    });
    shortInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && session.mode === "study" && !session.checked.has(q.id) && String(session.answers[q.id] || "").trim() !== "") {
        e.preventDefault();
        session.checked.add(q.id);
        renderActiveQuestion(container, ctx);
      }
    });
  }

  container.querySelector("#check-answer-btn")?.addEventListener("click", () => {
    if (!isAnswered(q, session.answers[q.id])) return;
    session.checked.add(q.id);
    renderActiveQuestion(container, ctx);
  });

  container.querySelector("#prev-q")?.addEventListener("click", () => { session.currentIndex -= 1; renderActiveQuestion(container, ctx); });
  container.querySelector("#next-q")?.addEventListener("click", () => { session.currentIndex += 1; renderActiveQuestion(container, ctx); });
  container.querySelector("#finish-q")?.addEventListener("click", () => {
    if ((session.mode === "exam" || session.mode === "full") && !confirm("Kumpulkan jawaban dan nilai sekarang?")) return;
    finishSession(container, ctx);
  });
  container.querySelector("#side-finish")?.addEventListener("click", () => {
    if (!confirm("Kumpulkan jawaban dan nilai sekarang?")) return;
    finishSession(container, ctx);
  });
  container.querySelector("#end-block-btn")?.addEventListener("click", () => advanceBlock(container, ctx, true));
  container.querySelectorAll("[data-jump-q]").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.jumpQ);
      if (!isInActiveBlock(idx)) return;
      session.currentIndex = idx;
      renderActiveQuestion(container, ctx);
    });
  });
}

/* ---------------- results ---------------- */

function renderResults(container, ctx) {
  const m = session.lastMeta;

  const wrongIds = new Set(session.items.filter((q) => !gradeQuestion(q, session.answers[q.id]).correct).map((q) => q.id));
  const flaggedIds = session.flagged;
  const shown = session.items.filter((q) => {
    if (resultsFilter === "wrong") return wrongIds.has(q.id);
    if (resultsFilter === "flagged") return flaggedIds.has(q.id);
    return true;
  });
  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">📊 HASIL TRYOUT • BLOOD SCORING ENGINE</div>
      <h1 class="hero-title">Akurasi ${m.accuracy}% (${m.correct}/${session.items.length}) • +${session.lastXpEarned} XP</h1>
      <div class="hero-stats">
        <div class="stat-chip"><strong>${m.irtScore}</strong><span>Estimasi Skor IRT</span></div>
        <div class="stat-chip"><strong>Top ${100 - m.percentile}%</strong><span>Persentil Nasional</span></div>
        ${
          m.skdProj
            ? `<div class="stat-chip">
                 <strong>${m.skdProj.passedAll ? "LOLOS PG ✅" : "BELUM PG ⚠️"} (${m.skdProj.total})</strong>
                 <span>Proyeksi TWK ${m.skdProj.twk} • TIU ${m.skdProj.tiu} • TKP ${m.skdProj.tkp}</span>
               </div>`
            : ""
        }
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:18px;">
        <button class="btn btn-primary" id="again-btn">Latihan Lagi</button>
        ${wrongIds.size ? `<button class="btn btn-secondary" id="retry-wrong-btn">Ulangi ${wrongIds.size} Soal Salah</button>` : ""}
        <button class="btn btn-secondary" id="to-rank-btn">Cek Peringkat Nasional 🏆</button>
        <button class="btn btn-secondary" id="share-result-btn">Bagikan Hasil 🔗</button>
      </div>
    </section>

    <div class="filter-row" style="margin-bottom:12px;">
      <button class="pill ${resultsFilter === "all" ? "active" : ""}" data-results-filter="all">Semua (${session.items.length})</button>
      <button class="pill ${resultsFilter === "wrong" ? "active" : ""}" data-results-filter="wrong">✕ Salah (${wrongIds.size})</button>
      <button class="pill ${resultsFilter === "flagged" ? "active" : ""}" data-results-filter="flagged">🚩 Ragu (${flaggedIds.size})</button>
    </div>
    <h2 style="margin-bottom:14px;">Pembahasan ${resultsFilter === "all" ? "Lengkap Semua Soal" : resultsFilter === "wrong" ? "Soal yang Salah" : "Soal yang Ditandai Ragu"}</h2>
    ${shown.length === 0
      ? `<div class="empty-state">${resultsFilter === "flagged" ? "Tidak ada soal yang ditandai ragu di sesi ini." : "Tidak ada soal salah di sesi ini. 🎉"}</div>`
      : `<div style="display:grid; gap:14px;">
      ${shown.map((q) => {
        const idx = session.items.indexOf(q);
        const picked = session.answers[q.id];
        const graded = gradeQuestion(q, picked);
        const ok = graded.correct;
        const partial = q.type === "complex" ? ` (${graded.partial}/${graded.total} pernyataan)` : "";
        return `
          <div class="card">
            <div class="card-top">
              <div class="tag-row">
                <span class="tag ${ok ? "tag-emerald" : "tag-coral"}">${ok ? "✓ BENAR" : `✕ EVALUASI${partial}`}</span>
                <span class="tag tag-cyan">${q.subtest}</span>
                <span class="tag tag-violet">${q.type === "complex" ? "MAJEMUK KOMPLEKS" : q.type === "short" ? "ISIAN SINGKAT" : "PILIHAN GANDA"}</span>
              </div>
              <span class="mono" style="font-size:12px; color:var(--text-muted);">No. ${idx + 1}</span>
            </div>
            ${q.passage ? `<div class="passage-box">${q.passage}</div>` : ""}
            <p style="margin:0; font-weight:700; white-space:pre-line;">${q.stem}</p>
            <div style="font-size:13.5px; color:var(--text-secondary);">
              Jawabanmu: <strong>${ctx.escapeHtml(formatAnswer(q, picked))}</strong><br/>
              Kunci: <strong style="color:var(--accent-emerald);">${ctx.escapeHtml(formatKey(q))}</strong>
            </div>
            <div class="callout callout-cyan">
              <ol style="margin:0; padding-left:18px; font-size:13.5px;">${q.stepByStep.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
          </div>`;
      }).join("")}
    </div>`}
  `;
  // Akurasi per subtes (soal UTBK/SMA/SMP): tampil bila ada lebih dari satu subtes.
  const subtestGroups = new Map();
  for (const q of session.items) {
    const sub = q.subtest || "Lainnya";
    const g = subtestGroups.get(sub) || { total: 0, correct: 0 };
    g.total += 1;
    if (!wrongIds.has(q.id)) g.correct += 1;
    subtestGroups.set(sub, g);
  }
  if (subtestGroups.size > 1) {
    const rows = [...subtestGroups.entries()].map(([sub, g]) => {
      const pct = Math.round((g.correct / g.total) * 100);
      const color = pct >= 80 ? "var(--accent-emerald)" : pct >= 50 ? "var(--accent-amber)" : "var(--accent-coral)";
      return `<div style="display:flex; align-items:center; gap:10px; font-size:13px;">
        <span style="flex:0 0 200px; font-weight:600;">${ctx.escapeHtml(sub)}</span>
        <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${pct}%; background:${color};"></div></div>
        <span class="mono" style="flex:0 0 70px; text-align:right; color:${color};">${g.correct}/${g.total} (${pct}%)</span>
      </div>`;
    }).join("");
    const sec = document.createElement("div");
    sec.className = "card";
    sec.style.marginBottom = "18px";
    sec.innerHTML = `<h3 style="font-size:15px; margin-bottom:10px;">📈 Akurasi per Subtes</h3><div style="display:grid; gap:8px;">${rows}</div>`;
    container.querySelector(".hero-card")?.insertAdjacentElement("afterend", sec);
  }

  scheduleMathRender(container);
  container.querySelectorAll("[data-results-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      resultsFilter = btn.dataset.resultsFilter;
      renderResults(container, ctx);
    });
  });
  container.querySelector("#again-btn").addEventListener("click", () => { session.active = false; session.finished = false; renderLobby(container, ctx); });
  container.querySelector("#to-rank-btn").addEventListener("click", () => { session.active = false; session.finished = false; ctx.navigate("rank"); });
  container.querySelector("#retry-wrong-btn")?.addEventListener("click", () => {
    const missed = session.items.filter((q) => wrongIds.has(q.id));
    startSession(missed.map((q) => ({ ...q })), { mode: "study" }, container, ctx);
  });
  container.querySelector("#share-result-btn")?.addEventListener("click", async () => {
    const skd = m.skdProj ? ` • SKD ${m.skdProj.total} (${m.skdProj.passedAll ? "LOLOS PG" : "BELUM PG"})` : "";
    const text = `COLLAGE ${session.lastMeta.label || "Tryout"}: akurasi ${m.accuracy}% (${m.correct}/${session.items.length}), estimasi IRT ${m.irtScore}${skd}. Latihan gratis di COLLAGE!`;
    try {
      if (navigator.share) await navigator.share({ title: "COLLAGE", text });
      else {
        await navigator.clipboard.writeText(text);
        const btn = container.querySelector("#share-result-btn");
        if (btn) { btn.textContent = "Tersalin ✓"; setTimeout(() => { btn.textContent = "Bagikan Hasil 🔗"; }, 1600); }
      }
    } catch (e) { /* user cancelled share */ }
  });
}

export function handlePracticeKey(key, container, ctx) {
  if (!session.active || session.finished) return false;
  const q = session.items[session.currentIndex];
  const revealed = isRevealed(q, session.answers[q.id]);
  if (q.type === "single") {
    const idx = ["1", "2", "3", "4", "5"].indexOf(key);
    if (idx !== -1 && idx < q.options.length && !revealed) {
      session.answers[q.id] = idx;
      session.checked.add(q.id);
      renderActiveQuestion(container, ctx);
      return true;
    }
  }
  if (key.toLowerCase() === "n" && session.currentIndex < session.items.length - 1) {
    const next = session.currentIndex + 1;
    if (isInActiveBlock(next)) {
      session.currentIndex = next;
      renderActiveQuestion(container, ctx);
      return true;
    }
  }
  return false;
}
