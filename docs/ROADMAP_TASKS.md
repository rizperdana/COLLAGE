# Expansion Backlog for Local Coding Agent

## P0 — Blood WASM & Verification
- [x] Run `blood check` & `blood test` in `blood/` (after installing Blood CLI + reading `skills/blood/SKILL.md`), adjust any pre-alpha syntax updates, and compile `js/engine/wasm/collage_engine.wasm`.
  - Done with Blood 0.0.23: `blood check` ok, `blood test` 5/5 pass, `blood build --target wasm32-unknown-unknown --release --emit cdylib -o ../js/engine/wasm/collage_engine.wasm` ok; `bloodBridge.js` switches to `blood-wasm` and falls back to the JS mirror.
- [x] Add KaTeX CDN auto-rendering for mathematical formulas across `studyView.js`, `practiceView.js`, and `reelsView.js`.
  - `js/engine/katex.js` loads KaTeX 0.16.22 progressively; plain text remains readable if the CDN is blocked/offline.

## P1 — Scale Mock Quizzes & Deep Material
- [x] Split questions into lazy-loaded JSON packs (`js/data/questions/{utbk,cpns,kedinasan,sma,smp}.json`) targeting 150–300+ HOTS questions.
  - 207 questions total: UTBK 107, CPNS 29, Kedinasan 27, SMA 22, SMP 22; `js/data/questions.js` is the lazy loader + manifest.
- [x] UTBK 2026 **Pilihan Majemuk Kompleks (Tabel Benar/Salah)** and **Isian Singkat** question renderers in `practiceView.js`.
  - 7 complex + 10 short questions added to `utbk.json`, with per-question grading and partial credit display.
- [x] Full-Length **UTBK 7-Subtest Blocking-Time Simulator** (195 min) and **SKD CAT BKN Simulator** (100 min blocking time, TWK/TIU/TKP).
  - Blocking timer per subtest with active-block palette and manual end-block confirmation.
  - SKD simulator currently uses the 29-question CPNS bank; reaching the official 110-question count needs more CPNS items without duplicating existing questions.
- [x] Expand `curriculum.js` to 20+ deep modules (Kalkulus STIS, Figural TIU, Sejarah TWK, IPA SMP, Bahasa Inggris SMA, UTBK 2026 format).
  - 45 modules total (39 migrated/merged + 6 new deep modules).

## P2 — EduReels & Offline PWA
- [x] Expand `reels.js` to 60+ cards across all 5 tracks with topic chips and existing scroll-position preservation.
  - 85 cards (UTBK 20, CPNS 17, Kedinasan 18, SMA 15, SMP 15).
- [x] Add `sw.js` Service Worker for offline caching of HTML/CSS/JS/WASM/JSON.
  - Precache includes shell, views, question packs, KaTeX helper and WASM binary; offline reload verified.
