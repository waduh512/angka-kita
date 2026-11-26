// main.js — router hash + mount view untuk ANGKA KITA.
// Rute: #/ (Beranda), #/penduduk, #/ekonomi, #/perdagangan, #/manusia, #/provinsi, #/tentang-data.
// window.__shotReady = false saat render berjalan, true setelah tampil (untuk screenshot).

import { bindView, renderView } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

const TITLES = {
  '': 'ANGKA KITA — Statistik Indonesia',
  'penduduk': 'Penduduk | ANGKA KITA',
  'ekonomi': 'Ekonomi | ANGKA KITA',
  'perdagangan': 'Perdagangan | ANGKA KITA',
  'manusia': 'Manusia | ANGKA KITA',
  'provinsi': 'Provinsi | ANGKA KITA',
  'tentang-data': 'Tentang Data | ANGKA KITA',
};

function route() {
  return location.hash.replace(/^#\/?/, '').split('?')[0];
}

function render() {
  window.__shotReady = false;
  const r = route();
  const known = Object.prototype.hasOwnProperty.call(TITLES, r);
  const key = known ? r : '';
  try {
    if (!known) {
      // Rute tak dikenal: beri tahu pengunjung, jangan diam-diam menampilkan Beranda.
      document.title = 'Halaman tidak ditemukan | ANGKA KITA';
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
      app.innerHTML = '<h1>Halaman tidak ditemukan</h1>'
        + '<p class="lede">Alamat yang dibuka bukan salah satu dari tujuh halaman situs ini.</p>'
        + '<p><a href="#/">← Kembali ke Beranda</a></p>';
    } else {
      document.title = TITLES[key];
      navLinks.forEach((a) => {
        if (a.dataset.route === key) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      app.innerHTML = renderView(key);
      bindView(app, key);
    }
  } catch (err) {
    // Jangan biarkan halaman kosong bila sebuah view gagal render.
    document.title = 'ANGKA KITA — Statistik Indonesia';
    app.innerHTML = '<h1>Maaf, halaman gagal dimuat</h1>'
      + '<p class="lede">Terjadi kesalahan saat menampilkan halaman ini. Coba muat ulang, atau kembali ke Beranda.</p>'
      + '<p><a href="#/">← Kembali ke Beranda</a></p>';
    console.error(err);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
