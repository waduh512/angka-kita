// charts.js — grafik SVG buatan tangan dari data sendiri (tanpa library).
// Semua grafik memakai palet ANGKA KITA v3 TERAKOTA, tanpa gambar raster.
// Emas (#D9A441) hanya untuk bidang/titik dekoratif; semua teks grafik memakai bata
// (#A63A22 / #B4442C) yang kontrasnya ≥4,5:1 di atas putih/krem (dicek 26 Nov 2026).
// Sejak revisi v4, grafik BATANG (vertikal & horizontal) hidup di illustrations.js
// sebagai batang isometrik 3D (barChart3D / hbarChart3D); di sini tersisa lineChart
// (garis tren, area fill), tileMap, dan helper format.

export const GREEN = '#A63A22';   // bata — garis & batang (nama dipertahankan agar pemakaian tak berubah)
export const AMBER = '#B4442C';   // bata tengah — label teks grafik (kontras 5,52 di atas putih)
export const GOLD = '#D9A441';    // emas — hanya titik akhir & batang terbesar (bukan teks)
export const SOFT = '#F0E2CE';
export const GRID = '#EADCC4';
export const MUTED = '#6E5F52';

// Format angka gaya Indonesia: ribuan pakai titik, desimal pakai koma.
export function fmtInt(n) {
  return Math.round(n).toLocaleString('id-ID');
}
export function fmtDec(n, digits = 1) {
  return Number(n).toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
export function fmtJuta(n) {
  // n dalam jiwa -> "284,67 jt"
  return fmtDec(n / 1e6, 2) + ' jt';
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Line chart: points = [{ x: '2010', y: 237.64 }], formatY = (v) => string.
// area = isi area di bawah garis (gradien bata); shadeLast = n -> arsir lembut
// n titik terakhir (mis. 2020–2025) dengan tint emas.
let __gradSeq = 0;
export function lineChart({ points, formatY, height = 260, color = GREEN, yTicks = 4, area = false, shadeLast = 0 }) {
  const W = 1000;
  const H = height;
  const padL = 64;
  const padR = 70;
  const padT = 18;
  const padB = 34;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.12;
  max += span * 0.12;
  const X = (i) => padL + (i * (W - padL - padR)) / Math.max(points.length - 1, 1);
  const Y = (v) => padT + ((max - v) / (max - min)) * (H - padT - padB);
  const base = H - padB;
  let grid = '';
  for (let t = 0; t <= yTicks; t++) {
    const v = min + ((max - min) * t) / yTicks;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="13" fill="${MUTED}">${esc(formatY(v))}</text>`;
  }
  let shade = '';
  if (shadeLast > 0 && shadeLast < points.length) {
    const x0 = X(points.length - 1 - shadeLast);
    shade = `<rect x="${x0.toFixed(1)}" y="${padT}" width="${(W - padR - x0).toFixed(1)}" height="${(base - padT).toFixed(1)}" fill="rgba(217,164,65,0.10)"/>`
      + `<text class="shade-label" x="${((x0 + W - padR) / 2).toFixed(1)}" y="${padT + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="${AMBER}">2020–2025</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  let areaEl = '';
  if (area) {
    const gid = `ag${++__gradSeq}`;
    areaEl = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">`
      + `<stop offset="0" stop-color="${color}" stop-opacity="0.22"/>`
      + `<stop offset="1" stop-color="${color}" stop-opacity="0.02"/></linearGradient></defs>`
      + `<path d="${line} L${X(points.length - 1).toFixed(1)},${base} L${X(0).toFixed(1)},${base} Z" fill="url(#${gid})"/>`;
  }
  const dots = points.map((p, i) => {
    const last = i === points.length - 1;
    return last
      ? `<circle cx="${X(i)}" cy="${Y(p.y)}" r="7" fill="${GOLD}" stroke="#fff" stroke-width="2"/>`
      : `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4.5" fill="${color}"/>`;
  }).join('');
  const last = points[points.length - 1];
  const first = points[0];
  // Label titik pertama di kiri titik, sejajar titik (Y+4): sudah terbukti di v2 tidak
  // bertabrakan — percobaan menaikkan label 12px justru menabrak tick sumbu-y, dibatalkan.
  const labels = `<text x="${(X(0) - 10).toFixed(1)}" y="${(Y(first.y) + 4).toFixed(1)}" text-anchor="end" font-size="14" font-weight="700" fill="${color}">${esc(formatY(first.y))}</text>`
    + `<text x="${X(points.length - 1)}" y="${Y(last.y) - 12}" text-anchor="middle" font-size="15" font-weight="700" fill="${AMBER}">${esc(formatY(last.y))}</text>`;
  // Bila titik banyak, tampilkan label sumbu-x secukupnya (awal, akhir, tiap 3)
  // supaya tidak berdesakan — terutama saat grafik mengecil di layar HP.
  const xlabels = points.map((p, i) => {
    const show = points.length <= 8 || i === 0 || i === points.length - 1 || i % 3 === 0;
    if (!show) return '';
    return `<text x="${X(i)}" y="${H - 10}" text-anchor="middle" font-size="13" fill="${MUTED}">${esc(p.x)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis">${grid}${shade}${areaEl}`
    + `<path d="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels + xlabels + `</svg>`;
}

// Skala warna ubin: t 0..1 dari pasir sangat muda ke merah bata gelap.
// Ambang teks 0,62: di bawahnya teks cokelat tua, di atasnya teks krem — titik temu
// kontras terbaik kedua pilihan (~3,9:1, label ubin 11px tebal; skala kontinu tidak
// bisa 4,5:1 di zona tengah, dicatat di BUILD_NOTES).
export function tileColor(t) {
  const a = [243, 230, 210]; // #F3E6D2
  const b = [143, 47, 29];   // #8F2F1D
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}
export function tileTextColor(t) {
  return t > 0.62 ? '#FBF3E7' : '#2E211A';
}

// Peta ubin: provinces = [{ code, name, short, r, c, values: { penduduk, ipm, kemiskinan, tpt } }],
// indicator = kunci values yang dipakai. Mengembalikan HTML string grid ubin.
export function tileMap({ provinces, indicator, format, selectedCode }) {
  const vals = provinces.map((p) => p.values[indicator]).filter((v) => v != null);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const tiles = provinces.map((p) => {
    const v = p.values[indicator];
    const t = v == null || max === min ? 0.12 : (v - min) / (max - min);
    const bg = v == null ? '#EFE4D3' : tileColor(0.12 + 0.88 * t);
    const fg = v == null ? '#6E5F52' : tileTextColor(0.12 + 0.88 * t);
    const sel = p.code === selectedCode ? ' aria-pressed="true"' : ' aria-pressed="false"';
    const val = v == null ? '—' : format(v);
    return `<button type="button" class="tile" data-prov="${esc(p.code)}" style="background:${bg};color:${fg};grid-row:${p.r};grid-column:${p.c}"${sel} title="${esc(p.name)}: ${esc(val)}"><span class="t-name">${esc(p.short)}</span><span class="t-val">${esc(val)}</span></button>`;
  }).join('');
  return `<div class="tilemap-scroll"><div class="tilemap" style="display:grid;grid-template-columns:repeat(9,minmax(0,1fr));grid-auto-rows:62px;gap:5px;min-width:680px">${tiles}</div></div>`;
}
