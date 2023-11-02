export const REELS = [
  {
    "id": "reel-utbk-1",
    "track": "utbk",
    "topic": "Penalaran Umum",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Jangan Tertipu Invers di Silogisme UTBK!",
    "body": "Dari 'Jika hujan → jalan licin' (H → L), kalau faktanya 'Tidak hujan' (~H), JANGAN simpulkan jalan tidak licin! Satu-satunya balik-negasi yang sah hanyalah: Jalan tidak licin → Tidak hujan (~L → ~H).",
    "formula": "(P → Q)  ≡  (~Q → ~P)",
    "miniCheck": {
      "prompt": "Dari 'Belajar rutin → Skor naik', simpulan SAH adalah...",
      "options": [
        "Skor naik → Belajar rutin",
        "Skor tidak naik → Tidak belajar rutin"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-2",
    "track": "utbk",
    "topic": "Pengetahuan Kuantitatif",
    "type": "Rumus Cepat",
    "difficulty": 3,
    "headline": "Menyinggung Kurva? Langsung Pasang Δ = 0!",
    "body": "Setiap melihat 'garis menyinggung parabola' atau 'tepat satu titik potong', jangan gambar grafiknya! Samakan y₁ = y₂, rapikan ke Ax² + Bx + C = 0, lalu selesaikan B² - 4AC = 0.",
    "formula": "Δ = B² - 4AC = 0",
    "miniCheck": {
      "prompt": "Parabola y = x² - 6x + c menyinggung sumbu-x jika c = ...",
      "options": [
        "9",
        "12"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-3",
    "track": "utbk",
    "topic": "Penalaran Matematika",
    "type": "Jebakan Soal",
    "difficulty": 2,
    "headline": "Naik 20% Lalu Turun 20% BUKAN 0%!",
    "body": "Naik 20% = ×1,2. Turun 20% = ×0,8. Kalikan: 1,2 × 0,8 = 0,96 → artinya RUGI 4%! Selalu kalikan faktor pengali, jangan pernah dijumlahkan.",
    "formula": "(1 + r)(1 - r) = 1 - r²",
    "miniCheck": {
      "prompt": "Naik 10% lalu turun 10% menghasilkan perubahan bersih...",
      "options": [
        "Tetap 0%",
        "Turun 1%"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-1",
    "track": "cpns",
    "topic": "TWK",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Anti Tertukar: Wewenang MK vs MA",
    "body": "MK (Mahkamah Konstitusi) menguji UU terhadap UUD 1945 & sengketa Pemilu. MA (Mahkamah Agung) menguji peraturan DI BAWAH UU (PP, Perpres, Perda) terhadap UU.",
    "formula": "UU vs UUD → MK  |  PP/Perda vs UU → MA",
    "miniCheck": {
      "prompt": "Pengujian Perda terhadap UU adalah wewenang...",
      "options": [
        "Mahkamah Agung (MA)",
        "Mahkamah Konstitusi (MK)"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-2",
    "track": "cpns",
    "topic": "TKP",
    "type": "Pola Skor 5",
    "difficulty": 1,
    "headline": "Rumus Menebak Opsi Poin 5 di TKP dalam 10 Detik",
    "body": "Pilih opsi yang: (1) Proaktif menyelesaikan akar masalah, (2) Tetap patuh SOP tanpa jalan pintas, dan (3) Memberdayakan tim/masyarakat — bukan sekadar mengambil alih kerja orang lain.",
    "formula": "Poin 5 = Proaktif + Taat SOP + Berdampak Luas",
    "miniCheck": {
      "prompt": "Rekan kesulitan aplikasi baru. Opsi poin 5?",
      "options": [
        "Kerjakan semua tugasnya",
        "Bimbing & beri panduan singkat hingga mandiri"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-3",
    "track": "cpns",
    "topic": "TIU",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Hafal 4 Pecahan Ini = TIU Berhitung 3× Lebih Cepat",
    "body": "12,5% = 1/8 • 16,67% = 1/6 • 33,33% = 1/3 • 37,5% = 3/8. Jadi 37,5% dari 640 langsung = (3/8) × 640 = 3 × 80 = 240 dalam 3 detik!",
    "formula": "12,5% = 1/8  |  37,5% = 3/8  |  62,5% = 5/8",
    "miniCheck": {
      "prompt": "Berapakah 12,5% dari 480?",
      "options": [
        "60",
        "48"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sekdin-1",
    "track": "kedinasan",
    "topic": "TWK Kedinasan",
    "type": "Strategi Lolos",
    "difficulty": 2,
    "headline": "Passing Grade 311 Saja Belum Aman di Sekdin!",
    "body": "Ambang batas SKD jalur umum adalah TWK ≥ 65, TIU ≥ 80, TKP ≥ 166. Namun karena sistem ranking kuota PKN STAN/STIS/IPDN/STIN, target aman agar lolos tahap lanjutan umumnya 430–465+.",
    "formula": "Target Aman Sekdin: TWK 100 + TIU 145 + TKP 190 = 435",
    "miniCheck": {
      "prompt": "TWK=110, TIU=75, TKP=200 (Total 385). Lolos SKD Umum?",
      "options": [
        "Lolos karena > 311",
        "Gugur karena TIU < 80"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sekdin-2",
    "track": "kedinasan",
    "topic": "TPA STAN / STIS",
    "type": "Rumus Cepat",
    "difficulty": 3,
    "headline": "Trik Komplemen untuk Soal 'Minimal Satu'",
    "body": "Bertemu soal panitia atau peluang yang menyebut 'minimal satu'? JANGAN hitung satu per satu! Langsung hitung: Total Semua Cara dikurangi Kasus Terlarang (0).",
    "formula": "Valid = Total - Kasus Terlarang (0)",
    "miniCheck": {
      "prompt": "Peluang minimal 1 Gambar dari 3 lemparan koin adalah...",
      "options": [
        "7/8",
        "3/8"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sekdin-3",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 3,
    "headline": "Limit sin(ax)/(bx) Selesai dalam 2 Detik!",
    "body": "Untuk x → 0, langsung ambil rasio koefisien sin dan tan: lim(x→0) sin(5x)/(2x) = 5/2 dan tan(6x)/sin(3x) = 6/3 = 2. Berlaku khusus sin & tan (bukan cos!).",
    "formula": "lim(x→0) sin(ax) / tan(bx) = a / b",
    "miniCheck": {
      "prompt": "lim(x→0) sin(8x) / (4x) = ...",
      "options": [
        "2",
        "4"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-1",
    "track": "sma",
    "topic": "Aljabar SMA",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Hitung 2026² - 2025² dalam 2 Detik!",
    "body": "Pakai selisih kuadrat a² - b² = (a - b)(a + b). Untuk dua bilangan berurutan, cukup DIJUMLAHKAN saja: 2026 + 2025 = 4051!",
    "formula": "n² - (n-1)² = n + (n-1)",
    "miniCheck": {
      "prompt": "Berapakah 101² - 100²?",
      "options": [
        "201",
        "101"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-2",
    "track": "sma",
    "topic": "IPA Fisika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Rumus Kilat 2 Resistor Paralel",
    "body": "Khusus untuk DUA resistor paralel, langsung pakai: Kali dibagi Tambah! Contoh: 6 Ω paralel 3 Ω = (6×3)/(6+3) = 18/9 = 2 Ω.",
    "formula": "R_paralel = (R₁ × R₂) / (R₁ + R₂)",
    "miniCheck": {
      "prompt": "12 Ω paralel 4 Ω menghasilkan...",
      "options": [
        "3 Ω",
        "8 Ω"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-3",
    "track": "sma",
    "topic": "IPA Biologi",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "3 Organel Sel Wajib Hafal Tes Masuk SMA",
    "body": "Mitokondria = Pembangkit Energi (ATP). Ribosom = Pabrik Protein. Kloroplas = Fotosintesis (khusus tumbuhan). Lisosom = Pencernaan sel.",
    "formula": "Mito→ATP | Ribo→Protein | Kloro→Fotosintesis",
    "miniCheck": {
      "prompt": "Organel pembuat protein dalam sel adalah...",
      "options": [
        "Ribosom",
        "Mitokondria"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-1",
    "track": "smp",
    "topic": "Skala Peta",
    "type": "Trik 15 Detik",
    "difficulty": 1,
    "headline": "Trik Coret 5 Nol untuk Soal Skala Peta!",
    "body": "Karena 1 km = 100.000 cm (5 nol), coret 5 nol di skala peta! Skala 1 : 400.000 → 1 cm = 4 km. Jadi 7 cm di peta langsung = 7 × 4 = 28 km!",
    "formula": "Coret 5 nol pada skala → langsung satuan KM",
    "miniCheck": {
      "prompt": "Skala 1 : 200.000, jarak peta 5 cm → jarak asli...",
      "options": [
        "10 km",
        "100 km"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-2",
    "track": "smp",
    "topic": "FPB & KPK",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "Bedakan Soal Cerita FPB vs KPK Seketika",
    "body": "Ada kata 'dibagi sama banyak ke beberapa paket/kantong'? Pakai FPB. Ada kata 'bertemu bersama lagi / menyala bersamaan lagi'? Pakai KPK!",
    "formula": "Bagi Paket = FPB  |  Bertemu Lagi = KPK",
    "miniCheck": {
      "prompt": "Ani les tiap 4 hari, Budi tiap 6 hari. Bertemu lagi tiap...",
      "options": [
        "12 hari (KPK)",
        "2 hari (FPB)"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-3",
    "track": "smp",
    "topic": "Jarak-Kecepatan-Waktu",
    "type": "Jebakan Soal",
    "difficulty": 1,
    "headline": "Awas! 2 Jam 30 Menit BUKAN 2,3 Jam!",
    "body": "Karena 1 jam = 60 menit (bukan 100 menit), maka 30 menit = 30/60 = 0,5 jam! Jadi 2 jam 30 menit = 2,5 jam, dan 15 menit = 0,25 jam.",
    "formula": "Menit → Jam = Menit / 60",
    "miniCheck": {
      "prompt": "1 jam 15 menit sama dengan...",
      "options": [
        "1,15 jam",
        "1,25 jam"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-101",
    "track": "utbk",
    "topic": "Penalaran Umum",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Kontraposisi: Satu-satunya Balik yang Sah",
    "body": "Dari P → Q, satu-satunya bentuk setara adalah ~Q → ~P. Bentuk Q → P (konvers) dan ~P → ~Q (invers) TIDAK sah. Ubah semua kalimat \"jika\" jadi panah dulu sebelum menilai opsi.",
    "formula": "$P \\to Q \\equiv \\neg Q \\to \\neg P$",
    "miniCheck": {
      "prompt": "Dari \"Jika lulus → dapat beasiswa\", simpulan sah jika tidak dapat beasiswa?",
      "options": [
        "Tidak lulus",
        "Mungkin lulus"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-102",
    "track": "utbk",
    "topic": "Penalaran Umum",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Negasi Kuantor Itu Dibalik dan Diganti",
    "body": "Ingkaran \"semua A adalah B\" = \"ada A yang bukan B\". Bukan \"tidak ada A yang B\". Latih dengan kata \"beberapa\" dan \"tidak semua\".",
    "formula": "$\\neg(\\forall x\\,P(x)) \\equiv \\exists x\\,\\neg P(x)$",
    "miniCheck": {
      "prompt": "Ingkaran dari \"Semua siswa hadir\" adalah...",
      "options": [
        "Ada siswa yang tidak hadir",
        "Tidak ada siswa hadir"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-103",
    "track": "utbk",
    "topic": "Pengetahuan Kuantitatif",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Diskriminan = 0 Saat Menyinggung",
    "body": "Garis menyinggung parabola berarti tepat satu titik potong. Samakan y, susun Ax² + Bx + C = 0, lalu B² − 4AC = 0. Jangan gambar dulu.",
    "formula": "$\\Delta = b^2 - 4ac = 0$",
    "miniCheck": {
      "prompt": "Parabola y = x² − 6x + c menyinggung sumbu-x jika c = ...",
      "options": [
        "9",
        "12"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-104",
    "track": "utbk",
    "topic": "Pengetahuan Kuantitatif",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Vieta: Jumlah dan Hasil Kali Akar",
    "body": "Tanpa mencari akar: x₁+x₂ = −b/a dan x₁·x₂ = c/a. Lalu x₁² + x₂² = (x₁+x₂)² − 2x₁x₂.",
    "formula": "$x_1+x_2=-\\frac{b}{a},\\quad x_1x_2=\\frac{c}{a}$",
    "miniCheck": {
      "prompt": "Akar 2x² − 10x + 6 = 0, nilai x₁² + x₂² = ...",
      "options": [
        "19",
        "22"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-105",
    "track": "utbk",
    "topic": "Pengetahuan Kuantitatif",
    "type": "Strategi Ujian",
    "difficulty": 3,
    "headline": "Kecukupan Data: Uji Sendiri Dulu",
    "body": "Urutan wajib: uji (1) sendiri, lalu (2) sendiri. Gabungkan hanya jika keduanya gagal sendirian. Jangan langsung gabung sejak awal.",
    "formula": "(1) gagal ∧ (2) gagal → gabung",
    "miniCheck": {
      "prompt": "Jika (1) cukup sendiri, apa yang perlu diuji?",
      "options": [
        "Tidak perlu menguji (2)",
        "Tetap uji (2)"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-106",
    "track": "utbk",
    "topic": "Penalaran Matematika",
    "type": "Jebakan Soal",
    "difficulty": 2,
    "headline": "Persen Beruntun Jangan Dijumlah",
    "body": "Naik 20% lalu turun 20% = ×1,2 × 0,8 = 0,96 → turun 4%, bukan 0%. Selalu kalikan faktor pengali.",
    "formula": "$(1+r_1)(1+r_2)$",
    "miniCheck": {
      "prompt": "Naik 10% lalu turun 10% menghasilkan...",
      "options": [
        "Turun 1%",
        "Tetap"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-107",
    "track": "utbk",
    "topic": "Penalaran Matematika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Rata-Rata Gabungan Pakai Total",
    "body": "Total baru − total lama = total kelompok tambahan. Jangan merata-ratakan dua rata-rata dengan bobot orang yang berbeda.",
    "formula": "$\\bar{x}_{gab} = \\frac{n_1\\bar{x}_1+n_2\\bar{x}_2}{n_1+n_2}$",
    "miniCheck": {
      "prompt": "20 siswa rata 78, +5 siswa jadi rata 80. Rata 5 siswa?",
      "options": [
        "82",
        "88"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-108",
    "track": "utbk",
    "topic": "Penalaran Matematika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Laju Kerja: Orang-Hari",
    "body": "Total beban = pekerja × hari. Kalau pekerja berhenti, hitung sisa beban lalu bagi pekerja baru. Periksa apakah ditanya TOTAL atau TAMBAHAN.",
    "formula": "$P_1 H_1 = P_2 H_2$",
    "miniCheck": {
      "prompt": "12 pekerja 20 hari sisa; efektif 16 hari. P baru = ...",
      "options": [
        "15",
        "18"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-109",
    "track": "utbk",
    "topic": "Literasi Bahasa Indonesia",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Tesis Ada Setelah \"Namun\"",
    "body": "Teks akademik sering buka dengan pandangan lama lalu berbalik dengan \"Namun/Akan tetapi\". Kalimat setelah pivot biasanya tesis penulis.",
    "formula": "Kalimat 1 (lama) → Namun → tesis",
    "miniCheck": {
      "prompt": "Fungsi kalimat sebelum \"Namun\"?",
      "options": [
        "Tesis penulis",
        "Pandangan yang hendak dibantah"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-110",
    "track": "utbk",
    "topic": "Literasi Bahasa Indonesia",
    "type": "Jebakan Soal",
    "difficulty": 2,
    "headline": "Coret Opsi Berkata Mutlak",
    "body": "Opsi dengan \"selalu\", \"semua\", \"satu-satunya\", \"pasti seluruhnya\" hampir selalu salah di soal literasi — kecuali teks menyatakannya eksplisit.",
    "formula": "Selalu / semua / hanya → curigai",
    "miniCheck": {
      "prompt": "Opsi \"selalu berhasil\" pada teks evaluasi biasanya...",
      "options": [
        "Salah",
        "Benar"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-111",
    "track": "utbk",
    "topic": "Literasi Bahasa Inggris",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Pivot \"However\" = Kunci Fungsi Kalimat",
    "body": "When a sentence starts with \"urban planners once regarded...\", the following \"However, recent studies show...\" usually signals that sentence 1 is the outdated view being challenged.",
    "formula": "Once / traditionally → However → new evidence",
    "miniCheck": {
      "prompt": "Kalimat sebelum \"However\" biasanya berfungsi sebagai...",
      "options": [
        "Bukti baru",
        "Pandangan lama yang dibantah"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-112",
    "track": "utbk",
    "topic": "Literasi Bahasa Inggris",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Inference = Text + One Small Step",
    "body": "Jawaban inference yang sah masih dekat dengan teks. Opsi yang menambah klaim baru di luar teks (\"always\", \"never\") langsung coret.",
    "formula": "inference ≈ evidence + 1 langkah logis",
    "miniCheck": {
      "prompt": "Opsi inference paling aman adalah...",
      "options": [
        "Yang didukung perbandingan teks",
        "Yang paling ekstrem"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-113",
    "track": "utbk",
    "topic": "Pengetahuan dan Pemahaman Umum",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "di- Preposisi vs Awalan",
    "body": "\"di rumah\", \"di meja\" dipisah karena keterangan tempat. \"dibaca\", \"ditulis\" digabung karena awalan verba. Cek kata setelah \"di\": tempat = pisah, verba = gabung.",
    "formula": "di + tempat → pisah | di + verba → gabung",
    "miniCheck": {
      "prompt": "Penulisan yang benar...",
      "options": [
        "di rumah & di baca",
        "di rumah & dibaca"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-114",
    "track": "utbk",
    "topic": "Pemahaman Bacaan dan Menulis",
    "type": "Jebakan Soal",
    "difficulty": 2,
    "headline": "Kalimat Kehilangan Subjek",
    "body": "Kalimat diawali preposisi \"Dalam/Dengan/Bagi ... , kata kerja\" sering tidak punya subjek. Hapus preposisinya atau ubah strukturnya.",
    "formula": "Preposisi + V → subjek hilang",
    "miniCheck": {
      "prompt": "\"Dalam rapat itu membahas...\" salah karena...",
      "options": [
        "Tidak ada subjek",
        "Terlalu panjang"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-115",
    "track": "utbk",
    "topic": "Pemahaman Bacaan dan Menulis",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Kalimat Efektif = S-P Jelas & Hemat Kata",
    "body": "Hindari pleonasme (\"para siswa-siswa\", \"agar supaya\") dan pastikan setiap klausa punya subjek. Pilihan terpendek yang gramatikal biasanya benar.",
    "formula": "S + P (+ O) • hemat • sejajar • logis",
    "miniCheck": {
      "prompt": "\"Para peserta-peserta\" salah karena...",
      "options": [
        "Baku",
        "Pleonasme (boros kata)"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-utbk-116",
    "track": "utbk",
    "topic": "Pilihan Majemuk Kompleks",
    "type": "Strategi Ujian",
    "difficulty": 3,
    "headline": "Tabel Benar/Salah: Nilai Tiap Baris",
    "body": "Soal UTBK 2026 Pilihan Majemuk Kompleks memberi 4 pernyataan Benar/Salah. Uji tiap baris terhadap teks/premis; jangan menyimpulkan satu baris dari baris lain.",
    "formula": "4 baris × (Benar | Salah)",
    "miniCheck": {
      "prompt": "Langkah pertama mengerjakan tabel Benar/Salah?",
      "options": [
        "Menguji setiap pernyataan terhadap sumber",
        "Memilih kombinasi paling masuk akal"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-utbk-117",
    "track": "utbk",
    "topic": "Isian Singkat",
    "type": "Strategi Ujian",
    "difficulty": 2,
    "headline": "Isian Singkat: Angka Saja, Cek Unit",
    "body": "Ketik jawaban numerik tanpa satuan/teks. Sebelum submit, cek ulang tanda (negatif/positif), desimal, dan apakah diminta pembulatan.",
    "formula": "jawaban: 1 angka / desimal",
    "miniCheck": {
      "prompt": "Jika hasil 204.000 rupiah, yang diketik...",
      "options": [
        "Rp204.000",
        "204000"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-118",
    "track": "cpns",
    "topic": "TWK",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Amandemen UUD 1945 Terjadi 4 Kali",
    "body": "Amandemen UUD 1945: 1999, 2000, 2001, 2002. Pembukaan UUD 1945 tidak pernah diubah. Pasal 27(3) = bela negara, 30(1) = hankam, 31(4) = anggaran pendidikan 20%.",
    "formula": "1999 • 2000 • 2001 • 2002",
    "miniCheck": {
      "prompt": "Pembukaan UUD 1945 pernah diamandemen?",
      "options": [
        "Tidak pernah",
        "Pernah, 2002"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-119",
    "track": "cpns",
    "topic": "TWK",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "MK vs MA: Uji Materi",
    "body": "MK menguji UU terhadap UUD 1945 dan menyelesaikan sengketa pemilu. MA menguji peraturan DI BAWAH UU (PP, Perpres, Perda) terhadap UU.",
    "formula": "UU vs UUD → MK | PP/Perda vs UU → MA",
    "miniCheck": {
      "prompt": "Uji Perda terhadap UU adalah wewenang...",
      "options": [
        "MK",
        "MA"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-120",
    "track": "cpns",
    "topic": "TWK",
    "type": "Strategi Lolos",
    "difficulty": 2,
    "headline": "Passing Grade TWK 2026",
    "body": "Jalur Umum TWK ≥ 65, TIU ≥ 80, TKP ≥ 166. Benar +5, salah/kosong 0. Target aman bersaing biasanya TWK ≥ 100.",
    "formula": "TWK ≥ 65 / 150",
    "miniCheck": {
      "prompt": "Berapa benar minimal untuk TWK ≥ 65?",
      "options": [
        "13 benar",
        "15 benar"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-121",
    "track": "cpns",
    "topic": "TIU",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Deret ×2 + Offset Bertingkat",
    "body": "Jika suku hampir dua kali lipat, uji ×2 + k dengan k bertambah: 3,7,16,35,74 → ×2 + 1,2,3,4 → berikutnya 74×2+5 = 153.",
    "formula": "$U_{n+1} = 2U_n + n$",
    "miniCheck": {
      "prompt": "3, 7, 16, 35, 74, ... suku berikutnya?",
      "options": [
        "148",
        "153"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-122",
    "track": "cpns",
    "topic": "TIU",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Pecahan Istimewa: 1/8 dan 3/8",
    "body": "12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8. Untuk 37,5% dari 640: (3/8)×640 = 240 dalam 3 detik.",
    "formula": "37{,}5\\% = \\frac{3}{8}",
    "miniCheck": {
      "prompt": "62,5% dari 320 = ...",
      "options": [
        "200",
        "180"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-123",
    "track": "cpns",
    "topic": "TIU",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "TAMBAHAN vs TOTAL Pekerja",
    "body": "Soal pekerja-hari sering bertanya TAMBAHAN pekerja. Hitung P_baru, lalu kurangi P_awal. 12×20 = 16×15 → tambahan 3, bukan 15.",
    "formula": "tambahan = P_{baru} - P_{awal}",
    "miniCheck": {
      "prompt": "Jika P baru 15 dan awal 12, tambahan = ...",
      "options": [
        "15",
        "3"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-124",
    "track": "cpns",
    "topic": "TIU",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Analitis: Isi Syarat Paling Kaku Dulu",
    "body": "Untuk soal duduk berderet, tempatkan posisi pasti (ujung/kiri/kanan) dulu, lalu syarat bersebelahan, lalu syarat larangan.",
    "formula": "pasti → bersebelahan → larangan",
    "miniCheck": {
      "prompt": "Langkah pertama soal urutan duduk?",
      "options": [
        "Isi posisi yang pasti dulu",
        "Coba semua urutan"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-125",
    "track": "cpns",
    "topic": "TKP",
    "type": "Pola Skor 5",
    "difficulty": 1,
    "headline": "Poin 5 = Proaktif + Taat SOP + Berdampak Luas",
    "body": "Opsi bernilai 5 selalu aktif menyelesaikan akar masalah, patuh prosedur, dan memberdayakan orang lain — bukan sekadar mengambil alih tugas atau melanggar SOP demi cepat.",
    "formula": "Proaktif + SOP + Dampak luas",
    "miniCheck": {
      "prompt": "Rekan kesulitan aplikasi baru. Opsi poin 5?",
      "options": [
        "Kerjakan semua tugasnya",
        "Bimbing & buat panduan hingga mandiri"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-126",
    "track": "cpns",
    "topic": "TKP",
    "type": "Pola Skor 5",
    "difficulty": 2,
    "headline": "Pelayanan Publik: Ramah + Solutif + SOP",
    "body": "Saat warga bingung atau antrean padat: sapa ramah, jelaskan syarat, tawarkan solusi konkret, dan tetap taat SOP. Melonggarkan verifikasi = bukan poin 5.",
    "formula": "Ramah + Solutif + Taat SOP",
    "miniCheck": {
      "prompt": "Warga lansia bingung berkas kurang. Opsi poin 5?",
      "options": [
        "Bantu jelaskan kekurangan & arahkan ke meja bantu",
        "Langsung loloskan tanpa verifikasi"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-127",
    "track": "cpns",
    "topic": "TKP",
    "type": "Pola Skor 5",
    "difficulty": 2,
    "headline": "TIK & Jejaring Kerja: Edukasi Tim",
    "body": "Poin 5 untuk adaptasi digital adalah mendukung sistem baru sambil membimbing rekan hingga mandiri, bukan kembali ke manual atau mengerjakan semua tugas teman.",
    "formula": "Adaptasi + Edukasi + Kolaborasi",
    "miniCheck": {
      "prompt": "Dua senior kesulitan arsip digital. Opsi poin 5?",
      "options": [
        "Kembali ke sistem kertas",
        "Buat panduan ringkas & bimbing sampai mandiri"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-128",
    "track": "cpns",
    "topic": "TKP",
    "type": "Jebakan Soal",
    "difficulty": 2,
    "headline": "Anti-Radikalisme: Jangan Diam atau Main Hakim",
    "body": "Hadapi konten provokatif: klarifikasi santun berbasis fakta, ingatkan persatuan, dan laporkan ke jalur resmi bila melanggar hukum. Diam, keluar grup, atau membalas kasar bukan poin 5.",
    "formula": "Klarifikasi santun + laporkan resmi",
    "miniCheck": {
      "prompt": "Ada ajakan menolak kebijakan sah di grup. Opsi poin 5?",
      "options": [
        "Klarifikasi santun & lapor bila melanggar hukum",
        "Keluar dari grup"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-129",
    "track": "cpns",
    "topic": "TKP",
    "type": "Pola Skor 5",
    "difficulty": 2,
    "headline": "Profesionalisme: Integritas Laporan",
    "body": "Jika diminta menutupi kesalahan laporan: tolak, jaga akurasi, dan bantu perbaiki. Memperbaiki diam-diam tanpa memberi tahu rekan juga bukan poin 5.",
    "formula": "Akurat + Kolaboratif + Jujur",
    "miniCheck": {
      "prompt": "Rekan minta tutupi kesalahan laporan. Opsi poin 5?",
      "options": [
        "Menuruti demi pertemanan",
        "Tolak, ingatkan, & bantu perbaiki"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-cpns-130",
    "track": "cpns",
    "topic": "SKD 2026",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Ambang Batas SKD 2026 per Jalur",
    "body": "Umum: 65/80/166. Cumlaude/Diaspora: total ≥ 311 dan TIU ≥ 85. Disabilitas/Papua: total ≥ 286 dan TIU ≥ 60.",
    "formula": "Umum 65/80/166 • Cumlaude 311 • Disab 286",
    "miniCheck": {
      "prompt": "Jalur Cumlaude/Diaspora butuh total minimal...",
      "options": [
        "311",
        "286"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-cpns-131",
    "track": "cpns",
    "topic": "SKD 2026",
    "type": "Strategi Lolos",
    "difficulty": 2,
    "headline": "CAT BKN: 110 Soal / 100 Menit",
    "body": "SKD: TWK 30 + TIU 35 + TKP 45 = 110 soal dalam 100 menit. Strategi: sapu TKP & soal cepat dulu, jangan terjebak soal analitis panjang.",
    "formula": "30 + 35 + 45 = 110 soal • 100 menit",
    "miniCheck": {
      "prompt": "Total soal SKD CAT BKN adalah...",
      "options": [
        "100 soal",
        "110 soal"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-132",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Limit sin(ax)/(bx) = a/b",
    "body": "Saat x → 0, limit rasio sin/tan langsung memakai rasio koefisien: sin(4x)/(2x) = 4/2 = 2. Hati-hati: aturan ini hanya untuk sin & tan, bukan cos sembarangan.",
    "formula": "$\\lim_{x\\to 0}\\frac{\\sin ax}{bx}=\\frac{a}{b}$",
    "miniCheck": {
      "prompt": "lim sin(8x)/(4x) = ...",
      "options": [
        "2",
        "4"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-133",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "1 − cos(ax) ≈ a²x²/2",
    "body": "Aproksimasi ini menyelamatkan soal limit: (1 − cos 4x)/(2x²) → 8x²/(2x²) = 4.",
    "formula": "$1-\\cos ax \\approx \\frac{a^2x^2}{2}$",
    "miniCheck": {
      "prompt": "lim (1 − cos 4x)/(2x²) = ...",
      "options": [
        "2",
        "4"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-134",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Turunan Suku Banyak",
    "body": "Turunkan per suku: d(axⁿ) = n·a·xⁿ⁻¹. Contoh 3x⁴ − 5x² + 7x − 2 → 12x³ − 10x + 7.",
    "formula": "$\\frac{d}{dx}(ax^n) = nax^{n-1}$",
    "miniCheck": {
      "prompt": "Turunan 3x⁴ − 5x² + 7x − 2 = ...",
      "options": [
        "12x³ − 10x + 7",
        "12x³ − 5x + 7"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-135",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Integral Tentu: Antiturunan + Batas",
    "body": "∫₀² (3x² + 2x) dx = [x³ + x²]₀² = 8 + 4 = 12. Jangan lupa substitusi batas bawah.",
    "formula": "$\\int_a^b f(x)\\,dx = F(b)-F(a)$",
    "miniCheck": {
      "prompt": "∫₀² (3x² + 2x) dx = ...",
      "options": [
        "10",
        "12"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-136",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Determinan Matriks 2×2",
    "body": "Untuk A = [[a,b],[c,d]], det(A) = ad − bc. Untuk [[2,1],[3,4]] → 8 − 3 = 5.",
    "formula": "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$",
    "miniCheck": {
      "prompt": "det [[2,1],[3,4]] = ...",
      "options": [
        "5",
        "8"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-137",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Permutasi vs Kombinasi",
    "body": "Jabatan berbeda (ketua, sekretaris, bendahara) → permutasi P(7,3) = 210. Tim tanpa urutan → kombinasi C(7,3) = 35.",
    "formula": "$P(n,r)=\\frac{n!}{(n-r)!}$",
    "miniCheck": {
      "prompt": "Pilih 3 pengurus dari 7 orang: susunan = ...",
      "options": [
        "35",
        "210"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-138",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Peluang Dadu Jumlah 9",
    "body": "Pasangan jumlah 9: (3,6),(4,5),(5,4),(6,3) → 4 dari 36 = 1/9. Jangan hitung (2,7) yang mustahil.",
    "formula": "$P = \\frac{4}{36} = \\frac{1}{9}$",
    "miniCheck": {
      "prompt": "Peluang dua dadu berjumlah 9 adalah...",
      "options": [
        "1/9",
        "5/36"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-139",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Komplemen untuk \"Minimal Satu\"",
    "body": "\"Minimal satu\" → Total semua cara − kasus nol/terlarang. Contoh 3 koin minimal 1 gambar: 1 − (1/8) = 7/8.",
    "formula": "Valid = Total − Terlarang(0)",
    "miniCheck": {
      "prompt": "Peluang minimal 1 gambar dari 3 koin?",
      "options": [
        "3/8",
        "7/8"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-140",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Barisan Geometri",
    "body": "Uₙ = a·rⁿ⁻¹. Untuk a = 3, r = 2: U₆ = 3×2⁵ = 96, bukan 3×2⁶.",
    "formula": "$U_n = ar^{n-1}$",
    "miniCheck": {
      "prompt": "a = 3, r = 2, U₆ = ...",
      "options": [
        "96",
        "192"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-141",
    "track": "kedinasan",
    "topic": "TBI STAN / STMKG",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Conditional Type 3: Had + V3",
    "body": "\"If the committee had submitted earlier, the funding would have been approved.\" Pola: If + past perfect ↔ would have + V3.",
    "formula": "If + had + V3 → would have + V3",
    "miniCheck": {
      "prompt": "If she _____ earlier, she would have passed.",
      "options": [
        "submitted",
        "had submitted"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-142",
    "track": "kedinasan",
    "topic": "TBI STAN / STMKG",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Inversi \"No Sooner\"",
    "body": "No sooner + had + subject + V3 + than ... Contoh: No sooner had they published the results than the committee announced a re-evaluation.",
    "formula": "No sooner had + S + V3 than ...",
    "miniCheck": {
      "prompt": "No sooner _____ the results than the committee met.",
      "options": [
        "had they published",
        "they had published"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-143",
    "track": "kedinasan",
    "topic": "TPA STAN / STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Peluang Tanpa Pengembalian",
    "body": "Ambil 2 bola dari 5 merah & 4 biru tanpa pengembalian: 5/9 × 4/8 = 5/18. Penyebut menyusut tiap pengambilan.",
    "formula": "$P = \\frac{5}{9}\\times\\frac{4}{8}=\\frac{5}{18}$",
    "miniCheck": {
      "prompt": "Peluang 2 merah berurutan tanpa pengembalian?",
      "options": [
        "25/81",
        "5/18"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-144",
    "track": "kedinasan",
    "topic": "TWK",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Pasal 27(3) vs 30(1) UUD 1945",
    "body": "Pasal 27 ayat (3) mengatur hak dan kewajiban bela negara. Pasal 30 ayat (1) mengatur pertahanan dan keamanan negara. Sering tertukar di TWK.",
    "formula": "27(3) bela negara • 30(1) hankam",
    "miniCheck": {
      "prompt": "Pasal yang mengatur bela negara adalah...",
      "options": [
        "Pasal 27 ayat (3)",
        "Pasal 30 ayat (1)"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-kedinasan-145",
    "track": "kedinasan",
    "topic": "TWK",
    "type": "Strategi Lolos",
    "difficulty": 2,
    "headline": "Target Aman SKD Sekdin 435+",
    "body": "Lolos passing grade saja belum cukup karena perankingan kuota. Target aman: TWK 100 + TIU 145 + TKP 190 = 435.",
    "formula": "Target Sekdin ≈ 435",
    "miniCheck": {
      "prompt": "Mengapa skor SKD harus jauh di atas passing grade?",
      "options": [
        "Karena soal lebih sulit",
        "Karena seleksi memakai perankingan kuota"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-kedinasan-146",
    "track": "kedinasan",
    "topic": "Matematika STIS",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Gradien Garis Singgung = Turunan",
    "body": "Gradien kurva y = x² − 3x + 2 di x = 2 adalah y′(2) = 2(2) − 3 = 1. Jangan hitung y(2) sebagai gradien.",
    "formula": "$m = f'(x_0)$",
    "miniCheck": {
      "prompt": "Gradien y = x² − 3x + 2 di x = 2?",
      "options": [
        "1",
        "0"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-147",
    "track": "sma",
    "topic": "Matematika",
    "type": "Trik 15 Detik",
    "difficulty": 2,
    "headline": "Selisih Kuadrat untuk Angka Besar",
    "body": "a² − b² = (a−b)(a+b). Untuk 2026² − 2025² langsung 2026 + 2025 = 4051, tidak perlu mengkuadratkan.",
    "formula": "$a^2-b^2=(a-b)(a+b)$",
    "miniCheck": {
      "prompt": "101² − 100² = ...",
      "options": [
        "101",
        "201"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-148",
    "track": "sma",
    "topic": "Matematika",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Tripel Pythagoras Wajib Hafal",
    "body": "(3,4,5), (5,12,13), (7,24,25), (8,15,17). Tangga 13 m dengan kaki 5 m → tinggi 12 m.",
    "formula": "(3,4,5) • (5,12,13) • (8,15,17)",
    "miniCheck": {
      "prompt": "Hipotenusa segitiga kaki 8 & 15 = ...",
      "options": [
        "17",
        "23"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-149",
    "track": "sma",
    "topic": "Matematika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Masih Ingat (a−b)²?",
    "body": "(a−b)² = a² − 2ab + b². Untuk (3x−2)² = 9x² − 12x + 4; jangan lupa suku tengah.",
    "formula": "$(a-b)^2=a^2-2ab+b^2$",
    "miniCheck": {
      "prompt": "(3x − 2)² = ...",
      "options": [
        "9x² − 4",
        "9x² − 12x + 4"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-150",
    "track": "sma",
    "topic": "Matematika",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Jumlah Sudut Segi-n",
    "body": "(n−2)×180°. Segi delapan = 6×180° = 1080°. Segi tujuh = 900°.",
    "formula": "$S_n=(n-2)\\times 180^\\circ$",
    "miniCheck": {
      "prompt": "Jumlah sudut dalam oktagon = ...",
      "options": [
        "1080°",
        "900°"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-151",
    "track": "sma",
    "topic": "Matematika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Akar Kuadrat: p² + q²",
    "body": "p² + q² = (p+q)² − 2pq. Untuk x² − 6x + 5 = 0: 6² − 2(5) = 26.",
    "formula": "$p^2+q^2=(p+q)^2-2pq$",
    "miniCheck": {
      "prompt": "p+q=6, pq=5 → p²+q² = ...",
      "options": [
        "36",
        "26"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-152",
    "track": "sma",
    "topic": "IPA Fisika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Energi Kinetik ½mv²",
    "body": "m = 4 kg, v = 5 m/s → Ek = ½·4·25 = 50 J. Ingat kuadrat kecepatan dan faktor ½.",
    "formula": "$E_k = \\frac{1}{2}mv^2$",
    "miniCheck": {
      "prompt": "m=4 kg, v=5 m/s → Ek = ...",
      "options": [
        "50 J",
        "40 J"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-153",
    "track": "sma",
    "topic": "IPA Fisika",
    "type": "Rumus Cepat",
    "difficulty": 2,
    "headline": "Gaya Coulomb: Ubah Satuan Dulu",
    "body": "F = kq₁q₂/r². 2 μC & 3 μC pada 3 cm → 9×10⁹ × 6×10⁻¹² / 9×10⁻⁴ = 60 N.",
    "formula": "$F = k\\frac{q_1q_2}{r^2}$",
    "miniCheck": {
      "prompt": "2 μC & 3 μC, r=3 cm → F = ...",
      "options": [
        "6 N",
        "60 N"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-154",
    "track": "sma",
    "topic": "IPA Fisika",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "Hukum Archimedes",
    "body": "Gaya apung sama dengan berat zat cair yang dipindahkan: Fa = ρ_cair·g·V_tercelup. Bukan berat benda seluruhnya.",
    "formula": "$F_a = \\rho g V_{tercelup}$",
    "miniCheck": {
      "prompt": "Gaya apung = ...",
      "options": [
        "Berat zat cair yang dipindahkan",
        "Berat benda"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-155",
    "track": "sma",
    "topic": "IPA Biologi",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "Organel: Mito vs Kloro vs Ribo",
    "body": "Mitokondria = respirasi (ATP). Kloroplas = fotosintesis. Ribosom = sintesis protein. Lisosom = pencernaan sel.",
    "formula": "Mito→ATP • Kloro→Fotosintesis • Ribo→Protein",
    "miniCheck": {
      "prompt": "Tempat fotosintesis adalah...",
      "options": [
        "Mitokondria",
        "Kloroplas"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-156",
    "track": "sma",
    "topic": "IPA Biologi",
    "type": "Pengen Cepat",
    "difficulty": 2,
    "headline": "Uji Silang Aa × aa = 1 : 1",
    "body": "Gamet Aa: A, a; aa: a → keturunan Aa : aa = 1 : 1. Rasio 3 : 1 berasal dari Aa × Aa.",
    "formula": "Aa × aa → 1 : 1",
    "miniCheck": {
      "prompt": "Perbandingan fenotipe Aa × aa?",
      "options": [
        "1 : 1",
        "3 : 1"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-sma-157",
    "track": "sma",
    "topic": "TPA Verbal",
    "type": "Trik 15 Detik",
    "difficulty": 1,
    "headline": "Analogi: Profesi & Alat Kerja",
    "body": "DOKTER : STETOSKOP = PETANI : CANGKUL. Buat kalimat penghubung yang identik di kedua sisi.",
    "formula": "A : alat = B : alat",
    "miniCheck": {
      "prompt": "GURU : PAPAN TULIS = ...",
      "options": [
        "Petani : Padi",
        "Nelayan : Jaring"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-sma-158",
    "track": "sma",
    "topic": "Bahasa Inggris",
    "type": "Hafalan Wajib",
    "difficulty": 2,
    "headline": "Between vs Among",
    "body": "Between untuk dua posisi jelas (between the post office and the bank). Among untuk kelompok/banyak.",
    "formula": "between 2 • among many",
    "miniCheck": {
      "prompt": "The library is _____ the bank and the post office.",
      "options": [
        "between",
        "among"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-159",
    "track": "smp",
    "topic": "FPB & KPK",
    "type": "Pengen Cepat",
    "difficulty": 1,
    "headline": "FPB vs KPK: Kunci Kata Soal Cerita",
    "body": "\"Dibagi sama banyak / kantong terbanyak\" = FPB. \"Bertemu/berbunyi bersama lagi\" = KPK.",
    "formula": "paket sama → FPB • bertemu lagi → KPK",
    "miniCheck": {
      "prompt": "Lampu A tiap 6 mnt, B tiap 8 mnt bertemu lagi tiap...",
      "options": [
        "14 menit",
        "24 menit"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-160",
    "track": "smp",
    "topic": "FPB & KPK",
    "type": "Rumus Cepat",
    "difficulty": 1,
    "headline": "KPK dengan Faktorisasi",
    "body": "12 = 2²×3, 18 = 2×3² → KPK = 2²×3² = 36.",
    "formula": "ambil pangkat TERBESAR tiap faktor",
    "miniCheck": {
      "prompt": "KPK(12, 18) = ...",
      "options": [
        "36",
        "6"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-161",
    "track": "smp",
    "topic": "Skala Peta",
    "type": "Trik 15 Detik",
    "difficulty": 1,
    "headline": "Coret 5 Nol untuk Skala",
    "body": "1 km = 100.000 cm. Skala 1 : 400.000 → coret 5 nol → 1 cm = 4 km. Jadi 7 cm = 28 km.",
    "formula": "1 km = 100.000 cm (5 nol)",
    "miniCheck": {
      "prompt": "Skala 1 : 250.000, 8 cm = ... km",
      "options": [
        "2 km",
        "20 km"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-162",
    "track": "smp",
    "topic": "Jarak-Kecepatan-Waktu",
    "type": "Jebakan Soal",
    "difficulty": 1,
    "headline": "2 Jam 30 Menit = 2,5 Jam",
    "body": "1 jam = 60 menit, jadi 30 menit = 0,5 jam. 45 menit = 0,75 jam. Jangan menulis 2,3 jam!",
    "formula": "menit → jam = menit / 60",
    "miniCheck": {
      "prompt": "45 menit sama dengan ... jam",
      "options": [
        "0,75",
        "0,45"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-163",
    "track": "smp",
    "topic": "Jarak-Kecepatan-Waktu",
    "type": "Rumus Cepat",
    "difficulty": 1,
    "headline": "Segitiga J-K-W",
    "body": "J = K × W; K = J / W; W = J / K. 36 km dalam 2 jam → 18 km/jam.",
    "formula": "$J=K\\times W$",
    "miniCheck": {
      "prompt": "36 km dalam 2 jam → K = ...",
      "options": [
        "72 km/jam",
        "18 km/jam"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-164",
    "track": "smp",
    "topic": "Persen & Diskon",
    "type": "Rumus Cepat",
    "difficulty": 1,
    "headline": "Diskon 25% = Bayar 3/4",
    "body": "Diskon 25% dari 200.000 → bayar 75% = 150.000. Jangan tertukar dengan besar diskonnya (50.000).",
    "formula": "bayar = (100% − diskon%) × harga",
    "miniCheck": {
      "prompt": "Harga Rp200.000 diskon 25%, bayar...",
      "options": [
        "Rp150.000",
        "Rp50.000"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-165",
    "track": "smp",
    "topic": "Persen & Diskon",
    "type": "Pengen Cepat",
    "difficulty": 1,
    "headline": "Diskon Lalu Pajak = Berurutan",
    "body": "Rp80.000 diskon 20% → 64.000; lalu pajak 10% → 64.000 × 1,1 = 70.400.",
    "formula": "× (1 − diskon) × (1 + pajak)",
    "miniCheck": {
      "prompt": "80.000 diskon 20% lalu pajak 10% = ...",
      "options": [
        "Rp64.000",
        "Rp70.400"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-166",
    "track": "smp",
    "topic": "IPA Dasar",
    "type": "Hafalan Wajib",
    "difficulty": 1,
    "headline": "Wujud Zat: Menguap vs Mengembun",
    "body": "Cair → gas = menguap. Gas → cair = mengembun. Gas → padat = mengkristal/deposisi. Padat → gas = menyublim.",
    "formula": "cair→gas menguap • gas→cair mengembun",
    "miniCheck": {
      "prompt": "Gas berubah menjadi cair disebut...",
      "options": [
        "Mengembun",
        "Menguap"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-167",
    "track": "smp",
    "topic": "IPA Dasar",
    "type": "Pengen Cepat",
    "difficulty": 1,
    "headline": "Konsumen I = Herbivora",
    "body": "Rantai padi → belalang → katak → ular: padi produsen, belalang konsumen I, katak konsumen II, ular konsumen III.",
    "formula": "produsen → konsumen I → II → III",
    "miniCheck": {
      "prompt": "Belalang pada rantai di atas adalah...",
      "options": [
        "Produsen",
        "Konsumen I"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-168",
    "track": "smp",
    "topic": "Logika & Bilangan",
    "type": "Trik 15 Detik",
    "difficulty": 1,
    "headline": "Pola Selisih Ganjil",
    "body": "3, 6, 11, 18, 27 → selisih 3, 5, 7, 9 → berikutnya +11 = 38.",
    "formula": "selisih bertingkat +2",
    "miniCheck": {
      "prompt": "Pola 3,6,11,18,27,... suku berikutnya?",
      "options": [
        "38",
        "36"
      ],
      "correctIndex": 0
    }
  },
  {
    "id": "reel-smp-169",
    "track": "smp",
    "topic": "Geometri Dasar",
    "type": "Rumus Cepat",
    "difficulty": 1,
    "headline": "Luas vs Keliling Persegi Panjang",
    "body": "p=12, l=7 → Luas = 12×7 = 84 cm²; Keliling = 2(12+7) = 38 cm. Jangan tertukar!",
    "formula": "L = p×l • K = 2(p+l)",
    "miniCheck": {
      "prompt": "p=12, l=7 → luas = ...",
      "options": [
        "38 cm²",
        "84 cm²"
      ],
      "correctIndex": 1
    }
  },
  {
    "id": "reel-smp-170",
    "track": "smp",
    "topic": "Literasi",
    "type": "Pengen Cepat",
    "difficulty": 1,
    "headline": "Ide Pokok = Alur Keseluruhan",
    "body": "Ide pokok merangkum seluruh paragraf, bukan detail satu kalimat. Cek kalimat pertama dan terakhir.",
    "formula": "ide pokok = cakupan seluruh teks",
    "miniCheck": {
      "prompt": "Ide pokok biasanya...",
      "options": [
        "Mencakup seluruh isi paragraf",
        "Detail paling kecil"
      ],
      "correctIndex": 0
    }
  }
];
