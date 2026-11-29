/* Cire · Cycle 3 : service worker. Le site kamattou-web.github.io héberge d'autres applications :
   on ne supprime que nos propres caches (préfixe "cire-c3-"). */
const VERSION="6.2.0";
const V="cire-c3-app-"+VERSION;
const OCR="cire-c3-ocr-v1";
const FILES=["./","index.html","style.css","app.js","data/maths.js","data/jeux-maths.js","data/francais.js","data/idees.js","data/diagnostic.js","data/missions.js","data/sciences.js","data/histgeo.js","data/anglais.js","data/fiches.js","lib/fiches-lib.js","lib/carte-lib.js","data/cartes.js","lib/maj.js","lib/pdfmake.min.js","lib/polices/LibertinusSans-Regular.otf","lib/polices/LibertinusSans-Bold.otf","lib/polices/LibertinusSans-Italic.otf","lib/polices/DejaVuSans-secours.ttf","lib/qrgen.js","lib/jsQR.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png"];
const OCR_FILES=["ocr/tesseract.min.js","ocr/worker.min.js","ocr/tesseract-core-simd-lstm.wasm.js","ocr/tesseract-core-lstm.wasm.js","ocr/fra.traineddata"];
/* Installation : tout est téléchargé en arrière-plan (sans cache HTTP), puis la nouvelle version attend que l'élève touche « Mettre à jour ».
   Seule exception : l'ancien système de cache ("cire-c3-v…"), qui n'avait pas de bouton : on prend la main tout de suite, les données de l'appareil ne bougent pas. */
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>caches.open(OCR).then(c=>c.addAll(OCR_FILES)).catch(()=>{})).then(()=>caches.keys()).then(ks=>{if(ks.some(k=>k.startsWith("cire-c3-v")))return self.skipWaiting();}));});
self.addEventListener("message",e=>{if(e.data&&e.data.type==="PRENDRE_LA_MAIN")self.skipWaiting();if(e.data&&e.data.type==="VERSION"&&e.ports[0])e.ports[0].postMessage(VERSION);});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("cire-c3-")&&k!==V&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Lecture : d'abord la copie de la version installée (cohérente, hors ligne), sinon le réseau. */
self.addEventListener("fetch",e=>{const r=e.request;const U=new URL(r.url);if(r.method!=="GET"||U.origin!==location.origin)return;
  const scope=new URL(self.registration.scope).pathname;if(!U.pathname.startsWith(scope))return;
  if(U.pathname.includes("/ocr/")){e.respondWith(caches.open(OCR).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;}))));return;}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok&&U.pathname.endsWith("sw.js")===false)c.put(r,res.clone());return res;}).catch(()=>r.mode==="navigate"?c.match("index.html"):Response.error()))));});
