# COLLAGE — Frozen Shared Contracts

Frozen 2026-12-22. Any change requires coordinator update here and in affected tests. Paths are relative to the project root unless noted. All public asset paths are relative to `site/` and the app base `/COLLAGE/`.

## 1. Identity and namespaces

- Country: `id`; exam: `utbk-snbt`; locale: `id-ID`; content version: `2027-r1`.
- `examKey` = `id/utbk-snbt`.
- A full content namespace prefix is `id/utbk-snbt/2027-r1/`.
- Full IDs:
  - Lesson: `id/utbk-snbt/2027-r1/<lesson-id>` where `<lesson-id>` is one of the 22 manifest IDs.
  - Drill question: `id/utbk-snbt/2027-r1/drill-<lesson-id>-<01..05>`.
  - Mock question: `id/utbk-snbt/2027-r1/mock-<01|02>-<block-id>-<01..N two-digit>`.
- Slash-separated opaque namespace segments match `^[a-z0-9_][a-z0-9_-]*$`. IDs and keys are at most 200 characters.
- Lesson route/manifest IDs are local IDs; persisted lesson/bookmark/question IDs are full namespaced IDs.

## 2. Content manifests

### 2.1 Catalog (`site/data/catalog.json`)

```json
{
  "schemaVersion": 1,
  "exams": [
    {
      "countryCode": "id",
      "countryName": "Indonesia",
      "examId": "utbk-snbt",
      "title": "UTBK-SNBT",
      "locale": "id-ID",
      "contentVersion": "2027-r1",
      "blueprintUrl": "data/id/utbk-snbt/2027-r1/blueprint.json"
    }
  ]
}
```

Only live entries are present. Group by country. At launch only Indonesia/UTBK-SNBT exists. No empty international placeholders.

### 2.2 Blueprint (`site/data/id/utbk-snbt/2027-r1/blueprint.json`)

Exact top-level shape:

```json
{
  "examKey": "id/utbk-snbt",
  "contentVersion": "2027-r1",
  "year": 2027,
  "title": "UTBK-SNBT",
  "locale": "id-ID",
  "sources": [{ "title": "string", "url": "https://...", "verifiedAt": "2026-12-22" }],
  "timingProvenance": "2026-training",
  "totalQuestions": 160,
  "totalSeconds": 11700,
  "subtests": [{ "id": "pu", "title": "Penalaran Umum" }],
  "blocks": [{ "id": "pu-induktif", "subtestId": "pu", "questionCount": 10, "durationSeconds": 600 }],
  "lessons": [{ "id": "pu-induktif", "title": "...", "subtestId": "pu", "url": "data/.../lessons/pu-induktif.json", "drillPackId": "drill-pu" }],
  "packs": [{ "id": "mock-01", "kind": "mock", "title": "...", "url": "data/.../mock-01.json" }]
}
```

Required ordered subtests:

| id | title |
|---|---|
| pu | Penalaran Umum |
| ppu | Pengetahuan dan Pemahaman Umum |
| pbm | Pemahaman Bacaan dan Menulis |
| pk | Pengetahuan Kuantitatif |
| lip | Literasi Ilmu Pengetahuan |
| lbe | Literasi Bahasa Inggris |
| pm | Penalaran Matematika |

Required ordered blocks:

| id | subtestId | questionCount | durationSeconds |
|---|---|---:|---:|
| pu-induktif | pu | 10 | 600 |
| pu-deduktif | pu | 10 | 600 |
| pu-kuantitatif | pu | 10 | 600 |
| ppu | ppu | 20 | 900 |
| pbm | pbm | 20 | 1500 |
| pk | pk | 20 | 1200 |
| lip | lip | 30 | 2550 |
| lbe | lbe | 20 | 1200 |
| pm | pm | 20 | 2550 |

Required 22 lessons (id, subtestId, drillPackId):

| id | subtestId | drillPackId |
|---|---|---|
| pu-induktif | pu | drill-pu |
| pu-deduktif | pu | drill-pu |
| pu-kuantitatif | pu | drill-pu |
| ppu-makna | ppu | drill-ppu |
| ppu-hubungan | ppu | drill-ppu |
| ppu-simpulan | ppu | drill-ppu |
| pbm-gagasan | pbm | drill-pbm |
| pbm-susunan | pbm | drill-pbm |
| pbm-sunting | pbm | drill-pbm |
| pk-bilangan | pk | drill-pk |
| pk-aljabar | pk | drill-pk |
| pk-geometri | pk | drill-pk |
| pk-data | pk | drill-pk |
| lip-informasi | lip | drill-lip |
| lip-inferensi | lip | drill-lip |
| lip-evaluasi | lip | drill-lip |
| lbe-main-idea | lbe | drill-lbe |
| lbe-inference | lbe | drill-lbe |
| lbe-evidence | lbe | drill-lbe |
| pm-model | pm | drill-pm |
| pm-terapkan | pm | drill-pm |
| pm-evaluasi | pm | drill-pm |

Required packs (7 drill packs + 2 mock packs):

| id | kind | url |
|---|---|---|
| drill-pu | drill | `data/id/utbk-snbt/2027-r1/drills/pu.json` |
| drill-ppu | drill | `data/id/utbk-snbt/2027-r1/drills/ppu.json` |
| drill-pbm | drill | `data/id/utbk-snbt/2027-r1/drills/pbm.json` |
| drill-pk | drill | `data/id/utbk-snbt/2027-r1/drills/pk.json` |
| drill-lip | drill | `data/id/utbk-snbt/2027-r1/drills/lip.json` |
| drill-lbe | drill | `data/id/utbk-snbt/2027-r1/drills/lbe.json` |
| drill-pm | drill | `data/id/utbk-snbt/2027-r1/drills/pm.json` |
| mock-01 | mock | `data/id/utbk-snbt/2027-r1/mock-01.json` |
| mock-02 | mock | `data/id/utbk-snbt/2027-r1/mock-02.json` |

`year` is `2027`; `timingProvenance` is `"2026-training"`. `totalQuestions` = sum block counts = 160; `totalSeconds` = sum block durations = 11700. Lesson URL path is `data/id/utbk-snbt/2027-r1/lessons/<id>.json`.

### 2.3 Lesson (`site/data/id/utbk-snbt/2027-r1/lessons/<lesson-id>.json`)

Exact shape:

```json
{
  "id": "id/utbk-snbt/2027-r1/pu-induktif",
  "examKey": "id/utbk-snbt",
  "contentVersion": "2027-r1",
  "subtestId": "pu",
  "title": "string",
  "objectives": ["string"],
  "sections": [{ "heading": "string", "paragraphs": ["string"] }],
  "workedExamples": [{ "prompt": "string", "steps": ["string"], "conclusion": "string" }],
  "commonMistakes": ["string"],
  "recap": ["string"],
  "questionIds": ["id/utbk-snbt/2027-r1/drill-pu-induktif-01", "...05"],
  "sources": [{ "title": "string", "url": "https://..." }]
}
```

Constraints: 3–6 sections; at least 2 worked examples; `questionIds` exactly five IDs matching this lesson's drill questions in order `01..05`; nonempty objectives/commonMistakes/recap/sources; all Indonesian prose except English-literacy passages; no embedded HTML/Markdown; Unicode math and tables rendered through accessible DOM structures, not arbitrary HTML.

### 2.4 Question and QuestionPack

Pack file shape:

```json
{
  "id": "drill-pu",
  "examKey": "id/utbk-snbt",
  "contentVersion": "2027-r1",
  "questions": []
}
```

Common question fields (exact set per type below):

```json
{
  "id": "id/utbk-snbt/2027-r1/...",
  "examKey": "id/utbk-snbt",
  "contentVersion": "2027-r1",
  "subtestId": "pu",
  "blockId": "pu-induktif",
  "lessonId": "pu-induktif",
  "difficulty": "easy|medium|hard",
  "type": "single|complex|numeric",
  "passage": "optional string",
  "prompt": "string",
  "explanation": { "steps": ["string"], "conclusion": "string", "commonTrap": "string" },
  "source": { "kind": "original", "references": [{ "title": "string", "url": "https://..." }] }
}
```

`lessonId` is the local lesson ID that this question checks (for mocks, a manifest lesson ID matching the subtest and block topic). Drill questions use their lesson's ID; mocks assign each question to a relevant lesson ID in the same subtest. `blockId` is the blueprint block ID. `source.kind` is `"original"`; `references` contains only HTTPS primary/format links (may be same general source links). Explanations must teach the method, why distractors fail, and include `commonTrap`.

Type-specific fields:

- `single`: `"options": [{"id":"a".."e","text":"..."}]` exactly five, unique IDs, plus `"correctOptionId": "<option id>"`.
- `complex`: `"statements": [{"id":"s1","text":"...","correct":true|false}]` with 2–4 statements, unique IDs, at least one true and one false, answered individually Benar/Salah.
- `numeric`: `"acceptedAnswers": ["string"]` nonempty; canonical finite signed decimal strings, all accepted equivalent forms listed explicitly.

Drill pack rules:
- `drill-<subtestId>` contains exactly five questions per lesson in that subtest, ordered by blueprint lesson order, suffixes `01..05`.
- Question `lessonId` equals the owning lesson; `questionIds` in lesson equals those five full IDs.
- Drill item types are not fixed by the official blueprint; use a mix that assesses the lesson (authored practice; no official distribution claim). All five items must be distinct and non-duplicative with mocks.

Mock pack rules:
- `mock-01` and `mock-02` are fully distinct authored questions (different stems/passages/data/computations, not shuffles or number-twists of a single template).
- Question order follows blueprint block order; within each block indexes are `01..N`.
- Each mock: 160 questions, type mix by subtest:
  - `pu`: 24 single, 3 complex, 3 numeric (8 single + 1 complex + 1 numeric per PU block)
  - `ppu`: 18 single, 2 complex, 0 numeric
  - `pbm`: 18/2/0
  - `pk`: 14/2/4
  - `lip`: 26/4/0
  - `lbe`: 18/2/0
  - `pm`: 14/2/4
  - Total: 132 single, 17 complex, 11 numeric.
- Difficulty per mock: exactly 48 easy, 80 medium, 32 hard, spread across subtests.
- No repeated IDs, duplicate stems, ambiguous keys, or negative marking.
- Mock block `blockId` matches the blueprint block; `subtestId` matches block. `lessonId` is one of the subtest's manifest lessons.

### 2.5 Response and grading contracts

Responses stored by stable IDs only:

```js
{ "type": "single", "optionId": "b" }
{ "type": "complex", "values": [{ "statementId": "s1", "value": true }, ...] }
{ "type": "numeric", "value": " 01,50 " }
```

- Absent answer = unanswered. A stored numeric editing string `""` (empty, or whitespace only) is a valid draft and unanswered at finalization. A partial complex (fewer than all statements) is a valid draft and unanswered at finalization. These are not malformed.
- A nonempty numeric editing string that is not a valid decimal (e.g. `"-"`, `"1+0.5"`, `"Infinity"`) is a valid draft to save/import and grades **wrong** if finally submitted. Never evaluate it as an expression. Shape validation only checks `{type:"numeric", value:string}` with `value.length <= 64`.
- Numeric normalization: trim; replace one decimal comma with a dot; accept only `^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$` (finite signed decimal, no exponent, no whitespace inside). Canonicalize to signless `0` for all zero values; strip leading `+` and leading zeros before the integer part (keeping one zero when integer part is empty); strip trailing zeros after the decimal point and a trailing dot, omitting the decimal point entirely when the fraction becomes empty. Exact string equality against canonicalized accepted answers. No fuzzy tolerance or floating evaluation.
- Single correct = chosen optionId equals `correctOptionId`; wrong if other option id; unanswered if absent.
- Complex correct = every statement matches and all statements answered; wrong if any submitted value differs when complete; unanswered if incomplete/absent.
- Numeric correct = normalized submitted string equals any normalized accepted answer; wrong if nonempty invalid/nonmatching; unanswered if trimmed empty.
- At finalization: correct 1 point; wrong/unanswered 0; no partial or negative.
- `gradeQuestion(question, response)` returns `"correct" | "wrong" | "unanswered"`, validates response shape against the question type (malformed shapes throw typed validation error; valid drafts handled above).
- Summary accuracy = percent over total questions, rounded only for display; raw counts stored. Unanswered includes absent, empty numeric, incomplete complex. Wrong includes submitted wrong responses (including nonempty invalid numeric).

## 3. Routes (hash-based)

`#/` (landing: country + exam picker only), `#/beranda` (Beranda study dashboard for the selected exam), `#/exams`, `#/exam/id/utbk-snbt`, `#/study/id/utbk-snbt/<lesson-id>`, `#/practice/id/utbk-snbt`, `#/run/<attempt-id>`, `#/result/<attempt-id>`, `#/progress`, `#/settings`. Picking an exam on `#/` saves `selectedExamKey`/`countryCode` and navigates to `#/beranda`. Unknown route -> clear not-found state + Beranda link. Direct reload works from any hash route because the server always serves `index.html` for the base path (but missing assets return 404).

## 4. Storage contract (`site/app/storage.js`)

IndexedDB database `collage-progress`, version 1. Object stores (keyPath):

| store | keyPath | index |
|---|---|---|
| `meta` | `id` | none |
| `lessons` | `id` | none |
| `bookmarks` | `id` | none |
| `attempts` | `id` | `submittedAt` non-unique |
| `session` | `slot` | none, at most `{slot:"active", value:Session}` |

Committed records:
- `meta`: `{id:"profile", username}`; `{id:"settings", theme, textSize, listView, selectedExamKey, countryCode}`; `{id:"revision", value:<integer>}`.
- `lessons`: `{id, examKey, contentVersion, completedAt:<epoch ms>}`; remove record when marked incomplete.
- `bookmarks`: `{id, kind:"lesson"|"question", examKey, contentVersion, createdAt:<epoch ms>}`.
- `attempts`: `{id, examKey, contentVersion, packIds:string[], mode:"practice"|"mock", questionIds:string[], answers, flaggedIds:string[], checkedIds:string[], elapsedByQuestion, startedAt, submittedAt, totalElapsedMs, summary:{correct,wrong,unanswered,total,accuracy,bySubtest:[{subtestId,correct,wrong,unanswered,total,elapsedMs}]}}`.
- `session`: singleton `{slot:"active", value:Session}` or absent.

Defaults: profile `{username:"pelajar"}`; settings `{theme:"light", textSize:"normal", listView:"cards", selectedExamKey:"id/utbk-snbt", countryCode:""}`. Username regex `^[a-z0-9_]{3,24}$`; local label only.
- Epoch/date integers 0 through 8640000000000000 (`createdAt` in snapshots is epoch ms).
- IDs/exam keys/content versions ≤ 200 chars; numeric input ≤ 64 chars; other progress strings ≤ 256 chars.
- At most 100,000 lessons, 100,000 bookmarks, 20,000 attempts, 2,000 questions/answers/timings per attempt, 100 packIds/blocks/subtests per attempt; finite nonnegative integers; nesting depth ≤ 12; whole snapshot ≤ 16 MiB.
- Unknown country/exam namespaces preserved as opaque IDs if segments match `^[a-z0-9_][a-z0-9_-]*$`.
- Reject duplicate record/question/statement IDs and counters that do not reconcile. If a pack is installed, validate its answer IDs and recompute summary; otherwise preserve imported summary as practice data without official claims.
- Responses/maps have no arbitrary extra fields. `answers` and `elapsedByQuestion` are records indexed only by IDs in that session. Snapshot arrays are plain records, not raw IDB wrappers.
- Query last 20 attempts for initial history page; paginate older.

Required exports:
- `openStore(): Promise<Store>`
- `readProgressSnapshot(): Promise<Snapshot>`
- `replaceProgressSnapshot(snapshot): Promise<void>`
- `saveSession(session): Promise<void>`
- `finishSession(session,result): Promise<void>`
- `setLessonComplete(id,complete): Promise<void>`
- `setBookmark(id,enabled): Promise<void>`
- `saveSettings(patch): Promise<void>`
- `saveProfile({username}): Promise<void>`
- `claimSession(attemptId,ownerTabId,expectedRevision): Promise<Session>`
- `discardSession(attemptId,ownerTabId,expectedRevision): Promise<void>`

Every committed write that changes progress (`replaceProgressSnapshot`, `saveSession`, `finishSession`, `setLessonComplete`, `setBookmark`, `saveSettings`, `saveProfile`, `claimSession`, `discardSession`) increments `meta.revision.value` in the same transaction; `replaceProgressSnapshot` sets a fresh higher integer. `BroadcastChannel("collage-progress")` posts `{type:"revision", revision}` after a committed change; fallback refresh on `focus` when BroadcastChannel is unavailable. Transaction success is only after `complete`, not individual request success. `finishSession` atomically adds attempt + removes active session; repeated completion of same ID is idempotent.

Snapshot shape (`readProgressSnapshot` and transfer enio):

```js
{
  app: "COLLAGE", schemaVersion: 1, createdAt: <epoch ms>,
  profile: { username },
  settings: { theme, textSize, listView, selectedExamKey, countryCode, language },
  lessons: [ ... ],
  bookmarks: [ ... ],
  attempts: [ ... ],
  session: Session | null
}
```

`session` is `Session|null`, never `{slot,value}`. Recovery journal (in-memory) contains the latest typed operations: lesson/bookmark/profile/settings/session save and the atomic finish pair (upsert attempt + remove session). It is updated with a monotonic `dirtyRevision` before awaiting persistence; acknowledged operations are removed; failed operations remain. Export flushes pending input, drains queued saves, reads one committed snapshot, applies still-pending journal ops in order. Unsaved finish removes matching active slot. Code stale if committed revision or dirtyRevision changes. Import/reset/ownership-loss freezes the old journal as a recovery candidate; never replay over newly imported progress; offer export before discard. Memory-only fallback applies same journal to empty snapshot; warning: `Penyimpanan perangkat tidak tersedia. Progres hanya bertahan selama tab ini terbuka.` Quota/write failure retains answer in memory with explicit unsaved warning + export/retry, never reports success or clears finished attempt until commit.

## 5. Exam session contract (`site/app/exam.js`)

Pure exports:
- `createSession({blueprint,packIds,questionIds,mode,now,id,ownerTabId}): Session`
- `applyAnswer(session,questionId,response,now): Session`
- `advanceExpiredBlocks(session,blueprint,now): Session`
- `finishBlock(session,blueprint,now): Session`
- `gradeQuestion(question,response): "correct"|"wrong"|"unanswered"`
- `summarizeAttempt(session,questions,now): AttemptRecord`

Transitions are immutable: shallow-copy session and only changed nested collections; preserve metadata. Invalid/out-of-block/checked-practice writes throw typed validation error (`ValidationError` with clear message).

Session fields:
`id`, `examKey`, `contentVersion`, `packIds:string[]`, `mode:"practice"|"mock"`, `questionIds:string[]`, `blockIndex`, `questionIndex`, `answers`, `flaggedIds:string[]`, `checkedIds:string[]`, `elapsedByQuestion`, `startedAt`, `blockStartedAt`, `blockDeadlineAt`, `lastSeenAt`, `status:"active"|"completed"`, `ownerTabId`, `revision`.

Notes:
- `answers` and `elapsedByQuestion` are plain records keyed only by IDs in this session's `questionIds`.
- Mock uses one pack; cross-lesson practice may reference several drill packs in `packIds`.
- Untimed practice: `blockDeadlineAt: null`, one logical block; no expiry. Stable question order saved once; never reshuffle existing attempt.
- Mock: blueprint blocks are sequential; `blockIndex` 0..8; block timing in ms internally (blueprint seconds converted once). Navigation/answers only within current block; earlier/future blocks locked; flags allowed; explanations hidden until finish.
- `createSession`: new `id`/`ownerTabId` supplied by runner from `crypto.randomUUID()`; restored active session retains attempt ID but resets ownerTabId null until resumed; create sets `revision: 0`, `status: "active"`, `blockStartedAt = now`, `blockDeadlineAt = now + block.durationSeconds*1000` for mock; `lastSeenAt = now`.
- `applyAnswer(session,questionId,response,now)`: validates question belongs to session, current block in mock, not already checked in practice; returns new session with answer + updated elapsedByQuestion (using now deltas) and revision+1. For numeric drafts, any string with length ≤ 64 is preserved (including empty, `"-"`, `"1+0.5"`); shape validation only enforces `{type:"numeric",value:string}` and bounded length. Malformed response shapes (wrong type, unknown keys, bad option/statement IDs) throw `ValidationError`.
- `advanceExpiredBlocks(session,blueprint,now)`: for mock, repeatedly advances all expired blocks using each **previous scheduled deadline** as next block's start, until now < current deadline or all blocks exhausted. At final expiry mark session `status:"completed"` and set `blockDeadlineAt` etc; idempotent. Does not grade; runner finalizes. Untimed practice never expires.
- `finishBlock(session,blueprint,now)`: early block finish; next deadline starts at `now`; if last block, completes.
- `summarizeAttempt(session,questions,now)`: full AttemptRecord from session and questions, with `summary` per subtest using elapsedByQuestion; accuracy displayed rounded but raw counts; unanswered/wrong rules above.
- Clock rule for mock recovery: on opening persisted mock, `logicalNow = max(Date.now(), session.lastSeenAt)`, `previousMono = performance.now()`. Each time read: `mono = performance.now()`, `logicalNow = max(Date.now(), logicalNow + max(0, mono - previousMono))`, `previousMono = mono`; persist as `lastSeenAt` on every session write. Reconcile deadlines on bootstrap/focus and before answer/navigation/export regardless of route; no periodic work on non-runner routes. Per-question elapsed from visible time; overall includes away time. No pause button. Local wall-clock caveat in UI.

Practice:
- Untimed; `Periksa jawaban` reveals correctness/full explanation immediately and locks that response for attempt; incomplete complex shows inline instruction, not silently graded. `Selesaikan latihan` confirms unchecked/unanswered counts, grades complete saved responses, finalizes once; revisits never count twice.
- `checkedIds` marks checked items; applying answer to checked item throws.
- Wrong/flagged items can start a new practice attempt, never rewrite old result.

## 6. Transfer contract (`site/app/transfer.js`, `transfer-worker.js`)

Exports `encodeTransfer(snapshot): Promise<string>` and `decodeTransfer(code): Promise<Snapshot>`.

Envelope: `username-KEY-PAYLOAD`, standard RFC 4648 Base64 **without padding** for KEY and PAYLOAD (no Base64url; standard alphabet has no hyphens). Exactly three nonempty segments after trimming exterior whitespace.

- KEY bytes: version byte `1` + 32 raw key bytes (33 bytes).
- PAYLOAD bytes: codec byte (`0` JSON UTF-8, `1` gzip JSON) + 12-byte IV + AES-GCM ciphertext including 128-bit tag.
- Fresh AES-GCM 256-bit key and random 12-byte IV per export via Web Crypto `generateKey` / `getRandomValues`; never derived from username, never Math.random.
- AAD: UTF-8 `COLLAGE:transfer:v1:<username>:<codec>` (codec decimal 0/1).
- Snapshot serialized whitelist `{app:"COLLAGE",schemaVersion:1,createdAt,profile,settings,lessons,bookmarks,attempts,session}`; include all history and active deadlines; no content banks/tokens/cached assets/arbitrary keys. Outer and inner username must match on decode.
- Compression: use native gzip when available, else codec 0. Worker lazily started for serialization/compression/crypto; terminated after dialog completes/cancels. Worker unavailable -> same bounded codec async main thread, announced busy state.
- Strict preflight before allocation: whole code ≤ 24 MiB characters (25,165,824) before splitting/decoding; reject `segment.length % 4 == 1`, invalid standard-alphabet symbols, `=`, and internal whitespace; derive unpadded decoded byte length without allocating: `3 * Math.floor(n / 4) + (n % 4 == 2 ? 1 : n % 4 == 3 ? 2 : 0)` (equivalently `Math.floor(3*n/4)` for valid tails), reject > 16 MiB (16,777,216); recheck actual byte length after strict decode; reject invalid KEY length (must decode to 33 bytes) / version byte ≠ 1 / unknown codec byte; decrypt/authenticate **before** decompress; decompressed JSON ≤ 16 MiB with incremental stream accounting. Codec 1 decode requires native gzip, else clear unsupported error; codec 0 always available. Never truncate history: oversize rejects without writes with actionable size error.
- Decode validates every nested record with `validate.js` before returning; rejects malformed/oversized/future-schema/unknown-codec with clear error and zero writes; no prototype keys; never merge untrusted objects.
- UI: concealed code by default, char count, snapshot date/counts, `Salin kode`, explicit `Tampilkan kode`; warning `Siapa pun yang memiliki kode ini dapat membuka progresmu. Simpan pribadi. Kode tidak kedaluwarsa dan panjangnya bertambah sesuai riwayat.` Copy failure reveals selectable field/manual guidance. Never log/store/route code by default. Import preview: username/date, completed lessons, attempts, active session, current vs imported counts; single destructive action `Ganti progres perangkat ini` replaces local COLLAGE progress only; Cancel untouched; `Salin cadangan progres saat ini` available before confirm. Notify other tabs. Unavailable content: imported timed session keeps original deadlines; if exact immutable blueprint/packs unavailable, preserve session unchanged in slot, show `Konten versi ini belum tersedia — progres tersimpan, hasil belum dinilai`, never invent summary/fresh deadline; non-resumable and blocks another session until exact content installed or explicitly discarded after offered backup.

## 7. Validation contract (`site/app/validate.js`)

Whitelisted shape validation reused at all trust boundaries. Rejects prototype-related keys (`__proto__`, `prototype`, `constructor`), non-finite numbers, excess depth (>12), unknown keys, wrong types, out-of-bound strings/arrays/epochs, duplicate IDs, unreconciled counters, invalid URL schemes (HTTPS-only external links; same-origin relative content paths within app base). Provides validators for catalog, blueprint, lesson, pack, response, session, attempt, snapshot/transfer; exported helpers usable by content.js/storage.js/transfer.js/self-check. Validation errors are typed `ValidationError` and never mutate state.

### 7.1 Exact validate.js exports

- `class ValidationError extends Error` with `name = "ValidationError"`.
- `isPlainObject(value): boolean` — rejects null, arrays, and prototype-polluted/non-plain objects; rejects own keys `__proto__`, `prototype`, `constructor`.
- `validateUsername(value): string` — matches `^[a-z0-9_]{3,24}$`, else throws `ValidationError`.
- `assertSafeKeys(obj, allowedKeys): object` — rejects unknown keys and prototype keys.
- `isNamespacedId(value): boolean` — slash-separated segments each `^[a-z0-9_][a-z0-9_-]*$`, total length ≤ 200.
- `normalizeNumeric(value): string | null` — canonical finite signed decimal per §2.5, or `null` if not a valid decimal.
- `validateResponse(question, response): void` — validates stored draft shape against question type; absent/undefined allowed only via caller; accepts valid drafts (`""`, partial complex, invalid nonempty numeric strings ≤64).
- `validateCatalog(value): Catalog`
- `validateBlueprint(value): Blueprint` — checks exact 7 subtests/9 blocks/22 lessons/9 packs, counts/timing totals, same-origin relative URLs, HTTPS sources, namespaced/path rules.
- `validateLesson(value, blueprint?, lessonLocalId?): Lesson`
- `validateQuestion(value, blueprint?, packKind?): Question`
- `validateQuestionPack(value, blueprint?): QuestionPack`
- `validateSession(value): Session`
- `validateAttempt(value): AttemptRecord`
- `validateSnapshot(value): Snapshot` — whitelisted outer and nested keys, bounds/depth/16 MiB serialized UTF-8 size, duplicate/counter reconciliation; cross-pack installed-content recomputation happens in storage/transfer when content is available.
- `validateLessonId(id): {examKey, contentVersion, localId}` — parses full namespaced lesson IDs.
- `validateQuestionId(id): {examKey, contentVersion, localId}`
- `validateExternalUrl(url): string` — accepts only `https:` absolute URLs; rejects `javascript:`, `data:`, relative, malformed.
- `safeUrl(url): string | null` — returns URL string if `https:` else null.

All validators throw `ValidationError` on failure and never mutate input.

### 7.2 Exact exam.js exports

As §5 plus:
- `class ExamValidationError extends Error` (`name = "ExamValidationError"`) for invalid session transitions/inputs. `gradeQuestion` throws it for malformed response shapes; valid drafts grade per §2.5.
- `Session` fields exactly as §5; `answers`/`elapsedByQuestion` are plain objects keyed only by session question IDs (no prototype keys).
- `createSession` sets `blockIndex:0`, `questionIndex:0`, `answers:{}`, `flaggedIds:[]`, `checkedIds:[]`, `elapsedByQuestion:{}`, `revision:0`, `status:"active"`; mock deadline = `now + blueprint.blocks[0].durationSeconds*1000`; practice deadline `null` and `blockStartedAt: now`.
- `applyAnswer` updates `elapsedByQuestion[questionId]` by adding `max(0, now - session.lastSeenAt)` only for the currently visible question before writing; sets `lastSeenAt: now`; increments `revision`. It must not mutate prior session or nested collections.
- `advanceExpiredBlocks`: while `now >= blockDeadlineAt`, advance using prior scheduled `blockDeadlineAt` as next `blockStartedAt` and next deadline = prior deadline + next block duration; on final block set `status:"completed"`, `lastSeenAt: now`, revision+1 if changed; idempotent when completed or unexpired. Practice returns session unchanged.
- `finishBlock`: early finish current block at `now`; if last block, set `status:"completed"`; else increment `blockIndex`, reset `questionIndex:0`, `blockStartedAt: now`, `blockDeadlineAt: now + nextDuration`; revision+1.
- `summarizeAttempt(session, questions, now)` returns attempt record with `submittedAt: now`, `totalElapsedMs: now - session.startedAt` (clamped nonnegative), `summary` computed with `gradeQuestion`; `bySubtest` ordered by blueprint subtests encountered in question order? Use deterministic subtest order from questions' manifest/blueprint order; elapsedMs sums `elapsedByQuestion` for each question in the subtest. `accuracy` value is numeric percent, raw (not rounded) or rounded only display; self-check reconciles `correct+wrong+unanswered === total`.
- `summarizeAttempt` validates all questions are present, belong to session IDs, and no duplicate IDs; otherwise throws `ExamValidationError`.

## 8. UI, theme, and accessibility contract

- Editorial Bento (v5 blue focus): cool paper/ink light `#F2F5FB` bg / deep navy dark `#0B1322`, blue `--primary #1D57B0/#7CB4FF` (focus, trust, calm), warm gold `--lime #FBE6B0/#3A2E16` accent for encouragement; exact paired CSS custom properties in `site/styles.css`. No inline hex outside `styles.css` and `site/icon.svg`. Gradients/soft depth allowed as built in v3–v5; no glass blur, decorative charts outside authored figures, external images/fonts.
- Typography stack: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`; reading 16px/1.6, max 68ch; headers 28/36 responsive; lesson h2 22/28; card title 18/24; supporting 14/20; tabular numerals for score/timer. Spacing 4/8/12/16/24/32/48; radii 12 content, 18 card, 999 pill; 1px border; subtle two-layer shadow only raised surfaces. No `transition: all`.
- Layout: >=960px 224px sidebar + centered max 1200px main (dashboard 12-col, 24px gap, 2–3 items/row); <960px top bar + fixed four-item bottom nav (Beranda, Belajar, Tryout, Progres), safe-area inset, 52px tab controls; <480px single column, 16px page padding, stacked filters. All pointer targets >=44px; no horizontal overflow at 360px; labelled data tables/question maps may scroll within region; sticky nav below content and never occlude focus.
- Theme: default `light` (html[data-theme="light"] in index.html, storage default). Explicit `light`/`dark`/`system` override via `html[data-theme]` set synchronously in `main.js` before rendering UI; `system` follows CSS `prefers-color-scheme` through `:root[data-theme="system"]`. Nonce-free external prepaint stylesheet with static roles + blocking local module bootstrap permitted by `script-src 'self'`. Brief OS-matched shell accepted while IndexedDB bootstraps; never store preference in localStorage/cookie. Failed/blocked IndexedDB stays system + storage warning. `main.js` creates/updates `meta[name=theme-color]` from the computed resolved `--bg` value; no inline hex in HTML; changes apply immediately in UI and persist async to IndexedDB.
- Contrast: all normal text >=4.5:1; UI/icon/border/focus meaningful graphics >=3:1; interactive text separately >=4.5:1; check all specified pairs both themes; inline links underlined independent of color; selected/current/completed/wrong/flagged states use shape/text/icon plus palette. Danger-fill buttons: light mode uses `--on-primary` on `--danger-fill`; dark mode uses `--text` on `--danger-fill` (`#FFFFFF` on dark `--danger-fill #A82F3A` is only 2.22:1, so never use white text there). `scripts/self-check.mjs` tests unrounded relative-luminance thresholds.
- Component states up front: buttons default/hover/pressed/focus/disabled/loading; inputs default/focus/error/disabled with persistent labelled errors; cards default/selected/completed/empty/error; question tiles unanswered/answered/flagged/current with text/shape; answer choices unselected/selected/correct/wrong with text+icon; banners saved/saving/unsaved/offline/update available. Status words visible, not color alone. Empty/partial/failure states at point of use with one recovery action.
- Motion (updated 2026-12-26 per user request): expressive entrance reveals, hover lifts, staggered cards, animated lesson SVG figures, and correct/wrong feedback motion are allowed; ambient orb loop is transform/opacity only; all motion disabled under prefers-reduced-motion; timer stays tabular and never animates or announces seconds.
- Accessibility: skip link, semantic headings/landmarks, native buttons/radio groups/fieldset legends, visible focus, keyboard-complete dialogs/question grid, 44px targets, WCAG AA, 200% zoom/reflow, no horizontal page scroll 360px; modals trap/restore focus and Escape closes only when no destructive op underway; announce saves/errors via polite status region; never announce countdown every second. Theme System/Terang/Gelap and Normal/Besar persist; respect reduced motion.
- Design token exact pairs (light/dark):
  `--bg #F3F0E7/#111916`, `--surface #FFFDF7/#17231F`, `--surface-raised #FFFFFF/#1D2C26`, `--surface-inset #E9E6DA/#24342D`, `--text #192B27/#EEF3ED`, `--text-muted #53655D/#A8B9AF`, `--border #7C867B/#71867A`, `--border-strong #52665A/#81968A`, `--primary #006B5E/#76E0C9`, `--primary-hover #005448/#93ECDA`, `--on-primary #FFFFFF/#062D26`, `--primary-soft #D7F1E8/#153D35`, `--link #006357/#85E6D1`, `--focus #175CC7/#88C3FF`, `--lime #D9ECA9/#293820`, `--on-lime #253516/#E1F0BE`, `--peach #F7DCC8/#3C2B21`, `--on-peach #50280C/#FADFC9`, `--sky #D8E8F5/#203441`, `--on-sky #173750/#D5E8F5`, `--success #166647/#93DFB9`, `--success-soft #DDF3E8/#183C2D`, `--warning #81520A/#F1CD84`, `--warning-soft #FFF0CA/#403019`, `--danger #A52533/#FFB2B6`, `--danger-soft #FDE8E8/#462328`, `--danger-fill #A52533/#A82F3A`.

## 9. Offline, security, and performance contract

- CSP meta: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self' https://get.geojs.io; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'`; geo lookup is optional, one GET on landing only, cached in memory, no cookies/localStorage, fails closed to manual picker; `referrer` no-referrer. No inline handlers/styles/eval. Do not claim HTTP-only headers (frame-ancestors/HSTS) on Pages.
- Service worker register `./sw.js` scoped to `/COLLAGE/` only. Manifest `id`, `start_url`, `scope` use `./`, `display:"standalone"`, local `icon.svg`. Never register at `/`, unregister unrelated workers, clear origin-wide storage, or delete other caches.
- Shell cache `collage-shell-<release>`; content cache `collage-content-<contentVersion>`. Precache shell/modules/catalog/blueprint/icon only, not all banks. `Simpan offline` on exam page downloads every manifest-listed lesson/drill/mock for that exam version with progress/size and ready only when all validate/cache. Visited content cached; untouched uncached honest offline state. Cache only successful same-origin GETs in app path; missing JSON/JS never receive index.html fallback.
- Update cohort: new SW installs full shell cache and waits; show `Pembaruan tersedia` outside active sessions; activation/reload user initiated and disabled during active runner. Never unconditional skipWaiting/clients.claim. Read shell assets from active release cache; retain immutable content revisions used by history; delete only old `collage-shell-*` caches during safe activation. Settings cache clearing affects only COLLAGE content caches, not progress.
- No interval outside active exam timer; no periodic autosave/heartbeat; no DOM-wide rerender on answer changes; no full-bank load on Beranda.
- Budgets: initial shell JS+CSS+HTML+catalog+blueprint ≤ 100 KiB gzip, no remote assets; total authored Indonesia content ≤ 8 MiB raw JSON. Self-check reports actual bytes and fails over budget.

## 10. Boolean/status wording and disclaimers

- Timing label beside mock start and blueprint details: `Jumlah soal dan nama subtes: SNPMB 2027. Alokasi waktu per bagian: acuan latihan 2026; menunggu rincian resmi 2027.`
- Results label: `Hasil latihan — bukan skor resmi UTBK`
- Empty history: `Belum ada riwayat`; unattempted topic: `Belum dilatih`; offline missing: `Materi belum tersedia offline`.
- Imported unavailable content session: `Konten versi ini belum tersedia — progres tersimpan, hasil belum dinilai`.
- Never claim official SNPMB, admission probability, fake 0–1000 score, national leaderboard, or calibrated IRT. Local device-only tryout ranking is allowed only as `Peringkat tryout (lokal)` over clean-integrity mock attempts on this device, and results with integrity points are excluded. Anti-cheat checks are client-side deterrents with public rules, not tamper-proof proctoring. Do not promise cryptographic secrecy of the bundled public answer keys; the app is self-study.


## 11. Worldwide expansion (v6, 2026-12-26)

- Catalog (`site/data/catalog.json`) now lists 71 exams across 71 countries. Only the Indonesia UTBK-SNBT entry is hand-authored with its original 22 lessons, 7 drill packs, and 2 full 160-question mocks. Every other catalog entry has its own blueprint, 4 lessons and 4 drill packs (5 original questions per lesson), and 2 mock packs (8 original questions per mock; 2 per subtest/section), all under `site/data/<country>/<exam>/<version>/`.
- Canonical per-country layout: `site/data/<cc>/<exam>/<version>/{blueprint.json,lessons/*.json,drills/*.json,mock-01.json,mock-02.json}`. Derived country index: `site/data/countries/index.json`, `site/data/countries/<cc>/index.json`, and `site/data/countries/<cc>/<exam>.json` are generated by `scripts/build-country-data.mjs` from the catalog and contain only pointers (no duplicate content).
- Generated worldwide content is original practice material with native-language section labels plus English; it is not official past-paper content. Every blueprint carries `timingLabel` and `resultLabel`; UI strings use `timingLabelFor(blueprint)` and `resultLabelFor(blueprint)` instead of the old UTBK-only constants.
- Lesson content may carry an optional `figure: {kind, title, caption, items|labels|rows|points}` rendered by DOM/SVG (`site/app/figures.js`) into flow, steps, concept, compare, pyramid, or table diagrams. Each lesson also shows a `Peta materi` mind map built from its section headings. No HTML is interpreted from content.
- Landing `#/` renders a searchable exam picker of all catalog entries with IP-based recommendation (`get.geojs.io`, memory-only, optional) and region filter chips. Picking an exam saves `settings.selectedExamKey` and `settings.countryCode` and opens Beranda (`#/beranda`). Landings show no dashboard widgets; Beranda shows the selected-exam dashboard and no country picker.
- UI language: `settings.language` (`''` = auto; otherwise an ISO language code from `site/data/i18n/locales/u1/languages.json`). Auto resolves the native language of the IP-detected country via `site/data/i18n/locales/u1/native.json` (e.g. `ph`->`tl`, `ke`->`sw`, `ma`->`ar`), then the browser language, then English. Source strings are Indonesian and double as dictionary keys; interpolated copy uses `tr` tagged templates. Dictionaries live at `site/data/i18n/locales/u1/<code>.json` (lazy, content-cached; never shell-precached); English is the fallback dictionary. `document.documentElement.lang`/`dir` follow the active language. `site/app/i18n.js` exposes `t`, `tr`, `resolveLanguage`, `languageForCountry`, `isRtl`, `dateLocale`, `resultLabelText`, `timingLabelText`.
- Settings exposes `Bahasa dan negara`: language select (`Automatic — country language from IP` + all supported languages), country select, and exam select for the chosen country. Applying saves `language`, `selectedExamKey`, and `countryCode`, then re-renders the shell and current route in the new language.
  Exam, lesson, practice, progress, result, and ranking pages are keyed to the selected exam. `selectedExamKey` defaults to `id/utbk-snbt` for existing storage; `language` is optional when validating older imported snapshots and defaults to `''` (auto).
- Validation is generic over blueprints: `validateBlueprint` enforces structural integrity (unique IDs, subtest/block/lesson/pack references, totals, local JSON paths) instead of a single frozen UTBK immutable table. Indonesia's UTBK-SNBT is additionally pinned by `scripts/self-check.mjs` (7 subtests, 22 lessons, 9 packs, 160 questions, 11700 seconds).
- Shell budget includes catalog + Indonesia blueprint + country index only if precached; country index is generated but not precached. CI (`.github/workflows/pages.yml`) runs on path filters for `site/**`, `scripts/**`, workflow, with per-job timeouts and 7-day artifact retention.
