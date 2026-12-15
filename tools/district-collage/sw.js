const CACHE='district-collage-v2';
const B='/tools/district-collage/';
const FILES=[B,B+'manifest.webmanifest',B+'icons/icon-192.png',B+'icons/icon-512.png',B+'icons/maskable-512.png',B+'icons/apple-touch-icon.png',
B+'fonts/hind-siliguri-bengali-400-normal.woff2',B+'fonts/hind-siliguri-bengali-700-normal.woff2',B+'fonts/hind-siliguri-latin-400-normal.woff2',B+'fonts/hind-siliguri-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    // page: always try the newest version first, use the saved copy only when offline
    e.respondWith(fetch(r).then(res=>{if(res.ok&&!res.redirected){const c=res.clone();caches.open(CACHE).then(k=>k.put(B,c))}return res}).catch(()=>caches.match(B)));
    return}
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
