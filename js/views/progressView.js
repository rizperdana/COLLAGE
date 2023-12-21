import { CURRICULUM } from "../data/curriculum.js";
import { GLOSSARY } from "../data/glossary.js";
import { store } from "../store.js";
import { getRankTier } from "../engine/bloodBridge.js";

// Subtest accuracy comes from quizHistory rows (bySubtest + missedSubtests) —
// every completed session stores them, so the map works without a backend.
function collectSubtestStats() {
  const stats = new Map(); // subtest -> { seen, missed, hits }
  const history = [...(store.state.quizHistory || [])].reverse();

  history.forEach((h) => {
    const missed = Array.isArray(h.missedSubtests) ? h.missedSubtests : [];
    const bySub = h.bySubtest && typeof h.bySubtest === "object" ? Object.keys(h.bySubtest) : [];
    const subtests = new Set([...missed, ...bySub]);
    if (subtests.size === 0 && h.track) subtests.add(String(h.track).toUpperCase());
    subtests.forEach((sub) => {
      if (!stats.has(sub)) stats.set(sub, { sub, missed: 0, arrays: 0 });
      const row = stats.get(sub);
      if (missed.includes(sub)) row.missed += 1;
      row.arrays += 1;
    });
  });

  // Score value per subtest: normalize to 0–100 where 100 = no misses.
  // bySubtest scores are percentages for UTBK or scaled points for SKD; keep the
  // latest raw value for display and derive an ordinal weakness rank.
  const latest = new Map();
  [...history].reverse().forEach((h) => {
    if (h.bySubtest && typeof h.bySubtest === "object") {
      Object.entries(h.bySubtest).forEach(([sub, val]) => latest.set(sub, Number(val) || 0));
    }
  });

  return [...stats.values()]
    .filter((r) => r.arrays > 0)
    .map((r) => ({
      sub: r.sub,
      missed: r.missed,
      sessions: r.arrays,
      latest: latest.has(r.sub) ? latest.get(r.sub) : null,
      weakness: r.arrays ? r.missed / r.arrays : 0
    }))
    .sort((a, b) => b.weakness - a.weakness);
}

export function renderProgressView(container, ctx) {
  const st = store.state;
  const tier = getRankTier(st.totalXp);
  const history = st.quizHistory || [];
  const stats = collectSubtestStats();
  const doneCount = st.completedLessons.length;
  const totalLessons = CURRICULUM.length;
  const reviews = st.reviewQuestions || [];
  const wrongIds = st.wrongQuestionIds || [];

  const accuracyAvg = history.length
    ? Math.round(history.reduce((a, h) => a + (Number(h.accuracy) || 0), 0) / history.length)
    : null;

  const weak = stats[0] || null;

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">🩺 PROGRES SAYA</div>
      <h1 class="hero-title" style="font-size:clamp(1.4rem,3vw,2rem);">Peta kekuatanmu sejauh ini.</h1>
      <p class="hero-desc">
        Semua angka dihitung dari sesi yang tersimpan di perangkat ini. Tidak ada prediksi kelulusan — ini cermin latihanmu.
      </p>
      <div class="hero-stats">
        <div class="stat-chip"><strong>${tier.badge} ${tier.name}</strong><span>${st.totalXp} XP</span></div>
        <div class="stat-chip"><strong>${doneCount}/${totalLessons}</strong><span>Materi selesai</span></div>
        <div class="stat-chip"><strong>${history.length}</strong><span>Sesi tryout</span></div>
        <div class="stat-chip"><strong>${accuracyAvg == null ? "—" : accuracyAvg + "%"}</strong><span>Akurasi rata-rata</span></div>
      </div>
    </section>

    ${
      history.length === 0 && doneCount === 0
        ? `<section class="card"><div class="empty-state">
            Belum ada data progres. Kerjakan satu tryout atau selesaikan satu materi dulu, nanti peta kelemahanmu muncul di sini.
            <div style="margin-top:14px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button class="btn btn-primary" data-progress-go="practice">Mulai Tryout CBT</button>
              <button class="btn btn-secondary" data-progress-go="study">Baca Materi</button>
            </div>
          </div></section>`
        : ""
    }

    ${
      stats.length > 0
        ? `<section class="card" style="margin-bottom:18px;">
            <div class="card-top"><div><span class="tag tag-cyan">PETA KELEMAHAN</span><h3 style="margin:6px 0 0;">Subtes dengan catatan salah terbanyak</h3></div></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Subtes</th><th>Skor terakhir</th><th>Sesi</th><th>Salah</th><th>Prioritas</th></tr></thead>
                <tbody>
                  ${stats.map((s) => `<tr>
                    <td><strong>${ctx.escapeHtml(s.sub)}</strong></td>
                    <td class="mono">${s.latest == null ? "—" : s.latest}</td>
                    <td class="mono">${s.sessions}</td>
                    <td class="mono">${s.missed}</td>
                    <td>${s.weakness >= 0.5 ? `<span class="tag tag-coral">TINGGI</span>` : s.weakness >= 0.25 ? `<span class="tag tag-amber">SEDANG</span>` : `<span class="tag tag-lime">RENDAH</span>`}</td>
                  </tr>`).join("")}
                </tbody>
              </table>
            </div>
            <p style="margin:10px 0 0; font-size:12px; color:var(--text-muted);">
              Prioritas dihitung dari proporsi sesi yang memuat subtes ini sebagai salah. Bukan prediksi kelulusan.
            </p>
          </section>`
        : ""
    }

    ${
      weak
        ? `<section class="card" style="margin-bottom:18px; border-color:var(--accent-coral);">
            <div class="card-top"><div><span class="tag tag-coral">FOKUS BERIKUTNYA</span><h3 style="margin:6px 0 0;">Perkuat ${ctx.escapeHtml(weak.sub)}</h3></div></div>
            <p style="margin:6px 0 12px; font-size:13.5px; color:var(--text-secondary);">
              Subtes ini paling sering muncul sebagai salah di sesimu. Ulangi soal yang salah, lalu baca ringkasan materinya.
            </p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-primary" data-progress-go="review">Buka antrean ${reviews.length} soal salah</button>
              <button class="btn btn-secondary" data-progress-go="practice">Latihan subtes ini</button>
            </div>
          </section>`
        : ""
    }

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top"><div><span class="tag tag-lime">RIWAYAT</span><h3 style="margin:6px 0 0;">Sesi terakhir</h3></div></div>
      ${
        history.length === 0
          ? `<p style="margin:8px 0 0; font-size:13px; color:var(--text-muted);">Belum ada sesi.</p>`
          : `<div class="card-grid" style="margin-top:10px;">
              ${history.slice(0, 6).map((h) => `<div class="card">
                <div class="card-top">
                  <span class="tag ${h.mode === "full" ? "tag-violet" : h.mode === "exam" ? "tag-amber" : "tag-cyan"}">${String(h.mode || "sesi").toUpperCase()}</span>
                  <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${new Date(h.date).toLocaleDateString("id-ID")}</span>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:baseline;">
                  <strong style="font-size:22px; font-family:var(--font-display);">${h.accuracy}%</strong>
                  <span class="mono" style="font-size:12px; color:var(--text-secondary);">${h.score}/${h.total}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${h.accuracy}%;"></div></div>
              </div>`).join("")}
            </div>`
      }
    </section>

    <section class="card">
      <div class="card-top"><div><span class="tag">RINGKASAN</span><h3 style="margin:6px 0 0;">Yang sudah kamu kumpulkan</h3></div></div>
      <div class="hero-stats" style="margin-top:12px;">
        <div class="stat-chip"><strong>${wrongIds.length}</strong><span>Soal pernah salah</span></div>
        <div class="stat-chip"><strong>${reviews.length}</strong><span>Antrean ulangi</span></div>
        <div class="stat-chip"><strong>${(st.bookmarkedReels || []).length}</strong><span>Reels disimpan</span></div>
        <div class="stat-chip"><strong>${GLOSSARY.length}</strong><span>Istilah glosarium</span></div>
      </div>
    </section>
  `;

  container.querySelectorAll("[data-progress-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.progressGo;
      if (target === "review") {
        ctx.navigate("practice");
        return;
      }
      ctx.navigate(target);
    });
  });
}
