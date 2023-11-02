export const TRACKS = [
  {
    id: "utbk",
    shortCode: "UTBK-SNBT",
    name: "UTBK-SNBT (Masuk PTN)",
    level: "SMA → Perguruan Tinggi Negeri",
    icon: "🎓",
    accent: "tag-lime",
    scoring: "Skor IRT (~200 – 1000) • 7 Subtes Blocking Time",
    duration: "195 Menit Total (160 Soal)",
    targets: "UI, ITB, UGM, ITS, IPB, Unair, Undip, Unpad, UB & seluruh PTN Indonesia",
    sections: [
      { name: "Tes Potensi Skolastik (TPS • 90 Soal)", details: "Penalaran Umum (30 soal/30m: Induktif, Deduktif, Kuantitatif), PPU (20 soal/15m), PBM (20 soal/25m), Pengetahuan Kuantitatif (20 soal/20m)." },
      { name: "Tes Literasi & Penalaran Matematika (70 Soal)", details: "Literasi B. Indonesia (30 soal/42,5m), Literasi B. Inggris (20 soal/20m), Penalaran Matematika (20 soal/42,5m). Format: PG 5 opsi, pilihan majemuk tabel, dan isian rumpang." }
    ],
    scoringMechanics: "Sistem IRT (Item Response Theory): bobot tiap soal ditentukan oleh tingkat kesulitannya secara nasional. Tidak ada pengurangan nilai, tetapi konsistensi menjawab soal sedang-sulit mendongkrak skor jauh di atas rata-rata.",
    strategyPlaybook: [
      "Patuhi blocking time ketat: jangan terpaku lebih dari 90 detik pada satu soal TPS.",
      "Ubah pernyataan logika Penalaran Umum ke simbol panah (P → Q, ~Q → ~P) agar kebal jebakan bahasa.",
      "Kuasai pola Kecukupan Data (Pernyataan 1 & 2) di Pengetahuan Kuantitatif.",
      "Latih format pilihan majemuk kompleks (Benar/Salah) dan isian singkat sesuai standar SNBT 2026."
    ],
    recommendedLessons: ["utbk-logika", "utbk-kuantitatif", "utbk-literasi"]
  },
  {
    id: "cpns",
    shortCode: "CPNS SKD",
    name: "Seleksi CPNS (SKD & SKB)",
    level: "Lulusan D3/S1/SMA → ASN",
    icon: "🏛️",
    accent: "tag-cyan",
    scoring: "PG Umum 2026: TWK ≥ 65 | TIU ≥ 80 | TKP ≥ 166 (Max 550)",
    duration: "100 Menit (110 Soal CAT BKN)",
    targets: "Kementerian, Lembaga Negara, Pemda Provinsi/Kabupaten/Kota seluruh Indonesia",
    sections: [
      { name: "TWK (30 Soal • Max 150)", details: "Nasionalisme, Integritas, Bela Negara, Pilar Negara (Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI), Bahasa Negara." },
      { name: "TIU (35 Soal • Max 175)", details: "Verbal (Analogi, Silogisme, Analitis), Numerik (Berhitung, Deret, Perbandingan Kuantitatif, Soal Cerita), Figural." },
      { name: "TKP (45 Soal • Max 225)", details: "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme (Skala poin 1–5)." }
    ],
    scoringMechanics: "TWK & TIU: Benar +5, Salah/Kosong 0. TKP: Skala 1–5. Jalur Umum wajib lolos ketiga PG (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166); Cumlaude/Diaspora (Total ≥ 311, TIU ≥ 85); Disabilitas/Papua (Total ≥ 286, TIU ≥ 60).",
    strategyPlaybook: [
      "Kerjakan TKP dengan radar kata kunci: proaktif, berorientasi pelayanan publik, taat SOP, dan adaptif teknologi.",
      "Di TIU, sapu bersih Deret Angka, Perbandingan Kuantitatif, dan Silogisme terlebih dahulu sebelum soal analitis panjang.",
      "Di TWK HOTS, pahami implementasi nilai Pancasila & integritas pada studi kasus birokrasi."
    ],
    recommendedLessons: ["cpns-twk", "cpns-tiu", "cpns-tkp"]
  },
  {
    id: "kedinasan",
    shortCode: "SEKDIN",
    name: "Sekolah Kedinasan (STAN, STIS, IPDN, STIN)",
    level: "Lulusan SMA/SMK → Ikatan Dinas",
    icon: "🎖️",
    accent: "tag-amber",
    scoring: "SKD CAT BKN (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166) + Seleksi Instansi",
    duration: "100 Menit SKD + Tahap Lanjutan Khusus",
    targets: "PKN STAN, Polstat STIS, IPDN, STIN, Poltek SSN, STMKG, Poltekim/Poltekip, SIPENCATAR Kemenhub",
    sections: [
      { name: "Tahap 1: SKD CAT BKN", details: "Standar identik CPNS (110 soal, 100 menit). Skor kompetitif aman untuk masuk perankingan tahap lanjut umumnya 430–470+." },
      { name: "Tahap 2: Seleksi Lanjutan Instansi", details: "PKN STAN (TPA & TBI / UTBK), Polstat STIS (Matematika Khusus HOTS), STMKG (Fisika-Mat-Inggris), IPDN/STIN (Psikotes, Kesamaptaan, Pantukhir)." }
    ],
    scoringMechanics: "Rasio persaingan ketat (1:50 hingga 1:200). Lolos passing grade saja belum aman—wajib kejar skor SKD setinggi mungkin agar masuk kuota perankingan tahap lanjut.",
    strategyPlaybook: [
      "Targetkan SKD ≥ 435 (TWK ≥ 100, TIU ≥ 145, TKP ≥ 190).",
      "Untuk STIS & STMKG, cicil Matematika Lanjutan (Kalkulus, Peluang, Matriks) sejak H-90.",
      "Latih kesamaptaan rutin untuk IPDN, STIN, Poltekim/Poltekip, dan Kemenhub."
    ],
    recommendedLessons: ["cpns-twk", "cpns-tiu", "utbk-kuantitatif"]
  },
  {
    id: "sma",
    shortCode: "MASUK SMA",
    name: "Seleksi Masuk SMA Unggulan / MAN IC / TN",
    level: "SMP → SMA Favorit & Boarding School",
    icon: "🏫",
    accent: "tag-violet",
    scoring: "Tes Potensi Akademik (TPA) + Matematika + IPA + Bahasa Inggris",
    duration: "120 – 150 Menit (CBT / Ujian Tulis)",
    targets: "MAN Insan Cendekia (SNPDB), SMA Taruna Nusantara, SMA Pradita Dirgantara, Labschool, SMAN Unggulan M.H. Thamrin",
    sections: [
      { name: "Matematika & Penalaran Numerik", details: "Aljabar SMP lanjutan, SPLDV, Persamaan Kuadrat, Geometri Lingkaran & Segitiga, Pola Bilangan & Pra-Olimpiade." },
      { name: "IPA Terpadu (Fisika & Biologi)", details: "Kinematika & Hukum Newton, Listrik Dinamis, Optik, Genetika dasar, Sistem Organ & Ekosistem." },
      { name: "Bahasa Inggris & TPA Verbal", details: "Reading Comprehension, Grammar dasar-menengah, Sinonim/Antonim, Analogi & Logika Verbal." }
    ],
    scoringMechanics: "Banyak SMA unggulan nasional menggunakan soal setara pra-olimpiade OSN SMP dipadukan dengan TPA kecepatan tinggi.",
    strategyPlaybook: [
      "Kuasai identitas pemfaktoran aljabar, Tripel Pythagoras, dan kesebangunan segitiga hingga otomatis.",
      "Di IPA Fisika, pahami hukum kekekalan energi & rangkaian seri-paralel dari konsep dasarnya.",
      "Latih skimming ide pokok dan scanning detail untuk teks Bahasa Inggris."
    ],
    recommendedLessons: ["sma-aljabar-geometri", "sma-ipa-fisika", "utbk-literasi"]
  },
  {
    id: "smp",
    shortCode: "MASUK SMP",
    name: "Seleksi Masuk SMP Unggulan / SPMB",
    level: "SD → SMP Favorit & Pesantren Modern",
    icon: "🎒",
    accent: "tag-emerald",
    scoring: "Numerasi Dasar, Literasi Membaca, IPA Dasar & Logika Spasial",
    duration: "90 – 120 Menit",
    targets: "SMP Labschool, SMPN Unggulan Jalur Prestasi/Tes Akademik, SMP Boarding School Nasional",
    sections: [
      { name: "Matematika & Numerasi SD Lanjutan", details: "Pecahan/Desimal/Persen, KPK & FPB kontekstual, Skala & Perbandingan, Kecepatan-Jarak-Waktu (J-K-W), Luas & Volume Bangun." },
      { name: "Literasi Bahasa & Penalaran Logis", details: "Gagasan utama paragraf, simpulan bacaan, antonim-sinonim, serta pola deret gambar/angka." },
      { name: "IPA Dasar Eksperimental", details: "Rantai makanan, perubahan wujud zat, gaya & pesawat sederhana, tata surya, adaptasi makhluk hidup." }
    ],
    scoringMechanics: "Mengukur fondasi berhitung cepat, ketelitian membaca soal cerita, dan daya nalar logis siswa kelas 6 SD tanpa kalkulator.",
    strategyPlaybook: [
      "Baca kalimat terakhir soal cerita lebih dulu agar tahu persis satuan yang diminta.",
      "Hafalkan konversi pecahan populer (1/2=50%, 1/4=25%, 1/8=12,5%, 1/5=20%, 3/4=75%).",
      "Biasakan membuat sketsa cepat untuk soal bangun datar gabungan."
    ],
    recommendedLessons: ["smp-numerasi-fondasi", "utbk-literasi"]
  }
];
