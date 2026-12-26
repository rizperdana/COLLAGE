# Engineering & Content Expansion Roadmap (For Coding Agent)

## P0 — Immediate Polish & Repo Integration
- [ ] **Merge Legacy Repo Data:** Inspect original `rizperdana/COLLAGE` files and migrate any existing notes/links into `js/data/`.
- [ ] **Dynamic Sidebar Badges:** Compute Exam, Lesson, Question, and Flashcard counts dynamically in `js/app.js` rather than static HTML numbers.
- [ ] **KaTeX Math Integration:** Load KaTeX via CDN and auto-render `$...$` / `$$...$$` across lessons, worked examples, questions, and flashcards.

## P1 — World-Class Exam Depth
- [ ] **Expand Exam Atlas to 25+ Countries:** Add ENEM (Brazil), Baccalauréat (France), ATAR (Australia), YKS (Turkey), EGE (Russia), THPT (Vietnam), STPM (Malaysia), HKDSE (Hong Kong), GSAT (Taiwan), Matura (Austria/Switzerland/Poland), WAEC/JAMB (Nigeria).
- [ ] **Expand Deep Study Curriculum to 20+ Modules:** Add Geometry & Trigonometry, Matrices & Vectors, Electromagnetism, Organic Chemistry Mechanisms, Cell & Molecular Biology, Macroeconomics Basics, Statistical Inference, and Interview Prep (Oxbridge/Ivy/MMI).
- [ ] **Modularize Question Bank:** Split `js/data/questions.js` into per-exam JSON files (`/data/questions/sat.json`, `/data/questions/utbk.json`, etc.) loaded on-demand via `fetch()` so scaling to 1,000+ questions stays instantaneous.

## P2 — High-Retention Study Tools
- [ ] **Interactive Scratchpad & Scientific Calculator Drawer:** Slide-over calculator & canvas scratchpad inside `practiceView.js` (emulating SAT Desmos / CBT scratchpad).
- [ ] **Spaced Repetition (SM-2) Scheduler:** Upgrade flashcard rating in `store.js` with `nextReviewAt` timestamps for real spaced repetition.
- [ ] **Export / Import Progress JSON:** Allow students to back up or sync their `localStorage` mastery across devices without needing a backend login.
- [ ] **Multilingual UI (i18n):** Add EN / ID / JP / CN / DE language switcher.
