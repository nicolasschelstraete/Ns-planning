// Minimale service worker: nodig zodat Chrome de app kan installeren. Bewaart niets.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',()=>{});
