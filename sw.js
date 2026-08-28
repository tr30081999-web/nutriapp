const CACHE='nutriapp-v2';
const ASSETS=['/','/index.html','/css/style.css','/js/app.js','/data/scenarios.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
// Mạng trước (luôn lấy bản mới nhất khi có internet), chỉ dùng cache khi mất mạng.
self.addEventListener('fetch',e=>{
  e.respondWith(
    fetch(e.request).then(res=>{
      const resClone = res.clone();
      caches.open(CACHE).then(c=>c.put(e.request, resClone));
      return res;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('/index.html')))
  );
});
