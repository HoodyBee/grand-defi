const V = 'grand-defi-v2';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'index.html', 'questions.js', 'manifest.json', 'icon.svg']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
