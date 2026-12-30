const key='capital-09-'+self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./icon.png','./app.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(self.registration.scope)&&e.request.method==='GET')e.respondWith(fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(key)).put(e.request,r.clone());return r}).catch(async()=>await (await caches.open(key)).match(e.request,{ignoreSearch:true})|| (await caches.open(key)).match('./')))})
