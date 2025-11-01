const CACHE_NAME = 'budget-app-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/icon-192x192.png', 
  '/icon-512x512.png'
];

// ইনস্টলেশনের সময় সম্পদ ক্যাশ করা
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// নেটওয়ার্ক থেকে বা ক্যাশ থেকে সম্পদ ফেরত দেওয়া
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // ক্যাশে হিট হলে, ক্যাশ থেকে ফেরত দেওয়া
        if (response) {
          return response;
        }
        // ক্যাশে মিস হলে, নেটওয়ার্ক থেকে আনুন
        return fetch(event.request);
      })
  );
});

// পুরোনো ক্যাশগুলি মুছে ফেলা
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
