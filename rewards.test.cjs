const assert=require('node:assert/strict'),P=require('./rewards.js');
const d=4; // Monday, 5 January 1970
let s=P.clean(null,d);
assert.equal(P.balance(s),0);
assert.equal(P.change(s,'lagoon','buy'),false);
assert.equal(P.change(s,'week0','buy'),false);
assert.equal(P.change(s,'gold','wear'),false);
assert.equal(P.award(s,12,1,d).total,17);
assert.equal(P.award(s,5,3,d).total,20);
assert.equal(P.award(s,15,1,d).daily,20);
assert.equal(P.balance(s),77);
assert.equal(s.owned[0],P.weekly(d).id);
assert.equal(P.award(s,23,0,d).promoted,'Speedster');
assert.equal(P.change(s,'lagoon','buy'),true);
assert.equal(P.change(s,'lagoon','buy'),false);
assert.equal(P.balance(s),50);
assert.equal(P.rank(s),1);
assert.equal(P.change(s,'lagoon','remove'),true);
assert.equal(P.change(s,'lagoon','wear'),true);
s=P.clean(JSON.parse(JSON.stringify(s)),d+1);
assert.equal(s.gear.paint,'lagoon');
assert.equal(s.laps,0);
assert.equal(s.right,5);
assert.equal(P.award(s,0,1,d+1).unlock,null);
assert.equal(P.clean(s,d+6).right,5);
s=P.clean(s,d+7);
assert.equal(s.right,0);
assert.equal(s.owned.length,2);
assert.equal(new Set([0,1,2,3].map(i=>P.weekly(d+i*7).id)).size,4);
assert.throws(()=>P.clean({...s,earned:0},d));
assert.throws(()=>P.award(s,33,1,d));
assert.throws(()=>P.award(s,0,4,d));
for(const it of P.items.filter(it=>it.price!==null)){
 const state={...P.blank(),earned:it.price};
 assert(P.change(state,it.id,'buy'));assert.equal(P.balance(state),0);
 assert(!P.change(state,it.id,'buy'));
 assert.equal(P.clean(state,d).gear[it.slot],it.slot==='track'?undefined:it.id)
}
console.log('Passed rewards checks for balance, unlocks, daily and weekly resets, cape rotation, rank, save validation and all point prices.')
