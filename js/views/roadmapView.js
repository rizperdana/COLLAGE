import { TRACKS } from "../data/tracks.js";
import { CURRICULUM } from "../data/curriculum.js";
import { QUESTION_MANIFEST } from "../data/questions.js";
import { store } from "../store.js";

// Peta Belajar: exam countdown + a 4-phase roadmap personalised from real
// progress state, so the countdown and phases stay in sync with what the
// learner actually completed.
const PHASES = [
  {
    id: "fondasi",
    title: "Fondasi Konsep",
    icon: "🧱",
    goal: "Kuasai rumus & konsep inti lewat modul dan EduReels.",
    weight: 0.35,
    metric: (p) => p.lessonPct,
    metricLabel: "Modul dikuasai"
  },
  {
    id: "intensif",
    title: "Latihan Intensif",
    icon: "⚡",
    goal: "Banyak latihan soal & drilling harian buat bangun akurasi.",
    weight: 0.30,
    metric: (p) => p.questionPct,
    metricLabel: "Soal takluk"
  },
  {
    id: "simulasi",
    title: "Simulasi CBT",
    icon: "🖥️",
    goal: "Tryout penuh dengan timer ketat, tiru suasana CAT BKN.",
    weight: 0.25,
    metric: (p) => p.tryoutPct,
    metricLabel: "Tryout selesai"
  },
  {
    id: "har-h",
    title: "Kebut Hari H",
    icon: "🔥",
    goal: "Review soal salah & rumus kilat, jaga stamina.",
    weight: 0.10,
    metric: (p) => p.hariHPct,
    metricLabel: "Kesiapan akhir"
  }
];

function computeProgress() {
  const st = store.state;
  const lessonPct = CURRICULUM.length
    ? Math.min(100, Math.round((st.completedLessons.length / CURRICULUM.length) * 100))
    : 0;
  const questionPct = QUESTION_MANIFEST.total
    ? Math.min(100, Math.round((st.answeredCorrectly.length / QUESTION_MANIFEST.total) * 100))
    : 0;
  // Tryouts: each completed quizHistory entry on the focus track counts toward 5.
  const tryoutsDone = st.quizHistory.filter((h) => h.mode === "exam" || h.mode === "full").length;
  const tryoutPct = Math.min(100, Math.round((tryoutsDone / 5) * 100));
  const hariHPct = Math.min(100, Math.round(
    ((st.wrongQuestionIds.length === 0 ? 100 : 60) + (st.streakDays >= 3 ? 40 : 0))
  ));
  return { lessonPct, questionPct, tryoutPct, hariHPct, tryoutsDone };
}

function overallProgress(p) {
  // Weighted blend — phases are sequential, so a simple weighted sum is honest:
  // a learner is not "done" until the later phases are too.
  return Math.round(PHASES.reduce((sum, ph) => sum + ph.metric(p) * ph.weight, 0));
}

function formatCountdown(targetIso) {
  if (!targetIso) return null;
  const diff = new Date(targetIso + "T00:00:00").getTime() - Date.now();
  if (Number.isNaN(diff)) return null;
  const past = diff < 0;
  const abs = Math.abs(diff);
  const days = Math.floor(abs / 86400000);
  const hours = Math.floor((abs % 86400000) / 3600000);
  const mins = Math.floor((abs % 3600000) / 60000);
  return { past, days, hours, mins };
}

export function renderRoadmapView(container, ctx) {
  const p = computeProgress();
  const overall = overallProgress(p);
  const examDate = store.state.examDate || "";
  const cd = formatCountdown(examDate);
  const focus = TRACKS.find((t) => t.id === store.state.focusTrack) || TRACKS[0];
  const weakEntries = Object.entries(store.state.weakSubtests || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Which phase the learner is currently "in": the first phase not yet complete.
  const activePhaseIdx = Math.max(
    0,
    PHASES.findIndex((ph) => ph.metric(p) < 100)
  );

  const countdownHtml = examDate
    ? (() => {
        if (cd.past) {
          return `<div style="font-family:var(--font-mono); font-size:20px; font-weight:700; color:var(--accent-coral);">Hari H sudah lewat 🎯</div>
            <div style="color:var(--text-muted); font-size:12.5px; margin-top:4px;">Atur tanggal baru di bawah kalau masih ada tahapan lanjutan (SKB).</div>`;
        }
        const urgent = cd.days <= 7;
        return `<div style="font-family:var(--font-mono); font-size:26px; font-weight:700; color:${urgent ? "var(--accent-coral)" : "var(--accent-primary)"};">
            ${cd.days} <span style="font-size:13px; font-weight:600; color:var(--text-muted);">hari</span>
            ${String(cd.hours).padStart(2, "0")} <span style="font-size:13px; font-weight:600; color:var(--text-muted);">jam</span>
            ${String(cd.mins).padStart(2, "0")} <span style="font-size:13px; font-weight:600; color:var(--text-muted);">menit</span>
          </div>
          <div style="color:var(--text-muted); font-size:12.5px; margin-top:4px;">${urgent ? "Tinggal seminggu! Fokus ke simulasi & review." : "Jaga ritme belajarmu."}</div>`;
      })()
    : `<div style="color:var(--text-secondary); font-size:13.5px;">Belum ada tanggal ujian. Set tanggalnya di bawah untuk memulai hitung mundur.</div>`;

  container.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">🗺️ PETA BELAJAR & HITUNG MUNDUR UJIAN</div>
      <h1 class="hero-title">Roadmap personal menuju ${focus.icon} ${focus.shortCode}.</h1>
      <p class="hero-desc">
        Progres ${overall}% dari seluruh fase. Peta ini menyesuaikan diri dengan apa yang sudah kamu kerjakan —
        modul, soal, dan tryout — bukan sekadar daftar tugas statis.
      </p>
      <div class="hero-stats" style="margin-top:4px;">
        <div class="stat-chip"><strong>${overall}%</strong><span>Progres Roadmap</span></div>
        <div class="stat-chip"><strong>${p.lessonPct}%</strong><span>${PHASES[0].metricLabel}</span></div>
        <div class="stat-chip"><strong>${p.questionPct}%</strong><span>${PHASES[1].metricLabel}</span></div>
        <div class="stat-chip"><strong>${p.tryoutsDone}</strong><span>Tryout Selesai</span></div>
      </div>
    </section>

    <section class="card" style="margin-bottom:18px;">
      <div class="card-top" style="align-items:center;">
        <div>
          <span class="tag tag-amber">HITUNG MUNDUR HARI H</span>
          <h3 style="margin:6px 0 0;">Menuju tanggal ujianmu</h3>
        </div>
        <div style="text-align:right;">${countdownHtml}</div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:14px;">
        <label style="font-size:12.5px; color:var(--text-muted);" for="exam-date-input">Tanggal ujian:</label>
        <input type="date" id="exam-date-input" value="${examDate}" style="padding:8px 11px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border-strong); color:var(--text-primary); font-size:13.5px;" />
        <button class="btn btn-secondary btn-sm" id="exam-date-save">Simpan tanggal</button>
        ${examDate ? `<button class="btn btn-ghost btn-sm" id="exam-date-clear">Hapus</button>` : ""}
      </div>
    </section>

    <div class="section-heading" style="flex-wrap:wrap;">
      <div>
        <h2>Empat Fase Belajarmu</h2>
        <p style="color:var(--text-secondary); margin:4px 0 0; font-size:13px;">
          Ikuti fase secara berurutan. Progres tiap fase dihitung dari aktivitas nyata di aplikasi.
        </p>
      </div>
    </div>

    <div class="card-grid" style="margin-bottom:18px;">
      ${PHASES.map((ph, i) => {
        const val = ph.metric(p);
        const done = val >= 100;
        const isActive = i === activePhaseIdx;
        return `
          <div class="card" style="${isActive ? "border-color:var(--accent-primary);" : ""}">
            <div class="card-top">
              <div>
                <span class="tag ${done ? "tag-emerald" : isActive ? "tag-lime" : "tag-cyan"}">${done ? "✅ SELESAI" : isActive ? "▶ FASE AKTIF" : `FASE ${i + 1}`}</span>
                <h3 style="margin:8px 0 4px;">${ph.icon} ${ph.title}</h3>
              </div>
              <span class="mono" style="font-size:13px; color:var(--text-muted);">${val}%</span>
            </div>
            <p style="color:var(--text-secondary); font-size:13px; margin:4px 0 12px;">${ph.goal}</p>
            <div class="progress-track"><div class="progress-fill" style="width:${val}%;"></div></div>
            <p style="color:var(--text-muted); font-size:11.5px; margin-top:8px;">${ph.metricLabel}: ${val}%</p>
          </div>
        `;
      }).join("")}
    </div>

    ${weakEntries.length ? `
      <section class="card" style="margin-bottom:18px;">
        <span class="tag tag-coral">PERHATIAN</span>
        <h3 style="margin:8px 0 6px;">Subtes yang paling perlu digarap</h3>
        <p style="color:var(--text-secondary); font-size:13px; margin:0 0 12px;">
          Prioritas belajarmu berdasarkan kesalahan terbanyak.
        </p>
        <div class="tag-row" style="margin-bottom:12px;">
          ${weakEntries.map(([sub, count]) => `<span class="flag-badge">${ctx.escapeHtml(sub)} · ${count}×</span>`).join("")}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button class="btn btn-secondary btn-sm" data-jump="practice">⚡ Latihan subtes ini</button>
          <button class="btn btn-secondary btn-sm" data-jump="progres">📈 Lihat detail di Progres</button>
        </div>
      </section>
    ` : ""}

    <section class="card">
      <span class="tag tag-lime">LANGKAH BERIKUTNYA</span>
      <h3 style="margin:8px 0 12px;">Mulai dari sini</h3>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button class="btn btn-primary" data-jump="study">📘 Lanjut Belajar</button>
        <button class="btn btn-secondary" data-jump="practice">⚡ Kerjakan Soal</button>
        <button class="btn btn-secondary" data-jump="cheat">⚡ Jurus Kilat</button>
        <button class="btn btn-secondary" data-drill="1">🔥 Drilling Harian</button>
      </div>
    </section>
  `;

  const dateInput = container.querySelector("#exam-date-input");
  const saveBtn = container.querySelector("#exam-date-save");
  if (saveBtn && dateInput) {
    saveBtn.addEventListener("click", () => {
      store.setExamDate(dateInput.value);
      renderRoadmapView(container, ctx);
    });
  }
  const clearBtn = container.querySelector("#exam-date-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      store.setExamDate("");
      renderRoadmapView(container, ctx);
    });
  }
  container.querySelectorAll("[data-jump]").forEach((btn) =>
    btn.addEventListener("click", () => ctx.navigate(btn.dataset.jump))
  );
  container.querySelectorAll("[data-drill]").forEach((btn) =>
    btn.addEventListener("click", () => { ctx.pendingDailyDrill = true; ctx.navigate("practice"); })
  );
}
