/* sw.js — cache dos arquivos do app pra funcionar 100% offline.
   Chamadas às APIs de IA (Anthropic/OpenAI/Gemini) nunca passam pelo cache. */

const CACHE_NAME = 'shelf-service-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './db.js',
  './i18n.js',
  './ai.js',
  './export.js',
  './manifest.json',
  './assets/vendor/jspdf.min.js',
  './assets/vendor/jszip.min.js',
  './assets/fonts/oswald-500.woff2',
  './assets/fonts/oswald-600.woff2',
  './assets/fonts/oswald-700.woff2',
  './assets/fonts/plexsans-400.woff2',
  './assets/fonts/plexsans-500.woff2',
  './assets/fonts/plexsans-600.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
];

const API_HOSTS = ['api.anthropic.com', 'api.openai.com', 'generativelanguage.googleapis.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.all(ASSETS.map(async (url) => {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (!res.ok) throw new Error('Falha ao cachear ' + url);
      await cache.put(url, res);
    }))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Nunca intercepta chamadas às APIs de IA — sempre direto na rede.
  if (API_HOSTS.includes(url.hostname)) return;

  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
    })
  );
});
