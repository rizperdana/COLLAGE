import { GLOSSARY, GLOSSARY_TRACKS } from "../data/glossary.js";
import { TRACKS } from "../data/tracks.js";

const FAQ = [
  { q: "Apakah progres saya tersimpan di server?", a: "Tidak. Semua progres (XP, materi selesai, riwayat tryout, soal salah) tersimpan di localStorage perangkat ini. Ekspor/Impor ada di Progres Saya untuk pindah perangkat." },
  { q: "Bagaimana Passing Grade SKD 2026 dihitung?", a: "Total = TWK + TIU + TKP, maksimal 550. Ambang batas tiap kategori pelamar (Umum, Cumlaude/Diaspora, Disabilitas/Papua) dijelaskan di halaman Passing Grade beserta syarat per subtes." },
  { q: "Apa itu skor IRT di Tryout CBT?", a: "Item Response Theory membobot soal sesuai tingkat kesulitan, bukan sekadar jumlah benar. Jawaban benar pada soal sulit bernilai lebih tinggi." },
  { q: "Kenapa soal yang belum dijawab ikut dihitung salah?", a: "Saat tryout dikumpulkan lebih awal, soal kosong dianggap salah (sama seperti ujian asli). Tombol 'Ulangi Soal Salah' di hasil berguna untuk latihan ulang." },
  { q: "Apakah aplikasi bisa dipakai offline?", a: "Bisa. Aplikasi berjalan sebagai PWA dengan service worker — setelah kunjungan pertama, halaman dan data tersedia tanpa koneksi." }
];

let glossaryTrack = "all";

function trackLabel(id) {
  const t = TRACKS.find((x) => x.id === id);
  return t ? t.shortCode : id;
}

export function renderGlossaryView(container, ctx) {
  const query = (ctx.searchQuery || "").trim().toLowerCase();

  const visible = GLOSSARY.filter((g) => {
    const matchTrack = glossaryTrack === "all" || g.track === glossaryTrack;
    const hay = `${g.term} ${g.full} ${g.def} ${g.tip} ${g.tag}`.toLowerCase();
    return matchTrack && (!query || hay.includes(query));
  }).sort((a, b) => a.term.localeCompare(b.term, "id"));

  const counts = GLOSSARY_TRACKS.map((t) => ({
    id: t,
    n: GLOSSARY.filter((g) => g.track === t).length
  }));

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">📚 GLOSARIUM ISTILAH UJIAN</div>
      <h1 class="hero-title" style="font-size:clamp(1.4rem,3vw,2rem);">Istilah penting, satu tempat.</h1>
      <p class="hero-desc">
        Cari singkatan, istilah hukum, subtes, dan metode belajar. Gunakan kotak pencarian atau saring per jalur.
        ${query ? `Hasil untuk <strong style="color:var(--accent-primary);">"${ctx.escapeHtml(query)}"</strong>: ${visible.length} istilah.` : ""}
      </p>
    </section>

    <section class="card" style="margin-bottom:20px;">
      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <button class="pill ${glossaryTrack === "all" ? "active" : ""}" data-glossary-track="all">🌐 Semua (${GLOSSARY.length})</button>
        ${counts.map((c) => `<button class="pill ${glossaryTrack === c.id ? "active" : ""}" data-glossary-track="${c.id}">${ctx.escapeHtml(trackLabel(c.id))} (${c.n})</button>`).join("")}
      </div>
    </section>

    ${
      visible.length === 0

        ? `<section class="card"><div class="empty-state">Tidak ada istilah yang cocok${query ? ` untuk "${ctx.escapeHtml(query)}"` : ""}.</div></section>`
        : `<section class="glossary-grid">
            ${visible
              .map(
                (g) => `
              <article class="card glossary-card" data-glossary-term="${ctx.escapeHtml(g.term.toLowerCase())}">
                <div class="card-top">
                  <div>
                    <h3 style="margin:0; font-size:16px;">${ctx.escapeHtml(g.term)}</h3>
                    ${g.full ? `<div style="font-size:12px; color:var(--text-muted); margin-top:2px;">${ctx.escapeHtml(g.full)}</div>` : ""}
                  </div>
                  <span class="tag">${ctx.escapeHtml(trackLabel(g.track))}</span>
                </div>
                <p style="margin:10px 0 0; font-size:13.5px; line-height:1.55;">${ctx.escapeHtml(g.def)}</p>
                ${g.tip ? `<p style="margin:8px 0 0; font-size:12.5px; color:var(--text-secondary);"><strong>Tips:</strong> ${ctx.escapeHtml(g.tip)}</p>` : ""}
              </article>`
              )
              .join("")}
          </section>`
    }

    <section class="card" style="margin-top:22px;">
      <span class="tag tag-cyan">❓ PERTANYAAN UMUM</span>
      <div style="display:grid; gap:10px; margin-top:12px;">
        ${FAQ.map((f) => `
          <details style="border:1px solid var(--border-strong); border-radius:12px; padding:12px 14px;">
            <summary style="cursor:pointer; font-weight:700;">${ctx.escapeHtml(f.q)}</summary>
            <p style="margin:8px 0 0; font-size:14px; color:var(--text-secondary);">${ctx.escapeHtml(f.a)}</p>
          </details>`).join("")}
      </div>
    </section>
  `;

  container.querySelectorAll("[data-glossary-track]").forEach((btn) => {
    btn.addEventListener("click", () => {
      glossaryTrack = btn.dataset.glossaryTrack;
      renderGlossaryView(container, ctx);
    });
  });
}
