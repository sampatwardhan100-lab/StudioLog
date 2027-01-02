/* StudioLog service worker — app shell offline cache.
   Bump VERSION whenever you upload a new index.html so phones pick it up. */
const VERSION = 'studiolog-lab-v0.3';
// The live app (/StudioLog/) and the test version (/StudioLog/beta/) each keep their own cache
const SCOPE = new URL(self.registration.scope).pathname;
const IS_BETA = SCOPE.endsWith('/beta/') || SCOPE.endsWith('/lab/'); // a sub-version (test or lab)
const CACHE = `${VERSION}@${SCOPE}`;
const mine = (url) => url.origin !== self.location.origin || (url.pathname.startsWith(SCOPE) && (IS_BETA || !/\/(beta|lab)\//.test(url.pathname)));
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
  './js/qr.js',
  './js/i18n.js',
  './js/i18n-more.js',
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
  'securetoken.googleapis.com', 'www.googleapis.com', 'firebaseinstallations.googleapis.com', 'sheets.googleapis.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && (k.endsWith('@' + SCOPE) || !k.includes('@'))).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (BYPASS_HOSTS.includes(url.hostname) || !mine(url)) return;

  // Page loads: network first (fresh build), fall back to cached shell offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => { if (res.ok && (url.pathname === SCOPE || url.pathname === SCOPE + 'index.html')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); } return res; })
        .catch(() => caches.open(CACHE).then((c) => c.match('./index.html').then((r) => r || c.match('./'))))
    );
    return;
  }

  // Same-origin assets: cache first
  if (url.origin === self.location.origin) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(req)).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  // CDN code: stale-while-revalidate
  if (RUNTIME_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
