/**
 * Blood-to-WASM Frontend Bridge
 * Loads `./js/engine/wasm/collage_engine.wasm` compiled from `blood/src/*.blood`.
 * Falls back cleanly to contract-identical JS mirrors when `.wasm` has not yet
 * been compiled, keeping static deployments 100% functional out of the box.
 */

let wasmExports = null;
let engineMode = "js-mirror"; // "blood-wasm" | "js-mirror"

export async function initBloodEngine() {
  try {
    const resp = await fetch("./js/engine/wasm/collage_engine.wasm");
    if (!resp.ok) throw new Error("WASM not present");
    const bytes = await resp.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const exports = instance.exports;
    if (typeof exports.__wasm_call_ctors === "function") exports.__wasm_call_ctors();
    wasmExports = exports;
    engineMode = "blood-wasm";
  } catch {
    wasmExports = null;
    engineMode = "js-mirror";
  }
  return engineMode;
}

export function getEngineStatus() {
  return {
    mode: engineMode,
    label: engineMode === "blood-wasm" ? "Blood WASM Active" : "Blood Spec (JS Mirror)"
  };
}

function callWasm(name, ...args) {
  if (!wasmExports || typeof wasmExports[name] !== "function") return null;
  try {
    const result = wasmExports[name](...args.map((v) => BigInt(Math.max(0, Math.round(v)))));
    return Number(result);
  } catch {
    return null;
  }
}

// category: 0=Umum, 1=Cumlaude/Diaspora, 2=Disabilitas/Papua
export function scoreSkdPassing(twk, tiu, tkp, category = 0) {
  const cTwk = Math.min(150, Math.max(0, Math.round(twk)));
  const cTiu = Math.min(175, Math.max(0, Math.round(tiu)));
  const cTkp = Math.min(225, Math.max(0, Math.round(tkp)));
  const total = cTwk + cTiu + cTkp;

  let passedAll = false;
  const wasmResult = callWasm("score_skd_passing", cTwk, cTiu, cTkp, category);
  if (wasmResult !== null) {
    passedAll = wasmResult === 1;
  } else if (category === 1) {
    passedAll = total >= 311 && cTiu >= 85;
  } else if (category === 2) {
    passedAll = total >= 286 && cTiu >= 60;
  } else {
    passedAll = cTwk >= 65 && cTiu >= 80 && cTkp >= 166;
  }
  return { twk: cTwk, tiu: cTiu, tkp: cTkp, total, passedAll };
}

export function estimateUtbkIrt(easyCorrect, medCorrect, hardCorrect, maxWeight) {
  const safeMax = Math.max(1, Math.round(maxWeight));
  const wasmResult = callWasm("estimate_utbk_irt", easyCorrect, medCorrect, hardCorrect, safeMax);
  if (wasmResult !== null) return wasmResult;
  const raw = easyCorrect + medCorrect * 2 + hardCorrect * 3;
  const clamped = Math.min(raw, safeMax);
  return Math.round(200 + (clamped * 800) / safeMax);
}

export function computeNationalPercentile(accuracyPct, avgSecPerQ, streakDays) {
  const acc = Math.min(100, Math.max(0, Math.round(accuracyPct)));
  const sec = Math.max(1, Math.round(avgSecPerQ));
  const streak = Math.max(0, Math.round(streakDays));
  const wasmResult = callWasm("compute_national_percentile", acc, sec, streak);
  if (wasmResult !== null) return wasmResult;
  const speedBonus = sec <= 45 ? 12 : sec <= 75 ? 6 : 0;
  const streakBonus = Math.min(10, streak);
  const raw = Math.floor((acc * 85) / 100) + speedBonus + Math.floor(streakBonus / 2);
  return Math.min(99, Math.max(1, raw));
}

export const RANK_TIERS = [
  { code: 0, name: "Perunggu", badge: "🥉", minXp: 0, nextXp: 250 },
  { code: 1, name: "Perak", badge: "🥈", minXp: 250, nextXp: 600 },
  { code: 2, name: "Emas", badge: "🥇", minXp: 600, nextXp: 1200 },
  { code: 3, name: "Berlian", badge: "💎", minXp: 1200, nextXp: 2500 },
  { code: 4, name: "Grandmaster", badge: "👑", minXp: 2500, nextXp: 5000 }
];

export function getRankTier(totalXp) {
  const xp = Math.max(0, Math.round(totalXp));
  let code = callWasm("rank_tier_code", xp);
  if (code === null) {
    if (xp >= 2500) code = 4;
    else if (xp >= 1200) code = 3;
    else if (xp >= 600) code = 2;
    else if (xp >= 250) code = 1;
    else code = 0;
  }
  return RANK_TIERS[code] || RANK_TIERS[0];
}

export function scoreReelRelevance({ matchesFocus, matchesWeak, isUnseen, isBookmarked, difficulty = 2 }) {
  const wasmResult = callWasm(
    "score_reel_relevance",
    matchesFocus ? 1 : 0,
    matchesWeak ? 1 : 0,
    isUnseen ? 1 : 0,
    isBookmarked ? 1 : 0,
    difficulty
  );
  if (wasmResult !== null) return wasmResult;
  let score = 10;
  if (matchesFocus) score += 80;
  if (matchesWeak) score += 50;
  if (isUnseen) score += 30;
  if (isBookmarked) score += 15;
  score += Math.min(3, Math.max(1, difficulty)) * 5;
  return score;
}
