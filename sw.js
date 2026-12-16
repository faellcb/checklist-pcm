const C="pcm-casco-109ec519";const F=["./","index.html","app.js","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
 const key=r.mode==="navigate"?"index.html":r;
 e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(n=>{if(n.ok)c.put(key,n.clone());return n});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})))});
