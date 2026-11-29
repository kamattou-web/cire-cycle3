/* Cire · Cycle 3 : service worker. Le site kamattou-web.github.io héberge d'autres applications :
   on ne supprime que nos propres caches (préfixe "cire-c3-"). */
const V="cire-c3-v3-2026-11-29";
const OCR="cire-c3-ocr-v1";
const FILES=["./","index.html","style.css","app.js","data/maths.js","data/jeux-maths.js","data/francais.js","data/idees.js","data/diagnostic.js","data/missions.js","data/sciences.js","data/histgeo.js","data/anglais.js","lib/qrgen.js","lib/jsQR.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png"];
const OCR_FILES=["ocr/tesseract.min.js","ocr/worker.min.js","ocr/tesseract-core-simd-lstm.wasm.js","ocr/tesseract-core-lstm.wasm.js","ocr/fra.traineddata"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>caches.open(OCR).then(c=>c.addAll(OCR_FILES)).catch(()=>{})).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("cire-c3-")&&k!==V&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;const U=new URL(r.url);if(r.method!=="GET"||U.origin!==location.origin)return;
  const scope=new URL(self.registration.scope).pathname;if(!U.pathname.startsWith(scope))return;
  if(U.pathname.includes("/ocr/")){e.respondWith(caches.open(OCR).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;}))));return;}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;}).catch(()=>hit||c.match("index.html"));return hit?(e.waitUntil(net.catch(()=>{})),hit):net;})));});
