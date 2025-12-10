export const CURRICULUM = [
  {
    "id": "algebra-functions",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Functions, Quadratics & Algebraic Transformation",
    "level": "Foundation → Advanced",
    "readTime": "18 min",
    "exams": [
      "SAT",
      "UTBK",
      "JEE",
      "Gaokao",
      "IB",
      "EJU"
    ],
    "summary": "Master domain/range constraints, vertex vs factored forms, Vieta's formulas, and function composition—the single highest-frequency cluster across worldwide university exams.",
    "mentalModel": "Stop seeing equations as symbols to blindly push around. Every algebraic expression is a visual machine: changing f(x) to a·f(b(x - h)) + k simply shifts, stretches, or mirrors a graph. Similarly, Vieta's formulas let you read the sum and product of roots directly from coefficients without ever computing ugly square roots.",
    "howToSteps": [
      {
        "title": "Choose the Right Form Before Computing",
        "body": "Use Standard Form (ax² + bx + c) for y-intercept and discriminant; Vertex Form a(x - h)² + k for max/min and symmetry; Factored Form a(x - r₁)(x - r₂) when roots or x-intercepts are given."
      },
      {
        "title": "Deploy the Discriminant for Solution-Count Questions",
        "body": "Whenever an exam asks 'for what value of k does the system have exactly one real solution?', equate the two equations, move everything to one side, and set Δ = b² - 4ac = 0."
      },
      {
        "title": "Bypass Root-Finding with Vieta's Shortcuts",
        "body": "If asked for r₁² + r₂² or 1/r₁ + 1/r₂, rewrite them using r₁ + r₂ = -b/a and r₁·r₂ = c/a. Never waste 3 minutes plugging into the quadratic formula."
      },
      {
        "title": "Check Extraneous Roots & Domain Traps",
        "body": "Whenever you square both sides, clear denominators, or take logarithms, ALWAYS test final answers back into the original equation (denominators ≠ 0, even radicals ≥ 0, log arguments > 0)."
      }
    ],
    "formulas": [
      {
        "name": "Discriminant",
        "expr": "Δ = b² - 4ac",
        "note": "Δ > 0 (2 real), Δ = 0 (1 tangent), Δ < 0 (complex)"
      },
      {
        "name": "Vieta's Sum & Product",
        "expr": "r₁ + r₂ = -b/a,  r₁·r₂ = c/a",
        "note": "Works for any quadratic ax² + bx + c = 0"
      },
      {
        "name": "Sum of Squares Identity",
        "expr": "r₁² + r₂² = (r₁ + r₂)² - 2r₁r₂",
        "note": "Classic SAT/UTBK/JEE speed shortcut"
      },
      {
        "name": "Vertex Axis of Symmetry",
        "expr": "x_v = -b / (2a) = (r₁ + r₂) / 2",
        "note": "Symmetry midpoint between any two equal-height points"
      }
    ],
    "workedExample": {
      "problem": "The quadratic equation 2x² - 10x + k = 0 has two real roots α and β such that α² + β² = 19. Find the value of k.",
      "steps": [
        "Identify coefficients: a = 2, b = -10, c = k.",
        "Apply Vieta's formulas: α + β = -(-10)/2 = 5, and α·β = k/2.",
        "Rewrite the target expression: α² + β² = (α + β)² - 2αβ.",
        "Substitute known values: 19 = 5² - 2(k/2) → 19 = 25 - k → k = 6.",
        "Sanity check reality of roots: Δ = (-10)² - 4(2)(6) = 100 - 48 = 52 > 0. Valid!"
      ],
      "trap": "Students often forget to divide by a = 2 in Vieta's formulas (writing α + β = 10 instead of 5) or skip checking Δ ≥ 0.",
      "answer": "k = 6"
    },
    "proTips": [
      "If a parabola passes through (-1, 7) and (5, 7), its vertex x-coordinate is immediately (-1 + 5)/2 = 2.",
      "For f(g(x)) questions, work strictly inside-out: evaluate g(x) first, then feed that number into f.",
      "Plug in simple test numbers (x = 0, 1, -1) to instantly eliminate wrong equivalent-expression choices on timed MCQs."
    ],
    "quickCheck": {
      "question": "For what value of c does the parabola y = x² - 8x + c touch the x-axis at exactly one point?",
      "options": [
        "8",
        "12",
        "16",
        "64"
      ],
      "correctIndex": 2,
      "explanation": "Exactly one x-intercept means Δ = 0 → (-8)² - 4(1)(c) = 0 → 64 = 4c → c = 16. Equivalently, (x - 4)² = x² - 8x + 16."
    }
  },
  {
    "id": "calculus-intuition",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Calculus Intuition: Limits, Derivatives & Optimization",
    "level": "Intermediate → Olympiad",
    "readTime": "22 min",
    "exams": [
      "JEE",
      "Gaokao",
      "A-Level",
      "IB HL",
      "Suneung",
      "EJU"
    ],
    "summary": "Understand calculus as instantaneous rate of change and accumulated area. Learn how to tackle tricky limits, chain-rule differentiation, curve sketching, and constrained optimization.",
    "mentalModel": "A derivative f'(x) is simply a microscope zoomed infinitely close to a curve until it looks like a straight line—its slope is f'(x). An integral ∫f(x)dx is the exact reverse: stacking infinitely thin rectangles to measure total accumulated change. The Fundamental Theorem of Calculus links both worlds.",
    "howToSteps": [
      {
        "title": "Diagnose Limits Before Using L'Hôpital's Rule",
        "body": "Always plug in x → a first. Only if you get an indeterminate form (0/0 or ∞/∞) should you factor, rationalize, apply standard trig limits (sin x / x → 1), or differentiate numerator and denominator."
      },
      {
        "title": "Peel Composite Derivatives Outside-In (Chain Rule)",
        "body": "For f(g(h(x))), differentiate the outer shell keeping inside untouched, multiply by the derivative of the next layer, and repeat until you reach x."
      },
      {
        "title": "Execute the 4-Step Optimization Protocol",
        "body": "(1) Write the Objective function to max/min. (2) Use the Constraint equation to eliminate extra variables. (3) Solve f'(x) = 0 for critical points. (4) Verify max/min via f''(x) or sign chart—and check endpoints!"
      },
      {
        "title": "Exploit Symmetry in Definite Integrals",
        "body": "Before integrating over [-a, a], check parity! If f(-x) = -f(x) (odd function), ∫₋ₐᵃ f(x)dx = 0 immediately. If even, double ∫₀ᵃ f(x)dx."
      }
    ],
    "formulas": [
      {
        "name": "Product & Quotient Rules",
        "expr": "(uv)' = u'v + uv'  |  (u/v)' = (u'v - uv')/v²",
        "note": "Keep order strict in quotient rule"
      },
      {
        "name": "Standard Limit Anchor",
        "expr": "lim(x→0) (sin x)/x = 1,  (eˣ - 1)/x = 1",
        "note": "Requires x in radians!"
      },
      {
        "name": "Integration by Parts",
        "expr": "∫ u dv = uv - ∫ v du",
        "note": "Choose u via LIATE: Log, Inverse, Alg, Trig, Exp"
      },
      {
        "name": "King's Property (JEE/Gaokao)",
        "expr": "∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b - x)dx",
        "note": "Adds I + I to cancel nasty denominators"
      }
    ],
    "workedExample": {
      "problem": "Evaluate the definite integral I = ∫₀^(π/2) [sin³(x) / (sin³(x) + cos³(x))] dx.",
      "steps": [
        "Notice the symmetric bounds [0, π/2] and the complementary trig pair sin(x) and cos(x).",
        "Apply King's Property replacing x with (π/2 - x): since sin(π/2 - x) = cos(x) and cos(π/2 - x) = sin(x), we get I = ∫₀^(π/2) [cos³(x) / (cos³(x) + sin³(x))] dx.",
        "Add the original integral and the transformed integral: 2I = ∫₀^(π/2) [(sin³x + cos³x) / (sin³x + cos³x)] dx = ∫₀^(π/2) 1 dx.",
        "Evaluate the trivial integral: 2I = π/2 → I = π/4."
      ],
      "trap": "Attempting u-substitution or partial fractions here leads to an intractable mess—always test King's Property on symmetric trig bounds.",
      "answer": "π / 4"
    },
    "proTips": [
      "Whenever a derivative problem involves products/powers of 3+ functions like xˣ, take ln(y) first (Logarithmic Differentiation).",
      "In curve sketching, f'(x) > 0 means rising; f''(x) > 0 means concave up (holds water like a cup).",
      "Never forget radians! d/dx(sin x) = cos x is ONLY true in radians, not degrees."
    ],
    "quickCheck": {
      "question": "What is the value of ∫₋₃³ (x⁵·cos(x) + 4x³) dx?",
      "options": [
        "0",
        "162",
        "324",
        "Cannot be computed without parts"
      ],
      "correctIndex": 0,
      "explanation": "Both x⁵·cos(x) (odd × even = odd) and 4x³ (odd) are odd functions integrated over the symmetric interval [-3, 3], so the integral equals 0 instantly."
    }
  },
  {
    "id": "probability-combinatorics",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Counting, Probability & Conditional Bayes Thinking",
    "level": "Intermediate → Advanced",
    "readTime": "16 min",
    "exams": [
      "SAT",
      "UTBK",
      "JEE",
      "Suneung",
      "IB",
      "TestAS"
    ],
    "summary": "Eliminate guesswork in counting and probability. Learn when order matters, complementary counting ('at least one'), and intuitive Bayes tables.",
    "mentalModel": "Combinatorics is about building a decision tree without double-counting. Whenever a problem contains the words 'at least one' or 'no two adjacent', pause—counting the opposite (total minus forbidden cases) is usually 5× faster and far less error-prone.",
    "howToSteps": [
      {
        "title": "Decide Order vs. Group First",
        "body": "Ask: 'If I swap Alice and Bob, is it a different outcome?' If YES → Permutation (P(n,r) or slots). If NO → Combination (C(n,r))."
      },
      {
        "title": "Use Complementary Counting for 'At Least One'",
        "body": "Compute P(at least one) = 1 - P(none). For example, probability of getting at least one 6 in 3 dice rolls is 1 - (5/6)³ = 91/216."
      },
      {
        "title": "Build a 2×2 Contingency Table for Conditional Probability",
        "body": "For medical test or defect rate problems (Bayes' Theorem), assume a concrete sample of 1,000 or 10,000 people and fill in the 4 cells. Read P(A|B) directly by restricting the denominator to row/column B."
      },
      {
        "title": "Handle 'Always Together' vs 'Never Together' with Glue & Gaps",
        "body": "Always together: glue the items into 1 super-block, arrange blocks, then multiply by internal arrangements. Never together: place all other items first, then drop restricted items into the gaps."
      }
    ],
    "formulas": [
      {
        "name": "Combinations",
        "expr": "C(n, r) = n! / [r!(n - r)!]",
        "note": "Order does NOT matter (committees, hands)"
      },
      {
        "name": "Conditional Probability",
        "expr": "P(A | B) = P(A ∩ B) / P(B)",
        "note": "Given B occurred, B becomes the new universe"
      },
      {
        "name": "Stars and Bars",
        "expr": "C(n + k - 1, k - 1)",
        "note": "Non-negative integer solutions to x₁ + ... + xₖ = n"
      },
      {
        "name": "Expected Value",
        "expr": "E[X] = Σ xᵢ · P(xᵢ)",
        "note": "Long-run weighted average outcome"
      }
    ],
    "workedExample": {
      "problem": "In a group of 5 engineers and 3 designers, a 4-person launch team must include at least 1 designer. How many distinct teams can be formed?",
      "steps": [
        "Total people = 8. Total unrestricted 4-person teams = C(8, 4) = (8×7×6×5)/(4×3×2×1) = 70.",
        "Instead of summing 1 designer + 2 designers + 3 designers, count the forbidden case: 0 designers (all 4 from 5 engineers).",
        "Forbidden teams = C(5, 4) = 5.",
        "Subtract: Valid teams = 70 - 5 = 65."
      ],
      "trap": "Avoid 'pick 1 designer C(3,1) then pick 3 from remaining 7 C(7,3) = 105'—that severely double-counts teams with 2 or 3 designers!",
      "answer": "65 teams"
    },
    "proTips": [
      "Double-counting trap alert: NEVER pick a 'guaranteed representative' first and then choose freely from the remaining pool.",
      "Independent events satisfy P(A ∩ B) = P(A)·P(B); mutually exclusive events have P(A ∩ B) = 0. Don't confuse the two!",
      "In circular seating of n distinct people, fix one person as anchor → (n - 1)! arrangements."
    ],
    "quickCheck": {
      "question": "A fair coin is flipped 4 times. What is the probability of getting at least one Heads?",
      "options": [
        "1/4",
        "3/4",
        "15/16",
        "7/8"
      ],
      "correctIndex": 2,
      "explanation": "Total outcomes = 2⁴ = 16. Only 1 outcome has zero Heads (TTTT). Thus P(at least one H) = 1 - 1/16 = 15/16."
    }
  },
  {
    "id": "formal-logic",
    "track": "utbk",
    "pillar": "Reasoning & Critical Thinking",
    "title": "Formal Logic, Syllogisms & Deductive Reasoning",
    "level": "Foundation → Advanced",
    "readTime": "15 min",
    "exams": [
      "UTBK",
      "UCAT",
      "LNAT",
      "TestAS",
      "Suneung"
    ],
    "summary": "Turn tricky verbal logic puzzles into airtight symbolic proofs. Master contrapositives, quantifiers ('some' vs 'all'), necessary vs sufficient conditions, and fallacy detection.",
    "mentalModel": "Natural language hides traps. When an exam gives a logic statement like 'Only citizens with a permit may enter', translate it instantly into an arrow: Enter → Permit. Once in arrow form, only TWO deductions are universally valid: chaining arrows (A → B → C) and flipping + negating both sides (the Contrapositive: ~B → ~A).",
    "howToSteps": [
      {
        "title": "Translate Trigger Words into Implication Arrows (→)",
        "body": "'If A then B', 'All A are B', 'Every A is B' → A → B. Watch out for 'Only if': 'A only if B' means A → B (B is necessary). 'Unless' means 'If NOT': 'A unless B' → ~B → A."
      },
      {
        "title": "Generate the Contrapositive Immediately",
        "body": "From P → Q, you ALWAYS get ~Q → ~P. You NEVER get Q → P (Converse Error) or ~P → ~Q (Inverse Error)."
      },
      {
        "title": "Apply De Morgan's Laws to Negations",
        "body": "Negating 'A AND B' gives '~A OR ~B'. Negating 'All students passed' is NOT 'No student passed'—it is 'At least one student did NOT pass'."
      },
      {
        "title": "Draw Minimal Euler Circles for Quantifiers",
        "body": "For 'All A are B' and 'Some B are C', draw A inside B, then notice C could overlap B WITHOUT touching A. If you can draw a valid counterexample diagram, the conclusion is NOT guaranteed."
      }
    ],
    "formulas": [
      {
        "name": "Contrapositive (Valid)",
        "expr": "(P → Q)  ≡  (~Q → ~P)",
        "note": "Reverse AND negate both sides"
      },
      {
        "name": "Modus Ponens & Tollens",
        "expr": "P → Q, P ⊢ Q  |  P → Q, ~Q ⊢ ~P",
        "note": "The two golden engines of deduction"
      },
      {
        "name": "De Morgan's Laws",
        "expr": "~(P ∧ Q) ≡ ~P ∨ ~Q  |  ~(P ∨ Q) ≡ ~P ∧ ~Q",
        "note": "Flip AND ↔ OR when distributing negation"
      },
      {
        "name": "Quantifier Negation",
        "expr": "~(All X are Y) ≡ Some X are NOT Y",
        "note": "Crucial for UTBK-SNBT & UCAT Decision Making"
      }
    ],
    "workedExample": {
      "problem": "Premises: (1) If the server overheats, the cooling fan activates. (2) If the backup battery fails, the cooling fan does NOT activate. (3) The backup battery failed. What MUST be true?",
      "steps": [
        "Symbolize Premise 1: Overheat (O) → Fan (F). Contrapositive: ~F → ~O.",
        "Symbolize Premise 2: BatteryFail (B) → ~F.",
        "Chain Premise 2 with the contrapositive of Premise 1: B → ~F → ~O.",
        "Given Premise 3 (B is true), Modus Ponens yields ~F and therefore ~O: The server did NOT overheat."
      ],
      "trap": "Watch for options saying 'If the server did not overheat, the battery failed'—that illegally reverses the arrow.",
      "answer": "The cooling fan did not activate, and the server did not overheat."
    },
    "proTips": [
      "In logic questions, 'Some' strictly means 'at least one (and possibly all)'—never assume 'some' implies 'some not'.",
      "Correlation ≠ Causation: on Weakening/Strengthening questions, look for a third confounding variable or reverse causality.",
      "Never bring outside real-world knowledge into pure deductive syllogisms—judge strictly from the stated premises."
    ],
    "quickCheck": {
      "question": "Premise: 'All scholarships require an essay, and no essay is graded without a rubric.' Which conclusion MUST be true?",
      "options": [
        "Every graded rubric belongs to a scholarship",
        "No scholarship is graded without a rubric",
        "If an essay has a rubric, it wins a scholarship",
        "Some scholarships do not require an essay"
      ],
      "correctIndex": 1,
      "explanation": "Scholarship → Essay → Requires Rubric. Chaining both premises guarantees that every scholarship requires a rubric (none is graded without one)."
    }
  },
  {
    "id": "critical-reading",
    "track": "utbk",
    "pillar": "Reasoning & Critical Thinking",
    "title": "Critical Reading & Evidence-Based Inference",
    "level": "Foundation → Advanced",
    "readTime": "16 min",
    "exams": [
      "SAT",
      "UTBK",
      "IELTS",
      "TOEFL",
      "Suneung",
      "LNAT"
    ],
    "summary": "Read academic passages like an editor, not a memorizer. Spot thesis shifts, decode author attitude, and ruthlessly eliminate extreme or out-of-scope distractors.",
    "mentalModel": "Exam passages aren't meant to be memorized word-for-word—they are architectural blueprints. 80% of answers live right next to structural pivot words ('However', 'Yet', 'In contrast', 'Notably', 'Crucially') where the author distinguishes their own claim from older views.",
    "howToSteps": [
      {
        "title": "Read the Question Stem First (Targeted Scanning)",
        "body": "Know whether you are hunting for Main Idea, Function of a Sentence, Vocabulary in Context, or Logical Inference before reading a single word of the passage."
      },
      {
        "title": "Track the 'Old View vs. New View' Pivot",
        "body": "Academic excerpts frequently open with 'Scientists long assumed X...' and then pivot with 'However, recent isotopic data reveals Y.' The author's main thesis is almost always Y."
      },
      {
        "title": "Predict Your Own Answer Before Looking at Choices",
        "body": "Form a rough 5-word answer in your head first. Reading options cold lets clever test-writers seduce you with familiar passage words arranged into a false relationship."
      },
      {
        "title": "Run the 4-Distractor Elimination Filter",
        "body": "Eliminate choices that are: (1) Too Extreme ('always', 'proves conclusively', 'solely'), (2) Reversed Cause/Effect, (3) Half-Right/Half-Wrong, or (4) True in real life but unsupported by the text."
      }
    ],
    "formulas": [
      {
        "name": "Pivot Signal Radar",
        "expr": "However / Yet / Albeit / Rather → Author's True Claim",
        "note": "Pause and read carefully right after contrast words"
      },
      {
        "name": "Vocab-in-Context Test",
        "expr": "Blank out word → Predict tone → Plug back in",
        "note": "Ignore rare dictionary definitions that break sentence logic"
      },
      {
        "name": "True vs False vs Not Given",
        "expr": "TRUE = Paraphrased | FALSE = Contradicted | NG = Missing",
        "note": "Never infer unstated comparisons in IELTS"
      },
      {
        "name": "Function Question Frame",
        "expr": "Ask: WHY did the author place this sentence HERE?",
        "note": "Focus on relationship to surrounding sentences, not raw content"
      }
    ],
    "workedExample": {
      "problem": "Passage: 'Urban planners once treated tree canopies merely as aesthetic luxuries. Yet thermal-imaging audits across 14 cities now demonstrate that neighborhoods with 30% canopy coverage experience summer peak temperatures up to 4.2°C lower, cutting emergency heat-stroke admissions sharply.' Question: What is the primary function of the first sentence?",
      "steps": [
        "Locate the structural pivot: Sentence 1 ('once treated... merely as aesthetic luxuries') → Pivot ('Yet') → Sentence 2 (measurable public-health impact).",
        "Predict function: It sets up an outdated, narrow view so the author can overturn it with modern evidence.",
        "Eliminate traps: It is NOT the author's own opinion, nor a critique of thermal imaging."
      ],
      "trap": "Don't pick an answer stating 'The author argues trees are primarily decorative'—that mistakes the foil/old view for the thesis.",
      "answer": "To introduce a previously held assumption that subsequent empirical evidence challenges."
    },
    "proTips": [
      "In Digital SAT & UTBK, correct inference answers are boringly modest—they use calibrated language like 'suggests', 'may indicate', or 'partially explains'.",
      "For 'Which finding would most directly weaken the claim?', identify the exact causal link in the claim and pick the choice that breaks that specific bridge.",
      "If two choices say almost the exact same thing, both are usually wrong—hunt for the subtle qualifier separating them."
    ],
    "quickCheck": {
      "question": "A study states: 'Students who handwrite notes scored 12% higher on conceptual recall than laptop users.' Which word makes an answer choice MOST LIKELY to be an invalid overstatement?",
      "options": [
        "Suggests",
        "Correlates with",
        "Proves laptops permanently harm",
        "Indicates an advantage in"
      ],
      "correctIndex": 2,
      "explanation": "'Proves ... permanently harm' is an extreme, unsupported leap far beyond a single 12% conceptual recall study."
    }
  },
  {
    "id": "data-interpretation",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Data Interpretation, Charts & Quantitative Comparison",
    "level": "Foundation → Intermediate",
    "readTime": "14 min",
    "exams": [
      "SAT",
      "UTBK",
      "UCAT",
      "ACT",
      "TestAS",
      "IELTS"
    ],
    "summary": "Extract accurate conclusions from dense tables, dual-axis graphs, and statistical distributions at high speed—without falling for unit or base-rate illusions.",
    "mentalModel": "Graphs lie to hurried readers through axes, not bars. Before reading a single data point, spend 5 seconds scanning the Title, X-axis, Y-axis, Units (thousands vs millions, % vs raw count), and Legend. That 5-second ritual prevents 90% of careless data errors.",
    "howToSteps": [
      {
        "title": "Execute the T-A-U-L Scan (5 Seconds)",
        "body": "Read Title → Axes (check if Y-axis starts at 0!) → Units (%, ×10³, per capita) → Legend before looking at the question."
      },
      {
        "title": "Distinguish Percentage Points vs. Percent Change",
        "body": "Moving from 20% to 25% is a +5 percentage-point increase, but a +25% relative increase [(25-20)/20]. Exams weaponize this distinction constantly."
      },
      {
        "title": "Estimate Aggressively with Compatible Fractions",
        "body": "Instead of computing 487 / 1,962 by hand, notice it is ≈ 500 / 2,000 = 25%. Only compute exact digits if two options sit within 2% of each other."
      },
      {
        "title": "Master Mean vs. Median Outlier Sensitivity",
        "body": "Adding a massive outlier drags the Mean upward strongly, increases Standard Deviation, and barely moves the Median."
      }
    ],
    "formulas": [
      {
        "name": "Percent Change",
        "expr": "%Δ = [(New - Old) / Old] × 100%",
        "note": "Always divide by the ORIGINAL (Old) baseline"
      },
      {
        "name": "Successive % Changes",
        "expr": "Final = Initial × (1 + r₁)(1 + r₂)",
        "note": "+20% then -20% = 1.2 × 0.8 = 0.96 (-4%, NOT 0%)"
      },
      {
        "name": "Weighted Average",
        "expr": "x̄ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)",
        "note": "Pulled closer to whichever group has larger n"
      },
      {
        "name": "Box Plot Five Numbers",
        "expr": "Min, Q₁ (25%), Median (50%), Q₃ (75%), Max",
        "note": "IQR = Q₃ - Q₁ measures middle 50% spread"
      }
    ],
    "workedExample": {
      "problem": "A startup's revenue grew by 25% in 2025, then fell by 20% in 2026. Compared to 2024, what is the net percentage change in revenue?",
      "steps": [
        "Pick an easy baseline: let 2024 revenue = 100.",
        "After +25% growth in 2025: 100 × 1.25 = 125.",
        "After -20% drop in 2026: 125 × 0.80 = 100.",
        "Compare final (100) to original (100): Net change = 0%!"
      ],
      "trap": "Adding percentages linearly (+25% - 20% = +5%) is the #1 trap. Always multiply growth factors!",
      "answer": "0% net change (returns to exact 2024 level)"
    },
    "proTips": [
      "A taller bar on a '% share' chart does NOT mean a larger raw count if the total pie shrank!",
      "Standard deviation measures spread from the mean, NOT how big the numbers are: {1001, 1002, 1003} has a smaller SD than {1, 10, 19}.",
      "For Quantitative Comparison (P vs Q in UTBK/GRE), always test negative numbers, 0, and fractions (1/2) before picking A or B."
    ],
    "quickCheck": {
      "question": "A city's unemployment rate dropped from 8% to 6%. What is the relative percent decrease in the unemployment rate?",
      "options": [
        "2%",
        "20%",
        "25%",
        "33.3%"
      ],
      "correctIndex": 2,
      "explanation": "It fell by 2 percentage points, and relative to the original 8%, the decrease is (2 / 8) × 100% = 25%."
    }
  },
  {
    "id": "classical-mechanics",
    "track": "utbk",
    "pillar": "Scientific Inquiry",
    "title": "Classical Mechanics: Free-Body & Energy Frameworks",
    "level": "Intermediate → Olympiad",
    "readTime": "20 min",
    "exams": [
      "JEE",
      "Gaokao",
      "A-Level",
      "IB Physics",
      "EJU",
      "Suneung"
    ],
    "summary": "Solve 90% of mechanics problems systematically by choosing the right lens: Newton's Laws (force/time), Work-Energy (position/speed), or Momentum (collisions).",
    "mentalModel": "Mechanics only has three master keys. Need acceleration or tension at an instant? Use Newton's 2nd Law (ΣF = ma) with a clean Free-Body Diagram. Need speed after moving a distance or height without caring about time? Use Energy Conservation. See two objects colliding or exploding? Use Momentum Conservation immediately.",
    "howToSteps": [
      {
        "title": "Pick Your Master Lens Before Writing Equations",
        "body": "Force + Time → Impulse/Newton. Distance + Speed → Work-Energy. Collision/Separation → Momentum. Curved path/pulley with mass → Energy + Torque."
      },
      {
        "title": "Isolate the Object & Draw a Clean Free-Body Diagram (FBD)",
        "body": "Draw ONLY real external forces acting ON the body (Gravity mg, Normal N, Tension T, Friction f). Never draw 'ma' as a force on the FBD."
      },
      {
        "title": "Align Coordinate Axes with Acceleration",
        "body": "On an inclined plane of angle θ, tilt the x-axis parallel to the slope so a_y = 0! Gravity splits cleanly into mg·sin(θ) down-slope and mg·cos(θ) into-slope."
      },
      {
        "title": "Run Dimensional & Limiting-Case Checks",
        "body": "Verify your symbolic answer has the right units, and test θ → 0° or m₂ → 0. If your formula breaks at an obvious limit, catch the algebra slip immediately."
      }
    ],
    "formulas": [
      {
        "name": "Work-Energy Theorem",
        "expr": "W_net = ΔK = ½mv_f² - ½mv_i²",
        "note": "Works even with non-conservative friction!"
      },
      {
        "name": "Inclined Plane Components",
        "expr": "F_∥ = mg·sin(θ),   N = mg·cos(θ)",
        "note": "Double check: at θ = 0°, F_∥ = 0 and N = mg"
      },
      {
        "name": "Elastic Collision (1D)",
        "expr": "v₁ + v₁' = v₂ + v₂'",
        "note": "Relative speed of approach = speed of separation"
      },
      {
        "name": "Centripetal Requirement",
        "expr": "ΣF_radial = mv² / r = mω²r",
        "note": "Net inward force, not a separate magical force"
      }
    ],
    "workedExample": {
      "problem": "A 2 kg block starts from rest at the top of a frictionless curved ramp of vertical height h = 5 m, slides onto a rough horizontal floor (μ_k = 0.25), and comes to rest. How far does it travel on the rough floor? (Use g = 10 m/s²)",
      "steps": [
        "Choose lens: we care about height and stopping distance, not time → Work-Energy Theorem!",
        "Initial mechanical energy at top = mgh = (2)(10)(5) = 100 J (kinetic energy = 0).",
        "Final energy when stopped = 0 J. All 100 J is dissipated by kinetic friction f_k = μ_k·mg = (0.25)(2)(10) = 5 N.",
        "Set W_friction = -ΔE → f_k · d = mgh → 5·d = 100 → d = 20 m. (Notice mass m even cancels: d = h / μ_k = 5 / 0.25 = 20 m!)"
      ],
      "trap": "Don't waste time trying to use kinematics on a curved ramp—acceleration isn't constant on a curve, so kinematics is invalid, while Energy doesn't care about the ramp's shape!",
      "answer": "d = 20 meters"
    },
    "proTips": [
      "Static friction f_s ≤ μ_s·N is an INEQUALITY—it only matches whatever force is trying to slide the object, up to its max cap.",
      "In Atwood/connected-block systems, first find system acceleration by treating both blocks as one combined mass: a = F_net / (m₁ + m₂).",
      "Always check whether a collision is elastic (KE conserved) or inelastic (only momentum conserved)."
    ],
    "quickCheck": {
      "question": "Two identical balls are launched from a cliff at the same speed v₀: Ball A straight up, Ball B straight down. Ignoring air resistance, how do their speeds compare right before hitting the ground?",
      "options": [
        "Ball B is faster",
        "Ball A is faster",
        "Both hit with the exact same speed",
        "Depends on cliff height"
      ],
      "correctIndex": 2,
      "explanation": "By Conservation of Energy, both start at the same height h with the same kinetic energy ½mv₀², so both reach the ground with v = √(v₀² + 2gh)."
    }
  },
  {
    "id": "academic-essay",
    "track": "utbk",
    "pillar": "Writing & Expression",
    "title": "Academic Essay Architecture & Persuasive Argumentation",
    "level": "Foundation → Advanced",
    "readTime": "15 min",
    "exams": [
      "IELTS",
      "TOEFL",
      "IB TOK/EE",
      "LNAT",
      "Gaokao",
      "Oxbridge"
    ],
    "summary": "Build high-scoring analytical essays under tight time pressure using the Claim-Mechanism-Evidence-Nuance blueprint that examiners instantly reward.",
    "mentalModel": "Top-band essays do not win by stuffing obscure vocabulary into vague sentences. They win through crystalline logical progression: a sharp, debatable thesis; topic sentences that act as mini-theses; concrete mechanisms explaining HOW or WHY; and an intelligent concession to counterarguments.",
    "howToSteps": [
      {
        "title": "Spend 4 Minutes Outlining Before Typing a Word",
        "body": "Write down your exact Thesis, Body 1 claim + example, Body 2 claim + example, and Counterargument + rebuttal. Unplanned essays drift off-prompt halfway through."
      },
      {
        "title": "Write a Precision 2-Sentence Introduction",
        "body": "Sentence 1: Frame the real-world tension concisely (skip clichés like 'Since the dawn of time...'). Sentence 2: State your clear, nuanced thesis with a roadmap of your reasons."
      },
      {
        "title": "Build Body Paragraphs with P-M-E-L",
        "body": "Point (clear topic claim) → Mechanism (explain the causal logic of WHY it happens) → Evidence (specific concrete case/data) → Link (tie back to the prompt's core tension)."
      },
      {
        "title": "Include a Steelman Counterargument",
        "body": "Acknowledge the strongest opposing view fairly ('Admittedly, critics rightly note that...'), then specify its boundary condition or why your primary factor outweighs it."
      }
    ],
    "formulas": [
      {
        "name": "High-Band Thesis Formula",
        "expr": "While [Concession], [Your Stance] primarily because [Reason 1] and [Reason 2].",
        "note": "Signals nuance and clear structure immediately"
      },
      {
        "name": "Paragraph Engine (PMEL)",
        "expr": "Point → Mechanism → Concrete Example → Link",
        "note": "Prevents repetitive circular arguments"
      },
      {
        "name": "IELTS Task 1 Structure",
        "expr": "Paraphrase → Key Overview (No Numbers) → Detail 1 → Detail 2",
        "note": "Missing the Overview caps Task Achievement at Band 5–6"
      },
      {
        "name": "Cohesion Rule",
        "expr": "Replace robotic 'Firstly/Moreover' with conceptual bridges",
        "note": "e.g., 'Beyond fiscal costs, this policy reshapes...'"
      }
    ],
    "workedExample": {
      "problem": "Prompt: 'Some argue universities should prioritize vocational job skills over theoretical research. To what extent do you agree?'",
      "steps": [
        "Weak Thesis: 'There are pros and cons to both sides, and universities should do both.' (Vague, sits on the fence).",
        "Band 8.5+ Thesis: 'While embedding applied technical training improves immediate graduate employability, universities must preserve foundational theoretical inquiry as their core mission, because vocational tools rapidly obsolesce whereas first-principles reasoning enables lifelong adaptation and breakthrough innovation.'",
        "Body 1 (Mechanism + Example): Show how frameworks like specific coding tools shift every 5 years, whereas algorithmic & statistical foundations endure.",
        "Body 2 (Concession + Synthesis): Acknowledge student debt pressure; propose capstone internships rather than gutting pure research departments."
      ],
      "trap": "Never spend 60% of your word count summarizing the prompt or repeating the same idea with synonyms—every paragraph must advance a distinct analytical dimension.",
      "answer": "Clear stance + causal mechanism + concrete example + steelman concession."
    },
    "proTips": [
      "Reserve the final 3 minutes strictly for proofreading subject-verb agreement, articles (a/an/the), and sentence variety.",
      "Specific beats generic: 'public transit subsidies in Vienna' hits far harder than 'some countries do good things'.",
      "Vary sentence cadence—pair a complex analytical sentence with a punchy, crisp 8-word synthesis sentence."
    ],
    "quickCheck": {
      "question": "Which element is MOST essential to transform a generic Band 6 paragraph into a Band 8+ analytical paragraph?",
      "options": [
        "Adding 5 rare Latin words per paragraph",
        "Explaining the causal mechanism (HOW/WHY) behind the claim with a concrete example",
        "Writing at least 600 words regardless of focus",
        "Starting every sentence with 'Furthermore' or 'In addition'"
      ],
      "correctIndex": 1,
      "explanation": "Examiners prioritize depth of reasoning (mechanism + concrete illustration) and natural cohesion over artificial vocabulary stuffing."
    }
  },
  {
    "id": "utbk-pu-induktif",
    "track": "utbk",
    "pillar": "Reasoning & Critical Thinking",
    "title": "Penalaran Induktif: Pola, Generalisasi, dan Kausalitas",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menemukan pola bilangan aritmetika, geometri, dan selisih bertingkat Menilai apakah suatu generalisasi didukung cukup contoh Membedakan korelasi dari hubungan sebab-akibat",
    "mentalModel": "Cek selisih dulu; bila tidak tetap, cek rasio, lalu selisih tingkat kedua atau bentuk kuadrat. Rumus Un = a + (n − 1)b membantu menghitung suku ke-n tanpa mengulang. Generalisasi mengklaim \"semua\" gugur oleh satu counterexample. Korelasi belum berarti sebab-akibat; periksa perancu sebelum menyimpulkan.",
    "howToSteps": [
      {
        "title": "Pola bilangan: kenali perubahan yang berulang",
        "body": "Barisan aritmetika memiliki selisih tetap antarsuku, misalnya 4, 9, 14, 19 berselisih 5. Suku ke-n dapat dihitung dengan Un = a + (n − 1)b, dengan a suku pertama dan b selisih tetap. Barisan geometri memiliki rasio tetap: setiap suku dikalikan bilangan yang sama, misalnya 2, 6, 18, 54 (rasio 3). Jika rasio lebih dari 1, nilai suku tumbuh cepat; jika antara 0 dan 1, nilainya menyusut. Bila selisih antarsuku tidak tetap tetapi bertambah teratur — misalnya 3, 5, 9, 15, 23 dengan selisih 2, 4, 6, 8 — periksa selisih tingkat kedua. Selisih yang bertambah 2 setiap langkah berarti suku berikutnya memakai selisih 10 sehingga hasilnya 33. Barisan kuadrat seperti 1, 4, 9, 16, 25 mengikuti Un = n². Mengenali bentuk kuadrat dan bentuk Un = n² + c mempercepat penyelesaian tanpa menghitung satu per satu."
      },
      {
        "title": "Generalisasi: dari contoh ke kesimpulan umum",
        "body": "Generalisasi induktif menarik kesimpulan umum dari sejumlah contoh. Kesimpulan seperti \"semua bilangan pada urutan ini genap\" hanya kuat jika pola benar-benar berlaku untuk seluruh anggota, bukan hanya beberapa suku pertama. Satu contoh yang menyimpang (counterexample) langsung menggugurkan generalisasi yang mengklaim \"semua\". Karena itu, soal yang menyebut \"semua\", \"pasti\", atau \"tidak pernah\" perlu diperiksa ekstra hati-hati. Semakin beragam dan banyak contoh yang diamati, semakin masuk akal generalisasinya — tetapi induksi tidak pernah memberi kepastian mutlak; ia memberi dukungan yang menguat atau melemah."
      },
      {
        "title": "Kausalitas: korelasi bukan sebab-akibat",
        "body": "Dua hal yang muncul bersamaan belum tentu salah satunya menyebabkan yang lain. Penjualan es krim dan angka ke tenggelam sama-sama naik saat musim panas; penyebabnya musim panas, bukan es krim. Faktor lain yang ikut berubah disebut perancu (confounding factor). Kesimpulan sebab-akibat menjadi kuat bila perancu dikendalikan: kelompok pembanding setara, atau perubahan hanya terjadi pada faktor yang diuji. Kesimpulan yang menyebut \"satu-satunya penyebab\" atau \"pasti disebabkan\" dari data yang hanya menunjukkan korelasi termasuk kesalahan penalaran. Pilihan yang lebih tepat adalah \"berkaitan\" atau \"perlu penelitian lanjutan\"."
      },
      {
        "title": "Strategi menjawab soal penalaran induktif",
        "body": "Langkah praktis: hitung selisih antarsuku, uji apakah tetap; jika tidak, uji rasio; jika tidak, uji selisih tingkat kedua atau cocokkan dengan bentuk kuadrat. Setelah pola ditemukan, periksa apa yang ditanyakan: suku berikutnya, suku ke-n yang jauh, atau bilangan tertentu termasuk suku ke berapa. Gunakan rumus agar tidak salah hitung urutan. Untuk soal verbal, tanyakan: apakah kesimpulan didukung contoh yang cukup? Apakah ada faktor lain yang ikut berubah? Pilih jawaban yang paling hati-hati dan didukung teks, bukan yang paling mutlak."
      }
    ],
    "formulas": [
      {
        "name": "Pola bilangan: kenali perubahan yang berulang",
        "expr": "Suku ke-n dapat dihitung dengan Un = a + (n − 1)b, dengan a suku pertama dan b selisih tetap.",
        "note": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas"
      },
      {
        "name": "Pola bilangan: kenali perubahan yang berulang",
        "expr": "Barisan kuadrat seperti 1, 4, 9, 16, 25 mengikuti Un = n².",
        "note": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas"
      },
      {
        "name": "Pola bilangan: kenali perubahan yang berulang",
        "expr": "Mengenali bentuk kuadrat dan bentuk Un = n² + c mempercepat penyelesaian tanpa menghitung satu per satu.",
        "note": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas"
      }
    ],
    "workedExample": {
      "problem": "Perhatikan barisan 5, 8, 11, 14, ... Berapa suku berikutnya dan rumus suku ke-n?",
      "steps": [
        "Selisih: 8 − 5 = 3, 11 − 8 = 3, 14 − 11 = 3. Selisih tetap 3, jadi barisan aritmetika.",
        "Suku berikutnya: 14 + 3 = 17.",
        "Rumus: Un = a + (n − 1)b = 5 + (n − 1)3 = 3n + 2. Cek: n = 4 → 14, sesuai."
      ],
      "trap": "Mengira hanya ada satu jenis pola (aritmetika) dan melewatkan rasio tetap atau selisih bertingkat.",
      "answer": "Suku berikutnya 17, dengan rumus Un = 3n + 2."
    },
    "proTips": [
      "Cek selisih dulu; bila tidak tetap, cek rasio, lalu selisih tingkat kedua atau bentuk kuadrat.",
      "Rumus Un = a + (n − 1)b membantu menghitung suku ke-n tanpa mengulang.",
      "Generalisasi mengklaim \"semua\" gugur oleh satu counterexample.",
      "Korelasi belum berarti sebab-akibat; periksa perancu sebelum menyimpulkan.",
      "Mengira hanya ada satu jenis pola (aritmetika) dan melewatkan rasio tetap atau selisih bertingkat."
    ],
    "quickCheck": {
      "question": "Urutan pola 5, 10, 15, 20. Berapa pola ke-6?",
      "options": [
        "25",
        "35",
        "30",
        "40"
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: pola ke-n = 5 × n. Langkah 2: pola ke-6 = 5 × 6 = 30. Pola ke-6 adalah 30."
    }
  },
  {
    "id": "utbk-pu-deduktif",
    "track": "utbk",
    "pillar": "Reasoning & Critical Thinking",
    "title": "Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menilai keabsahan kesimpulan dari premis secara deduktif Menerapkan modus ponens, modus tollens, dan silogisme Menghindari kekeliruan menegaskan konsekuen dan menolak anteseden",
    "mentalModel": "Sah: modus ponens (P → Q, P ⊢ Q) dan modus tollens (P → Q, ¬Q ⊢ ¬P). Tidak sah: menegaskan konsekuen dan menolak anteseden. Silogisme: semua A adalah B dan C adalah A, maka C adalah B. \"P hanya jika Q\" berarti P → Q; Q adalah syarat perlu, bukan cukup.",
    "howToSteps": [
      {
        "title": "Premis dan kesimpulan",
        "body": "Penalaran deduktif berangkat dari premis yang dianggap benar lalu menarik kesimpulan yang pasti mengikuti jika aturannya sah. Kesimpulan dikatakan sah apabila semua situasi yang memenuhi premis juga memenuhi kesimpulan. Kebalikan dari induktif, deduktif tidak menambah kepastian baru: kesimpulan tidak boleh memuat informasi yang melampaui premis. Jika ada kemungkinan premis benar tetapi kesimpulan salah, argumen itu tidak sah."
      },
      {
        "title": "Modus ponens dan modus tollens",
        "body": "Kondisional \"Jika P maka Q\" (P → Q) berarti setiap kali P terjadi, Q pasti terjadi. Modus ponens: P → Q, P benar, maka Q benar. Contoh: jika hujan, jalan basah; sekarang hujan; maka jalan basah. Modus tollens: P → Q, Q tidak benar, maka P tidak benar. Contoh: jika hujan, jalan basah; jalan tidak basah; maka tidak hujan. Ini sah karena kontraposisi \"Jika tidak Q maka tidak P\" setara dengan P → Q. Hati-hati dengan dua bentuk yang mirip tetapi tidak sah. Menegaskan konsekuen: P → Q, Q benar, menyimpulkan P — tidak sah, karena Q bisa terjadi tanpa P (\"jalan basah belum tentu karena hujan\"). Menolak anteseden: P → Q, P salah, menyimpulkan Q salah — juga tidak sah."
      },
      {
        "title": "Silogisme dan kuantor",
        "body": "Silogisme: \"Semua A adalah B\" dan \"C adalah A\" maka \"C adalah B\". Contoh: semua mamalia bernapas dengan paru-paru; paus mamalia; maka paus bernapas dengan paru-paru. Dari \"Semua A adalah B\" tidak otomatis berlaku \"Semua B adalah A\". Salah satu arah tidak sah. Namun dari \"Semua A adalah B\" dan \"x bukan B\" sah disimpulkan \"x bukan A\" (modus tollens dengan himpunan). Untuk pernyataan berkuantor \"sebagian\", \"tidak semua\", \"ada\": \"sebagian A adalah B\" hanya menyatakan ada anggota A yang B. Tidak sah menyimpulkan hubungan lebih jauh tanpa premis tambahan."
      },
      {
        "title": "\"Hanya jika\" dan syarat perlu",
        "body": "Kalimat \"P hanya jika Q\" berarti Q adalah syarat perlu bagi P: P → Q. Bukan Q → P. Misalnya \"Rina lulus hanya jika ia mengerjakan semua soal\" berarti jika Rina lulus maka ia mengerjakan semua soal; mengerjakan semua soal belum menjamin lulus. Kalimat \"P jika Q\" sebaliknya berarti Q → P. Perhatikan posisi kata \" jika\" dan \"hanya jika\" — satu kata saja mengubah arah implikasi. Strategi menjawab: tulis premis dalam bentuk P → Q, lalu cocokkan dengan pola sah (ponens, tollens, silogisme). Tolak pilihan yang menegaskan konsekuen, menolak anteseden, atau membalik implikasi."
      }
    ],
    "formulas": [
      {
        "name": "Modus ponens dan modus tollens",
        "expr": "Kondisional \"Jika P maka Q\" (P → Q) berarti setiap kali P terjadi, Q pasti terjadi.",
        "note": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan"
      },
      {
        "name": "Modus ponens dan modus tollens",
        "expr": "Modus ponens: P → Q, P benar, maka Q benar.",
        "note": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan"
      },
      {
        "name": "Modus ponens dan modus tollens",
        "expr": "Modus tollens: P → Q, Q tidak benar, maka P tidak benar.",
        "note": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan"
      }
    ],
    "workedExample": {
      "problem": "Premis: \"Jika lampu hijau, kendaraan boleh jalan. Lampu hijau menyala.\" Apa kesimpulan yang sah?",
      "steps": [
        "Bentuk: P → Q, dengan P = lampu hijau dan Q = kendaraan boleh jalan.",
        "Diketahui P benar (lampu hijau menyala).",
        "Modus ponens: P → Q dan P, maka Q. Jadi kendaraan boleh jalan."
      ],
      "trap": "Menegaskan konsekuen: dari P → Q dan Q, lalu menyimpulkan P.",
      "answer": "Kendaraan boleh jalan."
    },
    "proTips": [
      "Sah: modus ponens (P → Q, P ⊢ Q) dan modus tollens (P → Q, ¬Q ⊢ ¬P).",
      "Tidak sah: menegaskan konsekuen dan menolak anteseden.",
      "Silogisme: semua A adalah B dan C adalah A, maka C adalah B.",
      "\"P hanya jika Q\" berarti P → Q; Q adalah syarat perlu, bukan cukup.",
      "Menegaskan konsekuen: dari P → Q dan Q, lalu menyimpulkan P."
    ],
    "quickCheck": {
      "question": "Premis: Jika H maka B. H. Kesimpulan apa yang sah?",
      "options": [
        "B atau H",
        "B",
        "Tidak ada kesimpulan",
        "H"
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: modus ponens: dari H dan H → B dapat disimpulkan B. Langkah 2: kesimpulan sah adalah B. Kesimpulan sah: B."
    }
  },
  {
    "id": "utbk-pu-kuantitatif",
    "track": "utbk",
    "pillar": "Reasoning & Critical Thinking",
    "title": "Penalaran Kuantitatif: Hubungan Bilangan",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menerapkan urutan operasi dan sifat operasi bilangan Menyelesaikan persamaan linear, rasio, dan persen Memeriksa kembali hasil dengan substitusi",
    "mentalModel": "Ikuti urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang. Rasio dan persen: cari nilai satu bagian atau ubah ke desimal lalu bagi. Persamaan: lakukan operasi sama di kedua ruas, lalu cek dengan substitusi. Fungsi: ganti x dengan nilai input termasuk tandanya.",
    "howToSteps": [
      {
        "title": "Hierarki operasi dan bilangan negatif",
        "body": "Urutan operasi: tanda kurung, pangkat/akar, perkalian/pembagian (dari kiri), lalu penjumlahan/pengurangan (dari kiri). Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20. Perkalian dua bilangan negatif menghasilkan bilangan positif; (-4) × (-3) = 12. Pengurangan bilangan negatif sama dengan penambahan: 5 − (-2) = 7. Pangkat berarti perkalian berulang: 3⁴ = 3 × 3 × 3 × 3 = 81, bukan 3 × 4 = 12. Faktorial n! = n × (n − 1) × ... × 1, misalnya 5! = 120."
      },
      {
        "title": "Rasio, proporsi, dan persen",
        "body": "Rasio a : b dapat disederhanakan dengan membagi keduanya dengan faktor persekutuan terbesar. Jika rasio 3 : 5 dan jumlah 40, maka total bagian 8, satu bagian 5, sehingga laki-laki 3 × 5 = 15. Persen berarti per seratus: 3/4 = 0,75 = 75%; 0,625 = 625/1000 = 5/8. Untuk mencari nilai jika diketahui persentasenya, bagi: jika 60% dari x = 18, maka x = 18 ÷ 0,6 = 30. Diskon dan pajak berurutan dihitung dari harga terbaru, bukan harga awal. Harga 80.000 diskon 15% menjadi 68.000; pajak 10% dari 68.000 menghasilkan 74.800."
      },
      {
        "title": "Persamaan dan sistem persamaan",
        "body": "Operasi yang dilakukan pada satu ruas harus dilakukan juga pada ruas lain. Untuk 2x + 3 = 4x − 7: pindahkan suku, 3 + 7 = 4x − 2x, sehingga 10 = 2x dan x = 5. Sistem dua persamaan linear dapat diselesaikan dengan eliminasi atau substitusi. Untuk x + y = 12 dan x − y = 4, jumlahkan keduanya: 2x = 16 → x = 8, lalu y = 4. Fungsi f(x) dievaluasi dengan substitusi: f(x) = 5 − 2x, maka f(−3) = 5 − 2(−3) = 5 + 6 = 11. Tanda negatif pada input harus ikut dalam perkalian."
      },
      {
        "title": "Pemeriksaan hasil",
        "body": "Setelah memperoleh nilai, substitusikan kembali ke persamaan atau kondisi awal. Jika tidak memenuhi, kesalahan ada pada langkah pindah ruas atau tanda. Periksa satuan dan besar jawaban secara wajar: kecepatan 15 km/jam untuk 45 km dalam 3 jam masuk akal, sedangkan 135 km/jam tidak. Untuk soal pilihan, eliminasi pilihan yang tidak masuk akal terlebih dahulu, lalu hitung tepat."
      }
    ],
    "formulas": [
      {
        "name": "Hierarki operasi dan bilangan negatif",
        "expr": "Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20.",
        "note": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan"
      },
      {
        "name": "Hierarki operasi dan bilangan negatif",
        "expr": "(-4) × (-3) = 12.",
        "note": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan"
      },
      {
        "name": "Hierarki operasi dan bilangan negatif",
        "expr": "Pengurangan bilangan negatif sama dengan penambahan: 5 − (-2) = 7.",
        "note": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan"
      }
    ],
    "workedExample": {
      "problem": "Jika 45% dari suatu bilangan adalah 36, berapa bilangan itu?",
      "steps": [
        "Misalkan bilangan itu x, maka 0,45x = 36.",
        "x = 36 ÷ 0,45 = 36 ÷ 45/100 = 36 × 100/45 = 80.",
        "Cek: 45% × 80 = 0,45 × 80 = 36, sesuai."
      ],
      "trap": "Mengerjakan penjumlahan/pengurangan sebelum perkalian/pembagian.",
      "answer": "Bilangan itu 80."
    },
    "proTips": [
      "Ikuti urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang.",
      "Rasio dan persen: cari nilai satu bagian atau ubah ke desimal lalu bagi.",
      "Persamaan: lakukan operasi sama di kedua ruas, lalu cek dengan substitusi.",
      "Fungsi: ganti x dengan nilai input termasuk tandanya.",
      "Mengerjakan penjumlahan/pengurangan sebelum perkalian/pembagian."
    ],
    "quickCheck": {
      "question": "Hasil 12 + 8 + 5 = ?",
      "options": [
        "27",
        "23",
        "30",
        "25"
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: 12 + 8 = 20. Langkah 2: 20 + 5 = 25. Hasil 25."
    }
  },
  {
    "id": "utbk-ppu-makna",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Makna Kata dalam Konteks",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menentukan makna kata berdasarkan konteks kalimat Membedakan makna literal, kiasan, dan makna kata yang jarang dipakai Mengenali kata pinjaman dan sinonim yang paling dekat",
    "mentalModel": "Periksa pelaku, kata tetangga, dan akibat untuk menyimpulkan makna kata. Kata dengan pelaku tidak lazim biasanya bermakna kiasan. Pilih sinonim yang paling dekat dengan maksud kalimat. Gunakan makna yang didukung konteks, bukan kesan pertama.",
    "howToSteps": [
      {
        "title": "Makna kata ditentukan konteks",
        "body": "Kata yang sama dapat berubah makna bergantung kalimat di sekitarnya. Kata \"menyapu\" pada \"Angin menyapu dedaunan\" tidak berarti membersihkan dengan sapu, melainkan membawa atau menghembuskan dengan cepat. Petunjuk konteks meliputi kata di depan dan belakang, subjek pelaku, serta akibat yang disebutkan. \"Ia menelan kenyataan getir itu\" menunjukkan \"getir\" berarti pahit atau menyakitkan secara batin, bukan rasa makanan. Kata yang berasal dari bahasa daerah atau bahasa lain sering muncul dalam soal. \"Anyar\" (bahasa Jawa) berarti baru; \"cendekia\" berarti cerdas atau terpelajar."
      },
      {
        "title": "Makna literal dan kiasan",
        "body": "Makna literal adalah makna kamus yang sesungguhnya; makna kiasan memakai perbandingan atau perumpamaan. \"Usahanya buntung\" berarti usahanya gagal atau rugi, bukan fisiknya terpotong. Tanda kata bermakna kiasan antara lain pelaku yang tidak lazim (angin menyapu, semangat membara) dan kata sifat yang dipakai untuk suasana (pasar ramai, harga melonjak). Dalam soal, pilih sinonim yang paling dekat dengan maksud kalimat, bukan sinonim kata secara umum. \"Membara\" pada \"semangat pemuda itu membara\" berarti sangat berkobar atau kuat, bukan terbakar api."
      },
      {
        "title": "Kata serapan dan pilihan sinonim",
        "body": "Kata serapan seperti \"aktivitas\", \"objek\", \"subjek\", dan \"analisis\" memiliki bentuk baku yang tetap. Pilihan \"aktifitas\" tidak baku meskipun sering dipakai. Sinonim jarang benar-benar sama. \"Alot\" pada \"rapat itu berjalan alot\" berarti sulit disepakati atau berlarut-larut, bukan sekadar keras atau lambat. Untuk kata yang tidak dikenal, gunakan analogi dengan kalimat lain yang mengandung kata serumpun, atau periksa apakah kata itu bermakna positif, negatif, atau netral dalam konteks."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Periksa pelaku, kata tetangga, dan akibat untuk menyimpulkan makna kata.",
        "note": "UTBK-SNBT · Makna Kata dalam Konteks"
      }
    ],
    "workedExample": {
      "problem": "Kata \"anyar\" dalam kalimat \"Sepeda itu masih anyar meski harganya murah\" bermakna apa?",
      "steps": [
        "Kalimat menyebut \"masih\" yang biasanya melekat pada keadaan yang baru.",
        "Kontras \"meski harganya murah\" menunjukkan nilai kebaruan, bukan harga.",
        "\"Anyar\" berasal dari bahasa Jawa yang berarti baru."
      ],
      "trap": "Mengambil makna kamus yang umum tanpa memeriksa pelaku dan konteks kalimat.",
      "answer": "\"Anyar\" bermakna baru."
    },
    "proTips": [
      "Periksa pelaku, kata tetangga, dan akibat untuk menyimpulkan makna kata.",
      "Kata dengan pelaku tidak lazim biasanya bermakna kiasan.",
      "Pilih sinonim yang paling dekat dengan maksud kalimat.",
      "Gunakan makna yang didukung konteks, bukan kesan pertama.",
      "Mengambil makna kamus yang umum tanpa memeriksa pelaku dan konteks kalimat."
    ],
    "quickCheck": {
      "question": "Konotasi 'kecerdasan' dalam kalimat 'Anak-anak yang cerdas menyelesaikan soal dengan cepat.' adalah ?",
      "options": [
        "kesempatan untuk menyelesaikan soal dengan cepat",
        "keadaan yang serba salah",
        "keahlian menyimpan angka",
        "kemampuan untuk memahami dan memecahkan masalah"
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: konotasi menunjukkan fungsi kata dalam kalimat. Langkah 2: makna yang cocok adalah kemampuan untuk memahami dan memecahkan masalah. Kata 'kecerdasan' berarti kemampuan untuk memahami dan memecahkan masalah."
    }
  },
  {
    "id": "utbk-ppu-hubungan",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Hubungan Antar-Kalimat dan Paragraf",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Mengenali jenis hubungan antar kalimat lewat konjungsi dan isi Menentukan fungsi sebuah kalimat dalam paragraf Menilai kohesi dan urutan kalimat yang logis",
    "mentalModel": "Kenali penanda: sebab-akibat, pertentangan, penambahan, urutan, contoh. Hubungan bisa ada tanpa kata penghubung; uji dengan isi kalimat. Paragraf eksposisi: pengertian → rincian → simpulan. Kohesi terjaga lewat rujukan, pengulangan yang hemat, dan konjungsi yang tepat.",
    "howToSteps": [
      {
        "title": "Jenis hubungan antar kalimat",
        "body": "Hubungan sebab-akibat ditandai \"karena\", \"sebab\", \"akibatnya\", \"sehingga\", \"oleh karena itu\". Contoh: \"Harga sayuran naik karena pasokan berkurang. Sebagian pembeli beralih ke pasar lain.\" Hubungan pertentangan atau konsesi ditandai \"namun\", \"tetapi\", \"walaupun\", \"meskipun\". Hubungan penambahan ditandai \"selain itu\", \"di samping itu\", \"juga\". Hubungan urutan ditandai \"lalu\", \"kemudian\", \"setelah itu\". Hubungan penegasan atau contoh ditandai \"misalnya\", \"yaitu\", \"yakni\". Hubungan perbandingan ditandai \"daripada\", \"seperti\", \"berbeda dengan\"."
      },
      {
        "title": "Fungsi kalimat dalam paragraf",
        "body": "Paragraf yang baik memiliki gagasan utama, kalimat penjelas, dan penutup. Gagasan utama sering ada di awal, kalimat penjelas memberi rincian atau contoh, dan kalimat terakhir dapat berupa simpulan. Kalimat yang mengandung \"namun\" atau \"sebaliknya\" biasanya mengoreksi atau membatasi kalimat sebelumnya. Kalimat yang diawali \"karena itu\" berfungsi menyimpulkan. Urutan paragraf eksposisi lazimnya: pengertian, rincian/argumen, lalu simpulan. Untuk paragraf deskripsi, urutan ruang (dekat ke jauh) atau waktu membantu pembaca membayangkan objek."
      },
      {
        "title": "Kohesi: perangkai dan rujukan",
        "body": "Kohesi terbentuk lewat rujukan (misalnya \"ia\", \"itu\", \"tersebut\"), pengulangan kata kunci secara tepat, dan konjungsi. Kata \"itu\" harus menunjuk pada hal yang baru saja disebut agar tidak ambigu. Elipsis — menghilangkan kata yang sudah jelas — sah selama kalimat tetap dapat dipahami. \"Ia berangkat ke sekolah, lalu mengerjakan tugas\" lebih hemat daripada mengulang \"ia\". Perhatikan pasangan konjungsi: \"karena ... maka ...\" atau \"walaupun ... tetapi ...\" tidak perlu dipakai keduanya sekaligus; cukup salah satu."
      },
      {
        "title": "Cara menentukan hubungan dan urutan",
        "body": "Pertama, cari kata penanda hubungan. Kedua, uji apakah kalimat kedua benar-benar berlanjut dari kalimat pertama jika penanda dihapus. Ketiga, periksa apakah urutan kalimat membentuk alur yang logis. Jika ditanya hubungan dua kalimat: rumuskan dalam satu kata (sebab-akibat, pertentangan, penambahan, urutan) lalu buktikan dengan penanda atau isi. Jika ditanya kalimat yang tepat mengisi rumpang: pilih kalimat yang menjembatani kalimat sebelum dan sesudahnya, bukan yang menarik perhatian tetapi memutus alur."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Kenali penanda: sebab-akibat, pertentangan, penambahan, urutan, contoh.",
        "note": "UTBK-SNBT · Hubungan Antar-Kalimat dan Paragraf"
      }
    ],
    "workedExample": {
      "problem": "Kalimat: \"Ia sudah berjanji datang. Namun, sampai malam ia belum muncul.\" Apa hubungan kedua kalimat?",
      "steps": [
        "Kata \"namun\" menandai pertentangan.",
        "Kalimat pertama menyatakan harapan (janji datang); kalimat kedua menyalakannya (belum muncul).",
        "Maka hubungannya pertentangan atau pertentangan terhadap harapan."
      ],
      "trap": "Mengabaikan kata penanda (\"namun\", \"karena itu\") dan menebak hubungan hanya dari topik.",
      "answer": "Hubungannya pertentangan."
    },
    "proTips": [
      "Kenali penanda: sebab-akibat, pertentangan, penambahan, urutan, contoh.",
      "Hubungan bisa ada tanpa kata penghubung; uji dengan isi kalimat.",
      "Paragraf eksposisi: pengertian → rincian → simpulan.",
      "Kohesi terjaga lewat rujukan, pengulangan yang hemat, dan konjungsi yang tepat.",
      "Mengabaikan kata penanda (\"namun\", \"karena itu\") dan menebak hubungan hanya dari topik."
    ],
    "quickCheck": {
      "question": "Dua pernyataan: 'Petugas memeriksa tiket.' 'Penumpang masuk ke kereta.' Kedua pernyataan berurutan.",
      "options": [
        "identik",
        "bertentangan",
        "berurutan",
        "salah"
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: pernyataan pertama terjadi sebelum pernyataan kedua. Langkah 2: kedua pernyataan berurutan. Kedua pernyataan berurutan."
    }
  },
  {
    "id": "utbk-ppu-simpulan",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Simpulan yang Didukung Bacaan",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Membedakan simpulan yang didukung teks dari spekulasi Menggunakan kuantor \"semua\", \"sebagian\", dan \"tidak semua\" dengan tepat Menilai keabsahan simpulan dari dua pernyataan atau lebih",
    "mentalModel": "Simpulan sah bila tidak ada kasus teks benar tetapi simpulan salah. Kuantor: \"sebagian\" tidak boleh menjadi \"semua\"; \"tidak semua\" = \"sebagian bukan\". Korelasi tidak menjadi sebab; sebab-akibat hanya sebatas yang disebut. Pilihan paling aman: cakupan dekat teks dan tanpa kata berlebihan.",
    "howToSteps": [
      {
        "title": "Simpulan harus didukung teks",
        "body": "Simpulan yang sah adalah pernyataan yang pasti benar jika seluruh isi teks benar. Jika masih ada kemungkinan teks benar tetapi simpulan salah, simpulan itu tidak didukung. Teks yang menyebut \"Survei terhadap 200 siswa menemukan 120 siswa lebih suka belajar malam, tetapi survei hanya di satu sekolah\" tidak mendukung simpulan \"semua siswa Indonesia suka belajar malam\". Pilihan yang terlalu luas, terlalu mutlak (\"pasti\", \"selalu\", \"tidak pernah\"), atau menambah sebab yang tidak disebut biasanya salah."
      },
      {
        "title": "Kuantor: semua, sebagian, tidak semua",
        "body": "\"Semua A adalah B\" berarti setiap anggota A termasuk B. \"Sebagian A adalah B\" berarti ada anggota A yang B, dan mungkin ada yang bukan B. \"Tidak semua A adalah B\" setara dengan \"sebagian A bukan B\". Dari \"Sebagian peserta lomba berasal dari luar kota\" dan \"Semua peserta luar kota menginap di asrama\" dapat disimpulkan \"Sebagian peserta lomba menginap di asrama\". Yang tidak sah: membalik \"semua\" menjadi \"semua\", atau menyimpulkan \"semua peserta luar kota adalah peserta lomba\" tanpa premis yang mendukungnya."
      },
      {
        "title": "Simpulan dari hubungan sebab dan syarat",
        "body": "Jika teks menyebut \"A menyebabkan B\", simpulan yang sah adalah \"B terjadi karena A\" dalam batas yang disebut teks, bukan \"A satu-satunya penyebab B\". Jika teks menyebut korelasi (\"A berkaitan dengan B\"), simpulan yang sah tetap \"berkaitan\", bukan \"menyebabkan\". Jika teks menyebut \"jika P maka Q\", simpulan yang sah mengikuti modus ponens/tollens; yang tidak sah adalah menegaskan konsekuen atau menolak anteseden."
      },
      {
        "title": "Strategi memilih simpulan",
        "body": "Uji setiap pilihan dengan pertanyaan: apakah ada satu kasus yang memenuhi teks tetapi melanggar pilihan ini? Jika ada, pilihan itu gugur. Buang pilihan yang memuat kata berlebihan (\"semua\", \"pasti\", \"hanya\") kecuali teks benar-benar menyatakannya. Pilihan yang paling aman biasanya yang cakupannya paling dekat dengan teks dan tidak menambah informasi baru."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Simpulan sah bila tidak ada kasus teks benar tetapi simpulan salah.",
        "note": "UTBK-SNBT · Simpulan yang Didukung Bacaan"
      }
    ],
    "workedExample": {
      "problem": "Teks: \"Sebagian peserta lomba berasal dari luar kota. Semua peserta luar kota menginap di asrama.\" Apa simpulan yang didukung?",
      "steps": [
        "Sebagian peserta lomba adalah peserta luar kota.",
        "Setiap peserta luar kota menginap di asrama.",
        "Maka sebagian peserta lomba (yaitu yang dari luar kota) menginap di asrama."
      ],
      "trap": "Menggeneralisasi hasil sampel kecil ke seluruh populasi.",
      "answer": "Sebagian peserta lomba menginap di asrama."
    },
    "proTips": [
      "Simpulan sah bila tidak ada kasus teks benar tetapi simpulan salah.",
      "Kuantor: \"sebagian\" tidak boleh menjadi \"semua\"; \"tidak semua\" = \"sebagian bukan\".",
      "Korelasi tidak menjadi sebab; sebab-akibat hanya sebatas yang disebut.",
      "Pilihan paling aman: cakupan dekat teks dan tanpa kata berlebihan.",
      "Menggeneralisasi hasil sampel kecil ke seluruh populasi."
    ],
    "quickCheck": {
      "question": "Dari teks 'Nadia memahami konsep dasar, kemudian menerapkan konsep dasar pada soal.' Kesimpulan yang sah adalah ?",
      "options": [
        "Nadia hanya menerapkan konsep dasar",
        "Nadia memahami dan menerapkan konsep dasar",
        "Tidak ada kesimpulan",
        "Konsep dasar salah"
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: kata 'kemudian' menunjukkan urutan. Langkah 2: teks mengarahkan pada memahami lalu menerapkan konsep dasar. Nadia memahami dan menerapkan konsep dasar."
    }
  },
  {
    "id": "utbk-pbm-gagasan",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Gagasan Utama, Simpulan, dan Kalimat Penjelas",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menentukan gagasan utama teks dan membedakannya dari detail Menilai kalimat penutup atau simpulan yang paling sesuai Mengenali hubungan sebab-akibat dan pertentangan dalam paragraf",
    "mentalModel": "Gagasan utama tetap berdiri walau detail dihapus. Simpulan tidak boleh menambah informasi baru. Kenali penanda sebab-akibat dan pertentangan untuk menentukan cakupan gagasan. Pilihan dengan \"semua\" atau \"pasti\" perlu dicurigai.",
    "howToSteps": [
      {
        "title": "Gagasan utama dan detail",
        "body": "Gagasan utama adalah inti yang mencakup seluruh isi teks. Kalimat yang menyatakannya dapat berada di awal, akhir, atau tersirat dari hubungan antarkalimat. Kalimat lain berfungsi menjelaskan, memberi contoh, atau menguatkan. Cara mengujinya: tanyakan apakah pernyataan itu masih benar jika seluruh kalimat penjelas dihapus. Gagasan utama tetap berdiri; detail kehilangan pijakan. Contoh: \"Membaca buku setiap hari memperkaya kosakata. Kosakata yang luas memudahkan seseorang memahami bacaan sulit.\" Gagasan utamanya adalah manfaat membaca setiap hari bagi keterampilan berbahasa, bukan \"bacaan sulit\" atau \"kosakata\"."
      },
      {
        "title": "Simpulan dan kalimat penutup",
        "body": "Simpulan adalah pernyataan yang ditarik dari isi teks dan tidak boleh menambah informasi baru. Simpulan sah bila tidak ada kemungkinan teks benar tetapi simpulan salah. Kalimat penutup yang baik menghubungkan sebab-akibat di teks lalu menyarankan hal yang sejalan. Untuk teks \"sampah menyumbat sungai → banjir\", penutup yang sesuai adalah saran menghindari membuang sampah ke sungai. Pilihan yang menambahkan sebab baru, melebih-lebihkan (\"semua\", \"pasti\"), atau membalik hubungan biasanya salah."
      },
      {
        "title": "Hubungan antarkalimat",
        "body": "Hubungan sebab-akibat ditandai \"karena\", \"akibatnya\", \"sehingga\". Pertentangan ditandai \"namun\", \"tetapi\", \"walaupun\". Penambahan ditandai \"selain itu\", \"juga\", sedangkan urutan ditandai \"lalu\", \"kemudian\". Teks yang menyebut dua pandangan biasanya memakai \"namun\" untuk membatasi pandangan pertama. Gagasan utamanya harus mencakup kedua sisi, bukan satu sisi saja. Kalimat yang tidak didukung teks (menambah fakta, angka, atau alasan baru) tidak boleh dipilih sebagai simpulan."
      },
      {
        "title": "Strategi menjawab",
        "body": "Baca cepat untuk menemukan topik. Kenali kalimat yang paling umum. Uji dengan menghapus detail. Untuk soal simpulan: cocokkan setiap pilihan dengan kalimat sumber. Garis bawahi kata penghubung yang membatasi (\"namun\", \"karena\"). Untuk soal hubungan dua kalimat: sebut hubungannya dalam satu kata, lalu cari bukti dari penanda atau isi."
      }
    ],
    "formulas": [
      {
        "name": "Simpulan dan kalimat penutup",
        "expr": "Untuk teks \"sampah menyumbat sungai → banjir\", penutup yang sesuai adalah saran menghindari membuang sampah ke sungai.",
        "note": "UTBK-SNBT · Gagasan Utama, Simpulan, dan Kalimat Penjelas"
      }
    ],
    "workedExample": {
      "problem": "Teks: \"Harga sayuran naik karena pasokan dari petani berkurang. Sebagian pembeli beralih ke pasar lain.\" Apa gagasan utama dan hubungan kedua kalimat?",
      "steps": [
        "Kalimat pertama menyebut sebab (pasokan berkurang) dan akibat harga naik.",
        "Kalimat kedua menyebut akibat lanjutan: pembeli beralih ke pasar lain.",
        "Gagasan utamanya: kelangkaan pasokan mendorong kenaikan harga dan peralihan pembeli. Hubungannya sebab-akibat."
      ],
      "trap": "Memilih detail menarik sebagai gagasan utama.",
      "answer": "Gagasan utama: kelangkaan pasokan menaikkan harga; hubungannya sebab-akibat."
    },
    "proTips": [
      "Gagasan utama tetap berdiri walau detail dihapus.",
      "Simpulan tidak boleh menambah informasi baru.",
      "Kenali penanda sebab-akibat dan pertentangan untuk menentukan cakupan gagasan.",
      "Pilihan dengan \"semua\" atau \"pasti\" perlu dicurigai.",
      "Memilih detail menarik sebagai gagasan utama."
    ],
    "quickCheck": {
      "question": "Dari kalimat 'Anak-anak yang membaca setidaknya 20 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit.', gagasan utama adalah ?",
      "options": [
        "Tidak ada informasi yang dapat disimpulkan.",
        "Anak-anak yang membaca kurang dari 5 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit.",
        "Anak-anak yang membaca kurang dari 5 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca setidaknya 20 menit.",
        "Anak-anak yang membaca setidaknya 20 menit memiliki nilai bacaan lebih tinggi daripada anak yang membaca kurang dari 5 menit."
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: identifikasi perbedaan rata-rata nilai bacaan antara kelompok pembacaan. Langkah 2: pilih isi yang berlaku untuk kelompok siswa, bukan detail kecil. Gagasan utama menyatakan perbedaan rata-rata nilai bacaan antara kelompok pembacaan."
    }
  },
  {
    "id": "utbk-pbm-susunan",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Susunan Kalimat, Kohesi, dan Kalimat Efektif",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menyusun kalimat dan paragraf yang logis serta kohesif Memperbaiki kalimat tidak efektif (pemborosan, subjek ganda, konjungsi ganda) Mengidentifikasi kalimat lengkap dan urutan paragraf eksposisi/deskripsi",
    "mentalModel": "Kalimat lengkap punya subjek dan predikat; keterangan \"bagi ...\" tidak menggantikan subjek. Hemat: hapus kata bermakna ganda dan pengulangan yang tidak perlu. Kohesi: rujukan jelas, penanda hubungan tepat. Eksposisi: pengertian → rincian → masalah → simpulan.",
    "howToSteps": [
      {
        "title": "Struktur kalimat dasar",
        "body": "Kalimat lengkap memiliki subjek dan predikat. Keterangan boleh ditambah, tetapi tidak menggantikan subjek. Kalimat \"Bagi siswa yang tidak membawa kartu, harus melapor ke guru\" tidak bersubjek; perbaikannya: \"Siswa yang tidak membawa kartu harus melapor ke guru.\" Klausa \"Siswa yang membaca buku\" berinti \"siswa\" dan berfungsi sebagai subjek. Predikatnya bisa berupa frasa kerja (\"biasanya lebih mudah memahami\") atau frasa nominal. Konjungsi intrakalimat tidak dipasangkan dengan pasangan tidak baku. \"Karena hujan deras, acara ditunda\" benar; \"Karena hujan deras, maka acara ditunda\" boros karena \"karena\" dan \"maka\" sama-sama menandai sebab-akibat."
      },
      {
        "title": "Kalimat efektif: hemat, jelas, tepat",
        "body": "Pemborosan terjadi jika dua kata bermakna sama dipakai bersamaan: \"mundur ke belakang\", \"para siswa-siswa\", \"saling tolong-menolong di antara satu sama lain\", \"akhirnya ... karena ...\". Subjek yang jelas menghindari pengulangan tidak perlu. \"Ia berangkat ke sekolah, lalu ia mengerjakan tugas\" lebih hemat menjadi \"Ia berangkat ke sekolah, lalu mengerjakan tugas.\" Hati-hati menghilangkan bagian yang justru menopang makna. Menghapus subjek utama (\"mengatakan bahwa dia tidak setuju\") membuat kalimat tidak jelas; yang boleh dihapus adalah \"bahwa\" agar lebih ringkas."
      },
      {
        "title": "Kohesi dan urutan paragraf",
        "body": "Kohesi dijaga melalui rujukan (ia, itu, tersebut), pengulangan kata kunci secara hemat, dan penanda hubungan (karena, namun, selain itu, kemudian). Paragraf eksposisi lazimnya: pengertian → rincian/manfaat → masalah → simpulan. Kesimpulan tidak diletakkan di awal. Paragraf deskripsi mengikuti urutan ruang (dekat ke jauh atau dari satu sisi ke sisi lain) agar pembaca dapat membayangkan objek secara utuh."
      },
      {
        "title": "Strategi menjawab soal susunan",
        "body": "Baca pilihan secara utuh dan cari yang paling hemat tanpa mengubah makna. Tandai kata yang bermakna ganda: \"sangat amat\", \"agar supaya\", \"sebab karena\", \"naik ke atas\". Untuk soal urutan kalimat: temukan kalimat pembuka (paling umum), kalimat penutup (simpulan/saran), lalu susun rincian di antaranya."
      }
    ],
    "formulas": [
      {
        "name": "Kohesi dan urutan paragraf",
        "expr": "Paragraf eksposisi lazimnya: pengertian → rincian/manfaat → masalah → simpulan.",
        "note": "UTBK-SNBT · Susunan Kalimat, Kohesi, dan Kalimat Efektif"
      }
    ],
    "workedExample": {
      "problem": "Kalimat \"Para siswa-siswa mengikuti lomba.\" Apa kesalahannya dan bagaimana perbaikannya?",
      "steps": [
        "Kata \"para\" sudah menyatakan jamak.",
        "Reduplikasi \"siswa-siswa\" juga menyatakan jamak.",
        "Cukup salah satu: \"Para siswa mengikuti lomba\" atau \"Siswa-siswa mengikuti lomba.\""
      ],
      "trap": "Memakai \"karena ... maka ...\" atau \"walaupun ... tetapi ...\" sekaligus.",
      "answer": "Kesalahannya pemakaian ganda penanda jamak; perbaikan: \"Para siswa mengikuti lomba.\""
    },
    "proTips": [
      "Kalimat lengkap punya subjek dan predikat; keterangan \"bagi ...\" tidak menggantikan subjek.",
      "Hemat: hapus kata bermakna ganda dan pengulangan yang tidak perlu.",
      "Kohesi: rujukan jelas, penanda hubungan tepat.",
      "Eksposisi: pengertian → rincian → masalah → simpulan.",
      "Memakai \"karena ... maka ...\" atau \"walaupun ... tetapi ...\" sekaligus."
    ],
    "quickCheck": {
      "question": "Susunan kalimat dari konteks di atas benar?",
      "options": [
        "Objek, keterangan, predikat, subjek.",
        "Subjek, predikat, objek, keterangan.",
        "Subjek, keterangan, predikat, objek.",
        "Keterangan, predikat, subjek, objek."
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: subjek 'Guru', keterangan 'hasil ujian pelajar', predikat 'menilai', objek 'tabel rata-rata'. Langkah 2: urutan yang benar adalah subjek, keterangan, predikat, objek. Susunan subjek, keterangan, predikat, objek benar."
    }
  },
  {
    "id": "utbk-pbm-sunting",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Ejaan, Diksi, dan Penyuntingan Kalimat",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Mengenali bentuk kata baku dan tidak baku Menyunting kalimat tidak efektif dengan tepat Memilih diksi (kata) yang paling sesuai konteks",
    "mentalModel": "Kata baku: aktivitas, analisis, praktik, kualitas, objek, subjek. Hindari pengulangan makna: mundur ke belakang, para siswa-siswa, saling tolong-menolong. Konjungsi ganda (\"karena ... maka ...\") tidak baku. Kalimat tanpa subjek karena \"bagi ...\" perlu diperbaiki.",
    "howToSteps": [
      {
        "title": "Kata baku dan ejaan",
        "body": "Kata baku mengikuti kaidah bahasa Indonesia. Contoh: \"aktivitas\" (bukan \"aktifitas\"), \"analisis\", \"objek\", \"subjek\", \"praktik\", \"kualitas\", \"sistem\". Kata serapan dari bahasa asing disesuaikan ejaannya. Pilihan yang meniru bunyi (\"aktipitas\") atau bentuk tidak lazim (\"aktiviti\") tidak baku. Huruf kapital dipakai untuk nama diri, awal kalimat, dan singkatan tertentu; bukan untuk kata biasa seperti \"lomba\" atau \"kartu\"."
      },
      {
        "title": "Diksi dan makna yang berlebihan",
        "body": "Kata yang maknanya sudah terkandung dalam kata lain tidak perlu ditambah: \"mundur ke belakang\", \"naik ke atas\", \"turun ke bawah\", \"saling tolong-menolong di antara satu sama lain\". Frasa baku tertentu harus dihafal: \"sepakat bulat\", \"disepakati bulat\", \"sama sekali\", \"pada dasarnya\". \"Bulat-bulat\" atau \"pembulatan\" mengubah makna. Pilih kata yang paling sederhana dan sesuai konteks; sinonim tidak selalu dapat saling menggantikan."
      },
      {
        "title": "Menyunting kalimat",
        "body": "Langkah: (1) tentukan subjek dan predikat; (2) hapus kata berulang yang tidak perlu; (3) hapus konjungsi ganda; (4) pastikan hubungan logis tetap utuh. Konjungsi \"bahwa\" dapat dihilangkan bila klausa sesudahnya sudah jelas: \"Ia mengatakan dia tidak setuju.\" Menghilangkan subjek \"Ia\" justru merusak struktur. Jika ragu, bacakan kalimat secara utuh: kalimat efektif terdengar langsung, tidak berbelit, dan tidak mengulang makna."
      },
      {
        "title": "Strategi menjawab",
        "body": "Untuk soal \"manakah yang baku\": buang pilihan yang menambah huruf/suku kata tidak lazim. Untuk soal \"apa alasannya\": cari konsep yang diuji (ganda jamak, makna berulang, konjungsi ganda, tidak bersubjek). Untuk soal \"bagian yang dihapus\": pilih kata yang mengulang makna kata lain dalam kalimat yang sama."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Kata baku: aktivitas, analisis, praktik, kualitas, objek, subjek.",
        "note": "UTBK-SNBT · Ejaan, Diksi, dan Penyuntingan Kalimat"
      }
    ],
    "workedExample": {
      "problem": "Manakah penulisan kata yang baku: \"aktivitas\" atau \"aktifitas\"?",
      "steps": [
        "Kata ini diserap dari \"activity\".",
        "Bentuk baku dalam bahasa Indonesia adalah \"aktivitas\".",
        "\"Aktifitas\" muncul karena pengaruh kata \"aktif\", tetapi bukan bentuk baku."
      ],
      "trap": "Memilih \"aktifitas\" karena mengira mengikuti \"aktif\".",
      "answer": "Penulisan baku: aktivitas."
    },
    "proTips": [
      "Kata baku: aktivitas, analisis, praktik, kualitas, objek, subjek.",
      "Hindari pengulangan makna: mundur ke belakang, para siswa-siswa, saling tolong-menolong.",
      "Konjungsi ganda (\"karena ... maka ...\") tidak baku.",
      "Kalimat tanpa subjek karena \"bagi ...\" perlu diperbaiki.",
      "Memilih \"aktifitas\" karena mengira mengikuti \"aktif\"."
    ],
    "quickCheck": {
      "question": "Kalimat dari konteks di atas apakah kalimat efektif?",
      "options": [
        "Kalimat tidak memperhatikan struktur.",
        "Kalimat jelas, tepat, dan mudah dipahami.",
        "Kalimat membuang kata keterangan.",
        "Kalimat berisi kata sinonim."
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: kalimat jelas, tepat, dan mudah dipahami. Langkah 2: struktur kalimat standar terpasang. Kalimat jelas, tepat, dan mudah dipahami."
    }
  },
  {
    "id": "utbk-pk-bilangan",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Bilangan: Aritmetika, Rasio, dan Persen",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menerapkan urutan operasi dan operasi bilangan negatif Menyelesaikan soal rasio, proporsi, dan persen termasuk diskon/pajak berurutan Memeriksa kewajaran jawaban",
    "mentalModel": "Urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang. Rasio: cari satu bagian = total ÷ jumlah bagian. Persen: ubah ke desimal; diskon/pajak berurutan dari harga terbaru. Persamaan: kerjakan terbalik, lalu cek dengan substitusi.",
    "howToSteps": [
      {
        "title": "Urutan operasi dan bilangan negatif",
        "body": "Urutan: kurung → pangkat/akar → kali/bagi (kiri ke kanan) → tambah/kurang (kiri ke kanan). Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20. Perkalian dua bilangan negatif positif: (−4) × (−3) = 12. Mengurangi bilangan negatif sama dengan menambah: 5 − (−2) = 7. Pangkat berarti perkalian berulang: 3⁴ = 81, bukan 12. Faktorial 5! = 5 × 4 × 3 × 2 × 1 = 120."
      },
      {
        "title": "Rasio dan proporsi",
        "body": "Rasio a : b disederhanakan dengan membagi keduanya dengan FPB. Jika rasio 3 : 5 dengan jumlah 40, total bagian 8, satu bagian 5, sehingga laki-laki 3 × 5 = 15. Proporsi dua perbandingan sama: a/b = c/d → ad = bc. Gunakan untuk mencari nilai tak diketahui. Perhatikan apa yang ditanyakan: bagian, selisih bagian, atau total."
      },
      {
        "title": "Persen, diskon, dan pajak",
        "body": "Persen = per seratus. 3/4 = 75%, 0,625 = 625/1000 = 5/8. Jika 60% dari x = 18, maka x = 18 ÷ 0,6 = 30. Diskon dan pajak berurutan dihitung dari harga terbaru: 80.000 diskon 15% → 68.000; pajak 10% → 74.800. Persentase kenaikan = (nilai baru − nilai lama) ÷ nilai lama × 100%."
      },
      {
        "title": "Jika diketahui hasil, cari bilangan awal",
        "body": "Soal \"bilangan dikalikan 4 lalu dikurangi 6 hasilnya 30\" dimodelkan sebagai 4x − 6 = 30 → 4x = 36 → x = 9. Kerjakan dengan urutan terbalik: tambahkan 6, lalu bagi 4. Ini setara dengan menuliskan persamaan. Selalu cek: 4(9) − 6 = 30, sesuai."
      }
    ],
    "formulas": [
      {
        "name": "Urutan operasi dan bilangan negatif",
        "expr": "Urutan: kurung → pangkat/akar → kali/bagi (kiri ke kanan) → tambah/kurang (kiri ke kanan).",
        "note": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen"
      },
      {
        "name": "Urutan operasi dan bilangan negatif",
        "expr": "Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20.",
        "note": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen"
      },
      {
        "name": "Urutan operasi dan bilangan negatif",
        "expr": "Perkalian dua bilangan negatif positif: (−4) × (−3) = 12.",
        "note": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen"
      }
    ],
    "workedExample": {
      "problem": "Sebuah barang berharga Rp 80.000 didiskon 15%, lalu dikenai pajak 10% dari harga setelah diskon. Berapa harga akhirnya?",
      "steps": [
        "Harga setelah diskon = 80.000 × 0,85 = 68.000.",
        "Pajak = 10% × 68.000 = 6.800.",
        "Harga akhir = 68.000 + 6.800 = 74.800."
      ],
      "trap": "Mengerjakan penjumlahan/pengurangan sebelum perkalian/pembagian.",
      "answer": "Harga akhir Rp 74.800."
    },
    "proTips": [
      "Urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang.",
      "Rasio: cari satu bagian = total ÷ jumlah bagian.",
      "Persen: ubah ke desimal; diskon/pajak berurutan dari harga terbaru.",
      "Persamaan: kerjakan terbalik, lalu cek dengan substitusi.",
      "Mengerjakan penjumlahan/pengurangan sebelum perkalian/pembagian."
    ],
    "quickCheck": {
      "question": "Perhitungan 12 + 8 × 5 menghasilkan ?",
      "options": [
        "56",
        "92",
        "52",
        "40"
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: hitung perkalian terlebih dahulu, 8 × 5 = 40. Langkah 2: hitung penjumlahan, 12 + 40 = 52. Hasilnya 52."
    }
  },
  {
    "id": "utbk-pk-aljabar",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Aljabar: Persamaan, Fungsi, dan Sistem Persamaan",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menyelesaikan persamaan linear satu variabel Menghitung nilai fungsi termasuk dengan input negatif Menyelesaikan sistem dua persamaan linear",
    "mentalModel": "Persamaan: operasi sama di kedua ruas, lalu cek. Fungsi: ganti x dengan input termasuk tandanya. Sistem: eliminasi dengan menjumlah/mengurang, atau substitusi. Tulis model persamaan dari kalimat soal sebelum menghitung.",
    "howToSteps": [
      {
        "title": "Persamaan linear satu variabel",
        "body": "Langkah: kumpulkan variabel di satu ruas dan konstanta di ruas lain, dengan operasi yang sama di kedua ruas. Contoh: 2x + 3 = 4x − 7 → 3 + 7 = 4x − 2x → 10 = 2x → x = 5. Saat memindahkan suku, tandanya berubah. Kesalahan tanda adalah penyebab kesalahan tersering. Setelah mendapat nilai, substitusikan kembali ke persamaan awal untuk memeriksa."
      },
      {
        "title": "Nilai fungsi",
        "body": "f(x) = rumus, nilai f(a) dihitung dengan mengganti setiap x dengan a. Untuk f(x) = 5 − 2x, f(−3) = 5 − 2(−3) = 5 + 6 = 11. Tanda negatif pada input ikut dikalikan. (−2)² = 4, bukan −4, dan −2(−2) = +4. Fungsi kuadrat f(x) = x² − 2x: f(0) = 0, f(3) = 9 − 6 = 3, f(−2) = 4 + 4 = 8."
      },
      {
        "title": "Sistem persamaan linear dua variabel",
        "body": "Eliminasi: jumlahkan atau kurangkan persamaan agar satu variabel hilang. Untuk x + y = 12 dan x − y = 4, jumlahkan → 2x = 16 → x = 8, lalu y = 4. Substitusi: nyatakan satu variabel dari satu persamaan, lalu masukkan ke persamaan lain. Solusi harus memenuhi kedua persamaan; cek selalu."
      },
      {
        "title": "Strategi dan verifikasi",
        "body": "Tulis persamaan dari kalimat soal sebelum menghitung. Untuk \"bilangan dikali 4 lalu dikurangi 6 hasilnya 30\": 4x − 6 = 30. Kerjakan operasi kebalikan secara berurutan: +6 lalu ÷4. Gunakan pilihan jawaban sebagai pemeriksaan cepat: substitusikan setiap pilihan ke persamaan."
      }
    ],
    "formulas": [
      {
        "name": "Persamaan linear satu variabel",
        "expr": "Contoh: 2x + 3 = 4x − 7 → 3 + 7 = 4x − 2x → 10 = 2x → x = 5.",
        "note": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan"
      },
      {
        "name": "Nilai fungsi",
        "expr": "f(x) = rumus, nilai f(a) dihitung dengan mengganti setiap x dengan a.",
        "note": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan"
      },
      {
        "name": "Nilai fungsi",
        "expr": "Untuk f(x) = 5 − 2x, f(−3) = 5 − 2(−3) = 5 + 6 = 11.",
        "note": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan"
      }
    ],
    "workedExample": {
      "problem": "Jika 2x + 3 = 4x − 7, maka nilai x adalah?",
      "steps": [
        "Kumpulkan x di kanan: 3 + 7 = 4x − 2x.",
        "10 = 2x → x = 5.",
        "Cek: 2(5) + 3 = 13; 4(5) − 7 = 13, sesuai."
      ],
      "trap": "Salah tanda saat memindahkan suku ke ruas lain.",
      "answer": "x = 5."
    },
    "proTips": [
      "Persamaan: operasi sama di kedua ruas, lalu cek.",
      "Fungsi: ganti x dengan input termasuk tandanya.",
      "Sistem: eliminasi dengan menjumlah/mengurang, atau substitusi.",
      "Tulis model persamaan dari kalimat soal sebelum menghitung.",
      "Salah tanda saat memindahkan suku ke ruas lain."
    ],
    "quickCheck": {
      "question": "Persamaan 2x + 6 = 14 memiliki solusi x = ?",
      "options": [
        "3",
        "4",
        "7",
        "6"
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: kurangi 6 dari kedua sisi, 2x = 8. Langkah 2: bagi 2, x = 4. x = 4."
    }
  },
  {
    "id": "utbk-pk-geometri",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Geometri: Keliling, Luas, dan Sifat Bangun",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menghitung keliling dan luas persegi, persegi panjang, segitiga, dan lingkaran Menggunakan sifat bangun (sudut, sisi, simetri) untuk menilai pernyataan Menerapkan teorema Pythagoras pada segitiga siku-siku",
    "mentalModel": "Keliling persegi panjang 2(p + l); luas p × l; luas segitiga ½ × alas × tinggi. Persegi: 4 sisi sama, 4 sudut siku-siku; jajar genjang: sudut tidak harus siku-siku. Pythagoras: a² + b² = c² untuk segitiga siku-siku. Cek satuan: panjang (cm) vs luas (cm²).",
    "howToSteps": [
      {
        "title": "Keliling dan luas bangun datar",
        "body": "Persegi: keliling 4s, luas s². Persegi panjang: keliling 2(p + l), luas p × l. Segitiga: keliling jumlah sisi, luas ½ × alas × tinggi. Lingkaran: keliling 2πr, luas πr². Gunakan π = 22/7 atau 3,14 sesuai petunjuk soal. Tinggi segitiga harus tegak lurus alas. Jika yang diketahui sisi miring, hitung tinggi dengan Pythagoras lebih dulu."
      },
      {
        "title": "Sifat bangun",
        "body": "Persegi memiliki empat sisi sama, empat sudut siku-siku, dan dua diagonal sama panjang yang saling tegak lurus. Persegi panjang memiliki sisi berhadapan sama dan empat sudut siku-siku. Segitiga sama kaki memiliki dua sisi sama dan dua sudut alas sama; segitiga sama sisi memiliki tiga sudut 60°. Jumlah sudut segitiga 180°. Jajar genjang: sisi berhadapan sejajar dan sama, tetapi sudutnya tidak harus siku-siku. Trapesium: tepat satu pasang sisi sejajar."
      },
      {
        "title": "Pythagoras",
        "body": "Pada segitiga siku-siku: a² + b² = c², dengan c sisi miring (hipotenusa). Jika a = 6 dan b = 8, c = √(36 + 64) = √100 = 10. Tripel Pythagoras yang sering muncul: 3-4-5, 5-12-13, 6-8-10, 8-15-17, 7-24-25. Rumus berlaku hanya untuk segitiga siku-siku; jangan gunakan untuk sembarang segitiga."
      },
      {
        "title": "Strategi menjawab",
        "body": "Gambar sketsa dan tandai ukuran yang diketahui. Pastikan rumus yang dipakai sesuai: keliling vs luas, satuan panjang vs satuan luas. Untuk soal \"benar atau salah\", uji pernyataan satu per satu dengan definisi, bukan dengan kesan."
      }
    ],
    "formulas": [
      {
        "name": "Keliling dan luas bangun datar",
        "expr": "Gunakan π = 22/7 atau 3,14 sesuai petunjuk soal.",
        "note": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun"
      },
      {
        "name": "Pythagoras",
        "expr": "Pada segitiga siku-siku: a² + b² = c², dengan c sisi miring (hipotenusa).",
        "note": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun"
      },
      {
        "name": "Pythagoras",
        "expr": "Jika a = 6 dan b = 8, c = √(36 + 64) = √100 = 10.",
        "note": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun"
      }
    ],
    "workedExample": {
      "problem": "Keliling persegi panjang dengan panjang 12 cm dan lebar 5 cm adalah?",
      "steps": [
        "Keliling = 2 × (panjang + lebar).",
        "= 2 × (12 + 5) = 2 × 17 = 34 cm."
      ],
      "trap": "Menghitung luas ketika yang diminta keliling (mengalikan 12 × 5 untuk keliling).",
      "answer": "Kelilingnya 34 cm."
    },
    "proTips": [
      "Keliling persegi panjang 2(p + l); luas p × l; luas segitiga ½ × alas × tinggi.",
      "Persegi: 4 sisi sama, 4 sudut siku-siku; jajar genjang: sudut tidak harus siku-siku.",
      "Pythagoras: a² + b² = c² untuk segitiga siku-siku.",
      "Cek satuan: panjang (cm) vs luas (cm²).",
      "Menghitung luas ketika yang diminta keliling (mengalikan 12 × 5 untuk keliling)."
    ],
    "quickCheck": {
      "question": "Keliling persegi dengan sisi 6 cm adalah ?",
      "options": [
        "18 cm",
        "24 cm",
        "36 cm",
        "6 cm"
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: keliling persegi adalah jumlah sisi dikalikan 4. Langkah 2: keliling = 4 × 6 = 24 cm. Keliling 24 cm."
    }
  },
  {
    "id": "utbk-pk-data",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Statistika dan Probabilitas",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menghitung rata-rata, median, dan modus Menentukan peluang kejadian sederhana Membaca tabel/grafik sederhana dengan tepat",
    "mentalModel": "Rata-rata = jumlah ÷ banyak data. Median: urutkan dulu, ambil nilai tengah. Modus: nilai yang paling sering muncul. Peluang = kejadian diinginkan ÷ semua kemungkinan (0 ≤ P ≤ 1).",
    "howToSteps": [
      {
        "title": "Ukuran pemusatan",
        "body": "Rata-rata = jumlah seluruh data ÷ banyak data. Untuk 4, 9, 2, 7, 5: jumlah 27, banyak 5, rata-rata 5,4. Median = nilai tengah setelah data diurutkan. Untuk 4, 9, 2, 7, 5 → urut 2, 4, 5, 7, 9 → median 5. Jika banyak data genap, median rata-rata dua nilai tengah. Modus = nilai yang paling sering muncul. Untuk 3, 5, 5, 2, 5, 7 → modus 5 (muncul 3 kali)."
      },
      {
        "title": "Probabilitas sederhana",
        "body": "Peluang = banyak kejadian yang diinginkan ÷ banyak kemungkinan. Dadu: 6 kemungkinan. Peluang angka lebih dari 4 (yaitu 5 atau 6) = 2/6 = 1/3. Peluang selalu antara 0 dan 1. Kejadian pasti 1, kejadian mustahil 0. Untuk dua kejadian saling lepas: P(A atau B) = P(A) + P(B)."
      },
      {
        "title": "Membaca data dan tabel",
        "body": "Perhatikan judul, satuan, dan periode data sebelum menghitung. Jika data disajikan dalam kelas (rentang), gunakan titik tengah untuk perkiraan rata-rata. Hati-hati dengan persentase: \"naik 12%\" dari tahun sebelumnya mengacu pada nilai tahun sebelumnya."
      },
      {
        "title": "Strategi menjawab",
        "body": "Urutkan data lebih dulu untuk median; hitung kemunculan untuk modus; bagi jumlah dengan banyak data untuk rata-rata. Pada soal peluang, daftar semua kemungkinan yang ada lalu hitung yang diinginkan. Cek kewajaran hasil: rata-rata harus di antara nilai terkecil dan terbesar."
      }
    ],
    "formulas": [
      {
        "name": "Ukuran pemusatan",
        "expr": "Rata-rata = jumlah seluruh data ÷ banyak data.",
        "note": "UTBK-SNBT · Statistika dan Probabilitas"
      },
      {
        "name": "Ukuran pemusatan",
        "expr": "Median = nilai tengah setelah data diurutkan.",
        "note": "UTBK-SNBT · Statistika dan Probabilitas"
      },
      {
        "name": "Ukuran pemusatan",
        "expr": "Untuk 4, 9, 2, 7, 5 → urut 2, 4, 5, 7, 9 → median 5.",
        "note": "UTBK-SNBT · Statistika dan Probabilitas"
      }
    ],
    "workedExample": {
      "problem": "Tentukan median dan modus dari data 4, 9, 2, 7, 5.",
      "steps": [
        "Urutkan: 2, 4, 5, 7, 9.",
        "Median = nilai tengah (data ke-3) = 5.",
        "Semua nilai muncul satu kali, jadi modus tidak ada."
      ],
      "trap": "Menentukan median tanpa mengurutkan data.",
      "answer": "Median 5; tidak ada modus."
    },
    "proTips": [
      "Rata-rata = jumlah ÷ banyak data.",
      "Median: urutkan dulu, ambil nilai tengah.",
      "Modus: nilai yang paling sering muncul.",
      "Peluang = kejadian diinginkan ÷ semua kemungkinan (0 ≤ P ≤ 1).",
      "Menentukan median tanpa mengurutkan data."
    ],
    "quickCheck": {
      "question": "Rata-rata data 2, 4, 6, 8, 10 adalah ?",
      "options": [
        "30",
        "10",
        "2",
        "6"
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: jumlah data 2 + 4 + 6 + 8 + 10 = 30. Langkah 2: rata-rata = 30 ÷ 5 = 6. Rata-rata 6."
    }
  },
  {
    "id": "utbk-lip-informasi",
    "track": "utbk",
    "pillar": "Scientific Inquiry",
    "title": "Membaca Bukti dalam Teks Sains",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menemukan informasi yang secara eksplisit didukung teks sains Membedakan apa yang diukur, oleh siapa, dan dalam kondisi apa Menolak tafsiran yang tidak didukung data",
    "mentalModel": "Bukti sains: apa yang diukur, siapa, kondisi apa. Bedakan informasi eksplisit dari tafsiran yang ditambahkan. Waspadai \"semua/pasti\" dan generalisasi dari sampel kecil. Catatan keterbatasan penulis adalah petunjuk jawaban aman.",
    "howToSteps": [
      {
        "title": "Apa itu bukti dalam teks sains",
        "body": "Bukti dalam teks sains berupa data yang dapat diverifikasi: angka, hasil pengukuran, prosedur eksperimen, atau pernyataan yang disertai sumber. Pernyataan tanpa angka atau rujukan adalah klaim yang perlu diuji. Saat membaca, catat tiga hal: apa yang diukur, siapa yang diteliti, dan dalam kondisi apa. Tanpa ketiganya, angka mudah disalahartikan. Perhatikan istilah jumlah: \"naik 12%\" berbeda dari \"12 kali lipat\"; \"dua kali lebih tinggi\" kadang ambigu sehingga perlu dibaca dari konteks."
      },
      {
        "title": "Membedakan informasi dan tafsiran",
        "body": "Informasi adalah apa yang tertulis langsung. Tafsiran adalah hubungan yang kita tambahkan, misalnya sebab-akibat yang tidak dinyatakan teks. Jika teks menyebut \"kelompok dengan air filtrasi lebih jarang diare\", yang didukung adalah perbandingan itu — bukan klaim bahwa air filtrasi menyembuhkan semua penyakit. Pilihan yang menambah fakta (jumlah, waktu, tempat, sebab) di luar teks biasanya tidak didukung."
      },
      {
        "title": "Kehati-hatian dan keterbatasan penelitian",
        "body": "Teks yang menyebut \"belum diperiksa\", \"hanya mengukur persepsi diri\", atau \"perlu penelitian lanjutan\" menandakan penulis sadar akan keterbatasan. Pilihan jawaban yang menyadari keterbatasan itu lebih aman daripada pilihan yang terlalu yakin. Jika teks tidak menyebut sebab-akibat, simpulan \"menyebabkan\" atau \"satu-satunya penyebab\" tidak didukung."
      },
      {
        "title": "Strategi menjawab",
        "body": "Cari kalimat sumber untuk setiap pilihan; jika tidak ditemukan, pilihan itu gugur. Waspadai kata \"semua\", \"pasti\", \"tidak pernah\" karena jarang didukung data. Untuk soal angka: cocokkan persis dengan teks, termasuk satuan dan periode."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Bukti sains: apa yang diukur, siapa, kondisi apa.",
        "note": "UTBK-SNBT · Membaca Bukti dalam Teks Sains"
      }
    ],
    "workedExample": {
      "problem": "Berdasarkan teks, pernyataan mana yang didukung bukti?",
      "steps": [
        "Teks menyebut kelompok air filtrasi melaporkan diare lebih jarang.",
        "Kebalikannya, kelompok air sumur tanpa filtrasi lebih sering mengalami diare.",
        "Pernyataan yang didukung adalah yang menyebut perbandingan ini."
      ],
      "trap": "Menjawab dengan pengetahuan umum yang tidak ada di teks.",
      "answer": "Pernyataan yang didukung: kelompok tanpa filtrasi sakit lebih sering."
    },
    "proTips": [
      "Bukti sains: apa yang diukur, siapa, kondisi apa.",
      "Bedakan informasi eksplisit dari tafsiran yang ditambahkan.",
      "Waspadai \"semua/pasti\" dan generalisasi dari sampel kecil.",
      "Catatan keterbatasan penulis adalah petunjuk jawaban aman.",
      "Menjawab dengan pengetahuan umum yang tidak ada di teks."
    ],
    "quickCheck": {
      "question": "Berdasarkan teks, pernyataan mana yang didukung bukti?",
      "options": [
        "Tanaman tanpa cahaya tumbuh lebih cepat dari tanaman yang diberi cahaya tambahan.",
        "Tanaman yang diberi cahaya tambahan tumbuh lebih cepat daripada kontrol.",
        "Peneliti membuktikan bahwa cahaya lampu menyebabkan pertumbuhan lebih cepat.",
        "Tanaman yang diberi cahaya tambahan dan kontrol tumbuh dengan selisih yang sama."
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: teks menyebutkan perbedaan tumbuh antara kelompok yang diberi cahaya tambahan dan kontrol. Langkah 2: pernyataan a didukung oleh data pada teks. Pernyataan yang didukung: tanaman yang diberi cahaya tambahan tumbuh lebih cepat daripada kontrol."
    }
  },
  {
    "id": "utbk-lip-inferensi",
    "track": "utbk",
    "pillar": "Scientific Inquiry",
    "title": "Inferensi dalam Teks Sosial-Humaniora",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menarik simpulan yang didukung pernyataan dan data teks Mengenali pola hubungan antarfenomena dalam teks sosial Menghindari simpulan yang melampaui bukti",
    "mentalModel": "Inferensi = gabungan beberapa pernyataan teks, bukan satu kalimat. \"Setelah\" ≠ \"karena\"; cek apakah sebab disebut. Korelasi hanya mendukung \"berkaitan\". Pilih pilihan paling hati-hati yang berpijak pada teks.",
    "howToSteps": [
      {
        "title": "Inferensi dari teks sosial-humaniora",
        "body": "Teks sosial-humaniora memuat pernyataan, data survei, opini, dan pengamatan. Inferensi adalah kesimpulan yang ditarik dari gabungan beberapa pernyataan, bukan dari satu kalimat saja. Inferensi sah jika semua pernyataan pendukungnya benar dan hubungannya logis. Jika salah satu pilihan membutuhkan asumsi tambahan, pilihan itu tidak sah. Contoh: jika \"penjualan ikan meningkat setelah pasar dibangun\" dan \"sebelumnya warga berjualan di pinggir jalan\", inferensi yang sah adalah pasar menyediakan tempat yang lebih teratur — bukan \"pasar satu-satunya penyebab\"."
      },
      {
        "title": "Pola dan korelasi",
        "body": "Pola muncul ketika kelompok atau kondisi yang sama menunjukkan hasil yang sama berulang kali. Dua kelompok dengan hasil berbeda menunjukkan adanya kaitan, bukan sebab-akibat pasti. Teks yang menyebut dua peneliti memeriksa data sama tetapi menyimpulkan berbeda menunjukkan bahwa penafsiran bergantung pada dasar penilaian. Pilihan yang menyebut \"pasti\", \"selalu\", atau \"membuktikan\" biasanya melampaui bukti korelasi."
      },
      {
        "title": "Kesimpulan yang didukung",
        "body": "Kesimpulan yang didukung harus dapat dilacak ke kalimat tertentu dalam teks. Tandai kata kunci: \"setelah\", \"namun\", \"sebelumnya\", \"hanya\", \"tidak semua\". Kata \"setelah\" menunjukkan urutan waktu, bukan sebab-akibat. Teks harus menyebut sebab secara eksplisit atau lewat mekanisme. Jika teks menyebut \"belum menyimpulkan penyebab\", inferensi yang menyebut penyebab pasti salah."
      },
      {
        "title": "Strategi menjawab",
        "body": "Gabungkan dua atau tiga kalimat untuk setiap pilihan dan lihat apakah simpulannya niscaya. Tolak pilihan yang hanya benar secara umum tetapi tidak berpijak pada teks. Pilih pilihan yang paling hati-hati dan cakupannya paling dekat dengan teks."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Inferensi = gabungan beberapa pernyataan teks, bukan satu kalimat.",
        "note": "UTBK-SNBT · Inferensi dalam Teks Sosial-Humaniora"
      }
    ],
    "workedExample": {
      "problem": "Teks: \"Sebuah desa mencatat penjualan ikan meningkat setelah pasar dibangun. Sebelumnya, warga menjual ikan di pinggir jalan. Setelah pasar berdiri, pembeli dari desa lain mulai datang.\" Apa inferensi yang didukung?",
      "steps": [
        "Teks menyebut tempat berjualan berubah dari pinggir jalan ke pasar.",
        "Pembeli dari desa lain mulai datang setelah pasar berdiri.",
        "Inferensi yang didukung: pasar menyediakan tempat lebih teratur dan menarik pembeli luar — bukan \"pasar satu-satunya penyebab kenaikan\"."
      ],
      "trap": "Membaca \"setelah\" sebagai \"karena\".",
      "answer": "Pasar menyediakan tempat berjualan lebih teratur dan menarik pembeli dari desa lain."
    },
    "proTips": [
      "Inferensi = gabungan beberapa pernyataan teks, bukan satu kalimat.",
      "\"Setelah\" ≠ \"karena\"; cek apakah sebab disebut.",
      "Korelasi hanya mendukung \"berkaitan\".",
      "Pilih pilihan paling hati-hati yang berpijak pada teks.",
      "Membaca \"setelah\" sebagai \"karena\"."
    ],
    "quickCheck": {
      "question": "Apa bukti yang mendukung pernyataan survei tentang kelas literasi?",
      "options": [
        "Survei dilakukan pada 200 warga kota.",
        "Penduduk yang mengikuti kelas melaporkan perubahan persepsi.",
        "Mayoritas warga kota tidak mengikuti kelas.",
        "Kelas literasi hanya untuk warga kota."
      ],
      "correctIndex": 1,
      "explanation": "Langkah 1: teks menyebutkan 20 warga yang tidak mengikuti kelas dan tidak berubah. Langkah 2: pernyataan a didukung pola kelompok yang mengikuti kelas. Bukti yang didukung: penduduk yang mengikuti kelas melaporkan perubahan persepsi."
    }
  },
  {
    "id": "utbk-lip-evaluasi",
    "track": "utbk",
    "pillar": "Scientific Inquiry",
    "title": "Evaluasi Kredibilitas, Argumen, dan Refleksi",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menilai kredibilitas sumber berdasarkan bukti dan kepentingan Mengenali kelemahan argumen (sumber bias, data tidak lengkap, klaim berlebihan) Merefleksikan keterbatasan bukti sebelum menyimpulkan",
    "mentalModel": "Sumber kredibel: penulis/lembaga jelas, metode, data, tanggal. Periksa kepentingan dan ada/tidaknya data pembanding. Klaim mutlak (\"semua\", \"pasti\") tanda argumen lemah. \"Belum terbukti\" berbeda dari \"pasti salah\".",
    "howToSteps": [
      {
        "title": "Menilai kredibilitas sumber",
        "body": "Sumber kredibel menyebut penulis/lembaga, metode, data, dan tanggal. Sumber anonim, pesan berantai, atau blog tanpa rujukan lebih lemah. Perhatikan kepentingan: pejabat yang menjalankan kebijakan punya kepentingan membenarkannya. Tanpa data pembanding yang independen, klaimnya perlu diverifikasi. Sumber yang mencantumkan angka bukan otomatis kredibel — periksa apakah angka itu relevan dan dapat ditelusuri."
      },
      {
        "title": "Kelemahan argumen",
        "body": "Argumen lemah sering memuat klaim berlebihan (\"menyembuhkan semua penyakit\"), data yang tidak lengkap (\"12 studi tanpa jumlah peserta\"), atau sumber yang berkepentingan. Satu klaim tanpa pengukuran tidak otomatis salah — tetapi belum terverifikasi. Membedakan \"belum terbukti\" dari \"pasti salah\" penting. Argumentasi yang baik menyebut bukti, membandingkan dengan alternatif, dan mengakui keterbatasan."
      },
      {
        "title": "Refleksi",
        "body": "Refleksi berarti bertanya: apa yang saya ketahui, apa yang belum, dan seberapa yakin saya? Ketika dua peneliti menafsirkan data yang sama secara berbeda, refleksi mengarahkan kita memeriksa dasar penilaian masing-masing. Teks yang menyebut keterbatasan (\"belum diuji\", \"tanpa pengukuran\") menuntut kesimpulan yang berhati-hati, bukan penolakan total."
      },
      {
        "title": "Strategi menjawab",
        "body": "Identifikasi klaim inti, lalu cari bukti yang mendukung atau melemahkannya. Tandai kata mutlak (\"semua\", \"pasti\", \"menyembuhkan\") sebagai tanda klaim berlebihan. Pilih jawaban yang menyebut perlunya bukti tambahan, bukan yang langsung menyalahkan atau membenarkan."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Sumber kredibel: penulis/lembaga jelas, metode, data, tanggal.",
        "note": "UTBK-SNBT · Evaluasi Kredibilitas, Argumen, dan Refleksi"
      }
    ],
    "workedExample": {
      "problem": "Teks: \"Menurut sebuah blog, vitamin Z menyembuhkan semua penyakit.\" Penilaian yang paling tepat?",
      "steps": [
        "Kata \"semua penyakit\" adalah klaim mutlak yang sangat sulit dibuktikan.",
        "Blog tanpa rujukan bukan sumber kuat.",
        "Penilaian tepat: klaim berlebihan dan perlu bukti tambahan."
      ],
      "trap": "Mengira klaim tanpa pengukuran pasti salah.",
      "answer": "Klaim berlebihan dan perlu bukti tambahan."
    },
    "proTips": [
      "Sumber kredibel: penulis/lembaga jelas, metode, data, tanggal.",
      "Periksa kepentingan dan ada/tidaknya data pembanding.",
      "Klaim mutlak (\"semua\", \"pasti\") tanda argumen lemah.",
      "\"Belum terbukti\" berbeda dari \"pasti salah\".",
      "Mengira klaim tanpa pengukuran pasti salah."
    ],
    "quickCheck": {
      "question": "Berdasarkan kedua sumber pada teks, pernyataan mana yang didukung bukti?",
      "options": [
        "Kedua sumber tidak didukung bukti.",
        "Kedua sumber didukung oleh bukti.",
        "Sumber A didukung oleh data survei.",
        "Sumber B didukung oleh opini tanpa data."
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: Sumber A berisi data: 30 dari 40 warga menyatakan setuju dengan kebijakan baru. Langkah 2: Sumber B berisi opini tanpa data. Sumber A didukung oleh data survei."
    }
  },
  {
    "id": "utbk-lbe-main-idea",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Main Idea and Text Structure",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Mengenali gagasan utama paragraf bahasa Inggris Mengenali struktur teks: problem–solution, cause–effect, compare–contrast, opinion–evidence Membedakan gagasan utama dari detail dan dari tujuan penulis",
    "mentalModel": "Main idea covers the whole passage; details only support it. Structures: problem–solution, cause–effect, compare–contrast, chronological. Purpose = why the writer wrote it; main idea = what it says. Watch for tone verbs (\"should\", \"must\") to detect persuasion.",
    "howToSteps": [
      {
        "title": "Main idea and supporting details",
        "body": "The main idea is the one sentence that covers the whole passage. Supporting details explain it with examples, numbers, or reasons. If a detail is removed, the main idea still stands; if the main idea is removed, the passage loses its point. Ask: \"What does the writer want me to remember about this topic?\" The answer is usually broader than any single sentence in the text. Common trap: choosing a vivid detail (a number, a name, a date) because it is easy to recognize. In longer passages, the main idea often appears at the beginning or end, but it may also be implied by the combination of paragraphs. Look for repeated words and the direction of each paragraph."
      },
      {
        "title": "Text structure",
        "body": "Problem–solution: a problem is described, then a solution is offered. Cause–effect: a cause is given and its result is explained. Compare–contrast: two things are shown as similar or different. Chronological: events are listed in time order. Knowing the structure helps predict where the main idea is. In problem–solution texts the main idea often combines both parts: \"a problem and the proposed fix.\" Opinion–evidence texts state a claim and then back it with reasons. The writer's position is the main idea of such texts."
      },
      {
        "title": "Author's purpose vs main idea",
        "body": "Purpose asks why the writer wrote the text: to persuade, to inform, to explain, to entertain. Main idea asks what the text says. A persuasive text has a purpose (to persuade) and a main idea (the position being argued). For purpose questions, look at tone and verbs: \"we should\", \"must\", \"argues\" signal persuasion; \"reports\", \"found\" signal informing. Do not confuse a single detail with the purpose. A text about farming that says \"we should support local farmers\" is persuasive even though farming is mentioned."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Main idea covers the whole passage; details only support it.",
        "note": "UTBK-SNBT · Main Idea and Text Structure"
      }
    ],
    "workedExample": {
      "problem": "Passage: \"The school library now opens until 6 p.m. instead of 4 p.m. Since the change, student visits have doubled.\" What is the main idea?",
      "steps": [
        "The first sentence introduces the change: longer opening hours.",
        "The second sentence gives the result: visits doubled.",
        "Combine both: extending hours led to more visits."
      ],
      "trap": "Picking a detail (a number or date) instead of the overall idea.",
      "answer": "Main idea: the library extended its hours and visits doubled."
    },
    "proTips": [
      "Main idea covers the whole passage; details only support it.",
      "Structures: problem–solution, cause–effect, compare–contrast, chronological.",
      "Purpose = why the writer wrote it; main idea = what it says.",
      "Watch for tone verbs (\"should\", \"must\") to detect persuasion.",
      "Picking a detail (a number or date) instead of the overall idea."
    ],
    "quickCheck": {
      "question": "What is the main idea of the passage?",
      "options": [
        "The article describes the final paragraph only.",
        "The changes were rejected by the city council.",
        "The description of recent changes is the opinion of the writer.",
        "The city council approved recent changes."
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: teks melaporkan perubahan yang disetujui dewan kota. Langkah 2: kesimpulan utama mengenai persetujuan itu. Ide utama: perubahan terbaru disetujui dewan kota."
    }
  },
  {
    "id": "utbk-lbe-inference",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Inference and Context Vocabulary",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menarik inferensi dari petunjuk dalam teks bahasa Inggris Menentukan arti kata dari konteks, termasuk idiom Membedakan inferensi yang didukung teks dari tebakan",
    "mentalModel": "Inference = supported conclusion, not a guess. Context: cause, effect, contrast, and synonyms reveal word meaning. Idioms are learned as a whole, not word by word. Choose the option closest to the text; reject extremes.",
    "howToSteps": [
      {
        "title": "What inference means",
        "body": "An inference is a conclusion not stated directly but strongly supported by the text. For example, \"Maya searched every room for her keys\" suggests she does not remember where they are. A valid inference follows from clues in the text. If you need information that is not in the text, the inference is a guess, not supported. Inference questions often use words like \"suggest\", \"imply\", \"most likely\", \"probably\"."
      },
      {
        "title": "Context vocabulary",
        "body": "The meaning of a word is shown by the words around it. \"During the long drought, water became scarce — villagers walked far to find it.\" The need to walk far tells us scarce = in short supply. Look at the cause and effect around the word, its opposite (contrast markers \"but\", \"although\"), and its synonyms in the same sentence. Idioms cannot be understood word by word: \"took it with a grain of salt\" means treated it with doubt; \"too good to refuse\" means very attractive."
      },
      {
        "title": "Clues in actions and setting",
        "body": "Inference also comes from actions and details: sweaty palms before a performance suggest nervousness; a bakery empty by nine suggests bread sells out early; a shared chart between two speakers suggests they prepared together. Characters' statements and reactions signal their feelings and attitudes. \"I still need to add the final section\" tells us the report is not finished. Attitude questions ask how the writer feels: cautious, critical, supportive. Adjectives and hedges (\"still\", \"however\", \"enough to justify more study\") reveal attitude."
      },
      {
        "title": "Strategy for inference questions",
        "body": "Find the exact words that support each option. If the option needs an extra assumption, reject it. Eliminate extreme options: \"always\", \"never\", \"must have\", unless the text states them. Choose the option that stays closest to what the text actually says."
      }
    ],
    "formulas": [
      {
        "name": "Context vocabulary",
        "expr": "\"During the long drought, water became scarce — villagers walked far to find it.\" The need to walk far tells us scarce = in short supply.",
        "note": "UTBK-SNBT · Inference and Context Vocabulary"
      }
    ],
    "workedExample": {
      "problem": "Passage: \"The man looked in the hall closet, then under the stairs, then behind the door. He could not remember where he had put his umbrella.\" What can be inferred about the man?",
      "steps": [
        "He searches several places one after another.",
        "The text says he cannot remember where he put it.",
        "Inference: he forgot where his umbrella is."
      ],
      "trap": "Reading an idiom word for word (\"be believed every word\" because \"salt\" is in the phrase).",
      "answer": "Inference: he forgot where he placed his umbrella."
    },
    "proTips": [
      "Inference = supported conclusion, not a guess.",
      "Context: cause, effect, contrast, and synonyms reveal word meaning.",
      "Idioms are learned as a whole, not word by word.",
      "Choose the option closest to the text; reject extremes.",
      "Reading an idiom word for word (\"be believed every word\" because \"salt\" is in the phrase)."
    ],
    "quickCheck": {
      "question": "What can be inferred from the passage?",
      "options": [
        "The west gate will open at midnight.",
        "The east gate is closed.",
        "Visitors should use the east gate instead.",
        "The west path is open for maintenance."
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: teks menyatakan rute alternatif bagi pengunjung. Langkah 2: kesimpulan sah: gunakan pintu timur. Pengunjung sebaiknya memakai pintu timur."
    }
  },
  {
    "id": "utbk-lbe-evidence",
    "track": "utbk",
    "pillar": "Language & Reading",
    "title": "Evidence, Author's Purpose, and Argument",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menemukan bukti spesifik yang mendukung klaim dalam teks bahasa Inggris Menilai bukti mana yang terkuat untuk klaim tertentu Mengenali kelemahan argumen (faktor lain, data tidak lengkap)",
    "mentalModel": "Match evidence to the exact claim (measure what the claim measures). NOT supported can be a true statement that is simply absent from the passage. Controlled comparisons and competing causes strengthen/weaken claims. Purpose verbs: persuade, inform, explain, entertain.",
    "howToSteps": [
      {
        "title": "Finding evidence",
        "body": "Evidence is a statement that can be checked: a number, a measurement, a direct fact, or a quotation. The strongest evidence directly answers the claim in the question. For the claim \"the new lights save energy\", the best evidence is the electricity bill falling — not workers liking brighter corridors. Match the type of evidence to the claim. Questions often ask \"which sentence from the passage best supports...\". Go back to the text and pick the sentence that measures exactly what the claim says."
      },
      {
        "title": "Not supported vs supported",
        "body": "For \"NOT supported\" questions, read every option against the text. A statement that is true in general but not in the passage is still NOT supported. Example: the passage says the entrance fee was reduced; \"entrance is free on weekends\" goes beyond the text and is not supported. Details such as dates, numbers, and names are common sources of supported statements; be careful with comparisons (doubled, reduced, most) and keep the exact direction."
      },
      {
        "title": "Weighing additional evidence",
        "body": "For \"which finding would most strengthen/weaken\" questions, ask what would make a comparison fair. A controlled comparison (same time, similar conditions, with and without the factor) is strongest. To weaken a causal claim, look for another factor that could explain the result: the students who watched videos also had extra tutoring. Good evidence is specific, measurable, and relevant. Anecdotes and opinions are weaker than data."
      },
      {
        "title": "Author's purpose and argument",
        "body": "Purpose: to persuade (opinion, \"should\"), to inform (facts, reports), to explain (how or why), to entertain (story, humor). An argument is a claim plus supporting reasons. Asking \"what does the writer want me to believe?\" reveals the main argument. When the writer uses a number, check whether it is evidence for the claim or just background detail."
      }
    ],
    "formulas": [
      {
        "name": "Prinsip inti",
        "expr": "Match evidence to the exact claim (measure what the claim measures).",
        "note": "UTBK-SNBT · Evidence, Author's Purpose, and Argument"
      }
    ],
    "workedExample": {
      "problem": "Passage: \"The building replaced its old bulbs with LED lights. After the switch, the electricity bill fell by a third.\" Which sentence best supports the claim that the lights save energy?",
      "steps": [
        "The claim is about energy savings.",
        "The electricity bill falling by a third directly measures energy use.",
        "Other details (twelve floors, brighter corridors, Friday) do not address energy."
      ],
      "trap": "Choosing a positive-sounding detail (certificates, brighter corridors) that does not answer the claim.",
      "answer": "Evidence: \"the electricity bill fell by a third\"."
    },
    "proTips": [
      "Match evidence to the exact claim (measure what the claim measures).",
      "NOT supported can be a true statement that is simply absent from the passage.",
      "Controlled comparisons and competing causes strengthen/weaken claims.",
      "Purpose verbs: persuade, inform, explain, entertain.",
      "Choosing a positive-sounding detail (certificates, brighter corridors) that does not answer the claim."
    ],
    "quickCheck": {
      "question": "Which of the following is evidence in the passage?",
      "options": [
        "The rumor that the program is bad.",
        "The conclusion of the author.",
        "The neutral respondents.",
        "The percentages in the survey."
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: teks berisi data survei: 65, 20, dan 15 persen. Langkah 2: data dapat diverifikasi; klaim dan kesimpulan tidak bisa dijadikan bukti. Data survei adalah bukti."
    }
  },
  {
    "id": "utbk-pm-model",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Memodelkan Situasi Nyata",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Mengubah situasi nyata menjadi model matematika (variabel, rumus) Memilih model yang sesuai: jarak–kecepatan–waktu, tarif, pertumbuhan linear Menafsirkan hasil model dengan satuan yang tepat",
    "mentalModel": "Tentukan variabel dan satuan sebelum menghitung. Jarak = kecepatan × waktu; satuan harus cocok. Tarif berlapis = biaya tetap + tarif tambahan × unit tambahan. Model linear: nilai = awal + laju × waktu.",
    "howToSteps": [
      {
        "title": "Dari situasi ke variabel",
        "body": "Langkah pertama memodelkan: tentukan besaran yang diketahui dan yang dicari, lalu beri nama (variabel) dan satuan. Misalnya jarak (km), waktu (jam), kecepatan (km/jam). Model yang baik hanya memuat besaran yang relevan. Kelebihan informasi dalam soal adalah distraksi; pilih yang berhubungan dengan pertanyaan. Untuk tarif berlapis, pecah menjadi bagian tetap dan bagian variabel: tarif awal + tarif per km × jarak tambahan."
      },
      {
        "title": "Model linear jarak–kecepatan–waktu",
        "body": "Untuk kecepatan tetap: jarak = kecepatan × waktu (j = v × t). Kecepatan = jarak ÷ waktu; waktu = jarak ÷ kecepatan. Periksa satuan: kecepatan km/jam harus dipasangkan dengan waktu dalam jam. 2,5 jam = 2 jam 30 menit. Bila ada pekerja dan hari: total pekerjaan = banyak pekerja × waktu. Model ini berguna untuk soal pekerjaan bersama."
      },
      {
        "title": "Model linear dan proporsional",
        "body": "Harga satuan: total = harga per unit × banyak unit. Jika 4 kg Rp 48.000, maka 1 kg = 12.000 dan 7 kg = 84.000. Pertumbuhan linear: nilai = nilai awal + laju × waktu. Tinggi tanaman awal 12 cm, tumbuh 2 cm/minggu, setelah 8 minggu = 12 + 16 = 28 cm. Perhatikan perbedaan \"per jam\" dan \"total\": laju dikalikan waktu, bukan ditambahkan langsung."
      },
      {
        "title": "Menafsirkan hasil model",
        "body": "Hasil model selalu diberi satuan dan diperiksa kewajarannya. Kecepatan 15 km/jam untuk jarak 45 km dalam 3 jam masuk akal. Model mengandaikan kondisi tertentu (kecepatan tetap, laju konstan). Jika kondisi berubah, model tidak berlaku. Untuk soal pekerjaan dengan perubahan jumlah pekerja: hitung sisa pekerjaan dalam satuan hari-kerja."
      }
    ],
    "formulas": [
      {
        "name": "Model linear jarak–kecepatan–waktu",
        "expr": "Untuk kecepatan tetap: jarak = kecepatan × waktu (j = v × t).",
        "note": "UTBK-SNBT · Memodelkan Situasi Nyata"
      },
      {
        "name": "Model linear jarak–kecepatan–waktu",
        "expr": "Kecepatan = jarak ÷ waktu;",
        "note": "UTBK-SNBT · Memodelkan Situasi Nyata"
      },
      {
        "name": "Model linear jarak–kecepatan–waktu",
        "expr": "waktu = jarak ÷ kecepatan.",
        "note": "UTBK-SNBT · Memodelkan Situasi Nyata"
      }
    ],
    "workedExample": {
      "problem": "Sebuah mobil menempuh 150 km dalam 2,5 jam. Berapa kecepatan rata-ratanya?",
      "steps": [
        "Model: kecepatan = jarak ÷ waktu.",
        "v = 150 ÷ 2,5 = 60 km/jam."
      ],
      "trap": "Mengalikan jarak × waktu alih-alih membagi untuk kecepatan.",
      "answer": "Kecepatan rata-ratanya 60 km/jam."
    },
    "proTips": [
      "Tentukan variabel dan satuan sebelum menghitung.",
      "Jarak = kecepatan × waktu; satuan harus cocok.",
      "Tarif berlapis = biaya tetap + tarif tambahan × unit tambahan.",
      "Model linear: nilai = awal + laju × waktu.",
      "Mengalikan jarak × waktu alih-alih membagi untuk kecepatan."
    ],
    "quickCheck": {
      "question": "Sebuah motor bergerak dengan kecepatan 80 km/jam. Berapa jarak yang ditempuh dalam 2,5 jam?",
      "options": [
        "250",
        "160",
        "200",
        "80"
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: jarak = kecepatan × waktu = 80 × 2,5. Langkah 2: 80 × 2,5 = 200. Jarak yang ditempuh adalah 200."
    }
  },
  {
    "id": "utbk-pm-terapkan",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Menerapkan Proporsi, Aljabar, Geometri, dan Data",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Menyelesaikan soal proporsi, skala, dan persen bertingkat Menyelesaikan soal geometri sederhana dan volume Menerapkan bunga tunggal dan konversi satuan",
    "mentalModel": "Proporsi: hasil kali silang. Skala: jarak sebenarnya = jarak peta × skala. Diskon bertingkat dihitung berurutan dari harga terbaru. Bunga tunggal = pokok × bunga × tahun. 1 m³ = 1.000 liter; volume balok = p × l × t.",
    "howToSteps": [
      {
        "title": "Proporsi dan skala",
        "body": "Proporsi: a/b = c/d → ad = bc. Jika 3 buku Rp 45.000, maka 1 buku Rp 15.000 dan 5 buku Rp 75.000. Skala 1 : 250.000 berarti 1 cm pada peta = 250.000 cm = 2,5 km. Jarak peta 6 cm → 6 × 2,5 = 15 km. Konversi: 1 km = 100.000 cm, 1 m = 100 cm, 1 m³ = 1.000 liter."
      },
      {
        "title": "Persen bertingkat dan bunga",
        "body": "Diskon bertingkat: diskon pertama dikurangi, lalu diskon kedua dihitung dari harga bagian yang sudah didiskon. 180.000 diskon 25% → 135.000. Bunga tunggal = pokok × suku bunga × waktu (dalam tahun). 600.000 × 4% × 1,5 tahun = 36.000; saldo = 636.000. Diskon 20% lalu diskon 10% tidak sama dengan diskon 30%: 100 × 0,8 × 0,9 = 72, setara diskon 28%."
      },
      {
        "title": "Geometri dan volume",
        "body": "Luas persegi panjang = p × l; luas segitiga = ½ × alas × tinggi; keliling persegi panjang = 2(p + l). Volume balok = p × l × t. Balok 1,2 m × 0,8 m × 0,5 m = 0,48 m³ = 480 liter. Beda keliling dan luas: satuan panjang (cm) vs satuan luas (cm²), jangan tertukar."
      },
      {
        "title": "Strategi menjawab",
        "body": "Tulis besaran yang diketahui lengkap dengan satuan, lalu ubah satuan lebih dulu bila perlu. Pilih rumus yang tepat sebelum menghitung; kerjakan langkah demi langkah. Hitung hasil, cek besar dan satuannya."
      }
    ],
    "formulas": [
      {
        "name": "Proporsi dan skala",
        "expr": "Proporsi: a/b = c/d → ad = bc.",
        "note": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data"
      },
      {
        "name": "Proporsi dan skala",
        "expr": "Skala 1 : 250.000 berarti 1 cm pada peta = 250.000 cm = 2,5 km.",
        "note": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data"
      },
      {
        "name": "Proporsi dan skala",
        "expr": "Jarak peta 6 cm → 6 × 2,5 = 15 km.",
        "note": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data"
      }
    ],
    "workedExample": {
      "problem": "Sebuah peta memiliki skala 1 : 250.000. Jarak dua kota pada peta 6 cm. Berapa jarak sebenarnya?",
      "steps": [
        "6 cm × 250.000 = 1.500.000 cm.",
        "1.500.000 cm = 15.000 m = 15 km."
      ],
      "trap": "Mengira diskon 20% + 10% sama dengan diskon 30%.",
      "answer": "Jarak sebenarnya 15 km."
    },
    "proTips": [
      "Proporsi: hasil kali silang. Skala: jarak sebenarnya = jarak peta × skala.",
      "Diskon bertingkat dihitung berurutan dari harga terbaru.",
      "Bunga tunggal = pokok × bunga × tahun.",
      "1 m³ = 1.000 liter; volume balok = p × l × t.",
      "Mengira diskon 20% + 10% sama dengan diskon 30%."
    ],
    "quickCheck": {
      "question": "Persamaan 2x + 6 = 20. Solusi x adalah ?",
      "options": [
        "4",
        "8",
        "7",
        "6"
      ],
      "correctIndex": 2,
      "explanation": "Langkah 1: kurangi 6 dari kedua sisi, 2x = 14. Langkah 2: bagi 2, x = 7. x = 7."
    }
  },
  {
    "id": "utbk-pm-evaluasi",
    "track": "utbk",
    "pillar": "Quantitative Mastery",
    "title": "Menafsirkan Satuan, Hasil, dan Keputusan",
    "level": "UTBK-SNBT 2027",
    "readTime": "4 min",
    "exams": [
      "UTBK"
    ],
    "summary": "Mengevaluasi kewajaran hasil perhitungan dan konversi satuan Mendeteksi kesalahan penalaran pada perhitungan atau kesimpulan Menilai klaim berbasis data (persentase, rata-rata, sampel)",
    "mentalModel": "Cek satuan dan kewajaran hasil. Hitung ulang persentase: kenaikan 200% = 3× harga awal. Klaim \"pasti/seluruh\" tidak didukung sampel kecil. Pilih jawaban yang mengakui batas data.",
    "howToSteps": [
      {
        "title": "Satuan dan kewajaran hasil",
        "body": "Setiap hasil harus disertai satuan yang sesuai: panjang (cm, m, km), waktu (detik, menit, jam), luas (cm²), volume (liter). Konversi: 1 jam = 60 menit, 1 m = 100 cm, 1 m³ = 1.000 liter. Periksa kewajaran: 2 jam 15 menit = 135 menit, bukan 125; 25% dari 80 = 20, bukan 40. Kesalahan satuan sering muncul saat mengubah menit ke jam atau cm ke km."
      },
      {
        "title": "Mendeteksi kesalahan penalaran",
        "body": "Kesalahan umum: mengira 4 dari 10 sama dengan 80% (seharusnya 40%), atau mengira 25% dari 80 = 40 (seharusnya 20, yang 40 adalah 50%). Kenaikan 200% dari Rp 50.000 berarti naik Rp 100.000 menjadi Rp 150.000. Kenaikan 200% membuat harga akhir 3 kali lipat — keduanya benar, bukan saling bertentangan. Saat menilai klaim iklan, hitung ulang persentase dari harga awal untuk memeriksa."
      },
      {
        "title": "Menilai klaim berbasis data",
        "body": "Rata-rata dari sampel kecil tidak dengan sendirinya menggambarkan seluruh populasi. Survei 60% setuju dari 40 responden satu kota: simpulan \"kebijakan pasti diterima seluruh masyarakat\" berlebihan. Yang didukung hanya hasil survei itu. Perhatikan kata \"pasti\", \"seluruh\", dan \"hanya\" — klaim seperti ini jarang didukung sampel kecil."
      },
      {
        "title": "Strategi menjawab",
        "body": "Hitung ulang dengan satuan yang konsisten. Bandingkan hasil dengan perkiraan kasar untuk menangkap kesalahan besar. Untuk soal evaluasi, pilih jawaban yang menyebut batas data, bukan yang terlalu yakin."
      }
    ],
    "formulas": [
      {
        "name": "Satuan dan kewajaran hasil",
        "expr": "Konversi: 1 jam = 60 menit, 1 m = 100 cm, 1 m³ = 1.000 liter.",
        "note": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan"
      },
      {
        "name": "Satuan dan kewajaran hasil",
        "expr": "Periksa kewajaran: 2 jam 15 menit = 135 menit, bukan 125;",
        "note": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan"
      },
      {
        "name": "Satuan dan kewajaran hasil",
        "expr": "25% dari 80 = 20, bukan 40.",
        "note": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan"
      }
    ],
    "workedExample": {
      "problem": "Seorang siswa diminta menghitung 25% dari 80, tetapi ia mendapat 40. Apa kesalahannya?",
      "steps": [
        "25% dari 80 = 0,25 × 80 = 20.",
        "Hasil siswa 40 = 0,5 × 80.",
        "Kesalahan: mengalikan dengan 0,5 (50%), bukan 0,25."
      ],
      "trap": "Mengira 25% dari 80 = 40.",
      "answer": "Kesalahannya mengalikan 80 dengan 0,5 alih-alih 0,25."
    },
    "proTips": [
      "Cek satuan dan kewajaran hasil.",
      "Hitung ulang persentase: kenaikan 200% = 3× harga awal.",
      "Klaim \"pasti/seluruh\" tidak didukung sampel kecil.",
      "Pilih jawaban yang mengakui batas data.",
      "Mengira 25% dari 80 = 40."
    ],
    "quickCheck": {
      "question": "0,75 m dikalikan 100 adalah ?",
      "options": [
        "100",
        "0,075",
        "0,75",
        "75"
      ],
      "correctIndex": 3,
      "explanation": "Langkah 1: 0,75 × 100 = 75. Langkah 2: hasilnya 75. Hasilnya 75."
    }
  },
  {
    "id": "utbk-logika",
    "track": "utbk",
    "pillar": "UTBK-SNBT • Penalaran Umum",
    "title": "Logika Deduktif, Silogisme & Kontraposisi Anti-Jebakan",
    "level": "Wajib Kuasai",
    "readTime": "16 menit",
    "exams": [
      "UTBK-SNBT",
      "CPNS TIU",
      "Sekolah Kedinasan"
    ],
    "summary": "Ubah kalimat bahasa Indonesia yang berbelit-belit menjadi panah logika formal agar 100% kebal dari jebakan opsi pengecoh di UTBK & TIU.",
    "mentalModel": "Otak manusia sering tertipu kalimat logika yang terdengar masuk akal di dunia nyata padahal secara premis TIDAK SAH. Ubah setiap kalimat syarat menjadi panah P → Q. Hanya ada SATU kesimpulan balik yang selalu sah: balik dan negasikan keduanya (~Q → ~P).",
    "howToSteps": [
      {
        "title": "Terjemahkan Kata Kunci ke Panah (→)",
        "body": "'Jika A maka B', 'Semua A adalah B', 'Setiap A pasti B' semuanya berarti A → B. 'A hanya jika B' juga berarti A → B."
      },
      {
        "title": "Gunakan Silogisme Berantai",
        "body": "Dari P → Q dan Q → R, rangkai menjadi P → R. Jika diketahui ~R, maka otomatis ~P."
      },
      {
        "title": "Ingat Hukum Negasi Kuantor",
        "body": "Ingkaran dari 'Semua siswa lulus' adalah 'Ada (sebagian) siswa yang tidak lulus', BUKAN 'Tidak ada siswa yang lulus'."
      },
      {
        "title": "Cek Jebakan Konvers & Invers",
        "body": "Dari P → Q, jangan pernah menyimpulkan Q → P atau ~P → ~Q!"
      }
    ],
    "formulas": [
      {
        "name": "Kontraposisi (SAH)",
        "expr": "(P → Q)  ≡  (~Q → ~P)",
        "note": "Balik posisi DAN negasikan keduanya"
      },
      {
        "name": "Modus Ponens & Tollens",
        "expr": "P→Q, P ⊢ Q  |  P→Q, ~Q ⊢ ~P",
        "note": "Dua mesin penarikan kesimpulan utama"
      },
      {
        "name": "Hukum De Morgan",
        "expr": "~(P ∧ Q) ≡ ~P ∨ ~Q",
        "note": "Negasi 'DAN' berubah jadi 'ATAU'"
      },
      {
        "name": "Negasi Implikasi",
        "expr": "~(P → Q)  ≡  P ∧ ~Q",
        "note": "P terjadi TETAPI Q tidak terjadi"
      }
    ],
    "workedExample": {
      "problem": "Premis 1: Jika siswa rutin tryout, skor UTBK meningkat. Premis 2: Jika skor UTBK meningkat, peluang lolos PTN besar. Fakta: Peluang Andi lolos PTN tidak besar. Simpulan sah?",
      "steps": [
        "Simbolkan: Rutin (R) → SkorNaik (S) → PeluangBesar (P).",
        "Rangkai menjadi R → P, lalu ambil kontraposisi: ~P → ~R.",
        "Karena fakta = ~P, maka sah disimpulkan ~R (Andi tidak rutin tryout)."
      ],
      "trap": "Jangan pilih 'Andi pasti tidak lolos PTN' karena premis hanya membahas 'peluang besar'.",
      "answer": "Andi tidak rutin tryout."
    },
    "proTips": [
      "Kata 'Sebagian' dalam logika formal berarti 'minimal satu (bisa saja semua)'.",
      "Jangan masukkan pengetahuan umum di luar premis saat menjawab silogisme murni."
    ],
    "quickCheck": {
      "question": "Premis: 'Semua peserta STAN wajib ikut SKD, dan sebagian peserta SKD berasal dari luar Jawa.' Simpulan yang PASTI benar adalah...",
      "options": [
        "Semua peserta dari luar Jawa mendaftar STAN",
        "Sebagian peserta STAN berasal dari luar Jawa",
        "Jika seseorang tidak mengikuti SKD, maka ia bukan peserta STAN",
        "Tidak ada peserta STAN yang berasal dari Jawa"
      ],
      "correctIndex": 2,
      "explanation": "STAN → SKD memiliki kontraposisi sah: ~SKD → ~STAN."
    }
  },
  {
    "id": "utbk-kuantitatif",
    "track": "utbk",
    "pillar": "UTBK-SNBT • Pengetahuan Kuantitatif",
    "title": "Fungsi Kuadrat, Kecukupan Data & Aritmatika Cepat",
    "level": "Menengah → HOTS",
    "readTime": "18 menit",
    "exams": [
      "UTBK-SNBT",
      "Sekolah Kedinasan (STIS/STAN)",
      "SMA Unggulan"
    ],
    "summary": "Bedah tuntas rumus Vieta, diskriminan, fungsi komposisi, serta algoritma jitu menaklukkan soal Kecukupan Data (Pernyataan 1 & 2).",
    "mentalModel": "Saat menghadapi soal Kecukupan Data, kamu TIDAK wajib menghitung nilai akhir sampai tuntas—cukup pastikan apakah jawabannya TUNGGAL (unik) atau memiliki lebih dari satu kemungkinan.",
    "howToSteps": [
      {
        "title": "Diskriminan untuk Titik Singgung",
        "body": "Garis menyinggung parabola = tepat 1 solusi → samakan y₁ = y₂ lalu pasang Δ = b² - 4ac = 0."
      },
      {
        "title": "Rumus Vieta Tanpa Mencari Akar",
        "body": "Ubah x₁² + x₂² menjadi (x₁ + x₂)² - 2x₁x₂ menggunakan x₁+x₂ = -b/a dan x₁·x₂ = c/a."
      },
      {
        "title": "Algoritma Uji Kecukupan Data",
        "body": "Uji Pernyataan (1) sendirian dulu, lalu Pernyataan (2) sendirian. Gabungkan keduanya hanya jika masing-masing gagal sendirian."
      },
      {
        "title": "Uji Bilangan Ekstrem pada P vs Q",
        "body": "Uji x = 0, x = -1, dan pecahan x = 1/2 sebelum menyimpulkan P > Q atau Q > P."
      }
    ],
    "formulas": [
      {
        "name": "Rumus Vieta Kuadrat",
        "expr": "x₁ + x₂ = -b/a  |  x₁·x₂ = c/a",
        "note": "Untuk ax² + bx + c = 0"
      },
      {
        "name": "Jumlah Kuadrat Akar",
        "expr": "x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂",
        "note": "Hemat 2 menit dibanding rumus ABC"
      },
      {
        "name": "Persen Beruntun",
        "expr": "Akhir = Awal × (1 + r₁)(1 + r₂)",
        "note": "Naik 25% lalu diskon 20% = 1,25×0,8 = 1,00"
      },
      {
        "name": "Sumbu Simetri Parabola",
        "expr": "x_puncak = -b / (2a) = (x₁ + x₂)/2",
        "note": "Titik tengah dua titik setinggi y sama"
      }
    ],
    "workedExample": {
      "problem": "Apakah bilangan bulat n habis dibagi 6? (1) n habis dibagi 3. (2) n² adalah bilangan genap.",
      "steps": [
        "Syarat habis dibagi 6 = habis dibagi 2 DAN habis dibagi 3.",
        "(1) saja: n=3 (Tidak), n=6 (Ya) → Tidak cukup.",
        "(2) saja: n bulat & n² genap ⇒ n genap. Uji n=2 (Tidak), n=6 (Ya) → Tidak cukup.",
        "Gabungan (1)+(2): n kelipatan 3 DAN genap ⇒ PASTI kelipatan 6. Cukup bersama-sama!"
      ],
      "trap": "Kunci kata 'bilangan bulat' menggugurkan √2 pada pernyataan (2).",
      "answer": "DUA pernyataan BERSAMA-SAMA cukup, SATU pernyataan saja tidak cukup."
    },
    "proTips": [
      "Untuk soal rata-rata gabungan, selisih rata-rata berbanding terbalik dengan jumlah orang tiap kelompok."
    ],
    "quickCheck": {
      "question": "Jika x₁ dan x₂ adalah akar dari 2x² - 10x + 6 = 0, berapakah nilai x₁² + x₂²?",
      "options": [
        "19",
        "22",
        "25",
        "31"
      ],
      "correctIndex": 0,
      "explanation": "x₁+x₂ = 5 dan x₁·x₂ = 3. Maka x₁² + x₂² = 5² - 2(3) = 25 - 6 = 19."
    }
  },
  {
    "id": "utbk-literasi",
    "track": "utbk",
    "pillar": "Literasi & Bacaan (UTBK / SMA / SMP)",
    "title": "Bedah Teks Cepat: Ide Pokok, Inferensi & Kalimat Efektif",
    "level": "Lintas Jenjang",
    "readTime": "14 menit",
    "exams": [
      "UTBK-SNBT",
      "Masuk SMA",
      "Masuk SMP",
      "CPNS TWK"
    ],
    "summary": "Teknik membaca taktis tanpa kehabisan waktu untuk menaklukkan paragraf panjang Literasi B. Indonesia, B. Inggris, dan EYD V.",
    "mentalModel": "Baca PERTANYAANNYA dulu agar otak menyalakan radar kata kunci, lalu pindai kalimat pertama, terakhir, dan kalimat setelah konjungsi pertentangan ('Namun', 'Akan tetapi', 'However', 'Yet').",
    "howToSteps": [
      {
        "title": "Baca Pertanyaan Sebelum Teks",
        "body": "Kenali targetnya: Ide Pokok, Simpulan Tersirat, Makna Kata, atau Kalimat Tidak Efektif."
      },
      {
        "title": "Tangkap Konjungsi Pivot",
        "body": "Teks akademik sering membuka dengan pendapat lama lalu berbalik di kata 'Namun/Yet/However'. Di sanalah tesis penulis berada."
      },
      {
        "title": "Eliminasi Opsi Ekstrem",
        "body": "Coret pilihan yang memakai kata mutlak ('selalu', 'satu-satunya', 'pasti seluruhnya') tanpa bukti teks."
      },
      {
        "title": "Cek Struktur S-P (EYD V)",
        "body": "Kalimat yang diawali preposisi ('Dalam rapat ini membahas...') kehilangan Subjek!"
      }
    ],
    "formulas": [
      {
        "name": "Syarat Kalimat Efektif",
        "expr": "Minimal S + P jelas, hemat kata, sejajar",
        "note": "Hindari 'agar supaya', 'para siswa-siswa'"
      },
      {
        "name": "Penulisan 'di' (EYD V)",
        "expr": "di + tempat (pisah) | di + kata kerja (gabung)",
        "note": "di rumah (pisah) vs ditulis (gabung)"
      },
      {
        "name": "Inferensi Aman",
        "expr": "Didukung bukti teks, bukan asumsi pribadi",
        "note": "Pilih bahasa terukur: 'menunjukkan', 'cenderung'"
      }
    ],
    "workedExample": {
      "problem": "Perbaiki kalimat tidak efektif: 'Dalam rapat koordinasi tersebut membahas strategi penanganan banjir.'",
      "steps": [
        "'Dalam rapat koordinasi tersebut' adalah Keterangan (ada preposisi 'Dalam'), sehingga kalimat tidak punya Subjek.",
        "Perbaikan: hapus 'Dalam' → 'Rapat koordinasi tersebut membahas strategi penanganan banjir.'"
      ],
      "trap": "Kalimat ini terasa wajar secara lisan, padahal salah secara tata bahasa baku.",
      "answer": "Hapus kata depan 'Dalam' di awal kalimat."
    },
    "proTips": [
      "Di Literasi B. Inggris, cari rujukan kata ganti (it/they/these) tepat 1 kalimat sebelumnya."
    ],
    "quickCheck": {
      "question": "Manakah penulisan kata baku & preposisi yang TEPAT sesuai EYD V?",
      "options": [
        "Aktifitas belajar dirumah perlu di tingkatkan",
        "Aktivitas belajar di rumah perlu ditingkatkan",
        "Aktivitas belajar dirumah perlu ditingkatkan",
        "Aktifitas belajar di rumah perlu di tingkatkan"
      ],
      "correctIndex": 1,
      "explanation": "Baku: 'aktivitas', 'di rumah' dipisah (tempat), dan 'ditingkatkan' digabung (imbuhan pasif)."
    }
  },
  {
    "id": "cpns-twk",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TWK",
    "title": "TWK HOTS: Pilar Negara, Integritas & Bela Negara",
    "level": "Passing Grade ≥ 65",
    "readTime": "17 menit",
    "exams": [
      "CPNS SKD",
      "PKN STAN",
      "STIS",
      "IPDN",
      "STIN"
    ],
    "summary": "Pahami perbedaan tajam Nasionalisme vs Patriotisme vs Bela Negara, pengamalan 5 Sila Pancasila, serta wewenang lembaga negara UUD 1945.",
    "mentalModel": "TWK modern menyajikan studi kasus ASN/warga negara. Bedakan 3 inti: Nasionalisme (cinta identitas/persatuan bangsa), Bela Negara (aksi nyata mempertahankan kedaulatan & profesi), Integritas (jujur, anti-suap, konsisten ucapan & tindakan).",
    "howToSteps": [
      {
        "title": "Peta 5 Sila pada Kasus Nyata",
        "body": "Sila 1: toleransi; Sila 2: kemanusiaan/HAM; Sila 3: persatuan di atas golongan; Sila 4: musyawarah mufakat; Sila 5: keadilan distribusi hak-kewajiban."
      },
      {
        "title": "Pasal Kunci UUD 1945",
        "body": "Pasal 27(3) Bela Negara, 28A–28J HAM, 29 Agama, 30 Hankam, 31 Pendidikan, 33 Ekonomi, 34 Fakir Miskin."
      },
      {
        "title": "Bedakan Integritas vs Profesionalisme",
        "body": "Menolak gratifikasi = Integritas. Menyelesaikan target sesuai SOP = Profesionalisme."
      },
      {
        "title": "Uji Materi Lembaga Peradilan",
        "body": "MK menguji UU terhadap UUD 1945; MA menguji peraturan di bawah UU (PP/Perpres/Perda) terhadap UU."
      }
    ],
    "formulas": [
      {
        "name": "Passing Grade TWK 2026",
        "expr": "Minimal 65 / 150 (≥ 13 benar dari 30 soal)",
        "note": "Target aman bersaing: ≥ 100"
      },
      {
        "name": "Judicial Review",
        "expr": "UU vs UUD → MK  |  PP/Perda vs UU → MA",
        "note": "Langganan soal TWK Pilar Negara"
      },
      {
        "name": "4 Pilar Kebangsaan",
        "expr": "Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika",
        "note": "Pembukaan UUD 1945 tidak pernah diamandemen"
      }
    ],
    "workedExample": {
      "problem": "Pejabat pengadaan menolak komisi vendor pemenang tender meski lelang sudah transparan. Nilai apa yang paling menonjol?",
      "steps": [
        "Menolak gratifikasi dan menjaga netralitas moral jabatan adalah inti nilai Integritas."
      ],
      "trap": "Jangan tertukar dengan Keadilan Sosial atau Nasionalisme.",
      "answer": "Integritas"
    },
    "proTips": [
      "Amandemen UUD 1945 terjadi 4 kali (1999, 2000, 2001, 2002)."
    ],
    "quickCheck": {
      "question": "Lembaga yang berwenang memutus sengketa hasil Pemilu dan menguji UU terhadap UUD 1945 adalah...",
      "options": [
        "Mahkamah Agung (MA)",
        "Mahkamah Konstitusi (MK)",
        "Komisi Yudisial (KY)",
        "DPR"
      ],
      "correctIndex": 1,
      "explanation": "Pasal 24C UUD 1945 memberikan kewenangan tersebut kepada Mahkamah Konstitusi (MK)."
    }
  },
  {
    "id": "cpns-tiu",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TIU",
    "title": "TIU Speed Mastery: Deret, Perbandingan & Analitis",
    "level": "Passing Grade ≥ 80",
    "readTime": "16 menit",
    "exams": [
      "CPNS SKD",
      "Sekolah Kedinasan",
      "UTBK-SNBT"
    ],
    "summary": "Pola cepat mendeteksi deret 2 larik, perbandingan berbalik nilai (pekerja-hari), serta tabel analitis dalam < 50 detik.",
    "mentalModel": "TIU adalah ladang poin paling objektif di SKD (target 140–165/175). Kuasai 4 template wajib: Deret Lompat, Berbalik Nilai Proyek, Silogisme, dan Penalaran Analitis.",
    "howToSteps": [
      {
        "title": "Triage Deret Angka (10 Detik)",
        "body": "Uji urut: selisih bertingkat → pola loncat 1 (2 larik) → perkalian + offset."
      },
      {
        "title": "Rumus Pekerja-Hari Berbalik Nilai",
        "body": "Sisa Beban = Pekerja_awal × Sisa_hari_rencana = Pekerja_baru × Sisa_hari_efektif."
      },
      {
        "title": "Kunci Soal Duduk Analitis",
        "body": "Tempatkan syarat paling kaku dulu (ujung/berhadapan langsung), baru syarat relatif."
      },
      {
        "title": "Pecahan Istimewa Berhitung Cepat",
        "body": "12,5% = 1/8, 16,67% = 1/6, 33,33% = 1/3, 37,5% = 3/8."
      }
    ],
    "formulas": [
      {
        "name": "Passing Grade TIU 2026",
        "expr": "Umum ≥ 80 | Cumlaude ≥ 85 | Disabilitas ≥ 60",
        "note": "Target kompetitif: ≥ 135"
      },
      {
        "name": "Berbalik Nilai",
        "expr": "P₁ × H₁ = P₂ × H₂",
        "note": "Cek apakah ditanya TOTAL atau TAMBAHAN pekerja!"
      },
      {
        "name": "Berpapasan & Menyusul",
        "expr": "t_papas = J/(v₁+v₂)  |  t_susul = ΔJ/(v₁-v₂)",
        "note": "Samakan waktu berangkat terlebih dahulu"
      }
    ],
    "workedExample": {
      "problem": "Proyek 30 hari oleh 12 pekerja. Setelah 10 hari, berhenti 4 hari. Berapa TAMBAHAN pekerja agar tepat waktu?",
      "steps": [
        "Sisa rencana = 20 hari (12 pekerja); sisa efektif = 16 hari.",
        "12 × 20 = P_baru × 16 → P_baru = 15 pekerja.",
        "Tambahan pekerja = 15 - 12 = 3 orang."
      ],
      "trap": "Jangan menjawab 15—soal meminta TAMBAHAN pekerja!",
      "answer": "3 tambahan pekerja"
    },
    "proTips": [
      "Hafal kuadrat 1–25 dan pangkat tiga 1–10 untuk soal deret dan akar."
    ],
    "quickCheck": {
      "question": "Angka selanjutnya dari deret: 4, 9, 19, 39, 79, ...",
      "options": [
        "119",
        "149",
        "159",
        "169"
      ],
      "correctIndex": 2,
      "explanation": "Polanya ×2 + 1 setiap langkah → 79×2 + 1 = 159."
    }
  },
  {
    "id": "cpns-tkp",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TKP",
    "title": "Strategi Poin 5 TKP: 6 Aspek Inti & Kata Kunci ASN",
    "level": "Passing Grade ≥ 166",
    "readTime": "12 menit",
    "exams": [
      "CPNS SKD",
      "Semua Sekolah Kedinasan"
    ],
    "summary": "Kenali matriks 6 aspek TKP agar konsisten memanen skor 185–205+ tanpa menebak berdasarkan perasaan semata.",
    "mentalModel": "Posisikan dirimu sebagai ASN ideal: tenang, proaktif memberi solusi konkret, taat SOP tanpa jalan pintas, kolaboratif memberdayakan tim, dan adaptif teknologi.",
    "howToSteps": [
      {
        "title": "Kenali 6 Aspek TKP",
        "body": "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme."
      },
      {
        "title": "Pilih Aksi Konkret yang Memberdayakan",
        "body": "Opsi poin 5 selalu aktif menyelesaikan akar masalah (misal membimbing rekan memakai aplikasi, bukan sekadar mengerjakan tugasnya)."
      },
      {
        "title": "Prinsip Anti-Radikalisme",
        "body": "Tegas menolak intoleransi/hoaks melalui edukasi & prosedur resmi, tidak main hakim sendiri."
      }
    ],
    "formulas": [
      {
        "name": "Passing Grade TKP 2026",
        "expr": "Minimal 166 / 225 (Rata-rata ≥ 3,7 / soal)",
        "note": "Target kompetitif: ≥ 190"
      },
      {
        "name": "Rumus Poin 5 Pelayanan",
        "expr": "Ramah + Cepat + Solutif + Taat SOP",
        "note": "Jangan langgar SOP demi kecepatan semu"
      },
      {
        "name": "Rumus Poin 5 TIK",
        "expr": "Adaptasi + Edukasi Tim + Efisiensi Digital",
        "note": "Tolak kembali ke sistem manual"
      }
    ],
    "workedExample": {
      "problem": "Kantor menerapkan aplikasi pelaporan baru, rekan senior kesulitan sehingga tim melambat. Sikap poin 5?",
      "steps": [
        "Aspek TIK + Jejaring Kerja: bantu rekan beradaptasi agar mandiri, bukan mengambil alih tugasnya terus-menerus."
      ],
      "trap": "Mengerjakan semua tugas rekan senior sendirian hanya bernilai 3–4.",
      "answer": "Membimbing rekan senior dengan sabar dan membuat panduan ringkas agar mandiri."
    },
    "proTips": [
      "Pilih opsi dengan dampak positif paling luas bagi masyarakat/organisasi."
    ],
    "quickCheck": {
      "question": "Seorang warga lansia bingung mengurus berkas saat loket padat. Sikap poin 5 adalah...",
      "options": [
        "Memintanya pulang dan kembali besok",
        "Menyuruhnya membaca papan informasi sendiri",
        "Menyapa ramah, menjelaskan syarat secara jelas & mengarahkannya sesuai SOP layanan",
        "Meloloskan berkas tanpa verifikasi agar cepat selesai"
      ],
      "correctIndex": 2,
      "explanation": "Ramah, solutif, sekaligus tetap patuh SOP verifikasi."
    }
  },
  {
    "id": "sma-aljabar-geometri",
    "track": "sma",
    "pillar": "Seleksi Masuk SMA Unggulan • Matematika",
    "title": "Aljabar Pemfaktoran, Kesebangunan & Tripel Pythagoras",
    "level": "SMP → SMA Favorit",
    "readTime": "15 menit",
    "exams": [
      "MAN Insan Cendekia",
      "SMA Taruna Nusantara",
      "Labschool",
      "Pradita Dirgantara"
    ],
    "summary": "Kuasai identitas aljabar simetris, kesebangunan segitiga, dan sudut lingkaran yang menjadi tulang punggung tes masuk SMA unggulan.",
    "mentalModel": "Soal masuk SMA favorit menggabungkan 2 konsep SMP menjadi 1 soal—cari struktur pemfaktoran sebelum menghitung angka besar.",
    "howToSteps": [
      {
        "title": "Identitas Aljabar Emas",
        "body": "a² - b² = (a-b)(a+b), (a+b)² = a² + 2ab + b². Ubah 2026² - 2025² langsung menjadi 2026 + 2025 = 4051."
      },
      {
        "title": "Tandai Sudut Sama di Kesebangunan",
        "body": "Bandingkan sisi di depan sudut yang sama besar secara konsisten."
      },
      {
        "title": "Gunakan Tripel Pythagoras",
        "body": "Hafal (3,4,5), (5,12,13), (7,24,25), (8,15,17) beserta kelipatannya."
      }
    ],
    "formulas": [
      {
        "name": "Selisih Kuadrat",
        "expr": "a² - b² = (a - b)(a + b)",
        "note": "Trik wajib hitung cepat tes masuk SMA"
      },
      {
        "name": "Tripel Pythagoras",
        "expr": "(3,4,5) • (5,12,13) • (7,24,25) • (8,15,17)",
        "note": "Hemat waktu tanpa hitung akar manual"
      },
      {
        "name": "Sudut Lingkaran",
        "expr": "Sudut Pusat = 2 × Sudut Keliling",
        "note": "Menghadap busur yang sama"
      }
    ],
    "workedExample": {
      "problem": "Hitung nilai (2026² - 2024²) / 4 tanpa kalkulator!",
      "steps": [
        "(2026 - 2024)(2026 + 2024) / 4 = (2 × 4050) / 4 = 2025."
      ],
      "trap": "Jangan kuadratkan manual.",
      "answer": "2025"
    },
    "proTips": [
      "Jumlah sudut dalam segi-n adalah (n - 2) × 180°."
    ],
    "quickCheck": {
      "question": "Sebuah tangga 13 m bersandar ke dinding dengan jarak kaki 5 m dari dinding. Tinggi ujung atas tangga adalah...",
      "options": [
        "8 m",
        "10 m",
        "12 m",
        "14 m"
      ],
      "correctIndex": 2,
      "explanation": "Tripel Pythagoras (5, 12, 13) → tinggi = 12 m."
    }
  },
  {
    "id": "sma-ipa-fisika",
    "track": "sma",
    "pillar": "Seleksi Masuk SMA Unggulan • IPA Terpadu",
    "title": "Fisika & Biologi HOTS: Energi, Listrik Dinamis & Genetika",
    "level": "SMP → SMA Favorit",
    "readTime": "16 menit",
    "exams": [
      "MAN Insan Cendekia",
      "SMA Taruna Nusantara",
      "Pradita Dirgantara",
      "MH Thamrin"
    ],
    "summary": "Bedah hukum kekekalan energi mekanik, rangkaian listrik seri-paralel, hukum Mendel persilangan, dan fungsi organel sel.",
    "mentalModel": "Di Fisika SMP lanjutan, pahami aliran energi (Ep ↔ Ek) dan aliran arus (seri: arus sama; paralel: tegangan sama). Di Biologi, pahami mekanisme organel dan rasio fenotipe Mendel.",
    "howToSteps": [
      {
        "title": "Kekekalan Energi Mekanik",
        "body": "Di lintasan licin, Ep_awal + Ek_awal = Ep_akhir + Ek_akhir. Untuk jatuh bebas dari diam, v = √(2gh) tidak bergantung pada massa."
      },
      {
        "title": "Rangkaian Listrik Cepat",
        "body": "Seri: R_tot = R₁ + R₂ (arus sama). Paralel 2 resistor: R_p = (R₁×R₂)/(R₁+R₂) (tegangan sama)."
      },
      {
        "title": "Rasio Persilangan Mendel",
        "body": "Monohibrid dominan penuh (Aa × Aa) → fenotipe 3 : 1, genotipe 1 : 2 : 1. Dihibrid (AaBb × AaBb) → fenotipe 9 : 3 : 3 : 1."
      }
    ],
    "formulas": [
      {
        "name": "Hukum Ohm & Daya",
        "expr": "V = I · R   |   P = V · I = I²R",
        "note": "Energi listrik W = P · t"
      },
      {
        "name": "Resistor Paralel (2 buah)",
        "expr": "R_p = (R₁ × R₂) / (R₁ + R₂)",
        "note": "Hasil selalu lebih kecil dari resistor terkecil"
      },
      {
        "name": "Kecepatan Jatuh Bebas",
        "expr": "v = √(2 · g · h)",
        "note": "Massa benda saling meniadakan"
      }
    ],
    "workedExample": {
      "problem": "Resistor 6 Ω dan 3 Ω dirangkai paralel pada sumber 12 V. Berapa arus totalnya?",
      "steps": [
        "R_p = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.",
        "I = V / R_p = 12 / 2 = 6 A."
      ],
      "trap": "Jangan menjumlahkan 6 + 3 = 9 Ω karena soal menyebut paralel.",
      "answer": "6 Ampere"
    },
    "proTips": [
      "Mitokondria = respirasi/ATP; Ribosom = sintesis protein; Kloroplas = fotosintesis."
    ],
    "quickCheck": {
      "question": "Persilangan monohibrid dominan penuh antara dua individu heterozigot (Aa × Aa) menghasilkan perbandingan fenotipe...",
      "options": [
        "1 : 1",
        "1 : 2 : 1",
        "3 : 1",
        "9 : 3 : 3 : 1"
      ],
      "correctIndex": 2,
      "explanation": "Genotipenya AA : Aa : aa = 1 : 2 : 1, sehingga fenotipe dominan (AA, Aa) : resesif (aa) = 3 : 1."
    }
  },
  {
    "id": "smp-numerasi-fondasi",
    "track": "smp",
    "pillar": "Seleksi Masuk SMP Unggulan",
    "title": "Fondasi Numerasi SD→SMP: FPB/KPK, Skala & Jarak-Kecepatan",
    "level": "SD Kelas 6 → SMP",
    "readTime": "12 menit",
    "exams": [
      "Masuk SMP Unggulan",
      "SMP Labschool",
      "SPMB Jalur Prestasi"
    ],
    "summary": "Kuasai kata kunci membedakan FPB vs KPK dalam soal cerita, trik cepat skala peta, serta segitiga J-K-W.",
    "mentalModel": "Kenali kata kunci soal cerita: 'dibagi sama banyak ke beberapa paket' = FPB; 'bertemu bersama lagi / menyala bersamaan lagi' = KPK.",
    "howToSteps": [
      {
        "title": "Deteksi FPB vs KPK",
        "body": "FPB membagi sama rata (hasil ≤ bilangan soal). KPK mencari jadwal bertemu bersamaan lagi (hasil ≥ bilangan soal)."
      },
      {
        "title": "Segitiga J-K-W",
        "body": "Jarak = Kecepatan × Waktu. Pastikan menit sudah diubah ke jam (30 menit = 0,5 jam, bukan 0,3 jam!)."
      },
      {
        "title": "Trik Coret 5 Nol Skala",
        "body": "1 km = 100.000 cm → coret 5 nol pada penyebut skala untuk langsung mendapatkan km per 1 cm peta."
      }
    ],
    "formulas": [
      {
        "name": "Segitiga J-K-W",
        "expr": "J = K × W  |  K = J / W  |  W = J / K",
        "note": "Samakan satuan sebelum menghitung"
      },
      {
        "name": "Skala Peta",
        "expr": "Jarak Sebenarnya = Jarak Peta × Skala",
        "note": "1 km = 100.000 cm (5 nol)"
      },
      {
        "name": "Diskon Cepat",
        "expr": "Bayar = (100% - Diskon%) × Harga Awal",
        "note": "Diskon 25% berarti bayar 3/4 harga"
      }
    ],
    "workedExample": {
      "problem": "Lampu A menyala tiap 6 menit, Lampu B tiap 8 menit. Menyala bersamaan pukul 07.15, kapan bersamaan lagi?",
      "steps": [
        "KPK dari 6 dan 8 adalah 24 menit.",
        "07.15 + 24 menit = 07.39."
      ],
      "trap": "Jangan menjumlahkan 6 + 8 = 14 menit.",
      "answer": "Pukul 07.39"
    },
    "proTips": [
      "Untuk soal rata-rata tambahan: Total Baru = Rata-rata Baru × Jumlah Siswa Baru."
    ],
    "quickCheck": {
      "question": "Sebuah mobil menempuh 150 km dalam 2 jam 30 menit. Kecepatan rata-ratanya adalah...",
      "options": [
        "50 km/jam",
        "60 km/jam",
        "65 km/jam",
        "75 km/jam"
      ],
      "correctIndex": 1,
      "explanation": "2 jam 30 menit = 2,5 jam → 150 / 2,5 = 60 km/jam."
    }
  },
  {
    "id": "kedinasan-kalkulus-stis",
    "track": "kedinasan",
    "pillar": "Sekolah Kedinasan • Matematika STIS",
    "title": "Kalkulus STIS: Limit, Turunan & Integral Dasar",
    "level": "HOTS STIS / STAN",
    "readTime": "16 menit",
    "exams": [
      "Polstat STIS",
      "PKN STAN",
      "STMKG"
    ],
    "summary": "Kuasai limit trigonometri, turunan suku banyak, dan integral tentu yang paling sering muncul di seleksi Matematika STIS.",
    "mentalModel": "Kalkulus STIS menekankan pola cepat: limit sin/tan = rasio koefisien, turunan = aturan daya, integral tentu = antiturunan lalu substitusi batas.",
    "howToSteps": [
      {
        "title": "Kenali bentuk limit tak tentu",
        "body": "Jika substitusi memberi 0/0, gunakan identitas atau aproksimasi. Untuk x→0: sin(ax) ≈ ax, 1 − cos(ax) ≈ a²x²/2."
      },
      {
        "title": "Turunkan suku demi suku",
        "body": "Gunakan d(axⁿ) = n·a·xⁿ⁻¹ dan turunan konstanta = 0. Sederhanakan sebelum substitusi."
      },
      {
        "title": "Integral tentu: antiturunan + batas",
        "body": "Cari F(x), lalu hitung F(b) − F(a). Periksa tanda dan satuan."
      }
    ],
    "formulas": [
      {
        "name": "Limit trigonometri",
        "expr": "$\\lim_{x\\to 0}\\frac{\\sin ax}{bx}=\\frac{a}{b}$",
        "note": "Berlaku untuk sin dan tan"
      },
      {
        "name": "Aproksimasi cos",
        "expr": "$1-\\cos(ax)\\approx \\frac{a^2x^2}{2}$",
        "note": "Saat x → 0"
      },
      {
        "name": "Aturan daya",
        "expr": "$\\frac{d}{dx}(ax^n)=nax^{n-1}$",
        "note": "Turunkan per suku"
      },
      {
        "name": "Integral tentu",
        "expr": "$\\int_a^b f(x)\\,dx = F(b)-F(a)$",
        "note": "F antiturunan f"
      }
    ],
    "workedExample": {
      "problem": "Hitung lim(x→0) (1 − cos 4x)/(2x²).",
      "steps": [
        "Gunakan 1 − cos 4x ≈ (4x)²/2 = 8x².",
        "Substitusi: 8x²/(2x²) = 4."
      ],
      "trap": "Lupa faktor ½ pada aproksimasi 1 − cos θ.",
      "answer": "4"
    },
    "proTips": [
      "Hafal turunan sin, cos, dan integralnya untuk soal STIS.",
      "Limit sin(ax)/(bx) = a/b hanya jika x→0 dan sudut dalam radian."
    ],
    "quickCheck": {
      "question": "Nilai lim(x→0) sin(8x)/(4x) adalah ...",
      "options": [
        "1/2",
        "1",
        "2",
        "4"
      ],
      "correctIndex": 2,
      "explanation": "Rasio koefisien: 8/4 = 2."
    }
  },
  {
    "id": "cpns-tiu-figural",
    "track": "cpns",
    "pillar": "CPNS • TIU Figural & Spasial",
    "title": "TIU Figural: Rotasi, Pencerminan & Pola Spasial",
    "level": "HOTS TIU",
    "readTime": "12 menit",
    "exams": [
      "CPNS SKD",
      "Sekolah Kedinasan"
    ],
    "summary": "Strategi membaca soal figural TIU: rotasi, pencerminan, jaring-jaring, dan pola jumlah sisi tanpa terkecoh.",
    "mentalModel": "Jangan menghafal gambar; lacak dua sifat saja: posisi/arah dan jumlah/rotasi. Gambar ulang cepat di coretan untuk tiap opsi.",
    "howToSteps": [
      {
        "title": "Lacak arah & sudut rotasi",
        "body": "Rotasi 90° searah jarum jam mengubah atas → kanan. Tandai satu titik jangkar pada bangun."
      },
      {
        "title": "Bedakan pencerminan vs rotasi",
        "body": "Pencerminan membalik orientasi (sisi kiri-kanan tertukar); rotasi mempertahankan orientasi."
      },
      {
        "title": "Uji jaring-jaring kubus",
        "body": "Jaring-jaring kubus punya 6 persegi; sisi berseberangan tidak pernah bersebelahan pada jaring-jaring lurus 4."
      },
      {
        "title": "Hitung pola jumlah sisi/gelap",
        "body": "Jika gambar berubah cepat, hitung jumlah sisi atau arsiran; sering membentuk deret sederhana."
      }
    ],
    "formulas": [
      {
        "name": "Rotasi 90° searah jarum jam",
        "expr": "$(x,y)\\to(y,-x)$",
        "note": "Berlawanan: (−y,x)"
      },
      {
        "name": "Pencerminan sumbu-x",
        "expr": "$(x,y)\\to(x,-y)$",
        "note": "Orientasi berbalik"
      }
    ],
    "workedExample": {
      "problem": "Sebuah bangun L diputar 90° searah jarum jam. Bagaimana arah kaki pendeknya jika semula menunjuk ke atas?",
      "steps": [
        "Atas diputar 90° searah jarum jam menjadi kanan.",
        "Maka kaki pendek menunjuk ke kanan."
      ],
      "trap": "Tertukar dengan putaran berlawanan arah jarum jam (menjadi kiri).",
      "answer": "Menunjuk ke kanan"
    },
    "proTips": [
      "Gunakan coretan untuk menggambar ulang dua opsi tersisa.",
      "Jangan habiskan >45 detik di satu soal figural."
    ],
    "quickCheck": {
      "question": "Titik (2, 3) diputar 90° searah jarum jam terhadap titik asal menjadi ...",
      "options": [
        "(3, −2)",
        "(−3, 2)",
        "(−2, 3)",
        "(2, −3)"
      ],
      "correctIndex": 0,
      "explanation": "(x,y) → (y,−x) → (3,−2)."
    }
  },
  {
    "id": "cpns-twk-sejarah",
    "track": "cpns",
    "pillar": "CPNS • TWK Sejarah & Pilar Negara",
    "title": "Sejarah TWK: Tonggak Pergerakan & Konstitusi",
    "level": "Hafalan Terarah",
    "readTime": "14 menit",
    "exams": [
      "CPNS SKD",
      "Sekolah Kedinasan"
    ],
    "summary": "Peta garis waktu pergerakan nasional, sidang BPUPKI/PPKI, dan pasal kunci UUD 1945 untuk TWK HOTS.",
    "mentalModel": "Kelompokkan sejarah menjadi tiga sumbu: tonggak pergerakan (1908–1945), kelahiran dasar negara (1945), dan amandemen (1999–2002).",
    "howToSteps": [
      {
        "title": "Garis waktu utama",
        "body": "Budi Utomo 1908, Sumpah Pemuda 1928, BPUPKI 1945 (29 Mei–1 Juni), PPKI 18 Agustus 1945."
      },
      {
        "title": "Sidang BPUPKI & Piagam Jakarta",
        "body": "Piagam Jakarta 22 Juni 1945 memuat tujuh kata yang diubah pada 18 Agustus 1945 sebelum UUD disahkan."
      },
      {
        "title": "Peta pasal kunci",
        "body": "Pasal 1 (bentuk negara), 27(3) bela negara, 28A–J HAM, 29 agama, 30 hankam, 31 pendidikan, 33 ekonomi, 34 fakir miskin."
      },
      {
        "title": "Amandemen",
        "body": "4 kali (1999, 2000, 2001, 2002); Pembukaan UUD 1945 tidak berubah."
      }
    ],
    "formulas": [
      {
        "name": "Urutan amandemen",
        "expr": "1999 • 2000 • 2001 • 2002",
        "note": "Pembukaan tetap"
      }
    ],
    "workedExample": {
      "problem": "Kapan rumusan Pancasila dalam Jakarta Charter disepakati?",
      "steps": [
        "Piagam Jakarta dirumuskan Panitia Sembilan dan disepakati 22 Juni 1945.",
        "Silanya kemudian diubah pada 18 Agustus 1945."
      ],
      "trap": "Jangan tertukar dengan tanggal pengesahan UUD 18 Agustus 1945.",
      "answer": "22 Juni 1945"
    },
    "proTips": [
      "Bedakan tanggal perumusan, pengesahan, dan amandemen.",
      "Pembukaan UUD 1945 tidak pernah diamandemen."
    ],
    "quickCheck": {
      "question": "UUD 1945 disahkan oleh PPKI pada tanggal ...",
      "options": [
        "29 Mei 1945",
        "1 Juni 1945",
        "22 Juni 1945",
        "18 Agustus 1945"
      ],
      "correctIndex": 3,
      "explanation": "PPKI mengesahkan UUD 1945 pada 18 Agustus 1945."
    }
  },
  {
    "id": "smp-ipa-terpadu",
    "track": "smp",
    "pillar": "Masuk SMP • IPA Terpadu",
    "title": "IPA SMP Lanjutan: Wujud Zat, Rantai Makanan & Tata Surya",
    "level": "SD → SMP",
    "readTime": "13 menit",
    "exams": [
      "Masuk SMP Unggulan",
      "SPMB"
    ],
    "summary": "Ringkas perubahan wujud, peran konsumen dalam rantai makanan, dan ciri planet untuk soal IPA dasar seleksi SMP.",
    "mentalModel": "Gunakan pasangan berlawanan: cair→gas menguap dan gas→cair mengembun; produsen→konsumen I→II; planet terdekat Merkurius.",
    "howToSteps": [
      {
        "title": "Peta perubahan wujud",
        "body": "Padat→cair mencair; cair→padat membeku; cair→gas menguap; gas→cair mengembun; padat→gas menyublim; gas→padat mengkristal."
      },
      {
        "title": "Rantai makanan",
        "body": "Produsen = tumbuhan; konsumen I = herbivora pemakan produsen; konsumen II = pemakan konsumen I; pengurai = jamur/bakteri."
      },
      {
        "title": "Tata surya cepat",
        "body": "Urutan dari Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus."
      }
    ],
    "formulas": [
      {
        "name": "Urutan planet",
        "expr": "Merkurius → Venus → Bumi → Mars → Jupiter → Saturnus → Uranus → Neptunus",
        "note": "Venus terpanas, Merkurius terdekat"
      }
    ],
    "workedExample": {
      "problem": "Pada rantai padi → belalang → katak → ular, siapa konsumen tingkat II?",
      "steps": [
        "Padi = produsen.",
        "Belalang = konsumen I.",
        "Katak = pemakan belalang = konsumen II."
      ],
      "trap": "Menganggap ular konsumen II; ular adalah konsumen III.",
      "answer": "Katak"
    },
    "proTips": [
      "Hafal urutan planet dengan jembatan keledai.",
      "Perhatikan arah panah pada rantai makanan menunjuk ke pemakan."
    ],
    "quickCheck": {
      "question": "Perubahan wujud gas menjadi padat disebut ...",
      "options": [
        "Menyublim",
        "Menguap",
        "Mengkristal (deposisi)",
        "Membeku"
      ],
      "correctIndex": 2,
      "explanation": "Gas → padat = mengkristal/deposisi."
    }
  },
  {
    "id": "sma-bahasa-inggris",
    "track": "sma",
    "pillar": "Masuk SMA • Bahasa Inggris",
    "title": "Bahasa Inggris SMA: Grammar Inti & Reading Cepat",
    "level": "SMP → SMA Favorit",
    "readTime": "14 menit",
    "exams": [
      "MAN Insan Cendekia",
      "SMA Taruna Nusantara",
      "Labschool"
    ],
    "summary": "Pola tenses, between/among, conditional, dan strategi skimming ide pokok untuk tes Bahasa Inggris masuk SMA.",
    "mentalModel": "Grammar diuji lewat pola: does/doesn’t + V1, if + past perfect → would have + V3, between untuk dua, among untuk kelompok.",
    "howToSteps": [
      {
        "title": "Cek subjek–kata kerja",
        "body": "He/She/It memakai -s pada present atau doesn’t + V1 pada negatif. They/We memakai do/doesn’t sesuai subjek."
      },
      {
        "title": "Conditional Type 3",
        "body": "If + had + V3, S + would have + V3."
      },
      {
        "title": "Preposisi & relative pronoun",
        "body": "between dua; among banyak. who untuk orang, which untuk benda, where untuk tempat."
      },
      {
        "title": "Reading: baca pertanyaan dulu",
        "body": "Cari kata kunci, pindai kalimat topik dan kalimat setelah namun/however."
      }
    ],
    "formulas": [
      {
        "name": "Conditional Type 3",
        "expr": "If + had + V3 → would have + V3",
        "note": "Fakta berlawanan di masa lalu"
      }
    ],
    "workedExample": {
      "problem": "Choose: She _____ like studying at night. (don’t / doesn’t / didn’t liked)",
      "steps": [
        "Subjek She orang ketiga tunggal → doesn’t.",
        "Bentuk setelah doesn’t = V1 like → doesn’t like."
      ],
      "trap": "Menambahkan -s setelah doesn’t (doesn’t likes).",
      "answer": "doesn’t like"
    },
    "proTips": [
      "Baca pertanyaan lebih dulu agar radar teks terarah.",
      "Coret opsi dengan kata selalu/never tanpa dukungan teks."
    ],
    "quickCheck": {
      "question": "The library is located _____ the post office and the bank.",
      "options": [
        "among",
        "between",
        "through",
        "across"
      ],
      "correctIndex": 1,
      "explanation": "Dua posisi jelas → between."
    }
  },
  {
    "id": "utbk-2026-format",
    "track": "utbk",
    "pillar": "UTBK-SNBT 2026 • Format Majemuk & Isian",
    "title": "Format UTBK 2026: Pilihan Majemuk Kompleks & Isian Singkat",
    "level": "Wajib Kuasai",
    "readTime": "10 menit",
    "exams": [
      "UTBK-SNBT"
    ],
    "summary": "Kenali aturan main soal UTBK 2026: tabel Benar/Salah (pilihan majemuk kompleks) dan isian singkat, plus strategi waktu dan pengecekan.",
    "mentalModel": "Pilihan majemuk kompleks bukan pilihan ganda biasa — kamu menilai setiap pernyataan secara mandiri. Isian singkat menuntut angka final yang presisi tanpa satuan.",
    "howToSteps": [
      {
        "title": "Tabel Benar/Salah",
        "body": "Untuk setiap baris, cari bukti langsung di teks/premis. Jangan memakai pola \"semua benar\" atau \"semua salah\" dari baris sebelumnya."
      },
      {
        "title": "Isian singkat",
        "body": "Masukkan angka/desimal tanpa teks atau satuan. Cek tanda, pembulatan, dan apakah diminta dalam satuan tertentu."
      },
      {
        "title": "Alokasi waktu",
        "body": "Jangan lebih dari 90–110 detik pada satu soal kompleks. Tandai lalu kembali di akhir subtes."
      }
    ],
    "formulas": [
      {
        "name": "Definisi kompleks",
        "expr": "4 pernyataan × (Benar | Salah)",
        "note": "Nilai tiap pernyataan terpisah"
      },
      {
        "name": "Isian singkat",
        "expr": "jawaban numerik saja: 204000 (bukan Rp204.000)",
        "note": "Tanpa spasi atau satuan"
      }
    ],
    "workedExample": {
      "problem": "Teks: \"Metode A memperbaiki nilai 7 poin, metode B 3 poin. Namun, metode B lebih mudah diterapkan.\" Pernyataan: \"Metode A selalu lebih baik dalam segala kondisi.\" Benar atau salah?",
      "steps": [
        "Kata \"selalu\" tidak didukung teks; teks justru menyebut kelebihan praktis metode B.",
        "Maka pernyataan salah."
      ],
      "trap": "Menyimpulkan dari angka 7 > 3 tanpa membaca kalimat \"Namun\".",
      "answer": "Salah"
    },
    "proTips": [
      "Isian singkat: tulis angka lalu baca ulang pertanyaan untuk memastikan yang diminta.",
      "Tabel Benar/Salah: tandai bukti di teks tiap baris."
    ],
    "quickCheck": {
      "question": "Pada soal pilihan majemuk kompleks UTBK 2026, jawaban berupa ...",
      "options": [
        "Satu opsi A–E",
        "Pasangan Benar/Salah untuk tiap pernyataan",
        "Pilihan ganda 2 jawaban benar",
        "Esai singkat"
      ],
      "correctIndex": 1,
      "explanation": "Pilihan majemuk kompleks memakai tabel Benar/Salah untuk setiap pernyataan."
    }
  },
  {
    "id": "cpns-twk-pancasila",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TWK",
    "title": "TWK Pancasila: Sejarah Perumusan, Lambang & Penerapan",
    "level": "SKD CPNS 2026–2027",
    "readTime": "5 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Membedakan sila Pancasila serta mengaitkan tiap sila dengan perilaku ASN Modern di soal situasional",
    "mentalModel": "Jangan hafal sila saja. Soal TWK Pancasila selalu memberi situasi, lalu minta sikap yang sesuai. Petakan kata kunci situasi ke sila: kebersamaan→gotong royong (3), musyawarah→(4), keadilan meritokrasi→(5), ketuhanan toleransi→(1), kemanusiaan empati HAM→(2).",
    "howToSteps": [
      {
        "title": "Kenali tokoh dan tonggak perumusan",
        "body": "BPUPK (29 Mei–1 Juni 1945) membahas dasar negara: Mr. Soepomo, Moh. Yamin, lalu Soekarno pada 1 Juni 1945. Panitia Sembilan menyusun Piagam Jakarta (22 Juni 1945). Sila pertama diubah menjadi \"Ketuhanan Yang Maha Esa\" pada sidang PPKI 18 Agustus 1945."
      },
      {
        "title": "Petakan simbol ke sila",
        "body": "Bintang→sila 1, Rantai→sila 2, Pohon Beringin→sila 3, Kepala Banteng→sila 4, Padi dan Kapas→sila 5. Simbol sering muncul di soal \"lambang yang sesuai dengan perilaku...\"."
      },
      {
        "title": "Ubah scenario menjadi sila",
        "body": "Temukan inti konflik dulu. Contoh: ASN membagi jalan rezeki merata antarkaryawan → sila 5. Toleransi ibadah di lingkungan kerja → sila 1. Musyawarah memilih ketua tim → sila 4."
      }
    ],
    "formulas": [
      {
        "name": "Urutan tokoh BPUPK",
        "expr": "Soepomo → Yamin → Soekarno (1 Juni)",
        "note": "Kesalahan umum: menyebut Soekarno sebagai pengusul pertama"
      },
      {
        "name": "Piagam Jakarta",
        "expr": "22 Juni 1945 — Panitia Sembilan",
        "note": "Pemecah momentum setelah BPUPK"
      },
      {
        "name": "Perubahan sila 1",
        "expr": "18 Agustus 1945 — PPKI",
        "note": "Menjadi \"Ketuhanan Yang Maha Esa\" untuk menarik pihak timur"
      }
    ],
    "workedExample": {
      "problem": "Sebuah kantor dinas menerapkan pembagian tugas berdasarkan kinerja terukur, bukan senioritas. Sila yang paling kuat mencerminkan sikap ini adalah...",
      "steps": [
        "Kinerja terukur → penghargaan berdasarkan usul dan hasil, bukan kedekatan.",
        "Sila 5: \"keadilan sosial bagi seluruh rakyat Indonesia\" menegaskan pemerataan kesempatan.",
        "Kunci: \"Keadilan sosial\" memuat meritokrasi."
      ],
      "trap": "Sila 4 (musyawarah) sering terpilih karena ada rapat, padahal inti skenario adalah pemerataan kesempatan.",
      "answer": "Sila kelima — keadilan sosial"
    },
    "proTips": [
      "Hafalkan urutan simbol: Bintang–Rantai–Beringin–Banteng–Padi Kapas.",
      "Jika dua sila tampak cocok, pilih yang lebih spesifik terhadap inti konflik.",
      "Waspada pertanyaan \"awal dasar negara\" — jawab Pancasila 1 Juni 1945, bukan Piagam Jakarta."
    ],
    "quickCheck": {
      "prompt": "Perilaku yang paling mencerminkan sila kedua Pancasila adalah...",
      "options": [
        "Menegakkan musyawarah di rapat warga",
        "Menghormati warga suku lain dengan tanpa membeda-bedakan haknya",
        "Mengutamakan senioritas dalam promosi",
        "Membayar pajak tepat waktu"
      ],
      "correctIndex": 1,
      "explanation": "Sila 2 menekankan kemanusiaan yang adil dan beradab; menghormati tanpa diskriminasi adalah contoh paling langsung."
    }
  },
  {
    "id": "cpns-tiu-deret",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TIU",
    "title": "TIU Deret Angka: Pola Bertingkat, Campuran & Cepat",
    "level": "SKD CPNS 2026–2027",
    "readTime": "6 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Memecahkan deret angka SKD dengan pola selisih, rasio, kuadrat, dan deret berselang dalam waktu kurang dari 45 detik",
    "mentalModel": "Cek tiga hal secara berurutan: selisih tetap (aritmetika), rasio tetap (geometri), lalu selisih tingkat dua. Jika pola gagal di semua suku, pecah deret jadi dua deret berselang (ganjil-genap).",
    "howToSteps": [
      {
        "title": "Hitung selisih antarsuku",
        "body": "Tulis selisih di bawah barisan. Bila selisih konstan → aritmetika (Un = a + (n−1)b). Bila tidak konstan tapi berubah konstan → selisih tingkat dua (barisan kuadrat)."
      },
      {
        "title": "Uji rasio dan pola kuadrat",
        "body": "Bila rasio antarsuku tetap → geometri (Un = a·r^(n−1)). Kenali kuadrat: 1,4,9,16,25 → n²; 2,8,18,32 → 2n²."
      },
      {
        "title": "Cek deret berselang",
        "body": "Bila pola tunggal tidak cocok, tandai suku ganjil dan genap secara terpisah. Banyak deret SKD adalah dua pola yang disisipkan bergantian."
      },
      {
        "title": "Batasi waktu",
        "body": "Satu soal deret idealnya ≤40 detik. Jika pola belum ketemu setelah dua uji, tandai dan lanjut."
      }
    ],
    "formulas": [
      {
        "name": "Aritmetika",
        "expr": "Un = a + (n−1)b",
        "note": "b = selisih tetap"
      },
      {
        "name": "Geometri",
        "expr": "Un = a·r^(n−1)",
        "note": "r = rasio tetap"
      },
      {
        "name": "Kuadrat",
        "expr": "Un = an² + bn + c",
        "note": "Deteksi lewat selisih tingkat dua konstan"
      },
      {
        "name": "Selisih tingkat dua",
        "expr": "Δ² konstan → deret kuadrat",
        "note": "Hitung d1, d2 dari barisan lalu bedakan"
      }
    ],
    "workedExample": {
      "problem": "2, 5, 11, 23, ... Suku berikutnya?",
      "steps": [
        "Selisih: 5−2=3, 11−5=6, 23−11=12.",
        "Selisih dengan rasio tetap 2 → pola geometri pada selisih.",
        "Selisih berikutnya: 12×2=24 → 23+24=47."
      ],
      "trap": "Berhenti di \"selisih naik\" lalu tebak 35 tanpa memeriksa rasio selisih.",
      "answer": "47"
    },
    "proTips": [
      "Selalu tulis selisih — kebanyakan deret SKD selesai di satu langkah ini.",
      "Angka besar tanpa pola linear → curigai kuadrat atau pangkat dua.",
      "Deret berselang sering punya suku negatif di posisi ganjil/genap."
    ],
    "quickCheck": {
      "prompt": "1, 3, 6, 10, 15, ... Suku berikutnya?",
      "options": [
        "18",
        "20",
        "21",
        "25"
      ],
      "correctIndex": 2,
      "explanation": "Selisih bertambah 1 tiap langkah (2,3,4,5) → selisih berikut 6 → 15+6=21."
    }
  },
  {
    "id": "cpns-tiu-silogisme",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TIU",
    "title": "TIU Penalaran Logis: Silogisme, Ingkaran & Implikasi",
    "level": "SKD CPNS 2026–2027",
    "readTime": "5 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Menyimpulkan sah atau tidaknya silogisme dan menentukan ingkaran pernyataan majemuk tanpa tertipu",
    "mentalModel": "Semua silogisme valid punya bentuk baku. Ubah kalimat ke bentuk \"Semua A adalah B\" atau \"A → B\" dulu, baru cocokkan polanya. Ingkaran implikasi \"p → q\" adalah \"p dan ¬q\", bukan \"¬p → ¬q\".",
    "howToSteps": [
      {
        "title": "Normalkan ke bentuk baku",
        "body": "Ubah kalimat menjadi kuantor: Semua/Tidak ada/Sebagian X adalah Y. Lalu samakan urutan suku: Premis mayor (M–P), premis minor (S–M), simpulan (S–P)."
      },
      {
        "title": "Kenali modus yang sah",
        "body": "Modus ponens: p→q, p ⊢ q. Modus tollens: p→q, ¬q ⊢ ¬p. Silogisme hipotetis: p→q, q→r ⊢ p→r. Selain itu, curigai kekeliruan."
      },
      {
        "title": "Ingkaran pernyataan majemuk",
        "body": "¬(p ∧ q) = ¬p ∨ ¬q. ¬(p ∨ q) = ¬p ∧ ¬q. ¬(p → q) = p ∧ ¬q. ¬(∀x P(x)) = ∃x ¬P(x)."
      },
      {
        "title": "Abaikan isi, fokus bentuk",
        "body": "Soal SKD sering memakai kalimat \"aneh\" untuk mengalihkan. Ganti tiap pernyataan jadi huruf p, q, r, lalu uji bentuknya."
      }
    ],
    "formulas": [
      {
        "name": "Kontraposisi",
        "expr": "p → q ≡ ¬q → ¬p",
        "note": "Konvers (q→p) dan invers (¬p→¬q) tidak setara"
      },
      {
        "name": "Ingkaran implikasi",
        "expr": "¬(p → q) ≡ p ∧ ¬q",
        "note": "Kesalahan umum: ¬p → ¬q"
      },
      {
        "name": "De Morgan",
        "expr": "¬(p ∧ q) ≡ ¬p ∨ ¬q",
        "note": "Balik operator sekaligus"
      },
      {
        "name": "Negasi kuantor",
        "expr": "¬(∀x P) ≡ ∃x ¬P",
        "note": "Dan sebaliknya"
      }
    ],
    "workedExample": {
      "problem": "Jika ASN disiplin, pelayanan cepat. Pelayanan lambat. Simpulan?",
      "steps": [
        "p: ASN disiplin; q: pelayanan cepat.",
        "Premis 1: p→q. Premis 2: ¬q.",
        "Modus tollens → ¬p: ASN tidak disiplin."
      ],
      "trap": "Memilih \"ASN tidak disiplin, maka pelayanan lambat\" — arah salah (invers, tidak sah).",
      "answer": "ASN tidak disiplin"
    },
    "proTips": [
      "Premis \"tidak ada\" (E) dan \"sebagian\" (I) punya aturan khusus: dua premis negatif tidak menghasilkan simpulan sah.",
      "Ubah semua implikasi ke ¬q → ¬p untuk cek cepat kesetaraan.",
      "Fokus ke bentuk logika — isi kalimat hampir selalu jebakan."
    ],
    "quickCheck": {
      "prompt": "Ingkaran dari \"Jika hujan, jalan basah\" adalah...",
      "options": [
        "Jika tidak hujan, jalan tidak basah",
        "Hujan dan jalan tidak basah",
        "Jika jalan basah, hujan",
        "Tidak hujan atau jalan basah"
      ],
      "correctIndex": 1,
      "explanation": "¬(p→q) ≡ p ∧ ¬q, yaitu hujan dan jalan tidak basah."
    }
  },
  {
    "id": "cpns-tkp-pelayanan",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TKP",
    "title": "TKP Pelayanan Publik: Pola Poin 5 dan Kata Kunci",
    "level": "SKD CPNS 2026–2027",
    "readTime": "5 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Mengenali pilihan bernilai 5 pada aspek Pelayanan Publik berdasarkan prinsip RAMAH, CEPAT, SOLUTIF, TAAT SOP, TANGGUNG JAWAB",
    "mentalModel": "TKP tidak punya jawaban salah. Semua opsi bernilai 1–5, dan nilai 5 selalu memuat: proaktif, solutif, taat aturan, tanpa mengorbankan etika. Pilihan \"cepat\" tanpa SOP justru bernilai 3–4.",
    "howToSteps": [
      {
        "title": "Kenali kategori aspek",
        "body": "TKP SKD memiliki beberapa aspek yang diuji (mis. kejujuran, kerja sama, pelayanan publik, adaptasi, orisinalitas, inisiatif). Setiap aspek punya \"resep\" poin 5 sendiri."
      },
      {
        "title": "Cari opsi yang proaktif + solutif",
        "body": "Pilihan bernilai 5 biasanya menawarkan solusi nyata, melibatkan pihak relevan, dan tidak menunggu perintah. Pilihan pasif (\"menunggu atasan\") biasanya 2–3."
      },
      {
        "title": "Hindari pilihan ekstrem atau melanggar",
        "body": "Melanggar SOP, menyalahkan orang lain, atau kerja sendiri tanpa koordinasi turun nilainya. Jangan pilih \"tidak ikut campur\" untuk aspek pelayanan."
      },
      {
        "title": "Teknik urutkan 5→1",
        "body": "Nilai tiap opsi di kepala, lalu pilih yang paling lengkap unsurnya. Jika dua opsi bernilai 5, kerjakan soal berikutnya — jarang muncul dua bintang."
      }
    ],
    "formulas": [
      {
        "name": "SAMKOTATAN",
        "expr": "Sikap + Alur + Mandiri + Kerja sama + Tanggung jawab",
        "note": "Mnemonik bantu cek kelengkapan opsi poin 5"
      },
      {
        "name": "Prinsip pelayanan",
        "expr": "Ramah • Cepat • Solutif • Taat SOP",
        "note": "Kata kunci yang harus ada di opsi terbaik"
      },
      {
        "name": "Sinyal nilai rendah",
        "expr": "Menunggu • Menyalahkan • Pasif • Melanggar aturan",
        "note": "Biasanya 1–3"
      }
    ],
    "workedExample": {
      "problem": "Warga mengeluh antrean lama di loket; sistem tiket rusak sementara. Sikap terbaik?",
      "steps": [
        "Masalah: antrean lama + sistem tiket rusak.",
        "Opsi poin 5: proaktif, solutif, tetap tertib SOP.",
        "Pilih: mengumumkan urutan manual sambil berkoordinasi memulihkan tiket — warga tetap terlayani."
      ],
      "trap": "\"Menyuruh warga sabar menunggu perbaikan\" — pasif, hanya nilai 2–3.",
      "answer": "Organisasikan antrean manual dan koordinasikan perbaikan sistem"
    },
    "proTips": [
      "Aspek TKP bersifat mandiri; jangan tertipu skenario satu soal untuk dua aspek.",
      "Opsi yang menyelesaikan masalah sekaligus mematuhi prosedur hampir selalu 5.",
      "Jangan habiskan >50 detik per soal TKP; total 45 soal / 100 menit untuk 3 aspek gabungan."
    ],
    "quickCheck": {
      "prompt": "Rekan kerja baru kesulitan memakai aplikasi pelaporan. Tindakan bernilai 5?",
      "options": [
        "Mengambil alih tugasnya setiap kali agar cepat",
        "Membiarkannya belajar sendiri",
        "Membantu bertahap dengan panduan ringkas hingga mandiri",
        "Melaporkan kepada atasan agar ditugaskan di tempat lain"
      ],
      "correctIndex": 2,
      "explanation": "Proaktif, solutif, dan memberdayakan — sesuai prinsip pelayanan dan kerja sama."
    }
  },
  {
    "id": "cpns-twk-bela-negara",
    "track": "cpns",
    "pillar": "CPNS • TWK Sejarah & Pilar Negara",
    "title": "TWK Bela Negara & Integritas: NIlai Dasar ASN BerAKHLAK",
    "level": "SKD CPNS 2026–2027",
    "readTime": "5 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Menghubungkan nilai Bela Negara dan core values ASN BerAKHLAK dengan skenario perilaku nyata",
    "mentalModel": "Bela Negara tidak selalu soal perang. Nilai SKD: cinta tanah air, kesadaran berbangsa-bernegara, setia pada Pancasila, rela berkorban, kemampuan awal bela negara. Untuk soal sikap, cari perilaku yang konkret, konsisten, dan tidak merugikan publik.",
    "howToSteps": [
      {
        "title": "Hafalkan lima nilai dasar Bela Negara",
        "body": "Cinta tanah air; kesadaran berbangsa dan bernegara; setia pada Pancasila sebagai ideologi; rela berkorban untuk bangsa dan negara; kemampuan awal belanegara (disiplin, fisik, mental)."
      },
      {
        "title": "Kaitkan dengan BerAKHLAK",
        "body": "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. Soal integritas biasanya menanyakan sikap jujur dan akuntabel."
      },
      {
        "title": "Terjemahkan ke perilaku sehari-hari",
        "body": "Contoh: memakai produk dalam negeri → cinta tanah air. Menolak suap → integritas/loyal. Menyelesaikan tugas tepat waktu → akuntabel/kompeten."
      },
      {
        "title": "Waspadai jawaban normatif kosong",
        "body": "Opsi seperti \"mencintai tanah air sepenuh hati\" tanpa tindakan biasanya bernilai rendah. Pilih yang konkret."
      }
    ],
    "formulas": [
      {
        "name": "Nilai Bela Negara",
        "expr": "5 nilai dasar",
        "note": "Cinta tanah air • Kesadaran • Setia Pancasila • Rela berkorban • Kemampuan awal"
      },
      {
        "name": "BerAKHLAK",
        "expr": "7 core values ASN",
        "note": "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif"
      },
      {
        "name": "Poin 5 integritas",
        "expr": "Jujur + Konsisten + Bertanggung jawab",
        "note": "Tanpa pamrih atau kepentingan pribadi"
      }
    ],
    "workedExample": {
      "problem": "Seorang ASN diminta atasan mempercepat surat izin tanpa memeriksa kelengkapan berkas. Sikap terbaik?",
      "steps": [
        "Ada dua nilai: loyal kepada atasan dan akuntabel/taat prosedur.",
        "Opsi terbaik tetap memeriksa kelengkapan, namun menjelaskan alasannya kepada atasan.",
        "Menyerah pada permintaan = tidak akuntabel; menolak mentah = kurang loyal."
      ],
      "trap": "\"Langsung memproses karena atasan meminta\" — melanggar SOP dan akuntabilitas.",
      "answer": "Memeriksa kelengkapan lalu melapor singkat kepada atasan"
    },
    "proTips": [
      "Bela negara paling sering diuji lewat sikap sehari-hari, bukan perang.",
      "Hafalkan 7 nilai BerAKHLAK; soal \"nilai yang mencerminkan...\" kerap menguji ini.",
      "Opsi yang menggabungkan prosedur + komunikasi biasanya terbaik."
    ],
    "quickCheck": {
      "prompt": "Core values ASN \"Akuntabel\" paling tepat diwujudkan dengan...",
      "options": [
        "Bekerja cepat tanpa laporan",
        "Menyelesaikan tugas sesuai prosedur dan dapat dipertanggungjawabkan",
        "Selalu setuju dengan atasan",
        "Bekerja tanpa koordinasi tim"
      ],
      "correctIndex": 1,
      "explanation": "Akuntabel = dapat dipertanggungjawabkan; prosedur + pertanggungjawaban adalah intinya."
    }
  },
  {
    "id": "cpns-tiu-penalaran",
    "track": "cpns",
    "pillar": "CPNS & Sekolah Kedinasan • TIU",
    "title": "TIU Penalaran Analitis: Urutan, Perbandingan & Jadwal",
    "level": "SKD CPNS 2026–2027",
    "readTime": "6 min",
    "exams": [
      "CPNS",
      "SKD"
    ],
    "summary": "Menyelesaikan soal penalaran analitis (urutan posisi, jadwal, perbandingan) dengan penyusunan tabel dan eliminasi cepat",
    "mentalModel": "Jangan coba menebak urutan di kepala. Tulis posisi 1..n sebagai slot kosong, lalu tempel syarat satu per satu. Simbol \"<\" untuk urutan, \"≠\" untuk larangan. Jawaban valid = satu-satunya yang memenuhi semua syarat.",
    "howToSteps": [
      {
        "title": "Gambar struktur soal",
        "body": "Tentukan jumlah objek/posisi (mis. 5 orang duduk berjajar). Buat slot 1–5. Tandai posisi yang langsung pasti dari syarat."
      },
      {
        "title": "Terjemahkan setiap syarat",
        "body": "\"A di sebelah B\" → posisi berurutan. \"C tidak di ujung\" → posisi 2..4. \"D lebih awal dari E\" → D<E. Tulis di samping tabel."
      },
      {
        "title": "Tempelkan syarat paling ketat dulu",
        "body": "Mulai dari syarat yang paling membatasi (mis. \"X tepat di tengah\"). Lalu sisa opsi berkurang drastis."
      },
      {
        "title": "Uji pilihan jawaban",
        "body": "Bila perlu, cek tiap opsi jawaban satu per satu terhadap syarat. Opsi yang melanggar satu syarat langsung coret."
      }
    ],
    "formulas": [
      {
        "name": "Slot posisi",
        "expr": "1..n",
        "note": "Selalu gambar tabel posisi, jangan tebak"
      },
      {
        "name": "Relasi urutan",
        "expr": "A < B",
        "note": "A lebih awal/di kiri B"
      },
      {
        "name": "Larangan",
        "expr": "X ≠ ujung",
        "note": "Batasi domain posisi"
      },
      {
        "name": "Eliminasi opsi",
        "expr": "Coret opsi yang melanggar ≥1 syarat",
        "note": "Cek cepat per opsi jika bingung"
      }
    ],
    "workedExample": {
      "problem": "Lima orang (A,B,C,D,E) duduk berjajar. B di tengah. A di sebelah B. C di ujung kiri. D tidak di ujung kanan. Siapa yang mungkin di ujung kanan?",
      "steps": [
        "Slot: 1 2 3 4 5. C di 1; B di 3; A di sebelah B → posisi 2 atau 4.",
        "Sisa E dan D. D tidak di posisi 5.",
        "Jika A di 2 → posisi 4,5 = D,E atau E,D; D tidak 5 → D=4, E=5. Jika A di 4 → posisi 2,5 = D,E; D bisa 2 atau 5.",
        "Ujung kanan bisa E (dari kasus 1) atau D (kasus 2)."
      ],
      "trap": "Melupakan urutan kasus saat A di posisi 2 vs 4 — jawaban menjadi ragu.",
      "answer": "Bisa E atau D, tergantung penempatan A"
    },
    "proTips": [
      "Selalu gambar slot. Tanpa gambar, Anda akan salah tempel syarat.",
      "Satu syarat sering langsung mengunci satu posisi — cari itu dulu.",
      "Jika jawaban berupa \"yang mungkin\", cek semua opsi terhadap syarat; pilih yang tidak melanggar."
    ],
    "quickCheck": {
      "prompt": "P, Q, R, S duduk berjajar. R di posisi 2. P tidak bersebelahan dengan S. S di ujung kanan. Siapa yang pasti di posisi 1 dan 3?",
      "options": [
        "P di 1, Q di 3",
        "Q di 1, P di 3",
        "S di 1, P di 3",
        "Tidak dapat ditentukan"
      ],
      "correctIndex": 0,
      "explanation": "Slot: 1, 2=R, 3, 4=S. Sisa posisi 1 dan 3 untuk P dan Q. P tidak bersebelahan S → P tidak di 3, jadi P=1 dan Q=3."
    }
  }
];
