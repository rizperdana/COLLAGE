// Merged COLLAGE data — flashcards
// Schema: docs/CONTENT_SCHEMA.json. Original practice content; verify official exam rules with each exam board.

export const FLASHCARDS = [
  {
    "id": "fc-1",
    "category": "Algebra",
    "front": "Vieta's Formulas for ax² + bx + c = 0",
    "back": "Sum of roots: r₁ + r₂ = -b/a\nProduct of roots: r₁·r₂ = c/a\nBonus: r₁² + r₂² = (r₁ + r₂)² - 2r₁r₂",
    "whenToUse": "SAT, UTBK, JEE, Gaokao — anytime a question asks about root sums/products without needing individual roots."
  },
  {
    "id": "fc-2",
    "category": "Algebra",
    "front": "When does a line y = mx + k touch a parabola at exactly ONE point?",
    "back": "Equate both curves, form Ax² + Bx + C = 0, and set the Discriminant Δ = B² - 4AC = 0.",
    "whenToUse": "Tangency and 'how many real intersections' questions."
  },
  {
    "id": "fc-3",
    "category": "Calculus",
    "front": "King's Property of Definite Integrals",
    "back": "∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b - x) dx\nAdd both integrals (2I) to cancel messy sin/cos or symmetric denominators.",
    "whenToUse": "JEE, Gaokao, IB HL & EJU definite integrals with symmetric trig bounds like [0, π/2]."
  },
  {
    "id": "fc-4",
    "category": "Calculus",
    "front": "3-Term Taylor Series Anchors (near x = 0)",
    "back": "eˣ ≈ 1 + x + x²/2\nsin(x) ≈ x - x³/6\ncos(x) ≈ 1 - x²/2\nln(1 + x) ≈ x - x²/2",
    "whenToUse": "Instant 0/0 limit evaluation when L'Hôpital gets messy."
  },
  {
    "id": "fc-5",
    "category": "Calculus",
    "front": "Condition for a Cubic f(x) to be Strictly Increasing on all of ℝ",
    "back": "Leading coefficient a > 0 AND the derivative quadratic f'(x) = 0 has Discriminant Δ ≤ 0 (so f'(x) ≥ 0 everywhere).",
    "whenToUse": "Suneung, JEE, Gaokao, A-Level monotonicity parameter range problems."
  },
  {
    "id": "fc-6",
    "category": "Probability",
    "front": "Complementary Counting Rule ('At Least One')",
    "back": "P(at least one) = 1 - P(none)\nValid Count = Total Unrestricted - Forbidden Cases",
    "whenToUse": "Any committee, dice, coin, or password question containing 'at least one'."
  },
  {
    "id": "fc-7",
    "category": "Probability",
    "front": "Independent vs. Mutually Exclusive Events",
    "back": "Independent: P(A ∩ B) = P(A)·P(B)\nMutually Exclusive: P(A ∩ B) = 0 (cannot both occur)\nNote: Two non-zero mutually exclusive events are NEVER independent!",
    "whenToUse": "IB, SAT, UTBK & JEE probability traps."
  },
  {
    "id": "fc-8",
    "category": "Probability",
    "front": "AM-GM Inequality (Positive Reals)",
    "back": "(a + b) / 2 ≥ √(ab), with equality iff a = b.\nShortcut: x + 1/x ≥ 2 for all x > 0.",
    "whenToUse": "Gaokao, JEE & Olympiad min/max algebra questions without calculus."
  },
  {
    "id": "fc-9",
    "category": "Logic",
    "front": "The Contrapositive Equivalence",
    "back": "(P → Q) is logically IDENTICAL to (~Q → ~P).\nWarning: Q → P (Converse) and ~P → ~Q (Inverse) are INVALID traps!",
    "whenToUse": "UTBK-SNBT TPS, UCAT Decision Making, LNAT & TestAS."
  },
  {
    "id": "fc-10",
    "category": "Logic",
    "front": "How to Negate 'All A are B' and 'P AND Q'",
    "back": "~(All A are B) ≡ Some A are NOT B (NOT 'No A are B'!).\n~(P ∧ Q) ≡ ~P ∨ ~Q (De Morgan's Law).",
    "whenToUse": "Deduction & logical negation multiple-choice questions."
  },
  {
    "id": "fc-11",
    "category": "Physics",
    "front": "Work-Energy Stopping Distance on a Rough Floor",
    "back": "From height H onto rough floor μ:\nmgH = μmgd  ⇒  d = H / μ\nIndependent of mass m and gravity g!",
    "whenToUse": "JEE, EJU, IB & A-Level ramp-to-friction speed checks."
  },
  {
    "id": "fc-12",
    "category": "Physics",
    "front": "1D Elastic vs. Perfectly Inelastic Collisions",
    "back": "Both conserve Momentum: Σp_i = Σp_f.\nElastic ONLY: KE conserved & v₁ + v₁' = v₂ + v₂'.\nInelastic (sticking): v_f = (m₁v₁ + m₂v₂)/(m₁ + m₂), KE is lost.",
    "whenToUse": "Rapid collision triage across all STEM entrance exams."
  },
  {
    "id": "fc-13",
    "category": "Data",
    "front": "Shift (+c) vs. Scale (×k) Effects on Statistics",
    "back": "Adding +c shifts Mean & Median by +c; Standard Deviation & IQR stay UNCHANGED.\nMultiplying by k scales Mean, Median, SD & IQR all by |k|.",
    "whenToUse": "SAT, UTBK, AP Stats & IB data transformation questions."
  },
  {
    "id": "fc-14",
    "category": "Data",
    "front": "Successive Percentage Change Formula",
    "back": "Final = Initial × (1 + r₁)(1 + r₂)\nExample: +20% then -20% = 1.2 × 0.8 = 0.96 (-4% net loss!).",
    "whenToUse": "UTBK PK, SAT, UCAT Quantitative Reasoning."
  },
  {
    "id": "fc-15",
    "category": "Reading & Writing",
    "front": "IELTS / Critical Reading: FALSE vs. NOT GIVEN",
    "back": "FALSE = Passage directly contradicts the statement.\nNOT GIVEN = Passage omits the specific detail or comparison (even if it feels plausible in real life).",
    "whenToUse": "IELTS Academic, SAT Inference & UTBK Literasi."
  },
  {
    "id": "fc-16",
    "category": "Reading & Writing",
    "front": "PMEL High-Band Essay Paragraph Blueprint",
    "back": "P = Point (debatable topic claim)\nM = Mechanism (explain HOW/WHY causally)\nE = Evidence (concrete real-world case)\nL = Link (connect back to thesis tension)",
    "whenToUse": "IELTS Task 2, TOEFL, IB TOK/EE, LNAT & Gaokao essays."
  },
  {
    "id": "fc-utbk-pu-induktif-rule",
    "category": "Penalaran Umum",
    "front": "Inti materi — Penalaran Induktif: Pola, Generalisasi, dan Kausalitas",
    "back": "Cek selisih dulu; bila tidak tetap, cek rasio, lalu selisih tingkat kedua atau bentuk kuadrat. Rumus Un = a + (n − 1)b membantu menghitung suku ke-n tanpa mengulang.",
    "whenToUse": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas"
  },
  {
    "id": "fc-utbk-pu-induktif-f1",
    "category": "Penalaran Umum",
    "front": "Penalaran Induktif: Pola, Generalisasi, dan Kausalitas — Pola bilangan: kenali perubahan yang berulang?",
    "back": "Suku ke-n dapat dihitung dengan Un = a + (n − 1)b, dengan a suku pertama dan b selisih tetap.",
    "whenToUse": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pu-induktif-f2",
    "category": "Penalaran Umum",
    "front": "Penalaran Induktif: Pola, Generalisasi, dan Kausalitas — Pola bilangan: kenali perubahan yang berulang?",
    "back": "Barisan kuadrat seperti 1, 4, 9, 16, 25 mengikuti Un = n².",
    "whenToUse": "UTBK-SNBT · Penalaran Induktif: Pola, Generalisasi, dan Kausalitas (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pu-deduktif-rule",
    "category": "Penalaran Umum",
    "front": "Inti materi — Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan",
    "back": "Sah: modus ponens (P → Q, P ⊢ Q) dan modus tollens (P → Q, ¬Q ⊢ ¬P). Tidak sah: menegaskan konsekuen dan menolak anteseden.",
    "whenToUse": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan"
  },
  {
    "id": "fc-utbk-pu-deduktif-f1",
    "category": "Penalaran Umum",
    "front": "Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan — Modus ponens dan modus tollens?",
    "back": "Kondisional \"Jika P maka Q\" (P → Q) berarti setiap kali P terjadi, Q pasti terjadi.",
    "whenToUse": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pu-deduktif-f2",
    "category": "Penalaran Umum",
    "front": "Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan — Modus ponens dan modus tollens?",
    "back": "Modus ponens: P → Q, P benar, maka Q benar.",
    "whenToUse": "UTBK-SNBT · Penalaran Deduktif: Premis, Kondisional, dan Kesimpulan (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pu-kuantitatif-rule",
    "category": "Penalaran Umum",
    "front": "Inti materi — Penalaran Kuantitatif: Hubungan Bilangan",
    "back": "Ikuti urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang. Rasio dan persen: cari nilai satu bagian atau ubah ke desimal lalu bagi.",
    "whenToUse": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan"
  },
  {
    "id": "fc-utbk-pu-kuantitatif-f1",
    "category": "Penalaran Umum",
    "front": "Penalaran Kuantitatif: Hubungan Bilangan — Hierarki operasi dan bilangan negatif?",
    "back": "Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20.",
    "whenToUse": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pu-kuantitatif-f2",
    "category": "Penalaran Umum",
    "front": "Penalaran Kuantitatif: Hubungan Bilangan — Hierarki operasi dan bilangan negatif?",
    "back": "(-4) × (-3) = 12.",
    "whenToUse": "UTBK-SNBT · Penalaran Kuantitatif: Hubungan Bilangan (formula/rule 2)"
  },
  {
    "id": "fc-utbk-ppu-makna-rule",
    "category": "Pengetahuan dan Pemahaman Umum",
    "front": "Inti materi — Makna Kata dalam Konteks",
    "back": "Periksa pelaku, kata tetangga, dan akibat untuk menyimpulkan makna kata. Kata dengan pelaku tidak lazim biasanya bermakna kiasan.",
    "whenToUse": "UTBK-SNBT · Makna Kata dalam Konteks"
  },
  {
    "id": "fc-utbk-ppu-hubungan-rule",
    "category": "Pengetahuan dan Pemahaman Umum",
    "front": "Inti materi — Hubungan Antar-Kalimat dan Paragraf",
    "back": "Kenali penanda: sebab-akibat, pertentangan, penambahan, urutan, contoh. Hubungan bisa ada tanpa kata penghubung; uji dengan isi kalimat.",
    "whenToUse": "UTBK-SNBT · Hubungan Antar-Kalimat dan Paragraf"
  },
  {
    "id": "fc-utbk-ppu-simpulan-rule",
    "category": "Pengetahuan dan Pemahaman Umum",
    "front": "Inti materi — Simpulan yang Didukung Bacaan",
    "back": "Simpulan sah bila tidak ada kasus teks benar tetapi simpulan salah. Kuantor: \"sebagian\" tidak boleh menjadi \"semua\"; \"tidak semua\" = \"sebagian bukan\".",
    "whenToUse": "UTBK-SNBT · Simpulan yang Didukung Bacaan"
  },
  {
    "id": "fc-utbk-pbm-gagasan-rule",
    "category": "Pemahaman Bacaan dan Menulis",
    "front": "Inti materi — Gagasan Utama, Simpulan, dan Kalimat Penjelas",
    "back": "Gagasan utama tetap berdiri walau detail dihapus. Simpulan tidak boleh menambah informasi baru.",
    "whenToUse": "UTBK-SNBT · Gagasan Utama, Simpulan, dan Kalimat Penjelas"
  },
  {
    "id": "fc-utbk-pbm-gagasan-f1",
    "category": "Pemahaman Bacaan dan Menulis",
    "front": "Gagasan Utama, Simpulan, dan Kalimat Penjelas — Simpulan dan kalimat penutup?",
    "back": "Untuk teks \"sampah menyumbat sungai → banjir\", penutup yang sesuai adalah saran menghindari membuang sampah ke sungai.",
    "whenToUse": "UTBK-SNBT · Gagasan Utama, Simpulan, dan Kalimat Penjelas (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pbm-susunan-rule",
    "category": "Pemahaman Bacaan dan Menulis",
    "front": "Inti materi — Susunan Kalimat, Kohesi, dan Kalimat Efektif",
    "back": "Kalimat lengkap punya subjek dan predikat; keterangan \"bagi ...\" tidak menggantikan subjek. Hemat: hapus kata bermakna ganda dan pengulangan yang tidak perlu.",
    "whenToUse": "UTBK-SNBT · Susunan Kalimat, Kohesi, dan Kalimat Efektif"
  },
  {
    "id": "fc-utbk-pbm-susunan-f1",
    "category": "Pemahaman Bacaan dan Menulis",
    "front": "Susunan Kalimat, Kohesi, dan Kalimat Efektif — Kohesi dan urutan paragraf?",
    "back": "Paragraf eksposisi lazimnya: pengertian → rincian/manfaat → masalah → simpulan.",
    "whenToUse": "UTBK-SNBT · Susunan Kalimat, Kohesi, dan Kalimat Efektif (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pbm-sunting-rule",
    "category": "Pemahaman Bacaan dan Menulis",
    "front": "Inti materi — Ejaan, Diksi, dan Penyuntingan Kalimat",
    "back": "Kata baku: aktivitas, analisis, praktik, kualitas, objek, subjek. Hindari pengulangan makna: mundur ke belakang, para siswa-siswa, saling tolong-menolong.",
    "whenToUse": "UTBK-SNBT · Ejaan, Diksi, dan Penyuntingan Kalimat"
  },
  {
    "id": "fc-utbk-pk-bilangan-rule",
    "category": "Pengetahuan Kuantitatif",
    "front": "Inti materi — Bilangan: Aritmetika, Rasio, dan Persen",
    "back": "Urutan operasi: kurung, pangkat, kali/bagi, tambah/kurang. Rasio: cari satu bagian = total ÷ jumlah bagian.",
    "whenToUse": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen"
  },
  {
    "id": "fc-utbk-pk-bilangan-f1",
    "category": "Pengetahuan Kuantitatif",
    "front": "Bilangan: Aritmetika, Rasio, dan Persen — Urutan operasi dan bilangan negatif?",
    "back": "Urutan: kurung → pangkat/akar → kali/bagi (kiri ke kanan) → tambah/kurang (kiri ke kanan).",
    "whenToUse": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pk-bilangan-f2",
    "category": "Pengetahuan Kuantitatif",
    "front": "Bilangan: Aritmetika, Rasio, dan Persen — Urutan operasi dan bilangan negatif?",
    "back": "Contoh: 20 − 12 ÷ 4 + 3 = 20 − 3 + 3 = 20.",
    "whenToUse": "UTBK-SNBT · Bilangan: Aritmetika, Rasio, dan Persen (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pk-aljabar-rule",
    "category": "Pengetahuan Kuantitatif",
    "front": "Inti materi — Aljabar: Persamaan, Fungsi, dan Sistem Persamaan",
    "back": "Persamaan: operasi sama di kedua ruas, lalu cek. Fungsi: ganti x dengan input termasuk tandanya.",
    "whenToUse": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan"
  },
  {
    "id": "fc-utbk-pk-aljabar-f1",
    "category": "Pengetahuan Kuantitatif",
    "front": "Aljabar: Persamaan, Fungsi, dan Sistem Persamaan — Persamaan linear satu variabel?",
    "back": "Contoh: 2x + 3 = 4x − 7 → 3 + 7 = 4x − 2x → 10 = 2x → x = 5.",
    "whenToUse": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pk-aljabar-f2",
    "category": "Pengetahuan Kuantitatif",
    "front": "Aljabar: Persamaan, Fungsi, dan Sistem Persamaan — Nilai fungsi?",
    "back": "f(x) = rumus, nilai f(a) dihitung dengan mengganti setiap x dengan a.",
    "whenToUse": "UTBK-SNBT · Aljabar: Persamaan, Fungsi, dan Sistem Persamaan (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pk-geometri-rule",
    "category": "Pengetahuan Kuantitatif",
    "front": "Inti materi — Geometri: Keliling, Luas, dan Sifat Bangun",
    "back": "Keliling persegi panjang 2(p + l); luas p × l; luas segitiga ½ × alas × tinggi. Persegi: 4 sisi sama, 4 sudut siku-siku; jajar genjang: sudut tidak harus siku-siku.",
    "whenToUse": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun"
  },
  {
    "id": "fc-utbk-pk-geometri-f1",
    "category": "Pengetahuan Kuantitatif",
    "front": "Geometri: Keliling, Luas, dan Sifat Bangun — Keliling dan luas bangun datar?",
    "back": "Gunakan π = 22/7 atau 3,14 sesuai petunjuk soal.",
    "whenToUse": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pk-geometri-f2",
    "category": "Pengetahuan Kuantitatif",
    "front": "Geometri: Keliling, Luas, dan Sifat Bangun — Pythagoras?",
    "back": "Pada segitiga siku-siku: a² + b² = c², dengan c sisi miring (hipotenusa).",
    "whenToUse": "UTBK-SNBT · Geometri: Keliling, Luas, dan Sifat Bangun (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pk-data-rule",
    "category": "Pengetahuan Kuantitatif",
    "front": "Inti materi — Statistika dan Probabilitas",
    "back": "Rata-rata = jumlah ÷ banyak data. Median: urutkan dulu, ambil nilai tengah.",
    "whenToUse": "UTBK-SNBT · Statistika dan Probabilitas"
  },
  {
    "id": "fc-utbk-pk-data-f1",
    "category": "Pengetahuan Kuantitatif",
    "front": "Statistika dan Probabilitas — Ukuran pemusatan?",
    "back": "Rata-rata = jumlah seluruh data ÷ banyak data.",
    "whenToUse": "UTBK-SNBT · Statistika dan Probabilitas (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pk-data-f2",
    "category": "Pengetahuan Kuantitatif",
    "front": "Statistika dan Probabilitas — Ukuran pemusatan?",
    "back": "Median = nilai tengah setelah data diurutkan.",
    "whenToUse": "UTBK-SNBT · Statistika dan Probabilitas (formula/rule 2)"
  },
  {
    "id": "fc-utbk-lip-informasi-rule",
    "category": "Literasi Ilmu Pengetahuan",
    "front": "Inti materi — Membaca Bukti dalam Teks Sains",
    "back": "Bukti sains: apa yang diukur, siapa, kondisi apa. Bedakan informasi eksplisit dari tafsiran yang ditambahkan.",
    "whenToUse": "UTBK-SNBT · Membaca Bukti dalam Teks Sains"
  },
  {
    "id": "fc-utbk-lip-inferensi-rule",
    "category": "Literasi Ilmu Pengetahuan",
    "front": "Inti materi — Inferensi dalam Teks Sosial-Humaniora",
    "back": "Inferensi = gabungan beberapa pernyataan teks, bukan satu kalimat. \"Setelah\" ≠ \"karena\"; cek apakah sebab disebut.",
    "whenToUse": "UTBK-SNBT · Inferensi dalam Teks Sosial-Humaniora"
  },
  {
    "id": "fc-utbk-lip-evaluasi-rule",
    "category": "Literasi Ilmu Pengetahuan",
    "front": "Inti materi — Evaluasi Kredibilitas, Argumen, dan Refleksi",
    "back": "Sumber kredibel: penulis/lembaga jelas, metode, data, tanggal. Periksa kepentingan dan ada/tidaknya data pembanding.",
    "whenToUse": "UTBK-SNBT · Evaluasi Kredibilitas, Argumen, dan Refleksi"
  },
  {
    "id": "fc-utbk-lbe-main-idea-rule",
    "category": "Literasi Bahasa Inggris",
    "front": "Inti materi — Main Idea and Text Structure",
    "back": "Main idea covers the whole passage; details only support it. Structures: problem–solution, cause–effect, compare–contrast, chronological.",
    "whenToUse": "UTBK-SNBT · Main Idea and Text Structure"
  },
  {
    "id": "fc-utbk-lbe-inference-rule",
    "category": "Literasi Bahasa Inggris",
    "front": "Inti materi — Inference and Context Vocabulary",
    "back": "Inference = supported conclusion, not a guess. Context: cause, effect, contrast, and synonyms reveal word meaning.",
    "whenToUse": "UTBK-SNBT · Inference and Context Vocabulary"
  },
  {
    "id": "fc-utbk-lbe-inference-f1",
    "category": "Literasi Bahasa Inggris",
    "front": "Inference and Context Vocabulary — Context vocabulary?",
    "back": "\"During the long drought, water became scarce — villagers walked far to find it.\" The need to walk far tells us scarce = in short supply.",
    "whenToUse": "UTBK-SNBT · Inference and Context Vocabulary (formula/rule 1)"
  },
  {
    "id": "fc-utbk-lbe-evidence-rule",
    "category": "Literasi Bahasa Inggris",
    "front": "Inti materi — Evidence, Author's Purpose, and Argument",
    "back": "Match evidence to the exact claim (measure what the claim measures). NOT supported can be a true statement that is simply absent from the passage.",
    "whenToUse": "UTBK-SNBT · Evidence, Author's Purpose, and Argument"
  },
  {
    "id": "fc-utbk-pm-model-rule",
    "category": "Penalaran Matematika",
    "front": "Inti materi — Memodelkan Situasi Nyata",
    "back": "Tentukan variabel dan satuan sebelum menghitung. Jarak = kecepatan × waktu; satuan harus cocok.",
    "whenToUse": "UTBK-SNBT · Memodelkan Situasi Nyata"
  },
  {
    "id": "fc-utbk-pm-model-f1",
    "category": "Penalaran Matematika",
    "front": "Memodelkan Situasi Nyata — Model linear jarak–kecepatan–waktu?",
    "back": "Untuk kecepatan tetap: jarak = kecepatan × waktu (j = v × t).",
    "whenToUse": "UTBK-SNBT · Memodelkan Situasi Nyata (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pm-model-f2",
    "category": "Penalaran Matematika",
    "front": "Memodelkan Situasi Nyata — Model linear jarak–kecepatan–waktu?",
    "back": "Kecepatan = jarak ÷ waktu;",
    "whenToUse": "UTBK-SNBT · Memodelkan Situasi Nyata (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pm-terapkan-rule",
    "category": "Penalaran Matematika",
    "front": "Inti materi — Menerapkan Proporsi, Aljabar, Geometri, dan Data",
    "back": "Proporsi: hasil kali silang. Skala: jarak sebenarnya = jarak peta × skala. Diskon bertingkat dihitung berurutan dari harga terbaru.",
    "whenToUse": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data"
  },
  {
    "id": "fc-utbk-pm-terapkan-f1",
    "category": "Penalaran Matematika",
    "front": "Menerapkan Proporsi, Aljabar, Geometri, dan Data — Proporsi dan skala?",
    "back": "Proporsi: a/b = c/d → ad = bc.",
    "whenToUse": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pm-terapkan-f2",
    "category": "Penalaran Matematika",
    "front": "Menerapkan Proporsi, Aljabar, Geometri, dan Data — Proporsi dan skala?",
    "back": "Skala 1 : 250.000 berarti 1 cm pada peta = 250.000 cm = 2,5 km.",
    "whenToUse": "UTBK-SNBT · Menerapkan Proporsi, Aljabar, Geometri, dan Data (formula/rule 2)"
  },
  {
    "id": "fc-utbk-pm-evaluasi-rule",
    "category": "Penalaran Matematika",
    "front": "Inti materi — Menafsirkan Satuan, Hasil, dan Keputusan",
    "back": "Cek satuan dan kewajaran hasil. Hitung ulang persentase: kenaikan 200% = 3× harga awal.",
    "whenToUse": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan"
  },
  {
    "id": "fc-utbk-pm-evaluasi-f1",
    "category": "Penalaran Matematika",
    "front": "Menafsirkan Satuan, Hasil, dan Keputusan — Satuan dan kewajaran hasil?",
    "back": "Konversi: 1 jam = 60 menit, 1 m = 100 cm, 1 m³ = 1.000 liter.",
    "whenToUse": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan (formula/rule 1)"
  },
  {
    "id": "fc-utbk-pm-evaluasi-f2",
    "category": "Penalaran Matematika",
    "front": "Menafsirkan Satuan, Hasil, dan Keputusan — Satuan dan kewajaran hasil?",
    "back": "Periksa kewajaran: 2 jam 15 menit = 135 menit, bukan 125;",
    "whenToUse": "UTBK-SNBT · Menafsirkan Satuan, Hasil, dan Keputusan (formula/rule 2)"
  },
  {
    "id": "fc-exam-sat",
    "category": "Exam Formats",
    "front": "Digital SAT: scoring and duration?",
    "back": "Scoring: 400 – 1600 (2 sections × 200–800)\nDuration: 2h 14m (Adaptive CBT)",
    "whenToUse": "Planning a study week for Digital SAT (United States & Worldwide). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-utbk",
    "category": "Exam Formats",
    "front": "UTBK-SNBT: scoring and duration?",
    "back": "Scoring: IRT Scaled Score (~200 – 1000)\nDuration: 195 minutes (Strict section blocking)",
    "whenToUse": "Planning a study week for UTBK-SNBT (Indonesia). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-jee",
    "category": "Exam Formats",
    "front": "JEE Main & Advanced: scoring and duration?",
    "back": "Scoring: JEE Main: 300 pts (Percentile); Adv: Variable\nDuration: 3h (Main) / 2 × 3h Papers (Advanced)",
    "whenToUse": "Planning a study week for JEE Main & Advanced (India). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-gaokao",
    "category": "Exam Formats",
    "front": "Gaokao (高考): scoring and duration?",
    "back": "Scoring: 750 points total (Standard 3+1+2 / 3+3)\nDuration: 2–3 days (9–10 hours total)",
    "whenToUse": "Planning a study week for Gaokao (高考) (China). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-alevel-uk",
    "category": "Exam Formats",
    "front": "A-Levels / UCAT / Oxbridge MAT: scoring and duration?",
    "back": "Scoring: A*–E (A-Level) / 1200–3600 (UCAT)\nDuration: Subject-based + 2h Aptitude Tests",
    "whenToUse": "Planning a study week for A-Levels / UCAT / Oxbridge MAT (United Kingdom). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-suneung",
    "category": "Exam Formats",
    "front": "Suneung / CSAT (수능): scoring and duration?",
    "back": "Scoring: Standard Score, Percentile & Grade (1–9)\nDuration: 8 hours (Single marathon day)",
    "whenToUse": "Planning a study week for Suneung / CSAT (수능) (South Korea). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-eju",
    "category": "Exam Formats",
    "front": "EJU & Kyotsu Test: scoring and duration?",
    "back": "Scoring: EJU: 200–400 (JP) + 200 (Math/Sci/JW)\nDuration: 120m JP + 80m Math + 80m Science/JW",
    "whenToUse": "Planning a study week for EJU & Kyotsu Test (Japan). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-abitur",
    "category": "Exam Formats",
    "front": "Abitur & TestAS: scoring and duration?",
    "back": "Scoring: Abitur: 1.0–4.0 NC / TestAS: Standard 70–130\nDuration: TestAS: 110m Core + 145–150m Module",
    "whenToUse": "Planning a study week for Abitur & TestAS (Germany & European Union). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-ib",
    "category": "Exam Formats",
    "front": "IB Diploma Programme (HL/SL): scoring and duration?",
    "back": "Scoring: Max 45 points (6 subjects × 7 + 3 Core)\nDuration: May / November Exam Sessions (Papers 1–3)",
    "whenToUse": "Planning a study week for IB Diploma Programme (HL/SL) (International (150+ Countries)). Verify official rules with the exam board."
  },
  {
    "id": "fc-exam-ielts-toefl",
    "category": "Exam Formats",
    "front": "IELTS & TOEFL iBT Academic: scoring and duration?",
    "back": "Scoring: IELTS: Band 1.0–9.0 / TOEFL: 0–120\nDuration: IELTS: 2h 45m / TOEFL: ~2h",
    "whenToUse": "Planning a study week for IELTS & TOEFL iBT Academic (Worldwide English Admissions). Verify official rules with the exam board."
  },
  {
    "id": "fc-utbk-2027-format",
    "category": "Exam Formats",
    "front": "UTBK-SNBT 2027: how many questions, subtests, and how long?",
    "back": "160 questions · 195 minutes · 7 subtests: Penalaran Umum (30), PPU (20), PBM (20), PK (20), Literasi Ilmu Pengetahuan (30), Literasi Bahasa Inggris (20), Penalaran Matematika (20). Per-block timing is a 2026 training reference; verify 2027 rules with SNPMB.",
    "whenToUse": "Before building a UTBK-SNBT study calendar. Official rules: snpmb.id."
  }
];
