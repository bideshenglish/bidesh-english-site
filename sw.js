/* Bidesh English service worker.
   Policy: network-first (so new lessons always appear), cache only as offline fallback.
   Bump VERSION only if you change this file. */
var VERSION = 'be-v2';
var CORE = ['/', '/index.html', '/lesson.html', '/about.html', '/privacy.html', '/terms.html', '/favicon-192.png', '/logo.png'];
var OFFLINE = '<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bidesh English</title></head><body style="font-family:sans-serif;text-align:center;padding:48px 20px;background:#E6F1EA;color:#12301f"><h2>ইন্টারনেট নেই</h2><p>নেট এলে আবার চেষ্টা করুন। আপনার অগ্রগতি ফোনে সংরক্ষিত আছে।</p><p><button onclick="location.reload()" style="font-size:18px;padding:12px 28px;border:0;border-radius:999px;background:#0F5A33;color:#fff">আবার চেষ্টা করুন</button></p></body></html>';

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) {
      return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;
  var isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: false }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') {
          /* Never answer another page with the home page. Try this exact page, then the same page without the query, then a short offline note. */
          return caches.match(url.pathname, { ignoreSearch: true }).then(function (p) {
            if (p) return p;
            var isHome = url.pathname === '/' || url.pathname === '/index.html';
            if (isHome) return caches.match('/index.html');
            return new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
          });
        }
        return Response.error();
      });
    })
  );
});
