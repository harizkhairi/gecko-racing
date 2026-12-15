export default {async fetch(request,env){
 const {pathname}=new URL(request.url);
 if(pathname==='/class')try{return await classroomData(request,env.DB)}catch{return fail('Room service unavailable. Please try again.',503)}
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
 if(Object.hasOwn(appFiles,pathname)){
  const [type,body]=appFiles[pathname];
  return new Response(request.method==='HEAD'?null:type==='image/png'?Uint8Array.from(atob(body),v=>v.charCodeAt(0)):body,{headers:{'Content-Type':type,'Cache-Control':'no-cache'}})
 }
 if(pathname==='/market')try{return await serveMarket(new URL(request.url),env.DB)}catch{return fail('Market feed unavailable',503)}
 if(pathname==='/hour')try{return await hourly(request,env.DB)}catch{return fail('Hourly feed unavailable',503)}
 // Keep the film and the timed captions on the same version even during cache propagation.
 const raw='https://raw.githubusercontent.com/harizkhairi/gecko-racing/3e3149222bb4e0e0df3a34b8bbb9b086afaf1ab6/';
 if(pathname==='/captions.vtt')return new Response(request.method==='HEAD'?null:captionsVTT,{headers:{'Content-Type':'text/vtt; charset=utf-8','Cache-Control':'no-cache'}});
 if(pathname==='/demo.mp4'||pathname==='/clash.mp4'){
  // Stream only these two pinned files. GitHub serves them as generic downloads.
  const range=request.headers.get('Range');
  const headers=range&&/^bytes=(?:\d+-\d*|-\d+)$/.test(range)?{Range:range}:{};
  const film=pathname==='/demo.mp4'?'tour.mp4':'clash.mp4';
  const upstream=await fetch(raw+film,{method:request.method,headers});
  if(!upstream.ok&&upstream.status!==416)return new Response('Video unavailable',{status:502});
  const out=new Headers({'Content-Type':'video/mp4','Cache-Control':'public, max-age=3600','Accept-Ranges':'bytes'});
  for(const k of ['Content-Length','Content-Range','ETag','Last-Modified'])if(upstream.headers.has(k))out.set(k,upstream.headers.get(k));
  return new Response(upstream.body,{status:upstream.status,headers:out})
 }
 if(pathname==='/source.zip')return Response.redirect('https://github.com/harizkhairi/gecko-racing/archive/refs/heads/main.zip',302);
 const file=['/','/index.html'].includes(pathname)?gameHTML:['/entry','/entry/','/entry.html'].includes(pathname)?entryPage:pathname==='/icon.svg'?iconSVG:null;
 if(!file)return new Response('Page not found',{status:404});
 return new Response(request.method==='HEAD'?null:file,{headers:{'Content-Type':pathname.endsWith('.svg')?'image/svg+xml':'text/html;charset=utf-8','Cache-Control':'no-cache','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Permissions-Policy':'camera=(), microphone=(), geolocation=()'}})
}}
