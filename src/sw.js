/* 星灯屿的离线缓存：首次打开后，即使断网也可以继续在星屿上生活。 */
const CACHE_VERSION = 'starlight-isle-v4.0.0';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const urls = new Set(CORE);
    try {
      const res = await fetch('./index.html', { cache: 'no-cache' });
      if (res.ok) {
        const html = await res.text();
        for (const match of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)) {
          if (!match[1].startsWith('./icons/') && !match[1].endsWith('.webmanifest')) urls.add(match[1]);
        }
      }
    } catch (err) { /* 预缓存失败时，首次访问仍会运行期缓存 */ }
    await Promise.allSettled([...urls].map((u) => cache.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.status === 200 && fresh.type === 'basic') {
        cache.put(req, fresh.clone());
      }
      return fresh;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
