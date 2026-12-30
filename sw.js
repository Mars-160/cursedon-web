// Fragmentos del Grimorio · Service worker: la página abre rápido y sigue funcionando sin conexión.
// Al cambiar código, CSS o imágenes, sube VERSION para que los jugadores reciban la versión nueva.
// El código va en js/app.js (node tools/build.mjs); los archivos sueltos de js/app/ se piden solo con ?dev=1.
// Los datos (data/*.json) siempre se piden primero a la red: los cambios del panel de admin se ven al volver a abrir.
// En Cloudflare Pages /index.html redirige a / y /admin.html a /admin: por eso la portada se guarda como «./».
const VERSION = 'grimorio-1.8.2';
const SHELL = [
 "./",
 "css/app.css",
 "js/boot.js",
 "js/app.js",
 "js/lib/stack-labels.js",
 "assets/icons.svg",
 "assets/fonts/alegreya.woff2",
 "assets/fonts/alegreya-italic.woff2",
 "assets/fonts/grenze-gotisch.woff2",
 "favicon.svg",
 "favicon.ico",
 "icons/favicon-192.png",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "img/build.webp",
 "img/calendario.webp",
 "img/clanes.webp",
 "img/drops.webp",
 "img/forja.webp",
 "img/grimorio.webp",
 "img/guia.webp",
 "img/hero.webp",
 "img/mapa-mundo.webp",
 "img/mapa.webp",
 "img/mercado.webp",
 "img/mobs.webp",
 "img/objetos.webp",
 "img/parche.webp",
 "img/pociones.webp",
 "img/progresion.webp",
 "img/ruta.webp",
 "img/tier.webp"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const networkFirst = async req => {
  const cache = await caches.open(VERSION);
  try { const res = await fetch(req); if (res.ok) cache.put(req, res.clone()); return res; }
  catch (e) { const hit = await cache.match(req, { ignoreSearch: true }); if (hit) return hit; throw e; }
};
const staleWhileRevalidate = async req => {
  const cache = await caches.open(VERSION), hit = await cache.match(req);
  const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.includes('/data/') || /\/admin(\.html)?$/.test(url.pathname) || url.pathname.includes('/js/admin/') || url.pathname.includes('/auth/')) { e.respondWith(networkFirst(req)); return; }
    if (req.mode === 'navigate') { e.respondWith(networkFirst(req).catch(() => caches.match('./'))); return; }
    e.respondWith(staleWhileRevalidate(req));
  }
});
