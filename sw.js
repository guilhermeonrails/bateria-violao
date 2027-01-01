// Guarda a página para abrir sem internet. Os sons são guardados pelo index.html.
const CACHE = 'bateria-pagina-v1';
const ARQUIVOS = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('bateria-pagina-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Internet primeiro, para pegar versões novas. Sem resposta em 3 s, usa a cópia guardada.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/sons/')) return;
  const chave = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const rede = fetch(e.request).then(r => {
      if (r.ok) e.waitUntil(cache.put(chave, r.clone()));
      return r;
    });
    rede.catch(() => {});
    const guardado = await cache.match(chave, { ignoreSearch: true });
    if (!guardado) return rede;
    const espera = new Promise(ok => setTimeout(() => ok(guardado), 3000));
    return Promise.race([rede.catch(() => guardado), espera]);
  })());
});
