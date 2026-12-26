// 버전: 1.0.0 · 제작자: 김동규 (kukule12@gmail.com) · © 2026 김동규. All rights reserved.
const C = 'gagyebu-1.0.0';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gagyebu-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const put = x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r.mode === 'navigate' ? './' : r, y))); } return x; };
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(put).catch(() => caches.match('./')));
  else e.respondWith(caches.match(r).then(m => m || fetch(r).then(put)));
});
