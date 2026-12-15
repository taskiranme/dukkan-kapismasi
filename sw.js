// Dükkan Kapışması: uygulama olarak yüklenebilmesi için basit servis çalışanı (önbellek yok, her zaman güncel sürüm)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
