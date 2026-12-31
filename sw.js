// Retirement worker for browsers with the old HEI Pay PWA. No offline caching or install support.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys()){if(name.startsWith('hei-pay-2027-'))await caches.delete(name)}
  await self.registration.unregister();
})()));
