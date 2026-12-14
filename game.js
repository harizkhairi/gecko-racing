'use strict';
const $=id=>document.getElementById(id);
const dialog=document.querySelector('dialog');
const names=['Coconut Coast','Volcano Valley','Frosty Peaks','Ocean Rush','Cosmic Circuit','Starfall Sprint'], colours=['Cherry','Lagoon','Grape','Mango','Mint','Rose'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let w,h,phase='home',level=0,week=WEEK,course,run,clock=0,sound=false,audio,live=false;
let save={skin:0,best:[0,0,0],wins:0};
try{const record=JSON.parse(localStorage.geckoRacing1);if(record&&skins[record.skin]&&record.best.length>=3)save=record}catch{}
while(save.best.length<6)save.best.push(0);
save.patches??=[];save.treasures??=[];save.hat??=0;save.kit??=0;
let school=null,ghost=null,fadeAt=0,chartState=null;
function persist(){try{localStorage.geckoRacing1=JSON.stringify(save)}catch{}}
function resize(){
  const d=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0);
  c.lineJoin='round';c.lineCap='round';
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
  $('content').innerHTML='<h1 id="heading">'+title+'</h1>'+html+'<div class="actions"></div>';
  const list=document.querySelector('.actions');
  buttons.forEach(([name,action,primary])=>{
    const b=document.createElement('button');b.textContent=name;b.onclick=action;if(primary)b.className='primary';list.append(b)
  });
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function closePanel(){dialog.close()}
let match=null,dayRace=null;
function resetCup(){
 if(dayRace!==null){level=dayRace.old;dayRace=null}
 match=null;
}
function home(){
 hideMap();
 stopBoard();school=null;ghost=null;chartState=null;closeQuiz();
 resetCup();if(level>4)level=0;
  closePanel();phase='home';$('home').hidden=false;$('pause').hidden=$('controls').hidden=true;$('help').hidden=false;
  $('trackName').textContent=names[level];$('stickerCount').textContent=save.patches.length+'/5';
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
  if(!k.found&&Math.abs(a.x-k.gem)<48&&a.z>53){k.found=true;tone(997);tone(1490,.3,.08);burst(k.gem,k.ground(k.gem)-180,'#ff64d1')}
  melody(a.time);
  a.x+=dt*speed;
  for(const p of k.pads)if(a.x>=p&&!a.used.has(p)){a.used.add(p);a.boost=.82;a.slow=0;tone(500);tone(820,.14,.08);burst(p,k.ground(p)-30,'#6dffff')}
  for(const b of k.barriers)if(Math.abs(b-a.x)<44&&a.z<38&&!a.hits.has(b)){
    a.hits.add(b);a.slow=.75;a.boost=0;tone(135,.23,0,'triangle');burst(b,k.ground(b)-20,'#ff6747')
  }
  for(const item of k.stars)if(!item.got&&Math.abs(item.x-a.x)<48&&Math.abs(item.y-(k.ground(a.x)-a.z-49))<64){
    item.got=true;a.score++;tone(850,.1);tone(1150,.12,.055);burst(item.x,item.y,sun)
  }
  for(const b of a.bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=380*dt;b.life-=dt}
  a.bits=a.bits.filter(b=>b.life>0);
  if(a.time>=a.trace.length/30)a.trace.push([Math.round(a.x),Math.round(a.z)]);
  if(a.x>=k.finish)finish()
}
function title(){
  let t=reduced?0:clock,ratio=w/h,scale=Math.min(h/720,w/590);
  scenery(w,h,0,t,level);
  const p=palettes[level];
  if(level===0)palm(0,h*.68,Math.min(w/700,h/480),1,p);if(level===0)palm(w,h*.66,Math.min(w/620,h/440),-1,p);
  const base=h*.666, line=x=>base-18*scale*Math.sin((x-w*.5)/(170*scale));
  road(w,h,0,line,level);
  const x=w*.5,sy=h*(ratio<.74?.265:ratio<1.15?.21:.18);
  // Waving flags and chunky double outline lettering
  at(x,sy,scale*(ratio<.74?.94:ratio<1.15?.74:.81),-.055);
  for(const f of [-1,1]){at(168*f,90,.93,.34*f);flag(0,0,1,f);back()}
  at(0,0,1);c.transform(1,0,-.105,1,0,0);
  for(const [text,y,size,col] of [['GECKO',-35,137,grad(-108,-4,'#ebff64','#87ed34')],['RACING',57,110,grad(0,103,'#fffef0','#ffe457')]]){
    label(text,0,y+9,size,ink,22);label(text,0,y,size,ink,22);label(text,0,y,size,col,0)
  }back();
  at(0,123,1,.045);
  shape('M-135 -24L-116 0 -133 23H137L118 0 134 -24Z','#ff5433',ink,6);
  label('WORLD TOUR',0,4,40,white,3);back();back();
  let cy=base-scale*29+Math.sin(t*3)*scale*4;
  disc(x,base-11,132*scale,'#12334857',null,0,13*scale);
  for(let i=0;i<8;i++){
    const q=(t*.96+i*.134)%1;
    disc(x-scale*(117+q*124),cy-scale*(5+q*36+i%2*12),scale*(17-8*q),'#fff9d9aa')
  }
  kart(x,cy,(ratio<.74?1.13:.86)*scale,-.145,t*3,save.skin,t);
  for(const f of [-1,1]){star(x+f*198*scale,base-scale*(123+f*15+Math.sin(t*3+f)*6),scale*.77,f*.24);
    star(x+f*244*scale,base-scale*(173+f*14),scale*.43,-f*.24)}
}
function crab(x,y,t){
  at(x,y-37+Math.sin(t*6)*2,.82);
  for(let f of [-1,1]){
    at(0,0,1);c.scale(f,1);
    shape('M12 4L27 1 34 12M9 9L19 14 21 23M16 -2L32 -12',null,ink,6);
    shape('M25 -9Q18 -20 29 -30L33 -20 43 -26 Q49 -8 25 -9','#ff623e',ink,3);back()
  }
  disc(0,1,23,'#ff5941',ink,4,15);
  for(let f of [-1,1]){disc(f*10,-11,8,white,ink,3);disc(f*10-2,-10,3,ink)}
  disc(-3,4,3,ink);back()
}
function race(){
  const a=run,k=course,t=clock;
  const s=Math.min(h/620,w/660),vw=w/s,vh=h/s;
  const offset=a.x-vw*.246,cam=vh*.68-382+(382-k.ground(a.x))*.49;
  scenery(w,h,a.x,t,level);at(0,0,s);c.translate(0,cam);
  const gy=k.ground;
  if(offset<k.finish+140&&offset+vw>k.finish-130)flag(k.finish-offset,gy(k.finish)-14,1.21);
  if(offset<30)flag(-offset-100,gy(0)-14,.91,-1);
  road(vw,vh-cam,offset,gy,level);
  for(const p of k.pads)if(p>offset-80&&p<offset+vw+80){
    at(p-offset,gy(p)-17,1,Math.atan((gy(p+25)-gy(p-25))/50));
    box(-52,-11,104,22,8,'#18d8ee',ink,3);
    for(let i=-1;i<=1;i++){at(i*24,0);shape('M-7 -8L4 0 -7 8 1 8 13 0 1 -8Z',white);back()}back()
  }
  for(const b of k.barriers)if(b>offset-50&&b<offset+vw+50&&!a.hits.has(b))hazard(b-offset,gy(b),t);
  for(const item of k.stars)if(!item.got&&item.x>offset-50&&item.x<offset+vw+50)star(item.x-offset,item.y+4*Math.sin(t*5+item.x),.84,Math.sin(t*4)*.1);
  if(!k.found&&k.gem>offset-60&&k.gem<offset+vw+60)gem(k.gem-offset,gy(k.gem)-168,1,t);
  const pos=a.x-offset,base=gy(a.x)-17;
  if(match&&match.first||ghost){
    const f=(ghost||match.first).trace[Math.max(0,Math.floor(a.time*30))];
    if(f&&f[0]>offset-100&&f[0]<offset+vw+100){
      const [gx,gz]=f; c.save();c.globalAlpha=.48;
      kart(gx-offset,gy(gx)-37-gz,.44,Math.atan((gy(gx+35)-gy(gx-35))/70),gx/15,(save.skin+1)%3,t);c.restore();
      if(Math.abs(gx-a.x)>90)label(ghost?'BEST':'P1',gx-offset,gy(gx)-130-gz,22,white,5)
    }
  }
  disc(pos,base,53,'#08193f63',null,0,7);
  const angle=Math.atan((gy(a.x+35)-gy(a.x-35))/70);
  if(a.boost&&!a.slow)for(let i=0;i<3;i++)box(pos-72-(Math.sin(t*35+i)+1)*20,base-18-6*i-a.z,46,4,2,'#b7ffff');
  kart(pos,base-a.z,.47,a.z>0?-a.vy*.00035:angle,a.x/15,match&&!match.first?(save.skin+1)%3:save.skin,t);
  for(const b of a.bits)disc(b.x-offset,b.y,b.life*12,b.color);
  back();
  const u=Math.max(.72,Math.min(1.15,w/850,h/520));
  at(14,15,u);
  box(0,0,132,50,25,white,ink,4);star(27,24,.61);
  label(a.score+' / 24',85,26,21,ink,0,'Heavy');back();if(k.found)gem(24+137*u,15+24*u,.68*u,t);
  const barW=Math.min(w*(w<650?.58:.34),400),barY=w<650?76:13;
  at((w-barW)/2,barY);
  box(-12,0,barW+24,50,18,'#fffcecef',ink,3);
  const dy=x=>9+(k.ground(x)-(465-130-level*38))*32/(k.rise);
  const cursor=Math.max(0,Math.min(1,(a.x-k.start)/(k.end-k.start)));
  for(const frac of [1,cursor]){
    c.beginPath();
    for(let i=0;i<=94*frac;i++)c.lineTo(i*barW/94,dy(k.start+i*85));
    paint(null,frac===1?'#9bb4c2':'#0a947d',3)
  }
  disc(barW*cursor,dy(a.x),7,sun,ink,2.5);
  flag(barW-3,42,.2);back();
  if(h>490){
    const tag=match?match.first?'P2 · Chase the ghost':'P1 · Set the pace':dayRace?'Daily cup':school?school.nick:names[level];
    label(tag, w/2,barY+74,Math.min(22,w/20),white,5,'Heavy')
  }
  if(a.time<.55)label(a.time<0?Math.ceil(-a.time/.6):'GO!',w/2,h*.36,Math.min(110,h*.16),sun,10);
  else if(a.time<3.5)label('Tap to jump!',w/2,Math.max(h*.31,barY+105),Math.min(w/18,29,h*.055),white,6);
  else if(a.boost>.22&&!a.slow)label('BOOST!',w/2,h*.29,Math.min(44,h*.08),sun,7);
  else if(a.slow)label('Oops!',w/2,h*.29,Math.min(44,h*.08),white,7)
}
$('data').onclick=()=>about();$('track').onclick=()=>tracks();$('garage').onclick=()=>garage();$('help').onclick=()=>help();
$('play').onclick=start;$('pause').onclick=pause;
$('jump').addEventListener('pointerdown',jump);$('jump').onclick=e=>{if(!e.detail)jump()};
canvas.addEventListener('pointerdown',jump);
dialog.oncancel=e=>{e.preventDefault();if(phase==='paused')resume();else if(phase==='result'||match||dayRace||school)home();else if(board)closeRoomPrompt();else home()};
addEventListener('keydown',e=>{
  if(e.repeat)return;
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

