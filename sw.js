// Gỡ service worker của bản cũ để máy đã cài nhận bản mới
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hanh-mobile-shell-')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
