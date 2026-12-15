// Only the current pilot host and an optional, short-lived replay pass are kept on a device.
const pilotKey=k=>'gecko-class-v1-'+k;
function pilotGet(k){
 try{
  const v=JSON.parse(localStorage.getItem(pilotKey(k)));
  if(v&&(v.expires||v.tomorrow+86400000)>Date.now()&&/^[A-Z2-9]{8}$/.test(v.room)&&/^[A-Z2-9]{32}$/.test(v.secret))return v;
  localStorage.removeItem(pilotKey(k))
 }catch{}
}
function pilotSave(k,s){
 try{localStorage.setItem(pilotKey(k),JSON.stringify({...auth(s),tomorrow:s.tomorrow,zone:s.zone,expires:s.expires}));return pilotGet(k)?.secret===s.secret}catch{return false}
}
function pilotForget(b){
 try{if(pilotGet('host')?.room===b.room)localStorage.removeItem(pilotKey('host'))}catch{}
}
function pilotDate(s){
 const zone=s.zone||'UTC';
 return new Date(s.tomorrow).toLocaleDateString(prefs.lang,{day:'numeric',month:'short',timeZone:zone})+' · '+zone
}
function pilotHome(){
 home();
 if(location.protocol==='file:')return panel('Class pilot','<p>This group activity needs an internet connection.</p><a href="'+roomURL+'#pilot">Open the teacher link</a>',[['Home',home]]);
 const saved=pilotGet('host');
 const steps='<ol class="pilotSteps"><li><b>Show the QR code</b><span>Give each player a device. They have five minutes to join and answer three warm-up questions.</span></li><li><b>Start when everyone is ready</b><span>Three short races, three new graphs and two optional feedback questions.</span></li><li><b>Keep the room for tomorrow</b><span>Offer the same QR again. Players who saved a pass can choose to race again on the same browser.</span></li></ol>';
 panel('Class pilot','<div class="pilotCard"><div class="pilotStrip">TEACHER &nbsp; / &nbsp; AGES 9–12 &nbsp; / &nbsp; UP TO 40</div><img src="'+grandBanner()+'" alt="Peak, direction and volume races">'+
 (saved?'<h2>Your class is saved here</h2><p>Open the board to see group results, save the report or delete the room. The replay day is <b>'+pilotDate(saved)+'</b>.</p>':steps)+
 '<div class="details"><b>Time zone</b> · <bdi translate="no">'+Intl.DateTimeFormat().resolvedOptions().timeZone+'</bdi></div><details><summary>Privacy and timing</summary><p>Use with school and family permission. Participation is optional. The class sees animal names and points. Only group totals are shown for graph checks and feedback. No names or written answers are requested.</p><p>The teacher key stays in this browser. Students can choose a temporary replay pass. Room access ends after the next day in the teacher’s time zone. Expired rooms are cleared when another Grand Prix opens. Delete the room to remove its records sooner.</p></details>'+
 '<p class="details">'+(saved?'Use this browser to return. Share only the room QR or join link.':'Allow about 10 minutes. Use a teacher device with browser storage enabled.')+'</p><p id="problem" role="status"></p></div>',
 [['Home',home],['Try solo',soloGrid],[saved?'Open my board':'Open class',async()=>{
  const el=$('problem'),btn=dialog.querySelector('.actions .primary');btn.disabled=true;
  try{
   if(saved){
    await callRoom('gpBoard',auth(saved));
    if(el!==$('problem'))return;
    board={...saved,gp:true,asset:0,offset:96}
   }else{
    const test=pilotKey('check');
    try{localStorage.setItem(test,'ok');localStorage.removeItem(test)}catch{throw Error('Enable browser storage to reopen the report tomorrow.')}
    const d=await callRoom('gpCreate',{asset:0,offset:96,pilot:true,zone:Intl.DateTimeFormat().resolvedOptions().timeZone});
    if(el!==$('problem')||!pilotSave('host',d)){await callRoom('gpClose',auth(d));throw Error('Could not save this room on the teacher device.')}
    board=d
   }
   prixWall()
  }catch(e){
   if(el!==$('problem'))return;
   if(saved&&/has ended/i.test(e.message)){pilotForget(saved);pilotHome();$('problem').textContent='The previous room has ended.';return}
   el.textContent=e.message;btn.disabled=false
  }
 },true]])
}
function pilotFeedback(s,bits){
 const prompts=['Was racing fun?','Would you play tomorrow?'],replies=[['😊 Yes','😐 A little','🙁 No'],['Yes','Maybe','No']];
 function ask(i,answers){
  if(i===2){if(answers==='xx')finish(false);else submit(answers);return}
  panel('You finished!', '<div class="pilotCard"><div class="pilotStrip">3 RACES &nbsp; / &nbsp; '+s.points+' POINTS</div><h2>'+prompts[i]+'</h2><p>Optional · '+(i+1)+' of 2</p><p class="details">Only group totals appear on the board. Choose Skip if you like.</p></div>',
  [...replies[i].map((label,n)=>[label,()=>ask(i+1,answers+n)]),['Skip',()=>ask(i+1,answers+'x')]])
 }
 async function submit(vote){
  panel('Saving feedback','<p>Sending your choices…</p>');
  try{await callRoom('gpVote',{...auth(s),vote});if(school===s)finish(true)}
  catch(e){if(school===s)panel('Feedback not saved','<p>'+e.message+'</p>',[['Skip',()=>finish(false)],['Retry',()=>submit(vote),true]])}
 }
 function finish(sent){
  const count=x=>x.split('1').length-1;
  panel('Great racing!', '<div class="pilotCard"><div class="pilotStrip">BEFORE '+count(s.before)+'/3 &nbsp; → &nbsp; AFTER '+count(bits)+'/3</div><p>'+ (sent?'Thanks for answering. ':'')+'You tried three new graphs!</p><h2>Play again tomorrow?</h2><p>With permission, save a pass on this browser. If you scan the same class code and start another race on '+pilotDate(s)+', your class gets one replay in its total.</p><p class="details">Optional · No name needed · Pass expires after replay day</p><p id="problem" role="status"></p></div>',
  [['No thanks',home],['Save pass',()=>{
   if(!pilotSave('pass-'+s.room,s)){$('problem').textContent='This browser cannot save a pass. You can still play for free.';return}
   panel('Pass saved','<p>Open your class link on this browser on '+pilotDate(s)+' to choose a new race.</p>',[['Home',home,true]])
  }]])
 }
 ask(0,'')
}
function pilotJoin(code){
 const pass=pilotGet('pass-'+code);
 if(!pass)return joinPrompt(code);
 const ready=Date.now()>=pass.tomorrow;
 const clear=()=>{try{localStorage.removeItem(pilotKey('pass-'+code))}catch{}};
 panel('Class replay','<div class="pilotCard"><img src="'+grandBanner()+'" alt="Three island courses"><p>'+(ready?'Want to race again? Starting adds one replay to your group total. Play privately to start without adding to the count.':'Your replay day is '+pilotDate(pass)+'. Come back then to count a new race.')+'</p><p id="problem" role="status"></p></div>',
 [['Play privately',()=>{home();level=0;start()}],['Forget pass',()=>{clear();home()}],...(ready?[['Race again',async()=>{
  const el=$('problem'),btn=dialog.querySelector('.actions .primary');btn.disabled=true;
  try{await callRoom('gpReturn',auth(pass));if($('problem')!==el)return;home();level=0;start()}
  catch(e){if($('problem')===el){el.textContent=e.message;btn.disabled=false}}
 },true]]:[])])
}
function pilotSummary(d){
 const p=d.pilot,sum=v=>v.reduce((a,b)=>a+b,0);
 return ['Graph answers · '+sum(d.pre)+' → '+sum(d.post)+' of '+(3*d.paired),
  'Fun · '+p.fun[0]+' yes / '+p.fun[1]+' a little / '+p.fun[2]+' no',
  'Play tomorrow · '+p.again[0]+' yes / '+p.again[1]+' maybe / '+p.again[2]+' no',
  'Next-day starts · '+(p.open?p.returns+' of '+d.paired+' finishers':'Not open yet')]
}
function pilotTotals(b,d){
 const el=$('pilotTotals');el.hidden=false;
 if(d.paired||!d.remaining)document.querySelector('#stages').hidden=true;
 const qr=document.querySelector('#lobby img');
 const markup=(d.go===null&&d.remaining?'':pilotSummary(d).map(x=>'<div>'+x+'</div>').join(''))+
 '<small>'+(d.go===null&&!d.remaining?'Join window closed. Delete this room to open another.':'Replay day · '+pilotDate(b)+' · Reopen the teacher link on this browser before midnight that day.')+'</small>'+
 (d.go!==null?'<details><summary>Show replay QR</summary><img alt="Replay on the same browser" width="174" height="174" src="'+qr.src+'"></details>':'');
 if(el.dataset.state!==markup.slice(0,markup.indexOf('</small>'))){
  const open=el.querySelector('details')?.open;
  el.innerHTML=markup;el.dataset.state=markup.slice(0,markup.indexOf('</small>'));
  if(open&&el.querySelector('details'))el.querySelector('details').open=true
 }
}
function pilotDownload(b,d){
 const rows=['Gecko Racing / Class pilot','Downloaded '+new Date().toISOString(),'Replay day '+pilotDate(b),d.racers.length+' joined · '+d.paired+' completed both checks','',
 ...pairedLines(d),...pilotSummary(d),'','Counts use different graphs before and after. Feedback is optional. Skips are omitted.','Next-day starts count one voluntary replay per saved pass. Players without a pass or using another device are not counted.','These classroom observations cannot establish a learning effect.'];
 downloadFile('data:text/plain;charset=utf-8,'+encodeURIComponent(rows.join('\n')),'Gecko-Class-Pilot.txt')
}


