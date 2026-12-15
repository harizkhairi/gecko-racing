// Giant Clash. All the combatants and scenery are original procedural pixel art.
// Each arena uses one aligned 48-hour window. Only SOL and BONK carry their
// own paired pool volumes. No data, obstacles or physics depend on a fight.
const Giants=(()=>{
 const maps=[
  ['Reefbreak','Brineback','Stormray',0,96,0,'reef','ray','23456d 386699 5e94b4 94caca ffd9a0 43658c 25456c 80ced3','163d55 24516a 357877 70b59d ff9562 ffd992','393662 524583 8164ae b893ca 64eae4 d1fbff'],
  ['Sunspire','Solstice','Nightwing',1,72,1,'jackal','owl','753e68 b75764 ef7960 ffaa68 ffd896 c86d5b 88415b ffa35c','343557 67405a bc5450 f1a361 ffd16b fff2b5','342947 493564 594d91 9181c5 8ad3fa c4f6fa'],
  ['Orbit Nine','Kestrel','Pincer',0,24,2,'wing','claw','192349 263b71 4a63a3 7e90c4 b8c6da 4b5894 323967 8cb8df','203966 41639a 7396ba dae8e6 46e1ff b6faff','46274f 763760 b14b65 f18177 ffb458 fff4bb'],
  ['Mirror Rift','Glassling','Prism',1,48,3,'orchid','eye','331e52 652774 ae3675 ed5769 ffa674 8a3773 462459 e08bab','252444 453765 745299 c6a6d2 96f9c4 e7ffe0','522450 8b2754 bc3958 f27663 ffa35b ffe3be'],
  ['Iron Junction','Towline','Railwyrm',1,12,1,'rig','train','263652 455677 816280 d4766b ffb974 865064 483653 ec9358','273449 465263 aa6140 e99a3a ffc654 fff6b4','2c244d 44335f 735092 b182c3 73dfd1 b6fff2'],
  ['Crown Valley','Bastion','Rimehorn',0,60,0,'keep','ice','387c90 69abb4 a4d1c7 d7e2af fff1ba 659687 416d68 93bd80','293f46 475953 738066 b1b182 7bb945 d8f37b','324576 426599 619abc a6dbd5 8eefe2 f1ffe4'],
  ['Tempest Docks','Bell Diver','Inkwake',0,0,3,'diver','squid','162946 244360 336181 518ba2 8cbdbc 30597a 1a3a57 73a5ba','152e4b 254766 456b82 77949c ffb051 ffe398','2e2854 563c74 894a87 c4779a 7de9da bffff1']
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
   actor(side>0?map.a:map.b,side>0?map.p:map.q,t,side,dist,attack?strike:0,attack?0:guard,attack?0:recoil,attack?wind:0,jump&&attack?R(11*sin(Math.PI*cap((u+.88)/1.22,0,1))):0)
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

 function panorama(map,w,h,ground,off,t,preview=false){
  const {sky:S,id}=map,sea=id===0||id===6,compact=w===240;
  const zoom=preview?1:cap((ground-(compact?71:26))/108,.68,compact?1.3:1.56);
  const bottom=R(ground-zoom*(preview?0:5)),mid=R(w*(preview?.5:compact?.595:.666)-off*(preview?0:compact?.012:.021));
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
  const sunX=R(mid-(compact?54:86)*zoom),sunY=bottom-R(68*zoom);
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
  c.save();c.translate(mid,bottom);c.scale(zoom,zoom);
  duel(map,t);
  c.restore();
  // A little coloured air over distant objects keeps collectibles in front.
  c.save();c.globalAlpha=.14;box(0,0,w,h,S[3]);c.restore();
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
   for(let j=0;j<2;j++)for(let x=0;x<w;x+=2){
    const a=x*.11+off*.024+t*(j?3:-2);
    const y=bottom-9+j*8+R(2*sin(a)+2*sin(a*.42));
    box(x,y,2,20,j?S[6]:S[5]);if(sin(a)<-.35)box(x,y,2,2,S[7])
   }
   for(let i=0;i<32;i++){
    const f=mod(t*1.2+rand(i),1),x=mid+(i%2?1:-1)*(32+f*rand(i+52)*40)*zoom;
    box(x,bottom-6-54*zoom*f*(1-f)*rand(i+12),2,2,62)
   }
   if(id===6)for(let i=0;i<80;i++){
    const x=R(mod(rand(i)*w-t*37,w)),y=R(mod(rand(i+9)*h+t*111,h));
    line(x,y,x-1,y+4,S[7])
   }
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
 }
 function draw(w,h,ground,d){
  const map=places[special.giant],off=reduced?0:d;
  panorama(map,w,h,ground,off,reduced?.58:Math.max(0,run.time)+.28)
 }

 function go(i){
  const z=places[i];home();
  beginSpecial('giant',z.asset,z.offset,z.level,null,{giant:i})
 }
 function menu(i=0){
  home();let selected=i;
  panel('Giant Clash','<div id="clashDeck" translate="no"><div id="clashPoster"><canvas id="clashArt" width="326" height="120" aria-hidden="true"></canvas><button id="clashPrev" aria-label="Previous arena">◀</button><button id="clashNext" aria-label="Next arena">▶</button></div>'+
   '<div id="clashTitle" aria-live="polite"></div><div id="clashRow">'+places.map((z,j)=>'<button data-arena="'+j+'" aria-label="'+z.name+'"><canvas width="116" height="82" aria-hidden="true"></canvas><span>0'+(j+1)+'</span></button>').join('')+'</div></div>',
   [['World map',tracks],['Race!',()=>go(selected),true]]);
  const deck=$('clashDeck'),art=$('clashArt'),cards=[...deck.querySelectorAll('[data-arena]')];
  function paint(el,z,t,small=false){
   const old=c;c=el.getContext('2d');c.save();c.imageSmoothingEnabled=false;
   try{
    if(small){c.scale(.63,.63);c.translate(-71,4)}
    panorama(z,326,125,115,0,t,true)
   }finally{c.restore();c=old}
  }
  let last=-1,epoch=0;
  function select(k){
   selected=mod(k,places.length);const z=places[selected];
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
   if(!deck.isConnected||!dialog.open){dialog.removeEventListener('keydown',listen);clear.disconnect()}
  });
  clear.observe(dialog,{attributes:true,childList:true,subtree:true});
  select(i);
  paintBanner=now=>{
   if(reduced||!art.isConnected)return;
   const f=F((now-epoch)/50);
   if(f!==last){last=f;paint(art,places[selected],.43+f/20)}
  }
 }
 return {places,menu,draw,go}
})();

