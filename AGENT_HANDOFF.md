# AGENT HANDOFF — Local Coding Agent

## Mission
Build and expand this frontend-first static web application for Indonesian entrance exams (**UTBK-SNBT, CPNS SKD, Sekolah Kedinasan, Masuk SMA Unggulan, Masuk SMP Unggulan**) featuring:
- **Blood (`anomalyco/blood`) → WebAssembly** core engine (`blood/src/*.blood` + `js/engine/bloodBridge.js`).
- **EduReels** — TikTok-style vertical snap-scroll micro-learning feed ranked by user focus and weak subtests (85 cards).
- **CBT Tryout Simulator** — timed, drill, and full-length blocking-time simulators (UTBK 7 subtes / SKD CAT BKN), question palette, scratchpad, IRT estimation, SKD 2026 passing grades, complex Benar/Salah + short-answer renderers.
- **National Rank & XP Tiers** with local JSON backup/restore.
- **Offline PWA shell** (`sw.js` + `manifest.json` + `icon.svg`).

## Architecture
- `index.html`, `manifest.json`, `sw.js`, `icon.svg` — Zero-build static app shell.
- `css/tokens.css`, `layout.css`, `components.css` — Dark Obsidian & Light Paper theme tokens + responsive/mobile rules.
- `blood/package.blood`, `blood/src/{scoring,ranking,feed_ranker}.blood` — Blood WASM core with `@export` + tests; compiled to `js/engine/wasm/collage_engine.wasm`.
- `js/engine/bloodBridge.js` — Loads the WASM module (BigInt ABI) or transparently falls back to exact JS mirrors.
- `js/engine/katex.js` — Progressive KaTeX CDN auto-render (plain text fallback if blocked).
- `js/data/{tracks,curriculum,reels}.js` + `js/data/questions.js` (lazy loader + `QUESTION_MANIFEST`) + `js/data/questions/{utbk,cpns,kedinasan,sma,smp}.json` — Modular content packs.
- `js/views/{homeView,reelsView,studyView,practiceView,rankView}.js` — Vanilla ES6 views.

## Guardrails
1. Keep everything **100% frontend static** (zero backend required; no hardcoded personal repo links).
2. Always keep `js/engine/bloodBridge.js` fallback working even if `.wasm` is not present.
3. Validate all new data additions against `docs/CONTENT_SCHEMA.json` (includes `type`, `statements`, `shortAnswer`, `unit`).
4. Never hardcode colors inside JS views—use CSS variables from `css/tokens.css`.
5. Keep scroll preservation intact in `js/views/reelsView.js`.

## Useful checks
```bash
for f in js/*.js js/data/*.js js/views/*.js js/engine/*.js sw.js; do node --check "$f"; done
cd blood && blood check && blood test
```
