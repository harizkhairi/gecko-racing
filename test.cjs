// Run with Node 24+. No network requests or third-party dependencies.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {makeCourse,validate,pairHours,dailyRows}=require('./courses.js');
const {WEEK,BONK}=require('./week.js');
assert.deepEqual(WEEK.map(r=>r[0]),BONK.map(r=>r[0]));
const day=Math.floor(WEEK.at(-1)[0]/86400);
const cup=dailyRows([WEEK,BONK],day);
assert.deepEqual(cup.map(rows=>[rows.length,rows[0][0],rows[47][0]]),Array(2).fill([48,day*86400-47*3600,day*86400]));
assert.throws(()=>dailyRows([WEEK,BONK],day+1));
for(const rows of [WEEK,BONK]){
  validate(rows);
  assert.throws(()=>validate(rows.slice(1)));
  assert.throws(()=>validate(rows.map(([t,p,v],i)=>[t,i===12?NaN:p,v])));
  assert.throws(()=>validate(rows.map(([t,p,v],i)=>[t+(i===7?3600:0),p,v])));
  assert.deepEqual(pairHours({prices:rows.map(([t,p])=>[1000*t,p])},{data:{attributes:{ohlcv_list:rows.map(([t,p,v])=>[t-3600,0,0,0,0,v]).reverse()}}}),rows);
}
for(let level=0;level<=5;level++){
  const rows=[1,3].includes(level)?BONK:WEEK;
  for(let offset=0;offset<=96;offset++){
    const k=makeCourse(rows,level,offset);
    assert.deepEqual(k.data,rows.slice(offset,offset+48));
    assert.equal(k.stars.length,24);
    assert.equal(k.stars.filter(s=>k.ground(s.x)-s.y>120).length,12);
    assert.equal(k.barriers.length,6);
    assert.equal(k.pads.length,4);
    assert.equal(k.data[k.peak][1],k.high);
    assert.equal(k.answer,Math.floor(k.peak/16));
    for(let j=0;j<4;j++){
      const idx=(k.pads[j]-k.start)/170;
      assert(idx>=12*j&&idx<12*(j+1));
      assert.equal(k.data[idx][2],Math.max(...k.data.slice(j*12,j*12+12).map(r=>r[2])));
    }
    for(let j=1;j<48;j++){
      const d=k.ground(k.start+170*j)-k.ground(k.start+170*(j-1));
      assert.equal(Math.sign(d),Math.sign(k.data[j-1][1]-k.data[j][1]));
    }
  }
}
console.log('Passed hourly alignment, data rejection, peaks, boosts and slopes in 582 course configurations.');
(async()=>{
 const {api}=await import('./room.mjs');
 const {DatabaseSync}=require('node:sqlite');
 const db=new DatabaseSync(':memory:');
 db.exec(fs.readFileSync(__dirname+'/0001_rooms.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0002_prix.sql','utf8'));
 const DB={prepare:q=>({bind:(...args)=>{const s=db.prepare(q);return {run:()=>({meta:s.run(...args)}),first:()=>s.get(...args),all:()=>({results:s.all(...args)})}}})};
 db.exec(fs.readFileSync(__dirname+'/0003_hourly.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0004_pilot_tomorrow.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0005_pilot_vote.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0006_pilot_returned.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0007_market.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0008_zone.sql','utf8'));
 db.exec(fs.readFileSync(__dirname+'/0009_expiry.sql','utf8'));
 const {hourly}=await import('./hourly.mjs');
 {
  const h=WEEK.at(-1)[0]/3600+1;
  let calls=0;
  const feeds=async url=>{
   calls++;
   return Response.json(url.includes('/ohlcv/')?{data:{attributes:{ohlcv_list:WEEK.map(([t,p,v])=>[t-3600,0,0,0,0,v]).reverse()}}}:{prices:WEEK.map(([t,p])=>[t*1000,p])})
  };
  const ask=(hour,slot=hour,read=feeds)=>hourly(new Request('https://example.test/hour?slot='+slot),DB,hour*3600000,read);
  const [a,b]=await Promise.all([ask(h),ask(h,h,async()=>{throw Error('no connection')})]);
  const firstSlot=await a.json();
  assert.deepEqual(firstSlot,await b.json());
  const prior=await (await ask(h,h-1)).json();
  assert.deepEqual(prior.rows,WEEK.slice(-49,-1));const used=calls;
  assert.deepEqual(await (await ask(h,h-1)).json(),prior);assert.equal(used,calls);
  assert.equal((await ask(h,h+1)).status,410);
  assert.equal((await ask(h+1,h+1)).status,200);
  assert.equal((await (await ask(h+1)).json()).rows,null);
  assert.equal((await (await ask(h+23,h)).json()).slot,h);
  await ask(h+24);
  assert.equal((await ask(h+24,h)).status,410);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM race_hours WHERE slot<=?').get(h).n,0);
  console.log('Passed hourly locking, prior course, missing feeds, cache, expiry and cleanup.');
 }


 let time=1000;
 const post=async(action,data={},status=200)=>{
   const r=await api(new Request('https://example.test/class',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})}),DB,time);
   assert.equal(r.status,status);return r.json()
 };
 const host=await post('create',{start:3}),room=host.room;
 const player=await post('join',{room});
 for(let i=2;i<=40;i++)assert.equal((await post('join',{room})).slot,i);
 await post('join',{room},400);
 await post('board',player,403);
 await post('close',player,403);
 await post('answer',{...player,round:1,stars:5,right:1},400);
 for(let i=0;i<2;i++)await post('answer',{...player,round:0,stars:5,right:1});
 const board=await post('board',host);
 assert.equal(board.joined,40);assert.equal(board.stars,5);
 assert.deepEqual(board.topics[0],{correct:1,total:1});
 time+=300000;
 await post('answer',{...player,round:1,stars:5,right:1},400);
 assert.equal((await post('board',host)).remaining,0);
 time+=300000;await post('board',host,403);
 const second=await post('create',{start:0});
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM races').get().n,1);
 await post('close',second);
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM races').get().n,0);
 const gp=await post('gpCreate',{asset:2,offset:48});
 const racer=await post('join',{room:gp.room});
 assert.equal(racer.gp,true);
 await post('gpGo',gp,400);
 await post('gpGo',racer,403);await post('gpBoard',racer,403);
 await post('gpPost',{...racer,bits:'111'},400);
 await post('gpPre',{...racer,bits:'100'});
 await post('gpPre',{...racer,bits:'111'});
 const mate=await post('join',{room:gp.room});
 await post('gpPre',{...mate,bits:'000'});
 assert.equal((await post('gpBoard',gp)).ready,2);
 for(let i=3;i<=40;i++)assert.equal((await post('join',{room:gp.room})).slot,i);
 await post('join',{room:gp.room},400);
 await post('gpGo',gp);
 await post('join',{room:gp.room},400);
 await post('gpMove',{...racer,round:0,progress:30},400);
 time+=5400;
 for(let round=0;round<3;round++){
  await post('gpMove',{...racer,round,progress:70});
  await post('gpMove',{...racer,round,progress:20});
  assert.equal((await post('gpBoard',gp)).racers[0].position,100*round+70);
  for(let j=0;j<2;j++)await post('gpAnswer',{...racer,round,stars:24,right:1,rocket:1})
 }
 await post('gpPost',{...racer,bits:'110'});
 const stats=await post('gpBoard',gp);
 assert.equal(stats.paired,1);assert.deepEqual(stats.pre,[1,0,0]);assert.deepEqual(stats.post,[1,1,0]);
 assert.equal(stats.racers[0].points,96);assert(!JSON.stringify(stats).includes(racer.secret));
 await post('gpClose',racer,403);time+=305000;
 await post('gpWait',mate,403);await post('gpClose',gp);await post('gpBoard',gp,403);
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM grandprix').get().n,0);
 for(const [zone,start,len] of [['America/New_York','2026-03-07T12:00:00Z',23],['America/New_York','2026-10-31T12:00:00Z',25],['Asia/Kolkata','2026-05-01T12:00:00Z',24],['Asia/Kathmandu','2026-05-01T12:00:00Z',24]]){
  const oldTime=time;time=Date.parse(start);
  const host=await post('gpCreate',{asset:0,offset:96,pilot:true,zone});
  assert.equal((host.expires-host.tomorrow)/3600000,len);
  const joined=await post('join',{room:host.room});
  assert.equal(joined.zone,host.zone);assert.equal(joined.expires,host.expires);
  await post('gpClose',host);time=oldTime
 }
 console.log('Passed local replay dates, 23/25-hour days and fractional time zones.');
 {
  const vm=require('node:vm');
  const music=vm.runInNewContext(fs.readFileSync(__dirname+'/music.js','utf8')+';({tunes,arrange,makeVoice})',{addEventListener(){},document:{addEventListener(){}}});
  assert.equal(music.tunes.length,14);
  for(let i=0;i<music.tunes.length;i++){
   const [name,bpm,key,mode,sound,chords,bass,kit,lines]=music.tunes[i];
   assert.equal(chords.length,8);assert([bass,kit,...lines].every(v=>v.length===16));
   for(let j=0;j<256;j++)music.arrange(i,j,(kind,n,d,v)=>assert(Number.isFinite(n)&&d>0&&v>0));
   assert(music.makeVoice(sound,key,.18,24000).some(x=>Math.abs(x)>.1))
  }
  const market=vm.runInNewContext(fs.readFileSync(__dirname+'/feed.js','utf8')+';({verifyMarkets,verifySpot})');
  const rows=WEEK.map(([t,p,v],i)=>[t,v,BONK[i][2],p,BONK[i][1],p,p,p]);
  assert.equal(market.verifyMarkets(rows,rows.at(-1)[0]*1000).length,144);
  assert.throws(()=>market.verifyMarkets(rows.slice(2)));
  assert.throws(()=>market.verifySpot([[1,50]]));
  console.log('Passed all fourteen arrangements and market data guards.')
 }

 const pilot=await post('gpCreate',{asset:0,offset:96,pilot:true});
 const p1=await post('join',{room:pilot.room}),p2=await post('join',{room:pilot.room});
 assert.equal(p1.tomorrow,pilot.tomorrow);
 await post('gpVote',{...p1,vote:'01'},400);
 await post('gpPre',{...p1,bits:'010'});await post('gpGo',pilot);time+=5200;
 for(let round=0;round<3;round++)await post('gpAnswer',{...p1,round,stars:20,right:1,rocket:0});
 await post('gpPost',{...p1,bits:'111'});
 await post('gpVote',{...p1,vote:'lol'},400);
 await post('gpVote',{...p1,vote:'0x'});await post('gpVote',{...p1,vote:'22'});
 await post('gpBoard',p1,403);
 await post('gpReturn',p1,403);
 time=pilot.tomorrow;
 await post('gpReturn',p2,403);
 await post('gpReturn',p1);await post('gpReturn',p1);
 const summary=await post('gpBoard',pilot);
 assert.deepEqual(summary.pilot,{fun:[1,0,0],again:[0,0,0],returns:1,open:true});
 assert(!JSON.stringify(summary).includes('0x'));
 await post('gpVote',{...p1,vote:'22'},400);
 time+=86400000;
 await post('gpBoard',pilot,403);await post('gpReturn',p1,403);
 const next=await post('gpCreate',{asset:0,offset:0});
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM grandprix').get().n,1);
 await post('gpClose',next);
 console.log('Passed pilot roles, optional feedback, next-day gating, single counting and expiry.');

 console.log('Passed shared start, progress, paired checks, duplicate handling, expiry and deletion.');

 console.log('Passed classroom capacity, role separation, duplicate handling, time limits, cleanup and deletion.');
})();

// Exercise all 97 starts against the same functions used in the browser.
{
 const vm=require('node:vm');
 const {warmQuestion,gridStart}=vm.runInNewContext(fs.readFileSync(__dirname+'/prix.js','utf8')+'\n;({warmQuestion,gridStart})',{WEEK,BONK,F:Math.floor,abs:Math.abs});
 for(let asset=0;asset<5;asset++)for(let offset=0;offset<97;offset++){
  const d={asset,offset};
  for(let j=0;j<3;j++){
   const start=gridStart(d,j),seen=new Set();
   for(const post of [false,true]){
    const q=warmQuestion(d,j,post);
    const peak=q.v.indexOf(Math.max(...q.v));
    const right=j===1?(q.v[11]>q.v[0]?0:q.v[11]<q.v[0]?1:2):Math.floor(peak/4);
    assert.equal(q.v.length,12);assert.equal(q.answer,right);
    for(const row of q.data){
     assert(row[0]<WEEK[start][0]||row[0]>WEEK[start+47][0]);
     assert(!seen.has(row[0]));seen.add(row[0]);
    }
   }
  }
 }
 console.log('Passed 1,455 pairs of distinct warm-up and final graphs, including answer and race-window checks.');
}


// Independent deterministic replay check for every landscape and launch type.
{
 const vm=require('node:vm');
 const {motorState,moveKart,reproduce,decodeLap,mysteryData}=vm.runInNewContext(fs.readFileSync(__dirname+'/hub.js','utf8')+'\n;({motorState,moveKart,reproduce,decodeLap,mysteryData})',{makeCourse});
 assert.throws(()=>decodeLap('1.x.0.0.0.0.0.1.1'));
 assert.throws(()=>decodeLap('1.abc.8.1.3.0.0'));
 assert.throws(()=>decodeLap('1.x.'+'1.'.repeat(500)));
 assert.throws(()=>reproduce(WEEK,0,false,[1,2]));
 assert.throws(()=>reproduce(WEEK,0,false,[4900]));
 for(let n=0;n<6;n++)for(const launch of [true,false]){
  const rows=([1,3].includes(n)?BONK:WEEK).slice(48,96);
  const k=makeCourse(rows,n,0),a=motorState();a.boost=launch?.7:0;
  while(a.x<k.finish&&a.ticks<5100){
   if(a.ticks%141===0)a.buffer=.14;
   moveKart(a,k,n,1/120,false)
  }
  const ghost=reproduce(rows,n,launch,a.inputs);
  assert.deepEqual(ghost.trace,a.trace);assert.equal(ghost.ticks,a.ticks);assert.equal(ghost.score,a.score);
 }
 const series=new Set(Array.from({length:5},(_,i)=>mysteryData(20000+i).asset));
 assert.equal(series.size,5);
 console.log('Passed ghost physics and score parity on all six tracks, invalid replay inputs and mystery rotation.');
}


{
 const vm=require('node:vm'),context={WEEK,BONK,makeCourse};
 const {academyPuzzle:puzzle,academyMark:mark,academyScores:scores,academyRecommend:next,academyWindow:world}=vm.runInNewContext(fs.readFileSync(__dirname+'/academy.js','utf8')+'\n;({academyPuzzle,academyMark,academyScores,academyRecommend,academyWindow})',context);
 const ids=new Set();
 for(let n=0;n<8;n++){
  const q=puzzle(5,n),d=puzzle(6,n),span=a=>Math.max(...a)-Math.min(...a);
  assert.equal(q.answer,span(q.left)===span(q.right)?2:span(q.left)>span(q.right)?0:1);
  assert.equal(d.vol[d.candidates[d.answer]],Math.max(...d.vol));
  assert.equal(new Set(d.candidates).size,3);
  assert.equal(world(0,q.a).data[0][0],q.data[0][0]);
  assert.equal(d.data[d.high][1],world(0,d.a).high);
  ids.add(d.a)
 }
 assert.equal(ids.size,8);
 assert.deepEqual([puzzle(6,0).high+1,puzzle(6,0).busy+1],[27,46]);
 assert.equal(puzzle(5,0).answer,2);
 assert.equal(mark(6,0,false),true);assert.equal(mark(6,0,true),false);
 assert.equal(scores()[6].right,0);assert.equal(next(scores()).i,6);
 assert.equal(mark(5,0,true),true);assert.equal(scores()[5].total,1);
 console.log('Passed 16 Academy cases, exact race windows, first replies, offline storage fallback and review selection.')
}

{
 const vm=require('node:vm');
 const {boostCourse,boostHours,tracePoint}=vm.runInNewContext(fs.readFileSync(__dirname+'/guide.js','utf8')+'\n;({boostCourse,boostHours,tracePoint})',{WEEK,BONK,makeCourse});
 for(let o=0;o<=96;o++){
  const a=boostCourse(0,o),b=boostCourse(1,o);
  for(let i=0;i<48;i++){
   assert.equal(a.data[i][0],BONK[o+i][0]);assert.equal(b.data[i][2],BONK[o+i][2]);
   assert.equal(a.ground(460+170*i),b.ground(460+170*i));
  }
  assert.deepEqual([...boostHours(b)],[...boostHours(makeCourse(BONK,0,o))])
 }
 assert.deepEqual([...boostHours(boostCourse(0))],[10,19,25,46]);
 assert.deepEqual([...boostHours(boostCourse(1))],[10,19,25,45]);
 const trace=[[4,0],[9,2],[13,4]];
 assert.equal(tracePoint(trace,0),0);assert.equal(tracePoint(trace,8),1);assert.equal(tracePoint(trace,40),2);
 console.log('Passed 97 matched pool windows, fixed hills, swapped boost positions and replay seeking.')
}

{
 const {battlePair,battleAnswer}=require('./battle.js'),check=require('node:assert/strict');
 const {WEEK,BONK}=require('./week.js');
 for(let i=0;i<=96;i++){
  const a=WEEK.slice(i,i+48),b=BONK.slice(i,i+48);
  const pair=battlePair(a,b,a),other=battlePair(a,b,b);
  check.deepEqual(pair.curves.map(s=>s.heights),other.curves.map(s=>s.heights));
  for(const s of pair.curves){
   check.equal(s.values[0],0);
   check.equal(s.heights[0],pair.curves[0].heights[0]);
   s.heights.forEach((h,j)=>check.ok(Math.abs(s.height(j)-h)<1e-8));
  }
  pair.pads.forEach((j,t)=>check.equal(a[j][2],Math.max(...a.slice(t*12,t*12+12).map(r=>r[2]))));
  check.equal(battlePair(a.slice(24),a.slice(0,24),a.slice(24)).pads.length,2);
  check.throws(()=>battlePair(b.slice(0,24),a.slice(24),a.slice(0,24)))
 }
 const testRows=v=>Array.from({length:48},(_,i)=>[3600*i,v[i%v.length],1]);
 const x=testRows([10,11,11,10]),y=testRows([100,101]);
 check.deepEqual([0,1,2].map(i=>battleAnswer(battlePair(x,y,x),i)),[0,1,1]);
 check.equal(battlePair(x,y,x).curves[0].turns,23);
 check.equal(battleAnswer(battlePair(x,x,y),0),2);
 check.throws(()=>battlePair(x,y.slice(1),x));
 console.log('Passed battle checks for 97 paired windows, equal scale, turns, ties, pads and missing data.')
}

// No public requests. Verify thresholds, network summaries and recovery after a reload.
(async()=>{
 const vm=require('node:vm'),cache=new Map(),context={window:{},AbortSignal,Response,
  localStorage:{setItem:(k,v)=>cache.set(k,v),getItem:k=>cache.get(k)}};
 const script=['feed.js','weather.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+
 '\n;({validPair,weatherStats,verifyNetwork,circuitStats,readMarkets,getWeather:()=>weatherPair,getSea:()=>seaRows})';
 const wx=vm.runInNewContext(script,context);
 const now=WEEK.at(-1)[0]*1000;
 for(const [pct,sky] of [[1.99,0],[2,1],[4.99,1],[5,2]]){
  const pair=WEEK.slice(-49).map(([t],i)=>[t,i===48?100+pct:100,200-i]);
  const s=wx.weatherStats(wx.validPair(pair,now));
  assert.equal(s.sky,sky);assert.equal(s.prior.range,0);
  assert.equal(s.sol.change,Math.round(pct*100));assert.equal(s.btc.values.length,25);
  assert.throws(()=>wx.validPair(pair.slice(1),now))
 }
 const rows=Array.from({length:5},(_,i)=>[12300-i*260,6000+i*600,260,60]);
 const stats=wx.circuitStats(wx.verifyNetwork('activity',{time:now,rows},now));
 assert.equal(stats.tx,120);assert.equal(stats.speed,260/60);
 assert.throws(()=>wx.verifyNetwork('activity',{time:now,rows:rows.slice(1)},now));
 assert.throws(()=>wx.verifyNetwork('liquidity0',{time:now,usd:-1},now));
 let requests=0;
 const read=async url=>{
  requests++;
  if(url.includes('pax-gold')&&requests<=7)return new Response(null,{status:429});
  if(url.includes('ohlcv'))return Response.json({data:{attributes:{ohlcv_list:WEEK.map(([t,p,v])=>[t-3600,0,0,0,0,v])}}});
  return Response.json({prices:WEEK.map(([t,p])=>[t*1000,p])})
 };
 await assert.rejects(wx.readMarkets('week',read,now));
 assert.equal(requests,7);assert.equal(cache.size,8);assert.equal(wx.getWeather().length,49);assert.equal(wx.getSea()[0].length,144);
 const fresh=vm.runInNewContext(script,{...context});
 assert.equal((await fresh.readMarkets('week',read,now+75000)).length,144);
 assert.equal(requests,8);
 await fresh.readMarkets('week',read,now+400000);assert.equal(requests,15);
 console.log('Passed weather boundaries, independent pair, RPC samples, cache expiry and single-source retry after reload.')
})().catch(e=>{console.error(e);process.exitCode=1});
