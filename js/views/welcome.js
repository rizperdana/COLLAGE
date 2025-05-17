// First-visit orientation: one short modal pointing at the main features.
// Shown once per device (store.welcomeSeen); can be dismissed or replayed from Peringkat.
export function maybeShowWelcome(store, modal, body) {
  if (!modal || !body) return;
  if (store.state.welcomeSeen) return;

  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:14px;">
      <span class="hero-eyebrow" style="align-self:flex-start;">👋 SELAMAT DATANG DI COLLAGE</span>
      <h2 style="margin:0; font-size:22px;">Belajar terarah, tanpa akun.</h2>
      <p style="margin:0; color:var(--text-secondary); font-size:14px;">
        Semua progres tersimpan di perangkat ini. Ini tiga pintu masuk utama:
      </p>
      <ul style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:8px; font-size:14px;">
        <li><strong>📘 Materi Inti</strong> — 45 modul ringkas dengan rumus, contoh, dan kuis kilat.</li>
        <li><strong>⚡ Tryout CBT</strong> — 288 soal HOTS, mode latihan & simulasi penuh bertimer.</li>
        <li><strong>📚 Glosarium</strong> — 68 istilah ujian; cari singkatan dan istilah hukum.</li>
      </ul>
      <p style="margin:0; color:var(--text-muted); font-size:12.5px;">
        Setelah mengerjakan tryout, buka <strong>🩺 Progres Saya</strong> untuk melihat peta kekuatanmu.
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
        <button class="btn btn-primary" id="welcome-start">Mulai Belajar</button>
      </div>
    </div>
  `;
  modal.classList.add("open");

  const close = () => {
    modal.classList.remove("open");
    if (typeof store.markWelcomeSeen === "function") store.markWelcomeSeen();
  };
  body.querySelector("#welcome-start")?.addEventListener("click", close);
  body.querySelector("#welcome-skip")?.addEventListener("click", close);
}
