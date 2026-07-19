const CACHE_NAME = "bilingual-bible-v4-force"; // Updated version string
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css?v=1.2", // Incremented to v1.2
  "./app.js",
  "./manifest.json"
];

// Install Event - Pre-cache the basic application shell assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Pre-caching application shell");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate Event - Clean up older caches automatically
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[Service Worker] Removing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event - Dynamic caching strategy for Bible JSON network requests
self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // Intercept and dynamically cache JSON requests from the Aruljohn repositories
  if (requestUrl.href.includes("raw.githubusercontent.com/aruljohn")) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((cachedResponse) => {
          // Fetch update in background, update cache, but serve cached variant if available
          const fetchPromise = fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          }).catch(() => {
            // Offline fallback if network fails completely and not in cache
            return cachedResponse || new Response(
              JSON.stringify({ error: "Offline data unavailable" }), 
              { headers: { "Content-Type": "application/json" } }
            );
          });

          return cachedResponse || fetchPromise;
        });
      })
    );
  } else {
    // Cache-first strategy fallback for standard UI app shell assets
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});