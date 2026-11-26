// indicators.js — 6 kartu indikator kunci untuk Beranda.
// Setiap angka: nilai + periode + sumber. Semua terverifikasi (lihat DATA_NOTES.md).
export const INDICATORS = [
  {
    label: 'Jumlah penduduk',
    value: '284,67',
    unit: 'juta jiwa',
    sub: 'Hasil Survei Penduduk Antar Sensus (SUPAS) 2025',
    src: 'BPS, SUPAS 2025',
  },
  {
    label: 'PDB per kapita',
    value: 'Rp78,62',
    unit: 'juta',
    sub: '≈ US$4.960 per orang, tahun 2024',
    src: 'BPS, 2024',
  },
  {
    label: 'Pertumbuhan ekonomi',
    value: '5,47',
    unit: '%',
    sub: 'y-on-y, triwulan III 2026 — angka terbaru',
    src: 'BPS, Nov 2026',
  },
  {
    label: 'Inflasi',
    value: '3,23',
    unit: '%',
    sub: 'y-on-y, Oktober 2026 — angka terbaru',
    src: 'BPS, Nov 2026',
  },
  {
    label: 'Pengangguran terbuka',
    value: '4,85',
    unit: '%',
    sub: 'TPT, Agustus 2025 — 7,46 juta orang',
    src: 'BPS Sakernas, Nov 2025',
  },
  {
    label: 'Kemiskinan',
    value: '8,47',
    unit: '%',
    sub: '23,85 juta orang, Maret 2025',
    src: 'BPS Susenas, Jul 2025',
  },
];

// Rilis terbaru — tanggal, judul, sumber. Semua dari BRS BPS / APJII yang terverifikasi.
export const RELEASES = [
  { date: '5 Nov 2026', title: 'IPM 2026: 76,59 — naik 0,69 poin dari 2025', src: 'BPS' },
  { date: '5 Nov 2026', title: 'Pertumbuhan ekonomi triwulan III 2026: 5,47% (y-on-y)', src: 'BPS' },
  { date: '2 Nov 2026', title: 'Inflasi Oktober 2026: 3,23% (y-on-y)', src: 'BPS' },
  { date: '5 Mei 2026', title: 'Hasil SUPAS 2025: penduduk Indonesia 284,67 juta jiwa', src: 'BPS — BRS No. 51/05/Th. XXIX' },
  { date: '2 Feb 2026', title: 'Perdagangan 2025: surplus US$41,05 miliar, beruntun 68 bulan', src: 'BPS' },
];
