// Original four-channel tunes. Sixteen steps per bar, sixteen bars per loop.
// Harmony is in scale degrees. In each lead line digits are notes, letters
// climb above the octave, dashes sustain, and dots rest.
const tunes=[
 // name, bpm, tonic, mode, lead, harmony, bass, drums, lead phrases
 ['Starting Line',112,60,'major','reed','04534145','0..4..7.0.4.7.4.','K.h.s.h.K.h.s.H.',[
 '4-6-7--.9.7-6.4.','2-4-5--.4-2-1-..','0.2.4-2.1-2-4-6-','5---4-2.1---....',
 '4-6-7--.9.7-9.b.','a-9-7-6.5-4-2-..','2.4.5-6.7-9-6-4-','7-----..4.6.7-..']],
 ['Palm Parade',134,62,'mix','pan','03043540','0..4..7..04..7..','K..hshK.h.K.s.hh',[
 '.4.5.4.2..0-2.4.','.5.7--.5.4.2.1..','0..2.4.5..7-9.7.','6-4..2.1..2-4-..',
 '.9.7.5.4..5-7.5.','.4.2..0.2-4-2-..','1..2.4.6..8-6-4-','7-.4..2.0---....']],
 ['Magma Motor',158,57,'minor','pulse','00530265','0.0.407.0.0.4074','K.hkS.hKK.h.S.hh',[
 '0-0.7.0.5-4-2-..','0-0.7.0.9-8-7-..','5-5.c.5.b-a-9-7-','8-7.5.4.3--.2-..',
 '7.0.7.0.9-7-4-5-','9.2.9.2.b-9-7-..','6-8-a-c.b-a-8-6-','5.5-4-2.0---..4.']],
 ['Snow Lanterns',118,65,'major','bell','35040341','0...4.7.0...4.7.','K.h.h.h.s..hK.h.',[
 '7---.9.6--..4-..','5--.7-4---..2-..','4.6.7---9--.7-6-','4-----..1-2-4-..',
 'a---.9.7--..6-..','5-4-2-..4---5-..','6--.8--.9-7-6-4-','2---1-..0---....']],
 ['Beacon at Midnight',142,59,'dorian','wave','05360234','0..7.4..0..2.4..','K.hh..h.S.h..Kh.',[
 '0--.2-4.6---4-..','5--.7-9.8---7-..','3-5-6--.7-.6.4..','2---..1.0---....',
 '7--.9-b.c---b-..','9-7.5-4.2---4-..','6--.8-a.9-7-6-4-','4----.2.0---..2.']],
 ['Orbital Drift',148,60,'minor','glass','05260354','0.7.4.7.0.7.9.7.','K.h.S.H.K.h.S.Hh',[
 '4.7.b.7.9-7-4-..','5.7.a.7.c-a-9-..','2.4.6.9.b-9-7-4-','6---8---a--.8-..',
 'b--.9-7.4.7.9.b.','a--.8-6.3.6.8.a.','9.7.5.4.2-4-5-..','4-6-8-6.7---....']],
 ['Meteor Dash',172,62,'major','spark','05143450','0.40.7400.407.4.','KKh.S.h.K.hKS.hh',[
 '7-4.7-4.9-7-6-4-','5-2.5-2.7-5-4-2-','1.2.4.6.8-6-4-2-','4-6-7-9.b---....',
 'a-9.7-6.5.7.9.a.','b-9.7-4.6.8.a.b.','9.7.5.4.2.4.5.6.','7---9-b.7---....']]
];
// Giant Clash. Each score has its own motif, rhythm and harmonic progression.
const arenaScores=[
 ['Surf Alarm',152,58,'dorian','wave','03560534','0.4.7--.6.4-2.0.','7---9.7.4-2-4-..','2.4.6.7.9--.7-6-','4-2.0---..2.4.6.'],
 ['Solar Sprint',164,62,'mix','spark','04503504','7.7.4.5.7-9-a-..','9-7-5-4-2.4.5-..','5-7.9-7.4-5.7-9.','b---9-7-5-4-2-..'],
 ['Docking Ring',148,60,'minor','glass','05436524','0.7.2.9.4.b.2.9.','4---5-7-9-7.4-..','2.9.4.b.5.c.4.b.','7-5-4-2.0---..4.'],
 ['Violet Echo',133,56,'minor','bell','06230536','9---a-9-7---4-..','5-4-2--.0---..4.','a---9-7-5---7-..','4-2-0---....7-5-'],
 ['Shunt Yard',170,57,'dorian','pulse','00350643','0.0.4-0.0.7.4.2.','0.0.5-0.0.8.7.5.','4.4.7-4.4.b.9.7.','5-5.4-4.2.4.0-..'],
 ['Stone Choir',128,63,'major','reed','03514045','0---4.5.7---9-..','a-9-7.5.4---2-..','4-5-7---9.7.4-..','5---2-4-0---....'],
 ['Deep Bell',156,55,'minor','pan','06530254','4.0.4.0.7---..6.','5.2.5.2.9---..7.','6.4.6.4.b-9-7-..','5.4.2-4.0---..2.']
];
arenaScores.forEach(([name,bpm,k,scale,voice,chords,...phrases],j)=>{
 const bass=['0..7.4..0.0.407.','0.0.407.0..4..7.','0..4.7..4.0.7.4.'][j%3];
 const drums=['K.h.S.hhK.hKS.h.','K..hS.K.K.h.S.hh','K.hhS.h.KK.hS.h.'][j%3];
 tunes.push([name,bpm,k,scale,voice,chords,bass,drums,[...phrases,phrases[2],phrases[0],phrases[1],phrases[3]]])
});
const modes={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],mix:[0,2,4,5,7,9,10],dorian:[0,2,3,5,7,9,10]};
function arrange(index,step,hit){
 const [,bpm,key,mode,lead,chords,bass,kit,lines]=tunes[index],bar=step>>4,i=step%16,b=bar%8,root=+chords[b],unit=15/bpm;
 const pitch=d=>key+modes[mode][(d+70)%7]+12*Math.floor(d/7);
 const lift=bar>=8&&bar<15;
 const line=lines[lift?[4,5,2,3,0,1,6,7][b]:b];
 if(/[0-9a-c]/.test(line[i])){
  let len=1;while(line[i+len]==='-')len++;
  const n=parseInt(line[i],16);
  hit(lead,pitch(n),unit*len*.92,.138);
  if(lift&&len>=2)hit('wave',pitch(n-2),unit*len*.85,.045);
  if(len>1)hit(lead,pitch(n),unit*len*.72,.03,unit*3)
 }
 if(bass[i]!=='.')hit('bass',pitch(root+Number(bass[i])-14),unit*(bass[i+1]==='.'?1.85:.9),.17);
 if(index===4||index===5||index===6||index===3){
  if(i%2===0||lift&&index===5)hit('pluck',pitch(root+[0,4,2,4,7,4,2,4][(i>>1)]-(i%2?0:7)),unit*1.6,.071)
 }else if((index===1?[2,6,10,14]:index===2?[0,3,6,10,12]:[0,6,10]).includes(i)){
  for(const d of [0,2,4])hit(index===2?'reed':'pluck',pitch(root+d-7),unit*(index===0?3.3:1.5),.054)
 }
 const drum=kit[i];
 if(drum!=='h'&&drum!=='.')hit(drum.toLowerCase(),0,.16,drum==='K'?.29:drum==='S'?.15:.11);
 if(!(i%2)||drum==='h'||drum==='H')hit('hat',0,drum==='H'?.14:.046,i%4?.037:.023);
 if(b===7&&i>=13)hit('s',0,.09,.047+(i-13)*.03);
 return unit
}
// Synthesize reusable one-shot samples. No downloads, third-party recordings or network requests.
function makeVoice(kind,note,duration,rate){
 const end=duration+.055,buf=new Float32Array(Math.ceil(end*rate));
 const f=440*Math.pow(2,(note-69)/12),tau=2*Math.PI;
 let seed=412,prev=0;
 for(let i=0;i<buf.length;i++){
  let t=i/rate,x=t*tau*f,a=Math.sin(x),v;
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  const noise=seed/2147483648-1,edge=noise-prev;prev=noise;
  switch(kind){
   case 'k':v=Math.sin(tau*(46*t+2.75*(1-Math.exp(-55*t))))*Math.exp(-19*t);break;
   case 's':v=(.67*noise+.33*Math.sin(t*1180))*Math.exp(-22*t);break;
   case 'hat':v=edge*.66*Math.exp(-4*t/duration);break;
   case 'bass':v=.78*a+.22*Math.sin(2*x);break;
   case 'pan':v=(.76*a+.24*Math.sin(2.014*x))*Math.exp(-4*t);break;
   case 'bell':v=(.7*a+.22*Math.sin(2.01*x)+.08*Math.sin(3.93*x))*Math.exp(-2.9*t);break;
   case 'pulse':v=.65*a+.21*Math.sin(3*x)+.14*Math.sin(5*x);break;
   case 'spark':v=.65*a+.23*Math.sin(x*2)+.12*Math.sin(x*4);break;
   case 'glass':v=Math.sin(x+.7*Math.sin(2*x)*Math.exp(-10*t))*Math.exp(-1.9*t);break;
   case 'wave':v=.57*a+.43*Math.sin(x*1.005);break;
   case 'pluck':v=(.75*a+.25*Math.sin(2*x))*Math.exp(-8*t);break;
   default:v=.76*a+.14*Math.sin(3*x)+.1*Math.sin(2.004*x)
  }
  buf[i]=v*Math.min(1,t*(note?155:720))*Math.min(1,(end-t)/.055)
 }
 return buf
}
let channel,part=-1,stepIndex=0,nextBeat=0,previewSong=-1,settingsFrom='',audioTimer,voiceBank=new Map();
function playNote(kind,note,duration,volume,delay=0){
 const key=kind+':'+note+':'+duration;
 let buf=voiceBank.get(key);
 if(!buf){
  const data=makeVoice(kind,note,duration,24000);
  buf=audio.createBuffer(1,data.length,24000);buf.copyToChannel(data,0);
  if(voiceBank.size>=170)voiceBank.delete(voiceBank.keys().next().value);
  voiceBank.set(key,buf)
 }
 const source=audio.createBufferSource(),gain=audio.createGain();gain.gain.value=volume;
 source.buffer=buf;source.connect(gain);gain.connect(channel);source.start(nextBeat+delay)
}
function theme(){
 if(document.hidden||!sound||!prefs.music)return -1;
 if(previewSong>=0)return previewSong;
 if(settingsFrom||phase==='paused')return -1;
 return ['race','result','quiz','reveal'].includes(phase)?(special?.kind==='giant'?7+special.giant:level+1):0
}
function pump(){
 if(!audio||audio.state!=='running')return;
 const now=audio.currentTime,id=theme();
 if(id!==part){
  if(channel){
   const last=channel;last.gain.cancelScheduledValues(now);last.gain.setTargetAtTime(0,now,.025);
   setTimeout(()=>last.disconnect(),200);channel=null
  }
  part=id;stepIndex=0;nextBeat=now+.028;
  if(id>=0){channel=audio.createGain();channel.gain.value=0;channel.connect(audio.destination)}
 }
 if(id<0)return;
 const quiet=previewSong<0&&(phase==='quiz'||phase==='reveal'||dialog.open);
 const volume=prefs.music*(quiet?.002:.005);
 if(channel.target!==volume){channel.target=volume;channel.gain.setTargetAtTime(volume,now,.045)}
 if(nextBeat<now-.05)nextBeat=now+.02;
 while(nextBeat<now+.135){nextBeat+=arrange(id,stepIndex,playNote);stepIndex=(stepIndex+1)%256}
}
function wakeMusic(){
 if(!sound||document.hidden)return;
 try{
  if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();soundIcon()}
  if(audio.state!=='running')audio.resume().then(pump).catch(()=>{});
  if(!audioTimer)audioTimer=setInterval(pump,32);
  pump()
 }catch{sound=false;soundIcon()}
}
function syncSpeaker(){
 sound=!prefs.muted&&!!(prefs.music||prefs.fx);
 storePrefs();soundIcon();wakeMusic();pump()
}
function toggleSound(){
 if(!prefs.music&&!prefs.fx){prefs.music=60;prefs.fx=55;prefs.muted=false}
 else prefs.muted=!prefs.muted;
 syncSpeaker();tone(750)
}
for(const e of ['pointerdown','keydown','click'])addEventListener(e,ev=>{
 if(!ev.isTrusted||ev.target.closest?.('#sound'))return;
 if(!audio||audio.state!=='running')wakeMusic()
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){pump();audio?.suspend().catch(()=>{})}else if(audio)wakeMusic()});

