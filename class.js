let board=null,boardTick=null,boardRequest=false;
const roomURL='https://gecko-racing.victoriousrose7.chatgpt.site/';
const nick=i=>['Blue','Red','Sunny','Mint','Plum'][Math.floor((i-1)/8)]+' '+['Otter','Panda','Tiger','Gecko','Koala','Turtle','Owl','Lynx'][(i-1)%8];
async function callRoom(action,v={}){
 if(location.protocol==='file:')throw Error('Rooms need the online game. Two players works on this device.');
 const r=await fetch('/class',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...v}),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
 if(!r.headers.get('content-type')?.includes('json'))throw Error('Room service offline. Try 2 players instead.');
 const d=await r.json();if(!r.ok)throw Error(d.error||'Please retry.');return d
}
function stopBoard(){clearInterval(boardTick);board=null;dialog.classList.remove('wall')}
function classroom(){
 const online=location.protocol!=='file:';
 panel('Classroom','<p><b>Grand Prix</b> · Start together and watch the karts on your screen.<br><b>Host a class</b> · Five self-paced worlds.<br><b>Build a track</b> · Pick a real graph to race solo.</p><p class="details">No real names or accounts. Grand Prix shows nicknames, race progress and points. Teachers see group totals for graph checks. Records expire after the session.</p>'+(online?'':'<a href="'+roomURL+'">Open the online game for rooms</a>'),[['Home',home],['2 players',duel],['Build a track',()=>dataLab()],...(online?[['Grand Prix',()=>dataLab(true),true],['Host a class',hostPrompt],['Join a class',()=>joinPrompt(),true]]:[])])
}
function hostPrompt(){
 panel('Host a class','<label for="first">Start with</label><select id="first">'+lessons.map((v,i)=>'<option value="'+i+'">'+names[i]+' · '+v+'</option>').join('')+'</select><p>Up to 40 players. The timer starts when you create the room. Keep this tab open for results.</p><p class="details">Close the room to delete its scores. Abandoned results become inaccessible after ten minutes and are cleared on the next room creation.</p><p id="problem" role="status"></p>',[['Back',classroom],['Create room',async()=>{
  const el=$('problem');if(!el)return;el.textContent='Opening room…';document.querySelector('.actions .primary').disabled=true;
  try{const d=await callRoom('create',{start:+$('first').value});if(el!==$('problem')){callRoom('close',d).catch(()=>{});return}board=d;wall()}catch(e){if(el===$('problem')){el.textContent=e.message;document.querySelector('.actions .primary').disabled=false}}
 },true]])
}
function joinPrompt(code=''){
 panel('Join a class','<label for="code">Room code</label><input id="code" maxlength="8" placeholder="8 characters" autocomplete="off" autocapitalize="characters" spellcheck="false"><p>We give you an animal name. Your teacher sees group results. Grand Prix also displays your animal name, progress and points. No real name needed.</p><p role="status" id="problem"></p>',[['Back',classroom],['Join',async()=>{
  const el=$('problem');if(!el)return;const room=$('code').value.toUpperCase().trim();
  if(!/^[A-Z2-9]{8}$/.test(room)){el.textContent='Enter all eight characters.';return}
  el.textContent='Joining…';document.querySelector('.actions .primary').disabled=true;
  try{const d=await callRoom('join',{room});if(el!==$('problem'))return;
   if(d.gp){lab={asset:d.asset,offset:d.offset,old:level};school={...d,nick:gpNick(d.slot),round:0,points:0};warmCheck();return}
   school={...d,nick:nick(d.slot),round:0,until:Date.now()+d.remaining*1000};level=d.start;
   panel(school.nick,'<p>'+names[level]+' · '+CHALLENGES[level]+'</p><p>Tap to jump. Solve each graph to help your class!</p>',[['Leave',home],['Race!',start,true]])
  }catch(e){if(el===$('problem')){el.textContent=e.message;document.querySelector('.actions .primary').disabled=false}}
 },true]]);
 $('code').value=code;$('code').onkeydown=e=>{if(e.key==='Enter')document.querySelector('.actions .primary').click()}
}
function wall(){
 clearInterval(boardTick);dialog.classList.add('wall');
 const link=location.origin+'/'+'#join='+board.room,qr=qrcode(0,'M');qr.addData(link);qr.make();
 panel('Classroom cup','<div class="board"><div><img width="230" height="230" src="'+qr.createDataURL(6,24)+'" alt="Join this room"><b id="pin">'+board.room+'</b><small>Scan or use Join a class</small></div><div><h2 id="timer">5:00</h2><p id="total">Waiting for players…</p><div id="topics"></div><p class="details" id="problem"></p></div></div>',[['Close room',closeRoomPrompt],['Save recap',classSummary],['Copy join link',async()=>{try{await navigator.clipboard.writeText(link);$('problem').textContent='Link copied.'}catch{if($('problem'))$('problem').textContent=link}},true]]);
 readBoard();boardTick=setInterval(readBoard,5000)
}
async function readBoard(){
 const b=board;if(!b||boardRequest)return;boardRequest=true;
 try{
  const d=await callRoom('board',{room:b.room,secret:b.secret});if(b!==board||!$('timer'))return;
  b.report=d; $('timer').textContent=d.remaining?Math.floor(d.remaining/60)+':'+String(d.remaining%60).padStart(2,'0'):'Time’s up!';
  $('total').textContent=d.joined+' joined · '+d.stars+' stars together';
  $('topics').innerHTML=d.topics.map(({total,correct},j)=>'<div>'+lessons[(b.start+j)%5]+' <b>'+correct+' / '+total+'</b></div>').join('')+'<small>Correct / answered</small>';
  if(!d.remaining)clearInterval(boardTick)
 }catch(e){if($('problem'))$('problem').textContent=e.message}finally{boardRequest=false}
}
function closeRoomPrompt(){
 clearInterval(boardTick);panel('End the lesson?','<p>Closing deletes this room and its scores.</p><p id="problem" role="status"></p>',[['Keep open',()=>board.gp?prixWall():wall],['Delete room',async()=>{
   try{await callRoom(board.gp?'gpClose':'close',{room:board.room,secret:board.secret});home()}catch(e){if($('problem'))$('problem').textContent=e.message}
 },true]])
}
async function sendResult(answer,stars){
 const user=school,el=$('sendMsg'),right=+(answer===chartState.answer);
 const result={room:user.room,secret:user.secret,round:user.round,right,stars};
 try{
  await callRoom('answer',result);if(user!==school||el!==$('sendMsg'))return;
  user.round++;const next=user.round<5&&Date.now()<user.until;
  el.textContent=next?user.nick+' · '+user.round+' of 5 complete':'Your class score is in!';
  const group=document.querySelector('.actions');group.innerHTML='<button id="leave">Home</button>'+(next?'<button class="primary" id="advance">Next world</button>':'');
  $('leave').onclick=home;if(next)$('advance').onclick=()=>{level=(user.start+user.round)%5;start()}
 }catch(e){if(el!==$('sendMsg'))return;el.textContent=e.message;const group=document.querySelector('.actions');group.innerHTML='<button id="leave">Home</button><button id="again">Retry</button>';$('leave').onclick=home;$('again').onclick=()=>{group.innerHTML='';sendResult(answer,stars)}}
}
$('classroom').onclick=classroom;

function classSummary(){
 const d=board?.report;
 if(!d){$('problem').textContent='The first results are loading. Try again in a few seconds.';return}
 const topics=d.topics.map(({total,correct},j)=>({total,correct,n:(board.start+j)%5})),weakest=topics.filter(t=>t.total>0&&t.total>t.correct).sort((a,b)=>a.correct/a.total-b.correct/b.total)[0];
 const prompts=['Point to the tallest hill. How do you know which third it belongs to?','Cover the middle of the graph. Which end is higher?','Can a line move a lot and end where it started?','Why are there four boosts when there is just one tallest bar?','Why do we start both lines at zero?'];
 const lines=['Gecko Racing / Classroom cup',new Date().toISOString().slice(0,10)+' UTC',d.joined+' joined, '+d.stars+' stars','', 'Correct / answered',...topics.map(t=>names[t.n]+' - '+lessons[t.n]+'   '+t.correct+' / '+t.total),'','Discuss together',...(weakest?[names[weakest.n],prompts[weakest.n]]:['Draw a new line and ask the class to explain one change.']),'','Teacher notes (optional, keep anonymous)','What could the class explain without help?','What was confusing?','Would you use this again? Why?','','Group totals only. Use these for discussion.'];
 downloadFile('data:text/plain;charset=utf-8,'+encodeURIComponent(lines.join('\n')),'Gecko-Class.txt')
}
