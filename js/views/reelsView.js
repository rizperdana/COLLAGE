import { REELS } from "../data/reels.js";
import { TRACKS } from "../data/tracks.js";
import { store } from "../store.js";
import { scoreReelRelevance } from "../engine/bloodBridge.js";
import { scheduleMathRender } from "../engine/katex.js";

const feedState = {
  filterMode: "focus", // "focus" | "weak" | "all" | "saved" | "wrong"
  answeredMini: {},
  pendingFocusId: ""
};

export function focusReel(reelId) {
  feedState.pendingFocusId = reelId || "";
}

export function renderReelsView(container, ctx, preserveScrollTop = null) {
  const focusId = store.state.focusTrack;
  if (feedState.pendingFocusId) feedState.filterMode = "all";
  const focusTrack = TRACKS.find((t) => t.id === focusId) || TRACKS[0];
  const weakKeys = Object.keys(store.state.weakSubtests || {});
  const wrongTracks = new Set(store.state.reviewQuestions.map((q) => String(q.track || "").toLowerCase()).filter(Boolean));

  let pool = REELS.filter((r) => {
    if (feedState.filterMode === "focus") return r.track === focusId;
    if (feedState.filterMode === "saved") return store.state.bookmarkedReels.includes(r.id);
    if (feedState.filterMode === "wrong") {
      return wrongTracks.size > 0 && wrongTracks.has(String(r.track).toLowerCase());
    }
    if (feedState.filterMode === "weak") {
      return weakKeys.some((w) => r.topic.toLowerCase().includes(w.toLowerCase()) || w.toLowerCase().includes(r.topic.toLowerCase()));
    }
    return true;
  });

  // Sort using Blood relevance scorer
  pool = [...pool].sort((a, b) => {
    const sa = scoreReelRelevance({
      matchesFocus: a.track === focusId,
      matchesWeak: weakKeys.some((w) => a.topic.toLowerCase().includes(w.toLowerCase())),
      isUnseen: !store.state.seenReels.includes(a.id),
      isBookmarked: store.state.bookmarkedReels.includes(a.id),
      difficulty: a.difficulty
    });
    const sb = scoreReelRelevance({
      matchesFocus: b.track === focusId,
      matchesWeak: weakKeys.some((w) => b.topic.toLowerCase().includes(w.toLowerCase())),
      isUnseen: !store.state.seenReels.includes(b.id),
      isBookmarked: store.state.bookmarkedReels.includes(b.id),
      difficulty: b.difficulty
    });
    return sb - sa;
  });

  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="hero-eyebrow" style="margin-bottom:6px;">📱 EDUREELS • SCROLL BELAJAR ALA TIKTOK</span>
        <h1>Micro-Learning Feed: ${focusTrack.icon} ${focusTrack.shortCode}</h1>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:13.5px;">
          Scroll atas/bawah (atau tombol <span class="mono">↑ / ↓</span>) untuk menyerap rumus cepat, jebakan soal, dan kuis kilat. Urutan dihitung otomatis oleh Blood Relevance Engine.
        </p>
      </div>
    </div>

    <div class="filter-row">
      <button class="pill ${feedState.filterMode === "focus" ? "active" : ""}" data-feed-mode="focus">🎯 Fokus Saya (${focusTrack.shortCode})</button>
      <button class="pill ${feedState.filterMode === "weak" ? "active" : ""}" data-feed-mode="weak">🩺 Kelemahan Saya (${weakKeys.length})</button>
      <button class="pill ${feedState.filterMode === "all" ? "active" : ""}" data-feed-mode="all">🌐 Semua Jalur (${REELS.length})</button>
      <button class="pill ${feedState.filterMode === "saved" ? "active" : ""}" data-feed-mode="saved">🔖 Tersimpan (${store.state.bookmarkedReels.length})</button>
      <button class="pill ${feedState.filterMode === "wrong" ? "active" : ""}" data-feed-mode="wrong">🧩 Untuk Soal Salah (${wrongTracks.size})</button>
    </div>

    <div class="reels-wrapper">
      ${
        pool.length === 0
          ? `<div class="empty-state">Belum ada kartu di kategori ini. ${feedState.filterMode === "weak" ? "Kerjakan Tryout CBT dulu agar sistem mendeteksi subtes yang perlu diperkuat!" : "Simpan kartu favorit dengan ikon 🔖."}</div>`
          : `<div class="reels-viewport" id="reels-viewport">
              ${pool
                .map((r, idx) => {
                  const tObj = TRACKS.find((t) => t.id === r.track);
                  const isLiked = store.state.likedReels.includes(r.id);
                  const isSaved = store.state.bookmarkedReels.includes(r.id);
                  const picked = feedState.answeredMini[r.id];
                  const answered = picked !== undefined;
                  return `
                    <article class="reel-slide" data-reel-id="${r.id}">
                      <div>
                        <div class="tag-row" style="margin-bottom:12px;">
                          <span class="tag tag-lime">${tObj ? `${tObj.icon} ${tObj.shortCode}` : r.track}</span>
                          <span class="tag tag-cyan">${r.topic}</span>
                          <span class="tag tag-amber">${r.type}</span>
                          <span class="mono" style="margin-left:auto; font-size:12px; color:var(--text-muted);">${idx + 1}/${pool.length}</span>
                        </div>
                        <h2 style="font-size:clamp(22px, 2.5vw, 30px); margin-bottom:14px;">${r.headline}</h2>
                        <p style="font-size:15.5px; color:var(--text-secondary); line-height:1.7; margin:0 0 18px;">${r.body}</p>
                        <div class="formula-box" style="margin-bottom:18px;">
                          <span class="nav-section-label" style="padding:0;">Rumus / Pola Inti</span>
                          <div class="formula-math" style="font-size:16px;">${r.formula}</div>
                        </div>
                      </div>

                      <div style="background:var(--bg-canvas); border:1px solid var(--border-subtle); border-radius:16px; padding:16px;">
                        <span class="tag tag-violet" style="margin-bottom:8px;">KUIS KILAT 5 DETIK (+10 XP)</span>
                        <p style="margin:0 0 10px; font-weight:700; font-size:14px;">${r.miniCheck.prompt}</p>
                        <div style="display:grid; gap:8px;">
                          ${r.miniCheck.options
                            .map((opt, oIdx) => {
                              let cls = "";
                              if (answered) {
                                if (oIdx === r.miniCheck.correctIndex) cls = "correct";
                                else if (oIdx === picked) cls = "wrong";
                              }
                              return `<button class="option-btn ${cls}" style="padding:10px 12px;" data-mini-reel="${r.id}" data-mini-opt="${oIdx}" ${answered ? "disabled" : ""}>
                                <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
                                <span>${opt}</span>
                              </button>`;
                            })
                            .join("")}
                        </div>
                      </div>

                      <div class="reel-actions-rail">
                        <button class="reel-rail-btn ${isLiked ? "active" : ""}" data-like-reel="${r.id}" title="Sukai (+5 XP)">${isLiked ? "❤️" : "🤍"}</button>
                        <button class="reel-rail-btn ${isSaved ? "active" : ""}" data-save-reel="${r.id}" title="Simpan Kartu">${isSaved ? "🔖" : "📑"}</button>
                        <button class="reel-rail-btn" data-next-slide="${idx}" title="Scroll ke Berikutnya">⬇️</button>
                      </div>
                    </article>`;
                })
                .join("")}
            </div>`
      }

      <aside class="card">
        <span class="tag tag-lime" style="align-self:flex-start;">BLOOD FEED RANKER</span>
        <h3 style="font-size:17px;">Personalisasi Fokus</h3>
        <p style="font-size:13px; color:var(--text-secondary); margin:0;">
          Urutan kartu dihitung di browser berdasarkan fokus (<strong>${focusTrack.shortCode}</strong>), subtes yang belum dikuasai di CBT, dan kartu yang belum terbaca.
        </p>
        <div class="divider"></div>
        <div style="font-size:12.5px; color:var(--text-secondary); display:grid; gap:6px;">
          <div>🎯 Fokus: <strong>${focusTrack.name}</strong></div>
          <div>👀 Terbaca: <strong>${store.state.seenReels.length}/${REELS.length}</strong></div>
          <div>❤️ Disukai: <strong>${store.state.likedReels.length}</strong> • 🔖 Disimpan: <strong>${store.state.bookmarkedReels.length}</strong></div>
        </div>
        <button class="btn btn-primary btn-sm" id="reels-to-cbt" style="margin-top:6px;">Uji di Tryout CBT →</button>
      </aside>
    </div>
  `;

  const vp = container.querySelector("#reels-viewport");
  if (vp && preserveScrollTop !== null) {
    vp.scrollTop = preserveScrollTop;
  }
  if (vp && feedState.pendingFocusId) {
    const target = vp.querySelector(`[data-reel-id="${feedState.pendingFocusId}"]`);
    if (target) {
      const top = target.getBoundingClientRect().top - vp.getBoundingClientRect().top + vp.scrollTop;
      vp.scrollTo({ top, behavior: "instant" });
    }
    feedState.pendingFocusId = "";
  }
  scheduleMathRender(container);

  // Mark slides as seen as user scrolls through them
  if (vp && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const rid = entry.target.dataset.reelId;
            if (rid) store.markReelSeen(rid);
          }
        });
      },
      { root: vp, threshold: 0.6 }
    );
    vp.querySelectorAll(".reel-slide").forEach((s) => observer.observe(s));
  }

  const rerenderKeepingScroll = () => {
    const curTop = vp ? vp.scrollTop : 0;
    renderReelsView(container, ctx, curTop);
  };

  container.querySelectorAll("[data-feed-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      feedState.filterMode = btn.dataset.feedMode;
      renderReelsView(container, ctx, 0);
    });
  });

  container.querySelectorAll("[data-like-reel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.toggleReelLike(btn.dataset.likeReel);
      ctx.syncSidebarProgress();
      rerenderKeepingScroll();
    });
  });

  container.querySelectorAll("[data-save-reel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.toggleReelBookmark(btn.dataset.saveReel);
      rerenderKeepingScroll();
    });
  });

  container.querySelectorAll("[data-mini-reel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rid = btn.dataset.miniReel;
      const optIdx = Number(btn.dataset.miniOpt);
      feedState.answeredMini[rid] = optIdx;
      const card = REELS.find((x) => x.id === rid);
      if (card && optIdx === card.miniCheck.correctIndex) {
        store.addXp(10);
        ctx.syncSidebarProgress();
      }
      store.markReelSeen(rid);
      rerenderKeepingScroll();
    });
  });

  container.querySelectorAll("[data-next-slide]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!vp) return;
      const idx = Number(btn.dataset.nextSlide);
      const nextEl = vp.children[idx + 1] || vp.children[0];
      if (nextEl) nextEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  container.querySelector("#reels-to-cbt")?.addEventListener("click", () => ctx.navigate("practice"));
}

export function scrollReelsByKey(key) {
  const vp = document.getElementById("reels-viewport");
  if (!vp) return false;
  if (key === "ArrowDown") { vp.scrollBy({ top: vp.clientHeight, behavior: "smooth" }); return true; }
  if (key === "ArrowUp") { vp.scrollBy({ top: -vp.clientHeight, behavior: "smooth" }); return true; }
  return false;
}
