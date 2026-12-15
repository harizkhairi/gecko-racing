// A new snapshot is staged until the current race, quiz or classroom ends.
const savedPack=[WEEK.slice(),BONK.slice(),...extraUSD.map(a=>a.slice())];
let rolling=null,quotes=null,installed=null,liveTick=0;
const marketTime=()=>Math.floor(Date.now()/1000);
const marketEnd=rows=>rows?.[143]?.[0]||0;
function installReadings(rows){
 if(installed===rows){live=!!rows&&marketTime()-marketEnd(rows)<10800;return}
 if(rows)verifyMarkets(rows);
 const next=!rows?savedPack:[rows.map(r=>[r[0],r[3],r[1]]),rows.map(r=>[r[0],r[4],r[2]]),...[5,6,7].map(n=>rows.map(r=>r[n]))];
 [WEEK,BONK,...extraUSD].forEach((set,i)=>set.splice(0,set.length,...next[i]));
 week=WEEK;second=BONK;installed=rows;live=!!rows&&marketTime()-marketEnd(rows)<10800
}
function readyMarkets(){
 if(!school&&!match&&!dayRace&&!lab&&!academyLap&&!special&&phase==='home'&&!dialog.open)installReadings(rolling)
}
function priceText(v){return '$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:v<.01?10:2})}
function utcLabel(sec){return new Date(sec*1000).toISOString().slice(5,16).replace('T',' ')+' UTC'}
function keepQuotes(rows){
 const incoming=verifySpot(rows);
 quotes=incoming.map((q,i)=>quotes?.[i]?.[0]>q[0]?quotes[i]:q);
 try{localStorage.setItem('gr-spot',JSON.stringify(quotes))}catch{}
 watchMarket()
}
function watchMarket(){
 if(document.hidden)return;
 const now=marketTime(),stamp=new Date().toISOString().slice(11,19)+' UTC',asset=currency()==='BONK'?1:0;
 const pulse=$('pulse');
 live=!!installed&&now-marketEnd(installed)<10800;
 watchWeather(now);
 if(!$('home').hidden){
  const quote=quotes?.[asset];
  $('utcNow').textContent=stamp;
  const fresh=quote&&now-quote[0]<300;
  const label=quote?(fresh?'':localLine('Last known')+' · ')+gpNames[asset]+' '+priceText(quote[1]):localLine('Saved data');
  if($('ticker').textContent!==label)$('ticker').textContent=label;
  pulse.classList.toggle('fresh',!!fresh);
  pulse.title=localLine('Clock')+' · '+stamp+' / '+localLine('Price time')+' · '+(quote?utcLabel(quote[0]):'—')
 }
 if(dialog.open&&$('markets')){
  $('wallTime').textContent=stamp;
  const info=quotes?quotes.map(([t,p],i)=>'<div><b>'+gpNames[i]+'</b><span>'+priceText(p)+'</span><time>'+utcLabel(t)+'</time></div>').join(''):'';
  const token=(rolling&&now-marketEnd(rolling)<10800?'recent':'saved')+(quotes?JSON.stringify(quotes):'-')+'-'+marketEnd(rolling)+'-'+(quotes?.some(r=>now-r[0]>=300)?1:0);
  if($('markets').dataset.key!==token){
   $('markets').dataset.key=token;
   $('markets').innerHTML=(info?'<h2>'+(quotes.some(r=>now-r[0]>=300)?'Last known':'Latest price')+' · USD</h2>'+info:'<p>Unavailable</p>')+'<p><b>'+(rolling&&now-marketEnd(rolling)<10800?'Track through':'Saved data')+'</b> · '+utcLabel((rolling||WEEK)[143][0])+'</p>'
  }
 }
 if(dialog.open&&dayRace&&!dayRace.started&&$('cupStatus')&&dayRace.day!==Math.floor(now/86400)){if(dayRace.target)expiredCup();else{home();daily()}}
}
function allPrices(){
 panel('Market data','<div id="wallTime" dir="ltr"></div><div id="markets"></div><p class="details">New prices are checked every minute. Tracks use completed hours.</p>'+credit(),[['Back',marketPage],['How tracks work',()=>about(),true]]);
 watchMarket()
}
const latestCheck={spot:0,week:0},fetchingNow={};
const misses={week:0,spot:0};
function nextCheck(k){return misses[k]?Math.min(300000,75000*2**(misses[k]-1)):k==='spot'?60000:300000}
function syncMarket(k,force=false){
 if(location.protocol==='file:'||document.hidden)return Promise.resolve(null);
 if(fetchingNow[k])return fetchingNow[k];
 if(!force&&Date.now()-latestCheck[k]<nextCheck(k))return Promise.resolve(k==='week'?rolling:quotes);
 latestCheck[k]=Date.now();
 return fetchingNow[k]=(async()=>{
  const validate=k==='spot'?verifySpot:verifyMarkets;
  let data,failed=false;
  try{
   const r=await fetch('/market?kind='+k,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9500)});
   if(!r.ok)throw Error();
   data=validate(await r.json());
   const tail=r.headers.get('X-Chart-Quotes');if(tail)try{keepQuotes(JSON.parse(tail))}catch{}
   if(k==='spot'?data.some(v=>marketTime()-v[0]>=300):marketTime()-marketEnd(data)>10800)throw Error()
  }catch{
   try{data=await readMarkets(k,fetch,Date.now(),keepQuotes)}catch{
    misses[k]++;failed=true;
    if(!data)return null
   }
  }
  if(!failed){const stale=k==='spot'?data.some(v=>marketTime()-v[0]>=300):marketTime()-marketEnd(data)>=10800;misses[k]=stale?misses[k]+1:0}
  if(k==='spot'){
   keepQuotes(data);return quotes
  }else{

   if(marketEnd(data)<Math.max(marketEnd(rolling),savedPack[0][143][0]))return null;
   const last=data.at(-1);
   if(!quotes||quotes.some(v=>v[0]<last[0]))try{keepQuotes(last.slice(3).map(p=>[last[0],p]))}catch{}
   const changed=JSON.stringify(data)!==JSON.stringify(rolling);
   if(!changed)return rolling;
   rolling=data;
   const view=dialog.open?dialog.dataset.view:'';
   if((phase==='home'||phase==='map')&&!school&&!match&&!board&&!lab&&!special&&!academyLap&&!dayRace){
    if(!view||['Inside the hills','Market data','Market Weather','Solana Circuit','Classroom','Settings','Race hub','Solo Grand Prix','Join a class','Class pilot'].includes(view)){
     installReadings(data);
     if(view==='Inside the hills')about();

    }else if($('battleCard')&&phase==='home'){
     const m=$('battleCard').dataset;installReadings(data);battleLobby(+m.mode,+m.poolid,true)
    }else if($('poolArt')&&!$('poolAsk').querySelector('[role=status]')&&!document.querySelector('[data-guess]:focus')&&dialog.querySelector('.acBand')?.textContent.includes('48')){
     const id=+(document.querySelector('[data-pool][aria-pressed=true]')?.dataset.pool||0);
     installReadings(data);poolLab(null,id)
    }
   }
   if(dayRace&&!dayRace.target&&!dayRace.started&&!dayRace.fresh&&dialog.open&&$('cupStatus')){home();daily()}
  }
  try{localStorage.setItem('gr-'+k,JSON.stringify(data))}catch{}
  watchMarket();return data
 })().catch(()=>null).finally(()=>{fetchingNow[k]=null})
}
function launchFeeds(){
 $('pulse').onclick=marketPage;
 restoreWeather();
 try{const r=verifyMarkets(JSON.parse(localStorage.getItem('gr-week')));if(marketEnd(r)>WEEK[143][0]){rolling=r;installReadings(r)}}catch{}
 try{quotes=verifySpot(JSON.parse(localStorage.getItem('gr-spot')))}catch{}
 const check=()=>{if(!document.hidden){watchMarket();syncMarket('spot');syncMarket('week')}};
 addEventListener('online',()=>{latestCheck.week=latestCheck.spot=0;misses.week=misses.spot=0;check()});
 addEventListener('pageshow',check);document.addEventListener('visibilitychange',check);
 liveTick=setInterval(check,1000);check()
}
async function freshPair(force=false){
 const data=await syncMarket('week',force);
 if(!data||marketTime()-marketEnd(data)>21600)throw Error('No common completed hour');
 return [data.map(r=>[r[0],r[3],r[1]]),data.map(r=>[r[0],r[4],r[2]])]
}
