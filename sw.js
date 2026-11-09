// COLLAGE — scoped offline Service Worker (relative URLs only; no personal repo URLs).
// Cache-first for the app shell and local packs; network-first for HTML navigation
// with cache fallback so the PWA opens offline.
const SW_RELEASE = "collage-id-v3-r34";
const CACHE = `collage-v3-${SW_RELEASE}`;

const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/tokens.css",
  "./css/layout.css",
  "./css/components.css",
  "./js/app.js",
  "./js/store.js",
  "./js/data/tracks.js",
  "./js/data/reels.js",
  "./js/data/curriculum.js",
  "./js/data/questions.js",
  "./js/data/questions/manifest.json",
  "./js/data/questions/utbk.json",
  "./js/data/questions/cpns.json",
  "./js/data/questions/kedinasan.json",
  "./js/data/questions/sma.json",
  "./js/data/questions/smp.json",
  "./js/engine/bloodBridge.js",
  "./js/engine/katex.js",
  "./js/engine/wasm/collage_engine.wasm",
  "./js/views/homeView.js",
  "./js/views/reelsView.js",
  "./js/views/studyView.js",
  "./js/views/practiceView.js",
  "./js/views/rankView.js",
  "./js/data/glossary.js",
  "./js/views/glossaryView.js",
  "./js/views/passingView.js",
  "./js/views/progressView.js",
  "./js/views/faqView.js",
  "./js/views/cheatView.js",
  "./js/views/welcome.js",
  "./js/views/changelog.js",
  "./js/globalSearch.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      for (const url of PRECACHE) {
        const req = new Request(new URL(url, self.registration.scope).href, { cache: "reload" });
        const res = await fetch(req);
        if (res && res.ok) await cache.put(req, res);
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("collage-v3-") && k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never intercept CDN / Chrome extensions
  // Leave the sibling /v8/ app (deployed under this scope) to its own service worker.
  if (url.href.startsWith(new URL("v8/", self.registration.scope).href)) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE);
          return (await cache.match(req)) || (await cache.match(new URL("./index.html", self.registration.scope).href)) || Response.error();
        })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok && url.href.startsWith(self.registration.scope)) cache.put(req, res.clone()).catch(() => {});
        return res;
      } catch {
        return cached || Response.error();
      }
    })
  );
});
