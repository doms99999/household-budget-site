// Transaksi: the full transaction list + income list, with working
// envelope filter, search, and an add-transaction form that appends
// the transaction AND updates the envelope spent and every total live.

import { CYCLE, computeSummary, envelopeById } from './data.js';
import { rupiah, esc, shortDate, dayIndex } from './format.js';

// The list alone, so the search box can refresh it without losing focus.
export function txListHTML(state, ui) {
  const q = (ui.txSearch || '').trim().toLowerCase();
  const rows = [...state.transactions]
    .map((t, i) => ({ ...t, i }))
    .filter((t) => (ui.txFilter === 'semua' || t.envelope === ui.txFilter))
    .filter((t) => !q || t.label.toLowerCase().includes(q))
    .sort((a, b) => (b.day - a.day) || (b.i - a.i));
  if (!rows.length) return `<li class="empty">Tidak ada transaksi yang cocok. Coba kata kunci atau amplop lain.</li>`;
  return rows.map((t) => {
    const env = envelopeById(state, t.envelope);
    return `<li><span class="tx-date">${esc(t.date)}</span><span class="tx-label">${esc(t.label)}<em>${env ? esc(env.name) : ''}</em></span><b class="tx-amount">−${rupiah(t.amount)}</b></li>`;
  }).join('');
}

export function transactionsPage(state, ui) {
  const s = computeSummary(state);
  const options = ['<option value="semua">Semua amplop</option>'].concat(
    state.envelopes.map((e) =>
      `<option value="${e.id}"${ui.txFilter === e.id ? ' selected' : ''}>${esc(e.name)}</option>`));
  const incomeRows = state.income.map((x) =>
    `<li><span class="tx-date">${esc(x.date)}</span><span class="tx-label">${esc(x.label)}</span><b class="tx-amount in">+${rupiah(x.amount)}</b></li>`).join('');

  return `
  <section class="page-head">
    <h1>Transaksi siklus ini</h1>
    <p>${state.transactions.length} pengeluaran tercatat s.d. ${CYCLE.todayLabel} — total ${rupiah(s.spent)} dari pemasukan ${rupiah(s.income)}. Tambah transaksi di bawah dan semua angka di situs ikut berubah.</p>
  </section>
  <section class="card">
    <h2>Tambah transaksi</h2>
    <form id="add-tx" class="tx-form">
      <label>Tanggal <input type="date" name="date" value="2026-12-01" min="2026-11-25" max="2026-12-24" required></label>
      <label>Keterangan <input type="text" name="label" placeholder="cth. Belanja sayur" maxlength="60" required></label>
      <label>Amplop <select name="envelope">${state.envelopes.map((e) => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select></label>
      <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>
      <button class="btn" type="submit">Tambah</button>
    </form>
    <p class="form-note" id="tx-form-note">Transaksi baru langsung menambah “Terpakai” di amplopnya, mengurangi sisa uang dan angka aman-dibelanjakan di Beranda.</p>
  </section>
  <section class="card">
    <h2>Pengeluaran</h2>
    <div class="filters">
      <label>Amplop <select id="tx-filter">${options.join('')}</select></label>
      <label>Cari <input type="search" id="tx-search" placeholder="cth. bensin, SPP, pasar" value="${esc(ui.txSearch || '')}"></label>
    </div>
    <ul class="tx-list" id="tx-list">${txListHTML(state, ui)}</ul>
  </section>
  <section class="card">
    <h2>Pemasukan siklus ini</h2>
    <ul class="tx-list">${incomeRows}</ul>
    <p class="card-sub">Total pemasukan ${rupiah(s.income)} — gaji Budi Rp 6.400.000 (sedikit di atas UMP DKI 2026 Rp 5.729.876), gaji honorer Sari Rp 2.800.000, dan jualan online Rp 1.300.000.</p>
  </section>`;
}

// Reads the add-transaction form and applies it to the state.
// Returns an error string, or null on success.
export function applyAddTransaction(state, form) {
  const data = new FormData(form);
  const iso = String(data.get('date') || '');
  const label = String(data.get('label') || '').trim();
  const envelope = String(data.get('envelope') || '');
  const amount = Math.round(Number(data.get('amount')));
  if (!label) return 'Isi keterangan transaksinya dulu.';
  if (!Number.isFinite(amount) || amount <= 0) return 'Jumlah harus lebih dari Rp 0.';
  const env = envelopeById(state, envelope);
  if (!env) return 'Pilih amplop yang benar.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Tanggal tidak valid.';
  state.transactions.push({ date: shortDate(iso), day: dayIndex(iso), label, envelope, amount });
  env.spent += amount;
  return null;
}
