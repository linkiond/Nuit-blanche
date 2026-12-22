/* Hors ligne : réseau d'abord pour avoir la dernière version, sinon la copie gardée */
const V='nuit-082730eb',F=['./','index.html','style.css','emblemes.js','decor.js','chess.js','sons.js','moteur.js','soiree.js','mescartes.js','jeux/action-ou-verite.js','jeux/au-feeling.js','jeux/commun.js','jeux/echecs.js','jeux/gros-mytho.js','jeux/infiltre.js','jeux/la-bombe.js','jeux/pris-sur-le-fait.js','jeux/question-decalee.js','jeux/questions.js','jeux/sans-google.js','jeux/sur-le-front.js','jeux/tout-faux.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('nuit-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const ici=new URL(e.request.url).origin===location.origin;
 e.respondWith((ici?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
