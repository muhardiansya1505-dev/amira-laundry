// Amira Laundry: simpan file aplikasi agar cepat terbuka & tetap tampil saat sinyal putus
const CACHE="amira-online-v10";
const FILES=["./","index.html","nota.html","manifest.json","config.js","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);
  const mine=u.origin===location.origin,cdn=u.hostname==="cdn.jsdelivr.net";if(!mine&&!cdn)return; // data Supabase selalu langsung ke server
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.pathname.endsWith("nota.html")})))});
