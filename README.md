# COLLAGE — Platform Persiapan Ujian Masuk (Frontend-First + Blood WASM)

Aplikasi web statis tanpa build untuk persiapan **UTBK-SNBT, CPNS SKD, Sekolah Kedinasan, Masuk SMA Unggulan, dan Masuk SMP** di Indonesia. Semua progres tersimpan secara lokal di perangkat; tidak memerlukan backend.

## Fitur
- **5 jalur seleksi nasional** — UTBK-SNBT, CPNS SKD, Kedinasan, SMA, SMP dengan skor & ambang batas sesuai aturan 2026.
- **EduReels** — 85 kartu micro-learning vertikal ala TikTok dengan scroll position terjaga, like/simpan, dan filter kelemahan.
- **Tryout CBT** — 207 soal HOTS (PG, Pilihan Majemuk Kompleks Benar/Salah, Isian Singkat) yang dimuat lazy per jalur lewat JSON.
- **Simulator Penuh** — UTBK 7 subtes dengan blocking time 195 menit dan SKD CAT BKN 100 menit.
- **Materi Inti** — 45 modul mendalam dengan rendering rumus KaTeX (CDN progressive, fallback teks).
- **Peringkat & XP** — 5 tier, papan peringkat lokal, backup/restore JSON.
- **Blood WASM Engine** — modul `blood/src/*.blood` yang dikompilasi ke `js/engine/wasm/collage_engine.wasm`, dengan fallback JS mirror.
- **Offline PWA** — `sw.js`, `manifest.json`, dan `icon.svg` untuk caching aset shell.

## Menjalankan Lokal
```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

## Struktur
```
index.html               Shell aplikasi
css/                     tokens.css, layout.css, components.css
js/app.js, js/store.js   Router + state lokal
js/data/                 tracks, curriculum, reels, questions loader + JSON per jalur
js/engine/               bloodBridge.js, katex.js, wasm/collage_engine.wasm
js/views/                home, reels, study, practice, rank
blood/                   Sumber Blood + package.blood
sw.js, manifest.json     Dukungan PWA offline
docs/                    BLOOD_WASM_GUIDE.md, CONTENT_SCHEMA.json, ROADMAP_TASKS.md
```

## Kompilasi ulang Blood (opsional)
```bash
cd blood && blood check && blood test
blood build --target wasm32-unknown-unknown --release --emit cdylib -o ../js/engine/wasm/collage_engine.wasm
```

## Aplikasi v8 (multi-negara, i18n)
Folder `v8/` berisi aplikasi generasi terbaru: katalog 71 ujian lintas 71 negara, 22 pelajaran + 2 mock UTBK-SNBT 2027, 7 drill pack, 42 kamus bahasa (`data/i18n/locales/u1/`), rute `#/` (pemilih negara/ujian) dan `#/beranda`, serta dukungan offline dengan kontrak pengujian sendiri di `v8/scripts/self-check.mjs`.

- Deploy ke GitHub Pages di `https://rizperdana.github.io/COLLAGE/v8/` (aplikasi utama tetap di root `/COLLAGE/`).
- Jalankan lokal: `cd v8 && node scripts/dev-server.mjs` (default `http://127.0.0.1:4173/COLLAGE/`), atau sajikan folder `v8/site/` di subpath `/v8/`.
