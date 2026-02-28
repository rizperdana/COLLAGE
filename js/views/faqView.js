const FAQ_ITEMS = [
  {
    q: "Apa bedanya Latihan dan Tryout CBT?",
    a: "Latihan menampilkan pembahasan dan jebakan langsung setelah menjawab. Tryout CBT memakai timer ketat per subtes dan evaluasi penuh di akhir, meniru CAT BKN."
  },
  {
    q: "Apakah semua materi dan soal gratis?",
    a: "Ya. Semua materi, bank soal, tryout, dan pembahasan gratis tanpa akun. Progres tersimpan di perangkat ini."
  },
  {
    q: "Bagaimana aturan Passing Grade SKD 2026?",
    a: "SKD terdiri dari TWK 30 soal, TIU 35 soal, dan TKP 45 soal. Ambang batas umum: TWK 65, TIU 80, TKP 166. Jalur Cumlaude/Diaspora dan Disabilitas/Papua punya ketentuan berbeda yang bisa dipilih di menu Tryout."
  },
  {
    q: "Kenapa Tryout memilih paket berbeda setiap kali?",
    a: "Soal diacak per Paket (1–20) sehingga setiap percobaan terasa berbeda, tetapi paket yang sama selalu memberi urutan soal yang sama agar bisa dibandingkan."
  },
  {
    q: "Apakah bisa dipakai offline?",
    a: "Bisa. Setelah dibuka sekali, aplikasi tersimpan di cache Service Worker dan tetap jalan tanpa koneksi. Ada tombol Install untuk memasangnya sebagai aplikasi."
  },
  {
    q: "Di mana saya bisa melihat kelemahan saya?",
    a: "Buka Progres Saya untuk melihat akurasi per jalur dan subtes, soal yang pernah salah, serta XP dan peringkat."
  }
];

export function renderFaqView(container, ctx) {
  container.innerHTML = `
    <div class="view-header">
      <h1>Info & FAQ</h1>
      <p class="view-sub">Pertanyaan yang sering ditanyakan seputar belajar, tryout, dan SKD.</p>
    </div>
    <div class="faq-list" style="display:flex; flex-direction:column; gap:10px;">
      ${FAQ_ITEMS.map((f, i) => `
        <details class="card faq-item" style="background:var(--bg-surface); padding:14px 16px;" ${i === 0 ? "open" : ""}>
          <summary style="cursor:pointer; font-weight:600;">${ctx.escapeHtml(f.q)}</summary>
          <p style="margin-top:8px; color:var(--text-muted); line-height:1.5;">${ctx.escapeHtml(f.a)}</p>
        </details>
      `).join("")}
    </div>
  `;
}
