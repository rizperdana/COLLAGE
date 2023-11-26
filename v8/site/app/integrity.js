// COLLAGE — tryout integrity rules. Client-side deterrents, not tamper-proof.
export const INTEGRITY_RULES = {
  'tab-hidden': { points: 2, label: 'Keluar dari tab tryout' },
  'window-blur': { points: 1, label: 'Jendela tryout kehilangan fokus' },
  'fullscreen-exit': { points: 2, label: 'Keluar dari layar penuh' },
  copy: { points: 1, label: 'Menyalin teks soal' },
  cut: { points: 1, label: 'Memotong teks soal' },
  paste: { points: 2, label: 'Menempel teks ke jawaban' },
  'context-menu': { points: 1, label: 'Membuka menu klik kanan' },
  'devtools-key': { points: 3, label: 'Pintasan inspeksi atau sumber halaman' },
  print: { points: 2, label: 'Mencetak soal' },
  'too-fast': { points: 2, label: 'Jawaban terlalu cepat (pola tidak wajar)' }
};
export const INTEGRITY_DISQUALIFY_POINTS = 5;
export const INTEGRITY_FLAG_POINTS = 2;
export const MAX_INTEGRITY_VIOLATIONS = 50;

export function isIntegrityType(type) {
  return typeof type === 'string' && Object.prototype.hasOwnProperty.call(INTEGRITY_RULES, type);
}

export function violationLabel(type) {
  return (INTEGRITY_RULES[type] && INTEGRITY_RULES[type].label) || String(type);
}

export function evaluateIntegrity(integrity) {
  const list = integrity && Array.isArray(integrity.violations) ? integrity.violations : [];
  const violations = [];
  let points = 0;
  for (const item of list.slice(0, MAX_INTEGRITY_VIOLATIONS)) {
    if (!item || !isIntegrityType(item.type)) continue;
    violations.push({ type: item.type, at: typeof item.at === 'number' ? item.at : 0 });
    points += INTEGRITY_RULES[item.type].points;
  }
  return {
    violations,
    points,
    status: points >= INTEGRITY_DISQUALIFY_POINTS ? 'disqualified' : points >= INTEGRITY_FLAG_POINTS ? 'flagged' : 'clean'
  };
}

export function appendViolation(integrity, type, at) {
  const list = integrity && Array.isArray(integrity.violations) ? integrity.violations.slice() : [];
  list.push({ type, at });
  return { violations: list.slice(0, MAX_INTEGRITY_VIOLATIONS) };
}

// Automatic check for bot-like answering speed (mock only, checked at finalize).
export function hasTooFastAnswers(elapsedByQuestion, answers, questionIds) {
  if (!elapsedByQuestion || !answers || !Array.isArray(questionIds)) return false;
  let answered = 0;
  let fast = 0;
  let totalMs = 0;
  for (const qid of questionIds) {
    if (!Object.prototype.hasOwnProperty.call(answers, qid)) continue;
    answered += 1;
    const ms = Number(elapsedByQuestion[qid]) || 0;
    totalMs += ms;
    if (ms < 700) fast += 1;
  }
  if (answered < 5) return false;
  return fast >= 10 || totalMs / answered < 1500;
}
