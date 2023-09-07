import { EXAMS } from "../data/exams.js";
import { CURRICULUM } from "../data/curriculum.js";
import { store } from "../store.js";
import { esc } from "../escape.js";

const REGIONS = ["All", "Global", "Americas", "Asia-Pacific", "Europe", "Africa & Middle East"];

export function renderAtlasView(container, ctx) {
  const activeRegion = ctx.atlasRegion || "All";
  const query = (ctx.searchQuery || "").trim().toLowerCase();

  const filtered = EXAMS.filter((ex) => {
    const matchRegion = activeRegion === "All" || ex.region === activeRegion;
    const matchSearch =
      !query ||
      ex.name.toLowerCase().includes(query) ||
      ex.country.toLowerCase().includes(query) ||
      ex.shortCode.toLowerCase().includes(query) ||
      ex.acceptance.toLowerCase().includes(query);
    return matchRegion && matchSearch;
  });

  const targetObj = EXAMS.find((e) => e.id === store.state.targetExam) || EXAMS[0];
  const masteredLessons = store.state.completedLessons.length;

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">🌐 GLOBAL UNIVERSITY ENTRANCE ATLAS</div>
      <h1 class="hero-title">One unified mastery hub for college entrance exams worldwide.</h1>
      <p class="hero-desc">
        From the Digital SAT and Indonesia's UTBK-SNBT to India's JEE, China's Gaokao, UK A-Levels, and IB Diploma—explore exact exam blueprints, master first-principles study playbooks, and train inside a real CBT simulator.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button class="btn btn-primary" data-jump="study">Start Deep Study →</button>
        <button class="btn btn-secondary" data-jump="practice">Launch CBT Simulator</button>
        <button class="btn btn-ghost" data-open-exam="${esc(targetObj.id)}">
          View Target: ${esc(targetObj.flag)} ${esc(targetObj.name)}
        </button>
      </div>
      <div class="hero-stats">
        <div class="stat-chip">
          <strong>${EXAMS.length}</strong>
          <span>Global Exam Systems</span>
        </div>
        <div class="stat-chip">
          <strong>${masteredLessons}/${CURRICULUM.length}</strong>
          <span>Core Modules Mastered</span>
        </div>
        <div class="stat-chip">
          <strong>${store.state.answeredCorrectly.length}</strong>
          <span>Questions Conquered</span>
        </div>
        <div class="stat-chip">
          <strong>${store.state.streakDays}d 🔥</strong>
          <span>Active Study Streak</span>
        </div>
      </div>
    </section>

    <div class="section-heading">
      <div>
        <h2>Explore Entrance Systems by Region</h2>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:13.5px;">
          Click any exam card to inspect its section blueprint, scoring mechanics, and exam-day strategy playbook.
        </p>
      </div>
    </div>

    <div class="filter-row" id="region-filters">
      ${REGIONS.map(
        (r) => `<button class="pill ${r === activeRegion ? "active" : ""}" data-region="${esc(r)}">${esc(r)}</button>`
      ).join("")}
    </div>

    ${
      filtered.length === 0
        ? `<div class="empty-state">No entrance exams matched "<strong>${esc(query)}</strong>". Try searching "SAT", "UTBK", "JEE", "Germany", or "IB".</div>`
        : `<div class="card-grid">
            ${filtered
              .map((ex) => {
                const isTarget = store.state.targetExam === ex.id;
                const isSaved = store.state.bookmarkedExams.includes(ex.id);
                const diffDots = "●".repeat(ex.difficulty) + "○".repeat(5 - ex.difficulty);
                return `
                  <article class="card card-clickable" data-open-exam="${esc(ex.id)}">
                    <div class="card-top">
                      <span class="flag-badge">${esc(ex.flag)} ${esc(ex.country)}</span>
                      <button class="btn-ghost btn-sm" data-bookmark="${esc(ex.id)}" title="Save exam">
                        ${isSaved ? "★" : "☆"}
                      </button>
                    </div>
                    <div>
                      <h3 style="font-size:19px; margin-bottom:4px;">${esc(ex.name)}</h3>
                      <p style="margin:0; font-size:13px; color:var(--text-secondary);">${esc(ex.acceptance)}</p>
                    </div>
                    <div class="tag-row">
                      <span class="tag tag-cyan">${esc(ex.shortCode)}</span>
                      <span class="tag tag-amber">Intensity ${diffDots}</span>
                      ${isTarget ? `<span class="tag tag-lime">Active Target</span>` : ""}
                    </div>
                    <div style="margin-top:auto; padding-top:10px; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted);">
                      <span class="mono">${esc(ex.duration)}</span>
                      <span style="color:var(--accent-primary); font-weight:700;">Blueprint →</span>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>`
    }
  `;

  container.querySelectorAll("[data-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ctx.atlasRegion = btn.dataset.region;
      renderAtlasView(container, ctx);
    });
  });

  container.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => ctx.navigate(btn.dataset.jump));
  });

  container.querySelectorAll("[data-bookmark]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      store.toggleBookmarkExam(btn.dataset.bookmark);
      renderAtlasView(container, ctx);
    });
  });

  container.querySelectorAll("[data-open-exam]").forEach((el) => {
    el.addEventListener("click", () => openExamModal(el.dataset.openExam, ctx));
  });
}

export function openExamModal(examId, ctx) {
  const ex = EXAMS.find((e) => e.id === examId);
  if (!ex) return;
  const modal = document.getElementById("global-modal");
  const body = document.getElementById("global-modal-body");

  const recLessons = ex.recommendedLessons
    .map((id) => CURRICULUM.find((l) => l.id === id))
    .filter(Boolean);

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
      <div>
        <span class="flag-badge" style="margin-bottom:10px;">${esc(ex.flag)} ${esc(ex.country)} • ${esc(ex.region)}</span>
        <h2 style="font-size:26px;">${esc(ex.name)}</h2>
      </div>
      <button class="icon-btn" id="close-modal-btn" aria-label="Close">✕</button>
    </div>

    <div class="tag-row" style="margin:14px 0 18px;">
      <span class="tag tag-cyan">Score Scale: ${esc(ex.scoring)}</span>
      <span class="tag tag-amber">Format: ${esc(ex.duration)}</span>
    </div>

    <div class="callout callout-cyan" style="margin-bottom:18px;">
      <strong style="display:block; margin-bottom:4px;">Scoring Mechanics & Selection Reality</strong>
      <span style="font-size:13.5px;">${esc(ex.scoringMechanics)}</span>
    </div>

    <h3 style="font-size:16px; margin-bottom:10px;">Exam Architecture</h3>
    <div style="display:grid; gap:10px; margin-bottom:20px;">
      ${ex.sections
        .map(
          (s) => `
        <div style="background:var(--bg-elevated); border:1px solid var(--border-subtle); border-radius:12px; padding:12px 14px;">
          <strong style="color:var(--accent-primary); font-size:14px;">${esc(s.name)}</strong>
          <p style="margin:4px 0 0; font-size:13.5px; color:var(--text-secondary);">${esc(s.details)}</p>
        </div>`
        )
        .join("")}
    </div>

    <h3 style="font-size:16px; margin-bottom:10px;">Top-Percentile Strategy Playbook</h3>
    <ol class="step-list" style="margin-bottom:22px;">
      ${ex.strategyPlaybook
        .map(
          (tip, i) => `
        <li class="step-card">
          <div class="step-num">${i + 1}</div>
          <div style="font-size:14px;">${esc(tip)}</div>
        </li>`
        )
        .join("")}
    </ol>

    <h3 style="font-size:16px; margin-bottom:10px;">Recommended Core Study Modules</h3>
    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:22px;">
      ${recLessons
        .map(
          (l) => `<button class="btn btn-secondary btn-sm" data-launch-lesson="${esc(l.id)}">📘 ${esc(l.title)}</button>`
        )
        .join("")}
    </div>

    <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:flex-end; border-top:1px solid var(--border-subtle); padding-top:16px;">
      <button class="btn btn-secondary" id="set-target-btn">Set as My Target Exam</button>
      <button class="btn btn-primary" id="launch-practice-btn">Practice Questions Now →</button>
    </div>
  `;

  modal.classList.add("open");

  body.querySelector("#close-modal-btn").addEventListener("click", () => modal.classList.remove("open"));
  body.querySelector("#set-target-btn").addEventListener("click", () => {
    store.setTargetExam(ex.id);
    modal.classList.remove("open");
    ctx.syncTopbar();
    ctx.renderCurrentView();
  });
  body.querySelector("#launch-practice-btn").addEventListener("click", () => {
    modal.classList.remove("open");
    ctx.navigate("practice");
  });
  body.querySelectorAll("[data-launch-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      modal.classList.remove("open");
      ctx.activeLessonId = btn.dataset.launchLesson;
      ctx.navigate("study");
    });
  });
}
