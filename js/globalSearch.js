// Global search across lessons, glossary, reels and (lazily) the question bank.
// The topbar input currently filters only the active view; this module opens a
// single results modal so the same query finds everything from any route.
import { CURRICULUM } from "./data/curriculum.js";
import { REELS } from "./data/reels.js";
import { GLOSSARY } from "./data/glossary.js";
import { TRACKS } from "./data/tracks.js";
import { store } from "./store.js";
import { loadAllQuestions } from "./data/questions.js";
import { focusReel } from "./views/reelsView.js";
import { presetPracticeFilter } from "./views/practiceView.js";

let questionsLoaded = null;
let pendingQuery = "";

function norm(s) {
  return String(s || "").toLowerCase();
}

function trackLabel(id) {
  const t = TRACKS.find((x) => x.id === id);
  return t ? t.shortCode : id;
}

function hay(...fields) {
  return norm(fields.filter(Boolean).join(" "));
}

async function ensureQuestions() {
  if (questionsLoaded !== null) return questionsLoaded;
  try {
    questionsLoaded = await loadAllQuestions();
  } catch {
    questionsLoaded = [];
  }
  return questionsLoaded;
}

function collectResults(query, questions) {
  const q = norm(query).trim();
  if (!q) return [];
  const results = [];

  for (const l of CURRICULUM) {
    if (hay(l.title, l.pillar, l.summary, l.mentalModel).includes(q)) {
      results.push({ kind: "lesson", id: l.id, title: l.title, meta: `${trackLabel(l.track)} · ${l.pillar}`, jump: () => ({ view: "study", lessonId: l.id }) });
    }
  }
  for (const g of GLOSSARY) {
    if (hay(g.term, g.full, g.def, g.tip).includes(q)) {
      results.push({ kind: "glossary", id: g.term, title: g.term, meta: `${trackLabel(g.track)} · ${g.def.slice(0, 90)}`, jump: () => ({ view: "glossary", query: g.term }) });
    }
  }
  for (const r of REELS) {
    if (hay(r.headline, r.body, r.formula, r.topic, r.type).includes(q)) {
      results.push({ kind: "reel", id: r.id, title: r.headline, meta: `${trackLabel(r.track)} · ${r.topic}`, jump: () => ({ view: "reels", reelId: r.id }) });
    }
  }
  for (const item of questions) {
    if (hay(item.stem, item.passage, item.subtest, item.keyTakeaway).includes(q)) {
      results.push({ kind: "question", id: item.id, title: String(item.stem || "").slice(0, 110), meta: `${String(item.track || "").toUpperCase()} · ${item.subtest} · ${item.difficulty}`, jump: () => ({ view: "practice", track: item.track, subtest: item.subtest }) });
    }
  }
  return results.slice(0, 40);
}

function renderResults(body, query, results, ctx) {
  const groups = [
    ["lesson", "Materi", "📘"],
    ["glossary", "Glosarium", "📚"],
    ["reel", "EduReels", "📱"],
    ["question", "Bank Soal", "⚡"]
  ];
  const byKind = new Map();
  results.forEach((r) => {
    if (!byKind.has(r.kind)) byKind.set(r.kind, []);
    byKind.get(r.kind).push(r);
  });

  if (!results.length) {
    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px;">
        <h2 style="margin:0; font-size:20px;">Tidak ada hasil untuk "${ctx.escapeHtml(query)}"</h2>
        <p style="margin:0; color:var(--text-secondary); font-size:13.5px;">
          Coba kata kunci lain: nama subtes (TWK, Penalaran Umum), istilah (gratifikasi, silogisme), atau rumus.
        </p>
        <div><button class="btn btn-secondary btn-sm" id="gs-close">Tutup</button></div>
      </div>`;
    body.querySelector("#gs-close")?.addEventListener("click", () => document.getElementById("global-modal").classList.remove("open"));
    return;
  }

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px;">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:6px;">🔍 HASIL PENCARIAN</span>
        <h2 style="margin:0; font-size:22px;">"${ctx.escapeHtml(query)}" — ${results.length} hasil</h2>
      </div>
      <button class="icon-btn" id="gs-close">✕</button>
    </div>
    ${groups
      .filter(([kind]) => byKind.has(kind))
      .map(([kind, label, icon]) => `
        <section style="margin-bottom:16px;">
          <h3 style="font-size:13px; text-transform:uppercase; letter-spacing:.04em; color:var(--text-muted); margin:0 0 8px;">${icon} ${label} (${byKind.get(kind).length})</h3>
          <div style="display:grid; gap:8px;">
            ${byKind.get(kind).map((r) => `
              <button class="btn btn-secondary btn-sm" style="justify-content:flex-start; text-align:left; white-space:normal; padding:10px 12px;" data-gs-idx="${results.indexOf(r)}">
                <span style="display:flex; flex-direction:column; gap:2px; align-items:flex-start;">
                  <strong style="font-size:13.5px;">${ctx.escapeHtml(r.title)}</strong>
                  <span style="font-size:11.5px; color:var(--text-muted);">${ctx.escapeHtml(r.meta)}</span>
                </span>
              </button>`).join("")}
          </div>
        </section>`)
      .join("")}
  `;

  body.querySelector("#gs-close")?.addEventListener("click", () => document.getElementById("global-modal").classList.remove("open"));
  body.querySelectorAll("[data-gs-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = results[Number(btn.dataset.gsIdx)];
      if (!r) return;
      const target = r.jump();
      document.getElementById("global-modal").classList.remove("open");
      ctx.searchQuery = "";
      const input = document.getElementById("global-search-input");
      if (input) input.value = "";
      if (target.lessonId) ctx.activeLessonId = target.lessonId;
      if (target.query) ctx.searchQuery = target.query;
      if (target.reelId) focusReel(target.reelId);
      if (target.track) {
        store.setFocusTrack(target.track);
        ctx.syncTopbar();
        presetPracticeFilter(target.track, target.subtest);
      }
      ctx.navigate(target.view);
    });
  });
}

export function bindGlobalSearch(ctx) {
  const input = document.getElementById("global-search-input");
  const body = document.getElementById("global-modal-body");
  const modal = document.getElementById("global-modal");
  if (!input || !body || !modal) return;

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const q = input.value.trim();
    if (!q) return;
    e.preventDefault();
    searchAndShow(q, body, ctx);
  });
}

export async function searchAndShow(query, body, ctx) {
  const modal = document.getElementById("global-modal");
  pendingQuery = query;
  body.innerHTML = `<div style="padding:8px 0; color:var(--text-secondary); font-size:13.5px;">Mencari "${ctx.escapeHtml(query)}"…</div>`;
  modal.classList.add("open");
  const questions = await ensureQuestions();
  if (pendingQuery !== query) return;
  const results = collectResults(query, questions);
  renderResults(body, query, results, ctx);
}
