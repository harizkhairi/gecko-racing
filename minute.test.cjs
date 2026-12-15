// node minute.test.cjs. No network or credentials.
const assert=require('node:assert/strict');
const {WEEK,BONK}=require('./week.js');
const {battlePair,battleAnswer}=require('./battle.js');
global.battleAnswer=battleAnswer;
global.usd=v=>String(v);
const {minuteFacts,minuteWeek}=require('./sprint.js');
let count=0;
for(const series of [WEEK,BONK])for(const pool of [WEEK,BONK])for(let end=48;end<=144;end++){
 const recent=series.slice(end-24,end),prior=series.slice(end-48,end-24),hours=pool.slice(end-24,end);
 const pair=battlePair(recent,prior,hours),facts=minuteFacts(pair);
 const vol=i=>Math.max(...hours.slice(i,i+12).map(r=>r[2]));
 const spread=rows=>{const p=rows.map(r=>r[1]);return Math.round(10000*(Math.max(...p)-Math.min(...p))/p[0])};
 const result=(a,b)=>a===b?2:a>b?0:1;
 assert.equal(facts[0].answer,result(spread(recent),spread(prior)));
 assert.equal(facts[1].answer,result(Math.round(10000*(recent[23][1]-recent[0][1])/recent[0][1]),0));
 assert.equal(facts[2].answer,result(vol(0),vol(12)));
 assert.deepEqual(pair.pads.map(i=>hours[i][2]),[vol(0),vol(12)]);count++
}
const flat=WEEK.slice(-48).map(r=>[r[0],100,0]);
assert.deepEqual(minuteFacts(battlePair(flat.slice(24),flat.slice(0,24),flat.slice(24))).map(q=>q.answer),[2,2,2]);
assert.deepEqual(minuteWeek([[20,0],[14,5],[14,2],[13,7],[21,0],false,[],[18,8],[19,1.5]],20),[[14,5],[20,0]]);
assert.deepEqual(minuteWeek(null,20),[]);
console.log('Passed',count,'daily comparisons, ties, seven-day expiry and deduplication.');
