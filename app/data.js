// Dompet Gajian — all seed data for Keluarga Rahmadani.
// One fixed "today" for the whole site: 1 Desember 2026, day 7 of the
// 30-day cycle 25 Nov–24 Des 2026. Dates are hardcoded on purpose:
// the date is part of the story, and the site must be deterministic.
// Every figure below reconciles: income 10.500.000, envelopes sum to
// exactly 10.500.000, spent 6.065.000, remaining 4.435.000,
// safe spend 4.435.000 / 24 days = Rp 184.792 per day.

export const HOUSEHOLD = {
  name: 'Keluarga Rahmadani',
  place: 'Jakarta Timur',
  members: 'Budi (staf gudang) + Sari (guru honorer & jualan online), Nadia (9) & Rizky (6)',
  paydayDay: 25,
};

export const CYCLE = {
  label: '25 Nov – 24 Des 2026',
  todayLabel: '1 Desember 2026',
  dayNumber: 7,
  cycleLength: 30,
  nextPaydayLabel: '25 Desember 2026',
  daysLeft: 24,
  // Last cycle, actual spend — used on the Laporan page for comparison.
  lastCycleLabel: 'Siklus lalu (26 Okt – 24 Nov 2026)',
  lastCycleSpent: 10320000,
};

// Income for this cycle. Total: Rp 10.500.000.
export const INCOME = [
  { label: 'Gaji Budi — staf gudang', date: '25 Nov', day: 25, amount: 6400000 },
  { label: 'Gaji Sari — guru honorer', date: '25 Nov', day: 25, amount: 2800000 },
  { label: 'Jualan online Sari (3 order)', date: '28 Nov', day: 28, amount: 1300000 },
];

// Envelopes — zero-based: budgets sum to exactly the income, Rp 10.500.000.
// Spent sums to Rp 6.065.000; remaining Rp 4.435.000.
export const ENVELOPES = [
  { id: 'sewa', name: 'Sewa rumah', note: 'Lunas saat gajian', budget: 1800000, spent: 1800000 },
  { id: 'dapur', name: 'Belanja dapur & sembako', note: 'Belanja mingguan pasar', budget: 2200000, spent: 640000 },
  { id: 'listrik', name: 'Listrik, air, internet & pulsa', note: 'Internet lunas 27 Nov', budget: 850000, spent: 180000 },
  { id: 'transport', name: 'Transport', note: 'Bensin + ojek', budget: 900000, spent: 210000 },
  { id: 'sekolah', name: 'Sekolah anak', note: 'SPP lunas, sisa untuk uang saku', budget: 1100000, spent: 950000 },
  { id: 'kesehatan', name: 'Kesehatan (BPJS + obat)', note: 'BPJS 4 orang lunas', budget: 250000, spent: 140000 },
  { id: 'motor', name: 'Cicilan motor', note: 'Auto-debit tiap tanggal 25', budget: 750000, spent: 750000 },
  { id: 'tabungan', name: 'Tabungan & dana darurat', note: 'Dipindah saat gajian', budget: 1050000, spent: 1050000 },
  { id: 'hiburan', name: 'Hiburan & jajan', note: 'Jajan anak + nonton keluarga', budget: 500000, spent: 145000 },
  { id: 'darurat', name: 'Dana tak terduga', note: 'Belum terpakai', budget: 350000, spent: 0 },
  { id: 'sedekah', name: 'Sedekah & arisan', note: 'Sedekah Jumat + arisan RT', budget: 400000, spent: 200000 },
  { id: 'pakaian', name: 'Pakaian & kebutuhan rumah', note: 'Belum terpakai', budget: 350000, spent: 0 },
];

// 15 transactions. Per-envelope sums match the "spent" column above:
// dapur 385.000+255.000=640.000; transport 200.000+10.000=210.000;
// sekolah 850.000+100.000=950.000; sedekah 100.000+100.000=200.000;
// hiburan 65.000+80.000=145.000. Total 6.065.000.
export const TRANSACTIONS = [
  { date: '25 Nov', day: 25, label: 'Sewa rumah Desember', envelope: 'sewa', amount: 1800000 },
  { date: '25 Nov', day: 25, label: 'Pindah ke tabungan', envelope: 'tabungan', amount: 1050000 },
  { date: '25 Nov', day: 25, label: 'Cicilan motor (auto-debit)', envelope: 'motor', amount: 750000 },
  { date: '25 Nov', day: 25, label: 'SPP Nadia + Rizky', envelope: 'sekolah', amount: 850000 },
  { date: '25 Nov', day: 25, label: 'BPJS 4 orang', envelope: 'kesehatan', amount: 140000 },
  { date: '26 Nov', day: 26, label: 'Belanja mingguan pasar', envelope: 'dapur', amount: 385000 },
  { date: '26 Nov', day: 26, label: 'Bensin Pertalite 20L', envelope: 'transport', amount: 200000 },
  { date: '27 Nov', day: 27, label: 'Internet IndiHome', envelope: 'listrik', amount: 180000 },
  { date: '27 Nov', day: 27, label: 'Les Inggris Nadia', envelope: 'sekolah', amount: 100000 },
  { date: '28 Nov', day: 28, label: 'Sedekah Jumat', envelope: 'sedekah', amount: 100000 },
  { date: '28 Nov', day: 28, label: 'Arisan RT', envelope: 'sedekah', amount: 100000 },
  { date: '29 Nov', day: 29, label: 'Belanja dapur (sayur & lauk)', envelope: 'dapur', amount: 255000 },
  { date: '30 Nov', day: 30, label: 'Jajan anak + es teh', envelope: 'hiburan', amount: 65000 },
  { date: '30 Nov', day: 30, label: 'Ojek online', envelope: 'transport', amount: 10000 },
  { date: '1 Des', day: 32, label: 'Nonton + popcorn keluarga', envelope: 'hiburan', amount: 80000 },
];

// Recurring bills for this cycle.
export const BILLS = [
  { name: 'Cicilan motor', amount: 750000, schedule: 'Tiap tanggal 25, auto-debit', status: 'Lunas' },
  { name: 'Internet', amount: 180000, schedule: 'Tiap tanggal 27', status: 'Lunas' },
  { name: 'BPJS Kesehatan', amount: 140000, schedule: 'Tiap tanggal 25', status: 'Lunas' },
  { name: 'SPP sekolah', amount: 850000, schedule: 'Tiap tanggal 25', status: 'Lunas' },
  { name: 'Listrik PLN', amount: 350000, approx: true, schedule: 'Jatuh tempo 10 Des (tagihan datang 5 Des)', status: 'Belum bayar' },
  { name: 'Air PAM', amount: 120000, approx: true, schedule: 'Jatuh tempo 12 Des', status: 'Belum bayar' },
  { name: 'Arisan RT', amount: 100000, schedule: 'Tiap tanggal 28', status: 'Lunas' },
];

// Savings goals.
export const GOALS = [
  { id: 'dana-darurat', name: 'Dana darurat', target: 15000000, saved: 6200000, note: 'Target 6 bulan pengeluaran pokok' },
  { id: 'dp-rumah', name: 'DP rumah', target: 50000000, saved: 12750000, note: 'Menabung Rp 1.050.000 tiap gajian' },
  { id: 'liburan', name: 'Liburan keluarga ke Bandung', target: 3000000, saved: 1850000, note: 'Rencana berangkat libur sekolah' },
];

// Verified anchors used on the site (do not change).
export const ANCHORS = {
  ump: 'UMP DKI Jakarta 2026: Rp 5.729.876 (Kepgub 1142/2025, +6,17% dari Rp 5.396.761 di 2025)',
  pertalite: 'Pertalite Rp 10.000/liter',
  bpjs: 'BPJS Kesehatan Rp 35.000/orang/bulan',
  pln: 'PLN R-1 Rp 1.444,70/kWh',
};

// A fresh, mutable copy of the seed for one browser session.
export function createState() {
  return {
    income: INCOME.map((x) => ({ ...x })),
    envelopes: ENVELOPES.map((x) => ({ ...x })),
    transactions: TRANSACTIONS.map((x) => ({ ...x })),
    bills: BILLS.map((x) => ({ ...x })),
    goals: GOALS.map((x) => ({ ...x })),
  };
}

// Every headline number on the site comes from this one function,
// so no page can drift from the others.
export function computeSummary(state) {
  const income = state.income.reduce((s, x) => s + x.amount, 0);
  const budget = state.envelopes.reduce((s, x) => s + x.budget, 0);
  const spent = state.envelopes.reduce((s, x) => s + x.spent, 0);
  const remaining = budget - spent;
  const safePerDay = Math.round(remaining / CYCLE.daysLeft);
  return { income, budget, spent, remaining, safePerDay, daysLeft: CYCLE.daysLeft };
}

export function envelopeById(state, id) {
  return state.envelopes.find((e) => e.id === id);
}
