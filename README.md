# COLLAGE — Global College Entrance Mastery Hub

A zero-build static web application for GitHub Pages (`https://rizperdana.github.io/COLLAGE`), uniting worldwide university entrance preparation in one local-first learning platform.

## What is included
- **Exam Atlas (73 entrance systems):** 10 in-depth entries (Digital SAT, UTBK-SNBT, JEE Main & Advanced, Gaokao, UK A-Levels/UCAT, Suneung/CSAT, EJU & Kyotsu, Abitur & TestAS, IB Diploma, IELTS/TOEFL) plus 63 worldwide practice-preview entries merged from the previous multi-country catalog.
- **Curriculum (30 modules):** 8 first-principles modules plus 22 UTBK-SNBT 2027 modules migrated from the legacy app (mental models, step-by-step method, formula cards, worked examples with trap alerts, quick checks).
- **Question bank (730 questions):** step-by-step solutions, distractor analysis, and key takeaways. Includes original practice items only — not official exam papers.
- **Formula Vault (72 flashcards):** flip cards with self-rating (`Again`, `Good`, `Mastered`) and a searchable cheat sheet.
- **CBT Practice & Tryout Arena:** Study Drill (instant explanations) and Timed CBT Exam Mode (countdown timer, navigator palette, flags, score history).
- **Study Planner & Analytics:** local progress, streak, and a generated 3-phase battle plan.
- **Zero-build:** native ES modules only. No npm dependencies, no build step, no remote fonts or CDN.

## Structure
```
index.html          App shell: sidebar, topbar, mobile nav, modal
css/
  tokens.css        Theme variables (Dark Obsidian default + Paper Light)
  layout.css        Grid shell, sticky topbar, responsive breakpoints
  components.css    Cards, callouts, CBT palette, flashcards, modals
js/
  app.js            Router, global search, keyboard shortcuts, state bootstrap
  escape.js         HTML escaping helper for interpolated data
  store.js          LocalStorage persistence
  data/
    exams.js        Exam definitions (73)
    curriculum.js   Study modules (30)
    questions.js    CBT question bank (730)
    flashcards.js   Recall cards (72)
  views/
    atlasView.js    Exam Atlas + blueprint modal
    studyView.js    Lesson reader + quick check
    practiceView.js Study drill + timed CBT simulator
    vaultView.js    Flashcards + cheat sheet
    plannerView.js  Progress analytics + roadmap
docs/
  CONTENT_SCHEMA.json   Schema for extending data files
  ROADMAP_TASKS.md      Backlog
  LEGACY-SOURCES.md     Source links carried over from the legacy catalog
```

## Run locally
Native ES modules require HTTP rather than `file://`:
```bash
python3 -m http.server 8080
# or
npx serve .
```
Then open `http://localhost:8080`.

## Data contract
All four data modules follow `docs/CONTENT_SCHEMA.json`:
- `Exam`: id, name, country, flag, region, shortCode, scoring, duration, difficulty, acceptance, sections, scoringMechanics, strategyPlaybook, recommendedLessons
- `Lesson`: id, pillar, title, level, readTime, exams, summary, mentalModel, howToSteps, formulas, workedExample, proTips, quickCheck
- `Question`: id, exam, subject, difficulty, timeTargetSec, stem, options, correctIndex, stepByStep, distractorAnalysis, keyTakeaway
- `Flashcard`: id, category, front, back, whenToUse

Content boundary: bundled questions, lessons, passages, and explanations are original practice material authored for COLLAGE. Official exam rules, dates, and scoring vary by board; verify with the official source. Legacy source links are listed in `docs/LEGACY-SOURCES.md`.

## Deploy
Push the repository root to `main` of `rizperdana/COLLAGE` with GitHub Pages deploying from the repository root (`main` / `/`). No build step.
