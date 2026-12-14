// Five-minute lessons. Only opaque tokens, slots, answer bits and star counts are stored.
const abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>abc[b%32]).join('');
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('');
const reply=(json,status=200)=>Response.json(json,{status,headers:{'cache-control':'no-store'}});
const fail=(error,status=400)=>reply({error},status);
const okLevel=x=>Number.isInteger(x)&&x>=0&&x<5;
export async function api(request,db,now=Date.now()){
 if(request.method!=='POST'||request.headers.get('content-type')!=='application/json')return fail('Use the game to join.',405);
 const origin=request.headers.get('origin');
 if(origin&&new URL(request.url).origin!==origin)return fail('Use this game’s own classroom.',403);
 if(+request.headers.get('content-length')>650)return fail('Request too large.');
 const body=await request.text();
 if(body.length>650)return fail('Request too large.');
 let obj;try{obj=JSON.parse(body)}catch{return fail('Invalid request.')}
 if(!obj||typeof obj!=='object')return fail('Invalid request.');
 const {action,room,secret,start,stars,round,right}=obj;
 const sql=(q,...args)=>db.prepare(q).bind(...args);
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
  if(!player)return fail('Room full, closed or code incorrect.');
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
