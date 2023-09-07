import { QUESTIONS } from "../data/questions.js";
import { store } from "../store.js";
import { esc } from "../escape.js";

const session = {
  active: false,
  finished: false,
  mode: "study", // 'study' | 'exam'
  filterExam: "All",
  filterSubject: "All",
  items: [],
  currentIndex: 0,
  answers: {}, // { [qId]: selectedIndex }
  flagged: new Set(),
  secondsLeft: 0,
  timerHandle: null
};

function clearTimer() {
  if (session.timerHandle) {
    clearInterval(session.timerHandle);
    session.timerHandle = null;
  }
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function cleanupPracticeTimer() {
  clearTimer();
}

export function renderPracticeView(container, ctx) {
  if (!session.active) {
    renderLobby(container, ctx);
  } else if (session.finished) {
    renderResults(container, ctx);
  } else {
    renderActiveQuestion(container, ctx);
  }
}

function renderLobby(container, ctx) {
  clearTimer();
  const exams = ["All", ...new Set(QUESTIONS.map((q) => q.exam))];
  const subjects = ["All", ...new Set(QUESTIONS.map((q) => q.subject))];

  const matching = QUESTIONS.filter(
    (q) =>
      (session.filterExam === "All" || q.exam === session.filterExam) &&
      (session.filterSubject === "All" || q.subject === session.filterSubject)
  );

  container.innerHTML = `
    <div class="hero-card">
      <div class="hero-eyebrow">⚡ CBT PRACTICE & TRYOUT ARENA</div>
      <h1 class="hero-title">Train under real exam pressure—or dissect every solution step by step.</h1>
      <p class="hero-desc">
        Choose <strong>Study Drill</strong> for instant step-by-step explanations and trap analysis after each item, or <strong>Timed CBT Exam Mode</strong> with a question navigator palette and review flags—modeled after SAT, UTBK, JEE, and CPNS computer-based portals.
      </p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-top:20px;">
        <div class="card" style="background:var(--bg-canvas);">
          <label class="nav-section-label" style="padding:0;">1. Mode</label>
          <div style="display:flex; gap:8px;">
            <button class="pill ${session.mode === "study" ? "active" : ""}" data-set-mode="study">Study Drill</button>
            <button class="pill ${session.mode === "exam" ? "active" : ""}" data-set-mode="exam">Timed CBT</button>
          </div>
          <p style="margin:6px 0 0; font-size:12.5px; color:var(--text-muted);">
            ${session.mode === "study" ? "Immediate step-by-step walkthrough after every click." : "Strict countdown timer, flag questions, grade at submission."}
          </p>
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <label class="nav-section-label" style="padding:0;">2. Exam Style</label>
          <select id="filter-exam-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
            ${exams.map((e) => `<option value="${esc(e)}" ${e === session.filterExam ? "selected" : ""}>${esc(e)}</option>`).join("")}
          </select>
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <label class="nav-section-label" style="padding:0;">3. Subject Pillar</label>
          <select id="filter-subject-select" style="padding:10px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong);">
            ${subjects.map((s) => `<option value="${esc(s)}" ${s === session.filterSubject ? "selected" : ""}>${esc(s)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div style="margin-top:22px; display:flex; align-items:center; flex-wrap:wrap; gap:14px;">
        <button class="btn btn-primary" id="start-session-btn" ${matching.length === 0 ? "disabled" : ""}>
          Start Session (${matching.length} Questions) →
        </button>
        <span class="mono" style="font-size:12.5px; color:var(--text-muted);">
          Estimated time: ~${Math.max(1, Math.round(matching.reduce((acc, q) => acc + q.timeTargetSec, 0) / 60))} mins • Keyboard: 1–4 select, N next
        </span>
      </div>
    </div>

    ${
      store.state.quizHistory.length > 0
        ? `
      <div class="section-heading">
        <h3>Recent Practice Sessions</h3>
      </div>
      <div class="card-grid">
        ${store.state.quizHistory
          .slice(0, 6)
          .map(
            (h) => `
          <div class="card">
            <div class="card-top">
              <span class="tag ${h.mode === "exam" ? "tag-amber" : "tag-cyan"}">${esc(h.mode.toUpperCase())}</span>
              <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${new Date(h.date).toLocaleDateString()}</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:baseline;">
              <strong style="font-size:24px; font-family:var(--font-display);">${esc(h.accuracy)}%</strong>
              <span class="mono" style="font-size:13px; color:var(--text-secondary);">${esc(h.score)}/${esc(h.total)} correct</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${esc(h.accuracy)}%;"></div></div>
            <span style="font-size:12px; color:var(--text-muted);">Track: ${esc(h.exam)}</span>
          </div>`
          )
          .join("")}
      </div>`
        : ""
    }
  `;

  container.querySelectorAll("[data-set-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.mode = btn.dataset.setMode;
      renderLobby(container, ctx);
    });
  });

  container.querySelector("#filter-exam-select").addEventListener("change", (e) => {
    session.filterExam = e.target.value;
    renderLobby(container, ctx);
  });

  container.querySelector("#filter-subject-select").addEventListener("change", (e) => {
    session.filterSubject = e.target.value;
    renderLobby(container, ctx);
  });

  container.querySelector("#start-session-btn").addEventListener("click", () => {
    if (matching.length === 0) return;
    session.active = true;
    session.finished = false;
    session.items = [...matching];
    session.currentIndex = 0;
    session.answers = {};
    session.flagged = new Set();
    session.secondsLeft = matching.reduce((acc, q) => acc + q.timeTargetSec, 0);

    if (session.mode === "exam") {
      clearTimer();
      session.timerHandle = setInterval(() => {
        session.secondsLeft -= 1;
        const timerEl = document.getElementById("cbt-timer-display");
        if (timerEl) timerEl.textContent = formatTime(Math.max(0, session.secondsLeft));
        if (session.secondsLeft <= 0) {
          finishSession(container, ctx);
        }
      }, 1000);
    }
    renderActiveQuestion(container, ctx);
  });
}

function finishSession(container, ctx) {
  clearTimer();
  session.finished = true;
  let correctCount = 0;
  const correctIds = [];
  session.items.forEach((q) => {
    if (session.answers[q.id] === q.correctIndex) {
      correctCount += 1;
      correctIds.push(q.id);
    }
  });
  const accuracy = Math.round((correctCount / session.items.length) * 100);
  store.recordQuizResult({
    exam: `${session.filterExam} / ${session.filterSubject}`,
    mode: session.mode,
    score: correctCount,
    total: session.items.length,
    accuracy,
    correctIds
  });
  ctx.syncSidebarProgress();
  renderResults(container, ctx);
}

function renderActiveQuestion(container, ctx) {
  const q = session.items[session.currentIndex];
  const picked = session.answers[q.id];
  const revealed = session.mode === "study" && picked !== undefined;
  const isFlagged = session.flagged.has(q.id);

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <button class="btn btn-ghost btn-sm" id="exit-session-btn">← Exit Arena</button>
        <span class="tag tag-lime">${session.mode === "exam" ? "TIMED CBT MODE" : "STUDY DRILL MODE"}</span>
      </div>
      <span class="mono" style="font-size:13px; color:var(--text-secondary);">
        Question ${session.currentIndex + 1} of ${session.items.length}
      </span>
    </div>

    <div class="cbt-layout">
      <div class="question-card">
        <div class="card-top" style="margin-bottom:14px;">
          <div class="tag-row">
            <span class="tag tag-cyan">${esc(q.exam)}</span>
            <span class="tag tag-violet">${esc(q.subject)}</span>
            <span class="tag tag-amber">${esc(q.difficulty)}</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="flag-btn">
            ${isFlagged ? "🚩 Flagged" : "⚑ Flag for Review"}
          </button>
        </div>

        ${q.passage ? `<div class="passage-box">${esc(q.passage)}</div>` : ""}

        <h3 style="font-size:18px; line-height:1.45; white-space:pre-line; font-family:var(--font-sans); font-weight:700;">
          ${esc(q.stem)}
        </h3>

        <div class="options-stack">
          ${q.options
            .map((opt, idx) => {
              let cls = "";
              if (revealed) {
                if (idx === q.correctIndex) cls = "correct";
                else if (idx === picked) cls = "wrong";
              } else if (idx === picked) {
                cls = "selected";
              }
              return `
                <button class="option-btn ${cls}" data-pick-opt="${idx}" ${revealed ? "disabled" : ""}>
                  <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                  <span>${esc(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          revealed
            ? `
          <div style="margin-top:20px; display:grid; gap:12px;">
            <div class="callout ${picked === q.correctIndex ? "callout-emerald" : "callout-coral"}">
              <strong>${picked === q.correctIndex ? "✅ Correct!" : `❌ Incorrect — Correct Answer is ${String.fromCharCode(65 + q.correctIndex)}`}</strong>
              <ol style="margin:8px 0 0; padding-left:20px; font-size:14px; display:grid; gap:6px;">
                ${q.stepByStep.map((s) => `<li>${esc(s)}</li>`).join("")}
              </ol>
            </div>
            <div class="callout callout-amber">
              <strong>Why Traps Fail:</strong> <span style="font-size:13.5px;">${esc(q.distractorAnalysis)}</span>
            </div>
            <div class="callout callout-cyan">
              <strong>Reusable Takeaway:</strong> <span style="font-size:13.5px;">${esc(q.keyTakeaway)}</span>
            </div>
          </div>`
            : ""
        }

        <div style="display:flex; justify-content:space-between; margin-top:24px; padding-top:16px; border-top:1px solid var(--border-subtle);">
          <button class="btn btn-secondary" id="prev-q-btn" ${session.currentIndex === 0 ? "disabled" : ""}>← Previous</button>
          <div style="display:flex; gap:10px;">
            ${
              session.currentIndex < session.items.length - 1
                ? `<button class="btn btn-primary" id="next-q-btn">Next Question →</button>`
                : `<button class="btn btn-primary" id="submit-session-btn">Finish & Grade Session ✓</button>`
            }
          </div>
        </div>
      </div>

      <aside class="card">
        ${
          session.mode === "exam"
            ? `<div style="margin-bottom:8px;">
                 <div class="nav-section-label" style="padding:0 0 6px;">Remaining Time</div>
                 <div class="timer-box" id="cbt-timer-display">${formatTime(Math.max(0, session.secondsLeft))}</div>
               </div>`
            : `<div class="callout callout-cyan" style="padding:12px;">
                 <strong style="font-size:13px;">Target Pace</strong>
                 <div class="mono" style="font-size:18px; font-weight:800; margin-top:2px;">${q.timeTargetSec}s / question</div>
               </div>`
        }

        <div>
          <div class="nav-section-label" style="padding:0;">Question Navigator</div>
          <div class="palette-grid">
            ${session.items
              .map((item, i) => {
                const isCur = i === session.currentIndex;
                const isAns = session.answers[item.id] !== undefined;
                const isFlg = session.flagged.has(item.id);
                return `<button class="palette-cell ${isCur ? "current" : ""} ${isAns ? "answered" : ""} ${isFlg ? "flagged" : ""}" data-jump-q="${i}">${i + 1}</button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="divider"></div>
        <div style="font-size:12px; color:var(--text-secondary); display:flex; justify-content:space-between;">
          <span>Answered: <strong>${Object.keys(session.answers).length}/${session.items.length}</strong></span>
          <span>Flagged: <strong>${session.flagged.size}</strong></span>
        </div>
        <button class="btn btn-secondary btn-sm" id="side-submit-btn" style="width:100%;">Submit & Review All</button>
      </aside>
    </div>
  `;

  container.querySelector("#exit-session-btn").addEventListener("click", () => {
    clearTimer();
    session.active = false;
    renderLobby(container, ctx);
  });

  container.querySelector("#flag-btn").addEventListener("click", () => {
    if (session.flagged.has(q.id)) session.flagged.delete(q.id);
    else session.flagged.add(q.id);
    renderActiveQuestion(container, ctx);
  });

  container.querySelectorAll("[data-pick-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.answers[q.id] = Number(btn.dataset.pickOpt);
      renderActiveQuestion(container, ctx);
    });
  });

  container.querySelector("#prev-q-btn")?.addEventListener("click", () => {
    if (session.currentIndex > 0) {
      session.currentIndex -= 1;
      renderActiveQuestion(container, ctx);
    }
  });

  container.querySelector("#next-q-btn")?.addEventListener("click", () => {
    if (session.currentIndex < session.items.length - 1) {
      session.currentIndex += 1;
      renderActiveQuestion(container, ctx);
    }
  });

  container.querySelector("#submit-session-btn")?.addEventListener("click", () => finishSession(container, ctx));
  container.querySelector("#side-submit-btn")?.addEventListener("click", () => finishSession(container, ctx));

  container.querySelectorAll("[data-jump-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.currentIndex = Number(btn.dataset.jumpQ);
      renderActiveQuestion(container, ctx);
    });
  });
}

function renderResults(container, ctx) {
  let correct = 0;
  session.items.forEach((q) => {
    if (session.answers[q.id] === q.correctIndex) correct += 1;
  });
  const pct = Math.round((correct / session.items.length) * 100);

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">📊 SESSION PERFORMANCE REPORT</div>
      <h1 class="hero-title">You scored ${pct}% (${correct} / ${session.items.length} correct)</h1>
      <p class="hero-desc">
        ${pct >= 80 ? "Outstanding precision! Challenge yourself with Advanced items or timed CBT mode." : "Solid training rep. Review every missed item's distractor trap below—that's where the fastest score jumps come from."}
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="new-drill-btn">Start Another Session</button>
        <button class="btn btn-secondary" id="go-planner-btn">View Progress Dashboard</button>
      </div>
    </section>

    <h2 style="margin-bottom:16px;">Full Step-by-Step Solution Review</h2>
    <div style="display:grid; gap:16px;">
      ${session.items
        .map((q, idx) => {
          const picked = session.answers[q.id];
          const isRight = picked === q.correctIndex;
          return `
            <div class="card">
              <div class="card-top">
                <div class="tag-row">
                  <span class="tag ${isRight ? "tag-emerald" : "tag-coral"}">${isRight ? "✓ CORRECT" : "✕ REVIEW"}</span>
                  <span class="tag tag-cyan">${esc(q.exam)} • ${esc(q.subject)}</span>
                </div>
                <span class="mono" style="font-size:12px; color:var(--text-muted);">Q${idx + 1}</span>
              </div>
              <p style="margin:0; font-weight:700; white-space:pre-line;">${esc(q.stem)}</p>
              <div style="font-size:13.5px; color:var(--text-secondary);">
                Your answer: <strong>${esc(picked !== undefined ? String.fromCharCode(65 + picked) + ") " + q.options[picked] : "Unanswered")}</strong><br/>
                Correct answer: <strong style="color:var(--accent-emerald);">${esc(`${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`)}</strong>
              </div>
              <div class="callout callout-cyan">
                <strong>Step-by-Step Solution:</strong>
                <ol style="margin:6px 0 0; padding-left:20px; font-size:13.5px;">
                  ${q.stepByStep.map((s) => `<li>${esc(s)}</li>`).join("")}
                </ol>
              </div>
              <div style="font-size:13px; color:var(--text-muted);">
                <strong>Key Takeaway:</strong> ${esc(q.keyTakeaway)}
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;

  container.querySelector("#new-drill-btn").addEventListener("click", () => {
    session.active = false;
    session.finished = false;
    renderLobby(container, ctx);
  });

  container.querySelector("#go-planner-btn").addEventListener("click", () => {
    session.active = false;
    session.finished = false;
    ctx.navigate("planner");
  });
}

// Keyboard helper invoked by app.js
export function handlePracticeKey(key, container, ctx) {
  if (!session.active || session.finished) return false;
  const q = session.items[session.currentIndex];
  const revealed = session.mode === "study" && session.answers[q.id] !== undefined;
  if (["1", "2", "3", "4"].includes(key) && !revealed && Number(key) - 1 < q.options.length) {
    session.answers[q.id] = Number(key) - 1;
    renderActiveQuestion(container, ctx);
    return true;
  }
  if (key.toLowerCase() === "n" && session.currentIndex < session.items.length - 1) {
    session.currentIndex += 1;
    renderActiveQuestion(container, ctx);
    return true;
  }
  return false;
}
