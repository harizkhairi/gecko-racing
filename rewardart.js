// Draw the same parts into the garage, race and preview sprites.
let pitPreview=null;
function suitOf(g){
 return g.set==='gold'?{paint:'gold',helmet:'gold',cape:'gold',wheels:'gold',trail:'gold',body:'falcon'}:g
}
function paintSilk(kind,x,top,low,i,t){
 const [shade,base,trim]=({gold:[43,46,55],comet:[8,60,55],week0:[16,10,61],week1:[56,58,47],week2:[16,8,55],week3:[25,27,30]})[kind];
 const h=low-top+1;
 box(x,top,1,h,shade);box(x,top,1,h*.72,base);
 if(kind==='comet'||kind==='gold')box(x,top+h*.25+sin(i*.27-t*6),1,2,trim);
 else if(kind==='week0')box(x,top,1,1+h*(.26+.2*sin(i*.44+t*4)),trim);
 else if(kind==='week1'){if(i%8===0)ball(x,R(top+h*.44),2,trim);px(x,low,47)}
 else if((i+1)%5===0)box(x,top+1+mod(i*7,h-3),1,1+(sin(t*5+i)>0),trim);
 px(x,top,kind==='gold'?47:trim)
}
function wingHat(){
 poly(0,31,12,15,2,19,14,15,14,23,24,34,23);
 poly(55,29,14,18,6,22,15,19,15,25,21,30,21);
 box(23,15,9,3,12);box(42,17,37,2,9);box(44,17,23,1,61);
 ball(32,21,6,0);ball(32,21,4,60);box(31,18,2,5,55)
}
function drawFirebird(){
 poly(0,0,40,16,41,36,58,30,63,6,54);
 poly(46,4,42,14,43,30,56,11,51);
 poly(0,1,49,26,54,34,61,7,59);
 poly(36,5,52,24,55,28,58,9,57);
 poly(0,65,55,81,44,94,45,88,56,95,57,95,64,74,65);
 poly(46,72,54,82,47,91,47,84,54);
 box(74,57,18,4,35);box(86,57,6,2,55)
}
function rewardRim(x,y,t,kind){
 const dark=kind==='gold'?43:8,light=kind==='gold'?46:60;
 ball(x,y,9,0);ball(x,y,8,light);ball(x,y,6,dark);
 for(let i=0;i<5;i++){
  const a=t+Math.PI*2*i/5;
  line(x-1,y-1,x+6*cos(a)-1,y+6*sin(a)-1,light,2)
 }
 ball(x,y,3,0);ball(x,y,2,55)
}
function rewardTrail(x,y,t,s,kind){
 const gold=kind==='gold';
 for(let i=0;i<36;i++){
  const u=x-(17+i)*s,v=y-s*(8+sin(t*9-i*.27)*i*.065);
  for(let j=0;j<2;j++)if(i<22||mod(i-t*36,7)<4){
   box(u,v+j*4*s,Math.ceil(s),Math.max(1,(2-i/20)*s),j?(gold?45:59):(gold?47:61))
  }
  if(mod(i-F(t*25),11)===0)px(u,v-3*s,55)
 }
}
function secretSky(id,w,h,Y,d,t){
 const snow=id==='aurora',shift=(k,period,i)=>mod(i-d*k,period);
 box(0,0,w,h,snow?16:57);
 const bands=snow?[1,16,8,17,9,10]:[56,57,58,59,37,38];
 for(let i=0;i<6;i++)box(0,Y-126+i*21,w,22,bands[i]);
 for(let i=0;i<58;i++)px(shift(.02,w,rand(i)*w),Y-40-rand(i+36)*82,snow?62:39);
 const sunX=shift(.015,w+80,w*.69)-25;
 ball(sunX,Y-62,21,snow?62:53);ball(sunX,Y-62,18,snow?7:47);
 if(snow){
  ball(sunX-6,Y-68,16,8);
  for(let x=0;x<w;x+=2){
   const k=x*.032+d*.003+t*.5,v=Y-75+sin(k)*14+sin(k*1.9)*6;
   const H=R(14+10*cos(k*.6+t)+3*sin(k*7));
   box(x,v-H,2,H,9);box(x,v-H*.6,2,H*.6,19);box(x,v-3,2,4,20);box(x,v,2,1,61)
  }
 }
 for(let j=0;j<2;j++)for(let i=-1;i<w/64+2;i++){
  const x=64*i-mod(d*(j?.14:.07),64),top=Y-46+j*17+13*sin((i+F(d*(j?.14:.07)/64))*12.83);
  poly(snow?(j?8:17):(j?56:57),x-55,Y,x,top,x+64,Y);
  if(snow)poly(j?10:12,x-15,top+13,x,top,x+16,top+13,x+4,top+9,x-2,top+14,x-6,top+10)
 }
 box(0,Y,w,h-Y,snow?16:56);
 if(snow){
  for(let i=-1;i<w/18+2;i++){
   const x=i*18-mod(d*.28,18),a=Y-12-11*rand(i+F(d*.28/18));
   for(let j=0;j<3;j++)poly(1,x-6-j*2,a+12+j*6,x,a+j*5,x+6+j*2,a+12+j*6)
  }
  for(let i=0;i<40;i++)px(shift(.26,w,rand(i*4)*w-t*8),Y-110+mod(rand(i)*130+t*12,130),7)
 }else{
  for(let i=-1;i<w/136+1;i++){
   const x=136*i-mod(.18*d,136)+60;
   for(let j=0;j<3;j++){
    const y=Y-11-j*11,r=16-3*j;
    box(x-r,y,2*r,12,32);box(x-4,y,8,7,45);box(x,y,1,7,32);
    poly(32,x-r-9,y-6,x-r,y-4,x,y-10,x+r,y-4,x+r+9,y-6,x+r,y+1,x-r,y+1)
   }
   box(x-1,Y-51,2,15,32)
  }
  for(let i=0;i<18;i++){
   const x=shift(.31,w+16,i*87)-8,y=Y-5-mod(rand(i)*116+t*(3+i%3),116);
   stepped(x,y,7,10,43);stepped(x+1,y+1,5,7,46,1);box(x+2,y+3,3,4,7);box(x+3,y+10,1,3,45)
  }
  for(let i=0;i<22;i++)box(shift(.25,w,rand(i)*w+sin(i+t)*5),Y+rand(i+5)*24,9,1,58)
 }
}
function pitDraw(el,it,t,large){
 const old=c,w=el.width,h=el.height;
 c=el.getContext('2d');c.save();c.imageSmoothingEnabled=false;
 try{
  if(it.arena!=null){
   const scene=Giants.places[it.arena];
   const width=large?326:228;
   c.scale(w/width,h/120);Giants.panorama(scene,width,120,115,0,t+.43,true);return
  }
  if(it.slot==='track'){
   c.scale(w/300,h/140);secretSky(it.id,300,140,117,t*24,t);return
  }
  const style={...pitSave.gear,set:null,[it.slot]:it.id};
  if(it.slot==='wheels')delete style.body;
  pitPreview=style;
  const gold=it.id==='gold',floor=h-7;
  box(0,0,w,h,gold?32:16);box(0,h*.55,w,h*.45,gold?33:8);
  for(let i=-1;i<w/20+1;i++){
   const x=i*20-mod(t*22,20);
   box(x,floor-8,13,2,gold?43:9);box(x+4,floor-5,13,1,gold?44:10);
   px(x+11,7+mod(i*31,23),gold?46:62)
  }
  box(0,floor,w,7,1);box(0,floor,w,1,gold?46:60);
  const x=w*((style.trail||gold) ? .64 : .55);
  oval(R(x),floor,large?52:25,2,0);gecko(x,floor,t,large?2:1.1,0,false,0,false,false,false,0,0,0,t*6)
 }finally{c.restore();c=old;pitPreview=null}
}
