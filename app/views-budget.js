// Anggaran: the full 12-envelope table with a working per-envelope
// budget edit. Editing re-sums the totals live and keeps the
// zero-based check visible.

import { computeSummary } from './data.js';
import { rupiah, pct, esc } from './format.js';

export function budgetPage(state, ui) {
  const s = computeSummary(state);
  const balanced = s.budget === s.income;
  const rows = state.envelopes.map((e) => {
    const p = pct(e.spent, e.budget);
    const editing = ui.editing === e.id;
    const budgetCell = editing
      ? `<td class="num"><input type="number" class="budget-input" data-envelope="${e.id}" value="${e.budget}" min="0" step="50000" aria-label="Anggaran baru ${esc(e.name)}">` +
        ` <button class="btn small" data-action="save-budget" data-id="${e.id}">Simpan</button>` +
        ` <button class="btn ghost small" data-action="cancel-edit">Batal</button></td>`
      : `<td class="num">${rupiah(e.budget)} <button class="btn ghost small" data-action="edit-budget" data-id="${e.id}">Ubah anggaran</button></td>`;
    return `<tr class="${p >= 90 ? 'near-full' : ''}">
      <td><b>${esc(e.name)}</b><br><span class="muted">${esc(e.note)}</span></td>
      ${budgetCell}
      <td class="num">${rupiah(e.spent)}</td>
      <td class="num">${rupiah(e.budget - e.spent)}</td>
      <td><div class="bar"><span class="fill ${p >= 90 ? 'hot' : ''}" style="width:${p}%"></span></div><span class="muted">${p}%</span></td>
    </tr>`;
  }).join('');

  return `
  <section class="page-head">
    <h1>Anggaran: 12 amplop, setiap rupiah punya tugas</h1>
    <p>Siklus ${'25 Nov – 24 Des 2026'} · Hari ke-7 dari 30 · Semua uang gajian dibagi habis ke amplop begitu masuk, jadi tidak ada rupiah yang menganggur.</p>
  </section>
  <section class="card">
    <div class="zero-check ${balanced ? 'ok' : 'warn-line'}">
      ${balanced
        ? `✓ Setiap rupiah punya tugas: ${rupiah(s.budget)} dari ${rupiah(s.income)} sudah dibagi.`
        : `⚠ Amplop berjumlah ${rupiah(s.budget)} dari pemasukan ${rupiah(s.income)} — selisih ${rupiah(Math.abs(s.budget - s.income))}. Bagi lagi sampai pas agar tidak ada rupiah yang menganggur.`}
    </div>
    <div class="table-wrap"><table class="budget-table">
      <thead><tr><th>Amplop</th><th>Anggaran</th><th>Terpakai</th><th>Sisa</th><th>Progres</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><b>Total</b></td><td class="num"><b>${rupiah(s.budget)}</b></td><td class="num"><b>${rupiah(s.spent)}</b></td><td class="num"><b>${rupiah(s.remaining)}</b></td><td><b>${pct(s.spent, s.budget)}% terpakai</b></td></tr></tfoot>
    </table></div>
    <p class="card-sub">Klik “Ubah anggaran” pada amplop mana pun — total di bawah langsung berubah. Amplop yang sudah 100% (sewa, cicilan motor, tabungan) sudah lunas di hari gajian, jadi sisanya Rp 0.</p>
  </section>`;
}
