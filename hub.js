// Fixed-step simulation for the real kart and a friend's replay. Only jump
// ticks and the launch decision are carried in a link. Derive stars and time.
function motorState(){
 return {x:0,z:0,vy:0,score:0,boost:0,slow:0,used:new Set(),hits:new Set(),bits:[],buffer:0,ticks:0,inputs:[],jumps:[],trace:[]}
}
function moveKart(a,k,n,dt,play){
 a.boost=Math.max(0,a.boost-dt);a.slow=Math.max(0,a.slow-dt);
 if(a.buffer>0&&a.z<=0){
  a.inputs.push(a.ticks);a.jumps.push(a.x);a.vy=690;a.buffer=0;
  if(play){tone(330);tone(550,.14,.06)}
 }
 a.ticks++;
 a.buffer-=dt;
 a.vy-=1600*dt;a.z=Math.max(0,a.z+a.vy*dt);if(a.z===0)a.vy=0;
 const speed=(a.slow?162:a.boost?440:300)+n*10+(n===2?24*Math.sin(a.x/360):n===3?16*Math.sin(a.x/150):0);
 if(play&&!k.found&&Math.abs(a.x-k.gem)<56&&a.z>53){k.found=true;a.lick=clock+.35;tone(997);tone(1490,.3,.08);burst(k.gem,k.ground(k.gem)-180,'#ff64d1')}
 
 a.x+=dt*speed*1.32;
 for(const p of k.pads)if(a.x>=p&&!a.used.has(p)){
  a.used.add(p);const hot=n===3&&p===k.rush;
  a.rush=hot||!!(a.rush&&a.boost>.82);a.boost=Math.max(a.boost,hot?1.25:.82);a.slow=0;
  if(play){tone(500);tone(820,.14,.08);burst(p,k.ground(p)-30,'#6dffff')}
 }
 for(const b of k.barriers)if(Math.abs(b-a.x)<44&&a.z<38&&!a.hits.has(b)){
   a.hits.add(b);a.slow=.75;a.boost=0;
   if(play){tone(135,.23,0,'triangle');burst(b,k.ground(b)-20,'#ff6747')}
 }
 for(const item of k.stars)if(!item.got&&(!item.air||a.z>28)&&Math.abs(item.x-a.x)<56&&Math.abs(item.y-(k.ground(a.x)-a.z-49))<64){
   item.got=true;a.score++;
   if(play){tone(850,.1);tone(1150,.12,.055);burst(item.x,item.y,sun)}
 }
 if((a.ticks-1)%4===0)a.trace.push([Math.round(a.x),Math.round(a.z)])
}
function reproduce(rows,n,boost,inputs){
 const k=makeCourse(rows,n,0),a=motorState();a.boost=boost?.7:0;
 let next=0;
 while(a.x<k.finish&&a.ticks<5100){
  if(inputs[next]===a.ticks){
   if(a.z>0)throw Error('Jump in air');
   a.buffer=.14;next++
  }
  moveKart(a,k,n,1/120,false)
 }
 if(a.x<k.finish||next!==inputs.length)throw Error('Invalid lap');
 return a
}

// Race Hub. No account, chat, named profiles or shared ranking.
let special=null,hubTimer=0;
const utcHour=()=>Math.floor(Date.now()/3600000);
const hourLevel=h=>[0,2,3][h%3];
const hourOffset=h=>(h*37)%97;
const hourText=h=>new Date(h*3600000).toISOString().slice(5,16).replace('T',' ')+' UTC';
function leaveHub(){
 clearInterval(hubTimer);
 if(special)level=special.old;
 special=null
}
function modeButton(id,icon,title,note){
 return '<button class="ticket" id="'+id+'">'+sticker(icon)+'<span><b>'+title+'</b><small>'+note+'</small></span></button>'
}
function raceHub(){
 home();
 panel('Race hub','<div class="tickets">'+
 '<button class="ticket" id="openSprint"><span><b>Minute race</b><small>Two days. One lap. Three questions.</small></span><canvas aria-hidden="true" id="hubSky" width="196" height="68"></canvas></button>'+
 modeButton('stormRace',3,'Beat my ghost','Set a lap for a friend to chase')+
 modeButton('hourRace',hourLevel(utcHour()),'Hourly race','One course for the hour')+
 modeButton('dayPuzzle',4,'Daily mystery','Read the hills. Reveal the source.')+
 modeButton('oldCup',1,'Daily cup','Collect stars and save your card')+
 '</div>',[['Home',home],['Market battle',()=>battleLobby()],['Pool race',()=>poolLab()],['Quick tour',tourIntro,true]]);
 hubArt();$('openSprint').onclick=()=>minuteLobby();
 $('hourRace').onclick=()=>hourLobby();
 $('dayPuzzle').onclick=mysteryLobby;
 $('stormRace').onclick=()=>ghostLobby();
 $('oldCup').onclick=()=>{home();daily()}
}
function beginSpecial(kind,asset,offset,n,rows=null,options={}){
 const old=level;
 lab={asset,offset,old,hidden:kind==='mystery'};
 level=n;
 special={kind,old,asset,offset,rows:rows||labRows(asset).slice(offset,offset+48),...options};
 start()
}
function mysteryData(day){
 // A cycle through all five sources, with a different 48-hour slice each day.
 return {asset:(day*3+1)%5,offset:(day*41+17)%97,n:day%2}
}
function mysteryLobby(){
 home();
 const day=Math.floor(Date.now()/86400000),m=mysteryData(day);
 const previous=save.mystery?.day===day?save.mystery:null;
 panel('Daily mystery','<div class="sealed"><b>?</b><strong>'+new Date(day*86400000).toISOString().slice(0,10)+' UTC</strong></div>'+
 '<h2>Which line are you racing?</h2><p>Find the tallest hill and compare the start with the finish. Solve both clues to uncover one of five price charts.</p>'+
 '<p class="details">'+(installed?utcLabel(WEEK.at(-1)[0]):'New puzzle at midnight UTC · Saved week')+'</p>'+
 (previous?'<p><b>Best today · '+previous.points+' / 30</b></p>':'')+credit(),
 [['Back',raceHub],['Race the mystery',()=>{const fresh=Math.floor(Date.now()/86400000);if(fresh!==day)return mysteryLobby();beginSpecial('mystery',m.asset,m.offset,m.n,null,{day})},true]])
}
function rememberMystery(points){
 const d=special.day;
 save.mystery={day:d,points:Math.max(points,save.mystery?.day===d?save.mystery.points:0)}
}
function parseHour(o,h){
 if(!Number.isInteger(o.slot)||o.slot!==h||!Number.isInteger(o.live)||o.live<h||o.live-h>23)throw Error('Missing hour');
 if(o.rows===null)return {h,rows:WEEK.slice(hourOffset(h),hourOffset(h)+48),archived:true};
 if(!Array.isArray(o.rows)||o.rows.length!==48||o.rows.some(([t,p,v],i)=>t!==(h-48+i)*3600||!(p>0)||!Number.isFinite(p)||!Number.isFinite(v)||v<0))throw Error('Bad readings');
 return {h,rows:o.rows,archived:false}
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
// Exact same UTC cutoff as the Worker. Never submit readings from a player
// to the shared cache. A replay is rejected if either feed changed.
async function getHour(h){
 const live=utcHour();
 if(h<live-23||h>live)throw Error('Expired slot');
 if(location.protocol==='file:')throw Error('Offline');
 let fallback;
 try{
  const r=await fetch('/hour?slot='+h,{signal:AbortSignal.timeout(6800),credentials:'omit',referrerPolicy:'no-referrer'});
  if(r.ok){
   const shared=parseHour(await r.json(),h);
   if(!shared.archived)return shared;
   fallback=shared
  }
 }catch{}
 try{
  const hit=JSON.parse(localStorage.grFreshHours||'{}')[h];
  if(hit)return {...parseHour({slot:h,live,rows:hit},h),direct:true}
 }catch{}
 try{
  const read=async u=>{
   const res=await fetch(u,{signal:AbortSignal.timeout(4800),credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('Feed unavailable');
   return res.json()
  };
  const [prices,pool]=await Promise.all([read(PRICE_URL),read(VOLUME_URL)]);
  const result=parseHour({slot:h,live,rows:selectHours(h,prices,pool)},h);
  try{
   const stored=JSON.parse(localStorage.grFreshHours||'{}');
   for(const slot of Object.keys(stored))if(+slot<live-23||+slot>live)delete stored[slot];
   stored[h]=result.rows;localStorage.grFreshHours=JSON.stringify(stored)
  }catch{}
  return {...result,direct:true}
 }catch{
  if(fallback)return fallback;
  throw Error('Feeds unavailable')
 }
}
function hourLobby(requested){
 home();
 const liveHour=utcHour(),h=requested??liveHour,n=hourLevel(h);
 panel('Hourly race','<div id="slotStatus" role="status"><p>Checking the shared track…</p></div>',[['Back',raceHub]]);
 const el=$('slotStatus');
 const active=()=>dialog.open&&el===$('slotStatus');
 const show=({rows,archived,direct=false,offline=false})=>{
  if(!active())return;
  if(liveHour!==utcHour())return hourLobby();
  const date=stamp(rows[0])+' – '+stamp(rows.at(-1))+' · '+new Date(rows.at(-1)[0]*1000).toISOString().slice(11,16)+' UTC';
  const key=lapId(rows,n),record=readLap(key);
  const k=makeCourse(rows,n,0);
  el.innerHTML='<div class="slotHead">'+sticker(n)+'<div><b>'+names[n]+'</b><br>'+hourText(h)+'</div></div>'+
    drawChart(k)+'<div class="edition">'+(archived?(offline?'Offline · saved course':'Saved course · fresh feed unavailable'):direct?'Direct from feeds · 48 hours':'Hourly update · verified 48 hours')+'</div>'+
    '<p class="details">SOL price · Orca SOL/USDC volume<br>'+date+'</p>'+
    (record?'<p>Best here · '+lapText(record)+'</p>':'')+
    '<p id="slotClock"></p>'+credit();
  const wrap=document.querySelector('dialog .actions');
  function action(name,cb,primary=false){
   const b=document.createElement('button');b.textContent=name;b.onclick=cb;if(primary)b.className='primary';wrap.appendChild(b)
  }
  if(h===liveHour)action('Last hour',()=>hourLobby(h-1));
  else action('This hour',()=>hourLobby());
  action(record?'Chase best':'Race!',()=>{
    if(liveHour!==utcHour())return hourLobby();
    clearInterval(hubTimer);
    beginSpecial('hour',0,hourOffset(h),n,rows,{h,archived,record})
  },true);
  const update=()=>{
   if(!active()){clearInterval(hubTimer);return}
   if(utcHour()!==liveHour)return hourLobby();
   const sec=Math.ceil(((liveHour+1)*3600000-Date.now())/1000);
   $('slotClock').textContent=h<liveHour?'Previous course':'Next course in '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
  };
  hubTimer=setInterval(update,1000);update()
 };
 getHour(h).then(show).catch(()=>{
  if(!active())return;
  show({...parseHour({slot:h,live:liveHour,rows:null},h),offline:true})
 })
}
function ghostLobby(n=3){
 home();
 panel('Beat my ghost','<img class="gp-strip" src="'+grandBanner()+'" alt="Three racing landscapes">'+
 '<h2>Set a lap. Send a challenge.</h2><p>Collect more stars than your friend. If you tie, the quicker kart wins.</p>'+
 '<label class="trackPick">Pick a world<select id="ghostWorld">'+names.slice(0,5).map((name,i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
 '<p class="details">At the finish, choose Challenge. Share the link with someone you know. No names or accounts.</p>'+credit(),
 [['Back',raceHub],['Set a lap',()=>{const i=+$('ghostWorld').value;beginSpecial('pace',i===1||i===3?1:0,[96,48,0,72,96][i],i)},true]])
}

function lapId(rows,n){
 let code=2166136261;
 for(const ch of JSON.stringify([n,rows]))code=Math.imul(code^ch.charCodeAt(0),16777619);
 return (code>>>0).toString(36)
}
function lapText(a){return a.score+' / 24 stars · '+(a.ticks/120).toFixed(2)+' s'}
function ahead(a,b){return a.score-b.score||b.ticks-a.ticks}
function readLap(key){
 try{
  const rec=JSON.parse(localStorage.grHours)[key];
  if(rec&&Array.isArray(rec.trace)&&Number.isInteger(rec.score)&&Number.isInteger(rec.ticks))return rec
 }catch{}
 return null
}
function storeHour(){
 const key=lapId(course.data,level);
 if(special.record&&ahead(run,special.record)<=0)return;
 const rec={score:run.score,ticks:run.ticks,trace:run.trace,seconds:run.ticks/120};
 special.record=rec;
 try{
  const records=JSON.parse(localStorage.grHours||'{}');
  records[key]=rec;
  localStorage.grHours=JSON.stringify(Object.fromEntries(Object.entries(records).slice(-25)))
 }catch{}
}
function lapChallenge(){
 if(special?.secret||special?.kind==='giant')return "";
 if(school||match||lab&&!special)return '';
 const asset=special?.asset??(currency()==='BONK'?1:0);
 const rows=labRows(asset),off=rows.findIndex(v=>v[0]===course.data[0][0]);
 const hour=special?.h&&!special.archived?special.h:0;
 const key=lapId(course.data,level);
 if(!hour&&(off<0||off>96||key!==lapId(rows.slice(off,off+48),level)))return '';
 if(level===4&&dayRace&&lapId(dayRace.compare,4)!==lapId(BONK.slice(off,off+48),4))return '';
 const payload=[level,asset,hour?0:off,hour,+!!run.rocket,...run.inputs].map(x=>x.toString(36)).join('.');
 return roomURL+(installed&&!hour?'?track='+marketEnd(installed):'')+'#ghost=1.'+key+'.'+payload
}
function shareLap(url,cup=null){
 const result=Array.from($('content').childNodes),title=dialog.dataset.view,oldScroll=dialog.scrollTop;
 const back=()=>{$('content').replaceChildren(...result);dialog.dataset.view=title;dialog.scrollTop=oldScroll};
 panel(cup?'Daily challenge':'Beat my ghost','<p><b>'+names[level]+'</b><br>'+(cup?cup.points+' / 27':lapText(run))+'</p><canvas id="friendCode" width="176" height="176" aria-label="Challenge link"></canvas>'+
 (cup?'<p class="details">Share your score and this course with a friend. The link expires at midnight UTC.</p>':'<p class="details">Anyone with the link can race this lap. It contains the course and moves only.'+(special?.h&&!special.archived?' Available until '+hourText(special.h+24)+'.':'')+'</p>')+
 '<input readonly id="friendLink" aria-label="Challenge link"><p role="status" id="copied"></p>',
 [['Back',back],['Copy link',async()=>{
  const input=$('friendLink'),status=$('copied');
  try{await navigator.clipboard.writeText(url);status.textContent='Copied! Send it to a friend.'}
  catch{input.focus();input.select();status.textContent='Select Copy to share the link.'}
 },true]]);
 $('friendLink').value=url;$('friendLink').onclick=e=>e.target.select();
 const canvas=$('friendCode');
 try{
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  const cells=qr.getModuleCount(),s=4;
  canvas.width=canvas.height=(cells+8)*s;
  const g=canvas.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle='#10192f';
  for(let i=0;i<cells;i++)for(let j=0;j<cells;j++)if(qr.isDark(i,j))g.fillRect((j+4)*s,(i+4)*s,s,s)
 }catch{canvas.hidden=true}
}
function decodeLap(code){
 if(code.length>290||!/^1\.[0-9a-z]{1,7}(?:\.[0-9a-z]{1,5}){5,54}$/.test(code))throw Error('Unrecognized link');
 const [,key,...args]=code.split('.');
 const [n,asset,offset,h,boost,...inputs]=args.map(t=>parseInt(t,36));
 if(n>5||asset>4||(n>1&&asset>1)||offset>96||boost>1||h>0&&(hourLevel(h)!==n||asset!==0||offset!==0)||inputs.some((v,i)=>v>5100||i>0&&v<=inputs[i-1]))throw Error('Bad run');
 return {key,n,asset,offset,h,boost,inputs}
}
async function openLap(code){
 home();
 panel('Ghost challenge','<p id="loadLap">Getting your opponent ready…</p>',[['Home',home]]);
 const el=$('loadLap'),active=()=>dialog.open&&el===$('loadLap');
 try{
  const {key,n,asset,offset,h,boost,inputs}=decodeLap(code);
  if(!h){
   const stamp=new URLSearchParams(location.search).get('track');
   let rows=null;
   if(stamp&&/^\d{10}$/.test(stamp)){
    rows=await syncMarket('week');
    if(String(marketEnd(rows))!==stamp)rows=verifyMarkets(await (await fetch('/market?kind=utc-'+stamp)).json())
   }
   if(!active())return;
   installReadings(rows)
  }
  const rows=h?(await getHour(h)).rows:labRows(asset).slice(offset,offset+48);
  if(!active())return;
  if(lapId(rows,n)!==key)throw Error('Changed course');
  const rival=reproduce(rows,n,boost,inputs);
  panel('Beat my ghost','<div class="slotHead">'+sticker(n)+'<b>'+names[n]+'</b></div>'+drawChart(makeCourse(rows,n,0))+
   '<h2>'+lapText(rival)+'</h2><p>Chase the see-through kart. More stars win. A tie goes to the faster lap.</p><p class="details">'+gpNames[asset]+' · '+stamp(rows[0])+' – '+stamp(rows[47])+' UTC</p>'+credit(),
   [['Home',home],['Race ghost',()=>beginSpecial('chase',asset,offset,n,rows,{rival,h}) ,true]])
 }catch{
  if(active())panel('Ghost unavailable','<p>This link is incomplete or the hourly course has expired. You can set a new lap.</p>',[['Home',home],['Set a lap',()=>ghostLobby(),true]])
 }
}
function secondClue(a){
 const first=chartState,q=question(course,level===0?1:0);
 panel('One more clue','<p><b>'+(a.right?'Correct! ':'First clue · ')+first.choices[first.answer]+'</b> · '+(first.n===0?'The peak falls in this third.':'Compare the first dot with the last.')+'</p>'+
 '<h2>'+q.ask+'</h2>'+drawChart(course)+'<p class="details">Mystery line · 48 hours · 3 bonus points</p>'+credit(),
 q.choices.map((name,i)=>[name,()=>{
  special.extra={q,i};
  if(i===q.answer){a.points+=3;tone(932)}
  specialResult(a)
 },true]))
}
function specialResult(a){
 const s=special;
 let label='',detail='',primary='Race Again',action=start;
 if(s.kind==='secret'||s.kind==='giant'){label=s.kind==='giant'?Giants.places[s.giant].name:PitRewards.find(s.secret).name;detail=gpNames[s.asset]+' · '+stamp(course.data[0])+' – '+stamp(course.data.at(-1))+' UTC'}else if(s.kind==='hour'){
  const best=s.record;
  label=!best?'First lap':ahead(run,best)>0?'New best!':'Hourly race';
  storeHour();detail='<b>Best · '+lapText(s.record)+'</b>';primary='Chase best'
 }else if(s.kind==='mystery'){
  if(!s.extra)return secondClue(a);
  rememberMystery(a.points);persist();label='Mystery revealed';
  const cards=['Solana · SOL','Bonk · BONK','Bitcoin · BTC','Ethereum · ETH','PAX Gold · PAXG'];
  detail='<b>'+cards[s.asset]+'</b> · '+stamp(course.data[0])+' – '+stamp(course.data.at(-1))+' UTC';
  primary='Race hub';action=raceHub
 }else if(s.rival){
  const delta=ahead(run,s.rival);label=delta>0?'You win!':delta<0?'Ghost wins!':'Dead heat!';
  detail='Ghost · '+lapText(s.rival);primary='Race Again'
 }else{label='Lap recorded';detail='More stars win. Faster time breaks a tie.'}
 awardLap(run,a.points,Number(a.right&&!chartState.tried)+Number(s.kind==='mystery'&&s.extra.q.answer===s.extra.i));
 const link=lapChallenge();
 panel(label,'<div class="lapResult"><h2>You · '+lapText(run)+'</h2><p>'+detail+'</p>'+evidence(chartState)+'<p><b>'+(a.right?'Correct! ':'Answer · ')+chartState.choices[chartState.answer]+'</b> · '+chartState.explain+'</p>'+
 (s.kind==='mystery'?'<p><b>'+(s.extra.q.answer===s.extra.i?'Correct! ':'Second clue · ')+s.extra.q.choices[s.extra.q.answer]+'</b> · '+s.extra.q.explain+'</p><p>Today · '+a.points+' / 30 &nbsp; Best · '+save.mystery.points+'</p>':'')+'</div>',
 [['Home',home],['Race Recap',replayLap],...(link?[['Challenge',()=>shareLap(link),true]]:[]),[primary,action,!link&&s.kind!=='giant'],...(s.kind==='giant'?[['Giant Clash',()=>Giants.menu(s.giant)],['Next arena',()=>Giants.go((s.giant+1)%Giants.places.length),true]]:[])])
 pitReceipt(run,dialog.querySelector('.lapResult'))
}
function eventHash(){
 const f=location.hash;
 if(f.startsWith('#ghost='))openLap(f.slice(7));
 else if(f==='#hourly')hourLobby();
 else if(f==='#mystery')mysteryLobby();
 else if(f==='#ghost')ghostLobby();
 else if(['#rewards','#shop','#missions','#collection'].includes(f)){home();pitPage(f==='#missions'?'tasks':f==='#collection'?'book':'shop')}
 else if(/^#clash(?:-[1-7])?$/.test(f))Giants.menu(f.length>6?Number(f.at(-1))-1:0)
 else if(f==='#hub')raceHub()
 else if(f==='#minute')minuteLobby()
 else if(f==='#island')minuteIsland()
 else if(f==='#coins')minutePick()
 else if(f==='#report')minuteReport()
 else if(f==='#weather')marketPage()
 else if(f==='#circuit')openCircuit()
 else if(f==='#cup'){home();daily()}
 else if(f.startsWith('#cup=')){home();openCup(f.slice(5))}
 else if(f==='#battle')battleLobby()
 else if(f==='#tour')tourIntro()
 else if(f==='#developer'){home();developerPage()}
 else if(f==='#pools')poolLab()
 else if(f==='#academy')academyCase()
 else if(f==='#detective')academyCase(6)
 else if(f==='#week')academyPlan()
 else if(f==='#passport')academyPassport()
 else if(f==='#teacher')academyKit()
 else if(f==='#pilot')pilotHome()
 else if(f==='#solo')soloGrid()
 else if(/^#join=[A-Z2-9]{8}$/.test(f))pilotJoin(f.slice(6))
}

