/* where-did-i-put-it — keeps a copy of the app's own files so it opens with no internet.
 *
 * This worker only downloads this app's files from the address the app was
 * opened at. It never sends anything a person typed: rooms and searches live
 * in the page's localStorage, which a service worker cannot even read. */
'use strict';

var VERSION = '0.1.0';
var CACHE = 'wdipi-' + VERSION;
var FILES = [
  './',
  'index.html',
  'css/style.css',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'js/core.js',
  'js/data/places.js',
  'js/data/categories.js',
  'js/data/keywords.js',
  'js/data/items-core.js',
  'js/data/items-family-misc.js',
  'js/data/items-kitchen-home.js',
  'js/data/items-tech-office.js',
  'js/data/items-tools-outdoor.js',
  'js/data/items-wear-care.js',
  'js/engine.js',
  'js/i18n.js',
  'js/store.js',
  'js/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys
          .filter(function (key) { return key.indexOf('wdipi-') === 0 && key !== CACHE; })
          .map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* Answer from the saved copy at once, and refresh that copy in the background. */
self.addEventListener('fetch', function (event) {
  var request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  var key = url.origin + url.pathname;                      /* ?lang=en and friends share one copy */
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(key).then(function (saved) {
        var fresh = fetch(request).then(function (response) {
          if (response && response.ok) cache.put(key, response.clone());
          return response;
        }).catch(function () { return saved; });
        return saved || fresh;
      });
    })
  );
});
