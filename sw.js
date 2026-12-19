const C='edu-v57';const SHELL=['./','index.html','data.js','quiz.js','quiz_add.js','keyword-quiz.js','shorts.js','renew.js','health_data.js','health.js','hurom.js','yt.js','about.js','ncs.js','manifest.webmanifest','icon/icon-192.png','icon/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||/\.(mp4|pptx)$/.test(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!e.request.headers.get('range')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)))});
