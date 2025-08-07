// sw.js

self.addEventListener('install', (event) => {
  console.log('Service Worker installed!');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activated!');
});

self.addEventListener('fetch', (event) => {
  // This just lets the service worker handle network requests
  console.log('Fetching:', event.request.url);
});
