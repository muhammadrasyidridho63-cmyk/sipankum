/* Service worker SIPANKUM v1.8.3 — HANYA aset statis.
   API GAS (script.google.com), cek status, dashboard, dan data pemohon
   TIDAK PERNAH di-cache di sini. Naikkan versi cache setiap rilis. */
const CACHE = 'sipankum-v1.8.3';
const ASET = ['./', './index.html', './css/app.css?v=1.8.3', './js/config.js?v=1.8.3',
  './js/api.js?v=1.8.3', './js/app.js?v=1.8.3', './manifest.json',
  './assets/hero-posbakum.webp?v=1.8.3', './assets/hero-posbakum-mobile.webp?v=1.8.3',
  './icons/icon-192.png', './icons/icon-512.png'];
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
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const salin = res.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); }
    return res;
  })));
});
