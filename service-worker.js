self.addEventListener('install', (e)=>{ e.waitUntil(caches.open('vps-cache-v1').then(c=>c.addAll(['/','/index.html','/app/index.html','/app/style.css'])) )})
self.addEventListener('fetch', (e)=>{ e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) })
