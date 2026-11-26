// human.js — pembangunan manusia: IPM, kemiskinan, melek huruf, internet (BPS & APJII).

export const HUMAN = {
  ipm2026: 76.59, // kategori Tinggi (BPS, rilis 5 Nov 2026) — angka terbaru
  ipm2025: 75.90,
  ipm2024: 75.02,
  ipm2023: 74.39,
  ipm2022: 73.77,
  uhh: 74.68, // Umur Harapan Hidup saat lahir, tahun (2026)
  hls: 13.34, // Harapan Lama Sekolah, tahun (2026)
  rls: 9.16, // Rata-rata Lama Sekolah, tahun (2026)
  expenditure: 13.37, // Pengeluaran riil per kapita disesuaikan, Rp juta/tahun (2026)
  ipmHighest: { name: 'DKI Jakarta', value: 85.88 },
  ipmLowest: { name: 'Papua Pegunungan', value: 55.25 },
  poverty: 8.47, // % Maret 2025 (BPS Susenas)
  poorPeople: 23.85, // juta orang
  povertyUrban: 6.73,
  povertyRural: 11.03,
  povertyLine: 609160, // Rp/kapita/bulan, Maret 2025
  povertyLineFood: 454299, // Rp (74,58%)
  extremePoverty: 0.85, // % (US$2,15/hari, PPP 2017)
  gini: 0.375, // Maret 2025
  literacy: 97.1, // % penduduk 15+, 2025 (BPS)
  literacyMale: 98.2,
  literacyFemale: 96.0,
  internetUsers: 235.26, // juta jiwa, 2026 (APJII, rilis 19 Mei 2026) — angka terbaru
  internetPenetration: 81.72, // % populasi, 2026 (APJII)
  internetMobile: 84.31, // % pengguna mengakses via smartphone, 2026
  internetCellular: 74.27, // % koneksi utama data seluler, 2025
  internetBroadband: 38.7, // % fixed broadband, 2025
  internetGenZ: 25.54, // % pengguna dari Gen Z (1997–2012), 2025
  internetJava: 85.95, // % penetrasi di Jawa, 2026 (tertinggi)
};

// Seri IPM 2022–2026 (BPS).
export const IPM_SERIES = [
  { x: '2022', y: 73.77 },
  { x: '2023', y: 74.39 },
  { x: '2024', y: 75.02 },
  { x: '2025', y: 75.90 },
  { x: '2026', y: 76.59 },
];

// Seri penetrasi internet APJII 2018–2026 (% populasi).
export const INTERNET_SERIES = [
  { x: '2018', y: 64.8 },
  { x: '2020', y: 73.7 },
  { x: '2022', y: 77.0 },
  { x: '2023', y: 78.19 },
  { x: '2024', y: 79.5 },
  { x: '2025', y: 80.66 },
  { x: '2026', y: 81.72 },
];
