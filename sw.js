const CACHE='alsazia-5be54c9b5c';
const FILES=[
  './',
  './accordi.pdf',
  './canti.pdf',
  './icon-192.png',
  './icon-512.png',
  './index.html',
  './logo.png',
  './manifest.webmanifest',
  './pdf.min.js',
  './pdf.worker.min.js',
  './raleway-italic-latin-ext.woff2',
  './raleway-italic-latin.woff2',
  './raleway-normal-latin-ext.woff2',
  './raleway-normal-latin.woff2',
  './raleway.css',
  './strasburgo.jpg'
];
let running=null;
async function fill(tell){
  const c=await caches.open(CACHE);let done=0,fetched=0;
  for(const f of FILES){
    let ok=!!(await c.match(f));
    for(let i=0;!ok&&i<3;i++){try{const r=await fetch(f,{cache:'reload'});if(r.ok){await c.put(f,r);ok=true;fetched++}}catch(e){}}
    if(ok)done++;
    tell({type:'progress',done,total:FILES.length,fetched});
  }
  const ok=done===FILES.length;tell({type:'done',ok,fetched});return ok;
}
const broadcast=async m=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))c.postMessage(m)};
const start=()=>running||(running=fill(broadcast).finally(()=>running=null));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(start())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
