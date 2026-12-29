const CACHE_NAME = 'nyagatare-swaps-v1';
const ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  if (e.request.method === 'POST' && url.pathname.endsWith('index.html')) {
    e.respondWith((async () => {
      const formData = await e.request.formData();
      const file = formData.get('screenshot');
      const cache = await caches.open('shared-media');
      if (file) {
        await cache.put('/latest-screenshot', new Response(file));
      }
      return Response.redirect('./index.html?shared=true', 303);
    })());
    return;
  }

  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
