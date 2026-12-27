/* Service worker SIPANKUM v2.5.5 — HANYA aset statis.
   API GAS (script.google.com), cek status, dashboard, dan data pemohon
   TIDAK PERNAH di-cache di sini. Naikkan versi cache setiap rilis.
   Precache hanya kerangka aplikasi; vendor Lenis (js/vendor/) juga
   TIDAK di-precache — dimuat malas di halaman publik lalu masuk cache
   runtime aset statis sesudah pertama dipakai. Hero/gambar masuk cache saat pertama
   dipakai (tidak membebani pemasangan). Aset statis: cache-dulu lalu
   segarkan di latar (SWR); navigasi: jaringan-dulu, cadangan offline. */
const CACHE = 'sipankum-v2.5.5';
const ASET = ['./', './index.html', './css/app.css?v=2.5.5', './js/config.js?v=2.5.5',
  './js/tema-awal.js?v=2.5.5', './js/api.js?v=2.5.5', './js/app.js?v=2.5.5', './manifest.json',
  './favicon.svg', './assets/logo-si-pankum-simbol.svg?v=2.5.5',
  './assets/logo-si-pankum-simbol-gelap.svg?v=2.5.5',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
const EKSTENSI_STATIS = /\.(?:css|js|json|png|jpe?g|webp|svg|ico|woff2?)$/i;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASET)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Bukan GET, beda origin (termasuk script.google.com), atau API: jaringan saja.
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const salin = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', salin)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  if (!EKSTENSI_STATIS.test(url.pathname)) return; // selain aset statis: jaringan saja
  e.respondWith(caches.match(e.request).then(hit => {
    const jaringan = fetch(e.request).then(res => {
      if (res.ok) { const salin = res.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); }
      return res;
    });
    // Cache tampil seketika; versi baru masuk diam-diam untuk kunjungan berikut.
    // Aset berversi ?v= berubah tiap rilis, jadi tidak pernah basi antar-rilis.
    return hit || jaringan;
  }));
});
