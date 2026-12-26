# WORLD-PREP-RESEARCH

Date: 2026-12-26
Purpose: Research current worldwide exam-preparation websites to inform COLLAGE, a local-first static study/mock-exam app (Indonesia UTBK-SNBT curated; other countries as compact generated practice previews).
Scope: evidence from search results/snippets/pages only; nothing beyond observed content is claimed. Items marked `[INFERENCE]` are actionable conclusions, not source quotes.

| Source URL | Feature observed | COLLAGE gap / next action |
|---|---|---|
| https://www.khanacademy.org/sat | Free Official SAT Prep; partnership with College Board; leveled practice (Foundations, Medium, Advanced); full-length official practice tests | Add curated-vs-preview status labels; link to official prep. |
| https://satsuite.collegeboard.org/practice | Free official SAT Suite practice resources; study-plan builder; full-length adaptive tests on Bluebook (sign-in required); many free resources without account | Add official source links per exam/lesson. |
| https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html | POWERPREP: 3 GRE practice tests; understand structure and scoring | Link ETS; do not bundle restricted content. |
| https://www.eu.ets.org/toefl/test-takers/ibt/prepare/toefl-testready.html | TOEFL Test Ready: free full-length iBT practice, AI scoring, feedback for all 4 sections | Link ETS. |
| https://simulasi-tes.bppp.kemdikbud.go.id/simulasi_tes | SNPMB simulation form (name, school/instansi), subtest selection, model screens of published sample questions | Keep SNPMB as external link; COLLAGE has untimed practice + timed mocks. |
| http://www.jasso.go.jp/ryugaku/eju | EJU info pages; syllabus by subject; past questions only via bookstores | Link JASSO; no restricted bundling. |
| https://www.suneung.re.kr | CSAT/Suneung site; observed 2027 국어/수학 question and answer files, English audio | Link KICE; no scraping. |
| https://www.globalgaokao.com | Gaokao third-party site; question-of-the-day, subject pages with counts/durations | Gaokao primary source not identified; preview only. |
| https://nta.gov.in/prepare/nta-abhyas | NTA exam-prep portal; NTA quiz/prepare pages; CUET page | Link NTA; compact previews need verified blueprint. |
| https://www.aqa.org.uk/find-past-papers-and-mark-schemes | AQA past papers and mark schemes searchable | Link AQA; no scrape. |
| https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/sample-exam-papers | IB sample exam papers (actual past + specimen) and markscheme pack | Link IB; past papers not free via IB directly. |
| https://www.edx.org/learn/test-prep | edX test-prep course hub | Link; no bundling. |

## Backlog (static local-first app: no backend, no accounts)

### P0
- Curated-vs-preview status labels: distinguishes Indonesia (curated, contract-verified) from other countries (compact generated previews). Rationale: users must not mistake a generated preview for an official, validated exam. **Done in v7.**
- Official source links: surface verified official sources (SNPMB, JASSO, KICE, AQA, IB, NTA, ETS, College Board) per lesson/exam. Rationale: reuse without redistribution. **Next gap: generated exams currently cite a generic Wikipedia search URL.**
- Timed section rehearsal with per-section pacing: blueprint block durations rehearsed per section. Rationale: improves offline timed mock fidelity without a server. **Exists.**
- Score explanation without fake official scales: raw counts/accuracy only, labelled "Hasil latihan — bukan skor resmi". Rationale: observed sites show scores; COLLAGE must not imply official scales. **Exists.**

### P1
- Daily/weekly study plan/checklist: derived from completed lessons/bookmarks. Rationale: observed sites offer study plans; local derivation needs no backend.
- Offline packs: cache visited lessons/drills/mocks via service worker. Rationale: observed sites are online-only; offline is a COLLAGE differentiator. **Exists (`Simpan offline`).**
- Exam-day countdown: visible remaining time during mocks. Rationale: observed timed sims support countdown; local timing is enough. **Exists.**

### P2
- Multi-language UI: English passages stay English; UI can switch. Rationale: observed prep sites are English; content contract already keeps passages language-paired.
- Accessibility/keyboard: skip link, focus, reflow. Rationale: baseline requirement; already specified. **Exists.**
- Shareable progress summary: exportable summary text (no backend). Rationale: observed sites show score reports; COLLAGE can render a plain local summary.
