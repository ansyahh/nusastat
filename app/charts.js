// Small SVG chart builders. Everything is drawn from the numbers in
// data.js, so a chart can never disagree with the table beside it.
// No library is used: these two functions are the whole charting code.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (text !== undefined) el.textContent = text;
  return el;
}

function fmt(n, digits = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Horizontal bars: [{ label, value, suffix }] — value is drawn to scale
// against the largest value, and the number is printed at the bar's end.
export function barChart(rows, { width = 640, barHeight = 26, gap = 12, suffix = '%', digits = 1 } = {}) {
  const labelW = 190;
  const valueW = 74;
  const plotW = width - labelW - valueW;
  const max = Math.max(...rows.map((r) => r.value));
  const height = rows.length * (barHeight + gap) + 6;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    width: '100%',
    role: 'img',
    'aria-label': 'Bar chart',
  });
  rows.forEach((row, i) => {
    const y = 6 + i * (barHeight + gap);
    const w = Math.max(2, (row.value / max) * plotW);
    svg.appendChild(svgEl('text', { x: 0, y: y + barHeight * 0.68, class: 'chart-label' }, row.label));
    svg.appendChild(svgEl('rect', {
      x: labelW, y, width: w, height: barHeight, rx: 4, class: 'chart-bar',
    }));
    svg.appendChild(svgEl('text', {
      x: labelW + w + 8, y: y + barHeight * 0.68, class: 'chart-value',
    }, `${fmt(row.value, digits)}${suffix}`));
  });
  return svg;
}

// Line chart over years: [{ year, value }] with a zero-aware baseline.
export function lineChart(points, { width = 640, height = 260, suffix = '%', digits = 2, color = '#0e4f4a' } = {}) {
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.min(0, min - (max - min) * 0.15);
  else min -= (max - min) * 0.15;
  max += (max - min) * 0.12;
  const xAt = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const yAt = (v) => padT + ((max - v) / (max - min)) * (height - padT - padB);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    width: '100%',
    role: 'img',
    'aria-label': 'Line chart',
  });
  // Gridlines at the min, middle and max of the scale.
  [min, (min + max) / 2, max].forEach((v) => {
    const y = yAt(v);
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y, y2: y, class: 'chart-grid' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: y + 4, class: 'chart-axis', 'text-anchor': 'end' }, `${fmt(v, digits)}${suffix}`));
  });
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.value).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: line, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: xAt(i), cy: yAt(p.value), r: 4.5, fill: color, stroke: '#fff', 'stroke-width': 1.5 }));
    svg.appendChild(svgEl('text', { x: xAt(i), y: yAt(p.value) - 10, class: 'chart-value', 'text-anchor': 'middle' }, `${fmt(p.value, digits)}${suffix}`));
    svg.appendChild(svgEl('text', { x: xAt(i), y: height - 8, class: 'chart-axis', 'text-anchor': 'middle' }, String(p.year)));
  });
  return svg;
}
