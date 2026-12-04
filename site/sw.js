/* İngilizceKurslari.com service worker. VERSION is stamped by build.js on every build. */
var VERSION = "__VERSION__";
var SHELL = "ik-shell-" + VERSION, PAGES = "ik-pages-" + VERSION, STATIC = "ik-static-" + VERSION, EXT = "ik-ext-v1";
var PRECACHE = __PRECACHE__;
var OFFLINE = "/cevrimdisi/";
var PAGE_LIMIT = 80;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(SHELL).then(function (c) { return c.addAll(PRECACHE); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("ik-") === 0 && [SHELL, PAGES, STATIC, EXT].indexOf(k) < 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.navigationPreload ? self.registration.navigationPreload.enable() : null; }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) { if (e.data === "skip") self.skipWaiting(); });

function trim(name, max) {
  return caches.open(name).then(function (c) { return c.keys().then(function (k) { if (k.length > max) return c.delete(k[0]).then(function () { return trim(name, max); }); }); });
}
function swr(req, name) {
  return caches.open(name).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }).catch(function () { return hit; });
      return hit || net;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // pages: network first, cached copy when offline, then the offline page
  if (req.mode === "navigate") {
    e.respondWith((async function () {
      try {
        var res = (await e.preloadResponse) || (await fetch(req));
        if (res && res.ok && url.origin === location.origin) {
          var c = await caches.open(PAGES); c.put(req, res.clone()); trim(PAGES, PAGE_LIMIT);
        }
        return res;
      } catch (err) {
        return (await caches.match(req, { ignoreSearch: true })) || (await caches.match(OFFLINE));
      }
    })());
    return;
  }

  if (url.origin === location.origin) {
    if (url.pathname.indexOf("/assets/") === 0 || url.pathname.indexOf("/data/") === 0 || url.pathname === "/manifest.webmanifest") e.respondWith(swr(req, STATIC));
    return;
  }
  // fonts and the map library are safe to keep; map tiles and photos stay on the network
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com" || url.hostname === "cdnjs.cloudflare.com") e.respondWith(swr(req, EXT));
});
