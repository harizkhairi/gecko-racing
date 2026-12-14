'use strict';
const $=id=>document.getElementById(id);
const dialog=document.querySelector('dialog');
const names=['Coconut Coast','Volcano Valley','Frosty Peaks','Ocean Rush','Cosmic Circuit','Starfall Sprint'], colours=['Cherry','Lagoon','Grape','Mango','Mint','Rose'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let w,h,phase='home',level=0,week=WEEK,course,run,clock=0,logoStart=0,sound=false,audio,live=false;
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
  if(!sound||!audio)return;
  const time=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
  o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.075,time);
  g.gain.exponentialRampToValueAtTime(.0001,time+len);
  o.connect(g);g.connect(audio.destination);o.start(time);o.stop(time+len)
}
function soundIcon(){
  $('sound').innerHTML='<svg viewBox="0 0 30 30"><path d="M3 11h5l8-7v22l-8-7H3Z" fill="#45d1ef"/><path d="'+(sound?'M20 10q5 5 0 10M24 6q8 9 0 18':'M21 12l6 6m0-6-6 6')+'"/></svg>';
  $('sound').setAttribute('aria-label',sound?'Mute':'Turn on sound')
}
$('sound').onclick=()=>{try{audio??=new AudioContext();audio.resume();sound=!sound;soundIcon();tone(750)}catch{$('sound').hidden=true}};
soundIcon();
function panel(title,html,buttons=[]){
  dialog.dataset.view=title;
  $('content').innerHTML='<h1 id="heading">'+title+'</h1>'+html+'<div class="actions"></div>';
  const list=document.querySelector('.actions');
  buttons.forEach(([name,action,primary])=>{
    const b=document.createElement('button');b.textContent=name;b.onclick=action;if(primary)b.className='primary';list.append(b)
  });
  decorate(title);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function closePanel(){dialog.close()}
let match=null,dayRace=null;
function resetCup(){
 if(dayRace!==null){level=dayRace.old;dayRace=null}
 match=null;
}
function home(){
  logoStart=clock;
 hideMap();
 stopBoard();school=null;ghost=null;chartState=null;closeQuiz();
 resetCup();if(level>4)level=0;
  closePanel();phase='home';$('home').hidden=false;$('pause').hidden=$('controls').hidden=true;$('help').hidden=false;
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
function stamp(row){return new Date(row[0]*1000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})}
function credit(){return '<p class="details"><a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener noreferrer">Data by CoinGecko API</a> · Solana</p>'}
function start(){
  if(phase==='map')hideMap();
  closePanel();$('home').hidden=$('help').hidden=true;$('pause').hidden=$('controls').hidden=false;
  acc=0;closeQuiz();course=currentCourse();
  ghost=(!match&&!school&&!dayRace)?readBest(course):null;
  course.gem=course.start+170*(9+level*5);
  course.found=false;beat=-1;
  phase='race';run={trace:[],x:0,z:0,vy:0,time:-1.8,score:0,boost:0,slow:0,used:new Set(),hits:new Set(),bits:[],buffer:0};
  $('announce').textContent='Get ready for '+names[level];tone(440);tone(440,.1,.6);tone(440,.1,1.2);tone(880,.3,1.8)
}
function pause(){
  if(phase!=='race')return;phase='paused';
  panel('Pit stop','<p>'+names[level]+' · '+run.score+' stars</p>',[['Home',home],['Restart',start],['Resume',resume,true]])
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
  clock+=dt;if(phase!=='race')return;
  const a=run,k=course;
  a.time+=dt;if(a.time<0)return;
  a.boost=Math.max(0,a.boost-dt);a.slow=Math.max(0,a.slow-dt);
  if(a.buffer>0&&a.z<=0){a.vy=690;a.buffer=0;tone(330);tone(550,.14,.06)}
  a.buffer-=dt;
  a.vy-=1600*dt;a.z=Math.max(0,a.z+a.vy*dt);if(a.z===0)a.vy=0;
  const speed=(a.slow?162:a.boost?440:300)+level*10+(level===2?24*Math.sin(a.x/360):level===3?16*Math.sin(a.x/150):0);
  if(!k.found&&Math.abs(a.x-k.gem)<56&&a.z>53){k.found=true;a.lick=clock+.35;tone(997);tone(1490,.3,.08);burst(k.gem,k.ground(k.gem)-180,'#ff64d1')}
  melody(a.time);
  a.x+=dt*speed*1.32;
  for(const p of k.pads)if(a.x>=p&&!a.used.has(p)){a.used.add(p);a.boost=.82;a.slow=0;tone(500);tone(820,.14,.08);burst(p,k.ground(p)-30,'#6dffff')}
  for(const b of k.barriers)if(Math.abs(b-a.x)<44&&a.z<38&&!a.hits.has(b)){
    a.hits.add(b);a.slow=.75;a.boost=0;tone(135,.23,0,'triangle');burst(b,k.ground(b)-20,'#ff6747')
  }
  for(const item of k.stars)if(!item.got&&Math.abs(item.x-a.x)<56&&Math.abs(item.y-(k.ground(a.x)-a.z-49))<64){
    item.got=true;a.score++;tone(850,.1);tone(1150,.12,.055);burst(item.x,item.y,sun)
  }
  for(const b of a.bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=380*dt;b.life-=dt}
  a.bits=a.bits.filter(b=>b.life>0);
  if(a.time>=a.trace.length/30)a.trace.push([Math.round(a.x),Math.round(a.z)]);
  if(a.x>=k.finish)finish()
}
$('data').onclick=()=>about();$('track').onclick=()=>tracks();$('garage').onclick=()=>garage();$('help').onclick=()=>help();
$('play').onclick=start;$('pause').onclick=pause;
$('jump').addEventListener('pointerdown',jump);$('jump').onclick=e=>{if(!e.detail)jump()};
canvas.addEventListener('pointerdown',jump);
dialog.oncancel=e=>{e.preventDefault();if(phase==='paused')resume();else if(phase==='result'||match||dayRace||school)home();else if(board)closeRoomPrompt();else home()};
addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(!dialog.open&&phase==='quiz'&&/^[123]$/.test(e.key)){document.querySelectorAll('[data-answer]')[+e.key-1]?.click();return}
  if(dialog.open){if(e.code==='KeyP'&&phase==='paused')resume();return}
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
  if(phase==='home')title();else if(phase==='reveal'||phase==='quiz')revealFrame(now);else if(phase==='map')drawMap();else if(run)race();else title();
  if(dialog.open&&paintBanner)paintBanner(now);
  requestAnimationFrame(frame)
}


function dayCourse(day){
  const a=(day*37)%97;
  return makeCourse(currency()==="SOL"?WEEK:BONK,level,a)
}
function daily(){
  resetCup();
  const day=Math.floor(Date.now()/86400000),old=level;
  dayRace={day,old};level=day%5;
  const k=dayCourse(day),best=save.daily?.day===day?save.daily.points:null;
  panel('Daily cup',ribbon('★',names[level])+'<p>Collect stars and solve the chart for 3 bonus points. Can you get 25?</p>'+drawChart(k)+'<p>'+ (best===null?'First try today':'Best today · '+best+' / 27')+'</p><p class="details">A new route each day from the saved week.<br>'+stamp(k.data[0])+' – '+stamp(k.data.at(-1))+' · Resets at midnight UTC</p>'+credit(),[['Back',home],['Race!',start,true]])
}
function ribbon(n,txt){return '<div class="ribbon"><strong>'+n+'</strong>'+txt+'</div>'}
function duel(){
  resetCup();match={};
  panel('Class cup',ribbon('1','Race and solve the chart')+ribbon('2','Pass the screen to a friend')+'<p>Player 2 races the ghost of Player 1. Each star earns a point. Solve the chart on your first try for 3 more!</p><p class="details">'+names[level]+' · Fastest time breaks a tie. No names needed.</p>',[['Back',home],['Player 1 ready',start,true]])
}
function podium(a,b){
 const lead=a.points-b.points||b.t-a.t;
 const line=(p,v)=>ribbon('P'+p,v.points+' pts · '+(v.t/100).toFixed(2)+' s');
 panel(lead?'Player '+(lead>0?'1':'2')+' wins!':'Dead heat!',line(1,a)+line(2,b)+'<p>'+ (a.points===b.points?'Same points! Fastest time breaks the tie.':'Stars + chart bonus')+'</p><p class="details">This round stays on this screen only.</p>',[['Home',home],['Rematch',duel,true]])
}
$('daily').onclick=daily;$('duel').onclick=duel;

