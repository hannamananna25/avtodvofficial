const CACHE_NAME = 'avtodv-v4';
const ASSETS = ['./', './index.html', './manifest.json', './logo.png', './icon-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('docs.google.com') || e.request.url.includes('wsrv.nl') || e.request.url.includes('autoimg.cn')) {
    return; 
  }
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
