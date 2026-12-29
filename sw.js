// Keeps the app opening without signal. Forecasts are never cached here.
const C='quiver-app-2',HOME=new URL('./',location).pathname,MINE=['','index.html','icon.png','quiver-3d.js'].map(x=>HOME+x);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([HOME,HOME+'icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||!MINE.includes(u.pathname))return;
 // The animation file is big and its address changes with its content: keep one copy and use it first.
 if(u.pathname.endsWith('quiver-3d.js'))return e.respondWith(caches.open(C).then(async c=>{const k=u.pathname+u.search,h=await c.match(k);if(h)return h;const r=await fetch(e.request);if(r.ok){for(const q of await c.keys())if(q.url.includes('quiver-3d.js'))await c.delete(q);await c.put(k,r.clone())}return r}));
 e.respondWith(caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(u.pathname,r.clone());return r}).catch(()=>c.match(u.pathname))))});
