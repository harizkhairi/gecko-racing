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
 const raw='https://raw.githubusercontent.com/harizkhairi/gecko-racing/adfcd140c15353211430bc1759b08f14589b51a4/';
 if(pathname==='/captions.vtt')return new Response(request.method==='HEAD'?null:captionsVTT,{headers:{'Content-Type':'text/vtt; charset=utf-8','Cache-Control':'no-cache'}});
 if(pathname==='/demo.mp4')return Response.redirect(raw+'demo.mp4',302);
 if(pathname==='/source.zip')return Response.redirect('https://github.com/harizkhairi/gecko-racing/archive/refs/heads/main.zip',302);
 const file=['/','/index.html'].includes(pathname)?gameHTML:['/entry','/entry/','/entry.html'].includes(pathname)?entryPage:pathname==='/icon.svg'?iconSVG:null;
 if(!file)return new Response('Page not found',{status:404});
 return new Response(request.method==='HEAD'?null:file,{headers:{'Content-Type':pathname.endsWith('.svg')?'image/svg+xml':'text/html;charset=utf-8','Cache-Control':'no-cache','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Permissions-Policy':'camera=(), microphone=(), geolocation=()'}})
}}
