const C='mm2-v1',IMG='mm2-img',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-180.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(x=>{if(x.ok&&!u.search){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return;
  }
  if(u.hostname==='upload.wikimedia.org'){
    e.respondWith(caches.open(IMG).then(async c=>{const m=await c.match(r);if(m)return m;try{const x=await fetch(r);c.put(r,x.clone());return x}catch(_){return Response.error()}}));
  }
});
