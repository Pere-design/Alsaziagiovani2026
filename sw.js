const CACHE='alsazia-fa2b2119ba';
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
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
