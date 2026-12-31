// Mở được khi mất mạng. Trang và mã nguồn: lấy bản mới trước; âm thanh: lấy từ máy trước.
const KHO='ada-kids-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(KHO).then(async c=>{
  await c.addAll(['./','index.html','app.css','app.js','config.js','data.js','icons.js','hanzi.js','vendor/hanzi-writer.min.js','vendor/qrcode.js','icon.svg','manifest.json']);
  const ma=await (await fetch('data.js')).text(); const am=[...new Set([...ma.matchAll(/"(?:a|hoc|bong|bongden|doi|gioi|thu|xong)":"([0-9a-f]{8})"/g)].map(m=>'audio/'+m[1]+'.mp3'))];
  await Promise.allSettled(am.map(a=>c.add(a)));
}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('.mp3')){ // Safari xin âm thanh theo từng khúc
    e.respondWith(caches.match(u.href).then(async r=>{if(!r)return fetch(e.request);const h=e.request.headers.get('range');if(!h)return r;
      const b=await r.arrayBuffer(),[,a,z]=h.match(/(\d+)-(\d*)/)||[,0,''],d=+a,c=z?+z:b.byteLength-1;
      return new Response(b.slice(d,c+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${d}-${c}/${b.byteLength}`,'Content-Length':String(c-d+1)}})}));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(KHO).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
