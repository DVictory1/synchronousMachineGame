console.log("file loaded");

self.addEventListener("install", event => {
    console.log("install");
});

self.addEventListener("fetch", event => {
    console.log("fetch");
    event.respondWith(
        caches.open("gameFiles").then(async cache => {
            const cached = await cache.match(event.request);
            if (cached) return cached;

            const response = await fetch(event.request);
            await cache.put(event.request, response.clone());

            return response;
        })
    );
});