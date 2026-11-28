// Con señal, siempre trae la versión nueva (espera hasta 4 s); sin señal, abre la guardada.
const VERSION = 'cumple-v17';
const ARCHIVOS = ['./', 'style.css', 'app.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  const clave = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(VERSION).then(async c => {
    const red = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && !r.redirected) c.put(clave, r.clone()); return r; });
    const espera = new Promise(res => setTimeout(res, 4000));
    try {
      const r = await Promise.race([red, espera]);
      if (r) return r;
    } catch (err) { /* sin señal: sigue con la copia guardada */ }
    return (await c.match(clave, { ignoreSearch: true })) || red;
  }));
});
