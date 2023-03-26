// COLLAGE — scoped service worker. Scope is the app base (/COLLAGE/).
// Shell cache: collage-shell-<release>; content cache: collage-content-<version>.
// Precache only the shell/modules/catalog/blueprint/icon, never question banks.
const SHELL_RELEASE = '2027-r1-v4';
const SHELL_CACHE = `collage-shell-${SHELL_RELEASE}`;
const CONTENT_PREFIX = 'collage-content-';

const SHELL_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './icon.svg',
  './manifest.webmanifest',
  './app/main.js',
  './app/validate.js',
  './app/content.js',
  './app/exam.js',
  './app/storage.js',
  './app/transfer.js',
  './app/transfer-worker.js',
  './app/study.js',
  './app/runner.js',
  './app/progress.js',
  './app/register-sw.js',
  './app/ui.js',
  './app/figures.js',
  './app/geo.js',
  './app/integrity.js',
  './data/catalog.json',
  './data/id/utbk-snbt/2027-r1/blueprint.json'
];

const CONTENT_VERSION_RE = /^[a-z0-9_][a-z0-9_-]*$/;
const SAFE_DATA_PATH_RE = /^data\/(?:[a-z0-9_-]+\/)+[a-z0-9_-]+(?:\.json)?$/;

self.addEventListener('install', (event) => {
  // Do not skipWaiting: a new shell waits until the user activates it.
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    for (const asset of SHELL_ASSETS) {
      const url = new URL(asset, self.registration.scope).href;
      const response = await fetch(url, { cache: 'reload' });
      if (!response || !response.ok) throw new Error(`Precache gagal: ${asset}`);
      await cache.put(url, response);
    }
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const stale = keys.filter((key) => key.startsWith('collage-shell-') && key !== SHELL_CACHE);
    await Promise.all(stale.map((key) => caches.delete(key)));
    // Do not call clients.claim(): a newly activated shell takes control on the
    // next navigation after the user activates it (contract §9).
  })());
});

function scopePath() {
  try {
    return new URL(self.registration.scope).pathname;
  } catch (_) {
    return '/COLLAGE/';
  }
}

function isInScope(url) {
  if (url.origin !== self.location.origin) return false;
  return url.pathname.startsWith(scopePath());
}

function contentCacheName(version) {
  return CONTENT_PREFIX + version;
}

function contentVersionFromPath(pathname) {
  const match = /\/data\/[a-z0-9_-]+\/[a-z0-9_-]+\/([a-z0-9_][a-z0-9_-]*)\//.exec(pathname);
  return match ? match[1] : null;
}

async function matchContent(requestUrl) {
  const keys = await caches.keys();
  for (const key of keys) {
    if (!key.startsWith(CONTENT_PREFIX)) continue;
    const cache = await caches.open(key);
    const hit = await cache.match(requestUrl);
    if (hit) return hit;
  }
  return undefined;
}

async function matchShell(assetUrl) {
  const cache = await caches.open(SHELL_CACHE);
  return cache.match(assetUrl);
}

function offlineJson(message) {
  return new Response(JSON.stringify({ error: message }), {
    status: 503,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  let url;
  try {
    url = new URL(request.url);
  } catch (_) {
    return;
  }
  if (!isInScope(url)) return;

  // Content JSON under data/: cache-first across content caches, then network.
  if (url.pathname.includes('/data/')) {
    event.respondWith((async () => {
      const cached = await matchContent(url.href);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok && response.type === 'basic') {
          const version = contentVersionFromPath(url.pathname);
          if (version) {
            const cache = await caches.open(contentCacheName(version));
            await cache.put(url.href, response.clone());
          }
        }
        return response;
      } catch (_) {
        return offlineJson('Materi belum tersedia offline');
      }
    })());
    return;
  }

  // Navigation requests: network first, fall back to cached index.html only.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) return response;
        const cached = await matchShell(new URL('./index.html', self.registration.scope).href);
        if (cached) return cached;
        return response;
      } catch (_) {
        const cached = await matchShell(new URL('./index.html', self.registration.scope).href);
        if (cached) return cached;
        return new Response('COLLAGE tidak tersedia offline.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // Shell assets: cache-first from the active release cache, then network.
  event.respondWith((async () => {
    const cached = await matchShell(url.href);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        const cache = await caches.open(SHELL_CACHE);
        await cache.put(url.href, response.clone());
      }
      return response;
    } catch (_) {
      // Missing JSON/JS/assets never receive index.html as a fallback.
      return new Response('Aset tidak tersedia offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

// ---------------------------------------------------------------------------
// Message API
// ---------------------------------------------------------------------------

function replyPort(event, payload) {
  if (event.ports && event.ports[0]) event.ports[0].postMessage(payload);
}

function normalizeDataPath(candidate) {
  if (typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 500) return null;
  if (/^[a-z]+:/i.test(candidate) || candidate.startsWith('//') || candidate.includes('\\') || candidate.includes('..') || candidate.includes('?')) {
    return null;
  }
  const relative = candidate.replace(/^\.\//, '');
  if (!SAFE_DATA_PATH_RE.test(relative)) return null;
  return relative;
}

async function precacheExam(urls, contentVersion) {
  if (!CONTENT_VERSION_RE.test(contentVersion)) {
    return { ok: false, failed: urls || [] };
  }
  const cache = await caches.open(contentCacheName(contentVersion));
  const failed = [];
  const cached = [];
  for (const candidate of urls) {
    const relative = normalizeDataPath(candidate);
    if (!relative) {
      failed.push(candidate);
      continue;
    }
    const url = new URL(relative, self.registration.scope).href;
    if (!isInScope(new URL(url))) {
      failed.push(candidate);
      continue;
    }
    try {
      const response = await fetch(url, { cache: 'reload' });
      if (!response || !response.ok) {
        failed.push(candidate);
        continue;
      }
      await cache.put(url, response);
      cached.push(relative);
    } catch (_) {
      failed.push(candidate);
    }
  }
  return { ok: failed.length === 0, cached, failed };
}

async function checkPrecache(urls, contentVersion) {
  if (!CONTENT_VERSION_RE.test(contentVersion)) return { ok: false, missing: urls || [] };
  const cache = await caches.open(contentCacheName(contentVersion));
  const missing = [];
  for (const candidate of urls) {
    const relative = normalizeDataPath(candidate);
    if (!relative) {
      missing.push(candidate);
      continue;
    }
    const url = new URL(relative, self.registration.scope).href;
    const hit = await cache.match(url);
    if (!hit) missing.push(candidate);
  }
  return { ok: missing.length === 0, missing };
}

self.addEventListener('message', (event) => {
  const data = event && event.data;
  if (!data || typeof data.type !== 'string') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_RELEASE') {
    replyPort(event, { ok: true, release: SHELL_RELEASE });
    return;
  }
  if (data.type === 'CLEAR_CONTENT_CACHES') {
    event.waitUntil((async () => {
      const keys = await caches.keys();
      const contentKeys = keys.filter((key) => key.startsWith(CONTENT_PREFIX));
      await Promise.all(contentKeys.map((key) => caches.delete(key)));
      replyPort(event, { ok: true });
    })());
    return;
  }
  if (data.type === 'PRECACHE_EXAM') {
    event.waitUntil((async () => {
      try {
        const result = await precacheExam(Array.isArray(data.urls) ? data.urls : [], String(data.contentVersion || ''));
        replyPort(event, result);
      } catch (err) {
        replyPort(event, { ok: false, failed: Array.isArray(data.urls) ? data.urls : [], error: err && err.message });
      }
    })());
    return;
  }
  if (data.type === 'CHECK_PRECACHE') {
    event.waitUntil((async () => {
      try {
        const result = await checkPrecache(Array.isArray(data.urls) ? data.urls : [], String(data.contentVersion || ''));
        replyPort(event, result);
      } catch (err) {
        replyPort(event, { ok: false, missing: Array.isArray(data.urls) ? data.urls : [], error: err && err.message });
      }
    })());
  }
});
