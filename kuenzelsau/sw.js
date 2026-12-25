// Startseite immer frisch aus dem Netz (sonst aus dem Speicher), Spieldaten nur neu laden, wenn sie sich geändert haben
const C='kuen';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;
  const fest=u.search.startsWith('?v=');
  e.respondWith((async()=>{const c=await caches.open(C);if(fest){const m=await c.match(q);if(m)return m;const r=await fetch(q);if(r.ok)c.put(q,r.clone()).catch(()=>{});return r}
    try{const r=await Promise.race([fetch(q,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,6000))]);if(r.ok)c.put(q,r.clone()).catch(()=>{});return r}catch(x){return (await c.match(q,{ignoreSearch:true}))||(await c.match('./'))||Response.error()}})())});
self.addEventListener('message',e=>{const G=e.data?.gueltig;if(!G)return;e.waitUntil((async()=>{const c=await caches.open(C),S=new Set(G.map(g=>new URL(g,registration.scope).href));for(const k of await c.keys())if(k.url.includes('/data/')&&!S.has(k.url))c.delete(k)})())});
