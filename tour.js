// World Tour flow. The quiz reads the same 48 observations used by the road.
const CHALLENGES=['Find the highest point','Follow the slope','Find the bumpiest part','Find the busiest hour','Compare two lines'];
const lessons=['highest point','overall direction','size of changes','trading activity','relative change'];
const boss=['crabs','lava blobs','penguins','jellies','flying saucers','flying saucers'];
const BONK_POOL='5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9';
const altPrice=PRICE_URL.replace('solana/market','bonk/market'),altPool=VOLUME_URL.replace(POOL,BONK_POOL);
let second=BONK,beat=-1;
function currency(n=level){return n===1||n===3?'BONK':'SOL'}
function currentCourse(){
 if(dayRace)return dayCourse(dayRace.day);
 const fresh=!school;
 return makeCourse(currency()==='SOL'?(fresh?week:WEEK):(fresh?second:BONK),level)
}
function melody(time){
 if(!sound||!audio||reduced&&document.hidden)return;
 const rate=[.23,.18,.27,.21,.19,.16][level],i=Math.floor(time/rate);
 if(i===beat)return;beat=i;
 const scale=[[0,4,7,9,12],[0,3,7,10,12],[0,5,7,11,12],[0,2,7,9,14],[0,3,5,10,15],[0,4,7,11,14]][level];
 const root=[196,164.81,261.63,220,174.61,246.94][level];
 if(i%2===0)tone(root*Math.pow(2,scale[Math.floor(i/8)%4]/12)/2,.21,0,'triangle');
 const note=[2,3,-1,1,2,4,2,-1,3,2,0,1,-1,2,1,-1][i%16];
 if(note!==-1)tone(root*2*Math.pow(2,scale[note]/12),.14,0,level===4?'triangle':'sine')
}
function help(){
 panel('Ready to roll?','<div class="info"><p><b>Tap or press Space.</b> The kart drives itself. Jump just before the '+boss[level]+'.</p><p><b>Grab the pink gem.</b> It unlocks gear in your garage. Blue strips give you a boost.</p><p><b>Watch the hills.</b> At the finish the road becomes a graph. Solve it to collect a sticker.</p><p>Press P to pause. Choose two players to share a device, or Classroom to play together on different screens.</p></div>',[['Back',home],['Race!',start,true]])
}
function garage(){
 const count=save.treasures.length;
 const row=(type,labels,max)=>'<div class="parts">'+labels.map((n,i)=>'<button data-part="'+type+'" data-pick="'+i+'" aria-pressed="'+(save[type]===i)+'" '+(i>max?'disabled':'')+'>'+(type==='skin'?'<i style="background:'+skins[i][0]+'"></i>':'')+n+(i>max?'<small>'+i+(type==='skin'?' finishes':' gems')+'</small>':'')+'</button>').join('')+'</div>';
 panel('Garage','<p>'+save.wins+' finishes · '+count+' of 5 gems</p><h2>Kart paint</h2>'+row('skin',colours,save.wins)+'<h2>Helmet</h2>'+row('hat',['Classic','Sun cap','Crown','Antenna'],count)+'<h2>Body</h2>'+row('kit',['Kart','Surfboard','Rocket'],count),[['Done',home,true]]);
 document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{save[b.dataset.part]=+b.dataset.pick;persist();tone(760);garage()})
}
function book(){
 panel('Sticker book','<p>Answer a world’s question to earn its sticker. Find three pink gems to open Starfall Sprint.</p><div class="album">'+names.slice(0,5).map((s,i)=>'<button data-w="'+i+'" class="'+(save.patches.includes(i)?'earned':'blank')+'">'+sticker(i)+'<span>'+s+'<small>'+lessons[i]+' · '+(save.treasures.includes(i)?'Gem found':'Gem hidden')+'</small></span></button>').join('')+'</div>',[['Home',home],...(save.treasures.length>=3?[['Starfall Sprint',()=>{level=5;start()},true]]:[])]);
 document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{level=+b.dataset.w;home()})
}
$('book').onclick=book;
function about(status=''){
 const k=currentCourse();
 panel('Inside the hills','<p><b>'+names[level]+' · '+currency()+'</b><br>'+stamp(k.data[0])+' – '+stamp(k.data.at(-1))+' UTC</p>'+drawChart(k)+'<div class="info"><p>Each dot is one hour. The road climbs when the price rises. We stretch each world to fit, so steep hills can be small changes.</p><p>The busiest hour in each group of 12 makes a boost. We measure trading activity in dollars on the <a href="https://www.geckoterminal.com/solana/pools/'+(currency()==='SOL'?POOL:BONK_POOL)+'" target="_blank" rel="noreferrer">Orca '+(currency()==='SOL'?'SOL/USDC':'BONK/SOL')+' pool</a> on Solana. Bigger changes add more weather.</p></div><p role="status" class="details">'+(status||(live?'Refreshed tracks':'Saved tracks')+' · 48 readings')+'</p>'+credit(),[['Back',home],['Refresh tracks',refresh,true]])
}
async function refresh(){
 about('Checking both tracks…');const key=$('heading');document.querySelector('.actions button:last-child').disabled=true;
 try{
  const [a,b,d,e]=await Promise.all([PRICE_URL,VOLUME_URL,altPrice,altPool].map(async u=>{const r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error();return r.json()}));
  const left=pairHours(a,b),right=pairHours(d,e);
  if(left[0][0]!==right[0][0]||left[0][0]<week[0][0])throw Error();
  if(dialog.open&&key===$('heading')){week=left;second=right;live=true;about('Both charts updated for solo and two-player races.')}
 }catch{if(key===$('heading')&&dialog.open)about('The two charts could not be aligned. Your current tracks still work.')}
}
function arrange(){
 const tall=w/h<1.05;
 const pos=tall?[[.25,.28],[.73,.39],[.25,.52],[.73,.64],[.28,.765]]:[[.125,.6],[.305,.35],[.5,.62],[.7,.36],[.88,.61]];
 return pos.map(([x,y])=>[x*w,y*h])
}
function drawMap(){
 const pts=arrange(),t=reduced?0:performance.now()/1000,scale=Math.min(w/(w/h<1.05?500:1340),h/(w/h<1.05?960:660),1.2);
 box(0,0,w,h,0,grad(0,h,'#269dda','#58e2dd','#1694c1'));
 for(let i=0;i<95;i++){const x=(113*i+t*6)%w,y=(i*i*137)%h;shape('M'+x+' '+y+'q7 7 15 0q7 7 15 0',null,'#defefe48',3)}
 for(let i=0;i<6;i++)cloud((i*318+t*9)%(w+360)-150,(i%2?.84:.15)*h,.6*scale,'#eaffff90');
 c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(([x,y],i)=>c.bezierCurveTo(pts[i][0],y,x,pts[i][1],x,y));c.setLineDash([6,13]);paint(null,white,5);c.setLineDash([]);
 pts.forEach(([x,y],i)=>{miniIsland(x,y+Math.sin(t*2+i)*3,i,scale,t);const b=$('isle'+i);b.style.left=x+'px';b.style.top=y+14*scale+'px'});
 if(w>650){at(w*.08,h*.22,.5*scale,Math.sin(t)*.08);shape('M-61 0H61L41 26H-31Z','#fc6b35',ink,5);shape('M0 -80L47 -10H0Z M-6 -65L-52 -9H-6Z',white,ink,4);back()}
}
function hideMap(){$('map').hidden=true;$('map').innerHTML='';document.body.classList.remove('atlas')}
function tracks(){
 closePanel();phase='map';$('home').hidden=true;$('map').hidden=false;document.body.classList.add('atlas');
 $('map').innerHTML='<button id="mapBack" class="mini">Home</button><h1>World Tour</h1>'+names.slice(0,5).map((n,i)=>'<button class="isle '+(i===level?'selected':'')+'" id="isle'+i+'">'+n+'<small>'+lessons[i]+'</small></button>').join('')+'<div class="mapNote">Pick an island to race</div>';
 $('mapBack').onclick=home;drawMap();
 for(let j=0;j<5;j++)$('isle'+j).onclick=()=>{level=j;start()}
}
window.addEventListener('keydown',e=>{if(phase==='map'&&e.key==='Escape')home()});
function traceKey(k){return 'gr-ghost-'+level+'-'+k.data[0][0]+'-'+k.data[47][1]}
function readBest(k){
 try{const a=JSON.parse(localStorage.getItem('gr-best-'+level));return a&&a.id===traceKey(k)&&Array.isArray(a.trace)?a:null}catch{return null}
}
function finish(){
 $('pause').hidden=$('controls').hidden=true;phase='reveal';fadeAt=performance.now();
 if(!dayRace)save.best[level]=Math.max(save.best[level],run.score);save.wins++;
 if(course.found){if(level<5&&!save.treasures.includes(level))save.treasures.push(level)}
 if(!match&&!dayRace&&!school&&(!ghost||run.time<ghost.seconds))try{localStorage.setItem('gr-best-'+level,JSON.stringify({id:traceKey(course),seconds:run.time,trace:run.trace}))}catch{}
 persist();[523,659,784,1047].forEach((n,i)=>tone(n,.28,i*.12));chartState=question(course,level);$('announce').textContent='Your road is turning into a graph.';
}
function question(k,n){
 const p=k.data.map(a=>a[1]),vol=k.data.map(a=>a[2]),three=['Start','Middle','End'],sum=a=>a.reduce((s,v)=>s+v,0),pct=a=>a.map(v=>100*(v/a[0]-1));
 let ask='Where is the highest point?',explain='The highest dot is the top of the tallest hill.',choices=three,answer=k.answer,values=p,other=null,bars=false;
 if(n===1){ask='Where did you finish?';choices=['Higher','Lower','Same'];answer=p[47]>p[0]?0:p[47]<p[0]?1:2;explain='Compare the last dot with the first. Ignore the bumps in between.'}
 if(n===2){
  ask='Which part changed the most?';bars=true;values=k.intensity;
  const v=[0,1,2].map(j=>sum(values.slice(j*16,j*16+16)));answer=v.indexOf(Math.max(...v));
  explain='We added the size of each change, up or down. '+v.map((x,i)=>three[i]+' '+x.toFixed(1)+'%').join(' · ')+'.'
 }
 if(n===3){ask='Where was the busiest hour?';bars=true;values=vol;answer=Math.floor(vol.indexOf(Math.max(...vol))/16);explain='Taller bars mean more trading. The tallest bar made a blue boost.'}
 if(n===4){ask='Which line ended higher?';values=pct(p);other=pct((school||dayRace?BONK:second).slice(dayRace?(dayRace.day*37)%97:96).slice(0,48).map(a=>a[1]));choices=['SOL','BONK','Tie'];answer=values[47]>other[47]?0:values[47]<other[47]?1:2;
 explain='Both lines start at zero. SOL changed '+values[47].toFixed(2)+'% and BONK changed '+other[47].toFixed(2)+'%.'}
 return {ask,explain,choices,answer,values,other,bars,n}
}
function closeQuiz(){$('quiz').hidden=true;$('quiz').innerHTML='';document.body.classList.remove('graphing')}
function revealFrame(now){
 const k=course,q=chartState;
 if(!q)return;
 const u=phase==='quiz'||reduced?1:Math.min(1,Math.max(0,(now-fadeAt)/2400)),v=Math.min(1,u*1.35),f=v*v*(3-2*v);
 const s=Math.min(h/620,w/660),view=run.x-w/s*.246,cam=h/s*.68-382+(382-k.ground(run.x))*.49;
 const y0=h*.31,y1=h*.69,x0=w*.1,x1=w*.9,wide=x1-x0;
 const blend=(a,b)=>a+(b-a)*f,px=i=>x0+wide*i/47;
 if(f<1)scenery(w,h,run.x,clock,level);
 c.save();c.globalAlpha=f;box(0,0,w,h,0,'#fffbed');
 for(let i=0;i<=8;i++){const y=y0+(y1-y0)*i/8;box(x0,y,wide,1,0,'#c2ded8')}
 for(let j=0;j<=24;j++){const x=x0+wide*j/24;box(x,y0,1,y1-y0,0,'#c2ded8')}
 if(q.n!==1&&!q.other)for(let j of [1,2]){const x=x0+wide*j/3;c.setLineDash([6,6]);c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);paint(null,'#6999a7',2);c.setLineDash([])}
 back();
 const p=k.data.map(r=>r[1]),lo=q.other?Math.min(...q.values,...q.other):k.low,hi=q.other?Math.max(...q.values,...q.other):k.high;
 const yy=a=>y1-(a-lo)/(hi-lo||1)*(y1-y0),tail=q.other?q.values:p;
 const line=(points,color)=>{
  c.beginPath();
  for(let j=0;j<=47*8;j++){const i=j/8,raw=k.start+i*170,a=Math.min(46,Math.floor(i)),z=i-a;
   const x=blend((raw-view)*s,px(i)),y=blend((k.ground(raw)+cam)*s,yy(points[a]+(points[a+1]-points[a])*z));
   c.lineTo(x,y)
  }
  paint(null,color,blend(27*s,Math.min(6,w*.009)))
 };
 const bars=Math.max(0,(u-.78)/.22);
 if(q.bars&&bars>0){
  const high=Math.max(...q.values);q.values.forEach((value,i)=>{const size=(y1-y0)*value/(high||1)*bars;box(x0+wide*(i+.1)/48,y1-size,wide*.8/48,size,2,q.n===2?'#5257bf':'#068395')})
 }
 c.save();if(q.bars)c.globalAlpha=1-bars*.91;
 line(tail,'#087a67');back();
 if(q.other&&bars>0){c.save();c.globalAlpha=bars;line(q.other,'#c33e68');back()}
 if(!q.bars||u<.82){
  if(u>.76)disc(px(0),yy(tail[0]),5,sun,ink,2);
  const dest=x1;
  kart(blend((run.x-view)*s,dest),blend((k.ground(run.x)+cam-17)*s,yy(tail[47])-5),blend(.47*s,Math.min(.39,w/1550)),0,run.x/15,save.skin,clock)
 }
 if(u===1){
  if(q.other){for(const [vals,col] of [[q.values,'#087a67'],[q.other,'#c33e68']])disc(x1,yy(vals.at(-1)),5,col,white,2)}
  if(phase==='reveal')showQuiz(q);
 }else if(f>.55)label('48 HOURS OF REAL DATA',w/2,h*.19,Math.min(42,w/19),ink)
}
function showQuiz(q){
 phase='quiz';document.body.classList.add('graphing');$('quiz').hidden=false;
 const unit=q.n===3?'Trading volume · BONK / SOL':q.n===2?'Size of each hourly change':q.other?'Change from the start':currency()+' price · 48 hours';
 $('quiz').innerHTML='<div class="ask"><small>'+unit+'</small><h1>'+q.ask+'</h1>'+(q.other?'<b class="legend">SOL · green &nbsp; <span>BONK · pink</span></b>':'')+'</div><div id="answerRow" class="'+(q.other||q.n===1?'compact':'')+'">'+q.choices.map((txt,i)=>'<button data-answer="'+i+'">'+txt+'</button>').join('')+'</div><div class="graphSource">'+stamp(course.data[0])+' – '+stamp(course.data[47])+' UTC · CoinGecko API · GeckoTerminal</div>';
 document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>resolveQuiz(+b.dataset.answer));
 $('quiz').onclick=e=>{if(e.target!==$('quiz')||q.n===1||q.other||e.clientY<h*.27||e.clientY>h*.71||e.clientX<w*.08||e.clientX>w*.92)return;resolveQuiz(Math.max(0,Math.min(2,Math.floor((e.clientX-w*.1)/(w*.8)*3))))};
 $('announce').textContent=q.ask
}
function resolveQuiz(i){
 if(phase!=='quiz')return;
 const q=chartState,yes=i===q.answer,first=!q.tried;
 if(!yes&&first&&!match&&!school&&!dayRace){
  q.tried=true;tone(235);document.querySelector('[data-answer="'+i+'"]').disabled=true;
  document.querySelector('.ask h1').textContent=['Find the tallest hill','Check the first and last dots','Look for lots of tall bars','Find the tallest bar','Compare the last two dots','Find the tallest hill'][q.n];return
 }
 phase='result';closeQuiz();const a={stars:run.score,t:Math.round(run.time*100),trace:run.trace,points:run.score+(yes&&first?3:0)};
 if(yes&&level<5&&!save.patches.includes(level))save.patches.push(level);
 if(dayRace)save.daily={day:dayRace.day,points:Math.max(save.daily?.day===dayRace.day?save.daily.points:0,a.points)};
 persist();tone(yes?880:230);if(yes)tone(1175,.24,.1);
 const pass=match&&!match.first;
 let buttons=[['Home',home],['Again',start],['Next world',()=>{level=(level+1)%5;start()},true]];
 if(dayRace)buttons=[['Home',home],['Try again',start,true]];
 if(match)buttons=pass?[['Pass to player 2',()=>{match.first=a;panel('Player 2',ribbon('P1',a.points+' points to beat')+'<p>Chase the ghost and solve the chart!</p>',[['Start race',start,true]])},true]]:[['See results',()=>podium(match.first,a),true]];
 if(school)buttons=[];
 const info=(yes&&level<5?'<div class="prize">'+sticker(level)+'</div>':'')+'<p><b>'+q.choices[q.answer]+'</b> · '+q.explain+'</p>'+ribbon('★',a.stars+' stars + '+(a.points-a.stars)+' bonus · '+a.points+' pts')+'<p>'+(a.t/100).toFixed(2)+' s'+(course.found?' · Pink gem found!':'')+(ghost?' · Best '+Math.min(run.time,ghost.seconds).toFixed(2)+' s':'')+'</p>'+(school?'<p id="sendMsg" role="status">Sharing your answer…</p>':'');
 panel(yes?'You got it!':'Good race!',info,buttons);
 if(school)sendResult(i,a.stars)
}
home();document.fonts.load('20px Racing');document.fonts.load('20px Heavy');requestAnimationFrame(frame);
if(/^#join=[A-Z2-9]{8}$/.test(location.hash))joinPrompt(location.hash.slice(6));
