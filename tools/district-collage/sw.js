const CACHE='district-collage-v1';
const B='/tools/district-collage/';
const FILES=[B,B+'manifest.webmanifest',B+'icons/icon-192.png',B+'icons/icon-512.png',B+'icons/maskable-512.png',B+'icons/apple-touch-icon.png',
B+'fonts/hind-siliguri-bengali-400-normal.woff2',B+'fonts/hind-siliguri-bengali-700-normal.woff2',B+'fonts/hind-siliguri-latin-400-normal.woff2',B+'fonts/hind-siliguri-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
