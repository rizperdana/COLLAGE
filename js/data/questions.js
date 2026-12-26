// Merged COLLAGE data — questions
// Schema: docs/CONTENT_SCHEMA.json. Original practice content; verify official exam rules with each exam board.

export const QUESTIONS = [
  {
    "id": "q-sat-01",
    "exam": "SAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 75,
    "stem": "In the xy-plane, the line y = kx - 4 intersects the parabola y = x² - 2x + 5 at exactly one point. If k > 0, what is the value of k?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Set the two equations equal to find intersection points: x² - 2x + 5 = kx - 4.",
      "Rearrange into standard quadratic form: x² - (2 + k)x + 9 = 0.",
      "Exactly one intersection means the discriminant Δ = 0: [-(2 + k)]² - 4(1)(9) = 0.",
      "Solve: (2 + k)² = 36 → 2 + k = ±6. Since k > 0, 2 + k = 6 → k = 4."
    ],
    "distractorAnalysis": "Choosing 6 forgets to subtract 2 from 2 + k; choosing 8 comes from mistakenly setting b = k - 2 instead of -(2 + k).",
    "keyTakeaway": "Tangent / 'exactly one intersection' between line and parabola always translates to setting Δ = b² - 4ac = 0."
  },
  {
    "id": "q-sat-02",
    "exam": "SAT",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 70,
    "passage": "Biologists long attributed the synchronized flashing of Southeast Asian fireflies solely to a passive response to dusk luminosity. However, recent field experiments using programmable LED lures revealed that individual males dynamically shorten or lengthen their flash intervals by up to 40 milliseconds to match nearby rhythmic pulses, even under constant artificial twilight.",
    "stem": "Which choice best describes the main purpose of the text?",
    "options": [
      "To argue that artificial lighting threatens Southeast Asian firefly populations",
      "To present experimental evidence that refines an earlier explanation of firefly synchronization",
      "To prove that dusk luminosity plays zero role in any insect behavior",
      "To compare synchronization rates between fireflies and other bioluminescent species"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Spot the structural pivot: 'Biologists long attributed... solely to passive response' → 'However, recent field experiments... revealed active dynamic adjustment'.",
      "Notice the text contrasts an older simplified hypothesis with new experimental findings.",
      "Choice B accurately captures this 'old view refined by experimental evidence' structure without overclaiming."
    ],
    "distractorAnalysis": "Choice A introduces an unmentioned conservation threat; Choice C uses the extreme trap word 'zero role in any insect'.",
    "keyTakeaway": "Follow the 'long attributed ... However' pivot to locate an academic passage's primary purpose."
  },
  {
    "id": "q-utbk-01",
    "exam": "UTBK",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 65,
    "stem": "Premise 1: Every applicant who passes the portfolio review is invited to the campus interview.\nPremise 2: No candidate invited to the campus interview submits an incomplete transcript.\nPremise 3: Rina submitted an incomplete transcript.\n\nWhich conclusion is logically guaranteed?",
    "options": [
      "Rina passed the portfolio review",
      "Rina did not pass the portfolio review",
      "Some applicants with incomplete transcripts pass the portfolio review",
      "Rina was invited to the interview but disqualified later"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Translate to arrows: PortfolioPass (P) → Interview (I). Interview (I) → CompleteTranscript (C).",
      "Chain premises: P → I → C.",
      "Take the contrapositive: ~C → ~I → ~P.",
      "Since Rina has ~C (incomplete transcript), Modus Ponens guarantees ~P: Rina did NOT pass the portfolio review."
    ],
    "distractorAnalysis": "Choice D contradicts Premise 2 directly—the rule forbids anyone with an incomplete transcript from being invited in the first place.",
    "keyTakeaway": "Chain implications (P → I → C) and apply the contrapositive (~C → ~P) for airtight UTBK-SNBT Penalaran Umum deductions."
  },
  {
    "id": "q-utbk-02",
    "exam": "UTBK",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Is the integer n divisible by 6?\nStatement (1): n is divisible by 3.\nStatement (2): n² is an even integer.\n\nWhich option correctly determines sufficiency (UTBK Pengetahuan Kuantitatif format)?",
    "options": [
      "Statement (1) ALONE is sufficient, but (2) alone is not",
      "Statement (2) ALONE is sufficient, but (1) alone is not",
      "BOTH statements TOGETHER are sufficient, but NEITHER alone is sufficient",
      "Statements (1) and (2) together are NOT sufficient"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Recall: an integer n is divisible by 6 if and only if n is divisible by BOTH 2 and 3.",
      "Test Statement (1) alone: n = 3 (not div by 6) vs n = 6 (div by 6) → Insufficient.",
      "Test Statement (2) alone: since n is an integer and n² is even, n must be even (odd² is always odd). Test n = 2 (no) vs n = 6 (yes) → Insufficient.",
      "Combine (1) and (2): n is a multiple of 3 AND n is even (multiple of 2) → n MUST be divisible by 6. Sufficient together!"
    ],
    "distractorAnalysis": "Students sometimes doubt Statement (2) thinking n could be √2, forgetting the stem explicitly specifies 'integer n'.",
    "keyTakeaway": "In Data Sufficiency, always lock in domain constraints ('integer', 'positive') before testing counterexamples."
  },
  {
    "id": "q-jee-01",
    "exam": "JEE",
    "subject": "Physics",
    "difficulty": "Advanced",
    "timeTargetSec": 100,
    "stem": "A solid block of mass m slides down a frictionless track from vertical height H = 4.5 m and enters a rough flat section where the coefficient of kinetic friction is μ = 0.30. Taking g = 10 m/s², what distance does the block slide along the flat section before stopping?",
    "options": [
      "9.0 m",
      "13.5 m",
      "15.0 m",
      "22.5 m"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Use the Work-Energy Theorem from release (v = 0) to complete stop (v = 0): ΔK = 0.",
      "Work by gravity + Work by friction = 0 → mgH - (μmg)·d = 0.",
      "Cancel mg from both sides: d = H / μ.",
      "Plug values: d = 4.5 / 0.30 = 15.0 m."
    ],
    "distractorAnalysis": "Notice mass m and even g cancel out completely! Choosing 13.5 m comes from multiplying 4.5 × 3 instead of dividing 4.5 / 0.3.",
    "keyTakeaway": "Whenever an object starts at rest and ends at rest, total gravity work equals total friction dissipation: mgH = μmgd → d = H/μ."
  },
  {
    "id": "q-jee-02",
    "exam": "JEE",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 110,
    "stem": "Evaluate the limit:  lim (x → 0) [ (e^(3x) - 1 - 3x) / x² ]",
    "options": [
      "3/2",
      "3",
      "9/2",
      "9"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Check form as x → 0: (1 - 1 - 0)/0 = 0/0 (indeterminate).",
      "Method 1 (Taylor Series — fastest): e^(3x) = 1 + 3x + (3x)²/2! + ... = 1 + 3x + (9/2)x² + O(x³).",
      "Subtract (1 + 3x) and divide by x²: [(9/2)x² + O(x³)] / x² → 9/2.",
      "Method 2 (L'Hôpital twice): (3e^(3x) - 3)/(2x) → (9e^(3x))/2 → 9/2."
    ],
    "distractorAnalysis": "Choosing 3/2 forgets to square the inner constant 3 when expanding (3x)²/2!.",
    "keyTakeaway": "Memorizing 3-term Taylor expansions for e^u, sin u, cos u, and ln(1+u) crushes JEE/Gaokao/IB limits in 15 seconds."
  },
  {
    "id": "q-ib-01",
    "exam": "IB",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 85,
    "stem": "Events A and B are independent with P(A) = 0.4 and P(A ∪ B) = 0.7. What is the value of P(B)?",
    "options": [
      "0.30",
      "0.42",
      "0.50",
      "0.58"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Use the inclusion-exclusion formula: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).",
      "Because A and B are independent, substitute P(A ∩ B) = P(A)·P(B).",
      "0.7 = 0.4 + P(B) - 0.4·P(B) → 0.3 = 0.6·P(B).",
      "Divide: P(B) = 0.3 / 0.6 = 0.50."
    ],
    "distractorAnalysis": "Choosing 0.30 falsely assumes A and B are mutually exclusive (P(A ∩ B) = 0) instead of independent.",
    "keyTakeaway": "Independent ≠ Mutually Exclusive! Always substitute P(A ∩ B) = P(A)·P(B) when independence is stated."
  },
  {
    "id": "q-gaokao-01",
    "exam": "Gaokao",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 100,
    "stem": "For positive real numbers a and b satisfying a + 2b = 1, what is the minimum possible value of (1/a) + (2/b)?",
    "options": [
      "6",
      "8",
      "9",
      "12"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Multiply the target expression by 1 = (a + 2b) (classic 'Multiply by 1' AM-GM trick).",
      "(1/a + 2/b)(a + 2b) = 1 + (2b/a) + (2a/b) + 4 = 5 + 2(b/a + a/b).",
      "Apply AM-GM inequality: b/a + a/b ≥ 2√[(b/a)(a/b)] = 2.",
      "Thus minimum = 5 + 2(2) = 9, achieved when a = b = 1/3."
    ],
    "distractorAnalysis": "Testing a = 1/2, b = 1/4 gives 2 + 8 = 10, which is NOT the true minimum—AM-GM reveals equality occurs at a = b = 1/3.",
    "keyTakeaway": "Whenever given a linear sum = 1 and asked to minimize a sum of reciprocals, multiply by the sum and apply AM-GM (or Cauchy-Schwarz)."
  },
  {
    "id": "q-ucat-01",
    "exam": "A-Level / UCAT",
    "subject": "Data",
    "difficulty": "Standard",
    "timeTargetSec": 55,
    "passage": "Clinic Diagnostics Audit:\n• 1,000 patients screened for Virus X.\n• Actual prevalence = 10% (100 infected, 900 healthy).\n• Test sensitivity (true positive rate) = 90%.\n• Test false-positive rate among healthy patients = 10%.",
    "stem": "If a randomly chosen patient from this audit tests POSITIVE, what is the probability that they actually have Virus X?",
    "options": [
      "10%",
      "50%",
      "81%",
      "90%"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Build a concrete 2×2 count table from 1,000 patients.",
      "Infected = 100 → 90% test positive = 90 True Positives.",
      "Healthy = 900 → 10% test positive = 90 False Positives.",
      "Total positive tests = 90 + 90 = 180. Thus P(Infected | Positive) = 90 / 180 = 50%."
    ],
    "distractorAnalysis": "90% is the classic base-rate fallacy—confusing P(Positive | Infected) with P(Infected | Positive).",
    "keyTakeaway": "Always convert medical/Bayes percentages into raw counts out of 1,000 to avoid base-rate traps."
  },
  {
    "id": "q-testas-01",
    "exam": "Abitur / TestAS",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Identify the next number in the sequence (TestAS Numerical Series style):\n3,  7,  16,  35,  74,  ?",
    "options": [
      "148",
      "151",
      "153",
      "157"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Test doubling plus an incrementing offset from each term to the next:",
      "3 × 2 + 1 = 7",
      "7 × 2 + 2 = 16",
      "16 × 2 + 3 = 35",
      "35 × 2 + 4 = 74",
      "Next step: 74 × 2 + 5 = 148 + 5 = 153."
    ],
    "distractorAnalysis": "148 is simply 74 × 2 without the +5 offset; 151 incorrectly repeats +3 instead of incrementing to +5.",
    "keyTakeaway": "When terms roughly double each step, test aₙ₊₁ = 2aₙ + offset before computing higher-order differences."
  },
  {
    "id": "q-ielts-01",
    "exam": "IELTS / TOEFL",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 60,
    "passage": "Excerpt: 'In 2018, Reykjavik expanded its geothermal district heating network to cover 99% of municipal buildings, cutting municipal heating emissions to near zero. While Oslo has also invested heavily in district heating, much of its thermal output relies on waste-to-energy incineration rather than geothermal reservoirs.'",
    "stem": "According to the excerpt, is the statement 'Oslo generates more total gigawatt-hours of district heating than Reykjavik' TRUE, FALSE, or NOT GIVEN?",
    "options": [
      "TRUE — Oslo is a larger capital city",
      "FALSE — Reykjavik covers 99% of buildings",
      "NOT GIVEN — total gigawatt-hour output is never compared",
      "TRUE — waste-to-energy produces more heat than geothermal"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Check what the passage compares: energy SOURCE (geothermal vs waste-to-energy) and Reykjavik's coverage percentage (99%).",
      "Does the text mention total gigawatt-hours or compare total volume between Oslo and Reykjavik? No.",
      "Therefore, the statement is strictly NOT GIVEN."
    ],
    "distractorAnalysis": "Never import real-world city population facts ('Oslo is larger') to mark an IELTS statement TRUE!",
    "keyTakeaway": "TRUE requires text confirmation; FALSE requires direct contradiction; missing comparisons are always NOT GIVEN."
  },
  {
    "id": "q-suneung-01",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 110,
    "stem": "Let f(x) = x³ - 3kx² + 12x + 5. For what range of real values of k is f(x) strictly increasing on the entire real line (-∞, ∞)?",
    "options": [
      "-2 ≤ k ≤ 2",
      "-4 ≤ k ≤ 4",
      "k ≥ 2",
      "-1 ≤ k ≤ 1"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "A differentiable cubic is strictly increasing on ℝ iff f'(x) ≥ 0 for all x (with only isolated zero points).",
      "Differentiate: f'(x) = 3x² - 6kx + 12 = 3(x² - 2kx + 4).",
      "An upward parabola x² - 2kx + 4 stays ≥ 0 everywhere iff its discriminant Δ ≤ 0.",
      "Compute Δ = (-2k)² - 4(1)(4) = 4k² - 16 ≤ 0 → k² ≤ 4 → -2 ≤ k ≤ 2."
    ],
    "distractorAnalysis": "Choosing -4 ≤ k ≤ 4 comes from forgetting the factor of 4 in Δ = 4k² - 16; choosing k ≥ 2 ignores negative k values.",
    "keyTakeaway": "Cubic monotonicity on ℝ reduces cleanly to demanding f'(x) has discriminant Δ ≤ 0."
  },
  {
    "id": "q-sat-03",
    "exam": "SAT",
    "subject": "Data",
    "difficulty": "Foundation",
    "timeTargetSec": 60,
    "stem": "Dataset A is {10, 12, 14, 16, 18}. Dataset B is formed by adding 50 to every value in Dataset A, giving {60, 62, 64, 66, 68}. How do the Mean and Standard Deviation of Dataset B compare to Dataset A?",
    "options": [
      "Both Mean and Standard Deviation increase by 50",
      "Mean increases by 50; Standard Deviation stays unchanged",
      "Mean stays unchanged; Standard Deviation increases by 50",
      "Mean increases by 50; Standard Deviation increases by √50"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Adding a constant (+50) shifts every data point rigidly to the right by 50 units.",
      "Therefore, the center (Mean & Median) shifts up by +50 (from 14 to 64).",
      "However, the distances between points and the mean remain identical (-4, -2, 0, +2, +4), so Standard Deviation is completely unchanged!"
    ],
    "distractorAnalysis": "Multiplying every value by k scales SD by |k|, whereas adding a constant c never changes spread (SD, Range, IQR).",
    "keyTakeaway": "Shift (+c) changes center only; Scale (×k) changes both center and spread."
  },
  {
    "id": "q-eju-01",
    "exam": "EJU",
    "subject": "Physics",
    "difficulty": "Standard",
    "timeTargetSec": 80,
    "stem": "A 3 kg cart moving right at 4 m/s collides head-on and sticks together with a stationary 1 kg cart on a frictionless rail. How much kinetic energy is lost (converted to heat/sound) during this perfectly inelastic collision?",
    "options": [
      "0 J",
      "6 J",
      "12 J",
      "18 J"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Use Momentum Conservation to find final shared velocity v: (3)(4) + (1)(0) = (3 + 1)v → 12 = 4v → v = 3 m/s.",
      "Initial Kinetic Energy: K_i = ½(3)(4²) = 24 J.",
      "Final Kinetic Energy: K_f = ½(4)(3²) = 18 J.",
      "Energy lost = K_i - K_f = 24 - 18 = 6 J."
    ],
    "distractorAnalysis": "Choosing 18 J reports the remaining kinetic energy instead of the energy LOST—always re-read the exact target word!",
    "keyTakeaway": "In sticking (perfectly inelastic) collisions, momentum is conserved, but kinetic energy ALWAYS decreases."
  },
  {
    "id": "q-utbk-03",
    "exam": "UTBK",
    "subject": "Data",
    "difficulty": "Standard",
    "timeTargetSec": 70,
    "stem": "An online store increases the price of a study tablet by 25%, then offers a flash-sale discount of 20% off the new price. What is the final price as a percentage of the original price?",
    "options": [
      "95%",
      "100%",
      "105%",
      "104%"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Set original price = 100.",
      "After +25% markup: 100 × 1.25 = 125.",
      "After -20% discount: 125 × 0.80 = 100.",
      "Final price equals 100% of the original price."
    ],
    "distractorAnalysis": "105% falls for the linear addition illusion (+25% - 20% = +5%).",
    "keyTakeaway": "Chain percentage changes multiplicatively: (1 + r₁)(1 + r₂)."
  },
  {
    "id": "q-jee-03",
    "exam": "JEE",
    "subject": "Chemistry",
    "difficulty": "Standard",
    "timeTargetSec": 70,
    "stem": "For a first-order chemical reaction, 75% of the initial reactant is consumed in 40 minutes. What is the half-life (t₁/₂) of this reaction?",
    "options": [
      "10 minutes",
      "15 minutes",
      "20 minutes",
      "30 minutes"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "75% consumed means 25% (= 1/4 = (1/2)²) of the reactant remains.",
      "For a first-order reaction, half-life is constant regardless of concentration.",
      "Reaching 1/4 remaining takes exactly TWO half-lives: 100% → 50% → 25%.",
      "Therefore, 2 × t₁/₂ = 40 min → t₁/₂ = 20 minutes."
    ],
    "distractorAnalysis": "30 minutes mistakenly assumes a zero-order linear decay rate.",
    "keyTakeaway": "First-order shortcut: 75% completion = 2 half-lives; 87.5% = 3 half-lives; 93.75% = 4 half-lives."
  },
  {
    "id": "q-ib-02",
    "exam": "IB",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 80,
    "stem": "An arithmetic sequence has 5th term u₅ = 19 and 12th term u₁₂ = 47. What is the sum of the first 10 terms (S₁₀)?",
    "options": [
      "190",
      "210",
      "230",
      "250"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Find common difference d: u₁₂ - u₅ = 7d → 47 - 19 = 28 → d = 4.",
      "Find first term u₁: u₁ = u₅ - 4d = 19 - 16 = 3.",
      "Find 10th term u₁₀ = u₁ + 9d = 3 + 36 = 39.",
      "Sum S₁₀ = (n/2)(u₁ + u₁₀) = (10/2)(3 + 39) = 5 × 42 = 210."
    ],
    "distractorAnalysis": "Computing S₁₀ = 10 × (3 + 39) = 420 forgets the division by 2 in the average-term formula.",
    "keyTakeaway": "Always use u_m - u_n = (m - n)d to jump straight to the common difference without writing simultaneous equations."
  },
  {
    "id": "q-global-01",
    "exam": "SAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 75,
    "stem": "How many distinct 4-letter codes can be formed from the letters {A, B, C, D, E, F} without repetition if the code must start with a vowel (A or E)?",
    "options": [
      "60",
      "120",
      "180",
      "240"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Fill the most restricted slot FIRST: Slot 1 (must be A or E) has 2 choices.",
      "After placing 1 vowel, 5 distinct letters remain for Slot 2 → 5 choices.",
      "Slot 3 has 4 remaining choices; Slot 4 has 3 remaining choices.",
      "Multiply via fundamental counting principle: 2 × 5 × 4 × 3 = 120."
    ],
    "distractorAnalysis": "240 forgets to reduce the pool from 6 to 5 after choosing the first vowel (computing 2 × 6 × 5 × 4 / 2).",
    "keyTakeaway": "In slot-filling combinatorics, ALWAYS lock in the most constrained position first."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-induktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Urutan pola 5, 10, 15, 20. Berapa pola ke-6?",
    "options": [
      "25",
      "35",
      "30",
      "40"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: pola ke-n = 5 × n.",
      "Langkah 2: pola ke-6 = 5 × 6 = 30."
    ],
    "distractorAnalysis": "Menjumlah elemen pola lalu menambahkan 5.",
    "keyTakeaway": "Pola ke-6 adalah 30."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-induktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Pola 1, 1, 2, 3, 5, 8, 13, 21, 34, ... Berapa pola ke-10?",
    "options": [
      "144",
      "89",
      "56",
      "55"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: pola: pola ke-n = pola ke-(n−1) + pola ke-(n−2).",
      "Langkah 2: nilai pola ke-10 = 55."
    ],
    "distractorAnalysis": "Mengira pola ke-10 dari jumlah semua angka sebelumnya.",
    "keyTakeaway": "Pola ke-10 adalah 55."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-induktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Pola bilangan kuadrat: 1, 4, 9, 16, 25, ... Berapa pola ke-5?",
    "options": [
      "24",
      "36",
      "16",
      "25"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: pola ke-n = n × n.",
      "Langkah 2: pola ke-5 = 5 × 5 = 25."
    ],
    "distractorAnalysis": "Menggunakan pola terakhir sebagai jawaban.",
    "keyTakeaway": "Pola ke-5 adalah 25."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-deduktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika H maka B. H. Kesimpulan apa yang sah?",
    "options": [
      "B atau H",
      "B",
      "Tidak ada kesimpulan",
      "H"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: modus ponens: dari H dan H → B dapat disimpulkan B.",
      "Langkah 2: kesimpulan sah adalah B."
    ],
    "distractorAnalysis": "Mengingat modus tidak berbalik.",
    "keyTakeaway": "Kesimpulan sah: B."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-deduktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika lulus matematika maka lulus fisika. Siswa Rara lulus matematika. Kesimpulan apa?",
    "options": [
      "Siswa Rara lulus fisika.",
      "Tidak ada kesimpulan.",
      "Siswa Rara tidak lulus fisika.",
      "Semua siswa lulus fisika."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: modus ponens: dari H dan H → B dapat disimpulkan B.",
      "Langkah 2: kesimpulan sah: Rara lulus fisika."
    ],
    "distractorAnalysis": "Mengambil konverse modus.",
    "keyTakeaway": "Siswa Rara lulus fisika."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-deduktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Premis: Jika A maka B. Jika B maka C. A. Kesimpulan yang sah?",
    "options": [
      "A dan B",
      "Tidak ada kesimpulan",
      "B",
      "C"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: dari A dan A → B dapat disimpulkan B.",
      "Langkah 2: dari B dan B → C dapat disimpulkan C."
    ],
    "distractorAnalysis": "Hanya menyelesaikan satu langkah modus.",
    "keyTakeaway": "Kesimpulan sah: C."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-kuantitatif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hasil 12 + 8 + 5 = ?",
    "options": [
      "27",
      "23",
      "30",
      "25"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: 12 + 8 = 20.",
      "Langkah 2: 20 + 5 = 25."
    ],
    "distractorAnalysis": "Mengurangi selisih atau menggunakan perkalian.",
    "keyTakeaway": "Hasil 25."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-kuantitatif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Ditetapkan x + 3 = 10 dan x − 2 = 5. Nilai x?",
    "options": [
      "6",
      "7",
      "5",
      "8"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: dari x + 3 = 10, x = 7.",
      "Langkah 2: dari x − 2 = 5, x = 7."
    ],
    "distractorAnalysis": "Mengambil x dari salah satu persamaan tanpa memeriksa kesetaraan.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pu-kuantitatif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Persamaan x² = 25. Jika x > 0, maka x = ?",
    "options": [
      "5",
      "1",
      "0",
      "25"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: ambil akar kuadrat: x = 5 atau x = −5.",
      "Langkah 2: syarat x > 0 memilih x = 5."
    ],
    "distractorAnalysis": "Lupa syarat posif sehingga memilih dua nilai.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-makna-01",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Konotasi 'kecerdasan' dalam kalimat 'Anak-anak yang cerdas menyelesaikan soal dengan cepat.' adalah ?",
    "options": [
      "kesempatan untuk menyelesaikan soal dengan cepat",
      "keadaan yang serba salah",
      "keahlian menyimpan angka",
      "kemampuan untuk memahami dan memecahkan masalah"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: konotasi menunjukkan fungsi kata dalam kalimat.",
      "Langkah 2: makna yang cocok adalah kemampuan untuk memahami dan memecahkan masalah."
    ],
    "distractorAnalysis": "Mengambil sinonim dari kata yang berdekatan.",
    "keyTakeaway": "Kata 'kecerdasan' berarti kemampuan untuk memahami dan memecahkan masalah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-makna-03",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Konotasi 'kecewa' dalam kalimat 'Raka merasa kecewa karena tidak bisa ikut lomba.' adalah ?",
    "options": [
      "kebimbangan",
      "perasaan tidak puas hati",
      "kebanggaan",
      "sukacita"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: konotasi 'kecewa' menyatakan perasaan.",
      "Langkah 2: makna yang cocok adalah perasaan tidak puas hati."
    ],
    "distractorAnalysis": "Mengambil makna sebagai kebimbangan.",
    "keyTakeaway": "Raka merasa kecewa karena perasaan tidak puas hati."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-makna-04",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Konotasi 'bangga' dalam kalimat 'Maya sangat bangga dengan prestasi kakaknya.' adalah ?",
    "options": [
      "perasaan tidak puas hati",
      "ketidakpercayaan",
      "kesedihan",
      "perasaan kepuasan karena mencapai sesuatu"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: konotasi 'bangga' menyatakan perasaan.",
      "Langkah 2: makna yang cocok adalah perasaan kepuasan karena mencapai sesuatu."
    ],
    "distractorAnalysis": "Mengambil makna sebagai keberanian.",
    "keyTakeaway": "Maya sangat bangga karena perasaan kepuasan karena mencapai prestasi kakaknya."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-hubungan-01",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Dua pernyataan: 'Petugas memeriksa tiket.' 'Penumpang masuk ke kereta.' Kedua pernyataan berurutan.",
    "options": [
      "identik",
      "bertentangan",
      "berurutan",
      "salah"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: pernyataan pertama terjadi sebelum pernyataan kedua.",
      "Langkah 2: kedua pernyataan berurutan."
    ],
    "distractorAnalysis": "Mengingat urutan berlawanan.",
    "keyTakeaway": "Kedua pernyataan berurutan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-hubungan-03",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dua pernyataan: 'Kucing itu kecil.' 'Kucing itu nakal.' Kedua pernyataan saling mendukung.",
    "options": [
      "saling identik",
      "saling bertentangan",
      "salah",
      "saling mendukung"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: kata sifat dan sifat menggambarkan objek yang sama.",
      "Langkah 2: kedua pernyataan saling mendukung."
    ],
    "distractorAnalysis": "Mengingat pernyataan saling bertentangan.",
    "keyTakeaway": "Kedua pernyataan saling mendukung."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-hubungan-04",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dua pernyataan: 'Saya suka membaca.' 'Saya membaca banyak buku.' Kedua pernyataan berhubungan.",
    "options": [
      "saling bertentangan",
      "saling identik",
      "berhubungan",
      "tidak ada kaitan"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: kedua pernyataan terkait kegiatan membaca.",
      "Langkah 2: kedua pernyataan berhubungan."
    ],
    "distractorAnalysis": "Mengingat pernyataan saling bertentangan.",
    "keyTakeaway": "Kedua pernyataan berhubungan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-simpulan-01",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Dari teks 'Nadia memahami konsep dasar, kemudian menerapkan konsep dasar pada soal.' Kesimpulan yang sah adalah ?",
    "options": [
      "Nadia hanya menerapkan konsep dasar",
      "Nadia memahami dan menerapkan konsep dasar",
      "Tidak ada kesimpulan",
      "Konsep dasar salah"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: kata 'kemudian' menunjukkan urutan.",
      "Langkah 2: teks mengarahkan pada memahami lalu menerapkan konsep dasar."
    ],
    "distractorAnalysis": "Hanya mempertimbangkan satu langkah urutan.",
    "keyTakeaway": "Nadia memahami dan menerapkan konsep dasar."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-simpulan-03",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dari teks 'Keduanya setuju dengan argumen kedua.' Kesimpulan yang sah adalah ?",
    "options": [
      "Keduanya menolak argumen kedua",
      "Keduanya setuju dengan argumen kedua",
      "Keduanya berbeda pendapat",
      "Tidak ada kesimpulan"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: teks menyatakan kesepakatan.",
      "Langkah 2: kesimpulan sah adalah kesetujuan dengan argumen kedua."
    ],
    "distractorAnalysis": "Mengambil konverse kesimpatan.",
    "keyTakeaway": "Keduanya setuju dengan argumen kedua."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-ppu-simpulan-04",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dari teks 'Rani menjelaskan cara menyelesaikan soal matematika.' Kesimpulan yang sah adalah ?",
    "options": [
      "Rani menyelesaikan soal sendiri",
      "Rani hanya membaca soal",
      "Rani menjelaskan cara menyelesaikan soal matematika",
      "Rani tidak mengetahui cara menyelesaikan soal"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: teks menyatakan kegiatan menjelaskan.",
      "Langkah 2: kesimpulan sah adalah menjelaskannya tentang cara menyelesaikan soal matematika."
    ],
    "distractorAnalysis": "Mengambil konverse kegiatan.",
    "keyTakeaway": "Rani menjelaskan cara menyelesaikan soal matematika."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-gagasan-01",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Dari kalimat 'Anak-anak yang membaca setidaknya 20 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit.', gagasan utama adalah ?",
    "options": [
      "Tidak ada informasi yang dapat disimpulkan.",
      "Anak-anak yang membaca kurang dari 5 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit.",
      "Anak-anak yang membaca kurang dari 5 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca setidaknya 20 menit.",
      "Anak-anak yang membaca setidaknya 20 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: identifikasi perbedaan rata-rata nilai bacaan antara kelompok pembacaan.",
      "Langkah 2: pilih isi yang berlaku untuk kelompok siswa, bukan detail kecil."
    ],
    "distractorAnalysis": "Memilih detail satu kelompok sebagai gagasan.",
    "keyTakeaway": "Gagasan utama menyatakan perbedaan rata-rata nilai bacaan antara kelompok pembacaan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-gagasan-03",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Langkah pertama yang tepat saat memilih gagasan utama dari teks adalah ?",
    "options": [
      "Mengambil detail terkecil sebagai gagasan.",
      "Menghilangkan informasi yang tidak lengkom.",
      "Mencari ide yang berlaku umum dan didukung oleh bukti.",
      "Mengklaim kesimpulan tanpa bukti."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: gagasan utama harus berbasis bukti dari teks.",
      "Langkah 2: detail tidak cukup untuk menjadi gagasan utama."
    ],
    "distractorAnalysis": "Menganggap detail cukup untuk menjadi gagasan.",
    "keyTakeaway": "Langkah pertama adalah mencari ide yang berlaku umum dan didukung bukti."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-gagasan-04",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Yang berikut TIDAK termasuk gagasan utama adalah ?",
    "options": [
      "Gagasan berupa ide yang berlaku umum berdasarkan bukti dari teks.",
      "Gagasan berupa ide yang berlaku umum tanpa bukti.",
      "Gagasan berupa ide yang berlaku umum dan didukung bukti.",
      "Gagasan berupa kaitan sebab akibat yang didukung teks."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: detail tidak didukung pernyataan umum.",
      "Langkah 2: gagasan utama memerlukan bukti."
    ],
    "distractorAnalysis": "Menganggap detail sebagai gagasan.",
    "keyTakeaway": "Detail satu kalimat tidak cukup menjadi gagasan utama."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-susunan-01",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Guru menilai hasil ujian pelajar dengan tabel rata-rata.",
    "stem": "Susunan kalimat dari konteks di atas benar?",
    "options": [
      "Objek, keterangan, predikat, subjek.",
      "Subjek, predikat, objek, keterangan.",
      "Subjek, keterangan, predikat, objek.",
      "Keterangan, predikat, subjek, objek."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: subjek 'Guru', keterangan 'hasil ujian pelajar', predikat 'menilai', objek 'tabel rata-rata'.",
      "Langkah 2: urutan yang benar adalah subjek, keterangan, predikat, objek."
    ],
    "distractorAnalysis": "Menyusun keterangan di akhir.",
    "keyTakeaway": "Susunan subjek, keterangan, predikat, objek benar."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-susunan-03",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Yang menunjukkan teks tidak terkohesi adalah ?",
    "options": [
      "Antara klausa ada konteks yang membuat keterkaitan jelas.",
      "Kata pengait ada di setiap klausa.",
      "Antara klausa ada kata pengait.",
      "Antara klausa tidak ada keterkaitan sama sekali."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: kata pengait tanpa konteks tidak menunjukkan keterkaitan.",
      "Langkah 2: konteks membuat keterkaitan antar klausa jelas."
    ],
    "distractorAnalysis": "Menganggap kata pengait sudah cukup.",
    "keyTakeaway": "Tidak ada keterkaitan sama sekali membuat teks tidak terkohesi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-susunan-04",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Yang berlaku pada ejaan adalah ?",
    "options": [
      "Ejaan mengikuti pedoman yang disediakan.",
      "Ejaan tidak memengaruhi makna kata.",
      "Ejaan bebas memilih kata dari sinonim.",
      "Ejaan harus mengikuti kata yang tidak baku."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: ejaan mengikuti pedoman baku.",
      "Langkah 2: ejaan salah membuat kata bermakna berbeda."
    ],
    "distractorAnalysis": "Menganggap ejaan bebas.",
    "keyTakeaway": "Ejaan mengikuti pedoman yang disediakan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-sunting-01",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Semua siswa yang antre di awal kelas memiliki sikap rajin.",
    "stem": "Kalimat dari konteks di atas apakah kalimat efektif?",
    "options": [
      "Kalimat tidak memperhatikan struktur.",
      "Kalimat jelas, tepat, dan mudah dipahami.",
      "Kalimat membuang kata keterangan.",
      "Kalimat berisi kata sinonim."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: kalimat jelas, tepat, dan mudah dipahami.",
      "Langkah 2: struktur kalimat standar terpasang."
    ],
    "distractorAnalysis": "Menganggap kalimat efektif jika kata kelihatan sopan.",
    "keyTakeaway": "Kalimat jelas, tepat, dan mudah dipahami."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-sunting-03",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Yang bukan kaidah kalimat efektif adalah ?",
    "options": [
      "Kalimat jelas, tepat, mudah dipahami.",
      "Kalimat mengikuti pedoman ejaan kata baku.",
      "Kalimat memuat kata dengan makna ganda.",
      "Kalimat memuat kata redundant."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: kata redundant membuat kalimat tidak efektif.",
      "Langkah 2: kaidah lain membuat kalimat efektif."
    ],
    "distractorAnalysis": "Menganggap redundant tidak mengganggu keefektifan kalimat.",
    "keyTakeaway": "Kalimat memuat kata redundant bukan kaidah kalimat efektif."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pbm-sunting-04",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Yang berkaitan dengan struktur kalimat standar adalah ?",
    "options": [
      "Kata pengait, kata keterangan, kata subjek.",
      "Mereka tidak berkaitan.",
      "Predikat, objek, subjek, keterangan.",
      "Subjek, keterangan, predikat, objek."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: struktur standar adalah subjek, keterangan, predikat, objek.",
      "Langkah 2: urutan salah mengubah makna kalimat."
    ],
    "distractorAnalysis": "Menganggap urutan bebas.",
    "keyTakeaway": "Subjek, keterangan, predikat, objek berkaitan dengan struktur kalimat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-bilangan-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Perhitungan 12 + 8 × 5 menghasilkan ?",
    "options": [
      "56",
      "92",
      "52",
      "40"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: hitung perkalian terlebih dahulu, 8 × 5 = 40.",
      "Langkah 2: hitung penjumlahan, 12 + 40 = 52."
    ],
    "distractorAnalysis": "Menghitung dari kiri ke kanan tanpa hierarki.",
    "keyTakeaway": "Hasilnya 52."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-bilangan-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Rasio 18:24 dapat disederhanakan menjadi ?",
    "options": [
      "6:8",
      "3:4",
      "4:3",
      "9:12"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: cari faktor terkecil yang membagi 18 dan 24.",
      "Langkah 2: 18 ÷ 6 = 3, 24 ÷ 6 = 4.",
      "Langkah 3: susun ulang menjadi 3:4."
    ],
    "distractorAnalysis": "Menganggap 6:8 sudah sederhana.",
    "keyTakeaway": "Rasio yang disederhanakan adalah 3:4."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-bilangan-05",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Yang benar tentang hierarki operasi hitung adalah ?",
    "options": [
      "Perkalian dan bagi lebih dahulu, lalu penjumlahan dan pengurangan.",
      "Penjumlahan dan pengurangan lebih dahulu.",
      "Semua operasi dihitung dari kiri ke kanan tanpa urutan.",
      "Operasi hitung tanpa hierarki."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: hierarki operasi hitung adalah perkalian dan bagi terlebih dahulu.",
      "Langkah 2: setelah itu penjumlahan dan pengurangan."
    ],
    "distractorAnalysis": "Menghitung tanpa urutan hierarki.",
    "keyTakeaway": "Perkalian dan bagi lebih dahulu, lalu penjumlahan dan pengurangan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-aljabar-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Persamaan 2x + 6 = 14 memiliki solusi x = ?",
    "options": [
      "3",
      "4",
      "7",
      "6"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: kurangi 6 dari kedua sisi, 2x = 8.",
      "Langkah 2: bagi 2, x = 4."
    ],
    "distractorAnalysis": "Menghilangkan satu sisi tanpa melakukan hal yang sama.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-aljabar-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Fungsi f(x) = x² + 2. Nilai f(4) adalah ?",
    "options": [
      "15",
      "14",
      "16",
      "18"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: substitusi x = 4 ke rumus f(x) = x² + 2.",
      "Langkah 2: f(4) = 4² + 2 = 16 + 2 = 18."
    ],
    "distractorAnalysis": "Mengira f(4) sama dengan 4.",
    "keyTakeaway": "f(4) = 18."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-aljabar-05",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Langkah pertama menyelesaikan persamaan 2x + 6 = 14 adalah ?",
    "options": [
      "Kalikan kedua sisi dengan 2.",
      "Kurangi 2 dari kedua sisi.",
      "Kurangi 6 dari kedua sisi.",
      "Tambahkan 6 ke kedua sisi."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: langkah pertama adalah mengurangi konstanta 6 dari kedua sisi.",
      "Langkah 2: variabel terisolasi setelah itu."
    ],
    "distractorAnalysis": "Bagi dulu mengabaikan konstanta.",
    "keyTakeaway": "Kurangi 6 dari kedua sisi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-geometri-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Keliling persegi dengan sisi 6 cm adalah ?",
    "options": [
      "18 cm",
      "24 cm",
      "36 cm",
      "6 cm"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: keliling persegi adalah jumlah sisi dikalikan 4.",
      "Langkah 2: keliling = 4 × 6 = 24 cm."
    ],
    "distractorAnalysis": "Menghitung keliling dengan jumlah sisi kali 2.",
    "keyTakeaway": "Keliling 24 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-geometri-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Segitiga dengan sisi 3, 4, 5 memiliki sisi terpanjang?",
    "options": [
      "tidak ada",
      "4",
      "5",
      "3"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: urutkan sisi terkecil ke terbesar, 3, 4, 5.",
      "Langkah 2: sisi terpanjang adalah 5."
    ],
    "distractorAnalysis": "Mengira sisi tengah sebagai terpanjang.",
    "keyTakeaway": "Sisi terpanjang adalah 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-geometri-05",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Yang benar tentang keliling segitiga adalah ?",
    "options": [
      "Jumlah panjang sisi.",
      "Luas segitiga.",
      "Sisi terpanjang dikalikan 4.",
      "Dua kali jumlah panjang sisi."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: keliling segitiga adalah jumlah panjang sisi.",
      "Langkah 2: jumlah panjang sisi ≠ luas segitiga."
    ],
    "distractorAnalysis": "Menganggap keliling sama dengan luas.",
    "keyTakeaway": "Jumlah panjang sisi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-data-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rata-rata data 2, 4, 6, 8, 10 adalah ?",
    "options": [
      "30",
      "10",
      "2",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: jumlah data 2 + 4 + 6 + 8 + 10 = 30.",
      "Langkah 2: rata-rata = 30 ÷ 5 = 6."
    ],
    "distractorAnalysis": "Menafsir rata-rata sebagai nilai tengah.",
    "keyTakeaway": "Rata-rata 6."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-data-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Modus data 2, 2, 4, 4, 4 adalah ?",
    "options": [
      "3",
      "tidak ada",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: modus adalah nilai paling kerap, yaitu 4 muncul tiga kali.",
      "Langkah 2: nilai 2 muncul dua kali."
    ],
    "distractorAnalysis": "Mengambil nilai tengah.",
    "keyTakeaway": "Modus 4."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pk-data-05",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Yang benar tentang rata-rata adalah ?",
    "options": [
      "Rata-rata selalu positif.",
      "Rata-rata selalu sama dengan nilai tengah.",
      "Rata-rata selalu sama dengan jumlah data.",
      "Rata-rata adalah jumlah semua data dibagi jumlah data."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: rata-rata dihitung dari total data dibagi banyak data.",
      "Langkah 2: rata-rata berbeda dari nilai tengah dan jumlah data."
    ],
    "distractorAnalysis": "Mengira rata-rata selalu sama dengan nilai tengah.",
    "keyTakeaway": "Rata-rata adalah jumlah semua data dibagi jumlah data."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-informasi-01",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Penelitian pada 30 tanaman padi: 20 tanaman menerima cahaya lampu tambahan, 10 tanaman adalah kontrol. Tanaman yang diberi cahaya tambahan tumbuh 10 persen lebih cepat daripada kontrol. Kontrol tumbuh rata-rata 5 unit per minggu. Peneliti mengutipkan kontrol sebagai acuan, tetapi menekankan bahwa hasil perlu diperiksa ulang sebelum disimpulkan.",
    "stem": "Berdasarkan teks, pernyataan mana yang didukung bukti?",
    "options": [
      "Tanaman tanpa cahaya tumbuh lebih cepat dari tanaman yang diberi cahaya tambahan.",
      "Tanaman yang diberi cahaya tambahan tumbuh lebih cepat daripada kontrol.",
      "Peneliti membuktikan bahwa cahaya lampu menyebabkan pertumbuhan lebih cepat.",
      "Tanaman yang diberi cahaya tambahan dan kontrol tumbuh dengan selisih yang sama."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: teks menyebutkan perbedaan tumbuh antara kelompok yang diberi cahaya tambahan dan kontrol.",
      "Langkah 2: pernyataan a didukung oleh data pada teks."
    ],
    "distractorAnalysis": "Menganggap pernyataan d didukung karena peneliti menyatakan hal.",
    "keyTakeaway": "Pernyataan yang didukung: tanaman yang diberi cahaya tambahan tumbuh lebih cepat daripada kontrol."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-informasi-02",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Penelitian pada 30 tanaman padi: 20 tanaman menerima cahaya lampu tambahan, 10 tanaman adalah kontrol. Tanaman yang diberi cahaya tambahan tumbuh 10 persen lebih cepat daripada kontrol. Kontrol tumbuh rata-rata 5 unit per minggu. Peneliti mengutipkan kontrol sebagai acuan, tetapi menekankan bahwa hasil perlu diperiksa ulang sebelum disimpulkan.",
    "stem": "Apa yang diminta peneliti sebelum kesimpulan?",
    "options": [
      "Kontrol harus dihapus.",
      "Tidak ada syarat khusus.",
      "Data harus dijumlahkan.",
      "Hasil perlu diverifikasi."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks menyebutkan peneliti menekankan bahwa hasil perlu diperiksa ulang.",
      "Langkah 2: pernyataan b menjawab permintaan tersebut."
    ],
    "distractorAnalysis": "Membaca menekankan sebagai menghendaki.",
    "keyTakeaway": "Hasil perlu diverifikasi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-informasi-04",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Penelitian pada 30 tanaman padi: 20 tanaman menerima cahaya lampu tambahan, 10 tanaman adalah kontrol. Tanaman yang diberi cahaya tambahan tumbuh 10 persen lebih cepat daripada kontrol. Kontrol tumbuh rata-rata 5 unit per minggu. Peneliti mengutipkan kontrol sebagai acuan, tetapi menekankan bahwa hasil perlu diperiksa ulang sebelum disimpulkan.",
    "stem": "Apa yang dapat dipastikan dari teks?",
    "options": [
      "Kausalitas antara cahaya lampu dan pertumbuhan terbukti.",
      "Penelitian memiliki jumlah peserta berbeda dari yang tercantum.",
      "Kontrol tidak valid sebagai acuan.",
      "Perbedaan tumbuh terjadi antara kelompok yang diberi cahaya tambahan dan kontrol."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks menyebutkan 30 tanaman, 20 tanaman yang diberi cahaya tambahan, dan 10 tanaman kontrol.",
      "Langkah 2: pernyataan b didukung data; opsi lain melebih-lebihkan."
    ],
    "distractorAnalysis": "Menafsirkan perbedaan tumbuh sebagai kausalitas.",
    "keyTakeaway": "Yang dapat dipastikan: perbedaan tumbuh antara kelompok yang diberi cahaya tambahan dan kontrol."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-inferensi-01",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Pernyataan: Hasil survei menunjukkan bahwa warga kota yang mengikuti kelas literasi merasa lebih tenang. Survei dilakukan pada 200 warga kota. Mayoritas penduduk yang mengikuti kelas melaporkan bahwa sepuluh pekan terasa lebih tenang, sementara 20 warga kota yang tidak mengikuti kelas melaporkan bahwa mereka tidak merasa berubah.",
    "stem": "Apa bukti yang mendukung pernyataan survei tentang kelas literasi?",
    "options": [
      "Survei dilakukan pada 200 warga kota.",
      "Penduduk yang mengikuti kelas melaporkan perubahan persepsi.",
      "Mayoritas warga kota tidak mengikuti kelas.",
      "Kelas literasi hanya untuk warga kota."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: teks menyebutkan 20 warga yang tidak mengikuti kelas dan tidak berubah.",
      "Langkah 2: pernyataan a didukung pola kelompok yang mengikuti kelas."
    ],
    "distractorAnalysis": "Memilih opsi yang bertentangan dengan satu kelompok demi pilihan lain.",
    "keyTakeaway": "Bukti yang didukung: penduduk yang mengikuti kelas melaporkan perubahan persepsi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-inferensi-02",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Pernyataan: Hasil survei menunjukkan bahwa warga kota yang mengikuti kelas literasi merasa lebih tenang. Survei dilakukan pada 200 warga kota. Mayoritas penduduk yang mengikuti kelas melaporkan bahwa sepuluh pekan terasa lebih tenang, sementara 20 warga kota yang tidak mengikuti kelas melaporkan bahwa mereka tidak merasa berubah.",
    "stem": "Apa yang dapat disimpulkan tentang warga kota yang tidak mengikuti kelas?",
    "options": [
      "Mereka merasa bingung.",
      "Mereka menolak survei.",
      "Mereka lebih tenang.",
      "Mereka tidak merasa berubah."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks menyebutkan 20 warga yang tidak mengikuti kelas dan melaporkan tidak berubah.",
      "Langkah 2: pernyataan b sesuai data."
    ],
    "distractorAnalysis": "Menggunakan pola kelompok lain untuk kelompok yang tidak disebutkan.",
    "keyTakeaway": "Warga yang tidak mengikuti kelas tidak merasa berubah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-inferensi-04",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Pernyataan: Hasil survei menunjukkan bahwa warga kota yang mengikuti kelas literasi merasa lebih tenang. Survei dilakukan pada 200 warga kota. Mayoritas penduduk yang mengikuti kelas melaporkan bahwa sepuluh pekan terasa lebih tenang, sementara 20 warga kota yang tidak mengikuti kelas melaporkan bahwa mereka tidak merasa berubah.",
    "stem": "Mengapa hasil survei tidak membuktikan hubungan sebab-akibat antara kelas dan persepsi?",
    "options": [
      "Survei mengukur persepsi, bukan memicu perubahan perilaku.",
      "Sepuluh pekan tidak berarti apa-apa.",
      "Survei dilakukan pada warga kota saja.",
      "Penduduk yang mengikuti kelas tidak hadir."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: survei mencatat persepsi, bukan perilaku.",
      "Langkah 2: teks tidak menunjukkan kausalitas."
    ],
    "distractorAnalysis": "Menganggap survei menunjukkan hubungan sebab-akibat.",
    "keyTakeaway": "Hasil survei tidak membuktikan hubungan sebab-akibat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-inferensi-05",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Pernyataan: Hasil survei menunjukkan bahwa warga kota yang mengikuti kelas literasi merasa lebih tenang. Survei dilakukan pada 200 warga kota. Mayoritas penduduk yang mengikuti kelas melaporkan bahwa sepuluh pekan terasa lebih tenang, sementara 20 warga kota yang tidak mengikuti kelas melaporkan bahwa mereka tidak merasa berubah.",
    "stem": "Apa yang harus diingat sebelum menyimpulkan dari pernyataan peneliti?",
    "options": [
      "Kesimpulan bisa berdiri sendiri.",
      "Data tidak perlu berulang.",
      "Opini warga tidak penting.",
      "Kesimpulan harus didukung oleh data survei."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks menyebutkan pola dari kelompok yang mengikuti kelas.",
      "Langkah 2: kesimpulan yang didukung: perubahan persepsi berkaitan dengan partisipasi kelas."
    ],
    "distractorAnalysis": "Mengatakan kesimpulan tanpa dasar data.",
    "keyTakeaway": "Kesimpulan harus didukung oleh data survei."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-evaluasi-01",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Sumber A: Hasil survei pada 40 warga: 30 warga menyatakan setuju dengan kebijakan baru, 10 warga menyatakan keberatan. Sumber B: Penulis menulis bahwa kebijakan baru akan berhasil karena kebanyakan orang merasakan senang.",
    "stem": "Berdasarkan kedua sumber pada teks, pernyataan mana yang didukung bukti?",
    "options": [
      "Kedua sumber tidak didukung bukti.",
      "Kedua sumber didukung oleh bukti.",
      "Sumber A didukung oleh data survei.",
      "Sumber B didukung oleh opini tanpa data."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: Sumber A berisi data: 30 dari 40 warga menyatakan setuju dengan kebijakan baru.",
      "Langkah 2: Sumber B berisi opini tanpa data."
    ],
    "distractorAnalysis": "Menganggap opini penulis sebagai bukti.",
    "keyTakeaway": "Sumber A didukung oleh data survei."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-evaluasi-02",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sumber A: Hasil survei pada 40 warga: 30 warga menyatakan setuju dengan kebijakan baru, 10 warga menyatakan keberatan. Sumber B: Penulis menulis bahwa kebijakan baru akan berhasil karena kebanyakan orang merasakan senang.",
    "stem": "Apa bentuk argumen yang tidak didukung bukti?",
    "options": [
      "Sumber B berdasarkan opini tanpa data.",
      "Argumen dari data survei.",
      "Sumber A berdasarkan opini penulis.",
      "Sumber A berdasarkan data survei."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: Sumber B hanya menyatakan opini tanpa data.",
      "Langkah 2: argumen tanpa bukti tidak dianggap argumen berdasar bukti."
    ],
    "distractorAnalysis": "Menganggap opini penulis sebagai argumen berdasar bukti.",
    "keyTakeaway": "Sumber B berdasarkan opini tanpa data."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lip-evaluasi-04",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sumber A: Hasil survei pada 40 warga: 30 warga menyatakan setuju dengan kebijakan baru, 10 warga menyatakan keberatan. Sumber B: Penulis menulis bahwa kebijakan baru akan berhasil karena kebanyakan orang merasakan senang.",
    "stem": "Apa yang diminta refleksi sebelum argumen dipersetujui?",
    "options": [
      "Menilai kredibilitas sumber dan memastikan argumen punya dasar.",
      "Menghapus opini penulis.",
      "Memilih salah satu sumber secara acak.",
      "Mengubah data survei."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: refleksi menilai kredibilitas sumber dan argumen.",
      "Langkah 2: argumen dipersetujui hanya jika punya dasar."
    ],
    "distractorAnalysis": "Menganggap refleksi sebagai menyimpan teks.",
    "keyTakeaway": "Refleksi menilai kredibilitas sumber dan memastikan argumen punya dasar."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-main-idea-01",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The article opens with a description of recent changes. It then reports that the changes were approved by the city council. The final paragraph offers a short opinion from a resident.",
    "stem": "What is the main idea of the passage?",
    "options": [
      "The article describes the final paragraph only.",
      "The changes were rejected by the city council.",
      "The description of recent changes is the opinion of the writer.",
      "The city council approved recent changes."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks melaporkan perubahan yang disetujui dewan kota.",
      "Langkah 2: kesimpulan utama mengenai persetujuan itu."
    ],
    "distractorAnalysis": "Menganggap penutup opini sebagai ide utama.",
    "keyTakeaway": "Ide utama: perubahan terbaru disetujui dewan kota."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-main-idea-02",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The article opens with a description of recent changes. It then reports that the changes were approved by the city council. The final paragraph offers a short opinion from a resident.",
    "stem": "Which sentence best states the main idea?",
    "options": [
      "The final paragraph offers a short opinion.",
      "A resident offers a short opinion.",
      "The article reports that the changes were approved by the city council.",
      "The article opens with a description of recent changes."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: teks melaporkan persetujuan perubahan oleh dewan kota.",
      "Langkah 2: kalimat b menjawab pertanyaan main idea."
    ],
    "distractorAnalysis": "Memilih kalimat yang menceritakan isi tanpa menyatakan ide utama.",
    "keyTakeaway": "Ide utama: perubahan terbaru disetujui dewan kota."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-main-idea-04",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The article opens with a description of recent changes. It then reports that the changes were approved by the city council. The final paragraph offers a short opinion from a resident.",
    "stem": "What does the passage say about the final paragraph?",
    "options": [
      "It describes recent changes.",
      "It opposes the changes.",
      "It offers a short opinion from a resident.",
      "It is the only paragraph."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: teks menyebutkan penutup berisi opini dari warga.",
      "Langkah 2: pernyataan a didukung teks."
    ],
    "distractorAnalysis": "Menganggap penutup berisi data.",
    "keyTakeaway": "Penutup teks berisi opini dari warga."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-main-idea-05",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "The article opens with a description of recent changes. It then reports that the changes were approved by the city council. The final paragraph offers a short opinion from a resident.",
    "stem": "What can be inferred about the article's structure?",
    "options": [
      "The description comes before the report.",
      "There is no structure.",
      "The report comes before the description.",
      "The description is the main idea."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: paragraf pertama berisi deskripsi, paragraf kedua berisi laporan.",
      "Langkah 2: urutan deskripsi sebelum laporan."
    ],
    "distractorAnalysis": "Menganggap opini sebagai bagian tengah.",
    "keyTakeaway": "Struktur: deskripsi, laporan, lalu opini."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-inference-01",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The west gate closes at sunset. The west path is closed for maintenance. Visitors should use the east gate instead.",
    "stem": "What can be inferred from the passage?",
    "options": [
      "The west gate will open at midnight.",
      "The east gate is closed.",
      "Visitors should use the east gate instead.",
      "The west path is open for maintenance."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: teks menyatakan rute alternatif bagi pengunjung.",
      "Langkah 2: kesimpulan sah: gunakan pintu timur."
    ],
    "distractorAnalysis": "Menganggap rute alternatif sebagai pernyataan tentang pintu timur.",
    "keyTakeaway": "Pengunjung sebaiknya memakai pintu timur."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-inference-02",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The west gate closes at sunset. The west path is closed for maintenance. Visitors should use the east gate instead.",
    "stem": "What does the context suggest about the west path?",
    "options": [
      "It is the only path.",
      "It is closed because the west gate closes.",
      "It is closed for maintenance.",
      "It will be closed at sunset."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: kata 'closed for maintenance' menunjukkan alasan keterbukaan.",
      "Langkah 2: pernyataan a didukung teks."
    ],
    "distractorAnalysis": "Menganggap kata 'instead' menunjukkan alasan penutup.",
    "keyTakeaway": "Jalan timur sedang ditutup untuk perbaikan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-inference-04",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The west gate closes at sunset. The west path is closed for maintenance. Visitors should use the east gate instead.",
    "stem": "What can be inferred about the east gate?",
    "options": [
      "Visitors should use it instead.",
      "It will close after the west path.",
      "It is the west path.",
      "It is closed at sunset."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: kata 'instead' menunjukkan pilihan alternatif.",
      "Langkah 2: kesimpulan sah: gunakan pintu timur."
    ],
    "distractorAnalysis": "Menganggap kata 'instead' menunjukkan hubungan sebab-akibat.",
    "keyTakeaway": "Pintu timur adalah pilihan alternatif bagi pengunjung."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-inference-05",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "The west gate closes at sunset. The west path is closed for maintenance. Visitors should use the east gate instead.",
    "stem": "What does the word 'instead' indicate?",
    "options": [
      "The passage indicates no change.",
      "The passage recommends another option.",
      "The passage says that the east gate is closed.",
      "The passage states that the west gate will open."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Langkah 1: kata 'instead' menunjukkan pengganti yang direkomendasikan.",
      "Langkah 2: pernyataan a didukung teks."
    ],
    "distractorAnalysis": "Menganggap 'instead' menunjukkan hubungan sebab-akibat.",
    "keyTakeaway": "Kata 'instead' menunjukkan rekomendasi rute alternatif."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-evidence-01",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "A survey of 200 residents: 65 percent supported expanding the program, 20 percent were neutral, and 15 percent opposed. The author concludes that the majority supported expanding the program.",
    "stem": "Which of the following is evidence in the passage?",
    "options": [
      "The rumor that the program is bad.",
      "The conclusion of the author.",
      "The neutral respondents.",
      "The percentages in the survey."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks berisi data survei: 65, 20, dan 15 persen.",
      "Langkah 2: data dapat diverifikasi; klaim dan kesimpulan tidak bisa dijadikan bukti."
    ],
    "distractorAnalysis": "Menganggap kesimpulan penulis sebagai bukti.",
    "keyTakeaway": "Data survei adalah bukti."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-evidence-02",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "A survey of 200 residents: 65 percent supported expanding the program, 20 percent were neutral, and 15 percent opposed. The author concludes that the majority supported expanding the program.",
    "stem": "What is the author's purpose in the passage?",
    "options": [
      "To argue that expanding the program is bad.",
      "To describe only the neutral respondents.",
      "To spread a rumor.",
      "To report survey data and draw a majority conclusion."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: teks memuat data survei lalu kesimpulan mayoritas.",
      "Langkah 2: tujuan penulis melaporkan data."
    ],
    "distractorAnalysis": "Menganggap kesimpulan sebagai opini.",
    "keyTakeaway": "Tujuan penulis: melaporkan data survei dan kesimpulan mayoritas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-evidence-04",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "A survey of 200 residents: 65 percent supported expanding the program, 20 percent were neutral, and 15 percent opposed. The author concludes that the majority supported expanding the program.",
    "stem": "What can be inferred from the survey?",
    "options": [
      "The program was opposed by a majority.",
      "The author opposed expanding the program.",
      "The majority of residents supported expanding the program.",
      "No resident was neutral."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: data menunjukkan 65 dari 100 responden mendukung.",
      "Langkah 2: kesimpulan sah: mayoritas mendukung."
    ],
    "distractorAnalysis": "Menganggap mayoritas sama dengan semua responden.",
    "keyTakeaway": "Mayoritas warga mendukung penerapan program."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-lbe-evidence-05",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "A survey of 200 residents: 65 percent supported expanding the program, 20 percent were neutral, and 15 percent opposed. The author concludes that the majority supported expanding the program.",
    "stem": "A source says 'The program is very popular.' What is this source?",
    "options": [
      "The survey data.",
      "The author's conclusion.",
      "A factual claim from the survey.",
      "An opinion without evidence."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: pernyataan itu tidak didukung data survei.",
      "Langkah 2: hanya a didukung klaim tanpa bukti."
    ],
    "distractorAnalysis": "Menganggap opini penulis sebagai bukti.",
    "keyTakeaway": "Sumber itu adalah opini tanpa bukti."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-model-01",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah motor bergerak dengan kecepatan 80 km/jam. Berapa jarak yang ditempuh dalam 2,5 jam?",
    "options": [
      "250",
      "160",
      "200",
      "80"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: jarak = kecepatan × waktu = 80 × 2,5.",
      "Langkah 2: 80 × 2,5 = 200."
    ],
    "distractorAnalysis": "Menafsir kecepatan sebagai jarak.",
    "keyTakeaway": "Jarak yang ditempuh adalah 200."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-model-02",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah bola menggelinding; jarak lintasan dihitung dengan model jarak = 5 × waktu, dengan waktu dalam menit. Berapa jarak lintasan ketika waktu = 4 menit?",
    "options": [
      "20 m",
      "80 m",
      "4 m",
      "16 m"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: waktu = 4 menit, jarak = 5 × waktu.",
      "Langkah 2: jarak = 5 × 4 = 20 m."
    ],
    "distractorAnalysis": "Menafsir 5 sebagai jarak total.",
    "keyTakeaway": "Jarak lintasan adalah 20 m."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-model-05",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Model harga tiket dengan jumlah tiket n: harga = 3 × n − 4. Berapa harga tiket ketika n = 5?",
    "options": [
      "19",
      "9",
      "11",
      "15"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: harga = 3 × n − 4 dengan n = 5.",
      "Langkah 2: harga = 3 × 5 − 4 = 11."
    ],
    "distractorAnalysis": "Menghilangkan konstanta −4.",
    "keyTakeaway": "Harga tiket adalah 11."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-terapkan-02",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Persamaan 2x + 6 = 20. Solusi x adalah ?",
    "options": [
      "4",
      "8",
      "7",
      "6"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Langkah 1: kurangi 6 dari kedua sisi, 2x = 14.",
      "Langkah 2: bagi 2, x = 7."
    ],
    "distractorAnalysis": "Menghilangkan konstanta hanya dari satu sisi.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-terapkan-04",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Dua segitiga sama dengan segitiga yang memiliki koordinat titik A(0,0) dan B(3,4). Berapa panjang sisi terpanjang dari segitiga tersebut?",
    "options": [
      "25",
      "4",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: jarak antara titik A dan B = √(3² + 4²) = √25 = 5.",
      "Langkah 2: panjang sisi terpanjang segitiga sama adalah 5."
    ],
    "distractorAnalysis": "Menghitung panjang sisi sebagai jumlah panjang dua sisi.",
    "keyTakeaway": "Panjang sisi terpanjang adalah 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-evaluasi-03",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "0,75 m dikalikan 100 adalah ?",
    "options": [
      "100",
      "0,075",
      "0,75",
      "75"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Langkah 1: 0,75 × 100 = 75.",
      "Langkah 2: hasilnya 75."
    ],
    "distractorAnalysis": "Mengira 0,75 × 100 = 0,075.",
    "keyTakeaway": "Hasilnya 75."
  },
  {
    "id": "id/utbk-snbt/2027-r1/drill-pm-evaluasi-05",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Model harga paket dengan jumlah paket n: harga = 150 + 30 × n. Berapa harga untuk n = 4?",
    "options": [
      "270",
      "240",
      "210",
      "300"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Langkah 1: harga = 150 + 30 × n dengan n = 4.",
      "Langkah 2: harga = 150 + 30 × 4 = 150 + 120 = 270."
    ],
    "distractorAnalysis": "Menghitung 30 × (150 + 4) atau lupa menambah konstanta 150.",
    "keyTakeaway": "Harga untuk n = 4 adalah 270."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Perhatikan urutan 9, 13, 17, 21, ... Berapa suku berikutnya?",
    "options": [
      "33",
      "29",
      "25",
      "26"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Selisih antarsuku: 13 − 9 = 4, 17 − 13 = 4, 21 − 17 = 4.",
      "Suku berikutnya: 21 + 4 = 25."
    ],
    "distractorAnalysis": "Menjawab 24 karena menambah 3, padahal selisih tetapnya 4.",
    "keyTakeaway": "Suku berikutnya 25."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Urutan 2, 6, 18, 54, ... dibentuk dengan cara apa?",
    "options": [
      "Kuadrat dari suku sebelumnya",
      "Ditambah 12",
      "Ditambah 4",
      "Dikali 3 dari suku sebelumnya"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Bandingkan suku berurutan: 6 ÷ 2 = 3, 18 ÷ 6 = 3, 54 ÷ 18 = 3.",
      "Setiap suku dikali 3."
    ],
    "distractorAnalysis": "Menjawab \"ditambah 4\" karena hanya melihat dua suku pertama; 6 + 4 ≠ 18.",
    "keyTakeaway": "Setiap suku dikali 3."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Dari urutan 4, 9, 14, 19, 24, berapa suku ke-8?",
    "options": [
      "44",
      "34",
      "39",
      "38"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Selisih tetap = 5. Suku ke-n = 4 + 5(n − 1).",
      "Suku ke-8 = 4 + 5 × 7 = 4 + 35 = 39."
    ],
    "distractorAnalysis": "Menjawab 34 karena melanjutkan sekali lagi dari suku ke-7 (29), bukan menghitung suku ke-8.",
    "keyTakeaway": "Suku ke-8 adalah 39."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan 1, 4, 9, 16, 25, ... adalah bilangan kuadrat. Suku ke-9 adalah?",
    "options": [
      "64",
      "49",
      "72",
      "81"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Suku ke-n = n².",
      "Suku ke-9 = 9² = 81."
    ],
    "distractorAnalysis": "Menjawab 64 karena memakai 8², bukan 9².",
    "keyTakeaway": "Suku ke-9 adalah 81."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Perhatikan barisan 3, 5, 9, 15, 23, ... Selisihnya bertambah 2 setiap langkah. Berapa suku berikutnya?",
    "options": [
      "41",
      "25",
      "31",
      "33"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Selisih: 2, 4, 6, 8, ..., selisih berikutnya 10.",
      "Suku berikutnya: 23 + 10 = 33."
    ],
    "distractorAnalysis": "Menjawab 31 dengan mengira selisihnya tetap 8; selisih bertambah 2 setiap langkah.",
    "keyTakeaway": "Suku berikutnya 33."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Diketahui urutan 5, 8, 11, 14, 17. Manakah pernyataan yang paling didukung urutan tersebut?",
    "options": [
      "Urutannya menurun",
      "Suku-sukunya bilangan prima",
      "Selisihnya bertambah 1 setiap langkah",
      "Setiap suku bertambah 3 secara tetap"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Selisih semua suku: 3, 3, 3, 3.",
      "Pola bertambah tetap 3; urutannya juga naik, sehingga \"menurun\" salah."
    ],
    "distractorAnalysis": "Menjawab \"selisihnya bertambah 1\" karena mengira selisih berubah; selisihnya tetap 3.",
    "keyTakeaway": "Setiap suku bertambah 3 secara tetap."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan 2, 5, 10, 17, 26, ... memiliki suku ke-n = n² + 1. Berapa suku ke-6?",
    "options": [
      "38",
      "36",
      "49",
      "37"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Rumus suku ke-n = n² + 1.",
      "Suku ke-6 = 6² + 1 = 36 + 1 = 37."
    ],
    "distractorAnalysis": "Menjawab 36 karena lupa menambahkan 1 setelah 6².",
    "keyTakeaway": "Suku ke-6 adalah 37."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-induktif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Jika sebuah pola berlanjut 7, 12, 17, 22, ..., bilangan 57 adalah suku ke-berapa?",
    "options": [
      "13",
      "9",
      "11",
      "12"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Suku ke-n = 7 + 5(n − 1).",
      "57 = 7 + 5(n − 1) → 50 = 5(n − 1) → n − 1 = 10 → n = 11."
    ],
    "distractorAnalysis": "Menjawab 10 karena lupa menambah 1 setelah membagi 50 dengan 5.",
    "keyTakeaway": "57 adalah suku ke-11."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika lampu hijau, kendaraan boleh jalan. Lampu hijau menyala. Kesimpulan yang sah?",
    "options": [
      "Kendaraan boleh jalan",
      "Kendaraan tidak boleh jalan",
      "Kendaraan harus berhenti",
      "Tidak dapat disimpulkan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Bentuk modus ponens: jika P maka Q; P benar → Q benar.",
      "Lampu hijau menyala (P) → kendaraan boleh jalan (Q)."
    ],
    "distractorAnalysis": "Menjawab \"tidak dapat disimpulkan\" karena ragu memakai modus ponens saat P sudah terpenuhi.",
    "keyTakeaway": "Kendaraan boleh jalan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika hujan, jalan basah. Jalan tidak basah. Kesimpulan yang sah?",
    "options": [
      "Jalan tetap basah",
      "Jalan kering tanpa sebab",
      "Tidak dapat disimpulkan",
      "Tidak hujan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Modus tollens: jika P maka Q; tidak Q → tidak P.",
      "Jalan tidak basah (tidak Q) → tidak hujan (tidak P)."
    ],
    "distractorAnalysis": "Menjawab \"tidak dapat disimpulkan\" karena tidak mengenali modus tollens.",
    "keyTakeaway": "Tidak hujan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Semua siswa kelas A memakai seragam putih. Dina tidak memakai seragam putih. Kesimpulan yang sah?",
    "options": [
      "Dina siswa kelas A",
      "Dina bukan siswa kelas A",
      "Dina memakai seragam biru",
      "Semua siswa memakai seragam putih"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Pola: semua A adalah B; Dina bukan B.",
      "Karena semua siswa kelas A memakai putih, Dina yang tidak memakai putih pasti bukan siswa kelas A."
    ],
    "distractorAnalysis": "Menjawab \"tidak dapat disimpulkan\" padahal \"semua\" membuat pernyataan berlaku untuk seluruh anggota.",
    "keyTakeaway": "Dina bukan siswa kelas A."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika mesin dingin, motor sulit distarter. Motor mudah distarter. Kesimpulan yang sah?",
    "options": [
      "Mesin tidak dingin",
      "Tidak dapat disimpulkan",
      "Bensin habis",
      "Motor rusak"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Modus tollens: jika P maka Q; tidak Q → tidak P.",
      "Motor mudah distarter (tidak Q) → mesin tidak dingin (tidak P)."
    ],
    "distractorAnalysis": "Menjawab \"mesin dingin\" karena mengira mudah distarter membuktikan premis, padahal itu menyangkal akibatnya.",
    "keyTakeaway": "Mesin tidak dingin."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika rajin belajar, nilai memuaskan. Jika nilai memuaskan, mendapat beasiswa. Ani rajin belajar. Kesimpulan yang sah?",
    "options": [
      "Tidak dapat disimpulkan",
      "Ani hanya mendapat nilai memuaskan",
      "Ani mendapat beasiswa",
      "Beasiswa tidak diperlukan"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Silogisme: P → Q dan Q → R, maka P → R.",
      "Ani rajin belajar (P) → nilai memuaskan (Q) → mendapat beasiswa (R)."
    ],
    "distractorAnalysis": "Berhenti di \"nilai memuaskan\" dan lupa melanjutkan ke premis kedua.",
    "keyTakeaway": "Ani mendapat beasiswa."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika siswa lulus, ia boleh mengikuti wisuda. Budi boleh mengikuti wisuda. Apa yang dapat disimpulkan?",
    "options": [
      "Budi pasti lulus",
      "Wisuda dibatalkan",
      "Budi pasti tidak lulus",
      "Budi belum tentu lulus"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Premis berbentuk jika P maka Q; diketahui Q.",
      "Menegaskan akibat (Q) tidak membuktikan sebab (P), sehingga Budi belum tentu lulus."
    ],
    "distractorAnalysis": "Menjawab \"Budi pasti lulus\" dengan membalik implikasi; itu kekeliruan menegaskan konsekuen.",
    "keyTakeaway": "Budi belum tentu lulus."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Semua anggota tim debat suka membaca. Rina tidak suka membaca. Maka?",
    "options": [
      "Semua yang suka membaca adalah anggota tim debat",
      "Rina suka menulis",
      "Tidak dapat disimpulkan",
      "Rina bukan anggota tim debat"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Semua A adalah B; Rina bukan B.",
      "Jika Rina anggota tim debat, ia pasti suka membaca. Karena tidak, ia bukan anggota."
    ],
    "distractorAnalysis": "Membalik pernyataan \"semua anggota suka membaca\" menjadi \"semua yang suka membaca adalah anggota\".",
    "keyTakeaway": "Rina bukan anggota tim debat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-deduktif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika sebuah bilangan habis dibagi 4, bilangan itu genap. 18 tidak genap. Kesimpulan yang sah?",
    "options": [
      "Semua bilangan genap habis dibagi 4",
      "18 tidak habis dibagi 4",
      "Tidak dapat disimpulkan",
      "18 habis dibagi 4"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Modus tollens: jika habis dibagi 4 (P) maka genap (Q); 18 tidak genap (tidak Q).",
      "Maka 18 tidak habis dibagi 4 (tidak P)."
    ],
    "distractorAnalysis": "Menjawab \"tidak dapat disimpulkan\" karena lupa menerapkan modus tollens.",
    "keyTakeaway": "18 tidak habis dibagi 4."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Berapa hasil dari 36 ÷ 6 + 4 × 2?",
    "options": [
      "12",
      "20",
      "16",
      "14"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Pembagian dan perkalian dikerjakan lebih dulu: 36 ÷ 6 = 6 dan 4 × 2 = 8.",
      "Lalu 6 + 8 = 14."
    ],
    "distractorAnalysis": "Menjawab 20 dengan menjumlahkan 36 ÷ 6 = 6 dan 4 = 10 lalu dikali 2; perkalian dikerjakan sebelum penjumlahan.",
    "keyTakeaway": "Hasilnya 14."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rasio 24 : 36 jika disederhanakan menjadi?",
    "options": [
      "24 : 36",
      "2 : 3",
      "4 : 6",
      "6 : 4"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Faktor persekutuan terbesar 24 dan 36 adalah 12.",
      "24 ÷ 12 = 2 dan 36 ÷ 12 = 3, jadi 2 : 3."
    ],
    "distractorAnalysis": "Menjawab 4 : 6 karena hanya membagi dengan 6; masih bisa disederhanakan lagi.",
    "keyTakeaway": "Rasio sederhananya 2 : 3."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rata-rata dari 8, 10, 12, 14, 16 adalah?",
    "options": [
      "10",
      "12",
      "14",
      "13"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Jumlah = 8 + 10 + 12 + 14 + 16 = 60.",
      "Rata-rata = 60 ÷ 5 = 12."
    ],
    "distractorAnalysis": "Menjawab 14 karena memilih nilai terbesar yang terlihat, bukan membagi jumlah dengan banyak data.",
    "keyTakeaway": "Rata-ratanya 12."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Jika 45% dari suatu bilangan adalah 36, bilangan itu adalah?",
    "options": [
      "45",
      "80",
      "60",
      "72"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Misalkan bilangan = x, maka 0,45x = 36.",
      "x = 36 ÷ 0,45 = 80."
    ],
    "distractorAnalysis": "Menjawab 72 karena mengira 45% sebanding dengan 40%; pembaginya harus 0,45.",
    "keyTakeaway": "Bilangan itu 80."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah pekerjaan selesai oleh 6 pekerja dalam 10 hari. Jika banyak pekerja menjadi 12 dengan kecepatan sama, berapa hari pekerjaan selesai?",
    "options": [
      "20 hari",
      "12 hari",
      "8 hari",
      "5 hari"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Total kerja = 6 × 10 = 60 hari-pekerja.",
      "Dengan 12 pekerja: 60 ÷ 12 = 5 hari."
    ],
    "distractorAnalysis": "Menjawab 20 hari dengan perbandingan senilai; jumlah pekerja dan waktu berbanding terbalik.",
    "keyTakeaway": "Selesai dalam 5 hari."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Harga sebuah baju Rp 150.000 mendapat diskon 30%. Berapa harga yang dibayar?",
    "options": [
      "Rp 45.000",
      "Rp 135.000",
      "Rp 120.000",
      "Rp 105.000"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Diskon = 30% × 150.000 = 45.000.",
      "Harga bayar = 150.000 − 45.000 = 105.000 (atau 150.000 × 0,7)."
    ],
    "distractorAnalysis": "Menjawab Rp 45.000 karena berhenti pada besar diskonnya, bukan harga setelah diskon.",
    "keyTakeaway": "Harga yang dibayar Rp 105.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Jika 3x − 7 = 20, maka nilai x adalah?",
    "options": [
      "13",
      "11",
      "9",
      "7"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "3x − 7 = 20 → 3x = 27.",
      "x = 27 ÷ 3 = 9."
    ],
    "distractorAnalysis": "Menjawab 7 karena salah memindahkan −7 tanpa mengubah tandanya.",
    "keyTakeaway": "Nilai x adalah 9."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pu-kuantitatif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Panjang dan lebar sebuah persegi panjang berbanding 5 : 2. Jika lebarnya 12 cm, panjangnya?",
    "options": [
      "24 cm",
      "28 cm",
      "36 cm",
      "30 cm"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Perbandingan panjang : lebar = 5 : 2.",
      "Lebar 12 cm = 2 bagian → 1 bagian = 6 cm → panjang = 5 × 6 = 30 cm."
    ],
    "distractorAnalysis": "Menjawab 24 cm dengan mengira 12 × 2; harus dicari dulu nilai satu bagian.",
    "keyTakeaway": "Panjangnya 30 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-01",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kata \"anyar\" dalam kalimat \"Sepeda itu masih anyar meski harganya murah\" bermakna?",
    "options": [
      "Lama",
      "Baru",
      "Mahal",
      "Bekas"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "\"Masih anyar\" merujuk pada kondisi sepeda yang dipakai.",
      "Sinonim yang tepat untuk anyar adalah baru."
    ],
    "distractorAnalysis": "Menjawab \"mahal\" karena memakai kontras \"meski harganya murah\"; yang dicari makna katanya, bukan suasana kalimat.",
    "keyTakeaway": "Kata \"anyar\" bermakna baru."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-02",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kata \"cendekia\" dalam kalimat \"Guru itu dihormati karena cendekia\" paling dekat artinya dengan?",
    "options": [
      "Tinggal di kota",
      "Rajin bekerja keras",
      "Ramah kepada semua orang",
      "Cerdas dan berpengetahuan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Cendekia\" adalah kata sifat yang menggambarkan kecerdasan dan pengetahuan.",
      "Yang paling dekat adalah cerdas dan berpengetahuan."
    ],
    "distractorAnalysis": "Menjawab \"raja bekerja keras\" karena cendekia bukan tentang rajin, melainkan kecerdasan.",
    "keyTakeaway": "\"Cendekia\" bermakna cerdas dan berpengetahuan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-03",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kata \"menyapu\" dalam kalimat \"Angin menyapu dedaunan di halaman\" bermakna kiasan?",
    "options": [
      "Menanam kembali dedaunan",
      "Membawa atau menghempaskan seperti sapu",
      "Menghitung jumlah daun",
      "Membersihkan dengan alat sapu"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subjek kalimat adalah \"angin\", bukan orang yang memegang sapu.",
      "Di sini \"menyapu\" berarti menghempaskan dan membawa dedaunan."
    ],
    "distractorAnalysis": "Menjawab \"membersihkan dengan alat sapu\" karena memakai makna harfiah tanpa melihat pelaku kalimat \"angin\".",
    "keyTakeaway": "\"Menyapu\" di sini berarti membawa atau menghempaskan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-04",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kata \"buntung\" dalam kalimat \"Usahanya buntung karena salah mengatur modal\" berarti?",
    "options": [
      "Berkembang",
      "Rugi",
      "Untung",
      "Maju"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "\"Buntung\" dipakai untuk usaha yang gagal sehingga merugi.",
      "Kata itu berlawanan dengan untung."
    ],
    "distractorAnalysis": "Menjawab \"untung\" karena lupa kata \"buntung\" bermakna negatif.",
    "keyTakeaway": "\"Buntung\" bermakna rugi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-05",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"membara\" dalam kalimat \"Semangat pemuda itu membara setelah mendengar cerita pahlawan\" bermakna?",
    "options": [
      "Menyala dengan hebat",
      "Tenang tanpa reaksi",
      "Redup dan lemah",
      "Berdetak kencang saja"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "\"Membara\" mengacu pada api yang menyala besar.",
      "Dalam kalimat, kata itu menggambarkan semangat yang sangat kuat."
    ],
    "distractorAnalysis": "Menjawab \"berdetak kencang\" karena menebak konteks tubuh, bukan makna kata.",
    "keyTakeaway": "\"Membara\" berarti menyala dengan hebat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-06",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kalimat \"Rapat itu berjalan alot\" memiliki makna \"alot\" yang paling dekat dengan?",
    "options": [
      "Selesai sangat cepat",
      "Penuh konsumsi",
      "Diadakan di luar ruangan",
      "Sulit mencapai kesepakatan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Alot\" menggambarkan perdebatan yang keras dan sulit diselesaikan.",
      "Yang paling dekat: sulit mencapai kesepakatan."
    ],
    "distractorAnalysis": "Menjawab \"selesai sangat cepat\" karena mengira rapat selalu lancar; alot justru menyiratkan kesulitan.",
    "keyTakeaway": "\"Alot\" berarti sulit mencapai kesepakatan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-07",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"gempita\" dalam kalimat \"Pesta rakyat berlangsung gempita\" paling dekat dengan?",
    "options": [
      "Berlangsung singkat",
      "Penuh masalah",
      "Sederhana dan hening",
      "Ramai dan meriah"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Gempita\" menggambarkan suasana yang ramai dan meriah.",
      "Kata itu berlawanan dengan sunyi."
    ],
    "distractorAnalysis": "Menjawab \"sederhana dan hening\" karena mengira pesta selalu tenang; gempita justru bermakna meriah.",
    "keyTakeaway": "\"Gempita\" berarti ramai dan meriah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-08",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Pernyataan pertama: \"Sungai itu keruh setelah hujan deras.\" Pernyataan kedua: \"Air sungai berwarna cokelat.\" Hubungan kedua pernyataan itu adalah?",
    "options": [
      "Kedua pernyataan saling bertentangan",
      "Kedua pernyataan saling menguatkan",
      "Pernyataan pertama menyangkal yang kedua",
      "Pernyataan kedua tidak berhubungan sama sekali"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Keruh dan berwarna cokelat sama-sama menggambarkan air yang tidak jernih.",
      "Kedua pernyataan tidak bertentangan dan saling mendukung."
    ],
    "distractorAnalysis": "Menjawab \"bertentangan\" karena mengira warna cokelat tidak berhubungan dengan keruh.",
    "keyTakeaway": "Kedua pernyataan saling menguatkan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-09",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat: \"Ia sudah berjanji datang. Namun, sampai malam ia belum muncul.\" Kata \"namun\" pada kalimat itu menunjukkan?",
    "options": [
      "Sebab ia tidak datang",
      "Tambahan informasi",
      "Penegasan bahwa ia datang",
      "Pertentangan dengan janjinya"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kata \"namun\" menandai hubungan pertentangan.",
      "Janji datang bertentangan dengan kenyataan belum muncul."
    ],
    "distractorAnalysis": "Menjawab \"sebab ia tidak datang\" karena \"namun\" bukan konjungsi sebab melainkan pertentangan.",
    "keyTakeaway": "\"Namun\" menunjukkan pertentangan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-10",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dua kalimat: \"Jembatan desa baru selesai dibangun.\" \"Warga kini bisa menyeberang lebih cepat.\" Hubungan yang paling tepat antara keduanya?",
    "options": [
      "Sebab dan akibat",
      "Pilihan",
      "Pertentangan",
      "Pengulangan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat pertama menyebut selesainya jembatan, kalimat kedua menyebut dampaknya.",
      "Hubungannya sebab dan akibat."
    ],
    "distractorAnalysis": "Menjawab \"perbandingan\" karena ada kata \"lebih cepat\"; \"lebih cepat\" di sini akibat, bukan membandingkan dua hal.",
    "keyTakeaway": "Hubungannya sebab dan akibat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-11",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat: \"Sekolah itu menambah buku perpustakaan. Selain itu, sekolah menyediakan ruang baca yang nyaman.\" Kata \"selain itu\" berfungsi?",
    "options": [
      "Menyatakan pertentangan",
      "Menyatakan pilihan",
      "Menambahkan informasi",
      "Menyatakan sebab"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "\"Selain itu\" menandai penambahan informasi.",
      "Kalimat kedua melengkapi kalimat pertama."
    ],
    "distractorAnalysis": "Menjawab \"menyatakan sebab\" karena keliru mengira kedekatan kalimat berarti hubungan sebab.",
    "keyTakeaway": "\"Selain itu\" menambahkan informasi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-12",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat: \"Penelitian ini belum menyimpulkan bahwa kopi menyehatkan; hasilnya baru menunjukkan korelasi.\" Maksud kalimat itu adalah?",
    "options": [
      "Penelitian belum membuktikan hubungan sebab-akibat",
      "Penelitian membuktikan kopi berbahaya",
      "Penelitian membuktikan kopi menyehatkan",
      "Korelasi selalu berarti sebab-akibat"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kata \"baru\" menandakan hasil masih terbatas pada korelasi.",
      "Korelasi tidak otomatis membuktikan sebab-akibat."
    ],
    "distractorAnalysis": "Menjawab \"membuktikan kopi menyehatkan\" karena melewati kata \"belum\".",
    "keyTakeaway": "Penelitian belum membuktikan hubungan sebab-akibat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-13",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Teks: \"Kebun itu dirawat tiga penjaga. Penjaga A menyiram pagi, penjaga B menyiangi rumput, penjaga C memeriksa hama. Panen tahun ini meningkat.\" Simpulan yang paling didukung teks?",
    "options": [
      "Hama pasti tidak ada di kebun",
      "Kebun tidak pernah dirawat",
      "Penjaga C penyebab panen meningkat",
      "Perawatan oleh tiga penjaga bertepatan dengan panen meningkat"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut tiga tugas perawatan dan panen yang meningkat.",
      "Teks tidak membuktikan satu penjaga sebagai penyebab tunggal; yang didukung hanya hubungan waktu."
    ],
    "distractorAnalysis": "Menjawab \"pasti karena penjaga A\" karena memilih satu pelaku padahal teks menyebut tiga tugas bersama.",
    "keyTakeaway": "Perawatan tiga penjaga bertepatan dengan panen meningkat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-14",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Teks: \"Survei terhadap 200 siswa menemukan 120 siswa lebih suka belajar malam. Namun, survei hanya dilakukan di satu sekolah.\" Saran penilaian yang paling tepat?",
    "options": [
      "Hasil berlaku untuk semua siswa di dunia",
      "90 siswa suka belajar malam",
      "Hasil boleh dilaporkan dengan catatan cakupannya terbatas",
      "Survei tidak memiliki hasil karena hanya satu sekolah"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyebut 120 dari 200 siswa (60%) dan batasan satu sekolah.",
      "Kesimpulan harus jujur menyebut batasan cakupannya, bisa dilaporkan terbatas."
    ],
    "distractorAnalysis": "Menjawab \"berlaku untuk semua siswa di dunia\" dengan melebih-lebihkan sampel satu sekolah.",
    "keyTakeaway": "Hasil boleh dilaporkan dengan catatan cakupannya terbatas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-15",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Teks: \"Sebagian peserta lomba berasal dari luar kota. Semua peserta luar kota menginap di asrama.\" Simpulan yang sah?",
    "options": [
      "Semua peserta dari dalam kota",
      "Peserta luar kota tidak makan di asrama",
      "Tidak ada peserta yang menginap",
      "Peserta luar kota menginap di asrama"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Premis kedua: semua peserta luar kota menginap di asrama.",
      "Yang sah hanya yang berlaku untuk kelompok \"peserta luar kota\", bukan semua peserta."
    ],
    "distractorAnalysis": "Menjawab \"semua peserta menginap\" karena memperluas \"sebagian\" menjadi \"semua\".",
    "keyTakeaway": "Peserta luar kota menginap di asrama."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-16",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"getir\" dalam kalimat \"Ia harus menelan kenyataan getir itu\" bermakna?",
    "options": [
      "Hangat dan nyaman",
      "Netral tanpa rasa",
      "Pahit dan menyakitkan",
      "Asin dan segar"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "\"Getir\" secara harfiah berarti pahit.",
      "Dalam kalimat, kata itu menggambarkan kenyataan yang menyakitkan."
    ],
    "distractorAnalysis": "Menjawab \"manis dan menyenangkan\" karena mengira \"menelan\" selalu berarti menerima dengan senang.",
    "keyTakeaway": "\"Getir\" bermakna pahit dan menyakitkan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-18",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Perpustakaan sekolah menambah koleksi buku cerita. Jumlah siswa yang meminjam buku meningkat.\" Pernyataan yang paling tepat?",
    "options": [
      "Buku cerita tidak pernah dibaca",
      "Perpustakaan ditutup",
      "Jumlah peminjam meningkat setelah koleksi bertambah",
      "Siswa dilarang meminjam"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyebut penambahan koleksi dan jumlah peminjam meningkat.",
      "Hubungan waktu yang didukung teks adalah penambahan koleksi lalu peminjam meningkat."
    ],
    "distractorAnalysis": "Menjawab \"tidak pernah dibaca\" karena mengabaikan kalimat kedua tentang peminjam.",
    "keyTakeaway": "Jumlah peminjam meningkat setelah koleksi bertambah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-ppu-19",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat: \"Ia tidak hadir bukan karena sakit, melainkan karena harus bekerja.\" Penekanan kalimat itu adalah?",
    "options": [
      "Sebab ketidakhadirannya adalah bekerja",
      "Ia tidak bekerja",
      "Ia sakit",
      "Ia hadir meski sakit"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Konjungsi \"bukan ... melainkan ...\" menegaskan pernyataan kedua.",
      "Yang ditekankan: alasan bekerja, bukan sakit."
    ],
    "distractorAnalysis": "Menjawab \"sakit\" karena berhenti di bagian pertama kalimat; \"bukan\" menolak bagian itu.",
    "keyTakeaway": "Sebab ketidakhadirannya adalah bekerja."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-01",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Membaca buku setiap hari memperkaya kosakata. Kosakata yang luas memudahkan seseorang memahami bacaan sulit.\" Gagasan utama teks tersebut adalah?",
    "options": [
      "Membaca setiap hari bermanfaat bagi keterampilan berbahasa",
      "Membaca buku hanya untuk hiburan",
      "Kosakata luas menghalangi pemahaman",
      "Setiap orang harus menulis buku"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat pertama menyebut manfaat membaca, kalimat kedua menyebut manfaat kosakata luas.",
      "Keduanya mengarah pada manfaat membaca bagi kemampuan berbahasa."
    ],
    "distractorAnalysis": "Menjawab \"kosakata luas menghalangi pemahaman\" karena kata \"memudahkan\" dikira \"menghalangi\".",
    "keyTakeaway": "Gagasan utamanya: membaca setiap hari bermanfaat bagi keterampilan berbahasa."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-02",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Sampah plastik yang dibuang ke sungai menyumbat aliran air. Saat hujan, air sungai meluap ke permukiman warga.\" Kalimat penutup yang paling sesuai untuk teks tersebut adalah?",
    "options": [
      "Karena itu, membuang sampah ke sungai harus dihindari",
      "Karena itu, warga sebaiknya membuang sampah ke sungai",
      "Kesimpulannya, sungai tidak pernah meluap",
      "Sebab itu, hujan tidak perlu diwaspadai"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menjelaskan sebab (sampah menyumbat) dan akibat (banjir).",
      "Penutup logisnya berupa saran menghindari membuang sampah ke sungai."
    ],
    "distractorAnalysis": "Menjawab \"warga sebaiknya membuang sampah ke sungai\" karena mengabaikan akibat yang dijelaskan teks.",
    "keyTakeaway": "Penutup yang sesuai: membuang sampah ke sungai harus dihindari."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-03",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Sekolah memperkenalkan jam literasi selama 15 menit sebelum pelajaran dimulai. Guru melaporkan siswa lebih tenang mengikuti pelajaran setelah kegiatan itu.\" Gagasan utama teks?",
    "options": [
      "Jam literasi membuat siswa lebih gaduh",
      "Kegiatan literasi singkat bermanfaat bagi suasana belajar",
      "Siswa tidak pernah membaca",
      "Pelajaran dimulai lebih pagi tanpa kegiatan"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menyebut kegiatan literasi singkat dan kesan guru bahwa siswa lebih tenang.",
      "Gagasan utamanya manfaat kegiatan literasi bagi suasana belajar."
    ],
    "distractorAnalysis": "Menjawab \"membuat siswa lebih gaduh\" karena mengabaikan kata \"lebih tenang\".",
    "keyTakeaway": "Gagasan utamanya: kegiatan literasi singkat bermanfaat bagi suasana belajar."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-04",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Kota membangun taman di bekas lahan kosong. Warga kini memanfaatkannya untuk berolahraga pada pagi hari.\" Simpulan yang paling sesuai?",
    "options": [
      "Lahan kosong kini ditutup untuk umum",
      "Taman memberi tempat olahraga bagi warga",
      "Taman membuat warga berhenti berolahraga",
      "Warga berolahraga di dalam gedung"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menyebut taman di lahan kosong dan pemanfaatannya untuk olahraga.",
      "Simpulan logisnya: taman memberi tempat olahraga bagi warga."
    ],
    "distractorAnalysis": "Menjawab \"lahan kosong ditutup untuk umum\" padahal teks menyebut warga memanfaatkannya.",
    "keyTakeaway": "Simpulannya: taman memberi tempat olahraga bagi warga."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-05",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Sebuah riset menemukan bahwa siswa yang tidur kurang dari enam jam lebih sering mengantuk di kelas. Riset itu mengimbau jam tidur cukup.\" Kalimat yang paling tepat sebagai gagasan utama?",
    "options": [
      "Kurang tidur berkaitan dengan kantuk siswa di kelas",
      "Kantuk tidak berkaitan dengan tidur",
      "Siswa tidak perlu tidur",
      "Riset melarang siswa tidur"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menghubungkan kurang tidur dengan sering mengantuk di kelas.",
      "Itulah gagasan utamanya."
    ],
    "distractorAnalysis": "Menjawab \"kantuk tidak berkaitan dengan tidur\" karena berlawanan dengan temuan teks.",
    "keyTakeaway": "Gagasan utamanya: kurang tidur berkaitan dengan kantuk siswa di kelas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-06",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Harga sayuran naik karena pasokan dari petani berkurang. Sebagian pembeli beralih ke pasar lain.\" Hubungan kedua kalimat tersebut adalah?",
    "options": [
      "Sebab dan akibat",
      "Pertentangan",
      "Perincian",
      "Perbandingan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat pertama menyebut sebab (pasokan berkurang), kalimat kedua menyebut akibat (pembeli beralih).",
      "Hubungannya sebab-akibat."
    ],
    "distractorAnalysis": "Menjawab \"pertentangan\" karena ada perpindahan pembeli; perpindahan itu akibat, bukan pertentangan.",
    "keyTakeaway": "Hubungannya sebab dan akibat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-07",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Sebagian sekolah kini membatasi penggunaan ponsel saat pelajaran. Mereka beralasan ponsel mengganggu konsentrasi. Namun, sebagian guru memanfaatkan ponsel untuk kuis daring.\" Gagasan utama teks?",
    "options": [
      "Semua guru menolak ponsel",
      "Ponsel tidak pernah mengganggu konsentrasi",
      "Pembatasan ponsel di sekolah memiliki alasan dari dua sisi",
      "Sekolah melarang semua teknologi"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyajikan alasan pembatasan (mengganggu konsentrasi) dan alasan pemanfaatan (kuis daring).",
      "Gagasan utamanya: pembatasan ponsel punya dua pandangan."
    ],
    "distractorAnalysis": "Menjawab \"semua guru menolak ponsel\" karena kata \"namun\" menunjukkan pandangan lain.",
    "keyTakeaway": "Gagasan utamanya: pembatasan ponsel di sekolah memiliki alasan dari dua sisi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-08",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Sampah organik dapat diubah menjadi kompos. Prosesnya membutuhkan wadah, sampah dapur, dan waktu sekitar dua minggu. Hasil kompos dapat dipakai untuk tanaman di rumah.\" Kalimat pertama teks tersebut berfungsi sebagai?",
    "options": [
      "Gagasan utama yang menjelaskan topik teks",
      "Kalimat tanya",
      "Kalimat perintah",
      "Kalimat penutup"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat pertama menyebut inti topik: sampah organik dapat menjadi kompos.",
      "Kalimat berikutnya menjelaskan proses dan hasilnya."
    ],
    "distractorAnalysis": "Menjawab \"kalimat penutup\" karena kalimat pertama justru membuka topik, bukan menutupnya.",
    "keyTakeaway": "Kalimat pertama berfungsi sebagai gagasan utama."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-09",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Ia berangkat ke sekolah, lalu ia mengerjakan tugas.\" Agar lebih efektif, kalimat itu dapat disunting menjadi?",
    "options": [
      "Berangkat ke sekolah ia lalu mengerjakan tugas",
      "Ia berangkat ke sekolah lalu ia mengerjakan tugas dengan tergesa-gesa.",
      "Ia berangkat dan lalu ke sekolah mengerjakan tugas.",
      "Ia berangkat ke sekolah, lalu mengerjakan tugas."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subjek \"ia\" diulang pada klausa kedua padahal sudah jelas.",
      "Menghapus \"ia\" pada klausa kedua membuat kalimat hemat dan tetap jelas."
    ],
    "distractorAnalysis": "Mengira mengulang subjek membuat kalimat lebih jelas; pengulangan yang tidak perlu justru tidak hemat.",
    "keyTakeaway": "Kalimat yang efektif: \"Ia berangkat ke sekolah, lalu mengerjakan tugas.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-10",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat: \"Karena hujan deras, maka acara ditunda.\" Perbaikan yang paling tepat adalah?",
    "options": [
      "Karena hujan deras, maka acara pun ditunda.",
      "Karena hujan deras, acara ditunda.",
      "Karena hujan deras maka acara ditunda.",
      "Hujan deras, karena maka acara ditunda."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Konjungsi \"karena\" dan \"maka\" tidak dipakai bersamaan karena keduanya menandai hubungan sebab-akibat.",
      "Cukup salah satu: \"Karena hujan deras, acara ditunda.\""
    ],
    "distractorAnalysis": "Membiarkan \"karena ... maka ...\" berdampingan; pemakaian keduanya sekaligus tidak baku.",
    "keyTakeaway": "Perbaikannya: \"Karena hujan deras, acara ditunda.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-11",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Susunan kalimat yang tepat untuk paragraf deskripsi singkat tentang pantai adalah?",
    "options": [
      "Pasir putih membentang di tepi pantai. Ombak kecil berdebur lembut. Di kejauhan, perahu nelayan tampak berlayar.",
      "Di kejauhan, perahu nelayan tampak berlayar. Ombak kecil berdebur lembut. Pasir putih membentang di tepi pantai.",
      "Ombak kecil berdebur lembut. Pasir putih membentang di tepi pantai. Perahu nelayan tampak berlayar di kejauhan.",
      "Pasir putih membentang di tepi pantai, ombak kecil."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Deskripsi yang baik menyajikan urutan ruang dari dekat ke jauh.",
      "Pasir (dekat) → ombak (sedang) → perahu di kejauhan ditambah pengamatan yang utuh."
    ],
    "distractorAnalysis": "Membuat kalimat tidak lengkap seperti \"Pantai tampak. Pasir putih. Ombak kecil.\" karena tidak memiliki struktur minimal subjek-predikat.",
    "keyTakeaway": "Susunan yang paling runtut: pasir, ombak, lalu perahu di kejauhan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-13",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat: \"Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.\" Manakah kalimat yang paling efektif melaporkan temuan itu?",
    "options": [
      "Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.",
      "Peneliti adalah penemu dari kualitas tidur yang memengaruhi daya fokus siswa.",
      "Peneliti menemukan kalau bahwa kualitas tidur memengaruhi daya fokus siswa.",
      "Peneliti dapat menemukan bahwa kualitas tidur memengaruhi daya fokus siswa."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat pertama: subjek jelas (Peneliti), predikat (menemukan), objek berupa klausa yang jelas.",
      "Bentuk lain berbelit (\"yang\", \"dari\") atau menambah kata keterangan/konjungsi yang salah."
    ],
    "distractorAnalysis": "Memilih kalimat terpanjang karena mengira lebih banyak kata berarti lebih ilmiah.",
    "keyTakeaway": "Kalimat yang efektif: \"Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-15",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Manakah penulisan kata yang baku?",
    "options": [
      "Aktifitas",
      "Aktifitas-nya",
      "Aktiviti",
      "Aktivitas"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kata baku dalam bahasa Indonesia adalah \"aktivitas\" (dari active).",
      "Penulisan lain salah karena mengikuti bunyi atau bentuk tidak baku."
    ],
    "distractorAnalysis": "Menjawab \"aktifitas\" karena mengira mengikuti kata \"aktif\"; bentuk bakunya tetap \"aktivitas\".",
    "keyTakeaway": "Penulisan baku: aktivitas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-16",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kalimat \"Ia mundur ke belakang saat melihat petugas.\" perlu disunting karena?",
    "options": [
      "Kata \"petugas\" seharusnya diawali huruf kecil",
      "Tidak ada subjek",
      "Kalimat itu sudah benar",
      "Kata \"mundur\" sudah berarti bergerak ke belakang sehingga \"ke belakang\" berlebihan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Mundur\" sudah bermakna bergerak ke arah belakang.",
      "Menambahkan \"ke belakang\" membuat pemborosan; cukup \"Ia mundur saat melihat petugas.\""
    ],
    "distractorAnalysis": "Membiarkan kalimat karena mengira \"mundur ke belakang\" lazim; pemakaian ganda makna seperti ini tidak efektif.",
    "keyTakeaway": "Alasannya: \"mundur\" dan \"ke belakang\" memiliki makna yang sama."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-17",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Manakah penulisan kata yang baku untuk kegiatan yang dilakukan secara nyata dan berulang?",
    "options": [
      "prakteik",
      "praktiek",
      "praktik",
      "prakteknya"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kata baku dalam bahasa Indonesia adalah \"praktik\".",
      "Bentuk \"praktek\" tidak baku meskipun sering dipakai."
    ],
    "distractorAnalysis": "Menjawab \"praktek\" karena terbiasa dipakai sehari-hari; bentuk bakunya tetap \"praktik\".",
    "keyTakeaway": "Penulisan baku: praktik."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-18",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Ia mengatakan bahwa dia tidak setuju\" dapat disunting menjadi lebih ringkas dengan cara?",
    "options": [
      "Menghapus \"bahwa\" sehingga menjadi \"Ia mengatakan dia tidak setuju\"",
      "Menambahkan \"bahwa\" menjadi \"Ia mengatakan bahwa bahwa dia tidak setuju\"",
      "Mengulang \"dia\" menjadi \"dia dia\"",
      "Mengganti \"tidak setuju\" menjadi \"tidak tidak setuju\""
    ],
    "correctIndex": 0,
    "stepByStep": [
      "\"Bahwa\" dapat dihilangkan ketika klausa berikutnya sudah jelas.",
      "Kalimat menjadi hemat: \"Ia mengatakan dia tidak setuju.\""
    ],
    "distractorAnalysis": "Menghapus \"Ia\" sehingga kalimat kehilangan subjek.",
    "keyTakeaway": "Cara menyuntingnya: hilangkan \"bahwa\"."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-19",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat \"Mereka saling tolong-menolong di antara satu sama lain.\" perlu disunting karena?",
    "options": [
      "Tidak ada predikat",
      "Kata \"menolong\" seharusnya \"ditolong\"",
      "Kata \"mereka\" seharusnya diganti \"kita\"",
      "Pemakaian \"saling\" dan \"satu sama lain\" sekaligus menyatakan makna timbal balik yang sama"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Saling\" sudah menyatakan hubungan timbal balik, begitu pula \"satu sama lain\".",
      "Cukup salah satu: \"Mereka saling menolong.\" atau \"Mereka tolong-menolong.\""
    ],
    "distractorAnalysis": "Mengira kalimat sudah benar; kata \"saling\" dan \"satu sama lain\" berlebihan bila dipakai bersamaan.",
    "keyTakeaway": "Perlu disunting karena makna timbal balik dinyatakan dua kali."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pbm-20",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat \"Karena harga naik, akhirnya pembeli menunda pembelian.\" Bagian yang sebaiknya dihapus agar lebih efektif adalah?",
    "options": [
      "kata \"naik\"",
      "kata \"karena\"",
      "kata \"harga\"",
      "kata \"akhirnya\""
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Karena ... akhirnya ...\" berlebihan menandai akibat.",
      "Cukup \"Karena harga naik, pembeli menunda pembelian.\""
    ],
    "distractorAnalysis": "Menghapus \"karena\" sehingga hubungan sebab-akibat hilang.",
    "keyTakeaway": "Bagian yang dihapus: \"akhirnya\"."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hasil dari 20 − 12 ÷ 4 + 3 adalah?",
    "options": [
      "14",
      "17",
      "23",
      "20"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kerjakan pembagian lebih dulu: 12 ÷ 4 = 3.",
      "20 − 3 + 3 = 20."
    ],
    "distractorAnalysis": "Menjawab 5 dengan mengerjakan 20 − 12 lebih dulu lalu membagi 4; pembagian harus dikerjakan dulu.",
    "keyTakeaway": "Hasilnya 20."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-02",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Bentuk pecahan dari 0,625 adalah?",
    "options": [
      "5/8",
      "5/6",
      "6/25",
      "62/100"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "0,625 = 625/1000.",
      "Bagi pembilang dan penyebut dengan 125: 625 ÷ 125 = 5 dan 1000 ÷ 125 = 8 → 5/8."
    ],
    "distractorAnalysis": "Menjawab 62/100 karena membaca angka di belakang koma tanpa menyederhanakan dengan benar.",
    "keyTakeaway": "Pecahannya 5/8."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rasio siswa laki-laki dan perempuan di suatu kelas adalah 3 : 5. Jika jumlah siswa 40, berapa siswa laki-laki?",
    "options": [
      "20",
      "24",
      "25",
      "15"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Jumlah bagian = 3 + 5 = 8.",
      "Satu bagian = 40 ÷ 8 = 5, lalu laki-laki = 3 × 5 = 15."
    ],
    "distractorAnalysis": "Menjawab 25 karena memakai 5 bagian (perempuan); laki-laki adalah 3 bagian → 3 × 5 = 15.",
    "keyTakeaway": "Siswa laki-laki 15 orang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-04",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Nilai dari 3⁴ adalah?",
    "options": [
      "27",
      "12",
      "243",
      "81"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "3⁴ = 3 × 3 × 3 × 3.",
      "3 × 3 = 9, 9 × 3 = 27, 27 × 3 = 81."
    ],
    "distractorAnalysis": "Menjawab 12 dengan mengalikan 3 × 4; pangkat berarti perkalian berulang.",
    "keyTakeaway": "3⁴ = 81."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-05",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah barang berharga Rp 80.000 diskon 15%, lalu dikenai pajak 10% dari harga setelah diskon. Berapa harga akhir?",
    "options": [
      "Rp 68.000",
      "Rp 72.000",
      "Rp 76.000",
      "Rp 74.800"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Harga setelah diskon = 80.000 × 0,85 = 68.000.",
      "Ditambah pajak 10%: 68.000 × 1,10 = 74.800."
    ],
    "distractorAnalysis": "Menjawab Rp 76.000 dengan mengira diskon 15% lalu pajak 10% dihitung dari harga awal; pajak dihitung dari harga setelah diskon.",
    "keyTakeaway": "Harga akhirnya Rp 74.800."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-06",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Bilangan 3/4 dinyatakan dalam persen menjadi?",
    "options": [
      "80%",
      "34%",
      "75%",
      "43%"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "3/4 = 0,75.",
      "0,75 × 100% = 75%."
    ],
    "distractorAnalysis": "Menjawab 34% karena membaca 3/4 sebagai angka 34, bukan membagi 3 dengan 4.",
    "keyTakeaway": "3/4 sama dengan 75%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-09",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Diketahui fungsi f(x) = 5 − 2x. Nilai f(−3) adalah?",
    "options": [
      "1",
      "2",
      "6",
      "11"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Substitusi x = −3: f(−3) = 5 − 2(−3).",
      "= 5 + 6 = 11."
    ],
    "distractorAnalysis": "Menjawab −1 karena menghitung 5 − 2 × 3 = −1; substitusi x = −3 harus mengalikan −2 dengan −3 sehingga menjadi +6.",
    "keyTakeaway": "Nilai f(−3) = 11."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-10",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Jika 2x + 3 = 4x − 7, maka nilai x adalah?",
    "options": [
      "4",
      "10",
      "5",
      "7"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "2x + 3 = 4x − 7 → 3 + 7 = 4x − 2x.",
      "10 = 2x → x = 5."
    ],
    "distractorAnalysis": "Menjawab 2 karena salah memindahkan ruas tanpa membalik tanda.",
    "keyTakeaway": "Nilai x adalah 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-12",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sistem persamaan x + y = 12 dan x − y = 4. Nilai x dan y adalah?",
    "options": [
      "x = 7, y = 5",
      "x = 8, y = 4",
      "x = 6, y = 6",
      "x = 4, y = 8"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Jumlahkan kedua persamaan: 2x = 16 → x = 8.",
      "Substitusi x = 8 ke x + y = 12 → y = 4."
    ],
    "distractorAnalysis": "Menjawab x = 4, y = 8 karena tertukar saat mengurangi; jumlah persamaan memberi 2x, bukan 2y.",
    "keyTakeaway": "x = 8 dan y = 4."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-13",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Keliling persegi panjang dengan panjang 12 cm dan lebar 5 cm adalah?",
    "options": [
      "24 cm",
      "60 cm",
      "30 cm",
      "34 cm"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Keliling = 2 × (panjang + lebar).",
      "= 2 × (12 + 5) = 2 × 17 = 34 cm."
    ],
    "distractorAnalysis": "Menjawab 60 cm karena menghitung luas (12 × 5), bukan keliling.",
    "keyTakeaway": "Kelilingnya 34 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-14",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Luas segitiga dengan alas 10 cm dan tinggi 6 cm adalah?",
    "options": [
      "60 cm²",
      "30 cm²",
      "36 cm²",
      "16 cm²"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Luas segitiga = ½ × alas × tinggi.",
      "= ½ × 10 × 6 = 30 cm²."
    ],
    "distractorAnalysis": "Menjawab 60 cm² karena lupa mengalikan ½.",
    "keyTakeaway": "Luasnya 30 cm²."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-16",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Median dari data 4, 9, 2, 7, 5 adalah?",
    "options": [
      "9",
      "6",
      "4",
      "5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Urutkan data: 2, 4, 5, 7, 9.",
      "Nilai tengah (data ke-3) adalah 5."
    ],
    "distractorAnalysis": "Menjawab 7 karena mengambil data ke-4 setelah diurutkan, bukan nilai tengah.",
    "keyTakeaway": "Mediannya 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pk-18",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sebuah dadu dilempar sekali. Peluang muncul angka lebih dari 4 adalah?",
    "options": [
      "2/3",
      "1/2",
      "5/6",
      "1/3"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Angka dadu lebih dari 4: 5 dan 6 → 2 kemungkinan dari 6.",
      "Peluang = 2/6 = 1/3."
    ],
    "distractorAnalysis": "Menjawab 1/2 karena mengira \"lebih dari 4\" berarti tiga angka; hanya 5 dan 6.",
    "keyTakeaway": "Peluangnya 1/3."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-01",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Penelitian di sebuah desa membandingkan dua kelompok rumah. Kelompok yang memakai air filtrasi melaporkan diare lebih jarang daripada kelompok yang memakai air sumur tanpa filtrasi. Peneliti belum memeriksa apakah kedua kelompok juga berbeda pola makan. Laporan itu menegaskan perlunya penelitian lanjutan.",
    "stem": "Berdasarkan teks penelitian air, pernyataan mana yang didukung bukti?",
    "options": [
      "Kelompok air sumur lebih sehat",
      "Kedua kelompok tidak mencuci tangan",
      "Air sumur tanpa filtrasi lebih sering menimbulkan diare pada kelompok tersebut",
      "Pola makan kedua kelompok sudah diperiksa lengkap"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyebut kelompok air filtrasi melaporkan diare lebih jarang.",
      "Kebalikannya, kelompok air sumur tanpa filtrasi lebih sering mengalami diare."
    ],
    "distractorAnalysis": "Menjawab \"air filtrasi membuat semua penyakit hilang\" karena teks hanya menyebut diare, bukan semua penyakit.",
    "keyTakeaway": "Pernyataan yang didukung: kelompok tanpa filtrasi sakit lebih sering."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-02",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Penelitian di sebuah desa membandingkan dua kelompok rumah. Kelompok yang memakai air filtrasi melaporkan diare lebih jarang daripada kelompok yang memakai air sumur tanpa filtrasi. Peneliti belum memeriksa apakah kedua kelompok juga berbeda pola makan. Laporan itu menegaskan perlunya penelitian lanjutan.",
    "stem": "Apa tujuan penulis menyebut \"penelitian lanjutan\" pada akhir teks?",
    "options": [
      "Menyatakan hasil penelitian tidak berguna",
      "Mengajak pembaca untuk tidak percaya penelitian",
      "Menyatakan penelitian sudah selesai sempurna",
      "Menekankan bahwa kesimpulan awal masih perlu diperkuat"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat terakhir menyebut perlunya penelitian lanjutan.",
      "Itu tanda bahwa penulis menekankan kehati-hatian dalam menarik kesimpulan."
    ],
    "distractorAnalysis": "Menjawab \"penelitian sudah selesai sempurna\" yang berlawanan dengan kata \"lanjutan\".",
    "keyTakeaway": "Tujuannya: menekankan kesimpulan awal masih perlu diperkuat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-03",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Sebuah sekolah mengadakan kelas literasi setiap Sabtu. Catatan sekolah menunjukkan siswa yang mengikuti kelas membaca lebih banyak buku. Namun, siswa yang tidak mengikuti kelas juga melaporkan bacaan yang bertambah. Sekolah tidak menyebut kelas itu satu-satunya penyebab.",
    "stem": "Berdasarkan teks sekolah, berapa minggu sekali kelas literasi diadakan?",
    "options": [
      "Tidak disebutkan",
      "Setiap hari",
      "Satu kali seminggu",
      "Sebulan sekali"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyebut \"setiap Sabtu\".",
      "Setiap Sabtu berarti satu kali setiap minggu."
    ],
    "distractorAnalysis": "Menjawab \"tidak disebutkan\" karena melewatkan frasa \"setiap Sabtu\".",
    "keyTakeaway": "Kelas diadakan satu kali seminggu."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-04",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Berdasarkan catatan dinas kebersihan, volume sampah plastik di kota naik 12% dalam setahun. Dinas memperingatkan bahwa tempat pembuangan akhir hanya tersisa untuk dua tahun. Sebagian warga mulai memilah sampah di rumah.",
    "stem": "Berdasarkan catatan dinas, berapa persen kenaikan volume sampah plastik dalam setahun?",
    "options": [
      "20%",
      "12%",
      "30%",
      "2%"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menulis \"volume sampah plastik di kota naik 12% dalam setahun\".",
      "Angkanya 12%."
    ],
    "distractorAnalysis": "Menjawab 20% karena mengira angka \"dua tahun\" adalah persentase; itu sisa waktu TPA.",
    "keyTakeaway": "Kenaikan 12%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-05",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Berdasarkan catatan dinas kebersihan, volume sampah plastik di kota naik 12% dalam setahun. Dinas memperingatkan bahwa tempat pembuangan akhir hanya tersisa untuk dua tahun. Sebagian warga mulai memilah sampah di rumah.",
    "stem": "Berdasarkan teks, apa yang dilakukan sebagian warga?",
    "options": [
      "Memindahkan tempat tinggal",
      "Menuntut penutupan dinas",
      "Membakar TPA",
      "Menerapkan pemilahan sampah di rumah"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat terakhir: \"Sebagian warga mulai memilah sampah di rumah.\"",
      "Pernyataan yang didukung: memilah sampah di rumah."
    ],
    "distractorAnalysis": "Menjawab \"membakar TPA\" karena kata TPA muncul di teks, tetapi tidak ada tindakan membakar.",
    "keyTakeaway": "Warga mulai memilah sampah di rumah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-06",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Berdasarkan catatan dinas kebersihan, volume sampah plastik di kota naik 12% dalam setahun. Dinas memperingatkan bahwa tempat pembuangan akhir hanya tersisa untuk dua tahun. Sebagian warga mulai memilah sampah di rumah.",
    "stem": "Apa yang dapat disimpulkan tentang tempat pembuangan akhir?",
    "options": [
      "TPA diperkirakan tidak dapat menampung sampah dalam jangka panjang",
      "TPA sudah ditutup tahun lalu",
      "TPA dibangun ulang",
      "TPA menambah luas setiap tahun"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Dinas mengatakan TPA hanya tersisa untuk dua tahun.",
      "Itu berarti kapasitasnya akan habis dalam jangka panjang bila tidak ada perubahan."
    ],
    "distractorAnalysis": "Menjawab \"sudah ditutup\" padahal teks menyebut \"tersisa untuk dua tahun\".",
    "keyTakeaway": "TPA diperkirakan habis kapasitasnya."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-07",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Survei terhadap 300 mahasiswa menemukan 40% responden tidur kurang dari enam jam saat minggu ujian. Responden yang tidur cukup melaporkan konsentrasi lebih baik. Peneliti menekankan survei hanya mengukur persepsi diri.",
    "stem": "Apa yang dapat disimpulkan tentang tidur responden yang konsentrasinya lebih baik?",
    "options": [
      "Mereka adalah dosen",
      "Mereka tidak pernah ujian",
      "Mereka tidak mengikuti survei",
      "Mereka melaporkan tidur cukup"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut responden yang tidur cukup melaporkan konsentrasi lebih baik.",
      "Kesimpulan yang didukung: mereka melaporkan tidur cukup."
    ],
    "distractorAnalysis": "Menjawab \"selalu lebih dari sepuluh jam\" karena melebih-lebihkan \"cukup\" menjadi angka yang tidak disebut.",
    "keyTakeaway": "Mereka melaporkan tidur cukup."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-08",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Survei terhadap 300 mahasiswa menemukan 40% responden tidur kurang dari enam jam saat minggu ujian. Responden yang tidur cukup melaporkan konsentrasi lebih baik. Peneliti menekankan survei hanya mengukur persepsi diri.",
    "stem": "Mengapa peneliti menekankan bahwa survei hanya mengukur persepsi diri?",
    "options": [
      "Agar responden berhenti menjawab",
      "Karena konsentrasi tidak bisa diukur",
      "Agar pembaca menyadari keterbatasan data yang dilaporkan sendiri",
      "Untuk menambah jumlah responden"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Persepsi diri berarti jawaban berdasarkan penilaian responden, bukan ukuran objektif.",
      "Penekanan itu menunjukkan keterbatasan data."
    ],
    "distractorAnalysis": "Menjawab \"membuktikan survei tidak valid sama sekali\" karena teks hanya memberi catatan, bukan menggugurkan survei.",
    "keyTakeaway": "Agar pembaca menyadari keterbatasan data persepsi diri."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-09",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sebuah studi mengamati kebiasaan minum kopi 500 orang dewasa selama tiga tahun. Peminum kopi dua cangkir sehari tidak lebih sering mengalami gangguan tidur. Studi belum membedakan jenis kopi dan waktu minum. Penulis menyarankan interpretasi hati-hati.",
    "stem": "Apa yang dapat disimpulkan tentang hubungan minum kopi dan gangguan tidur menurut studi?",
    "options": [
      "Kopi menyembuhkan insomnia",
      "Semua peminum kopi tidurnya sempurna",
      "Studi membuktikan kopi berbahaya",
      "Studi tidak menemukan peminum dua cangkir lebih sering mengalami gangguan tidur"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks: peminum dua cangkir sehari tidak lebih sering mengalami gangguan tidur.",
      "Kesimpulan yang tepat: tidak ada bukti peminum lebih sering terganggu dalam studi itu."
    ],
    "distractorAnalysis": "Menjawab \"kopi pasti menyebabkan gangguan tidur\" karena bertentangan dengan hasil studi.",
    "keyTakeaway": "Studi tidak menemukan peminum dua cangkir lebih sering terganggu."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-10",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sebuah studi mengamati kebiasaan minum kopi 500 orang dewasa selama tiga tahun. Peminum kopi dua cangkir sehari tidak lebih sering mengalami gangguan tidur. Studi belum membedakan jenis kopi dan waktu minum. Penulis menyarankan interpretasi hati-hati.",
    "stem": "Mengapa penulis menyarankan interpretasi hati-hati?",
    "options": [
      "Karena kopi tidak dijual umum",
      "Karena data tidak dikumpulkan sama sekali",
      "Karena studi dilakukan di laboratorium",
      "Karena ada faktor yang belum dibedakan dalam studi"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Penulis menyebut jenis kopi dan waktu minum belum dibedakan.",
      "Faktor yang belum dibedakan membuat kesimpulan harus hati-hati."
    ],
    "distractorAnalysis": "Menjawab \"karena data tidak dikumpulkan\" padahal studi mengamati 500 orang selama tiga tahun.",
    "keyTakeaway": "Karena ada faktor yang belum dibedakan dalam studi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-11",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Petani di daerah itu beralih dari pupuk kimia ke pupuk kompos selama dua musim. Hasil panen padi musim kedua lebih tinggi dibandingkan musim pertama. Namun, musim kedua juga kebetulan curah hujannya lebih teratur. Petani belum menyimpulkan penyebab kenaikan pasti.",
    "stem": "Berdasarkan teks panen, mengapa kenaikan hasil panen belum bisa dipastikan karena pupuk kompos?",
    "options": [
      "Karena musim pertama panen gagal total",
      "Karena curah hujan musim kedua juga lebih teratur",
      "Karena petani berhenti menanam padi",
      "Karena kompos tidak pernah dipakai"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menyebut musim kedua kebetulan curah hujannya lebih teratur.",
      "Faktor lain itu membuat penyebab kenaikan belum pasti."
    ],
    "distractorAnalysis": "Menjawab \"karena musim pertama gagal total\" padahal teks hanya menyebut musim kedua lebih tinggi.",
    "keyTakeaway": "Karena curah hujan musim kedua juga lebih baik."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-12",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Hutan bakau di pesisir menahan gelombang pasang. Desa yang mempertahankan hutan bakau melaporkan kerusakan lebih kecil saat badai. Biaya menanam bakau relatif rendah. Program ini mendapat dukungan warga.",
    "stem": "Apa yang dapat disimpulkan tentang fungsi hutan bakau berdasarkan teks?",
    "options": [
      "Hutan bakau tidak berhubungan dengan pesisir",
      "Hutan bakau mahal untuk ditanam",
      "Hutan bakau hanya tumbuh di gunung",
      "Hutan bakau membantu mengurangi dampak gelombang pasang"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut hutan bakau menahan gelombang dan desa yang mempertahankannya mengalami kerusakan lebih kecil.",
      "Kesimpulannya: bakau membantu mengurangi dampak gelombang."
    ],
    "distractorAnalysis": "Menjawab \"memperbesar kerusakan\" karena berlawanan dengan isi teks.",
    "keyTakeaway": "Bakau membantu mengurangi dampak gelombang pasang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-13",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Hutan bakau di pesisir menahan gelombang pasang. Desa yang mempertahankan hutan bakau melaporkan kerusakan lebih kecil saat badai. Biaya menanam bakau relatif rendah. Program ini mendapat dukungan warga.",
    "stem": "Mengapa program hutan bakau disebut mendapat dukungan warga?",
    "options": [
      "Karena biaya menanamnya relatif rendah dan bermanfaat melindungi desa",
      "Karena bakau dijual mahal",
      "Karena gelombang pasang berhenti total",
      "Karena warga dilarang menebang"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut biaya menanam relatif rendah dan manfaat menahan gelombang.",
      "Dua hal itu menjelaskan dukungan warga."
    ],
    "distractorAnalysis": "Menjawab \"karena memberi gaji tetap\" padahal tidak disebut dalam teks.",
    "keyTakeaway": "Karena biaya rendah dan bermanfaat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-14",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Program satu buku satu minggu dijalankan di perpustakaan desa. Peminjaman buku meningkat dua kali lebih tinggi dibanding bulan sebelumnya. Pustakawan menyebut jam buka yang diperpanjang juga berperan.",
    "stem": "Berdasarkan teks literasi, apa yang meningkat setelah program dijalankan?",
    "options": [
      "Jumlah sekolah",
      "Jumlah pustakawan",
      "Jumlah buku yang hilang",
      "Peminjaman buku"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks: peminjaman buku meningkat dua kali lebih tinggi.",
      "Yang meningkat adalah peminjaman buku."
    ],
    "distractorAnalysis": "Menjawab \"jam buka perpustakaan\" karena jam buka diperpanjang, tetapi yang ditanyakan apa yang meningkat setelah program.",
    "keyTakeaway": "Peminjaman buku meningkat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-15",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Program satu buku satu minggu dijalankan di perpustakaan desa. Peminjaman buku meningkat dua kali lebih tinggi dibanding bulan sebelumnya. Pustakawan menyebut jam buka yang diperpanjang juga berperan.",
    "stem": "Menurut teks literasi, faktor lain apa yang disebut berperan?",
    "options": [
      "Jam buka yang diperpanjang",
      "Cuaca yang mendukung",
      "Jumlah siswa yang bertambah",
      "Harga buku yang turun"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Pustakawan menyebut jam buka yang diperpanjang juga berperan.",
      "Faktornya jam buka diperpanjang."
    ],
    "distractorAnalysis": "Menjawab \"harga buku turun\" karena tidak ada di teks; yang disebut pustakawan adalah jam buka.",
    "keyTakeaway": "Faktor lain: jam buka diperpanjang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-16",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Alat ukur udara menunjukkan kadar partikulat di jalan utama lebih tinggi pada jam sibuk. Pada hari libur, kadar itu turun ke level yang lebih rendah. Pengamat mencatat jumlah kendaraan berkurang pada hari libur.",
    "stem": "Berdasarkan teks udara, kapan kadar partikulat di jalan utama lebih tinggi?",
    "options": [
      "Pada jam sibuk",
      "Pada malam hari tanpa kendaraan",
      "Setiap akhir pekan",
      "Saat hujan turun"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks: kadar partikulat lebih tinggi pada jam sibuk.",
      "Jawabannya jam sibuk."
    ],
    "distractorAnalysis": "Menjawab \"hari libur\" karena teks menyebut kadar turun pada hari libur.",
    "keyTakeaway": "Pada jam sibuk."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-17",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Alat ukur udara menunjukkan kadar partikulat di jalan utama lebih tinggi pada jam sibuk. Pada hari libur, kadar itu turun ke level yang lebih rendah. Pengamat mencatat jumlah kendaraan berkurang pada hari libur.",
    "stem": "Apa yang dapat disimpulkan dari perbandingan kadar pada hari libur?",
    "options": [
      "Kendaraan tidak berhubungan dengan udara",
      "Jumlah kendaraan berkaitan dengan kadar partikulat",
      "Hari libur menghilangkan polusi selamanya",
      "Alat ukur rusak pada hari libur"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Pada hari libur kadar turun dan pengamat mencatat kendaraan berkurang.",
      "Kesimpulan yang didukung: jumlah kendaraan berkaitan dengan kadar partikulat."
    ],
    "distractorAnalysis": "Menjawab \"menghilangkan polusi selamanya\" karena teks hanya menyebut kadar turun, bukan hilang.",
    "keyTakeaway": "Jumlah kendaraan berkaitan dengan kadar partikulat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-18",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Pengguna telepon pintar yang membatasi notifikasi melaporkan waktu fokus lebih lama. Pengguna tersebut juga melakukan pengecekan manual lebih jarang. Namun, banyak perubahan kebiasaan lain terjadi bersamaan.",
    "stem": "Apa yang dapat disimpulkan tentang pengguna yang membatasi notifikasi?",
    "options": [
      "Mereka tidak pernah membuka aplikasi",
      "Mereka selalu fokus tanpa gangguan",
      "Mereka melaporkan waktu fokus lebih lama dan pengecekan lebih jarang",
      "Mereka mengeluh waktu fokus berkurang"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menyebut pengguna itu melaporkan waktu fokus lebih lama dan pengecekan manual lebih jarang.",
      "Itulah kesimpulan yang didukung."
    ],
    "distractorAnalysis": "Menjawab \"selalu fokus tanpa gangguan\" karena \"selalu\" tidak didukung teks.",
    "keyTakeaway": "Mereka melaporkan fokus lebih lama dan pengecekan lebih jarang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-19",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Pengguna telepon pintar yang membatasi notifikasi melaporkan waktu fokus lebih lama. Pengguna tersebut juga melakukan pengecekan manual lebih jarang. Namun, banyak perubahan kebiasaan lain terjadi bersamaan.",
    "stem": "Mengapa teks menyebut banyak perubahan kebiasaan lain terjadi bersamaan?",
    "options": [
      "Untuk menunjukkan notifikasi berbahaya",
      "Untuk menambah jumlah responden",
      "Untuk menyatakan penelitian gagal",
      "Untuk mengingatkan bahwa perubahan itu bisa ikut memengaruhi hasil"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat itu menandai faktor lain yang berubah bersamaan.",
      "Fungsinya mengingatkan pembaca tentang kemungkinan faktor lain."
    ],
    "distractorAnalysis": "Menjawab \"untuk menyatakan penelitian gagal\" karena teks tidak menyimpulkan kegagalan, hanya memberi catatan.",
    "keyTakeaway": "Untuk mengingatkan kemungkinan faktor lain."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-20",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Diskusi terbuka di kelas membuat siswa yang pemalu lebih berani bertanya. Guru melaporkan suasana kelas lebih hidup. Namun, tidak semua siswa yang pemalu menjadi aktif.",
    "stem": "Berdasarkan teks obrolan, pernyataan mana yang TIDAK didukung teks?",
    "options": [
      "Diskusi terbuka membuat siswa pemalu lebih berani bertanya",
      "Tidak semua siswa pemalu menjadi aktif",
      "Guru melaporkan suasana kelas lebih hidup",
      "Semua siswa pemalu menjadi aktif"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks justru menyatakan tidak semua siswa pemalu menjadi aktif.",
      "Maka pernyataan \"semua siswa pemalu menjadi aktif\" tidak didukung."
    ],
    "distractorAnalysis": "Menjawab \"diskusi terbuka diadakan di kelas\" padahal teks menyebutnya secara langsung.",
    "keyTakeaway": "Pernyataan \"semua siswa pemalu menjadi aktif\" tidak didukung."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-21",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Nelayan di pantai utara melaporkan hasil tangkapan menurun tiga bulan terakhir. Mereka menduga pencemaran sungai memengaruhi. Dinas perikanan belum menganalisis sampel air untuk memastikan.",
    "stem": "Berdasarkan teks nelayan, berapa bulan hasil tangkapan dilaporkan menurun?",
    "options": [
      "Dua minggu",
      "Enam bulan",
      "Setahun",
      "Tiga bulan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut \"tiga bulan terakhir\".",
      "Jawabannya tiga bulan."
    ],
    "distractorAnalysis": "Menjawab \"setahun\" karena mengira \"tahun\" disebut; yang tertulis \"tiga bulan\".",
    "keyTakeaway": "Tiga bulan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-22",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Nelayan di pantai utara melaporkan hasil tangkapan menurun tiga bulan terakhir. Mereka menduga pencemaran sungai memengaruhi. Dinas perikanan belum menganalisis sampel air untuk memastikan.",
    "stem": "Penilaian yang paling tepat terhadap dugaan nelayan dalam teks adalah?",
    "options": [
      "Dugaan tidak boleh disampaikan",
      "Dugaan pasti salah",
      "Dugaan sudah terbukti karena nelayan mengalaminya",
      "Dugaan masih perlu diuji karena belum ada analisis sampel air"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut dinas belum menganalisis sampel air untuk memastikan.",
      "Dugaan masih perlu diuji."
    ],
    "distractorAnalysis": "Menjawab \"sudah terbukti\" karena yang dialami nelayan baru dugaan, belum bukti.",
    "keyTakeaway": "Dugaan masih perlu diuji."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-23",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sumber manakah yang paling dapat dipercaya untuk informasi tentang keamanan vaksin?",
    "options": [
      "Blog pribadi tanpa rujukan",
      "Iklan produk tanpa data",
      "Komentar media sosial yang ramai ditonton",
      "Laporan lembaga kesehatan resmi yang menyebutkan metode dan sumber datanya"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Sumber kredibel memiliki penulis dapat diperiksa dan data yang jelas.",
      "Laporan lembaga resmi yang menyebut metode dan sumber datanya paling kuat."
    ],
    "distractorAnalysis": "Memilih komentar yang ramai ditonton karena popularitas bukan bukti kredibilitas.",
    "keyTakeaway": "Laporan lembaga kesehatan resmi yang mencantumkan metode dan data."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-24",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Teks: \"Menurut sebuah blog, vitamin Z menyembuhkan semua penyakit.\" Penilaian yang paling tepat?",
    "options": [
      "Klaim itu berlebihan dan perlu bukti tambahan",
      "Klaim itu membuktikan vitamin tidak berguna",
      "Klaim itu sah karena menyebut satu penyakit",
      "Klaim itu ilmiah karena singkat"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kata \"semua penyakit\" adalah klaim mutlak.",
      "Blog tanpa rujukan tidak cukup kuat, sehingga klaim perlu bukti tambahan."
    ],
    "distractorAnalysis": "Mengira klaim benar karena ada sumbernya; sumber blog tanpa rujukan tidak cukup.",
    "keyTakeaway": "Klaim berlebihan dan perlu bukti tambahan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-25",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Teks: \"Kebijakan berhasil karena keluhan turun, menurut pejabat yang menjalankannya.\" Kelemahan argumen itu?",
    "options": [
      "Argumen itu menyebut dua pejabat",
      "Argumen itu tidak membahas keluhan",
      "Argumen itu terlalu banyak angka",
      "Sumbernya pihak yang berkepentingan dan tidak ada data pembanding"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Pejabat yang menjalankan kebijakan punya kepentingan untuk membenarkan.",
      "Tidak ada data pembanding yang membuat turunnya keluhan bisa dinilai objektif."
    ],
    "distractorAnalysis": "Menjawab \"tidak memiliki kesimpulan\" padahal kesimpulannya jelas; masalahnya kualitas sumber.",
    "keyTakeaway": "Sumbernya berkepentingan dan tanpa data pembanding."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lip-27",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Dua peneliti memeriksa data yang sama. Peneliti A menyimpulkan data mendukung hipotesisnya. Peneliti B menyebut data itu belum cukup.\" Hal ini menunjukkan?",
    "options": [
      "Hipotesis A pasti benar",
      "Peneliti B tidak kompeten",
      "Data yang sama dapat ditafsirkan berbeda tergantung dasar penilaian",
      "Salah satu peneliti pasti tidak membaca data"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks menggambarkan dua kesimpulan berbeda atas data yang sama.",
      "Menunjukkan penafsiran bisa berbeda tergantung dasar penilaian yang dipakai peneliti."
    ],
    "distractorAnalysis": "Menjawab \"salah satu peneliti pasti tidak membaca data\" karena tidak ada bukti itu dalam teks.",
    "keyTakeaway": "Data sama dapat ditafsirkan berbeda."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-01",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "An empty lot behind the community hall had been unused for years. Last spring, a group of neighbors turned it into a vegetable garden. Families now take turns watering the plants and share the vegetables at the end of each month. The group says the garden has also brought neighbors who rarely spoke into regular conversation.",
    "stem": "What is the passage mainly about?",
    "options": [
      "A community garden gives neighbors a shared place to grow food.",
      "A grocery store stopped selling vegetables.",
      "The city banned gardening in public spaces.",
      "A farm moved to another country."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage describes an empty lot turned into a garden.",
      "Several neighbors work there and share the vegetables.",
      "Main idea: a community garden provides shared space and food."
    ],
    "distractorAnalysis": "Choosing \"banned gardening\" because rules are mentioned; the rules only set working hours.",
    "keyTakeaway": "Main idea: a community garden benefits the neighborhood."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-02",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Most people in the neighborhood work until five o'clock. The owner of a small repair shop noticed that customers could not come during the day. So he changed the shop's hours to stay open until nine at night. Now a line of customers waits after five, and sales have grown.",
    "stem": "Which sentence states the main idea of the passage?",
    "options": [
      "The owner closes the shop during lunch.",
      "A small repair shop stays open late to serve working customers.",
      "Repairs are more expensive than new items.",
      "Customers prefer to repair items at home."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The passage explains that the shop extended its hours because customers work during the day.",
      "It mentions a line of customers after 5 p.m.",
      "Main idea: late hours serve working customers."
    ],
    "distractorAnalysis": "Picking \"closes during lunch\" because a break is mentioned; that detail does not organize the passage.",
    "keyTakeaway": "Main idea: the shop stays open late to help working customers."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-03",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The new bridge across the river opened on Monday. Drivers now cross in about four minutes instead of waiting twenty minutes for the ferry. Several residents, however, said the toll is too high for daily use and asked the city to offer a weekly pass.",
    "stem": "What is the main point of the passage about the new bridge?",
    "options": [
      "The old ferry is more expensive than the bridge.",
      "The bridge shortens travel time but raises concerns about toll costs.",
      "No one uses the new bridge.",
      "The bridge was built in one week."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The passage reports shorter travel time for commuters.",
      "It also reports residents worried about the toll.",
      "Main point: benefits plus cost concern."
    ],
    "distractorAnalysis": "Choosing \"no one uses the bridge\" because traffic is discussed; the passage says traffic is heavy.",
    "keyTakeaway": "Main point: shorter travel but concern over the toll."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-04",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Many people believe that studying in complete silence is always best. A recent experiment asked students to review notes in a quiet room and in a room with soft background music. The students in the music room recalled more details in the test that followed.",
    "stem": "How is the passage organized?",
    "options": [
      "It tells a story starting from the end.",
      "It lists steps for cooking a meal.",
      "It compares two cities in a table.",
      "It introduces a common belief and then presents evidence against it."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The first sentence states a belief many people hold.",
      "The rest presents a study that challenges it.",
      "Structure: belief then counter-evidence."
    ],
    "distractorAnalysis": "Choosing \"repeats one sentence\" because the topic is repeated; the second part adds new evidence.",
    "keyTakeaway": "Structure: a common belief followed by evidence against it."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-05",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Fishing has long been the main work in the coastal village. In recent years, several families have opened small guesthouses for visitors who come to see the traditional boats. The extra income helps families when the fish catch is low, while fishing remains the heart of village life.",
    "stem": "What is the main idea of the passage about the coastal village?",
    "options": [
      "Fishermen refuse to work with hotels.",
      "The village has no access to the sea.",
      "The village combines fishing with tourism to support its economy.",
      "Tourism has replaced fishing completely."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The passage says fishing remains the main work.",
      "It also says small guesthouses bring extra income.",
      "Main idea: fishing plus tourism support the economy."
    ],
    "distractorAnalysis": "Choosing \"tourism replaced fishing\" because both are mentioned; the passage says fishing is still the main work.",
    "keyTakeaway": "Main idea: fishing and tourism both support the village."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-06",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Teenagers' bodies naturally shift toward later sleep times, yet most schools begin before seven thirty. Studies show that students who start later report better concentration and fewer absences. If we care about learning, we should move the first bell later.",
    "stem": "Which statement best captures the writer's position in the passage?",
    "options": [
      "Teenagers need less sleep than adults.",
      "Homework is the main cause of tired students.",
      "Schools should start earlier to prepare students for work.",
      "School start times should be delayed because early starts work against teenage sleep patterns."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The writer argues with evidence about teenagers' natural sleep timing.",
      "The conclusion is that delaying the start time would help.",
      "Position: delay start times."
    ],
    "distractorAnalysis": "Choosing \"need less sleep\" because teenagers are mentioned; the passage states the opposite.",
    "keyTakeaway": "Position: delaying school start times matches teenage sleep patterns."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-07",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The man looked in the hall closet, then under the stairs, then behind the door. He could not remember where he had put his umbrella, and the rain was getting heavier outside.",
    "stem": "What can be inferred about the man?",
    "options": [
      "He bought a new umbrella yesterday.",
      "He does not own an umbrella.",
      "He is standing in the rain.",
      "He forgot where he put his umbrella."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The passage says he searched every room for his umbrella.",
      "Searching every room suggests he does not remember where it is.",
      "Inference: he forgot where he put it."
    ],
    "distractorAnalysis": "Choosing \"standing in the rain\" because rain is mentioned; the passage says he is inside looking for the umbrella.",
    "keyTakeaway": "Inference: he forgot where he placed his umbrella."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-08",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The girl was reluctant to speak in front of the class. She paused for a long time before answering, and her voice was barely audible.",
    "stem": "What does the word \"reluctant\" most likely mean in the passage?",
    "options": [
      "Unwilling to do something",
      "Eager and excited",
      "Extremely polite",
      "Quick to agree"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage says she was reluctant to speak and paused for a long time before answering.",
      "Pausing before speaking suggests she did not want to do it.",
      "Reluctant = unwilling."
    ],
    "distractorAnalysis": "Choosing \"eager\" because she eventually answered; the long pause shows the opposite.",
    "keyTakeaway": "Reluctant means unwilling."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-09",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The bakery opens at six in the morning. By seven, a line stretches down the street. By nine, the shelves are usually empty, and the owner posts a sign apologizing to late customers.",
    "stem": "What does the passage suggest about the bakery?",
    "options": [
      "It is closed for repairs.",
      "It sells out of bread early because customers arrive quickly.",
      "Its bread is cheaper than any other shop.",
      "It only sells cakes."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The passage says customers line up before seven and the shelves are empty by nine.",
      "That suggests the bread sells out early."
    ],
    "distractorAnalysis": "Choosing \"opens in the afternoon\" because time is mentioned; the passage says it opens at six in the morning.",
    "keyTakeaway": "Inference: the bakery sells out early."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-10",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "When the first student finished, she said, \"Now my partner will explain the data.\" The second student pointed to the same chart and continued the explanation without pausing.",
    "stem": "What can be inferred about the two students?",
    "options": [
      "They forgot to bring any notes.",
      "They prepared their presentation together and shared the work.",
      "They had never met before the class.",
      "They disagreed about the topic."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Each student presents one part and refers to the other's slides.",
      "Referring to each other's slides suggests shared preparation.",
      "Inference: they prepared together."
    ],
    "distractorAnalysis": "Choosing \"never met\" because they speak in turn; the shared slides show cooperation.",
    "keyTakeaway": "Inference: they prepared the presentation together."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-11",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "When the salesman claimed the machine could cut electricity bills by half, the listener took it with a grain of salt and asked to see the official test report.",
    "stem": "What does \"took it with a grain of salt\" suggest about the listener?",
    "options": [
      "She was very angry about the claim.",
      "She did not accept the claim completely.",
      "She believed every word of the claim.",
      "She added salt to her food."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The idiom \"take it with a grain of salt\" means to be skeptical or not take something fully seriously.",
      "The listener asked for evidence, which fits skepticism.",
      "She did not accept the claim completely."
    ],
    "distractorAnalysis": "Choosing \"believed every word\" because the phrase includes \"salt\"; the idiom means the opposite.",
    "keyTakeaway": "She treated the claim with some doubt."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-12",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "The researcher wrote that the sample is small and comes from a single city. Still, she added, the pattern is clear enough to justify a larger study.",
    "stem": "What can be inferred about the researcher's view of the data?",
    "options": [
      "The data prove the claim beyond doubt.",
      "The data are completely irrelevant.",
      "The data were collected from the entire population.",
      "The data are useful but too limited to support the claim."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The researcher says the sample is small and covers one city.",
      "Yet she says the pattern is worth further study.",
      "Inference: useful but limited."
    ],
    "distractorAnalysis": "Choosing \"prove beyond doubt\" because the researcher finds a pattern; she calls the sample small.",
    "keyTakeaway": "Inference: useful data but too limited for the claim."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-14",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The building replaced its old bulbs with LED lights. After the switch, the building's electricity bill fell by a third. Workers liked the brighter corridors, and the lights were installed on a Friday.",
    "stem": "Which sentence from the passage best supports the claim that the new lights save energy?",
    "options": [
      "\"The lights were installed on a Friday.\"",
      "\"The building is near the station.\"",
      "\"After the switch, the building's electricity bill fell by a third.\"",
      "\"The building has twelve floors.\""
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The claim is about energy savings.",
      "The electricity bill falling by a third directly measures energy use.",
      "That sentence is the strongest evidence."
    ],
    "distractorAnalysis": "Choosing \"workers liked the brighter corridors\" because it is positive; it says nothing about energy.",
    "keyTakeaway": "Evidence: the electricity bill fell by a third."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-15",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "For years, factory waste and household trash flowed into the river. Last month, the city began a cleanup program. Workers removed plastic and planted reeds along the banks to filter the water. Officials expect fish to return within two years.",
    "stem": "Why did the author write the passage about the river?",
    "options": [
      "To warn readers not to visit the river.",
      "To tell a funny story about fishing.",
      "To describe the life of a single fish.",
      "To explain why the river is being cleaned."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The passage explains the cause of pollution and the cleanup plan.",
      "It gives reasons and steps, not a story or a product pitch.",
      "Purpose: to explain the river cleanup."
    ],
    "distractorAnalysis": "Choosing \"to warn readers not to visit\" because pollution is mentioned; the passage ends with the cleanup plan.",
    "keyTakeaway": "Purpose: to explain the river cleanup."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-16",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The company ran a three-day course for new workers. Trainees who completed the course made 40% fewer errors on the job. Workers received certificates, and the training room was air-conditioned.",
    "stem": "Which detail best supports the statement that the training program improved workers' skills?",
    "options": [
      "\"Workers received certificates.\"",
      "\"The training room was air-conditioned.\"",
      "\"Trainees who completed the course made 40% fewer errors on the job.\"",
      "\"The company has 200 employees.\""
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The claim is about improved skills.",
      "Fewer errors on the job is a direct result of improved skill.",
      "That detail is the best evidence."
    ],
    "distractorAnalysis": "Choosing \"workers received certificates\" because a certificate seems official; it does not show improved skill.",
    "keyTakeaway": "Evidence: 40% fewer errors on the job."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-17",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The city-funded museum opened a new gallery in March. Visits to the gallery doubled in the first month. To attract families, the museum also reduced its entrance fee on weekends.",
    "stem": "Which statement is NOT supported by the passage?",
    "options": [
      "The gallery opened in March.",
      "Visitors to the new gallery doubled.",
      "The museum entrance is free on weekends.",
      "The museum is funded by the city."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The passage says the museum is city-funded and opened a gallery in March; visits doubled.",
      "It says the entrance fee was reduced, not that it is free.",
      "Therefore \"free on weekends\" is not supported."
    ],
    "distractorAnalysis": "Choosing \"the gallery opened in March\" because a date is hard to find; the passage states March directly.",
    "keyTakeaway": "\"Entrance is free on weekends\" is not supported."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-18",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "City planners claim that the new park lowers summer temperatures on nearby streets. They point out that the park has more than two hundred trees and many visitors sit in the shade.",
    "stem": "Which of the following would be the strongest additional evidence for the claim that the park lowers summer temperatures?",
    "options": [
      "The number of benches in the park",
      "A list of the park's tree species",
      "Temperature readings on the park street and a nearby street without trees during the same week",
      "The date the park opened"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The claim compares temperatures with and without the park.",
      "Measurements from a park street and a treeless street at the same time control for weather.",
      "That is the strongest evidence."
    ],
    "distractorAnalysis": "Choosing \"quotes from visitors who enjoyed the shade\" because it is about feeling cooler; anecdotes are weaker than measurements.",
    "keyTakeaway": "Strongest evidence: comparable temperature readings from park and non-park streets."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-lbe-19",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "A college announced that students who watched lecture videos scored higher on the final exam. The college concluded that the videos caused the improvement. Supporters noted that the videos were popular.",
    "stem": "Which finding would most weaken the claim that the lecture videos caused higher exam scores?",
    "options": [
      "The lecture videos were shorter than the readings.",
      "The students who watched the videos also had two extra tutoring sessions before the exam.",
      "Some students watched the videos twice.",
      "Most students watched the videos on their phones."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "To weaken a causal claim, show another factor that could explain the higher scores.",
      "Extra tutoring is a competing cause.",
      "That finding most weakens the claim."
    ],
    "distractorAnalysis": "Choosing \"some students watched the videos twice\" because it involves the videos; it does not introduce another cause.",
    "keyTakeaway": "Weakening finding: the same students also had extra tutoring."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-01",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah sepeda motor menempuh jarak 45 km dalam waktu 3 jam. Kecepatan rata-ratanya adalah?",
    "options": [
      "18 km/jam",
      "15 km/jam",
      "12 km/jam",
      "135 km/jam"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kecepatan = jarak ÷ waktu.",
      "45 ÷ 3 = 15 km/jam."
    ],
    "distractorAnalysis": "Menjawab 135 km/jam karena mengalikan 45 × 3; kecepatan adalah jarak dibagi waktu.",
    "keyTakeaway": "Kecepatan rata-ratanya 15 km/jam."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-02",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Harga 1 kg gula adalah Rp 18.000. Berapa harga 4 kg gula?",
    "options": [
      "Rp 72.000",
      "Rp 74.000",
      "Rp 54.000",
      "Rp 22.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Harga total = banyak × harga satuan.",
      "4 × 18.000 = 72.000."
    ],
    "distractorAnalysis": "Menjawab Rp 22.000 karena menambahkan 4 ke 18.000; harga harus dikalikan.",
    "keyTakeaway": "Harga 4 kg gula Rp 72.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-03",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah kolam berkapasitas 1.800 liter diisi air dengan pompa berdebit 25 liter per menit. Berapa menit waktu yang diperlukan sampai kolam penuh?",
    "options": [
      "75 menit",
      "70 menit",
      "80 menit",
      "72 menit"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Waktu = volume ÷ debit.",
      "1.800 ÷ 25 = 72 menit."
    ],
    "distractorAnalysis": "Menjawab 60 menit karena membagi 1.800 dengan 30; debitnya 25 liter per menit.",
    "keyTakeaway": "Kolam penuh dalam 72 menit."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-05",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah toko menjual roti dalam kotak berisi 24 buah. Jika harga satu kotak Rp 96.000, berapa harga satu roti?",
    "options": [
      "Rp 4.800",
      "Rp 4.000",
      "Rp 2.400",
      "Rp 3.200"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Harga satuan = harga kotak ÷ isi kotak.",
      "96.000 ÷ 24 = 4.000."
    ],
    "distractorAnalysis": "Menjawab Rp 2.400 karena mengira 24 roti dibagi 40; bagilah 96.000 dengan 24.",
    "keyTakeaway": "Harga satu roti Rp 4.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-06",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sebuah pekerjaan dapat diselesaikan 9 pekerja dalam 12 hari. Setelah bekerja 4 hari, 3 pekerja berhenti. Jika kecepatan setiap pekerja sama, berapa hari lagi pekerjaan itu selesai?",
    "options": [
      "14 hari",
      "9 hari",
      "12 hari",
      "10 hari"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Total pekerjaan = 9 × 12 = 108 hari-kerja.",
      "Sudah selesai 9 × 4 = 36 hari-kerja; sisa 72 hari-kerja.",
      "Tersisa 6 pekerja, maka 72 ÷ 6 = 12 hari lagi."
    ],
    "distractorAnalysis": "Menjawab 8 hari karena sekadar mengurangi 12 − 4; sisa pekerjaan harus dihitung dengan jumlah pekerja yang tersisa.",
    "keyTakeaway": "Pekerjaan selesai 12 hari lagi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-08",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Harga 4 kg jeruk adalah Rp 48.000. Berapa harga 7 kg jeruk yang sama?",
    "options": [
      "Rp 84.000",
      "Rp 68.000",
      "Rp 80.000",
      "Rp 96.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Harga per kg = 48.000 ÷ 4 = 12.000.",
      "Harga 7 kg = 7 × 12.000 = 84.000."
    ],
    "distractorAnalysis": "Menjawab Rp 72.000 karena mengira harga per kg 48.000 ÷ 4 = 12.000 lalu dikali 6; yang diminta 7 kg.",
    "keyTakeaway": "Harga 7 kg jeruk Rp 84.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-09",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah persegi panjang memiliki panjang 15 cm dan lebar 8 cm. Berapa luasnya?",
    "options": [
      "96 cm²",
      "46 cm²",
      "240 cm²",
      "120 cm²"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Luas persegi panjang = panjang × lebar.",
      "15 × 8 = 120 cm²."
    ],
    "distractorAnalysis": "Menjawab 46 cm² karena menjumlahkan 15 + 8 lalu mengalikan 2 (keliling), bukan luas.",
    "keyTakeaway": "Luasnya 120 cm²."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-10",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah tangki berisi air tiga perempat dari kapasitasnya. Jika ditambah 18 liter, tangki menjadi penuh. Berapa liter kapasitas tangki?",
    "options": [
      "54 liter",
      "24 liter",
      "72 liter",
      "90 liter"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Sisa ruang = 1 − 3/4 = 1/4 kapasitas.",
      "1/4 kapasitas = 18 liter, maka kapasitas = 4 × 18 = 72 liter."
    ],
    "distractorAnalysis": "Menjawab 54 liter karena mengira 18 liter adalah 1/3 kapasitas; 18 liter mengisi seperempat tangki.",
    "keyTakeaway": "Kapasitas tangki 72 liter."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-11",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Harga sebuah celana Rp 180.000 dan mendapat diskon 25%. Berapa harga yang harus dibayar?",
    "options": [
      "Rp 135.000",
      "Rp 155.000",
      "Rp 120.000",
      "Rp 145.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Diskon = 25% × 180.000 = 45.000.",
      "Harga bayar = 180.000 − 45.000 = 135.000 (atau 180.000 × 0,75)."
    ],
    "distractorAnalysis": "Menjawab Rp 120.000 karena mengira diskon 25% sama dengan sepertiga harga; 25% dari 180.000 adalah 45.000.",
    "keyTakeaway": "Harga yang dibayar Rp 135.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-13",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Uang Rp 600.000 ditabung dengan bunga tunggal 4% per tahun. Berapa saldo tabungan setelah 18 bulan?",
    "options": [
      "Rp 636.000",
      "Rp 660.000",
      "Rp 648.000",
      "Rp 612.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "18 bulan = 1,5 tahun; bunga = 600.000 × 4% × 1,5 = 36.000.",
      "Saldo = 600.000 + 36.000 = 636.000."
    ],
    "distractorAnalysis": "Menjawab Rp 624.000 karena menghitung bunga hanya 1 tahun (24.000); 18 bulan berarti 1,5 tahun.",
    "keyTakeaway": "Saldo setelah 18 bulan Rp 636.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-15",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hasil konversi 2 jam 15 menit ke dalam menit adalah?",
    "options": [
      "215 menit",
      "150 menit",
      "135 menit",
      "125 menit"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "2 jam = 2 × 60 = 120 menit.",
      "120 + 15 = 135 menit."
    ],
    "distractorAnalysis": "Menjawab 125 menit karena mengira 2 jam = 110 menit; 1 jam = 60 menit.",
    "keyTakeaway": "2 jam 15 menit sama dengan 135 menit."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-16",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Seorang siswa diminta menghitung 25% dari 80, tetapi ia mendapat 40. Apa kesalahan yang paling mungkin?",
    "options": [
      "Ia mengurangi 80 dengan 25",
      "Ia mengalikan 80 dengan 0,25",
      "Ia menjumlahkan 80 dan 25",
      "Ia mengalikan 80 dengan 0,5 alih-alih 0,25"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "25% dari 80 = 0,25 × 80 = 20.",
      "Hasil siswa 40 sama dengan 0,5 × 80, jadi ia memakai 50%, bukan 25%."
    ],
    "distractorAnalysis": "Mengira hasil 40 benar karena 80 ÷ 2 terlihat wajar; 25% dari 80 adalah 20.",
    "keyTakeaway": "Kesalahannya: mengalikan 80 dengan 0,5, bukan 0,25."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-17",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Seorang siswa menyimpulkan, \"Karena 4 dari 10 siswa suka kopi, berarti 80% siswa suka kopi.\" Kesalahan penalaran siswa itu adalah?",
    "options": [
      "Menganggap 4 dari 10 sama dengan 80%",
      "Menambahkan 4 ke 10",
      "Membagi 10 dengan 4",
      "Tidak ada kesalahan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Proporsi 4 dari 10 = 4/10 = 0,4 = 40%.",
      "Siswa menyebut 80%, jadi ia salah mengubah 4/10 menjadi persen."
    ],
    "distractorAnalysis": "Mengira tidak ada kesalahan karena 4/10 terlihat besar; 4/10 sama dengan 40%.",
    "keyTakeaway": "Kesalahannya: menganggap 4 dari 10 sama dengan 80%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-01-pm-18",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah iklan menyatakan harga produk \"naik 200%\" dari Rp 50.000 menjadi Rp 150.000. Penilaian yang paling tepat?",
    "options": [
      "Klaim salah karena kenaikan hanya 100%",
      "Klaim salah karena kenaikan hanya 50%",
      "Klaim benar karena harga akhir 3 kali harga awal",
      "Klaim benar karena kenaikan Rp 100.000 adalah 200% dari harga awal"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kenaikan = 150.000 − 50.000 = 100.000.",
      "Persentase kenaikan = 100.000 ÷ 50.000 × 100% = 200%."
    ],
    "distractorAnalysis": "Menjawab \"hanya 100%\" karena melihat harga akhir 3 kali lipat; kenaikan 200% memang membuat harga menjadi 3 kali lipat.",
    "keyTakeaway": "Klaim benar: kenaikannya 200% dari harga awal."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Perhatikan urutan 5, 8, 11, 14, ... Berapa suku berikutnya?",
    "options": [
      "19",
      "17",
      "18",
      "16"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Selisih antarsuku: 8 − 5 = 3, 11 − 8 = 3, 14 − 11 = 3.",
      "Selisih tetap 3, jadi suku berikutnya 14 + 3 = 17."
    ],
    "distractorAnalysis": "Menjawab 18 karena mengira selisih bertambah; padahal selisihnya konstan 3.",
    "keyTakeaway": "Suku berikutnya adalah 17."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Urutan 1, 4, 9, 16, ... dibentuk dengan aturan suku ke-n = n². Berapa suku ke-5?",
    "options": [
      "16",
      "25",
      "20",
      "24"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Suku ke-n = n².",
      "Suku ke-5 = 5² = 25.",
      "Cek: 4² = 16 sesuai suku keempat."
    ],
    "distractorAnalysis": "Menjawab 20 dengan menambah 4 dari 16, padahal aturan yang tertulis adalah n².",
    "keyTakeaway": "Suku ke-5 adalah 25."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Urutan 2, 5, 10, 17, ... memenuhi suku ke-n = n² + 1. Berapa suku ke-5?",
    "options": [
      "25",
      "21",
      "26",
      "27"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Substitusi n = 5 ke aturan: 5² + 1.",
      "5² = 25, lalu 25 + 1 = 26."
    ],
    "distractorAnalysis": "Menjawab 25 hanya menghitung 5² dan lupa menambah 1.",
    "keyTakeaway": "Suku ke-5 adalah 26."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan 2, 6, 12, 20, 30, ... memiliki selisih 4, 6, 8, 10. Berapa suku berikutnya?",
    "options": [
      "38",
      "44",
      "40",
      "42"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Selisih: 6−2=4, 12−6=6, 20−12=8, 30−20=10.",
      "Selisih naik 2, jadi selisih berikutnya 12.",
      "30 + 12 = 42."
    ],
    "distractorAnalysis": "Menjawab 40 karena memakai selisih 10 lagi, padahal selisihnya bertambah 2.",
    "keyTakeaway": "Suku berikutnya adalah 42."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Barisan aritmetika 7, 12, 17, ... Berapa suku ke-10?",
    "options": [
      "49",
      "57",
      "50",
      "52"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Beda b = 12 − 7 = 5.",
      "Suku ke-n = a + (n−1)b = 7 + 9×5.",
      "7 + 45 = 52."
    ],
    "distractorAnalysis": "Menjawab 47 jika memakai 8×5; ingat suku ke-10 memiliki 9 langkah dari suku pertama.",
    "keyTakeaway": "Suku ke-10 adalah 52."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan 3, 6, 12, 24, ... setiap suku dikali 2 dari suku sebelumnya. Berapa suku ke-7?",
    "options": [
      "128",
      "144",
      "384",
      "192"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Suku ke-n = 3 × 2^(n−1).",
      "Suku ke-7 = 3 × 2^6 = 3 × 64 = 192.",
      "Cek: 24 (suku 4) ×2=48, ×2=96, ×2=192."
    ],
    "distractorAnalysis": "Menjawab 96 karena berhenti di suku ke-6 atau salah menghitung banyak pengalian.",
    "keyTakeaway": "Suku ke-7 adalah 192."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan 1, 2, 4, 7, 11, 16, ... memiliki selisih 1, 2, 3, 4, 5. Suku berikutnya?",
    "options": [
      "22",
      "21",
      "23",
      "20"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Selisih: 1, 2, 3, 4, 5.",
      "Selisih berikutnya 6.",
      "16 + 6 = 22."
    ],
    "distractorAnalysis": "Menjawab 21 karena memakai selisih 5 lagi, padahal selisih naik satu setiap langkah.",
    "keyTakeaway": "Suku berikutnya adalah 22."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-induktif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Perhatikan klaim: \"Semua bilangan pada urutan 2, 4, 6, 8 adalah genap, jadi semua suku urutan berikutnya pasti genap.\" Manakah penilaian paling tepat?",
    "options": [
      "Klaim sah selama urutannya aritmetika.",
      "Klaim tidak dapat dinilai karena tidak ada bilangan genap.",
      "Klaim belum sah karena generalisasi dari empat contoh belum membuktikan semua suku genap.",
      "Klaim salah karena suku berikutnya pasti ganjil."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Empat pengamatan hanya menunjukkan pola pada contoh yang ada.",
      "Generalisasi (\"semua suku berikutnya\") memerlukan bukti bahwa aturan berlaku umum, bukan sekadar contoh.",
      "Karena itu klaim belum sah."
    ],
    "distractorAnalysis": "Menganggap beberapa contoh sudah membuktikan pernyataan \"semua\"; itu kesalahan generalisasi.",
    "keyTakeaway": "Klaim belum sah karena generalisasi dari contoh terbatas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika hujan, jalan basah. Sekarang hujan. Kesimpulan yang sah?",
    "options": [
      "Tidak dapat disimpulkan",
      "Jalan tidak basah",
      "Jalan kering",
      "Jalan basah"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Bentuk: Jika P maka Q; P benar.",
      "Modus ponens: dari P dan P→Q diperoleh Q.",
      "Q = jalan basah."
    ],
    "distractorAnalysis": "Mengira hujan selalu satu-satunya sebab jalan basah; modus ponens hanya menyimpulkan Q dari P.",
    "keyTakeaway": "Jalan basah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika lampu mati, ruangan gelap. Ruangan tidak gelap. Kesimpulan yang sah?",
    "options": [
      "Ruangan gelap",
      "Lampu tidak mati",
      "Lampu mati",
      "Lampu rusak"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Bentuk: Jika P maka Q; tidak Q.",
      "Modus tollens: dari P→Q dan ¬Q diperoleh ¬P.",
      "¬P = lampu tidak mati."
    ],
    "distractorAnalysis": "Menyimpulkan P dari ¬Q; itu menyangkal anteseden yang tidak sah.",
    "keyTakeaway": "Lampu tidak mati."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Premis: Jika siswa rajin, ia lulus. Diketahui seorang siswa lulus. Apakah ia pasti rajin?",
    "options": [
      "Premis tidak dapat dipakai",
      "Ya, karena premisnya benar",
      "Tidak pasti, karena lulus bisa disebabkan hal lain",
      "Tidak, karena ia pasti tidak rajin"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Premis berbentuk P→Q.",
      "Yang diketahui adalah Q (lulus).",
      "Dari Q tidak dapat disimpulkan P; itu kekeliruan afirmasi konsekuen."
    ],
    "distractorAnalysis": "Membalik implikasi: mengira P→Q sama dengan Q→P.",
    "keyTakeaway": "Tidak pasti; lulus tidak membuktikan rajin."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Semua mamalia bernapas dengan paru-paru. Paus adalah mamalia. Kesimpulan yang sah?",
    "options": [
      "Paus bernapas dengan paru-paru",
      "Tidak dapat disimpulkan",
      "Semua yang bernapas dengan paru-paru adalah mamalia",
      "Paus bernapas dengan insang"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Bentuk silogisme: Semua A adalah B; x adalah A.",
      "Maka x adalah B.",
      "Paus (A) bernapas dengan paru-paru (B)."
    ],
    "distractorAnalysis": "Membalik premis menjadi \"semua yang bernapas dengan paru-paru adalah mamalia\".",
    "keyTakeaway": "Paus bernapas dengan paru-paru."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Premis: Jika nilai ujian ≥ 80, siswa mendapat beasiswa. Jika mendapat beasiswa, ia ikut pelatihan. Nilai Dita 85. Kesimpulan yang sah?",
    "options": [
      "Dita tidak mendapat beasiswa",
      "Tidak dapat disimpulkan",
      "Nilai Dita di bawah 80",
      "Dita ikut pelatihan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Dita ≥ 80 → mendapat beasiswa.",
      "Mendapat beasiswa → ikut pelatihan.",
      "Rantai: Dita ikut pelatihan."
    ],
    "distractorAnalysis": "Berhenti di \"mendapat beasiswa\" tanpa meneruskan ke premis kedua.",
    "keyTakeaway": "Dita ikut pelatihan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Pernyataan: \"Jika sebuah bilangan habis dibagi 6, maka bilangan itu habis dibagi 3.\" Kontraposisi yang setara?",
    "options": [
      "Jika bilangan habis dibagi 3, maka habis dibagi 6",
      "Semua bilangan habis dibagi 6",
      "Jika bilangan tidak habis dibagi 6, maka tidak habis dibagi 3",
      "Jika sebuah bilangan tidak habis dibagi 3, maka bilangan itu tidak habis dibagi 6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Implikasi P→Q dengan P = habis dibagi 6, Q = habis dibagi 3.",
      "Kontraposisi: ¬Q→¬P.",
      "Jika tidak habis dibagi 3, maka tidak habis dibagi 6."
    ],
    "distractorAnalysis": "Memilih invers (¬P→¬Q) atau konvers (Q→P) yang tidak setara.",
    "keyTakeaway": "Kontraposisi: \"Jika tidak habis dibagi 3, maka tidak habis dibagi 6.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Diketahui: \"Semua peserta yang lulus seleksi administrasi mengikuti tes tertulis.\" Budi tidak mengikuti tes tertulis. Kesimpulan yang sah?",
    "options": [
      "Semua peserta tidak ikut tes",
      "Budi tidak lulus seleksi administrasi",
      "Budi lulus seleksi administrasi",
      "Budi mengikuti tes tertulis"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Premis: Lulus administrasi → ikut tes tertulis.",
      "Budi tidak ikut tes tertulis (¬Q).",
      "Modus tollens: Budi tidak lulus seleksi administrasi (¬P)."
    ],
    "distractorAnalysis": "Menyimpulkan Budi lulus meskipun ia tidak memenuhi syarat yang diperlukan.",
    "keyTakeaway": "Budi tidak lulus seleksi administrasi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-deduktif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Pernyataan: \"Rina akan lulus hanya jika ia mengerjakan semua soal.\" Rina mengerjakan semua soal. Apakah Rina pasti lulus?",
    "options": [
      "Pernyataan tidak bermakna",
      "Belum tentu, karena mengerjakan semua soal hanya syarat perlu",
      "Ya, karena mengerjakan semua soal cukup",
      "Tidak, karena Rina tidak mungkin lulus"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "\"A hanya jika B\" berarti A→B (B syarat perlu bagi A).",
      "Yang diketahui B: mengerjakan semua soal.",
      "Dari B tidak dapat disimpulkan A; mengerjakan semua soal belum menjamin lulus."
    ],
    "distractorAnalysis": "Membaca \"hanya jika\" sebagai \"jika dan hanya jika\" sehingga mengira B pasti memicu A.",
    "keyTakeaway": "Belum tentu lulus; syarat perlu bukan syarat cukup."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-01",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "24 adalah 40% dari bilangan berapa?",
    "options": [
      "48",
      "60",
      "96",
      "36"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Misalkan bilangan itu x; 40% × x = 24.",
      "0,4x = 24 → x = 24 ÷ 0,4 = 60.",
      "Cek: 40% × 60 = 24."
    ],
    "distractorAnalysis": "Menjawab 96 karena mengalikan 24 dengan 4; persentase harus dibagi, bukan dikali.",
    "keyTakeaway": "Bilangan itu adalah 60."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-02",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rata-rata dari 4, 7, 8, 5, 6 adalah?",
    "options": [
      "4,5",
      "8",
      "7",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Jumlahkan: 4 + 7 + 8 + 5 + 6 = 30.",
      "Banyak data = 5.",
      "Rata-rata = 30 ÷ 5 = 6."
    ],
    "distractorAnalysis": "Menjawab 5 jika salah membagi dengan 6 atau salah menjumlah.",
    "keyTakeaway": "Rata-ratanya adalah 6."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-03",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Rasio 15 : 25 jika disederhanakan menjadi?",
    "options": [
      "5 : 3",
      "15 : 5",
      "1 : 5",
      "3 : 5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Faktor persekutuan terbesar dari 15 dan 25 adalah 5.",
      "15 ÷ 5 = 3 dan 25 ÷ 5 = 5.",
      "Rasio menjadi 3 : 5."
    ],
    "distractorAnalysis": "Menukar urutan menjadi 5 : 3; urutan suku rasio harus dipertahankan.",
    "keyTakeaway": "Rasio 15 : 25 disederhanakan menjadi 3 : 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-04",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Harga sebuah tas Rp 120.000 mendapat diskon 15%. Berapa harga setelah diskon?",
    "options": [
      "Rp 102.000",
      "Rp 18.000",
      "Rp 105.000",
      "Rp 108.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Diskon = 15% × 120.000 = 0,15 × 120.000 = 18.000.",
      "Harga bayar = 120.000 − 18.000 = 102.000.",
      "Cek: 85% × 120.000 = 102.000."
    ],
    "distractorAnalysis": "Menjawab Rp 18.000 karena berhenti pada besar diskon, bukan harga akhir.",
    "keyTakeaway": "Harga setelah diskon Rp 102.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-05",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Tiga pekerja menyelesaikan sebuah pekerjaan dalam 8 hari. Jika kecepatan setiap pekerja sama, berapa hari yang dibutuhkan 4 pekerja?",
    "options": [
      "4 hari",
      "6 hari",
      "10 hari",
      "7 hari"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Total kerja = 3 × 8 = 24 hari-pekerja.",
      "Dengan 4 pekerja: 24 ÷ 4 = 6 hari.",
      "Semakin banyak pekerja, semakin sedikit hari (perbandingan berbalik nilai)."
    ],
    "distractorAnalysis": "Menjawab 10,5 atau 10 karena memakai perbandingan senilai; di sini jumlah pekerja dan waktu berbanding terbalik.",
    "keyTakeaway": "Empat pekerja membutuhkan 6 hari."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-06",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Tabungan Rp 200.000 mendapat bunga tunggal 5% per tahun. Berapa bunga setelah 2 tahun?",
    "options": [
      "Rp 20.000",
      "Rp 21.000",
      "Rp 2.000",
      "Rp 40.000"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Bunga per tahun = 5% × 200.000 = 10.000.",
      "Bunga tunggal 2 tahun = 2 × 10.000 = 20.000."
    ],
    "distractorAnalysis": "Menjawab Rp 10.000 karena lupa mengalikan dengan 2 tahun; atau Rp 21.000 jika keliru memakai bunga majemuk.",
    "keyTakeaway": "Bunga setelah 2 tahun Rp 20.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-07",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Jika 2x + 7 = 19, maka nilai x adalah?",
    "options": [
      "7",
      "5",
      "6",
      "12"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kurangi 7 dari kedua ruas: 2x = 19 − 7 = 12.",
      "Bagi kedua ruas dengan 2: x = 6.",
      "Cek: 2(6) + 7 = 19."
    ],
    "distractorAnalysis": "Menjawab 12 karena lupa membagi 2 setelah mengurangi 7.",
    "keyTakeaway": "Nilai x adalah 6."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pu-kuantitatif-08",
    "exam": "UTBK",
    "subject": "Penalaran Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "20 liter larutan berkadar asam 10% dicampur dengan 30 liter larutan berkadar asam 20%. Berapa kadar asam campuran?",
    "options": [
      "18%",
      "14%",
      "30%",
      "16%"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Asam dari larutan pertama = 10% × 20 = 2 L.",
      "Asam dari larutan kedua = 20% × 30 = 6 L.",
      "Total asam 8 L dari total 50 L → 8/50 = 16%."
    ],
    "distractorAnalysis": "Menjawab 15% karena merata-ratakan 10% dan 20% tanpa memperhitungkan volume.",
    "keyTakeaway": "Kadar campuran adalah 16%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-01",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kata \"lambat\" pada kalimat \"Mesin itu bekerja lambat\" bermakna?",
    "options": [
      "Tidak cepat",
      "Berhenti",
      "Sangat cepat",
      "Bekerja keras"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kata \"lambat\" merujuk pada kecepatan yang rendah.",
      "Sinonimnya \"tidak cepat\".",
      "Opsi lain tidak sesuai makna kalimat."
    ],
    "distractorAnalysis": "Memilih \"bekerja keras\" karena mengira lambat selalu berarti lemah.",
    "keyTakeaway": "\"Lambat\" bermakna tidak cepat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-02",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Makna kata \"mendasar\" dalam kalimat \"Perubahannya mendasar\" adalah?",
    "options": [
      "Dangkal",
      "Esensial atau pokok",
      "Sementara",
      "Kecil"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "\"Mendasar\" berasal dari \"dasar\" yang berarti pokok.",
      "Dalam kalimat itu, perubahannya menyangkut hal pokok.",
      "Jadi maknanya esensial."
    ],
    "distractorAnalysis": "Mengira \"mendasar\" selalu berarti negatif seperti \"dangkal\".",
    "keyTakeaway": "\"Mendasar\" berarti esensial atau pokok."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-03",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"panas\" dalam kalimat \"Suasana diskusi itu memanas\" bermakna kias?",
    "options": [
      "Diskusi berakhir",
      "Ketegangan meningkat",
      "Peserta kepanasan",
      "Diskusi tidak penting"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "\"Memanas\" dipakai secara kias untuk suasana.",
      "Suasana memanas berarti ketegangan atau emosi meningkat.",
      "Bukan suhu fisik karena objeknya \"suasana diskusi\"."
    ],
    "distractorAnalysis": "Membaca secara harfiah sebagai suhu ruangan yang naik.",
    "keyTakeaway": "\"Memanas\" di sini berarti ketegangan meningkat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-04",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"biji\" dalam \"dia datang membawa biji mata\" tidak dipakai dalam makna harfiah. Kalimat mana yang memakai \"biji\" secara harfiah?",
    "options": [
      "Petani menyimpan biji jagung untuk musim tanam berikutnya.",
      "Biji matanya berbinar.",
      "Dia berkata dengan biji mata tajam.",
      "Ia membawa biji mata lincah."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Makna harfiah \"biji\" adalah bagian dari tumbuhan untuk berkembang biak.",
      "Hanya \"Petani menyimpan biji jagung untuk musim tanam berikutnya.\" yang merujuk pada biji jagung sesungguhnya.",
      "Pilihan lain memakai \"biji mata\" sebagai kiasan/idiom."
    ],
    "distractorAnalysis": "Mengira \"biji mata\" adalah makna harfiah karena bentuknya sama.",
    "keyTakeaway": "\"Petani menyimpan biji jagung...\" memakai \"biji\" secara harfiah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-05",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata \"sederhana\" dalam kalimat \"Penjelasannya sederhana\" memiliki konotasi?",
    "options": [
      "Netral–positif, mudah dipahami",
      "Menghina",
      "Sangat negatif",
      "Merendahkan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat memuji kejelasan penjelasan.",
      "Kata \"sederhana\" di sini tidak mengandung hinaan.",
      "Konotasinya netral hingga positif."
    ],
    "distractorAnalysis": "Menganggap \"sederhana\" selalu merendahkan kualitas.",
    "keyTakeaway": "\"Sederhana\" di sini berarti mudah dipahami secara positif."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-06",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kata \"keras\" pada kalimat \"Kritiknya keras tetapi membangun\" menunjukkan konotasi?",
    "options": [
      "Kasar dan merusak",
      "Pujian langsung",
      "Tidak jelas",
      "Tajam namun bermanfaat"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Keras\" berarti tajam/tegas dalam kritik.",
      "Kata \"tetapi membangun\" mengarahkan makna ke manfaat.",
      "Konotasinya tajam namun bermanfaat."
    ],
    "distractorAnalysis": "Mengabaikan \"tetapi membangun\" dan mengira \"keras\" selalu destruktif.",
    "keyTakeaway": "Kritiknya tajam tetapi bermanfaat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-07",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hubungan antara kalimat \"Harga beras naik.\" dan \"Warga mengeluh.\" adalah?",
    "options": [
      "Sebab–akibat",
      "Penambahan",
      "Urutan waktu",
      "Perbandingan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kenaikan harga memicu keluhan.",
      "Kalimat kedua adalah akibat dari kalimat pertama."
    ],
    "distractorAnalysis": "Mengira keduanya sekadar berurutan tanpa hubungan logis.",
    "keyTakeaway": "Hubungannya sebab–akibat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-08",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kalimat: \"Dia sangat rajin. Namun, hasil pekerjaannya tetap kurang memuaskan.\" Kata \"namun\" menunjukkan hubungan?",
    "options": [
      "Pengulangan",
      "Pilihan",
      "Sebab–akibat",
      "Pertentangan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Namun\" menandai kontras antar klausa.",
      "Klausa pertama positif (rajin), kedua negatif (kurang memuaskan).",
      "Hubungannya pertentangan."
    ],
    "distractorAnalysis": "Mengira \"namun\" sama dengan \"dan\" karena keduanya menyambung kalimat.",
    "keyTakeaway": "Hubungannya pertentangan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-09",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Yang dimaksud \"kata penghubung sebab\" pada kalimat \"Karena hujan, acara dibatalkan\" adalah?",
    "options": [
      "Tidak ada",
      "Karena",
      "Acara",
      "Hujan"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kata penghubung sebab menandai alasan.",
      "Dalam kalimat itu, \"karena\" memperkenalkan penyebab: hujan.",
      "Acara dibatalkan adalah akibatnya."
    ],
    "distractorAnalysis": "Memilih \"hujan\" karena itu memang penyebab; yang ditanya adalah kata penghubungnya.",
    "keyTakeaway": "Kata penghubung sebab adalah \"karena\"."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-10",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Pasangan kalimat \"Ia pintar. Ia juga berbakat.\" jika digabung paling tepat menjadi?",
    "options": [
      "Karena ia pintar, ia juga berbakat.",
      "Ia pintar dan juga berbakat.",
      "Ia pintar atau juga berbakat.",
      "Ia pintar tetapi juga berbakat."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kedua kalimat berisi sifat yang setara dan menambah.",
      "Penghubung yang tepat adalah \"dan\".",
      "Konjungsi \"tetapi/karena/jika/atau\" mengubah hubungan menjadi kontras/sebab/syarat/pilihan."
    ],
    "distractorAnalysis": "Memakai \"tetapi\" yang menyiratkan pertentangan, padahal kedua sifat setara.",
    "keyTakeaway": "Ia pintar dan juga berbakat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-11",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Siswa itu tidak hadir. Ia sedang sakit.\" Hubungan yang paling tepat adalah?",
    "options": [
      "Alasan",
      "Perbandingan",
      "Pengulangan",
      "Pilihan"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat kedua menjelaskan alasan ketidakhadiran.",
      "Hubungannya sebab/alasan."
    ],
    "distractorAnalysis": "Menganggap \"sedang sakit\" sebagai tambahan biasa tanpa alasan.",
    "keyTakeaway": "Kalimat kedua menjelaskan alasan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-12",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat: \"Walaupun biayanya mahal, kualitasnya tidak mengecewakan.\" Kata \"walaupun\" menunjukkan hubungan?",
    "options": [
      "Konsesif (mengakui hal yang berlawanan) dengan hasil yang tetap positif",
      "Penambahan",
      "Tujuan",
      "Sebab–akibat"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "\"Walaupun\" mengakui fakta yang berlawanan (mahal).",
      "Hasilnya tetap positif (tidak mengecewakan).",
      "Hubungannya konsesif, bukan sekadar pertentangan sederhana."
    ],
    "distractorAnalysis": "Mengira \"walaupun\" selalu menandai hubungan sebab–akibat.",
    "keyTakeaway": "Hubungannya konsesif: mengakui mahal, tetapi kualitas tetap baik."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-13",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Pemerintah menambah armada bus. Rute baru pun dibuka. Warga berharap waktu tunggu berkurang.",
    "stem": "Teks: \"Pemerintah menambah armada bus. Rute baru pun dibuka. Warga berharap waktu tunggu berkurang.\" Gagasan utama teks tersebut adalah?",
    "options": [
      "Warga menolak bus",
      "Harga bus naik",
      "Penambahan armada dan rute untuk memperbaiki layanan",
      "Rute lama ditutup"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kalimat 1: armada ditambah.",
      "Kalimat 2: rute baru dibuka.",
      "Kalimat 3: harapan perbaikan layanan.",
      "Gagasan utama: upaya perbaikan layanan bus."
    ],
    "distractorAnalysis": "Memilih salah satu detail (misalnya \"warga berharap\") sebagai gagasan utama.",
    "keyTakeaway": "Gagasan utamanya penambahan armada dan rute demi perbaikan layanan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-15",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Perpustakaan menambah jam buka hingga pukul 20.00. Jumlah pengunjung meningkat dua kali lipat.",
    "stem": "Teks: \"Perpustakaan menambah jam buka hingga pukul 20.00. Jumlah pengunjung meningkat dua kali lipat.\" Simpulan yang paling didukung?",
    "options": [
      "Jam buka membuat buku lebih banyak",
      "Pengunjung datang karena lapar",
      "Perpustakaan menutup pukul 20.00",
      "Perpanjangan jam buka beriringan dengan naiknya kunjungan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut jam buka diperpanjang.",
      "Teks menyebut kunjungan meningkat dua kali.",
      "Simpulan yang didukung: keduanya beriringan (tanpa memastikan sebab)."
    ],
    "distractorAnalysis": "Menyimpulkan perpanjangan jam pasti \"menyebabkan\" kenaikan; teks hanya menunjukkan kebersamaan.",
    "keyTakeaway": "Perpanjangan jam buka beriringan dengan kenaikan kunjungan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-16",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Siswa yang sarapan melaporkan lebih fokus di kelas.\" Simpulan yang tidak didukung teks adalah?",
    "options": [
      "Fokus bisa diamati di kelas",
      "Siswa yang tidak sarapan tidak dilaporkan sefokus itu",
      "Sarapan berhubungan dengan fokus",
      "Sarapan satu-satunya penentu nilai ujian"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks hanya menyebut hubungan sarapan–fokus.",
      "Tidak ada klaim \"satu-satunya penentu nilai\".",
      "Pilihan \"Sarapan satu-satunya penentu nilai ujian\" melampaui isi teks."
    ],
    "distractorAnalysis": "Mengira hubungan yang disebut teks cukup untuk menyimpulkan klaim mutlak.",
    "keyTakeaway": "Simpulan \"sarapan satu-satunya penentu nilai\" tidak didukung."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-17",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Dari 50 pemohon, 30 lulus wawancara dan 20 tidak.",
    "stem": "Teks: \"Dari 50 pemohon, 30 lulus wawancara dan 20 tidak.\" Simpulan yang benar?",
    "options": [
      "Semua pemohon lulus",
      "Wawancara tidak diikuti pemohon",
      "Pemohon yang lulus lebih sedikit",
      "Mayoritas pemohon lulus wawancara"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "30 dari 50 lulus.",
      "30 > 25 (setengah), jadi mayoritas lulus."
    ],
    "distractorAnalysis": "Mengira 30 kalah oleh 20 karena salah membaca angka.",
    "keyTakeaway": "Mayoritas pemohon lulus wawancara."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-18",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Petani menguji dua pupuk. Kelompok A tumbuh lebih tinggi. Petani masih akan mengulang uji musim depan.",
    "stem": "Teks: \"Petani menguji dua pupuk. Kelompok A tumbuh lebih tinggi. Petani masih akan mengulang uji musim depan.\" Simpulan paling hati-hati?",
    "options": [
      "Hasil awal menunjukkan pupuk A lebih baik, tetapi masih perlu pengujian ulang",
      "Pupuk A pasti terbaik selamanya",
      "Kedua pupuk sama saja",
      "Uji musim depan tidak perlu"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut A tumbuh lebih tinggi — hasil awal.",
      "Teks juga menyebut akan mengulang uji — belum final.",
      "Simpulan hati-hati: hasil awal menjanjikan, perlu uji ulang."
    ],
    "distractorAnalysis": "Mengambil kesimpulan mutlak padahal uji belum final.",
    "keyTakeaway": "Hasil awal menunjukkan A lebih baik, tetapi perlu diuji ulang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-ppu-19",
    "exam": "UTBK",
    "subject": "Pengetahuan dan Pemahaman Umum",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Aplikasi belajar mencatat 60% pengguna baru berhenti setelah seminggu.",
    "stem": "Teks: \"Aplikasi belajar mencatat 60% pengguna baru berhenti setelah seminggu.\" Simpulan yang didukung?",
    "options": [
      "Lebih dari separuh pengguna baru berhenti dalam seminggu",
      "Semua pengguna berhenti",
      "Pengguna lama pasti berhenti",
      "Aplikasi tidak berguna"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "60% = lebih dari separuh.",
      "Teks hanya menyebut pengguna baru.",
      "Simpulan a didukung teks."
    ],
    "distractorAnalysis": "Menggeneralisasi ke semua pengguna padahal teks hanya menyebut pengguna baru.",
    "keyTakeaway": "Lebih dari separuh pengguna baru berhenti dalam seminggu."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-01",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Membaca setiap hari memperkaya kosakata. Semakin banyak kosakata, semakin mudah seseorang memahami teks baru.",
    "stem": "Teks: \"Membaca setiap hari memperkaya kosakata. Semakin banyak kosakata, semakin mudah seseorang memahami teks baru.\" Gagasan utama teks adalah?",
    "options": [
      "Membaca hanya dilakukan anak-anak",
      "Teks baru selalu sulit",
      "Kosakata tidak penting untuk membaca",
      "Kebiasaan membaca memperkaya kosakata dan memudahkan pemahaman teks"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat 1: membaca memperkaya kosakata.",
      "Kalimat 2: kosakata memudahkan memahami teks baru.",
      "Kedua kalimat mendukung gagasan: membaca memperkaya kosakata dan memudahkan pemahaman."
    ],
    "distractorAnalysis": "Mengambil satu kalimat sebagai gagasan utama tanpa memperhatikan hubungan kedua kalimat.",
    "keyTakeaway": "Gagasan utamanya manfaat membaca bagi kosakata dan pemahaman."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-02",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Sampah plastik mencemari laut. Ikan-ikan menelan potongan plastik. Akibatnya, rantai makanan terganggu.",
    "stem": "Teks: \"Sampah plastik mencemari laut. Ikan-ikan menelan potongan plastik. Akibatnya, rantai makanan terganggu.\" Gagasan utama teks adalah?",
    "options": [
      "Laut tidak tercemar",
      "Dampak sampah plastik terhadap rantai makanan laut",
      "Plastik bermanfaat bagi ikan",
      "Cara membuat plastik"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kalimat 1: plastik mencemari laut.",
      "Kalimat 2: ikan menelan plastik.",
      "Kalimat 3: rantai makanan terganggu.",
      "Gagasan utama: dampak plastik pada rantai makanan laut."
    ],
    "distractorAnalysis": "Memilih detail \"ikan menelan plastik\" sebagai gagasan utama.",
    "keyTakeaway": "Gagasan utamanya dampak sampah plastik pada rantai makanan laut."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-03",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Beberapa sekolah menyarankan pekerjaan rumah singkat. Alasannya, tugas panjang membuat siswa kelelahan. Sekolah lain tetap memberi tugas panjang.",
    "stem": "Teks: \"Beberapa sekolah menyarankan pekerjaan rumah singkat. Alasannya, tugas panjang membuat siswa kelelahan. Sekolah lain tetap memberi tugas panjang.\" Gagasan utama teks?",
    "options": [
      "Pekerjaan rumah selalu efektif",
      "Semua sekolah menghapus pekerjaan rumah",
      "Perbedaan kebijakan sekolah mengenai panjang pekerjaan rumah",
      "Siswa tidak pernah lelah"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kalimat 1–2: sebagian sekolah menyarankan tugas singkat.",
      "Kalimat 3: sekolah lain tetap memberi tugas panjang.",
      "Gagasan utama: perbedaan kebijakan tentang panjang PR."
    ],
    "distractorAnalysis": "Mengira semua sekolah sepakat menghapus PR; padahal teks menyebut perbedaan.",
    "keyTakeaway": "Gagasan utamanya perbedaan kebijakan panjang PR antarsekolah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-04",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Kota membangun taman di bekas lahan kosong. Taman itu kini menjadi tempat warga berolahraga. Udara di sekitarnya juga dilaporkan lebih segar.",
    "stem": "Teks: \"Kota membangun taman di bekas lahan kosong. Taman itu kini menjadi tempat warga berolahraga. Udara di sekitarnya juga dilaporkan lebih segar.\" Gagasan utama teks?",
    "options": [
      "Warga tidak berolahraga",
      "Lahan kosong harus dijual",
      "Taman menurunkan kebersihan",
      "Manfaat taman kota bagi warga dan lingkungan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat 1: pembangunan taman.",
      "Kalimat 2: warga berolahraga.",
      "Kalimat 3: udara lebih segar.",
      "Gagasan utama: manfaat taman bagi warga dan lingkungan."
    ],
    "distractorAnalysis": "Menganggap kalimat pertama (pembangunan taman) sebagai gagasan utama tanpa melihat manfaatnya.",
    "keyTakeaway": "Gagasan utamanya manfaat taman kota."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-05",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Kesimpulan harus didukung bukti, bukan sekadar opini.\" Pilihan berikut yang paling sesuai sebagai gagasan utama paragraf argumentasi?",
    "options": [
      "Kesimpulan tidak perlu alasan",
      "Opini lebih penting daripada bukti",
      "Semua opini pasti benar",
      "Argumen yang kuat perlu didukung bukti, bukan hanya opini"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat penuntun menyatakan: kesimpulan perlu bukti.",
      "Gagasan utama harus mempertahankan arah ini.",
      "Pilihan \"Argumen yang kuat perlu didukung bukti, bukan hanya opini\" paling setia pada makna kalimat."
    ],
    "distractorAnalysis": "Memilih \"Opini lebih penting\" karena menyukai kata opini, padahal berlawanan makna.",
    "keyTakeaway": "Gagasan utamanya: argumen kuat perlu bukti, bukan sekadar opini."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-06",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Penelitian awal menemukan bahwa siswa yang tidur cukup mendapat nilai lebih baik. Namun, penelitian itu hanya melibatkan 40 siswa dari satu sekolah.",
    "stem": "Teks: \"Penelitian awal menemukan bahwa siswa yang tidur cukup mendapat nilai lebih baik. Namun, penelitian itu hanya melibatkan 40 siswa dari satu sekolah.\" Penilaian paling tepat tentang teks?",
    "options": [
      "Hasilnya menarik, tetapi keterbatasan sampel membuat generalisasi belum kuat",
      "Penelitian tidak memiliki hasil",
      "Tidur tidak berhubungan dengan nilai",
      "Penelitian tidak sah karena sampelnya kecil sekali"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut temuan positif (nilai lebih baik).",
      "Teks menegaskan sampel hanya 40 siswa dari satu sekolah.",
      "Kesimpulan: temuan menarik tetapi belum kuat digeneralisasi."
    ],
    "distractorAnalysis": "Menganggap penelitian \"tidak sah\" padahal teks hanya menunjukkan keterbatasan, bukan kesalahan.",
    "keyTakeaway": "Temuan menarik, tetapi generalisasi belum kuat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-08",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Susunan kalimat yang tepat untuk paragraf deskripsi ringkas adalah?",
    "options": [
      "Pengunjung sering berfoto di sana. Pantai itu berpasir putih. Ombaknya tenang pada pagi hari.",
      "Ombaknya tenang pada pagi hari. Pantai itu berpasir putih. Pengunjung sering berfoto di sana.",
      "Pantai itu berpasir putih. Ombaknya tenang pada pagi hari. Pengunjung sering berfoto di sana.",
      "Pantai itu berpasir putih. Pengunjung sering berfoto di sana. Ombaknya tenang pada pagi hari."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kalimat topik: pantai berpasir putih.",
      "Detail: ombak tenang.",
      "Akibat/kebiasaan: pengunjung berfoto.",
      "Urutan a paling koheren: topik → detail → kegiatan."
    ],
    "distractorAnalysis": "Menempatkan detail sebelum kalimat topik sehingga alurnya terasa terbalik.",
    "keyTakeaway": "Susunannya: topik → detail → kegiatan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-10",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Paragraf: \"Pada musim hujan, jalan menjadi licin. ( ... ) Pengendara diminta memperlambat kendaraan.\" Kalimat yang paling tepat mengisi rumpang?",
    "options": [
      "Oleh karena itu, padi tumbuh subur.",
      "Pengendara senang.",
      "Jembatan itu berwarna biru.",
      "Kecelakaan pun meningkat."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat sebelum rumpang: jalan licin.",
      "Kalimat sesudah rumpang: imbauan memperlambat.",
      "Kalimat yang menghubungkan sebab (licin) dan akibat (imbauan) adalah \"Kecelakaan pun meningkat\"."
    ],
    "distractorAnalysis": "Memilih kalimat indah tetapi tidak nyambung dengan jalan licin dan imbauan pengendara.",
    "keyTakeaway": "Kalimat pengisi yang tepat: \"Kecelakaan pun meningkat.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-11",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat: \"Karena hujan deras, lalu acara ditunda.\" Manakah perbaikan sehingga kalimat menjadi efektif?",
    "options": [
      "Karena hujan deras, acara ditunda.",
      "Karena hujan deras dan lalu acara ditunda.",
      "Karena hujan deras, lalu acara pun ditunda.",
      "Karena hujan deras lalu acara ditunda."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat bermasalah karena memakai dua penanda hubungan (\"karena\" dan \"lalu\").",
      "Penanda \"karena\" saja sudah cukup untuk hubungan sebab.",
      "Perbaikan: hilangkan \"lalu\"."
    ],
    "distractorAnalysis": "Mempertahankan kedua penanda; kalimat menjadi rancu.",
    "keyTakeaway": "Perbaikan tepat: \"Karena hujan deras, acara ditunda.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-12",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Urutan paragraf yang logis untuk teks eksposisi: (1) Kesimpulan tentang manfaat membaca. (2) Membaca memperkaya wawasan. (3) Membaca melatih konsentrasi. (4) Manfaat membaca bagi pelajar.",
    "options": [
      "(2), (4), (3), (1)",
      "(4), (2), (3), (1)",
      "(1), (2), (3), (4)",
      "(2), (3), (4), (1)"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "(4) kalimat topik: manfaat membaca bagi pelajar.",
      "(2) dan (3) dua manfaat pendukung.",
      "(1) kesimpulan penutup.",
      "Urutan yang logis: (4), (2), (3), (1)."
    ],
    "distractorAnalysis": "Menaruh kesimpulan (1) di awal, sehingga paragraf tidak punya kalimat topik yang jelas.",
    "keyTakeaway": "Urutan logisnya: (4), (2), (3), (1)."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-13",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Manakah kalimat yang paling efektif?",
    "options": [
      "Peneliti adalah penemu dari kualitas tidur yang memengaruhi daya fokus siswa.",
      "Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.",
      "Peneliti menemukan kalau bahwa kualitas tidur memengaruhi daya fokus siswa.",
      "Peneliti adalah orang yang menemukan bahwa kualitas tidur itu memengaruhi daya fokus dari siswa."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kalimat \"Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.\": subjek jelas (Peneliti), predikat (menemukan), objek berklausa jelas.",
      "Kalimat \"Peneliti adalah orang yang menemukan...\" berbelit (\"yang\", \"dari\").",
      "\"Peneliti dapat menemukan...\" menambah kata keterangan tak perlu; \"kalau bahwa\" salah; \"Peneliti adalah penemu dari...\" mengubah makna."
    ],
    "distractorAnalysis": "Memilih kalimat terpanjang karena mengira kata lebih banyak = lebih ilmiah.",
    "keyTakeaway": "Kalimat efektif adalah \"Peneliti menemukan bahwa kualitas tidur memengaruhi daya fokus siswa.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-15",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Kalimat \"Ia telah menuliskan surat itu\" memiliki kata yang seharusnya disunting. Kata yang tidak perlu adalah?",
    "options": [
      "itu",
      "menuliskan",
      "surat",
      "telah"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Kalimat sudah bermakna jelas: ia menuliskan surat itu.",
      "Kata \"telah\" tidak wajib bila konteks tidak menuntut waktu selesai.",
      "Menyunting \"telah\" membuat kalimat lebih ringkas."
    ],
    "distractorAnalysis": "Menghapus \"surat\" atau \"itu\" justru menghilangkan unsur pokok/penunjuk.",
    "keyTakeaway": "Kata \"telah\" dapat dihapus agar kalimat lebih ringkas."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-16",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Penulisan kata yang baku adalah?",
    "options": [
      "praktiek",
      "praktek",
      "praktik",
      "practik"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Bentuk baku dalam bahasa Indonesia adalah \"praktik\".",
      "Bentuk lain adalah variasi tidak baku."
    ],
    "distractorAnalysis": "Mengira \"praktek\" baku karena sering dipakai sehari-hari.",
    "keyTakeaway": "Kata baku yang benar: praktik."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-17",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Para siswa-siswa mengikuti lomba.\" perlu disunting karena?",
    "options": [
      "Kalimat terlalu pendek",
      "Kata \"lomba\" salah eja",
      "Tidak ada predikat",
      "Pemakaian \"para\" dan pengulangan \"siswa-siswa\" mubazir"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "\"Para\" sudah menyatakan jamak.",
      "Mengulang bentuk jamak \"siswa-siswa\" setelah \"para\" menjadi mubazir.",
      "Perbaikan: \"Para siswa mengikuti lomba.\""
    ],
    "distractorAnalysis": "Mengira bentuk jamak ganda memperjelas padahal itu pemborosan.",
    "keyTakeaway": "Pemakaian \"para\" dan \"siswa-siswa\" sekaligus mubazir."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-18",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kata yang tepat mengisi kalimat \"Keputusan itu disepakati ... oleh seluruh anggota\" adalah?",
    "options": [
      "bulat-bulat",
      "pembulatan",
      "bulatan",
      "bulat"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Ungkapan baku yang lazim: \"sepakat bulat\" atau \"disepakati bulat\".",
      "\"Bulat\" di sini berarti utuh tanpa keberatan."
    ],
    "distractorAnalysis": "Memilih \"bulat-bulat\" karena mengira perlu bentuk ulang; frasa bakunya \"sepakat bulat\".",
    "keyTakeaway": "Kata yang tepat: bulat."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-19",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Kalimat \"Ia mengatakan bahwa dia tidak setuju\" dapat disunting menjadi lebih ringkas tanpa mengubah makna menjadi?",
    "options": [
      "Ia mengatakan dirinya setuju.",
      "Ia setuju.",
      "Ia tidak setuju.",
      "Ia mengatakan setuju."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kalimat asli: ia menyatakan ketidaksetujuan.",
      "Bentuk paling ringkas yang mempertahankan makna: \"Ia tidak setuju.\""
    ],
    "distractorAnalysis": "Mengira kalimat yang lebih panjang selalu lebih ingin.",
    "keyTakeaway": "Suntingan ringkasnya: \"Ia tidak setuju.\""
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pbm-20",
    "exam": "UTBK",
    "subject": "Pemahaman Bacaan dan Menulis",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Kalimat \"Bagi siswa yang tidak membawa kartu, harus melapor ke guru.\" perlu diperbaiki karena?",
    "options": [
      "Terlalu panjang",
      "Tidak ada objek",
      "Subjeknya kabur; lebih tepat \"Siswa yang tidak membawa kartu harus melapor...\"",
      "Tidak memakai tanda seru"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kata depan \"bagi\" di depan subjek membuat subjek tidak jelas.",
      "Perbaikan: hapus \"bagi\" sehingga \"Siswa yang tidak membawa kartu\" menjadi subjek.",
      "Predikat \"harus melapor\" lalu menyatakan keharusan."
    ],
    "distractorAnalysis": "Mengira \"bagi\" diperlukan untuk menyatakan tujuan padahal tanpa \"bagi\" kalimat lebih efektif.",
    "keyTakeaway": "Kalimat tidak memiliki subjek jelas karena kata \"bagi\"; perbaikannya menghapus \"bagi\"."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-01",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hasil dari 18 − 6 ÷ 2 + 4 adalah?",
    "options": [
      "20",
      "13",
      "16",
      "19"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Bagi dulu: 6 ÷ 2 = 3.",
      "Lalu 18 − 3 + 4 = 15 + 4 = 19."
    ],
    "distractorAnalysis": "Menghitung dari kiri ke kanan (18 − 6 = 12, 12 ÷ 2 = 6) dan mendapat 10; pembagian harus didahulukan.",
    "keyTakeaway": "Hasilnya 19."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-02",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Bentuk persen dari 0,375 adalah?",
    "options": [
      "375%",
      "37,5%",
      "3,75%",
      "0,375%"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Persen berarti per seratus: kalikan dengan 100%.",
      "0,375 × 100 = 37,5.",
      "Jadi 37,5%."
    ],
    "distractorAnalysis": "Menjawab 3,75% karena menggeser koma satu digit terlalu sedikit.",
    "keyTakeaway": "0,375 sama dengan 37,5%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-03",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Rasio uang Ani : Budi adalah 5 : 3. Jika total uang mereka Rp 80.000, berapa uang Budi?",
    "options": [
      "Rp 24.000",
      "Rp 40.000",
      "Rp 30.000",
      "Rp 50.000"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Jumlah perbandingan = 5 + 3 = 8 bagian.",
      "Satu bagian = 80.000 ÷ 8 = 10.000.",
      "Uang Budi (3 bagian) = 3 × 10.000 = 30.000."
    ],
    "distractorAnalysis": "Menjawab Rp 50.000 (milik Ani) karena tertukar bagian rasio.",
    "keyTakeaway": "Uang Budi Rp 30.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-04",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Nilai dari 2³ × 2² ÷ 2⁴ adalah?",
    "options": [
      "2",
      "16",
      "1",
      "4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Saat bilangan berpangkat sama dikali: 2³ × 2² = 2^(3+2) = 2⁵.",
      "Dibagi 2⁴: 2^(5−4) = 2¹.",
      "2¹ = 2."
    ],
    "distractorAnalysis": "Menjawab 4 karena salah menjumlahkan pangkat (3+2−4 dihitung 2, lalu dikira 2²).",
    "keyTakeaway": "Hasilnya 2."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-06",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Jika 4x − 3 = 21, maka nilai x adalah?",
    "options": [
      "5",
      "9",
      "4,5",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Tambah 3 di kedua ruas: 4x = 24.",
      "Bagi dengan 4: x = 6.",
      "Cek: 4(6) − 3 = 21."
    ],
    "distractorAnalysis": "Menjawab 4,5 karena membagi 21 dengan 4 tanpa menambah 3 dulu.",
    "keyTakeaway": "Nilai x adalah 6."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-08",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sistem persamaan x + y = 10 dan x − y = 4. Nilai x dan y adalah?",
    "options": [
      "x = 5, y = 5",
      "x = 6, y = 4",
      "x = 7, y = 3",
      "x = 8, y = 2"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Jumlahkan kedua persamaan: 2x = 14 → x = 7.",
      "Substitusi x = 7 ke x + y = 10 → y = 3.",
      "Cek: 7 − 3 = 4."
    ],
    "distractorAnalysis": "Menukar antara x dan y sehingga menjawab x = 3, y = 7.",
    "keyTakeaway": "Solusinya x = 7 dan y = 3."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-11",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Luas persegi panjang dengan panjang 12 cm dan lebar 7 cm adalah?",
    "options": [
      "72 cm²",
      "42 cm²",
      "96 cm²",
      "84 cm²"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Luas = panjang × lebar = 12 × 7.",
      "12 × 7 = 84."
    ],
    "distractorAnalysis": "Menjawab 38 cm² karena menjumlahkan (2×(12+7) = 38) yang merupakan keliling, bukan luas.",
    "keyTakeaway": "Luasnya 84 cm²."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-12",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah segitiga siku-siku memiliki alas 9 cm dan tinggi 12 cm. Berapa panjang hipotenusanya?",
    "options": [
      "16 cm",
      "21 cm",
      "13 cm",
      "15 cm"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teorema Pythagoras: c² = 9² + 12² = 81 + 144 = 225.",
      "c = √225 = 15 cm."
    ],
    "distractorAnalysis": "Menjawab 21 cm karena menjumlahkan 9 + 12; hipotenusa dihitung dengan Pythagoras.",
    "keyTakeaway": "Panjang hipotenusanya 15 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-13",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Keliling lingkaran berjari-jari 14 cm (π = 22/7) adalah?",
    "options": [
      "176 cm",
      "44 cm",
      "88 cm",
      "616 cm"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Keliling = 2πr = 2 × 22/7 × 14.",
      "2 × 22/7 × 14 = 2 × 44 = 88 cm."
    ],
    "distractorAnalysis": "Menjawab 154 cm² karena menghitung luas (πr² = 22/7 × 196 = 616? tidak — 616); 154 adalah π×7². Perhatikan rumus keliling bukan luas.",
    "keyTakeaway": "Keliling lingkarannya 88 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-16",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Median dari data 3, 7, 5, 9, 11 adalah?",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Urutkan: 3, 5, 7, 9, 11.",
      "Banyak data 5 (ganjil), median adalah data ke-3.",
      "Median = 7."
    ],
    "distractorAnalysis": "Menjawab 5 karena mengambil data kedua; median adalah data tengah setelah diurutkan, yaitu ke-3 dari 5.",
    "keyTakeaway": "Mediannya adalah 7."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-17",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Dalam sebuah kelas, 60% siswa menyukai matematika. Jika 18 siswa menyukai matematika, berapa jumlah siswa kelas?",
    "options": [
      "36",
      "27",
      "32",
      "30"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Misalkan jumlah siswa x; 60% × x = 18.",
      "0,6x = 18 → x = 18 ÷ 0,6 = 30.",
      "Cek: 60% × 30 = 18."
    ],
    "distractorAnalysis": "Menjawab 36 karena mengira 18 adalah 50%.",
    "keyTakeaway": "Jumlah siswa kelas 30."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-18",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sebuah kartu diambil dari 10 kartu bernomor 1–10 secara acak. Berapa peluang terambil kartu bernomor prima?",
    "options": [
      "3/10",
      "3/5",
      "2/5",
      "1/5"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Bilangan prima dari 1–10: 2, 3, 5, 7 → ada 4.",
      "Peluang = 4/10 = 2/5."
    ],
    "distractorAnalysis": "Menghitung 1 sebagai prima sehingga mendapat 5/10 = 1/2; 1 bukan bilangan prima.",
    "keyTakeaway": "Peluangnya 2/5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pk-20",
    "exam": "UTBK",
    "subject": "Pengetahuan Kuantitatif",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Modus dari data 4, 5, 5, 6, 7, 5 adalah?",
    "options": [
      "Tidak ada modus",
      "7",
      "5",
      "4"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Hitung kemunculan tiap data: 5 muncul tiga kali, data lain sekali.",
      "Nilai yang paling sering muncul adalah modus.",
      "Modus = 5."
    ],
    "distractorAnalysis": "Memilih 7 karena mengira data terbesar adalah modus, padahal modus adalah yang paling sering muncul.",
    "keyTakeaway": "Modusnya adalah 5."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-01",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Peneliti menumbuhkan 60 bibit selada dalam dua kelompok. Kelompok pertama dipaparkan pada cahaya biru selama 12 jam setiap hari, sedangkan kelompok kedua tetap pada cahaya redup. Setelah tiga pekan, bibit di bawah cahaya biru memiliki daun 20% lebih lebar. Peneliti menekankan bahwa hasil ini baru diuji pada skala laboratorium.",
    "stem": "Menurut teks, berapa lama bibit dipaparkan pada cahaya biru?",
    "options": [
      "Tidak disebut",
      "12 jam sehari",
      "6 jam sehari",
      "Sepanjang malam"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menyebut bibit dipaparkan pada cahaya biru \"selama 12 jam setiap hari\".",
      "Opsi lain tidak sesuai angka pada teks."
    ],
    "distractorAnalysis": "Memilih \"24 jam\" karena mengira paparan dilakukan sepanjang hari; teks menyebut 12 jam.",
    "keyTakeaway": "Bibit dipaparkan pada cahaya biru 12 jam sehari."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-02",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Peneliti menumbuhkan 60 bibit selada dalam dua kelompok. Kelompok pertama dipaparkan pada cahaya biru selama 12 jam setiap hari, sedangkan kelompok kedua tetap pada cahaya redup. Setelah tiga pekan, bibit di bawah cahaya biru memiliki daun 20% lebih lebar. Peneliti menekankan bahwa hasil ini baru diuji pada skala laboratorium.",
    "stem": "Apa yang dapat disimpulkan dari perbandingan daun bibit pada teks?",
    "options": [
      "Cahaya meredup membuat daun melebar",
      "Daun bibit di bawah cahaya biru lebih lebar daripada kontrol",
      "Daun tidak terpengaruh cahaya",
      "Daun bibit kontrol lebih lebar"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks menyatakan daun di bawah cahaya biru 20% lebih lebar.",
      "Kelompok kedua adalah pembanding (kontrol).",
      "Maka daun kelompok cahaya biru lebih lebar."
    ],
    "distractorAnalysis": "Membalik arah perbandingan karena lupa mana kelompok eksperimen.",
    "keyTakeaway": "Daun di bawah cahaya biru lebih lebar daripada kontrol."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-03",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Peneliti menumbuhkan 60 bibit selada dalam dua kelompok. Kelompok pertama dipaparkan pada cahaya biru selama 12 jam setiap hari, sedangkan kelompok kedua tetap pada cahaya redup. Setelah tiga pekan, bibit di bawah cahaya biru memiliki daun 20% lebih lebar. Peneliti menekankan bahwa hasil ini baru diuji pada skala laboratorium.",
    "stem": "Pernyataan mana yang TIDAK didukung teks tentang uji tersebut?",
    "options": [
      "Jumlah bibit yang ditumbuhkan 60",
      "Cahaya biru pasti meningkatkan hasil panen di semua lahan",
      "Perbedaan lebar daun diamati setelah tiga pekan",
      "Ada dua kelompok bibit"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks hanya menyebut hasil laboratorium dan menekankan keterbatasan skala.",
      "Tidak ada klaim berlaku untuk semua lahan.",
      "Maka pernyataan a tidak didukung."
    ],
    "distractorAnalysis": "Menganggap temuan laboratorium langsung berlaku universal; teks justru menekankan keterbatasannya.",
    "keyTakeaway": "Pernyataan tentang \"semua lahan\" tidak didukung teks."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-04",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Peneliti menumbuhkan 60 bibit selada dalam dua kelompok. Kelompok pertama dipaparkan pada cahaya biru selama 12 jam setiap hari, sedangkan kelompok kedua tetap pada cahaya redup. Setelah tiga pekan, bibit di bawah cahaya biru memiliki daun 20% lebih lebar. Peneliti menekankan bahwa hasil ini baru diuji pada skala laboratorium.",
    "stem": "Mengapa teks menyebutkan pengujian \"baru pada skala laboratorium\"?",
    "options": [
      "Untuk menunjukkan temuan belum tentu berlaku di kondisi lapangan",
      "Karena laboratorium tidak memiliki cahaya",
      "Untuk menyatakan penelitian gagal",
      "Agar pembaca tidak percaya data"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kalimat terakhir memberi catatan keterbatasan.",
      "Skala laboratorium berarti kondisi terkontrol, belum lapangan.",
      "Fungsinya mengingatkan generalisasi perlu bukti lanjutan."
    ],
    "distractorAnalysis": "Menganggap catatan itu berarti penelitian gagal; padahal hanya keterbatasan cakupan.",
    "keyTakeaway": "Untuk menegaskan temuan belum tentu berlaku di lapangan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-05",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Peneliti menumbuhkan 60 bibit selada dalam dua kelompok. Kelompok pertama dipaparkan pada cahaya biru selama 12 jam setiap hari, sedangkan kelompok kedua tetap pada cahaya redup. Setelah tiga pekan, bibit di bawah cahaya biru memiliki daun 20% lebih lebar. Peneliti menekankan bahwa hasil ini baru diuji pada skala laboratorium.",
    "stem": "Dari data pada teks, berapa selisih persentase lebar daun jika daun kontrol lebarnya 10 cm?",
    "options": [
      "20 cm",
      "8 cm",
      "0,2 cm",
      "2 cm"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Daun cahaya biru 20% lebih lebar dari kontrol.",
      "20% × 10 cm = 2 cm.",
      "Selisih lebar = 2 cm."
    ],
    "distractorAnalysis": "Menjawab 20 cm karena mengira 20% berarti 20 cm, lupa menghitung persen dari 10 cm.",
    "keyTakeaway": "Selisih lebarnya 2 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-06",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Suhu air kolam diukur setiap pagi selama seminggu. Rata-rata suhu 27°C dengan selisih 1°C.",
    "stem": "Teks: \"Suhu air kolam diukur setiap pagi selama seminggu. Rata-rata suhu 27°C dengan selisih 1°C.\" Informasi yang dapat dipastikan?",
    "options": [
      "Pengukuran hanya sekali",
      "Kolam dipanaskan",
      "Suhu selalu tepat 27°C",
      "Pengukuran dilakukan setiap pagi"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut pengukuran setiap pagi selama seminggu.",
      "Rata-rata 27°C dengan selisih 1°C berarti suhu dapat bervariasi, bukan selalu tepat 27.",
      "Maka hanya \"pengukuran setiap pagi\" yang dapat dipastikan."
    ],
    "distractorAnalysis": "Mengira \"rata-rata 27°C\" berarti suhunya selalu 27°C.",
    "keyTakeaway": "Pengukuran dilakukan setiap pagi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-07",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Tanaman A diberi pupuk organik, tanaman B tidak. Setelah satu bulan, A lebih tinggi 15 cm.\" Berapa tinggi A jika B setinggi 40 cm?",
    "options": [
      "45 cm",
      "55 cm",
      "25 cm",
      "60 cm"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "A lebih tinggi 15 cm daripada B.",
      "Tinggi A = 40 + 15 = 55 cm."
    ],
    "distractorAnalysis": "Menjawab 25 cm karena mengurangi 40 − 15; A \"lebih tinggi\" berarti menambah.",
    "keyTakeaway": "Tinggi tanaman A 55 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-08",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Dalam percobaan, 3 dari 10 pot menghasilkan bunga kuning dan sisanya merah.",
    "stem": "Teks: \"Dalam percobaan, 3 dari 10 pot menghasilkan bunga kuning dan sisanya merah.\" Pernyataan yang didukung?",
    "options": [
      "Tidak ada bunga merah",
      "Bunga merah 3 pot",
      "Mayoritas pot menghasilkan bunga merah",
      "Semua bunga kuning"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "3 pot kuning, sisanya 10 − 3 = 7 pot merah.",
      "7 dari 10 adalah mayoritas.",
      "Maka mayoritas merah."
    ],
    "distractorAnalysis": "Membalik jumlah: mengira \"sisanya\" lebih sedikit daripada 3.",
    "keyTakeaway": "Mayoritas pot menghasilkan bunga merah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-09",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Dua jam setelah minuman dikonsumsi, detak jantung rata-rata naik 8%. Namun, pengukuran dilakukan tanpa kontrol plasebo.",
    "stem": "Teks: \"Dua jam setelah minuman dikonsumsi, detak jantung rata-rata naik 8%. Namun, pengukuran dilakukan tanpa kontrol plasebo.\" Apa kelemahan utama desain ini?",
    "options": [
      "Tidak ada kontrol plasebo sehingga efek dapat berasal dari harapan",
      "Rata-rata tidak boleh dipakai",
      "Waktu dua jam terlalu lama",
      "Detak jantung tidak dapat diukur"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut pengukuran tanpa kontrol plasebo.",
      "Tanpa plasebo, perubahan bisa disebabkan harapan/efek lain.",
      "Kelemahan desainnya: tidak ada kontrol plasebo."
    ],
    "distractorAnalysis": "Mengira \"8%\" terlalu kecil untuk berarti, lalu melewatkan masalah desain.",
    "keyTakeaway": "Kelemahan utamanya tidak adanya kontrol plasebo."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-10",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Satelit mengorbit Bumi setiap 90 menit pada ketinggian 400 km. Orbitnya tampak tidak stabil karena gesekan atmosfer tipis.",
    "stem": "Teks: \"Satelit mengorbit Bumi setiap 90 menit pada ketinggian 400 km. Orbitnya tampak tidak stabil karena gesekan atmosfer tipis.\" Mengapa orbit dapat berubah?",
    "options": [
      "Gesekan dengan atmosfer tipis memengaruhi gerak satelit",
      "Ketinggian 400 km terlalu rendah untuk sinyal",
      "Bumi berputar berlawanan",
      "Satelit tidak memiliki mesin"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut \"gesekan atmosfer tipis\" sebagai penyebab orbit tampak tidak stabil.",
      "Dari kalimat itu, gesekan menjelaskan perubahan orbit."
    ],
    "distractorAnalysis": "Mengira orbit tidak stabil karena cepatnya waktu 90 menit; teks menyebut penyebabnya gesekan.",
    "keyTakeaway": "Orbit berubah karena gesekan dengan atmosfer tipis."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-13",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Warga desa biasa berjalan kaki 3 km ke pasar. Sejak jembatan baru dibangun, waktu tempuh berkurang sekitar 20 menit.",
    "stem": "Teks: \"Warga desa biasa berjalan kaki 3 km ke pasar. Sejak jembatan baru dibangun, waktu tempuh berkurang sekitar 20 menit.\" Apa yang dapat disimpulkan?",
    "options": [
      "Jembatan baru mempersingkat waktu tempuh warga",
      "Pasar pindah lebih dekat",
      "Jembatan menambah jarak",
      "Warga berhenti ke pasar"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Teks menyebut waktu tempuh berkurang sejak jembatan baru.",
      "Simpulan langsung: jembatan mempersingkat waktu tempuh."
    ],
    "distractorAnalysis": "Menyimpulkan pasar pindah padahal teks tidak menyebutnya.",
    "keyTakeaway": "Jembatan baru mempersingkat waktu tempuh warga."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-14",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Di perpustakaan, buku pelajaran dipinjam jauh lebih sering daripada buku fiksi.",
    "stem": "Teks: \"Di perpustakaan, buku pelajaran dipinjam jauh lebih sering daripada buku fiksi.\" Yang paling mungkin disimpulkan?",
    "options": [
      "Buku pelajaran tidak tersedia",
      "Buku fiksi rusak",
      "Semua orang tidak suka fiksi",
      "Kebutuhan buku pelajaran lebih besar daripada buku fiksi di perpustakaan itu"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks membandingkan frekuensi peminjaman: buku pelajaran jauh lebih sering.",
      "Inferensi paling wajar: kebutuhan pelajaran lebih besar."
    ],
    "distractorAnalysis": "Menggeneralisasi ke \"semua orang\" sehingga melampaui data perpustakaan.",
    "keyTakeaway": "Kebutuhan buku pelajaran lebih besar di perpustakaan itu."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-15",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sejak harga minyak goreng naik, sejumlah pedagang gorengan mengurangi ukuran porsi.",
    "stem": "Teks: \"Sejak harga minyak goreng naik, sejumlah pedagang gorengan mengurangi ukuran porsi.\" Apa inferensi terbaik?",
    "options": [
      "Pedagang menaikkan harga",
      "Pedagang berusaha menjaga biaya saat harga bahan naik",
      "Pedagang menambah porsi",
      "Harga minyak turun"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Kenaikan harga minyak menekan biaya.",
      "Respons pedagang: mengurangi porsi.",
      "Inferensi: usaha menjaga biaya."
    ],
    "distractorAnalysis": "Mengira mengurangi porsi berarti menaikkan harga; keduanya berbeda.",
    "keyTakeaway": "Pedagang berusaha menjaga biaya di tengah kenaikan harga bahan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-16",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Dokter mengatakan pasien dalam kondisi stabil. Keluarga tetap khawatir karena hasil pemeriksaan detail belum keluar.",
    "stem": "Teks: \"Dokter mengatakan pasien dalam kondisi stabil. Keluarga tetap khawatir karena hasil pemeriksaan detail belum keluar.\" Sikap keluarga paling wajar?",
    "options": [
      "Mereka tidak peduli",
      "Mereka menahan penilaian sampai hasil lengkap tersedia",
      "Mereka sudah pasti lega",
      "Mereka yakin pasien memburuk"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Teks: kondisi stabil, tetapi hasil detail belum keluar.",
      "Kekhawatiran keluarga masuk akal",
      "Inferensi: keluarga menunggu hasil lengkap."
    ],
    "distractorAnalysis": "Menyimpulkan pasien memburuk padahal dokter menyebut stabil; teks hanya menyebut hasil belum lengkap.",
    "keyTakeaway": "Keluarga menahan penilaian sampai hasil lengkap tersedia."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-17",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Sekolah di pedalaman kekurangan guru matematika. Untuk sementara, guru lain diminta mengajar matematika.",
    "stem": "Teks: \"Sekolah di pedalaman kekurangan guru matematika. Untuk sementara, guru lain diminta mengajar matematika.\" Dampak yang paling mungkin?",
    "options": [
      "Guru matematika bertambah",
      "Siswa berhenti belajar matematika",
      "Sekolah tutup",
      "Kualitas pengajaran matematika dapat menurun karena guru belum tentu ahli di bidangnya"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks: kekurangan guru matematika → guru lain mengajar.",
      "Guru lain belum tentu berlatar matematika.",
      "Inferensi: kualitas pengajaran berisiko menurun."
    ],
    "distractorAnalysis": "Mengira semua guru lain ahli matematika sehingga tidak ada dampak.",
    "keyTakeaway": "Kualitas pengajaran matematika berisiko menurun."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-18",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Kota menaikkan tarif angkutan umum. Sebulan kemudian, jumlah penumpang bus menurun.",
    "stem": "Teks: \"Kota menaikkan tarif angkutan umum. Sebulan kemudian, jumlah penumpang bus menurun.\" Simpulan paling hati-hati?",
    "options": [
      "Kenaikan tarif beriringan dengan turunnya penumpang, tetapi penyebab pastinya belum pasti",
      "Bus lebih cepat",
      "Kenaikan tarif pasti satu-satunya penyebab penurunan",
      "Penumpang tidak pernah menurun"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Dua peristiwa terjadi berurutan.",
      "Teks tidak mengontrol faktor lain.",
      "Simpulan hati-hati: beriringan, penyebab belum pasti."
    ],
    "distractorAnalysis": "Menyimpulkan sebab pasti dari korelasi tanpa kontrol faktor lain.",
    "keyTakeaway": "Kenaikan tarif beriringan dengan penurunan penumpang; penyebabnya belum pasti."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-19",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Laporan menyebut 70% lulusan program pelatihan bekerja dalam 6 bulan. Namun, laporan tidak menyebut kondisi sebelum pelatihan.",
    "stem": "Teks: \"Laporan menyebut 70% lulusan program pelatihan bekerja dalam 6 bulan. Namun, laporan tidak menyebut kondisi sebelum pelatihan.\" Apa yang belum dapat disimpulkan?",
    "options": [
      "Bahwa lulusan diamati",
      "Bahwa ada lulusan program",
      "Apakah pelatihan yang menyebabkan lulusan bekerja",
      "Bahwa laporan menyebut angka 70%"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Teks tidak menyebut kondisi sebelum pelatihan (tanpa pembanding).",
      "Tanpa itu, tidak bisa dipastikan pelatihan penyebab lulusan bekerja."
    ],
    "distractorAnalysis": "Mengira angka 70% sendiri sudah membuktikan kausalitas.",
    "keyTakeaway": "Belum dapat disimpulkan pelatihan yang menyebabkan kerja."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-20",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Beberapa siswa yang les tambahan mendapat nilai tinggi, tetapi banyak juga siswa berles yang nilainya biasa.",
    "stem": "Teks: \"Beberapa siswa yang les tambahan mendapat nilai tinggi, tetapi banyak juga siswa berles yang nilainya biasa.\" Simpulan yang paling tepat?",
    "options": [
      "Siswa tanpa les pasti rendah",
      "Semua siswa berles gagal",
      "Nilai tidak terkait les",
      "Les tambahan tidak menjamin nilai tinggi"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Teks menyebut ada yang tinggi, ada juga yang biasa.",
      "Maka hasil les tidak seragam → tidak menjamin nilai tinggi."
    ],
    "distractorAnalysis": "Memilih \"tidak terkait sama sekali\" padahal teks masih menyebut sebagian berles mendapat nilai tinggi.",
    "keyTakeaway": "Les tambahan tidak menjamin nilai tinggi."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-22",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Menurut sebuah blog, vitamin X menyembuhkan semua penyakit.\" Penilaian paling tepat?",
    "options": [
      "Klaim benar karena ada blog",
      "Klaim tidak perlu diuji",
      "Klaim terlalu mutlak dan sumber tidak menyebut bukti ilmiah",
      "Blog selalu akurat"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Klaim menggunakan kata \"semua penyakit\" yang mutlak.",
      "Teks tidak menyebut bukti penelitian.",
      "Maka klaim lemah."
    ],
    "distractorAnalysis": "Mengira sumber tertulis otomatis kredibel.",
    "keyTakeaway": "Klaim terlalu mutlak dan tanpa bukti ilmiah."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-23",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Manakah sumber yang paling kredibel untuk informasi kesehatan?",
    "options": [
      "Jurnal ilmiah yang ditelaah sejawat",
      "Komentar di media sosial",
      "Gosip tetangga",
      "Pesan berantai di grup"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Sumber dengan telaah sejawat diperiksa ahli.",
      "Sumber lain tidak memiliki verifikasi.",
      "Maka jurnal ilmiah yang paling kredibel."
    ],
    "distractorAnalysis": "Menganggap informasi yang viral otomatis terpercaya.",
    "keyTakeaway": "Jurnal ilmiah yang ditelaah sejawat paling kredibel."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-24",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Kebijakan baru berhasil karena jumlah keluhan turun, menurut pejabat yang meluncurkannya.",
    "stem": "Teks: \"Kebijakan baru berhasil karena jumlah keluhan turun, menurut pejabat yang meluncurkannya.\" Apa kelemahan argumen?",
    "options": [
      "Pejabat tidak bisa membaca",
      "Tidak ada kelemahan",
      "Jumlah keluhan terlalu kecil",
      "Sumber memiliki kepentingan langsung dan data hanya dari pihak yang berkepentingan"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Pejabat peluncur kebijakan punya kepentingan.",
      "Bukti hanya data keluhan dari pihak sendiri.",
      "Kelemahan: bias sumber dan bukti sepihak."
    ],
    "distractorAnalysis": "Mengira pejabat selalu bisa dipercaya karena jabatannya.",
    "keyTakeaway": "Kelemahan utamanya kepentingan langsung sumber dan bukti sepihak."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-25",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks menyebut survei dilakukan \"terhadap 30 orang di satu kantor\". Apakah hasilnya dapat digeneralisasi untuk seluruh kota?",
    "options": [
      "Ya, selama hasilnya positif",
      "Ya, karena ada survei",
      "Tidak, karena sampel kecil dan hanya dari satu kantor",
      "Tidak, karena kota lebih kecil"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Sampel 30 orang di satu kantor tidak acak dan tidak luas.",
      "Generalisasi ke kota butuh sampel lebih representatif."
    ],
    "distractorAnalysis": "Mengira jumlah sampel sudah cukup tanpa mempertimbangkan keberagaman populasi.",
    "keyTakeaway": "Tidak dapat digeneralisasi ke seluruh kota."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-26",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Manakah pernyataan yang merupakan opini, bukan fakta?",
    "options": [
      "Taman itu memiliki 200 pohon.",
      "Taman berjendela 4",
      "Taman dikelola pemerintah kota.",
      "Menurut saya, taman kota ini paling indah di provinsi."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Pernyataan a memuat penilaian pribadi \"menurut saya\" dan \"paling indah\".",
      "Opsi lain berisi data yang dapat diverifikasi.",
      "Maka a adalah opini."
    ],
    "distractorAnalysis": "Mengira pernyataan yang mungkin benar otomatis fakta; opini tetap opini meski didukung.",
    "keyTakeaway": "Pernyataan a adalah opini."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-27",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Teks: \"Dua penelitian berbeda memberi hasil bertentangan tentang efektivitas diet A.\" Sikap paling tepat?",
    "options": [
      "Menunggu penelitian lanjutan dan membandingkan kualitas metode kedua penelitian",
      "Langsung memilih hasil yang disukai",
      "Menganggap keduanya pasti salah",
      "Menganggap keduanya pasti benar"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Hasil bertentangan → butuh evaluasi lanjutan.",
      "Sikap kritis: bandingkan kualitas metode dan tunggu penelitian lanjutan.",
      "Opsi lain tidak ilmiah."
    ],
    "distractorAnalysis": "Memilih hasil yang mendukung keyakinan sendiri tanpa memeriksa bukti.",
    "keyTakeaway": "Membandingkan kualitas metode dan menunggu penelitian lanjutan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-28",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Teks: \"Iklan menampilkan tokoh terkenal yang menyatakan produk Y efektif.\" Mengapa kesaksian tokoh tidak cukup sebagai bukti?",
    "options": [
      "Tokoh terkenal tidak bisa berbicara",
      "Iklan selalu dilarang",
      "Ketenaran tidak menjamin keahlian atau bukti penelitian",
      "Efektivitas tidak bisa diuji"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Kesaksian populer bukan bukti ilmiah.",
      "Ketenaran bukan keahlian di bidang produk.",
      "Maka kesaksian tokoh tidak cukup."
    ],
    "distractorAnalysis": "Mengira tokoh terkenal otomatis ahli di segala bidang.",
    "keyTakeaway": "Ketenaran tidak menjamin keahlian atau bukti penelitian."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lip-29",
    "exam": "UTBK",
    "subject": "Literasi Ilmu Pengetahuan",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Artikel menyebut angkanya 83%, tetapi tidak menjelaskan sumber angkanya.",
    "stem": "Teks: \"Artikel menyebut angkanya 83%, tetapi tidak menjelaskan sumber angkanya.\" Apa yang sebaiknya dilakukan pembaca?",
    "options": [
      "Menganggap artikel palsu",
      "Mengecek sumber data sebelum mengutip angka tersebut",
      "Menyebarkan tanpa cek",
      "Mengabaikan seluruh artikel"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Angka tanpa sumber tidak dapat diverifikasi.",
      "Sikap kritis: cek sumber data dulu."
    ],
    "distractorAnalysis": "Mengira angka spesifik otomatis akurat; presisi tidak menggantikan sumber.",
    "keyTakeaway": "Pembaca sebaiknya mengecek sumber data sebelum mengutip angka."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-01",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The school library now opens until 6 p.m. instead of 4 p.m. Since the change, student visits have doubled. The librarian says more students come to read and do homework after their afternoon activities.",
    "stem": "What is the main idea of the passage about the school library?",
    "options": [
      "Students no longer use school libraries.",
      "The school added more subjects to its curriculum.",
      "School libraries are extending hours and seeing more visitors.",
      "Libraries are closing earlier than before."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The passage says the library extended its hours until 6 p.m.",
      "It also reports that student visits doubled.",
      "Main idea: longer hours with more visitors."
    ],
    "distractorAnalysis": "Choosing a detail (closing time) instead of the overall idea.",
    "keyTakeaway": "Main idea: extended hours led to more visits."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-02",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The city opened several new bicycle lanes last month. Officials hope the lanes will encourage residents to cycle to work and reduce traffic. Early counts show about 500 cyclists using the lanes daily.",
    "stem": "What is the main idea of the passage about the bicycle lanes?",
    "options": [
      "Bicycles are banned from the city center.",
      "The city built a new highway.",
      "Residents refused to ride bicycles.",
      "A city started a bicycle lane program to reduce traffic."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The passage says the city opened several bicycle lanes.",
      "The goal is to reduce traffic.",
      "Main idea: a bicycle lane program to cut traffic."
    ],
    "distractorAnalysis": "Picking \"traffic increased\" because the passage mentions a goal, not a result.",
    "keyTakeaway": "Main idea: bike lanes were added to reduce traffic."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-03",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Health workers taught students to wash their hands with soap before lunch. Over the next term, the number of sick days in the school fell by half. Experts say the habit is simple and low-cost, yet it greatly reduces illness.",
    "stem": "Which sentence best expresses the main idea of the passage?",
    "options": [
      "Soap is expensive for many families.",
      "Schools should close during flu season.",
      "A simple habit of washing hands can greatly reduce illness in schools.",
      "Hand washing is a difficult skill to learn."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The passage says hand washing with soap reduces sick days.",
      "It calls hand washing a simple, low-cost habit.",
      "Best main idea: simple hand washing greatly reduces illness."
    ],
    "distractorAnalysis": "Picking a minor detail such as cost, which is not the point.",
    "keyTakeaway": "Main idea: hand washing reduces illness in schools."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-04",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The town has struggled with growing garbage piles. Many residents complained about the smell. In response, the town council launched a home recycling program with free bins.",
    "stem": "What is the overall structure of the passage?",
    "options": [
      "A question is asked and never answered.",
      "A story is told in reverse order.",
      "A problem is described, then a solution is offered.",
      "Two unrelated topics are listed."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "First paragraph: worsening garbage problem.",
      "Second paragraph: the new recycling program as a solution.",
      "Structure: problem then solution."
    ],
    "distractorAnalysis": "Choosing \"opinion repeated\" because the passage is short; read the function of each paragraph.",
    "keyTakeaway": "Structure: problem → solution."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-05",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "A study followed 80 office workers for six weeks. Workers who took 15-minute walks during lunch reported better mood in the evening. Those who stayed at their desks reported no change.",
    "stem": "What is the main idea of the passage about office workers who walk?",
    "options": [
      "Walking makes office workers more tired.",
      "Office workers should walk ten miles a day.",
      "Mood is unrelated to physical activity.",
      "A study found that short daily walks improve mood for office workers."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The study: 15 minutes of walking improved reported mood.",
      "Participants were office workers.",
      "Main idea: short daily walks improve mood."
    ],
    "distractorAnalysis": "Matching the word \"tired\" because it appears in a detail, not the study result.",
    "keyTakeaway": "Main idea: short daily walks improve mood."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-06",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "Local fruit farmers work hard to bring fresh produce to our markets. Yet many struggle to compete with imported fruit. If we choose local fruit, we support family farms and reduce transport pollution. We should support our farmers.",
    "stem": "Which statement best describes the writer's purpose?",
    "options": [
      "To describe a single farmer's daily routine.",
      "To entertain readers with a funny story.",
      "To report the price of imported fruit.",
      "To persuade readers that local fruit farmers deserve more support."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The passage argues with emotive language: \"we should support\".",
      "It gives reasons: fresh fruit, jobs, less pollution from transport.",
      "Purpose: persuade readers to support local fruit farmers."
    ],
    "distractorAnalysis": "Choosing \"to explain how to plant\" because farming is mentioned; there are no planting steps.",
    "keyTakeaway": "Purpose: to persuade support for local fruit farmers."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-07",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "The speaker said, \"I still need to add the final section to the report before Friday.\"",
    "stem": "What can be inferred about the speaker and the report?",
    "options": [
      "The report is about coffee.",
      "The speaker is a manager.",
      "The speaker has not finished the report yet.",
      "The manager is angry."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The speaker says \"I still need to add the final section\".",
      "That implies the report is not finished.",
      "Inference: the speaker has not finished the report."
    ],
    "distractorAnalysis": "Choosing \"already submitted\" because the report is mentioned; \"still need\" means it is unfinished.",
    "keyTakeaway": "Inference: the report is not finished yet."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-08",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "During the long drought, water became scarce. Villagers had to walk several kilometers to find it.",
    "stem": "What does the word \"scarce\" most likely mean in the passage?",
    "options": [
      "In short supply",
      "Made of metal",
      "Very cheap",
      "Extremely fresh"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage: \"water became scarce... villagers walked far to find it\".",
      "Walking far to find water suggests it was in short supply.",
      "Scarce = in short supply."
    ],
    "distractorAnalysis": "Choosing \"very cheap\" because of context about water; cheap does not fit walking far to find it.",
    "keyTakeaway": "\"Scarce\" means in short supply."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-09",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The boy waited for his turn at the piano competition. His palms were sweaty and his hands shook slightly. He kept checking the sheet music in front of him.",
    "stem": "What can we infer about the boy?",
    "options": [
      "He dislikes music.",
      "He has won the competition before.",
      "He is nervous about the competition.",
      "He is older than his teacher."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The passage: palms sweaty, hands shook as he waited to perform.",
      "Those signs suggest nervousness.",
      "Inference: the boy is nervous."
    ],
    "distractorAnalysis": "Choosing \"has won before\" because he is in a competition; no evidence of past wins.",
    "keyTakeaway": "Inference: the boy is nervous about the competition."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-10",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The man was offered a job in his hometown with double the pay. He accepted it at once; the offer was simply too good to refuse.",
    "stem": "What does \"the offer was too good to refuse\" suggest about the man?",
    "options": [
      "He did not understand the offer.",
      "He was angry about the offer.",
      "He found the offer very attractive and accepted it.",
      "He rejected the offer quickly."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "\"Too good to refuse\" is an idiom meaning very attractive.",
      "The context: he accepted the job immediately.",
      "It suggests he accepted an attractive offer."
    ],
    "distractorAnalysis": "Reading \"refuse\" literally and choosing \"he rejected it\".",
    "keyTakeaway": "The offer was very attractive, so he accepted it."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-11",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "The two villages are linked by a narrow road. In the rainy season, the river overflows and blocks the road for days.",
    "stem": "What can be inferred about the two villages from the passage?",
    "options": [
      "The villages are a short walk apart in all seasons.",
      "They have no road between them.",
      "They are in different countries.",
      "They are connected by a road that is often blocked in the rainy season."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The passage says the road between the villages floods in heavy rain.",
      "So the road is passable except when flooded.",
      "Inference: the road is often blocked in the rainy season."
    ],
    "distractorAnalysis": "Choosing \"closed all year\" because the passage mentions flooding; flooding happens mostly in the rainy season.",
    "keyTakeaway": "Inference: the road between the villages is often blocked in the rainy season."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-12",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "The researcher wrote that the old theory still explains some cases, but it misses several new observations from recent fieldwork.",
    "stem": "What can be inferred about the researcher's attitude toward the old theory?",
    "options": [
      "She has never heard of it.",
      "She considers it useful but incomplete.",
      "She refuses to discuss it.",
      "She thinks it is completely correct."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The passage: \"the old theory still explains some cases, but it misses several new ones\".",
      "This shows a qualified view: useful but incomplete.",
      "Inference: she sees it as useful but incomplete."
    ],
    "distractorAnalysis": "Choosing \"entirely wrong\" because the passage points out missing cases; it also credits the theory with some cases.",
    "keyTakeaway": "Inference: she sees the old theory as useful but incomplete."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-14",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "City officials launched a new bus route between the two districts. In its first week, the route carried more than 2,000 passengers. Extra buses were added because demand was higher than expected.",
    "stem": "Which sentence from the passage best supports the claim that the new bus route is popular?",
    "options": [
      "\"The driver starts at 6 a.m.\"",
      "\"The bus is painted green.\"",
      "\"The route connects two districts.\"",
      "\"In its first week, the route carried more than 2,000 passengers.\""
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The claim is about popularity (many passengers).",
      "A sentence with passenger numbers shows popularity.",
      "The exact evidence is the 2,000 passengers figure."
    ],
    "distractorAnalysis": "Memilih kalimat tentang rute yang hanya menunjukkan tujuan, bukan popularitas.",
    "keyTakeaway": "Bukti terbaik: kalimat tentang 2.000 penumpang."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-15",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "In the experiment, one group of plants received water daily and another received none. The plants in the dry group wilted after a week, while the watered group stayed upright.",
    "stem": "What evidence does the passage give that the plant needs water?",
    "options": [
      "The plant has green leaves.",
      "The plant grows slowly.",
      "The experiment used clay pots.",
      "Plants in the dry group wilted after a week."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Passage: the group given no water wilted after a week.",
      "Wilted = needs water.",
      "That is the evidence."
    ],
    "distractorAnalysis": "Memilih \"daun hijau\" yang tidak menunjukkan kebutuhan air.",
    "keyTakeaway": "Bukti: kelompok tanpa air layu setelah sepekan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-16",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Fifty volunteers collected trash at the beach. They gathered 60 kilograms of plastic, 20 kilograms of glass, and 5 kilograms of metal.",
    "stem": "Which statement is best supported by the passage?",
    "options": [
      "Plastic is more expensive than glass.",
      "Plastic was banned on the beach.",
      "The beach is newly opened.",
      "Volunteers collected more plastic than glass on the beach."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Passage: 60 kg plastic, 20 kg glass.",
      "60 > 20 → plastic collected more than glass."
    ],
    "distractorAnalysis": "Memilih \"tidak ada kaca\" padahal teks menyebut 20 kg kaca.",
    "keyTakeaway": "Bukti: plastik (60 kg) > kaca (20 kg)."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-17",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Memory is not separate from sleep. In the study, students who slept eight hours recalled more words than those who slept five. The author concludes that sleep is essential for memory.",
    "stem": "What is the writer's main argument?",
    "options": [
      "Exams cause memory loss.",
      "Music helps people sleep.",
      "Memory never improves.",
      "Sleep is important for memory, based on study results."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Author states that sleep is important for memory.",
      "Support: students who slept 8 hours recalled more.",
      "Argument: sleep matters for memory."
    ],
    "distractorAnalysis": "Memilih \"students should sleep less\" karena membalik argumen.",
    "keyTakeaway": "Argumen penulis: tidur penting untuk memori."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-18",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "A small shop sits near the school. Its sign reads: \"Closed on Sundays.\" On other days it opens at 8 a.m. and sells coffee and bread.",
    "stem": "Which evidence contradicts the claim that the shop is open on Sundays?",
    "options": [
      "The shop has two floors.",
      "The shop is near a school.",
      "The shop opens at 8 a.m.",
      "The sign says \"Closed on Sundays\"."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Contradicting evidence must show it is closed on Sundays.",
      "The sign \"Closed on Sundays\" directly contradicts."
    ],
    "distractorAnalysis": "Memilih \"opens at 8 a.m.\" yang tidak bertentangan dengan tutup pada hari Minggu.",
    "keyTakeaway": "Bukti yang bertentangan: papan bertuliskan \"Closed on Sundays\"."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-lbe-19",
    "exam": "UTBK",
    "subject": "Literasi Bahasa Inggris",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "passage": "The new library opened at the town hall. In its first month, residents borrowed 1,200 books and 300 magazines. The librarian said the numbers exceeded expectations.",
    "stem": "Which claim does the passage support with a specific number?",
    "options": [
      "Books are heavy.",
      "The library has two floors.",
      "Libraries are expensive to build.",
      "The new library borrowed 1,200 books in a month."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Passage: \"borrowed 1,200 books in its first month\".",
      "Specific number supports the first claim."
    ],
    "distractorAnalysis": "Memilih klaim umum tentang popularitas yang tidak disertai angka.",
    "keyTakeaway": "Bukti: angka 1.200 buku dalam sebulan."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-01",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah sepeda melaju dengan kecepatan rata-rata 15 km/jam selama 2 jam. Berapa jarak yang ditempuh?",
    "options": [
      "45 km",
      "17 km",
      "13 km",
      "30 km"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Model: jarak = kecepatan × waktu.",
      "Jarak = 15 × 2 = 30 km."
    ],
    "distractorAnalysis": "Menjawab 17 km karena menjumlahkan 15 + 2, bukan mengalikan.",
    "keyTakeaway": "Jarak yang ditempuh 30 km."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-02",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah aplikasi menetapkan biaya tetap Rp 5.000 per pesanan ditambah Rp 2.000 per km. Berapa biaya untuk jarak 8 km?",
    "options": [
      "Rp 16.000",
      "Rp 40.000",
      "Rp 13.000",
      "Rp 21.000"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Model: biaya = 5.000 + 2.000 × jarak.",
      "= 5.000 + 2.000 × 8 = 5.000 + 16.000 = 21.000."
    ],
    "distractorAnalysis": "Menjawab Rp 16.000 karena lupa menambahkan biaya tetap Rp 5.000.",
    "keyTakeaway": "Biaya untuk 8 km adalah Rp 21.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-03",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah tangki berisi 120 liter air dan dipompa keluar 8 liter per menit. Berapa liter tersisa setelah 9 menit?",
    "options": [
      "84 liter",
      "56 liter",
      "48 liter",
      "9 liter"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Model: sisa = 120 − 8t.",
      "t = 9 → 120 − 72 = 48 liter."
    ],
    "distractorAnalysis": "Menjawab 72 liter karena berhenti pada jumlah yang dipompa keluar, bukan sisanya.",
    "keyTakeaway": "Sisa air 48 liter."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-04",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah toko menjual x pensil dengan harga Rp 3.000 per pensil. Jika total penjualan Rp 45.000, berapa pensil yang terjual?",
    "options": [
      "15",
      "45",
      "18",
      "3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Model: 3.000x = 45.000.",
      "x = 45.000 ÷ 3.000 = 15."
    ],
    "distractorAnalysis": "Menjawab 45 karena mengabaikan harga satuan.",
    "keyTakeaway": "Pensil yang terjual 15."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-05",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Tinggi sebuah tanaman bertambah 2 cm setiap minggu. Jika tinggi awal 12 cm, berapa tinggi setelah 8 minggu?",
    "options": [
      "16 cm",
      "20 cm",
      "32 cm",
      "28 cm"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Model: tinggi = 12 + 2m.",
      "m = 8 → 12 + 16 = 28 cm."
    ],
    "distractorAnalysis": "Menjawab 16 cm karena hanya menghitung pertambahan 2 × 8 tanpa menambahkan tinggi awal.",
    "keyTakeaway": "Tinggi tanaman 28 cm."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-07",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Jika 3 buku berharga Rp 45.000, berapa harga 5 buku yang sama?",
    "options": [
      "Rp 60.000",
      "Rp 75.000",
      "Rp 135.000",
      "Rp 90.000"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Harga satu buku = 45.000 ÷ 3 = 15.000.",
      "Harga 5 buku = 5 × 15.000 = 75.000."
    ],
    "distractorAnalysis": "Menjawab Rp 60.000 karena memakai (5−1) buku atau salah membagi.",
    "keyTakeaway": "Harga 5 buku Rp 75.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-08",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah peta berskala 1 : 200.000. Jika jarak pada peta 4 cm, berapa jarak sebenarnya dalam km?",
    "options": [
      "20 km",
      "8 km",
      "5 km",
      "80 km"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Jarak sebenarnya = 4 cm × 200.000 = 800.000 cm.",
      "800.000 cm = 8.000 m = 8 km."
    ],
    "distractorAnalysis": "Menjawab 0,8 km karena salah konversi cm ke km (kurang satu nol).",
    "keyTakeaway": "Jarak sebenarnya 8 km."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-09",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Harga sebuah jaket Rp 250.000 diberi diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Berapa harga akhir?",
    "options": [
      "Rp 175.000",
      "Rp 180.000",
      "Rp 170.000",
      "Rp 225.000"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Diskon 1: 250.000 × 0,8 = 200.000.",
      "Diskon 2: 200.000 × 0,9 = 180.000."
    ],
    "distractorAnalysis": "Menjawab Rp 175.000 dengan menjumlahkan diskon 20% + 10% = 30% dari 250.000; diskon kedua dihitung dari harga setelah diskon pertama.",
    "keyTakeaway": "Harga akhir Rp 180.000."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-10",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "Sebuah pekerjaan dapat diselesaikan 4 pekerja dalam 15 hari. Jika ingin selesai dalam 10 hari, berapa pekerja yang dibutuhkan (dengan kecepatan sama)?",
    "options": [
      "8 pekerja",
      "6 pekerja",
      "5 pekerja",
      "3 pekerja"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Total kerja = 4 × 15 = 60 hari-pekerja.",
      "Untuk 10 hari: 60 ÷ 10 = 6 pekerja."
    ],
    "distractorAnalysis": "Menjawab 5 pekerja dengan perbandingan senilai; jumlah pekerja dan waktu berbanding terbalik.",
    "keyTakeaway": "Dibutuhkan 6 pekerja."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-14",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Hasil perhitungan menunjukkan kecepatan mobil 80 km/jam. Satuan yang paling tepat untuk menyatakan jarak 2 jam kemudian?",
    "options": [
      "80 km",
      "160 km/jam",
      "160 jam",
      "160 km"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Jarak = kecepatan × waktu = 80 km/jam × 2 jam.",
      "Satuan jam saling meniadakan sehingga hasilnya km.",
      "Jarak = 160 km."
    ],
    "distractorAnalysis": "Menuliskan satuan km/jam pada hasil jarak; satuan waktu harus saling meniadakan.",
    "keyTakeaway": "Jarak 2 jam kemudian 160 km."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-15",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Seorang siswa menghitung 20% dari 50 dan mendapat 100. Apa kesalahannya?",
    "options": [
      "Tidak ada kesalahan",
      "Membagi 50 dengan 2",
      "Menjumlahkan 20 dan 50",
      "Mengalikan 50 dengan 2, bukan 0,2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "20% = 0,2.",
      "20% × 50 = 0,2 × 50 = 10.",
      "Hasil 100 berarti siswa memakai 2, yaitu 200%."
    ],
    "distractorAnalysis": "Mengira 20% sama dengan 20/10 = 2; persen harus dibagi 100.",
    "keyTakeaway": "Kesalahannya: persen diubah menjadi 2 alih-alih 0,2."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-16",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Sebuah toko menaikkan harga dari Rp 80.000 menjadi Rp 100.000. Berapa persen kenaikannya?",
    "options": [
      "25%",
      "30%",
      "80%",
      "20%"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Kenaikan = 100.000 − 80.000 = 20.000.",
      "Persen kenaikan = 20.000 ÷ 80.000 × 100% = 25%."
    ],
    "distractorAnalysis": "Menjawab 20% karena membagi 20.000 dengan harga baru 100.000; pembagi yang benar adalah harga awal.",
    "keyTakeaway": "Kenaikan harganya 25%."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-17",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Hasil pengukuran waktu: 2,5 menit. Manakah pernyataan yang paling masuk akal tentang hasil konversi ke detik?",
    "options": [
      "150 detik",
      "25 detik",
      "90 detik",
      "120 detik"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "1 menit = 60 detik.",
      "2,5 × 60 = 150 detik."
    ],
    "distractorAnalysis": "Menjawab 250 detik karena menganggap 1 menit = 100 detik.",
    "keyTakeaway": "2,5 menit = 150 detik."
  },
  {
    "id": "id/utbk-snbt/2027-r1/mock-02-pm-18",
    "exam": "UTBK",
    "subject": "Penalaran Matematika",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Sebuah survei menyatakan rata-rata pengeluaran 10 keluarga adalah Rp 500.000 per minggu. Jika satu keluarga keluar dari data dan rata-rata baru Rp 480.000, berapa pengeluaran keluarga yang keluar?",
    "options": [
      "Rp 520.000",
      "Rp 480.000",
      "Rp 200.000",
      "Rp 680.000"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Total awal = 10 × 500.000 = 5.000.000.",
      "Total baru = 9 × 480.000 = 4.320.000.",
      "Selisihnya = 5.000.000 − 4.320.000 = 680.000."
    ],
    "distractorAnalysis": "Menjawab Rp 200.000 dari selisih rata-rata saja tanpa mengalikan jumlah keluarga.",
    "keyTakeaway": "Pengeluaran keluarga itu Rp 680.000."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-verbal-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Singapore-Cambridge GCE A-Level, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-verbal-02",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"Once a common tool, the device became obsolete after the new system arrived.\" the word \"obsolete\" most nearly means —",
    "options": [
      "popular",
      "expensive",
      "outdated",
      "delicate"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The surrounding words (\"Once a common…\") point to \"outdated\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"obsolete\" means outdated here."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-verbal-03",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Residents reported that the crossing was unsafe during the morning rush. As a result, the city reviewed its traffic plan.",
    "stem": "Which sentence best completes the paragraph?",
    "options": [
      "The plan was revised after residents reported the problem.",
      "The plan was never discussed by anyone.",
      "Residents reported the problem, so the plan was revised.",
      "Researchers dislike all local plans."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The blank follows a problem report, so the sentence must show the cause-effect link.",
      "Option C states the logical result clearly and uses correct grammar."
    ],
    "distractorAnalysis": "Choosing a sentence that repeats words but breaks the cause-effect logic.",
    "keyTakeaway": "Residents reported the problem, so the plan was revised."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-verbal-05",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "According to the passage, why explain why storage matters for solar-heavy electricity grids?",
    "options": [
      "It explain why storage matters for solar-heavy electricity grids.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to explain why storage matters for solar-heavy electricity grids."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-math-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 7 = 42",
    "options": [
      "8",
      "7",
      "6",
      "9"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 7 from both sides: 5x = 35.",
      "Divide both sides by 5: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-math-03",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $72. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "64",
      "49",
      "72",
      "54"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $72 = $18.",
      "Sale price = $72 − $18 = $54."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $54."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-math-04",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$72 is shared in the ratio 1:3. How much is the smaller share?",
    "options": [
      "18",
      "22",
      "16",
      "36"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 1 + 3 = 4.",
      "One part = $72 ÷ 4 = $18; the smaller share = 1 part(s) = $18."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $18."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-reasoning-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "All plants are living things. Every ferns is one of the plants. Which conclusion must be true?",
    "options": [
      "The ferns are living things.",
      "All living things are plants.",
      "No plants are living things.",
      "Only ferns are living things."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "From \"All A are B\" and \"x is A\", it follows that x is B.",
      "So ferns are living things."
    ],
    "distractorAnalysis": "Reversing the universal statement (\"All B are A\").",
    "keyTakeaway": "The ferns are living things."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-reasoning-02",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 24 students, 18 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "18 of 24 students (75%)",
      "6 of 24 students chose mathematics.",
      "18 of 24 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 18; the fraction is 18/24, about 75%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "18 of 24 students (75%)"
  },
  {
    "id": "sg/gce-a/2027-r1/drill-reasoning-05",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "What changes state from gas to liquid when cooled?",
    "options": [
      "Melting",
      "Sublimation",
      "Freezing",
      "Condensation"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Recall the scientific process or law named in the question.",
      "Condensation turns a gas into a liquid as energy is removed."
    ],
    "distractorAnalysis": "Choosing a process that sounds related but does not answer the question.",
    "keyTakeaway": "Condensation"
  },
  {
    "id": "sg/gce-a/2027-r1/drill-writing-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Writing",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Which sentence is the best topic sentence for a paragraph about effective exam preparation?",
    "options": [
      "Effective exam preparation combines regular practice, review of mistakes, and timed rehearsal.",
      "I once took an exam on a rainy Tuesday.",
      "Many people enjoy listening to music.",
      "Mistakes are bad and should be ignored."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "A topic sentence states the paragraph’s main idea in a general but specific form.",
      "The first option previews the main supporting points (practice, review, timing)."
    ],
    "distractorAnalysis": "Choosing an interesting detail instead of a controlling idea.",
    "keyTakeaway": "The first option is the clearest topic sentence."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-writing-03",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which sentence best paraphrases: \"Regular review prevents small gaps in knowledge from becoming larger.\"",
    "options": [
      "Reviewing regularly keeps minor knowledge gaps from growing bigger.",
      "Small gaps disappear on their own without any review.",
      "Knowledge always becomes larger when it is reviewed.",
      "Regular review makes every gap impossible to fix."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "A paraphrase keeps the original meaning and changes the wording.",
      "Only the first sentence preserves both \"regular\" and \"prevents gaps from growing\"."
    ],
    "distractorAnalysis": "Changing the logical meaning while using similar words.",
    "keyTakeaway": "Reviewing regularly keeps minor knowledge gaps from growing bigger."
  },
  {
    "id": "sg/gce-a/2027-r1/drill-writing-05",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which order makes the paragraph most logical? (1) The data showed a problem. (2) A solution was proposed. (3) The results improved.",
    "options": [
      "1 → 2 → 3",
      "3 → 1 → 2",
      "2 → 3 → 1",
      "3 → 2 → 1"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "A problem-solution-result order moves from evidence to action to outcome.",
      "1 → 2 → 3 follows that logical sequence."
    ],
    "distractorAnalysis": "Starting with the outcome before the problem is introduced.",
    "keyTakeaway": "1 → 2 → 3."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-01-verbal-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Choose the sentence with correct subject–verb agreement.",
    "options": [
      "A group of teachers were reviewed carefully.",
      "A group of teachers was reviewed carefully.",
      "A group of teachers are reviewed carefully yesterday.",
      "A group of teachers have reviewed carefully by the panel."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "A singular subject takes \"was\"; \"The students\" would take \"were\".",
      "The other options use an impossible tense or missing auxiliary."
    ],
    "distractorAnalysis": "Matching the verb to the word closest to it instead of the subject.",
    "keyTakeaway": "A group of teachers is singular here, so \"A group of teachers was reviewed carefully\" is correct."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-01-math-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 5 cm. What is its area in cm²?",
    "options": [
      "30",
      "22",
      "11",
      "32"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 5 = 30."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 30 cm²."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-01-reasoning-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Complete the analogy: house is to room as chapter is to —",
    "options": [
      "book",
      "word",
      "page",
      "author"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "room is a part of a house; a chapter is a part of a book.",
      "Keep the part–whole relationship the same in both pairs."
    ],
    "distractorAnalysis": "Matching the words by sound or topic instead of relationship.",
    "keyTakeaway": "Chapter is a part of a book."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-01-writing-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Writing",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Which transition word best shows a contrast between the two sentences? \"The first plan was cheap. ___, it did not solve the main problem.\"",
    "options": [
      "However",
      "Therefore",
      "Similarly",
      "First"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "\"However\" signals a contrast between cheapness and failing to solve the problem.",
      "The other connectors show cause, similarity, sequence, or example."
    ],
    "distractorAnalysis": "Choosing \"therefore\" when the second sentence opposes the first.",
    "keyTakeaway": "However"
  },
  {
    "id": "sg/gce-a/2027-r1/mock-02-verbal-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Which description best matches the structure of the passage?",
    "options": [
      "It states a main idea and adds a limit or condition.",
      "It is a numbered list of unrelated facts.",
      "It is a letter to the editor with no main claim.",
      "It asks a question and never answers it."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage introduces a claim and then qualifies it.",
      "A claim-plus-qualification structure is the best description."
    ],
    "distractorAnalysis": "Mistaking a qualifier for a completely new topic.",
    "keyTakeaway": "The passage states a main idea and adds a condition."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-02-math-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 4 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/12",
      "4/12",
      "8/4",
      "12/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 4 = 12; blue = 8, so probability = 8/12."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/12."
  },
  {
    "id": "sg/gce-a/2027-r1/mock-02-writing-01",
    "exam": "Singapore-Cambridge GCE A-Level",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which tone is most appropriate for a formal report?",
    "options": [
      "Clear, respectful, and focused on evidence",
      "Heavy slang and personal insults",
      "Secret codes understood by no reader",
      "Rhyming jokes for every sentence"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "a formal report calls for a clear purpose and a respectful tone toward the audience.",
      "Slang, insults, and all-caps slogans would distract from the message."
    ],
    "distractorAnalysis": "Choosing a playful tone for an audience that expects evidence.",
    "keyTakeaway": "Clear, respectful, and evidence-focused."
  },
  {
    "id": "my/stpm/2027-r1/drill-verbal-01",
    "exam": "STPM",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For STPM, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "my/stpm/2027-r1/drill-verbal-02",
    "exam": "STPM",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"Students derive useful rules from comparing several worked examples.\" the word \"derive\" most nearly means —",
    "options": [
      "lose",
      "forget",
      "avoid",
      "obtain"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The surrounding words (\"Students derive useful…\") point to \"obtain\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"derive\" means obtain here."
  },
  {
    "id": "my/stpm/2027-r1/drill-verbal-05",
    "exam": "STPM",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "According to the passage, why explain both the benefits and the care needed for urban trees?",
    "options": [
      "It explain both the benefits and the care needed for urban trees.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to explain both the benefits and the care needed for urban trees."
  },
  {
    "id": "my/stpm/2027-r1/drill-math-01",
    "exam": "STPM",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 8 = 18",
    "options": [
      "6",
      "4",
      "5",
      "7"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 8 from both sides: 2x = 10.",
      "Divide both sides by 2: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "my/stpm/2027-r1/drill-math-03",
    "exam": "STPM",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $164. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "133",
      "118",
      "164",
      "123"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $164 = $41.",
      "Sale price = $164 − $41 = $123."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $123."
  },
  {
    "id": "my/stpm/2027-r1/drill-math-04",
    "exam": "STPM",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$48 is shared in the ratio 1:3. How much is the smaller share?",
    "options": [
      "12",
      "16",
      "10",
      "24"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 1 + 3 = 4.",
      "One part = $48 ÷ 4 = $12; the smaller share = 1 part(s) = $12."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $12."
  },
  {
    "id": "my/stpm/2027-r1/drill-reasoning-01",
    "exam": "STPM",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "All birds are animals that lay eggs. Every owls is one of the birds. Which conclusion must be true?",
    "options": [
      "The owls are animals that lay eggs.",
      "All animals that lay eggs are birds.",
      "No birds are animals that lay eggs.",
      "Only owls are animals that lay eggs."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "From \"All A are B\" and \"x is A\", it follows that x is B.",
      "So owls are animals that lay eggs."
    ],
    "distractorAnalysis": "Reversing the universal statement (\"All B are A\").",
    "keyTakeaway": "The owls are animals that lay eggs."
  },
  {
    "id": "my/stpm/2027-r1/drill-reasoning-02",
    "exam": "STPM",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 40 students, 35 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "35 of 40 students (88%)",
      "5 of 40 students chose mathematics.",
      "35 of 40 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 35; the fraction is 35/40, about 88%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "35 of 40 students (88%)"
  },
  {
    "id": "my/stpm/2027-r1/drill-reasoning-05",
    "exam": "STPM",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which process converts light energy into chemical energy in plants?",
    "options": [
      "Respiration",
      "Digestion",
      "Evaporation",
      "Photosynthesis"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Recall the scientific process or law named in the question.",
      "Photosynthesis uses light, water, and carbon dioxide to make sugars."
    ],
    "distractorAnalysis": "Choosing a process that sounds related but does not answer the question.",
    "keyTakeaway": "Photosynthesis"
  },
  {
    "id": "my/stpm/2027-r1/mock-01-math-01",
    "exam": "STPM",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "28",
      "22",
      "11",
      "30"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 7 = 28."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 28 cm²."
  },
  {
    "id": "my/stpm/2027-r1/mock-02-math-01",
    "exam": "STPM",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 5 blue and 6 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "5/11",
      "6/11",
      "5/6",
      "11/5"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 5 + 6 = 11; blue = 5, so probability = 5/11."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 5/11."
  },
  {
    "id": "th/tcas/2027-r1/drill-verbal-01",
    "exam": "TCAS University Admission",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For TCAS University Admission, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "th/tcas/2027-r1/drill-verbal-02",
    "exam": "TCAS University Admission",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"A coherent paragraph presents ideas in a clear and logical order.\" the word \"coherent\" most nearly means —",
    "options": [
      "very colourful",
      "short enough",
      "written in dialect",
      "logically connected"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The surrounding words (\"A coherent paragraph…\") point to \"logically connected\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"coherent\" means logically connected here."
  },
  {
    "id": "th/tcas/2027-r1/drill-verbal-05",
    "exam": "TCAS University Admission",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "According to the passage, what does the passage do for digital museum tours?",
    "options": [
      "It present both advantages and limits of digital museum tours.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to present both advantages and limits of digital museum tours."
  },
  {
    "id": "th/tcas/2027-r1/drill-math-01",
    "exam": "TCAS University Admission",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 2 = 29",
    "options": [
      "10",
      "8",
      "11",
      "9"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 2 from both sides: 3x = 27.",
      "Divide both sides by 3: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "th/tcas/2027-r1/drill-math-03",
    "exam": "TCAS University Admission",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $175. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "157.5",
      "167.5",
      "152.5",
      "175"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 10% of $175 = $17.5.",
      "Sale price = $175 − $17.5 = $157.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $157.5."
  },
  {
    "id": "th/tcas/2027-r1/drill-reasoning-02",
    "exam": "TCAS University Admission",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 28 students, 19 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "19 of 28 students (68%)",
      "9 of 28 students chose mathematics.",
      "19 of 28 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 19; the fraction is 19/28, about 68%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "19 of 28 students (68%)"
  },
  {
    "id": "th/tcas/2027-r1/mock-01-math-01",
    "exam": "TCAS University Admission",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 9 cm and width 8 cm. What is its area in cm²?",
    "options": [
      "72",
      "34",
      "17",
      "74"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "9 × 8 = 72."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 72 cm²."
  },
  {
    "id": "th/tcas/2027-r1/mock-01-reasoning-01",
    "exam": "TCAS University Admission",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Complete the analogy: book is to page as chapter is to —",
    "options": [
      "book",
      "word",
      "page",
      "author"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "page is a part of a book; a chapter is a part of a book.",
      "Keep the part–whole relationship the same in both pairs."
    ],
    "distractorAnalysis": "Matching the words by sound or topic instead of relationship.",
    "keyTakeaway": "Chapter is a part of a book."
  },
  {
    "id": "th/tcas/2027-r1/mock-02-math-01",
    "exam": "TCAS University Admission",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 6 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "6/11",
      "5/11",
      "6/5",
      "11/6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 6 + 5 = 11; blue = 6, so probability = 6/11."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 6/11."
  },
  {
    "id": "th/tcas/2027-r1/mock-02-writing-01",
    "exam": "TCAS University Admission",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which tone is most appropriate for a class newsletter?",
    "options": [
      "Clear, respectful, and focused on evidence",
      "Heavy slang and personal insults",
      "Secret codes understood by no reader",
      "Rhyming jokes for every sentence"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "a class newsletter calls for a clear purpose and a respectful tone toward the audience.",
      "Slang, insults, and all-caps slogans would distract from the message."
    ],
    "distractorAnalysis": "Choosing a playful tone for an audience that expects evidence.",
    "keyTakeaway": "Clear, respectful, and evidence-focused."
  },
  {
    "id": "vn/thpt/2027-r1/drill-verbal-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For Kỳ thi tốt nghiệp THPT, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere.",
      "Expanded library lending offers practical benefits but raises resource questions."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "vn/thpt/2027-r1/drill-verbal-02",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"During the dry season, clean water becomes scarce in several villages.\" the word \"scarce\" most nearly means —",
    "options": [
      "rare",
      "polluted",
      "cheap",
      "plentiful"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The surrounding words (\"During the dry…\") point to \"rare\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"scarce\" means rare here."
  },
  {
    "id": "vn/thpt/2027-r1/drill-verbal-05",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "According to the passage, what does the passage do for remote work is conditional?",
    "options": [
      "It show that the environmental effect of remote work is conditional.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to show that the environmental effect of remote work is conditional."
  },
  {
    "id": "vn/thpt/2027-r1/drill-math-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 5 = 25",
    "options": [
      "5",
      "3",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 5 from both sides: 5x = 20.",
      "Divide both sides by 5: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "vn/thpt/2027-r1/drill-math-03",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $148. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "143.2",
      "133.2",
      "128.2",
      "148"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 10% of $148 = $14.8.",
      "Sale price = $148 − $14.8 = $133.2."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $133.2."
  },
  {
    "id": "vn/thpt/2027-r1/drill-math-04",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$84 is shared in the ratio 1:3. How much is the smaller share?",
    "options": [
      "21",
      "25",
      "19",
      "42"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 1 + 3 = 4.",
      "One part = $84 ÷ 4 = $21; the smaller share = 1 part(s) = $21."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $21."
  },
  {
    "id": "vn/thpt/2027-r1/drill-reasoning-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "All metals are conductors. Every copper is one of the metals. Which conclusion must be true?",
    "options": [
      "The copper are conductors.",
      "All conductors are metals.",
      "No metals are conductors.",
      "Only copper are conductors."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "From \"All A are B\" and \"x is A\", it follows that x is B.",
      "So copper are conductors."
    ],
    "distractorAnalysis": "Reversing the universal statement (\"All B are A\").",
    "keyTakeaway": "The copper are conductors."
  },
  {
    "id": "vn/thpt/2027-r1/drill-reasoning-02",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 44 students, 23 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "23 of 44 students (52%)",
      "21 of 44 students chose mathematics.",
      "23 of 44 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 23; the fraction is 23/44, about 52%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "23 of 44 students (52%)"
  },
  {
    "id": "vn/thpt/2027-r1/mock-01-math-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 8 cm. What is its area in cm²?",
    "options": [
      "32",
      "24",
      "12",
      "34"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 8 = 32."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 32 cm²."
  },
  {
    "id": "vn/thpt/2027-r1/mock-01-reasoning-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Complete the analogy: tree is to branch as chapter is to —",
    "options": [
      "book",
      "word",
      "page",
      "author"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "branch is a part of a tree; a chapter is a part of a book.",
      "Keep the part–whole relationship the same in both pairs."
    ],
    "distractorAnalysis": "Matching the words by sound or topic instead of relationship.",
    "keyTakeaway": "Chapter is a part of a book."
  },
  {
    "id": "vn/thpt/2027-r1/mock-02-math-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 5 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "5/10",
      "5/5",
      "10/5",
      "1/2"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 5 + 5 = 10; blue = 5, so probability = 5/10."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 5/10."
  },
  {
    "id": "vn/thpt/2027-r1/mock-02-writing-01",
    "exam": "Kỳ thi tốt nghiệp THPT",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which tone is most appropriate for a science summary?",
    "options": [
      "Clear, respectful, and focused on evidence",
      "Heavy slang and personal insults",
      "Secret codes understood by no reader",
      "Rhyming jokes for every sentence"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "a science summary calls for a clear purpose and a respectful tone toward the audience.",
      "Slang, insults, and all-caps slogans would distract from the message."
    ],
    "distractorAnalysis": "Choosing a playful tone for an audience that expects evidence.",
    "keyTakeaway": "Clear, respectful, and evidence-focused."
  },
  {
    "id": "ph/upcat/2027-r1/drill-verbal-01",
    "exam": "UPCAT",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For UPCAT, what is the main idea of the passage?",
    "options": [
      "Solar power needs storage or backup sources to supply electricity after dark.",
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "ph/upcat/2027-r1/drill-verbal-02",
    "exam": "UPCAT",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"New shade trees were planted to mitigate the heat on the schoolyard.\" the word \"mitigate\" most nearly means —",
    "options": [
      "measure",
      "lessen",
      "celebrate",
      "hide"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The surrounding words (\"New shade trees…\") point to \"lessen\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"mitigate\" means lessen here."
  },
  {
    "id": "ph/upcat/2027-r1/drill-verbal-05",
    "exam": "UPCAT",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "According to the passage, why summarise research on sleep regularity and memory?",
    "options": [
      "It summarise research on sleep regularity and memory.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to summarise research on sleep regularity and memory."
  },
  {
    "id": "ph/upcat/2027-r1/drill-math-01",
    "exam": "UPCAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 2 = 38",
    "options": [
      "9",
      "10",
      "8",
      "11"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 2 from both sides: 4x = 36.",
      "Divide both sides by 4: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "ph/upcat/2027-r1/drill-math-03",
    "exam": "UPCAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $192. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "154",
      "139",
      "144",
      "192"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 25% of $192 = $48.",
      "Sale price = $192 − $48 = $144."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $144."
  },
  {
    "id": "ph/upcat/2027-r1/drill-reasoning-01",
    "exam": "UPCAT",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "All mammals are warm-blooded animals. Every whales is one of the mammals. Which conclusion must be true?",
    "options": [
      "The whales are warm-blooded animals.",
      "All warm-blooded animals are mammals.",
      "No mammals are warm-blooded animals.",
      "Only whales are warm-blooded animals."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "From \"All A are B\" and \"x is A\", it follows that x is B.",
      "So whales are warm-blooded animals."
    ],
    "distractorAnalysis": "Reversing the universal statement (\"All B are A\").",
    "keyTakeaway": "The whales are warm-blooded animals."
  },
  {
    "id": "ph/upcat/2027-r1/drill-reasoning-02",
    "exam": "UPCAT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 34 students, 19 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "19 of 34 students (56%)",
      "15 of 34 students chose mathematics.",
      "19 of 34 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 19; the fraction is 19/34, about 56%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "19 of 34 students (56%)"
  },
  {
    "id": "ph/upcat/2027-r1/drill-reasoning-05",
    "exam": "UPCAT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which gas do plants release during photosynthesis?",
    "options": [
      "Nitrogen",
      "Methane",
      "Helium",
      "Oxygen"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Recall the scientific process or law named in the question.",
      "Water is split during the light reactions and oxygen is released."
    ],
    "distractorAnalysis": "Choosing a process that sounds related but does not answer the question.",
    "keyTakeaway": "Oxygen"
  },
  {
    "id": "ph/upcat/2027-r1/mock-01-math-01",
    "exam": "UPCAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 12 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "84",
      "38",
      "19",
      "86"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "12 × 7 = 84."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 84 cm²."
  },
  {
    "id": "ph/upcat/2027-r1/mock-01-reasoning-01",
    "exam": "UPCAT",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Complete the analogy: hand is to finger as chapter is to —",
    "options": [
      "book",
      "word",
      "page",
      "author"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "finger is a part of a hand; a chapter is a part of a book.",
      "Keep the part–whole relationship the same in both pairs."
    ],
    "distractorAnalysis": "Matching the words by sound or topic instead of relationship.",
    "keyTakeaway": "Chapter is a part of a book."
  },
  {
    "id": "ph/upcat/2027-r1/mock-02-math-01",
    "exam": "UPCAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 6 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/10",
      "6/10",
      "4/6",
      "10/4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 6 = 10; blue = 4, so probability = 4/10."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/10."
  },
  {
    "id": "ph/upcat/2027-r1/mock-02-writing-01",
    "exam": "UPCAT",
    "subject": "Writing",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which tone is most appropriate for a letter to the school board?",
    "options": [
      "Clear, respectful, and focused on evidence",
      "Heavy slang and personal insults",
      "Secret codes understood by no reader",
      "Rhyming jokes for every sentence"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "a letter to the school board calls for a clear purpose and a respectful tone toward the audience.",
      "Slang, insults, and all-caps slogans would distract from the message."
    ],
    "distractorAnalysis": "Choosing a playful tone for an audience that expects evidence.",
    "keyTakeaway": "Clear, respectful, and evidence-focused."
  },
  {
    "id": "jp/eju/2027-r1/drill-verbal-01",
    "exam": "EJU",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For EJU — Examination for Japanese University Admission, what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "jp/eju/2027-r1/drill-verbal-02",
    "exam": "EJU",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In the sentence \"The committee reached a tentative agreement that still needs member approval.\" the word \"tentative\" most nearly means —",
    "options": [
      "final",
      "angry",
      "provisional",
      "secret"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The surrounding words (\"The committee reached…\") point to \"provisional\".",
      "Substitute each option into the sentence and choose the one that keeps the meaning."
    ],
    "distractorAnalysis": "Picking a familiar but unrelated dictionary meaning.",
    "keyTakeaway": "\"tentative\" means provisional here."
  },
  {
    "id": "jp/eju/2027-r1/drill-verbal-05",
    "exam": "EJU",
    "subject": "Reading",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "According to the passage, why compare support for and concern about expanded library collections?",
    "options": [
      "It compare support for and concern about expanded library collections.",
      "It argues that the topic has no costs or limits.",
      "It proves that experts always disagree.",
      "It lists a single number without explanation."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The passage explains the topic in balanced terms.",
      "The best answer stays within the scope of the text."
    ],
    "distractorAnalysis": "Choosing an extreme claim the passage never makes.",
    "keyTakeaway": "The passage's purpose is to compare support for and concern about expanded library collections."
  },
  {
    "id": "jp/eju/2027-r1/drill-math-01",
    "exam": "EJU",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 4 = 13",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 4 from both sides: 3x = 9.",
      "Divide both sides by 3: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "jp/eju/2027-r1/drill-math-03",
    "exam": "EJU",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $151. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "130.8",
      "115.8",
      "151",
      "120.8"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $151 = $30.2.",
      "Sale price = $151 − $30.2 = $120.8."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $120.8."
  },
  {
    "id": "jp/eju/2027-r1/drill-reasoning-01",
    "exam": "EJU",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "All readers are people who use information. Every students is one of the readers. Which conclusion must be true?",
    "options": [
      "The students are people who use information.",
      "All people who use information are readers.",
      "No readers are people who use information.",
      "Only students are people who use information."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "From \"All A are B\" and \"x is A\", it follows that x is B.",
      "So students are people who use information."
    ],
    "distractorAnalysis": "Reversing the universal statement (\"All B are A\").",
    "keyTakeaway": "The students are people who use information."
  },
  {
    "id": "jp/eju/2027-r1/drill-reasoning-02",
    "exam": "EJU",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 25 students, 7 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "7 of 25 students (28%)",
      "18 of 25 students chose mathematics.",
      "7 of 25 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 7; the fraction is 7/25, about 28%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "7 of 25 students (28%)"
  },
  {
    "id": "jp/eju/2027-r1/mock-01-math-01",
    "exam": "EJU",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 3 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "12",
      "14",
      "7",
      "16"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "3 × 4 = 12."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 12 cm²."
  },
  {
    "id": "jp/eju/2027-r1/mock-02-math-01",
    "exam": "EJU",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 7 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "7/12",
      "5/12",
      "7/5",
      "12/7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 7 + 5 = 12; blue = 7, so probability = 7/12."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 7/12."
  },
  {
    "id": "kr/suneung/2027-r1/drill-verbal-01",
    "exam": "Suneung",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Suneung (CSAT), what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "kr/suneung/2027-r1/drill-math-01",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 3 = 57",
    "options": [
      "10",
      "8",
      "9",
      "11"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 3 from both sides: 6x = 54.",
      "Divide both sides by 6: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "kr/suneung/2027-r1/drill-math-03",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $196. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "166.8",
      "151.8",
      "196",
      "156.8"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $196 = $39.2.",
      "Sale price = $196 − $39.2 = $156.8."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $156.8."
  },
  {
    "id": "kr/suneung/2027-r1/drill-math-04",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$48 is shared in the ratio 3:1. How much is the smaller share?",
    "options": [
      "36",
      "40",
      "34",
      "24"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 3 + 1 = 4.",
      "One part = $48 ÷ 4 = $12; the smaller share = 1 part(s) = $36."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $36."
  },
  {
    "id": "kr/suneung/2027-r1/drill-reasoning-02",
    "exam": "Suneung",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 50 students, 28 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "28 of 50 students (56%)",
      "22 of 50 students chose mathematics.",
      "28 of 50 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 28; the fraction is 28/50, about 56%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "28 of 50 students (56%)"
  },
  {
    "id": "kr/suneung/2027-r1/drill-reasoning-05",
    "exam": "Suneung",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "Which force keeps the Moon in orbit around Earth?",
    "options": [
      "Magnetism",
      "Friction",
      "Elasticity",
      "Gravity"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Recall the scientific process or law named in the question.",
      "Gravity provides the inward pull for orbital motion."
    ],
    "distractorAnalysis": "Choosing a process that sounds related but does not answer the question.",
    "keyTakeaway": "Gravity"
  },
  {
    "id": "kr/suneung/2027-r1/mock-01-math-01",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 7 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "49",
      "28",
      "14",
      "51"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "7 × 7 = 49."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 49 cm²."
  },
  {
    "id": "kr/suneung/2027-r1/mock-02-math-01",
    "exam": "Suneung",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 7 blue and 4 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "7/11",
      "4/11",
      "7/4",
      "11/7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 7 + 4 = 11; blue = 7, so probability = 7/11."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 7/11."
  },
  {
    "id": "cn/gaokao/2027-r1/drill-verbal-01",
    "exam": "Gaokao",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Gaokao, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "cn/gaokao/2027-r1/drill-math-01",
    "exam": "Gaokao",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 1 = 19",
    "options": [
      "7",
      "5",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 1 from both sides: 3x = 18.",
      "Divide both sides by 3: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "cn/gaokao/2027-r1/drill-math-03",
    "exam": "Gaokao",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $93. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "69.75",
      "79.75",
      "64.75",
      "93"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 25% of $93 = $23.25.",
      "Sale price = $93 − $23.25 = $69.75."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $69.75."
  },
  {
    "id": "cn/gaokao/2027-r1/drill-reasoning-02",
    "exam": "Gaokao",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 52 students, 33 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "33 of 52 students (63%)",
      "19 of 52 students chose mathematics.",
      "33 of 52 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 33; the fraction is 33/52, about 63%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "33 of 52 students (63%)"
  },
  {
    "id": "cn/gaokao/2027-r1/mock-01-math-01",
    "exam": "Gaokao",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "12",
      "16",
      "8",
      "14"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 2 = 12."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 12 cm²."
  },
  {
    "id": "cn/gaokao/2027-r1/mock-02-math-01",
    "exam": "Gaokao",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 4 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/7",
      "4/7",
      "3/4",
      "7/3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 4 = 7; blue = 3, so probability = 3/7."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/7."
  },
  {
    "id": "hk/hkdse/2027-r1/drill-verbal-01",
    "exam": "HKDSE",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For HKDSE, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "hk/hkdse/2027-r1/drill-math-01",
    "exam": "HKDSE",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 1 = 11",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 1 from both sides: 5x = 10.",
      "Divide both sides by 5: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "hk/hkdse/2027-r1/drill-math-03",
    "exam": "HKDSE",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $40. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "42",
      "32",
      "27",
      "40"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 20% of $40 = $8.",
      "Sale price = $40 − $8 = $32."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $32."
  },
  {
    "id": "hk/hkdse/2027-r1/drill-reasoning-02",
    "exam": "HKDSE",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 22 students, 16 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "16 of 22 students (73%)",
      "6 of 22 students chose mathematics.",
      "16 of 22 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 16; the fraction is 16/22, about 73%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "16 of 22 students (73%)"
  },
  {
    "id": "hk/hkdse/2027-r1/mock-01-math-01",
    "exam": "HKDSE",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 10 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "70",
      "34",
      "17",
      "72"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "10 × 7 = 70."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 70 cm²."
  },
  {
    "id": "hk/hkdse/2027-r1/mock-02-math-01",
    "exam": "HKDSE",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 4 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/8",
      "4/4",
      "8/4",
      "1/2"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 4 = 8; blue = 4, so probability = 4/8."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/8."
  },
  {
    "id": "tw/gsat/2027-r1/drill-verbal-01",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For GSAT (學科能力測驗), what is the main idea of the passage?",
    "options": [
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "tw/gsat/2027-r1/drill-math-01",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 5 = 33",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 5 from both sides: 4x = 28.",
      "Divide both sides by 4: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "tw/gsat/2027-r1/drill-math-03",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $164. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "92",
      "77",
      "82",
      "164"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 50% of $164 = $82.",
      "Sale price = $164 − $82 = $82."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $82."
  },
  {
    "id": "tw/gsat/2027-r1/drill-reasoning-02",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 43 students, 7 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "7 of 43 students (16%)",
      "36 of 43 students chose mathematics.",
      "7 of 43 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 7; the fraction is 7/43, about 16%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "7 of 43 students (16%)"
  },
  {
    "id": "tw/gsat/2027-r1/mock-01-math-01",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "32",
      "24",
      "12",
      "34"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 4 = 32."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 32 cm²."
  },
  {
    "id": "tw/gsat/2027-r1/mock-02-math-01",
    "exam": "GSAT (學科能力測驗)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 6 blue and 3 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "6/9",
      "3/9",
      "6/3",
      "9/6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 6 + 3 = 9; blue = 6, so probability = 6/9."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 6/9."
  },
  {
    "id": "in/cuet/2027-r1/drill-verbal-01",
    "exam": "CUET-UG",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For CUET-UG, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Solar power needs storage or backup sources to supply electricity after dark.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "in/cuet/2027-r1/drill-math-01",
    "exam": "CUET-UG",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 8 = 20",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 8 from both sides: 6x = 12.",
      "Divide both sides by 6: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "in/cuet/2027-r1/drill-math-03",
    "exam": "CUET-UG",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $102. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "101.8",
      "86.8",
      "102",
      "91.8"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $102 = $10.2.",
      "Sale price = $102 − $10.2 = $91.8."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $91.8."
  },
  {
    "id": "in/cuet/2027-r1/drill-reasoning-02",
    "exam": "CUET-UG",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 44 students, 35 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "35 of 44 students (80%)",
      "9 of 44 students chose mathematics.",
      "35 of 44 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 35; the fraction is 35/44, about 80%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "35 of 44 students (80%)"
  },
  {
    "id": "in/cuet/2027-r1/mock-02-math-01",
    "exam": "CUET-UG",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 2 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/6",
      "2/6",
      "4/2",
      "6/4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 2 = 6; blue = 4, so probability = 4/6."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/6."
  },
  {
    "id": "pk/ecat/2027-r1/drill-verbal-01",
    "exam": "ECAT",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For ECAT, what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "pk/ecat/2027-r1/drill-math-01",
    "exam": "ECAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 6 = 15",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 6 from both sides: 3x = 9.",
      "Divide both sides by 3: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "pk/ecat/2027-r1/drill-math-03",
    "exam": "ECAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $122. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "101.5",
      "86.5",
      "122",
      "91.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $122 = $30.5.",
      "Sale price = $122 − $30.5 = $91.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $91.5."
  },
  {
    "id": "pk/ecat/2027-r1/drill-reasoning-02",
    "exam": "ECAT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 56 students, 24 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "24 of 56 students (43%)",
      "32 of 56 students chose mathematics.",
      "24 of 56 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 24; the fraction is 24/56, about 43%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "24 of 56 students (43%)"
  },
  {
    "id": "pk/ecat/2027-r1/mock-01-math-01",
    "exam": "ECAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "77",
      "36",
      "18",
      "79"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 7 = 77."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 77 cm²."
  },
  {
    "id": "pk/ecat/2027-r1/mock-01-reasoning-01",
    "exam": "ECAT",
    "subject": "Logic",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Complete the analogy: river is to tributary as chapter is to —",
    "options": [
      "book",
      "word",
      "page",
      "author"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "tributary is a part of a river; a chapter is a part of a book.",
      "Keep the part–whole relationship the same in both pairs."
    ],
    "distractorAnalysis": "Matching the words by sound or topic instead of relationship.",
    "keyTakeaway": "Chapter is a part of a book."
  },
  {
    "id": "pk/ecat/2027-r1/mock-02-math-01",
    "exam": "ECAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 6 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/14",
      "6/14",
      "8/6",
      "14/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 6 = 14; blue = 8, so probability = 8/14."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/14."
  },
  {
    "id": "bd/uat/2027-r1/drill-verbal-01",
    "exam": "University Admission Test",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For University Admission Test, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours.",
      "Digital museum tours widen access while remaining different from visiting in person."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "bd/uat/2027-r1/drill-math-01",
    "exam": "University Admission Test",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 9 = 33",
    "options": [
      "9",
      "7",
      "10",
      "8"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 9 from both sides: 3x = 24.",
      "Divide both sides by 3: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "bd/uat/2027-r1/drill-math-03",
    "exam": "University Admission Test",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $195. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "97.5",
      "107.5",
      "92.5",
      "195"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 50% of $195 = $97.5.",
      "Sale price = $195 − $97.5 = $97.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $97.5."
  },
  {
    "id": "bd/uat/2027-r1/drill-math-04",
    "exam": "University Admission Test",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$72 is shared in the ratio 3:1. How much is the smaller share?",
    "options": [
      "54",
      "58",
      "52",
      "36"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 3 + 1 = 4.",
      "One part = $72 ÷ 4 = $18; the smaller share = 1 part(s) = $54."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $54."
  },
  {
    "id": "bd/uat/2027-r1/drill-reasoning-02",
    "exam": "University Admission Test",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 36 students, 19 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "19 of 36 students (53%)",
      "17 of 36 students chose mathematics.",
      "19 of 36 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 19; the fraction is 19/36, about 53%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "19 of 36 students (53%)"
  },
  {
    "id": "bd/uat/2027-r1/mock-01-math-01",
    "exam": "University Admission Test",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 10 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "20",
      "24",
      "12",
      "22"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "10 × 2 = 20."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 20 cm²."
  },
  {
    "id": "lk/gce-al/2027-r1/drill-verbal-01",
    "exam": "GCE Advanced Level",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For GCE Advanced Level, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "lk/gce-al/2027-r1/drill-math-01",
    "exam": "GCE Advanced Level",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 3 = 31",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 3 from both sides: 4x = 28.",
      "Divide both sides by 4: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "lk/gce-al/2027-r1/drill-reasoning-02",
    "exam": "GCE Advanced Level",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 36 students, 22 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "22 of 36 students (61%)",
      "14 of 36 students chose mathematics.",
      "22 of 36 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 22; the fraction is 22/36, about 61%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "22 of 36 students (61%)"
  },
  {
    "id": "lk/gce-al/2027-r1/mock-01-math-01",
    "exam": "GCE Advanced Level",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 9 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "63",
      "32",
      "16",
      "65"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "9 × 7 = 63."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 63 cm²."
  },
  {
    "id": "lk/gce-al/2027-r1/mock-02-math-01",
    "exam": "GCE Advanced Level",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/8",
      "5/8",
      "3/5",
      "8/3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 5 = 8; blue = 3, so probability = 3/8."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/8."
  },
  {
    "id": "np/neb/2027-r1/drill-verbal-01",
    "exam": "NEB Grade 12 / University Entrance",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For NEB Grade 12 / University Entrance, what is the main idea of the passage?",
    "options": [
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "np/neb/2027-r1/drill-math-01",
    "exam": "NEB Grade 12 / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 2 = 42",
    "options": [
      "8",
      "9",
      "7",
      "10"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 2 from both sides: 5x = 40.",
      "Divide both sides by 5: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "np/neb/2027-r1/drill-math-03",
    "exam": "NEB Grade 12 / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $85. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "52.5",
      "37.5",
      "42.5",
      "85"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 50% of $85 = $42.5.",
      "Sale price = $85 − $42.5 = $42.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $42.5."
  },
  {
    "id": "np/neb/2027-r1/drill-reasoning-02",
    "exam": "NEB Grade 12 / University Entrance",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 59 students, 29 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "29 of 59 students (49%)",
      "30 of 59 students chose mathematics.",
      "29 of 59 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 29; the fraction is 29/59, about 49%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "29 of 59 students (49%)"
  },
  {
    "id": "np/neb/2027-r1/mock-01-math-01",
    "exam": "NEB Grade 12 / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "18",
      "9",
      "20",
      "22"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 3 = 18."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 18 cm²."
  },
  {
    "id": "au/atar/2027-r1/drill-verbal-01",
    "exam": "ATAR — Senior Secondary",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For ATAR — Senior Secondary, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "au/atar/2027-r1/drill-math-01",
    "exam": "ATAR — Senior Secondary",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 3 = 18",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 3 from both sides: 5x = 15.",
      "Divide both sides by 5: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "au/atar/2027-r1/drill-math-03",
    "exam": "ATAR — Senior Secondary",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $133. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "116.4",
      "101.4",
      "133",
      "106.4"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $133 = $26.6.",
      "Sale price = $133 − $26.6 = $106.4."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $106.4."
  },
  {
    "id": "au/atar/2027-r1/drill-reasoning-02",
    "exam": "ATAR — Senior Secondary",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 56 students, 22 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "22 of 56 students (39%)",
      "34 of 56 students chose mathematics.",
      "22 of 56 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 22; the fraction is 22/56, about 39%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "22 of 56 students (39%)"
  },
  {
    "id": "au/atar/2027-r1/mock-01-math-01",
    "exam": "ATAR — Senior Secondary",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 9 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "27",
      "24",
      "12",
      "29"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "9 × 3 = 27."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 27 cm²."
  },
  {
    "id": "au/atar/2027-r1/mock-02-math-01",
    "exam": "ATAR — Senior Secondary",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 7 blue and 2 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "7/9",
      "2/9",
      "7/2",
      "9/7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 7 + 2 = 9; blue = 7, so probability = 7/9."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 7/9."
  },
  {
    "id": "nz/ncea/2027-r1/drill-verbal-01",
    "exam": "NCEA Level 3 / University Entrance",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For NCEA Level 3 / University Entrance, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Solar power needs storage or backup sources to supply electricity after dark.",
      "Grids should never use other energy sources."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "nz/ncea/2027-r1/drill-math-01",
    "exam": "NCEA Level 3 / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 4 = 52",
    "options": [
      "9",
      "7",
      "8",
      "10"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 4 from both sides: 6x = 48.",
      "Divide both sides by 6: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "nz/ncea/2027-r1/drill-math-03",
    "exam": "NCEA Level 3 / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $125. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "122.5",
      "107.5",
      "125",
      "112.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $125 = $12.5.",
      "Sale price = $125 − $12.5 = $112.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $112.5."
  },
  {
    "id": "nz/ncea/2027-r1/drill-reasoning-02",
    "exam": "NCEA Level 3 / University Entrance",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 48 students, 25 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "25 of 48 students (52%)",
      "23 of 48 students chose mathematics.",
      "25 of 48 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 25; the fraction is 25/48, about 52%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "25 of 48 students (52%)"
  },
  {
    "id": "nz/ncea/2027-r1/mock-01-math-01",
    "exam": "NCEA Level 3 / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "24",
      "20",
      "10",
      "26"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 6 = 24."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 24 cm²."
  },
  {
    "id": "gb/a-levels/2027-r1/drill-verbal-01",
    "exam": "A-Level / UCAT",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For A-Levels (UCAS), what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests.",
      "Urban trees provide long-term cooling, but require care before benefits appear."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "gb/a-levels/2027-r1/drill-math-01",
    "exam": "A-Level / UCAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 7 = 22",
    "options": [
      "6",
      "4",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 7 from both sides: 3x = 15.",
      "Divide both sides by 3: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "gb/a-levels/2027-r1/drill-math-03",
    "exam": "A-Level / UCAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $110. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "88",
      "98",
      "83",
      "110"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 20% of $110 = $22.",
      "Sale price = $110 − $22 = $88."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $88."
  },
  {
    "id": "gb/a-levels/2027-r1/drill-reasoning-02",
    "exam": "A-Level / UCAT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 53 students, 25 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "25 of 53 students (47%)",
      "28 of 53 students chose mathematics.",
      "25 of 53 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 25; the fraction is 25/53, about 47%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "25 of 53 students (47%)"
  },
  {
    "id": "gb/a-levels/2027-r1/mock-01-math-01",
    "exam": "A-Level / UCAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 3 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "9",
      "12",
      "6",
      "11"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "3 × 3 = 9."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 9 cm²."
  },
  {
    "id": "ie/leaving-cert/2027-r1/drill-verbal-01",
    "exam": "Leaving Certificate",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Leaving Certificate, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours.",
      "Digital museum tours widen access while remaining different from visiting in person."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "ie/leaving-cert/2027-r1/drill-math-01",
    "exam": "Leaving Certificate",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 7 = 19",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 7 from both sides: 4x = 12.",
      "Divide both sides by 4: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "ie/leaving-cert/2027-r1/drill-math-03",
    "exam": "Leaving Certificate",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $124. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "121.6",
      "111.6",
      "106.6",
      "124"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 10% of $124 = $12.4.",
      "Sale price = $124 − $12.4 = $111.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $111.6."
  },
  {
    "id": "ie/leaving-cert/2027-r1/drill-reasoning-02",
    "exam": "Leaving Certificate",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 27 students, 15 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "15 of 27 students (56%)",
      "12 of 27 students chose mathematics.",
      "15 of 27 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 15; the fraction is 15/27, about 56%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "15 of 27 students (56%)"
  },
  {
    "id": "ie/leaving-cert/2027-r1/mock-01-math-01",
    "exam": "Leaving Certificate",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "48",
      "28",
      "14",
      "50"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 6 = 48."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 48 cm²."
  },
  {
    "id": "fr/bac/2027-r1/drill-verbal-01",
    "exam": "Baccalauréat",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Baccalauréat, what is the main idea of the passage?",
    "options": [
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "fr/bac/2027-r1/drill-math-01",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 1 = 25",
    "options": [
      "6",
      "7",
      "5",
      "8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 1 from both sides: 4x = 24.",
      "Divide both sides by 4: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "fr/bac/2027-r1/drill-math-03",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $159. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "89.5",
      "74.5",
      "79.5",
      "159"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 50% of $159 = $79.5.",
      "Sale price = $159 − $79.5 = $79.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $79.5."
  },
  {
    "id": "fr/bac/2027-r1/drill-reasoning-02",
    "exam": "Baccalauréat",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 47 students, 17 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "17 of 47 students (36%)",
      "30 of 47 students chose mathematics.",
      "17 of 47 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 17; the fraction is 17/47, about 36%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "17 of 47 students (36%)"
  },
  {
    "id": "de/abitur/2027-r1/drill-verbal-01",
    "exam": "Abitur / TestAS",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For Abitur, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "de/abitur/2027-r1/drill-math-01",
    "exam": "Abitur / TestAS",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 5 = 29",
    "options": [
      "5",
      "4",
      "3",
      "6"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 5 from both sides: 6x = 24.",
      "Divide both sides by 6: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "de/abitur/2027-r1/drill-math-03",
    "exam": "Abitur / TestAS",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $174. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "166.6",
      "151.6",
      "174",
      "156.6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $174 = $17.4.",
      "Sale price = $174 − $17.4 = $156.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $156.6."
  },
  {
    "id": "de/abitur/2027-r1/drill-math-04",
    "exam": "Abitur / TestAS",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$36 is shared in the ratio 3:1. How much is the smaller share?",
    "options": [
      "27",
      "31",
      "25",
      "18"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 3 + 1 = 4.",
      "One part = $36 ÷ 4 = $9; the smaller share = 1 part(s) = $27."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $27."
  },
  {
    "id": "de/abitur/2027-r1/drill-reasoning-02",
    "exam": "Abitur / TestAS",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 52 students, 46 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "46 of 52 students (88%)",
      "6 of 52 students chose mathematics.",
      "46 of 52 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 46; the fraction is 46/52, about 88%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "46 of 52 students (88%)"
  },
  {
    "id": "de/abitur/2027-r1/mock-01-math-01",
    "exam": "Abitur / TestAS",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "56",
      "30",
      "15",
      "58"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 7 = 56."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 56 cm²."
  },
  {
    "id": "es/ebau/2027-r1/drill-verbal-01",
    "exam": "EBAU / Selectividad",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For EBAU / Selectividad, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "es/ebau/2027-r1/drill-math-03",
    "exam": "EBAU / Selectividad",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $71. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "73.9",
      "58.9",
      "71",
      "63.9"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $71 = $7.1.",
      "Sale price = $71 − $7.1 = $63.9."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $63.9."
  },
  {
    "id": "es/ebau/2027-r1/drill-reasoning-02",
    "exam": "EBAU / Selectividad",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 35 students, 9 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "9 of 35 students (26%)",
      "26 of 35 students chose mathematics.",
      "9 of 35 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 9; the fraction is 9/35, about 26%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "9 of 35 students (26%)"
  },
  {
    "id": "pt/exame-nacional/2027-r1/drill-verbal-01",
    "exam": "Exame Nacional",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For Exame Nacional, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources.",
      "Solar power needs storage or backup sources to supply electricity after dark."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "pt/exame-nacional/2027-r1/drill-math-01",
    "exam": "Exame Nacional",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 6 = 22",
    "options": [
      "5",
      "3",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 6 from both sides: 4x = 16.",
      "Divide both sides by 4: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "pt/exame-nacional/2027-r1/drill-math-03",
    "exam": "Exame Nacional",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $167. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "83.5",
      "93.5",
      "78.5",
      "167"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 50% of $167 = $83.5.",
      "Sale price = $167 − $83.5 = $83.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $83.5."
  },
  {
    "id": "pt/exame-nacional/2027-r1/drill-reasoning-02",
    "exam": "Exame Nacional",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 32 students, 19 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "19 of 32 students (59%)",
      "13 of 32 students chose mathematics.",
      "19 of 32 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 19; the fraction is 19/32, about 59%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "19 of 32 students (59%)"
  },
  {
    "id": "pt/exame-nacional/2027-r1/mock-01-math-01",
    "exam": "Exame Nacional",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 9 cm and width 9 cm. What is its area in cm²?",
    "options": [
      "81",
      "36",
      "18",
      "83"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "9 × 9 = 81."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 81 cm²."
  },
  {
    "id": "pt/exame-nacional/2027-r1/mock-02-math-01",
    "exam": "Exame Nacional",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 7 blue and 3 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "7/10",
      "3/10",
      "7/3",
      "10/7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 7 + 3 = 10; blue = 7, so probability = 7/10."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 7/10."
  },
  {
    "id": "it/maturita/2027-r1/drill-verbal-01",
    "exam": "Esame di Stato (Maturità)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For Esame di Stato (Maturità), what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests.",
      "Urban trees provide long-term cooling, but require care before benefits appear."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "it/maturita/2027-r1/drill-math-01",
    "exam": "Esame di Stato (Maturità)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 2 = 14",
    "options": [
      "7",
      "5",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 2 from both sides: 2x = 12.",
      "Divide both sides by 2: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "it/maturita/2027-r1/drill-math-03",
    "exam": "Esame di Stato (Maturità)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $135. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "111.25",
      "101.25",
      "96.25",
      "135"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 25% of $135 = $33.75.",
      "Sale price = $135 − $33.75 = $101.25."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $101.25."
  },
  {
    "id": "it/maturita/2027-r1/drill-reasoning-02",
    "exam": "Esame di Stato (Maturità)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 34 students, 5 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "5 of 34 students (15%)",
      "29 of 34 students chose mathematics.",
      "5 of 34 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 5; the fraction is 5/34, about 15%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "5 of 34 students (15%)"
  },
  {
    "id": "it/maturita/2027-r1/mock-01-math-01",
    "exam": "Esame di Stato (Maturità)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 7 cm. What is its area in cm²?",
    "options": [
      "42",
      "26",
      "13",
      "44"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 7 = 42."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 42 cm²."
  },
  {
    "id": "nl/vwo/2027-r1/drill-verbal-01",
    "exam": "Eindexamen (VWO)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Eindexamen (VWO), what is the main idea of the passage?",
    "options": [
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "nl/vwo/2027-r1/drill-math-01",
    "exam": "Eindexamen (VWO)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 2 = 16",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 2 from both sides: 2x = 14.",
      "Divide both sides by 2: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "nl/vwo/2027-r1/drill-math-03",
    "exam": "Eindexamen (VWO)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $86. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "78.8",
      "63.8",
      "68.8",
      "86"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 20% of $86 = $17.2.",
      "Sale price = $86 − $17.2 = $68.8."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $68.8."
  },
  {
    "id": "nl/vwo/2027-r1/drill-reasoning-02",
    "exam": "Eindexamen (VWO)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 22 students, 17 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "17 of 22 students (77%)",
      "5 of 22 students chose mathematics.",
      "17 of 22 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 17; the fraction is 17/22, about 77%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "17 of 22 students (77%)"
  },
  {
    "id": "nl/vwo/2027-r1/mock-01-math-01",
    "exam": "Eindexamen (VWO)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 7 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "14",
      "18",
      "9",
      "16"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "7 × 2 = 14."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 14 cm²."
  },
  {
    "id": "be/cess/2027-r1/drill-verbal-01",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Secondary Certificate / University Entrance, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "be/cess/2027-r1/drill-math-01",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 7 = 34",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 7 from both sides: 3x = 27.",
      "Divide both sides by 3: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "be/cess/2027-r1/drill-math-03",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $77. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "71.6",
      "56.6",
      "77",
      "61.6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $77 = $15.4.",
      "Sale price = $77 − $15.4 = $61.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $61.6."
  },
  {
    "id": "be/cess/2027-r1/drill-math-04",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$60 is shared in the ratio 1:3. How much is the smaller share?",
    "options": [
      "15",
      "19",
      "13",
      "30"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 1 + 3 = 4.",
      "One part = $60 ÷ 4 = $15; the smaller share = 1 part(s) = $15."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $15."
  },
  {
    "id": "be/cess/2027-r1/drill-reasoning-02",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 29 students, 10 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "10 of 29 students (34%)",
      "19 of 29 students chose mathematics.",
      "10 of 29 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 10; the fraction is 10/29, about 34%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "10 of 29 students (34%)"
  },
  {
    "id": "be/cess/2027-r1/mock-01-math-01",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 9 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "36",
      "26",
      "13",
      "38"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "9 × 4 = 36."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 36 cm²."
  },
  {
    "id": "be/cess/2027-r1/mock-02-math-01",
    "exam": "Secondary Certificate / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 6 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "6/13",
      "7/13",
      "6/7",
      "13/6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 6 + 7 = 13; blue = 6, so probability = 6/13."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 6/13."
  },
  {
    "id": "ch/matura/2027-r1/drill-verbal-01",
    "exam": "Matura / Maturité",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For Matura / Maturité, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "ch/matura/2027-r1/drill-math-01",
    "exam": "Matura / Maturité",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 3 = 12",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 3 from both sides: 3x = 9.",
      "Divide both sides by 3: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "ch/matura/2027-r1/drill-math-03",
    "exam": "Matura / Maturité",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $63. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "57.25",
      "42.25",
      "63",
      "47.25"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $63 = $15.75.",
      "Sale price = $63 − $15.75 = $47.25."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $47.25."
  },
  {
    "id": "ch/matura/2027-r1/mock-01-math-01",
    "exam": "Matura / Maturité",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "24",
      "20",
      "10",
      "26"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 4 = 24."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 24 cm²."
  },
  {
    "id": "at/matura-at/2027-r1/drill-verbal-01",
    "exam": "Matura",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For Matura, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere.",
      "Expanded library lending offers practical benefits but raises resource questions."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "at/matura-at/2027-r1/drill-math-03",
    "exam": "Matura",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $185. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "148",
      "158",
      "143",
      "185"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 20% of $185 = $37.",
      "Sale price = $185 − $37 = $148."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $148."
  },
  {
    "id": "at/matura-at/2027-r1/drill-reasoning-02",
    "exam": "Matura",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 22 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "22 of 33 students (67%)",
      "11 of 33 students chose mathematics.",
      "22 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 22; the fraction is 22/33, about 67%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "22 of 33 students (67%)"
  },
  {
    "id": "at/matura-at/2027-r1/mock-02-math-01",
    "exam": "Matura",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 5 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "5/12",
      "7/12",
      "5/7",
      "12/5"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 5 + 7 = 12; blue = 5, so probability = 5/12."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 5/12."
  },
  {
    "id": "se/hogskoleprovet/2027-r1/drill-verbal-01",
    "exam": "Högskoleprovet",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For Högskoleprovet, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources.",
      "Solar power needs storage or backup sources to supply electricity after dark."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "se/hogskoleprovet/2027-r1/drill-math-01",
    "exam": "Högskoleprovet",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 7 = 13",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 7 from both sides: 2x = 6.",
      "Divide both sides by 2: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "se/hogskoleprovet/2027-r1/drill-math-03",
    "exam": "Högskoleprovet",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $117. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "68.5",
      "58.5",
      "53.5",
      "117"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 50% of $117 = $58.5.",
      "Sale price = $117 − $58.5 = $58.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $58.5."
  },
  {
    "id": "se/hogskoleprovet/2027-r1/drill-math-04",
    "exam": "Högskoleprovet",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$60 is shared in the ratio 3:1. How much is the smaller share?",
    "options": [
      "45",
      "49",
      "43",
      "30"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 3 + 1 = 4.",
      "One part = $60 ÷ 4 = $15; the smaller share = 1 part(s) = $45."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $45."
  },
  {
    "id": "se/hogskoleprovet/2027-r1/drill-reasoning-02",
    "exam": "Högskoleprovet",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 43 students, 13 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "13 of 43 students (30%)",
      "30 of 43 students chose mathematics.",
      "13 of 43 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 13; the fraction is 13/43, about 30%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "13 of 43 students (30%)"
  },
  {
    "id": "se/hogskoleprovet/2027-r1/mock-02-math-01",
    "exam": "Högskoleprovet",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/11",
      "7/11",
      "4/7",
      "11/4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 7 = 11; blue = 4, so probability = 4/11."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/11."
  },
  {
    "id": "no/opptak/2027-r1/drill-verbal-01",
    "exam": "Opptak til høyere utdanning",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For Opptak til høyere utdanning, what is the main idea of the passage?",
    "options": [
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "no/opptak/2027-r1/drill-math-01",
    "exam": "Opptak til høyere utdanning",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 3 = 39",
    "options": [
      "6",
      "7",
      "5",
      "8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 3 from both sides: 6x = 36.",
      "Divide both sides by 6: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "no/opptak/2027-r1/drill-math-03",
    "exam": "Opptak til høyere utdanning",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $126. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "104.5",
      "89.5",
      "94.5",
      "126"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 25% of $126 = $31.5.",
      "Sale price = $126 − $31.5 = $94.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $94.5."
  },
  {
    "id": "no/opptak/2027-r1/drill-reasoning-02",
    "exam": "Opptak til høyere utdanning",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 56 students, 44 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "44 of 56 students (79%)",
      "12 of 56 students chose mathematics.",
      "44 of 56 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 44; the fraction is 44/56, about 79%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "44 of 56 students (79%)"
  },
  {
    "id": "no/opptak/2027-r1/mock-01-math-01",
    "exam": "Opptak til høyere utdanning",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 7 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "42",
      "26",
      "13",
      "44"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "7 × 6 = 42."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 42 cm²."
  },
  {
    "id": "no/opptak/2027-r1/mock-02-math-01",
    "exam": "Opptak til høyere utdanning",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 2 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/5",
      "2/5",
      "3/2",
      "5/3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 2 = 5; blue = 3, so probability = 3/5."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/5."
  },
  {
    "id": "dk/stx/2027-r1/drill-verbal-01",
    "exam": "Gymnasium — STX",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Gymnasium — STX, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "dk/stx/2027-r1/drill-math-01",
    "exam": "Gymnasium — STX",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 1 = 49",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 1 from both sides: 6x = 48.",
      "Divide both sides by 6: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "dk/stx/2027-r1/drill-math-03",
    "exam": "Gymnasium — STX",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $107. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "95.6",
      "80.6",
      "107",
      "85.6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $107 = $21.4.",
      "Sale price = $107 − $21.4 = $85.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $85.6."
  },
  {
    "id": "dk/stx/2027-r1/drill-reasoning-02",
    "exam": "Gymnasium — STX",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 5 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "5 of 33 students (15%)",
      "28 of 33 students chose mathematics.",
      "5 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 5; the fraction is 5/33, about 15%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "5 of 33 students (15%)"
  },
  {
    "id": "dk/stx/2027-r1/mock-01-math-01",
    "exam": "Gymnasium — STX",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 5 cm. What is its area in cm²?",
    "options": [
      "40",
      "26",
      "13",
      "42"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 5 = 40."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 40 cm²."
  },
  {
    "id": "fi/ylioppilas/2027-r1/drill-verbal-01",
    "exam": "Ylioppilastutkinto",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Ylioppilastutkinto, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "fi/ylioppilas/2027-r1/drill-math-01",
    "exam": "Ylioppilastutkinto",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 1 = 25",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 1 from both sides: 6x = 24.",
      "Divide both sides by 6: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "fi/ylioppilas/2027-r1/drill-math-03",
    "exam": "Ylioppilastutkinto",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $188. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "104",
      "89",
      "188",
      "94"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 50% of $188 = $94.",
      "Sale price = $188 − $94 = $94."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $94."
  },
  {
    "id": "fi/ylioppilas/2027-r1/mock-01-math-01",
    "exam": "Ylioppilastutkinto",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "12",
      "14",
      "7",
      "16"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 3 = 12."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 12 cm²."
  },
  {
    "id": "pl/matura-pl/2027-r1/drill-math-01",
    "exam": "Matura",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 3 = 48",
    "options": [
      "10",
      "8",
      "11",
      "9"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 3 from both sides: 5x = 45.",
      "Divide both sides by 5: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "pl/matura-pl/2027-r1/drill-math-03",
    "exam": "Matura",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $152. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "121.6",
      "131.6",
      "116.6",
      "152"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 20% of $152 = $30.4.",
      "Sale price = $152 − $30.4 = $121.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $121.6."
  },
  {
    "id": "pl/matura-pl/2027-r1/drill-reasoning-02",
    "exam": "Matura",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 27 students, 12 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "12 of 27 students (44%)",
      "15 of 27 students chose mathematics.",
      "12 of 27 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 12; the fraction is 12/27, about 44%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "12 of 27 students (44%)"
  },
  {
    "id": "pl/matura-pl/2027-r1/mock-01-math-01",
    "exam": "Matura",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 7 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "28",
      "22",
      "11",
      "30"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "7 × 4 = 28."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 28 cm²."
  },
  {
    "id": "cz/maturita-cz/2027-r1/drill-verbal-01",
    "exam": "Maturita",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For Maturita, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere.",
      "Expanded library lending offers practical benefits but raises resource questions."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "cz/maturita-cz/2027-r1/drill-math-01",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 2 = 23",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 2 from both sides: 3x = 21.",
      "Divide both sides by 3: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "cz/maturita-cz/2027-r1/drill-math-03",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $83. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "84.7",
      "74.7",
      "69.7",
      "83"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 10% of $83 = $8.3.",
      "Sale price = $83 − $8.3 = $74.7."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $74.7."
  },
  {
    "id": "cz/maturita-cz/2027-r1/drill-reasoning-02",
    "exam": "Maturita",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 49 students, 35 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "35 of 49 students (71%)",
      "14 of 49 students chose mathematics.",
      "35 of 49 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 35; the fraction is 35/49, about 71%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "35 of 49 students (71%)"
  },
  {
    "id": "cz/maturita-cz/2027-r1/mock-01-math-01",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "33",
      "28",
      "14",
      "35"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 3 = 33."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 33 cm²."
  },
  {
    "id": "cz/maturita-cz/2027-r1/mock-02-math-01",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 7 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "7/14",
      "7/7",
      "14/7",
      "1/2"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 7 + 7 = 14; blue = 7, so probability = 7/14."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 7/14."
  },
  {
    "id": "sk/maturita-sk/2027-r1/drill-math-01",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 7 = 52",
    "options": [
      "9",
      "10",
      "8",
      "11"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 7 from both sides: 5x = 45.",
      "Divide both sides by 5: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "sk/maturita-sk/2027-r1/drill-math-03",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $51. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "50.8",
      "35.8",
      "40.8",
      "51"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 20% of $51 = $10.2.",
      "Sale price = $51 − $10.2 = $40.8."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $40.8."
  },
  {
    "id": "sk/maturita-sk/2027-r1/drill-reasoning-02",
    "exam": "Maturita",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 49 students, 15 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "15 of 49 students (31%)",
      "34 of 49 students chose mathematics.",
      "15 of 49 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 15; the fraction is 15/49, about 31%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "15 of 49 students (31%)"
  },
  {
    "id": "sk/maturita-sk/2027-r1/mock-01-math-01",
    "exam": "Maturita",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "36",
      "24",
      "12",
      "38"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 6 = 36."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 36 cm²."
  },
  {
    "id": "hu/erettsegi/2027-r1/drill-verbal-01",
    "exam": "Érettségi",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For Érettségi, what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "hu/erettsegi/2027-r1/drill-math-01",
    "exam": "Érettségi",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 1 = 21",
    "options": [
      "6",
      "5",
      "4",
      "7"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 1 from both sides: 4x = 20.",
      "Divide both sides by 4: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "hu/erettsegi/2027-r1/drill-math-03",
    "exam": "Érettségi",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $69. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "72.1",
      "57.1",
      "69",
      "62.1"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $69 = $6.9.",
      "Sale price = $69 − $6.9 = $62.1."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $62.1."
  },
  {
    "id": "hu/erettsegi/2027-r1/drill-reasoning-02",
    "exam": "Érettségi",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 20 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "20 of 33 students (61%)",
      "13 of 33 students chose mathematics.",
      "20 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 20; the fraction is 20/33, about 61%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "20 of 33 students (61%)"
  },
  {
    "id": "hu/erettsegi/2027-r1/mock-01-math-01",
    "exam": "Érettségi",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 8 cm. What is its area in cm²?",
    "options": [
      "88",
      "38",
      "19",
      "90"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 8 = 88."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 88 cm²."
  },
  {
    "id": "hu/erettsegi/2027-r1/mock-02-math-01",
    "exam": "Érettségi",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/10",
      "7/10",
      "3/7",
      "10/3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 7 = 10; blue = 3, so probability = 3/10."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/10."
  },
  {
    "id": "ro/bacalaureat/2027-r1/drill-verbal-01",
    "exam": "Bacalaureat",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Bacalaureat, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "ro/bacalaureat/2027-r1/drill-math-01",
    "exam": "Bacalaureat",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 7 = 25",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 7 from both sides: 6x = 18.",
      "Divide both sides by 6: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "ro/bacalaureat/2027-r1/drill-math-03",
    "exam": "Bacalaureat",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $59. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "54.25",
      "39.25",
      "59",
      "44.25"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $59 = $14.75.",
      "Sale price = $59 − $14.75 = $44.25."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $44.25."
  },
  {
    "id": "ro/bacalaureat/2027-r1/drill-reasoning-02",
    "exam": "Bacalaureat",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 23 students, 7 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "7 of 23 students (30%)",
      "16 of 23 students chose mathematics.",
      "7 of 23 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 7; the fraction is 7/23, about 30%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "7 of 23 students (30%)"
  },
  {
    "id": "ro/bacalaureat/2027-r1/mock-01-math-01",
    "exam": "Bacalaureat",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 12 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "48",
      "32",
      "16",
      "50"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "12 × 4 = 48."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 48 cm²."
  },
  {
    "id": "bg/dzi/2027-r1/drill-math-01",
    "exam": "ДЗИ (Matura)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 4 = 19",
    "options": [
      "6",
      "4",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 4 from both sides: 3x = 15.",
      "Divide both sides by 3: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "bg/dzi/2027-r1/drill-math-03",
    "exam": "ДЗИ (Matura)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $160. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "144",
      "154",
      "139",
      "160"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 10% of $160 = $16.",
      "Sale price = $160 − $16 = $144."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $144."
  },
  {
    "id": "bg/dzi/2027-r1/drill-reasoning-02",
    "exam": "ДЗИ (Matura)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 25 students, 16 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "16 of 25 students (64%)",
      "9 of 25 students chose mathematics.",
      "16 of 25 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 16; the fraction is 16/25, about 64%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "16 of 25 students (64%)"
  },
  {
    "id": "bg/dzi/2027-r1/mock-01-math-01",
    "exam": "ДЗИ (Matura)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "66",
      "34",
      "17",
      "68"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 6 = 66."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 66 cm²."
  },
  {
    "id": "bg/dzi/2027-r1/mock-02-math-01",
    "exam": "ДЗИ (Matura)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 2 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/10",
      "2/10",
      "8/2",
      "10/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 2 = 10; blue = 8, so probability = 8/10."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/10."
  },
  {
    "id": "gr/panhellenic/2027-r1/drill-verbal-01",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For Πανελλαδικές (Panhellenic Exams), what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "gr/panhellenic/2027-r1/drill-math-01",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 3 = 9",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 3 from both sides: 2x = 6.",
      "Divide both sides by 2: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "gr/panhellenic/2027-r1/drill-math-03",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $69. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "61.75",
      "51.75",
      "46.75",
      "69"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 25% of $69 = $17.25.",
      "Sale price = $69 − $17.25 = $51.75."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $51.75."
  },
  {
    "id": "gr/panhellenic/2027-r1/drill-reasoning-02",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 21 students, 10 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "10 of 21 students (48%)",
      "11 of 21 students chose mathematics.",
      "10 of 21 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 10; the fraction is 10/21, about 48%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "10 of 21 students (48%)"
  },
  {
    "id": "gr/panhellenic/2027-r1/mock-01-math-01",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 5 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "20",
      "18",
      "9",
      "22"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "5 × 4 = 20."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 20 cm²."
  },
  {
    "id": "gr/panhellenic/2027-r1/mock-02-math-01",
    "exam": "Πανελλαδικές (Panhellenic Exams)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/13",
      "5/13",
      "8/5",
      "13/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 5 = 13; blue = 8, so probability = 8/13."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/13."
  },
  {
    "id": "tr/yks/2027-r1/drill-verbal-01",
    "exam": "YKS",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For YKS, what is the main idea of the passage?",
    "options": [
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "tr/yks/2027-r1/drill-math-01",
    "exam": "YKS",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 6 = 16",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 6 from both sides: 2x = 10.",
      "Divide both sides by 2: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "tr/yks/2027-r1/drill-math-03",
    "exam": "YKS",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $44. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "32",
      "17",
      "22",
      "44"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 50% of $44 = $22.",
      "Sale price = $44 − $22 = $22."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $22."
  },
  {
    "id": "tr/yks/2027-r1/drill-reasoning-02",
    "exam": "YKS",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 34 students, 10 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "10 of 34 students (29%)",
      "24 of 34 students chose mathematics.",
      "10 of 34 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 10; the fraction is 10/34, about 29%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "10 of 34 students (29%)"
  },
  {
    "id": "ru/ege/2027-r1/drill-verbal-01",
    "exam": "ЕГЭ (USE)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For ЕГЭ (USE), what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Solar power needs storage or backup sources to supply electricity after dark.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "ru/ege/2027-r1/drill-math-01",
    "exam": "ЕГЭ (USE)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 2 = 38",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 2 from both sides: 6x = 36.",
      "Divide both sides by 6: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "ru/ege/2027-r1/drill-math-03",
    "exam": "ЕГЭ (USE)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $135. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "77.5",
      "62.5",
      "135",
      "67.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 50% of $135 = $67.5.",
      "Sale price = $135 − $67.5 = $67.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $67.5."
  },
  {
    "id": "ru/ege/2027-r1/drill-reasoning-02",
    "exam": "ЕГЭ (USE)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 41 students, 21 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "21 of 41 students (51%)",
      "20 of 41 students chose mathematics.",
      "21 of 41 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 21; the fraction is 21/41, about 51%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "21 of 41 students (51%)"
  },
  {
    "id": "ru/ege/2027-r1/mock-01-math-01",
    "exam": "ЕГЭ (USE)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 4 cm. What is its area in cm²?",
    "options": [
      "44",
      "30",
      "15",
      "46"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 4 = 44."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 44 cm²."
  },
  {
    "id": "ua/nmt/2027-r1/drill-verbal-01",
    "exam": "НМТ (NMT)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For НМТ (NMT), what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "ua/nmt/2027-r1/drill-math-01",
    "exam": "НМТ (NMT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 6 = 14",
    "options": [
      "5",
      "3",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 6 from both sides: 2x = 8.",
      "Divide both sides by 2: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "ua/nmt/2027-r1/drill-math-03",
    "exam": "НМТ (NMT)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $54. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "58.6",
      "43.6",
      "54",
      "48.6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 10% of $54 = $5.4.",
      "Sale price = $54 − $5.4 = $48.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $48.6."
  },
  {
    "id": "ua/nmt/2027-r1/drill-reasoning-02",
    "exam": "НМТ (NMT)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 59 students, 39 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "39 of 59 students (66%)",
      "20 of 59 students chose mathematics.",
      "39 of 59 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 39; the fraction is 39/59, about 66%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "39 of 59 students (66%)"
  },
  {
    "id": "us/sat/2027-r1/drill-verbal-01",
    "exam": "SAT",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For SAT, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours.",
      "Digital museum tours widen access while remaining different from visiting in person."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "us/sat/2027-r1/drill-math-01",
    "exam": "SAT",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 4 = 8",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 4 from both sides: 2x = 4.",
      "Divide both sides by 2: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "us/sat/2027-r1/drill-math-03",
    "exam": "SAT",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $59. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "53.1",
      "63.1",
      "48.1",
      "59"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 10% of $59 = $5.9.",
      "Sale price = $59 − $5.9 = $53.1."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $53.1."
  },
  {
    "id": "us/sat/2027-r1/drill-math-04",
    "exam": "SAT",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$84 is shared in the ratio 3:1. How much is the smaller share?",
    "options": [
      "63",
      "67",
      "61",
      "42"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 3 + 1 = 4.",
      "One part = $84 ÷ 4 = $21; the smaller share = 1 part(s) = $63."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $63."
  },
  {
    "id": "us/sat/2027-r1/drill-reasoning-02",
    "exam": "SAT",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 53 students, 23 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "23 of 53 students (43%)",
      "30 of 53 students chose mathematics.",
      "23 of 53 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 23; the fraction is 23/53, about 43%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "23 of 53 students (43%)"
  },
  {
    "id": "ca/diploma/2027-r1/drill-verbal-01",
    "exam": "Provincial Diploma / University Admission",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Provincial Diploma / University Admission, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "ca/diploma/2027-r1/drill-math-01",
    "exam": "Provincial Diploma / University Admission",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 1 = 5",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 1 from both sides: 2x = 4.",
      "Divide both sides by 2: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "ca/diploma/2027-r1/drill-reasoning-02",
    "exam": "Provincial Diploma / University Admission",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 57 students, 16 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "16 of 57 students (28%)",
      "41 of 57 students chose mathematics.",
      "16 of 57 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 16; the fraction is 16/57, about 28%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "16 of 57 students (28%)"
  },
  {
    "id": "mx/exani-ii/2027-r1/drill-verbal-01",
    "exam": "EXANI-II",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For EXANI-II, what is the main idea of the passage?",
    "options": [
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "mx/exani-ii/2027-r1/drill-math-01",
    "exam": "EXANI-II",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 3 = 15",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 3 from both sides: 3x = 12.",
      "Divide both sides by 3: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "mx/exani-ii/2027-r1/drill-reasoning-02",
    "exam": "EXANI-II",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 60 students, 49 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "49 of 60 students (82%)",
      "11 of 60 students chose mathematics.",
      "49 of 60 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 49; the fraction is 49/60, about 82%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "49 of 60 students (82%)"
  },
  {
    "id": "mx/exani-ii/2027-r1/mock-02-math-01",
    "exam": "EXANI-II",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 3 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/11",
      "3/11",
      "8/3",
      "11/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 3 = 11; blue = 8, so probability = 8/11."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/11."
  },
  {
    "id": "br/enem/2027-r1/drill-verbal-01",
    "exam": "ENEM",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For ENEM, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "br/enem/2027-r1/drill-math-03",
    "exam": "ENEM",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $86. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "74.5",
      "59.5",
      "86",
      "64.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $86 = $21.5.",
      "Sale price = $86 − $21.5 = $64.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $64.5."
  },
  {
    "id": "br/enem/2027-r1/drill-reasoning-02",
    "exam": "ENEM",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 30 students, 11 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "11 of 30 students (37%)",
      "19 of 30 students chose mathematics.",
      "11 of 30 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 11; the fraction is 11/30, about 37%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "11 of 30 students (37%)"
  },
  {
    "id": "br/enem/2027-r1/mock-01-math-01",
    "exam": "ENEM",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 9 cm. What is its area in cm²?",
    "options": [
      "36",
      "26",
      "13",
      "38"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 9 = 36."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 36 cm²."
  },
  {
    "id": "ar/ingreso/2027-r1/drill-verbal-01",
    "exam": "Ingreso Universitario",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For Ingreso Universitario, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Solar power needs storage or backup sources to supply electricity after dark.",
      "Grids should never use other energy sources."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "ar/ingreso/2027-r1/drill-math-01",
    "exam": "Ingreso Universitario",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 3 = 27",
    "options": [
      "9",
      "7",
      "8",
      "10"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 3 from both sides: 3x = 24.",
      "Divide both sides by 3: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "ar/ingreso/2027-r1/drill-math-03",
    "exam": "Ingreso Universitario",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $169. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "136.75",
      "121.75",
      "169",
      "126.75"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $169 = $42.25.",
      "Sale price = $169 − $42.25 = $126.75."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $126.75."
  },
  {
    "id": "ar/ingreso/2027-r1/drill-reasoning-02",
    "exam": "Ingreso Universitario",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 25 students, 9 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "9 of 25 students (36%)",
      "16 of 25 students chose mathematics.",
      "9 of 25 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 9; the fraction is 9/25, about 36%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "9 of 25 students (36%)"
  },
  {
    "id": "ar/ingreso/2027-r1/mock-01-math-01",
    "exam": "Ingreso Universitario",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 3 cm and width 6 cm. What is its area in cm²?",
    "options": [
      "18",
      "9",
      "20",
      "22"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "3 × 6 = 18."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 18 cm²."
  },
  {
    "id": "ar/ingreso/2027-r1/mock-02-math-01",
    "exam": "Ingreso Universitario",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 5 blue and 4 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "5/9",
      "4/9",
      "5/4",
      "9/5"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 5 + 4 = 9; blue = 5, so probability = 5/9."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 5/9."
  },
  {
    "id": "cl/paes/2027-r1/drill-verbal-01",
    "exam": "PAES",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For PAES, what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests.",
      "Urban trees provide long-term cooling, but require care before benefits appear."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "cl/paes/2027-r1/drill-math-01",
    "exam": "PAES",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 3 = 45",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 3 from both sides: 6x = 42.",
      "Divide both sides by 6: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "cl/paes/2027-r1/drill-math-03",
    "exam": "PAES",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $41. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "30.75",
      "40.75",
      "25.75",
      "41"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 25% of $41 = $10.25.",
      "Sale price = $41 − $10.25 = $30.75."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $30.75."
  },
  {
    "id": "cl/paes/2027-r1/drill-reasoning-02",
    "exam": "PAES",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 39 students, 16 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "16 of 39 students (41%)",
      "23 of 39 students chose mathematics.",
      "16 of 39 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 16; the fraction is 16/39, about 41%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "16 of 39 students (41%)"
  },
  {
    "id": "cl/paes/2027-r1/mock-01-math-01",
    "exam": "PAES",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 6 cm and width 9 cm. What is its area in cm²?",
    "options": [
      "54",
      "30",
      "15",
      "56"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "6 × 9 = 54."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 54 cm²."
  },
  {
    "id": "co/saber-11/2027-r1/drill-verbal-01",
    "exam": "Saber 11 (ICFES)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Saber 11 (ICFES), what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours.",
      "Digital museum tours widen access while remaining different from visiting in person."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "co/saber-11/2027-r1/drill-math-01",
    "exam": "Saber 11 (ICFES)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 1 = 16",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 1 from both sides: 5x = 15.",
      "Divide both sides by 5: x = 3."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 3."
  },
  {
    "id": "co/saber-11/2027-r1/drill-math-03",
    "exam": "Saber 11 (ICFES)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $119. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "105.2",
      "95.2",
      "90.2",
      "119"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 20% of $119 = $23.8.",
      "Sale price = $119 − $23.8 = $95.2."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $95.2."
  },
  {
    "id": "co/saber-11/2027-r1/drill-math-04",
    "exam": "Saber 11 (ICFES)",
    "subject": "Math",
    "difficulty": "Advanced",
    "timeTargetSec": 90,
    "stem": "$36 is shared in the ratio 1:3. How much is the smaller share?",
    "options": [
      "9",
      "13",
      "7",
      "18"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Total parts = 1 + 3 = 4.",
      "One part = $36 ÷ 4 = $9; the smaller share = 1 part(s) = $9."
    ],
    "distractorAnalysis": "Dividing the total by the number of people without using the ratio parts.",
    "keyTakeaway": "The smaller share is $9."
  },
  {
    "id": "co/saber-11/2027-r1/drill-reasoning-02",
    "exam": "Saber 11 (ICFES)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 42 students, 30 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "30 of 42 students (71%)",
      "12 of 42 students chose mathematics.",
      "30 of 42 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 30; the fraction is 30/42, about 71%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "30 of 42 students (71%)"
  },
  {
    "id": "co/saber-11/2027-r1/mock-01-math-01",
    "exam": "Saber 11 (ICFES)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 3 cm and width 5 cm. What is its area in cm²?",
    "options": [
      "15",
      "16",
      "8",
      "17"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "3 × 5 = 15."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 15 cm²."
  },
  {
    "id": "pe/admision/2027-r1/drill-verbal-01",
    "exam": "Examen de Admisión",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For Examen de Admisión, what is the main idea of the passage?",
    "options": [
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "pe/admision/2027-r1/drill-math-01",
    "exam": "Examen de Admisión",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 6 = 48",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 6 from both sides: 6x = 42.",
      "Divide both sides by 6: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "pe/admision/2027-r1/drill-math-03",
    "exam": "Examen de Admisión",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $115. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "96.25",
      "81.25",
      "86.25",
      "115"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 25% of $115 = $28.75.",
      "Sale price = $115 − $28.75 = $86.25."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $86.25."
  },
  {
    "id": "pe/admision/2027-r1/drill-reasoning-02",
    "exam": "Examen de Admisión",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 42 students, 29 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "29 of 42 students (69%)",
      "13 of 42 students chose mathematics.",
      "29 of 42 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 29; the fraction is 29/42, about 69%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "29 of 42 students (69%)"
  },
  {
    "id": "pe/admision/2027-r1/mock-01-math-01",
    "exam": "Examen de Admisión",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 12 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "24",
      "28",
      "14",
      "26"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "12 × 2 = 24."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 24 cm²."
  },
  {
    "id": "cr/ucr-admision/2027-r1/drill-verbal-01",
    "exam": "Examen de Admisión UCR",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For Examen de Admisión UCR, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "cr/ucr-admision/2027-r1/drill-math-03",
    "exam": "Examen de Admisión UCR",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $94. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "80.5",
      "65.5",
      "94",
      "70.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $94 = $23.5.",
      "Sale price = $94 − $23.5 = $70.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $70.5."
  },
  {
    "id": "cr/ucr-admision/2027-r1/drill-reasoning-02",
    "exam": "Examen de Admisión UCR",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 40 students, 15 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "15 of 40 students (38%)",
      "25 of 40 students chose mathematics.",
      "15 of 40 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 15; the fraction is 15/40, about 38%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "15 of 40 students (38%)"
  },
  {
    "id": "cr/ucr-admision/2027-r1/mock-01-math-01",
    "exam": "Examen de Admisión UCR",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 5 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "10",
      "14",
      "7",
      "12"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "5 × 2 = 10."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 10 cm²."
  },
  {
    "id": "cr/ucr-admision/2027-r1/mock-02-math-01",
    "exam": "Examen de Admisión UCR",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 3 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/6",
      "3/3",
      "6/3",
      "1/2"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 3 = 6; blue = 3, so probability = 3/6."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/6."
  },
  {
    "id": "do/prueba-nacional/2027-r1/drill-verbal-01",
    "exam": "Prueba Nacional",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For Prueba Nacional, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "do/prueba-nacional/2027-r1/drill-math-01",
    "exam": "Prueba Nacional",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 5 = 17",
    "options": [
      "7",
      "5",
      "6",
      "8"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 5 from both sides: 2x = 12.",
      "Divide both sides by 2: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "do/prueba-nacional/2027-r1/drill-math-03",
    "exam": "Prueba Nacional",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $176. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "142",
      "127",
      "176",
      "132"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $176 = $44.",
      "Sale price = $176 − $44 = $132."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $132."
  },
  {
    "id": "do/prueba-nacional/2027-r1/drill-reasoning-02",
    "exam": "Prueba Nacional",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 36 students, 28 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "28 of 36 students (78%)",
      "8 of 36 students chose mathematics.",
      "28 of 36 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 28; the fraction is 28/36, about 78%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "28 of 36 students (78%)"
  },
  {
    "id": "uy/ingreso-udelar/2027-r1/drill-verbal-01",
    "exam": "Ingreso a la UdelaR",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For Ingreso a la UdelaR, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources.",
      "Solar power needs storage or backup sources to supply electricity after dark."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "uy/ingreso-udelar/2027-r1/drill-math-01",
    "exam": "Ingreso a la UdelaR",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 7 = 55",
    "options": [
      "9",
      "7",
      "10",
      "8"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 7 from both sides: 6x = 48.",
      "Divide both sides by 6: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "uy/ingreso-udelar/2027-r1/drill-math-03",
    "exam": "Ingreso a la UdelaR",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $117. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "93.6",
      "103.6",
      "88.6",
      "117"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 20% of $117 = $23.4.",
      "Sale price = $117 − $23.4 = $93.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $93.6."
  },
  {
    "id": "uy/ingreso-udelar/2027-r1/drill-reasoning-02",
    "exam": "Ingreso a la UdelaR",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 41 students, 34 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "34 of 41 students (83%)",
      "7 of 41 students chose mathematics.",
      "34 of 41 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 34; the fraction is 34/41, about 83%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "34 of 41 students (83%)"
  },
  {
    "id": "uy/ingreso-udelar/2027-r1/mock-01-math-01",
    "exam": "Ingreso a la UdelaR",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 9 cm. What is its area in cm²?",
    "options": [
      "72",
      "34",
      "17",
      "74"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 9 = 72."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 72 cm²."
  },
  {
    "id": "ng/jamb/2027-r1/drill-verbal-01",
    "exam": "JAMB UTME",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For JAMB UTME, what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests.",
      "Urban trees provide long-term cooling, but require care before benefits appear."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "ng/jamb/2027-r1/drill-math-01",
    "exam": "JAMB UTME",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 1 = 46",
    "options": [
      "10",
      "8",
      "11",
      "9"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 1 from both sides: 5x = 45.",
      "Divide both sides by 5: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "ng/jamb/2027-r1/drill-math-03",
    "exam": "JAMB UTME",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $58. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "62.2",
      "52.2",
      "47.2",
      "58"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 10% of $58 = $5.8.",
      "Sale price = $58 − $5.8 = $52.2."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $52.2."
  },
  {
    "id": "ng/jamb/2027-r1/drill-reasoning-02",
    "exam": "JAMB UTME",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 59 students, 48 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "48 of 59 students (81%)",
      "11 of 59 students chose mathematics.",
      "48 of 59 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 48; the fraction is 48/59, about 81%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "48 of 59 students (81%)"
  },
  {
    "id": "ng/jamb/2027-r1/mock-02-math-01",
    "exam": "JAMB UTME",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 3 blue and 6 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "3/9",
      "6/9",
      "3/6",
      "9/3"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 3 + 6 = 9; blue = 3, so probability = 3/9."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 3/9."
  },
  {
    "id": "ke/kcse/2027-r1/drill-verbal-01",
    "exam": "KCSE / KUCCPS",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For KCSE / KUCCPS, what is the main idea of the passage?",
    "options": [
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "ke/kcse/2027-r1/drill-math-01",
    "exam": "KCSE / KUCCPS",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 6 = 54",
    "options": [
      "8",
      "9",
      "7",
      "10"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 6 from both sides: 6x = 48.",
      "Divide both sides by 6: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "ke/kcse/2027-r1/drill-math-03",
    "exam": "KCSE / KUCCPS",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $158. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "136.4",
      "121.4",
      "126.4",
      "158"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 20% of $158 = $31.6.",
      "Sale price = $158 − $31.6 = $126.4."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $126.4."
  },
  {
    "id": "ke/kcse/2027-r1/drill-reasoning-02",
    "exam": "KCSE / KUCCPS",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 20 students, 14 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "14 of 20 students (70%)",
      "6 of 20 students chose mathematics.",
      "14 of 20 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 14; the fraction is 14/20, about 70%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "14 of 20 students (70%)"
  },
  {
    "id": "za/nsc/2027-r1/drill-verbal-01",
    "exam": "National Senior Certificate (Matric)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For National Senior Certificate (Matric), what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "za/nsc/2027-r1/drill-math-03",
    "exam": "National Senior Certificate (Matric)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $148. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "121",
      "106",
      "148",
      "111"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $148 = $37.",
      "Sale price = $148 − $37 = $111."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $111."
  },
  {
    "id": "za/nsc/2027-r1/drill-reasoning-02",
    "exam": "National Senior Certificate (Matric)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 35 students, 12 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "12 of 35 students (34%)",
      "23 of 35 students chose mathematics.",
      "12 of 35 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 12; the fraction is 12/35, about 34%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "12 of 35 students (34%)"
  },
  {
    "id": "za/nsc/2027-r1/mock-02-math-01",
    "exam": "National Senior Certificate (Matric)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 5 blue and 2 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "5/7",
      "2/7",
      "5/2",
      "7/5"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 5 + 2 = 7; blue = 5, so probability = 5/7."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 5/7."
  },
  {
    "id": "gh/wassce/2027-r1/drill-verbal-01",
    "exam": "WASSCE",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For WASSCE, what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length.",
      "People need exactly eight hours of sleep."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "gh/wassce/2027-r1/drill-math-01",
    "exam": "WASSCE",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 2 = 37",
    "options": [
      "8",
      "6",
      "7",
      "9"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 2 from both sides: 5x = 35.",
      "Divide both sides by 5: x = 7."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 7."
  },
  {
    "id": "gh/wassce/2027-r1/drill-math-03",
    "exam": "WASSCE",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $109. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "64.5",
      "49.5",
      "109",
      "54.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 50% of $109 = $54.5.",
      "Sale price = $109 − $54.5 = $54.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $54.5."
  },
  {
    "id": "gh/wassce/2027-r1/drill-reasoning-02",
    "exam": "WASSCE",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 32 students, 24 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "24 of 32 students (75%)",
      "8 of 32 students chose mathematics.",
      "24 of 32 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 24; the fraction is 24/32, about 75%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "24 of 32 students (75%)"
  },
  {
    "id": "gh/wassce/2027-r1/mock-01-math-01",
    "exam": "WASSCE",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 4 cm and width 5 cm. What is its area in cm²?",
    "options": [
      "20",
      "18",
      "9",
      "22"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "4 × 5 = 20."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 20 cm²."
  },
  {
    "id": "et/euee/2027-r1/drill-verbal-01",
    "exam": "University Entrance Examination",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For University Entrance Examination, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere.",
      "Expanded library lending offers practical benefits but raises resource questions."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "et/euee/2027-r1/drill-math-03",
    "exam": "University Entrance Examination",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $168. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "151.2",
      "161.2",
      "146.2",
      "168"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 10% of $168 = $16.8.",
      "Sale price = $168 − $16.8 = $151.2."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $151.2."
  },
  {
    "id": "et/euee/2027-r1/drill-reasoning-02",
    "exam": "University Entrance Examination",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 53 students, 9 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "9 of 53 students (17%)",
      "44 of 53 students chose mathematics.",
      "9 of 53 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 9; the fraction is 9/53, about 17%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "9 of 53 students (17%)"
  },
  {
    "id": "et/euee/2027-r1/mock-02-math-01",
    "exam": "University Entrance Examination",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 5 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/9",
      "5/9",
      "4/5",
      "9/4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 5 = 9; blue = 4, so probability = 4/9."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/9."
  },
  {
    "id": "eg/thanaweya/2027-r1/drill-verbal-01",
    "exam": "Thanaweya Amma",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Solar panels produce no electricity at night, so grids that rely heavily on solar power must store daytime energy or use other sources after sunset. Storage technology is therefore a key part of the transition.",
    "stem": "Practice: For Thanaweya Amma, what is the main idea of the passage?",
    "options": [
      "Solar panels generate electricity best at night.",
      "Energy storage is unrelated to solar power.",
      "Grids should never use other energy sources.",
      "Solar power needs storage or backup sources to supply electricity after dark."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Solar power needs storage or backup sources to supply electricity after dark."
  },
  {
    "id": "eg/thanaweya/2027-r1/drill-math-01",
    "exam": "Thanaweya Amma",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 8 = 12",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 8 from both sides: 2x = 4.",
      "Divide both sides by 2: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "eg/thanaweya/2027-r1/drill-math-03",
    "exam": "Thanaweya Amma",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $138. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "120.4",
      "110.4",
      "105.4",
      "138"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 20% of $138 = $27.6.",
      "Sale price = $138 − $27.6 = $110.4."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $110.4."
  },
  {
    "id": "eg/thanaweya/2027-r1/drill-reasoning-02",
    "exam": "Thanaweya Amma",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 27 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "27 of 33 students (82%)",
      "6 of 33 students chose mathematics.",
      "27 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 27; the fraction is 27/33, about 82%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "27 of 33 students (82%)"
  },
  {
    "id": "eg/thanaweya/2027-r1/mock-01-math-01",
    "exam": "Thanaweya Amma",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 5 cm and width 5 cm. What is its area in cm²?",
    "options": [
      "25",
      "20",
      "10",
      "27"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "5 × 5 = 25."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 25 cm²."
  },
  {
    "id": "ma/bac-ma/2027-r1/drill-math-01",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 3x + 7 = 19",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 7 from both sides: 3x = 12.",
      "Divide both sides by 3: x = 4."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 4."
  },
  {
    "id": "ma/bac-ma/2027-r1/drill-math-03",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $142. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "81",
      "66",
      "71",
      "142"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 50% of $142 = $71.",
      "Sale price = $142 − $71 = $71."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $71."
  },
  {
    "id": "ma/bac-ma/2027-r1/drill-reasoning-02",
    "exam": "Baccalauréat",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 12 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "12 of 33 students (36%)",
      "21 of 33 students chose mathematics.",
      "12 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 12; the fraction is 12/33, about 36%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "12 of 33 students (36%)"
  },
  {
    "id": "ma/bac-ma/2027-r1/mock-02-math-01",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 4 blue and 3 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "4/7",
      "3/7",
      "4/3",
      "7/4"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 4 + 3 = 7; blue = 4, so probability = 4/7."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 4/7."
  },
  {
    "id": "tn/bac-tn/2027-r1/drill-verbal-01",
    "exam": "Baccalauréat Tunisien",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For Baccalauréat Tunisien, what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Digital tours are identical to visiting a museum.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "tn/bac-tn/2027-r1/drill-math-01",
    "exam": "Baccalauréat Tunisien",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 4x + 2 = 34",
    "options": [
      "9",
      "8",
      "7",
      "10"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 2 from both sides: 4x = 32.",
      "Divide both sides by 4: x = 8."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 8."
  },
  {
    "id": "tn/bac-tn/2027-r1/drill-math-03",
    "exam": "Baccalauréat Tunisien",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $50. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "47.5",
      "32.5",
      "50",
      "37.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $50 = $12.5.",
      "Sale price = $50 − $12.5 = $37.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $37.5."
  },
  {
    "id": "tn/bac-tn/2027-r1/drill-reasoning-02",
    "exam": "Baccalauréat Tunisien",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 36 students, 11 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "11 of 36 students (31%)",
      "25 of 36 students chose mathematics.",
      "11 of 36 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 11; the fraction is 11/36, about 31%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "11 of 36 students (31%)"
  },
  {
    "id": "tn/bac-tn/2027-r1/mock-01-math-01",
    "exam": "Baccalauréat Tunisien",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 8 cm and width 2 cm. What is its area in cm²?",
    "options": [
      "16",
      "20",
      "10",
      "18"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "8 × 2 = 16."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 16 cm²."
  },
  {
    "id": "dz/bac-dz/2027-r1/drill-math-03",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $98. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "83.5",
      "68.5",
      "98",
      "73.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 25% of $98 = $24.5.",
      "Sale price = $98 − $24.5 = $73.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $73.5."
  },
  {
    "id": "dz/bac-dz/2027-r1/drill-reasoning-02",
    "exam": "Baccalauréat",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 52 students, 5 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "5 of 52 students (10%)",
      "47 of 52 students chose mathematics.",
      "5 of 52 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 5; the fraction is 5/52, about 10%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "5 of 52 students (10%)"
  },
  {
    "id": "dz/bac-dz/2027-r1/mock-01-math-01",
    "exam": "Baccalauréat",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 5 cm and width 8 cm. What is its area in cm²?",
    "options": [
      "40",
      "26",
      "13",
      "42"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "5 × 8 = 40."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 40 cm²."
  },
  {
    "id": "sa/gat/2027-r1/drill-verbal-01",
    "exam": "Qudurat / Tahsili (GAT)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For Qudurat / Tahsili (GAT), what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "sa/gat/2027-r1/drill-math-01",
    "exam": "Qudurat / Tahsili (GAT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 6 = 51",
    "options": [
      "10",
      "8",
      "11",
      "9"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 6 from both sides: 5x = 45.",
      "Divide both sides by 5: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "sa/gat/2027-r1/drill-reasoning-02",
    "exam": "Qudurat / Tahsili (GAT)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 49 students, 37 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "37 of 49 students (76%)",
      "12 of 49 students chose mathematics.",
      "37 of 49 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 37; the fraction is 37/49, about 76%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "37 of 49 students (76%)"
  },
  {
    "id": "sa/gat/2027-r1/mock-01-math-01",
    "exam": "Qudurat / Tahsili (GAT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 11 cm and width 9 cm. What is its area in cm²?",
    "options": [
      "99",
      "40",
      "20",
      "101"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "11 × 9 = 99."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 99 cm²."
  },
  {
    "id": "ae/emsat/2027-r1/drill-verbal-01",
    "exam": "EmSAT / University Entrance",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For EmSAT / University Entrance, what is the main idea of the passage?",
    "options": [
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere.",
      "Expanded library lending offers practical benefits but raises resource questions."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "ae/emsat/2027-r1/drill-math-01",
    "exam": "EmSAT / University Entrance",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 2 = 12",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 2 from both sides: 5x = 10.",
      "Divide both sides by 5: x = 2."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 2."
  },
  {
    "id": "ae/emsat/2027-r1/drill-math-03",
    "exam": "EmSAT / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $66. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "59.5",
      "49.5",
      "44.5",
      "66"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 25% of $66 = $16.5.",
      "Sale price = $66 − $16.5 = $49.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $49.5."
  },
  {
    "id": "ae/emsat/2027-r1/drill-reasoning-02",
    "exam": "EmSAT / University Entrance",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 33 students, 9 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "9 of 33 students (27%)",
      "24 of 33 students chose mathematics.",
      "9 of 33 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 9; the fraction is 9/33, about 27%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "9 of 33 students (27%)"
  },
  {
    "id": "ae/emsat/2027-r1/mock-02-math-01",
    "exam": "EmSAT / University Entrance",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A bag has 8 blue and 7 red marbles. If one marble is drawn at random, what is the probability it is blue?",
    "options": [
      "8/15",
      "7/15",
      "8/7",
      "15/8"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Probability = favourable outcomes ÷ total outcomes.",
      "Total = 8 + 7 = 15; blue = 8, so probability = 8/15."
    ],
    "distractorAnalysis": "Putting the total over the favourable count.",
    "keyTakeaway": "The probability is 8/15."
  },
  {
    "id": "ir/konkur/2027-r1/drill-verbal-01",
    "exam": "Konkur (کنکور)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Urban trees cool streets by shading pavement and releasing water vapour. Yet a newly planted tree needs years of watering and pruning before those benefits arrive.",
    "stem": "Practice: For Konkur (کنکور), what is the main idea of the passage?",
    "options": [
      "Planting trees is pointless in hot cities.",
      "Urban trees provide long-term cooling, but require care before benefits appear.",
      "Pavement always lowers the air temperature.",
      "Watering trees is the only cost of urban forests."
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Urban trees provide long-term cooling, but require care before benefits appear."
  },
  {
    "id": "ir/konkur/2027-r1/drill-math-01",
    "exam": "Konkur (کنکور)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 8 = 62",
    "options": [
      "10",
      "9",
      "8",
      "11"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "Subtract 8 from both sides: 6x = 54.",
      "Divide both sides by 6: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "ir/konkur/2027-r1/drill-math-03",
    "exam": "Konkur (کنکور)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $153. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "132.4",
      "117.4",
      "153",
      "122.4"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 20% of $153 = $30.6.",
      "Sale price = $153 − $30.6 = $122.4."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $122.4."
  },
  {
    "id": "ir/konkur/2027-r1/drill-reasoning-02",
    "exam": "Konkur (کنکور)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 48 students, 16 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "16 of 48 students (33%)",
      "32 of 48 students chose mathematics.",
      "16 of 48 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 16; the fraction is 16/48, about 33%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "16 of 48 students (33%)"
  },
  {
    "id": "kz/unt/2027-r1/drill-verbal-01",
    "exam": "ҰБТ (UNT)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Some museums now offer digital tours of their galleries. The tours reach visitors who cannot travel easily, although they do not replace the experience of standing in front of an artwork.",
    "stem": "Practice: For ҰБТ (UNT), what is the main idea of the passage?",
    "options": [
      "Museums should stop holding physical exhibitions.",
      "Digital tours are identical to visiting a museum.",
      "Digital museum tours widen access while remaining different from visiting in person.",
      "Only students use digital museum tours."
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Digital museum tours widen access while remaining different from visiting in person."
  },
  {
    "id": "kz/unt/2027-r1/drill-math-01",
    "exam": "ҰБТ (UNT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 4 = 49",
    "options": [
      "10",
      "8",
      "9",
      "11"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "Subtract 4 from both sides: 5x = 45.",
      "Divide both sides by 5: x = 9."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 9."
  },
  {
    "id": "kz/unt/2027-r1/drill-math-03",
    "exam": "ҰБТ (UNT)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $131. It is discounted by 50%. What is the sale price in dollars?",
    "options": [
      "75.5",
      "60.5",
      "131",
      "65.5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The discount is 50% of $131 = $65.5.",
      "Sale price = $131 − $65.5 = $65.5."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $65.5."
  },
  {
    "id": "kz/unt/2027-r1/drill-reasoning-02",
    "exam": "ҰБТ (UNT)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 26 students, 11 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "11 of 26 students (42%)",
      "15 of 26 students chose mathematics.",
      "11 of 26 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 11; the fraction is 11/26, about 42%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "11 of 26 students (42%)"
  },
  {
    "id": "kz/unt/2027-r1/mock-01-math-01",
    "exam": "ҰБТ (UNT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "A rectangle has length 10 cm and width 3 cm. What is its area in cm²?",
    "options": [
      "30",
      "26",
      "13",
      "32"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Area of a rectangle = length × width.",
      "10 × 3 = 30."
    ],
    "distractorAnalysis": "Using the perimeter formula instead of length × width.",
    "keyTakeaway": "The area is 30 cm²."
  },
  {
    "id": "uz/dtm/2027-r1/drill-verbal-01",
    "exam": "DTM University Entrance Test",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Working from home can cut commuting emissions. It can also raise household electricity use when many people heat or cool their homes during the day, so the net effect depends on local conditions.",
    "stem": "Practice: For DTM University Entrance Test, what is the main idea of the passage?",
    "options": [
      "Remote work always reduces total emissions.",
      "Commuting has no environmental cost.",
      "Office buildings never use electricity.",
      "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Remote work may reduce commuting emissions, but its net environmental effect depends on home energy use."
  },
  {
    "id": "uz/dtm/2027-r1/drill-math-01",
    "exam": "DTM University Entrance Test",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 5x + 9 = 34",
    "options": [
      "6",
      "4",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 9 from both sides: 5x = 25.",
      "Divide both sides by 5: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "uz/dtm/2027-r1/drill-math-03",
    "exam": "DTM University Entrance Test",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $120. It is discounted by 25%. What is the sale price in dollars?",
    "options": [
      "90",
      "100",
      "85",
      "120"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The discount is 25% of $120 = $30.",
      "Sale price = $120 − $30 = $90."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $90."
  },
  {
    "id": "mn/eesh/2027-r1/drill-verbal-01",
    "exam": "ЭЕШ (University Entrance Exam)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Studies suggest that sleeping and waking at regular times supports memory more than simply logging many hours of irregular sleep. The regularity of the schedule appears to matter as well as its length.",
    "stem": "Practice: For ЭЕШ (University Entrance Exam), what is the main idea of the passage?",
    "options": [
      "Sleep length never affects memory.",
      "Irregular sleep is better for memory than regular sleep.",
      "People need exactly eight hours of sleep.",
      "Consistent sleep timing may support memory in addition to total sleep length."
    ],
    "correctIndex": 3,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Consistent sleep timing may support memory in addition to total sleep length."
  },
  {
    "id": "mn/eesh/2027-r1/drill-math-01",
    "exam": "ЭЕШ (University Entrance Exam)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 2x + 9 = 21",
    "options": [
      "7",
      "5",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "stepByStep": [
      "Subtract 9 from both sides: 2x = 12.",
      "Divide both sides by 2: x = 6."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 6."
  },
  {
    "id": "mn/eesh/2027-r1/drill-math-03",
    "exam": "ЭЕШ (University Entrance Exam)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $92. It is discounted by 20%. What is the sale price in dollars?",
    "options": [
      "83.6",
      "73.6",
      "68.6",
      "92"
    ],
    "correctIndex": 1,
    "stepByStep": [
      "The discount is 20% of $92 = $18.4.",
      "Sale price = $92 − $18.4 = $73.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $73.6."
  },
  {
    "id": "mn/eesh/2027-r1/drill-reasoning-02",
    "exam": "ЭЕШ (University Entrance Exam)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 50 students, 44 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "44 of 50 students (88%)",
      "6 of 50 students chose mathematics.",
      "44 of 50 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 44; the fraction is 44/50, about 88%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "44 of 50 students (88%)"
  },
  {
    "id": "kg/ort/2027-r1/drill-verbal-01",
    "exam": "ОРТ (ORT)",
    "subject": "Reading",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "passage": "Public libraries increasingly lend tools, seeds, and kitchen equipment as well as books. Supporters say these collections let residents try expensive items before buying them; critics ask whether libraries have the space and staff to maintain them.",
    "stem": "Practice: For ОРТ (ORT), what is the main idea of the passage?",
    "options": [
      "Expanded library lending offers practical benefits but raises resource questions.",
      "Libraries should stop lending books.",
      "Every library has enough staff for tool lending.",
      "Seeds are more popular than books everywhere."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The correct option states the central claim, not a supporting detail.",
      "Reject options that go beyond the text or contradict it."
    ],
    "distractorAnalysis": "Choosing a true detail that does not cover the whole passage.",
    "keyTakeaway": "Expanded library lending offers practical benefits but raises resource questions."
  },
  {
    "id": "kg/ort/2027-r1/drill-math-01",
    "exam": "ОРТ (ORT)",
    "subject": "Math",
    "difficulty": "Foundation",
    "timeTargetSec": 45,
    "stem": "Practice: Solve for x: 6x + 4 = 34",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "correctIndex": 0,
    "stepByStep": [
      "Subtract 4 from both sides: 6x = 30.",
      "Divide both sides by 6: x = 5."
    ],
    "distractorAnalysis": "Adding instead of subtracting the constant when moving it across the equals sign.",
    "keyTakeaway": "x = 5."
  },
  {
    "id": "kg/ort/2027-r1/drill-math-03",
    "exam": "ОРТ (ORT)",
    "subject": "Math",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "A jacket costs $104. It is discounted by 10%. What is the sale price in dollars?",
    "options": [
      "103.6",
      "88.6",
      "93.6",
      "104"
    ],
    "correctIndex": 2,
    "stepByStep": [
      "The discount is 10% of $104 = $10.4.",
      "Sale price = $104 − $10.4 = $93.6."
    ],
    "distractorAnalysis": "Taking the discount amount as the final price.",
    "keyTakeaway": "The sale price is $93.6."
  },
  {
    "id": "kg/ort/2027-r1/drill-reasoning-02",
    "exam": "ОРТ (ORT)",
    "subject": "Logic",
    "difficulty": "Standard",
    "timeTargetSec": 60,
    "stem": "In a class of 52 students, 34 chose mathematics as their favourite subject. Which statement best describes the data?",
    "options": [
      "34 of 52 students (65%)",
      "18 of 52 students chose mathematics.",
      "34 of 52 students chose science.",
      "More than half chose mathematics."
    ],
    "correctIndex": 0,
    "stepByStep": [
      "The count is 34; the fraction is 34/52, about 65%.",
      "Percentage describes a share, not a raw count of students."
    ],
    "distractorAnalysis": "Treating the percentage as the number of students.",
    "keyTakeaway": "34 of 52 students (65%)"
  }
];
