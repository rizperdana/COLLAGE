import { store } from "../store.js";

// Ambang batas resmi SKD CPNS (KepmenPANRB) — dipakai untuk kalkulator skor.
const SKD_PATHS = [
  { id: 0, label: "Umum", rules: [
      { subtest: "TWK", max: 150, min: 65 },
      { subtest: "TIU", max: 175, min: 80 },
      { subtest: "TKP", max: 225, min: 166 }
    ], totalMin: 311 },
  { id: 1, label: "Cumlaude / Diaspora", rules: [
      { subtest: "TWK", max: 150, min: 65 },
      { subtest: "TIU", max: 175, min: 85 },
      { subtest: "TKP", max: 225, min: 166 }
    ], totalMin: 311 },
  { id: 2, label: "Disabilitas / Papua", rules: [
      { subtest: "TWK", max: 150, min: 65 },
      { subtest: "TIU", max: 175, min: 60 },
      { subtest: "TKP", max: 225, min: 166 }
    ], totalMin: 286 }
];

const UTBK_BLOCKS = [
  { name: "Penalaran Umum", items: 30, minutes: 30 },
  { name: "Pengetahuan & Pemahaman Umum", items: 20, minutes: 15 },
  { name: "Pemahaman Bacaan & Menulis", items: 20, minutes: 25 },
  { name: "Pengetahuan Kuantitatif", items: 20, minutes: 20 },
  { name: "Literasi Bahasa Indonesia", items: 30, minutes: 42.5 },
  { name: "Literasi Bahasa Inggris", items: 20, minutes: 20 },
  { name: "Penalaran Matematika", items: 20, minutes: 25 }
];

function pickPath() {
  const cat = Number(store.state.skdCategory) || 0;
  return SKD_PATHS.find((p) => p.id === cat) || SKD_PATHS[0];
}

export function renderPassingView(container, ctx) {
  const path = pickPath();
  const lastCbt = [...store.state.quizHistory].reverse().find((h) => String(h.track || "").toLowerCase() === "cpns") || null;

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">🎯 PASSING GRADE & AMBANG BATAS</div>
      <h1 class="hero-title" style="font-size:clamp(1.4rem,3vw,2rem);">Cek nilai minimum sebelum daftar.</h1>
      <p class="hero-desc">
        Referensi ambang batas SKD CPNS 2026 (KepmenPANRB 674/2026) dan komposisi blok UTBK-SNBT.
        Pilih kategori pelamarmu — tabel di bawah menyesuaikan.
      </p>
    </section>

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top">
        <div>
          <span class="tag tag-cyan">KATEGORI PELAMAR SKD</span>
          <h3 style="margin:6px 0 4px;">Kategori: ${ctx.escapeHtml(path.label)}</h3>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">
            Nilai maksimal total 550 (TWK 150 + TIU 175 + TKP 225). Total minimal kategori ini: <strong>${path.totalMin}</strong>.
          </p>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;">
        ${SKD_PATHS.map((p) => `<button class="pill ${p.id === path.id ? "active" : ""}" data-skd-path="${p.id}">${ctx.escapeHtml(p.label)}</button>`).join("")}
      </div>
    </section>

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top"><div><span class="tag tag-cyan">SKD CPNS</span><h3 style="margin:6px 0 0;">Ambang batas per subtes</h3></div></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Subtes</th><th>Maks</th><th>Ambang batas</th><th>Skor terakhir</th><th>Status</th></tr></thead>
          <tbody>
            ${path.rules.map((r) => {
              const last = (lastCbt && lastCbt.bySubtest && lastCbt.bySubtest[r.subtest] != null)
                ? lastCbt.bySubtest[r.subtest]
                : (store.state.lastBySubtest && store.state.lastBySubtest[r.subtest] != null ? store.state.lastBySubtest[r.subtest] : null);
              const pass = last == null ? null : Number(last) >= r.min;
              return `<tr>
                <td><strong>${r.subtest}</strong></td>
                <td class="mono">${r.max}</td>
                <td class="mono">≥ ${r.min}</td>
                <td class="mono">${last == null ? "—" : last}</td>
                <td>${pass == null ? `<span class="tag">belum ada</span>` : pass ? `<span class="tag tag-lime">LOLOS</span>` : `<span class="tag tag-coral">KURANG</span>`}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <p style="margin:10px 0 0; font-size:12px; color:var(--text-muted);">
        Skor terakhir diambil dari sesi tryout SKD CPNS terakhir di perangkat ini. Ambang batas bisa berubah; cek pengumuman resmi BKN.
      </p>
    </section>

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top"><div><span class="tag tag-lime">UTBK-SNBT</span><h3 style="margin:6px 0 0;">Komposisi 7 subtes & blocking time</h3></div></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Subtes</th><th>Soal</th><th>Menit</th><th>Menit per soal</th></tr></thead>
          <tbody>
            ${UTBK_BLOCKS.map((b) => `<tr>
              <td>${ctx.escapeHtml(b.name)}</td>
              <td class="mono">${b.items}</td>
              <td class="mono">${b.minutes}</td>
              <td class="mono">${(b.minutes / b.items).toFixed(2)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p style="margin:10px 0 0; font-size:12px; color:var(--text-muted);">Total 160 soal, 195 menit. Blocking time: pindah subtes saat timer blok habis.</p>
    </section>
  `;

  container.querySelectorAll("[data-skd-path]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.setSkdCategory(Number(btn.dataset.skdPath));
      renderPassingView(container, ctx);
    });
  });
}
