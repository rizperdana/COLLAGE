import { FLASHCARDS } from "../data/flashcards.js";
import { store } from "../store.js";
import { esc } from "../escape.js";

const state = {
  category: "All",
  index: 0,
  flipped: false
};

export function renderVaultView(container, ctx) {
  const categories = ["All", ...new Set(FLASHCARDS.map((f) => f.category))];
  const query = (ctx.searchQuery || "").trim().toLowerCase();

  const pool = FLASHCARDS.filter((f) => {
    const matchCat = state.category === "All" || f.category === state.category;
    const matchQuery =
      !query ||
      f.front.toLowerCase().includes(query) ||
      f.back.toLowerCase().includes(query) ||
      f.whenToUse.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (state.index >= pool.length) state.index = 0;
  const current = pool[state.index];
  const masteredCount = Object.values(store.state.flashcardMastery).filter((v) => v === "mastered").length;

  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:8px;">⚡ ACTIVE RECALL & FORMULA VAULT</span>
        <h1>High-Yield Flashcards & Reference Sheet</h1>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:14px;">
          Click the card to flip between prompt and shortcut formula. Mastered: <strong>${masteredCount}/${FLASHCARDS.length}</strong>.
        </p>
      </div>
    </div>

    <div class="filter-row">
      ${categories
        .map((c) => `<button class="pill ${c === state.category ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
        .join("")}
    </div>

    ${
      current
        ? `
      <div class="flashcard-stage">
        <div class="flashcard" id="active-flashcard">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="tag tag-cyan">${esc(current.category)}</span>
            <span class="mono" style="font-size:12px; color:var(--text-muted);">
              Card ${state.index + 1} / ${pool.length} • ${state.flipped ? "ANSWER" : "PROMPT"}
            </span>
          </div>

          <div style="text-align:center; padding:24px 8px;">
            ${
              !state.flipped
                ? `<h2 style="font-size:24px;">${esc(current.front)}</h2>
                   <p style="color:var(--text-muted); font-size:13px; margin-top:14px;">Click card to reveal formula & intuition</p>`
                : `<pre style="font-size:16px; color:var(--accent-primary); white-space:pre-wrap; margin:0 0 16px; font-weight:700;">${esc(current.back)}</pre>
                   <p style="font-size:13.5px; color:var(--text-secondary); margin:0;"><strong>When to deploy:</strong> ${esc(current.whenToUse)}</p>`
            }
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:var(--text-muted);">
            <span>Status: <strong>${esc((store.state.flashcardMastery[current.id] || "unrated").toUpperCase())}</strong></span>
            <span>Tap anywhere to flip ↻</span>
          </div>
        </div>

        <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin-top:14px;">
          <button class="btn btn-secondary btn-sm" id="fc-prev">← Prev</button>
          <button class="btn btn-secondary btn-sm" data-rate="again" style="border-color:var(--accent-coral); color:var(--accent-coral);">Review Again</button>
          <button class="btn btn-secondary btn-sm" data-rate="good" style="border-color:var(--accent-amber); color:var(--accent-amber);">Getting It</button>
          <button class="btn btn-primary btn-sm" data-rate="mastered">✓ Mastered</button>
          <button class="btn btn-secondary btn-sm" id="fc-next">Next →</button>
        </div>
      </div>`
        : `<div class="empty-state">No flashcards matched your search filter.</div>`
    }

    <div class="divider" style="margin:32px 0 24px;"></div>

    <h2 style="margin-bottom:14px;">Complete Formula & Pattern Cheat Sheet (${pool.length})</h2>
    <div class="card-grid">
      ${pool
        .map((card) => {
          const status = store.state.flashcardMastery[card.id];
          return `
            <div class="card">
              <div class="card-top">
                <span class="tag tag-violet">${esc(card.category)}</span>
                ${status === "mastered" ? `<span class="tag tag-emerald">Mastered</span>` : ""}
              </div>
              <strong style="font-size:15px;">${esc(card.front)}</strong>
              <pre style="margin:0; padding:10px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-subtle); font-size:12.5px; color:var(--accent-cyan); white-space:pre-wrap;">${esc(card.back)}</pre>
              <span style="font-size:12px; color:var(--text-muted);">${esc(card.whenToUse)}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      state.index = 0;
      state.flipped = false;
      renderVaultView(container, ctx);
    });
  });

  container.querySelector("#active-flashcard")?.addEventListener("click", () => {
    state.flipped = !state.flipped;
    renderVaultView(container, ctx);
  });

  container.querySelector("#fc-prev")?.addEventListener("click", () => {
    state.index = (state.index - 1 + pool.length) % pool.length;
    state.flipped = false;
    renderVaultView(container, ctx);
  });

  container.querySelector("#fc-next")?.addEventListener("click", () => {
    state.index = (state.index + 1) % pool.length;
    state.flipped = false;
    renderVaultView(container, ctx);
  });

  container.querySelectorAll("[data-rate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!current) return;
      store.rateFlashcard(current.id, btn.dataset.rate);
      state.index = (state.index + 1) % pool.length;
      state.flipped = false;
      renderVaultView(container, ctx);
    });
  });
}
