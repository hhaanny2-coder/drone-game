// Offline shell for the drone game. The page itself is fetched network-first so a
// new version lands the next time the app is opened with a connection; the
// hashed assets and icons are precached and served cache-first.
const CACHE = 'drone-v113';
const SHELL = ["./assets/drone-enemy-Bt10h6O5.png", "./assets/drone-own-CipVKGYT.png", "./assets/index-BnIW9LAa.css", "./assets/index-T--kGhBh.js", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./index.html", "./manifest.webmanifest"];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

    // The HTML shell goes to the network first, so an installed copy picks up a new
    // build on the next open; offline it falls back to the cached copy.
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
                    return response;
                })
                .catch(() => caches.match(request).then((hit) => hit || caches.match('./index.html'))),
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((hit) => {
            if (hit) return hit;
            return fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
                    return response;
                })
                .catch(() => caches.match('./index.html'));
        }),
    );
});
