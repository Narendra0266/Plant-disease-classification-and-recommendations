const CACHE='plantcare-offline-v2';
const assets=['/','/class_names.json','/recommendations.json','/model/spec.json','/model/weights.bin'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 if(e.data?.type!=='SAVE_OFFLINE')return;
 e.waitUntil((async()=>{
  try{
   const cache=await caches.open(CACHE);
   const page=await fetch('/',{cache:'reload'});
   if(!page.ok)throw Error();
   const html=await page.clone().text();
   const urls=[...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(m=>m[1]).filter(u=>u.startsWith('/assets/'));
   await cache.addAll([...assets,...urls,'/research/confusion-matrix.png','/research/roc-curve.png']);
   await cache.put('/',page);
   e.ports[0]?.postMessage({ok:true});
  }catch{e.ports[0]?.postMessage({ok:false});}
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(e.request.mode==='navigate'){
   try{return await fetch(e.request);}catch{return await cache.match('/')||Response.error();}
  }
  return await cache.match(e.request,{ignoreVary:true})||fetch(e.request);
 })());
});
