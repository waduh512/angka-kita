// trade.js — perdagangan internasional 2025 (BPS, rilis 2 Feb 2026).
// Nilai dalam US$ miliar, kecuali dinyatakan lain.

export const TRADE = {
  exports: 282.91, // +6,15% y-on-y
  exportsGrowth: 6.15,
  imports: 241.86, // +2,83% y-on-y
  importsGrowth: 2.83,
  surplus: 41.05,
  surplusMonths: 68, // bulan beruntun sejak Mei 2020
  nonOilExports: 269.84, // +7,66%
  nonOilSurplus: 60.75,
  oilDeficit: -19.70,
  industryExports: 227.10, // +14,47%
  capitalGoodsImports: 50.13, // +20,06%
};

// 5 komoditas ekspor nonmigas utama 2025 (US$ miliar).
export const TOP_COMMODITIES = [
  { label: 'Lemak & minyak hewani/nabati', value: 34.06 },
  { label: 'Bahan bakar mineral', value: 28.01 },
  { label: 'Besi & baja', value: 18.44 },
  { label: 'Nikel & barang daripadanya', value: 9.63 },
  { label: 'Alas kaki', value: 6.66 },
];

// 3 negara tujuan ekspor nonmigas utama 2025.
export const TOP_DESTINATIONS = [
  { name: 'Tiongkok', value: 64.82, share: 24.02 },
  { name: 'Amerika Serikat', value: 30.96, share: 11.47 },
  { name: 'India', value: 18.32, share: 6.79 },
];

// Perdagangan terbaru Jan–Sep 2026 (BPS via Investor.id, konferensi pers 2 Nov 2026).
// Angka Oktober 2026 TIDAK dipakai — sumber sekunder saling bertentangan.
export const TRADE_2026 = {
  period: 'Jan–Sep 2026',
  exports: 221.23, // +5,58% y-on-y
  exportsGrowth: 5.58,
  imports: 210.63, // +19,67% y-on-y
  importsGrowth: 19.67,
  surplus: 10.61,
  nonOilSurplus: 34.21,
  oilDeficit: -23.60,
  surplusMonths: 77, // bulan beruntun sejak Mei 2020 (per Nov 2026)
};

// Wisatawan mancanegara (BPS, BRS pariwisata).
export const TOURISM = {
  wisman2024: 13.89, // juta kunjungan
  wisman2025: 15.39, // juta kunjungan, +10,80%
  wisman2025Growth: 10.80,
  wismanJanSep2026: 12.01, // juta kunjungan (BPS via Investor.id, Nov 2026)
};
export const TOP_ORIGINS = [
  { name: 'Tiongkok', value: 86.99, share: 41.60 },
  { name: 'Jepang', value: 14.42, share: 6.90 },
  { name: 'Amerika Serikat', value: 9.84, share: 4.70 },
];
