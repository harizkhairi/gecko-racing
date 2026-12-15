// World Tour flow. The quiz reads the same 48 observations used by the road.
const CHALLENGES=['Find the highest point','Follow the slope','Find the bumpiest part','Find the busiest hour','Compare two lines'];
const lessons=['highest point','up or down','how bumpy','busiest hour','which grew more'];
const boss=['crabs','lava blobs','penguins','jellies','flying saucers','flying saucers'];
const BONK_POOL='5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9';
const altPrice=PRICE_URL.replace('solana/market','bonk/market'),altPool=VOLUME_URL.replace(POOL,BONK_POOL);
let second=BONK;
function currency(n=level){return n===1||n===3?'BONK':'SOL'}
function currentCourse(){
 if(academyLap?.sea)return makeCourse(academyLap.sea.courseRows,0,0);
 if(academyLap?.pool!=null)return boostCourse(academyLap.pool,academyLap.offset);
 if(academyLap)return academyWindow(level,academyLap.offset);
 if(special)return makeCourse(special.rows,level,0);
 if(lab)return labCourse();
 if(dayRace)return dayCourse(dayRace.day);
 const fresh=!school;
 return makeCourse(currency()==='SOL'?(fresh?week:WEEK):(fresh?second:BONK),level,installed?96:undefined)
}
function help(){
 panel('Ready to roll?','<div class="info"><p><b>Choose the higher dot for turbo.</b> Then tap or press Space to jump. The kart drives itself. Jump just before the '+boss[level]+'.</p><p><b>Spend race points in Garage → Rewards. Grab the pink gem.</b> It unlocks gear in your garage. The busiest trading hour in each set of 12 puts a blue boost on the road.</p><p><b>Watch the hills.</b> At the finish the road becomes a graph. Solve it to collect a sticker.</p><p>Press P to pause. Choose two players to share a device, or Classroom to play together on different screens.</p></div>',[['Back',home],['Developer',()=>developerPage(help)],['Race!',start,true]])
}
function garage(){
 const count=save.treasures.length;
 const row=(type,labels,max)=>'<div class="parts">'+labels.map((n,i)=>'<button data-part="'+type+'" data-pick="'+i+'" aria-pressed="'+(save[type]===i)+'" '+(i>max?'disabled':'')+'>'+(type==='skin'?'<i style="background:'+skins[i][0]+'"></i>':'')+n+(i>max?'<small>'+i+(type==='skin'?' finishes':' gems')+'</small>':'')+'</button>').join('')+'</div>';
 panel('Garage','<p>'+save.wins+(save.wins===1&&prefs.lang==='en'?' finish · ':' finishes · ')+count+' of 5 gems</p><h2>Kart paint</h2>'+row('skin',colours,save.wins)+'<h2>Helmet</h2>'+row('hat',['Classic','Sun cap','Crown','Antenna'],count)+'<h2>Body</h2>'+row('kit',['Kart','Surfboard','Rocket'],count),[['Stickers',book],['Done',home,true]]);
 garageMenu();garagePass()
}
function book(){
 panel('Sticker book','<p>Answer a world’s question to earn its sticker. Find three pink gems to open Starfall Sprint.</p><div class="album">'+names.slice(0,6).map((s,i)=>'<button data-w="'+i+'" class="'+((i===5?save.treasures.length>=3:save.patches.includes(i))?'earned':'blank')+'">'+sticker(i)+'<span>'+s+'<small>'+(i===5?(save.treasures.length>=3?'Unlocked':'Find 3 gems'):lessons[i]+' · '+(save.treasures.includes(i)?'Gem found':'Gem hidden'))+'</small></span></button>').join('')+'</div>',[['Home',home],...(save.treasures.length>=3?[['Starfall Sprint',()=>{level=5;start()},true]]:[])]);
 document.querySelectorAll('[data-w]').forEach(b=>{if(+b.dataset.w===5&&save.treasures.length<3)b.disabled=true;b.onclick=()=>{level=+b.dataset.w;if(level===5)start();else home()}})
}
$('book').onclick=()=>academyCase(5,academyNext(5));
function about(status=''){
 const k=currentCourse();
 panel('Inside the hills','<p><b>'+names[level]+' · '+currency()+'</b><br>'+stamp(k.data[0])+' – '+stamp(k.data.at(-1))+' UTC</p>'+drawChart(k)+'<div class="info"><p>Each dot is one hour. The road climbs when the price rises. We stretch each world to fit, so steep hills can be small changes.</p><p>The busiest hour in each group of 12 makes a boost. We measure trading activity in dollars on the <a href="https://www.geckoterminal.com/solana/pools/'+(currency()==='SOL'?POOL:BONK_POOL)+'" target="_blank" rel="noreferrer">Orca '+(currency()==='SOL'?'SOL/USDC':'BONK/SOL')+' pool</a> on Solana. Bigger changes add more weather.</p></div><p role="status" class="details">'+(status||(live?'Refreshed tracks':'Saved tracks')+' · 48 readings')+'</p>'+credit(),[['Back',home],['Pool race',()=>poolLab()],['Quick tour',tourIntro],['Market data',marketPage,true]])
}
async function refresh(){
 about('Checking both tracks…');const key=$('heading');document.querySelector('.actions button:last-child').disabled=true;
 try{
  await syncMarket('week',true);const [left,right]=await freshPair();
  if(left[0][0]!==right[0][0]||left[0][0]<week[0][0])throw Error();
  if(dialog.open&&key===$('heading')){installReadings(rolling);about('Both charts updated for solo and two-player races.')}
 }catch{if(key===$('heading')&&dialog.open)about('The two charts could not be aligned. Your current tracks still work.')}
}
function hideMap(){$('map').hidden=true;$('map').innerHTML='';document.body.classList.remove('atlas')}
function tracks(){
 closePanel();phase='map';$('home').hidden=true;$('map').hidden=false;document.body.classList.add('atlas');
 $('map').innerHTML='<button id="mapBack" class="mini">Home</button><h1>World Tour</h1>'+names.slice(0,5).map((n,i)=>'<button class="isle '+(i===level?'selected':'')+'" id="isle'+i+'">'+n+'<small>'+lessons[i]+'</small></button>').join('')+'<div class="mapNote">Pick an island to race</div>';
 $('mapBack').onclick=home;
 const clash=document.createElement('button');clash.id='clash';clash.setAttribute('translate','no');
 clash.innerHTML=pixelSign('boost')+'Giant Clash';clash.onclick=()=>Giants.menu();
 $('map').append(clash);drawMap();
 $('isle'+level)?.setAttribute('aria-current','true');
 if(document.body.matches(':focus-within'))$('isle'+level)?.focus({preventScroll:true})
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
 if(!academyLap&&!lab&&!match&&!dayRace&&!school&&(!ghost||run.time<ghost.seconds))try{localStorage.setItem('gr-best-'+level,JSON.stringify({id:traceKey(course),seconds:run.time,trace:run.trace}))}catch{}
 persist();[523,659,784,1047].forEach((n,i)=>tone(n,.28,i*.12));chartState=question(course,level);$('announce').textContent='Your road is turning into a graph.';
}
function question(k,n){
 const p=k.data.map(a=>a[1]),vol=k.data.map(a=>a[2]),three=['Start','Middle','End'],sum=a=>a.reduce((s,v)=>s+v,0),pct=a=>a.map(v=>100*(v/a[0]-1));
 let ask='Where is the highest point?',explain='Hour '+(k.peak+1)+' had the highest price, '+usd(k.high)+'. That made the tallest hill.',choices=three,answer=k.answer,values=p,other=null,bars=false;
 if(n===1){ask='Where did you finish?';choices=['Higher','Lower','Same'];answer=p[47]>p[0]?0:p[47]<p[0]?1:2;explain='The first dot was '+usd(p[0])+'. The last was '+usd(p[47])+'. Compare the ends to see the trend.'}
 if(n===2){
  ask='Which part changed the most?';bars=true;values=k.intensity;
  const v=[0,1,2].map(j=>sum(values.slice(j*16,j*16+16)));answer=v.indexOf(Math.max(...v));
  explain='We added the size of each change, up or down. '+v.map((x,i)=>three[i]+' '+x.toFixed(1)+'%').join(' · ')+'.'
 }
 if(n===3){ask='Where was the busiest hour?';bars=true;values=vol;answer=Math.floor(vol.indexOf(Math.max(...vol))/16);explain='Hour '+(vol.indexOf(Math.max(...vol))+1)+' led with '+usd(Math.round(Math.max(...vol)))+' traded. Each dot marks a 12-hour block’s boost. The busiest hour gives the longest boost.'}
 if(n===4){ask='Which line ended higher?';values=pct(p);other=pct((academyLap?(academyLap.offset===undefined?BONK.slice(96,144):BONK.slice(academyLap.offset,academyLap.offset+48)):special?BONK.slice(special.offset,special.offset+48):dayRace?dayRace.compare:(school?BONK:second).slice(96,144)).map(a=>a[1]));choices=['SOL','BONK','Tie'];answer=values[47]>other[47]?0:values[47]<other[47]?1:2;
 explain='Both lines start at zero. SOL changed '+values[47].toFixed(2)+'% and BONK changed '+other[47].toFixed(2)+'%.'}
 return {ask,explain,choices,answer,values,other,bars,n}
}
function closeQuiz(){$('quiz').hidden=true;$('quiz').innerHTML='';document.body.classList.remove('graphing')}
function showQuiz(q){
 phase='quiz';document.body.classList.add('graphing');$('quiz').hidden=false;
 const unit=q.n===3?'Dollars traded · '+((lab?lab.asset===1:currency()==='BONK')?'BONK / SOL':'SOL / USDC'):q.n===2?'Size of each hourly change':q.other?'Change from the start':routeName()+' price · 48 hours';
 $('quiz').innerHTML='<div class="ask"><small>'+unit+'</small><h1>'+q.ask+'</h1>'+(q.other?'<b class="legend">SOL · green &nbsp; <span>BONK · pink</span></b>':'')+'</div><div id="answerRow" class="'+(q.other||q.n===1?'compact':'')+'">'+q.choices.map((txt,i)=>'<button data-answer="'+i+'" aria-keyshortcuts="'+(i+1)+'">'+txt+'</button>').join('')+'</div><div class="graphSource">'+stamp(course.data[0])+' – '+stamp(course.data[47])+' UTC · '+dataLinks()+'</div>';
 document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>resolveQuiz(+b.dataset.answer));
 $('quiz').onclick=e=>{const {left,width}=e.currentTarget.getBoundingClientRect();if(e.target!==$('quiz')||q.n===1||q.other||e.clientY<h*.27||e.clientY>h*.71||e.clientX<left+width*.08||e.clientX>left+width*.92)return;resolveQuiz(Math.max(0,Math.min(2,Math.floor((e.clientX-left-width*.1)/(width*.8)*3))))};
 guideChoices(q);$('announce').textContent=q.ask
}
// Reuse the quiz scale so the explanation points to the exact evidence.
function evidence(q){
 const v=q.values,o=q.other,n=q.n,group=!o&&n!==1;
 const hi=Math.max(...v,...(o||[])),lo=q.bars?0:Math.min(...v,...(o||[]));
 const x=i=>8+288*i/47,y=z=>68-55*(z-lo)/(hi-lo||1);
 const path=(values,color)=>'<polyline points="'+values.map((z,i)=>x(i)+','+y(z)).join(' ')+'" stroke-width="3" stroke="'+color+'" fill="none"/>';
 const dot=(i,z,color='#ffd545')=>'<circle cx="'+x(i)+'" cy="'+y(z)+'" r="4.7" fill="'+color+'" stroke="#10192f"/>';
 let s=group?'<rect x="'+(4+q.answer*99)+'" width="99" height="80" fill="#ffeb9d" stroke="none"/>':'';
 if(q.bars){
  s+=v.map((z,i)=>'<path d="M'+x(i)+' 68V'+y(z)+'" stroke-width="4" stroke="'+(F(i/16)===q.answer?'#087265':'#8db5ac')+'"/>').join('');
  if(n===3)for(const pad of course.pads){const i=(pad-course.start)/170;s+=dot(i,v[i],v[i]===hi?'#ffd545':'#6dfff4')}
 }else{
  s+=path(v,'#087265');
  if(o)s+=path(o,'#b12c49')+dot(47,o[47],'#ff77a4')+dot(47,v[47],'#8befcf');
  else s+=n===1?dot(0,v[0])+dot(47,v[47]):dot(course.peak,hi)
 }
 return '<div class="recap">'+(q.chosen===q.answer&&n<5?sticker(n):'')+'<svg role="img" aria-label="'+q.choices[q.answer]+' is correct" viewBox="0 0 305 80">'+s+'</svg></div>'+credit()
}
function usd(v){return '$'+v.toLocaleString('en-US',{maximumFractionDigits:v<.001?10:2})}


function resolveQuiz(i){
 if(phase!=='quiz'||document.querySelector('[data-answer="'+i+'"]')?.disabled)return;
 const q=chartState,yes=i===q.answer,first=!q.tried;
 if(first&&academyLap?.pool==null&&!school&&!match&&!dayRace&&!lab&&!special&&level<5)academyMark(level,lapId(course.data,level),yes);
 if(!yes&&first&&!match&&!school&&!dayRace){
  q.tried=true;tone(235);$('quiz').removeAttribute('data-look');document.querySelector('[data-answer="'+i+'"]').disabled=true;
  document.querySelector('.ask h1').textContent=['Find the tallest hill','Check the first and last dots','Look for lots of tall bars','Find the tallest bar','Compare the last two dots','Find the tallest hill'][q.n];$('announce').textContent=document.querySelector('.ask h1').textContent;return
 }
 phase='result';q.chosen=i;closeQuiz();const a={stars:run.score,t:Math.round(run.time*100),trace:run.trace,points:run.score+(yes&&first?3:0)};
 a.right=yes;
 if(school?.gp)a.points=a.stars+6*yes+2*!!run.rocket;
 if(!special)awardLap(run,a.points,+(first&&yes));
 if((yes||match?.first?.right)&&(!match||match.first)&&level<5&&!save.patches.includes(level))save.patches.push(level);
 if(dayRace)recordCup(a);
 persist();if(match&&!match.first)tone(550);else{tone(yes?880:230);if(yes)tone(1175,.24,.1)}
 if(special){specialResult(a);return}
 if(academyLap?.guide){tourFinishLap(a,q);return}
 const pass=match&&!match.first;
 let buttons=[['Home',home],['Race Again',start],['Next world',()=>{level=(level+1)%5;start()},true]];
 if(dayRace)buttons=[['Home',home],['Save card',()=>cupCard(a)],['Challenge a friend',()=>shareCup(a)],['Race Again',start,true]];
 if(match)buttons=pass?[['Pass to player 2',()=>{match.first=a;panel('Player 2',ribbon('P1','Answer locked')+'<p>Chase the ghost and solve the chart!</p>',[['Start race',start,true]])},true]]:[['See results',()=>podium(match.first,a),true]];
 if(pass){panel('Answer locked','<p>Hand the device to player 2. Both results appear after the second race.</p>',buttons);return}
 if(lab&&!school)buttons=[['Home',home],['Race Again',start],['New line',()=>{home();dataLab()},true]];
 if(!match&&!school)buttons.splice(1,0,['Race Recap',replayLap]);
 if(school)buttons=[];
 const link=lapChallenge();if(link)buttons.splice(2,0,['Challenge',()=>shareLap(link)]);
 if(academyLap?.pool!=null)buttons=[['Home',home],['Race Recap',()=>replayLap()],['Switch pool',()=>academyLap.sea?openCircuit(1-academyLap.pool):poolLab(null,1-academyLap.pool,academyLap.offset),true]];
 else if(academyLap)buttons=[['Home',home],['Race Recap',()=>replayLap()],['Passport',academyPassport],['5-day plan',academyPlan],level===4?['Graph scale',()=>academyCase(),true]:['Detective',()=>academyCase(6),true]];
 else if(!school&&!match&&!dayRace&&!lab&&level<5)buttons.splice(1,0,['Passport',academyPassport]);
 if(run.clashGoal!=null){
  const target=run.clashGoal;
  buttons=[['Home',home],['Race Recap',replayLap],['Race Again',()=>Giants.earn(target)],['Giant Clash',()=>Giants.menu(target),true]]
 }
 const info=(academyLap?'<p>'+academyPrompts[level]+'</p>':'')+(lab?'<p>'+sourceName()+' · '+stamp(course.data[0])+' – '+stamp(course.data.at(-1))+' UTC</p>':'')+evidence(q)+'<p><b>'+q.choices[q.answer]+'</b> · '+q.explain+'</p>'+lapScores(a)+'<p>'+(a.t/100).toFixed(2)+' s'+(a.points===27&&!run.hits.size?' · Perfect lap!':run.hits.size?' · '+run.hits.size+(run.hits.size===1&&prefs.lang==='en'?' bump':' bumps'):' · Clean lap!')+(dayRace?' · '+save.daily.streak+' day streak':course.found?' · Pink gem found!':'')+(ghost?' · Best '+Math.min(run.time,ghost.seconds).toFixed(2)+' s':'')+'</p>'+(school?'<p id="sendMsg" role="status">'+(school.solo?'':'Sharing your answer…')+'</p>':'');
 if(academyLap?.sea)buttons.splice(1,0,['Solana Circuit',()=>openCircuit(academyLap.pool)]);
 panel(yes?'You got it!':'Good race!',info+(dayRace?cupProgress(a):''),buttons);
 if(!match)pitReceipt(run,dialog.querySelector('.lapScores'),!school);
 if(school?.gp)sendPrix(+yes);else if(school)sendResult(i,a.stars)
}
initLanguage();launchFeeds();home();document.fonts.load('20px Grid');document.fonts.load('20px Heavy');requestAnimationFrame(frame);




eventHash();
addEventListener("hashchange",()=>{if(!school&&!board)eventHash()});
