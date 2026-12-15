// Head to head. Time is horizontal. A vertical unit is the same % in both lanes.
function battlePair(left,right,pool){
 const n=left.length;
 if(![24,48].includes(n)||right.length!==n||pool.length!==n)throw Error('Matching hourly windows required');
 const check=(rows,j)=>rows.forEach((r,i)=>{
  if(!Number.isSafeInteger(r[0])||r[0]%3600||i&&r[0]-rows[i-1][0]!==3600||!Number.isFinite(r[j])||r[j]<(j===2?0:Number.MIN_VALUE))throw Error('Bad hourly reading')
 });
 check(left,1);check(right,1);check(pool,2);
 const delta=n===24?86400:0;
 if(left.some((r,i)=>r[0]!==right[i][0]+delta||r[0]!==pool[i][0]))throw Error('Hours do not line up');
 const curves=[left,right].map(rows=>{
  const values=rows.map(r=>100*(r[1]-rows[0][1])/rows[0][1]);
  const low=Math.min(...values),high=Math.max(...values);
  const turns=values.slice(1).map((v,i)=>Math.sign(v-values[i])).filter(Boolean);
  return {rows,values,low,high,span:high-low,turns:turns.filter((v,i)=>i&&v!==turns[i-1]).length}
 });
 const min=Math.min(...curves.map(s=>s.low)),max=Math.max(...curves.map(s=>s.high)),range=max-min||1;
 const pads=[];
 for(let i=0;i<n;i+=12){
  let best=i;
  for(let j=i+1;j<i+12;j++)if(pool[j][2]>pool[best][2])best=j;
  pads.push(best)
 }
 for(const s of curves){
  const heights=s.values.map(v=>(v-min)/range);
  const height=f=>{const p=Math.min(n-1,Math.max(0,f)),j=Math.floor(p),t=p-j;return heights[j]+(heights[Math.min(n-1,j+1)]-heights[j])*t*t*(3-2*t)};
  const start=390,end=start+170*(n-1),ground=x=>465-130*height((x-start)/170);
  Object.assign(s,{start,end,finish:end+290,ground,height,heights,pads:pads.map(i=>start+i*170),
   barriers:[5,13,21,29,37,44].filter(i=>i<n).map(i=>start+170*i),stars:[],intensity:s.values.map((v,i)=>i?Math.abs(v-s.values[i-1]):0)})
 }
 return {n,curves,min,max,range,pads,pool}
}
function battleAnswer(pair,mode){
 const [a,b]=pair.curves.map(s=>mode===2?s.turns:Math.round(s.span*100));
 return a===b?2:(mode===1?a<b:a>b)?0:1
}
if(typeof module!=='undefined')module.exports={battlePair,battleAnswer};

let battle=null;
const matchups=[[2,0],[4,2],[1,0],[0,0]];
const battleNames=i=>i===3?['SOL  24H','SOL  -24H']:matchups[i].map(j=>gpNames[j]);
const bAsk=['Which had the wider swing?','Which had the smaller swing?','Which changed direction more?','Which day had the wider swing?'];
function makeMatch(i,p){
 const count=i===3?24:48;
 const [left,right]=matchups[i].map((id,j)=>labRows(id).slice(-count*(i===3&&j?2:1),i===3&&j?-count:undefined));
 return {...battlePair(left,right,labRows(p).slice(-count)),mode:i,source:p,names:battleNames(i)}
}
function raceStamp(pair){
 const t=pair.pool.at(-1)[0],fresh=installed&&marketTime()-t<10800;
 return '<div class="battleDate"><span>'+(fresh?'Track through':'Saved data')+'</span> · <bdi>'+utcLabel(t)+'</bdi></div>'
}
function battleLobby(mode=0,p=0,preserve=false){
 home(preserve===true);
 const pair=makeMatch(mode,p);
 const label=pair.names;
 const tab=matchups.map((_,j)=>'<button data-pair="'+j+'" aria-pressed="'+(mode===j)+'"><bdi>'+(j===3?'SOL × 2 DAYS':battleNames(j).join(' / '))+'</bdi></button>').join('');
 panel('Battle of the Markets','<div class="battleCard" id="battleCard" data-mode="'+mode+'" data-poolid="'+p+'">'+
 '<div class="battleTabs">'+tab+'</div><canvas id="duelArt" width="736" height="148" aria-hidden="true"></canvas>'+
 '<h2>'+bAsk[mode]+'</h2><div class="bTip">'+(mode===2?'Count switches between rising and falling.':mode===3?'Compare the latest 24 hours with the previous 24.':'Compare the gap from low to high as a share of the starting price.')+'</div>'+
 '<div class="betRow">'+label.map((v,j)=>'<button data-lane="'+j+'"><bdi>'+v+'</bdi></button>').join('')+'</div>'+
 '<p class="bTip"><b>Pick a line to start.</b> You drive the top kart. Tap to jump.</p>'+
 '<div class="poolSwitch"><span>Solana boosts</span>'+[0,1].map(j=>'<button data-engine="'+j+'" aria-pressed="'+(p===j)+'">'+poolName(j)+'</button>').join('')+'</div>'+
 raceStamp(pair)+credit()+'</div>',[['Home',home],['Quick tour',tourIntro],['Skip',()=>startBattle(pair,-1)]]);
 const card=$('battleCard');
 card.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>battleLobby(+b.dataset.pair,p,true));
 card.querySelectorAll('[data-engine]').forEach(b=>b.onclick=()=>battleLobby(mode,+b.dataset.engine,true));
 card.querySelectorAll('[data-lane]').forEach(b=>b.onclick=()=>startBattle(pair,+b.dataset.lane));
 const surface=$('duelArt').getContext('2d');
 surface.scale(2,2);surface.imageSmoothingEnabled=false;
 let last=-1;
 paintBanner=now=>{
  const t=reduced?0:Math.floor(now/55);
  if(t===last||!card.isConnected)return;
  last=t;
  const old=c;c=surface;c.save();
  try{
   box(0,0,368,74,1);
   for(let j=0;j<2;j++){
    c.save();c.beginPath();c.rect(j*184,0,184,74);c.clip();
    const sky=backdrop(j?2:0),dx=(t*(j?2:1))%640;
    blit(sky.far,-dx,-44);blit(sky.far,640-dx,-44);
    blit(sky.near,-dx,-44);blit(sky.near,640-dx,-44);
    for(let x=184*j;x<184*(j+1);x++){box(x,60,1,14,j?8:25);box(x,60,1,3,j?7:30);if((x+t*4)%21<7)box(x,64,1,2,j?62:27)}
    if(j){c.translate(368,0);c.scale(-1,1)}
    gecko(116,60,t/18,1.27,0,false,0,false,false,false,j?1:0,0,0,t*.72,!j);
    c.restore();
   }
   for(let i=0;i<8;i++)box(186-i*2,i*10,6,11,0);
   for(let j=0;j<2;j++)caption(label[j],j?331:37,30,j?61:46);
   ball(183,37,15,0);text('VS',184,30,7,2)
  }finally{c.restore();c=old}
 };paintBanner(0)
}
function startBattle(pair,guess){
 const old=level;
 closePanel();paintBanner=null;phase='race';acc=0;level=0;
 $('home').hidden=$('help').hidden=$('launch').hidden=true;$('pause').hidden=$('controls').hidden=false;
 battle={pair,guess,old,racers:[motorState(),motorState()],elapsed:-2.65,done:0};
 course=pair.curves[0];run=battle.racers[0];run.time=-2.65;
 document.body.classList.add('battling');
 $('announce').textContent=localLine('You drive the top kart. Tap to jump.');tone(440)
}
function leaveBattle(){
 if(!battle)return;level=battle.old;battle=null;document.body.classList.remove('battling')
}
function battleTick(dt){
 const b=battle;b.elapsed+=dt;run.time=b.elapsed;
 if(b.elapsed<0)return;
 for(let j=0;j<2;j++){
  const a=b.racers[j],k=b.pair.curves[j];
  if(a.endTime)continue;
  if(j&&k.barriers.some((v,i)=>i%3!==1&&v-a.x>125&&v-a.x<132))a.buffer=.14;
  const hits=a.hits.size,pads=a.used.size,y=a.z;
  moveKart(a,k,0,dt,false);
  if(!j){if(a.hits.size>hits)tone(147,.17,0,'triangle');else if(a.used.size>pads)tone(790);else if(y===0&&a.z>0)tone(480)}
  if(a.x>=k.finish){a.endTime=b.elapsed;tone(j?660:880)}
 }
 if(b.racers.every(a=>a.endTime)&& (b.done+=dt)>.62)battleReport()
}
function battlePause(){
 phase='paused';
 panel('Pit stop','<p>Battle of the Markets</p>',[['Home',home],['Restart',()=>startBattleAgain()],['Resume',resume,true]])
}
function startBattleAgain(){
 const {pair,guess}=battle;leaveBattle();startBattle(pair,guess)
}
function paintBattle(){
 const {pair,racers,elapsed}=battle,W=viewW,H=viewH,half=F(H/2);
 const progress=cap((elapsed+1.56)/1.25,0,1),m=reduced?1:progress*progress*(3-2*progress),t=reduced?0:clock;
 for(let j=0;j<2;j++){
  const a=racers[j],k=pair.curves[j],color=j?61:46;
  const z=cap(half/540,.173,.246),x0=R(W*.22),offset=R(a.x*z)-x0;
  const X=x=>R(x*z)-offset,Y=x=>R(half*.79-(465-k.ground(x))*z);
  c.save();c.translate(0,j*half);c.beginPath();c.rect(0,0,W,half+1);c.clip();
  const base=R(half*.79-65*z);
  scenery(j?2:0,offset,t,base-116,.1);
  if(m<1){
   c.globalAlpha=1-m;box(0,0,W,half,7);
   for(let i=0;i<5;i++)box(18,half*(.33+i*.12),W-36,1,63);
   for(let i=0;i<=8;i++)box(18+(W-36)*i/8,half*.33,1,half*.48,63);
   c.globalAlpha=1
  }
  const mix=(f,g)=>R(f+(g-f)*m);
  const xx=i=>mix(18+(W-36)*i/(pair.n-1),X(k.start+170*i));
  const yy=i=>mix(half*(.81-.48*k.heights[i]),Y(k.start+170*i));
  if(m<1){
   if(m>0){c.globalAlpha=m;for(let i=0;i<W;i++){const f=(i-xx(0))/(xx(1)-xx(0)||1),y=mix(half*(.81-.48*k.height(f)),Y(k.start+170*f));box(i,y,1,half-y,j?8:25)}c.globalAlpha=1}
   for(let i=1;i<pair.n;i++)if(xx(i-1)<W)line(xx(i-1),yy(i-1),xx(i),yy(i),j?8:26,2);
   for(const i of pair.pads){if(xx(i)<W)ball(xx(i),yy(i),3,60)}
   if(m>.2)line(0,yy(0),xx(0),yy(0),j?8:26,2)
  }else{
   if(j)earth(2,x=>Y((x+offset)/z),offset);else road(offset,x=>Y(x/z));
   for(const v of k.pads)if(X(v)>-16&&X(v)<W+16)boost(X(v),()=>Y(v));
   for(const v of k.barriers)if(!a.hits.has(v)&&X(v)>-24&&X(v)<W+24){
    c.save();c.translate(X(v),Y(v));c.scale(.72,.72);obstacle(j?2:0,0,0,t,v);c.restore()
   }
   const pole=X(k.finish);if(pole<W+20){box(pole,Y(k.finish)-38,2,39,0);flag(pole+2,Y(k.finish)-37)}
  }
  const scale=cap(z*3.65,.64,.9),sx=13*scale/z;
  const pitch=Math.atan2(k.ground(a.x+sx)-k.ground(a.x-sx),2*sx);
  if(m>.5){
   const y=Y(a.x)-a.z*z;
   if(a.z>0)oval(x0,Y(a.x)+2,12,2,1);
   if(a.boost>0)for(let i=0;i<4;i++)box(x0-32-i*4,y-6-i*3,8+i*2,1,i%2?61:7);
   c.save();if(j&&pair.minute)c.globalAlpha=.65;
   gecko(x0,y-(1-m)*half*1.4,t,scale,a.z>5?-a.vy*.0002:pitch,a.boost>0,a.vy,a.slow>.42,false,!!a.endTime,j?1:0,0,0,reduced?0:a.x*z/5,!j);c.restore()
  }
  const label=pair.names[j];
  tileFrame(7,6,89,16,0);text((j?(pair.minute?'GHOST':'CPU'):'YOU')+' / '+label,51,11,color,1);
  const l=W===240?101:108,bar=W===240?58:150;
  stepped(l,8,bar,12,0);box(l+4,13,bar-8,2,3);
  const pct=cap(a.x/k.finish,0,1);box(l+4,13,(bar-8)*pct,2,color);ball(l+4+(bar-8)*pct,14,3,color);
  if(a.endTime&&phase==='race')caption(a.endTime.toFixed(2)+' S',W*.69,half*.42,color);
  c.restore()
 }
 box(0,half-2,W,4,0);
 if(phase==='race'&&elapsed<.32)caption(elapsed< -1?'SAME SCALE':elapsed<0?'READY':'GO!',W/2,half-4,46)
}
function matchPlot(pair){
 const paths=pair.curves.map((s,j)=>{
  const x=i=>12+i*356/(pair.n-1),y=v=>85-72*(v-pair.min)/pair.range;
  const fg=j?'#71eedd':'#ffda55';
  return '<polyline fill="none" stroke="'+fg+'" stroke-width="2.5" stroke-linejoin="round" points="'+s.values.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>'+[s.high,s.low].map(v=>'<circle cx="'+x(s.values.indexOf(v))+'" cy="'+y(v)+'" r="3.8" fill="'+fg+'" stroke="#10192f" stroke-width="1.6"/>').join('')
 });
 return '<svg class="bPlot" viewBox="0 0 380 98" role="img" aria-label="Change from the starting price"><path d="M12 13H368 M12 49H368 M12 85H368" stroke="#344465"/><path stroke="#b1b8c4" stroke-dasharray="4 5" d="M12 '+(85+72*pair.min/pair.range)+'h356"/>'+paths.join('')+'<path id="hourMarker" stroke="#fff9de" d="M368 5v88"/></svg>'
}
function battleReport(){
 if(battle.pair.minute)return minuteFlag(battle);
 const {pair,guess,racers}=battle,ans=battleAnswer(pair,pair.mode),turn=pair.mode===2;
 const times=racers.map(a=>a.endTime.toFixed(2)),win=times[0]===times[1]?'Dead heat':+times[0]<+times[1]?'You won!':'CPU won';
 const verdict=ans===2?'Same':pair.names[ans];
 phase='result';$('controls').hidden=$('pause').hidden=true;
 const measure=s=>turn?s.turns:s.span.toFixed(2)+'%';
 const missing=guess<0||ans===2;
 awardLap(battle,5,Number(guess===ans&&ans!==2));
 panel(win,'<div class="battleCard">'+
 '<div class="finishTimes" dir="ltr">YOU '+times[0]+'s &nbsp; / &nbsp; CPU '+times[1]+'s</div>'+
 '<h2>'+bAsk[pair.mode]+'</h2><div class="bLegend" dir="ltr">'+pair.curves.map((s,j)=>'<b>'+pair.names[j]+' &nbsp; '+measure(s)+'</b>').join('')+'</div>'+
 matchPlot(pair)+'<input id="scrubRace" type="range" min="0" max="'+(pair.n-1)+'" value="'+(pair.n-1)+'" aria-label="Hour">'+
 '<div id="quoteAt" dir="ltr"></div><div class="bAnswer">'+(guess<0?'':'<span>Your pick</span> <bdi>'+pair.names[guess]+'</bdi> · ')+'<span>Answer</span> <strong><bdi>'+(missing?'':guess===ans?'✓ ':'')+verdict+'</bdi></strong><br>'+(turn?'Count switches between rising and falling.':'Swing = (high − low) ÷ first price × 100.')+'</div>'+
 '<details class="bProof"><summary>Solana boosts · '+poolName(pair.source)+'</summary><p>Each block of 12 hours has one boost at its busiest hour. Both karts get the same pads.</p>'+
 pair.pads.map(i=>'<div><bdi>'+acTime(pair.pool[i])+' · '+usd(pair.pool[i][2])+'</bdi></div>').join('')+
 '<a target="_blank" rel="noopener noreferrer" href="'+poolURL(pair.source)+'">Orca · '+poolName(pair.source)+'</a></details>'+credit()+'</div>',
 [['Home',home],['Race Again',()=>startBattleAgain()],['Next battle',()=>battleLobby((pair.mode+1)%4,pair.source),true]]);
 pitReceipt(battle,dialog.querySelector('.finishTimes'));
 const update=()=>{
  const i=+$('scrubRace').value;
  $('hourMarker').setAttribute('d','M'+(12+i*356/(pair.n-1))+' 5v88');
  $('quoteAt').innerHTML=pair.curves.map((s,j)=>'<div>'+utcLabel(s.rows[i][0])+' · '+gpNames[matchups[pair.mode][j]]+' '+usd(s.rows[i][1])+' ('+(s.values[i]>0?'+':'')+s.values[i].toFixed(2)+'%)</div>').join('')
 };
 $('scrubRace').oninput=update;update();tone(win==='You won!'?988:660)
}

// The guided tour always uses the dated data in the submitted film.
function tourBanner(k){
 const el=$('courseFilm'),dst=el.getContext('2d');
 dst.scale(2,2);dst.imageSmoothingEnabled=false;
 let last=-1;const at=performance.now();
 paintBanner=now=>{
  const frame=reduced?86:F((now-at)/40);
  if(frame===last||!el.isConnected)return;last=frame;
  const t=mod(frame/25,8),amount=cap((t-1.25)/1.42,0,1)*cap((8-t)/.55,0,1);
  const m=amount*amount*(3-2*amount),a=cap((t-2.48)/.88,0,1),d=cap((t-3.05)/4.55,0,1);
  const old=c;c=dst;c.save();
  try{
   const W=368,H=121;
   box(0,0,W,H,0);
   for(let x=16;x<W;x+=28)box(x,18,1,92,2);
   for(let y=21;y<=110;y+=15)box(16,y,336,1,2);
   const sky=backdrop(0),scroll=R(40*t);
   if(m){c.globalAlpha=m;blit(sky.far,-R(scroll*.2),-28);blit(sky.near,-scroll,-28);blit(sky.near,640-scroll,-28);c.globalAlpha=1}
   const xx=i=>16+i*336/47;
   const yy=x=>{
    const f=cap((x-16)*47/336,0,47),i=Math.min(46,F(f)),v=f-i;
    const price=k.data[i][1]+(k.data[i+1][1]-k.data[i][1])*v;
    return R(101-(52-18*m)*(price-k.low)/(k.high-k.low||1))
   };
   const stop=16+R(336*cap(t/.93,0,1));
   for(let x=0;x<W;x++){
    const y=yy(x);
    if(x<=stop&&x>=16||m>.2){
     if(m>0){c.globalAlpha=m;box(x,y,1,H-y,41);box(x,y,1,10+R(2*sin(x*.3)),42);box(x,y,1,5,27);c.globalAlpha=1}
     line(x,y,x+1,yy(x+1),m>.5?0:21,2);if(m>.5)px(x,y,7)
    }
   }
   if(t<1)ball(stop,yy(stop),3,46);
   for(const [j,v] of boostHours(k).entries()){
    const amount=cap((t-1.45-j*.16)/.4,0,1);
    if(amount&&m>.2){const x=R(xx(v-1)),y=yy(x)-R((1-amount)*32);tileFrame(x-6,y-4,13,6,60);box(x-3,y-2,7,1,7)}
   }
   if(a&&m>.2){
    const x=R(36+293*d),y=yy(x)-R(70*(1-a)*(1-a));
    if(d>.02)for(let j=0;j<3;j++)oval(x-23-4*j,y-5-j,3-j,2,7);
    gecko(x,y,t,.8,Math.atan2(yy(x+10)-yy(x-10),20)*.48,false,0,false,false,false,0,0,0,t*11)
   }
   tileFrame(7,6,96,16,0);text('SOL / 48 HOURS',55,11,7);
   tileFrame(229,6,132,16,0);text(t<1.4?'COINGECKO':t<3.25?'ORCA / SOLANA':'4 BOOSTS / 1 LAP',295,11,t<1.4?21:46)
  }finally{c.restore();c=old}
 };paintBanner(at)
}

