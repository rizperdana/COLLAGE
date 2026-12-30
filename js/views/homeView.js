import { TRACKS } from "../data/tracks.js";
import { CURRICULUM } from "../data/curriculum.js";
import { QUESTION_MANIFEST } from "../data/questions.js";
import { store } from "../store.js";
import { getRankTier, getEngineStatus } from "../engine/bloodBridge.js";

export function renderHomeView(container, ctx) {
  const query = (ctx.searchQuery || "").trim().toLowerCase();
  const today = store.state.dailyLog && store.state.dailyLog.date === new Date().toISOString().slice(0, 10)
    ? store.state.dailyLog
    : { date: "", lessons: 0, quizzes: 0 };
  const dailyDone = (today.lessons >= 1 ? 1 : 0) + (today.quizzes >= 1 ? 1 : 0);
  const dailyPct = Math.round((dailyDone / 2) * 100);
  const dueReviews = store.getDueReviews();
  const dailyHint = dailyDone === 2
    ? "Target hari ini sudah tercapai. Tambah 1 tryout untuk lebih siap."
    : today.lessons < 1
      ? "Baca dan selesaikan minimal 1 modul hari ini."
      : "Satu latihan / tryout lagi untuk melunasi target hari ini.";
  const focus = TRACKS.find((t) => t.id === store.state.focusTrack) || TRACKS[0];
  const tier = getRankTier(store.state.totalXp);
  const engine = getEngineStatus();

  const visibleTracks = TRACKS.filter(
    (t) =>
      !query ||
      t.name.toLowerCase().includes(query) ||
      t.shortCode.toLowerCase().includes(query) ||
      t.targets.toLowerCase().includes(query)
  );

  container.innerHTML = `
    <section class="hero-card">
      ${(() => {
        const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }).format(new Date()));
        const greet = hour < 11 ? "Selamat pagi, Pejuang!" : hour < 15 ? "Selamat siang, Pejuang!" : hour < 18 ? "Selamat sore, Pejuang!" : "Selamat malam, Pejuang!";
        return `<p style="margin:0 0 10px; font-weight:700; color:var(--accent-primary);">${greet} Semangat hari ini!</p>`;
      })()}
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; align-items:center;">
        <div class="hero-eyebrow">🇮🇩 PUSAT PERSIAPAN UJIAN NASIONAL INDONESIA</div>
        <span class="flag-badge" title="Core scoring & ranking powered by Blood language specification">🩸 ${engine.label}</span>
      </div>
      <h1 class="hero-title">Satu platform untuk tembus SMP, SMA, UTBK-SNBT, CPNS & Sekolah Kedinasan.</h1>
      <p class="hero-desc">
        Fokus aktif: <strong style="color:var(--accent-primary);">${focus.icon} ${focus.name}</strong>.
        Pelajari konsep mendalam, scroll <strong>EduReels</strong> ala TikTok sesuai target ujianmu, latihan CBT dengan skor IRT & Passing Grade SKD 2026, lalu kejar peringkat nasional.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button class="btn btn-primary" data-jump="reels">📱 Scroll EduReels (${focus.shortCode})</button>
        <button class="btn btn-secondary" data-jump="practice">⚡ Mulai Tryout CBT</button>
        <button class="btn btn-secondary" data-jump="study">📘 Materi Mendalam</button>
        <button class="btn btn-ghost" data-jump="rank">🏆 Peringkat (${tier.badge} ${tier.name})</button>
        <button class="btn btn-secondary" data-drill="1">🔥 Drilling Harian</button>
      </div>
      <div class="hero-stats">
        <div class="stat-chip"><strong>${tier.badge} ${tier.name}</strong><span>${store.state.totalXp} XP • Rank Aktif</span></div>
        <div class="stat-chip"><strong>${store.state.completedLessons.length}/${CURRICULUM.length}</strong><span>Modul Dikuasai</span></div>
        <div class="stat-chip"><strong>${store.state.answeredCorrectly.length}/${QUESTION_MANIFEST.total}</strong><span>Soal Takluk</span></div>
        <div class="stat-chip"><strong>${store.state.streakDays} Hari 🔥</strong><span>Streak Belajar</span></div>
      </div>
    </section>

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top">
        <div>
          <span class="tag tag-lime">RENCANA HARI INI</span>
          <h3 style="margin:6px 0 0;">Target harian biar progres jalan terus</h3>
        </div>
        <span class="mono" style="font-size:12px; color:var(--text-muted);">Streak ${store.state.streakDays} hari</span>
      </div>
      <div class="hero-stats" style="margin-top:12px;">
        <div class="stat-chip"><strong>${today.lessons}/1</strong><span>Modul selesai</span></div>
        <div class="stat-chip"><strong>${today.quizzes}/1</strong><span>Latihan / tryout</span></div>
        <div class="stat-chip"><strong>${store.state.answeredCorrectly.length}/${QUESTION_MANIFEST.total}</strong><span>Soal takluk</span></div>
      </div>
      <div class="progress-track" style="margin-top:12px;"><div class="progress-fill" style="width:${dailyPct}%;"></div></div>
      <p style="margin:12px 0 0; font-size:13.5px; color:var(--text-secondary);">${dailyHint}</p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:12px;">
        <button class="btn btn-primary btn-sm" data-jump="study">📘 Lanjut modul</button>
        <button class="btn btn-secondary btn-sm" data-jump="practice">⚡ Latihan soal</button>
      </div>
    </section>

    ${dueReviews.length > 0
      ? `<section class="card" style="margin-bottom:18px;">
        <span class="tag tag-coral">REVIEW HARI INI</span>
        <h3 style="margin:8px 0 6px;">${dueReviews.length} soal salah siap diulang</h3>
        <p style="color:var(--text-secondary); font-size:13px; margin:0 0 12px;">
          Klik untuk mulai ulang soal yang kadaluarsa pada tenggatnya. Benar 4x berurutan = hafal.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button class="btn btn-primary" data-jump="practice">🔁 Mulai Review Hari Ini</button>
          <button class="btn btn-secondary" data-jump="rank">🏆 Lihat Peringkat</button>
        </div>
      </section>`
      : ""}

    <div class="section-heading">
      <div>
        <h2>Pilih Fokus Jalur Seleksi</h2>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:13.5px;">
          Klik kartu untuk membedah kisi-kisi, ambang batas nilai, dan strategi lolos, atau jadikan fokus utama belajarmu.
        </p>
      </div>
    </div>

    <div class="card-grid">
      ${visibleTracks
        .map((t) => {
          const isFocus = t.id === store.state.focusTrack;
          const qCount = QUESTION_MANIFEST[t.id] || 0;
          return `
            <article class="card card-clickable" data-open-track="${t.id}" style="${isFocus ? "border-color:var(--accent-primary);" : ""}">
              <div class="card-top">
                <span class="flag-badge">${t.icon} ${t.level}</span>
                ${isFocus ? `<span class="tag tag-lime">FOKUS AKTIF</span>` : `<span class="tag ${t.accent}">${t.shortCode}</span>`}
              </div>
              <div>
                <h3 style="font-size:19px; margin-bottom:4px;">${t.name}</h3>
                <p style="margin:0; font-size:13px; color:var(--text-secondary);">${t.targets}</p>
              </div>
              <div style="font-size:12px; color:var(--text-muted); background:var(--bg-elevated); padding:9px 11px; border-radius:10px;">
                <strong style="color:var(--text-primary); display:block;">${t.scoring}</strong>
                <span class="mono">${t.duration}</span>
              </div>
              <div style="margin-top:auto; padding-top:8px; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center; font-size:12.5px;">
                <span class="mono" style="color:var(--text-muted);">${qCount} soal CBT siap</span>
                <span style="color:var(--accent-primary); font-weight:700;">Bedah Kisi-Kisi →</span>
              </div>
            </article>`;
        })
        .join("")}
    </div>

    <article class="card card-clickable" data-open-world style="margin-top:14px; display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap;">
      <div>
        <span class="flag-badge">🌏 Ujian Dunia</span>
        <h3 style="font-size:18px; margin:8px 0 4px;">Belajar &amp; Tryout untuk 71 ujian di seluruh dunia</h3>
        <p style="margin:0; font-size:13px; color:var(--text-secondary);">Dari UTBK-SNBT hingga SAT, A-Level, Gaokao, Suneung — pilih negara dan ujiannya.</p>
      </div>
      <span style="color:var(--accent-primary); font-weight:700; white-space:nowrap;">Buka COLLAGE Dunia →</span>
    </article>
  `;

  container.querySelectorAll("[data-jump]").forEach((btn) => btn.addEventListener("click", () => ctx.navigate(btn.dataset.jump)));
  container.querySelectorAll("[data-drill]").forEach((btn) => btn.addEventListener("click", () => { ctx.pendingDailyDrill = true; ctx.navigate("practice"); }));
  container.querySelectorAll("[data-open-track]").forEach((card) => card.addEventListener("click", () => openTrackModal(card.dataset.openTrack, ctx)));
  container.querySelector("[data-open-world]")?.addEventListener("click", () => { window.location.href = "v8/"; });
}

function openTrackModal(trackId, ctx) {
  const t = TRACKS.find((x) => x.id === trackId);
  if (!t) return;
  const modal = document.getElementById("global-modal");
  const body = document.getElementById("global-modal-body");
  const recLessons = t.recommendedLessons.map((id) => CURRICULUM.find((l) => l.id === id)).filter(Boolean);

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
      <div>
        <span class="flag-badge" style="margin-bottom:8px;">${t.icon} ${t.level}</span>
        <h2 style="font-size:25px;">${t.name}</h2>
      </div>
      <button class="icon-btn" id="close-modal-btn">✕</button>
    </div>

    <div class="tag-row" style="margin:12px 0 16px;">
      <span class="tag tag-cyan">${t.scoring}</span>
      <span class="tag tag-amber">${t.duration}</span>
    </div>

    <div class="callout callout-cyan" style="margin-bottom:16px;">
      <strong style="display:block; margin-bottom:4px;">Mekanisme Penilaian & Passing Grade</strong>
      <span style="font-size:13.5px;">${t.scoringMechanics}</span>
    </div>

    <h3 style="font-size:16px; margin-bottom:10px;">Struktur Subtes & Materi</h3>
    <div style="display:grid; gap:10px; margin-bottom:18px;">
      ${t.sections.map((s) => `
        <div style="background:var(--bg-elevated); border:1px solid var(--border-subtle); border-radius:12px; padding:12px 14px;">
          <strong style="color:var(--accent-primary); font-size:14px;">${s.name}</strong>
          <p style="margin:4px 0 0; font-size:13.5px; color:var(--text-secondary);">${s.details}</p>
        </div>`).join("")}
    </div>

    <h3 style="font-size:16px; margin-bottom:10px;">Modul Rekomendasi</h3>
    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
      ${recLessons.map((l) => `<button class="btn btn-secondary btn-sm" data-open-lesson="${l.id}">📘 ${l.title}</button>`).join("")}
    </div>

    <h3 style="font-size:16px; margin-bottom:10px;">Strategi Lolos Skor Tinggi</h3>
    <ol class="step-list" style="margin-bottom:20px;">
      ${t.strategyPlaybook.map((tip, i) => `
        <li class="step-card">
          <div class="step-num">${i + 1}</div>
          <div style="font-size:14px;">${tip}</div>
        </li>`).join("")}
    </ol>

    <div style="display:flex; justify-content:flex-end; flex-wrap:wrap; gap:10px; border-top:1px solid var(--border-subtle); padding-top:14px;">
      <button class="btn btn-secondary" id="set-focus-btn">Jadikan Fokus Utama</button>
      <button class="btn btn-primary" id="go-reels-btn">Buka EduReels ${t.shortCode} →</button>
    </div>
  `;

  modal.classList.add("open");
  body.querySelector("#close-modal-btn").addEventListener("click", () => modal.classList.remove("open"));
  body.querySelector("#set-focus-btn").addEventListener("click", () => {
    store.setFocusTrack(t.id); modal.classList.remove("open"); ctx.syncTopbar(); ctx.renderCurrentView();
  });
  body.querySelector("#go-reels-btn").addEventListener("click", () => {
    store.setFocusTrack(t.id); modal.classList.remove("open"); ctx.syncTopbar(); ctx.navigate("reels");
  });
  body.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      modal.classList.remove("open"); ctx.activeLessonId = btn.dataset.openLesson; ctx.navigate("study");
    });
  });
}
