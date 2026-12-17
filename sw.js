const C='trelog-v1.0.1';
const assets=['./','index.html','app.js?v=1.0.1','cloud.js?v=1.0.1','manifest.json','icon.svg','bench.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('trelog-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match('index.html'))));return;}e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
