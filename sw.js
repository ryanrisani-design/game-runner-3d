const CACHE_NAME = "dunia-error-3d-v7";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./Game2.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (new URL(request.url).origin !== self.location.origin) return;

  const pathname = new URL(request.url).pathname;
  const isGameHtml = pathname.endsWith("/Game2.html") || pathname.endsWith("/index.html") || pathname.endsWith("/");

  event.respondWith(
    isGameHtml
      ? fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        }).catch(() => caches.match(request))
      : caches.match(request).then((cached) => cached || fetch(request))
  );
});
