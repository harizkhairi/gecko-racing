// Standalone course, animation and reduced motion checks. No browser required.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {makeCourse}=require('./courses.js'),{WEEK,BONK}=require('./week.js');
const unique=new Set(),ink=Array(64).fill('#000000');
let frames=[],depth=0;
const log=(...v)=>{assert(v.every(Number.isFinite));frames.push(...v)};
const ctx={
 ink,mod:(v,n)=>(v%n+n)%n,cap:(v,a,b)=>Math.max(a,Math.min(v,b)),abs:Math.abs,R:Math.round,F:Math.floor,
 sin:Math.sin,cos:Math.cos,rand:v=>Math.abs(Math.sin(v*18.82))%1,
 special:{giant:0},reduced:false,run:{time:0},
 c:{save(){depth++},restore(){assert(depth-->0)},translate:log,scale:log}
};
for(const key of ['box','px','line','ball','stepped','poly','oval','gleam'])ctx[key]=log;
const G=vm.runInNewContext(fs.readFileSync(__dirname+'/giants.js','utf8')+'\nGiants',ctx);
assert.equal(G.places.length,7);
function draw(t,d=1490){
 frames=[];ctx.run.time=t;G.draw(368,207,143,d);assert.equal(depth,0);assert(frames.length>1000);return frames
}
for(const map of G.places){
 const {id,asset,offset,level}=map;
 unique.add(map.name);unique.add(map.a);unique.add(map.b);
 ctx.special.giant=id;
 const k=makeCourse(asset?BONK:WEEK,level,offset);
 assert.equal(k.data.length,48);assert.equal(k.pads.length,4);
 assert.equal(k.data.at(-1)[0]-k.data[0][0],47*3600);
 assert.notDeepEqual(draw(.3),draw(1.25));
 for(let t=0;t<7;t+=.1)draw(t);
 ctx.reduced=true;assert.deepEqual(draw(0,0),draw(6,1500));ctx.reduced=false
}
assert.equal(unique.size,21);
console.log('Passed seven 48-hour routes, seven adapted fighters and their opponents, animation cycles, drawing state and reduced motion.')
const P=require('./rewards.js'),purse=P.clean(null,4);
purse.earned=175;
for(const arena of G.places){
 const id='clash'+arena.id,item=P.find(id);
 assert.equal(item.name,arena.name);
 assert.equal(item.arena,arena.id);
 assert.equal(item.price,25);
 assert.equal(P.change(P.clean(null,4),id,'buy'),false);
 const before=P.balance(purse);
 assert.equal(P.change(purse,id,'buy'),true);
 assert.equal(P.change(purse,id,'buy'),false);
 assert.equal(P.balance(purse),before-25);
}
const restored=P.clean(JSON.parse(JSON.stringify(purse)),5);
assert.equal(P.balance(restored),0);
for(const arena of G.places)assert(restored.owned.includes('clash'+arena.id));
console.log('Passed all seven purchases, insufficient funds, duplicate charges and saved unlocks.');
