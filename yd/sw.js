// YD Technologies – keeps the app shell ready; data always comes live from the back office.
const C = 'yd-v912';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon-192.png', 'icon-512.png', 'yd-logo.png', 'home.js', 'edu.js', 'edu/chars.js', 'oly.js', 'coding.js', 'studio.js', 'level3d.js', 'access.js', 'guess.js', 'cvoice.js', 'free10.js', 'ask2.js', 'moral.js', 'emoji-new.woff2', 'awake.js', 'brush.js', 'ftimer.js', 'goal.js', 'make.js', 'hub.js', 'find.js', 'report.js', 'print.js', 'voices.bin']))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;           // back-office calls go straight to the network
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || (u.pathname.endsWith('.js') ? caches.match(e.request, { ignoreSearch: true }) : r)))); // offline: 'guess.js?v=…' also finds the stored 'guess.js'
});
