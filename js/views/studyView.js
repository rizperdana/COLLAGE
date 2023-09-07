import { CURRICULUM } from "../data/curriculum.js";
import { store } from "../store.js";
import { esc } from "../escape.js";

export function renderStudyView(container, ctx) {
  const query = (ctx.searchQuery || "").trim().toLowerCase();
  const visibleLessons = CURRICULUM.filter(
    (l) =>
      !query ||
      l.title.toLowerCase().includes(query) ||
      l.pillar.toLowerCase().includes(query) ||
      l.summary.toLowerCase().includes(query) ||
      l.exams.some((e) => e.toLowerCase().includes(query))
  );

  if (!ctx.activeLessonId || !visibleLessons.some((l) => l.id === ctx.activeLessonId)) {
    ctx.activeLessonId = visibleLessons[0]?.id || CURRICULUM[0].id;
  }

  const lesson = CURRICULUM.find((l) => l.id === ctx.activeLessonId) || CURRICULUM[0];
  const isCompleted = store.state.completedLessons.includes(lesson.id);

  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:8px;">📘 FIRST-PRINCIPLES CURRICULUM</span>
        <h1>Deep Study & How-To Playbooks</h1>
        <p style="color:var(--text-secondary); margin:6px 0 0; font-size:14px;">
          Every module breaks down mental models, step-by-step solving methods, worked examples, trap alerts, and instant mastery checks.
        </p>
      </div>
    </div>

    <div class="study-layout">
      <aside class="lesson-sidebar">
        <div class="nav-section-label">Core Modules (${visibleLessons.length})</div>
        ${visibleLessons
          .map((item) => {
            const done = store.state.completedLessons.includes(item.id);
            const active = item.id === lesson.id;
            return `
              <button class="lesson-item ${active ? "active" : ""}" data-select-lesson="${item.id}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <span class="mono" style="font-size:11px; color:var(--text-muted);">${esc(item.pillar)}</span>
                  <span style="font-size:12px;">${done ? "✅" : "○"}</span>
                </div>
                <strong style="font-size:13.5px; color:var(--text-primary);">${esc(item.title)}</strong>
                <span style="font-size:11.5px; color:var(--text-secondary);">${esc(item.readTime)} • ${esc(item.level)}</span>
              </button>
            `;
          })
          .join("")}
      </aside>

      <article class="lesson-reader">
        <header>
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; align-items:flex-start;">
            <div>
              <div class="tag-row" style="margin-bottom:10px;">
                <span class="tag tag-lime">${esc(lesson.pillar)}</span>
                <span class="tag tag-cyan">${esc(lesson.level)}</span>
                <span class="tag tag-amber">⏱ ${esc(lesson.readTime)}</span>
              </div>
              <h2 style="font-size:28px; margin-bottom:8px;">${esc(lesson.title)}</h2>
              <p style="margin:0; color:var(--text-secondary);">${esc(lesson.summary)}</p>
            </div>
            <button class="btn ${isCompleted ? "btn-secondary" : "btn-primary"}" id="toggle-mastery-btn">
              ${isCompleted ? "✓ Mastered (Undo)" : "Mark Module Mastered"}
            </button>
          </div>
          <div class="tag-row" style="margin-top:14px;">
            <span style="font-size:12px; color:var(--text-muted); align-self:center;">High-yield for:</span>
            ${lesson.exams.map((ex) => `<span class="flag-badge">${esc(ex)}</span>`).join("")}
          </div>
        </header>

        <section class="callout callout-cyan">
          <strong style="display:block; margin-bottom:6px; font-size:15px;">🧠 Core Mental Model (Intuition First)</strong>
          <p style="margin:0; font-size:14.5px;">${esc(lesson.mentalModel)}</p>
        </section>

        <section>
          <h3 style="font-size:19px; margin-bottom:12px;">Step-by-Step How-To Method</h3>
          <ol class="step-list">
            ${lesson.howToSteps
              .map(
                (st, idx) => `
              <li class="step-card">
                <div class="step-num">${idx + 1}</div>
                <div>
                  <strong style="display:block; margin-bottom:4px; font-size:15px;">${esc(st.title)}</strong>
                  <p style="margin:0; font-size:14px; color:var(--text-secondary);">${esc(st.body)}</p>
                </div>
              </li>`
              )
              .join("")}
          </ol>
        </section>

        <section>
          <h3 style="font-size:19px; margin-bottom:12px;">Essential Formulas & Frameworks</h3>
          <div class="formula-grid">
            ${lesson.formulas
              .map(
                (f) => `
              <div class="formula-box">
                <div style="font-size:12.5px; font-weight:700; color:var(--text-primary);">${esc(f.name)}</div>
                <div class="formula-math">${esc(f.expr)}</div>
                <div style="font-size:12px; color:var(--text-muted);">${esc(f.note)}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <section style="background:var(--bg-elevated); border:1px solid var(--border-strong); border-radius:16px; padding:20px;">
          <span class="tag tag-violet" style="margin-bottom:10px;">WORKED WALKTHROUGH EXAMPLE</span>
          <p style="font-size:15px; font-weight:600; margin:0 0 14px;">${esc(lesson.workedExample.problem)}</p>
          <ol style="margin:0 0 14px; padding-left:20px; display:grid; gap:8px; color:var(--text-secondary); font-size:14px;">
            ${lesson.workedExample.steps.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ol>
          <div class="callout callout-amber" style="margin-bottom:12px;">
            <strong>⚠️ Common Trap Alert:</strong> ${esc(lesson.workedExample.trap)}
          </div>
          <div class="callout callout-emerald">
            <strong>Final Answer:</strong> <span class="mono" style="font-weight:700;">${esc(lesson.workedExample.answer)}</span>
          </div>
        </section>

        <section>
          <h3 style="font-size:19px; margin-bottom:10px;">Exam-Day Speed Hacks</h3>
          <ul style="margin:0; padding-left:20px; display:grid; gap:8px; color:var(--text-secondary); font-size:14.5px;">
            ${lesson.proTips.map((tip) => `<li>${esc(tip)}</li>`).join("")}
          </ul>
        </section>

        <section style="border-top:1px solid var(--border-subtle); padding-top:20px;">
          <span class="tag tag-lime" style="margin-bottom:8px;">INSTANT COMPREHENSION CHECK</span>
          <p style="font-weight:700; font-size:15.5px; margin:4px 0 12px;">${esc(lesson.quickCheck.question)}</p>
          <div class="options-stack" id="quick-check-options">
            ${lesson.quickCheck.options
              .map(
                (opt, i) => `
              <button class="option-btn" data-qc-idx="${i}">
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
          <div id="quick-check-feedback"></div>
        </section>
      </article>
    </div>
  `;

  container.querySelectorAll("[data-select-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ctx.activeLessonId = btn.dataset.selectLesson;
      renderStudyView(container, ctx);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  container.querySelector("#toggle-mastery-btn").addEventListener("click", () => {
    store.toggleLessonComplete(lesson.id);
    ctx.syncSidebarProgress();
    renderStudyView(container, ctx);
  });

  const qcButtons = container.querySelectorAll("[data-qc-idx]");
  const fbBox = container.querySelector("#quick-check-feedback");
  qcButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.dataset.qcIdx);
      const correct = lesson.quickCheck.correctIndex;
      qcButtons.forEach((b, idx) => {
        b.disabled = true;
        if (idx === correct) b.classList.add("correct");
        else if (idx === picked) b.classList.add("wrong");
      });
      fbBox.innerHTML = `
        <div class="callout ${picked === correct ? "callout-emerald" : "callout-coral"}">
          <strong>${picked === correct ? "Spot on!" : "Not quite — review the logic:"}</strong>
          <p style="margin:4px 0 0; font-size:14px;">${esc(lesson.quickCheck.explanation)}</p>
        </div>
      `;
    });
  });
}
