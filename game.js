'use strict';
const $=id=>document.getElementById(id);
const dialog=document.querySelector('dialog');
const names=['Coconut Coast','Volcano Valley','Frosty Peaks','Ocean Rush','Cosmic Circuit','Starfall Sprint'], colours=['Cherry','Lagoon','Grape','Mango','Mint','Rose'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let w,h,phase='home',level=0,week=WEEK,course,run,clock=0,logoStart=0,sound=!prefs.muted&&!!(prefs.music||prefs.fx),audio,live=false;
let save={skin:0,best:[0,0,0],wins:0};
try{const record=JSON.parse(localStorage.geckoRacing1);if(record&&skins[record.skin]&&record.best.length>=3)save=record}catch{}
while(save.best.length<6)save.best.push(0);
save.patches??=[];save.treasures??=[];save.hat??=0;save.kit??=0;
let school=null,ghost=null,fadeAt=0,chartState=null;
function persist(){try{localStorage.geckoRacing1=JSON.stringify(save)}catch{}}
function resize(){
 w=innerWidth;h=innerHeight;
 const tall=w/h<1.16;
 viewW=tall?240:368;
 viewH=tall?cap(R(240*h/w),240,536):cap(R(368*h/w),181,316);
 canvas.width=viewW*2;canvas.height=viewH*2;
 ctx.setTransform(2,0,0,2,0,0);
 ctx.imageSmoothingEnabled=false;
 document.body.classList.toggle('tall',tall);
}
addEventListener('resize',resize);resize();
function tone(freq,len=.1,delay=0,type='sine'){
  if(!sound||!audio||!prefs.fx||document.hidden)return;
  const time=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
  o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.00125*prefs.fx,time);
  g.gain.exponentialRampToValueAtTime(.0001,time+len);
  o.connect(g);g.connect(audio.destination);o.start(time);o.stop(time+len)
}
function soundIcon(){
  $('sound').innerHTML='<svg viewBox="0 0 30 30"><path d="M3 11h5l8-7v22l-8-7H3Z" fill="#45d1ef"/><path d="'+(sound&&audio?'M20 10q5 5 0 10M24 6q8 9 0 18':'M21 12l6 6m0-6-6 6')+'"/></svg>';
  $('sound').setAttribute('aria-label',sound&&audio?'Mute':'Turn on sound')
}
$('sound').onclick=()=>{if(!audio&&sound){wakeMusic();tone(750)}else toggleSound()};
$('settings').onclick=settings;
soundIcon();
function panel(title,html,buttons=[]){
  dialog.dataset.view=title;
  $('content').innerHTML='<h1 id="heading">'+title+'</h1>'+html+'<div class="actions"></div>';
  const list=document.querySelector('.actions');
  buttons.forEach(([name,action,primary])=>{
    const b=document.createElement('button');b.textContent=name;b.onclick=action;if(primary)b.className='primary';list.append(b)
  });
  decorate(title);if(['Join a class','Class pilot','Race a real graph','Classroom'].includes(title))quickLanguage();dressPanel(title,buttons);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function closePanel(){dialog.close()}
let match=null,dayRace=null;
function resetCup(){
 if(dayRace!==null){level=dayRace.old;dayRace=null}
 match=null;
}
function home(keepCourse=false){
 leaveBattle();
 if(academyLap){level=academyLap.old;academyLap=null}
 leaveHub();
  logoStart=clock;
 $('launch').hidden=true;hideMap();
 stopPrix();stopBoard();school=null;ghost=null;chartState=null;closeQuiz();
 resetCup();if(level>4)level=0;
  closePanel();phase='home';if(keepCourse!==true)readyMarkets();$('home').hidden=false;$('pause').hidden=$('controls').hidden=true;$('help').hidden=false;
  $('trackName').textContent=names[level];$('play').setAttribute('aria-label','Race!');$('stickerCount').textContent=save.patches.length+'/5';
}
function drawChart(track,mini=false,reveal=false){
  const pts=track.data.map((row,i)=>[8+i*304/47,94-(row[1]-track.low)/(track.high-track.low||1)*80]);
  let d='M'+pts.map(pt=>pt.join(',')).join('L');
  return '<svg class="chart" viewBox="0 0 320 108" aria-label="Elevation graph for the race" role="img">'+
  (mini?'':'<rect width="320" height="108" fill="#e2eff0" rx="10" stroke="none"/><path d="M106 0V108M214 0V108" stroke="#8099a2" stroke-dasharray="4 5"/>')+
  '<path d="'+d+'V102H8Z" fill="#40cbac66" stroke="none"/><path d="'+d+'" stroke="#115869" stroke-width="'+(mini?10:4)+'"/>'+
  (reveal?'<circle cx="'+pts[track.peak][0]+'" cy="14" r="8" fill="#ffce31" stroke="#172c46"/>':'')+'</svg>'
}
function stamp(row){return new Date(row[0]*1000).toLocaleDateString(prefs.locale,{day:'numeric',month:'short',timeZone:'UTC'})}
function dataLinks(pools=true){return '<a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener noreferrer">Powered by CoinGecko API</a>'+(pools?' · <a href="https://www.geckoterminal.com/" target="_blank" rel="noopener noreferrer">GeckoTerminal</a>':'')}
function credit(pools=true){return '<div class="dataCredit">'+dataLinks(pools)+'</div>'}
function start(){
  if(special?.kind==='giant'&&!Giants.owns(special.giant))return Giants.menu(special.giant);
  if(phase==='map')hideMap();
  closePanel();$('home').hidden=$('help').hidden=true;$('pause').hidden=$('controls').hidden=false;
  acc=0;closeQuiz();course=currentCourse();if(dayRace)dayRace.started=true;
  ghost=special?(special.rival||special.record||null):(!academyLap&&!lab&&!match&&!school&&!dayRace)?readBest(course):null;
  course.gem=course.start+170*(9+level*5);
  course.found=false;
  phase='race';run={...motorState(),time:-6.8};
  readyGrid();trackRacer();tone(440)
}
$('pickA').onclick=()=>predict(0);$('pickB').onclick=()=>predict(1);$('skip').onclick=()=>predict(-1);
function launchStep(a,dt){
 if(a.time>=-1.8-dt)$('launch').hidden=true;
 if(a.time>=-.24)$('controls').hidden=false;
 if(a.time>=0){a.boost=a.rocket?.7:0;tone(880,.25);$('announce').textContent='Go! Tap to jump.'}
}
function pause(){
  if(phase!=='race')return;if(battle)return battlePause();phase='paused';
  panel('Pit stop','<p>'+(special?.kind==='giant'?Giants.places[special.giant].name:special?.secret?PitRewards.find(special.secret).name:names[level])+' · '+run.score+(run.score===1&&prefs.lang==='en'?' star':' stars')+'</p>',[['Home',home],['Settings',settings],...((school?.gp||match)?[]:[['Restart',start]]),['Resume',resume,true]])
}
function resume(){closePanel();phase='race'}
function jump(){
  if(phase==='race'&&run.time>=-.12)run.buffer=.14
}
function burst(x,y,color){
  if(reduced)return;
  for(let i=0;i<9;i++)run.bits.push({x,y,vx:Math.cos(i*2.4)*120,vy:Math.sin(i*2.4)*140-65,life:.4,color})
}
function tick(dt){
  clock+=dt;if(phase!=='race')return;if(battle)return battleTick(dt);
  const a=run,k=course;
  if(a.time<0){a.time+=dt;launchStep(a,dt);if(a.time<0)return}else a.time+=dt;
  moveKart(a,k,level,dt,true);
  for(const b of a.bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=380*dt;b.life-=dt}
  a.bits=a.bits.filter(b=>b.life>0);
  if(a.x>=k.finish)finish()
}
$('data').onclick=()=>about();$('track').onclick=()=>tracks();$('garage').onclick=()=>garage();$('help').onclick=()=>help();
$('play').onclick=start;$('pause').onclick=pause;
$('jump').addEventListener('pointerdown',jump);$('jump').onclick=e=>{if(!e.detail)jump()};
canvas.addEventListener('pointerdown',jump);
dialog.oncancel=e=>{e.preventDefault();if(settingsFrom)settingsBack();else if(phase==='paused')resume();else if(phase==='result'||match||dayRace||school)home();else if(board)closeRoomPrompt();else home()};
addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.key==='Escape'&&!dialog.open&&phase==='map'){e.preventDefault();home();$('track').focus();return}
  if(!dialog.open&&phase==='quiz'&&/^[123]$/.test(e.key)){document.querySelectorAll('[data-answer]')[+e.key-1]?.click();return}
  if(!dialog.open&&phase==='race'&&!$('launch').hidden&&['1','2','a','b',' '].includes(e.key.toLowerCase())){e.preventDefault();predict(['1','a'].includes(e.key.toLowerCase())?0:e.key===' '?-1:1);return}
  if(dialog.open){if(e.code==='KeyP'&&phase==='paused'&&!settingsFrom)resume();return}
  if(phase==='quiz'&&e.code==='Escape'){home();return}
  if(phase==='race'&&['KeyP','Escape'].includes(e.code)){e.preventDefault();pause()}
  if(['Space','ArrowUp'].includes(e.code)){
    if(phase!=='race'&&e.target.closest('button,a'))return;
    e.preventDefault();if(phase==='home')start();else jump()
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
let last=0,acc=0;
function frame(now){
  let dt=Math.min(.1,(now-last)/1000);last=now;
  if(phase==='home'){clock+=dt;acc=0}
  else if(phase==='race'){
    acc+=dt;while(acc>=1/120&&phase==='race'){tick(1/120);acc-=1/120}
  }
  if(battle)paintBattle();else if(phase==='home')title();else if(phase==='reveal'||phase==='quiz')revealFrame(now);else if(phase==='map')drawMap();else if(run)race();else title();
  if(dialog.open&&paintBanner)paintBanner(now);
  requestAnimationFrame(frame)
}


function dayCourse(day){
 const d=dayRace,first=(day*37)%97;
 return d?.route||makeCourse(savedPack[currency()==='SOL'?0:1],level,first)
}
async function loadFeeds(){return awaitCupPair()}
function useDaily(d,pair){
 const [sol,bonk]=dailyRows(pair,d.day);
 d.route=makeCourse(currency()==='SOL'?sol:bonk,level,0);
 d.compare=bonk;d.fresh=true;
}
function cupDate(d){return new Date(d.day*86400000).toISOString().slice(0,10)}
function daily(target=null){
 resetCup();
 const day=Math.floor(Date.now()/86400000),old=level;
 const d=dayRace={day,old,target};level=day%5;
 d.route=dayCourse(day);d.compare=savedPack[1].slice(day*37%97,day*37%97+48);
 if(target?.saved){if(cupKey(d)!==target.key)return expiredCup()}
 try{const cache=JSON.parse(localStorage.grCup);if(!target?.saved&&cache?.day===day)useDaily(d,cache.pair)}catch{}
 const draw=()=>{
  if(target&&cupKey(d)!==target.key)return expiredCup();
  const k=d.route,best=save.daily?.day===day&&save.daily?.route===k.data[0][0]?save.daily.points:null;
  panel('Daily cup',ribbon('★',names[level]+' · '+cupDate(d))+(target?'<p><b>Score to beat</b> · '+target.points+' / 27</p>':'')+'<p>24 stars + 3 for the graph. Can you get 25?</p>'+drawChart(k)+'<p id="cupStatus" role="status" class="details">'+(d.fresh?'Midnight UTC course':'Saved course')+' · '+stamp(k.data[0])+' – '+stamp(k.data.at(-1))+' UTC</p><p>'+(best===null?'First run on this route':'Best today · '+best+' / 27')+' · '+(save.daily?.day>=day-1?save.daily.streak||1:0)+' day streak</p>'+credit(),[['Back',home],['Race!',start,true]])
 };
 if(target&&!target.saved&&!d.fresh){
  panel('Daily challenge','<p>Checking network…</p>',[['Home',home]]);
  awaitCupPair().then(p=>{if(dayRace===d&&dialog.open){useDaily(d,p);draw()}}).catch(()=>{if(dayRace===d)expiredCup()})
  return
 }
 draw();
 if(target||d.fresh||location.protocol==='file:')return;
 const el=$('cupStatus');
 el.textContent='Checking midnight UTC data… Race now for the saved course.';
 loadFeeds().then(pair=>{
   if(d!==dayRace||el!==$('cupStatus')||!dialog.open||d.started)return;
   useDaily(d,pair);
   try{localStorage.grCup=JSON.stringify({day,pair})}catch{}
   draw()
 }).catch(()=>{if(el===$('cupStatus'))el.textContent='Saved course · '+stamp(d.route.data[0])+' – '+stamp(d.route.data.at(-1))+' UTC · Update unavailable'})
}
function recordCup(a){
 const prev=save.daily,d=dayRace,route=course.data[0][0];
 const streak=prev?.day===d.day?prev.streak||1:prev?.day===d.day-1?(prev.streak||1)+1:1;
 save.daily={day:d.day,route,streak,finishes:1+(prev?.day===d.day?prev.finishes||0:0),points:Math.max(prev?.day===d.day&&prev.route===route?prev.points:0,a.points)}
}
function downloadFile(url,name){
 if(prefs.lang!=='en'&&url.startsWith('data:text/plain')){const i=url.indexOf(',')+1;url=url.slice(0,i)+encodeURIComponent(decodeURIComponent(url.slice(i)).split('\n').map(localLine).join('\n'))}
 const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
}
function cupCard(a){
 const d=dayRace,k=course,b=sprite(320,204,()=>{
  box(0,0,320,204,0);tileFrame(6,6,308,163,7,13);
  text('GECKO RACING',19,17,26,2,'left',1);text('DAILY CUP',300,21,2,1,'right');
  text(names[level].toUpperCase(),20,42,0,1,'left');text(cupDate(d),300,42,2,1,'right');
  tileFrame(18,59,284,54,63);
  for(let j=0;j<4;j++)box(22+69*j,61,1,50,5);
  const y=i=>R(106-40*(k.data[i][1]-k.low)/(k.high-k.low||1));
  for(let i=1;i<48;i++)line(22+(i-1)*5.84,y(i-1),22+i*5.84,y(i),26,2);
  gecko(263,104,0,1,0,false,0,false,false,true,save.skin,save.kit,save.hat);
  text(a.points+'/27',20,126,0,2,'left',1);text((a.t/100).toFixed(2)+' S',155,126,26,2);
  text(save.daily.streak+' DAY STREAK',300,130,2,1,'right');
  text((d.fresh?'MIDNIGHT UTC':'SAVED')+' / '+currency()+' / '+stamp(k.data[0]).toUpperCase()+' - '+stamp(k.data[47]).toUpperCase(),160,152);
  text('POWERED BY COINGECKO API + GECKOTERMINAL',160,182,21)
 });
 const out=document.createElement('canvas');out.width=1280;out.height=816;
 const g=out.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(b,0,0,1280,816);
 downloadFile(out.toDataURL(),'Gecko-Cup-'+cupDate(d)+'.png')
}


function ribbon(n,txt){return '<div class="ribbon"><strong>'+n+'</strong>'+txt+'</div>'}
function duel(){
  resetCup();match={};
  panel('Class cup',ribbon('1','Race and solve the chart')+ribbon('2','Pass the screen to a friend')+'<p>Player 2 races the ghost of Player 1. One point per star, 3 for the finish question. Answers stay hidden until both have raced.</p><p class="details">'+names[level]+' · Fastest time breaks a tie. No names needed.</p>',[['Back',home],['Player 1 ready',start,true]])
}
function podium(a,b){
 const lead=a.points-b.points||b.t-a.t;
 const line=(p,v)=>ribbon('P'+p,v.points+' pts · '+(v.t/100).toFixed(2)+' s');
 panel(lead?'Player '+(lead>0?'1':'2')+' wins!':'Dead heat!',line(1,a)+line(2,b)+'<p>'+ (a.points===b.points?'Same points! Fastest time breaks the tie.':'Stars + chart bonus')+'</p><p class="details">Player 1 · '+(a.right?'Correct':'Try again')+' / Player 2 · '+(b.right?'Correct':'Try again')+'</p>'+evidence(chartState)+'<p>'+chartState.explain+'</p>',[['Home',home],['Rematch',duel,true]])
}
$('daily').onclick=()=>raceHub();$('duel').onclick=duel;

// The URL contains only the UTC day, course fingerprint and an unverified target score.
function cupKey(d){return lapId([d.route.data,d.compare],level)}
function shareCup(a){
 const d=dayRace;
 shareLap(roomURL+'#cup='+[d.day,d.fresh?'m':'s',cupKey(d),a.points].join('.'),a)
}
function expiredCup(){
 home();panel('Daily challenge','<p>This challenge has ended or the course does not match.</p>',[['Home',home],['Daily cup',()=>{home();daily()},true]])
}
function openCup(code){
 const m=/^(\d{5})\.([ms])\.([0-9a-z]{1,7})\.(\d{1,2})$/.exec(code);
 if(!m||+m[1]!==Math.floor(Date.now()/86400000)||+m[4]>27)return expiredCup();
 daily({saved:m[2]==='s',key:m[3],points:+m[4]})
}
async function awaitCupPair(){
 await syncMarket('week');
 const pair=latestSeaPair();
 if(pair[0]===savedPack[0]||marketTime()-marketEnd(pair[0])>21600)throw Error();
 return pair
}
function cupProgress(a){
 const goal=dayRace.target?.points;
 return (goal==null?'':'<p><b>'+(a.points===goal?'You matched the target!':a.points>goal?'You beat the target!':'Score to beat')+'</b> · '+goal+' / 27</p>')+
 '<div class="wxSmall"><span>Finishes on this device today</span> · '+save.daily.finishes+'</div>'
}
