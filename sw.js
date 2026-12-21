const CACHE = 'bari-autopilot-v35';
const CDN_CACHE = 'bari-autopilot-cdn-v2';

const BASE = (() => {
  const p = self.location.pathname;
  const idx = p.lastIndexOf('/sw.js');
  return idx >= 0 ? p.slice(0, idx + 1) : '/';
})();

const SHELL = [
  BASE,
  BASE + 'index.html',
  BASE + 'manifest.webmanifest',
  BASE + 'icons/icon-192.png',
  BASE + 'icons/icon-512.png',
  BASE + 'icons/apple-touch-icon.png',
  BASE + 'assets/polisa-uniqa-1.png',
  BASE + 'assets/polisa-uniqa-2.png',
  BASE + 'assets/polisa-uniqa-monopoli-1.jpg',
  BASE + 'assets/polisa-uniqa-monopoli-2.jpg',
  BASE + 'assets/polisa-axa-katania-1.jpg',
  BASE + 'assets/polisa-axa-katania-2.jpg',
  BASE + 'assets/ekuz-karty.png',
  BASE + 'assets/apt-bus-schedules.js',
  BASE + 'data/trips.js',
  BASE + 'data/trips/monopoli.js',
  BASE + 'data/trips/katania.js',
  BASE + 'data/trips/bari.js',
  BASE + 'data/places.js',
];

const CDN_ASSETS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.woff2',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
];

const CDN_ORIGINS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com',
  'https://cdn.jsdelivr.net',
  'https://unpkg.com'
];

function isCdnRequest(url) {
  return CDN_ORIGINS.some((origin) => url.href.startsWith(origin));
}

function isAppShellRequest(url) {
  const path = url.pathname;
  const baseNoSlash = BASE.replace(/\/$/, '');
  if (path === baseNoSlash || path === BASE + 'index.html' || path.endsWith('/sw.js')) return true;
  if (BASE === '/' && (path === '/' || path === '/index.html')) return true;
  // Dane wyjazdów zmieniają się najczęściej i muszą się odświeżać razem z index.html,
  // inaczej nowa apka dostałaby stary plan z cache.
  if (path.startsWith(BASE + 'data/')) return true;
  return false;
}

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE).then((cache) => cache.addAll(SHELL)),
      caches.open(CDN_CACHE).then((cache) =>
        Promise.allSettled(CDN_ASSETS.map((url) => cache.add(url)))
      )
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE && k !== CDN_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  if (isCdnRequest(url)) {
    event.respondWith(
      caches.open(CDN_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          const network = fetch(event.request)
            .then((response) => {
              if (response && response.status === 200) {
                cache.put(event.request, response.clone());
              }
              return response;
            })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate' || isAppShellRequest(url)) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match(BASE + 'index.html'))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
