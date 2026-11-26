// Inline-SVG charts drawn from the data — no chart library, no network.
// Both builders are pure functions of their inputs, so the charts always
// agree with the numbers on the page.

import { rupiahShort } from './format.js';

// Ten distinguishable colours for the ten envelopes that have spending.
export const CHART_COLORS = [
  '#1d4d3b', '#c96f3f', '#2e7d5b', '#d9a441', '#7a9e7e',
  '#8c4a2f', '#4f8a6d', '#b4552d', '#a8b545', '#5b7a99',
];

// Donut of spending by envelope. Centre shows the total spent.
export function donutChart(items) {
  const total = items.reduce((s, x) => s + x.value, 0);
  const size = 220;
  const r = 78;
  const c = 2 * Math.PI * r;
  let acc = 0;
  const slices = items.map((item, i) => {
    const len = (item.value / total) * c;
    const out =
      `<circle cx="110" cy="110" r="${r}" fill="none" stroke="${CHART_COLORS[i % CHART_COLORS.length]}" ` +
      `stroke-width="36" stroke-dasharray="${len.toFixed(2)} ${c.toFixed(2)}" ` +
      `stroke-dashoffset="${(-acc).toFixed(2)}" />`;
    acc += len;
    return out;
  }).join('\n      ');
  return `<svg class="donut" viewBox="0 0 220 220" role="img" aria-label="Donat pengeluaran per amplop, total ${rupiahShort(total)}">
      <g transform="rotate(-90 110 110)">
      ${slices}
      </g>
      <text x="110" y="102" text-anchor="middle" class="donut-total">${rupiahShort(total)}</text>
      <text x="110" y="124" text-anchor="middle" class="donut-label">terpakai</text>
    </svg>`;
}

// Horizontal bars: one row per item (label, bar, value). Used on Laporan.
export function hbarChart(items) {
  const max = Math.max(...items.map((x) => x.value), 1);
  const rowH = 34;
  const height = items.length * rowH + 8;
  const rows = items.map((item, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(4, Math.round((item.value / max) * 380));
    return `<text x="0" y="${y + 15}" class="bar-label">${item.label}</text>` +
      `<rect x="178" y="${y}" width="${w}" height="20" rx="4" fill="${CHART_COLORS[i % CHART_COLORS.length]}" />` +
      `<text x="${184 + w}" y="${y + 15}" class="bar-value">${rupiahShort(item.value)}</text>`;
  }).join('\n      ');
  return `<svg class="bars" viewBox="0 0 640 ${height}" role="img" aria-label="Diagram batang pengeluaran per amplop">${rows}
    </svg>`;
}

// Two-bar comparison: last cycle (actual) vs this cycle (planned).
export function compareBars(lastLabel, lastValue, thisLabel, thisValue) {
  const max = Math.max(lastValue, thisValue);
  const bar = (label, value, color, y) => {
    const w = Math.max(4, Math.round((value / max) * 380));
    return `<text x="0" y="${y + 15}" class="bar-label">${label}</text>` +
      `<rect x="178" y="${y}" width="${w}" height="20" rx="4" fill="${color}" />` +
      `<text x="${184 + w}" y="${y + 15}" class="bar-value">${rupiahShort(value)}</text>`;
  };
  return `<svg class="bars" viewBox="0 0 640 76" role="img" aria-label="Perbandingan pengeluaran siklus lalu dan siklus ini">
      ${bar(lastLabel, lastValue, '#8a9a90', 8)}
      ${bar(thisLabel, thisValue, '#1d4d3b', 42)}
    </svg>`;
}
