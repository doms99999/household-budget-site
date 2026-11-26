// Tagihan & Tujuan: recurring bills with status chips, and the three
// savings goals with a working "Tambah Rp 100.000" top-up per goal.

import { rupiah, pct, esc } from './format.js';

export function billsPage(state, ui) {
  const billRows = state.bills.map((b) =>
    `<tr><td><b>${esc(b.name)}</b><br><span class="muted">${esc(b.schedule)}</span></td>
    <td class="num">${b.approx ? '±' : ''}${rupiah(b.amount)}</td>
    <td><span class="chip ${b.status === 'Lunas' ? 'done' : 'todo'}">${esc(b.status)}</span></td></tr>`).join('');

  const goalCards = state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    const full = g.saved >= g.target;
    return `<article class="goal">
      <h3>${esc(g.name)}</h3>
      <p class="muted">${esc(g.note)}</p>
      <p class="goal-nums"><b>${rupiah(g.saved)}</b> dari ${rupiah(g.target)} · ${p}%</p>
      <div class="bar big"><span class="fill" style="width:${Math.min(p, 100)}%"></span></div>
      <p class="goal-left">Kurang ${full ? 'Rp 0 — tercapai!' : rupiah(g.target - g.saved)}</p>
      <button class="btn small" data-action="topup-goal" data-id="${g.id}"${full ? ' disabled' : ''}>Tambah Rp 100.000</button>
    </article>`;
  }).join('');

  const unpaid = state.bills.filter((b) => b.status !== 'Lunas');

  return `
  <section class="page-head">
    <h1>Tagihan &amp; tujuan</h1>
    <p>Tagihan rutin yang sudah lunas di awal siklus, yang masih menunggu jatuh tempo, dan tabungan jangka panjang keluarga.</p>
  </section>
  <section class="card">
    <h2>Tagihan rutin siklus ini</h2>
    <div class="table-wrap"><table class="budget-table">
      <thead><tr><th>Tagihan</th><th>Jumlah</th><th>Status (1 Des)</th></tr></thead>
      <tbody>${billRows}</tbody>
    </table></div>
    <p class="card-sub">Yang belum bayar: ${unpaid.map((b) => `${esc(b.name)} (±${rupiah(b.amount)}, ${esc(b.schedule.toLowerCase())})`).join('; ')} — siapkan dari sisa Rp 4.435.000, jangan sampai terpakai untuk jajan.</p>
  </section>
  <section>
    <h2 class="section-title">Tujuan menabung</h2>
    <div class="grid-3">${goalCards}</div>
  </section>`;
}
