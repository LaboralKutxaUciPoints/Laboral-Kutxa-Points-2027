const CACHE_NAME = "laboral-kutxa-uci-v1";
const APP_URL = "/Laboral-Kutxa-Points-2027/";

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.add(APP_URL);
        })
    );

    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

self.addEventListener("fetch", event => {
    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    const copia = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(APP_URL, copia);
                    });
                    return response;
                })
                .catch(() => caches.match(APP_URL))
        );
    }
});
