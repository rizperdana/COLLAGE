// Lazy-loaded per-track question bank. Packs live in ./questions/<track>.json.
// Kept as a tiny loader module so static builds don't parse ~200 KB up front.

export const TRACK_IDS = ["utbk", "cpns", "kedinasan", "sma", "smp"];
export const QUESTION_MANIFEST = { utbk: 107, cpns: 110, kedinasan: 27, sma: 22, smp: 22, total: 288 };

const cache = new Map();
const inflight = new Map();

async function fetchTrack(track) {
  if (!TRACK_IDS.includes(track)) return [];
  if (cache.has(track)) return cache.get(track);
  if (inflight.has(track)) return inflight.get(track);
  const p = fetch(`./js/data/questions/${track}.json`)
    .then((r) => {
      if (!r.ok) throw new Error(`Question pack ${track} failed (${r.status})`);
      return r.json();
    })
    .then((arr) => {
      cache.set(track, arr);
      inflight.delete(track);
      return arr;
    })
    .catch((err) => {
      inflight.delete(track);
      console.warn("[COLLAGE] question pack load failed", track, err);
      cache.set(track, []);
      return [];
    });
  inflight.set(track, p);
  return p;
}

export async function loadQuestions(track) {
  if (!track || track === "all") {
    const packs = await Promise.all(TRACK_IDS.map(fetchTrack));
    return packs.flat();
  }
  return fetchTrack(track);
}

export async function loadAllQuestions() {
  return loadQuestions("all");
}

export function getCachedQuestions(track) {
  if (!track || track === "all") return TRACK_IDS.flatMap((t) => cache.get(t) || []);
  return cache.get(track) || [];
}

export function getTotalQuestionCount() {
  return QUESTION_MANIFEST.total;
}

export default {
  loadQuestions,
  loadAllQuestions,
  getCachedQuestions,
  getTotalQuestionCount,
  TRACK_IDS,
  QUESTION_MANIFEST
};
