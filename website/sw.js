const CACHE='ai365-shell-v15';
const FILES=['./','./index.html','./style.css','./curriculum.js','./problems.js','./storage.js','./math.js','./practice-bank.js','./teaching.js','./topic-notes.js','./learning-plus.js','./labs.js','./foundations.js','./foundation-expansion.js','./dsa-foundations.js','./system-sketches.js','./learning-ui.js','./app.js','./study.js','./python-worker.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith('ai365-shell-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  event.respondWith(fetch(request).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(request,{ignoreSearch:true})||(request.mode==='navigate'?await cache.match('./index.html'):Response.error())}));
});

