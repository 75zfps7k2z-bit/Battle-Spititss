// Arena degli Spiriti — versione 24.5
const CACHE = 'arena-24.5', FILES = ["./", "index.html", "manifest.webmanifest", "css/style.css?v=24.5", "js/engine.js?v=24.5", "js/cards.js?v=24.5", "js/art.js?v=24.5", "js/story.js?v=24.5", "js/app.js?v=24.5", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('arena-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url);
  // caratteri di Google: dalla cache se ci sono, altrimenti dalla rete (e si salvano)
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open('arena-fonts').then(c => c.match(r).then(m => m || fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => m))));
    return;
  }
  if (url.origin !== location.origin) return;
  // pagina: prima la cache (si apre subito anche offline); i file nuovi arrivano con la nuova versione del service worker
  e.respondWith(caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(m => m || fetch(r).then(res => { if (res.ok) caches.open(CACHE).then(c => c.put(r, res.clone())); return res; }).catch(() => caches.match('index.html'))));
});
