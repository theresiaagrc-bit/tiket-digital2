/* Service worker Tiket Digital
   - File tampilan: ambil dari jaringan dulu (supaya selalu versi terbaru), simpan cadangan.
   - Tanpa koneksi: pakai cadangan; halaman yang tidak ada cadangannya -> offline.html.
   - /api/... tidak pernah disimpan (data pesanan selalu langsung dari server). */
var CACHE = 'tiket-digital-v2';
var INTI = ['/', '/index.html', '/app.js', '/style.css', '/offline.html', '/manifest.webmanifest',
  '/fonts/inter-latin.woff2', '/ikon-192.png', '/ikon-512.png', '/apple-touch-icon.png', '/favicon-64.png', '/logo-tanda.png', '/ikon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(INTI); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (kunci) {
    return Promise.all(kunci.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf('/api/') === 0) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) { var salin = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, salin); }); }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (ada) {
        if (ada) return ada;
        if (req.mode === 'navigate') return caches.match('/offline.html');
        return new Response('', { status: 504 });
      });
    })
  );
});
