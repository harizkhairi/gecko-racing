// Rewards are a local game save. No player identifiers, server calls, or money.
const PitRewards=(()=>{
 const items=[
  ['lagoon','Blueberry','paint',50,'Midnight blue paint with icy highlights.'],
  ['coral','Sunset','paint',50,'Coral paint with a warm gold stripe.'],
  ['wings','Sky wings','helmet',100,'A winged helmet with a blue visor.'],
  ['comet','Comet silk','cape',150,'A flowing teal cape with a moving white stripe.'],
  ['bolt','Volt rims','wheels',200,'Electric blue spokes on a rolling kart.'],
  ['nova','Nova trail','trail',300,'Twin neon ribbons follow your kart.'],
  ['falcon','Firebird','body',500,'A winged racer with twin rear fins.'],
  ['clash0','Reefbreak','track',25,'Godzilla vs Stormray. Unlock once to race here anytime.',0],
  ['clash1','Sunspire','track',25,'Ultraman vs Nightwing. Unlock once to race here anytime.',1],
  ['clash2','Orbit Nine','track',25,'RX-78-2 Gundam vs Pincer. Unlock once to race here anytime.',2],
  ['clash3','Mirror Rift','track',25,'EVA-01 vs Prism. Unlock once to race here anytime.',3],
  ['clash4','Iron Junction','track',25,'Optimus Prime vs Railwyrm. Unlock once to race here anytime.',4],
  ['clash5','Crown Valley','track',25,'Colossal Titan vs Rimehorn. Unlock once to race here anytime.',5],
  ['clash6','Tempest Docks','track',25,'Gipsy Danger vs Inkwake. Unlock once to race here anytime.',6],
  ['aurora','Aurora Run','track',750,'Race a Bitcoin chart under the northern lights.'],
  ['lantern','Lantern Bay','track',750,'Race an Ethereum chart past floating lanterns.'],
  ['gold','Golden Gecko','set',1000,'Gold paint, a royal helmet, silk cape, star rims and a sparkling trail.'],
  ...['Waterfall','Hibiscus','Starlight','Firefly'].map((n,i)=>['week'+i,n,'cape',null,'Get five answers right on your first try this week to earn the featured cape.'])
 ].map(([id,name,slot,price,description,arena])=>({id,name,slot,price,description,arena}));
 const find=id=>items.find(it=>it.id===id);
 const ranks=[[0,'Rookie'],[100,'Speedster'],[300,'Track Ace'],[600,'Champion'],[1000,'Racing Legend']];
 const slotNames={paint:'Kart paint',helmet:'Helmet',cape:'Cape',wheels:'Wheels',trail:'Trail',body:'Body',track:'Secret track',set:'Full set'};
 const day=()=>Math.floor(Date.now()/86400000),week=d=>Math.floor((d+3)/7);
 const weekly=d=>find('week'+(week(d)%4+4)%4);
 const blank=()=>({earned:0,owned:[],gear:{},today:-1,laps:0,week:-1,right:0});
 const rank=s=>ranks.findLastIndex(([n])=>s.earned>=n);
 function balance(s){return s.earned-s.owned.reduce((sum,id)=>sum+find(id).price,0)}
 function clean(v,d){
  if(!v)v=blank();
  if(!Number.isSafeInteger(v.earned)||v.earned<0||!Array.isArray(v.owned)||!v.gear||!Number.isSafeInteger(v.laps)||!Number.isSafeInteger(v.right))throw Error('Unreadable rewards');
  const s={...blank(),earned:v.earned,owned:[...new Set(v.owned.filter(id=>find(id)))],today:d,week:week(d),
   laps:v.today===d?Math.max(0,Math.min(v.laps,3)):0,right:v.week===week(d)?Math.max(0,Math.min(v.right,5)):0};
  for(const id of s.owned){const slot=find(id).slot;if(v.gear[slot]===id&&slot!=='track')s.gear[slot]=id}
  if(balance(s)<0)throw Error('Unreadable balance');
  return s
 }
 function award(s,base,correct,d){
  if(!Number.isInteger(base)||base<0||base>32||!Number.isInteger(correct)||correct<0||correct>3)throw Error('Invalid race');
  const daily=s.laps===2?20:0,bonus=correct*5,total=base+daily+bonus,prior=rank(s);
  s.laps=Math.min(3,s.laps+1);s.right=Math.min(5,s.right+correct);s.earned+=total;
  const cape=weekly(d),unlock=s.right===5&&!s.owned.includes(cape.id);
  if(unlock)s.owned.push(cape.id);
  return {total,daily,bonus,base,unlock:unlock?cape.name:null,promoted:rank(s)>prior?ranks[rank(s)][1]:null}
 }
 function change(s,id,op){
  const item=find(id);if(!item)return false;
  const {slot,price}=item,owned=s.owned.includes(id);
  if(op==='buy'){
   if(owned||price===null||price>balance(s))return false;
   s.owned.push(id)
  }else if(!owned||!['wear','remove'].includes(op)||slot==='track')return false;
  if(slot!=='track'){
   if(op==='remove'){if(s.gear[slot]!==id)return false;delete s.gear[slot]}
   else{
    if(slot!=='set')delete s.gear.set;
    s.gear[slot]=id
   }
  }
  return true
 }
 return {items,find,ranks,rank,slotNames,day,week,weekly,blank,balance,clean,award,change}
})();
if(typeof module!=='undefined')module.exports=PitRewards;
const pitKey='gecko-racing-rewards-1';
let pitSave=PitRewards.blank(),pitTemporary=false,pitFault=false;
const pitPaid=new WeakMap();
function loadPit(){
 const d=PitRewards.day();
 if(pitTemporary)return PitRewards.clean(pitSave,d);
 let raw;
 try{raw=localStorage.getItem(pitKey)}catch{pitTemporary=true;return PitRewards.clean(pitSave,d)}
 return PitRewards.clean(raw?JSON.parse(raw):null,d)
}
function restorePit(){
 try{pitSave=loadPit();pitFault=false}catch{pitFault=true}
}
function pitCommit(update){
 const commit=()=>{
  restorePit();if(pitFault)return false;
  const s=PitRewards.clean(pitSave,PitRewards.day()),r=update(s);
  if(!r)return false;
  if(!pitTemporary)try{localStorage.setItem(pitKey,JSON.stringify(s))}catch{pitTemporary=true}
  pitSave=s;updateBalance();return r
 };
 // Serialise changes from same-origin game tabs. Single-file play also works without Web Locks.
 return navigator.locks?.request?navigator.locks.request(pitKey,commit):Promise.resolve(commit())
}
function awardLap(lap,base,correct){
 if(pitPaid.has(lap))return pitPaid.get(lap);
 const receipt=pitCommit(s=>PitRewards.award(s,base,correct,s.today)).catch(()=>false);
 pitPaid.set(lap,receipt);
 return receipt
}
function updateBalance(){
 const amount=PitRewards.balance(pitSave);
 for(const el of document.querySelectorAll('[data-bank]'))el.textContent=pitFault?'—':String(amount);
 const b=$('garage');
 if(b)b.title=localLine('Garage')+' · '+amount+' '+localLine('Points')
}
function pitReceipt(lap,anchor,link=true){
 const receipt=pitPaid.get(lap);if(!anchor||!receipt||anchor.nextElementSibling?.classList.contains('pitReceipt'))return;
 const row=document.createElement(link?'button':'div');
 row.className='pitReceipt';row.setAttribute('aria-live','polite');
 if(link)row.onclick=()=>{home();pitPage('shop')};
 anchor.after(row);
 receipt.then(r=>{
  if(!row.isConnected)return;
  if(!r){row.textContent='Rewards save unavailable';return}
  const extras=[r.bonus?'+'+r.bonus+' '+pitWord('Learning'):'',r.daily?'+'+r.daily+' '+pitWord('Daily mission'):'',r.promoted,r.unlock,pitTemporary?pitWord('Session only'):''].filter(Boolean);
  row.innerHTML=pixelSign('star')+'<span><bdi>+'+r.total+'</bdi> '+pitWord('Earned')+(extras.length?'<small>'+extras.join(' · ')+'</small>':'')+'</span><strong>'+(link?pitWord('Shop')+' · ':'')+pitBalance()+(link?' ›':'')+'</strong>'
 })
}
function pitBalance(){return '<bdi data-bank>'+PitRewards.balance(pitSave)+'</bdi> '+pitWord('pts')}
function garagePass(){
 restorePit();
 const b=document.createElement('button');b.id='pitPass';
 b.innerHTML=pixelSign('daily')+'<span>'+pitWord('Rewards')+'<small>'+pitRank()+'</small></span><strong>'+pitBalance()+' ›</strong>';
 b.onclick=()=>pitPage('shop');dialog.querySelector('.pitTabs').before(b);
 updateBalance()
}
function pitRank(){return pitWord(PitRewards.ranks[PitRewards.rank(pitSave)][1])}
function pitWord(s){
 const translations={
  'Race for points':['Lumba untuk mata','Gana puntos'],'Rewards':['Ganjaran','Premios'],'Shop':['Kedai','Tienda'],'Collection':['Koleksi','Colección'],'Missions':['Misi','Misiones'],
  'pts':['mata','pts'],'Preview':['Pratonton','Vista previa'],'Owned':['Dimiliki','En propiedad'],'Equipped':['Dipakai','En uso'],
  'Equip':['Pakai','Usar'],'Remove':['Tanggalkan','Quitar'],'Unlock':['Buka','Desbloquear'],'Confirm':['Sahkan','Confirmar'],
  'Cancel':['Batal','Cancelar'],'Race now':['Lumba sekarang','Correr'],'Daily mission':['Misi harian','Misión diaria'],
  'Weekly challenge':['Cabaran mingguan','Reto semanal'],'Learning':['Pembelajaran','Aprendizaje'],'Session only':['Sesi ini sahaja','Solo esta sesión'],
  'Finish three races':['Tamatkan tiga perlumbaan','Completa tres carreras'],'Get five answers right on your first try':['Jawab lima soalan dengan betul pada cubaan pertama','Acierta cinco preguntas al primer intento'],
  'Spend':['Guna','Gastar'],'Balance':['Baki','Saldo'],'After':['Selepas','Después'],'More points needed':['Mata lagi diperlukan','Puntos que faltan'],
  'Default look':['Gaya asal','Estilo original'],'Rookie':['Pelumba baharu','Principiante'],'Racing Legend':['Legenda lumba','Leyenda'],
  'On this device':['Pada peranti ini','En este dispositivo'],'Next':['Seterusnya','Siguiente'],'Secret track':['Trek rahsia','Pista secreta'],
  'All':['Semua','Todo'],'Earned':['Diperoleh','Ganados'],'Weekly':['Mingguan','Semanal'],'Play':['Main','Jugar'],
  'Earn points by racing. Each correct first try adds 5.':['Lumba untuk kutip mata. Jawapan betul pada cubaan pertama menambah 5 mata.','Corre para ganar puntos. Cada acierto al primer intento añade 5.']
 };
 return translations[s]?.[prefs.lang==='ms'?0:prefs.lang==='es'?1:2]||localLine(s)
}
function pitPage(tab='shop',selected='',confirm=false){
 restorePit();
 const P=PitRewards,s=pitSave,d=s.today,feature=P.weekly(P.day()),owned=id=>s.owned.includes(id),active=id=>s.gear[P.find(id).slot]===id&&(!s.gear.set||id==='gold');
 const n=P.rank(s),next=P.ranks[n+1],left=P.balance(s);
 const modes=[['shop','Shop'],['book','Collection'],['tasks','Missions']];
 const head='<div class="pitInfo">'+pixelSign('daily')+'<div><b>'+pitRank()+'</b><small>'+pitWord('Earned')+' · '+s.earned+'</small></div><strong>'+pitBalance()+'</strong></div>'+
 '<div class="pitNav">'+modes.map(([key,name])=>'<button data-pit-tab="'+key+'" aria-pressed="'+(tab===key)+'">'+pitWord(name)+'</button>').join('')+'</div>';
 const note=pitFault?'Rewards save unavailable. Your saved data has not been replaced.':pitTemporary?pitWord('Session only'):pitWord('On this device');
 const available=P.items.filter(a=>a.price!==null||a.id===feature.id||owned(a.id));
 const list=tab==='book'?P.items:available;
 const item=P.find(selected);
 function card(it){
  const state=active(it.id)?'Equipped':owned(it.id)?'Owned':it.price===null?'Weekly':'';
  return '<button data-view-item="'+it.id+'" class="'+(owned(it.id)?'owned':'')+'"><canvas aria-hidden="true" width="110" height="62"></canvas><span>'+it.name+'</span><small>'+(state?pitWord(state):it.price+' '+pitWord('pts'))+'</small></button>'
 }
 const mission=(label,goal,num,total,prize)=>'<div class="pitTask"><b>'+pitWord(label)+'</b><p>'+pitWord(goal)+'</p><div><progress value="'+num+'" max="'+total+'"></progress><bdi>'+num+' / '+total+'</bdi></div><strong>'+(num>=total?'✓ ':'')+prize+'</strong></div>';
 let body='',buttons=[['Home',home],['Garage',garage],[pitWord('Race now'),()=>{home();start()},true]];
 let preview=null,op='';
 if(pitFault){body='<p>'+note+'</p>'}
 else if(item){
  preview=item;
  const need=(item.price||0)-left,isMap=item.slot==='track',worn=active(item.id);
  op=owned(item.id)?(isMap?'play':worn?'remove':'wear'):item.price===null?'tasks':need>0?'race':confirm?'buy':'ask';
  const label=({ask:'Unlock',buy:'Confirm',remove:'Remove',wear:'Equip',race:'Race now',tasks:'Missions',play:'Play'})[op];
  const cost=owned(item.id)?pitWord(worn?'Equipped':'Owned'):item.price===null?pitWord('Weekly challenge'):item.price+' '+pitWord('pts');
  const line=op==='buy'?pitWord('Spend')+' '+item.price+' '+pitWord('pts')+'? · '+pitWord('After')+' '+(left-item.price):op==='race'?pitWord('More points needed')+' · '+need:op==='tasks'&&item.id!==feature.id?'Available in a future weekly rotation.':item.description;
  body='<div class="showPit"><canvas id="pitStage" width="300" height="104" aria-label="'+pitWord('Preview')+'"></canvas><h2>'+item.name+'</h2><div>'+(item.arena!=null?'Giant Clash':pitWord(P.slotNames[item.slot]))+' · <b>'+cost+'</b></div><p id="pitHint" role="status">'+line+'</p></div>';
  buttons=[[confirm?pitWord('Cancel'):'Back',()=>pitPage(tab,confirm?item.id:'')],[pitWord(label),()=>handle(item,op),true]]
 }else if(tab==='tasks'){
  body=mission('Daily mission','Finish three races',s.laps,3,'+20 '+pitWord('pts'))+
   mission('Weekly challenge','Get five answers right on your first try',s.right,5,feature.name)+
   '<button class="pitFeature" data-view-item="'+feature.id+'"><canvas aria-hidden="true" width="110" height="62"></canvas><span>'+feature.name+' ›</span></button>'+
   '<p>'+pitWord('Earn points by racing. Each correct first try adds 5.')+'</p><small>00:00 UTC · Monday to Sunday</small>';
 }else{
  body='<div class="pitCount"><span>'+(tab==='book'?pitWord('Collection')+' · '+s.owned.length+' / '+P.items.length:pitWord('Preview'))+'</span><small>'+(next?pitWord('Next')+' · '+pitWord(next[1])+' '+next[0]:pitRank())+'</small></div><div class="pitGrid">'+list.map(card).join('')+'</div>';
  if(tab==='book'&&Object.keys(s.gear).length)body+='<button id="pitReset">'+pitWord('Default look')+'</button>'
 }
 panel(pitWord('Rewards'),'<div class="pitStore" translate="no">'+head+body+'<div class="pitNote">'+note+'</div></div>',buttons);
 if(confirm){
  const ok=dialog.querySelector('.actions .primary');
  ok.disabled=true;setTimeout(()=>{ok.disabled=false},400);
  const cancel=dialog.querySelector('.actions button');cancel.focus({preventScroll:true});
  const x=dialog.querySelector('.exitPanel');if(x)x.onclick=cancel.onclick
 }
 dialog.querySelectorAll('[data-pit-tab]').forEach(b=>b.onclick=()=>pitPage(b.dataset.pitTab));
 dialog.querySelectorAll('[data-view-item]').forEach(b=>{
  const it=P.find(b.dataset.viewItem);pitDraw(b.querySelector('canvas'),it,0,false);
  b.onclick=()=>pitPage(tab,it.id)
 });
 if($('pitReset'))$('pitReset').onclick=async()=>{await pitCommit(s=>{s.gear={};return true});pitPage(tab)};
 if(preview){
  const el=$('pitStage');let last=-1;
  paintBanner=now=>{const frame=reduced?0:Math.floor(now/56);if(last!==frame&&el.isConnected){last=frame;pitDraw(el,preview,frame/18,true)}};
  paintBanner(0)
 }
 async function handle(it,action){
  if(action==='ask')return pitPage(tab,it.id,true);
  if(action==='tasks')return pitPage('tasks');
  if(action==='race'){if(it.arena!=null)return Giants.earn(it.arena);home();return start()}
  if(action==='play'){
   restorePit();if(!pitSave.owned.includes(it.id))return pitPage(tab);
   if(it.arena!=null)return Giants.go(it.arena);
   home();const snow=it.id==='aurora';return beginSpecial('secret',snow?2:3,snow?96:48,snow?2:0,null,{secret:it.id})
  }
  const activeScreen=$('pitStage');if(!activeScreen||activeScreen.dataset.pending)return;
  activeScreen.dataset.pending='true';
  const success=await pitCommit(s=>P.change(s,it.id,action)).catch(()=>false);
  if(!activeScreen.isConnected)return;
  if(success){tone(790);tone(1055,.15,.1);pitPage(tab,it.id)}
  else{pitPage(tab,it.id);if($('pitHint'))$('pitHint').textContent='No change. Check the current balance.'}
 }
}
if(typeof window!=='undefined'){
 restorePit();
 window.addEventListener('storage',e=>{if(e.key===pitKey||e.key===null){restorePit();updateBalance()}});
}
