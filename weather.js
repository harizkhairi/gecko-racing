// Weather measures the last 24 complete intervals, never a forecast.
// A pair of charts can refresh the report while a different race feed is missing.
let weatherPair=null,weatherView=null,networkView=null;
function validPair(rows,now=Date.now()){
 if(!Array.isArray(rows)||rows.length!==49||rows.at(-1)[0]*1000>now+60000||rows.some((r,i)=>!Array.isArray(r)||r.length!==3||!Number.isSafeInteger(r[0])||r[0]%3600||i&&r[0]!==rows[i-1][0]+3600||r.some(v=>!Number.isFinite(v)||v<=0)))throw Error('Price history incomplete');
 return rows
}
function acceptWeather(markets,now){
 const parts=[2,4].map(i=>new Map(markets[i].prices.map(([t,p])=>[t/1000,p])));
 const end=Math.floor(now/3600000)*3600;
 for(let t=end;t>=end-18000;t-=3600){
  if(!parts.every(m=>m.has(t)))continue;
  const pair=validPair(Array.from({length:49},(_,i)=>{const x=t+(i-48)*3600;return [x,...parts.map(m=>m.get(x))]}),now);
  if(weatherPair&&weatherPair[48][0]>t)return;
  weatherPair=pair;
  try{localStorage.setItem('gr-weather',JSON.stringify(pair))}catch{}
  return
 }
}
function restoreWeather(){
 try{seaRows=validSeaPair(JSON.parse(localStorage.getItem('gr-sea-pair')))}catch{}
 try{weatherPair=validPair(JSON.parse(localStorage.getItem('gr-weather')))}catch{}
 for(const k of networkKeys)try{seaData[k]=verifyNetwork(k,JSON.parse(localStorage.getItem('gr-'+k)))}catch{}
}
function weatherStats(rows){
 const curve=(j,start)=>{
  const values=rows.slice(start,start+25).map(r=>100*(r[j]/rows[start][j]-1));
  const range=Math.round(100*(Math.max(...values)-Math.min(...values)));
  return {values,range,change:Math.round(values[24]*100)}
 };
 const sol=curve(1,24),btc=curve(2,24),prior=curve(1,0);
 return {rows,sol,btc,prior,sky:sol.range<200?0:sol.range<500?1:2,t:rows[48][0]}
}
function weatherNow(){
 const t=marketEnd(rolling)||savedPack[0][143][0];
 const rows=weatherPair&&weatherPair[48][0]>t?weatherPair:rolling?rolling.slice(-49).map(r=>[r[0],r[3],r[5]]):savedPack[0].slice(-49).map(([x,p],i)=>[x,p,savedPack[2][95+i]]);
 return weatherStats(rows)
}
const wxLabel=['Clear skies','Cloudy','Thunderstorms'];
const wxPct=(v,sign=false)=>(sign&&v>0?'+':'')+(v/100).toFixed(2)+'%';
function wxTime(t){
 return '<span>'+(marketTime()-t>=10800||t===savedPack[0][143][0]?'Saved data':'Track through')+'</span> · <bdi>'+utcLabel(t)+'</bdi>'
}
function marketPage(){
 home();
 panel('Market Weather','<section class="harbor" id="wxPage">'+
 '<div class="skyline"><b id="skyName"></b><bdi> SOL · 24H </bdi><time id="wxClock" dir="ltr" translate="no"></time></div>'+
 '<canvas id="wxSky" width="240" height="72" aria-label="Compare the two lines"></canvas>'+
 '<input type="range" aria-label="Prices at the selected hour" dir="ltr" id="wxIndex" min="0" max="24" value="24">'+
 '<div translate="no" dir="ltr" id="wxHour"></div><div class="wxScore" id="wxResult"></div>'+
 '<div class="wxCaption" id="wxSummary"></div><div class="wxSmall" id="wxStamp"></div>'+
 '<details><summary>How to read this</summary><p>Each line starts at zero. The price range is the gap from low to high as a percentage of the starting price.</p><p>The sky shows the SOL range. Clear below 2%, cloudy from 2% to under 5%, stormy from 5%.</p><p>Past prices only. This is not a forecast.</p></details>'+
 '<div class="wxLinks"><button id="wxAll">All prices</button><button id="wxCircuit">Solana Circuit</button><button id="wxDay">Daily cup</button></div>'+credit(false)+'</section>',
 [['Home',home],['Market battle',()=>battleLobby(),true]]);
 $('wxAll').onclick=allPrices;$('wxCircuit').onclick=()=>openCircuit();$('wxDay').onclick=()=>{home();daily()};
 const input=$('wxIndex');
 input.oninput=()=>wxRead(+input.value);
 $('wxSky').onclick=e=>{const rect=e.target.getBoundingClientRect();input.value=cap(R(((e.clientX-rect.left)/rect.width*240-12)/9),0,24);input.oninput()};
 weatherView=null;watchMarket();animateHarbor('wxSky')
}
function showWeather(w){
 weatherView=w;
 $('skyName').textContent=wxLabel[w.sky];
 const {sol,btc,prior}=w;
 const m=(a,b)=>a>b?0:a<b?1:2;
 const line=['SOL swung more than BTC.','BTC swung more than SOL.','Both prices swung equally.'][m(sol.range,btc.range)];
 const prev=['Wider than the previous day.','Narrower than the previous day.','Same range as the previous day.'][m(sol.range,prior.range)];
 $('wxResult').innerHTML='<span></span><b class="wxSol">SOL</b><b class="wxBtc">BTC</b>'+['Price change','Price range'].map((s,i)=>'<span>'+s+'</span>'+[sol,btc].map(p=>'<bdi>'+wxPct(i?p.range:p.change,!i)+'</bdi>').join('')).join('');
 $('wxSummary').innerHTML='<b>'+line+'</b><div><bdi>SOL</bdi> · <span>Price range</span> · <span>Previous 24 hours</span> <bdi>'+wxPct(prior.range)+'</bdi></div><span>'+prev+'</span>';
 $('wxStamp').innerHTML=wxTime(w.t);
 wxRead(+$('wxIndex').value)
}
function wxRead(i){
 const [t,s,b]=weatherView.rows[i+24];
 const txt=utcLabel(t)+'  ·  SOL '+priceText(s)+'  ·  BTC '+priceText(b);
 $('wxHour').textContent=txt;$('wxIndex').setAttribute('aria-valuetext',txt);
 harborFrame($('wxSky'),0)
}
function watchWeather(now){
 if(!$('home').hidden){
  const sky=weatherNow().sky,mark=$('wxIcon');
  if(mark.dataset.sky!==String(sky)){mark.dataset.sky=sky;const old=c;try{c=mark.getContext('2d');c.clearRect(0,0,32,22);weatherIcon(15,11,sky)}finally{c=old}}
 }
 if(!dialog.open)return;
 if($('wxPage')){
  $('wxClock').textContent=new Date().toISOString().slice(11,19)+' UTC';
  const w=weatherNow(),id=JSON.stringify(w.rows)+(now-w.t>=10800);
  if(weatherView?.id!==id)showWeather({...w,id})
 }
 if($('seaPage'))updateCircuit()
}
function weatherIcon(x,y,sky){
 if(sky!==2){
  for(let j=0;j<8;j++){const a=j*Math.PI/4;line(x+cos(a)*8,y+sin(a)*8,x+cos(a)*10,y+sin(a)*10,46)}
  oval(x,y,6,6,45);oval(x,y-1,6,5,46);box(x-3,y-4,4,2,47)
 }
 if(sky){
  const col=sky===2?62:55;
  oval(x+2,y-2,6,5,col);oval(x-5,y,5,3,col);oval(x+9,y,4,3,col);
  box(x-9,y,22,3,col);box(x-8,y+3,19,2,sky===2?4:13);
  if(sky===2){line(x+1,y+1,x-2,y+6,46,2);box(x-1,y+5,5,2,46);line(x+2,y+6,x,y+9,46,2)}
 }
}
function animateHarbor(id){
 const target=$(id);let last=-100;
 function loop(ms){
  if(!dialog.open||target!==$(id))return;
  if(ms-last>=66){harborFrame(target,reduced?0:ms/1000);last=ms}
  if(!reduced)requestAnimationFrame(loop)
 }
 loop(0)
}
function harborFrame(el,time){
 const old=c;
 try{
  c=el.getContext('2d');c.imageSmoothingEnabled=false;
  const w=weatherView,sea=el.id==='seaSky',sky=sea?0:w.sky;
  const palette=[[10,11,12,13,14],[4,62,13,14,63],[1,2,3,17,18]][sky];
  palette.forEach((color,i)=>box(0,i*12,240,13,color));
  
  for(let i=0;i<7;i++){
   const x=mod(i*97-time*(1+i%3),310)-38,y=9+(i*7)%27;
   oval(x,y,9,2,sky===2?3:14);oval(x+6,y-2,7,4,sky===2?3:14);box(x-15,y,36,2,sky===2?3:14)
  }
  if(!sea)weatherIcon(204,13,sky);
  if(sky===2)for(let i=0;i<60;i++){const x=mod(i*31-time*11,241),y=mod(i*17+time*43,56);line(x,y,x-1,y+2,4)}
  box(0,55,240,17,sky===2?8:18);box(0,55,240,2,sky===2?18:20);
  for(let i=0;i<30;i++)box(mod(i*73-time*3,260)-10,57+i*9%15,3+i%8,1,sky===2?17:11);
  if(sea){drawFleet(networkView,time,0,240,58);return}
  for(let i=0;i<240;i++){
   const h=F(2+8*Math.pow(.5+.5*cos(i/16),3)+2*sin(i/3));
   box(i,72-h,1,h,25);box(i,71-h,1,2,27)
  }
  const data=[w.sol.values,w.btc.values],all=data.flat(),low=Math.min(...all),span=Math.max(...all)-low||1;
  const y=v=>R(51-(v-low)/span*42),x=i=>12+i*9;
  for(let j=0;j<240;j+=5)box(j,y(0),3,1,sky===2?62:4);
  const at=+$('wxIndex').value;
  box(x(at),4,1,54,sky===2?55:1);
  data.forEach((a,j)=>{
   const color=j?34:25;
   for(const thick of [4,2])for(let i=1;i<=24;i++){
    const off=thick/2;line(x(i-1)-off,y(a[i-1])-off,x(i)-off,y(a[i])-off,thick===4?7:color,thick)
   }
   const h=y(a[at]);oval(x(at),h,4,4,0);oval(x(at),h,3,3,7);oval(x(at),h,2,2,j?35:27)
  })
 }finally{c=old}
}

// Read network metrics only while the circuit is open. Pin scenery at launch.
const seaData={},seaChecks={},seaBusy={};
async function checkSea(k){
 const now=Date.now(),ttl=k==='activity'?60000:300000;
 if(location.protocol==='file:'||seaBusy[k]||now-(seaChecks[k]||0)<ttl||now-(seaData[k]?.time||0)<ttl)return;
 seaChecks[k]=now;seaBusy[k]=true;
 try{
  let data;
  try{
   const r=await fetch('/market?kind='+k,{signal:AbortSignal.timeout(7800),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});
   if(!r.ok||r.status===204)throw Error();
   data=verifyNetwork(k,await r.json());
   if(now-data.time>ttl*2)throw Error()
  }catch{
   try{data=await readNetwork(k)}catch{}
  }
  if(data&&data.time>(seaData[k]?.time||0)){
   seaData[k]=data;try{localStorage.setItem('gr-'+k,JSON.stringify(data))}catch{}
  }
 }finally{seaBusy[k]=false;if(dialog.open&&$('seaPage'))updateCircuit()}
}
function openCircuit(pool=0){
 home();networkView=null;
 panel('Solana Circuit','<section class="harbor" id="seaPage" data-p="'+pool+'">'+
 '<div class="skyline"><b>Solana network</b><bdi translate="no">MAINNET</bdi></div>'+
 '<canvas id="seaSky" width="240" height="72" aria-hidden="true"></canvas>'+
 '<div class="wxSmall" id="seaStats"></div>'+
 '<div class="wxLinks">'+[0,1].map(i=>'<button data-ship="'+i+'">'+poolName(i)+'</button>').join('')+'</div>'+
 '<div id="seaReport"></div>'+
 '<details><summary>More about this circuit</summary><p>The boats show network activity. More transactions mean more boats. Faster slots move them faster.</p><p>A slot is a chance to add a block. The numbers average five recent samples. Votes are excluded.</p><p>Bigger islands mean more money in the pool. The busiest trading hours place the boosts.</p><p>Trading volume is the value traded in one day. Liquidity is the value held in the pool when checked.</p><p>The scenery never changes your speed.</p><a target="_blank" rel="noreferrer" href="https://solana.com/docs/rpc/http/getrecentperformancesamples">Solana RPC</a></details>'+credit()+'</section>',
 [['Home',home],['Market Weather',marketPage],['Solana Island',minuteIsland],['Race the circuit',()=>{
  const frozen=networkView;
  home(true);academyLap={old:level,pool:frozen.pool,offset:96,sea:frozen};level=0;start()
 },true]]);
 dialog.querySelectorAll('[data-ship]').forEach(el=>el.onclick=()=>{$('seaPage').dataset.p=el.dataset.ship;updateCircuit()});
 updateCircuit();animateHarbor('seaSky')
}
function updateCircuit(){
 const page=$('seaPage'),pool=+page.dataset.p;
 for(const k of networkKeys)checkSea(k);
 const a=seaData.activity,l=seaData['liquidity'+pool],now=Date.now(),stat=a&&now-a.time<86400000?circuitStats(a):null;
 const flag=(d,ttl)=>d?now-d.time>=ttl?'Last known':'Checked at':'';
 const time=(d,ttl)=>'<div class="wxSmall"><span>'+flag(d,ttl)+'</span> · <bdi>'+utcLabel(d.time/1000)+'</bdi></div>';
 const pair=latestSeaPair(),rows=pair[pool],t=rows.at(-1)[0],sum=r=>r.reduce((s,x)=>s+x[2],0);
 const recent=sum(rows.slice(-24)),prev=sum(rows.slice(-48,-24));
 const id=[pool,t,marketTime()-t>=10800,recent,prev,a?.time,flag(a,120000),stat?.slot,l?.time,flag(l,600000),!!seaBusy.activity].join('/');
 if(networkView?.id===id)return;
 networkView={id,pool,stat,reserve:l?.usd,courseRows:pair[0].slice(-48).map(([t,p],i)=>[t,p,rows[i+96][2]])};
 page.querySelectorAll('[data-ship]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.ship===pool));
 const metric=(s,v)=>'<div class="wxMetric"><span>'+s+'</span><bdi translate="no">'+v+'</bdi></div>';
 $('seaStats').innerHTML=stat?metric('Transactions per second',Math.round(stat.tx).toLocaleString('en-US'))+metric('Slots per second',stat.speed.toFixed(2))+
 '<div translate="no">Solana RPC · #'+stat.slot+'</div>'+time(a,120000):seaBusy.activity?'Checking network…':'Network data unavailable. You can still race.';
 $('seaReport').innerHTML='<a href="'+poolURL(pool)+'" target="_blank" rel="noreferrer">Orca · '+poolName(pool)+'</a>'+
 metric('Pool liquidity',l?volumeText(l.usd):'—')+(l?time(l,600000):'')+
 metric('Trading volume','24H · '+volumeText(recent))+
 metric('Previous 24 hours',volumeText(prev))+(recent>2*prev&&prev>0?'<b>More than double the previous day.</b>':'')+
 '<div class="wxSmall">'+wxTime(t)+'</div>';
 harborFrame($('seaSky'),0)
}
function drawFleet(data,t,drift,W,y){
 const {stat,reserve,pool}=data;
 if(reserve>0){
  const r=cap(R(3+Math.sqrt(reserve/10000)),4,47);
  for(let i=0;i<3;i++){
   const x=mod(82+i*119-drift*.08,W+100)-50;
   oval(x,y,r,3,25);oval(x,y-2,r-1,3,21);oval(x,y-4,R(r*.7),3,27);
   for(let j=-1;j<=1;j++){
    const h=5+R(r/5)+j*2,b=x+j*R(r*.52);
    line(b,y-5,b-2,y-h-5,42,2);
    for(let p=-1;p<=1;p++){
     line(b-2,y-h-6,b-2+p*6,y-h-8,25,2);line(b-2+p*6,y-h-8,b-2+p*8,y-h-5,26,2)
    }
   }
  }
 }
 if(!stat)return;
 const n=cap(Math.ceil(stat.tx/300),0,10);
 for(let i=0;i<n;i++){
  const x=R(mod(35+i*(W+40)/n+t*(4+stat.speed*2)*(i%2?1.3:1)-drift*.12,W+40)-20);
  const h=y+2+(i*5%10)+R(sin(t*3+i));
  box(x-14,h+1,16,1,14);box(x-6,h-1,14,2,24);box(x-4,h+1,10,1,25);
  box(x,h-12,1,11,24);
  for(let j=0;j<8;j++){
   box(x+1,h-11+j,1+F(j*.6),1,7);
   if(j>1)box(x-1-F(j*.65),h-11+j,1+F(j*.65),1,pool?59:46)
  }
 }
}

// A missing ETH or PAXG chart must not stall a Solana challenge.
let seaRows=null;
function validSeaPair(pair,now=Date.now()){
 if(!Array.isArray(pair)||pair.length!==2)throw Error();
 pair.forEach(rows=>{
  if(!Array.isArray(rows)||rows.length!==144||rows[143][0]*1000>now+60000||rows.some((r,i)=>!Array.isArray(r)||r.length!==3||!Number.isSafeInteger(r[0])||r[0]%3600||i&&r[0]-rows[i-1][0]!==3600||!Number.isFinite(r[1])||r[1]<=0||!Number.isFinite(r[2])||r[2]<0))throw Error();
  for(let j=1;j<=2;j++){
   let equal=0;
   for(let i=1;i<rows.length;i++){
    equal=rows[i][j]===rows[i-1][j]?equal+1:0;
    if(equal>=47)throw Error()
   }
  }
 });
 if(pair[0][143][0]!==pair[1][143][0])throw Error();
 return pair
}
function acceptSea(markets,now){
 const pools=markets.slice(0,2).map(m=>new Map(m.data.attributes.ohlcv_list.map(a=>[a[0]+3600,a[5]])));
 const charts=markets.slice(2,4).map(m=>new Map(m.prices.map(a=>[a[0]/1000,a[1]])));
 const end=Math.floor(now/3600000)*3600;
 for(let t=end;t>=end-18000;t-=3600){
  if(![...pools,...charts].every(m=>m.has(t)))continue;
  if(seaRows&&marketEnd(seaRows[0])>=t)return;
  seaRows=validSeaPair(charts.map((p,i)=>Array.from({length:144},(_,n)=>{const h=t+(n-143)*3600;return [h,p.get(h),pools[i].get(h)]})),now);
  try{localStorage.setItem('gr-sea-pair',JSON.stringify(seaRows))}catch{}
  return
 }
}
function latestSeaPair(){
 const pair=rolling?[3,4].map(i=>rolling.map(r=>[r[0],r[i],r[i-2]])):savedPack.slice(0,2);
 return seaRows&&marketEnd(seaRows[0])>marketEnd(pair[0])?seaRows:pair
}
