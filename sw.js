const C='qs-v14';const SHELL=['/','/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/'))))});
const T={};
self.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='rem')return;Object.keys(T).forEach(k=>{clearTimeout(T[k]);delete T[k]});
(d.list||[]).forEach(r=>{const ms=r.t-Date.now();if(ms>0&&ms<2147000000)T[r.id]=setTimeout(()=>{self.registration.showNotification('⏰ Quantum Sathi याद',{body:r.txt,tag:'qs-'+r.id,icon:'/icon-192.png',badge:'/icon-192.png',vibrate:[200,100,200]})},ms)})});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('/')}))});
