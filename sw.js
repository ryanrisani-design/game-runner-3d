// DUNIA ERROR: no offline cache. Always use the latest files from GitHub Pages.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({type:"window", includeUncontrolled:true});
    clients.forEach((client) => client.navigate(client.url));
  })());
});

self.addEventListener("fetch", (event) => {
  // No interception: let the browser fetch directly from the network.
});
