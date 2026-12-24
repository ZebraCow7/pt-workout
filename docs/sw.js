/* Offline support for the PT app. Bump VERSION when files change. */
const VERSION = 'pt-2026-12-23a';
const ASSETS = ["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","img/ax-3way-lunge-reach.jpg","img/ax-9090-hip.jpg","img/ax-9090.jpg","img/ax-alpine-climbers.jpg","img/ax-ankle-breakers.jpg","img/ax-can-openers.jpg","img/ax-dead-shoulder-circles.jpg","img/ax-hamstring-pulses.jpg","img/ax-hamstring-reaches.jpg","img/ax-immovable-squat.jpg","img/ax-inchworms.jpg","img/ax-lunge-opens.jpg","img/ax-pretzel.jpg","img/ax-prone-ab.jpg","img/ax-rc-wand.jpg","img/ax-reverse-table-twist.jpg","img/ax-rolling-crucifix.jpg","img/ax-rolling-ys.jpg","img/ax-rollover-vsits.jpg","img/ax-tspine-bridge.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'pt-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('/index.html'))) {
    /* The page: try the network first so updates arrive, fall back to the saved copy offline. */
    e.respondWith(Promise.race([
      fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put('index.html', cp)); } return r; }),
      new Promise((_, rej) => setTimeout(rej, 4000))
    ]).catch(() => caches.match('index.html', { ignoreSearch: true }).then(r => r || caches.match('./'))));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return res; })));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('pt-fonts').then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
