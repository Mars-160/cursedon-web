// Cursedon · Service worker: la página abre rápido y sigue funcionando sin conexión.
// Al cambiar código, CSS o imágenes, sube VERSION para que los jugadores reciban la versión nueva.
// Los datos (data/*.json) siempre se piden primero a la red: los cambios del panel de admin se ven al volver a abrir.
const VERSION = 'cursedon-1.3.0';
const SHELL = [
 "./",
 "index.html",
 "css/app.css",
 "js/boot.js",
 "js/lib/stack-labels.js",
 "assets/icons.svg",
 "favicon.svg",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "js/app/01-utilidades.js",
 "js/app/02-datos-del-juego.js",
 "js/app/03-render.js",
 "js/app/10-inicio.js",
 "js/app/11-grimorio.js",
 "js/app/12-farmeo.js",
 "js/app/13-experiencia.js",
 "js/app/14-mapa.js",
 "js/app/15-objetos.js",
 "js/app/16-forja.js",
 "js/app/17-mercado.js",
 "js/app/18-build.js",
 "js/app/19-clanes.js",
 "js/app/20-rankings.js",
 "js/app/21-calendario.js",
 "js/app/22-ver-mas.js",
 "js/app/23-ficha.js",
 "js/app/24-buscador.js",
 "js/app/25-navegacion.js",
 "js/app/26-parche.js",
 "js/app/27-tooltip.js",
 "js/app/28-procesion.js",
  "js/app/29-pociones.js",
 "js/app/99-arranque.js",
 "js/auth/discord.js",
 "img/build.webp",
 "img/calendario.webp",
 "img/clanes.webp",
 "img/drops.webp",
  "img/pociones.webp",
 "img/forja.webp",
 "img/grimorio.webp",
 "img/hero.webp",
 "img/mercado.webp",
 "img/mobs.webp",
 "img/objetos.webp",
 "img/parche.webp",
 "img/progresion.webp",
 "img/ruta.webp"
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
    if (url.pathname.includes('/data/') || url.pathname.endsWith('admin.html') || url.pathname.includes('/js/admin/') || url.pathname.includes('/auth/')) { e.respondWith(networkFirst(req)); return; }
    if (req.mode === 'navigate') { e.respondWith(networkFirst(req).catch(() => caches.match('index.html'))); return; }
    e.respondWith(staleWhileRevalidate(req));
  } else if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(staleWhileRevalidate(req));
  }
});
