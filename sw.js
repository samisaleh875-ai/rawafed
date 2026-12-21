/* روافد — service worker بسيط: تخزين الصفحات الأساسية عشان التطبيق يفتح بسرعة وأوفلاين */
var CACHE = 'rawafed-v18';
var SHELL = ['/', '/assets/styles.css', '/assets/site-tools.js?v=13', '/counter.js?v=3', '/assets/app.js?v=inbox-20261216', '/sami-a11y.js?v=2.2','/icon-192.png', '/icon-512.png', '/manifest.webmanifest'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (/\/hit$/.test(u.pathname)) return;
  e.respondWith(
    fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); });
      return res;
    }).catch(function(){ return caches.match(req).then(function(r){ return r || caches.match('/'); }); })
  );
});
