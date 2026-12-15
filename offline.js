// Cache only our complete, public, inlined game. No API, class or room requests.
const cacheName='gecko-racing-__VERSION__';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const page=await fetch('/',{cache:'no-store',credentials:'omit'});
 if(!page.ok||page.redirected||!(await page.clone().text()).includes('function minuteLobby('))throw Error('Incomplete game');
 const store=await caches.open(cacheName);
 await store.put('/',page);
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('gecko-racing-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==self.location.origin||!['/','/index.html'].includes(url.pathname))return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(request);
   if(response.status<500)return response
  }catch{}
  return (await caches.match('/',{cacheName}))||Response.error()
 })())
})
