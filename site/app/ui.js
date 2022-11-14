// Shared visual helpers: inline SVG icons (currentColor, no external assets)
// and subtest tone/icon metadata. Icons are decorative (aria-hidden).

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v9a2 2 0 0 0 2 2h4v-6h2v6h4a2 2 0 0 0 2-2v-9"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M8 12h8M8 16h5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7"/><path d="M2 20h20"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  spark: '<path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M8 20h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  upload: '<path d="M12 20V9M7 13l5-5 5 5M4 4h16"/>',
  shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 5l3 3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 12h2M12 12h2M16 12v0M8 16h2M12 16h2M16 16v0"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  cards: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  rotate: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16"/><path d="M4 20v-4h4"/>',
  home2: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>'
};

export const SUBTEST_META = {
  pu: { tone: 'lime', icon: 'layers' },
  ppu: { tone: 'sky', icon: 'book' },
  pbm: { tone: 'peach', icon: 'pen' },
  pk: { tone: 'teal', icon: 'calc' },
  lip: { tone: 'lime', icon: 'flask' },
  lbe: { tone: 'sky', icon: 'globe' },
  pm: { tone: 'peach', icon: 'compass' }
};

export function subtestMeta(subtestId) {
  return SUBTEST_META[subtestId] || { tone: 'teal', icon: 'book' };
}

export function createIcon(name, size = 20) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('icon');
  svg.innerHTML = ICONS[name] || ICONS.book;
  return svg;
}

export function appendIcon(node, name, size = 20) {
  node.append(createIcon(name, size));
  return node;
}

export function toneBadge(text, subtestId) {
  const badge = document.createElement('span');
  badge.className = 'badge';
  const meta = subtestMeta(subtestId);
  badge.dataset.tone = meta.tone;
  badge.textContent = text;
  return badge;
}

export function subtestChip(subtestId, text) {
  const chip = document.createElement('span');
  chip.className = 'subtest-chip';
  const meta = subtestMeta(subtestId);
  chip.dataset.tone = meta.tone;
  chip.append(createIcon(meta.icon, 16));
  const label = document.createElement('span');
  label.textContent = text;
  chip.append(label);
  return chip;
}
