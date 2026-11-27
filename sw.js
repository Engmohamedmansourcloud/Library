var V='book2-v1',A=['./','index.html','logo.png','icon-192.png','icon-512.png','manifest.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(A.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* ملفات الموقع نفسه: تتفتح فوراً من الكاش وتتحدث في الخلفية. طلبات قاعدة البيانات مش بتتخزن أبداً */
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.open(V).then(function(c){return c.match(r).then(function(hit){var net=fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res}).catch(function(){return hit});return hit||net})}))});
