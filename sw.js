// Offline support: network first, cached copy when offline.
const CACHE = 'a1-trainer-v6';
const FILES = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'js/data/vocab.js', 'js/data/hoeren.js', 'js/data/lesen.js', 'js/data/grammatik.js', 'js/data/schreiben.js', 'js/data/sprechen.js', 'js/data/a12.js', 'js/data/a2.js', 'js/data/uebungen.js', 'js/data/a2plus.js', 'js/data/lessons.js', 'js/data/redemittel.js', 'js/data/b1.js', 'js/data/b1lessons.js',
  'js/i18n.js', 'js/util.js', 'js/bank.js', 'js/speech.js', 'js/app.js',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
