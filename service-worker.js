const CACHE='muscle-tracker-v12';
const ASSETS=['./','./index.html','./manifest.webmanifest',...Array.from({length:25},(_,i)=>`./ex-${i}.png`)];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const asset of ASSETS){try{await cache.add(asset);}catch(err){/* Une image absente ne bloque pas l’installation. */}}await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(response=>{if(response&&response.ok&&new URL(e.request.url).origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return response;})));});
