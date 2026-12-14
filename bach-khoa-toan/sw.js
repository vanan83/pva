/* PVA Bách khoa Toán học — service worker: dùng được khi không có mạng. */
const CACHE = 'bktoan-2026.12.14.10';
const V = '?v=2026.12.14.10';
const DATA = ['so', 'ds', 'hs', 'lg', 'hp', 'dt', 'cm', 'vt', 'kg', 'ox', 'tk', 'xs', 'tt', 'bt'];
const FONTS = ['AMS-Regular', 'Caligraphic-Bold', 'Caligraphic-Regular', 'Fraktur-Bold', 'Fraktur-Regular', 'Main-Bold', 'Main-BoldItalic', 'Main-Italic', 'Main-Regular', 'Math-BoldItalic', 'Math-Italic', 'SansSerif-Bold', 'SansSerif-Italic', 'SansSerif-Regular', 'Script-Regular', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular', 'Typewriter-Regular'];
const FILES = ['./', 'index.html', 'styles.css' + V, 'katex/katex.min.css?v=0.16.47', 'katex/katex.min.js?v=0.16.47',
  'js/core.js' + V, 'js/hinh.js' + V, 'js/bang.js' + V, 'js/congcu.js' + V, 'js/app.js' + V]
  .concat(DATA.map((d) => 'js/data/' + d + '.js' + V))
  .concat(FONTS.map((f) => 'katex/fonts/KaTeX_' + f + '.woff2'))
  .concat(['manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']);
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin) { // phông Google: lưu lại khi đã tải được; nguồn khác (bộ đếm lượt truy cập…) đi thẳng mạng
    if (!/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => {
      const c = res.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)); return res;
    }).catch(() => r)));
    return;
  }
  // trang chính: ưu tiên mạng để luôn nhận bản mới, mất mạng thì dùng bản đã lưu
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((res) => { const c = res.clone(); caches.open(CACHE).then((k) => k.put('./', c)); return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
