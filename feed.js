// Same validation for the public cache and direct browser fallback.
const priceIds=['solana','bonk','bitcoin','ethereum','pax-gold'];
// Reuse successful components during retries without requesting the full set again.
const chartParts=new Map();
async function readMarkets(kind,read=fetch,now=Date.now(),onQuotes=null){
 const cg='https://api.coingecko.com/api/v3/';
 const get=async url=>{
  const client=kind==='week'&&typeof window!=='undefined';
  const part=client&&chartParts.get(url);
  if(part&&now-part.time<285000)return part.body;
  const r=await read(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(7200),...(typeof window==='undefined'?{}:{credentials:'omit',referrerPolicy:'no-referrer'})});
  if(!r.ok)throw Error('Upstream '+r.status);
  const body=await r.json();
  if(client)chartParts.set(url,{time:now,body});
  return body
 };
 if(kind==='spot'){
  const d=await get(cg+'simple/price?ids='+priceIds.join(',')+'&vs_currencies=usd&include_last_updated_at=true');
  return verifySpot(priceIds.map(id=>[d[id]?.last_updated_at,d[id]?.usd]),now)
 }
 const pools=['Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE','5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9'];
 const result=await Promise.allSettled([...pools.map(pool=>get('https://api.geckoterminal.com/api/v2/networks/solana/pools/'+pool+'/ohlcv/hour?aggregate=1&limit=169&currency=usd')),
 ...priceIds.map(id=>get(cg+'coins/'+id+'/market_chart?vs_currency=usd&days=7'))]);
 const markets=result.map(r=>r.value);
 if(onQuotes)try{
  const tail=markets.slice(2).map(m=>m.prices.at(-1)).map(([t,p])=>[Math.floor(t/1000),p]);
  onQuotes(verifySpot(tail,now))
 }catch{}
 const failed=result.find(r=>r.status==='rejected');
 if(failed)throw failed.reason;
 const maps=markets.map((s,i)=>i<2?new Map(s.data.attributes.ohlcv_list.map(v=>[v[0]+3600,v[5]])):new Map(s.prices.map(v=>[v[0]/1000,v[1]])));
 const end=Math.floor(now/3600000)*3600;
 for(let lag=0;lag<=5;lag++){
  const t=end-lag*3600;
  if(!maps.every(m=>m.has(t)))continue;
  const rows=Array.from({length:144},(_,i)=>{const x=t-(143-i)*3600;return [x,...maps.map(m=>m.get(x))]});
  return verifyMarkets(rows,now)
 }
 throw Error('No common completed hour')
}
function verifySpot(rows,now=Date.now()){
 if(!Array.isArray(rows)||rows.length!==5||rows.some(([t,p])=>!Number.isSafeInteger(t)||t>now/1000+180||t<now/1000-7200||!Number.isFinite(p)||p<=0))throw Error('Stale quote');
 return rows
}
function verifyMarkets(rows,now=Date.now()){
 if(!Array.isArray(rows)||rows.length!==144||rows.at(-1)[0]*1000>now+60000||rows.some((r,i)=>!Array.isArray(r)||r.length!==8||!Number.isSafeInteger(r[0])||r[0]%3600||i&&r[0]-rows[i-1][0]!==3600||r.some((x,j)=>!Number.isFinite(x)||x<0||j>2&&x===0)))throw Error('Incomplete hour');
 for(let j=1;j<8;j++){
  for(let i=0;i<=96;i++){
   const a=rows.slice(i,i+48).map(r=>r[j]);
   if(Math.max(...a)===Math.min(...a))throw Error('Flat course')
  }
 }
 return rows
}

