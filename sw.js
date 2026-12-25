const C="lcs-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"])));self.skipWaiting()});
self.addEventListener("fetch",e=>{if(e.request.method!="GET"||!e.request.url.startsWith("http"))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=="opaque"){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
