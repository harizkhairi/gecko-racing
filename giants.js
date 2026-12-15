// Giant Clash. Character designs adapted from seven supplied references.
// Each arena uses one aligned 48-hour window. Only SOL and BONK carry their
// own paired pool volumes. No data, obstacles or physics depend on a fight.
const Giants=(()=>{
 const maps=[
  ['Reefbreak','Godzilla','Stormray',0,96,0,'reef','ray','23456d 386699 5e94b4 94caca ffd9a0 43658c 25456c 80ced3','163d55 24516a 357877 70b59d ff9562 ffd992','393662 524583 8164ae b893ca 64eae4 d1fbff'],
  ['Sunspire','Ultraman','Nightwing',1,72,1,'jackal','owl','753e68 b75764 ef7960 ffaa68 ffd896 c86d5b 88415b ffa35c','343557 67405a bc5450 f1a361 ffd16b fff2b5','342947 493564 594d91 9181c5 8ad3fa c4f6fa'],
  ['Orbit Nine','RX-78-2 Gundam','Pincer',0,24,2,'wing','claw','192349 263b71 4a63a3 7e90c4 b8c6da 4b5894 323967 8cb8df','203966 41639a 7396ba dae8e6 46e1ff b6faff','46274f 763760 b14b65 f18177 ffb458 fff4bb'],
  ['Mirror Rift','EVA-01','Prism',1,48,3,'orchid','eye','331e52 652774 ae3675 ed5769 ffa674 8a3773 462459 e08bab','252444 453765 745299 c6a6d2 96f9c4 e7ffe0','522450 8b2754 bc3958 f27663 ffa35b ffe3be'],
  ['Iron Junction','Optimus Prime','Railwyrm',1,12,1,'rig','train','263652 455677 816280 d4766b ffb974 865064 483653 ec9358','273449 465263 aa6140 e99a3a ffc654 fff6b4','2c244d 44335f 735092 b182c3 73dfd1 b6fff2'],
  ['Crown Valley','Colossal Titan','Rimehorn',0,60,0,'keep','ice','387c90 69abb4 a4d1c7 d7e2af fff1ba 659687 416d68 93bd80','293f46 475953 738066 b1b182 7bb945 d8f37b','324576 426599 619abc a6dbd5 8eefe2 f1ffe4'],
  ['Tempest Docks','Gipsy Danger','Inkwake',0,0,3,'diver','squid','162946 244360 336181 518ba2 8cbdbc 30597a 1a3a57 73a5ba','152e4b 254766 456b82 77949c ffb051 ffe398','2e2854 563c74 894a87 c4779a 7de9da bffff1']
 ];
 const ramp=s=>s.split(' ').map(x=>ink.push('#'+x)-1);
 const places=maps.map(([name,left,right,asset,offset,level,a,b,sky,p,q],id)=>({id,name,left,right,asset,offset,level,a,b,sky:ramp(sky),p:ramp(p),q:ramp(q)}));
 const smooth=v=>{v=cap(v,0,1);return v*v*(3-2*v)};
 function lens(x,y,r,p){
  ball(x,y,r+2,p[0]);ball(x,y,r+1,p[2]);ball(x,y,r,p[0]);ball(x,y,r-1,p[4]);box(x-1,y-r+2,2,r,p[5])
 }
 function facet(x,y,w,h,p){
  const [d,s,m,l]=p;
  stepped(x,y,w,h,d,3);stepped(x+2,y+2,w-4,h-4,m);
  box(x+3,y+2,w-6,2,l);box(x+2,y+4,2,h-8,l);
  poly(s,x+w-2,y+4,x+w-2,y+h-2,x+3,y+h-2,x+8,y+h-7,x+w-6,y+h-7)
 }
 // A tapered segment joins two animated joints without bitmap rotation.
 function bone(x,y,X,Y,r,R2,p){
  const v=Math.hypot(X-x,Y-y)||1,a=(y-Y)/v,b=(X-x)/v;
  function tube(n,u,l){
   const points=[];
   for(const [i,j,k,t] of [[x,y,r,u],[X,Y,R2,u],[X,Y,R2,l],[x,y,r,l]])points.push(R(i+a*k*t),R(j+b*k*t));
   poly(n,...points)
  }
  tube(p[0],-1,1);tube(p[1],-.8,.8);tube(p[2],-.78,.3);tube(p[3],-.72,-.52)
 }
 function curl(x,y,len,t,p,thick,high){
  const pts=[];
  for(let j=0;j<=18;j++){
   const f=j/18,a=f*3.8+t;
   pts.push([R(x-len*(f*.86+.16*f*sin(a))),R(y-high*sin(f*2.32)+f*12*cos(a))])
  }
  for(let j=0;j<pts.length;j++){
   const [u,v]=pts[j],r=R(thick*(1-j/20));
   ball(u,v,r+1,p[0]);ball(u,v,r,p[1]);ball(u,v-1,Math.max(1,r-2),p[2]);
   if(j%3===1)box(u-1,v+r-3,2,2,p[4])
  }
 }
 function feather(x,y,w,h,p){
  poly(p[0],x,y,x-w,y-h,x-w+5,y-h+17,x-9,y+8);
  poly(p[2],x-3,y,x-w+4,y-h+5,x-w+7,y-h+15,x-10,y+5);
  line(x-5,y,x-w+4,y-h+5,p[3],2);
  line(x-12,y+1,x-w+9,y-h+13,p[4])
 }
 function crown(id,p,t,hit){
  const [d,s,m,l,a,b]=p;
  if(id==='reef'){
   // Branching fan of staghorn coral above the jaw.
   for(let j=0;j<4;j++){
    const x=-12+j*5,y=-5-j%2*3;
    line(x,y,x-7,y-10,d,4);line(x,y,x-7,y-10,a,2);
    line(x-4,y-5,x+1,y-10,a,2);box(x-7,y-11,3,3,b)
   }
   poly(d,-14,-6,4,-10,11,-6,23,-5,21,4,13,6,20,8+hit,14,13+hit,-5,11,-16,4);
   poly(m,-12,-5,3,-8,11,-4,21,-3,20,2,1,4,-7,9,-14,2);
   poly(l,-7,-6,2,-8,14,-3,6,-3,0,-4,-8,-1);
   poly(l,0,6,18,8+hit,13,11+hit,-4,9);
   for(let i=5;i<21;i+=4)box(i,3,2,2,b);
   box(15,-2,3,2,d);line(-3,-2,6,0,d,3);box(2,0,5,2,b);box(-9,3,4,2,a)
  }else if(id==='jackal'){
   for(const x of [-9,0]){poly(d,x-8,-20,x+7,-4,x,2);poly(a,x-5,-15,x+4,-5,x,-3)}
   poly(d,-12,-8,6,-10,12,-3,20,1,13,8,2,12,-11,5);
   poly(l,-10,-7,4,-8,10,-2,17,1,12,5,3,3,-6,6);
   poly(s,-9,-4,3,-6,11,-1,1,4,-6,3);line(1,-3,7,-1,b,2);box(15,0,4,2,d);
   lens(-8,2,3,p)
  }else if(id==='owl'){
   poly(d,-17,-16,-3,-9,6,-10,17,-16,13,2,3,12,-12,6);
   poly(m,-13,-11,-4,-6,6,-8,14,-11,11,1,2,10,-11,4);
   lens(3,-1,6,p);box(3,-5,2,8,d);
   poly(a,9,2,16,2,11,8);line(-10,-9,2,-5,l,2)
  }else if(id==='orchid'){
   for(let i=0;i<3;i++)feather(3,-2,21-i*5,5+i*7,p);
   poly(d,-8,-6,10,-12,14,-2,11,14,5,16,-5,5);
   poly(l,-6,-4,8,-9,12,-2,9,12,4,7);
   poly(d,4,-2,13,-6,11,2,3,8);line(6,2,11,-3,a,2)
  }else if(id==='ice'){
   poly(d,-14,3,-7,-10,4,-8,16,0,12,10,-6,9);
   poly(m,-9,3,-6,-7,4,-6,13,0,11,7,-4,8);
   poly(l,-4,-5,-8,-20,4,-6,7,-15,12,-1);
   poly(b,7,-1,16,-12,12,2);box(0,-1,6,4,d);box(2,0,4,2,a);box(9,5,5,2,d)
  }else if(id==='keep'){
   facet(-11,-9,24,22,p);box(-9,-12,20,6,a);
   for(let i=-9;i<12;i+=8)box(i,-14,4,5,l);
   box(-4,-2,17,6,d);box(2,-1,8,3,b);box(1,7,10,2,s);
   box(-5,-20,2,9,d);poly(35,-4,-20,-15,-17,-4,-14)
  }else if(id==='diver'){
   ball(0,0,16,d);ball(0,0,14,m);oval(-4,-8,8,3,l);
   lens(6,0,10,p);box(1,-7,2,15,d);box(9,-7,2,15,d);box(-1,-1,15,2,d);
   box(-16,-2,6,9,s);box(-15,0,3,5,a)
  }else if(id==='rig'){
   facet(-15,-10,31,23,p);box(-10,-6,22,9,d);box(-8,-5,17,4,12);box(0,-6,2,9,d);
   box(2,5,10,5,s);for(let i=3;i<13;i+=3)box(i,5,1,4,l);
   box(-5,-14,8,4,a);box(-4,-14,4,2,b)
  }else{
   if(id==='wing'){feather(0,-1,24,16,p);feather(-1,3,27,11,p)}
   else{poly(d,-9,-5,-10,-21,5,-7);poly(l,-7,-7,-8,-16,1,-6)}
   facet(-10,-9,22,20,p);
   box(-1,-7,8,16,l);box(-5,-3,19,7,d);box(1,-2,11,3,a);
   box(8,-2,4,2,b);box(4,6,7,2,d);lens(-7,1,3,p)
  }
 }
 function floating(id,p,t,thrust,stun){
  const [d,s,m,l,a,b]=p;
  if(id==='eye'){
   for(let j=0;j<8;j++){
    const theta=t*.53+j*Math.PI/4,x=R(34*cos(theta)),y=R(36*sin(theta));
    const u=R(19*cos(theta)),v=R(19*sin(theta));
    poly(d,u,v,x-v*.36,y+u*.36,x*1.35,y*1.35,x+v*.36,y-u*.36);
    poly(m,u,v,x-v*.26,y+u*.26,x*1.28,y*1.28,x+v*.26,y-u*.26);
    poly(l,u,v,x,y,x*1.28,y*1.28,x+v*.26,y-u*.26);ball(x,y,2,a)
   }
   poly(d,-26,0,0,-30,26,0,0,30);poly(m,-22,0,0,-26,21,0,0,26);
   poly(l,-22,0,0,-26,0,0);poly(s,0,0,21,0,0,26);
   lens(0,0,14,p);oval(3,0,4,9,d);box(2,-6,2,5,b)
  }else if(id==='train'){
   let from=null;
   for(let j=7;j>=0;j--){
    const x=R(-j*10+8*sin(t*2+j*.85)),y=R(j*8+9*sin(t*2+j*.85));
    if(from)bone(x,y,...from,10,10,p);from=[x,y];
    facet(x-10,y-10,20,19,p);lens(x,y,4,p);box(x-6,y-13,12,3,s)
   }
   facet(-17,-15,36,30,p);facet(6,-9,21,24,p);
   box(-10,-11,23,9,d);box(-6,-9,15,4,a);box(2,-11,2,8,d);
   for(let i=10;i<24;i+=4)box(i,2,2,9,d);
   box(17,-6,8,4,b);poly(a,6,12,31,11,26,17,4,17)
  }else if(id==='ray'){
   for(let j=0;j<3;j++)curl(-15,7+j*4,62-j*10,t*3+j,p,4,-12-j*6);
   for(let j=0;j<3;j++)feather(5,1-j*4,56-j*11,19+j*10+R(8*sin(t*3+j*.5)),p);
   poly(d,-36,2,-15,-12,13,-9,29,4,15,15,-10,18);
   poly(m,-31,2,-14,-10,12,-7,26,4,11,12,-12,13);
   poly(l,-31,2,-14,-10,12,-7,2,-3);poly(a,-16,6,19,5,9,11,-3,10);
   lens(9,0,5,p);box(13,0,5,2,b)
  }else{
   for(let j=0;j<5;j++)curl(3,8,30+j*5,t*2+j*2,p,7,j%2?30:-26);
   poly(d,-24,-11,-12,-38,6,-29,20,-6,17,14,-14,20);
   poly(m,-21,-11,-11,-35,4,-27,17,-6,14,12,-13,18);
   poly(l,-15,-18,-11,-35,4,-27,11,-12);
   for(let j=0;j<3;j++)box(-10+j*4,-21+j*4,8,2,a);
   lens(6,0,9,p);box(5,-6,3,12,d);
   curl(5,14,21,t*3,p,7,-37)
  }
 }

 function actor(id,p,t,side,dist,strike,guard,hurt,wind,fly){
  const [d,s,m,l,a,b]=p,hover=['eye','ray','train','squid'].includes(id);
  const bob=R(sin(t*(hover?2.6:3.5)+side)*(hover?5:1.6));
  const fold=id==='rig'?smooth(1.72-2.2*Math.abs(mod(t,6.8/1.052)-5.72)):0;
  const slide=id==='train'?R(8*sin(4*t)*(1-strike-guard)):0;
  const x=R(-dist+strike*15+guard*5-hurt*11-wind*7+15*fold+slide);
  const y=R((hover?-55:-49)+bob+wind*4+hurt*4-fly+fold*28+(id==='ray'?9*sin(t*2.2)*(1-strike-guard):0));
  c.save();c.scale(side,1);
  const narrow=id==='orchid',beast=id==='reef',bulk=['keep','rig','diver','ice'].includes(id);
  if(hover){
   c.save();c.translate(x,y);floating(id,p,t,strike,hurt);c.restore()
  }else{
   
   const width=narrow?12:bulk?23:18;
   const hip=R((x-dist)/2),leg=R(y+25-fold*17);
   if(beast)curl(hip-6,leg+3,58,t*1.9,p,11,9);
   for(let j of [-1,1]){
    const step=R((j===1?strike:-hurt)*9+fold*6),foot=R(-dist+j*19+step),knee=R(hip+j*14+6);
    bone(hip,leg,knee,leg+11,11,8,p);bone(knee,leg+11,foot,6-fly,9,6,p);
    facet(knee-7,leg+4,14,12,p)
   }
   if(id==='wing'||id==='owl'){
    for(let j=0;j<4;j++)feather(x-7,y+j*3,55-j*6,42-12*j+R(7*sin(t*3)),p)
   }
   if(id==='jackal'){
    for(let j=0;j<10;j++){const k=j*.628+t*.42;line(x+23*cos(k),y-15+23*sin(k),x+30*cos(k),y-15+30*sin(k),a,2)}
   }
   if(id==='rig'||id==='diver'){
    for(let j=0;j<2;j++){
     const X=R(x-34+j*11-27*fold),Y=R(y-26-j*6+23*fold);
     facet(X,Y,11+R(20*fold),42-R(22*fold),p);box(X+3,Y+4,4,12,a)
    }
   }
   if(id==='reef'||id==='ice'||narrow){
    for(let j=0;j<4;j++){
     const u=x-6-j*3,v=y-11+j*10;
     poly(d,u,v,u-22,v-11,u-16,v+7,u,v+13);poly(j%2?l:a,u-3,v+2,u-18,v-7,u-12,v+6)
    }
   }
   if(id==='claw'){
    for(let i=0;i<2;i++){
     const sx=x-22-i*6,sy=y-30+R(4*sin(t*2+i));
     bone(x-8,y+8,sx,sy,8,4,p);lens(sx,sy,5,p);feather(sx,sy,14,12,p)
    }
   }
   bone(hip,leg,x,y,width*.6,width,p);
   poly(d,x-width-1,y-9,x+width-4,y-14,x+width+3,y,x+9,y+18,x-11,y+20,x-width-3,y+3);
   poly(m,x-width+2,y-7,x+width-6,y-12,x+width,y,x+8,y+15,x-10,y+16,x-width,y+2);
   poly(l,x-width+2,y-6,x+width-5,y-11,x+width-1,y-4,x+2,y+3);
   poly(s,x+2,y+7,x+width,y-2,x+9,y+15,x-4,y+16);
   lens(x+6,y+4,narrow?4:6,p);
   if(id==='keep'||id==='rig'){
    facet(x-27,y-15,21,29,p);
    for(let j=0;j<3;j++)box(x-24+j*6,y-19,4,9,id==='keep'?a:l)
   }
   if(id==='rig'){lens(x-17,y-1,8,p);lens(hip-9,leg,7,p)}
   c.save();c.translate(x+R(4+strike*7-hurt*6+fold*12),y-(id==='diver'?21:20)+R(9*fold));crown(id,p,t,R(5*wind+3*strike));c.restore();
   const fist=x+width+6+R(guard*9+strike*4),fy=y-7-R(11*guard+3*sin(t*5));
   bone(x+width-5,y+2,fist,fy,7,6,p);
   facet(fist-6,fy-6,13,14,p)
  }
  if(fold>.8){
   facet(x-49,-26,74,19,p);facet(x+7,-44,28,30,p);
   box(x+12,-39,20,12,d);box(x+14,-37,16,6,11);box(x+24,-37,3,6,62);
   box(x+28,-23,7,5,b);box(x+28,-14,11,5,l);
   for(const dx of [-38,-17,20]){ball(x+dx,-9,10,d);lens(x+dx,-9,5,p)}
   for(let i=0;i<3;i++)box(x-54-R(mod(t*76+i*8,29)),-16+5*i,14,2,l);
   c.restore();return
  }
  const ax=x+(hover?0:-10),ay=y+(hover?11:-1);
  const endX=R((x+(id==='eye'?24:21)-wind*25)*(1-strike-guard)-4*(strike+guard));
  const endY=R((y+7+sin(t*4)*4-10*wind)*(1-strike-guard)-54*(strike+guard));
  const ex=R((ax+endX)*.5-5-9*wind),ey=R((ay+endY)*.5+18-13*strike);
  if(!hover){
   const r=id==='orchid'?6:bulk?12:9;
   bone(ax,ay,ex,ey,r,r-2,p);lens(ax,ay,r,p);
   bone(ex,ey,endX,endY,r-1,r+1,p);ball(ex,ey,r-2,s);
   if(id==='claw'||id==='reef'||id==='ice'){
    for(let j of [-1,1]){
     poly(d,endX-8,endY,endX-3,endY+13*j,endX+12,endY+11*j,endX+3,endY+4*j);
     poly(a,endX-5,endY,endX-2,endY+10*j,endX+8,endY+10*j,endX+2,endY+6*j)
    }
   }
   facet(endX-r,endY-r,r*2+1,r*2,p);box(endX+1,endY-r+3,3,r*2-6,a);
   if(id==='rig')for(let i=0;i<3;i++)box(endX-8+i*4,endY-7,2,10,d)
  }else if(id==='squid'||id==='train'){
   bone(ax,ay,ex,ey,8,6,p);bone(ex,ey,endX,endY,6,8,p);
   if(id==='squid')curl(endX,endY,6,t*4,p,7,17);else lens(endX,endY,8,p)
  }else if(strike+guard>.05||wind>.1){
   const u=x+(id==='eye'?13:18),v=y;
   const beam=cap(strike+guard,0,1);
   const X=R(u+(-2-u)*beam),Y=R(v+(-54-v)*beam);
   line(u,v-4,X,Y-4,p[2],8);line(u,v-2,X,Y-2,a,4);line(u,v,X,Y,b,1);
   ball(u,v,R(3+5*wind),a);gleam(u,v,b,4)
  }
  c.restore()
 }
 // Each arena changes the silhouette and timing of the counterattack.
 function flourish(map,t,u,swap,fore){
  const k=map.id,p=swap?map.q:map.p,f=cap(u/1.42,0,1);
  const decay=sin(f*Math.PI),charge=cap(1-Math.abs(u+.36)*2.5,0,1);
  if(fore){
   if(k===5&&decay>.01){
    for(let i=0;i<14;i++){
     const j=i%7,x=i<7?-12-j*12:12+j*12;
     const h=R((26+rand(i)*32)*sin(Math.PI*cap((f-j*.045)*1.36,0,1)));
     if(h<3)continue;
     poly(map.q[1],x-9,0,x-7,-h*.65,x+5,-h,x+8,-h*.42,x+7,0);
     poly(map.q[2],x-6,0,x-6,-h*.6,x+5,-h,x+1,-h*.34,x+4,0);
     poly(map.q[3],x-6,-h*.59,x+5,-h,x+3,-h*.55,x-1,-h*.48)
    }
   }
   if((k===0||k===6)&&f>0&&f<1){
    for(const dir of [-1,1])for(let i=0;i<19;i++){
     const v=i/19,h=R((k===6?35:25)*decay*sin(Math.PI*v));
     const x=dir*R(14+f*70+v*38);
     box(x,-h,3,h,map.sky[5]);box(x,-h,3,h*.45,map.sky[7]);
     box(x,-h-1,3,2,63);
     box(x,-h-R(16*rand(i)*decay),2,2,63)
    }
   }
   if(k===3&&decay>.02){
    for(let i=0;i<14;i++){
     const theta=i*Math.PI/7+t*1.7;
     const x=R(cos(theta)*(24+74*f)),y=-54+R(sin(theta)*(14+48*f)),r=R(4*decay);
     poly(i%2?map.q[5]:map.p[4],x-r,y,x,y-r*2,x+r,y,x,y+r*2)
    }
   }
   if(k===1&&charge>.01){
    const x=swap?55:-55;
    for(let i=0;i<17;i++){
     const theta=t*3+i*.37,r=36-11*charge;
     line(x+r*cos(theta),-62+r*sin(theta),x+(r+8*charge)*cos(theta),-62+(r+8*charge)*sin(theta),p[5],2)
    }
   }
   return
  }
  if(k===6&&u<.25&&u>-.32){
   const dir=swap?-1:1;
   let X=dir*93,Y=-146;
   for(let j=1;j<=9;j++){
    const x=dir*R(93*(1-j/9)+(j===9?0:17*rand(j+F(t*3))-8)),y=-146+j*10;
    line(X,Y,x,y,12,3);line(X+1,Y,x+1,y,63);X=x;Y=y
   }
  }
  if(k===2){
   for(let i=0;i<7;i++){
    const x=R(145-mod(i*43+t*44,290)),y=R(-101+mod(i*11+t*6,60));
    line(x,y,x+10,y-1,12);line(x+4,y-1,x+20,y-3,10);px(x,y,7)
   }
   if(charge>.01||decay>.01){
    for(let j=0;j<4;j++){
     const dir=swap?-1:1,x=-dir*(52+j*3),y=-64+j*8;
     line(x,y,x-dir*R(44*(charge+decay)),y+3,p[4],3);
     line(x,y+1,x-dir*R(33*(charge+decay)),y+4,p[5])
    }
   }
  }
 }


 // The fighters are drawn on an integer grid shared by the selector, shop and race.
 const [K,D,M,S,L,W,rd,r,h,o,y,b,blue,sky,lit,ice,deep,v,purple,lilac,green,lime,meat,skin,cream,glow]=ramp('10132b 212a48 405274 758eb0 bcd7e5 f7feff 8d1e3f e63440 ff7656 e27b29 ffd34a 182e78 2459c2 4ca9fe 43e8ff e1ffff 261943 532b86 9158d5 cfa4ff 58bf57 bcff54 541c38 ed916b ffdab4 fffcb8');
 const [pearl,steelGrey,orange,orchid,rose,cranberry,dusk,graphite,slate,stone,mist,ash,bronze,bronze2]=ramp('e0eff6 90afc1 ffa333 693ca6 fc594d b62d39 293452 23273e 3c435b 535f78 8b9db4 c8dce0 854126 af552b');
 const steel=[K,S,L,W],scarlet=[K,rd,r,h],cobalt=[K,b,blue,sky],iron=[K,D,M,S],muscle=[meat,rd,cranberry,rose],eva=[deep,v,purple,lilac],scaleSkin=[K,graphite,slate,stone];
 function at(x,y,draw){c.save();c.translate(R(x),R(y));draw();c.restore()}
 const swatch={k:K,d:D,m:M,s:S,l:L,w:W,p:pearl,a:rd,r,h,o,y,b,c:blue,u:sky,t:lit,i:ice,z:deep,v,q:purple,f:lilac,g:green,j:lime,n:meat,e:skin,x:cream,G:glow,B:cranberry,H:rose,A:stone,F:mist,J:graphite,Z:slate};
 // Store the helmet pixels in short horizontal runs, so the eyes never shimmer.
 function stampArt(left,top,rows){
  const runs=[];
  rows.forEach((row,index)=>{
   for(let i=0,j;i<row.length;i=j){
    for(j=i+1;row[j]===row[i];j++);
    if(row[i]!=='.')runs.push([left+i,top+index,j-i,swatch[row[i]]])
   }
  });
  return ()=>{for(const [x,y,n,color] of runs)box(x,y,n,1,color)}
 }
 const faces=[null,
 stampArt(-10,-13,[
 '............kk',
 '............kwk',
 '.........kkklwk',
 '.......kkplllwk',
 '......kspppplwpk',
 '.....ksppwwplwppk',
 '....kmllwwwplwpppk',
 '....kmllpppplwppplk',
 '...kmsllpppplwplllk',
 '..kkmsssslpplwlsssk',
 '..klmmGGGmlllwmmGGk',
 '..klmmwiiGmmmmlGiwk',
 '..kmsmGwwiGmmmGwwGk',
 '..ksmmlGGGmlplmGGmk',
 '...kdmllmmlppplmmsk',
 '....kmlllpwwwwplsmk',
 '.....kmlssssssssmk',
 '......kmlkddddksmk',
 '.......kslsppslmk',
 '........kslwwlmk',
 '.........kkkkkk']),
 stampArt(-11,-11,[
 '..........kkkkkk',
 '........kkplwwllk',
 '......kkwwplkrrlk',
 '.....klpwwplkhrlk',
 '....klpwwwplwwpllk',
 '...kllpwwwwpwwppplk',
 '..kssllppppprrrpllk',
 '..kskslllpprhrrrllk',
 '.kkdksskkklrrrraakk',
 '.klmkslwwpkkaaaakkpk',
 '.kwlkkslllkyyykkkyk',
 '.kwskdslpllkyyykkyk',
 '.klmkkkslpplkkppplk',
 '.ksmsmkslllppppppwpk',
 '.ksmmlkklslpwkwwklk',
 '..kkkskklsspwkwwklk',
 '.....kkklssllrrrrk',
 '........kkllarhrak',
 '..........kkkrrak',
 '.............kkk']),
 stampArt(-12,-10,[
 '.........zzzzzzz',
 '.......zzffffqqqzz',
 '......zqfffqqqqqqvz',
 '.....zqqqqqqqqvvvqqzz',
 '....zvvvqqqqvvzzvqqfqz',
 '...zqqqvvvvzzzzzzzqqqqz',
 '..zqfqqzzzzzzzzjyzzzzz',
 '..zvvvzzzzzzzyyzzvvqz',
 '.zzzzzzvvvvzzzzqqqqqqz',
 'zffqvvvqqqqqvqqfffqqqqz',
 'zqqqvvqqqqqvvffllffvzz',
 '.zzvvvzzzzzvfflllllz',
 '...zzzvvvvzzffssslz',
 '......zzzzzzvvvllsz',
 '...........zqvvfsz',
 '............zqvvsz',
 '.............zqvz',
 '..............zz']),
 stampArt(-11,-12,[
 '...kk...............k',
 '...kck.....kkk.....kk',
 '...kck....kssmk....kuk',
 '...kck..kkklsmkkk..kck',
 '...kckkkucklsmkcckkkck',
 '...kbcucuckssmkccuckbk',
 '...kbcuccckmmmkcccckbk',
 '..kkbccbbcckkkcccccbkk',
 '.kcbkcbkkbbccccbbbkkbk',
 '.kcbkbccckkkkkkkkkkcbk',
 '.kcbkkbcktttkkkttkkbbk',
 '.kcbkbkbkditmkmitdkbkk',
 '.kbbkbkkmlslpwlslskbk',
 '..kkkbkkslllpwlplskbk',
 '....kckkmlllssllsmkk',
 '....kckkmlsddddslmk',
 '.....kkkdmllwwllsk',
 '........kkmllplsmk',
 '..........kkkkkkk']),
 stampArt(-9,-11,[
 '.......nnnnnn',
 '.....nnxxxxxxnn',
 '....nexxxxwwxxen',
 '...nexxxxwwxxxxen',
 '..nBexxxxxxxxxxxen',
 '..nBexxexxxxxexxen',
 '..nBexxeeexxeeexen',
 '..nBneennnexenneen',
 '.neBnnkkkknekknnnn',
 '.nBBnnnkwknknkwnan',
 '.nBBaannnnnxennnn',
 '..naBBBBexxnnxxen',
 '...nrBBaenxxnnxen',
 '...nBraaannxxxxxn',
 '....naaanxnxnxnxn',
 '....nenannnnnnnnn',
 '.....nxanxnxnxnxn',
 '......nexennnnnen',
 '.......nnexxxxen',
 '.........nnnnnn']),
 stampArt(-10,-10,[
 '........kkkkkk',
 '......kkssllsskk',
 '.....kmlslllsssmk',
 '....kmlsslwlsmmmkk',
 '...kmmsssllsmmmmsmk',
 '...kmrmsmmmmmmmmmmk',
 '..kmmrdmmssmmmslddk',
 '..ksmdmkkkkkkkkkkmk',
 '..kmmdkkoyykkkkoyyk',
 '..kmmkdkoyGGyyyGGyk',
 '...kddkkkooyGGGyyok',
 '...ksmdmmkkooyyokmk',
 '....kdmlmdkkookkmdk',
 '.....kdmsmmkkkkmmrk',
 '......kdmmsllmmmrk',
 '.......kkdmslssdk',
 '.........kkkkkkk'])
 ];
 function face(n){
  faces[n]();
  if(n===2){
   poly(K,3,-3,-13,-14,-12,-10,2,0,7,0,18,-15,17,-15,6,-4);
   poly(W,3,-3,-12,-13,-10,-10,3,-1,6,-1,17,-14,6,-4);
   poly(rd,1,-3,2,-7,5,-7,7,-3,4,0);
   poly(r,2,-4,3,-7,5,-6,6,-3,4,-1);box(3,-6,2,2,h)
  }else if(n===3){
   poly(deep,2,-7,18,-23,20,-23,8,-5,6,-3);
   poly(purple,4,-7,18,-21,7,-5);line(9,-13,11,-11,lime)
  }
 }


 function coreGem(x,y,rad,base,top){
  ball(x,y,rad+2,K);ball(x,y,rad+1,S);ball(x,y,rad,base);ball(x,y-1,rad-1,top);px(x-1,y-2,W)
 }
 function chest(n,t){
  if(n===1){
   // Silver suit with a single uninterrupted red arc under the timer.
   poly(K,-17,-2,-5,-7,7,-6,16,-2,17,6,11,18,12,30,1,35,-12,30,-11,18,-17,7);
   poly(r,-16,-1,-6,-6,7,-5,15,-2,16,6,10,18,11,29,2,34,-11,29,-10,18);
   poly(rd,-15,5,-6,12,-6,24,0,34,-11,29,-10,17);
   poly(L,-14,6,4,12,14,6,10,16,10,21,4,24,-10,20,-10,15);
   poly(pearl,-6,13,5,16,13,9,10,19,5,22,1,21);
   poly(S,-13,8,-9,13,-3,20,-10,19);
   poly(r,-15,-1,-9,-4,4,1,12,-4,16,0,14,8,6,14,4,17,2,14,-9,11,-14,7);
   poly(L,-10,-4,-6,-6,3,-1,3,9,1,11,-3,9,-5,1);
   poly(W,-8,-4,-6,-5,2,0,2,8,0,8,-2,2);
   poly(pearl,6,-1,11,-4,14,-3,12,1,11,8,8,10,6,8);
   poly(rd,-4,-7,-3,-11,8,-9,9,-5,5,0,3,0);
   coreGem(4,5,3,blue,lit);box(3,3,2,2,ice)
  }else if(n===2){
   poly(K,-13,7,13,9,11,25,-12,25);
   box(-10,11,20,11,r);box(-10,13,6,8,rd);
   poly(K,-17,-4,-9,-8,12,-7,18,-2,16,11,6,17,-2,15,-16,11);
   poly(b,-16,-3,-8,-7,11,-6,17,-2,15,10,5,16,-14,10);
   poly(blue,-13,-3,-9,-6,10,-6,16,0,14,7,4,12,-11,7);
   poly(sky,-12,-4,-8,-6,3,-6,-1,-3);
   poly(K,-4,-7,12,-7,10,0,-2,1);
   poly(orange,-3,-6,11,-6,9,-1,-2,0);box(-1,-6,11,2,y);
   for(const u of [-10,8]){
    poly(K,u,3,u+6,3,u+7,10,u,10);
    box(u+1,4,5,5,o);box(u+1,4,5,1,y);box(u+1,6,5,1,bronze);box(u+2,8,4,1,bronze)
   }
   poly(K,-4,6,7,6,6,22,-3,22);
   poly(b,-3,7,6,7,5,21,-2,21);box(-2,7,7,3,blue);box(-2,7,7,1,sky);
   poly(K,-13,20,12,20,17,31,6,35,-15,32);
   poly(S,-12,21,11,21,15,30,5,34,-14,31);
   for(const u of [-10,6]){
    poly(W,u,21,u+6,21,u+8,31,u-2,31);
    box(u,22,6,6,bronze);box(u,22,5,5,orange);box(u,22,5,2,y);box(u,22,2,1,glow)
   }
   poly(K,-3,22,5,22,5,32,1,34,-3,31);
   box(-2,22,7,9,L);box(-1,23,5,4,r);box(0,24,3,2,y)
  }else if(n===3){
   poly(deep,-15,-3,15,-4,12,8,6,21,10,31,1,35,-12,29,-7,18);
   for(let i=0;i<3;i++){
    const u=8+5*i;
    poly(v,-9,u,4,u+5,10,u-1,7,u+5,3,u+8,-7,u+3);
    poly(purple,-8,u,3,u+5,9,u-1,4,u+7,-6,u+3);
    line(-5,u+1,2,u+4,lilac)
   }
   poly(deep,-16,-4,-6,-8,14,-6,17,1,13,9,3,14,-13,7);
   poly(purple,-15,-3,-7,-7,12,-5,16,0,11,8,3,11,-13,6);
   poly(orange,-7,-7,4,-10,13,-5,4,1);poly(o,-6,-6,3,-8,4,1);
   line(4,-8,5,0,deep);
   poly(lilac,-11,-1,-6,-3,3,3,12,-2,15,0,4,6);
   poly(v,-12,0,-3,5,2,10,-11,6);poly(v,6,6,14,1,12,6,6,9);
   box(-3,4,2,1,deep);box(5,4,2,1,W);
   poly(deep,-9,20,3,27,8,21,13,28,4,36,-4,34,-13,29);
   poly(purple,-9,21,3,28,8,22,11,27,3,33,-11,28);
   line(-8,22,2,28,lilac);line(2,28,6,24,v)
  }else if(n===4){
   poly(K,-14,7,15,9,10,25,16,31,4,36,-15,31,-11,23);
   poly(M,-11,12,13,13,9,25,1,32,-9,24);
   for(let j=0;j<3;j++){
    const u=14+j*3;line(-10,u,3,u+3,S,2);line(4,u+3,11,u,L);line(-9,u+1,3,u+4,D)
   }
   poly(K,-15,23,2,27,14,23,16,30,3,35,-15,30);
   poly(S,-13,25,1,28,-1,32,-14,29);poly(L,6,28,13,25,15,29,6,32);
   box(-2,25,8,9,D);box(0,25,5,3,y);box(-1,29,6,4,S);
   poly(K,-19,-4,-14,-8,15,-8,19,-5,18,10,9,16,-10,15,-19,10);
   poly(rd,-18,-3,-13,-7,14,-7,18,-4,17,10,9,14,-9,14,-18,9);
   poly(r,-16,-4,-13,-7,14,-7,17,-4,16,9,8,12,-13,10);
   poly(h,-15,-5,-11,-7,15,-7,17,-5,7,-5,4,-3,-4,-5);
   poly(K,-15,-2,15,-2,16,6,3,8,-15,6);
   poly(b,-14,-1,14,-1,15,5,2,7,-14,5);
   poly(blue,-13,0,13,0,14,2,0,3,-13,2);box(-11,0,7,1,sky);box(8,0,4,1,sky);
   poly(rd,-4,-4,9,-4,6,0,0,0);line(-13,5,12,5,sky);
   box(-2,3,9,3,lit);box(1,2,4,5,W);box(-5,10,16,4,K);box(-3,10,12,2,cream);box(-3,12,12,1,S)
  }else if(n===5){
   poly(meat,-21,-1,-5,-9,8,-8,21,-1,17,10,12,23,14,32,1,38,-15,33,-13,23,-17,11);
   poly(rd,-19,0,-4,-8,9,-7,19,-1,16,10,11,24,13,31,1,36,-14,32,-12,23,-16,10);
   poly(cream,-17,-2,-3,-6,1,-12,5,-9,7,-5,16,-3,5,-3,4,9,2,10,1,-3);
   poly(skin,-10,8,2,9,11,7,5,13,4,26,0,27,0,13);
   for(const side of [-1,1]){
    at(2,0,()=>{
     c.scale(side,1);
     poly(cranberry,1,-2,13,-3,16,1,14,7,6,10,1,8);
     poly(r,2,-2,12,-3,15,1,12,5,2,6);
     line(3,-2,11,-3,h);line(5,9,12,8,cream);
     for(let j=0;j<4;j++){
      const u=10+j*4;
      poly(skin,0,u,5,u-1,6,u+2,5,u+4,0,u+4);
      poly(meat,1,u,5,u,5,u+3,1,u+3);box(1,u,4,2,cranberry);
      box(2,u,3,1,r);
      poly(cranberry,6,u+1,12-j,u-1,10-j,u+3,6,u+4);line(6,u+3,10-j,u+1,meat)
     }
     line(1,34,10,25,skin);line(0,34,0,26,skin)
    })
   }
  }else{
   poly(K,-16,10,16,9,10,25,15,25,4,37,-12,30,-10,24);
   poly(D,-12,13,12,12,8,26,4,31,-10,26);
   for(const j of [-1,1]){
    at(2,0,()=>{c.scale(j,1);poly(M,2,16,9,14,6,26,2,29);line(3,18,3,25,S);
     poly(S,1,31,11,24,12,26,1,35);line(1,32,8,27,L)})
   }
   box(1,19,2,4,r);
   poly(K,-21,-2,-9,-7,14,-6,21,-2,19,9,10,15,-7,16,-19,9);
   poly(D,-20,-1,-9,-6,13,-5,20,-1,18,8,9,14,-7,15,-18,8);
   poly(M,-19,0,-10,-5,13,-5,19,0,16,7,8,11,-11,10);
   poly(S,-16,0,-8,-4,6,-4,12,-3,4,1);line(-15,1,3,3,L);box(11,-3,4,1,L);
   line(7,2,18,0,S);line(-17,5,-4,8,D);line(11,6,17,4,D);
   box(-10,-2,4,1,W);box(12,-2,3,1,r);
   ball(3,10,9,K);ball(3,10,8,S);ball(3,10,7,D);ball(3,10,6,bronze);
   for(let i=0;i<9;i++){
    let a=i*.698+t*1.9;line(3+3*cos(a),10+3*sin(a),3+5*cos(a+.5),10+5*sin(a+.5),orange)
   }
   ball(3,10,3,o);ball(3,10,2,y);ball(3,10,1,glow)
  }
 }


 function capArm(n,j,t){
  if(n===1){
   oval(0,0,6,6,K);oval(0,0,5,5,L);
   poly(pearl,-5,0,-2,-5,2,-5,5,0,1,3);box(-2,-5,4,2,W);
   poly(r,-5,1,0,4,5,1,4,5,-3,5)
  }else if(n===2){
   poly(K,-10,-9,6,-6,8,6,-5,10,-10,7);
   poly(S,-9,-8,5,-5,8,5,-5,9,-9,6);
   poly(L,-9,-7,5,-5,6,5,-4,7,-8,5);
   poly(W,-8,-7,4,-5,5,-2,-9,-3);line(-5,-3,-5,4,S);
   line(-4,4,5,3,W);box(3,-1,1,4,S);box(-9,-4,2,5,pearl)
  }else if(n===3){
   if(j>0){c.translate(2,0);c.scale(-1,1)}
   const high=R(sin(t*2+j))-25;
   poly(deep,-11,high,-3,high+2,7,-1,4,7,-5,10,-9,0);
   poly(v,-10,high+2,-4,high+4,3,-4,-7,-1);
   poly(green,-10,high+1,-5,high+3,-8,high+11);
   line(-10,high+1,-7,high+2,lime);
   poly(deep,-9,-4,4,-7,8,1,5,6,-5,11,-9,8);
   poly(purple,-8,-3,3,-6,6,1,4,5,-4,9);
   poly(green,-8,-4,-2,-4,1,5,-4,9,-7,6);
   line(-7,-3,-5,5,lime,2);line(-6,-2,-5,3,W);line(-2,-4,3,-5,lilac)
  }else if(n===4){
   const u=j<0?-11:6;
   box(u,-16,4,26,K);box(u+1,-15,2,23,M);box(u+1,-15,1,23,L);box(u,-9,4,2,D);
   poly(K,-8,-6,-4,-9,5,-7,8,-4,7,9,-5,13,-9,8);
   poly(rd,-7,-6,-4,-8,5,-6,7,-4,6,8,-5,12,-8,7);
   poly(r,-5,-7,4,-6,6,-4,6,7,-4,9,-5,6);
   line(-5,-7,4,-6,h);box(-5,-6,3,1,skin);line(-6,-6,-6,5,h);
   poly(rd,-4,3,5,-1,5,1,-4,6);line(-3,7,5,3,h)
  }else if(n===5){
   oval(0,0,7,7,meat);oval(0,0,6,6,rd);
   poly(cranberry,-5,2,-4,-4,0,-6,5,-4,1,2,-4,5);
   line(-5,-1,-1,-5,h);line(-4,4,2,-5,r)
  }else{
   poly(K,-11,-6,4,-8,10,2,7,10,-8,7,-11,3);
   poly(D,-10,-5,3,-7,9,2,6,9,-7,6);
   poly(M,-9,-5,3,-6,6,0,5,6,-6,5);
   poly(S,-9,-5,2,-6,4,-3,-8,-2);
   line(-8,-5,2,-6,L);line(-7,-2,-4,5,S);line(4,-5,7,1,r);
   box(-2,2,4,1,L);box(0,0,1,4,L)
  }
 }
 function limb3(x,y,u,v,a,b,p){
  bone(x,y,u,v,a,b,p);
  ball(u,v,b,p[0]);ball(u,v,b-1,p[2]);line(u-b+2,v-1,u-1,v-b+2,p[3])
 }
 function palm(n,j,open){
  if(n===1&&j>0){
   poly(K,-4,2,-4,-4,-2,-6,1,-4,5,-9,8,-9,7,-4,4,4,-1,5);
   poly(L,-3,1,-3,-4,0,-2,5,-8,7,-8,5,-3,3,3,0,4);
   line(1,-3,5,-7,W);line(-3,-3,-1,0,W);return
  }
  if(n===5&&open){
   poly(meat,-5,-3,1,-6,6,-2,5,5,1,7,-5,3);
   poly(cranberry,-4,-3,1,-5,5,-2,4,3,0,5,-3,2);
   line(-3,-3,1,-5,r);line(-2,2,3,2,rd);
   for(let j=0;j<3;j++)box(-1+2*j,3,1,4,rd);return
  }
  if(n===3&&j<0){
   poly(deep,-4,-3,-1,-6,6,-3,9,1,7,2,4,0,1,6,-4,4);
   poly(purple,-3,-2,0,-5,6,-2,7,0,3,-1,0,4,-3,3);
   for(let j=0;j<3;j++)line(-3+2*j,2,-5+2*j,7,v,2);
   line(-2,-2,1,-3,lilac);return
  }
  if(open){
   const a=n===1?L:n===3?purple:cranberry,b=n===1?W:n===3?lilac:skin;
   poly(K,-4,-3,1,-6,5,-5,7,1,5,6,-2,4);
   poly(a,-3,-2,1,-5,4,-4,5,1,3,4,-2,3);
   for(let u=0;u<3;u++){
    const x=u*3+1;
    line(x,-3,x+1,-8+u,K,2);line(x,-3,x+1,-7+u,a)
   }
   line(-3,-2,0,-4,b);line(-3,-1,-4,-5,a,2);return
  }
  const p=[null,steel,iron,eva,cobalt,muscle,iron][n];
  poly(p[0],-5,-3,-1,-6,5,-5,7,-1,6,4,2,6,-4,4);
  poly(p[1],-4,-3,-1,-5,4,-4,6,-1,5,3,2,5,-3,3);
  poly(p[2],-4,-3,0,-5,4,-4,3,2,-3,3);
  line(-2,-4,2,-4,p[3]);box(-4,0,3,2,p[2]);box(-3,-2,4,2,p[3]);
  for(let i=0;i<3;i++)box(3,-3+2*i,3,1,p[2])
 }
 function hero(n,t,dist,strike,guard,hurt,wind,fly,still){
  // Each fighter has a distinct shoulder line, centre of gravity and guard.
  const breadth=[0,15,19,15,23,18,22][n],lean=[0,2,0,6,0,3,0][n];
  const phase=t*[0,2.8,2.5,3.8,2.3,1.8,1.9][n],sway=still?0:R(1.2*sin(phase));
  const lift=R(fly*.55),move=R(13*strike+12*guard-8*hurt-6*wind);
  const x=-dist+move+lean,Y=[0,-73,-72,-70,-71,-73,-70][n]+sway+R(5*hurt+4*wind)-lift;
  const hip=-dist+R(move*.35),hy=Y+30+R(lift*.6);
  const body=[null,steel,steel,eva,iron,muscle,iron][n],stance=[0,16,16,23,18,13,18][n];
  for(const j of [1,-1]){
   const X=hip+j*(n===5?7:6),U=hip+j*(stance-4)+3+R(4*strike),V=-23+R((hy+40)*.34)+j*2;
   const fx=-dist+j*(stance+3);
   const width=[0,6,7,6,8,9,8][n];
   limb3(X,hy-4,U,V,width+1,width-1,n===1?scarlet:body);
   bone(U,V,fx,0,width,width-2,n===4?cobalt:body);
   if(n===1){oval(U,V-2,5,6,L);line(U-2,V-6,U-4,V,r,2);line(U-4,V,U-4,V+4,W)}
   if(n===2){poly(K,U-5,V-3,U+5,V-4,U+6,V+4,U-5,V+5);box(U-4,V-2,9,6,L);box(U-4,V-2,9,2,W);box(U+2,V,2,3,S)}
   if(n===3){line(X-2,hy+2,U-3,V-4,lilac);poly(deep,U-5,V-2,U+5,V-6,U+3,V+5,U-4,V+2);poly(orange,U,V-3,U+4,V-5,U+2,V);line(U-3,V+3,U-2,V+10,lime,2)}
   if(n===4){line(X-4,hy+2,U-4,V-4,L,2);box(U-7,V-5,15,11,K);box(U-6,V-4,13,9,blue);box(U-5,V-3,10,2,sky);box(U-3,V+1,9,3,b);box(U-2,V+1,7,1,blue);box(U-6,V+5,4,2,S)}
   if(n===5){line(X-4,hy+2,U-4,V-6,r,2);line(X+1,hy+2,U+3,V-5,rd);oval(U,V,5,4,skin);line(U-3,V,U+1,V+3,cream,2)}
   if(n===6){line(X+2,hy+4,U+3,V-4,o,2);ball(U,V,7,K);ball(U,V,5,M);box(U-4,V-3,7,2,S);ball(U+3,V,3,D);px(U+3,V,y)}
  }
  if(n===2)for(const j of [-1,1]){
   const X=x+j*14;
   line(X,Y,X+j*4,Y-17,K,4);line(X+1,Y,X+1+j*4,Y-16,L,2);box(X+j*4+1,Y-16,2,3,W)
  }
  if(n===6)at(x,Y,()=>{
   poly(K,-25,-12,-8,-10,-9,-16,9,-17,9,-10,25,-13,16,-3,-16,-3);
   poly(M,-23,-11,-8,-8,-7,-15,8,-16,7,-7,23,-12,14,-4,-14,-5);
   line(-7,-15,7,-16,S);line(-22,-11,-11,-9,L)
  });
  function arm(j){
   const far=j===1,a=far?strike:guard;
   const ax=x+j*breadth+(far&&n===3?4:0)+R(far?-3*strike:9*guard),ay=Y+(far?-1:2)+(n===3?2:0);
   const restX=(far?[0,32,35,32,41,32,39]:[0,-2,-17,-27,-14,-21,-6])[n];
   const restY=(far?[0,0,7,7,6,16,9]:[0,20,31,33,29,36,25])[n];
   let u=x+restX+R((far?3:-9)*wind),v=Y+restY+(still?0:R(2*sin(phase+j)))-R((n===5?30:10)*wind);
   u+=R((-3-u)*a);v+=R((-54-v)*a);
   if(n===1&&strike>.05){
    u+=R((x+(far?19:25)-u)*strike);v+=R((Y+(far?-7:10)-v)*strike)
   }
   if(n===3&&!far){u-=R(5*strike);v+=R(4*strike)}
   const dx=u-ax,dy=v-ay,span=Math.hypot(dx,dy)||1;
   const l=n===3?20:n===5?19:n===1?17:n===4?19:18;
   const bend=Math.sqrt(Math.max(0,l*l-span*span/4));
   const ex=R((ax+u)/2-dy/span*bend*(far&&dy>0?1-2*smooth(dy/12):1)),ey=R((ay+v)/2+(far?Math.max(.46,dx/span):dx/span)*bend);
   const width=[0,5,6,4,6,6,7][n],p=n===3?[deep,D,v,purple]:body;
   limb3(ax,ay,ex,ey,width+1,width-1,p);
   if(n===1||n===3)bone(R(ax*.58+ex*.42),R(ay*.58+ey*.42),ex,ey,width,width-1,n===1?scarlet:[deep,v,green,lime]);
   const mech=[2,4,6].includes(n);
   bone(ex,ey,u,v,width+(mech?2:1),width-1,p);
   if(mech){
    ball(ex,ey,4,K);ball(ex,ey,3,D);box(ex-1,ey-2,3,2,S);
    const mx=R((ex+u)/2),my=R((ey+v)/2);
    if(n===2){box(mx-2,my-2,4,5,S);box(mx-2,my-2,3,4,W)}
    else{line(ex-2,ey+3,u-2,v,n===6?r:L,2);line(ex+1,ey+3,u,v,S)}
   }
   if(n===3)line(ex,ey,u,v,green,2);
   if(n===5){line(ex-1,ey,u+1,v,rd);line(ax-2,ay,ex-2,ey,r);box(u-4,v-5,9,3,skin)}
   at(u,v,()=>palm(n,j,n===1&&far||n===3&&far||n===5&&a<.35));
   at(ax,ay,()=>capArm(n,j,t))
  }
  arm(1);
  at(x,Y,()=>chest(n,t));
  const headX=x+[0,3,4,6,3,3,4][n]+R(3*strike-3*hurt);
  const headY=Y-[0,13,14,11,12,15,10][n]+R(hurt*2);
  if(n===5){
   poly(rd,x-14,Y-3,headX-5,headY+3,headX+4,headY+3,x+13,Y-2);
   line(headX-5,headY+5,x+1,Y-3,skin);line(headX+4,headY+5,x+4,Y-3,skin)
  }else if(n!==3)box(headX-4,headY+4,8,n===4?4:5,n===1?rd:D);
  else {poly(deep,x-5,Y-7,x+6,Y-10,x+9,Y-6,x+5,Y-3);line(x+1,Y-7,x+4,Y-2,orange,2)}
  at(headX,headY,()=>face(n));
  arm(-1);
  if(n===1&&strike>.22){
   const u=x+29,d=R(u*(1-strike));
   line(u,Y+3,d,-56,sky,5);line(u,Y+4,d,-55,ice,3);ball(u,Y+5,4,W)
  }
  if(n===5&&!still)for(let j=0;j<8;j++){
   const a=mod(t*.52+j*.26,1);
   c.save();c.globalAlpha=(1-a)*.42;oval(x+(j%2?1:-1)*R(22+7*sin(j+t*2)),Y+15-R(45*a),R(2+5*a),R(3+4*a),cream);c.restore()
  }
 }


 const saurian=stampArt(-13,-13,[
 '.........kkkkkkkk',
 '.......kkFFFAAAAAkk',
 '.....kkAAAZZZZZZAAkk',
 '....kAAZZZZZZZZZZZZZkk',
 '...kAZZZZZAAZZZAAAAZZZkk',
 '..kAZZZZZZZAFFFFAAZZZZAAkk',
 '.kAZZZZJJJJJJZZkkkZZJZZZZZkkk',
 '.kAZZZJJZJZZZZJkGyokZZZZAAZZZk',
 'kZZZZJAAZZZZAJZJkkkkJZZZZZZkZk',
 'kZZZJZZZZAAAZJZZZZZZZZJJJJJJJk',
 'kZZZZJZZZZZZZJJJJJkkkxxxxxxxxk',
 'kZZZZZJJZZZJJJJJJknnxnnxnxxnk',
 '.kZZZZZJZZZJJJJJknnaaannnnnn',
 '..ZZZZJJZZJJJJJJknaa',
 '...ZZJJJJJJJJJJJknBa',
 '....JJJJJJJJJJJJknna',
 '.....JJJJJJJJJJJkknn']);
 function gojira(t,dist,strike,guard,hurt,wind,fly,still){
  const ch=cap(wind+strike,0,1),bob=still?0:R(1.3*sin(t*2.6)+3*hurt+3*wind);
  const x=-dist-8+R(6*strike-5*wind-5*hurt),y=-52+bob;
  const neck=x+18+R(5*strike-5*wind),top=y-31-R(4*wind)+R(3*strike);
  function spine(u,v,size,idx){
   c.save();c.translate(u,v);
   const light=ch>.32+idx*.05;
   const half=F(size*.52);
   poly(K,1,3,-size,1,-size+4,-3,-size-1,-half,-size+4,-half,-size+3,-size,-half,-size+4,-half+3,-size+1,1,-6,5,-3);
   poly(light?sky:mist,1,2,-size+3,0,-size+6,-3,-size+2,-half+1,-size+6,-half+1,-size+5,-size+3,-half,-size+6,-half+3,-size+4,2,-3);
   poly(light?lit:stone,2,1,-half,-2,-half+3,-3,-size+6,-size+5,-half+2,-half,2,-4);
   line(-size+5,-size+3,-half,-half,light?W:ash);
   c.restore()
  }
  // A continuous tapered tail, with a slower follow-through towards the tip.
  const tail=[];
  for(let j=0;j<=44;j++){
   const f=j/44;
   tail.push([x-11-R(67*f+5*sin(f*6.283)+5*f**10),R(-22+6*sin(f*5)-38*smooth((f-.34)/.53)+f*5*sin(t*1.8-f*3)),R(16-14*f)])
  }
  for(let j=2;j<27;j+=5){
   const [u,v,s]=tail[j];spine(u+3,v-s+4,R(s*.6)+3,10)
  }
  for(const [u,v,s] of tail)ball(u,v,s+1,K);
  for(const [u,v,s] of tail)ball(u,v,s,graphite);
  for(const [u,v,s] of tail)ball(u,v-2,Math.max(1,s-2),slate);
  for(let j=5;j<=42;j+=4){
   const [u,v,s]=tail[j];line(u-R(s*.55),v-s+2,u+1,v-R(s*.4),stone)
  }
  const fins=[[-20,-32,11],[-21,-40,14],[-20,-49,18],[-16,-58,19],[-12,-65,17],[-6,-71,15],[0,-76,12],[6,-79,10],[11,-82,8]];
  for(const [i,[u,v,s]] of fins.entries())spine(x+u,v+bob,s,i);
  oval(x+11,-22,14,21,K);oval(x+11,-22,12,20,graphite);
  function hand(near){
   const u=x+(near?0:15),v=y+(near?-6:4);
   const X=u+(near?8:5),Y=v+12;
   const a=near?guard:strike*.22;
   const U=R((X+(near?19:13)-3*wind)*(1-a)-4*a),V=R((Y-(near?8:6)+2*sin(t*2+(near?1:0)))*(1-a)-54*a);
   limb3(u,v,X,Y,near?8:6,5,scaleSkin);oval(u,v,near?7:5,6,slate);line(u-5,v,u-2,v-5,stone,2);
   bone(X,Y,U,V,6,3,scaleSkin);oval(U,V,4,4,K);oval(U,V,3,3,slate);
   for(let j=0;j<3;j++){
    const yy=V-4+3*j,xx=U+3+(j===1?2:0);
    line(U,yy+1,xx,yy,graphite,2);line(xx,yy,xx+2,yy+1,cream);px(xx+2,yy+2,skin)
   }
  }
  hand(false);
  at(x,y,()=>{
   poly(K,-24,19,-25,3,-20,-9,-13,-17,-2,-23,11,-37,23,-37,24,-23,19,-16,21,-5,26,8,23,22,16,33,-19,36);
   poly(graphite,-23,19,-23,4,-18,-9,-10,-17,0,-23,12,-36,21,-35,22,-23,17,-15,20,-5,24,9,21,22,14,32,-19,35);
   poly(slate,-17,-2,-8,-14,2,-20,10,-32,17,-35,18,-25,13,-21,16,-12,12,-6,16,4,3,12,-11,10);
   poly(stone,-12,-6,1,-17,8,-20,3,-14,-4,-10);
   poly(slate,16,-5,22,6,22,14,16,23,11,23,15,14);
   for(let i=0;i<4;i++)line(14,7+4*i,19,5+4*i,graphite);
   for(let i=0;i<5;i++)spine(-16+i*5,-1-i*5,10-i,i+4)
  });
  oval(x-9,-29,17,19,K);oval(x-9,-29,16,18,graphite);oval(x-7,-33,13,14,slate);
  poly(stone,x-19,-35,x-15,-42,x-7,-46,x,-43,x-10,-42);
  poly(graphite,x-18,-28,x-15,-36,x-6,-40,x-12,-36,x-14,-31);
  line(x-8,-34,x-5,-37,stone);line(x-7,-32,x-4,-34,stone);
  poly(graphite,x-20,-23,x-12,-26,x+3,-28,x-8,-24);
  hand(true);
  at(neck,top,()=>{
   const jaw=R(6+4*wind+2*strike+sin(t*2));
   poly(K,-3,-2,5,-1,14,jaw,13,jaw+3,7,jaw+4,-2,5,-6,1);
   poly(slate,1,0,12,jaw+1,9,jaw+3,2,5);
   poly(meat,1,-1,10,0,11,jaw+1,6,jaw-1);
   poly(r,5,2,9,jaw-2,11,jaw-2,11,jaw,7,jaw-1);
   poly(cream,9,jaw,10,jaw-4,11,jaw);saurian();
   if(ch>.6)ball(9,2,2,lit)
  });
  if(strike>.08){
   const u=neck+12,v=top+3,X=R(u*(1-strike)),Y=R(v+strike*(-54-v));
   line(u-2,v-3,X-2,Y-3,blue,6);line(u-1,v-2,X-1,Y-2,lit,4);line(u,v-1,X,Y-1,W,2)
  }
 }
 function featured(id,t,dist,strike,guard,hurt,wind,fly,still=false){
  // Draw once at world resolution before scaling. This keeps edges and small
  // features stable across zoom levels and avoids translucent pixel seams.
  function paint(){
   if(id===0)gojira(t,dist,strike,guard,hurt,wind,fly,still);
   else hero(id,t,dist,strike,guard,hurt,wind,fly,still)
  }
  if(typeof document==='undefined')return paint();
  if(!sheet){
   sheet=document.createElement('canvas');sheet.width=228;sheet.height=126;
   pen=sheet.getContext('2d');pen.translate(164,116)
  }
  const old=c;
  try{c=pen;pen.clearRect(-164,-116,228,126);paint()}finally{c=old}
  c.imageSmoothingEnabled=false;
  c.drawImage(sheet,-164,-116)
 }
 let sheet,pen;


 function duel(map,t){
  const phase=mod(t*(1+map.id*.013),6.8),half=mod(phase,3.4);
  const u=half-1.48,swap=phase>3.4;
  const wind=smooth((u+1.24)/.72)*(1-smooth((u+.46)/.32));
  const strike=smooth((u+.45)/.45)*(1-smooth((u-.19)/.55));
  const guard=smooth((u+.74)/.66)*(1-smooth((u-.16)/.49));
  const recoil=smooth((u-.09)/.22)*(1-smooth((u-.38)/.92));
  const dist=53+R(4*sin(t*2.1));
  flourish(map,t,u,swap,false);
  for(const side of [swap?1:-1,swap?-1:1]){
   const attack=swap?side<0:side>0,jump=map.id===1||map.id===2||map.id===3;
   if(side>0)featured(map.id,t,dist,attack?strike:0,attack?0:guard,attack?0:recoil,attack?wind:0,jump&&attack?R(9*sin(Math.PI*cap((u+.88)/1.22,0,1))):0);
   else actor(map.b,map.q,t,side,dist,attack?strike:0,attack?0:guard,attack?0:recoil,attack?wind:0,jump&&attack?R(11*sin(Math.PI*cap((u+.88)/1.22,0,1))):0)
  }
  flourish(map,t,u,swap,true);
  // Impact expands out from where the hands meet. No full-screen flashes.
  if(u>-.045&&u<1.02){
   const f=cap((u+.045)/1.06,0,1),r=F(33*Math.sqrt(f)),col=(swap?map.q:map.p)[4];
   if(f<.5){
    for(let i=0;i<14;i++){
     const theta=6.283*i/14+.12,k=(1-f)*(.52+rand(i)*.8);
     const x=cos(theta)*k,y=sin(theta)*k;
     line(x*r*.65,-54+y*r*.65,x*(r+12),-54+y*(r+12),i%2?col:7,2)
    }
    ball(0,-54,R(7*(1-f*2)),7)
   }
   for(let i=0;i<19;i++){
    const dx=rand(i+16)*2-1,dy=rand(i+50)*1.9-1.2;
    const x=dx*(r+f*35),y=-54+dy*(r+f*25)+f*f*37;
    if(f<.72+rand(i)*.28)line(x,y,x-dx*4,y-dy*3-f*2,i%3?col:7)
   }
  }
 }

 // Foreground water covers the ankles throughout the attack and recoil cycles.
 const tides=[
  '174367 226489 3488a5 68ccd0 c7ffff',
  '363e72 51598b 84759a ef9889 fff1b9',
  '182859 254582 3962a0 7fabe1 dcf9ff',
  '291f51 4b326e 834386 f686aa ffe5cb',
  '2d355b 454c76 746289 f99876 ffe4a2',
  '194760 226476 368891 72c3bf e1fff3',
  '122740 1d405e 2e6382 68acc5 bfeafa'
 ].map(ramp);
 function water(map,w,h,mid,bottom,z,off,t,solo=false){
  const cols=tides[map.id],step=Math.max(2,R(2*z)),depth=R(16*z);
  const horizon=bottom-depth;
  box(0,horizon,w,h-horizon,cols[0]);
  box(0,horizon,w,R(13*z),cols[2]);
  box(0,horizon+R(5*z),w,R(14*z),cols[1]);
  const rolling=(x,t)=>sin(.066*x+t*1.7)+.6*sin(.17*x+t*2.1);
  for(let x=0;x<w;x+=step){
   const a=(x+off*.11)/z;
   const wave=rolling(a,t),crest=horizon+R((2*wave-1)*z);
   box(x,crest,step,horizon+R(5*z)-crest,cols[2]);
   box(x,crest,step,Math.max(1,R(z)),cols[3]);
   if(wave<-.55)box(x,crest,step,Math.max(1,R(z)),cols[4]);
   const near=bottom+R((3*rolling(a*1.24+32,-t)-2)*z);
   box(x,near,step,R(8*z),cols[0]);
   if(sin(.13*a-3*t)>.32)box(x,near,step,R(z),cols[2])
  }
  // Short horizontal shafts of reflected light break up as they approach the road.
  for(let i=0;i<44;i++){
   const x=R(mod(i*53+12*sin(t*1.6+i)-off*.14,w+24)-16);
   const y=horizon+R((4+rand(i+310)*17)*z);
   box(x,y,R((3+rand(i)*11)*z),Math.max(1,R(z*.6)),cols[i%6===0?4:i%3===0?3:2])
  }
  const beat=mod(t*(1+map.id*.013),3.4),hit=cap((beat-1.46)/.84,0,1);
  for(const side of solo?[0]:[-1,1]){
   const foot=mid+side*(53+R(4*sin(t*2.1)))*z;
   const level=horizon+R(3*z);
   for(let k=0;k<5;k++){
    const x=R(foot+(4*sin(k+t*3)-24+k*2)*z);
    box(x,level+R(k*2*z),R((49-k*4+6*sin(t*4+k))*z),R(1.6*z),cols[k<3?1:0])
   }
   for(const dir of [-1,1]){
    for(let j=0;j<3;j++){
     const a=mod(t*.74+j*.33,1),x=R(foot+dir*(10+a*24)*z);
     const y=level+R(a*7*z);
     box(x-R(z*6),y,R((6+6*a)*z),Math.max(1,R(z)),cols[j===2?4:3])
    }
    for(let j=0;j<14;j++){
     const a=mod(t*1.3+rand(j+21),1),kick=sin(hit*Math.PI);
     const x=R(foot+dir*(13+(9+rand(j+43)*17)*a)*z);
     const y=level-R((4+kick*12+rand(j+7)*5)*4*a*(1-a)*z);
     if(j%3===0)box(x,y,step,Math.max(step,level-y),cols[3]);
     box(x,y,step,Math.max(1,R(z)),cols[4])
    }
   }
  }
 }


 function panorama(map,w,h,ground,off,t,preview=false,empty=false){
  const {sky:S,id}=map,sea=id===0||id===6,compact=w===240;
  const zoom=preview?1:cap((ground-(compact?79:32))/114,.64,compact?1.14:1.56);
  const bottom=R(ground-zoom*(preview?0:5)),mid=R(w*(preview?.5:compact?.61:.666)-off*(preview?0:compact?.012:.021));
  const skyH=R(111*zoom);
  box(0,0,w,h,S[0]);
  for(let i=1;i<5;i++)box(0,bottom-skyH+skyH*[0,.08,.25,.48,.73][i],w,skyH+3,S[i]);
  if(bottom-skyH>24){
   for(let j=0;j<27;j++){
    const y=R((bottom-skyH)*rand(j*2)),x=R(mod((j*87)-off*.035,w));
    if(id===2||id===3||id===6){if(j%7===2)gleam(x,y,S[2],1);else px(x,y,S[2])}
    else if(j%4===0){box(x,y,20,2,S[1]);box(x+6,y-2,6,2,S[1])}
   }
  }
  const sunX=empty?R(w*.22):R(mid-(compact?54:86)*zoom),sunY=bottom-R(68*zoom);
  if([1,2,3,4,5].includes(id)){
   const r=R((id===2?42:25)*zoom);
   if(id===2){
    for(let j=0;j<74;j++)px(rand(j)*w,bottom-rand(j+229)*skyH,62);
    ball(sunX,sunY,r,S[3]);ball(sunX+6,sunY-5,r-4,S[1]);
    for(let i=-76;i<76;i++){const z=(i+76)/152;box(sunX+i,sunY-i*.35+5*sin(z*3.14),1,3,62)}
   }else if(id===3){
    ball(mid,sunY-6,r+3,37);ball(mid,sunY-6,r,S[0]);
    for(let i=0;i<24;i++){const k=i*Math.PI/12+t*.08;box(mid+(r+8)*cos(k),sunY-6+(r+8)*sin(k),2,2,53)}
   }else{
    ball(sunX,sunY,r,id===5?7:47);
    if(id===4)for(let i=2;i<r;i+=5)box(sunX-r,sunY+i,r*2,2,S[3])
   }
  }
  if(id!==2&&id!==3){
   for(let i=0;i<14;i++){
    const x=mod(i*83-off*.052+t*1.4,w+96)-65,y=bottom-(.47+rand(i+9)*.57)*skyH;
    const n=id===6?S[1]:S[3];
    box(x,y,47,3,n);box(x+8,y-3,17,3,n);box(x+35,y+6,28,1,n)
   }
  }
  const layer=(period,rate,cb)=>{
   const dx=off*rate;
   for(let j=-1;j<=w/period+1;j++)cb(j*period-R(mod(dx,period)),j+F(dx/period))
  };
  if(id===5||id===1){
   layer(64,.056,(x,j)=>{
    const y=bottom-36-R(31*rand(j));
    poly(S[5],x-45,bottom,x,y,x+8,y,x+54,bottom);
    poly(S[3],x,y,x+8,y,x+45,bottom,x+25,bottom);
    if(id===5)poly(63,x-13,y+18,x,y,x+8,y,x+16,y+14,x+6,y+10,x+2,y+14)
   })
  }else if(id===3){
   layer(53,.056,(x,j)=>{
    const y=bottom-21-R(60*rand(j));
    poly(S[5],x,bottom,x+4,y,x+20,y-20,x+13,bottom);
    poly(S[2],x+4,y,x+20,y-20,x+9,y+12,x+13,bottom)
   })
  }else{
   layer(17,.072,(x,j)=>{
    const n=R(10+rand(j)*31),y=bottom-n;
    box(x,y,15,n,S[5]);box(x+3,y-4,8,4,S[5]);
    for(let k=4;k<n;k+=5)box(x+1,y+k,rand(j+k)*11,1,S[3]);
    if(j%4===0)box(x+7,y-14,1,13,S[5])
   })
  }
  box(0,bottom,w,h-bottom,S[6]);
  if(sea){
   layer(90,.16,(x,j)=>{
    if(id===6){
     const y=bottom-28-8*(j%2);
     box(x,y,4,44,S[6]);box(x-15,y+6,47,3,S[6]);
     line(x-15,y+6,x+1,y-3,S[6]);line(x+1,y-3,x+32,y+6,S[6]);
     box(x+24,y+9,1,11,S[6]);box(x+18,y+19,11,5,S[5]);px(x+1,y-4,46)
    }else{
     box(x,bottom-8,23,12,S[6]);box(x+6,bottom-13,8,6,S[6]);
     box(x+9,bottom-29,1,19,S[6]);box(x+10,bottom-28,6,3,37)
    }
   });
  }else if(id===5){
   layer(26,.21,(x,j)=>{
    box(x,bottom-14,7,37,S[6]);box(x,bottom-16,26,4,S[6]);
    for(let u=0;u<5;u++)box(x+7+u,bottom-12,19-2*u,6-u,S[6]);
    if(j%3===0){box(x-4,bottom-29,15,14,S[6]);poly(S[6],x-7,bottom-29,x+3,bottom-41,x+13,bottom-29);box(x+2,bottom-26,3,6,53)}
   })
  }else if(id===3){
   for(let x=0;x<w;x+=4){
    const y=bottom-10+R(2*sin(t+x*.16));
    box(x,y,4,13,S[6]);box(x,y,4,1,S[7]);
    if((x/4)%3===1)box(x,y+5,6,1,S[2])
   }
  }else{
   layer(24,.18,(x,j)=>{
    const n=R(5+rand(j+21)*19),y=bottom-n;
    box(x,y,20,n+4,S[6]);box(x+3,y-4,11,5,S[6]);
    if(id===1){poly(S[6],x,y-3,x+8,y-19,x+17,y-3);box(x+8,y-24,1,9,S[6])}
    if(id===4&&j%4===0){box(x+5,y-18,6,22,S[6]);box(x+5,y-15,6,4,S[3]);box(x+7,y-22,3,4,45)}
    for(let k=3;k<n;k+=5)box(x+3,y+k,3+R(rand(k+j)*8),1,id===2?12:S[7])
   });
   if(id===4){box(0,bottom-7,w,3,S[5]);layer(28,.24,x=>line(x,bottom-7,x+15,bottom+4,S[5],2))}
  }
  c.save();c.translate(mid,bottom);c.scale(zoom,zoom);
  if(!empty)duel(map,t);
  c.restore();
  // A little coloured air over distant objects keeps collectibles in front.
  c.save();c.globalAlpha=.10;box(0,0,w,h,S[3]);c.restore();
  if(!empty)water(map,w,h,mid,bottom,zoom,off,t);
  if(id===6)for(let i=0;i<80;i++){
   const x=R(mod(rand(i)*w-t*37,w)),y=R(mod(rand(i+9)*h+t*111,h));
   line(x,y,x-1,y+4,S[7])
  }
 }
 function draw(w,h,ground,d){
  const map=places[special.giant],off=reduced?0:d;
  panorama(map,w,h,ground,off,reduced?.58:Math.max(0,run.time)+.28)
 }

 function item(i){return PitRewards.find('clash'+i)}
 function owns(i){
  restorePit();
  return !!places[i]&&!pitFault&&pitSave.owned.includes(item(i).id)
 }
 function go(i){
  const z=places[i];if(!z)return;
  if(!owns(i))return menu(i);
  home();beginSpecial('giant',z.asset,z.offset,z.level,null,{giant:i})
 }
 function earn(i){
  home();start();run.clashGoal=i
 }
 function menu(i=0){
  home();restorePit();let selected=i,confirming=false,pending=false,allowedAt=0;
  panel('Giant Clash','<div id="clashDeck" translate="no"><div id="clashPoster"><canvas id="clashArt" width="652" height="240" aria-hidden="true"></canvas><button id="clashPrev" aria-label="Previous arena">◀</button><button id="clashNext" aria-label="Next arena">▶</button></div>'+
   '<div id="clashTitle" aria-live="polite"></div><div id="clashRow">'+places.map((z,j)=>'<button data-arena="'+j+'" aria-label="'+z.name+'"><canvas width="232" height="164" aria-hidden="true"></canvas><span></span></button>').join('')+'</div><div id="clashWallet" role="status"></div></div>',
   [['World map',back],['Race!',activate,true]]);
  const deck=$('clashDeck'),art=$('clashArt'),cards=[...deck.querySelectorAll('[data-arena]')];
  const [exit,action]=dialog.querySelectorAll('.actions button');
  const label=(button,key,text)=>{
   button.dataset.action=key;button.textContent=text;button.classList.toggle('drive',key==='Race!')
  };
  function state(message=''){
   const P=PitRewards,b=P.balance(pitSave),price=item(selected).price,has=pitSave.owned.includes(item(selected).id);
   const pts=pitWord('pts'),amount=n=>'<bdi>'+n+' '+pts+'</bdi>';
   const owned=pitWord('Owned'),ready=b>=price;
   cards.forEach((card,j)=>{
    const mine=pitSave.owned.includes(item(j).id),title=places[j].name+' · '+(mine?owned:item(j).price+' '+pts);
    card.title=title;card.setAttribute('aria-label',title);card.dataset.owned=String(mine);
    card.querySelector('span').textContent=mine?'✓':item(j).price
   });
   const hint=pitFault?'Rewards save unavailable':message||(
    confirming?pitWord('Spend')+' '+amount(price)+'? &nbsp; '+pitWord('After')+' '+amount(b-price):
    has?'✓ '+owned:ready?pitWord('Unlock')+' · '+amount(price):pitWord('More points needed')+' · '+amount(price-b));
   $('clashWallet').innerHTML='<strong>'+pixelSign('star')+(pitFault?'—':pitBalance())+'</strong><span>'+hint+(pitTemporary?' · '+pitWord('Session only'):'')+'</span>';
   const key=has?'Race!':confirming?'Confirm':ready?'Unlock':'Earn points';
   label(exit,confirming?'Cancel':'World map',confirming?pitWord('Cancel'):localLine('World map'));
   label(action,key,key==='Unlock'?pitWord(key)+' · '+price:key==='Earn points'?pitWord('Race for points'):pitWord(key));
   action.disabled=pending||pitFault;exit.disabled=pending;
   action.setAttribute('aria-label',action.textContent+' · '+places[selected].name)
  }
  function back(){
   if(pending)return;
   if(confirming){confirming=false;state();action.focus({preventScroll:true})}
   else tracks()
  }
  async function activate(){
   if(pending||pitFault)return;
   const id=item(selected).id;
   if(pitSave.owned.includes(id))return go(selected);
   if(PitRewards.balance(pitSave)<item(selected).price)return earn(selected);
   if(!confirming){confirming=true;allowedAt=performance.now()+350;state();exit.focus({preventScroll:true});return}
   if(performance.now()<allowedAt)return;
   pending=true;state();
   const ok=await pitCommit(s=>PitRewards.change(s,id,'buy')).catch(()=>false);
   if(!deck.isConnected)return;
   pending=confirming=false;
   if(ok){tone(790);tone(1055,.15,.1)}
   state(ok?'':'Check your balance');action.focus({preventScroll:true})
  }
  function sync(e){
   if(!pending&&(e.key===pitKey||e.key===null)){restorePit();confirming=false;state()}
  }
  window.addEventListener('storage',sync);

  function paint(el,z,t,small=false){
   const old=c;c=el.getContext('2d');c.save();c.imageSmoothingEnabled=false;
   try{
    c.scale(2,2);
    if(small){
     const n=z.id;
     c.save();c.scale(.85,.85);panorama(z,138,98,96,0,.4,true,true);c.restore();
     const sc=[2.76,2.74,2.7,2.55,2.75,2.83,2.85][n];
     c.translate(n===0?19:51,Math.round(sc*[98,102,101,99,100,100,94][n])+4);
     c.scale(sc,sc);featured(n,.24,0,0,0,0,0,0,true);return
    }
    panorama(z,326,125,115,0,t,true)
   }finally{c.restore();c=old}
  }
  let last=-1,epoch=0;
  function select(k){
   if(pending)return;
   confirming=false;selected=mod(k,places.length);state();const z=places[selected];
   $('clashTitle').innerHTML='<div><h2>'+z.name+'</h2><small>'+gpNames[z.asset]+' · '+lessons[z.level]+'</small></div><div>'+z.left+' <b>VS</b> '+z.right+'</div>';
   cards.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===selected)));
   epoch=performance.now();last=-1;paint(art,z,.43)
  }
  cards.forEach((btn,j)=>{paint(btn.querySelector('canvas'),places[j],.5,true);btn.onclick=()=>select(j)});
  $('clashPrev').onclick=()=>select(selected-1);$('clashNext').onclick=()=>select(selected+1);
  let at;
  art.onpointerdown=e=>{at=e.clientX;art.setPointerCapture(e.pointerId)};
  art.onpointerup=e=>{if(Math.abs(e.clientX-at)>28)select(selected+(e.clientX<at?1:-1))};
  const listen=e=>{
   if(!deck.isConnected||!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();select(selected+(e.key==='ArrowRight'?1:-1));cards[selected].focus({preventScroll:true})
  };
  dialog.addEventListener('keydown',listen);
  const clear=new MutationObserver(()=>{
   if(!deck.isConnected||!dialog.open){window.removeEventListener('storage',sync);dialog.removeEventListener('keydown',listen);clear.disconnect()}
  });
  clear.observe(dialog,{attributes:true,childList:true,subtree:true});
  select(i);
  paintBanner=now=>{
   if(reduced||!art.isConnected)return;
   const f=F((now-epoch)/50);
   if(f!==last){last=f;paint(art,places[selected],.43+f/20)}
  }
 }
 return {places,menu,draw,go,featured,panorama,owns,water,earn}
})();

