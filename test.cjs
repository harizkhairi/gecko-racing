const {strict:assert} = require('node:assert');
const {readFileSync}=require('node:fs');
const {makeCourse,validate,pairHours}=require('./courses.js');
const rows=JSON.parse(readFileSync(__dirname+'/week.js','utf8').split('const WEEK = ')[1].split(';')[0]);
validate(rows);
assert.throws(()=>validate(rows.slice(1)));
assert.throws(()=>validate(rows.map(([t,p,v],i)=>[t,i===12?NaN:p,v])));
assert.deepEqual(pairHours({prices:rows.map(([t,p])=>[1000*t,p])},{data:{attributes:{ohlcv_list:rows.map(([t,p,v])=>[t-3600,0,0,0,0,v]).reverse()}}}),rows);
for(let i=0;i<3;i++){
  const k=makeCourse(rows,i);
  assert.equal(k.data.length,48);
  assert.equal(k.stars.length,24);
  assert.equal(k.barriers.length,6);
  assert.equal(k.pads.length,4);
  assert.equal(k.data[k.peak][1],k.high);
  assert.equal(k.answer,[1,0,2][i]);
  for(let x=0;x<k.finish;x+=5)assert.ok(Number.isFinite(k.ground(x)));
  for(let j=0;j<4;j++){
    let from=3+12*j;
    let idx=(k.pads[j]-k.start)/170;
    assert.equal(k.data[idx][2],Math.max(...k.data.slice(from,from+7).map(r=>r[2])))
  }
  for(let j=1;j<48;j++){
    const d=k.ground(k.start+170*j)-k.ground(k.start+170*(j-1));
    assert.ok(Math.sign(d)===Math.sign(k.data[j-1][1]-k.data[j][1]))
  }
}
console.log('OK: hourly alignment, incomplete data rejection, 3 playable courses, peaks, boosts and directions.');

for(let offset=0;offset<=96;offset++)for(let level=0;level<3;level++){
  const c=makeCourse(rows,level,offset);
  assert.deepEqual(c.data,rows.slice(offset,offset+48));
  assert.equal(c.data[c.peak][1],c.high);
  assert(c.stars.length===24&&c.pads.length===4&&c.barriers.length===6)
}
console.log('All 97 daily routes passed on each island.');
