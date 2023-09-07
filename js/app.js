import { EXAMS } from "./data/exams.js";
import { CURRICULUM } from "./data/curriculum.js";
import { QUESTIONS } from "./data/questions.js";
import { FLASHCARDS } from "./data/flashcards.js";
import { store } from "./store.js";
import { esc } from "./escape.js";
import { renderAtlasView } from "./views/atlasView.js";
import { renderStudyView } from "./views/studyView.js";
import { renderPracticeView, cleanupPracticeTimer, handlePracticeKey } from "./views/practiceView.js";
import { renderVaultView } from "./views/vaultView.js";
import { renderPlannerView } from "./views/plannerView.js";

const VIEWS = {
  atlas: renderAtlasView,
  study: renderStudyView,
  practice: renderPracticeView,
  vault: renderVaultView,
  planner: renderPlannerView
};

const ctx = {
  currentView: "atlas",
  atlasRegion: "All",
  activeLessonId: CURRICULUM[0].id,
  searchQuery: "",

  escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },

  navigate(viewName) {
    if (!VIEWS[viewName]) return;
    if (this.currentView === "practice" && viewName !== "practice") {
      cleanupPracticeTimer();
    }
    this.currentView = viewName;
    window.location.hash = viewName;
    this.syncNavActive();
    this.renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  syncNavActive() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === this.currentView);
    });
  },

  syncTopbar() {
    const select = document.getElementById("global-target-select");
    if (select) select.value = store.state.targetExam;
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.textContent = store.state.theme === "dark" ? "☀️" : "🌙";
  },

  syncSidebarProgress() {
    const pct = Math.round((store.state.completedLessons.length / CURRICULUM.length) * 100);
    const bar = document.getElementById("sidebar-progress-fill");
    const label = document.getElementById("sidebar-progress-pct");
    if (bar) bar.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
  },

  renderCurrentView() {
    const root = document.getElementById("view-root");
    if (!root) return;
    VIEWS[this.currentView](root, this);
  }
};

function init() {
  // Sync dynamic sidebar badge counts
  const badgeMap = {
    "badge-atlas": EXAMS.length,
    "badge-study": CURRICULUM.length,
    "badge-practice": QUESTIONS.length,
    "badge-vault": FLASHCARDS.length
  };
  Object.entries(badgeMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  });

  // Apply saved theme
  document.documentElement.setAttribute("data-theme", store.state.theme);

  // Populate global exam switcher
  const targetSelect = document.getElementById("global-target-select");
  if (targetSelect) {
    targetSelect.innerHTML = EXAMS.map(
      (e) => `<option value="${esc(e.id)}">${esc(e.flag)} ${esc(e.shortCode)}</option>`
    ).join("");
    targetSelect.value = store.state.targetExam;
    targetSelect.addEventListener("change", (e) => {
      store.setTargetExam(e.target.value);
      ctx.renderCurrentView();
    });
  }

  // Navigation buttons (desktop + mobile)
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => ctx.navigate(btn.dataset.nav));
  });

  // Theme toggle
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    store.toggleTheme();
    ctx.syncTopbar();
  });

  // Global search
  const searchInput = document.getElementById("global-search-input");
  searchInput?.addEventListener("input", (e) => {
    ctx.searchQuery = e.target.value;
    ctx.renderCurrentView();
  });

  // Modal backdrop click-outside close
  const modal = document.getElementById("global-modal");
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === "Escape") {
      modal?.classList.remove("open");
      return;
    }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "/") {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key.toLowerCase() === "t") {
      store.toggleTheme();
      ctx.syncTopbar();
    } else if (ctx.currentView === "practice") {
      const root = document.getElementById("view-root");
      handlePracticeKey(e.key, root, ctx);
    }
  });

  // Hash routing support
  const applyHash = () => {
    const hash = window.location.hash.replace("#", "");
    if (!VIEWS[hash] || hash === ctx.currentView) return;
    ctx.currentView = hash;
    ctx.syncNavActive();
    ctx.renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const initialHash = window.location.hash.replace("#", "");
  if (VIEWS[initialHash]) ctx.currentView = initialHash;
  window.addEventListener("hashchange", applyHash);

  ctx.syncTopbar();
  ctx.syncSidebarProgress();
  ctx.syncNavActive();
  ctx.renderCurrentView();
}

document.addEventListener("DOMContentLoaded", init);
