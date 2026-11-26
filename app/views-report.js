// Laporan: spending per envelope as a bar chart, last cycle vs this
// cycle, and three insight cards written for this household.

import { CYCLE, computeSummary } from './data.js';
import { rupiah, pct } from './format.js';
import { hbarChart, compareBars } from './charts.js';

export function reportPage(state, ui) {
  const s = computeSummary(state);
  const bars = [...state.envelopes]
    .sort((a, b) => b.spent - a.spent)
    .map((e) => ({ label: e.name, value: e.spent }));
  const dapur = state.envelopes.find((e) => e.id === 'dapur');
  const sekolah = state.envelopes.find((e) => e.id === 'sekolah');

  return `
  <section class="page-head">
    <h1>Laporan siklus 25 Nov – 24 Des 2026</h1>
    <p>Posisi di hari ke-7: terpakai ${rupiah(s.spent)} dari ${rupiah(s.budget)} (${pct(s.spent, s.budget)}%), sisa ${rupiah(s.remaining)} untuk ${s.daysLeft} hari ke depan.</p>
  </section>
  <section class="card">
    <h2>Pengeluaran per amplop</h2>
    <p class="card-sub">Diurutkan dari yang terbesar. Tiga amplop sudah 100% karena dibayar lunas di hari gajian: sewa, cicilan motor, dan tabungan.</p>
    ${hbarChart(bars)}
  </section>
  <section class="card">
    <h2>Siklus lalu vs siklus ini</h2>
    <p class="card-sub">Siklus lalu adalah pengeluaran aktual; siklus ini adalah rencana (anggaran) — bukan dua angka yang sama jenisnya, jadi bandingkan dengan hati-hati.</p>
    ${compareBars('Siklus lalu, aktual', CYCLE.lastCycleSpent, 'Siklus ini, rencana', s.budget)}
    <p class="card-sub">${CYCLE.lastCycleLabel}: terpakai ${rupiah(CYCLE.lastCycleSpent)}. Siklus ini direncanakan ${rupiah(s.budget)} — naik ${rupiah(s.budget - CYCLE.lastCycleSpent)} karena ada jualan online Sari yang masuk sebagai pemasukan tambahan.</p>
  </section>
  <section>
    <h2 class="section-title">Yang bisa dilakukan keluarga minggu ini</h2>
    <div class="grid-3">
      <article class="card insight"><h3>Belanja dapur ${pct(dapur.spent, dapur.budget)}% — sesuai jalur</h3><p>Terpakai ${rupiah(dapur.spent)} dari ${rupiah(dapur.budget)}. Belanja mingguan berikutnya 6 Desember, siapkan sekitar Rp 385.000 seperti minggu lalu.</p></article>
      <article class="card insight"><h3>Sekolah hampir habis — SPP sudah lunas</h3><p>Sisa ${rupiah(sekolah.budget - sekolah.spent)} di amplop sekolah harus cukup untuk uang saku Nadia dan Rizky sampai 25 Desember. Jangan ambil dari sini.</p></article>
      <article class="card insight"><h3>Tabungan 10% gaji sudah dipindah di hari gajian</h3><p>Rp 1.050.000 langsung pindah ke tabungan begitu gaji masuk — jangan diutak-atik. Itu yang membuat dana darurat sudah 41% dari target.</p></article>
    </div>
  </section>`;
}
