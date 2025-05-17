# START HERE — COLLAGE Indonesia (Frontend-First + Blood WASM)

Seluruh kode aplikasi, modul **Blood programming language**, dan panduan lengkap coding agent ada di dalam folder ini. Aplikasi 100% statis, tanpa backend, dan siap di-host di subpath mana pun.

## 1. Jalur Seleksi yang Dicakup (5 Jalur Nasional)
1. **UTBK-SNBT (Masuk PTN):** 7 subtes resmi (TPS 90 soal + Literasi & Penalaran Matematika 70 soal, 195 menit) + estimasi skor IRT, format PG, **Pilihan Majemuk Kompleks (Benar/Salah)**, dan **Isian Singkat**.
2. **CPNS SKD 2026:** TWK, TIU, TKP dengan dukungan ambang batas Umum (`65/80/166`), Cumlaude/Diaspora (`Total ≥ 311, TIU ≥ 85`), dan Disabilitas/Papua (`Total ≥ 286, TIU ≥ 60`).
3. **Sekolah Kedinasan:** PKN STAN, Polstat STIS, IPDN, STIN, Poltek SSN, STMKG, Kemenhub.
4. **Seleksi Masuk SMA Unggulan:** MAN IC, SMA Taruna Nusantara, Pradita Dirgantara, Labschool, SMAN Unggulan.
5. **Seleksi Masuk SMP Unggulan:** Numerasi SD→SMP, FPB/KPK, Skala, J-K-W, Literasi & IPA Dasar.

## 2. Isi Versi v3
- **EduReels (TikTok-style Vertical Study Feed):** 85 kartu lintas 5 jalur, scroll position terjaga saat klik Like/Simpan/Kuis Kilat, `IntersectionObserver` mencatat kartu terbaca, filter **🩺 Kelemahan Saya** tersambung ke hasil CBT.
- **Tryout CBT:** 288 soal (UTBK 107, CPNS 110, Kedinasan 27, SMA 22, SMP 22) yang dimuat lazy per jalur dari JSON. Mendukung PG, tabel Benar/Salah, isian singkat, scratchpad, navigasi nomor, penanda ragu, **Simulasi Penuh UTBK 7 Subtes (195 menit blocking)** dan **SKD CAT BKN (100 menit blocking)**, proyeksi skor SKD sesuai kategori PG 2026.
- **Materi Mendalam:** 45 modul dengan rumus LaTeX (KaTeX CDN progressive-render), contoh soal, jebakan, tips, dan uji pemahaman.
- **Peringkat & Backup Lokal:** 5 Tier (`Perunggu → Grandmaster`), papan peringkat benchmark, **Backup & Restore JSON** tanpa backend.
- **Blood WASM Engine:** `blood/src/*.blood` (compile + test via `blood test`), `js/engine/wasm/collage_engine.wasm`, `js/engine/bloodBridge.js` dengan fallback JS mirror.
- **Offline PWA:** `sw.js` Service Worker + `manifest.json` + `icon.svg` untuk caching shell lokal & JSON.

## 3. Preview Lokal Tanpa Build
```bash
python3 -m http.server 8080
# Buka http://localhost:8080
```

## 4. Kompilasi ulang Blood (opsional)
```bash
cd blood
blood check
blood test
blood build --target wasm32-unknown-unknown --release --emit cdylib -o ../js/engine/wasm/collage_engine.wasm
```
