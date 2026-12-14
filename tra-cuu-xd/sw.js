/* PVA Tra cứu Xây dựng — service worker: dùng được khi không có mạng. */
const CACHE = 'tracuuxd-2026.12.14.15';
const FILES = ['./', 'index.html', 'styles.css?v=2026.12.14.15', 'js/loi.js?v=2026.12.14.15', 'js/app.js?v=2026.12.14.15', 'js/noiluc.js?v=2026.12.14.15', 'js/trang_noiluc.js?v=2026.12.14.15', 'js/san.js?v=2026.12.14.15', 'js/trang_san.js?v=2026.12.14.15', 'js/taitrong.js?v=2026.12.14.15', 'js/dam_bt.js?v=2026.12.14.15', 'js/trang_tinhdam.js?v=2026.12.14.15', 'js/neo.js?v=2026.12.14.15', 'js/thep.js?v=2026.12.14.15',
  'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin) {           // phông Google: lưu lại khi đã tải được; nguồn khác (bộ đếm lượt truy cập…) đi thẳng mạng
    if (!/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const c = res.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return res;
    }).catch(() => r)));
    return;
  }
  // trang chính: ưu tiên mạng để luôn nhận bản mới, mất mạng thì dùng bản đã lưu
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put('./', c)); return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
