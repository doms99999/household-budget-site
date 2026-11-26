// Beranda (dashboard): the cover page. Payday-cycle hero, the big
// remaining figure, the safe-spend rate, spending donut, top envelopes,
// a warning card, and the 5 latest transactions.

import { CYCLE, HOUSEHOLD, computeSummary } from './data.js';
import { rupiah, rupiahShort, pct, esc } from './format.js';
import { donutChart, CHART_COLORS } from './charts.js';

function envelopeRow(e, i) {
  const p = pct(e.spent, e.budget);
  return `<li class="env-row">
      <div class="env-head"><span class="env-name">${esc(e.name)}</span><span class="env-nums">${rupiahShort(e.spent)} dari ${rupiahShort(e.budget)}</span></div>
      <div class="bar"><span style="width:${p}%" class="${p >= 90 ? 'fill hot' : 'fill'}"></span></div>
      <div class="env-sub">${p}% terpakai · sisa ${rupiah(e.budget - e.spent)}</div>
    </li>`;
}

export function dashboardPage(state, ui) {
  const s = computeSummary(state);
  const spentEnvelopes = state.envelopes
    .filter((e) => e.spent > 0)
    .map((e, i) => ({ value: e.spent, label: e.name, color: CHART_COLORS[i % CHART_COLORS.length] }));
  const top6 = [...state.envelopes].sort((a, b) => b.spent - a.spent).slice(0, 6);
  const latest = [...state.transactions]
    .map((t, i) => ({ ...t, i }))
    .sort((a, b) => (b.day - a.day) || (b.i - a.i))
    .slice(0, 5);
  const sekolah = state.envelopes.find((e) => e.id === 'sekolah');
  const legend = spentEnvelopes.map((e) =>
    `<li><span class="dot" style="background:${e.color}"></span>${esc(e.label)}<b>${rupiahShort(e.value)}</b></li>`).join('');
  const latestRows = latest.map((t) =>
    `<li><span class="tx-date">${esc(t.date)}</span><span class="tx-label">${esc(t.label)}</span><b class="tx-amount">−${rupiah(t.amount)}</b></li>`).join('');

  return `
  <section class="hero">
    <p class="eyebrow">Siklus gajian · ${CYCLE.label}</p>
    <h1>Hari ke-${CYCLE.dayNumber} dari ${CYCLE.cycleLength} sejak gajian</h1>
    <p class="hero-sub">Gajian berikutnya <b>${CYCLE.nextPaydayLabel}</b> — ${CYCLE.daysLeft} hari lagi. ${esc(HOUSEHOLD.name)}, ${esc(HOUSEHOLD.place)}.</p>
    <div class="hero-numbers">
      <div class="big-stat"><span class="stat-label">Sisa uang siklus ini</span><span class="stat-value">${rupiah(s.remaining)}</span><span class="stat-note">dari pemasukan ${rupiah(s.income)}</span></div>
      <div class="big-stat accent"><span class="stat-label">Aman dibelanjakan</span><span class="stat-value">${rupiah(s.safePerDay)}<small>/hari</small></span><span class="stat-note">sisa dibagi ${s.daysLeft} hari sampai gajian</span></div>
    </div>
    <div class="inout">
      <div class="inout-row"><span>Pemasukan</span><div class="bar"><span class="fill income" style="width:100%"></span></div><b>${rupiah(s.income)}</b></div>
      <div class="inout-row"><span>Pengeluaran</span><div class="bar"><span class="fill spent" style="width:${pct(s.spent, s.income)}%"></span></div><b>${rupiah(s.spent)}</b></div>
    </div>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Ke mana uang pergi</h2>
      <p class="card-sub">Pengeluaran s.d. ${CYCLE.todayLabel} per amplop</p>
      <div class="donut-wrap">${donutChart(spentEnvelopes)}<ul class="legend">${legend}</ul></div>
    </article>
    <article class="card">
      <h2>Amplop paling besar</h2>
      <p class="card-sub">Enam amplop dengan pengeluaran terbesar</p>
      <ul class="env-list">${top6.map(envelopeRow).join('')}</ul>
      <p class="more-link"><a href="#/anggaran">Lihat semua 12 amplop →</a></p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card warn">
      <h2>Perlu dijaga: Sekolah anak ${pct(sekolah.spent, sekolah.budget)}%</h2>
      <p>SPP Nadia dan Rizky sudah lunas, jadi amplop ini hampir habis — tapi sisa <b>${rupiah(sekolah.budget - sekolah.spent)}</b> masih harus cukup untuk uang saku sampai ${CYCLE.nextPaydayLabel}. Jangan ambil dari amplop ini untuk jajan.</p>
    </article>
    <article class="card">
      <h2>Transaksi terakhir</h2>
      <ul class="tx-list">${latestRows}</ul>
      <p class="more-link"><a href="#/transaksi">Semua ${state.transactions.length} transaksi →</a></p>
    </article>
  </section>`;
}
