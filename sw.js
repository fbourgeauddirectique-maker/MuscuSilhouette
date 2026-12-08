/* Silhouette : garde l'application disponible hors connexion.
   Changer VERSION après chaque mise à jour des fichiers pour forcer le rafraîchissement. */
var VERSION = "silhouette-v1";
var CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png"
];
var FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys
          .filter(function (k) { return k.indexOf("silhouette-") === 0 && k !== VERSION; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

function store(request, response) {
  if (response && (response.ok || response.type === "opaque")) {
    var copy = response.clone();
    caches.open(VERSION).then(function (cache) { cache.put(request, copy); });
  }
  return response;
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  /* Page : réseau d'abord (pour recevoir les mises à jour), copie locale si pas de réseau
     ou si le réseau met plus de 4 secondes à répondre. */
  if (req.mode === "navigate") {
    event.respondWith(new Promise(function (resolve) {
      var done = false;
      function fallback() {
        if (done) return;
        caches.match("index.html").then(function (hit) {
          if (done) return;
          if (hit) { done = true; resolve(hit); }
        });
      }
      var timer = setTimeout(fallback, 4000);
      fetch(req).then(function (res) {
        if (res.ok) store("index.html", res);
        clearTimeout(timer);
        if (!done) { done = true; resolve(res); }
      }).catch(function () {
        clearTimeout(timer);
        caches.match("index.html").then(function (hit) {
          if (!done) { done = true; resolve(hit || Response.error()); }
        });
      });
    }));
    return;
  }

  /* Icônes, manifeste et polices : copie locale d'abord, mise à jour en arrière-plan. */
  if (url.origin === self.location.origin || FONT_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(
      caches.match(req).then(function (hit) {
        var net = fetch(req)
          .then(function (res) { return store(req, res); })
          .catch(function () { return hit || Response.error(); });
        return hit || net;
      })
    );
  }
});
