const V='miftah-v14',SHELL=['/','/index.html','/config.js','/sync.js','/manifest.webmanifest','/icon-192.png','/icon-512.png'];
const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(SHELL);await c.add(LIB).catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 const ours=u.origin===location.origin,cdn=/(jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.g(oogleapis|static)\.com)$/.test(u.hostname);
 if(e.request.method!=='GET'||(!ours&&!cdn)||u.pathname.startsWith('/api/'))return;
 const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(V).then(c=>c.put(e.request,copy))}return r});
 e.respondWith(ours?net.catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(m=>m||net));
});
