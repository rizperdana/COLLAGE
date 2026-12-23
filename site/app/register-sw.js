// COLLAGE — service worker registration and message helpers.
// Scope is the app base (/COLLAGE/). Updates install in the background and
// wait: activation is always user initiated. Importable in Node without DOM.
const NO_NAV = typeof navigator === 'undefined';
const SW_URL = new URL('../sw.js', import.meta.url).href;
const SW_SCOPE = new URL('../', import.meta.url).href;

let controllerInstance = null;

function safeCall(fn, ...args) {
  if (typeof fn !== 'function') return;
  try {
    fn(...args);
  } catch (_) {
    // callbacks are best-effort
  }
}

function sendMessage(worker, message, timeoutMs) {
  return new Promise((resolve, reject) => {
    if (!worker) {
      reject(new Error('Service worker tidak tersedia.'));
      return;
    }
    let settled = false;
    let channel;
    let timer = null;
    const finish = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (channel) {
        try { channel.port1.close(); } catch (_) {}
      }
      fn(arg);
    };
    try {
      channel = new MessageChannel();
    } catch (err) {
      reject(err);
      return;
    }
    channel.port1.onmessage = (event) => finish(resolve, event.data);
    timer = setTimeout(() => finish(reject, new Error('Balasan service worker melewati batas waktu.')), timeoutMs || 120000);
    try {
      worker.postMessage(message, [channel.port2]);
    } catch (err) {
      finish(reject, err);
    }
  });
}

async function activeWorker(registration) {
  if (!registration) return null;
  if (registration.active) return registration.active;
  if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.ready) {
    try {
      const ready = await navigator.serviceWorker.ready;
      if (ready && ready.active) return ready.active;
    } catch (_) {
      // fall through
    }
  }
  return null;
}

export function initServiceWorker(handlers = {}) {
  if (NO_NAV || !navigator.serviceWorker) {
    safeCall(handlers.onRegistrationError, new Error('Service worker tidak didukung peramban ini.'));
    return null;
  }
  if (controllerInstance) return controllerInstance;

  let registration = null;
  let reloading = false;

  const notifyUpdate = () => {
    safeCall(handlers.onUpdateAvailable);
  };

  const watchWorker = (worker) => {
    if (!worker) return;
    if (worker.state === 'installed') {
      if (navigator.serviceWorker.controller) notifyUpdate();
      else safeCall(handlers.onOfflineReady);
      return;
    }
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed') {
        if (navigator.serviceWorker.controller) notifyUpdate();
        else safeCall(handlers.onOfflineReady);
      } else if (worker.state === 'activated' && !navigator.serviceWorker.controller) {
        safeCall(handlers.onOfflineReady);
      }
    });
  };

  if (navigator.serviceWorker.controller) {
    // Already controlled; check for a waiting worker from a prior visit.
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return;
      registration = reg;
      if (reg.waiting) notifyUpdate();
      if (reg.installing) watchWorker(reg.installing);
    }).catch(() => {});
  }

  const controllerChange = () => {
    if (reloading) return;
    reloading = true;
    safeCall(handlers.onUpdateActivated);
    try {
      window.location.reload();
    } catch (_) {
      // ignore reload failure; the new worker still controls future loads
    }
  };
  try {
    navigator.serviceWorker.addEventListener('controllerchange', controllerChange);
  } catch (_) {
    // older browsers may not support addEventListener here
  }

  const registerPromise = navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE })
    .then((reg) => {
      registration = reg;
      if (reg.waiting) notifyUpdate();
      if (reg.installing) watchWorker(reg.installing);
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        if (worker) watchWorker(worker);
      });
      return reg;
    })
    .catch((err) => {
      safeCall(handlers.onRegistrationError, err);
      return null;
    });

  controllerInstance = {
    async applyUpdate() {
      const reg = registration || (await registerPromise);
      if (!reg) return false;
      const waiting = reg.waiting;
      if (!waiting) return false;
      try {
        waiting.postMessage({ type: 'SKIP_WAITING' });
        return true;
      } catch (_) {
        return false;
      }
    },
    async checkForUpdate() {
      const reg = registration || (await registerPromise);
      if (!reg) return false;
      try {
        await reg.update();
        return true;
      } catch (_) {
        return false;
      }
    },
    async getRegistration() {
      return registration || (await registerPromise);
    }
  };
  return controllerInstance;
}

export async function requestPrecache({ examKey, contentVersion, urls, onProgress } = {}) {
  const list = Array.isArray(urls) ? urls.slice() : [];
  if (NO_NAV || !navigator.serviceWorker) {
    return { ok: false, unavailable: true, cached: [], failed: list };
  }
  safeCall(onProgress, { phase: 'start', total: list.length, done: 0 });
  try {
    const registration = await navigator.serviceWorker.ready;
    const worker = await activeWorker(registration);
    const reply = await sendMessage(worker, { type: 'PRECACHE_EXAM', examKey, contentVersion, urls: list }, 120000);
    safeCall(onProgress, { phase: 'finished', total: list.length, done: reply && reply.ok ? list.length : null });
    if (reply && typeof reply === 'object') return reply;
    return { ok: false, unavailable: true, failed: list };
  } catch (err) {
    safeCall(onProgress, { phase: 'finished', total: list.length, done: null });
    return { ok: false, unavailable: true, failed: list, error: err && err.message };
  }
}

export async function checkPrecache({ examKey, contentVersion, urls } = {}) {
  const list = Array.isArray(urls) ? urls.slice() : [];
  if (NO_NAV || !navigator.serviceWorker) {
    return { ok: false, unavailable: true, missing: list };
  }
  try {
    const registration = await navigator.serviceWorker.ready;
    const worker = await activeWorker(registration);
    const reply = await sendMessage(worker, { type: 'CHECK_PRECACHE', examKey, contentVersion, urls: list }, 10000);
    if (reply && typeof reply === 'object') return reply;
    return { ok: false, unavailable: true, missing: list };
  } catch (err) {
    return { ok: false, unavailable: true, missing: list, error: err && err.message };
  }
}

export async function clearContentCaches() {
  if (NO_NAV || !navigator.serviceWorker) {
    return { ok: false, unavailable: true };
  }
  try {
    const registration = await navigator.serviceWorker.ready;
    const worker = await activeWorker(registration);
    const reply = await sendMessage(worker, { type: 'CLEAR_CONTENT_CACHES' }, 10000);
    if (reply && typeof reply === 'object') return reply;
    return { ok: false, unavailable: true };
  } catch (err) {
    return { ok: false, unavailable: true, error: err && err.message };
  }
}
