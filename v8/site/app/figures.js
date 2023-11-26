import { t } from './i18n.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgNode(tag, attrs = {}, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const key of Object.keys(attrs)) node.setAttribute(key, String(attrs[key]));
  if (text !== undefined) node.textContent = String(text);
  return node;
}

function words(text, max, keep = 0) {
  const s = String(text || '').trim();
  if (s.length <= max) return s;
  if (keep > 0) {
    const tail = s.slice(-keep).trimStart();
    const head = s.slice(0, Math.max(1, max - keep - 2)).trimEnd();
    return head + '… ' + tail;
  }
  return s.slice(0, max - 1).trimEnd() + '…';
}

function splitTwo(text, max) {
  const s = String(text || '').trim();
  if (s.length <= max) return [s];
  const target = Math.floor(s.length / 2);
  let cut = -1;
  for (let i = target; i < s.length - 2; i++) if (/[\s:;,.]/.test(s[i])) { cut = i; break; }
  if (cut < 0) for (let i = target; i > 2; i--) if (/[\s:;,.]/.test(s[i])) { cut = i; break; }
  if (cut < 0) return [s.slice(0, max - 1) + '…'];
  const a = s.slice(0, cut).trim();
  const b = s.slice(cut + 1).trim();
  return [a.length <= max ? a : a.slice(0, max - 1) + '…', b.length <= max ? b : '…' + b.slice(-(max - 1))];
}

function makeSvg(width, height) {
  return svgNode('svg', { class: 'fg-svg', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-hidden': 'true', focusable: 'false' });
}

function drawBox(svg, x, y, w, h, text, cls = '') {
  svg.append(svgNode('rect', { class: `fg-box ${cls}`, x, y, width: w, height: h, rx: 9 }));
  const size = h >= 44 ? 13 : 15;
  const max = Math.max(6, Math.floor(w / (size * 0.5)));
  const lines = h >= 44 ? splitTwo(text, max) : [words(text, max)];
  const cy = y + h / 2;
  const top = lines.length > 1 ? cy - 8 : cy + 4;
  lines.slice(0, 2).forEach((line, i) => {
    svg.append(svgNode('text', { class: 'fg-label', x: x + w / 2, y: top + i * 15, 'text-anchor': 'middle' }, line));
  });
}

function drawArrow(svg, x1, x2, y) {
  svg.append(svgNode('line', { class: 'fg-line', x1, y1: y, x2: x2 - 7, y2: y }));
  svg.append(svgNode('path', { class: 'fg-line', d: `M${x2 - 9} ${y - 5} L${x2} ${y} L${x2 - 9} ${y + 5}` }));
}

function drawConnector(svg, x1, y1, x2, y2) {
  svg.append(svgNode('line', { class: 'fg-line', x1, y1, x2, y2 }));
}

function renderFlowSvg(items) {
  const list = items.slice(0, 8);
  const perRow = list.length <= 4 ? Math.max(1, list.length) : 4;
  const rows = Math.ceil(list.length / perRow);
  const svg = makeSvg(320, rows * 62 + 8);
  list.forEach((item, i) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const inRow = Math.min(perRow, list.length - row * perRow);
    const gap = 16;
    const w = (320 - 12 - gap * (inRow - 1)) / inRow;
    const x = 6 + col * (w + gap);
    const y = 8 + row * 62;
    drawBox(svg, x, y, w, 40, item, i === list.length - 1 ? 'fg-a' : '');
    if (col < inRow - 1) drawArrow(svg, x + w + 2, x + w + gap - 1, y + 20);
  });
  return svg;
}

function renderStepsSvg(items) {
  const list = items.slice(0, 6);
  const svg = makeSvg(320, list.length * 48 + 8);
  list.forEach((item, i) => {
    const y = 6 + i * 48;
    drawBox(svg, 30, y, 260, 40, `${i + 1}. ${item}`, i === list.length - 1 ? 'fg-a' : '');
    if (i < list.length - 1) drawConnector(svg, 160, y + 40, 160, y + 48);
  });
  return svg;
}

function renderConceptSvg(labels, items) {
  const center = labels && labels[0] ? labels[0] : 'Konsep';
  const spokes = (items || []).slice(0, 5);
  const svg = makeSvg(320, 168);
  drawBox(svg, 64, 6, 192, 44, center, 'fg-a');
  const n = spokes.length || 1;
  const gap = 8;
  const w = (320 - 12 - gap * (n - 1)) / n;
  spokes.forEach((item, i) => {
    const x = 6 + i * (w + gap);
    drawConnector(svg, 160, 50, x + w / 2, 86);
    drawBox(svg, x, 86, w, 76, item);
  });
  return svg;
}

function renderCompareSvg(labels, rows) {
  const heads = (labels && labels.length >= 2) ? labels : ['A', 'B'];
  const list = (rows || []).slice(0, 5);
  const svg = makeSvg(320, 50 + list.length * 50);
  drawBox(svg, 8, 6, 146, 40, heads[0], 'fg-a');
  drawBox(svg, 166, 6, 146, 40, heads[1], 'fg-c');
  list.forEach((row, i) => {
    const y = 50 + i * 50;
    const cells = Array.isArray(row) ? row : [row, ''];
    drawBox(svg, 8, y, 146, 44, cells[0] || '');
    drawBox(svg, 166, y, 146, 44, cells[1] || '');
  });
  return svg;
}

function renderPyramidSvg(items) {
  const list = items.slice(0, 5);
  const svg = makeSvg(320, list.length * 48 + 10);
  list.forEach((item, i) => {
    const w = 280 - i * (190 / Math.max(1, list.length - 1 || 1));
    const x = (320 - w) / 2;
    const y = 6 + i * 48;
    drawBox(svg, x, y, w, 40, item, i === 0 ? 'fg-a' : '');
  });
  return svg;
}

function renderTableSvg(rows) {
  const list = (rows || []).slice(0, 6);
  const cols = list.reduce((m, r) => Math.max(m, Array.isArray(r) ? r.length : 1), 1);
  const colW = (320 - 12) / cols;
  const svg = makeSvg(320, list.length * 48 + 8);
  list.forEach((row, ri) => {
    const cells = Array.isArray(row) ? row : [row];
    cells.forEach((cell, ci) => {
      drawBox(svg, 6 + ci * colW, 6 + ri * 48, colW - 4, 40, cell, ri === 0 ? 'fg-a' : '');
    });
  });
  return svg;
}

const FIGURE_KINDS = {
  flow: (f) => renderFlowSvg(f.items || f.labels || []),
  steps: (f) => renderStepsSvg(f.items || f.labels || []),
  concept: (f) => renderConceptSvg(f.labels || (f.title ? [f.title] : []), f.items || []),
  compare: (f) => renderCompareSvg(f.labels || [], f.rows || []),
  pyramid: (f) => renderPyramidSvg(f.items || f.labels || []),
  table: (f) => renderTableSvg(f.rows || []),
};

export function createContentFigure(figure) {
  if (!figure || typeof figure !== 'object') return null;
  const kind = FIGURE_KINDS[figure.kind] ? figure.kind : (figure.rows ? 'table' : 'flow');
  const fig = document.createElement('figure');
  fig.className = 'lesson-figure lesson-figure-inline card';
  if (figure.title) {
    const caption = document.createElement('figcaption');
    caption.className = 'fg-title';
    caption.textContent = figure.title;
    fig.append(caption);
  }
  const art = document.createElement('div');
  art.className = 'fg-art';
  art.append(FIGURE_KINDS[kind](figure));
  fig.append(art);
  if (figure.caption) {
    const cap = document.createElement('figcaption');
    cap.className = 'fg-caption muted supporting';
    cap.textContent = figure.caption;
    fig.append(cap);
  }
  if (Array.isArray(figure.points) && figure.points.length) {
    const ul = document.createElement('ul');
    ul.className = 'fg-points';
    for (const point of figure.points) {
      const li = document.createElement('li');
      li.textContent = point;
      ul.append(li);
    }
    fig.append(ul);
  }
  return fig;
}

export function createMindMap(lesson) {
  if (!lesson || !Array.isArray(lesson.sections) || lesson.sections.length === 0) return null;
  const sections = lesson.sections.slice(0, 5);
  const svg = makeSvg(320, 64 + sections.length * 48);
  drawBox(svg, 30, 6, 260, 42, lesson.title, 'fg-a');
  sections.forEach((section, i) => {
    const y = 60 + i * 48;
    drawConnector(svg, 160, y - 12, 160, y);
    drawBox(svg, 30, y, 260, 38, section.heading);
  });
  const box = document.createElement('section');
  box.className = 'lesson-figure card mind-map-card';
  box.setAttribute('aria-label', t('Peta materi'));
  const title = document.createElement('p');
  title.className = 'fg-title';
  title.textContent = t('Peta materi');
  const art = document.createElement('div');
  art.className = 'fg-art';
  art.append(svg);
  box.append(title, art);
  return box;
}
