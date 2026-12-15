// Same validation for the public cache and direct browser fallback.
const priceIds=['solana','bonk','bitcoin','ethereum','pax-gold'];
// Reuse successful components during retries without requesting the full set again.
const chartParts=new Map();
// Fixed URLs only. Store the price or volume readings, never tracking or account data.
function compactPart(body,pool,now){
 const a=pool?body?.data?.attributes?.ohlcv_list:body?.prices;
 if(!Array.isArray(a)||a.length<144||a.length>500)throw Error('Incomplete series');
 const points=a.map(r=>[r[0],r[pool?5:1]]);
 const index=new Map(points.map(([t,v])=>[pool?t+3600:t/1000,v]));
 if(points.some(([t,v])=>!Number.isSafeInteger(t)||!Number.isFinite(v)||v<0||(!pool&&v===0)))throw Error('Invalid series');
 const end=Math.floor(now/3600000)*3600;
 let usable=false;
 for(let lag=0;lag<=5&&!usable;lag++){
  const t=end-lag*3600;
  if(!index.has(t))continue;
  usable=true;let flat=0;
  for(let i=0;i<144;i++){
   const x=t-i*3600;
   if(!index.has(x)){usable=false;break}
   flat=index.get(x)===index.get(x+3600)?flat+1:0;
   if(flat>=47){usable=false;break}
  }
 }
 if(!usable)throw Error('No recent series');
 return pool?{data:{attributes:{ohlcv_list:points.map(([t,v])=>[t,0,0,0,0,v])}}}:{prices:points}
}
async function readMarkets(kind,read=fetch,now=Date.now(),onQuotes=null){
 const cg='https://api.coingecko.com/api/v3/';
 const get=async url=>{
  const chart=kind==='week',pool=url.includes('/ohlcv/'),client=typeof window!=='undefined';
  const key='gr-part-'+url;
  let part=chart&&chartParts.get(url);
  if(chart&&!part&&client)try{part=JSON.parse(localStorage.getItem(key))}catch{}
  if(part&&now>=part.time&&now-part.time<285000){
   try{return compactPart(part.body,pool,now)}catch{chartParts.delete(url)}
  }
  const r=await read(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(7200),...(client?{credentials:'omit',referrerPolicy:'no-referrer'}:{})});
  if(!r.ok)throw Error('Upstream '+r.status);
  const body=await r.json();
  if(!chart)return body;
  const record={time:now,body:compactPart(body,pool,now)};
  chartParts.set(url,record);
  if(client)try{localStorage.setItem(key,JSON.stringify(record))}catch{}
  return record.body
 };
 if(kind==='spot'){
  const d=await get(cg+'simple/price?ids='+priceIds.join(',')+'&vs_currencies=usd&include_last_updated_at=true');
  return verifySpot(priceIds.map(id=>[d[id]?.last_updated_at,d[id]?.usd]),now)
 }
 const pools=['Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE','5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9'];
 const result=await Promise.allSettled([...pools.map(pool=>get('https://api.geckoterminal.com/api/v2/networks/solana/pools/'+pool+'/ohlcv/hour?aggregate=1&limit=169&currency=usd')),
 ...priceIds.map(id=>get(cg+'coins/'+id+'/market_chart?vs_currency=usd&days=7'))]);
 const markets=result.map(r=>r.value);
 if(typeof window!=='undefined'&&typeof acceptWeather==='function')try{acceptWeather(markets,now)}catch{}
 if(typeof window!=='undefined'&&typeof acceptSea==='function')try{acceptSea(markets,now)}catch{}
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


// Only public mainnet counters and the two existing Orca pools. No wallet.
const networkKeys=['activity','liquidity0','liquidity1'];
function verifyNetwork(kind,d,now=Date.now()){
 if(!Number.isSafeInteger(d?.time)||d.time>now+60000||d.time<now-86400000)throw Error('Old reading');
 if(kind==='activity'){
  if(!Array.isArray(d.rows)||d.rows.length!==5||d.rows.some((a,i)=>!Array.isArray(a)||a.length!==4||
   a.some(n=>!Number.isSafeInteger(n)||n<0)||!a[0]||!a[2]||a[3]<1||a[3]>180||i&&a[0]>=d.rows[i-1][0]))throw Error('Bad sample')
 }else if(!networkKeys.includes(kind)||!Number.isFinite(d.usd)||d.usd<0)throw Error('Bad reserve');
 return d
}
function circuitStats(d){
 const sum=i=>d.rows.reduce((n,a)=>n+a[i],0);
 return {slot:d.rows[0][0],tx:sum(1)/sum(3),speed:sum(2)/sum(3)}
}
async function readNetwork(kind,read=fetch,now=Date.now()){
 if(!networkKeys.includes(kind))throw Error('Unknown reading');
 const rpc=kind==='activity';
 const pool=kind==='liquidity0'?'Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE':'5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9';
 const url=rpc?(typeof window==='undefined'?'https://api.mainnet-beta.solana.com':'https://solana-rpc.publicnode.com'):'https://api.geckoterminal.com/api/v2/networks/solana/pools/'+pool;
 const response=await read(url,{signal:AbortSignal.timeout(5400),...(typeof window==='undefined'?{}:{credentials:'omit',referrerPolicy:'no-referrer'}),
  ...(rpc?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'getRecentPerformanceSamples',params:[5]})}:{})});
 if(!response.ok)throw Error('Upstream '+response.status);
 const v=await response.json();
 if(!rpc&&(!v.data?.attributes?.reserve_in_usd||v.data.attributes.address!==pool))throw Error('Wrong pool');
 return verifyNetwork(kind,rpc?{time:now,rows:v.result.map(r=>[r.slot,r.numNonVoteTransactions,r.numSlots,r.samplePeriodSecs])}:{time:now,usd:Number(v.data.attributes.reserve_in_usd)},now)
}
