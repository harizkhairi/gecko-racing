// Compute calendar-day boundaries (including DST) in the teacher's IANA zone.
function replayWindow(now,zone){
 let fmt;
 try{
  if(typeof zone!=='string'||zone.length>64||!/^[A-Za-z0-9_+\/-]+$/.test(zone))zone='UTC';
  fmt=new Intl.DateTimeFormat('en-US',{timeZone:zone,day:'numeric',month:'numeric',year:'numeric'})
 }catch{fmt=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',day:'numeric',month:'numeric',year:'numeric'})}
 function boundary(t){
  const day=fmt.format(t);let lo=t,hi=t+30*3600000;
  while(lo+1<hi){const m=Math.floor((lo+hi)/2);if(fmt.format(m)===day)lo=m;else hi=m}
  return hi
 }
 const tomorrow=boundary(now);
 return {zone:fmt.resolvedOptions().timeZone,tomorrow,until:boundary(tomorrow)}
}

// Five-minute lessons. Only opaque tokens, slots, answer bits and star counts are stored.
const abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>abc[b%32]).join('');
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('');
const reply=(json,status=200)=>Response.json(json,{status,headers:{'cache-control':'no-store'}});
const fail=(error,status=400)=>reply({error},status);
const okLevel=x=>Number.isInteger(x)&&x>=0&&x<5;
export async function api(request,db,now=Date.now(),context=null){
 if(request.method!=='POST'||request.headers.get('content-type')!=='application/json')return fail('Use the game to join.',405);
 const origin=request.headers.get('origin');
 if(origin&&new URL(request.url).origin!==origin)return fail('Use this game’s own classroom.',403);
 const limit=context&&request.headers.get('x-room-chart')==='1'?32768:650;
 if(+request.headers.get('content-length')>limit)return fail('Request too large.');
 const body=await request.text();
 if(body.length>limit)return fail('Request too large.');
 let obj;try{obj=JSON.parse(body)}catch{return fail('Invalid request.')}
 if(!obj||typeof obj!=='object')return fail('Invalid request.');
 if(limit>650){
  if(!['create','gpCreate'].includes(obj.action))return fail('Only a new room accepts a course.');
  try{
   const rows=verifyMarkets(obj.chart,now);
   if(now-rows[143][0]*1000>10800000||rows.some(r=>r.slice(1).some(v=>v>1e15||v>0&&v<1e-15)))throw Error();
   context.chart=rows
  }catch{}
  delete obj.chart;
  if(JSON.stringify(obj).length>650)return fail('Request too large.')
 }
 const {action,room,secret,start,stars,round,right}=obj;
 const sql=(q,...args)=>db.prepare(q).bind(...args);
 if(typeof action==='string'&&action.startsWith('gp'))return prix(sql,obj,now);
 if(action==='create'){
  if(!okLevel(start))return fail('Choose a world.');
  await sql('DELETE FROM races WHERE stop<=?',now-300000).run();
  const code=random(8),token=random(32),stop=now+300000;
  const r=await sql('INSERT INTO races(room,ticket,slot,stop,start) SELECT ?,?,0,?,? WHERE (SELECT count(*) FROM races WHERE slot=0)<200',code,await digest(token),stop,start).run();
  if(!r.meta.changes)return fail('Classrooms are full. Try later.',429);
  return reply({room:code,secret:token,stop,start,remaining:300})
 }
 if(typeof room!=='string'||!/^[A-Z2-9]{8}$/.test(room))return fail('Check the eight letters and numbers.');
 if(action==='join'){
  const token=random(32);
  const player=await sql('INSERT INTO races(room,ticket,slot,stop,start) SELECT ?,?,max(slot)+1,max(stop),max(start) FROM races WHERE room=? AND stop>? HAVING count(*) BETWEEN 1 AND 40 RETURNING slot,stop,start',room,await digest(token),room,now).first();
  if(!player)return prix(sql,obj,now);
  return reply({...player,room,secret:token,remaining:Math.ceil((player.stop-now)/1000)})
 }
 if(typeof secret!=='string'||!/^[A-Z2-9]{32}$/.test(secret))return fail('Please rejoin.',403);
 const key=await digest(secret);
 const who=await sql('SELECT slot,start,stop,answers FROM races WHERE room=? AND ticket=?',room,key).first();
 if(!who||who.stop+300000<=now)return fail('This room has ended.',403);
 if(action==='answer'&&who.slot>0){
  if(who.stop<=now)return fail('Time’s up. Your local stickers are saved.');
  if(!okLevel(round)||![0,1].includes(right)||!Number.isInteger(stars)||stars<0||stars>24)return fail('Invalid result.');
  if(who.answers.length>round)return reply({ok:true});
  if(who.answers.length!==round)return fail('Play in order.');
  await sql('UPDATE races SET answers=answers||?,stars=stars+? WHERE room=? AND ticket=? AND length(answers)=?',String(right),stars,room,key,round).run();
  return reply({ok:true})
 }
 if(who.slot!==0)return fail('Teacher access only.',403);
 if(action==='close'){await sql('DELETE FROM races WHERE room=?',room).run();return reply({closed:true})}
 if(action!=='board')return fail('Unknown action.');
 const {results}=await sql('SELECT slot,answers,stars FROM races WHERE room=? AND slot>0 ORDER BY slot',room).all();
 const topics=Array.from({length:5},(_,i)=>({total:results.filter(x=>x.answers.length>i).length,correct:results.filter(x=>x.answers[i]==='1').length}));
 return reply({topics,joined:results.length,stars:results.reduce((s,r)=>s+r.stars,0),remaining:Math.max(0,Math.ceil((who.stop-now)/1000))})
}

// Separate, teacher-started three-race sessions. The host sees matched group
// checks, never the answers to individual before/after assessments.
async function prix(sql,obj,now){
 const {room,secret,action,asset,offset,round,stars,right,progress,bits,rocket}=obj;
 const expired=()=>fail('This Grand Prix has ended.',403);
 if(action==='gpCreate'){
  if(!Number.isInteger(asset)||asset<0||asset>5||!Number.isInteger(offset)||offset<0||offset>96)return fail('Choose a course.');
  // A class uses the teacher’s calendar, even if players join abroad.
  const {tomorrow,zone,until}=obj.pilot===true?replayWindow(now,obj.zone):{tomorrow:0,zone:'UTC',until:0};
  await sql('DELETE FROM grandprix WHERE stop<=? AND (tomorrow=0 OR coalesce(nullif(expires,0),tomorrow+86400000)<=?)',now-300000,now).run();
  const code=random(8),token=random(32),stop=now+300000;
  const r=await sql('INSERT INTO grandprix(room,ticket,slot,stop,asset,offset,tomorrow,zone,expires) SELECT ?,?,0,?,?,?,?,?,? WHERE (SELECT count(*) FROM grandprix WHERE slot=0 AND stop>?)<200',code,await digest(token),stop,asset,offset,tomorrow,zone,until,now).run();
  if(!r.meta.changes)return fail('Try again later.',429);
  return reply({gp:true,room:code,secret:token,asset,offset,stop,tomorrow,zone,expires:until})
 }
 if(typeof room!=='string'||!/^[A-Z2-9]{8}$/.test(room))return fail('Check the room code.');
 if(action==='join'){
  const token=random(32);
  const player=await sql('INSERT INTO grandprix(room,ticket,slot,stop,asset,offset,tomorrow,zone,expires) SELECT ?,?,max(slot)+1,max(stop),max(asset),max(offset),max(tomorrow),max(zone),max(expires) FROM grandprix WHERE room=? AND stop>? AND launch=0 HAVING count(*) BETWEEN 1 AND 40 RETURNING slot,asset,offset,stop,tomorrow,zone,expires',room,await digest(token),room,now).first();
  if(!player)return fail('Room full, already racing or code incorrect.');
  return reply({...player,gp:true,room,secret:token})
 }
 if(typeof secret!=='string'||!/^[A-Z2-9]{32}$/.test(secret))return fail('Please rejoin.',403);
 const key=await digest(secret);
 const who=await sql('SELECT * FROM grandprix WHERE room=? AND ticket=?',room,key).first();
 if(!who||(who.tomorrow?(who.expires||who.tomorrow+86400000):who.stop+300000)<=now)return expired();
 if(who.tomorrow&&who.slot>0){
  if(action==='gpVote'){
   if(who.post.length!==3||now>=who.stop+300000||typeof obj.vote!=='string'||!(/^[012x]{2}$/.test(obj.vote))||obj.vote==='xx')return fail('Check your responses.');
   await sql("UPDATE grandprix SET vote=? WHERE room=? AND ticket=? AND vote=''",obj.vote,room,key).run();
   return reply({ok:true})
  }
  if(action==='gpReturn'){
   if(now<who.tomorrow||who.post.length!==3)return fail('Replay opens tomorrow after a completed class.',403);
   await sql('UPDATE grandprix SET returned=1 WHERE room=? AND ticket=? AND returned=0',room,key).run();
   return reply({ok:true})
  }
 }
 const state=r=>({remaining:Math.max(0,r.stop-now),go:r.launch?r.launch-now:null});
 if(!who.slot){
  if(action==='gpClose'){await sql('DELETE FROM grandprix WHERE room=?',room).run();return reply({closed:true})}
  if(action==='gpGo'&&!who.launch){
   if(who.stop<=now)return expired();
   const r=await sql("UPDATE grandprix SET launch=?,stop=? WHERE room=? AND launch=0 AND EXISTS(SELECT 1 FROM grandprix WHERE room=? AND length(pre)=3)",now+5000,now+305000,room,room).run();
   if(!r.meta.changes)return fail('Wait for a racer to finish the warm-up.');
   return reply({go:5000})
  }
  if(!['gpBoard','gpGo'].includes(action))return fail('Racer access only.',403);
  const {results}=await sql('SELECT slot,position,stars,points,answers,pre,post,vote,returned FROM grandprix WHERE room=? AND slot>0 ORDER BY slot',room).all();
  const paired=results.filter(r=>r.post.length===3);
  const counts=(rows,key)=>[0,1,2].map(i=>rows.filter(r=>r[key][i]==='1').length);
  const tally=i=>[0,1,2].map(v=>paired.filter(r=>r.vote[i]===String(v)).length);
  const pilot=who.tomorrow?{fun:tally(0),again:tally(1),returns:paired.filter(r=>r.returned).length,open:now>=who.tomorrow}:null;
  return reply({...state(who),pilot,ready:results.filter(r=>r.pre.length===3).length,
   paired:paired.length,pre:counts(paired,'pre'),post:counts(paired,'post'),
   totals:[0,1,2].map(i=>results.filter(r=>r.answers.length>i).length),right:counts(results,'answers'),
   racers:results.map(r=>({slot:r.slot,ready:!!r.pre,position:r.position,stars:r.stars,points:r.points,round:r.answers.length,done:!!r.post}))})
 }
 if(!['gpPre','gpPost','gpWait','gpMove','gpAnswer'].includes(action))return fail('Teacher access only.',403);
 if(who.stop<=now)return expired();
 if(action==='gpWait')return reply(state(who));
 if(action==='gpPre'||action==='gpPost'){
   if(typeof bits!=='string'||!/^([01]{3})$/.test(bits))return fail('Complete all three checks.');
   const col=action==='gpPre'?'pre':'post';
   if(col==='post'&&who.answers.length!==3)return fail('Complete the races first.');
   await sql("UPDATE grandprix SET "+col+"=? WHERE room=? AND ticket=? AND "+col+"=''",bits,room,key).run();
   return reply(state(who))
 }
 if(!who.launch||who.launch>now||!who.pre)return fail('Wait for the starting flag.');
 if(!Number.isInteger(round)||round<0||round>2)return fail('Unknown race.');
 if(action==='gpMove'){
   if(!Number.isInteger(progress)||progress<0||progress>100)return fail('Invalid distance.');
   if(round===who.answers.length)await sql('UPDATE grandprix SET position=max(position,?) WHERE room=? AND ticket=? AND length(answers)=?',round*100+progress,room,key,round).run();
   return reply(state(who))
 }
 if(action==='gpAnswer'){
  if(![0,1].includes(right)||![0,1].includes(rocket)||!Number.isInteger(stars)||stars<0||stars>24)return fail('Invalid result.');
  if(round>who.answers.length)return fail('Play in order.');
  if(round===who.answers.length)await sql('UPDATE grandprix SET answers=answers||?,stars=stars+?,points=points+?,position=? WHERE room=? AND ticket=? AND length(answers)=?',String(right),stars,stars+6*right+2*rocket,(round+1)*100,room,key,round).run();
  return reply(state(who))
 }
 return fail('Teacher access only.',403)
}
