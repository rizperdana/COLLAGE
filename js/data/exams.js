// Merged COLLAGE data — exams
// Schema: docs/CONTENT_SCHEMA.json. Original practice content; verify official exam rules with each exam board.

export const EXAMS = [
  {
    "id": "sat",
    "name": "Digital SAT",
    "country": "United States & Worldwide",
    "flag": "🇺🇸",
    "region": "Americas",
    "shortCode": "SAT",
    "scoring": "400 – 1600 (2 sections × 200–800)",
    "duration": "2h 14m (Adaptive CBT)",
    "difficulty": 4,
    "acceptance": "4,000+ universities in US, Canada, UK, Europe, Singapore & Australia",
    "sections": [
      {
        "name": "Reading & Writing",
        "details": "2 adaptive modules (54 questions, 64 min). Short passages testing craft, inference, rhetoric & standard English conventions."
      },
      {
        "name": "Math",
        "details": "2 adaptive modules (44 questions, 70 min). Algebra, Advanced Math, Problem-Solving/Data, Geometry & Trig. Built-in Desmos graphing calculator."
      }
    ],
    "scoringMechanics": "Multistage adaptive: high accuracy on Module 1 unlocks the harder Module 2 required to reach 700+ per section. No penalty for wrong guesses.",
    "strategyPlaybook": [
      "Master Desmos regression and intersection shortcuts to solve 35% of Algebra/Advanced Math items in under 25 seconds.",
      "Read the question stem FIRST before the short R&W passage so you filter only relevant claims.",
      "Treat Module 1 with extreme precision—careless mistakes cap your Module 2 score ceiling.",
      "Never leave an item blank; eliminate 2 distractors and guess if stuck past 90 seconds."
    ],
    "recommendedLessons": [
      "algebra-functions",
      "critical-reading",
      "data-interpretation",
      "probability-combinatorics"
    ]
  },
  {
    "id": "utbk",
    "name": "UTBK-SNBT",
    "country": "Indonesia",
    "flag": "🇮🇩",
    "region": "Asia-Pacific",
    "shortCode": "SNBT",
    "scoring": "IRT Scaled Score (~200 – 1000)",
    "duration": "195 minutes (Strict section blocking)",
    "difficulty": 4,
    "acceptance": "All Indonesian State Universities (PTN): UI, ITB, UGM, ITS, IPB, Unair & more",
    "sections": [
      {
        "name": "Tes Potensi Skolastik (TPS)",
        "details": "Penalaran Umum (Inductive, Deductive, Quantitative), Pengetahuan & Pemahaman Umum, Pemahaman Bacaan & Menulis, Pengetahuan Kuantitatif."
      },
      {
        "name": "Tes Literasi & Penalaran Matematika",
        "details": "Literasi Ilmu Pengetahuan (30 items), Literasi Bahasa Inggris (20 items), Penalaran Matematika (20 applied word problems)."
      }
    ],
    "scoringMechanics": "Item Response Theory (IRT): questions answered correctly by fewer test-takers carry higher weight. No negative marking, but consistency on medium/easy questions prevents score collapse.",
    "strategyPlaybook": [
      "Because sections use strict blocking timers, practice strict per-question pacing (60–75s in TPS, 90–120s in Penalaran Matematika).",
      "Translate Indonesian logic statements into formal symbols (P → Q, ~Q → ~P) to avoid language traps.",
      "In Pengetahuan Kuantitatif, master Data Sufficiency ('Pernyataan (1) dan (2) cukup') templates.",
      "Never guess randomly at the start—secure high-confidence medium items first so IRT models your ability accurately."
    ],
    "recommendedLessons": [
      "formal-logic",
      "algebra-functions",
      "data-interpretation",
      "critical-reading",
      "utbk-pu-induktif",
      "utbk-ppu-makna",
      "utbk-pbm-gagasan",
      "utbk-pk-bilangan",
      "utbk-lip-informasi",
      "utbk-lbe-main-idea",
      "utbk-pm-model"
    ]
  },
  {
    "id": "jee",
    "name": "JEE Main & Advanced",
    "country": "India",
    "flag": "🇮🇳",
    "region": "Asia-Pacific",
    "shortCode": "JEE",
    "scoring": "JEE Main: 300 pts (Percentile); Adv: Variable",
    "duration": "3h (Main) / 2 × 3h Papers (Advanced)",
    "difficulty": 5,
    "acceptance": "IITs, NITs, IIITs & top engineering institutes across India",
    "sections": [
      {
        "name": "Mathematics",
        "details": "Calculus, Coordinate Geometry, Vectors & 3D, Matrices, Probability, Complex Numbers."
      },
      {
        "name": "Physics",
        "details": "Mechanics, Electrodynamics, Modern Physics, Optics, Thermodynamics & Rotational Dynamics."
      },
      {
        "name": "Chemistry",
        "details": "Physical (Kinetics, Equilibrium), Organic (Mechanisms), Inorganic (NCERT precision)."
      }
    ],
    "scoringMechanics": "+4 for correct, -1 for wrong MCQ (JEE Main); JEE Advanced mixes partial-marking multi-correct, integer-type, and matrix match items.",
    "strategyPlaybook": [
      "Use the 3-Round Paper Strategy: Round 1 (Chemistry + instant sitters in 50m), Round 2 (Standard Physics/Math), Round 3 (High-value multi-concept problems).",
      "Dimensional analysis and boundary-value substitution solve many Physics/Calculus MCQs without full derivation.",
      "Respect negative marking: only attempt an MCQ if you can eliminate at least 2 options with certainty."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "classical-mechanics",
      "probability-combinatorics",
      "algebra-functions"
    ]
  },
  {
    "id": "gaokao",
    "name": "Gaokao (高考)",
    "country": "China",
    "flag": "🇨🇳",
    "region": "Asia-Pacific",
    "shortCode": "GAOKAO",
    "scoring": "750 points total (Standard 3+1+2 / 3+3)",
    "duration": "2–3 days (9–10 hours total)",
    "difficulty": 5,
    "acceptance": "Tsinghua, Peking University, C9 League & global universities accepting Gaokao",
    "sections": [
      {
        "name": "Core Three (450 pts)",
        "details": "Chinese Language & Composition (150), Mathematics (150), Foreign Language (150)."
      },
      {
        "name": "Elective Track (300 pts)",
        "details": "Physics or History (100 raw) + two graded electives from Chemistry, Biology, Politics, Geography."
      }
    ],
    "scoringMechanics": "Hyper-competitive provincial ranking. Final two Math/Physics proof questions separate top 1% C9 League admits from the median.",
    "strategyPlaybook": [
      "Guarantee 100% accuracy on the first 70% of standard problems—recoverable slips cost thousands of provincial ranks.",
      "Structure Math proof steps explicitly for partial credit (clearly state theorems, boundary conditions, and monotonicity).",
      "Practice timed 800-character argumentative essay outlines anchored in historical and modern case evidence."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "classical-mechanics",
      "algebra-functions",
      "academic-essay"
    ]
  },
  {
    "id": "alevel-uk",
    "name": "A-Levels / UCAT / Oxbridge MAT",
    "country": "United Kingdom",
    "flag": "🇬🇧",
    "region": "Europe",
    "shortCode": "UK-ADM",
    "scoring": "A*–E (A-Level) / 1200–3600 (UCAT)",
    "duration": "Subject-based + 2h Aptitude Tests",
    "difficulty": 4,
    "acceptance": "Oxford, Cambridge, Imperial, LSE, UCL & Russell Group universities",
    "sections": [
      {
        "name": "A-Level Deep Mastery",
        "details": "3–4 specialized subjects (e.g., Maths, Further Maths, Physics, Economics) examined in linear terminal papers."
      },
      {
        "name": "Admissions Aptitude Tests",
        "details": "UCAT (Medicine speed reasoning), LNAT (Law essays), MAT/TMUA/ESAT (Oxbridge/Imperial STEM problem solving)."
      }
    ],
    "scoringMechanics": "Mark-scheme precision: method marks (M1) and accuracy marks (A1) reward explicit working; UCAT rewards extreme speed (under 40s/question).",
    "strategyPlaybook": [
      "Decode official examiner reports to learn exact phrasing that earns full evaluation marks.",
      "For MAT/TMUA, practice unfamiliar non-routine proofs rather than rote textbook drills.",
      "In UCAT Quantitative & Verbal Reasoning, triage long multi-table items and flag them for a second pass."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "formal-logic",
      "academic-essay",
      "data-interpretation"
    ]
  },
  {
    "id": "suneung",
    "name": "Suneung / CSAT (수능)",
    "country": "South Korea",
    "flag": "🇰🇷",
    "region": "Asia-Pacific",
    "shortCode": "CSAT",
    "scoring": "Standard Score, Percentile & Grade (1–9)",
    "duration": "8 hours (Single marathon day)",
    "difficulty": 5,
    "acceptance": "SKY Universities (Seoul National, Korea, Yonsei), KAIST, POSTECH & Korean colleges",
    "sections": [
      {
        "name": "Korean & English",
        "details": "Dense non-fiction passages (philosophy, economics, tech) + literature analysis; English is criterion-referenced (Grade 1 ≥ 90)."
      },
      {
        "name": "Mathematics",
        "details": "Common Math I & II + elective (Calculus, Geometry, or Probability & Statistics). Features high-difficulty 'killer' & 'semi-killer' items."
      },
      {
        "name": "Exploration & History",
        "details": "Korean History (mandatory) + 2 Social or Science Inquiry subjects."
      }
    ],
    "scoringMechanics": "Relative grading (top 4% = Grade 1) in Korean, Math & Inquiry. Endurance and mental reset between periods are decisive.",
    "strategyPlaybook": [
      "Simulate the full 8:40 AM – 4:37 PM biological schedule at least 4 times before exam day.",
      "For dense Korean/Reading passages, map causal chains and structural contrasts in the margins instead of memorizing facts.",
      "In Math, secure all 2-point and 3-point items cleanly before investing 10+ minutes into #22 or #30."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "critical-reading",
      "probability-combinatorics",
      "formal-logic"
    ]
  },
  {
    "id": "eju",
    "name": "EJU & Kyotsu Test",
    "country": "Japan",
    "flag": "🇯🇵",
    "region": "Asia-Pacific",
    "shortCode": "EJU-JP",
    "scoring": "EJU: 200–400 (JP) + 200 (Math/Sci/JW)",
    "duration": "120m JP + 80m Math + 80m Science/JW",
    "difficulty": 4,
    "acceptance": "University of Tokyo, Kyoto, Osaka, Waseda, Keio & Japanese universities",
    "sections": [
      {
        "name": "Japanese as a Foreign Language",
        "details": "Reading Comprehension, Listening, Listening-Reading, and 30-min Writing."
      },
      {
        "name": "Mathematics Course 1 or 2",
        "details": "Course 1 (Liberal Arts) vs Course 2 (STEM: Calculus, Complex Plane, Vectors, Sequences)."
      },
      {
        "name": "Science or Japan & the World",
        "details": "Pick 2 of Physics/Chemistry/Biology (STEM) OR Politics, Economics, History & Geography."
      }
    ],
    "scoringMechanics": "EJU uses IRT-equated scoring across June and November sittings; top national universities also require secondary campus exams (Niji Shiken).",
    "strategyPlaybook": [
      "EJU Math uses fill-in-the-box structured proofs—use the box digit counts as structural hints to verify intermediate forms.",
      "Build technical Japanese vocabulary (Kanji for vectors, equilibrium, refraction) early alongside concept study.",
      "For Listening-Reading, scan graphs and axis labels during the audio intro before dialogue starts."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "classical-mechanics",
      "algebra-functions",
      "data-interpretation"
    ]
  },
  {
    "id": "abitur",
    "name": "Abitur & TestAS",
    "country": "Germany & European Union",
    "flag": "🇩🇪",
    "region": "Europe",
    "shortCode": "TESTAS",
    "scoring": "Abitur: 1.0–4.0 NC / TestAS: Standard 70–130",
    "duration": "TestAS: 110m Core + 145–150m Module",
    "difficulty": 4,
    "acceptance": "TUM, RWTH Aachen, LMU Munich, Heidelberg & tuition-free German public universities",
    "sections": [
      {
        "name": "TestAS Core Test",
        "details": "Solving Quantitative Problems, Inferring Relationships, Completing Patterns, Continuing Numerical Series."
      },
      {
        "name": "Subject-Specific Module",
        "details": "Choose 1 of 4: Engineering, Mathematics/CS/Natural Sciences, Economics, or Humanities/Cultural Studies."
      }
    ],
    "scoringMechanics": "TestAS measures pure fluid cognitive reasoning rather than memorization—high percentiles significantly boost German uni-assist admission rankings.",
    "strategyPlaybook": [
      "Master visual matrix transformations (rotation, XOR overlays, shift rules) for the Completing Patterns subtest.",
      "For Numerical Series, test 1st/2nd differences, alternating sub-series, and multiplicative-plus-offset patterns systematically.",
      "In the STEM module, focus on translating word diagrams and flowcharts into formal constraints."
    ],
    "recommendedLessons": [
      "formal-logic",
      "data-interpretation",
      "algebra-functions",
      "classical-mechanics"
    ]
  },
  {
    "id": "ib",
    "name": "IB Diploma Programme (HL/SL)",
    "country": "International (150+ Countries)",
    "flag": "🌐",
    "region": "Global",
    "shortCode": "IB-DP",
    "scoring": "Max 45 points (6 subjects × 7 + 3 Core)",
    "duration": "May / November Exam Sessions (Papers 1–3)",
    "difficulty": 4,
    "acceptance": "Recognized by Ivy League, Oxbridge, ETH Zurich, NUS, Melbourne & global universities",
    "sections": [
      {
        "name": "6 Subject Groups (3 HL + 3 SL)",
        "details": "Language & Lit, Language Acquisition, Individuals & Societies, Sciences, Mathematics (AA or AI), Arts/Elective."
      },
      {
        "name": "DP Core (+3 Bonus)",
        "details": "Theory of Knowledge (TOK), 4,000-word Extended Essay (EE), and Creativity, Activity, Service (CAS)."
      }
    ],
    "scoringMechanics": "Internal Assessments (IA) contribute 20–30% before final exams. Command terms ('Compare', 'Evaluate', 'Hence') dictate exact rubric points.",
    "strategyPlaybook": [
      "Memorize IB Command Terms: 'Hence' requires using the previous part's result; 'Evaluate' requires weighing strengths AND limitations.",
      "In Math AA HL, Paper 1 (No Calculator) tests algebraic agility while Paper 2 rewards fluent GDC graphing/solver mastery.",
      "Lock in high IA scores early to create a safety buffer heading into May exams."
    ],
    "recommendedLessons": [
      "calculus-intuition",
      "academic-essay",
      "classical-mechanics",
      "probability-combinatorics"
    ]
  },
  {
    "id": "ielts-toefl",
    "name": "IELTS & TOEFL iBT Academic",
    "country": "Worldwide English Admissions",
    "flag": "🎓",
    "region": "Global",
    "shortCode": "ENG-ADM",
    "scoring": "IELTS: Band 1.0–9.0 / TOEFL: 0–120",
    "duration": "IELTS: 2h 45m / TOEFL: ~2h",
    "difficulty": 3,
    "acceptance": "Required proof of academic English for 12,000+ global universities & scholarships",
    "sections": [
      {
        "name": "Reading & Listening",
        "details": "Academic journals, lectures, True/False/Not Given traps, summary completion & speaker attitude."
      },
      {
        "name": "Academic Writing & Speaking",
        "details": "Data commentary (Task 1) + structured persuasive essay (Task 2) + timed spontaneous academic speaking."
      }
    ],
    "scoringMechanics": "Evaluated on 4 rubrics: Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.",
    "strategyPlaybook": [
      "Distinguish FALSE (passage directly contradicts claim) from NOT GIVEN (passage simply omits the comparison).",
      "In Writing Task 1, ALWAYS include a high-level Overview paragraph summarizing key trends without citing raw numbers.",
      "Avoid memorized idioms in Speaking; prioritize clear signposting, nuanced hedging, and natural self-correction."
    ],
    "recommendedLessons": [
      "critical-reading",
      "academic-essay",
      "data-interpretation",
      "formal-logic"
    ]
  },
  {
    "id": "sg-gce-a",
    "name": "Singapore-Cambridge GCE A-Level",
    "country": "Singapore",
    "flag": "🇸🇬",
    "region": "Asia-Pacific",
    "shortCode": "GCE-A",
    "scoring": "Practice preview — raw accuracy only (not an official Singapore-Cambridge GCE A-Level score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Singapore — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Singapore exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "my-stpm",
    "name": "STPM",
    "country": "Malaysia",
    "flag": "🇲🇾",
    "region": "Asia-Pacific",
    "shortCode": "STPM",
    "scoring": "Practice preview — raw accuracy only (not an official STPM score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Malaysia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Bahasa & Bacaan",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Penaakulan & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Penulisan",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Bahasa & Bacaan: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Bahasa & Bacaan: Reading & Structure; Matematik: Algebra & Data; Penaakulan & Data: Logic & Evidence; Penulisan: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Malaysia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "th-tcas",
    "name": "TCAS University Admission",
    "country": "Thailand",
    "flag": "🇹🇭",
    "region": "Asia-Pacific",
    "shortCode": "TCAS",
    "scoring": "Practice preview — raw accuracy only (not an official TCAS University Admission score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Thailand — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "ภาษาและการอ่าน",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "คณิตศาสตร์",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "การให้เหตุผลและข้อมูล",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "การเขียน",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with ภาษาและการอ่าน: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: ภาษาและการอ่าน: Reading & Structure; คณิตศาสตร์: Algebra & Data; การให้เหตุผลและข้อมูล: Logic & Evidence; การเขียน: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Thailand exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "vn-thpt",
    "name": "Kỳ thi tốt nghiệp THPT",
    "country": "Vietnam",
    "flag": "🇻🇳",
    "region": "Asia-Pacific",
    "shortCode": "THPT",
    "scoring": "Practice preview — raw accuracy only (not an official Kỳ thi tốt nghiệp THPT score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Vietnam — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Ngôn ngữ & Đọc hiểu",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Toán học",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Tư duy & Dữ liệu",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Viết luận",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Ngôn ngữ & Đọc hiểu: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Ngôn ngữ & Đọc hiểu: Reading & Structure; Toán học: Algebra & Data; Tư duy & Dữ liệu: Logic & Evidence; Viết luận: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Vietnam exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ph-upcat",
    "name": "UPCAT",
    "country": "Philippines",
    "flag": "🇵🇭",
    "region": "Asia-Pacific",
    "shortCode": "UPCAT",
    "scoring": "Practice preview — raw accuracy only (not an official UPCAT score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Philippines — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Philippines exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "hk-hkdse",
    "name": "HKDSE",
    "country": "Hong Kong",
    "flag": "🇭🇰",
    "region": "Asia-Pacific",
    "shortCode": "HKDSE",
    "scoring": "Practice preview — raw accuracy only (not an official HKDSE score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Hong Kong — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "中文·閱讀",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "數學",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "通識與數據",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "英文寫作",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with 中文·閱讀: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: 中文·閱讀: Reading & Structure; 數學: Algebra & Data; 通識與數據: Logic & Evidence; 英文寫作: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Hong Kong exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "tw-gsat",
    "name": "GSAT (學科能力測驗)",
    "country": "Taiwan",
    "flag": "🇹🇼",
    "region": "Asia-Pacific",
    "shortCode": "GSAT",
    "scoring": "Practice preview — raw accuracy only (not an official GSAT (學科能力測驗) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Taiwan — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "國文·閱讀",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "數學",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "自然/社會探究",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "英文寫作",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with 國文·閱讀: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: 國文·閱讀: Reading & Structure; 數學: Algebra & Data; 自然/社會探究: Logic & Evidence; 英文寫作: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Taiwan exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "pk-ecat",
    "name": "ECAT",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "region": "Asia-Pacific",
    "shortCode": "ECAT",
    "scoring": "Practice preview — raw accuracy only (not an official ECAT score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Pakistan — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "English",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Physics & Chemistry",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with English: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: English: Reading & Structure; Mathematics: Algebra & Data; Physics & Chemistry: Logic & Evidence; Writing: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Pakistan exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "bd-uat",
    "name": "University Admission Test",
    "country": "Bangladesh",
    "flag": "🇧🇩",
    "region": "Asia-Pacific",
    "shortCode": "UAT",
    "scoring": "Practice preview — raw accuracy only (not an official University Admission Test score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Bangladesh — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "ভাষা ও পাঠ",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "গণিত",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "যুক্তি ও তথ্য",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "লেখন",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with ভাষা ও পাঠ: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: ভাষা ও পাঠ: Reading & Structure; গণিত: Algebra & Data; যুক্তি ও তথ্য: Logic & Evidence; লেখন: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Bangladesh exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "lk-gce-al",
    "name": "GCE Advanced Level",
    "country": "Sri Lanka",
    "flag": "🇱🇰",
    "region": "Asia-Pacific",
    "shortCode": "GCE-AL",
    "scoring": "Practice preview — raw accuracy only (not an official GCE Advanced Level score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Sri Lanka — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "භාෂාව සහ කියවීම",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "ගණිතය",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "තර්කය සහ දත්ත",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "ලිවීම",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with භාෂාව සහ කියවීම: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: භාෂාව සහ කියවීම: Reading & Structure; ගණිතය: Algebra & Data; තර්කය සහ දත්ත: Logic & Evidence; ලිවීම: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Sri Lanka exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "np-neb",
    "name": "NEB Grade 12 / University Entrance",
    "country": "Nepal",
    "flag": "🇳🇵",
    "region": "Asia-Pacific",
    "shortCode": "NEB",
    "scoring": "Practice preview — raw accuracy only (not an official NEB Grade 12 / University Entrance score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Nepal — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "भाषा र पठन",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "गणित",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "तर्क र डेटा",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "लेखन",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with भाषा र पठन: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: भाषा र पठन: Reading & Structure; गणित: Algebra & Data; तर्क र डेटा: Logic & Evidence; लेखन: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Nepal exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "au-atar",
    "name": "ATAR — Senior Secondary",
    "country": "Australia",
    "flag": "🇦🇺",
    "region": "Asia-Pacific",
    "shortCode": "ATAR",
    "scoring": "Practice preview — raw accuracy only (not an official ATAR — Senior Secondary score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Australia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Australia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "nz-ncea",
    "name": "NCEA Level 3 / University Entrance",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "region": "Asia-Pacific",
    "shortCode": "NCEA",
    "scoring": "Practice preview — raw accuracy only (not an official NCEA Level 3 / University Entrance score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in New Zealand — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the New Zealand exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ie-leaving-cert",
    "name": "Leaving Certificate",
    "country": "Ireland",
    "flag": "🇮🇪",
    "region": "Europe",
    "shortCode": "LEAVING-CERT",
    "scoring": "Practice preview — raw accuracy only (not an official Leaving Certificate score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Ireland — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Ireland exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "fr-bac",
    "name": "Baccalauréat",
    "country": "France",
    "flag": "🇫🇷",
    "region": "Europe",
    "shortCode": "BAC",
    "scoring": "Practice preview — raw accuracy only (not an official Baccalauréat score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in France — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Français & Lecture",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathématiques",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Spécialités & Données",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Dissertation",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Français & Lecture: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Français & Lecture: Reading & Structure; Mathématiques: Algebra & Data; Spécialités & Données: Logic & Evidence; Dissertation: Clear Writing.",
      "Confirm official dates, section structure, and rules with the France exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "es-ebau",
    "name": "EBAU / Selectividad",
    "country": "Spain",
    "flag": "🇪🇸",
    "region": "Europe",
    "shortCode": "EBAU",
    "scoring": "Practice preview — raw accuracy only (not an official EBAU / Selectividad score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Spain — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Spain exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "pt-exame-nacional",
    "name": "Exame Nacional",
    "country": "Portugal",
    "flag": "🇵🇹",
    "region": "Europe",
    "shortCode": "EXAME-NACIONAL",
    "scoring": "Practice preview — raw accuracy only (not an official Exame Nacional score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Portugal — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Língua e leitura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemática",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Raciocínio e dados",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redação",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Língua e leitura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Língua e leitura: Reading & Structure; Matemática: Algebra & Data; Raciocínio e dados: Logic & Evidence; Redação: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Portugal exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "it-maturita",
    "name": "Esame di Stato (Maturità)",
    "country": "Italy",
    "flag": "🇮🇹",
    "region": "Europe",
    "shortCode": "MATURITA",
    "scoring": "Practice preview — raw accuracy only (not an official Esame di Stato (Maturità) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Italy — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lingua e lettura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematica",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Ragionamento e dati",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Scrittura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lingua e lettura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lingua e lettura: Reading & Structure; Matematica: Algebra & Data; Ragionamento e dati: Logic & Evidence; Scrittura: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Italy exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "nl-vwo",
    "name": "Eindexamen (VWO)",
    "country": "Netherlands",
    "flag": "🇳🇱",
    "region": "Europe",
    "shortCode": "VWO",
    "scoring": "Practice preview — raw accuracy only (not an official Eindexamen (VWO) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Netherlands — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Taal en lezen",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Wiskunde",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redeneren en data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Schrijven",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Taal en lezen: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Taal en lezen: Reading & Structure; Wiskunde: Algebra & Data; Redeneren en data: Logic & Evidence; Schrijven: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Netherlands exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "be-cess",
    "name": "Secondary Certificate / University Entrance",
    "country": "Belgium",
    "flag": "🇧🇪",
    "region": "Europe",
    "shortCode": "CESS",
    "scoring": "Practice preview — raw accuracy only (not an official Secondary Certificate / University Entrance score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Belgium — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Langue et lecture",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathématiques",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Raisonnement et données",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Rédaction",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Langue et lecture: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Langue et lecture: Reading & Structure; Mathématiques: Algebra & Data; Raisonnement et données: Logic & Evidence; Rédaction: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Belgium exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ch-matura",
    "name": "Matura / Maturité",
    "country": "Switzerland",
    "flag": "🇨🇭",
    "region": "Europe",
    "shortCode": "MATURA",
    "scoring": "Practice preview — raw accuracy only (not an official Matura / Maturité score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Switzerland — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Sprache und Lesen",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Denken und Daten",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Schreiben",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Sprache und Lesen: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Sprache und Lesen: Reading & Structure; Mathematik: Algebra & Data; Denken und Daten: Logic & Evidence; Schreiben: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Switzerland exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "at-matura-at",
    "name": "Matura",
    "country": "Austria",
    "flag": "🇦🇹",
    "region": "Europe",
    "shortCode": "MATURA-AT",
    "scoring": "Practice preview — raw accuracy only (not an official Matura score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Austria — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Sprache und Lesen",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Denken und Daten",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Schreiben",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Sprache und Lesen: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Sprache und Lesen: Reading & Structure; Mathematik: Algebra & Data; Denken und Daten: Logic & Evidence; Schreiben: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Austria exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "se-hogskoleprovet",
    "name": "Högskoleprovet",
    "country": "Sweden",
    "flag": "🇸🇪",
    "region": "Europe",
    "shortCode": "HOGSKOLEPROVET",
    "scoring": "Practice preview — raw accuracy only (not an official Högskoleprovet score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Sweden — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Språk och läsning",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Resonemang och data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Skrivande",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Språk och läsning: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Språk och läsning: Reading & Structure; Matematik: Algebra & Data; Resonemang och data: Logic & Evidence; Skrivande: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Sweden exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "no-opptak",
    "name": "Opptak til høyere utdanning",
    "country": "Norway",
    "flag": "🇳🇴",
    "region": "Europe",
    "shortCode": "OPPTAK",
    "scoring": "Practice preview — raw accuracy only (not an official Opptak til høyere utdanning score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Norway — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Språk og lesing",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematikk",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Resonnement og data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Skriving",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Språk og lesing: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Språk og lesing: Reading & Structure; Matematikk: Algebra & Data; Resonnement og data: Logic & Evidence; Skriving: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Norway exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "dk-stx",
    "name": "Gymnasium — STX",
    "country": "Denmark",
    "flag": "🇩🇰",
    "region": "Europe",
    "shortCode": "STX",
    "scoring": "Practice preview — raw accuracy only (not an official Gymnasium — STX score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Denmark — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Sprog og læsning",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Ræsonnement og data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Skrivning",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Sprog og læsning: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Sprog og læsning: Reading & Structure; Matematik: Algebra & Data; Ræsonnement og data: Logic & Evidence; Skrivning: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Denmark exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "fi-ylioppilas",
    "name": "Ylioppilastutkinto",
    "country": "Finland",
    "flag": "🇫🇮",
    "region": "Europe",
    "shortCode": "YLIOPPILAS",
    "scoring": "Practice preview — raw accuracy only (not an official Ylioppilastutkinto score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Finland — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Kieli ja luetunymmärtäminen",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematiikka",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Päättely ja data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Kirjoittaminen",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Kieli ja luetunymmärtäminen: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Kieli ja luetunymmärtäminen: Reading & Structure; Matematiikka: Algebra & Data; Päättely ja data: Logic & Evidence; Kirjoittaminen: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Finland exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "pl-matura-pl",
    "name": "Matura",
    "country": "Poland",
    "flag": "🇵🇱",
    "region": "Europe",
    "shortCode": "MATURA-PL",
    "scoring": "Practice preview — raw accuracy only (not an official Matura score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Poland — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Język i czytanie",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematyka",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Rozumowanie i dane",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Pisanie",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Język i czytanie: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Język i czytanie: Reading & Structure; Matematyka: Algebra & Data; Rozumowanie i dane: Logic & Evidence; Pisanie: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Poland exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "cz-maturita-cz",
    "name": "Maturita",
    "country": "Czechia",
    "flag": "🇨🇿",
    "region": "Europe",
    "shortCode": "MATURITA-CZ",
    "scoring": "Practice preview — raw accuracy only (not an official Maturita score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Czechia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Jazyk a čtení",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematika",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Uvažování a data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Psaní",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Jazyk a čtení: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Jazyk a čtení: Reading & Structure; Matematika: Algebra & Data; Uvažování a data: Logic & Evidence; Psaní: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Czechia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "sk-maturita-sk",
    "name": "Maturita",
    "country": "Slovakia",
    "flag": "🇸🇰",
    "region": "Europe",
    "shortCode": "MATURITA-SK",
    "scoring": "Practice preview — raw accuracy only (not an official Maturita score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Slovakia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Jazyk a čítanie",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematika",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Uvažovanie a dáta",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Písanie",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Jazyk a čítanie: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Jazyk a čítanie: Reading & Structure; Matematika: Algebra & Data; Uvažovanie a dáta: Logic & Evidence; Písanie: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Slovakia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "hu-erettsegi",
    "name": "Érettségi",
    "country": "Hungary",
    "flag": "🇭🇺",
    "region": "Europe",
    "shortCode": "ERETTSEGI",
    "scoring": "Practice preview — raw accuracy only (not an official Érettségi score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Hungary — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Nyelv és olvasás",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematika",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Érvelés és adatok",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Írás",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Nyelv és olvasás: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Nyelv és olvasás: Reading & Structure; Matematika: Algebra & Data; Érvelés és adatok: Logic & Evidence; Írás: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Hungary exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ro-bacalaureat",
    "name": "Bacalaureat",
    "country": "Romania",
    "flag": "🇷🇴",
    "region": "Europe",
    "shortCode": "BACALAUREAT",
    "scoring": "Practice preview — raw accuracy only (not an official Bacalaureat score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Romania — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Limbă și lectură",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematică",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Raționament și date",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Scriere",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Limbă și lectură: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Limbă și lectură: Reading & Structure; Matematică: Algebra & Data; Raționament și date: Logic & Evidence; Scriere: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Romania exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "bg-dzi",
    "name": "ДЗИ (Matura)",
    "country": "Bulgaria",
    "flag": "🇧🇬",
    "region": "Europe",
    "shortCode": "DZI",
    "scoring": "Practice preview — raw accuracy only (not an official ДЗИ (Matura) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Bulgaria — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Език и четене",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математика",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Логика и данни",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Писане",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Език и четене: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Език и четене: Reading & Structure; Математика: Algebra & Data; Логика и данни: Logic & Evidence; Писане: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Bulgaria exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "gr-panhellenic",
    "name": "Πανελλαδικές (Panhellenic Exams)",
    "country": "Greece",
    "flag": "🇬🇷",
    "region": "Europe",
    "shortCode": "PANHELLENIC",
    "scoring": "Practice preview — raw accuracy only (not an official Πανελλαδικές (Panhellenic Exams) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Greece — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Γλώσσα και ανάγνωση",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Μαθηματικά",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Συλλογισμός και δεδομένα",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Γραφή",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Γλώσσα και ανάγνωση: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Γλώσσα και ανάγνωση: Reading & Structure; Μαθηματικά: Algebra & Data; Συλλογισμός και δεδομένα: Logic & Evidence; Γραφή: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Greece exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "tr-yks",
    "name": "YKS",
    "country": "Türkiye",
    "flag": "🇹🇷",
    "region": "Africa & Middle East",
    "shortCode": "YKS",
    "scoring": "Practice preview — raw accuracy only (not an official YKS score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Türkiye — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Türkçe & Okuma",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematik",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Fen ve Veri",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Yazma",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Türkçe & Okuma: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Türkçe & Okuma: Reading & Structure; Matematik: Algebra & Data; Fen ve Veri: Logic & Evidence; Yazma: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Türkiye exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ru-ege",
    "name": "ЕГЭ (USE)",
    "country": "Russia",
    "flag": "🇷🇺",
    "region": "Europe",
    "shortCode": "EGE",
    "scoring": "Practice preview — raw accuracy only (not an official ЕГЭ (USE) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Russia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Русский язык и чтение",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математика",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Предметы и данные",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Сочинение",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Русский язык и чтение: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Русский язык и чтение: Reading & Structure; Математика: Algebra & Data; Предметы и данные: Logic & Evidence; Сочинение: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Russia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ua-nmt",
    "name": "НМТ (NMT)",
    "country": "Ukraine",
    "flag": "🇺🇦",
    "region": "Europe",
    "shortCode": "NMT",
    "scoring": "Practice preview — raw accuracy only (not an official НМТ (NMT) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Ukraine — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Українська мова та читання",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математика",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Історія та природничі науки",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Письмо",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Українська мова та читання: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Українська мова та читання: Reading & Structure; Математика: Algebra & Data; Історія та природничі науки: Logic & Evidence; Письмо: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Ukraine exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ca-diploma",
    "name": "Provincial Diploma / University Admission",
    "country": "Canada",
    "flag": "🇨🇦",
    "region": "Americas",
    "shortCode": "DIPLOMA",
    "scoring": "Practice preview — raw accuracy only (not an official Provincial Diploma / University Admission score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Canada — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Canada exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "mx-exani-ii",
    "name": "EXANI-II",
    "country": "Mexico",
    "flag": "🇲🇽",
    "region": "Americas",
    "shortCode": "EXANI-II",
    "scoring": "Practice preview — raw accuracy only (not an official EXANI-II score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Mexico — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Mexico exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "br-enem",
    "name": "ENEM",
    "country": "Brazil",
    "flag": "🇧🇷",
    "region": "Americas",
    "shortCode": "ENEM",
    "scoring": "Practice preview — raw accuracy only (not an official ENEM score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Brazil — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Linguagens e Leitura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemática",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Ciências & Dados",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redação",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Linguagens e Leitura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Linguagens e Leitura: Reading & Structure; Matemática: Algebra & Data; Ciências & Dados: Logic & Evidence; Redação: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Brazil exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ar-ingreso",
    "name": "Ingreso Universitario",
    "country": "Argentina",
    "flag": "🇦🇷",
    "region": "Americas",
    "shortCode": "INGRESO",
    "scoring": "Practice preview — raw accuracy only (not an official Ingreso Universitario score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Argentina — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Argentina exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "cl-paes",
    "name": "PAES",
    "country": "Chile",
    "flag": "🇨🇱",
    "region": "Americas",
    "shortCode": "PAES",
    "scoring": "Practice preview — raw accuracy only (not an official PAES score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Chile — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Chile exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "co-saber-11",
    "name": "Saber 11 (ICFES)",
    "country": "Colombia",
    "flag": "🇨🇴",
    "region": "Americas",
    "shortCode": "SABER-11",
    "scoring": "Practice preview — raw accuracy only (not an official Saber 11 (ICFES) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Colombia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Colombia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "pe-admision",
    "name": "Examen de Admisión",
    "country": "Peru",
    "flag": "🇵🇪",
    "region": "Americas",
    "shortCode": "ADMISION",
    "scoring": "Practice preview — raw accuracy only (not an official Examen de Admisión score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Peru — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Peru exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "cr-ucr-admision",
    "name": "Examen de Admisión UCR",
    "country": "Costa Rica",
    "flag": "🇨🇷",
    "region": "Americas",
    "shortCode": "UCR-ADMISION",
    "scoring": "Practice preview — raw accuracy only (not an official Examen de Admisión UCR score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Costa Rica — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Costa Rica exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "do-prueba-nacional",
    "name": "Prueba Nacional",
    "country": "Dominican Republic",
    "flag": "🇩🇴",
    "region": "Americas",
    "shortCode": "PRUEBA-NACIONAL",
    "scoring": "Practice preview — raw accuracy only (not an official Prueba Nacional score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Dominican Republic — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Dominican Republic exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "uy-ingreso-udelar",
    "name": "Ingreso a la UdelaR",
    "country": "Uruguay",
    "flag": "🇺🇾",
    "region": "Americas",
    "shortCode": "INGRESO-UDELAR",
    "scoring": "Practice preview — raw accuracy only (not an official Ingreso a la UdelaR score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Uruguay — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Lengua y lectura",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matemáticas",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Razonamiento y datos",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Redacción",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Lengua y lectura: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Lengua y lectura: Reading & Structure; Matemáticas: Algebra & Data; Razonamiento y datos: Logic & Evidence; Redacción: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Uruguay exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ng-jamb",
    "name": "JAMB UTME",
    "country": "Nigeria",
    "flag": "🇳🇬",
    "region": "Africa & Middle East",
    "shortCode": "JAMB",
    "scoring": "Practice preview — raw accuracy only (not an official JAMB UTME score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Nigeria — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Nigeria exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ke-kcse",
    "name": "KCSE / KUCCPS",
    "country": "Kenya",
    "flag": "🇰🇪",
    "region": "Africa & Middle East",
    "shortCode": "KCSE",
    "scoring": "Practice preview — raw accuracy only (not an official KCSE / KUCCPS score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Kenya — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Kenya exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "za-nsc",
    "name": "National Senior Certificate (Matric)",
    "country": "South Africa",
    "flag": "🇿🇦",
    "region": "Africa & Middle East",
    "shortCode": "NSC",
    "scoring": "Practice preview — raw accuracy only (not an official National Senior Certificate (Matric) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in South Africa — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the South Africa exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "gh-wassce",
    "name": "WASSCE",
    "country": "Ghana",
    "flag": "🇬🇭",
    "region": "Africa & Middle East",
    "shortCode": "WASSCE",
    "scoring": "Practice preview — raw accuracy only (not an official WASSCE score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Ghana — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Reasoning & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing & Analysis",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Mathematics: Algebra & Data; Reasoning & Data: Logic & Evidence; Writing & Analysis: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Ghana exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "et-euee",
    "name": "University Entrance Examination",
    "country": "Ethiopia",
    "flag": "🇪🇹",
    "region": "Africa & Middle East",
    "shortCode": "EUEE",
    "scoring": "Practice preview — raw accuracy only (not an official University Entrance Examination score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Ethiopia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "ቋንቋና ንባብ",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "ሒሳብ",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "አመክንዮና መረጃ",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "ጽሕፈት",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with ቋንቋና ንባብ: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: ቋንቋና ንባብ: Reading & Structure; ሒሳብ: Algebra & Data; አመክንዮና መረጃ: Logic & Evidence; ጽሕፈት: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Ethiopia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "eg-thanaweya",
    "name": "Thanaweya Amma",
    "country": "Egypt",
    "flag": "🇪🇬",
    "region": "Africa & Middle East",
    "shortCode": "THANAWEYA",
    "scoring": "Practice preview — raw accuracy only (not an official Thanaweya Amma score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Egypt — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "اللغة والقراءة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الرياضيات",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "التفكير والبيانات",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الكتابة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with اللغة والقراءة: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: اللغة والقراءة: Reading & Structure; الرياضيات: Algebra & Data; التفكير والبيانات: Logic & Evidence; الكتابة: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Egypt exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ma-bac-ma",
    "name": "Baccalauréat",
    "country": "Morocco",
    "flag": "🇲🇦",
    "region": "Africa & Middle East",
    "shortCode": "BAC-MA",
    "scoring": "Practice preview — raw accuracy only (not an official Baccalauréat score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Morocco — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Langue et lecture",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mathématiques",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Raisonnement et données",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Rédaction",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Langue et lecture: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Langue et lecture: Reading & Structure; Mathématiques: Algebra & Data; Raisonnement et données: Logic & Evidence; Rédaction: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Morocco exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "tn-bac-tn",
    "name": "Baccalauréat Tunisien",
    "country": "Tunisia",
    "flag": "🇹🇳",
    "region": "Africa & Middle East",
    "shortCode": "BAC-TN",
    "scoring": "Practice preview — raw accuracy only (not an official Baccalauréat Tunisien score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Tunisia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "اللغة والقراءة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الرياضيات",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "التفكير والبيانات",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الكتابة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with اللغة والقراءة: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: اللغة والقراءة: Reading & Structure; الرياضيات: Algebra & Data; التفكير والبيانات: Logic & Evidence; الكتابة: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Tunisia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "dz-bac-dz",
    "name": "Baccalauréat",
    "country": "Algeria",
    "flag": "🇩🇿",
    "region": "Africa & Middle East",
    "shortCode": "BAC-DZ",
    "scoring": "Practice preview — raw accuracy only (not an official Baccalauréat score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Algeria — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "اللغة والقراءة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الرياضيات",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "التفكير والبيانات",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الكتابة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with اللغة والقراءة: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: اللغة والقراءة: Reading & Structure; الرياضيات: Algebra & Data; التفكير والبيانات: Logic & Evidence; الكتابة: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Algeria exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "sa-gat",
    "name": "Qudurat / Tahsili (GAT)",
    "country": "Saudi Arabia",
    "flag": "🇸🇦",
    "region": "Africa & Middle East",
    "shortCode": "GAT",
    "scoring": "Practice preview — raw accuracy only (not an official Qudurat / Tahsili (GAT) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Saudi Arabia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "اللغة والقراءة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الرياضيات",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "التفكير والبيانات",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الكتابة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with اللغة والقراءة: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: اللغة والقراءة: Reading & Structure; الرياضيات: Algebra & Data; التفكير والبيانات: Logic & Evidence; الكتابة: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Saudi Arabia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ae-emsat",
    "name": "EmSAT / University Entrance",
    "country": "United Arab Emirates",
    "flag": "🇦🇪",
    "region": "Africa & Middle East",
    "shortCode": "EMSAT",
    "scoring": "Practice preview — raw accuracy only (not an official EmSAT / University Entrance score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in United Arab Emirates — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "اللغة والقراءة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الرياضيات",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "التفكير والبيانات",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "الكتابة",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with اللغة والقراءة: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: اللغة والقراءة: Reading & Structure; الرياضيات: Algebra & Data; التفكير والبيانات: Logic & Evidence; الكتابة: Clear Writing.",
      "Confirm official dates, section structure, and rules with the United Arab Emirates exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "ir-konkur",
    "name": "Konkur (کنکور)",
    "country": "Iran",
    "flag": "🇮🇷",
    "region": "Africa & Middle East",
    "shortCode": "KONKUR",
    "scoring": "Practice preview — raw accuracy only (not an official Konkur (کنکور) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Iran — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "زبان و درک مطلب",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "ریاضی",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "استدلال و داده",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "نگارش",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with زبان و درک مطلب: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: زبان و درک مطلب: Reading & Structure; ریاضی: Algebra & Data; استدلال و داده: Logic & Evidence; نگارش: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Iran exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "kz-unt",
    "name": "ҰБТ (UNT)",
    "country": "Kazakhstan",
    "flag": "🇰🇿",
    "region": "Europe",
    "shortCode": "UNT",
    "scoring": "Practice preview — raw accuracy only (not an official ҰБТ (UNT) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Kazakhstan — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Тіл және оқу",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математика",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Логика және деректер",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Жазу",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Тіл және оқу: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Тіл және оқу: Reading & Structure; Математика: Algebra & Data; Логика және деректер: Logic & Evidence; Жазу: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Kazakhstan exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "uz-dtm",
    "name": "DTM University Entrance Test",
    "country": "Uzbekistan",
    "flag": "🇺🇿",
    "region": "Europe",
    "shortCode": "DTM",
    "scoring": "Practice preview — raw accuracy only (not an official DTM University Entrance Test score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Uzbekistan — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Til va o‘qish",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Matematika",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Mantiq va ma’lumotlar",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Yozish",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Til va o‘qish: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Til va o‘qish: Reading & Structure; Matematika: Algebra & Data; Mantiq va ma’lumotlar: Logic & Evidence; Yozish: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Uzbekistan exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "mn-eesh",
    "name": "ЭЕШ (University Entrance Exam)",
    "country": "Mongolia",
    "flag": "🇲🇳",
    "region": "Europe",
    "shortCode": "EESH",
    "scoring": "Practice preview — raw accuracy only (not an official ЭЕШ (University Entrance Exam) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Mongolia — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Хэл ба уншлага",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математик",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Сэтгэн бодох ба өгөгдөл",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Бичих",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Хэл ба уншлага: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Хэл ба уншлага: Reading & Structure; Математик: Algebra & Data; Сэтгэн бодох ба өгөгдөл: Logic & Evidence; Бичих: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Mongolia exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "kg-ort",
    "name": "ОРТ (ORT)",
    "country": "Kyrgyzstan",
    "flag": "🇰🇬",
    "region": "Europe",
    "shortCode": "ORT",
    "scoring": "Practice preview — raw accuracy only (not an official ОРТ (ORT) score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in Kyrgyzstan — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Тил жана окуу",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Математика",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Логика жана маалымат",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Жазуу",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Тил жана окуу: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Тил жана окуу: Reading & Structure; Математика: Algebra & Data; Логика жана маалымат: Logic & Evidence; Жазуу: Clear Writing.",
      "Confirm official dates, section structure, and rules with the Kyrgyzstan exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  },
  {
    "id": "in-cuet",
    "name": "CUET-UG",
    "country": "India",
    "flag": "🇮🇳",
    "region": "Asia-Pacific",
    "shortCode": "CUET-UG",
    "scoring": "Practice preview — raw accuracy only (not an official CUET-UG score scale)",
    "duration": "65 min (4 self-study blocks)",
    "difficulty": 3,
    "acceptance": "University entrance in India — verify official admission rules with the exam board.",
    "sections": [
      {
        "name": "Language & Reading",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Domain Mathematics",
        "details": "2 practice questions · 20 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "General Test & Data",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      },
      {
        "name": "Writing",
        "details": "2 practice questions · 15 min as a self-study timing reference. Original COLLAGE preview items; verify the official format with the exam board."
      }
    ],
    "scoringMechanics": "8 practice questions across 4 blocks. Practice preview only: no official score scale is claimed and no negative marking is applied.",
    "strategyPlaybook": [
      "Open with Language & Reading: 2 practice questions in 15 minutes as a training reference.",
      "Pace roughly 488 seconds per question across 8 items; section timers here are self-study guidance, not official rules.",
      "Cover the blueprint units: Language & Reading: Reading & Structure; Domain Mathematics: Algebra & Data; General Test & Data: Logic & Evidence; Writing: Clear Writing.",
      "Confirm official dates, section structure, and rules with the India exam board; COLLAGE preview content is original practice material only."
    ],
    "recommendedLessons": [
      "critical-reading",
      "algebra-functions",
      "formal-logic",
      "academic-essay"
    ]
  }
];
