// Gecko Academy. Saved windows keep lesson links reproducible, including offline.
const academySkills=['Highest point','Direction','Size of changes','Dollars traded','Which grew more','Graph scale','Price vs volume'];
const academyPrompts=[
 'Where would you put a flag on the tallest hill?',
 'Could a line dip in the middle and still finish higher?',
 'How could a bumpy ride end exactly where it started?',
 'Why are there four boosts but only one busiest hour?',
 'Why do both lines start at zero when their prices differ?'
];
const academyTips=[
 'Find the highest dot, then look straight down.',
 'Compare only the first and last dots.',
 'Add the sizes of the moves in each third. A drop counts too.',
 'Find the tallest bar. It shows dollars traded in one pool.',
 'Each line starts at 0%. Compare their final percentages.',
 'Subtract the lowest value from the highest on each graph.',
 'The line shows price. Bar height shows how much was traded.'
];
const academyKey='gecko-academy-1';
let academyLap=null,academyLog={},academyTemporary=false;
try{
 const saved=JSON.parse(localStorage.getItem(academyKey)||'{}');
 for(const [id,bit] of Object.entries(saved))if(/^[0-6]-[a-z0-9]+$/.test(id)&&(bit===0||bit===1))academyLog[id]=bit;
}catch{academyTemporary=true}
function academyMark(j,key,correct){
 const id=j+'-'+key;
 if(Object.hasOwn(academyLog,id))return false;
 academyLog[id]=Number(correct);
 try{localStorage.setItem(academyKey,JSON.stringify(academyLog))}catch{academyTemporary=true}
 return true
}
function academyScores(){
 return academySkills.map((name,i)=>{
  const bits=Object.keys(academyLog).filter(k=>k.startsWith(i+'-')).map(k=>academyLog[k]);
  return {name,i,total:bits.length,right:bits.filter(Boolean).length}
 })
}
function academyRecommend(scores){
 const review=scores.filter(s=>s.right<s.total).sort((a,b)=>a.right/a.total-b.right/b.total);
 return review.find(s=>s.total<(s.i<5?97:8))||scores.find(s=>!s.total)||review[0]||scores.slice().sort((a,b)=>a.total-b.total)[0]
}
function academyWindow(j,offset){
 return makeCourse(j===1||j===3?BONK:WEEK,j,offset)
}
function academyRace(j,offset){
 home(true);academyLap={old:level,offset};level=j;start()
}
function practiceSkill(j){
 if(j>=5){academyCase(j,academyNext(j));return}
 const base=[96,48,0,72,96][j];
 const offset=Array.from({length:97},(_,k)=>(base+97-k*23%97)%97).find(o=>!Object.hasOwn(academyLog,j+'-'+lapId(academyWindow(j,o).data,j)));
 academyRace(j,offset??base)
}
function academyCard(title,html,links){
 panel(title,'<div class="ac">'+html+'</div>',links);
 const heading=$('heading');heading.tabIndex=-1;heading.focus({preventScroll:true})
}
function academyPassport(){
 home();
 const scores=academyScores(),next=academyRecommend(scores),total=Object.keys(academyLog).length;
 const rows=scores.map(s=>'<button data-skill="'+s.i+'"><span>'+s.name+'</span><b>'+(s.total?s.right+' / '+s.total:'Try')+'</b></button>').join('');
 academyCard('Skill passport','<div class="acNote"><strong>'+(next.total?'Practise':'Try')+' '+next.name.toLowerCase()+'</strong><br>'+academyTips[next.i]+'</div>'+
 '<div class="acRows">'+rows+'</div><p class="details">Correct first answers on distinct World Tour and Academy graphs. Replays don’t add points. '+(academyTemporary?'This session only.':'Saved in this browser. Shared device? Clear between players.')+'</p>',
 [['Home',home],...(total?[['Clear',academyClear]]:[]),['5-day plan',academyPlan],['Practise',()=>practiceSkill(next.i),true]]);
 document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>practiceSkill(+b.dataset.skill))
}
function academyClear(){
 academyCard('Clear passport?','<p>Remove all Academy and World Tour graph answers from this browser? Stickers, gear, race records and room scores stay.</p>',
 [['Keep it',academyPassport],['Clear answers',()=>{
  try{localStorage.removeItem(academyKey)}catch{if(Object.keys(academyLog).length&&!academyTemporary){$('heading').textContent='Storage unavailable';return}}
  academyLog={};academyPassport()
 },true]])
}
function academyPlan(){
 home();
 const rows=academyPrompts.map((q,j)=>'<button data-lesson="'+j+'">'+sticker(j)+'<span><b>'+['Mon','Tue','Wed','Thu','Fri'][j]+' · '+names[j]+'</b><small>'+academySkills[j]+' · '+q+'</small></span></button>').join('');
 academyCard('Five days, five races','<p>Choose a race. Ask the question after the finish.</p><div class="acWeek">'+rows+'</div><p class="details">'+(installed?'Track through · '+utcLabel(WEEK.at(-1)[0]):'Each day uses the same saved chart for everyone. Start on any day.')+'</p>',
 [['Home',home],['Passport',academyPassport],['Teacher kit',academyKit],['Academy',()=>academyCase(),true]]);
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>academyRace(+b.dataset.lesson))
}
// The ranges below are computed on the same cents shown in the labels.
function academyPuzzle(j,n){
 const offsets=[[96,96],[48,96],[96,0],[72,72],[0,72],[24,48],[0,0],[64,96]];
 const [a,b]=j===5?offsets[n]:[[96],[48],[0],[72],[32],[24],[16],[64]][n],rows=o=>WEEK.slice(o,o+48),data=rows(a);
 const price=o=>rows(o).map(r=>Math.round(100*r[1]));
 const left=price(a),right=price(b),vol=data.map(r=>r[2]);
 const peak=v=>v.indexOf(Math.max(...v)),range=v=>Math.max(...v)-Math.min(...v);
 const high=peak(data.map(r=>r[1])),busy=peak(vol);
 const candidates=[high,busy];
 for(const i of [peak(vol.map((v,k)=>k===busy||k===high?-1:v)),0,47])if(candidates.length<3&&!candidates.includes(i))candidates.push(i);
 candidates.sort((x,y)=>x-y);
 const diff=range(left)-range(right);
 return {a,b,left,right,vol,high,busy,candidates,data,answer:j===5?(diff===0?2:diff>0?0:1):candidates.indexOf(busy),
  choices:j===5?['Graph A','Graph B','Same']:candidates.map(i=>'Hour '+(i+1)),ranges:[range(left),range(right)]}
}
function academyNext(j){
 return Array.from({length:8},(_,i)=>i).find(i=>!Object.hasOwn(academyLog,j+'-'+i))??0
}
function acUSD(cents){return '$'+(cents/100).toFixed(2)}
function acVolume(v){return '$'+(v/1e6).toFixed(2)+'M'}
function acTime(row){return new Date(row[0]*1000).toUTCString().slice(5,22)+' UTC'}
function acFigure(v,title,color,low,high,bars=false,markers=[],cursor=-1){
 const min=Math.min(...v),max=Math.max(...v),fmt=bars?volumeText:acUSD;
 const x=i=>51+i*242/47,y=z=>95-82*(z-low)/(high-low||1);
 const pt=(i,z)=>x(i).toFixed(1)+','+y(z).toFixed(1);
 const line=v.map((z,i)=>pt(i,z)).join(' ');
 const marks=markers.map(i=>'<path d="M'+x(i)+' 11V96" stroke="#72533c" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="'+x(i)+'" cy="'+y(v[i])+'" r="4" fill="#ffd545" stroke="#10192f" stroke-width="2"/>').join('');
 const label=(x,y,s,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+s+'</text>';
 let plot=bars?v.map((z,i)=>'<path d="M'+x(i)+' 95V'+y(z)+'" stroke-width="3.7" stroke="'+color+'"/>').join(''):
 '<polygon points="51,95 '+line+' 293,95" fill="'+color+'" opacity=".12"/><polyline points="'+line+'" stroke="'+color+'" stroke-width="2.8"/>';
 return '<div class="acFigure"><div><b style="color:'+color+'">'+title+'</b><span>'+(bars?'Top '+fmt(max):fmt(min)+' – '+fmt(max))+'</span></div>'+
 '<svg role="img" aria-label="'+title+' over 48 hours, low '+fmt(min)+', high '+fmt(max)+'" viewBox="0 0 304 116">'+
 '<path d="M50 13H297M50 54H297M50 95H297M51 13V95M169 13V95M293 13V95" stroke="#c6d9d8" stroke-width="1"/>'+
 label(46,17,fmt(high),'end')+label(46,99,bars?'$0':fmt(low),'end')+label(51,111,'1')+label(169,111,'Hour 24')+label(293,111,'48')+plot+marks+
 (cursor>=0?'<path d="M'+x(cursor)+' 6V97" stroke="#10192f" stroke-width="1.8"/><circle cx="'+x(cursor)+'" cy="'+y(v[cursor])+'" r="4" stroke="#10192f" stroke-width="1.6" fill="#fff"/>':'')+'</svg></div>'
}
function acPlots(q,scale,reveal,position){
 const {left:l,right:r,high:h,busy:b,vol:v}=q,A='#056b60',B='#a22a52';
 if(!scale){
  const marks=reveal?[h,b]:[h],cursor=position;
  return acFigure(l,'SOL price',A,Math.min(...l)-8,Math.max(...l)+8,false,marks,cursor)+
    acFigure(v,'Orca volume',B,0,Math.ceil(Math.max(...v)/1e5)*1e5,true,reveal?[b]:q.candidates,cursor)
 }
 const lo=Math.min(...l,...r)-10,hi=Math.max(...l,...r)+10,pad=Math.round((hi-lo)*position/40);
 return acFigure(l,'A · SOL',A,lo,hi)+acFigure(r,'B · SOL',B,lo-pad,hi+pad)
}
function academyCase(j=5,n=0,pick=-1,guide=null){
 home(guide!==null||pick>=0);
 const q=academyPuzzle(j,n),scale=j===5,reveal=pick>=0,correct=pick===q.answer,first=reveal&&academyMark(j,n,correct);
 const title=scale?'Can you trust this graph?':'Data Detective';
 const {high:h,busy:b,vol:v,ranges:r}=q;
 const challenge=scale?'Which graph has the bigger gap between its low and high prices?':
 'SOL peaked at hour '+(h+1)+'. When did the most money change hands in the Orca pool?';
 const proof=scale?(q.a===q.b?'Same 48 prices. Only the scale changed. ':'Compare the dollar gaps. ')+
 'A spans '+acUSD(r[0])+', B spans '+acUSD(r[1])+'.':
 'Hour '+(b+1)+' led with '+acVolume(v[b])+' traded. '+(b===h?'It was also the price peak.':'That’s '+(v[b]/v[h]).toFixed(2)+' times the amount at the price peak ('+acVolume(v[h])+').');
 const initial=scale?100:reveal?b:h;
 const choices='<div class="acChoices">'+q.choices.map((c,i)=>'<button data-pickcase="'+i+'">'+c+'</button>').join('')+'</div>';
 const span=o=>acTime(WEEK[o])+' – '+acTime(WEEK[o+47]);
 const source='<details class="acSource"><summary>'+(installed?'Track data':'Saved data · CoinGecko API')+''+(scale?'':' + GeckoTerminal')+'</summary><p>'+(scale?'A · ':'')+span(q.a)+(scale?'<br>B · '+span(q.b):'')+'<br>Hourly SOL price in USD, rounded to cents.'+
 (scale?'':' Each bar counts the preceding hour of trades in the <a target="_blank" rel="noreferrer" href="https://www.geckoterminal.com/solana/pools/'+POOL+'">Orca SOL/USDC pool</a> on Solana. M means million.')+'</p></details>';
 const slider='<div class="acControl"><label for="acSlide" id="acRead"></label><input id="acSlide" type="range" min="0" max="'+(scale?100:47)+'" value="'+initial+'"></div>';
 const nav=guide?[['Home',home]]:[['Home',home],[scale?'Detective':'Graph scale',()=>academyCase(scale?6:5,academyNext(scale?6:5))],['Passport',academyPassport],['5-day plan',academyPlan]];
 const result='<div class="acNote" role="status"><strong>'+(correct?'You got it!':'Answer · '+q.choices[q.answer])+'</strong> '+proof+(!first?' Practice only.':'')+'</div>';
 const windows=(n+1)+'/8';
 academyCard(title,(guide?guideBand('4 / 4','FINAL CHECK',4):'<div class="acBand">'+sticker(scale?4:0)+'<span>GECKO ACADEMY</span><small>PUZZLE '+windows+'</small></div>')+
 (reveal?result:'<h2>'+challenge+'</h2>')+'<div class="acPair" id="acPlots">'+acPlots(q,scale,reveal,initial)+'</div>'+credit(!scale)+
 (reveal?slider+'<div class="acChoices"><button id="acNext">Next puzzle</button><button id="acDrive" class="primary">Race '+(scale?'graph A':'this graph')+'</button></div>':(scale?choices:slider+choices))+source,nav);
 if(!reveal){document.querySelectorAll('[data-pickcase]').forEach(el=>el.onclick=()=>academyCase(j,n,+el.dataset.pickcase,guide));if(scale)return}
 if(reveal)tone(correct?825:290);if(correct)tone(1100,.18,.12);
 const read=()=>{
  const pos=+$('acSlide').value;
  $('acRead').textContent=scale?(pos?'Slide left to match the scales':'Scales matched · compare the lines'):'Hour '+(pos+1)+' · '+acUSD(q.left[pos])+' price · '+acVolume(v[pos])+' traded';
  $('acSlide').setAttribute('aria-valuetext',scale?(pos?'Extra space '+pos+'%':'Same scale'):$('acRead').textContent)
 };
 read();$('acSlide').oninput=()=>{$('acPlots').innerHTML=acPlots(q,scale,reveal,+$('acSlide').value);read()};
 if(!reveal)return;
 if(guide){guide.scale=correct;$('acNext').textContent='Match scales';$('acNext').onclick=()=>{$('acSlide').value=0;$('acSlide').oninput()};$('acDrive').textContent='My report';$('acDrive').onclick=()=>tourReport(guide);return}
 if(n===7){$('acNext').textContent='See passport';$('acNext').onclick=academyPassport}
 else $('acNext').onclick=()=>academyCase(j,n+1);
 $('acDrive').onclick=()=>academyRace(0,q.a);
 $('announce').textContent=proof+(first?' First answer recorded.':' Practice only.')
}


// Pilot notes are optional aggregate counts. No submissions, requests or persistence.
function academyKit(){
 home();
 const fields=['Tried both graphs','Correct before','Correct after','Started unaided','Chose another lap'];
 academyCard('Teacher kit','<div class="acNote">Allow seven minutes. Use your usual school permissions. Record only group totals for players who tried both graphs.</div>'+
 '<p><b>Before the race</b> · Draw 2, 4, 1, 5, 3, 2. Divide the line into three pairs. Ask which pair contains the peak and why. Keep the answer private.</p>'+
 '<p><b>After Coconut Coast</b> · Repeat with 4, 2, 5, 1, 6, 3. Look for a change from the middle pair to the last. Offer another lap as a choice.</p>'+
 '<form id="pilot">'+fields.map((s,i)=>'<label>'+s+'<input type="number" step="1" min="'+(i?0:1)+'" inputmode="numeric" '+(i<3?'required':'placeholder="Skip"')+'></label>').join('')+'</form><p class="details" id="pilotMsg" role="status">Counts stay on this screen until you leave. Save before going back.</p>',
 [['5-day plan',academyPlan],['Worksheet',()=>downloadFile('data:text/html;charset=utf-8,'+encodeURIComponent(sheetForLanguage(academySheet())),'Gecko-Academy.html')],['Save totals',()=>{
  const form=$('pilot');if(!form.reportValidity())return;
  const nums=Array.from(form.elements,e=>e.value===''?null:e.valueAsNumber);
  if(nums.some(v=>v!==null&&(!Number.isSafeInteger(v)||v>nums[0]))){$('pilotMsg').textContent='Use whole counts up to the number who tried both graphs.';return}
  const report=['Gecko Academy / Coconut Coast','Classroom observation · teacher-entered counts',new Date().toISOString().slice(0,10)+' UTC','',...fields.map((field,i)=>field+'   '+(nums[i]??'Skipped')),'','Peak identification with a reason · '+(100*nums[1]/nums[0]).toFixed(1)+'% before → '+(100*nums[2]/nums[0]).toFixed(1)+'% after.','Different graphs, same group. This short activity cannot establish learning or long-term retention.','A voluntary extra lap measures immediate interest only.'];
  downloadFile('data:text/plain;charset=utf-8,'+encodeURIComponent(report.join('\n')),'Gecko-Academy-Totals.txt');
  $('pilotMsg').textContent='Download requested. Nothing was sent.'
 },true]]);
 $('pilot').onsubmit=e=>e.preventDefault()
}
function academySheet(){
 const graph=(v,label)=>'<figure><figcaption>'+label+' · Circle the pair with the highest point. Explain how you know.</figcaption><svg viewBox="0 0 420 100" role="img" aria-label="Graph '+label+'">'+
 '<path d="M140 0V80M280 0V80" stroke="#647988" stroke-dasharray="3 3"/><polyline stroke="#087265" stroke-width="3" fill="none" points="'+v.map((z,i)=>(35+i*70)+','+(80-z*12)).join(' ')+'"/>'+
 v.map((z,i)=>'<circle r="4" fill="#10213a" cx="'+(35+i*70)+'" cy="'+(80-z*12)+'"/>').join('')+
 ['Start','Middle','End'].map((t,i)=>'<text font-size="12" text-anchor="middle" x="'+(70+140*i)+'" y="94">'+t+'</text>').join('')+'</svg><p>I chose this pair because _________________________________________</p></figure>';
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gecko Academy · Race week</title><style>body{font:16px/1.4 system-ui;color:#10192f;margin:auto;max-width:760px;padding:18px}a,h2{color:#056357}h1{margin:5px 0}h2{font-size:18px;margin-bottom:0}p{margin:6px 0 12px}figure{margin:20px 0;padding:14px 0;border-top:2px dashed}svg{width:100%;max-width:520px;display:block;margin:12px auto}article{break-before:page}small{letter-spacing:2px;font-weight:700}@page{size:A4;margin:16mm}@media print{body{padding:0;font-size:11pt}a{text-decoration:none}figure{break-inside:avoid}}</style><small>GECKO ACADEMY / TEACHER COPY</small><h1>Five days, five races</h1><p>Open <a href="'+roomURL+'#week">'+roomURL+'#week</a> or choose Academy → 5-day plan offline. Use one device per group. Each day, choose a race, jump with Space or tap, then explain the graph together.</p>'+
 academyPrompts.map((p,i)=>'<h2>Day '+(i+1)+' · '+names[i]+' / '+academySkills[i]+'</h2><p>'+p+' <b>'+academyTips[i]+'</b></p>').join('')+
 '<h2>Two investigations</h2><p>Try <a href="'+roomURL+'#detective">Data Detective</a> on Thursday. Compare the price peak with the biggest trading bar. On Friday, try <a href="'+roomURL+'#academy">Graph scale</a>. Match both scales and ask what changed.</p>'+
 '<h2>Optional seven-minute pilot</h2><p>Use school permissions. Show graph A before Monday’s lap and B afterwards. Give credit for the correct pair with a reason. A is middle, B is end. Count only players who tried both. Offer a voluntary repeat. Enter totals in Teacher kit before leaving or record here.</p>'+
 '<p>Both ____ &nbsp; Correct before ____ &nbsp; After ____ &nbsp; Unaided starts ____ &nbsp; Extra laps chosen ____</p><p>Keep only anonymous counts. This exercise measures immediate responses. Use a fresh graph next week to check again.</p>'+
 '<article><small>GECKO ACADEMY / PLAYER COPY</small><h1>Where is the peak?</h1><p>Cut along the dotted lines. Give out one graph at a time.</p>'+graph([2,4,1,5,3,2],'A · Before the race')+graph([4,2,5,1,6,3],'B · After the race')+'<h2>Finish line</h2><p>If you drove the second graph as a road, where would you see the tallest hill? Draw a flag there.</p></article></html>'
}
