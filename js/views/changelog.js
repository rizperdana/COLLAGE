// "Apa yang baru" — update notes shown once per app version, replayable from the sidebar.
export const APP_VERSION = "2026.12.28.2";
const RELEASES = [
  {
    v: "2026.12.28.2",
    items: [
      "⚡ <strong>Drilling Harian</strong> — 10 soal acak campuran semua jalur, langsung dari beranda.",
      "🔋 <strong>Mode Ringan</strong> untuk perangkat hemat: matikan bayangan & animasi. Tekan <strong>L</strong> atau tombol di topbar.",
      "📘 6 modul CPNS SKD baru: TWK Pancasila & Bela Negara, TIU Deret/Silogisme/Analitis, TKP Pelayanan (total 51 modul).",
    ],
  },
  {
    v: "2026.12.28.1",
    items: [
      "🌏 Pintu ke <strong>COLLAGE Dunia</strong> — 71 ujian masuk perguruan tinggi lintas negara (SAT, A-Level, Gaokao, Suneung, dll).",
      "🧭 Navigasi hash kini reaktif: tombol Back/Forward browser dan tautan <strong>#study</strong>, <strong>#practice</strong> langsung berpindah tampilan.",
    ],
  },
  {
    v: "2026.12.28",
    items: [
      "🧠 Contoh soal bisa dibuka langkah demi langkah (tombol <strong>Tampilkan langkah</strong>).",
      "📈 Akurasi per subtes di layar hasil tryout (UTBK/SMA/SMP).",
      "📡 Banner status offline + tombol Pasang Aplikasi (PWA).",
      "📌 Panduan pintasan keyboard lengkap — tekan <strong>?</strong>.",
    ],
  },
  {
    v: "2026.12.22",
    items: [
      "🔁 Tombol ulangi soal yang salah + antrean review di Progres Saya.",
      "🧭 Filter hasil (Semua / Salah / Ragu) dan filter status modul.",
      "📤 Ekspor / impor progres JSON untuk pindah perangkat.",
    ],
  },
];

function releaseHtml() {
  return RELEASES.map((r) => `
    <div style="display:grid; gap:6px;">
      <div class="mono" style="font-size:11px; color:var(--text-muted); letter-spacing:.05em;">v${r.v}</div>
      <ul style="margin:0; padding-left:18px; display:grid; gap:4px; font-size:14px;">
        ${r.items.map((i) => `<li>${i}</li>`).join("")}
      </ul>
    </div>`).join('<hr style="border:none; border-top:1px solid var(--border-subtle); margin:4px 0;"/>');
}

export function openChangelog(modal, body) {
  if (!modal || !body) return;
  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:14px;">
      <span class="hero-eyebrow" style="align-self:flex-start;">🆕 APA YANG BARU</span>
      <h2 style="margin:0; font-size:20px;">Pembaruan COLLAGE</h2>
      <div style="display:grid; gap:14px; max-height:52vh; overflow:auto; padding-right:4px;">
        ${releaseHtml()}
      </div>
      <button class="btn-primary" style="margin-top:6px;" onclick="document.getElementById('global-modal').classList.remove('open')">Tutup</button>
    </div>`;
  modal.classList.add("open");
}

export function maybeShowChangelog(store, modal, body) {
  if (!modal || !body) return;
  if (store.state.lastSeenVersion === APP_VERSION) return;
  store.markVersionSeen(APP_VERSION);
  // First visit shows the welcome tour instead; the changelog is for returning users.
  if (store.state.welcomeSeen) openChangelog(modal, body);
}
