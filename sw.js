/* FALL HEAD — память телефона.
 Картинки и карты лежат в fh-files (их складывает экран загрузки, см. начало index.html) и переживают обновления. Код с номером версии — в fh-code. Страница — всегда свежая из сети, без сети — прошлая. */
const F='fh-files',J='fh-code';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==F&&k!==J).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const net=(u,ms,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,Object.assign({signal:c.signal},o||{})).then(r=>{clearTimeout(t);return r;},e=>{clearTimeout(t);throw e;});};
const again=(u,o)=>net(u,9000,o).catch(()=>net(u,15000,o)).catch(()=>net(u,30000,o));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);if(u.origin!==location.origin)return;const B=new URL('./',self.registration.scope).pathname,p=u.pathname.startsWith(B)?u.pathname.slice(B.length):'';
 if(p===''||p==='index.html'){e.respondWith(net(u.href,8000,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(J).then(c=>c.put(B,cp)));}return res;}).catch(()=>caches.open(J).then(c=>c.match(B)).then(m=>m||fetch(r))));return;}
 if(p.startsWith('assets/js/')&&u.searchParams.has('v')){e.respondWith(caches.open(J).then(c=>c.match(u.href).then(m=>m||again(u.href).then(res=>{if(res.ok){const cp=res.clone();e.waitUntil(c.keys().then(ks=>Promise.all(ks.filter(k=>new URL(k.url).pathname===u.pathname).map(k=>c.delete(k)))).then(()=>c.put(u.href,cp)));}return res;}))));return;}
 if(p.startsWith('assets/')&&/\.(png|jpg|woff2?)$/.test(p)&&!u.searchParams.has('h')&&!u.searchParams.has('r')){e.respondWith(caches.open(F).then(c=>c.match(B+p)).then(m=>m||again(u.href)));return;}
});
