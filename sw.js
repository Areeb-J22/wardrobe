// Keeps a copy of the Wardrobe app on the phone so it opens with no signal.
// Your photos are not handled here; they live in the app's own storage.
const CACHE = 'wardrobe-app-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request('./', {cache: 'reload'}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match('./');
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put('./', r.clone()); return r; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  }));
});
