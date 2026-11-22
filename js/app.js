import { TRACKS } from "./data/tracks.js";
import { CURRICULUM } from "./data/curriculum.js";
import { QUESTION_MANIFEST } from "./data/questions.js";
import { REELS } from "./data/reels.js";
import { store } from "./store.js";
import { initBloodEngine, getRankTier } from "./engine/bloodBridge.js";
import { renderHomeView } from "./views/homeView.js";
import { renderReelsView, scrollReelsByKey } from "./views/reelsView.js";
import { renderStudyView } from "./views/studyView.js";
import { renderPracticeView, cleanupPracticeTimer, handlePracticeKey } from "./views/practiceView.js";
import { renderRankView } from "./views/rankView.js";
import { renderGlossaryView } from "./views/glossaryView.js";
import { GLOSSARY } from "./data/glossary.js";
import { renderPassingView } from "./views/passingView.js";
import { renderCheatView } from "./views/cheatView.js";
import { renderRoadmapView } from "./views/roadmapView.js";
import { renderProgressView } from "./views/progressView.js";
import { renderFaqView } from "./views/faqView.js";
import { maybeShowWelcome } from "./views/welcome.js";
import { maybeShowChangelog, openChangelog } from "./views/changelog.js";
import { bindGlobalSearch } from "./globalSearch.js";

const VIEWS = {
  home: renderHomeView,
  reels: renderReelsView,
  study: renderStudyView,
  practice: renderPracticeView,
  rank: renderRankView,
  glossary: renderGlossaryView,
  passing: renderPassingView,
  roadmap: renderRoadmapView,
  cheat: renderCheatView,
  progres: renderProgressView,
  faq: renderFaqView
};

const ctx = {
  currentView: "home",
  activeLessonId: CURRICULUM[0].id,
  searchQuery: "",

  escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },

  navigate(viewName) {
    if (!VIEWS[viewName]) return;
    if (this.currentView === "practice" && viewName !== "practice") cleanupPracticeTimer();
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

  syncFromHash() {
    const viewName = window.location.hash.replace("#", "");
    if (!VIEWS[viewName] || viewName === this.currentView) return;
    if (this.currentView === "practice") cleanupPracticeTimer();
    this.currentView = viewName;
    this.syncNavActive();
    this.renderCurrentView();
    window.scrollTo({ top: 0 });
  },

  syncTopbar() {
    const sel = document.getElementById("global-focus-select");
    if (sel) sel.value = store.state.focusTrack;
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.textContent = store.state.theme === "dark" ? "☀️" : "🌙";
  },

  syncSidebarProgress() {
    const pct = CURRICULUM.length ? Math.round((store.state.completedLessons.length / CURRICULUM.length) * 100) : 0;
    const tier = getRankTier(store.state.totalXp);
    const bar = document.getElementById("sidebar-progress-fill");
    const label = document.getElementById("sidebar-progress-pct");
    const xpEl = document.getElementById("sidebar-xp-badge");
    if (bar) bar.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
    if (xpEl) xpEl.textContent = `${tier.badge} ${store.state.totalXp} XP`;
  },

  renderCurrentView() {
    const root = document.getElementById("view-root");
    if (root) VIEWS[this.currentView](root, this);
  }
};

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("[COLLAGE] Service worker registration skipped:", err.message);
    });
  });
}

function setupPwa() {
  const banner = document.getElementById("offline-banner");
  const syncOffline = () => {
    if (!banner) return;
    banner.style.display = navigator.onLine ? "none" : "block";
    if (!navigator.onLine) banner.innerHTML = `<div class="card-body" style="font-size:13px;">📡 <strong>Kamu sedang offline.</strong> Materi yang sudah pernah dibuka tetap bisa dipelajari.</div>`;
  };
  window.addEventListener("online", syncOffline);
  window.addEventListener("offline", syncOffline);
  syncOffline();

  const installBtn = document.getElementById("install-btn");
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = "grid";
  });
  installBtn?.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.style.display = "none";
  });
  window.addEventListener("appinstalled", () => { if (installBtn) installBtn.style.display = "none"; });
}

async function init() {
  await initBloodEngine();
  setupPwa();
  registerServiceWorker();

  const badges = {
    "badge-home": TRACKS.length,
    "badge-reels": REELS.length,
    "badge-study": CURRICULUM.length,
    "badge-practice": QUESTION_MANIFEST.total,
    "badge-glossary": GLOSSARY.length
  };
  Object.entries(badges).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  });

  document.documentElement.setAttribute("data-theme", store.state.theme);
  document.documentElement.setAttribute("data-lite", store.state.liteMode ? "1" : "0");

  const focusSelect = document.getElementById("global-focus-select");
  if (focusSelect) {
    focusSelect.innerHTML = TRACKS.map((t) => `<option value="${t.id}">${t.icon} ${t.shortCode}</option>`).join("");
    focusSelect.value = store.state.focusTrack;
    focusSelect.addEventListener("change", (e) => {
      store.setFocusTrack(e.target.value);
      ctx.renderCurrentView();
    });
  }

  document.querySelectorAll("[data-nav]").forEach((btn) => btn.addEventListener("click", () => ctx.navigate(btn.dataset.nav)));
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => { store.toggleTheme(); ctx.syncTopbar(); });
  document.getElementById("lite-toggle-btn")?.addEventListener("click", () => { store.toggleLiteMode(); ctx.syncTopbar(); });

  const searchInput = document.getElementById("global-search-input");
  searchInput?.addEventListener("input", (e) => { ctx.searchQuery = e.target.value; ctx.renderCurrentView(); });
  bindGlobalSearch(ctx);

  const modal = document.getElementById("global-modal");
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

  const openShortcuts = () => {
    const body = document.getElementById("global-modal-body");
    if (!modal || !body) return;
    body.innerHTML = `
      <div style="padding:22px;">
        <span class="tag tag-cyan">⌨️ PINTASAN KEYBOARD</span>
        <h3 style="margin:10px 0 14px;">Pintasan cepat</h3>
        <div style="display:grid; gap:8px; font-size:14px;">
          ${[["/", "Fokus ke kolom pencarian"], ["T", "Ganti tema terang/gelap"], ["L", "Mode ringan — matikan efek"], ["1 – 5", "Pilih jawaban saat tryout"], ["N", "Soal berikutnya"], ["Esc", "Tutup dialog"], ["?", "Buka pintasan ini"]].map(([k, d]) => `
            <div style="display:flex; gap:12px; align-items:center;">
              <kbd style="min-width:58px; text-align:center; padding:3px 8px; border:1px solid var(--border-strong); border-radius:8px; font-weight:700;">${k}</kbd>
              <span style="color:var(--text-secondary);">${d}</span>
            </div>`).join("")}
        </div>
        <button class="btn-primary" style="margin-top:18px;" onclick="document.getElementById('global-modal').classList.remove('open')">Tutup</button>
      </div>`;
    modal.classList.add("open");
  };
  const showChangelog = () => openChangelog(modal, document.getElementById("global-modal-body"));
  document.getElementById("changelog-btn")?.addEventListener("click", showChangelog);
  const iconBtn = document.getElementById("changelog-icon-btn");
  if (iconBtn) iconBtn.style.display = window.matchMedia("(max-width: 960px)").matches ? "inline-flex" : "none";
  iconBtn?.addEventListener("click", showChangelog);

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === "Escape") { modal?.classList.remove("open"); return; }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "/") { e.preventDefault(); searchInput?.focus(); }
    else if (e.key === "?") { openShortcuts(); }
    else if (e.key.toLowerCase() === "t") { store.toggleTheme(); ctx.syncTopbar(); }
    else if (e.key.toLowerCase() === "l") { store.toggleLiteMode(); ctx.syncTopbar(); }
    else if (ctx.currentView === "reels") { scrollReelsByKey(e.key); }
    else if (ctx.currentView === "practice") { handlePracticeKey(e.key, document.getElementById("view-root"), ctx); }
  });

  const hash = window.location.hash.replace("#", "");
  if (VIEWS[hash]) ctx.currentView = hash;

  ctx.syncTopbar();
  ctx.syncSidebarProgress();
  ctx.syncNavActive();
  ctx.renderCurrentView();
  window.addEventListener("hashchange", () => ctx.syncFromHash());

  maybeShowWelcome(store, modal, document.getElementById("global-modal-body"));
  maybeShowChangelog(store, modal, document.getElementById("global-modal-body"));
}

document.addEventListener("DOMContentLoaded", init);
