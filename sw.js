const V = 'gd-3ce552c330', FILES = ["./","app.js","art/bagel.svg","art/bowl.svg","art/burger.svg","art/drink.svg","art/house-nyc.svg","art/house-pv.svg","art/house.svg","art/jax.svg","art/jerk.svg","art/m-bed.svg","art/m-clothes.svg","art/m-dishes.svg","art/m-dust.svg","art/m-mirror.svg","art/m-pizza.svg","art/m-socks.svg","art/m-spill.svg","art/m-trash.svg","art/m-tub.svg","art/map.svg","art/nyc.svg","art/pasta.svg","art/pizza.svg","art/plate.svg","art/salad.svg","art/smoothie.svg","art/soup.svg","art/steak.svg","art/tacos.svg","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.json","notch.woff2","text.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gd-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(q => { if (q.ok) { const c = q.clone(); caches.open(V).then(k => k.put(e.request, c)); } return q; }).catch(() => e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
