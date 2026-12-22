// Offline support: the whole app is kept on the device; the page is refreshed whenever there is signal.
// Change V whenever any file listed here (other than the page) changes, so devices fetch the new copy.
const V = 'scrabble-app-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'tailwind.css', 'icons.css',
  'inter.woff2', 'fa-solid-900.woff2', 'fa-regular-400.woff2', 'uk.txt', 'us.txt'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(V)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting())));

// Only clear this app's old caches: other apps on the same github.io address have their own
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(x => x.startsWith('scrabble-') && x !== V).map(x => caches.delete(x))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(V), old = await c.match('./');
      const net = fetch(q.url, { cache: 'no-cache' }).then(async r => {
        if (!r.ok) throw new Error(r.status);
        await c.put('./', r.clone());
        return r;
      });
      if (!old) return net;
      // Slow or no signal: fall back to the saved page
      return Promise.race([net.catch(() => old), new Promise(k => setTimeout(() => k(old), 2500))]);
    })());
    return;
  }
  e.respondWith(caches.open(V).then(c => c.match(q)).then(r => r || fetch(q)));
});
