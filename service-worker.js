const CACHE_NAME = 'patenti-estere-pwa-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  'https://placehold.co/192x192/1e40af/ffffff?text=135&font=inter',
  'https://placehold.co/512x512/1e40af/ffffff?text=135&font=inter'
];

self.addEventListener('install', event => {
  // Esegui l'installazione
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aperta');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Se la risorsa è in cache, restituiscila
        if (response) {
          return response;
        }
        // Altrimenti, esegui la richiesta di rete
        return fetch(event.request);
      }
    )
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

