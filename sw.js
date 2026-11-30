/* StudioLog service worker — app shell offline cache.
   Bump VERSION whenever you upload a new index.html so phones pick it up. */
const VERSION = 'studiolog-v2.4.0';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png',
  './icons/mark.svg',
  './icons/mark-dark.svg',
  './brand/studiolog-horizontal-dark.svg',
  './js/invoice-engine.js',
  './fonts/SLSerif-Regular.ttf',
  './fonts/SLSerif-Bold.ttf',
  './fonts/SLSerif-Italic.ttf',
  './fonts/SLSerif-BoldItalic.ttf',
  './fonts/SLSans-Regular.ttf',
  './fonts/SLSans-Bold.ttf',
  './fonts/SLSans-Italic.ttf',
  './fonts/SLSans-BoldItalic.ttf',
  './fonts/SLCal-Regular.ttf',
  './fonts/SLCal-Bold.ttf',
  './fonts/SLCal-Italic.ttf',
  './fonts/SLCal-BoldItalic.ttf'
];
// Third-party code the app needs offline (Tailwind runtime + Firebase SDK modules)
const RUNTIME_HOSTS = ['cdn.tailwindcss.com', 'www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
// Never touch live Firebase traffic — Firestore keeps its own IndexedDB cache
const BYPASS_HOSTS = ['firestore.googleapis.com', 'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com', 'www.googleapis.com', 'firebaseinstallations.googleapis.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (BYPASS_HOSTS.includes(url.hostname)) return;

  // Page loads: network first (fresh build), fall back to cached shell offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Same-origin assets: cache first
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  // CDN code: stale-while-revalidate
  if (RUNTIME_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.open(VERSION).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
