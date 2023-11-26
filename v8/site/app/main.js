// COLLAGE shell bootstrap: theme resolution, hash routing, storage-change and
// service-worker wiring. Views are provided by the sibling modules.
import * as storage from './storage.js';
import * as content from './content.js';
import * as registerSw from './register-sw.js';
import * as i18n from './i18n.js';
import { createIcon } from './ui.js';
import { DEFAULT_EXAM_KEY } from './validate.js';

const STORAGE_UNAVAILABLE_TEXT = 'Penyimpanan perangkat tidak tersedia. Progres hanya bertahan selama tab ini terbuka.';
let studyMod = null;
let progressMod = null;
let runnerMod = null;

// Route modules load on first use: the landing shell no longer ships the whole app.
async function loadStudy() { return studyMod || (studyMod = await import('./study.js')); }
async function loadProgress() { return progressMod || (progressMod = await import('./progress.js')); }
async function loadRunner() { return runnerMod || (runnerMod = await import('./runner.js')); }

// ---------------------------------------------------------------------------
// DOM helpers
// ---------------------------------------------------------------------------

function el(tag, options = {}) {
  const node = document.createElement(tag);
  if (options.id) node.id = options.id;
  if (options.className) node.className = options.className;
  if (options.attrs) {
    for (const key of Object.keys(options.attrs)) node.setAttribute(key, (key === 'placeholder' || key === 'aria-label' || key === 'title') && typeof options.attrs[key] === 'string' ? i18n.t(options.attrs[key]) : options.attrs[key]);
  }
  if (options.text !== undefined) node.textContent = typeof options.text === 'string' ? i18n.t(options.text) : options.text;
  if (options.hidden) node.hidden = true;
  return node;
}

// ---------------------------------------------------------------------------
// Mutable shell state
// ---------------------------------------------------------------------------

let viewRootEl = null;
let statusRegionEl = null;
let storageBannerEl = null;
let updateBannerEl = null;
let currentView = null;
let renderSeq = 0;
let snapshot = null;
let storageOk = true;
let themeMode = 'light';
let swController = null;
let updateAvailable = false;
let refreshTimer = null;
let catalogCache = null;

// ctx handed to every view renderer.
const ctx = {
  navigate(hash) {
    let target = hash;
    if (!target.startsWith('#')) target = '#' + target;
    if (window.location.hash === target) {
      renderRoute();
    } else {
      window.location.hash = target;
    }
  },
  notify(text, kind) {
    notify(text, kind);
  },
  applyTheme(theme) {
    applyTheme(theme);
  },
  async applyLanguage(preference) {
    try { snapshot = await storage.readProgressSnapshot(); } catch (_) {}
    await i18n.resolveLanguage(preference || '', catalogCache);
    i18n.applyDocumentLang();
    if (viewRootEl) buildShell();
    renderRouteSyncSafe();
  },
  requestRefresh() {
    requestRefresh();
  },
  openTransfer() {
    navigate('#/settings');
    notify(i18n.t('Pengaturan → Pindahkan progres'));
  },
  getRoute() {
    return parseRouteOrNotFound();
  }
};

// ---------------------------------------------------------------------------
// Theme handling
// ---------------------------------------------------------------------------

function resolvedBackground() {
  let value = '';
  try {
    value = window.getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  } catch (_) {
    // ignore: fall back to the light default below
  }
  return value || '#F3F0E7';
}

function syncThemeColorMeta() {
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', resolvedBackground());
}

function applyThemeAttr(theme) {
  const next = theme === 'light' || theme === 'dark' || theme === 'system' ? theme : 'light';
  document.documentElement.setAttribute('data-theme', next);
  syncThemeColorMeta();
}

function applyTheme(theme) {
  themeMode = theme === 'light' || theme === 'dark' ? theme : 'system';
  applyThemeAttr(themeMode);
  if (storageOk && typeof storage.saveSettings === 'function') {
    Promise.resolve(storage.saveSettings({ theme: themeMode })).catch(() => {});
  }
}

function watchOsTheme() {
  if (typeof window.matchMedia !== 'function') return;
  let mq;
  try {
    mq = window.matchMedia('(prefers-color-scheme: dark)');
  } catch (_) {
    return;
  }
  const onChange = () => {
    if (themeMode === 'system') {
      syncThemeColorMeta();
    }
  };
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', onChange);
  } else if (typeof mq.addListener === 'function') {
    mq.addListener(onChange);
  }
}

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------

const SEG_RE = /^[A-Za-z0-9_-]+$/;

function safeSeg(value) {
  if (typeof value !== 'string') return null;
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch (_) {
    return null;
  }
  if (decoded.includes('/')) {
    const parts = decoded.split('/');
    if (parts.length > 2 || decoded.length > 200) return null;
    for (const part of parts) {
      if (!/^[a-z0-9_][a-z0-9_-]*$/.test(part)) return null;
    }
    return decoded;
  }
  return SEG_RE.test(decoded) ? decoded : null;
}

function parseRoute() {
  let hash = window.location.hash || '';
  if (hash.startsWith('#')) hash = hash.slice(1);
  let path = hash;
  let query = null;
  const qi = path.indexOf('?');
  if (qi !== -1) {
    query = new URLSearchParams(path.slice(qi + 1));
    path = path.slice(0, qi);
  }
  const emptyQuery = () => (query || new URLSearchParams());
  if (path === '' || path === '/') return { name: 'landing', params: {}, query: emptyQuery() };
  const segs = path.split('/').filter(Boolean);
  if (segs.length === 1) {
    if (segs[0] === 'beranda') return { name: 'dashboard', params: {}, query: emptyQuery() };
    if (segs[0] === 'exams') return { name: 'exams', params: {}, query: emptyQuery() };
    if (segs[0] === 'progress') return { name: 'progress', params: {}, query: emptyQuery() };
    if (segs[0] === 'settings') return { name: 'settings', params: {}, query: emptyQuery() };
    return null;
  }
  if (segs[0] === 'exam' && segs.length === 3) {
    const examKey = safeSeg(segs[1] + '/' + segs[2]);
    if (!examKey) return null;
    return { name: 'exam', params: { examKey }, query: emptyQuery() };
  }
  if (segs[0] === 'study' && segs.length === 4) {
    const examKey = safeSeg(segs[1] + '/' + segs[2]);
    const lessonId = safeSeg(segs[3]);
    if (!examKey || !lessonId) return null;
    return { name: 'study', params: { examKey, lessonId }, query: emptyQuery() };
  }
  if (segs[0] === 'practice' && segs.length === 3) {
    const examKey = safeSeg(segs[1] + '/' + segs[2]);
    if (!examKey) return null;
    return { name: 'practice', params: { examKey }, query: emptyQuery() };
  }
  if (segs[0] === 'run' && segs.length === 2) {
    const attemptId = safeSeg(segs[1]);
    if (!attemptId) return null;
    return { name: 'run', params: { attemptId }, query: emptyQuery() };
  }
  if (segs[0] === 'result' && segs.length === 2) {
    const attemptId = safeSeg(segs[1]);
    if (!attemptId) return null;
    return { name: 'result', params: { attemptId }, query: emptyQuery() };
  }
  return null;
}

function parseRouteOrNotFound() {
  return parseRoute() || { name: 'notfound', params: {}, query: new URLSearchParams() };
}

function navDestForRoute(route) {
  switch (route.name) {
    case 'landing':
    case 'dashboard':
      return 'beranda';
    case 'exams':
    case 'study':
    case 'practice':
      return 'belajar';
    case 'exam':
    case 'run':
      return 'tryout';
    case 'result':
    case 'progress':
      return 'progres';
    default:
      return null;
  }
}

function titleForRoute(route) {
  switch (route.name) {
    case 'landing':
      return 'COLLAGE · ' + i18n.t('Pilih ujian');
    case 'dashboard':
      return 'COLLAGE · ' + i18n.t('Beranda');
    case 'exams':
    case 'study':
      return 'COLLAGE · ' + i18n.t('Belajar');
    case 'practice':
      return 'COLLAGE · ' + i18n.t('Latihan');
    case 'exam':
    case 'run':
      return 'COLLAGE · ' + i18n.t('Tryout');
    case 'result':
      return 'COLLAGE · ' + i18n.t('Hasil');
    case 'progress':
      return 'COLLAGE · ' + i18n.t('Progres');
    case 'settings':
      return 'COLLAGE · ' + i18n.t('Pengaturan');
    default:
      return 'COLLAGE';
  }
}

// ---------------------------------------------------------------------------
// Notifications and refresh
// ---------------------------------------------------------------------------

function notify(text, kind) {
  if (!statusRegionEl) return;
  statusRegionEl.textContent = text;
  if (kind === 'error') statusRegionEl.setAttribute('data-kind', 'error');
  else if (kind === 'success') statusRegionEl.setAttribute('data-kind', 'success');
  else statusRegionEl.removeAttribute('data-kind');
}

function requestRefresh() {
  const route = parseRoute();
  if (route && route.name === 'run') return;
  renderRoute();
}

function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    const route = parseRoute();
    if (!route || route.name !== 'run') requestRefresh();
  }, 200);
}

// ---------------------------------------------------------------------------
// Shell construction
// ---------------------------------------------------------------------------

function buildShell() {
  const app = document.getElementById('app');
  if (!app) return;
  app.replaceChildren();

  const shell = el('div', { className: 'app-shell' });

  // Sidebar (desktop) and mobile topbar.
  const sidebar = el('aside', { className: 'sidebar' });
  const brand = el('p', { className: 'brand' });
  brand.append(el('span', { className: 'brand-mark', text: 'C' }), document.createTextNode('COLLAGE'));
  const sideNav = el('nav', { className: 'side-nav', attrs: { 'aria-label': 'Navigasi utama' } });
  const headerBtn = el('button', { className: 'btn btn-secondary header-btn', text: 'Pengaturan' });
  headerBtn.prepend(createIcon('settings', 18));
  headerBtn.addEventListener('click', () => ctx.navigate('#/settings'));
  sidebar.append(brand, sideNav, headerBtn);

  const topbar = el('div', { className: 'mobile-topbar' });
  const topBrand = el('p', { className: 'brand' });
  topBrand.append(el('span', { className: 'brand-mark', text: 'C' }), document.createTextNode('COLLAGE'));
  const topBtn = el('button', { className: 'btn btn-secondary header-btn', text: 'Pengaturan' });
  topBtn.prepend(createIcon('settings', 18));
  topBtn.addEventListener('click', () => ctx.navigate('#/settings'));
  topbar.append(topBrand, topBtn);

  // Bottom nav and side nav share destinations.
  const examKey = (snapshot && snapshot.settings && snapshot.settings.selectedExamKey) || DEFAULT_EXAM_KEY;
  const navItems = [
    { href: '#/beranda', label: 'Beranda', dest: 'beranda', icon: 'home' },
    { href: '#/exams', label: 'Belajar', dest: 'belajar', icon: 'book' },
    { href: '#/exam/' + examKey, label: 'Tryout', dest: 'tryout', icon: 'clipboard' },
    { href: '#/progress', label: 'Progres', dest: 'progres', icon: 'chart' }
  ];
  const bottomNav = el('nav', { className: 'bottom-nav', attrs: { 'aria-label': 'Navigasi utama' } });
  for (const item of navItems) {
    const link = el('a', { className: 'nav-link', attrs: { href: item.href, 'data-dest': item.dest } });
    link.append(createIcon(item.icon, 20), el('span', { text: item.label }));
    sideNav.append(link);
    const bottomLink = el('a', { className: 'nav-link', attrs: { href: item.href, 'data-dest': item.dest } });
    bottomLink.append(createIcon(item.icon, 20), el('span', { text: item.label }));
    bottomNav.append(bottomLink);
  }

  sidebar.append(el('p', { className: 'muted supporting sidebar-note', text: 'Belajar mandiri, tanpa akun. Progres tersimpan di perangkat ini.' }));

  // Main region with the view root and status region.
  const main = el('main', { id: 'main', className: 'main-content', attrs: { tabindex: '-1' } });
  viewRootEl = el('div', { id: 'view-root' });
  statusRegionEl = el('div', { id: 'status-region', className: 'status-region', attrs: { role: 'status', 'aria-live': 'polite' } });
  statusRegionEl.textContent = '';
  storageBannerEl = el('div', { id: 'storage-banner', className: 'storage-banner', hidden: true });
  const updateBanner = el('div', { id: 'update-banner', className: 'update-banner', hidden: true });
  updateBannerEl = updateBanner;
  const ubStatus = el('p', { className: 'update-banner-status' });
  const ubButton = el('button', { className: 'btn btn-primary update-banner-action', text: 'Muat ulang untuk pembaruan' });
  const ubNote = el('p', { className: 'muted update-banner-note' });
  updateBanner.append(ubStatus, ubButton, ubNote);
  ubButton.addEventListener('click', () => {
    if (swController && typeof swController.applyUpdate === 'function') swController.applyUpdate();
  });
  main.append(viewRootEl, statusRegionEl, storageBannerEl, updateBanner);

  const footer = el('footer', { className: 'footer' });
  footer.append(el('p', { text: 'Hasil latihan — bukan skor resmi ujian.' }));
  footer.append(el('p', { text: 'Progres lokal bukan vault terenkripsi.' }));
  main.append(footer);

  shell.append(sidebar, topbar, bottomNav, main);
  app.append(shell);
}

function setStorageBanner(available) {
  if (!storageBannerEl) return;
  if (available) {
    storageBannerEl.hidden = true;
  } else {
    storageBannerEl.hidden = false;
    storageBannerEl.textContent = i18n.t(STORAGE_UNAVAILABLE_TEXT);
  }
}

// ---------------------------------------------------------------------------
// View lifecycle
// ---------------------------------------------------------------------------

function destroyView(view) {
  if (!view || typeof view.destroy !== 'function') return;
  try {
    const maybe = view.destroy();
    if (maybe && typeof maybe.then === 'function') maybe.catch(() => {});
  } catch (err) {
    console.warn('view destroy failed:', err && (err.message || err));
  }
}

function scrollTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  } catch (_) {
    window.scrollTo(0, 0);
  }
}

function focusFirstHeading() {
  if (!viewRootEl) return;
  const h1 = viewRootEl.querySelector('h1');
  if (h1) {
    try {
      h1.setAttribute('tabindex', '-1');
      h1.focus();
    } catch (_) {
      // ignore: focus is best-effort
    }
    return;
  }
  const mainEl = document.getElementById('main');
  if (mainEl) {
    try {
      mainEl.focus();
    } catch (_) {
      // ignore: focus is best-effort
    }
  }
}

function updateNavHrefs() {
  const examKey = (snapshot && snapshot.settings && snapshot.settings.selectedExamKey) || DEFAULT_EXAM_KEY;
  for (const link of document.querySelectorAll('.side-nav .nav-link[data-dest="tryout"], .bottom-nav .nav-link[data-dest="tryout"]')) {
    link.setAttribute('href', '#/exam/' + examKey);
  }
}

function updateNavForRoute(route) {
  const dest = navDestForRoute(route);
  const links = document.querySelectorAll('.side-nav .nav-link, .bottom-nav .nav-link');
  for (const link of links) {
    const linkDest = link.getAttribute('data-dest');
    if (linkDest === null) continue;
    if (dest !== null && linkDest === dest) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function updateTitleForRoute(route) {
  document.title = titleForRoute(route);
}

function renderNotFound(root) {
  const wrap = el('div', { className: 'empty' });
  const h1 = el('h1', { text: 'Halaman tidak ditemukan' });
  const p = el('p', { className: 'muted' });
  p.textContent = i18n.t('Halaman yang diminta tidak tersedia.');
  const home = el('a', { href: '#/beranda', text: 'Beranda' });
  wrap.append(h1, p, home);
  root.append(wrap);
  return wrap;
}

function renderError(root) {
  const wrap = el('div', { className: 'banner banner-error' });
  const h1 = el('h1', { text: 'Terjadi kesalahan' });
  const p = el('p');
  p.textContent = i18n.t('Terjadi kesalahan saat memuat halaman.');
  const retry = el('button', { className: 'btn btn-primary', text: 'Retry' });
  retry.addEventListener('click', () => renderRoute());
  const home = el('a', { href: '#/beranda', text: 'Beranda' });
  wrap.append(h1, p, retry, home);
  root.append(wrap);
  return wrap;
}

// ---------------------------------------------------------------------------
// Route renderers
// ---------------------------------------------------------------------------

function resolveRenderer(route, host) {
  switch (route.name) {
    case 'landing':
      return async () => (await loadStudy()).renderLanding(host, ctx);
    case 'dashboard':
      return async () => (await loadStudy()).renderDashboard(host, ctx);
    case 'exams':
      return async () => (await loadStudy()).renderExams(host, ctx);
    case 'exam':
      return async () => (await loadStudy()).renderExam(host, ctx, route.params.examKey);
    case 'study':
      return async () => (await loadStudy()).renderLesson(host, ctx, route.params.examKey, route.params.lessonId);
    case 'practice':
      return async () => (await loadStudy()).renderPracticeSetup(host, ctx, route.params.examKey);
    case 'run':
      return async () => (await loadRunner()).renderRun(host, ctx, route.params.attemptId);
    case 'result':
      return async () => (await loadProgress()).renderResult(host, ctx, route.params.attemptId);
    case 'progress':
      return async () => (await loadProgress()).renderProgress(host, ctx);
    case 'settings':
      return async () => (await loadProgress()).renderSettings(host, ctx);
    default:
      return null;
  }
}

async function renderRoute() {
  const route = parseRouteOrNotFound();
  const seq = ++renderSeq;
  destroyView(currentView);
  currentView = null;
  if (!viewRootEl) return;
  viewRootEl.replaceChildren();
  // Each route render gets its own host element: when the route changes, the
  // old host is detached so a slow async view notices `!root.isConnected` and
  // stops painting over the newer view.
  const host = el('div', { className: 'view-host' });
  viewRootEl.append(host);
  updateNavHrefs();
  updateNavForRoute(route);
  updateTitleForRoute(route);
  let view = null;
  try {
    const renderer = resolveRenderer(route, host);
    if (!renderer) {
      view = renderNotFound(host);
    } else {
      const maybe = await renderer();
      if (seq !== renderSeq) return;
      if (maybe && typeof maybe === 'object' && typeof maybe.destroy === 'function') {
        view = maybe;
      }
    }
  } catch (err) {
    console.error('route render failed:', err && (err.stack || err.message || err));
    if (seq === renderSeq && host.isConnected) view = renderError(host);
  }
  if (seq !== renderSeq) return;
  currentView = view;
  scrollTop();
  focusFirstHeading();
  refreshUpdateBanner(route);
}

function renderRouteSyncSafe() {
  renderRoute().catch((err) => {
    console.warn('route render rejected:', err && (err.message || err));
  });
}

// ---------------------------------------------------------------------------
// Route change listener
// ---------------------------------------------------------------------------

window.addEventListener('hashchange', () => {
  renderRouteSyncSafe();
});

// ---------------------------------------------------------------------------
// Service worker wiring
// ---------------------------------------------------------------------------

function showUpdateAvailable() {
  updateAvailable = true;
  const status = updateBannerEl && updateBannerEl.querySelector('.update-banner-status');
  if (status) status.textContent = i18n.t('Pembaruan tersedia');
  refreshUpdateBanner(parseRouteOrNotFound());
}

function setUpdateBannerHidden() {
  if (updateBannerEl) updateBannerEl.hidden = true;
}

function refreshUpdateBanner(route) {
  if (!updateBannerEl) return;
  updateBannerEl.hidden = !updateAvailable;
  if (!updateAvailable) return;
  const status = updateBannerEl.querySelector('.update-banner-status');
  if (status) status.textContent = i18n.t('Pembaruan tersedia');
  const action = updateBannerEl.querySelector('.update-banner-action');
  if (action) {
    const routeIsRun = !!(route && route.name === 'run');
    if (routeIsRun) {
      action.textContent = i18n.t('Selesaikan sesi aktif sebelum memperbarui.');
      action.disabled = true;
    } else {
      action.textContent = i18n.t('Muat ulang untuk pembaruan');
      action.disabled = false;
    }
  }
  const note = updateBannerEl.querySelector('.update-banner-note');
  if (note) {
    note.textContent = route && route.name === 'run' ? i18n.t('Selesaikan sesi aktif sebelum memperbarui.') : '';
  }
}

function initServiceWorker() {
  if (typeof registerSw.initServiceWorker !== 'function') return;
  const handlers = {
    onUpdateAvailable() {
      showUpdateAvailable();
    },
    onUpdateActivated() {
      updateAvailable = false;
      setUpdateBannerHidden();
    },
    onOfflineReady() {
      // offline readiness is surfaced by the app views
    },
    onRegistrationError(err) {
      console.warn('Service worker registration failed:', err && (err.message || err));
    }
  };
  try {
    swController = registerSw.initServiceWorker(handlers) || null;
  } catch (err) {
    console.warn('Service worker init failed:', err && (err.message || err));
  }
}

// ---------------------------------------------------------------------------
// Deadline reconciliation
// ---------------------------------------------------------------------------

function reconcileDeadlineResult(result) {
  if (!result || !result.finalized) return;
  const attemptId = result.attemptId || (result.session && result.session ? result.session.id : null);
  notify(i18n.t('Waktu tryout habis. Hasil tersimpan.'), 'success');
  if (!attemptId) return;
  const route = parseRoute();
  if (route && route.name === 'run' && route.params && route.params.attemptId === attemptId) {
    ctx.navigate('#/result/' + attemptId);
  } else {
    requestRefresh();
  }
}

async function reconcileDeadlines() {
  if (!snapshot || !snapshot.session || snapshot.session.status !== 'active') return;
  try {
    const runner = await loadRunner();
    const result = await runner.reconcileActiveSession();
    reconcileDeadlineResult(result);
  } catch (err) {
    console.warn('reconcileActiveSession failed:', err && (err.message || err));
  }
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

async function bootstrap() {
  let settings = null;
  try {
    if (typeof storage.isStorageAvailable === 'function' && !storage.isStorageAvailable()) {
      throw new Error('storage unavailable');
    }
    if (typeof storage.openStore === 'function') await storage.openStore();
    if (typeof storage.readProgressSnapshot === 'function') {
      const snap = await storage.readProgressSnapshot();
      if (snap) {
        snapshot = snap;
        if (snap.settings) settings = snap.settings;
      }
    }
  } catch (err) {
    storageOk = false;
    console.warn('Storage unavailable:', err && (err.message || err));
  }
  setStorageBanner(storageOk);
  themeMode = settings && ['light', 'dark', 'system'].includes(settings.theme) ? settings.theme : 'light';
  applyThemeAttr(themeMode);

  // Resolve UI language before first paint: explicit setting, else IP country
  // native language, else browser language, else English.
  try { catalogCache = await content.loadCatalog(); } catch (_) { catalogCache = []; }
  if (settings && settings.textSize === 'large') document.documentElement.setAttribute('data-text-size', 'large');
  try { await i18n.resolveLanguage(settings && settings.language ? settings.language : '', catalogCache); } catch (_) {}
  i18n.applyDocumentLang();

  buildShell();

  window.addEventListener('focus', () => {
    reconcileDeadlines();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') reconcileDeadlines();
  });

  if (typeof storage.onStorageChange === 'function') {
    storage.onStorageChange(async () => {
      try { snapshot = await storage.readProgressSnapshot(); } catch (_) {}
      updateNavHrefs();
      scheduleRefresh();
    });
  }

  initServiceWorker();
  watchOsTheme();

  await reconcileDeadlines();
  renderRouteSyncSafe();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    bootstrap().catch((err) => {
      console.warn('bootstrap failed:', err && (err.message || err));
    });
  });
} else {
  bootstrap().catch((err) => {
    console.warn('bootstrap failed:', err && (err.message || err));
  });
}
