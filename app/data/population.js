// population.js — penduduk Indonesia (BPS: Sensus Penduduk, SUPAS, proyeksi 2020–2050).
// Satuan: y dalam juta jiwa; pop dalam jiwa.

export const POP_SERIES = [
  { x: '2010', y: 237.64 },
  { x: '2015', y: 255.18 },
  { x: '2016', y: 258.49 },
  { x: '2017', y: 261.36 },
  { x: '2018', y: 264.16 },
  { x: '2019', y: 266.91 },
  { x: '2020', y: 270.20 },
  { x: '2021', y: 272.68 },
  { x: '2022', y: 275.8 },
  { x: '2023', y: 278.7 },
  { x: '2024', y: 281.6 },
  { x: '2025', y: 284.44 },
];
// Seri proyeksi BPS (pertengahan tahun) — 2010 & 2020 sensus, 2015 SUPAS, tahun lain
// proyeksi BPS. 2011–2014 tidak ditampilkan (tidak ditemukan di sumber BPS yang dicek).
// Angka headline nasional tetap SUPAS 2025: 284,67 juta (lihat catatan di Tentang Data).

export const CENSUS_TABLE = [
  { year: '2010', source: 'Sensus Penduduk 2010', pop: 237640000, label: '237,64 juta' },
  { year: '2015', source: 'SUPAS 2015', pop: 255180000, label: '255,18 juta' },
  { year: '2020', source: 'Sensus Penduduk 2020', pop: 270200000, label: '270,20 juta' },
  { year: '2025', source: 'SUPAS 2025', pop: 284670000, label: '284,67 juta' },
];

// 5 provinsi terpadat — proyeksi BPS pertengahan 2025 (Proyeksi 2020–2050).
export const TOP_PROVINCES = [
  { rank: 1, name: 'Jawa Barat', pop: 50759003, share: 17.84, density: 1359 },
  { rank: 2, name: 'Jawa Timur', pop: 42089271, share: 14.80, density: 870 },
  { rank: 3, name: 'Jawa Tengah', pop: 38233933, share: 13.44, density: 1104 },
  { rank: 4, name: 'Sumatera Utara', pop: 15785839, share: 5.55, density: null }, // kepadatan 2024 belum terverifikasi
  { rank: 5, name: 'Banten', pop: 12537400, share: 4.41, density: 1329 },
];

export const POP_FACTS = {
  total: 284670000,
  totalLabel: '284,67 juta',
  growthRate: 1.08, // %/tahun 2020–2025 (SUPAS)
  jawaShare: 55.65, // % penduduk di Pulau Jawa (SUPAS 2025)
  density: 150, // jiwa/km2, 2025 (proyeksi)
  sexRatio: 101.9, // laki-laki per 100 perempuan, 2025
  worldRank: 4,
  dkiDensity: 16165, // jiwa/km2, 2024 — provinsi terpadat
  smallest: { name: 'Papua Selatan', pop: 549651 },
};
