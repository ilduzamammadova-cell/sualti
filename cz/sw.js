// Offline support for the private Czech B1 app. build-phone.mjs fills in BUILD and AUDIO.
const V = '20261204211147';
const CORE = ['./', 'index.html', 'sound.js', 'numbers.js', 'vault.bin', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const AUDIO = ["model2024.bin","pec-vz.bin","pec-v1.bin","pec-v2.bin","cce-vz.bin","cce-v1.bin","cce-v2.bin"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open('core-' + V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('core-') && k !== 'core-' + V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The page asks for the big (encrypted) audio files once it is unlocked; they are fetched one by one
// so a flaky connection never blocks the core install. Progress goes back to the page.
self.addEventListener('message', e => { if (e.data === 'cache-audio') e.waitUntil(cacheAudio(e.source)); });
async function cacheAudio(client) {
  const c = await caches.open('audio');
  const keep = new Set(AUDIO.map(a => new URL(a, self.registration.scope).href));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  let done = 0;
  for (const a of AUDIO) {
    if (!(await c.match(a))) { try { const r = await fetch(a); if (r.ok) await c.put(a, r); } catch (x) { /* offline: try next time */ } }
    if (await c.match(a)) done++;
    if (client) client.postMessage({ audio: done, total: AUDIO.length });
  }
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    if (u.pathname.endsWith('.bin') && !u.pathname.endsWith('/vault.bin')) {
      // audio: cache first
      e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        if (res.ok) { const cl = res.clone(); caches.open('audio').then(c => c.put(e.request, cl)); }
        return res;
      })));
      return;
    }
    // app files: network first so updates arrive, cache when offline
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const cl = res.clone(); caches.open('core-' + V).then(c => c.put(e.request, cl)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
    return;
  }
  // fonts and word photos from other sites: cache first
  e.respondWith(caches.open('ext').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok || res.type === 'opaque') c.put(e.request, res.clone());
    return res;
  }))));
});
