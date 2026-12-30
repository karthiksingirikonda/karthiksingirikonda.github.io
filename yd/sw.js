// YD Technologies – keeps the app shell ready; data always comes live from the back office.
const C = 'yd-v1028';
const D = 'yd-books';                                                              // book files stay over updates: the address holds the file's fingerprint
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon-192.png', 'icon-512.png', 'yd-logo.png', 'ver.js', 'home.js', 'colour.js', 'think.js', 'edu.js', 'edu/chars.js', 'oly.js', 'coding.js', 'studio.js', 'level3d.js', 'access.js', 'guess.js', 'cvoice.js', 'free10.js', 'ask2.js', 'moral.js', 'emoji-new.woff2', 'awake.js', 'brush.js', 'req.js', 'projects.js', 'exsong.js', 'adv.js', 'ftimer.js', 'goal.js', 'make.js', 'hub.js', 'find.js', 'remember.js', 'report.js', 'print.js', 'voices.bin']))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== D).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;           // back-office calls go straight to the network
  const h = u.search.match(/^\?v=h([0-9a-f]{10})$/);
  if (h) return e.respondWith(book(e.request, u, h[1]));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || (/\.(js|json|bin)$/.test(u.pathname) ? caches.match(e.request, { ignoreSearch: true }) : r)))); // offline: 'guess.js?v=…' also finds the stored 'guess.js'
});

/* a book file: from the phone if this very file is there; else download it, check its fingerprint, keep it and drop the older one */
async function book(req, u, h) {
  let c = null; try { c = await caches.open(D); const hit = await c.match(req.url); if (hit) return hit; } catch (x) {}
  try {
    const r = await fetch(req.url, { cache: 'no-cache' }); if (!r.ok || !c) return r;
    const b = await r.clone().arrayBuffer(), d = [...new Uint8Array(await crypto.subtle.digest('SHA-1', b))].map(x => x.toString(16).padStart(2, '0')).join('');
    if (d.slice(0, 10) === h) try { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(req.url, r.clone()); } catch (x) {}
    return r;
  } catch (x) { const old = await caches.match(req.url, { ignoreSearch: true }); if (old) return old; throw x; }
}
