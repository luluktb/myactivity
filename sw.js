const V='harian-0f03b29a',ASET=["./", "icon-192.png", "icon-512.png", "index.html", "lexend-300.woff2", "lexend-400.woff2", "lexend-600.woff2", "manifest.webmanifest", "pacifico.woff2", "xlsx.full.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ASET)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('harian-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
