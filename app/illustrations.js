// illustrations.js — ilustrasi 3D gaya ISOMETRIK dari SVG buatan tangan (tanpa gambar raster).
// Semua elemen memakai palet ANGKA KITA v3 TERAKOTA saja: krem #FBF3E7, bata #A63A22 /
// #B4442C, bata gelap #7A2E1C / #5E2213, pasir #F0E2CE, emas #D9A441 (dekoratif saja).
// Isometri di sini = proyeksi "kabinet": sisi atas bergeser (d, -d/2) dari sisi depan.

import { esc } from './charts.js';

const BRICK = '#A63A22';      // bata — sisi depan / garis utama
const BRICK_MID = '#B4442C';  // bata tengah — label teks grafik (kontras ≥4,5:1)
const BRICK_DEEP = '#7A2E1C'; // bata gelap — sisi samping / header
const GOLD = '#D9A441';       // emas — sisi atas & titik dekoratif (bukan teks kecil)
const GOLD_SOFT = '#F3D9A8';  // emas muda — teks terang di atas bata gelap
const SAND = '#F0E2CE';
const SAND_BG = '#F7EBD8';
const INK = '#2E211A';
const MUTED = '#6E5F52';

// ---- primitif isometrik ----
// Batang vertikal 3D: sisi depan (x, yBase-h, w, h), sisi atas, sisi kanan.
function isoBarV(x, yBase, w, h, d, cFront, cTop, cSide) {
  const top = yBase - h;
  return `<polygon points="${x},${top} ${x + w},${top} ${x + w + d},${top - d / 2} ${x + d},${top - d / 2}" fill="${cTop}"/>`
    + `<polygon points="${x + w},${top} ${x + w + d},${top - d / 2} ${x + w + d},${yBase - d / 2} ${x + w},${yBase}" fill="${cSide}"/>`
    + `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${cFront}"/>`;
}
// Batang horizontal 3D: sisi depan (x, y, w, h), sisi atas, sisi ujung kanan.
function isoBarH(x, y, w, h, d, cFront, cTop, cSide) {
  return `<polygon points="${x},${y} ${x + w},${y} ${x + w + d},${y - d / 2} ${x + d},${y - d / 2}" fill="${cTop}"/>`
    + `<polygon points="${x + w},${y} ${x + w + d},${y - d / 2} ${x + w + d},${y + h - d / 2} ${x + w},${y + h}" fill="${cSide}"/>`
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cFront}"/>`;
}

// ---- grafik batang vertikal 3D (pengganti barChart di Ekonomi) ----
// Geometri sama dengan barChart v3 (slot, lebar, label), hanya batangnya isometrik.
export function barChart3D({ items, format, height = 260 }) {
  const W = 1000;
  const H = height;
  const padL = 20;
  const padR = 20;
  const padT = 34;
  const padB = 34;
  const d = 16; // kedalaman isometrik
  const maxV = Math.max(...items.map((x) => x.value));
  const max = maxV * 1.12;
  const slot = (W - padL - padR) / items.length;
  const bw = Math.min(72, slot * 0.55);
  const Y = (v) => padT + ((max - v) / max) * (H - padT - padB);
  let bars = '';
  items.forEach((it, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const y = Y(it.value);
    const h = H - padB - y;
    const isMax = it.value === maxV;
    bars += isoBarV(x, H - padB, bw, h, d,
      isMax ? GOLD : BRICK, isMax ? GOLD_SOFT : GOLD, isMax ? BRICK_MID : BRICK_DEEP)
      + `<text x="${(x + bw / 2 + d / 2).toFixed(1)}" y="${(y - d / 2 - 8).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="${isMax ? BRICK_MID : BRICK}">${esc(format(it.value))}</text>`
      + `<text x="${(x + bw / 2 + d / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="13" fill="${MUTED}">${esc(it.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang 3D">${bars}</svg>`;
}

// ---- grafik batang horizontal 3D (pengganti hbarChart di Ekonomi & Perdagangan) ----
export function hbarChart3D({ items, format, height = 260 }) {
  const W = 1000;
  const H = height;
  const padL = 250;
  const padR = 90;
  const padT = 8;
  const padB = 8;
  const d = 12;
  const maxV = Math.max(...items.map((x) => x.value));
  const max = maxV * 1.08;
  const slot = (H - padT - padB) / items.length;
  const bh = Math.min(34, slot * 0.58);
  let rows = '';
  items.forEach((it, i) => {
    const y = padT + slot * i + (slot - bh) / 2;
    const w = (it.value / max) * (W - padL - padR);
    const isMax = it.value === maxV;
    rows += `<text x="${padL - 10}" y="${(y + bh / 2 + 5).toFixed(1)}" text-anchor="end" font-size="14" fill="${INK}">${esc(it.label)}</text>`
      + isoBarH(padL, y, w, bh, d,
        isMax ? GOLD : BRICK, isMax ? GOLD_SOFT : GOLD, isMax ? BRICK_MID : BRICK_DEEP)
      + `<text x="${(padL + w + d + 8).toFixed(1)}" y="${(y + bh / 2 + 5).toFixed(1)}" font-size="14" font-weight="700" fill="${isMax ? BRICK_MID : BRICK}">${esc(format(it.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang horizontal 3D">${rows}</svg>`;
}

// ---- ilustrasi hero: kepulauan Indonesia isometrik ----
// Lima pulau besar sebagai platform isometrik, masing-masing membawa batang 3D
// jumlah penduduk (proyeksi BPS 2025, total 284,44 jt). Tinggi batang memakai
// skala akar kuadrat agar pulau kecil tetap terlihat — angka di atas batang adalah
// jumlah sebenarnya (dijelaskan di caption di bawah ilustrasi).
const ISLANDS = [
  { name: 'Sumatera', pop: 62.26, label: '62,26 jt' },
  { name: 'Jawa', pop: 158.08, label: '158,08 jt' },
  { name: 'Kalimantan', pop: 17.95, label: '17,95 jt' },
  { name: 'Sulawesi', pop: 21.04, label: '21,04 jt' },
  { name: 'Papua', pop: 5.82, label: '5,82 jt' },
];

function isoPlatform(cx, cy, rx, ry, thick) {
  // Platform pulau: permukaan berlian + dua sisi samping.
  return `<polygon points="${cx - rx},${cy} ${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry}" fill="${SAND}"/>`
    + `<polygon points="${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + thick} ${cx - rx},${cy + thick}" fill="#EADCC4"/>`
    + `<polygon points="${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + thick} ${cx},${cy + ry + thick}" fill="#DCC9A8"/>`;
}
function isoTree(x, y, s) {
  // Pinus dua tingkat agar terbaca sebagai pohon, bukan segitiga polos.
  return `<polygon points="${x},${y - 16 * s} ${x - 5 * s},${y - 7 * s} ${x + 5 * s},${y - 7 * s}" fill="${BRICK_MID}"/>`
    + `<polygon points="${x},${y - 9 * s} ${x - 6.5 * s},${y} ${x + 6.5 * s},${y}" fill="${BRICK}"/>`
    + `<rect x="${x - 1}" y="${y}" width="2" height="${4 * s}" fill="${BRICK_DEEP}" />`;
}
function isoHouse(x, y, s) {
  return `<polygon points="${x},${y - 14 * s} ${x + 8 * s},${y - 9 * s} ${x + 8 * s},${y} ${x},${y}" fill="${BRICK}"/>`
    + `<polygon points="${x},${y - 14 * s} ${x + 8 * s},${y - 9 * s} ${x + 12 * s},${y - 12 * s} ${x + 4 * s},${y - 17 * s}" fill="${GOLD}"/>`;
}

export function islandScene() {
  const W = 460;
  const H = 220;
  const baseY = 170; // garis dasar batang di atas platform
  const maxH = 95;   // tinggi batang Jawa
  const centers = [50, 140, 232, 324, 412];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ilustrasi kepulauan Indonesia: lima pulau besar dengan batang jumlah penduduk">`
    + `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="${SAND_BG}"/>`
    + `<circle cx="428" cy="30" r="11" fill="${GOLD}"/>`
    + `<g fill="#FFFCF7"><ellipse cx="62" cy="26" rx="16" ry="7"/><ellipse cx="76" cy="22" rx="12" ry="6"/><ellipse cx="48" cy="30" rx="10" ry="5"/>`
    + `<ellipse cx="330" cy="20" rx="14" ry="6"/><ellipse cx="342" cy="16" rx="10" ry="5"/></g>`;
  ISLANDS.forEach((isl, i) => {
    const cx = centers[i];
    const h = Math.round(Math.sqrt(isl.pop / 158.08) * maxH);
    const isMax = isl.name === 'Jawa';
    // Bayangan lembut di bawah platform.
    s += `<ellipse cx="${cx}" cy="196" rx="42" ry="5" fill="rgba(122,46,28,0.08)"/>`;
    s += isoPlatform(cx, 168, 40, 13, 10);
    // Dekorasi kecil di tepi platform (tidak menabrak batang tengah): rumah Jawa
    // digeser ke ujung kanan platform supaya tidak tertutup sisi kanan batang.
    if (isl.name === 'Sumatera') s += isoTree(cx - 28, 164, 1);
    if (isl.name === 'Jawa') { s += isoTree(cx - 29, 163, 0.9); s += isoHouse(cx + 27, 166, 0.9); }
    if (isl.name === 'Sulawesi') s += isoTree(cx - 28, 164, 0.9);
    // Batang 3D jumlah penduduk.
    s += isoBarV(cx - 15, baseY, 30, h, 12,
      isMax ? GOLD : BRICK, isMax ? GOLD_SOFT : GOLD, isMax ? BRICK_MID : BRICK_DEEP);
    s += `<text x="${cx + 6}" y="${baseY - h - 14}" text-anchor="middle" font-size="13" font-weight="700" fill="${BRICK}">${isl.label}</text>`;
    s += `<text x="${cx}" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${isl.name}</text>`;
  });
  return s + `</svg>`;
}

// ---- ikon isometrik kecil (24×24) untuk kartu KPI ----
const ICONS = {
  person: `<circle cx="12" cy="7" r="4" fill="${GOLD}"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6z" fill="${BRICK}"/>`,
  coins: `<ellipse cx="12" cy="17" rx="8" ry="3" fill="${BRICK_DEEP}"/><ellipse cx="12" cy="13" rx="8" ry="3" fill="${BRICK}"/><ellipse cx="12" cy="9" rx="8" ry="3" fill="${GOLD}"/>`,
  ship: `<path d="M3 14h18l-3 6H6z" fill="${BRICK_DEEP}"/><path d="M12 4v10" stroke="${BRICK}" stroke-width="2"/><path d="M12 4l7 10H12z" fill="${GOLD}"/>`,
  cap: `<polygon points="12,4 22,9 12,14 2,9" fill="${BRICK}"/><path d="M7 12v5c0 1.5 10 1.5 10 0v-5" fill="${BRICK_DEEP}"/><path d="M22 9v5" stroke="${GOLD}" stroke-width="1.5"/><circle cx="22" cy="15" r="1.5" fill="${GOLD}"/>`,
  book: `<path d="M12 7C9 4.5 5 4.5 3 6v12c2-1.5 6-1.5 9 1 3-2.5 7-2.5 9-1V6c-2-1.5-6-1.5-9 1z" fill="${BRICK}"/><path d="M12 7v12" stroke="${GOLD_SOFT}" stroke-width="1.5"/>`,
  globe: `<circle cx="12" cy="12" r="8" fill="none" stroke="${BRICK}" stroke-width="2"/><ellipse cx="12" cy="12" rx="3.5" ry="8" fill="none" stroke="${BRICK}" stroke-width="1.5"/><path d="M4 12h16" stroke="${BRICK}" stroke-width="1.5"/>`,
  briefcase: `<rect x="4" y="9" width="16" height="9" rx="2" fill="${BRICK}"/><path d="M9 9V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V9" fill="none" stroke="${BRICK_DEEP}" stroke-width="2"/><path d="M12 9v9" stroke="${GOLD_SOFT}" stroke-width="1.5"/>`,
  house: `<polygon points="12,3 21,11 3,11" fill="${BRICK_DEEP}"/><rect x="6" y="11" width="12" height="8" fill="${BRICK}"/><rect x="10.5" y="14" width="3" height="5" fill="${GOLD_SOFT}"/>`,
  pin: `<path d="M12 2a6.5 6.5 0 0 1 6.5 6.5C18.5 13 12 21 12 21S5.5 13 5.5 8.5A6.5 6.5 0 0 1 12 2z" fill="${BRICK}"/><circle cx="12" cy="8.5" r="2.5" fill="${GOLD_SOFT}"/>`,
  chart: `<rect x="4" y="13" width="4" height="7" fill="${BRICK_DEEP}"/><rect x="10" y="9" width="4" height="11" fill="${BRICK}"/><rect x="16" y="5" width="4" height="15" fill="${GOLD}"/>`,
};

export function kpiIconFor(label) {
  const l = String(label).toLowerCase();
  let key = 'chart';
  if (l.includes('jawa')) key = 'pin';
  else if (l.includes('penduduk')) key = 'person';
  else if (l.includes('ipm')) key = 'cap';
  else if (l.includes('melek')) key = 'book';
  else if (l.includes('internet')) key = 'globe';
  else if (l.includes('pengangguran')) key = 'briefcase';
  else if (l.includes('kemiskinan')) key = 'house';
  else if (l.includes('ekspor') || l.includes('impor') || l.includes('surplus')) key = 'ship';
  else if (l.includes('umur harapan')) key = 'person';
  else if (l.includes('pdb') || l.includes('pertumbuhan') || l.includes('inflasi') || l.includes('gini')) key = 'coins';
  return `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">${ICONS[key]}</svg>`;
}

// ---- penanda seksi: kubus isometrik kecil (pengganti ▍ di judul h2) ----
export const RULE_CUBE = `<svg class="rule-ico" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">`
  + `<polygon points="8,1 15,5 8,9 1,5" fill="${GOLD}"/>`
  + `<polygon points="1,5 8,9 8,15 1,11" fill="${BRICK}"/>`
  + `<polygon points="15,5 8,9 8,15 15,11" fill="${BRICK_DEEP}"/></svg>`;
