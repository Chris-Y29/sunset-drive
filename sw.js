const cacheName = 'sunset-drive-endless-v6';
const assets = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']
  .map(file => new URL(file, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    assets.map(url => new Request(url,{cache:'reload'}))
  )).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(Promise.all([
  caches.delete('sunset-drive-v1'), caches.delete('sunset-drive-endless-v2'),
  caches.delete('sunset-drive-endless-v3'), caches.delete('sunset-drive-endless-v4'),
  caches.delete('sunset-drive-endless-v5'), self.clients.claim()
])));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  url.search = '';
  if (event.request.method !== 'GET' || !assets.includes(url.href)) return;
  event.respondWith(fetch(event.request).catch(async error => {
    const cached = await (await caches.open(cacheName)).match(url.href);
    if (!cached) throw error;
    return cached;
  }));
});
