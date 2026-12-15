// Minute race. UTC selects the daily pairing. All three questions use one frozen snapshot.
function minuteFacts(pair){
 const [a,b]=pair.curves, last=a.values.at(-1);
 const round=x=>Math.round(x*100)/100;
 const peak=pair.pads.map(i=>pair.pool[i][2]);
 return [
  {name:'Range',ask:'Which line has the wider swing?',hint:'Compare the gaps between each line’s high and low dots.',choices:['Latest','Previous','Same'],answer:battleAnswer(pair,3),why:[a,b].map(s=>round(s.span).toFixed(2)+'%').join(' vs ')},
  {name:'Direction',ask:'Where did the yellow line finish?',hint:'Compare the last yellow point with the dotted starting line.',choices:['Higher','Lower','Same'],answer:!round(last)?2:last>0?0:1,why:(round(last)>0?'+':'')+round(last).toFixed(2)+'%'},
  {name:'Volume',ask:'Which half had the busiest hour?',hint:'Each bar shows how much was traded in the pool in one hour. Find the tallest bar.',choices:['First 12','Last 12','Same'],answer:peak[0]===peak[1]?2:peak[0]>peak[1]?0:1,why:peak.map(usd).join(' vs ')}
 ]
}
const minuteStore='gecko-minute-v1',minuteDay=()=>Math.floor(Date.now()/86400000);
function minuteWeek(log,day){
 if(!Array.isArray(log))return [];
 const seen=new Set();
 return log.filter(r=>{
  if(!Array.isArray(r)||r.length!==2||!r.every(Number.isSafeInteger)||r[0]>day||r[0]<=day-7||r[1]<0||r[1]>7||seen.has(r[0]))return false;
  seen.add(r[0]);return true
 }).sort((a,b)=>a[0]-b[0])
}
function minuteLog(day,entry){
 try{
  const list=minuteWeek(JSON.parse(localStorage.getItem(minuteStore)||'[]'),day);
  if(entry&&!list.some(r=>r[0]===entry[0]))list.push(entry);
  const clean=minuteWeek(list,day);
  localStorage.setItem(minuteStore,JSON.stringify(clean));return clean
 }catch{return null}
}
if(typeof module!=='undefined')module.exports={minuteFacts,minuteWeek};
const minuteCoins=['Solana','Bonk','Bitcoin','Ethereum','PAX Gold'];
function minuteLobby(asset,pool){
 home();
 const day=minuteDay(),daily=asset===undefined;
 if(daily){asset=day%5;pool=day%2}
 const rows=labRows(asset),data=labRows(pool);
 const pair={...battlePair(rows.slice(-24),rows.slice(-48,-24),data.slice(-24)),mode:3,source:pool,names:['LATEST','PRIOR'],minute:{asset,day,daily}};
 minuteStep(pair,[],null)
}
function minuteChart(pair,i){
 const legend='<div class="mnLegend"><span>Latest</span><span>Previous</span></div>';
 if(i!==2)return '<div class="mnPlot">'+legend+matchPlot(pair)+'</div>';
 const max=Math.max(1,...pair.pool.map(r=>r[2]));
 return '<div class="mnPlot"><div class="mnLegend"><span>First 12</span><span>Last 12</span></div><svg class="bPlot" role="img" aria-label="Hourly trading volume" viewBox="0 0 380 98"><path d="M190 4V94" stroke="#8597b5" stroke-dasharray="3 4"/>'+pair.pool.map((r,k)=>{
  const h=84*r[2]/max;
  return '<rect x="'+(10+k*15+(k>=12?4:0))+'" y="'+(90-h)+'" width="11" height="'+h+'" fill="'+(k<12?'#ffda55':'#71eedd')+'"/>'
 }).join('')+'</svg></div>'
}
function minutePanel(title,html,buttons){
 panel(title,'<div class="mn">'+html+'</div>',buttons);
 const h=$('heading');h.tabIndex=-1;h.focus({preventScroll:true})
}
function minuteStep(pair,answers,times){
 const i=answers.length,q=minuteFacts(pair)[i],{asset,daily,day}=pair.minute;
 const done=daily&&minuteLog(minuteDay())?.some(r=>r[0]===day);
 const actions=i?[['Home',home]]:[['Race hub',raceHub],['Change track',minutePick],['My week',minuteReport]];
 minutePanel('Minute race','<div class="mnTop"><span>'+(daily&&!done?'Daily challenge':'Practice')+'</span><bdi>'+gpNames[asset]+' · '+poolName(pair.source)+'</bdi><bdi>'+(i+1)+' / 3</bdi></div>'+
 '<h2>'+q.ask+'</h2><div>'+q.hint+'</div>'+minuteChart(pair,i)+
 '<div class="mnRow">'+q.choices.map((v,j)=>'<button data-pick="'+j+'">'+v+'</button>').join('')+'</div>'+
 (i===0?'<p>Pick to race. Tap to jump on top. The computer races the previous day below.</p>':i===1?'<p>Both lines start at 0%. Read the change from the start.</p>':'<p>The busiest hour in each half put a boost on both roads.</p>')+
 '<button id="mnRead">Inspect hours</button>'+raceStamp(pair)+credit(),actions);
 $('mnRead').onclick=()=>minuteRead(pair,()=>minuteStep(pair,answers,times));
 // Let the player opt in to a newer chart while reading a question. Never move its answer.
 if(!i&&!battle){
  const btn=document.createElement('button');
  btn.id='mnNew';btn.hidden=true;btn.textContent='Use newer prices';
  $('mnRead').after(btn);
  btn.onclick=()=>daily?minuteLobby():minuteLobby(asset,pair.source);
  paintBanner=()=>{btn.hidden=marketEnd(rolling)<=pair.pool.at(-1)[0]}
 }
 dialog.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
  const ans=+b.dataset.pick;
  if(!i){leaveBattle();return startBattle(pair,ans)}
  const next=answers.concat(ans);
  if(i===1)return minuteStep(pair,next,times);
  const bits=minuteFacts(pair).reduce((a,q,k)=>a|((q.answer===next[k]?1:0)<<k),0);
  let note='Practice';
  if(daily&&!done&&day===minuteDay()){
   const log=minuteLog(day,[day,bits]);
   note=log?'Saved on this device':'Storage unavailable'
  }
  minuteFinish(pair,next,times,note)
 })
}
function minuteFlag(b){
 phase='result';$('controls').hidden=$('pause').hidden=true;
 minuteStep(b.pair,[b.guess],b.racers.map(r=>r.endTime.toFixed(2)))
}
function minuteFinish(pair,answers,times,note){
 const facts=minuteFacts(pair),score=facts.filter((q,i)=>q.answer===answers[i]).length;
 awardLap(battle,5,score);
 minutePanel('Race Recap','<div class="mnTop"><span>'+note+'</span><bdi>'+gpNames[pair.minute.asset]+'</bdi><bdi>'+score+' / 3</bdi></div>'+
 '<div class="mnTime" dir="ltr">YOU '+times[0]+'s &nbsp; • &nbsp; CPU '+times[1]+'s</div>'+
 facts.map((q,i)=>'<div class="mnFact"><b>'+(answers[i]===q.answer?'✓ ':'✕ ')+q.name+'</b><bdi>'+q.why+'</bdi><div><span>Your pick</span> · <span>'+q.choices[answers[i]]+'</span> &nbsp; <span>Answer</span> · <strong>'+q.choices[q.answer]+'</strong></div></div>').join('')+
 '<p>A wide swing can still end near the start. The tallest bar tells you when people traded the most.</p>'+raceStamp(pair)+credit(),
 [['Inspect hours',()=>minuteRead(pair,()=>minuteFinish(pair,answers,times,note))],['My week',minuteReport,true],['Race Again',()=>minuteStep(pair,[],null)],['Home',home]])
 pitReceipt(battle,dialog.querySelector('.mnTime'))
}
function minuteRead(pair,back){
 const {asset}=pair.minute;
 const max=Math.max(1,...pair.pool.map(r=>r[2]));
 const bars='<svg class="bPlot mnBars" viewBox="0 0 380 44" role="img" aria-label="Hourly trading volume">'+pair.pool.map((r,k)=>{
  const h=r[2]*34/max;
  return '<rect x="'+(6+356*k/23)+'" y="'+(39-h)+'" width="12" height="'+h+'" fill="'+(pair.pads.includes(k)?'#ffda55':'#71eedd')+'"/>'
 }).join('')+'<path id="mnGuide" stroke="#fff9de" stroke-width="2"/></svg>';
 minutePanel('Inspect hours',minuteChart(pair,0).replace('</svg>','</svg>'+bars)+
 '<input type="range" min="0" max="23" value="'+pair.pads[0]+'" aria-label="Hour" id="mnHour" dir="ltr">'+
 '<div id="mnAt" aria-live="polite"></div><div class="mnRow">'+pair.pads.map((k,j)=>'<button data-go="'+k+'">Boost '+(j+1)+'</button>').join('')+'</div>'+
 '<p>Bars show the hour before each price. Yellow marks the biggest trade volume in each half.</p>'+
 '<div class="mnLinks"><a target="_blank" rel="noreferrer" href="https://www.coingecko.com/en/coins/'+priceIds[asset]+'">'+gpNames[asset]+'</a> · <a target="_blank" rel="noreferrer" href="'+poolURL(pair.source)+'">Orca · '+poolName(pair.source)+'</a></div>'+credit(),[['Back',back,true]]);
 const slide=$('mnHour');
 slide.oninput=()=>{
  const i=+slide.value;
  $('mnGuide').setAttribute('d','M'+(12+i*356/23)+' 0v41');
  $('hourMarker').setAttribute('d','M'+(12+i*356/23)+' 5v88');
  $('mnAt').innerHTML=pair.curves.map((s,j)=>'<div class="mnTop"><span>'+(j?'Previous':'Latest')+'</span><bdi>'+utcLabel(s.rows[i][0])+'</bdi><bdi>'+priceText(s.rows[i][1])+'</bdi></div>').join('')+
   '<div class="mnTop"><span>Volume</span><bdi>'+usd(pair.pool[i][2])+'</bdi><span>'+(pair.pads.includes(i)?'Boost':'')+'</span></div>'
 };
 slide.oninput();
 dialog.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>{slide.value=el.dataset.go;slide.oninput()})
}
function minutePick(){
 home();
 minutePanel('Change track','<input type="search" id="mnSearch" placeholder="SOL, Bitcoin, BONK…" aria-label="Search coins" autocomplete="off">'+
 '<div id="mnList">'+minuteCoins.map((v,i)=>'<button data-coin="'+i+'"><span>'+v+'</span><bdi>'+gpNames[i]+'</bdi></button>').join('')+'<p id="mnEmpty" hidden>No matching tracks</p></div>'+
 '<h2>Solana boosts</h2><div class="mnRow">'+[0,1].map(p=>'<button aria-pressed="'+(p===0)+'" data-pump="'+p+'">'+poolName(p)+'</button>').join('')+'</div><p>Choose a pool, then tap a coin to practice.</p>'+credit(),
 [['Back',()=>minuteLobby()],['Solana Island',minuteIsland,true]]);
 let pool=0;
 const all=[...dialog.querySelectorAll('[data-coin]')];
 $('mnSearch').oninput=e=>{
  all.forEach(b=>b.hidden=!(minuteCoins[+b.dataset.coin]+' '+gpNames[+b.dataset.coin]).toLowerCase().includes(e.target.value.trim().toLowerCase()));
  $('mnEmpty').hidden=all.some(b=>!b.hidden)
 };
 all.forEach(b=>b.onclick=()=>minuteLobby(+b.dataset.coin,pool));
 const pools=[...dialog.querySelectorAll('[data-pump]')];
 pools.forEach(b=>b.onclick=()=>{pool=+b.dataset.pump;pools.forEach(t=>t.setAttribute('aria-pressed',t===b))})
}
function minuteReport(){
 home();
 const day=minuteDay(),log=minuteLog(day),rows=log||[];
 const marks=['Range','Direction','Volume'].map((label,i)=>({label,n:rows.filter(r=>r[1]&(1<<i)).length}));
 const goal=marks.reduce((a,b)=>a.n<=b.n?a:b);
 minutePanel('My week','<div class="mnTop"><span>Daily challenge</span><bdi>'+rows.length+' / 7</bdi></div>'+
 '<div class="mnWeek" dir="ltr">'+Array.from({length:7},(_,i)=>{
  const d=day-6+i,entry=rows.find(r=>r[0]===d);
  return '<div><small>'+new Date(d*86400000).toISOString().slice(8,10)+'</small><b>'+(!entry?'–':marks.filter((_,k)=>entry[1]&(1<<k)).length+'/3')+'</b></div>'
 }).join('')+'</div><p>Last seven dates in UTC. Only the first completed daily race counts on this device.</p>'+
 (rows.length?marks.map(({label,n})=>'<div class="mnSkill"><span>'+label+'</span><progress max="'+rows.length+'" value="'+n+'"></progress><bdi>'+n+' / '+rows.length+'</bdi></div>').join('')+
 '<div class="mnRow"><button id="mnDrill" class="primary"><span>Practice</span> · <span>'+goal.label+'</span></button><button id="mnClear">Clear this week</button></div>':'<p>'+(log?'Finish a daily race to see your first score.':'Storage unavailable')+'</p>'),
 [['Home',home],['Change track',minutePick],['Minute race',()=>minuteLobby(),true]]);
 if($('mnDrill'))$('mnDrill').onclick=()=>minuteDrill(marks.indexOf(goal),(day+1)%5,day%2,24);
 if($('mnClear'))$('mnClear').onclick=()=>minutePanel('Clear this week','<p>This removes all seven scores from this device.</p>',[['Back',minuteReport],['Clear',()=>{try{localStorage.removeItem(minuteStore)}catch{}minuteReport()}]])
}

// The cargo fraction is an analogy. It is never a swap quote or a real trade.
function minuteIsland(){
 home();
 minutePanel('Solana Island','<div class="mnTop"><span>Same cargo, two pools</span><bdi>ORCA</bdi></div>'+
 '<canvas id="mnSea" width="720" height="288" aria-label="Two karts carry the same cargo"></canvas>'+
 '<label for="mnCargo">Cargo · <bdi id="mnAmount"></bdi></label><input id="mnCargo" dir="ltr" type="range" min="0" max="5" value="3">'+
 '<div id="mnReserves" aria-live="polite"></div><p>Liquidity is the value held in a pool. The same cargo takes up a bigger share of a smaller pool.</p>'+
 '<p>Game rule only. A larger share slows the kart. This does not predict a trade.</p>'+credit(),
 [['Home',home],['Solana Circuit',()=>openCircuit()],['Minute race',()=>minuteLobby(),true]]);
 const el=$('mnSea'),surface=el.getContext('2d'),slider=$('mnCargo'),x=[0,0],speed=[0,0];
 surface.scale(2,2);surface.imageSmoothingEnabled=false;
 let next=0,previous=0,key='',lastCheck=0;
 function refresh(){
  const now=Date.now(),cargo=[100,1000,10000,100000,500000,1000000][+slider.value];
  if(now-lastCheck>=300000){lastCheck=now;checkSea('liquidity0');checkSea('liquidity1')}
  const data=[0,1].map(i=>{try{return verifyNetwork('liquidity'+i,seaData['liquidity'+i])}catch{return null}});
  const stamp=JSON.stringify([cargo,...data.map((d,i)=>[d?.time,now-d?.time>300000,seaBusy['liquidity'+i]])]);
  if(key===stamp)return;
  key=stamp;x.fill(0);$('mnAmount').textContent=usd(cargo);
  $('mnReserves').innerHTML=data.map((d,i)=>{
   const valid=d&&d.usd>0,ratio=valid?cargo/d.usd:0;
   speed[i]=valid?1/(1+Math.sqrt(ratio)*2):0;
   const share=ratio*100;
   return '<div class="mnFact"><a target="_blank" rel="noreferrer" href="'+poolURL(i)+'">'+poolName(i)+'</a><bdi>'+(valid?usd(d.usd):seaBusy['liquidity'+i]?'Checking…':'Unavailable')+'</bdi>'+
   (valid?'<div><bdi>'+(share<.001?'&lt;0.001':+share.toFixed(3))+'%</bdi> · <span>'+(now-d.time>300000?'Saved data':'Checked')+'</span> · <bdi>'+utcLabel(d.time/1000)+'</bdi></div>':'')+'</div>'
  }).join('')
 }
 slider.oninput=refresh;refresh();
 paintBanner=now=>{
  if(!el.isConnected)return;
  if(now>=next){refresh();next=now+800}
  const dt=Math.min(.1,(now-previous)/1000);
  if(previous&&dt<.033)return;
  previous=now;
  const old=c,t=reduced?0:now/1000;c=surface;c.save();
  try{
   for(let i=0;i<2;i++){
    c.save();c.beginPath();c.rect(0,72*i,360,72);c.clip();c.translate(0,72*i);
    const bg=backdrop(i?2:0),dx=Math.floor(t*9)%640;
    for(const start of [-dx,640-dx]){blit(bg.far,start,-44);blit(bg.near,start,-44)}
    for(let j=0;j<360;j+=8){box(j,59,8,13,1);box(j,59,8,3,i?61:46);box(j,65,5,2,3)}
    x[i]=reduced?241*speed[i]:Math.min(241,x[i]+dt*80*speed[i]);
    const pos=74+Math.floor(x[i]);
    box(323,22,2,37,0);flag(325,22);
    gecko(pos,59,t,.91,0,false,0,false,false,x[i]>=241,i,0,0,x[i]/5,!i);
    tileFrame(3,3,65,14,0);text(i?'BONK/SOL':'SOL/USDC',36,7,i?61:46,1);
    c.restore()
   }
   if(x.every((v,j)=>!speed[j]||v>=241)&&!reduced)x.fill(0)
  }finally{c.restore();c=old}
 };paintBanner(0)
}

// A different slice for the weakest skill. Practice never writes scores.
function minuteDrill(i,asset,pool,offset){
 const end=144-offset,rows=labRows(asset);
 const pair={...battlePair(rows.slice(end-24,end),rows.slice(end-48,end-24),labRows(pool).slice(end-24,end)),minute:{asset},source:pool};
 const q=minuteFacts(pair)[i];
 minutePanel('Practice','<div class="mnTop"><span>'+q.name+'</span><bdi>'+gpNames[asset]+' · '+poolName(pool)+'</bdi></div>'+
 '<h2>'+q.ask+'</h2>'+q.hint+minuteChart(pair,i)+
 '<div class="mnRow">'+q.choices.map((v,j)=>'<button data-pick="'+j+'">'+v+'</button>').join('')+'</div>'+
 '<div id="mnResult" role="status"></div>'+raceStamp(pair)+credit(),[['My week',minuteReport],['Home',home]]);
 const btns=[...dialog.querySelectorAll('[data-pick]')];
 btns.forEach((b,j)=>b.onclick=()=>{
  btns.forEach(t=>t.disabled=true);
  $('mnResult').innerHTML='<div class="mnTop"><span>'+(j===q.answer?'Correct!':'Answer')+'</span><span>'+q.choices[q.answer]+'</span><bdi>'+q.why+'</bdi></div><div class="mnRow"><button id="mnMore">Inspect hours</button><button class="primary" id="mnNext">Next</button></div>';
  $('mnMore').onclick=()=>minuteRead(pair,()=>minuteDrill(i,asset,pool,offset));
  $('mnNext').onclick=()=>minuteDrill(i,(asset+1)%5,1-pool,offset>=96?24:offset+24);
  $('mnNext').focus()
 })
}
