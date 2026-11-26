// Rupiah + date formatting helpers. One place, so every page
// spells the same number the same way: "Rp 10.500.000".

export function rupiah(n) {
  const v = Math.round(n);
  return 'Rp ' + v.toLocaleString('id-ID');
}

// Short form for chart labels: 1.800.000 -> "1,8 jt", 640.000 -> "640 rb".
export function rupiahShort(n) {
  if (n >= 1000000) {
    const v = n / 1000000;
    return 'Rp ' + (Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// Escape text the household types into the add-transaction form.
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const MONTHS_ID = {
  '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', '05': 'Mei', '06': 'Jun',
  '07': 'Jul', '08': 'Agu', '09': 'Sep', '10': 'Okt', '11': 'Nov', '12': 'Des',
};

// "2026-12-01" -> "1 Des". Day index for sorting: Nov days stay 25-30,
// December days count from 31 so 1 Des sorts after 30 Nov.
export function shortDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${MONTHS_ID[m] || m}`;
}

export function dayIndex(iso) {
  const [, m, d] = iso.split('-').map(Number);
  return m === 11 ? d : 30 + d;
}
