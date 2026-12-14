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
 console.log('Passed classroom capacity, role separation, duplicate handling, time limits, cleanup and deletion.');
})();
