// Small original 16px signs. Keep outlines on the artwork, never on letters.
const signs={
 garage:['...##########...','..#wwwwwwwwww#..','..#rrrrrrrrrr#..','.##############.','.#tttttttttttt#.','.#tt########tt#.','.#t#wwbbbbww#t#.','.#t#bbddbbbb#t#.','.##rrrrrrrrrr##.','.#yyrwwwwwwryy#.','.#rrrrrrrrrrrr#.','.#dd########dd#.','.##############.','..###......###..'],
 track:['.##.............','.#####....#####.','.#www#####wwww#.','.#w##wwww#ww###.','.#w##ww##w##ww#.','.#www####w##ww#.','.#w##wwww#ww###.','.#w##ww##w##ww#.','.#www####w##ww#.','.#####...######.','.#d#............','.#d#............','.#d#............','.###............'],
 book:['................','..#####..#####..','.#wwwww##wwwww#.','#gwwwwwwwwwwwwg#','#gwdddw##wdddwg#','#gwwwww##wwwwwg#','#gwdddw##wdddwg#','#gwwwww##wwwwwg#','#gwdddw##wwwwwg#','#gwwwww##wppwwg#','#g#####gg#pp##g#','#gggggg##gppggg#','.######gg#p#.##.','.......##.......'],
 classroom:['.##############.','#yyyyyyyyyyyyyy#','#y############y#','#y#tttttttttt#y#','#y#tttttttwwt#y#','#y#ttttwtwttt#y#','#y#tttwtttttt#y#','#y#twwtttwwwt#y#','#y#tttttttttt#y#','#y############y#','#yyyyyyyyyyyyyy#','.##############.','...#y#....#y#...','...###....###...'],
 daily:['...##########...','..##wyyyyyyy##..','.##ywyyyyyyyo##.','#oy#wywwyyyy#yo#','#oy#wywwyyyo#yo#','.###yyyyyyyo###.','..##oyyyyyo##...','....#ooooo#.....','.....##y##......','......#y#.......','....##yyy##.....','...#yyyyyyo#....','...#########....'],
 duel:['...###....###...','..#wwb#..#wwr#..','.#wbbb###wrrr#..','.#bbwwww#rwwww#.','.#bbbb##.rrrr##.','..####....####..','................','..####....####..','.#wbbb#..#wrrr#.','#bbbbbb##rrrrrr#','#bbbbbd##rrrrro#','################'],
 gem:['....########....','...#wwpppppp#...','..#wwp#pp#ppp#..','.#wwpp#pp#pppp#.','################','.#mpp#pppp#ppm#.','..#mp#pppp#pm#..','...#mm#pp#m#....','....#m#pp#m#....','.....#mmmm#.....','......#mm#......','.......##.......'],
 lock:['.....######.....','....#wwwwdd#....','...#ww####dd#...','...#wd#..#dd#...','...#wd#..#dd#...','..############..','..#wyyyyyyyyo#..','..#wyy####yyo#..','..#yyy####yyo#..','..#yyyy##yyyo#..','..#yyyy##yyyo#..','..#oooooooooo#..','..############..'],
 star:['.......##.......','......#ww#......','......#wy#......','.....#wyyy#.....','.####wyyyyy####.','#wwwwyyyyyyyyyo#','.#wyyyyyyyyyyo#.','..#yyyyyyyyyo#..','...#yyyyyyyo#...','...#yyyyyyyo#...','..#yyyyoyyyyo#..','..#yyo####yyo#..','..#o##....##o#..','..##........##..'],
 boost:['.......###......','......#ww#......','.....#wwb#......','....#wwb#.......','...#wwbb######..','..#wwbbbbbbbb#..','.######bbbbb#...','......#bbbb#....','.....#bbbb#.....','.....#bbb#......','....#bbb#.......','....#bb#........','...#bb#.........','...###..........']
};
function pixelSign(name){
 const palette={'#':'#10192f',w:'#fffefa',y:'#ffda41',o:'#ed8b38',r:'#f54843',d:'#55678c',b:'#53cdf8',t:'#09695b',g:'#51dba6',p:'#ff76ad',m:'#c53d7d'};
 const paths={};
 signs[name].forEach((row,y)=>[...row].forEach((v,x)=>{if(palette[v])paths[v]=(paths[v]||'')+'M'+x+' '+(y+1)+'h1v1h-1Z'}));
 return '<svg class="sign" aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+Object.keys(paths).map(v=>'<path fill="'+palette[v]+'" stroke="none" d="'+paths[v]+'"/>').join('')+'</svg>'
}
function arrangeHome(){
 const dock=document.createElement('nav');dock.id='dock';
 for(const id of ['garage','track','book','classroom','daily','duel']){
  const b=$(id);b.querySelector('svg')?.remove();b.insertAdjacentHTML('afterbegin',pixelSign(id));
  if(!['duel','daily'].includes(id))dock.append(b)
 }
 $('home').insertBefore(dock,$('data'));
 $('home').prepend($('play').parentNode);
 $('play').insertAdjacentHTML('afterbegin','<i class="raceArrow" aria-hidden="true"></i>');
 $('pause').innerHTML='<i class="pauseBars" aria-hidden="true"></i>';
 $('jump').insertAdjacentHTML('afterbegin','<i class="air" aria-hidden="true"></i>');
 $('map').addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();home();$('track').focus();return}
  const i=Number(e.target.id.replace('isle',''));
  if(!Number.isInteger(i))return;
  if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();$('isle'+((i+(['ArrowLeft','ArrowUp'].includes(e.key)?4:1))%5)).focus()
  }
 });
}
function dressPanel(title,buttons){
 const h=$('heading'),bar=document.createElement('header');
 bar.className='panelBar';h.before(bar);bar.append(h);h.tabIndex=-1;
 const back=buttons.find(([n])=>n==='Back'||n==='Done'||n==='Resume')||buttons.find(([n])=>n==='Home');
 if(back&&!board&&!school){
  const close=document.createElement('button');
  close.type='button';close.className='exitPanel';close.setAttribute('aria-label','Close');close.title=back[0];
  close.onclick=()=>{if(!board&&!school)back[1]()};bar.append(close)
 }
 const list=dialog.querySelector('.actions');
 for(const [i,b] of [...list.children].entries()){
  const name=buttons[i][0];b.dataset.action=name;
  if(['Home','Back'].includes(name))b.classList.add('quiet');
  if(['Start tour','Race!','Resume','Race Again','Next race','Start','Race the circuit'].includes(name))b.classList.add('drive');
 }
 if(title==='Ready to roll?'){
  for(const [i,p] of [...dialog.querySelectorAll('.info p')].entries()){
   const label=document.createElement('div');label.innerHTML=p.innerHTML;
   p.innerHTML=pixelSign(['boost','gem','track','duel'][i]);p.append(label)
  }
 }
 if(title==='Settings'){
  const meter=()=>'<i class="meter" aria-hidden="true">'+[0,1,2,3,4].map(i=>'<i style="--i:'+i+'"></i>').join('')+'</i>';
  $('record').insertAdjacentHTML('beforebegin',meter())
 }
 if(title==='Pit stop'){
  const caption=dialog.querySelector('#content>p');
  if(caption){
   caption.insertAdjacentHTML('afterbegin',pixelSign('track'));
   if(run&&!battle){
    const progress=Math.floor(100*Math.min(1,Math.max(0,run.x/course.finish)));
    caption.insertAdjacentHTML('afterend','<div class="pitSpeed"><progress aria-label="Race progress" value="'+progress+'" max="100"></progress><bdi>'+progress+'%</bdi><bdi>'+Math.max(0,run.time).toFixed(1)+' s</bdi></div>')
   }
  }
 }
 // Start focus on the question or heading rather than picking an answer.
 h.setAttribute('autofocus','');
 if(dialog.open)h.focus({preventScroll:true})
}
function hubArt(){
 const el=$('hubSky'),surface=el.getContext('2d');
 surface.imageSmoothingEnabled=false;
 let last=-1;
 paintBanner=now=>{
  const tick=reduced?0:Math.floor(now/66);
  if(last===tick||!el.isConnected)return;
  last=tick;
  const t=tick/15,old=c;c=surface;c.save();
  try{
   const coast=backdrop(0);
   for(const [layer,rate] of [[coast.far,5],[coast.near,17]]){
    const x=Math.floor(t*rate)%640;
    blit(layer,-x,-42);blit(layer,640-x,-42)
   }
   for(let x=0;x<196;x++){
    const y=55+Math.round(2*Math.sin((x+tick*4)/33));
    box(x,y,1,18,1);box(x,y,1,2,7);box(x,y+2,1,3,26);
    if((x+tick*4)%22<9)box(x,y+8,1,2,4)
   }
   const pos=109,y=55+Math.round(2*Math.sin((pos+tick*4)/33));
   for(let i=0;i<5;i++)box(pos-29-i*5,y-4+(tick+i)%4,4,2,7);
   gecko(pos,y,t,1.1,0,false,0,false,false,false,save.skin,save.kit,save.hat,t*8);
   flag(165,9);box(163,9,2,48,0)
  }finally{c.restore();c=old}
 };
 paintBanner(0)
}
function garageMenu(){
 const labels=['Kart paint','Helmet','Body'],groups=[...dialog.querySelectorAll('.parts')];
 const pick=document.createElement('div');pick.className='pitTabs';pick.setAttribute('role','group');
 groups[0].before(pick);
 const buttons=labels.map((name,i)=>{
  const b=document.createElement('button');b.textContent=name;pick.append(b);groups[i].id='pitGroup'+i;
  b.setAttribute('aria-controls',groups[i].id);b.onclick=()=>select(i);return b
 });
 function select(index){
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===index));groups[j].hidden=j!==index});
 }
 for(const b of dialog.querySelectorAll('[data-part]')){
  if(b.disabled){
   const status=b.querySelector('small');
   if(prefs.lang==='en')status.textContent=status.textContent.replace(/^1 finishes$/,'1 finish').replace(/^1 gems$/,'1 gem');
   status.insertAdjacentHTML('afterbegin',pixelSign('lock'))
  }
  b.onclick=async()=>{
   const type=b.dataset.part;
   const slots={skin:['paint'],hat:['helmet'],kit:['body','wheels']}[type];
   if(pitSave.gear.set||slots.some(k=>pitSave.gear[k])){
    await pitCommit(s=>{delete s.gear.set;for(const k of slots)delete s.gear[k];return true});
    if(!b.isConnected)return
   }
   save[type]=+b.dataset.pick;persist();tone(760);
   b.parentNode.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
   // A preview must update even if the player has disabled animation.
   decorateGaragePreview()
  }
 }
 select(0)
}
function decorateGaragePreview(){
 dialog.querySelector('.banner')?.remove();
 decorate('Garage')
}
function classMenu(online){
 const actions=dialog.querySelector('.actions');
 const sides=document.createElement('div');sides.className='schoolSides';
 const groups=online?[['Join a class','Solo Grand Prix','2 players','Build a track'],['Host a class','Grand Prix','Class pilot','5-day plan']]:[['Solo Grand Prix','2 players','Build a track','5-day plan']];
 for(const [index,items] of groups.entries()){
  const group=document.createElement('div');group.className='schoolGroup';
  const title=document.createElement('h2');title.textContent=index?'Teacher':'Players';group.append(title);
  for(const name of items){
   const b=[...actions.children].find(n=>n.dataset.action===name);
   if(b){b.classList.remove('primary');group.append(b)}
  }
  sides.append(group)
 }
 actions.before(sides)
}
arrangeHome();


// Highlight the matching portion of the road as a child explores an answer.
function guideChoices(q){
 const zone=$('quiz'),buttons=[...zone.querySelectorAll('[data-answer]')];
 zone.onpointermove=null;zone.onpointerleave=null;zone.removeAttribute('data-look');
 if(q.other||q.n===1)return;
 const show=i=>{
  if(i<0||!buttons[i]||buttons[i].disabled)zone.removeAttribute('data-look');
  else if(zone.dataset.look!==String(i))zone.dataset.look=i
 };
 zone.onpointermove=e=>{
  if(e.pointerType==='touch')return;
  const box=zone.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
  const btn=e.target.closest('[data-answer]');
  show(btn?+btn.dataset.answer:x>=.1&&x<.9&&y>.3&&y<.7?Math.floor((x-.1)*3/.8):-1)
 };
 zone.onpointerleave=()=>show(-1);
 buttons.forEach((b,i)=>{b.onfocus=()=>show(i);b.onblur=()=>show(-1)})
}
function lapScores(a){
 const part=(name,value,sign)=>'<div>'+(sign?pixelSign(sign):'')+'<bdi>'+value+'</bdi><small>'+name+'</small></div>';
 return '<div class="lapScores">'+part('Stars',a.stars,'star')+part('Bonus','+'+(a.points-a.stars),'boost')+part('Points',a.points,'daily')+'</div>'
}
