// economy.js — PDB, pertumbuhan, inflasi, tenaga kerja (BPS).
// Nilai persen dalam satuan persen; PDB dalam Rp triliun.

export const ECONOMY = {
  gdp2024: 22139.0, // Rp triliun, harga berlaku
  gdp2023: 20892.4,
  gdpPerCapita: 78.62, // Rp juta, 2024
  gdpPerCapitaUsd: 4960.3, // US$, 2024 (BPS)
  growth2024: 5.03, // % c-to-c 2024
  growth2025: 5.11, // % c-to-c 2025 (BPS, rilis Feb 2026)
  growthQ3: 5.47, // % y-on-y Q3 2026 — angka terbaru (BPS, rilis 5 Nov 2026)
  growthQ2: 5.29, // % y-on-y Q2 2026
  gdpQ3: 6741.0, // Rp triliun harga berlaku, Q3 2026
  javaShareGdp: 56.68, // % kontribusi Jawa terhadap PDB, Q3 2025
  householdConsumption: 4.89, // % y-on-y, Q3 2025
  fastestSector: { name: 'Jasa Pendidikan', growth: 10.59 },
  contractingSector: { name: 'Pertambangan', growth: -1.98 },
};

// Pertumbuhan ekonomi y-on-y per triwulan (BPS, BRS Pertumbuhan Ekonomi).
export const GROWTH_POINTS = [
  { label: 'Q1 24', value: 5.11 },
  { label: 'Q2 24', value: 5.05 },
  { label: 'Q3 24', value: 4.95 },
  { label: 'Q4 24', value: 5.02 },
  { label: 'Q1 25', value: 4.87 },
  { label: 'Q2 25', value: 5.12 },
  { label: 'Q3 25', value: 5.04 },
  { label: 'Q4 25', value: 5.39 },
  { label: 'Q1 26', value: 5.61 },
  { label: 'Q2 26', value: 5.29 },
  { label: 'Q3 26', value: 5.47 },
];

// Inflasi y-on-y bulanan 2025, % (BPS, BRS inflasi bulanan).
export const INFLATION_MONTHLY = [
  { x: 'Jan', y: 0.76 },
  { x: 'Feb', y: -0.09 },
  { x: 'Mar', y: 1.03 },
  { x: 'Apr', y: 1.95 },
  { x: 'Mei', y: 1.60 },
  { x: 'Jun', y: 1.87 },
  { x: 'Jul', y: 2.37 },
  { x: 'Agu', y: 2.31 },
  { x: 'Sep', y: 2.65 },
  { x: 'Okt', y: 2.86 },
  { x: 'Nov', y: 2.72 },
  { x: 'Des', y: 2.92 },
];

// Komponen inflasi Oktober 2025, y-on-y (BPS via Bank Indonesia).
export const INFLATION_COMPONENTS = [
  { label: 'Inflasi umum', value: 2.86 },
  { label: 'Inflasi inti', value: 2.36 },
  { label: 'Volatile food', value: 6.59 },
  { label: 'Administered prices', value: 1.45 },
];

// Struktur PDB menurut lapangan usaha, Triwulan III 2025 — pangsa % (BPS, BRS No. 102/11/Th. XXVIII).
export const GDP_STRUCTURE = [
  { label: 'Industri Pengolahan', value: 19.15 },
  { label: 'Pertanian, Kehutanan & Perikanan', value: 14.35 },
  { label: 'Perdagangan Besar & Eceran', value: 13.19 },
  { label: 'Konstruksi', value: 9.82 },
  { label: 'Pertambangan & Penggalian', value: 8.51 },
];

export const INFLATION = {
  yoyOct2026: 3.23, // angka terbaru (BPS, rilis 2 Nov 2026)
  mtmOct2026: 0.22,
  yoyOct2025: 2.86,
  mtmOct2025: 0.28,
  ytdOct2025: 2.10,
  yoySep2025: 2.65,
  target: '2,5% ± 1%',
};

// Tenaga kerja, Agustus 2025 (BPS Sakernas, BRS No. 103/11/Th. XXVIII).
export const LABOR = {
  tpt: 4.85, // Tingkat Pengangguran Terbuka
  unemployed: 7.46, // juta orang
  laborForce: 154, // juta orang
  tpak: 70.59, // % partisipasi angkatan kerja
  working: 146.54, // juta orang bekerja
  workingAge: 218.17, // juta penduduk usia kerja
  formalShare: 42.20, // % pekerja formal
  fullTimeShare: 67.32, // % pekerja penuh (>=35 jam/minggu)
  tptHighest: { name: 'Papua', value: 6.96 },
  tptLowest: { name: 'Bali', value: 1.49 },
};
