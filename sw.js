// Guarda los archivos del juego para que abra sin señal. Responde desde la caché y la actualiza en segundo plano.
const VERSION = 'cumple-v12';
const ARCHIVOS = ['./', 'style.css', 'app.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  const clave = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(VERSION).then(async c => {
    const guardada = await c.match(clave, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok && !r.redirected) c.put(clave, r.clone()); return r; }).catch(() => guardada);
    return guardada || red;
  }));
});
