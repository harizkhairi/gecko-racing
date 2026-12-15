const PRICE_URL='https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7';
const VOLUME_URL='https://api.geckoterminal.com/api/v2/networks/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE/ohlcv/hour?aggregate=1&limit=169&currency=usd';
// One row per played UTC hour, shared across devices. No player data.
// A completed slot is immutable, including when the upstream feeds are unavailable.
export async function hourly(request,db,now=Date.now(),read=fetch){
 const live=Math.floor(now/3600000);
 const q=new URL(request.url).searchParams.get('slot');
 const slot=q===null?live:Number(q);
 if(!Number.isSafeInteger(slot)||slot>live||slot<live-23)return Response.json({error:'This hour has expired.'},{status:410});
 const get=()=>db.prepare('SELECT series FROM race_hours WHERE slot=?').bind(slot).first();
 const done=r=>Response.json({slot,live,rows:r.series?JSON.parse(r.series):null},{headers:{'Cache-Control':'no-store'}});
 const old=await get();if(old)return done(old);
 if(slot<live-1)return Response.json({error:'No saved race for that hour.'},{status:404});
 let series=null;
 try{
  const json=async url=>{
   const res=await read(url,{signal:AbortSignal.timeout(4800),headers:{Accept:'application/json'}});
   if(!res.ok)throw Error('Feed unavailable');
   return res.json()
  };
  const [prices,pool]=await Promise.all([json(PRICE_URL),json(VOLUME_URL)]);
  series=JSON.stringify(selectHours(slot,prices,pool))
 }catch{ /* Only a server-verified pair may populate the shared course. */ }
 await db.prepare('INSERT OR IGNORE INTO race_hours(slot,series) VALUES(?,?)').bind(slot,series).run();
 await db.prepare('DELETE FROM race_hours WHERE slot<?').bind(live-23).run();
 return done(await get())
}
function selectHours(slot,prices,pool){
 const end=(slot-1)*3600;
 // Check the 48 exact hours ending one hour behind the rotation boundary.
// Timestamps on the volume feed are bucket starts, prices mark the close.
const volumes=new Map(pool.data.attributes.ohlcv_list.map(v=>[v[0]+3600,v[5]]));
const points=new Map(prices.prices.map(v=>[v[0]/1000,v[1]]));
const rows=Array.from({length:48},(_,i)=>{
 const t=end-(47-i)*3600,p=points.get(t),v=volumes.get(t);
 if(!Number.isFinite(p)||p<=0||!Number.isFinite(v)||v<0)throw Error('Incomplete hour');
 return [t,p,v]
});
if(rows.every(r=>r[1]===rows[0][1])||rows.every(r=>!r[2]))throw Error('Flat course');
 return rows
}
