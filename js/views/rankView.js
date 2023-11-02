import { TRACKS } from "../data/tracks.js";
import { store } from "../store.js";
import { getRankTier, RANK_TIERS } from "../engine/bloodBridge.js";

const BENCHMARK_PEERS = [
  { name: "Nadia Putri (ITB Target)", track: "utbk", xp: 2840, avgAcc: 92, streak: 19 },
  { name: "Dimas Pratama (STAN)", track: "kedinasan", xp: 2410, avgAcc: 89, streak: 14 },
  { name: "Rizky Alfarizi (CPNS)", track: "cpns", xp: 1890, avgAcc: 86, streak: 12 },
  { name: "Aulia Rahma (MAN IC)", track: "sma", xp: 1340, avgAcc: 84, streak: 9 },
  { name: "Bima Sakti (UI Target)", track: "utbk", xp: 980, avgAcc: 81, streak: 7 },
  { name: "Zahra K. (STIS)", track: "kedinasan", xp: 690, avgAcc: 78, streak: 6 },
  { name: "Fajar Nugroho (CPNS)", track: "cpns", xp: 460, avgAcc: 74, streak: 4 },
  { name: "Keisha M. (SMP Unggulan)", track: "smp", xp: 310, avgAcc: 76, streak: 5 }
];

export function renderRankView(container, ctx) {
  const st = store.state;
  const tier = getRankTier(st.totalXp);
  const pctToNext = Math.min(100, Math.round(((st.totalXp - tier.minXp) / Math.max(1, tier.nextXp - tier.minXp)) * 100));
  const avgAcc = st.quizHistory.length
    ? Math.round(st.quizHistory.reduce((a, h) => a + h.accuracy, 0) / st.quizHistory.length)
    : 0;

  const userRow = { name: `${st.userName} (Kamu)`, track: st.focusTrack, xp: st.totalXp, avgAcc, streak: st.streakDays, isYou: true };
  const board = [...BENCHMARK_PEERS, userRow].sort((a, b) => b.xp - a.xp);
  const yourRank = board.findIndex((r) => r.isYou) + 1;

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">🏆 PERINGKAT & TIER NASIONAL (BLOOD RANK ENGINE)</div>
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:14px; align-items:center;">
        <div>
          <h1 class="hero-title">${tier.badge} Tier ${tier.name} — Peringkat #${yourRank}</h1>
          <p class="hero-desc" style="margin-bottom:10px;">
            Kumpulkan XP dari Tryout CBT (+25 XP/benar), Modul (+60 XP), dan Kuis Kilat EduReels (+10 XP).
          </p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <input type="text" id="username-input" value="${ctx.escapeHtml(st.userName)}" placeholder="Nama Panggilan" style="padding:9px 12px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-strong); font-size:13.5px;" />
          <button class="btn btn-secondary btn-sm" id="save-name-btn">Simpan</button>
        </div>
      </div>

      <div style="margin-top:12px; max-width:520px;">
        <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:6px;">
          <span class="mono">${st.totalXp} XP</span>
          <span class="mono" style="color:var(--text-muted);">Target Tier Berikutnya: ${tier.nextXp} XP</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pctToNext}%;"></div></div>
      </div>

      <div class="tag-row" style="margin-top:16px;">
        ${RANK_TIERS.map((t) => `<span class="flag-badge" style="${t.code === tier.code ? "border-color:var(--accent-primary); color:var(--accent-primary);" : ""}">${t.badge} ${t.name} (${t.minXp}+ XP)</span>`).join("")}
      </div>
    </section>

    <div class="section-heading" style="flex-wrap:wrap;">
      <div>
        <h2>Papan Peringkat Benchmark Nasional</h2>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:13px;">
          100% frontend lokal. Kamu bisa backup/restore progres ke file JSON kapan saja.
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" id="export-btn">⬇ Backup JSON</button>
        <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
          ⬆ Restore JSON
          <input type="file" id="import-input" accept=".json" style="display:none;" />
        </label>
        <button class="btn btn-ghost btn-sm" id="reset-all-btn" style="color:var(--accent-coral);">Reset Data</button>
      </div>
    </div>

    <div style="overflow-x:auto;">
      <table class="rank-table">
        <thead>
          <tr><th>Rank</th><th>Peserta</th><th>Jalur Fokus</th><th>Tier</th><th>Akurasi</th><th>Streak</th><th>Total XP</th></tr>
        </thead>
        <tbody>
          ${board.map((row, i) => {
            const rTier = getRankTier(row.xp);
            const tObj = TRACKS.find((x) => x.id === row.track);
            return `
              <tr class="${row.isYou ? "is-you" : ""}">
                <td class="mono">#${i + 1}</td>
                <td>${ctx.escapeHtml(row.name)}</td>
                <td><span class="tag tag-cyan">${tObj ? tObj.shortCode : row.track}</span></td>
                <td>${rTier.badge} ${rTier.name}</td>
                <td class="mono">${row.avgAcc}%</td>
                <td class="mono">${row.streak}d 🔥</td>
                <td class="mono" style="color:var(--accent-primary); font-weight:800;">${row.xp} XP</td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;

  container.querySelector("#save-name-btn").addEventListener("click", () => {
    store.setUserName(container.querySelector("#username-input").value);
    renderRankView(container, ctx);
  });

  container.querySelector("#export-btn").addEventListener("click", () => {
    const blob = new Blob([store.exportJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `collage-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  container.querySelector("#import-input").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      store.importJson(await file.text());
      ctx.syncTopbar(); ctx.syncSidebarProgress(); renderRankView(container, ctx);
    } catch (err) {
      alert("Gagal mengimpor file backup: " + err.message);
    }
  });

  container.querySelector("#reset-all-btn").addEventListener("click", () => {
    if (confirm("Reset seluruh XP, riwayat tryout, dan progres belajar di browser ini?")) {
      store.resetAll(); ctx.syncTopbar(); ctx.syncSidebarProgress(); renderRankView(container, ctx);
    }
  });
}
