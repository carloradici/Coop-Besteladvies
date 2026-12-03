// 2.35: app verhuisd naar de Coop Winkelapp. Deze service worker ruimt de oude op en laadt de verhuispagina.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url.split('?')[0].replace(/[^/]*$/, ''));
})()));
