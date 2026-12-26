// COLLAGE — one small illustrative figure + plain-language "Intinya" summary
// per lesson. SVG markup is static, authored here (currentColor classes only).
// No remote assets, no hex colours; text is plain.

const T = (x, y, text, cls = '') =>
  `<text class="fg-label ${cls}" x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
const box = (x, y, w, h, text, cls = '') =>
  `<rect class="fg-box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${T(x + w / 2, y + h / 2 + 4, text)}`;
const line = (x1, y1, x2, y2) =>
  `<line class="fg-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const arrow = (x1, x2, y) =>
  `${line(x1, y, x2 - 7, y)}<path class="fg-line" d="M${x2 - 9} ${y - 5} L${x2} ${y} L${x2 - 9} ${y + 5}"/>`;
const circle = (cx, cy, r, cls = '') =>
  `<circle class="fg-box ${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const wrapSvg = (body) =>
  `<svg class="fg-svg" viewBox="0 0 320 110" role="img" aria-hidden="true" focusable="false">${body}</svg>`;

function flow(items, y = 40, boxW = 66, gap = 14) {
  const parts = [];
  items.forEach((item, i) => {
    const x = 6 + i * (boxW + gap);
    parts.push(box(x, y, boxW, 30, item, i === items.length - 1 ? 'fg-a' : ''));
    if (i < items.length - 1) parts.push(arrow(x + boxW + 1, x + boxW + gap - 1, y + 15));
  });
  return parts.join('');
}

export const LESSON_FIGURES = {
  'pu-induktif': {
    caption: 'Pola bilangan: perhatikan loncatan antarsuku.',
    points: [
      'Lihat selisih dulu: 5 → 8 → 11 → 14, loncatannya selalu +3.',
      'Selisih tetap = aritmetika. Dikali tetap = geometri.',
      'Korelasi belum tentu sebab-akibat: cari faktor lain.'
    ],
    svg: wrapSvg(
      [5, 8, 11, 14, 17].map((n, i) => box(8 + i * 62, 38, 46, 32, String(n), i === 4 ? 'fg-a' : '')).join('') +
      [0, 1, 2, 3].map((i) => {
        const x = 8 + i * 62;
        return arrow(x + 48, x + 60, 54) + T(x + 54, 26, '+3', 'fg-muted');
      }).join('')
    )
  },
  'pu-deduktif': {
    caption: 'Jika P maka Q: P benar → Q benar.',
    points: [
      'P → Q artinya: kalau P terjadi, Q pasti terjadi.',
      'P benar → Q benar (modus ponens).',
      'Q salah → P salah (modus tollens).'
    ],
    svg: wrapSvg(
      box(30, 20, 76, 30, 'P', 'fg-a') + arrow(110, 204, 35) + box(210, 20, 76, 30, 'Q') +
      box(40, 72, 92, 28, 'P benar') + arrow(136, 186, 86) + box(190, 72, 92, 28, 'Q benar', 'fg-a')
    )
  },
  'pu-kuantitatif': {
    caption: 'Persamaan: lakukan hal sama di kedua ruas.',
    points: [
      'Urutan operasi: kurung → pangkat → kali/bagi → tambah/kurang.',
      'Pindah ruas ganti tanda; operasi sama di kedua ruas.',
      'Setelah dapat x, substitusi lagi untuk cek.'
    ],
    svg: wrapSvg(
      box(70, 12, 180, 30, '2x + 3 = 4x − 7') +
      line(160, 44, 160, 54) + `<path class="fg-line" d="M154 52 L160 60 L166 52"/>` +
      box(70, 64, 180, 30, '10 = 2x  →  x = 5', 'fg-a')
    )
  },
  'ppu-makna': {
    caption: 'Arti kata ikut kalimat di sekitarnya.',
    points: [
      'Kata sama bisa beda arti tergantung kalimatnya.',
      'Pelaku tidak lazim? Biasanya makna kiasan.',
      'Pilih sinonim yang paling pas dengan konteks.'
    ],
    svg: wrapSvg(
      box(112, 8, 96, 28, 'menyapu', 'fg-a') +
      line(140, 38, 84, 60) + line(180, 38, 236, 60) +
      box(12, 62, 146, 30, 'Angin → membawa') +
      box(162, 62, 146, 30, 'Halaman → bersihkan')
    )
  },
  'ppu-hubungan': {
    caption: 'Kata penghubung menunjukkan hubungan antar kalimat.',
    points: [
      'Kenali penanda: karena (sebab), tetapi (lawan), selain itu (tambah).',
      'Tidak ada penghubung? Uji isi kalimatnya.',
      'Alur paragraf: pembuka → penjelas → simpulan.'
    ],
    svg: wrapSvg(
      box(10, 30, 130, 30, 'Harga naik', 'fg-a') + arrow(144, 176, 45) +
      box(180, 30, 130, 30, 'Pasokan kurang') +
      T(160, 90, 'karena → sebab-akibat', 'fg-muted')
    )
  },
  'ppu-simpulan': {
    caption: 'Simpulan sah harus pasti benar menurut teks.',
    points: [
      'Simpulan sah = tidak ada kasus teks benar tapi simpulan salah.',
      '"Sebagian" tidak boleh jadi "semua".',
      '"Tidak semua" = "sebagian bukan".'
    ],
    svg: wrapSvg(
      circle(160, 52, 40) + circle(160, 52, 20, 'fg-a') +
      T(160, 56, 'A') + T(214, 44, 'B') +
      T(160, 106, 'Semua A adalah B', 'fg-muted')
    )
  },
  'pbm-gagasan': {
    caption: 'Gagasan utama menaungi detail-detailnya.',
    points: [
      'Gagasan utama = ide besar yang didukung detail.',
      'Detail hanya contoh, alasan, atau angka.',
      'Simpulan merangkum ulang, bukan fakta baru.'
    ],
    svg: wrapSvg(
      box(60, 8, 200, 28, 'Gagasan utama', 'fg-a') +
      line(160, 38, 58, 62) + line(160, 38, 160, 62) + line(160, 38, 262, 62) +
      box(14, 64, 88, 30, 'contoh') + box(116, 64, 88, 30, 'alasan') + box(218, 64, 88, 30, 'rincian')
    )
  },
  'pbm-susunan': {
    caption: 'Urutan yang logis: pembuka → isi → penutup.',
    points: [
      'Kalimat efektif: hemat, jelas, tidak berulang.',
      'Urutkan: pembuka → isi → simpulan.',
      'Rujukan "ini/itu" harus jelas menunjuk apa.'
    ],
    svg: wrapSvg(
      box(60, 6, 200, 28, '1. Kalimat pembuka') +
      line(160, 36, 160, 42) + box(60, 44, 200, 28, '2. Isi dan penjelas') +
      line(160, 74, 160, 80) + box(60, 82, 200, 26, '3. Simpulan', 'fg-a')
    )
  },
  'pbm-sunting': {
    caption: 'Kata baku dan kalimat hemat.',
    points: [
      'Kata baku: aktivitas, objek, subjek, analisis.',
      'Buang kata berlebihan: sangat, sekali, para semua.',
      'Satu kalimat cukup satu ide utama.'
    ],
    svg: wrapSvg(
      box(24, 26, 116, 32, 'aktifitas') + line(34, 42, 130, 42) +
      arrow(144, 172, 42) + box(178, 26, 118, 32, 'aktivitas', 'fg-a') +
      T(160, 88, 'sesuai KBBI', 'fg-muted')
    )
  },
  'pk-bilangan': {
    caption: 'Persen = per seratus.',
    points: [
      'Kerjakan kurung → pangkat → kali/bagi → tambah/kurang.',
      'Diskon bertingkat dihitung dari harga terbaru.',
      'Cari bilangan awal: kerjakan operasinya terbalik.'
    ],
    svg: wrapSvg(
      `<rect class="fg-box" x="20" y="38" width="280" height="26" rx="10"/>` +
      `<rect class="fg-box fg-a" x="20" y="38" width="210" height="26" rx="10"/>` +
      T(125, 55, '75%') + T(160, 86, '3/4 = 0,75 = 75%', 'fg-muted')
    )
  },
  'pk-aljabar': {
    caption: 'Timbangan seimbang: operasi sama di kedua ruas.',
    points: [
      'Pindah ruas ganti tanda.',
      'f(−3): ganti semua x dengan −3, pakai kurung.',
      'Sistem dua variabel: eliminasi atau substitusi.'
    ],
    svg: wrapSvg(
      line(30, 18, 290, 18) + line(48, 18, 48, 30) + line(272, 18, 272, 30) +
      box(26, 30, 116, 32, '2x + 3') + box(178, 30, 116, 32, '4x − 7', 'fg-a') +
      T(160, 98, 'x = 5  •  cek: 13 = 13', 'fg-muted')
    )
  },
  'pk-geometri': {
    caption: 'Segitiga siku-siku: a² + b² = c².',
    points: [
      'Luas persegi panjang = p × l; segitiga = ½ × a × t.',
      'Pythagoras hanya untuk segitiga siku-siku.',
      'Keliling = jumlah semua sisi.'
    ],
    svg: wrapSvg(
      `<path class="fg-box fg-a" d="M56 88 L56 28 L236 88 Z"/>` +
      T(42, 62, '3') + T(146, 104, '4') + T(168, 52, '5') +
      T(160, 16, 'a² + b² = c²', 'fg-muted')
    )
  },
  'pk-data': {
    caption: 'Batang tinggi = nilai besar; garis = rata-rata.',
    points: [
      'Rata-rata = jumlah ÷ banyak data.',
      'Median = nilai tengah setelah diurutkan.',
      'Modus = nilai yang paling sering muncul.'
    ],
    svg: wrapSvg(
      `<line class="fg-line" x1="16" y1="90" x2="304" y2="90"/>` +
      [2, 4, 5, 7, 9].map((v, i) => {
        const h = v * 7;
        const cls = i === 4 ? 'fg-a' : i % 2 ? '' : 'fg-c';
        return `<rect class="fg-box ${cls}" x="${30 + i * 54}" y="${90 - h}" width="34" height="${h}" rx="6"/>` +
          T(47 + i * 54, 102, String(v), 'fg-muted');
      }).join('') +
      `<line class="fg-line" stroke-dasharray="4 4" x1="16" y1="52" x2="304" y2="52"/>` +
      T(160, 16, 'rata-rata = 5,4', 'fg-muted')
    )
  },
  'lip-informasi': {
    caption: 'Bedakan fakta tertulis dan tafsiran penulis.',
    points: [
      'Fakta = yang tertulis langsung di teks.',
      'Tafsiran = kesimpulan penulis, belum tentu fakta.',
      'Waspadai kata: mungkin, diduga, berkaitan.'
    ],
    svg: wrapSvg(
      box(12, 22, 140, 32, 'Data / fakta', 'fg-a') +
      box(168, 22, 140, 32, 'Tafsir / opini', 'fg-c') +
      T(82, 84, '"naik 12%"', 'fg-muted') + T(238, 84, '"pasti berhasil"', 'fg-muted') +
      line(82, 56, 82, 70) + line(238, 56, 238, 70)
    )
  },
  'lip-inferensi': {
    caption: 'Petunjuk di teks → simpulan yang didukung.',
    points: [
      'Simpulan harus didukung bukti di teks.',
      'Korelasi belum tentu sebab-akibat.',
      'Jangan tambah info dari luar teks.'
    ],
    svg: wrapSvg(
      box(10, 8, 110, 26, 'bukti 1') + box(10, 42, 110, 26, 'bukti 2') + box(10, 76, 110, 26, 'bukti 3') +
      line(122, 21, 192, 50) + line(122, 55, 192, 55) + line(122, 89, 192, 62) +
      box(196, 30, 112, 48, 'Simpulan', 'fg-a')
    )
  },
  'lip-evaluasi': {
    caption: 'Periksa sumber sebelum percaya klaim.',
    points: [
      'Cek sumber: siapa, kapan, bukti, tujuan.',
      'Argumen lemah: contoh sedikit, generalisasi berlebihan.',
      'Refleksi: cocokkan dengan data lain dan pengalaman.'
    ],
    svg: wrapSvg(
      box(16, 14, 136, 32, 'Siapa penulisnya?') + box(168, 14, 136, 32, 'Kapan ditulis?') +
      box(16, 62, 136, 32, 'Apa buktinya?', 'fg-a') + box(168, 62, 136, 32, 'Tujuannya apa?')
    )
  },
  'lbe-main-idea': {
    caption: 'Main idea covers every detail.',
    points: [
      'Main idea = kalimat yang mencakup seluruh teks.',
      'Detail hanya pendukung gagasan utama.',
      'Struktur: problem–solution, cause–effect, compare–contrast.'
    ],
    svg: wrapSvg(
      box(70, 8, 180, 28, 'Main idea', 'fg-a') +
      line(160, 38, 64, 62) + line(160, 38, 160, 62) + line(160, 38, 256, 62) +
      box(20, 64, 88, 30, 'detail 1') + box(116, 64, 88, 30, 'detail 2') + box(212, 64, 88, 30, 'detail 3')
    )
  },
  'lbe-inference': {
    caption: 'Context clues give the meaning.',
    points: [
      'Inference = kesimpulan dari petunjuk di teks.',
      'Kata sekitar menentukan arti kata baru.',
      'Jawaban harus didukung teks, bukan tebakan.'
    ],
    svg: wrapSvg(
      T(160, 20, 'petunjuk di sekitar kata', 'fg-muted') +
      box(10, 34, 122, 32, 'kata sekitarnya') + arrow(136, 184, 50) +
      box(188, 34, 122, 32, 'arti kata', 'fg-a') + T(160, 96, 'guess from context', 'fg-muted')
    )
  },
  'lbe-evidence': {
    caption: 'Evidence = kalimat di teks yang mendukung jawaban.',
    points: [
      'Evidence = kalimat atau fakta pendukung jawaban.',
      'Kalau tidak ada di teks, itu bukan evidence.',
      "Author's purpose = alasan penulis menulis."
    ],
    svg: wrapSvg(
      box(8, 44, 80, 30, 'Teks') + arrow(92, 118, 59) +
      box(122, 44, 80, 30, 'Bukti', 'fg-a') + arrow(206, 232, 59) +
      box(236, 44, 78, 30, 'Klaim') +
      T(160, 22, 'evidence supports the claim', 'fg-muted')
    )
  },
  'pm-model': {
    caption: 'Cerita → variabel → model → jawaban.',
    points: [
      'Ubah cerita jadi variabel dan persamaan.',
      'Sering dipakai: jarak = kecepatan × waktu.',
      'Cek lagi: jawabannya masuk akal atau tidak?'
    ],
    svg: wrapSvg(flow(['Situasi', 'Variabel', 'Model', 'Jawab'], 42, 66, 14) + T(160, 92, 'jarak = kecepatan × waktu', 'fg-muted'))
  },
  'pm-terapkan': {
    caption: 'Skala: samakan satuan dulu.',
    points: [
      'Skala: samakan satuan dulu sebelum menghitung.',
      'Persen bertingkat dihitung dari nilai terbaru.',
      'Volume balok = p × l × t.'
    ],
    svg: wrapSvg(
      box(36, 32, 106, 32, '2 cm') + arrow(148, 168, 48) + box(178, 32, 106, 32, '5 km', 'fg-a') +
      T(160, 88, 'skala 1 cm = 2,5 km', 'fg-muted')
    )
  },
  'pm-evaluasi': {
    caption: 'Cek satuan dan kewajaran hasil.',
    points: [
      'Cek satuan: jawaban harus satuannya benar.',
      'Nilai wajar: jangan sampai melebihi total.',
      'Klaim data harus didukung angka.'
    ],
    svg: wrapSvg(
      box(4, 38, 72, 30, '5 jam') + arrow(78, 88, 53) +
      box(92, 38, 116, 30, '× 60 km/jam') + arrow(210, 220, 53) +
      box(224, 38, 90, 30, '= 300 km', 'fg-a') + T(160, 18, 'cek satuan dulu', 'fg-muted')
    )
  }
};

export function getLessonFigure(lessonId) {
  return LESSON_FIGURES[lessonId] || null;
}
