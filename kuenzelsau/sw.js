// Startseite immer frisch aus dem Netz (sonst aus dem Speicher). Spieldaten holt und speichert die Seite selbst.
const C='kuen',KERN=['./','spiel.html','three.min.js?v=160','schrift500.woff2','schrift600.woff2','schrift700.woff2','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const merk=(q,r)=>caches.open(C).then(c=>c.put(q,r)).catch(()=>{}),such=(q,o)=>caches.open(C).then(c=>c.match(q,o)).catch(()=>{});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.includes('/data/'))return;
  const fest=u.search.startsWith('?v=');
  e.respondWith((async()=>{if(fest){const m=await such(q);if(m)return m}
    try{const r=await Promise.race([fetch(q,fest?{}:{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,fest?30000:6000))]);if(r.ok)e.waitUntil(merk(q,r.clone()));return r}
    catch(x){return (await such(q,{ignoreSearch:true}))||(q.mode=='navigate'&&await such('./'))||fetch(q)}})())});
self.addEventListener('message',e=>{const G=e.data?.gueltig;if(!G)return;e.waitUntil((async()=>{const c=await caches.open(C),S=new Set(G.map(g=>new URL(g,registration.scope).href));for(const k of await c.keys())if(k.url.includes('/data/')&&!S.has(k.url))c.delete(k);
  for(const k of KERN)if(!await c.match(k))await c.add(k).catch(()=>{})})())});
