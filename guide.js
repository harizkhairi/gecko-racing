// Short guided lap. Only this tab holds the three answers.
// Hold the 48 SOL prices fixed while changing the pool that drives the pads.
function boostCourse(pool=0,offset=96){
 const volume=pool?BONK:WEEK;
 const data=WEEK.slice(offset,offset+48).map(([t,p],i)=>{
  const row=volume[offset+i];
  if(!row||row[0]!==t)throw Error('Hours do not match');
  return [t,p,row[2]]
 });
 return makeCourse(data,0,0)
}
const boostHours=k=>k.pads.map(x=>(x-k.start)/170+1);
const poolName=p=>p?'BONK/SOL':'SOL/USDC';
const poolURL=p=>'https://www.geckoterminal.com/solana/pools/'+(p?BONK_POOL:POOL);
const guideBand=(n,name,i=0)=>'<div class="acBand">'+sticker(i)+'<span>'+name+'</span><small>'+n+'</small></div>';
function tourIntro(){
 home(true);installReadings(null);
 const k=boostCourse();
 academyCard('Race a real graph',guideBand('1 / 4','QUICK TOUR')+
 '<canvas id="courseFilm" width="736" height="242" aria-label="SOL price chart turning into a racetrack"></canvas>'+credit()+'<h2>Remember the tallest hill.</h2>'+
 '<p>These 48 hourly prices become your road. Pick the higher dot for a head start. The kart drives itself.</p>'+
 '<div class="guideHint">Tap or press Space to jump over crabs.</div>'+
 '<p class="details">'+(installed?'SOL · '+utcLabel(k.data.at(-1)[0]):'Saved SOL prices · 14 Dec 2026 · 05:00 UTC')+'</p>',
 [['Home',home],['Market battle',()=>battleLobby()],['Start tour',()=>{home(true);academyLap={old:level,offset:96,guide:{}};level=0;start()},true]]);tourBanner(k)
}
function tourFinishLap(a,q){
 const g=academyLap.guide;
 g.peak=q.chosen===q.answer&&!q.tried;g.stars=a.stars;
 academyCard('Your tallest hill',guideBand('2 / 4','COCONUT COAST')+evidence(q)+
 '<p><b>'+q.choices[q.answer]+'</b> · '+q.explain+'</p>'+
 '<div class="guideHint">Did the most money change hands at the top?</div>'+
 '<p>Where was the busiest hour?</p>',[['Home',home],['Race Recap',()=>replayLap(g),true]])
 pitReceipt(run,dialog.querySelector('.guideHint'),false)
}
function poolTrial(pool=0,offset=96){
 home(true);academyLap={old:level,pool,offset};level=0;start()
}
function volumeText(v){return v>=1e6?'$'+(v/1e6).toFixed(2)+'M':usd(Math.round(v))}
function poolLab(g=null,pool=0,offset=96){
 home(!!g);
 const pair=[boostCourse(0,offset),boostCourse(1,offset)],hours=pair.map(boostHours);
 const sum=pair.map(k=>k.data.reduce((s,r)=>s+r[2],0));
 const ask='Which pool traded more in 48 hours?';
 const diffs=hours[0].map((h,i)=>h===hours[1][i]?'':'Hour '+h+' → '+hours[1][i]).filter(Boolean);
 let answer=null;
 const tabs=[0,1].map(i=>'<button data-pool="'+i+'">'+poolName(i)+'<small>'+volumeText(sum[i])+' traded</small></button>').join('');
 const question='<div id="poolAsk"><b>'+ask+'</b><div class="poolBtns">'+[0,1].map(i=>'<button data-guess="'+i+'">'+poolName(i)+'</button>').join('')+'</div></div>';
 const details='<details class="acSource"><summary>'+(installed?'Track data':'Saved Solana data · How it works')+'</summary><p>Orca is a place to trade on Solana. Each pool is a different pair of assets. Each bar shows dollars traded in the hour ending at the price dot. Bar heights scale to each pool’s own maximum. M means million.</p><p>'+acTime(pair[0].data[0])+' – '+acTime(pair[0].data[47])+'</p><p>GeckoTerminal · '+[0,1].map(i=>'<a href="'+poolURL(i)+'" rel="noreferrer" target="_blank">'+poolName(i)+'</a>').join(' · ')+'</p></details>';
 academyCard('What moves a boost?',guideBand(g?'3 / 4':'48 HOURS','SOLANA · ORCA',3)+
 '<p>Switch trading pools. Same hills, one boost per 12 hours at the busiest hour.</p>'+
 '<div class="poolBtns">'+tabs+'</div><div id="poolArt"></div>'+credit()+'<div id="padList" aria-label="Explore each boost"></div><div id="padProof" aria-live="polite"></div>'+
 '<div class="poolDiff">'+(diffs.length?'Changing pools moves '+(diffs.length===1?'one boost':'these boosts')+' · '+diffs.join(' · '):'Both pools boost at the same hours.')+'</div>'+
 question+details,g?[['Home',home]]:[['Home',home],['Other hours',()=>poolLab(null,pool,offset===96?48:96)],['Race this setup',()=>poolTrial(pool,offset),true]]);
 let marked=3;
 const draw=i=>{
  pool=i;
  const k=pair[i],prices=k.data.map(r=>Math.round(100*r[1])),v=k.data.map(r=>r[2]),ix=hours[i].map(h=>h-1);
  document.querySelectorAll('[data-pool]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pool===i));
  $('poolArt').innerHTML=acFigure(prices,'SOL hills','#056b60',Math.min(...prices)-10,Math.max(...prices)+10,false,ix)+
   acFigure(v,poolName(i)+' trades','#a22a52',0,Math.ceil(Math.max(...v)/100)*100,true,ix);
  const inspect=j=>{
   marked=j;
   const idx=hours[i][j]-1,row=k.data[idx];
   const total=k.data.slice(j*12,j*12+12).reduce((s,r)=>s+r[2],0);
   $('padList').querySelectorAll('button').forEach((b,u)=>b.setAttribute('aria-pressed',u===j));
   $('padProof').innerHTML='<div><a target="_blank" rel="noopener noreferrer" href="'+poolURL(i)+'">'+poolName(i)+' ↗</a> · <bdi>'+acTime(row)+'</bdi></div><bdi>'+usd(row[2])+' / '+usd(total)+' · '+(total?100*row[2]/total:0).toFixed(1)+'%</bdi><small><span>Highest volume in this block</span> · '+(j*12+1)+'–'+(j*12+12)+'</small>'
  };
  $('padList').innerHTML=hours[i].map((h,j)=>'<button class="'+(h!==hours[1-i][j]?'moved':'')+'">Hour '+h+'</button>').join('');
  $('padList').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>inspect(j));inspect(marked)
 };
 document.querySelectorAll('[data-pool]').forEach(b=>b.onclick=()=>draw(+b.dataset.pool));
 document.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{
  if(answer!==null)return;
  const winner=sum[0]>sum[1]?0:1;
  answer=+b.dataset.guess===winner;tone(answer?880:290);
  $('poolAsk').innerHTML='<div role="status" class="acNote"><strong>'+(answer?'You got it!':'Look at the totals.')+'</strong> '+poolName(winner)+' traded '+volumeText(sum[winner])+' here. Each graph uses its own scale.</div>';
  if(g){
   g.pool=answer;
   const next=document.createElement('button');next.textContent='Test the scales';next.className='primary';
   next.onclick=()=>academyCase(5,0,-1,g);document.querySelector('.actions').append(next);next.focus()
  }
 });draw(pool)
}
function tourReport(g){
 home();
 const steps=[['Find the peak',g.peak,'Look for the highest dot.'],['Compare pools',g.pool,'Check the dollar totals.'],['Read the scale',g.scale,'Compare the low and high labels.']];
 const score=steps.filter(s=>s[1]).length;
 academyCard('Your lap report',guideBand('FINISH','QUICK TOUR',4)+
 '<h2>'+score+' / 3 first answers · '+g.stars+' stars</h2>'+
 '<div class="tourTable">'+steps.map(([name,ok,tip])=>'<div><b>'+name+'</b><span class="'+(ok?'got':'retry')+'">'+(ok?'Got it':tip)+'</span></div>').join('')+'</div>'+
 '<div class="acNote"><strong>What would a teacher see?</strong><br>In Class Grand Prix, the class tries three graphs before racing and three new ones afterwards. The teacher sees group totals. This report covers your lap only.</div>'+
 '<p class="details">Try the full lesson on one screen, or open a classroom for up to 40 racers.</p>',
 [['Home',home],['Market Weather',marketPage],['5-day plan',academyPlan],['Market battle',()=>battleLobby()],['Classroom',classroom],['Solo lesson',soloGrid,true]])
}
function replayControls(k){
 return '<div class="rpTools"><button id="peakJump">Highest hill</button><button id="hotJump">Busiest hour</button></div>'+
 '<div class="rpPads">'+boostHours(k).map((h,i)=>'<button data-pad="'+i+'">Boost '+(i+1)+'<small>Hour '+h+'</small></button>').join('')+'</div>'
}
function tracePoint(trace,x){
 let l=0,r=trace.length-1;
 while(l<r){const m=(l+r)>>1;if(trace[m][0]<x)l=m+1;else r=m}
 return l>0&&x-trace[l-1][0]<trace[l][0]-x?l-1:l
}

