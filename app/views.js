// views.js — render tiap halaman ANGKA KITA + kontrol interaktifnya.
// Semua angka dari app/data/*.js (terverifikasi, bersumber + bertahun).

import { INDICATORS, RELEASES } from './data/indicators.js';
import { POP_SERIES, CENSUS_TABLE, TOP_PROVINCES, POP_FACTS } from './data/population.js';
import { ECONOMY, GROWTH_POINTS, INFLATION_MONTHLY, INFLATION_COMPONENTS, GDP_STRUCTURE, INFLATION, LABOR } from './data/economy.js';
import { TRADE, TOP_COMMODITIES, TOP_DESTINATIONS, TOP_ORIGINS, TRADE_2026, TOURISM } from './data/trade.js';
import { HUMAN, IPM_SERIES, INTERNET_SERIES } from './data/human.js';
import { PROVINCES, PROVINCES_TOTAL_POP, TILE_INDICATORS, TILE_SOURCES } from './data/provinces.js';
import { lineChart, tileMap, fmtInt, fmtDec, esc } from './charts.js';
import { islandScene, barChart3D, hbarChart3D, kpiIconFor, RULE_CUBE } from './illustrations.js';

// ---- state kontrol (hidup selama sesi; tidak disimpan ke mana pun) ----
const state = {
  tileIndicator: 'penduduk',
  tileSelected: 'jabar',
  provSearch: '',
  provSort: { key: 'penduduk', dir: -1 },
  popRange: 'all', // 'all' 2010–2025 | 'recent' 2020–2025
};

// ---- komponen kecil ----
function kpiCard(c) {
  return `<div class="kpi"><span class="kpi-icon">${kpiIconFor(c.label)}</span><div class="kpi-label">${esc(c.label)}</div><div class="kpi-value">${esc(c.value)} <span class="unit">${esc(c.unit)}</span></div><div class="kpi-sub">${esc(c.sub)}</div><div class="src">Sumber: ${esc(c.src)}</div></div>`;
}
function meaning(text) {
  return `<p class="meaning"><b>Artinya apa?</b> ${text}</p>`;
}

// ---- peta ubin + panel detail provinsi (dipakai Beranda & halaman Provinsi) ----
function tileDetail() {
  const p = PROVINCES.find((x) => x.code === state.tileSelected) || PROVINCES[0];
  const v = p.values;
  const stat = (label, val) => `<div class="stat"><b>${val}</b><span>${label}</span></div>`;
  return `<div class="detail"><h3>${esc(p.name)}</h3>
  <div class="stats">
    ${stat('Penduduk 2025', fmtInt(v.penduduk) + ' jiwa')}
    ${stat('IPM 2026', fmtDec(v.ipm, 2))}
    ${stat('Kemiskinan Mar 2025', fmtDec(v.kemiskinan, 2) + '%')}
    ${stat('Pengangguran Agu 2025', fmtDec(v.tpt, 2) + '%')}
  </div>
  <p class="src">Sumber: BPS — penduduk proyeksi 2020–2050; IPM 2026 (BRS 5 Nov 2026); kemiskinan Susenas Mar 2025; pengangguran Sakernas Agu 2025.</p></div>`;
}

function tileSection() {
  const ind = TILE_INDICATORS.find((i) => i.key === state.tileIndicator);
  const pills = TILE_INDICATORS.map((i) =>
    `<button type="button" class="pill" data-ind="${i.key}" aria-pressed="${i.key === state.tileIndicator}">${i.label}</button>`).join('');
  return `<div class="controls" role="group" aria-label="Pilih indikator peta">${pills}</div>
  <div id="tilemap-box">${tileMap({ provinces: PROVINCES, indicator: state.tileIndicator, format: ind.format, selectedCode: state.tileSelected })}</div>
  <p class="legend"><span><span class="swatch" style="background:#F3E6D2"></span>rendah</span><span><span class="swatch" style="background:#8F2F1D"></span>tinggi</span><span id="tile-src">Sumber: ${esc(TILE_SOURCES[state.tileIndicator])}</span></p>
  <div id="tile-detail">${tileDetail()}</div>`;
}

function applyTileDim() {
  const q = state.provSearch.trim().toLowerCase();
  document.querySelectorAll('.tile').forEach((t) => {
    const p = PROVINCES.find((x) => x.code === t.dataset.prov);
    t.classList.toggle('dim', q !== '' && p && !p.name.toLowerCase().includes(q));
  });
}

function refreshTileMap() {
  const box = document.getElementById('tilemap-box');
  if (!box) return;
  const ind = TILE_INDICATORS.find((i) => i.key === state.tileIndicator);
  box.innerHTML = tileMap({ provinces: PROVINCES, indicator: state.tileIndicator, format: ind.format, selectedCode: state.tileSelected });
  document.querySelectorAll('[data-ind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ind === state.tileIndicator)));
  const srcEl = document.getElementById('tile-src');
  if (srcEl) srcEl.textContent = 'Sumber: ' + TILE_SOURCES[state.tileIndicator];
  const det = document.getElementById('tile-detail');
  if (det) det.innerHTML = tileDetail();
  applyTileDim();
}

// ---- tabel provinsi (sort + search) ----
function provRows() {
  const q = state.provSearch.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
  const { key, dir } = state.provSort;
  rows = [...rows].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name, 'id');
    return dir * (a.values[key] - b.values[key]);
  });
  if (rows.length === 0) return `<tr><td colspan="5">Tidak ada provinsi yang cocok dengan “${esc(state.provSearch)}”.</td></tr>`;
  return rows.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmtInt(p.values.penduduk)}</td><td class="num">${fmtDec(p.values.ipm, 2)}</td><td class="num">${fmtDec(p.values.kemiskinan, 2)}%</td><td class="num">${fmtDec(p.values.tpt, 2)}%</td></tr>`).join('');
}

function provTable() {
  const arrow = (key) => (state.provSort.key === key ? (state.provSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const th = (key, label, num) => `<th class="sortable${num ? ' num' : ''}"><button type="button" data-sort="${key}">${label}${arrow(key)}</button></th>`;
  return `<div class="table-wrap"><table class="data">
  <thead><tr>${th('name', 'Provinsi')}${th('penduduk', 'Penduduk 2025', true)}${th('ipm', 'IPM 2026', true)}${th('kemiskinan', 'Kemiskinan Mar 2025', true)}${th('tpt', 'TPT Agu 2025', true)}</tr></thead>
  <tbody id="prov-table-body">${provRows()}</tbody>
  <tfoot><tr><td><b>INDONESIA</b></td><td class="num"><b>${fmtInt(PROVINCES_TOTAL_POP)}</b></td><td class="num"><b>76,59</b></td><td class="num"><b>8,47%</b></td><td class="num"><b>4,85%</b></td></tr></tfoot>
  </table></div>`;
}

// ---- helper grafik penduduk (dipakai Beranda + halaman Penduduk + handler range) ----
function popChartHTML(pts, range) {
  // Di layar HP grafik 1000×230 jadi sangat pendek — tinggikan supaya terbaca.
  const tall = typeof window !== 'undefined' && window.innerWidth < 720;
  const opts = { points: pts, formatY: (v) => fmtDec(v, 0) + ' jt', height: tall ? 340 : 230, area: true };
  if (range === 'all') opts.shadeLast = 6; // arsir 2020–2025
  return lineChart(opts)
    + `<p class="src">Sumber: BPS — Sensus Penduduk 2010 &amp; 2020, SUPAS 2015, Proyeksi Penduduk 2020–2050.
  Tahun 2011–2014 tidak ditampilkan (tidak ditemukan di sumber BPS yang dicek). Seri grafik memakai
  proyeksi (2025: 284,44 jt); angka utama SUPAS 2025 adalah 284,67 jt — lihat Tentang Data.</p>`;
}

// ---- Beranda ----
function renderHome() {
  const kpis = INDICATORS.map(kpiCard).join('');
  const releases = RELEASES.map((r) => `<li><time>${esc(r.date)}</time><div><span class="r-title">${esc(r.title)}</span><br><span class="r-src">${esc(r.src)}</span></div></li>`).join('');
  return `
  <div class="hero-top">
    <div class="hero-intro">
      <h1>Indonesia dalam angka</h1>
      <p class="lede">284,67 juta penduduk, 17.380 pulau, 38 provinsi — semua angka di halaman ini
      bisa dilacak ke sumber dan tahunnya.</p>
    </div>
    <figure class="hero-illo">
      <div class="illo-title">Penduduk per pulau besar</div>
      ${islandScene()}
      <figcaption>Sumber: BPS, Proyeksi 2020–2050 (2025). Tinggi batang skala akar kuadrat —
      angka di atas batang adalah jumlah sebenarnya.</figcaption>
    </figure>
  </div>
  <div class="chart-card hero-chart">
    <div class="hero-head"><h3>Penduduk terus tumbuh</h3><span class="hero-num">284,67 jt <small>· 2025</small></span></div>
    <div class="hero-body">
      <div class="controls" role="group" aria-label="Rentang tahun">
        <button type="button" class="pill" data-range="all" aria-pressed="${state.popRange === 'all'}">2010–2025</button>
        <button type="button" class="pill" data-range="recent" aria-pressed="${state.popRange === 'recent'}">2020–2025</button>
      </div>
      <div id="pop-chart">${popChartHTML(state.popRange === 'recent' ? POP_SERIES.filter((p) => Number(p.x) >= 2020) : POP_SERIES, state.popRange)}</div>
    </div>
  </div>
  ${meaning('Setiap tahun ada hampir 3 juta penduduk baru — setara satu kota besar setiap tahun.')}
  <div class="kpi-grid">${kpis}</div>
  <div class="spotlight">
    <div class="spot"><b>77 bulan</b><span>surplus dagang berturut-turut sejak Mei 2020</span></div>
    <div class="spot"><b>76,59</b><span>IPM 2026 — kategori Tinggi, naik tiap tahun</span></div>
    <div class="spot"><b>81,72%</b><span>penduduk sudah online (APJII 2026)</span></div>
  </div>
  <p class="src">Fakta di atas: surplus dagang BPS Jan–Des 2025 (US$41,05 miliar); IPM BPS, BRS 5 Nov 2026; internet APJII, survei Mei 2026.</p>
  <div class="panel">
  <h2>${RULE_CUBE} 38 provinsi dalam satu peta</h2>
  <p class="section-note">Klik ubin untuk melihat detail provinsi. Warna makin gelap = nilai makin besar.</p>
  ${tileSection()}
  </div>
  ${meaning('Lebih dari separuh penduduk Indonesia — 55,65% — tinggal di Pulau Jawa.')}
  <h2>${RULE_CUBE} Rilis terbaru</h2>
  <ul class="releases">${releases}</ul>
  <p class="src">Sumber: Berita Resmi Statistik (BPS) dan APJII. <a href="#/tentang-data">Lihat semua sumber &amp; metodologi →</a></p>`;
}

// ---- Penduduk ----
function renderPenduduk() {
  const popPoints = state.popRange === 'recent' ? POP_SERIES.filter((p) => Number(p.x) >= 2020) : POP_SERIES;
  const censusRows = CENSUS_TABLE.map((c) => `<tr><td>${c.year}</td><td>${esc(c.source)}</td><td class="num">${c.label}</td></tr>`).join('');
  const topRows = TOP_PROVINCES.map((p) => `<tr><td>${p.rank}</td><td>${esc(p.name)}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmtDec(p.share, 2)}%</td><td class="num">${p.density == null ? '—' : fmtInt(p.density)}</td></tr>`).join('');
  return `
  <h1>Penduduk</h1>
  <p class="lede">Indonesia adalah negara ke-4 terpadat di dunia. Penduduknya tumbuh sekitar 1,08% per tahun
  — dan lebih dari separuhnya tinggal di satu pulau: Jawa.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'Jumlah penduduk', value: '284,67', unit: 'juta jiwa', sub: 'Hasil SUPAS 2025', src: 'BPS, SUPAS 2025' })}
    ${kpiCard({ label: 'Laju pertumbuhan', value: '1,08', unit: '%/tahun', sub: 'Periode 2020–2025', src: 'BPS, SUPAS 2025' })}
    ${kpiCard({ label: 'Tinggal di Jawa', value: '55,65', unit: '%', sub: 'Dari seluruh penduduk Indonesia', src: 'BPS, SUPAS 2025' })}
  </div>
  <h2>${RULE_CUBE} Tren penduduk 2010–2025</h2>
  <div class="controls" role="group" aria-label="Rentang tahun">
    <button type="button" class="pill" data-range="all" aria-pressed="${state.popRange === 'all'}">2010–2025</button>
    <button type="button" class="pill" data-range="recent" aria-pressed="${state.popRange === 'recent'}">2020–2025</button>
  </div>
  <div class="chart-card" id="pop-chart">${popChartHTML(popPoints, state.popRange)}</div>
  ${meaning('Dalam 15 tahun penduduk bertambah 47 juta jiwa — dari 237,64 juta (2010) menjadi 284,44 juta (2025, proyeksi).')}
  <h2>${RULE_CUBE} Sensus demi sensus</h2>
  <div class="table-wrap"><table class="data"><thead><tr><th>Tahun</th><th>Sumber data</th><th class="num">Penduduk</th></tr></thead>
  <tbody>${censusRows}</tbody></table></div>
  <h2>${RULE_CUBE} Lima provinsi terpadat</h2>
  <div class="table-wrap"><table class="data"><thead><tr><th>#</th><th>Provinsi</th><th class="num">Penduduk 2025</th><th class="num">Pangsa nasional</th><th class="num">Kepadatan (jiwa/km², 2024)</th></tr></thead>
  <tbody>${topRows}</tbody></table></div>
  <p class="src">Sumber: BPS, Proyeksi Penduduk 2020–2050 (pertengahan 2025); kepadatan dari BPS Proyeksi Interim.</p>
  <div class="note-box"><h3>Kenapa ada tiga angka penduduk 2025?</h3>
  <p><b>284,67 juta</b> adalah hasil SUPAS 2025 (survei aktual) — dipakai sebagai angka utama situs ini.
  <b>284,44 juta</b> adalah proyeksi BPS pertengahan 2025 — dipakai untuk grafik tren dan tabel provinsi
  agar jumlah provinsi sama dengan total nasional. <b>288,32 juta</b> adalah data registrasi administrasi
  Dukcapil Kemendagri — metode berbeda, jadi hasilnya berbeda. Detail lengkap di
  <a href="#/tentang-data">Tentang Data</a>.</p></div>`;
}

// ---- Ekonomi ----
function renderEkonomi() {
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia Rp22.139 triliun (2024) — ekonomi terbesar di Asia Tenggara.
  Pertumbuhannya stabil di sekitar 5% per tahun.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'PDB nominal', value: 'Rp22.139', unit: 'triliun', sub: 'Harga berlaku, 2024', src: 'BPS, rilis 5 Feb 2025' })}
    ${kpiCard({ label: 'PDB per kapita', value: 'Rp78,62', unit: 'juta', sub: '≈ US$4.960 per orang, 2024', src: 'BPS, 2024' })}
    ${kpiCard({ label: 'Pertumbuhan', value: '5,47', unit: '%', sub: 'y-on-y, triwulan III 2026', src: 'BPS, Nov 2026' })}
    ${kpiCard({ label: 'Inflasi', value: '3,23', unit: '%', sub: 'y-on-y, Oktober 2026', src: 'BPS, Nov 2026' })}
    ${kpiCard({ label: 'PDB triwulan III 2026', value: 'Rp6.741', unit: 'triliun', sub: 'Harga berlaku, Q3 2026', src: 'BPS, Nov 2026' })}
    ${kpiCard({ label: 'Pertumbuhan 2025', value: '5,11', unit: '%', sub: 'Setahun (c-to-c), 2025', src: 'BPS, rilis Feb 2026' })}
  </div>
  <h2>${RULE_CUBE} Pertumbuhan ekonomi per triwulan</h2>
  <div class="chart-card"><h3>PDB tumbuh y-on-y (%)</h3>
  ${barChart3D({ items: GROWTH_POINTS, format: (v) => fmtDec(v, 2) + '%' })}
  <p class="src">Sumber: BPS, BRS Pertumbuhan Ekonomi. 2024 setahun: 5,03%; 2025 setahun: 5,11% (c-to-c).</p></div>
  ${meaning('Ekonomi tumbuh sekitar 5% hampir setiap triwulan sejak awal 2024 — hanya Q1 2025 yang sempat di bawah 5% (4,87%).')}
  <h2>${RULE_CUBE} Inflasi bulanan 2025</h2>
  <div class="chart-card"><h3>Inflasi y-on-y per bulan (%)</h3>
  ${lineChart({ points: INFLATION_MONTHLY, formatY: (v) => fmtDec(v, 2) + '%', area: true })}
  <p class="src">Sumber: BPS, BRS inflasi bulanan. Februari 2025 sempat deflasi tahunan (−0,09%) karena diskon tarif listrik.
  Inflasi Oktober 2026 (terbaru): 3,23% y-on-y.</p></div>
  ${meaning('Harga-harga naik 2,92% sepanjang 2025 — masih di dalam sasaran Bank Indonesia 2,5% ± 1%.')}
  <h2>${RULE_CUBE} Dari mana PDB berasal</h2>
  <div class="chart-card"><h3>Pangsa PDB menurut lapangan usaha, triwulan III 2025 (%)</h3>
  ${hbarChart3D({ items: GDP_STRUCTURE, format: (v) => fmtDec(v, 2) + '%' })}
  <p class="src">Sumber: BPS, BRS No. 102/11/Th. XXVIII, 5 Nov 2025. Lima lapangan usaha terbesar = 65,02% PDB.</p></div>
  <h2>${RULE_CUBE} Tenaga kerja</h2>
  <div class="detail"><div class="stats">
    <div class="stat"><b>${fmtDec(LABOR.tpt, 2)}%</b><span>TPT, Agustus 2025</span></div>
    <div class="stat"><b>${fmtDec(LABOR.unemployed, 2)} jt</b><span>orang menganggur</span></div>
    <div class="stat"><b>${fmtDec(LABOR.tpak, 2)}%</b><span>TPAK (partisipasi kerja)</span></div>
    <div class="stat"><b>${fmtDec(LABOR.working, 2)} jt</b><span>orang bekerja</span></div>
    <div class="stat"><b>${fmtDec(LABOR.formalShare, 2)}%</b><span>pekerja formal</span></div>
  </div>
  <p class="src">Sumber: BPS Sakernas Agustus 2025 (BRS No. 103/11/Th. XXVIII, 5 Nov 2025). TPT tertinggi: Papua 6,96%; terendah: Bali 1,49%.</p></div>
  ${meaning('5 dari 100 angkatan kerja menganggur — tapi 6 dari 10 pekerja masih bekerja di sektor informal.')}`;
}

// ---- Perdagangan ----
function renderPerdagangan() {
  const destRows = TOP_DESTINATIONS.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">US$${fmtDec(d.value, 2)} M</td><td class="num">${fmtDec(d.share, 2)}%</td></tr>`).join('');
  const orgRows = TOP_ORIGINS.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">US$${fmtDec(d.value, 2)} M</td><td class="num">${fmtDec(d.share, 2)}%</td></tr>`).join('');
  return `
  <h1>Perdagangan</h1>
  <p class="lede">Indonesia mengekspor lebih banyak daripada mengimpor — surplus dagang sudah berjalan
  77 bulan berturut-turut sejak Mei 2020.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'Ekspor', value: 'US$282,91', unit: 'miliar', sub: '+6,15% dari 2024', src: 'BPS, 2025' })}
    ${kpiCard({ label: 'Impor', value: 'US$241,86', unit: 'miliar', sub: '+2,83% dari 2024', src: 'BPS, 2025' })}
    ${kpiCard({ label: 'Surplus', value: 'US$41,05', unit: 'miliar', sub: 'Jan–Des 2025', src: 'BPS, rilis 2 Feb 2026' })}
  </div>
  <h2>${RULE_CUBE} Lima komoditas ekspor terbesar</h2>
  <div class="chart-card"><h3>Ekspor nonmigas 2025 (US$ miliar)</h3>
  ${hbarChart3D({ items: TOP_COMMODITIES, format: (v) => fmtDec(v, 2) })}
  <p class="src">Sumber: BPS, 2025. Ekspor nonmigas total US$269,84 miliar; industri pengolahan US$227,10 miliar (+14,47%).</p></div>
  <h2>${RULE_CUBE} Ke mana barang Indonesia pergi</h2>
  <div class="table-wrap"><table class="data"><thead><tr><th>Negara tujuan</th><th class="num">Ekspor nonmigas 2025</th><th class="num">Pangsa</th></tr></thead><tbody>${destRows}</tbody></table></div>
  <p class="src">Sumber: BPS, 2025. Tiga negara ini = 42,28% ekspor nonmigas.</p>
  <h2>${RULE_CUBE} Dari mana barang masuk</h2>
  <div class="table-wrap"><table class="data"><thead><tr><th>Negara asal</th><th class="num">Impor nonmigas 2025</th><th class="num">Pangsa</th></tr></thead><tbody>${orgRows}</tbody></table></div>
  <p class="src">Sumber: BPS, 2025. Impor barang modal US$50,13 miliar (+20,06%).</p>
  <div class="note-box"><h3>Terbaru: Januari–September 2026</h3>
  <p>Ekspor US$${fmtDec(TRADE_2026.exports, 2)} miliar (+${fmtDec(TRADE_2026.exportsGrowth, 2)}%),
  impor US$${fmtDec(TRADE_2026.imports, 2)} miliar (+${fmtDec(TRADE_2026.importsGrowth, 2)}%),
  surplus US$${fmtDec(TRADE_2026.surplus, 2)} miliar. Impor tumbuh jauh lebih cepat dari ekspor, jadi surplus menyusut.
  Sumber: BPS via Investor.id, konferensi pers 2 Nov 2026. Angka Oktober 2026 tidak ditampilkan — sumber sekunder saling bertentangan.</p></div>
  <h2>${RULE_CUBE} Pariwisata: turis datang lagi</h2>
  <div class="detail"><div class="stats">
    <div class="stat"><b>${fmtDec(TOURISM.wisman2025, 2)} jt</b><span>kunjungan wisman 2025</span></div>
    <div class="stat"><b>+${fmtDec(TOURISM.wisman2025Growth, 2)}%</b><span>dari 2024 (13,89 jt)</span></div>
    <div class="stat"><b>${fmtDec(TOURISM.wismanJanSep2026, 2)} jt</b><span>Jan–Sep 2026</span></div>
  </div>
  <p class="src">Sumber: BPS, BRS pariwisata (rilis 2 Feb 2026); Jan–Sep 2026 dari BPS via Investor.id, Nov 2026.</p></div>
  ${meaning('Kunjungan turis 2025 tertinggi dalam 6 tahun — melampaui target pemerintah 14–15 juta.')}`;
}

// ---- Manusia ----
function renderManusia() {
  return `
  <h1>Manusia</h1>
  <p class="lede">IPM Indonesia 76,59 (2026) — kategori Tinggi dan naik setiap tahun sejak 2022.
  Tapi kesenjangannya besar: IPM DKI Jakarta 85,88, Papua Pegunungan 55,25.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'IPM', value: '76,59', unit: '', sub: 'Kategori Tinggi, 2026', src: 'BPS, Nov 2026' })}
    ${kpiCard({ label: 'Kemiskinan', value: '8,47', unit: '%', sub: '23,85 juta orang, Maret 2025', src: 'BPS Susenas, Jul 2025' })}
    ${kpiCard({ label: 'Melek huruf 15+', value: '97,1', unit: '%', sub: 'Laki-laki 98,2% · perempuan 96,0%', src: 'BPS, 2025' })}
    ${kpiCard({ label: 'Pengguna internet', value: '81,72', unit: '%', sub: '235,26 juta jiwa, 2026', src: 'APJII, Mei 2026' })}
    ${kpiCard({ label: 'Umur harapan hidup', value: '74,68', unit: 'tahun', sub: 'Saat lahir, 2026', src: 'BPS, Nov 2026' })}
    ${kpiCard({ label: 'Rasio gini', value: '0,375', unit: '', sub: 'Ketimpangan pendapatan, Mar 2025', src: 'BPS Susenas, Jul 2025' })}
  </div>
  <h2>${RULE_CUBE} IPM terus naik</h2>
  <div class="chart-card"><h3>Indeks Pembangunan Manusia, 2022–2026</h3>
  ${lineChart({ points: IPM_SERIES, formatY: (v) => fmtDec(v, 2), area: true })}
  <p class="src">Sumber: BPS. Komponen 2026: umur harapan hidup 74,68 tahun; harapan lama sekolah 13,34 tahun;
  rata-rata lama sekolah 9,16 tahun; pengeluaran riil Rp13,37 juta/tahun.</p></div>
  ${meaning('Setiap tahun IPM naik sekitar 0,7 poin — tapi jarak DKI Jakarta (85,88) ke Papua Pegunungan (55,25) masih 30 poin.')}
  <h2>${RULE_CUBE} Kemiskinan</h2>
  <div class="detail"><div class="stats">
    <div class="stat"><b>${fmtDec(HUMAN.poverty, 2)}%</b><span>penduduk miskin, Mar 2025</span></div>
    <div class="stat"><b>${fmtDec(HUMAN.poorPeople, 2)} jt</b><span>orang</span></div>
    <div class="stat"><b>${fmtDec(HUMAN.povertyUrban, 2)}%</b><span>perkotaan</span></div>
    <div class="stat"><b>${fmtDec(HUMAN.povertyRural, 2)}%</b><span>perdesaan</span></div>
    <div class="stat"><b>Rp${fmtInt(HUMAN.povertyLine)}</b><span>garis kemiskinan /kapita/bulan</span></div>
    <div class="stat"><b>${fmtDec(HUMAN.gini, 3)}</b><span>rasio gini</span></div>
  </div>
  <p class="src">Sumber: BPS Susenas Maret 2025 (BRS 25 Jul 2025). Kemiskinan ekstrem (US$2,15/hari): 0,85%.</p></div>
  ${meaning('1 dari 12 penduduk hidup di bawah garis kemiskinan — Rp609.160 per orang per bulan.')}
  <h2>${RULE_CUBE} Internet: 4 dari 5 penduduk sudah online</h2>
  <div class="chart-card"><h3>Penetrasi internet APJII, 2018–2026 (%)</h3>
  ${lineChart({ points: INTERNET_SERIES, formatY: (v) => fmtDec(v, 1) + '%', area: true })}
  <p class="src">Sumber: APJII, Survei Penetrasi Internet (8.700 responden, 38 provinsi, wawancara tatap muka).
  2026: 235,26 juta pengguna; penetrasi tertinggi di Jawa 85,95%; akses via smartphone 84,31%.</p></div>`;
}

// ---- Provinsi ----
function renderProvinsi() {
  return `
  <h1>Provinsi</h1>
  <p class="lede">Semua 38 provinsi — penduduk, IPM, kemiskinan, dan pengangguran. Klik header tabel untuk
  mengurutkan, ketik di kotak cari untuk memfilter, atau klik ubin di peta.</p>
  <div class="controls">
    <input id="prov-search" class="search" type="search" placeholder="Cari provinsi… (mis. jawa)" value="${esc(state.provSearch)}" aria-label="Cari provinsi">
  </div>
  <div class="panel">
  ${tileSection()}
  </div>
  <p class="src">Catatan IPM: tabel provinsi 2026 dari daftar BPS (BRS 5 Nov 2026) sebagaimana dikutip media;
  tiga provinsi terverifikasi langsung di bps.go.id daerah (Bengkulu, Lampung, Riau).</p>
  <h2>${RULE_CUBE} Tabel 38 provinsi</h2>
  <div id="prov-table-wrap">${provTable()}</div>
  <p class="src">Sumber: BPS — penduduk: Proyeksi 2020–2050 (pertengahan 2025); IPM 2026 (BRS 5 Nov 2026);
  kemiskinan: Susenas Maret 2025; pengangguran: Sakernas Agustus 2025. Total penduduk provinsi (284.438.800)
  memakai proyeksi — berbeda dengan SUPAS 2025 (284,67 juta), lihat Tentang Data.</p>`;
}

// ---- Tentang Data ----
function renderTentang() {
  return `
  <h1>Tentang Data</h1>
  <p class="lede">ANGKA KITA hanya menampilkan angka yang bisa dilacak ke sumber dan tahunnya.
  Halaman ini menjelaskan dari mana setiap angka berasal — dan di mana angka-angka itu tidak sepakat.</p>
  <h2>${RULE_CUBE} Metodologi</h2>
  <p>Angka-angka di situs ini diambil dari publikasi resmi — terutama Berita Resmi Statistik (BRS) BPS —
  dan ditampilkan bersama sumber serta tahunnya di tempat angka itu muncul. Angka terbaru selalu dipakai
  bila sudah terverifikasi di sumber resmi; bila belum, situs memakai angka tahun sebelumnya dengan tahun
  yang tertulis jelas. Situs ini statis dan offline: tidak ada angka yang dimuat dari internet saat dibuka.
  Data diperbarui 26 November 2026.</p>
  <h2>${RULE_CUBE} Sumber</h2>
  <ul class="source-list">
    <li><b>Badan Pusat Statistik (BPS)</b> — Sensus Penduduk, SUPAS, Proyeksi Penduduk 2020–2050, BRS Pertumbuhan Ekonomi, Inflasi, Kemiskinan (Susenas), Ketenagakerjaan (Sakernas), IPM, Perdagangan, Pariwisata. bps.go.id</li>
    <li><b>Badan Informasi Geospasial (BIG)</b> — jumlah pulau 17.380 (2024, basis data SIPULAU); luas daratan 1.890.180 km² (2025).</li>
    <li><b>Kementerian Dalam Negeri</b> — jumlah provinsi (38), kabupaten/kota (416 + 98), kecamatan/desa.</li>
    <li><b>APJII</b> — Survei Penetrasi Internet dan Perilaku Penggunaan Internet 2026 (rilis 19 Mei 2026). survei.apjii.or.id</li>
    <li><b>Bank Indonesia</b> — sasaran inflasi 2,5% ± 1%; rincian komponen inflasi.</li>
  </ul>
  <h2>${RULE_CUBE} Catatan kejujuran — angka yang tidak sepakat</h2>
  <ol class="flags">
    <li><b>Penduduk 2025 ada tiga versi:</b> SUPAS 2025 (survei aktual) 284,67 juta; proyeksi BPS pertengahan 2025 284,44 juta; registrasi administrasi Dukcapil 288,32 juta. Situs ini memakai SUPAS sebagai angka utama dan proyeksi untuk tabel provinsi (agar jumlah provinsi = total nasional).</li>
    <li><b>Jumlah pulau:</b> 17.380 (BIG 2024, resmi) vs 17.508 (CIA World Factbook, lama) vs 16.056 (dibakukan &amp; diserahkan ke PBB 2018). Dipakai: 17.380.</li>
    <li><b>Luas daratan:</b> 1.890.180 km² (BIG/Kemendagri 2025) vs 1.892.555 km² (Destatis 2023) vs 1.916.906 km² (angka BPS lama yang masih beredar). Dipakai: 1.890.180 km².</li>
    <li><b>PDB per kapita (US$):</b> BPS US$4.960,3 vs IMF/Destatis US$4.958 vs World Bank US$4.925. Dipakai: BPS.</li>
    <li><b>Kemiskinan:</b> angka resmi BPS 8,47% — satu media menulis "8,74%", itu salah ketik.</li>
    <li><b>Internet:</b> 229,43 juta pengguna berpasangan dengan penetrasi 80,66% (2025); angka 79,5% adalah penetrasi 2024, jangan dipasangkan dengan pengguna 2025.</li>
    <li><b>Melek huruf:</b> definisi BPS = penduduk 15+ yang bisa membaca-menulis huruf Latin. Angka 99,8% yang beredar adalah Kota Surabaya, bukan nasional.</li>
    <li><b>TPT provinsi bukan nasional:</b> mis. Sulawesi Tengah 2,92% adalah angka provinsi itu saja; nasional 4,85%.</li>
    <li><b>IPM provinsi 2026:</b> tabel dari daftar BPS (BRS 5 Nov 2026) sebagaimana dikutip media; tiga provinsi terverifikasi langsung di situs BPS daerah (Bengkulu, Lampung, Riau).</li>
    <li><b>Perdagangan Oktober 2026 tidak ditampilkan:</b> sumber sekunder saling bertentangan (surplus US$2,8 / 3,23 / 3,82 miliar). Situs memakai Jan–Sep 2026 yang konsisten antar sumber.</li>
    <li><b>Penduduk 2011–2014 tidak ditampilkan di grafik tren:</b> tidak ditemukan di sumber BPS yang dicek — grafik hanya memakai titik terverifikasi.</li>
  </ol>
  <h2>${RULE_CUBE} Cara mengutip</h2>
  <p>ANGKA KITA — Statistik Indonesia, diakses 26 November 2026. Untuk tiap angka, cantumkan sumber dan tahun
  yang tertulis di bawah angka tersebut (mis. "BPS, SUPAS 2025").</p>`;
}

// ---- router ----
const VIEWS = {
  '': renderHome,
  'penduduk': renderPenduduk,
  'ekonomi': renderEkonomi,
  'perdagangan': renderPerdagangan,
  'manusia': renderManusia,
  'provinsi': renderProvinsi,
  'tentang-data': renderTentang,
};

export function renderView(route) {
  return (VIEWS[route] || VIEWS[''])();
}

// Satu delegated listener untuk semua kontrol (dipasang sekali, bertahan antar render).
let bound = false;
export function bindView(appEl) {
  if (bound) return;
  bound = true;
  appEl.addEventListener('click', (ev) => {
    const indBtn = ev.target.closest('[data-ind]');
    if (indBtn) {
      state.tileIndicator = indBtn.dataset.ind;
      refreshTileMap();
      return;
    }
    const tile = ev.target.closest('[data-prov]');
    if (tile) {
      state.tileSelected = tile.dataset.prov;
      refreshTileMap();
      return;
    }
    const rangeBtn = ev.target.closest('[data-range]');
    if (rangeBtn) {
      state.popRange = rangeBtn.dataset.range;
      const chart = document.getElementById('pop-chart');
      if (chart) {
        const pts = state.popRange === 'recent' ? POP_SERIES.filter((p) => Number(p.x) >= 2020) : POP_SERIES;
        chart.innerHTML = popChartHTML(pts, state.popRange);
      }
      document.querySelectorAll('[data-range]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.range === state.popRange)));
      return;
    }
    const sortBtn = ev.target.closest('[data-sort]');
    if (sortBtn) {
      const key = sortBtn.dataset.sort;
      if (state.provSort.key === key) state.provSort.dir *= -1;
      else state.provSort = { key, dir: key === 'name' ? 1 : -1 };
      const wrap = document.getElementById('prov-table-wrap');
      if (wrap) wrap.innerHTML = provTable();
      return;
    }
  });
  appEl.addEventListener('input', (ev) => {
    if (ev.target.id === 'prov-search') {
      state.provSearch = ev.target.value;
      const body = document.getElementById('prov-table-body');
      if (body) body.innerHTML = provRows();
      applyTileDim();
    }
  });
}
