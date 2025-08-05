const CACHE_NAME = 'culinary-capture-cache-v1';
const APP_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching app shell');
        return cache.addAll(APP_SHELL_URLS);
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  // We only want to cache GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Use a "stale-while-revalidate" strategy.
  // This strategy will first check the cache for a response.
  // If a response is found, it will be returned.
  // Regardless of whether a response was found in the cache, the Service Worker will then make a network request
  // and update the cache with the new response.
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(event.request);
      
      const fetchedResponsePromise = fetch(event.request).then(networkResponse => {
        if (networkResponse.ok) {
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      }).catch(err => {
        console.error('Service Worker fetch failed:', err);
        // If the fetch fails (e.g., user is offline), and we have a cached response,
        // it will be used. If not, the error will propagate.
      });

      // Return the cached response if it exists, otherwise wait for the network response.
      return cachedResponse || fetchedResponsePromise;
    })
  );
});