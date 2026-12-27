const V='mi2027-df09d1e749',F=['./','index.html','local.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi2027-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&!e.request.url.includes('privacidad')&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(registration.showNotification(d.title||'Mi 2027',{body:d.body||'',tag:d.tag||'mi2027',icon:'icon-192.png',badge:'icon-192.png',lang:'es-AR'}))});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
