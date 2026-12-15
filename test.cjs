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

