import { CURRICULUM } from "../data/curriculum.js";
import { GLOSSARY } from "../data/glossary.js";
import { store } from "../store.js";
import { getRankTier } from "../engine/bloodBridge.js";
import { presetPracticeFilter } from "./practiceView.js";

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
  const skdSubs = ["TWK", "TIU", "TKP"];
  const latestBy = st.lastBySubtest || {};
  const skdTotal = skdSubs.every((s) => latestBy[s] != null)
    ? skdSubs.reduce((a, s) => a + (Number(latestBy[s]) || 0), 0)
    : null;
  const target = Number(st.skdTarget) || 311;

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
    <section class="card" style="margin-bottom:18px;">
      <div class="card-top">
        <div>
          <span class="tag tag-amber">TARGET SKD</span>
          <h3 style="margin:6px 0 4px;">Target total SKD: ${target} / 550</h3>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">
            ${skdTotal == null
              ? "Belum ada skor SKD lengkap (TWK + TIU + TKP) tersimpan."
              : `Skor terakhir: <strong>${skdTotal}</strong> · ${skdTotal >= target ? "sudah melewati target 🎉" : `kurang ${target - skdTotal} poin`}`}
          </p>
        </div>
      </div>
      <div class="progress-track" style="margin-top:12px;">
        <div class="progress-fill" style="width:${Math.min(100, Math.round(((skdTotal || 0) / Math.max(1, target)) * 100))}%;"></div>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:12px;">
        <label for="skd-target-input" style="font-size:13px; color:var(--text-secondary);">Ubah target (0–550):</label>
        <input id="skd-target-input" type="number" min="0" max="550" value="${target}" class="short-input" style="width:100px; padding:7px 10px;" />
        <button class="btn btn-secondary btn-sm" id="skd-target-save">Simpan target</button>
        <button class="btn btn-ghost btn-sm" data-progress-go="passing">Lihat Passing Grade →</button>
      </div>
      <div class="table-wrap" style="margin-top:14px;">
        <table class="data-table">
          <thead><tr><th>Subtes SKD</th><th>Skor terakhir</th><th>Target</th><th>Status</th></tr></thead>
          <tbody>
            ${skdSubs.map((s) => {
              const max = s === "TIU" ? 175 : s === "TKP" ? 225 : 150;
              const tgt = Number((st.skdSubtestTargets || {})[s] ?? 0);
              const cur = latestBy[s] == null ? null : Number(latestBy[s]);
              const ok = cur != null && cur >= tgt;
              return `<tr>
                <td><strong>${s}</strong> <span style="color:var(--text-muted); font-size:12px;">(maks ${max})</span></td>
                <td class="mono">${cur == null ? "—" : cur}</td>
                <td><input type="number" min="0" max="${max}" value="${tgt}" id="subtest-target-${s}" class="short-input" style="width:84px; padding:6px 8px;" /></td>
                <td>${cur == null ? `<span class="tag">belum ada</span>` : ok ? `<span class="tag tag-lime">✓ tercapai</span>` : `<span class="tag tag-amber">kurang ${tgt - cur}</span>`}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <button class="btn btn-secondary btn-sm" id="subtest-target-save" style="margin-top:10px;">Simpan target per subtes</button>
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
      (() => {
        const recent = [...(store.state.quizHistory || [])].slice(0, 14).reverse();
        if (recent.length < 2) return "";
        const W = 560, H = 140, pad = 24, bw = (W - pad * 2) / recent.length;
        const avg = Math.round(recent.reduce((a, h) => a + (Number(h.accuracy) || 0), 0) / recent.length);
        const bars = recent.map((h, i) => {
          const acc = Math.max(0, Math.min(100, Number(h.accuracy) || 0));
          const bh = (H - pad * 2) * (acc / 100);
          const x = pad + i * bw, y = H - pad - bh;
          const col = acc >= 75 ? "var(--accent-primary)" : acc >= 50 ? "var(--accent-amber, #d9a441)" : "var(--accent-coral)";
          return `<rect x="${x + bw * 0.18}" y="${y}" width="${bw * 0.64}" height="${bh}" rx="3" fill="${col}" opacity="0.9"><title>${ctx.escapeHtml((h.date || "").slice(0, 10))} — ${acc}%</title></rect>`;
        }).join("");
        return `<section class="card" style="margin-bottom:18px;">
          <div class="card-top"><div><span class="tag tag-lime">TREN SKOR</span><h3 style="margin:6px 0 0;">Akurasi ${recent.length} sesi terakhir (rata-rata ${avg}%)</h3></div></div>
          <svg viewBox="0 0 ${W} ${H}" width="100%" style="height:auto; display:block;" role="img" aria-label="Grafik tren akurasi ${recent.length} sesi terakhir">
            <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="var(--border-subtle)" stroke-width="1"></line>
            <line x1="${pad}" y1="${pad}" x2="${W - pad}" y2="${pad}" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="4 4"></line>
            <text x="${pad}" y="${pad - 6}" font-size="10" fill="var(--text-secondary)">100%</text>
            <text x="${pad}" y="${H - 6}" font-size="10" fill="var(--text-secondary)">${ctx.escapeHtml((recent[0].date || "").slice(5, 10))}</text>
            <text x="${W - pad}" y="${H - 6}" font-size="10" fill="var(--text-secondary)" text-anchor="end">${ctx.escapeHtml((recent[recent.length - 1].date || "").slice(5, 10))}</text>
            ${bars}
          </svg>
        </section>`;
      })()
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
              <button class="btn btn-secondary" data-progress-go="weak-subtest" data-subtest="${ctx.escapeHtml(weak.sub)}">Latihan subtes ini</button>
            </div>
          </section>`
        : ""
    }

    ${
      reviews.length > 0
        ? `<section class="card" style="margin-bottom:18px;">
            <div class="card-top">
              <div>
                <span class="tag tag-coral">ANTREAN ULANGI</span>
                <h3 style="margin:6px 0 4px;">${reviews.length} soal belum tepat</h3>
                <p style="margin:0; font-size:13px; color:var(--text-secondary);">Daftar soal yang tersimpan untuk diulang. Buka Tryout CBT untuk mengerjakan antrean ini.</p>
              </div>
              <button class="btn btn-primary btn-sm" data-progress-go="review">Ulangi sekarang</button>
            </div>
            <ol style="margin:14px 0 0; padding-left:20px; display:grid; gap:8px; font-size:13.5px; color:var(--text-secondary);">
              ${reviews.slice(0, 12).map((q) => {
                const stem = String(q.stem || q.question || "").replace(/\s+/g, " ").slice(0, 130);
                const tags = [String(q.track || "").toUpperCase(), q.subtest].filter(Boolean).join(" · ");
                return `<li><span class="mono" style="font-size:11px; color:var(--text-muted);">${ctx.escapeHtml(tags)}</span><br/>${ctx.escapeHtml(stem)}${stem.length >= 130 ? "…" : ""}</li>`;
              }).join("")}
            </ol>
            ${reviews.length > 12 ? `<p style="margin:10px 0 0; font-size:12px; color:var(--text-muted);">+${reviews.length - 12} soal lain di antrean.</p>` : ""}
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
        <div class="stat-chip"><strong>${(st.bookmarkedLessons || []).length}</strong><span>Modul disimpan</span></div>
        <div class="stat-chip"><strong>${GLOSSARY.length}</strong><span>Istilah glosarium</span></div>
      </div>
    </section>

    <section class="card">
      <div class="card-top"><div><span class="tag">PINDAH PERANGKAT</span><h3 style="margin:6px 0 0;">Pindahkan progres ke perangkat lain</h3></div></div>
      <p style="margin:10px 0 14px; font-size:14px; color:var(--text-secondary);">Ekspor semua progres (modul, soal, XP, glosarium tersimpan) sebagai file JSON, lalu impor di perangkat lain.</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="progress-export-btn">⬇ Ekspor progres</button>
        <label class="btn btn-secondary btn-sm" for="progress-import-input" style="cursor:pointer;">⬆ Impor progres<input type="file" id="progress-import-input" accept="application/json,.json" hidden></label>
      </div>
      <div id="progress-io-msg" style="margin-top:10px; font-size:13px;"></div>
    </section>
  `;

  container.querySelectorAll("[data-progress-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.progressGo;
      if (target === "review") {
        ctx.navigate("practice");
        return;
      }
      if (target === "weak-subtest") {
        presetPracticeFilter(store.state.focusTrack, btn.dataset.subtest || "All");
        ctx.navigate("practice");
        return;
      }
      ctx.navigate(target);
    });
  });
  container.querySelector("#skd-target-save")?.addEventListener("click", () => {
    const input = container.querySelector("#skd-target-input");
    store.setSkdTarget(input ? input.value : 311);
    renderProgressView(container, ctx);
  });
  container.querySelector("#subtest-target-save")?.addEventListener("click", () => {
    skdSubs.forEach((s) => {
      const input = container.querySelector(`#subtest-target-${s}`);
      if (input) store.setSkdSubtestTarget(s, input.value);
    });
    renderProgressView(container, ctx);
  });

  container.querySelector("#progress-export-btn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(store.state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `collage-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  container.querySelector("#progress-import-input")?.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const msg = container.querySelector("#progress-io-msg");
    file.text().then((text) => {
      const data = JSON.parse(text);
      if (!data || typeof data !== "object" || !Array.isArray(data.completedLessons)) {
        if (msg) msg.innerHTML = `<span style="color:var(--coral);">File tidak dikenali sebagai progres COLLAGE.</span>`;
        return;
      }
      store.state = { ...store.state, ...data };
      store.save();
      ctx.syncSidebarProgress();
      if (msg) msg.innerHTML = `<span style="color:var(--emerald);">Progres berhasil diimpor. Memuat ulang…</span>`;
      setTimeout(() => renderProgressView(container, ctx), 500);
    }).catch(() => {
      if (msg) msg.innerHTML = `<span style="color:var(--coral);">Gagal membaca file JSON.</span>`;
    });
  });
}
