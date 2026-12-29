// Fragmentos del Grimorio · Service worker de despedida para mars-160.github.io/cursedon-web.
// Reemplaza al de la página vieja: borra su copia guardada, se da de baja y recarga las pestañas abiertas,
// que entonces abren la página de redirección y llegan a https://grimorix.org/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
