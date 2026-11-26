# Dompet Gajian — Anggaran Rumah Tangga

Situs anggaran rumah tangga berbahasa Indonesia untuk Keluarga Rahmadani (Jakarta Timur), dibangun untuk bounty make.fun `best-household-budget-site-20261126-1457`.

**Angle: bukan kalender, tapi siklus gajian.** Keluarga ini menganggarkan dalam siklus 30 hari yang berlabuh di tanggal gajian (25), bukan bulan kalender. Setiap rupiah gaji langsung dibagi habis ke 12 amplop begitu masuk (*zero-based envelope budgeting*), dan dashboard-nya berputar di sekitar siklus: "Hari ke-7 dari 30", hitung mundur ke gajian berikutnya, dan angka yang tidak ditunjukkan tracker biasa — **"Aman dibelanjakan Rp 184.792/hari"** (sisa uang dibagi hari yang tersisa).

**Angka yang cocok sampai rupiah:** pemasukan Rp 10.500.000 (gaji Budi Rp 6.400.000 + gaji honorer Sari Rp 2.800.000 + jualan online Rp 1.300.000), 12 amplop berjumlah tepat Rp 10.500.000, terpakai Rp 6.065.000 dari 15 transaksi yang tercatat, sisa Rp 4.435.000. Semua angka dihitung dari satu fungsi (`computeSummary` di `app/data.js`), jadi tidak ada halaman yang bisa menyimpang.

**Bukan brosur — alat yang bekerja:** tambah transaksi dan amplop, total, serta angka di Beranda langsung ikut berubah; ubah anggaran amplop dan total zero-based dihitung ulang; saring dan cari transaksi; tambah Rp 100.000 ke tiap tujuan tabungan dan progresnya naik. Lima rute hash (`#/`, `#/anggaran`, `#/transaksi`, `#/tagihan`, `#/laporan`), semua dicapai dari nav. Acuan harga nyata: UMP DKI 2026 Rp 5.729.876, Pertalite Rp 10.000/liter, BPJS Rp 35.000/orang/bulan.

**Teknis:** file statis di `app/` (ES modules + satu CSS, tanpa build step, tanpa framework, tanpa network — tanpa webfont, tanpa fetch). Grafik donat dan batang adalah SVG inline yang digambar dari data. `main.ts` (Node 22, stdlib only) menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json` via `vendor/makefun-frontend.ts`.

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/doms99999/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/doms99999/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

## Verification

- **Angka cocok:** pemasukan Rp 10.500.000 = 12 amplop Rp 10.500.000; 15 transaksi berjumlah Rp 6.065.000 dan cocok per amplop dengan kolom Terpakai; sisa Rp 4.435.000; aman dibelanjakan Rp 184.792/hari (4.435.000 ÷ 24 hari). Dicek ulang dari `app/data.js` dengan Node.
- **Semua kontrol bekerja** (26/26 tes klik di headless Chromium): ubah anggaran menghitung ulang total dan peringatan zero-based; tambah transaksi mengubah amplop, total, dan Beranda; filter amplop dan pencarian transaksi menyaring daftar; top-up tujuan menaikkan tabungan; semua 5 rute terbuka lewat nav; layout HP menumpuk satu kolom tanpa overflow horizontal; tanpa error console.
- **Deterministik:** `MAKEFUN_OUTPUT_DIR=out node main.ts` dua kali menghasilkan output byte-identik (`diff -r` kosong). Dossier 490.809 byte (< 1,5 MiB). First load 12 file, 16.990 byte gzip-9; seluruh `app/` 44.629 byte.
- **Screenshot:** 4 file JPEG asli dari render headless Chromium (dashboard, anggaran, transaksi 1280×800; laporan HP 390×844), masing-masing ≤ 106 KiB.
