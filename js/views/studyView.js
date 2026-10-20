import { CURRICULUM } from "../data/curriculum.js";
import { TRACKS } from "../data/tracks.js";
import { store } from "../store.js";
import { scheduleMathRender } from "../engine/katex.js";
import { presetPracticeFilter } from "./practiceView.js";

let studyTrackFilter = "all";
let studyStatusFilter = "all"; // all | todo | saved
const FOCUS_SECONDS = 25 * 60;
const focus = { secondsLeft: FOCUS_SECONDS, running: false, timerId: null };
function fmtFocus(s) { const m = Math.floor(s / 60); return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
function stopFocus() { if (focus.timerId) { clearInterval(focus.timerId); focus.timerId = null; } focus.running = false; }
let pretestTimerId = null;
const pretestOpen = new Set(); // lessons whose pre-test was answered/skipped this session

export function renderStudyView(container, ctx) {
  if (pretestTimerId) { clearInterval(pretestTimerId); pretestTimerId = null; }

  const query = (ctx.searchQuery || "").trim().toLowerCase();
  const savedIds = new Set(store.state.bookmarkedLessons || []);
  const doneIds = new Set(store.state.completedLessons || []);
  const visible = CURRICULUM.filter((l) => {
    const matchTrack = studyTrackFilter === "all" || l.track === studyTrackFilter;
    const matchStatus =
      studyStatusFilter === "all" ||
      (studyStatusFilter === "todo" && !doneIds.has(l.id)) ||
      (studyStatusFilter === "saved" && savedIds.has(l.id));
    const matchQuery =
      !query ||
      l.title.toLowerCase().includes(query) ||
      l.pillar.toLowerCase().includes(query) ||
      l.summary.toLowerCase().includes(query);
    return matchTrack && matchStatus && matchQuery;
  });

  if (!ctx.activeLessonId || !visible.some((l) => l.id === ctx.activeLessonId)) {
    ctx.activeLessonId = visible[0]?.id || CURRICULUM[0].id;
  }
  const lesson = CURRICULUM.find((l) => l.id === ctx.activeLessonId) || CURRICULUM[0];
  const isDone = store.state.completedLessons.includes(lesson.id);
  const isBookmarked = (store.state.bookmarkedLessons || []).includes(lesson.id);
  const qcPassed = (store.state.quickCheckPassed || []).includes(lesson.id);
  const pretestRecorded = lesson.id in (store.state.pretestResults || {});
  const pretestAnswered = pretestRecorded || pretestOpen.has(lesson.id);
  const pretestCorrect = (store.state.pretestResults || {})[lesson.id];
  const lessonIdx = visible.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIdx > 0 ? visible[lessonIdx - 1] : null;
  const nextLesson = lessonIdx >= 0 && lessonIdx < visible.length - 1 ? visible[lessonIdx + 1] : null;

  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:6px;">📘 MATERI MENDALAM & PLAYBOOK PENGERJAAN</span>
        <h1>Modul Belajar Konsep Inti</h1>
      </div>
    </div>

    <div class="filter-row">
      <button class="pill ${studyTrackFilter === "all" ? "active" : ""}" data-study-track="all">Semua (${CURRICULUM.length})</button>
      ${TRACKS.filter((t) => CURRICULUM.some((c) => c.track === t.id))
        .map((t) => `<button class="pill ${studyTrackFilter === t.id ? "active" : ""}" data-study-track="${t.id}">${t.icon} ${t.shortCode}</button>`)
        .join("")}
    </div>
    <div class="filter-row">
      <button class="pill ${studyStatusFilter === "all" ? "active" : ""}" data-study-status="all">📚 Semua status</button>
      <button class="pill ${studyStatusFilter === "todo" ? "active" : ""}" data-study-status="todo">○ Belum selesai (${CURRICULUM.length - doneIds.size})</button>
      <button class="pill ${studyStatusFilter === "saved" ? "active" : ""}" data-study-status="saved">🔖 Tersimpan (${savedIds.size})</button>
    </div>

    <div class="study-layout">
      <aside class="lesson-sidebar">
        <div class="nav-section-label">Daftar Modul (${visible.length})</div>
        ${visible
          .map((item) => {
            const done = store.state.completedLessons.includes(item.id);
            return `
              <button class="lesson-item ${item.id === lesson.id ? "active" : ""}" data-select-lesson="${item.id}">
                <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted);">
                  <span class="mono">${item.pillar}</span>
                  <span>${done ? "✅" : "○"}</span>
                </div>
                <strong style="font-size:13.5px; color:var(--text-primary);">${item.title}</strong>
                <span style="font-size:11.5px; color:var(--text-secondary);">${item.readTime} • ${item.level}</span>
              </button>`;
          })
          .join("")}
      </aside>

      <article class="lesson-reader">
        <header>
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; align-items:flex-start;">
            <div>
              <div class="tag-row" style="margin-bottom:8px;">
                <span class="tag tag-lime">${lesson.pillar}</span>
                <span class="tag tag-cyan">${lesson.level}</span>
                <span class="tag tag-amber">⏱ ${lesson.readTime}</span>
              </div>
              <h2 style="font-size:26px; margin-bottom:6px;">${lesson.title}</h2>
              <p style="margin:0; color:var(--text-secondary);">${lesson.summary}</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-ghost btn-sm" id="bookmark-lesson-btn" title="Simpan modul ini">
                ${isBookmarked ? "🔖 Tersimpan" : "🔖 Simpan"}
              </button>
              <button class="btn ${isDone ? "btn-secondary" : "btn-primary"}" id="toggle-mastery-btn">
                ${isDone ? "✓ Selesai (Batal)" : "Tandai Dikuasai (+60 XP)"}
              </button>
            </div>
          </div>
          <div class="tag-row" style="margin-top:12px;">
            ${lesson.exams.map((ex) => `<span class="flag-badge">${ex}</span>`).join("")}
          </div>
        </header>

        <section class="card" style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <div>
            <span class="tag tag-lime">⏱ FOKUS 25 MENIT</span>
            <p style="margin:6px 0 0; font-size:13.5px; color:var(--text-secondary);">Belajar 25 menit fokus lebih ngena daripada 3 jam sambil scroll HP.</p>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span id="focus-clock" style="font-size:22px; font-weight:700; font-variant-numeric:tabular-nums;">${fmtFocus(focus.secondsLeft)}</span>
            <button class="btn btn-primary btn-sm" id="focus-toggle">${focus.running ? "Jeda" : "Mulai"}</button>
            <button class="btn btn-ghost btn-sm" id="focus-reset">Reset</button>
          </div>
        </section>
        <section id="pretest-card" style="display:${pretestAnswered ? "none" : ""}; border:1px solid var(--border-strong); border-radius:16px; padding:18px; background:var(--bg-elevated);">
          <span class="tag tag-amber" style="margin-bottom:8px;">⚡ PRE-TEST 15 DETIK</span>
          <p style="margin:0 0 4px; font-weight:700;">Coba tebak dulu sebelum membaca — otak lebih ingat!</p>
          <p style="margin:0 0 12px; font-size:14.5px;">${lesson.quickCheck.question}</p>
          <div class="options-stack">
            ${lesson.quickCheck.options.map((opt, i) => `
              <button class="option-btn" data-pre-idx="${i}">
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>`).join("")}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; gap:10px; flex-wrap:wrap;">
            <span class="mono" id="pretest-timer" style="font-size:13px; color:var(--text-muted);">⏱ 15s</span>
            <button class="btn btn-ghost btn-sm" id="pretest-skip">Lewati & baca</button>
          </div>
          <div id="pretest-feedback"></div>
        </section>
        <div id="lesson-body" style="display:${pretestAnswered ? "" : "none"};">
        <section class="callout callout-cyan">
          <strong style="display:block; margin-bottom:4px;">🧠 Model Mental (Pahami Logikanya Dulu)</strong>
          <p style="margin:0; font-size:14.5px;">${lesson.mentalModel}</p>
        </section>

        <section>
          <h3 style="font-size:18px; margin-bottom:10px;">Langkah Pengerjaan Taktis</h3>
          <ol class="step-list">
            ${lesson.howToSteps.map((st, idx) => `
              <li class="step-card">
                <div class="step-num">${idx + 1}</div>
                <div>
                  <strong style="display:block; margin-bottom:3px;">${st.title}</strong>
                  <p style="margin:0; font-size:14px; color:var(--text-secondary);">${st.body}</p>
                </div>
              </li>`).join("")}
          </ol>
        </section>

        <section>
          <h3 style="font-size:18px; margin-bottom:10px;">Rumus & Kerangka Cepat</h3>
          <div class="formula-grid">
            ${lesson.formulas.map((f) => `
              <div class="formula-box">
                <div style="font-size:12.5px; font-weight:700;">${f.name}</div>
                <div class="formula-math">${f.expr}</div>
                <div style="font-size:12px; color:var(--text-muted);">${f.note}</div>
              </div>`).join("")}
          </div>
        </section>

        <section style="background:var(--bg-elevated); border:1px solid var(--border-strong); border-radius:16px; padding:18px;">
          <span class="tag tag-violet" style="margin-bottom:8px;">CONTOH SOAL & PEMBAHASAN</span>
          <p style="font-weight:700; margin:0 0 12px;">${lesson.workedExample.problem}</p>
          <ol id="worked-steps" style="margin:0 0 12px; padding-left:20px; display:grid; gap:6px; color:var(--text-secondary); font-size:14px;">
            ${lesson.workedExample.steps.map((s) => `<li class="worked-step" style="opacity:0; transition:opacity 240ms ease;">${s}</li>`).join("")}
          </ol>
          <div class="progress-track" style="margin-bottom:10px;"><div id="worked-progress" class="progress-fill" style="width:0%; transition:width 240ms ease;"></div></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; align-items:center;">
            <button class="btn btn-secondary btn-sm" id="worked-prev-btn">← Sebelumnya</button>
            <button class="btn btn-primary btn-sm" id="reveal-steps-btn">▶ Tampilkan langkah (1/${lesson.workedExample.steps.length})</button>
            <button class="btn btn-ghost btn-sm" id="worked-play-btn">⏵ Auto</button>
            <span id="worked-step-label" class="mono" style="font-size:12px; color:var(--text-muted);">0/${lesson.workedExample.steps.length} langkah</span>
          </div>
          <div class="callout callout-amber" style="margin-bottom:10px;"><strong>⚠️ Awas Jebakan:</strong> ${lesson.workedExample.trap}</div>
          <div class="callout callout-emerald"><strong>Jawaban Akhir:</strong> <span class="mono" style="font-weight:700;">${lesson.workedExample.answer}</span></div>
        </section>

        ${
          Array.isArray(lesson.proTips) && lesson.proTips.length
            ? `<section>
                 <span class="tag tag-amber" style="margin-bottom:8px;">PRO TIPS & TRIK CEPAT</span>
                 <ul style="margin:10px 0 0; padding-left:20px; display:grid; gap:8px; font-size:14px; color:var(--text-secondary);">
                   ${lesson.proTips.map((tip) => `<li>${tip}</li>`).join("")}
                 </ul>
               </section>`
            : ""
        }

        <section style="border-top:1px solid var(--border-subtle); padding-top:18px;">
          <span class="tag tag-lime" style="margin-bottom:6px;">UJI PEMAHAMAN INSTAN</span>
          <p style="font-weight:700; margin:4px 0 10px;">${lesson.quickCheck.question}</p>
          <div class="options-stack">
            ${lesson.quickCheck.options.map((opt, i) => `
              <button class="option-btn ${qcPassed && i === lesson.quickCheck.correctIndex ? "correct" : ""}" data-qc-idx="${i}" ${qcPassed ? "disabled" : ""}>
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>`).join("")}
          </div>
          <div id="qc-feedback">${
            qcPassed
              ? `<div class="callout callout-emerald"><strong>Tepat sekali! (+15 XP)</strong><p style="margin:4px 0 0; font-size:14px;">${lesson.quickCheck.explanation}</p></div>`
              : ""
          }</div>
        </section>

        <nav style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; border-top:1px solid var(--border-subtle); padding-top:16px;" aria-label="Navigasi modul">
          ${
            prevLesson
              ? `<button class="btn btn-secondary btn-sm" data-select-lesson="${prevLesson.id}">← ${ctx.escapeHtml(prevLesson.title)}</button>`
              : `<span></span>`
          }
          ${
            nextLesson
              ? `<button class="btn btn-secondary btn-sm" data-select-lesson="${nextLesson.id}">${ctx.escapeHtml(nextLesson.title)} →</button>`
              : `<span></span>`
          }
        </nav>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="practice-lesson-btn">⚡ Latihan modul ini</button>
        </div>
        </div>
      </article>
    </div>
  `;

  scheduleMathRender(container);
  container.querySelectorAll("[data-study-track]").forEach((btn) => {
    btn.addEventListener("click", () => { studyTrackFilter = btn.dataset.studyTrack; renderStudyView(container, ctx); });
  });
  container.querySelectorAll("[data-study-status]").forEach((btn) => {
    btn.addEventListener("click", () => { studyStatusFilter = btn.dataset.studyStatus; renderStudyView(container, ctx); });
  });
  container.querySelectorAll("[data-select-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => { ctx.activeLessonId = btn.dataset.selectLesson; renderStudyView(container, ctx); });
  });
  container.querySelector("#toggle-mastery-btn").addEventListener("click", () => {
    store.toggleLessonComplete(lesson.id); ctx.syncSidebarProgress(); renderStudyView(container, ctx);
  });
  container.querySelector("#bookmark-lesson-btn")?.addEventListener("click", () => {
    store.toggleLessonBookmark(lesson.id);
    renderStudyView(container, ctx);
  });
  container.querySelector("#practice-lesson-btn")?.addEventListener("click", () => {
    presetPracticeFilter(lesson.track, "All");
    ctx.navigate("practice");
  });

  const revealBtn = container.querySelector("#reveal-steps-btn");
  const prevBtn = container.querySelector("#worked-prev-btn");
  const playBtn = container.querySelector("#worked-play-btn");
  const progressEl = container.querySelector("#worked-progress");
  const stepLabel = container.querySelector("#worked-step-label");
  const workedSteps = [...container.querySelectorAll(".worked-step")];
  let revealed = 0;
  let autoTimer = null;

  const renderWorked = () => {
    workedSteps.forEach((el, i) => { el.style.opacity = i < revealed ? "1" : "0"; });
    if (progressEl) progressEl.style.width = `${Math.round((revealed / Math.max(1, workedSteps.length)) * 100)}%`;
    if (stepLabel) stepLabel.textContent = `${revealed}/${workedSteps.length} langkah`;
    if (revealBtn) {
      revealBtn.disabled = revealed >= workedSteps.length;
      revealBtn.textContent = revealed >= workedSteps.length
        ? "✓ Semua langkah ditampilkan"
        : `▶ Tampilkan langkah (${revealed + 1}/${workedSteps.length})`;
    }
    if (prevBtn) prevBtn.disabled = revealed <= 0;
  };

  const stopAuto = () => {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    if (playBtn) playBtn.textContent = "⏵ Auto";
  };

  revealBtn?.addEventListener("click", () => {
    if (revealed < workedSteps.length) revealed += 1;
    renderWorked();
  });
  prevBtn?.addEventListener("click", () => {
    if (revealed > 0) revealed -= 1;
    renderWorked();
  });
  playBtn?.addEventListener("click", () => {
    if (autoTimer) { stopAuto(); return; }
    if (revealed >= workedSteps.length) revealed = 0;
    renderWorked();
    playBtn.textContent = "⏸ Pause";
    autoTimer = setInterval(() => {
      if (revealed < workedSteps.length) revealed += 1;
      renderWorked();
      if (revealed >= workedSteps.length) stopAuto();
    }, 1400);
  });
  renderWorked();

  const focusClock = container.querySelector("#focus-clock");
  const focusToggle = container.querySelector("#focus-toggle");
  const bindFocusInterval = () => {
    if (focus.timerId) { clearInterval(focus.timerId); focus.timerId = null; }
    focus.timerId = setInterval(() => {
      focus.secondsLeft -= 1;
      if (focus.secondsLeft <= 0) { focus.secondsLeft = FOCUS_SECONDS; stopFocus(); }
      if (focusClock && focusClock.isConnected) focusClock.textContent = fmtFocus(focus.secondsLeft);
      if (!focus.running && focusToggle && focusToggle.isConnected) focusToggle.textContent = "Mulai";
    }, 1000);
  };
  if (focus.running) bindFocusInterval();
  focusToggle?.addEventListener("click", () => {
    if (focus.running) { stopFocus(); }
    else { focus.running = true; bindFocusInterval(); }
    focusToggle.textContent = focus.running ? "Jeda" : "Mulai";
  });
  container.querySelector("#focus-reset")?.addEventListener("click", () => {
    stopFocus();
    focus.secondsLeft = FOCUS_SECONDS;
    if (focusClock) focusClock.textContent = fmtFocus(focus.secondsLeft);
    if (focusToggle) focusToggle.textContent = "Mulai";
  });

  const qcBtns = container.querySelectorAll("[data-qc-idx]");
  const fb = container.querySelector("#qc-feedback");
  qcBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.dataset.qcIdx);
      const correct = lesson.quickCheck.correctIndex;
      qcBtns.forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add("correct");
        else if (i === picked) b.classList.add("wrong");
      });
      if (picked === correct) {
        if (store.markQuickCheckPassed(lesson.id)) {
          store.addXp(15);
          ctx.syncSidebarProgress();
        }
      }
      fb.innerHTML = `<div class="callout ${picked === correct ? "callout-emerald" : "callout-coral"}"><strong>${picked === correct ? "Tepat sekali! (+15 XP)" : "Belum tepat — pelajari logikanya:"}</strong><p style="margin:4px 0 0; font-size:14px;">${lesson.quickCheck.explanation}</p></div>`;
    });
  });

  const preBtns = container.querySelectorAll("[data-pre-idx]");
  const preCard = container.querySelector("#pretest-card");
  const lessonBody = container.querySelector("#lesson-body");
  const preFeedback = container.querySelector("#pretest-feedback");
  const preTimer = container.querySelector("#pretest-timer");
  const revealBody = () => {
    pretestOpen.add(lesson.id);
    if (pretestTimerId) { clearInterval(pretestTimerId); pretestTimerId = null; }
    if (preCard) preCard.style.display = "none";
    if (lessonBody) lessonBody.style.display = "";
  };
  if (!pretestAnswered && preCard) {
    let remaining = 15;
    if (preTimer) preTimer.textContent = `⏱ ${remaining}s`;
    pretestTimerId = setInterval(() => {
      remaining -= 1;
      if (preTimer) preTimer.textContent = `⏱ ${remaining}s`;
      if (remaining <= 0) revealBody();
    }, 1000);
  }
  preBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.dataset.preIdx);
      const correct = lesson.quickCheck.correctIndex;
      const isCorrect = picked === correct;
      preBtns.forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add("correct");
        else if (i === picked) b.classList.add("wrong");
      });
      if (store.recordPretest(lesson.id, isCorrect)) store.addXp(5);
      if (preFeedback) {
        preFeedback.innerHTML = `<div class="callout ${isCorrect ? "callout-emerald" : "callout-coral"}" style="margin-top:10px;"><strong>${isCorrect ? "Tebakan tepat! (+5 XP)" : "Bukan tebakan tepat — baca jawabannya di bawah:"}</strong></div>`;
      }
      ctx.syncSidebarProgress();
      setTimeout(revealBody, 650);
    });
  });
  container.querySelector("#pretest-skip")?.addEventListener("click", () => {
    pretestOpen.add(lesson.id);
    revealBody();
  });
}
