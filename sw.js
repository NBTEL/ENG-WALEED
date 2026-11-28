/* Service Worker — يعمل التطبيق دون إنترنت بعد أول تحميل */
const VER = 'wk-diet-v1.1.1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/config.js', 'js/core.js', 'js/ai.js', 'js/seed.js', 'js/ui.js', 'js/charts.js', 'js/store.js', 'js/app.js', 'js/pages-home.js', 'js/pages-food.js', 'js/pages-eval.js', 'js/pages-lookup.js', 'js/pages-meals.js', 'js/pages-track.js', 'js/pages-misc.js', 'js/boot.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; /* روابط CDN (OCR) تمر مباشرة */
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(VER).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
