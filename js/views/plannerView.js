import { EXAMS } from "../data/exams.js";
import { CURRICULUM } from "../data/curriculum.js";
import { QUESTIONS } from "../data/questions.js";
import { FLASHCARDS } from "../data/flashcards.js";
import { store } from "../store.js";
import { esc } from "../escape.js";

function buildRoadmapPhases(daysLeft, dailyHours, exam) {
  const safeDays = Math.max(7, daysLeft || 60);
  const totalHours = Math.round(safeDays * dailyHours);
  const p1 = Math.max(3, Math.round(safeDays * 0.4));
  const p2 = Math.max(2, Math.round(safeDays * 0.35));
  const p3 = Math.max(2, safeDays - p1 - p2);

  return {
    totalHours,
    phases: [
      {
        name: `Phase 1: First-Principles Foundation (${p1} days)`,
        focus: `Build airtight intuition across ${exam.name}'s core pillars before racing the clock.`,
        tasks: [
          `Complete all recommended Deep Study modules (${exam.recommendedLessons.length} core tracks) and mark each mastered.`,
          `Build an Error Log notebook categorizing every mistake: Concept Gap, Misread Stem, or Algebra Slip.`,
          `Daily 15-minute active recall inside the Formula Vault (${Math.round(dailyHours * 60)} min/day budget).`
        ]
      },
      {
        name: `Phase 2: Targeted Drill & Speed Calibration (${p2} days)`,
        focus: `Transition from untimed accuracy to section-level pacing and trap recognition.`,
        tasks: [
          `Run 3–4 Study Drill sessions per week focusing on your weakest subject pillar.`,
          `Review distractor analysis for every missed question—rewrite the key takeaway in your own words.`,
          `Target 85%+ accuracy on Standard questions before spending heavy time on Olympiad-tier items.`
        ]
      },
      {
        name: `Phase 3: Full CBT Simulation & Taper (${p3} days)`,
        focus: `Replicate real exam conditions (${esc(exam.duration)}) and lock in biological readiness.`,
        tasks: [
          `Take at least 2 full-length Timed CBT simulations at the exact hour your real ${esc(exam.shortCode)} begins.`,
          `Audit your Error Log and drill only 'Review Again' flashcards.`,
          `Final 48 hours: zero new heavy topics—light formula review, sleep discipline, and logistics check.`
        ]
      }
    ]
  };
}

export function renderPlannerView(container, ctx) {
  const st = store.state;
  const targetExam = EXAMS.find((e) => e.id === st.targetExam) || EXAMS[0];
  const lessonPct = Math.round((st.completedLessons.length / CURRICULUM.length) * 100);
  const questionPct = Math.round((st.answeredCorrectly.length / QUESTIONS.length) * 100);
  const fcMastered = Object.values(st.flashcardMastery).filter((v) => v === "mastered").length;
  const fcPct = Math.round((fcMastered / FLASHCARDS.length) * 100);

  let daysLeft = 60;
  if (st.targetDate) {
    const diff = Math.ceil((new Date(st.targetDate) - new Date()) / (1000 * 60 * 60 * 24));
    daysLeft = Math.max(1, diff);
  }
  const plan = buildRoadmapPhases(daysLeft, st.dailyHours || 2, targetExam);

  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:8px;">📈 PERSONAL COMMAND CENTER</span>
        <h1>Progress Analytics & Dynamic Study Roadmap</h1>
      </div>
      <button class="btn btn-ghost btn-sm" id="reset-progress-btn" style="color:var(--accent-coral);">Reset Local Data</button>
    </div>

    <div class="card-grid" style="margin-bottom:24px;">
      <div class="card">
        <span class="nav-section-label" style="padding:0;">Curriculum Mastery</span>
        <div style="display:flex; justify-content:space-between; align-items:baseline;">
          <strong style="font-size:30px; font-family:var(--font-display);">${lessonPct}%</strong>
          <span class="mono" style="color:var(--text-secondary);">${st.completedLessons.length}/${CURRICULUM.length} modules</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${lessonPct}%;"></div></div>
      </div>

      <div class="card">
        <span class="nav-section-label" style="padding:0;">Question Bank Conquered</span>
        <div style="display:flex; justify-content:space-between; align-items:baseline;">
          <strong style="font-size:30px; font-family:var(--font-display);">${questionPct}%</strong>
          <span class="mono" style="color:var(--text-secondary);">${st.answeredCorrectly.length}/${QUESTIONS.length} items</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${questionPct}%; background:var(--accent-cyan);"></div></div>
      </div>

      <div class="card">
        <span class="nav-section-label" style="padding:0;">Formula Vault Mastered</span>
        <div style="display:flex; justify-content:space-between; align-items:baseline;">
          <strong style="font-size:30px; font-family:var(--font-display);">${fcPct}%</strong>
          <span class="mono" style="color:var(--text-secondary);">${fcMastered}/${FLASHCARDS.length} cards</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${fcPct}%; background:var(--accent-emerald);"></div></div>
      </div>
    </div>

    <section class="hero-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px; margin-bottom:18px;">
        <div>
          <span class="tag tag-lime" style="margin-bottom:8px;">CUSTOM ROADMAP GENERATOR</span>
          <h2 style="font-size:24px;">Your ${esc(targetExam.flag)} ${esc(targetExam.name)} Battle Plan</h2>
          <p style="margin:4px 0 0; color:var(--text-secondary); font-size:14px;">
            ${st.targetDate ? `<strong>${daysLeft} days</strong> until exam day` : `Default 60-day sprint`} • Total investment: <strong>${plan.totalHours} focused hours</strong>.
          </p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:22px;">
        <div>
          <label class="nav-section-label" style="padding:0 0 6px; display:block;">Target Exam</label>
          <select id="plan-exam" style="width:100%; padding:10px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-strong);">
            ${EXAMS.map((e) => `<option value="${esc(e.id)}" ${e.id === st.targetExam ? "selected" : ""}>${esc(e.flag)} ${esc(e.name)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="nav-section-label" style="padding:0 0 6px; display:block;">Target Exam Date</label>
          <input type="date" id="plan-date" value="${esc(st.targetDate || "")}" style="width:100%; padding:9px 10px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-strong);" />
        </div>
        <div>
          <label class="nav-section-label" style="padding:0 0 6px; display:block;">Daily Study Budget (Hours)</label>
          <select id="plan-hours" style="width:100%; padding:10px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-strong);">
            ${[1, 1.5, 2, 3, 4, 5].map((h) => `<option value="${h}" ${Number(st.dailyHours) === h ? "selected" : ""}>${h} hrs / day</option>`).join("")}
          </select>
        </div>
      </div>

      <div style="display:grid; gap:14px;">
        ${plan.phases
          .map(
            (ph, idx) => `
          <div style="background:var(--bg-canvas); border:1px solid var(--border-subtle); border-radius:14px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="font-size:16px; color:var(--accent-primary);">${esc(ph.name)}</strong>
              <span class="tag tag-cyan">Step 0${idx + 1}</span>
            </div>
            <p style="margin:0 0 10px; font-size:13.5px; color:var(--text-secondary);">${esc(ph.focus)}</p>
            <ul style="margin:0; padding-left:20px; display:grid; gap:6px; font-size:13.5px;">
              ${ph.tasks.map((t) => `<li>${esc(t)}</li>`).join("")}
            </ul>
          </div>`
          )
          .join("")}
      </div>
    </section>
  `;

  const syncPlan = () => {
    store.setPlannerPrefs({
      targetExam: container.querySelector("#plan-exam").value,
      targetDate: container.querySelector("#plan-date").value,
      dailyHours: container.querySelector("#plan-hours").value
    });
    ctx.syncTopbar();
    renderPlannerView(container, ctx);
  };

  container.querySelector("#plan-exam").addEventListener("change", syncPlan);
  container.querySelector("#plan-date").addEventListener("change", syncPlan);
  container.querySelector("#plan-hours").addEventListener("change", syncPlan);

  container.querySelector("#reset-progress-btn").addEventListener("click", () => {
    if (confirm("Reset all locally saved study progress, quiz history, and flashcard mastery?")) {
      store.resetProgress();
      ctx.syncTopbar();
      ctx.syncSidebarProgress();
      renderPlannerView(container, ctx);
    }
  });
}
