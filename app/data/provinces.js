// provinces.js — 38 provinsi Indonesia (data lengkap, terverifikasi).
// Sumber per kolom (lihat DATA_NOTES.md + hidden_files/data-research/PROVINCES.md):
// - Penduduk: BPS, Proyeksi Penduduk 2020–2050, pertengahan 2025 (Tabel 3.1.1 Statistik
//   Indonesia 2025). Total 284.438.800 jiwa. Angka dibulatkan ke ribuan seperti tabel BPS.
// - IPM: BPS, BRS 5 Nov 2026 — IPM 2026 (nasional 76,59). Tabel per provinsi dari daftar BPS
//   sebagaimana dikutip media; 3 provinsi terverifikasi langsung di bps.go.id daerah
//   (Bengkulu 76,41; Lampung 74,74; Riau 76,91).
// - Kemiskinan: BPS Susenas Maret 2025, BRS 25 Jul 2025 (nasional 8,47%).
// - TPT: BPS Sakernas Agustus 2025, BRS 5 Nov 2025 (nasional 4,85%).
// values: { penduduk (jiwa), ipm (2026), kemiskinan (%, Mar 2025), tpt (%, Agu 2025) }.
// r/c = posisi ubin di peta ubin (grid 9 kolom, susunan kira-kira geografis barat→timur).

export const PROVINCES = [
  { code: 'aceh', name: 'Aceh', short: 'Aceh', r: 1, c: 1, values: { penduduk: 5626000, ipm: 76.87, kemiskinan: 12.33, tpt: 5.64 } },
  { code: 'sumut', name: 'Sumatera Utara', short: 'Sumut', r: 1, c: 2, values: { penduduk: 15785800, ipm: 77.05, kemiskinan: 7.36, tpt: 5.32 } },
  { code: 'sumbar', name: 'Sumatera Barat', short: 'Sumbar', r: 1, c: 3, values: { penduduk: 5914300, ipm: 77.97, kemiskinan: 5.35, tpt: 5.62 } },
  { code: 'riau', name: 'Riau', short: 'Riau', r: 1, c: 4, values: { penduduk: 6811200, ipm: 76.91, kemiskinan: 6.16, tpt: 4.16 } },
  { code: 'kepri', name: 'Kepulauan Riau', short: 'Kepri', r: 1, c: 5, values: { penduduk: 2213500, ipm: 81.12, kemiskinan: 4.44, tpt: 6.45 } },
  { code: 'jambi', name: 'Jambi', short: 'Jambi', r: 1, c: 6, values: { penduduk: 3768500, ipm: 75.87, kemiskinan: 7.19, tpt: 4.26 } },
  { code: 'sumsel', name: 'Sumatera Selatan', short: 'Sumsel', r: 1, c: 7, values: { penduduk: 8928500, ipm: 75.28, kemiskinan: 10.15, tpt: 3.69 } },
  { code: 'babel', name: 'Kepulauan Bangka Belitung', short: 'Babel', r: 1, c: 8, values: { penduduk: 1550800, ipm: 76.00, kemiskinan: 5.00, tpt: 4.45 } },
  { code: 'bengkulu', name: 'Bengkulu', short: 'Bengkulu', r: 1, c: 9, values: { penduduk: 2138000, ipm: 76.41, kemiskinan: 12.08, tpt: 3.41 } },
  { code: 'lampung', name: 'Lampung', short: 'Lampung', r: 2, c: 1, values: { penduduk: 9522900, ipm: 74.74, kemiskinan: 10.00, tpt: 4.21 } },
  { code: 'banten', name: 'Banten', short: 'Banten', r: 2, c: 2, values: { penduduk: 12537400, ipm: 77.95, kemiskinan: 5.63, tpt: 6.69 } },
  { code: 'dki', name: 'DKI Jakarta', short: 'DKI', r: 2, c: 3, values: { penduduk: 10678000, ipm: 85.88, kemiskinan: 4.28, tpt: 6.05 } },
  { code: 'jabar', name: 'Jawa Barat', short: 'Jabar', r: 2, c: 4, values: { penduduk: 50759000, ipm: 76.62, kemiskinan: 7.02, tpt: 6.77 } },
  { code: 'jateng', name: 'Jawa Tengah', short: 'Jateng', r: 2, c: 5, values: { penduduk: 38233900, ipm: 75.31, kemiskinan: 9.48, tpt: 4.66 } },
  { code: 'diy', name: 'DI Yogyakarta', short: 'DIY', r: 2, c: 6, values: { penduduk: 3781500, ipm: 83.43, kemiskinan: 10.23, tpt: 3.46 } },
  { code: 'jatim', name: 'Jawa Timur', short: 'Jatim', r: 2, c: 7, values: { penduduk: 42089300, ipm: 76.84, kemiskinan: 9.50, tpt: 3.88 } },
  { code: 'bali', name: 'Bali', short: 'Bali', r: 2, c: 8, values: { penduduk: 4461300, ipm: 80.03, kemiskinan: 3.72, tpt: 1.49 } },
  { code: 'ntb', name: 'Nusa Tenggara Barat', short: 'NTB', r: 2, c: 9, values: { penduduk: 5731100, ipm: 74.73, kemiskinan: 11.78, tpt: 3.06 } },
  { code: 'ntt', name: 'Nusa Tenggara Timur', short: 'NTT', r: 3, c: 1, values: { penduduk: 5742600, ipm: 70.54, kemiskinan: 18.60, tpt: 3.31 } },
  { code: 'kalbar', name: 'Kalimantan Barat', short: 'Kalbar', r: 3, c: 2, values: { penduduk: 5766000, ipm: 72.95, kemiskinan: 6.16, tpt: 4.82 } },
  { code: 'kalteng', name: 'Kalimantan Tengah', short: 'Kalteng', r: 3, c: 3, values: { penduduk: 2845000, ipm: 75.45, kemiskinan: 5.19, tpt: 3.97 } },
  { code: 'kalsel', name: 'Kalimantan Selatan', short: 'Kalsel', r: 3, c: 4, values: { penduduk: 4323300, ipm: 76.79, kemiskinan: 3.84, tpt: 4.16 } },
  { code: 'kaltim', name: 'Kalimantan Timur', short: 'Kaltim', r: 3, c: 5, values: { penduduk: 4267600, ipm: 80.09, kemiskinan: 5.17, tpt: 5.18 } },
  { code: 'kaltara', name: 'Kalimantan Utara', short: 'Kaltara', r: 3, c: 6, values: { penduduk: 749400, ipm: 74.81, kemiskinan: 5.54, tpt: 3.85 } },
  { code: 'sulut', name: 'Sulawesi Utara', short: 'Sulut', r: 3, c: 7, values: { penduduk: 2721400, ipm: 76.99, kemiskinan: 6.71, tpt: 5.99 } },
  { code: 'gorontalo', name: 'Gorontalo', short: 'Gorontalo', r: 3, c: 8, values: { penduduk: 1242200, ipm: 73.47, kemiskinan: 13.24, tpt: 3.42 } },
  { code: 'sulteng', name: 'Sulawesi Tengah', short: 'Sulteng', r: 3, c: 9, values: { penduduk: 3156100, ipm: 73.69, kemiskinan: 10.92, tpt: 2.92 } },
  { code: 'sulbar', name: 'Sulawesi Barat', short: 'Sulbar', r: 4, c: 1, values: { penduduk: 1525300, ipm: 71.96, kemiskinan: 10.41, tpt: 2.86 } },
  { code: 'sulsel', name: 'Sulawesi Selatan', short: 'Sulsel', r: 4, c: 2, values: { penduduk: 9563100, ipm: 76.66, kemiskinan: 7.60, tpt: 4.21 } },
  { code: 'sultra', name: 'Sulawesi Tenggara', short: 'Sultra', r: 4, c: 3, values: { penduduk: 2836700, ipm: 75.19, kemiskinan: 10.54, tpt: 3.31 } },
  { code: 'malut', name: 'Maluku Utara', short: 'Malut', r: 4, c: 4, values: { penduduk: 1373800, ipm: 73.21, kemiskinan: 5.81, tpt: 4.55 } },
  { code: 'maluku', name: 'Maluku', short: 'Maluku', r: 4, c: 5, values: { penduduk: 1970600, ipm: 74.91, kemiskinan: 15.38, tpt: 6.27 } },
  { code: 'papua-barat', name: 'Papua Barat', short: 'Papua Barat', r: 4, c: 6, values: { penduduk: 587600, ipm: 69.30, kemiskinan: 20.66, tpt: 4.55 } },
  { code: 'papua', name: 'Papua', short: 'Papua', r: 4, c: 7, values: { penduduk: 1073600, ipm: 75.27, kemiskinan: 19.16, tpt: 6.96 } },
  { code: 'papua-tengah', name: 'Papua Tengah', short: 'Papua Tengah', r: 4, c: 8, values: { penduduk: 1492300, ipm: 60.95, kemiskinan: 28.90, tpt: 3.62 } },
  { code: 'papua-pegunungan', name: 'Papua Pegunungan', short: 'Papua Peg.', r: 4, c: 9, values: { penduduk: 1484900, ipm: 55.25, kemiskinan: 30.03, tpt: 1.68 } },
  { code: 'papua-selatan', name: 'Papua Selatan', short: 'Papua Sel.', r: 5, c: 1, values: { penduduk: 549700, ipm: 70.11, kemiskinan: 19.71, tpt: 4.04 } },
  { code: 'papua-barat-daya', name: 'Papua Barat Daya', short: 'Papua B. Daya', r: 5, c: 2, values: { penduduk: 636400, ipm: 71.28, kemiskinan: 17.95, tpt: 6.85 } },
];

export const PROVINCES_TOTAL_POP = 284438800;

// Label indikator peta ubin + cara memformat nilainya.
export const TILE_INDICATORS = [
  { key: 'penduduk', label: 'Penduduk', format: (v) => (v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt' },
  { key: 'ipm', label: 'IPM 2026', format: (v) => v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { key: 'kemiskinan', label: 'Kemiskinan', format: (v) => v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%' },
  { key: 'tpt', label: 'Pengangguran', format: (v) => v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%' },
];

export const TILE_SOURCES = {
  penduduk: 'BPS, Proyeksi Penduduk 2020–2050 (pertengahan 2025)',
  ipm: 'BPS, IPM 2026 (BRS 5 Nov 2026)',
  kemiskinan: 'BPS Susenas, Maret 2025',
  tpt: 'BPS Sakernas, Agustus 2025',
};
