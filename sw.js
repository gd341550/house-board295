const V = 'gd-723cfe5eb5', FILES = ["./","app.js","bagel.svg","bowl.svg","burger.svg","drink.svg","house-nyc.svg","house-pv.svg","house.svg","icon-180.png","icon-192.png","icon-512.png","index.html","jax.svg","jerk.svg","m-bed.svg","m-clothes.svg","m-dishes.svg","m-dust.svg","m-mirror.svg","m-pizza.svg","m-socks.svg","m-spill.svg","m-trash.svg","m-tub.svg","manifest.json","map.svg","notch.woff2","nyc.svg","pasta.svg","pizza.svg","plate.svg","salad.svg","smoothie.svg","soup.svg","steak.svg","tacos.svg","text.woff2","widget.txt"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gd-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || u.pathname.endsWith('/old.html')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(q => { if (q.ok) { const c = q.clone(); caches.open(V).then(k => k.put(e.request, c)); } return q; }).catch(() => e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
