import { CURRICULUM } from "../data/curriculum.js";
import { TRACKS } from "../data/tracks.js";

const TRACK_LABEL = Object.fromEntries(TRACKS.map((t) => [t.id, t.name]));

function collectFormulas(trackFilter) {
  const out = [];
  for (const l of CURRICULUM) {
    if (trackFilter && trackFilter !== "all" && l.track !== trackFilter) continue;
    for (const f of l.formulas || []) {
      out.push({ ...f, track: l.track, lessonId: l.id, lessonTitle: l.title });
    }
  }
  return out;
}

export function renderCheatView(container, ctx) {
  const prev = container.querySelector("[data-cheat-track]")?.dataset.cheatTrack || "all";
  const prevQ = container.querySelector("[data-cheat-q]")?.value || "";

  const allTracks = ["all", ...TRACKS.map((t) => t.id)];

  function draw(activeTrack, query) {
    const q = (query || "").trim().toLowerCase();
    let formulas = collectFormulas(activeTrack);
    if (q) formulas = formulas.filter((f) => `${f.name} ${f.expr} ${f.note} ${f.lessonTitle}`.toLowerCase().includes(q));

    const byLesson = new Map();
    for (const f of formulas) {
      if (!byLesson.has(f.lessonId)) byLesson.set(f.lessonId, { title: f.lessonTitle, track: f.track, items: [] });
      byLesson.get(f.lessonId).items.push(f);
    }

    const groups = allTracks
      .filter((t) => t !== "all")
      .map((t) => {
        const lessons = [...byLesson.values()].filter((g) => g.track === t);
        if (!lessons.length) return "";
        const count = lessons.reduce((n, g) => n + g.items.length, 0);
        return `
          <section class="card" style="margin-bottom:16px;">
            <div class="card-top">
              <div>
                <span class="tag tag-cyan">${ctx.escapeHtml(TRACK_LABEL[t] || t)}</span>
                <h3 style="margin:6px 0 0;">${count} rumus cepat</h3>
              </div>
            </div>
            ${lessons.map((g) => `
              <div style="margin-top:14px;">
                <div class="mono" style="font-size:12px; color:var(--text-muted);">${ctx.escapeHtml(g.title)}</div>
                <div style="display:grid; gap:8px; margin-top:6px;">
                  ${g.items.map((f) => `
                    <div class="cheat-formula" style="border:1px solid var(--line); border-radius:10px; padding:10px 12px; background:var(--surface-raised);">
                      <div style="display:flex; justify-content:space-between; gap:10px; align-items:baseline;">
                        <strong style="font-size:13px;">${ctx.escapeHtml(f.name)}</strong>
                      </div>
                      <div class="mono" style="font-size:14px; margin:4px 0; color:var(--accent);">${ctx.escapeHtml(f.expr)}</div>
                      ${f.note ? `<div style="font-size:12px; color:var(--text-muted);">${ctx.escapeHtml(f.note)}</div>` : ""}
                    </div>`).join("")}
                </div>
              </div>`).join("")}
          </section>`;
      })
      .join("");

    const body = groups || `<div class="empty-state"><div class="empty-icon">🔍</div><p>Tidak ada rumus yang cocok dengan "<strong>${ctx.escapeHtml(query)}</strong>".</p></div>`;

    container.innerHTML = `
      <section class="hero-card">
        <div class="hero-eyebrow">⚡ JURUS KILAT — RUMUS & CHEAT SHEET</div>
        <h1 class="hero-title" style="font-size:clamp(1.4rem,3vw,2rem);">Semua rumus inti dalam satu halaman.</h1>
        <p class="hero-desc">
          Kumpulan rumus, pola cepat, dan trik dari 51 materi inti. Cari atau filter per jalur, lalu cetak untuk belajar offline.
        </p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
          <button class="btn btn-primary" id="cheat-print" type="button">🖨️ Cetak / Simpan PDF</button>
        </div>
      </section>

      <section class="card" style="margin-bottom:16px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          ${allTracks.map((t) => `<button class="btn btn-sm ${t === activeTrack ? "btn-primary" : "btn-ghost"}" data-cheat-track="${t}" type="button">${ctx.escapeHtml(t === "all" ? "Semua" : TRACK_LABEL[t] || t)}</button>`).join("")}
        </div>
        <input class="input" data-cheat-q type="search" placeholder="Cari rumus… (mis. diskriminan, integral)" value="${ctx.escapeHtml(query)}" style="width:100%;" />
      </section>

      <div id="cheat-body">${body}</div>
    `;

    container.querySelectorAll("[data-cheat-track]").forEach((b) => {
      b.addEventListener("click", () => draw(b.dataset.cheatTrack, container.querySelector("[data-cheat-q]").value));
    });
    let timer = null;
    container.querySelector("[data-cheat-q]")?.addEventListener("input", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => draw(activeTrack, e.target.value), 180);
    });
    container.querySelector("#cheat-print")?.addEventListener("click", () => window.print());
  }

  draw(prev, prevQ);
}
