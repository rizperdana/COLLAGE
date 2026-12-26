// COLLAGE — optional IP-based country suggestion for the landing picker.
// One request per page load, cached in memory only (never localStorage/cookie).
const GEO_URL = 'https://get.geojs.io/v1/ip/country.json';
let cached = null;

export function parseGeoPayload(data) {
  if (!data || typeof data !== 'object') return null;
  if (typeof data.country !== 'string' || !/^[A-Za-z]{2}$/.test(data.country)) return null;
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim().slice(0, 80) : data.country.toUpperCase();
  return { countryCode: data.country.toLowerCase(), countryName: name };
}

export async function detectLocation({ timeoutMs = 4500 } = {}) {
  if (cached) return cached;
  if (typeof fetch !== 'function') return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  let timer = null;
  let controller = null;
  try {
    controller = typeof AbortController === 'function' ? new AbortController() : null;
    if (controller) timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(GEO_URL, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: controller ? controller.signal : undefined
    });
    if (!res || !res.ok) return null;
    const parsed = parseGeoPayload(await res.json());
    if (parsed) cached = parsed;
    return parsed;
  } catch (_) {
    return null;
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
}
