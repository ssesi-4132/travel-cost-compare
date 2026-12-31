// 인터넷이 되면 최신 화면을, 안 되거나 3초 넘게 걸리면 저장해 둔 화면을 보여 준다.
// 여행 기록은 여기 저장하지 않는다 (기록은 index.html이 브라우저 저장소에 따로 보관).
const CACHE='tcc-v6';
const SHELL=['./','manifest.webmanifest','icon-192.png','fonts/Paperlogy-7Bold.ttf','fonts/Paperlogy-8ExtraBold.ttf','fonts/Pretendard-Regular.otf','fonts/Pretendard-SemiBold.otf','fonts/Pretendard-Bold.otf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tcc-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  const key=q.mode==='navigate'?'./':q;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),old=await c.match(key);
    // 글꼴은 바뀌지 않으니 저장본을 바로 쓴다
    if(old&&u.pathname.includes('/fonts/'))return old;
    const net=fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(c.put(key,r.clone()));return r});
    net.catch(()=>{});
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(r,3000,old))]);
  })());
});
