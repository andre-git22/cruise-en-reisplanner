const CACHE_NAME = 'cst-planner-v1.0.0';
const ASSETS = [
  './',
  './cruise-stedentrip-planner-macbook-v1.0.0.html',
  './cruise-stedentrip-planner-iphone-v1.0.0.html',
  './manifest.json'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./cruise-stedentrip-planner-iphone-v1.0.0.html'))));
});
