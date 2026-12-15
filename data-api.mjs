// Public observations only. Cache keys and upstream URLs are fixed here.
async function publicFeed(db,kind,now=Date.now(),read=fetch){
 const find=k=>db.prepare('SELECT payload,updated FROM gr_market WHERE id=?').bind(k).first();
 const cached=await find(kind);
 const blocked=await find('unavailable-'+kind);
 if(blocked&&now-blocked.updated<(blocked.payload==='429'?75000:900000))return cached?JSON.parse(cached.payload):null;
 if(cached&&now-cached.updated<(kind==='spot'?55000:240000))return JSON.parse(cached.payload);
 try{
  let latest;
  const data=await readMarkets(kind,read,now,v=>{latest=v});
  if(latest)await db.prepare("INSERT INTO gr_market(id,payload,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated=excluded.updated WHERE excluded.updated>gr_market.updated").bind('tail',JSON.stringify(latest),now).run();
  const old=cached&&JSON.parse(cached.payload);
  if(old&&(kind==='week'?old[143][0]>data[143][0]:old.some((r,i)=>r[0]>data[i][0])))return old;
  const payload=JSON.stringify(data);
  await db.prepare('INSERT INTO gr_market(id,payload,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated=excluded.updated WHERE excluded.updated>gr_market.updated').bind(kind,payload,now).run();
  if(kind==='week'){
   await db.prepare('INSERT OR IGNORE INTO gr_market(id,payload,updated) VALUES(?,?,?)').bind('utc-'+data[143][0],payload,now).run();
   await db.prepare("DELETE FROM gr_market WHERE (id LIKE 'utc-%' AND updated<?) OR (id LIKE 'class-%' AND updated<?)").bind(now-172800000,now-1800000).run()
  }
  return data
  }catch(error){
  if(/^Upstream (403|429)$/.test(error.message))await db.prepare('INSERT OR REPLACE INTO gr_market(id,payload,updated) VALUES(?,?,?)').bind('unavailable-'+kind,error.message.slice(-3),now).run();
  if(cached)return JSON.parse(cached.payload);return null}
}
async function serveMarket(url,db){
 const k=url.searchParams.get('kind');
  if(networkKeys.includes(k)){
  const now=Date.now(),ttl=k==='activity'?55000:285000;
  const cached=await db.prepare('SELECT payload,updated FROM gr_market WHERE id=?').bind(k).first();
  let sample;
  if(cached)try{sample=verifyNetwork(k,JSON.parse(cached.payload),now)}catch{}
  if(!cached||now-cached.updated>=ttl){
   try{sample=await readNetwork(k,fetch,now)}catch{}
   await db.prepare('INSERT INTO gr_market(id,payload,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated=excluded.updated WHERE excluded.updated>gr_market.updated').bind(k,JSON.stringify(sample||null),now).run()
  }
  return sample?reply(sample):new Response(null,{status:204,headers:{'Cache-Control':'no-store'}})
 }

 if(k==='spot'||k==='week'){
  let data=await publicFeed(db,k);
  const row=await db.prepare('SELECT payload FROM gr_market WHERE id=?').bind('tail').first();
  let tail=null;
  try{if(row)tail=verifySpot(JSON.parse(row.payload))}catch{}
  if(k==='spot'&&tail)data=tail.map((v,i)=>data?.[i]?.[0]>v[0]?data[i]:v);
  if(!data)return new Response(null,{status:204,headers:{'Cache-Control':'no-store'}});
  const res=reply(data);
  if(k==='week'&&tail)res.headers.set('X-Chart-Quotes',JSON.stringify(tail));
  return res
 }
 if(/^utc-[0-9]{10}$/.test(k)){
  const old=await db.prepare('SELECT payload FROM gr_market WHERE id=? AND updated>?').bind(k,Date.now()-172800000).first();
  if(old)return reply(JSON.parse(old.payload))
 }
 return fail('No course',404)
}
async function classroomData(request,db){
 const context={};
 const r=await api(request,db,Date.now(),context);
 if(!r.ok)return r;
 const d=await r.clone().json();
 if(d.room&&d.secret){
  const key='class-'+d.room;
  if(d.slot===undefined){
   const active=await db.prepare('SELECT payload FROM gr_market WHERE id=?').bind('week').first();
   // Teacher-supplied observations stay inside this room, never in public feeds.
   const shared=active&&JSON.parse(active.payload);
   const chosen=context.chart&&(!shared||context.chart[143][0]>shared[143][0])?context.chart:shared;
   await db.prepare("DELETE FROM gr_market WHERE id LIKE 'class-%' AND updated<?").bind(Date.now()-1800000).run();
   if(chosen)await db.prepare('INSERT OR REPLACE INTO gr_market(id,payload,updated) VALUES(?,?,?)').bind(key,JSON.stringify(chosen),Date.now()).run()
  }
  if(d.slot===undefined)return r;
  const data=await db.prepare('SELECT payload FROM gr_market WHERE id=?').bind(key).first();
  return reply({...d,observations:data?JSON.parse(data.payload):null})
 }
 return r
}
