/* the planner is part of the app now: this worker only clears the old planner cache */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try {
      const ks = await caches.keys();
      await Promise.all(ks.filter((k) => k.indexOf('planner-') === 0).map((k) => caches.delete(k)));
    } catch (err) {}
    await self.clients.claim();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach((c) => { try { c.navigate(c.url); } catch (err) {} });
  })());
});
self.addEventListener('fetch', () => {});
