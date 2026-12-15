function cone(x,y,s){
 const d=(color,...pts)=>poly(color,...pts.map((a,i)=>i%2?y+R(a*s):x+R(a*s)));
 d(33,-89,0,-48,-20,-27,-37,-13,-60,11,-60,28,-35,50,-16,83,0);
 d(32,-70,0,-30,-22,-10,-39,-18,-18,-5,-21,4,-49,15,-36,9,-31,32,-24,43,-13,57,-7,81,0);
 d(34,-71,-6,-31,-34,-10,-58,-14,-43,-27,-25,-41,-19);
 d(35,-25,-39,-13,-60,10,-60,23,-40,12,-46,14,-34,7,-29,8,-24,28,-14,8,-20,3,-26,6,-39,0,-48,-11,-37,-9,-48);
 d(36,-18,-49,-13,-60,10,-60,17,-47,8,-53,13,-36,7,-28,9,-38,0,-52,-13,-44,-26,-28,-16,-42);
 oval(x,y-60*s,R(13*s),R(3*s),36);oval(x,y-60*s,R(10*s),R(2*s),46)
}
function valley(){
 bands(0,32,13,33,34,34,56,35,75,36,87,37,100,44);
 puff(24,46,69,5,36,35);puff(193,52,62,4,37,36);puff(275,67,46,3,38,37);
 hills(94,13,34,1.2);
 box(0,100,320,50,35);box(0,100,320,3,45);
 for(let i=0;i<57;i++)box(rand(i+5)*315,103+rand(i*5)*22,rand(3*i)*27,1,i%4?36:46);
}
// Glowing basalt, with three channels cut into the cone.
const mountain=sprite(228,66,()=>{
 poly(32,0,65,39,47,73,26,92,5,125,5,147,29,163,42,194,52,226,65);
 poly(33,17,64,71,32,85,21,80,35,91,28,78,47,58,49);
 poly(33,59,65,99,27,104,18,103,36,110,29,115,50,128,60);
 poly(33,122,15,151,42,177,55,159,53,176,65,137,56,133,41,119,34);
 poly(34,44,46,75,27,92,5,126,5,150,33,129,22,125,29,112,15,100,22,90,32,93,17,77,33);
 poly(35,74,30,92,4,126,4,139,20,122,13,125,20,111,10,104,19,98,11,88,21,89,14);
 for(let j=0;j<26;j++){
  const x=F(rand(j)*176)+20,b=R(abs(108-x)*.6+13+rand(j+9)*23);
  line(x,b,x+(x<108?-4:4),b+2,j%3?33:34,1)
 }
});
const magma=sprite(256,184,()=>{}),magmaInk=magma.getContext('2d');
function erupt(cx,y,t,d){
 const target=c;c=magmaInk;c.clearRect(0,0,256,184);
 const power=.5+.5*sin(2.2*t),jet=Math.pow(power,3);
 c.save();c.translate(128,111);
 // Slow ash and a luminous core, with a quicker fountain in front.
 for(let i=0;i<16;i++){
  const q=mod((15-i)/16+t*.25,1),x=R(54*q*q+4*sin(11*q+t)),h=-R(80*q),r=R(6+21*q);
  c.globalAlpha=cap((1-q)*4,0,1);
  ball(x,h,r,33);ball(x+2,h-3,r-2,32);ball(x+r-3,h+3,R(r*.55),32);
  if(q<.46)ball(x-2,h+5,R(r*.8),34)
 }
 c.globalAlpha=.21;ball(0,-1,32+R(13*jet),36);
 c.globalAlpha=.4;ball(0,-2,23+R(8*jet),46);
 c.globalAlpha=1;
 for(let i=0;i<13;i++){
  const a=sin(t*5+i*16),b=sin(t*11+i*3),x=2*i-12;
  const h=(14+32*jet)*(1-abs(x)/17)*(.85+.24*a+.13*b);
  poly(35,x-5,0,x-4,h*-.41,x+R(5*a),-h,x+3,-h*.46,x+6,0);
  poly(36,x-4,0,x+R(3*a),-h*.81,x+5,0);
  poly(46,x-3,0,x+R(2*b),-h*.56,x+4,0)
 }
 // A bright central column breaking into three plumes.
 for(let j=-1;j<=1;j++){
  const h=R((9+32*jet)*(1-.32*abs(j))*(.86+.13*sin(10*t+5*j)));
  const x=6*j,b=x+R(4*sin(t*6+j)+10*j*jet);
  poly(36,x-6,0,x-4,-h*.44,b-3,-h,b+2,-h*.74,x+6,0);
  poly(46,x-4,0,x-2,-h*.32,b,-h*.94,x+4,0);
  poly(47,x-2,0,b,-h*.6,x+3,0);
  ball(b,-h-3,1,46)
 }
 for(let j=0;j<29;j++){
  const f=mod(t*.84+rand(j+9),1),side=j%2?1:-1;
  const dx=side*(24+rand(j+3)*55),peak=12+rand(j+17)*20+20*Math.pow(.5+.5*sin((t-f/.84)*2.2),2);
  const Y=k=>R(-4*peak*k*(1-k)+k*k*34);
  const x=side*4+R(dx*f),b=Y(f),r=j%4===0?2:1;
  line(x,b,x-R(dx*.047),Y(f-.047),35,r);ball(x,b,r,36);
  box(x,b-1,r,2,j%3?46:47)
 }
 blit(mountain,-108,-4);
 const paths=[[[ -9,1],[-19,11],[-21,20],[-37,29],[-38,35],[-58,43],[-78,54],[-98,60]],
 [[1,1],[-4,12],[1,16],[-8,26],[-6,32],[-18,41],[-15,45],[-31,54],[-43,60]],
 [[11,1],[21,12],[18,19],[33,31],[39,31],[43,38],[63,45],[70,51],[93,60]]];
 for(let j=0;j<3;j++){
  const p=paths[j];
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1],[x,z]=p[i],w=i<3||j===1?5:3;
   line(a-2,b,x-2,z,35,w+2);line(a-1,b,x-1,z,36,w);
   line(a,b,x,z,46,w-2)
  }
  for(let k=0;k<5;k++){
   const f=mod(t*.61+j*.24+k*.2,1)*(p.length-1),m=F(f),[a,b]=p[m],[x,z]=p[m+1];
   line(a+(x-a)*(f-m),b+(z-b)*(f-m),a+(x-a)*(f-m+.2),b+(z-b)*(f-m+.2),47,2)
  }
 }
 oval(0,1,17,4,36);oval(0,0,15,3,46);oval(0,-1,11+R(2*power),1,47);
 c.restore();
 c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#ed9989';c.globalAlpha=.24;c.fillRect(0,0,256,184);c.restore();c=target;
 c.drawImage(magma,cx-128,y-65);
 // Moving crust over a hot lake with small rising bubbles.
 c.save();c.globalAlpha=.78;
 for(let i=0;i<46;i++){
  const x=mod(i*73-t*(8+i%7)-d*.12,viewW+45)-24,b=y+103+mod(i*7,20);
  box(x,b,9+i%12,2,i%3===0?34:36);box(x+1,b,5+i%10,1,i%3===0?35:46);
  if(i%6===0){const q=mod(t*.91+rand(i),1);oval(x,b,4,R(3*sin(q*3.14)),36);box(x-1,b-9*sin(q*3.14),2,2,47)}
 }
 c.restore()
}

// One animal in the bay. The tide hides the roots of the arms and the mantle.
const beast=sprite(222,120,()=>{}),beastInk=beast.getContext('2d');
function octopus(cx,y,t){
 const target=c;c=beastInk;c.clearRect(0,0,222,120);
 const breathe=sin(t*2.1),dive=Math.pow(.5+.5*cos(t*1.12+1.25),6);
 const sea=104,head=R(64+3*breathe+13*dive),look=sin(t*1.3)>.75?1:-2;
 c.save();c.beginPath();c.rect(0,0,222,sea);c.clip();
 c.translate(111,0);
 function arm(side,front){
  const phase=t*1.98+side*1.62+front*2.3;
  const flex=sin(phase),swing=cos(phase);
  const apex=(front?78:39)+(front?8:13)*flex+16*dive+(side===1?0:5);
  const X=(front?44:75)+(front?4:10)*swing;
  const points=[];
  function curl(x0,y0,x1,y1,x2,y2,x3,y3,count,start,end){
   for(let i=0;i<=count;i++){
    let u=i/count,v=1-u;
    const blend=(a,b,m,n)=>R(a*v*v*v+3*b*v*v*u+3*m*v*u*u+n*u*u*u);
    points.push([blend(x0,x1,x2,x3),blend(y0,y1,y2,y3),R(start*v+end*u)])
   }
  }
  curl(front?7:34,113, X+5,110, X-34,apex+9,X-5,apex,40,11,5);
  const reach=front?0:Math.pow(.5+.5*sin(phase+1.3),2);
  curl(X-5,apex,X+16,apex-8,X+19+6*flex,apex+18-26*reach,X+5+14*reach,apex+19-32*reach,23,5,3);
  curl(X+5+14*reach,apex+19-32*reach,X-5+27*reach,apex+20-39*reach,X-4+23*reach,apex+7-32*reach,X+4+3*flex+8*reach,apex+10-35*reach,11,3,1);
  c.save();c.scale(side,1);
  for(const [x,b,r] of points)ball(x,b,r,56);
  for(const [x,b,r] of points)ball(x,b-1,Math.max(0,r-1),57);
  for(const [x,b,r] of points)ball(x-1,b-2,Math.max(0,r-2),front?58:34);
  for(let j=4;j<points.length-3;j+=4){
   const [x,b,r]=points[j],[a,l]=points[j-2],[h,k]=points[j+2];
   const dist=Math.hypot(h-a,k-l)||1;
   const X=x-R((k-l)*(r-2)/dist),Y=b+R((h-a)*(r-2)/dist);
   const size=r>6?2:1;ball(X,Y,size,39);if(size>1)px(X,Y,59)
  }
  c.restore()
 }
 for(const s of [-1,1])arm(s,0);
 // Smooth crown, temple spots, and a frown that blinks and tracks Gecko.
 oval(0,head+5,30,31,56);oval(0,head+3,29,30,57);
 oval(-2,head-1,26,25,58);oval(-6,head-5,21,20,59);
 oval(1,head+2,25,21,58);oval(-10,head-19,5,2,39);ball(-18,head-15,2,39);
 oval(0,head+24,33,16,57);
 for(const s of [-1,1]){
  for(const [a,b,r] of [[19,-9,3],[23,-4,1],[15,-5,1]])ball(s*a,head+b,r,59);
  const eye=s*13,b=head+10;
  if(mod(t+.6,3.8)<.13){line(eye-7,b-2*s,eye+7,b+2*s,56,3);continue}
  oval(eye,b,11,10,56);oval(eye,b,9,8,47);
  oval(eye+look,b,4,7,56);box(eye+look-2,b-4,3,3,55);
  poly(57,eye-s*11,b-13,eye+s*11,b-13,eye+s*11,b-9,eye-s*11,b-2);
  line(eye-s*10,b-3,eye+s*9,b-10,56,2)
 }
 oval(0,head+23,7,5,59);oval(0,head+24,4,3,56);
 for(const s of [-1,1])arm(s,1);
 c.restore();
 for(const x of [47,75,109,141,175]){
  const b=sea+R(1.6*sin(t*4.5+x));
  oval(x,b,17,2,19);box(x-15,b-1,31,1,14);box(x-9,b,13,1,55);
  for(let i=0;i<4;i++){
   const f=mod(t*1.22+i*.25+rand(x),1);
   box(x+(i%2?1:-1)*(8+10*f),b-1-(4+3*i)*4*f*(1-f),2,2,14)
  }
 }
 for(let i=0;i<15;i++)box(mod(i*31+t*7,152)+32,108+mod(i,5),5+mod(i,12),1,i%2?14:19);
 c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.31;c.fillStyle=air[0];c.fillRect(0,0,222,120);c.restore();c=target;
 c.drawImage(beast,cx-111,y)
}

function alpine(x,y,s){
 const d=(color,...pts)=>poly(color,...pts.map((a,i)=>i%2?y+R(a*s):x+R(a*s)));
 d(62,-87,0,-30,-46,-14,-55,-3,-73,6,-70,25,-43,32,-40,84,0);
 d(10,-68,0,-26,-24,-9,-39,-1,-58,6,-70,23,-41,34,-36,78,0);
 d(9,-48,0,-17,-22,-24,-7,0,-33,4,-22,11,-36,20,-12,27,-19,22,-33,61,0);
 d(55,-54,-25,-29,-46,-15,-56,-3,-73,6,-70,28,-39,35,-36,45,-27,26,-35,30,-25,15,-37,10,-31,1,-53,-6,-33,-9,-44,-32,-18,-21,-40);
 d(63,2,-65,6,-70,21,-48,16,-49,24,-34,12,-44,10,-40)
}
function pine(x,y,s){
 box(x-1,y-16*s,3,17*s,16);
 for(let i=0;i<3;i++){
 let w=R((11-i*2)*s),top=R(y-(19+i*9)*s),low=top+R(17*s);
 poly(8,x-w,low,x,top,x+w,low,x+1,low-2);
 poly(62,x-w,low-4,x,top-2,x+w,low-4,x,low-7);
 poly(55,x-w+2,low-6,x,top-2,x+3,low-9,x,low-11,x-2,low-8,x-2,low-10)
 }
}
function gondola(x,y){
 box(x-5,y,10,2,3);line(x,y,x-2,y+7,1,2);
 stripe(x-11,y+7,21,17,1);stripe(x-10,y+8,19,15,35);box(x-8,y+10,15,7,16);
 for(let j=0;j<3;j++){box(x-8+j*5,y+10,4,6,12);box(x-8+j*5,y+10,2,3,55)}
 box(x-9,y+19,17,1,38);box(x-9,y+6,17,2,55)
}
function frost(){
 bands(0,8,17,9,34,10,60,11,84,12,102,14);
 
 puff(41,65,86,4,63,12);puff(233,51,77,6,63,12);
 hills(88,14,9,1.5);hills(100,11,10,2.4);
 hills(106,9,63,3);for(let i=0;i<30;i++)pine(i*12,117,.23+rand(i*7)*.43);
 

 for(let [x,y,s] of [[8,124,1.45],[26,126,.7],[165,120,.77],[239,119,.91],[300,120,1.34],[316,120,1.86]])pine(x,y,s);
 sparkleField(19,54,25,113,63,55);

}


function crest(x,y,s){
 const d=(color,...pts)=>poly(color,...pts.map((a,i)=>i%2?y+R(a*s):x+R(a*s)));
 d(18,-63,5,-26,-13,-13,-35,0,-45,16,-42,26,-31,15,-34,7,-30,3,-18,10,-9,24,-5,44,5);
 d(19,-54,3,-27,-11,-10,-34,2,-39,-8,-27,-13,-11,-31,-4);
 d(17,-24,5,-15,-5,-4,-25,10,-35,22,-35,6,-29,4,-19,13,-7,27,-4,41,4);
 d(61,-56,-1,-35,-9,-16,-34,1,-46,17,-43,29,-31,14,-35,-3,-31,-6,-22,-12,-25,-22,-14,-29,-14);
 d(55,-30,-14,-17,-35,-3,-45,5,-47,18,-44,27,-34,16,-39,8,-35,0,-40,-7,-32,-10,-35,-19,-25);
 ball(x+R(30*s),y-29*s,1,55);ball(x+R(24*s),y-24*s,1,55)
}
function coral(x,y,n){
 const stem=(dx,dy,X,Y)=>{line(x+dx,y+dy,x+X,y+Y,n,3);px(x+X,y+Y,n+1)};
 stem(0,0,0,-18);stem(0,-6,8,-12);stem(8,-12,8,-19);stem(-6,-16,-6,-11);stem(-6,-11,0,-9);stem(0,-14,4,-20)
}
// Storm coast. Split the rain and foam into cached pixel layers. All weather
// is painted before the track, HUD, collectibles and karts.
ink.push(...('0c1531 111e40 17294d 203661 2a4571 395586 49699a 668aba 94b8dc b9e9fa e3fbff 142c52 163968 18507a 20668b 418aab 68acc3 90c3d0 273653 454977 626da1 a299ca 959aca 7d9dc4').split(' ').map(h=>'#'+h));
function ocean(){
 bands(0,64,15,65,27,66,44,67,56,68,67,69,77,70,82,71,86,75,96,76,114,66,139,65);
 // A band of distant cliffs dissolving in the spray.
 for(let l=0;l<2;l++){
  for(let x=0;x<320;x++){
   const high=R(87+l*4-abs(7*cos(x*.037+l)+7*sin(x*.059)+3*sin(x*.18+l)+2*cos(x*.31)+1.5*rand(F(x/3))));
   box(x,high,1,90+l*4-high,l?67:68);
  }
 }
 for(let i=0;i<82;i++)box(rand(i+1)*320,94+rand(i+81)*27,2+rand(i+37)*16,1,i%4?77:78)
}
const stormBank=sprite(480,96,()=>{
 // Shelves of rain clouds lit along the bottom edge.
 for(let band=0;band<3;band++){
  for(let j=-1;j<16;j++){
   const x=R(j*35+rand(j+11)*14),y=R(54-band*19+sin(j*2.37)*7+rand(7*j)*6);
   const col=[68,66,65][band];
   for(let z=0;z<3;z++){
    const dx=x+z*9,dy=y+R(5*sin(j*5+z*3)),r=12+R(rand(j*2+z)*10);
    oval(dx,dy,r,6,col+1);oval(dx-3,dy-2,r+1,7,col);box(dx-r,0,2*r,dy,col);
    box(dx-r-4,dy+4,r+7,1,col+1)
   }
  }
 }
});
const squalls=[0,1,2].map(l=>sprite(192,160,()=>{
 for(let i=0;i<[158,68,27][l];i++){
  const n=i+l*254,x=F(rand(n+412)*192),y=F(rand(n+254)*160),h=3+3*l+F(4*rand(n+590));
  for(let j=0;j<h;j++)px(mod(x-F(j*.44),192),mod(y+j,160),l===0?72:l===1?73:74)
 }
}));
function saltRain(t,y,d){
 if(reduced)return;
 c.save();
 const extent=Math.min(viewH,y+163);
 for(let l=0;l<3;l++){
  const drift=t*(99+60*l);
  c.globalAlpha=[.19,.24,.33][l];
  const left=-mod(R(drift*.44+d*(.07+l*.09)),192),top=mod(R(drift),160)-160;
  for(let x=left;x<viewW;x+=192)for(let a=top;a<extent;a+=160)blit(squalls[l],x,a)
 }
 c.restore()
}
function lightning(t,y,cx){
 if(reduced)return;
 const period=6.8,cycle=F(t/period),age=mod(t,period);
 const x=R(cx+(cycle%2?-.33:.315)*viewW);
 const fade=cap(Math.min(age/.11,(.95-age)/.79),0,1);
 if(!fade)return;
 c.save();
 const base=y+8;
 c.globalAlpha=fade*.026;
 for(let r=1;r<11;r++)oval(x,base+28,9*r,7*r,72);
 function bolt(a,b,len,dir,side=false){
  let u=a,v=b;
  for(let j=0;j<len;j++){
   const p=u+dir*R(rand(16*j+cycle*17+len)*11-3)+(j%4===2?-dir*6:0),q=v+3+F(5*rand(11*j+cycle));
   c.globalAlpha=fade*(side?.09:.23);line(u-1,v,p-1,q,71,side?2:3);
   c.globalAlpha=fade*(side?.47:.91);line(u,v,p,q,side?73:74);
   if(!side&&(j===2||j===6))bolt(p,q,9-j,-dir,true);
   u=p;v=q
  }
 }
 bolt(x,base,14,cycle%2?1:-1);c.restore()
}
function stormCoast(d,t,y,cx){
 const {far}=backdrop(3),W=viewW;
 const pass=(img,spd,h)=>{let x=-mod(R((reduced?0:d)*spd),img.width);for(;x<W;x+=img.width)blit(img,x,h)};
 box(0,0,W,viewH,64);
 pass(far,.084,y);
 pass(stormBank,.108,y-1);
 if(y>32){
  c.save();
  for(let z=0;z<3;z++){
   c.globalAlpha=.17+.1*z;
   const left=mod(R((reduced?0:d)*(.10+z*.02))+z*131,480);
   for(let x=-left;x<W;x+=480)blit(stormBank,x,y-49-z*39)
  }c.restore()
 }
 lightning(t,y,cx);
 harbour(cx,y,t);surf(t,y);
 saltRain(t,y,d)
}


function ringworld(x,y,r,colors,ring){
 for(let j=-r;j<=r;j++){
 let dx=F(Math.sqrt((r+.25)**2-j*j));
 for(let i=-dx;i<=dx;i++){
  let d=(i*.28+j)/r;
  let v=d<-.72?1:d<-.54?0:d<-.34?1:d<-.21?2:d<.22?1:d<.38?2:d<.48?1:2;
  if((i-r*.4)**2+(j-r*.36)**2>(r*1.25)**2)v=0;
  if((i+r*.45)**2+(j+r*.32)**2>(r*1.13)**2)v++;
  px(x+i,y+j,colors[v])
 }
 }
 if(ring)for(let i=-R(r*1.65);i<=R(r*1.65);i++){
 let a=Math.sqrt(Math.max(0,1-(i/(r*1.65))**2)),d=R(.4*r*a),b=y-R(i*.33);
 if(abs(i)>r)box(x+i,b-d,1,2,45);
 box(x+i,b+d,1,r>20?4:2,ring);px(x+i,b+d,7)
 }
}
function shard(x,y,r,hi,mid,lo){
 poly(mid,x-r,y,x-r+2,y-r*2,x+3,y-r*3,x+r,y-r*2+2,x+r,y);poly(lo,x,y-r*2,x+r,y-2*r+2,x+r,y,x-1,y);
 poly(hi,x-r+2,y-r*2,x+3,y-r*3,x,y-r*2+3,x-r,y-3)
}
function satellite(x,y){
 line(x-17,y+6,x+17,y-6,4,2);
 for(let n of [-1,1]){let u=x+n*12,v=y-n*5;poly(8,u-7,v-2,u+5,v-6,u+7,v+2,u-5,v+6);line(u-7,v-2,u+5,v-6,62);line(u-6,v+2,u+6,v-2,10);line(u-1,v-4,u+1,v+3,10)}
 stripe(x-5,y-6,11,12,4);box(x-5,y-4,9,7,63);box(x-1,y-4,4,7,45);
 line(x-2,y-4,x-6,y-11,6);line(x-10,y-7,x-1,y-12,7,2);px(x-8,y-14,35)
}
function starscape(b){
 if(!b)bands(0,0,18,1,39,56,66,57,83,58,99,59,114,56);
 else bands(0,0,19,1,47,16,61,17,80,18,91,19,101,20,108,25);
 sparkleField(21,76,1,95,b?12:62,7);

 hills(101,11,b?26:56,2);hills(111,8,b?24:1,1);
 for(let [x,y,r] of [[14,119,10],[29,122,5],[122,129,6],[216,122,8],[229,117,4],[314,124,12]])shard(x,y,r,...(b?[20,26,24]:[58,57,56]));

}
function miniPalm(x,y,d){
 for(let j=0;j<19;j++)box(x+R(j*j*.014*d),y-j,3,1,j%3?42:44);
 const p=x+5*d;
 for(let [dx,dy] of [[-12,-4],[-10,5],[-5,8],[4,-8],[10,-3],[13,4],[5,8]]){
 for(let j=0;j<10;j++){let u=j/9;box(p+dx*u,y-18+dy*u-3*sin(Math.PI*u),2,2+R(sin(Math.PI*u)*2),25);px(p+dx*u,y-18+dy*u-3*sin(Math.PI*u),28)}
 }
 ball(p,y-16,2,42)
}
function islandIcon(i,x,y){
 let col=[28,42,55,20,58,25][i];
 oval(x,y+3,25,7,17);oval(x,y+1,24,7,7);oval(x,y,23,7,1);oval(x,y-1,22,6,col);
 if(!i){oval(x,y,17,4,54);miniPalm(x-9,y,1);miniPalm(x+10,y,-1);ball(x+4,y-2,4,27);ball(x+2,y-4,2,28)}
 if(i===1){cone(x,y,.29);for(let k=0;k<3;k++)ball(x+k*2,y-21-3*k,1+k,3);px(x-4,y-22,35)}
 if(i===2){alpine(x,y-1,.30);pine(x-16,y,.39);pine(x+12,y+1,.5)}
 if(i===3){blit(beacon,x-23,y-27,.30);crest(x+9,y-2,.24);gleam(x,y-22,47,2)}
 if(i===4){shard(x-15,y,4,59,57,56);ringworld(x+1,y-13,11,[39,59,58,57],46);gleam(x+16,y-22,7,1)}
 if(i===5){shard(x-14,y,4,21,20,24);shard(x+13,y,6,21,20,24);blit(gemIcon,x-8,y-19);gleam(x+7,y-19,55,1)}
}

function cup(x,y){
 for(let s of [-1,1]){oval(x+11*s,y+6,6,6,0);oval(x+11*s,y+6,5,5,46);oval(x+11*s,y+6,3,3,1)}
 box(x-3,y+16,7,9,0);box(x-1,y+15,3,9,46);
 stripe(x-10,y+22,21,5,0);box(x-8,y+22,17,2,45);
 poly(0,x-13,y-2,x+13,y-2,x+11,y+9,x+5,y+17,x,y+19,x-6,y+16,x-11,y+9);
 poly(46,x-12,y-1,x+12,y-1,x+10,y+8,x+4,y+15,x,y+17,x-5,y+15,x-10,y+8);
 poly(45,x+10,y,x+12,y,x+10,y+8,x+4,y+15,x,y+17,x+4,y+8);
 box(x-11,y,22,2,7);box(x-8,y+4,2,4,7);text('1',x,y+5,41)
}
function checker(x,y,w,h,n,m){for(let j=0;j<h;j++)for(let i=0;i<w;i++)box(x+i*6,y+j*6,6,6,(i+j)%2?n:m)}

// Aerial perspective applies only to background planes. Road and actors use the full palette.
const air=['#95dce0','#d58582','#a2d6ec','#233660','#866ba4','#5496ad'];
const strength=[.41,.32,.39,.10,.41,.42];
const layers=[];
function backdrop(n){
 if(layers[n])return layers[n];
 const base=sprite(320,180,()=>{
   if(!n){blit(baySky,0,0);blit(clouds[0],4,48);blit(clouds[2],100,68);blit(isles[0],31,51);blit(isles[1],174,51);blit(bank,0,111);return}
   if(n===1)valley();if(n===2)frost();if(n===3)ocean();if(n>3)starscape(n===5)
 });
 // Cache the muted, mirrored panorama. No per-frame image filtering on phones.
 const far=sprite(640,180,()=>{blit(base,0,0);c.save();c.translate(640,0);c.scale(-1,1);blit(base,0,0);c.restore();
 c.fillStyle=air[n];c.globalAlpha=strength[n];c.fillRect(0,0,640,180);c.globalAlpha=1});
 const near=sprite(640,180,()=>{
   if(!n){
    blit(trees[0],12,58,.58);blit(stall,478,82);blit(trees[1],554,69,.51)
   }else if(n===1){
    for(let i=0;i<6;i++){
     const x=387+20*i;line(x,101,x+18,119,32,2);line(x+18,101,x,119,32,2);box(x,99,3,28,32);box(x,99,1,28,42)
    }
    box(384,98,126,3,32);box(384,97,126,1,44);
    for(let j=0;j<16;j++)box(385+j*8,96,4,2,40);
    for(let j=0;j<2;j++){const x=421+j*21;ball(x,94,3,32);ball(x+10,94,3,32);poly(32,x-5,84,x+15,84,x+12,94,x-1,94);box(x-4,85,18,2,43);for(let k=0;k<3;k++)ball(x+k*5,84,3,32)}
    for(const x of [38,327,542]){
     poly(32,x-33,148,x-14,106,x,95,x+13,100,x+27,139);
     poly(33,x-14,106,x,95,x+5,98,x-10,118)
    }
   }else if(n===2){
    for(let x of [22,168,201,415,532,564,580])pine(x,124,.65+rand(x)*.72)
   }else if(n===3){
    for(let x of [19,258,467,522]){coral(x,129,25);coral(x+14,134,17)}
   }else for(let x of [68,193,336,545,577])shard(x,131,6+F(rand(x)*7),...(n===4?[58,57,56]:[20,26,24]));
   c.globalCompositeOperation='source-atop';c.fillStyle=air[n];c.globalAlpha=strength[n]-.09;c.fillRect(0,0,640,180);
 });
 return layers[n]={far,near}
}
// Keep moving landmarks attached to the same panorama as the still scenery.
// Render in the original palette, then apply the sky tint only to painted pixels.
const airLayer=sprite(320,180,()=>{}),airCtx=airLayer.getContext('2d');
function landmarks(n,t){
 if(n===0){
  seaGlints(t,98,320);
  boat(61+R(16*sin(t*.42)),103,t);
  gulls(t,mod(t*8+110,359)-32,41);
  blit(clouds[1],mod(19-t*3,400)-58,31)
 }else if(n===3){
  gulls(t,mod(155+t*7,357)-31,50);boat(53+R(13*sin(t*.48)),83,t);
 }else {
  for(let i=0;i<25;i++){
   const glow=sin(t*2.1+i*4);
   if(glow>.73)gleam(mod(11+i*71,320),7+mod(i*47,76),glow>.95?7:62,glow>.95?1:0)
  }
 }
}
// The lift runs in one direction, independently of the mirrored mountain tiles.
const cabin=sprite(26,26,()=>{
 gondola(13,0);
 c.globalCompositeOperation='source-atop';c.globalAlpha=.33;c.fillStyle=air[2];c.fillRect(0,0,26,26)
});
function cable(t){
 const height=72;
 c.save();c.globalAlpha=.7;box(0,height,viewW,1,8);c.restore();
 for(let x=mod(86-R(t*16),154)-154;x<viewW+14;x+=154)blit(cabin,x-10,height,.81)
}

// A travelling swell steepens, pitches a lip over the face, then collapses.
// Cubic contours are sampled on the same grid as the rest of the background.
function waterline(col,x,y,...segs){
 const pts=[x,y];
 for(const [a,b,d,e,X,Y] of segs){
  for(let j=1;j<=13;j++){
   const u=j/13,v=1-u;
   pts.push(x*v**3+3*a*v*v*u+3*d*v*u*u+X*u**3,y*v**3+3*b*v*v*u+3*e*v*u*u+Y*u**3)
  }
  x=X;y=Y
 }
 poly(col,...pts)
}
const breakers=[];
function waveFrame(index){
 if(breakers[index])return breakers[index];
 const u=index/112;
 const ease=(a,b)=>{const f=cap((u-a)/(b-a),0,1);return f*f*(3-2*f)};
 const rise=ease(0,.46),fall=ease(.61,.97),throwOut=ease(.29,.65),crash=ease(.48,.74);
 const h=12+49*rise-49*fall,tip=12+37*throwOut,drop=4+crash*(h-6),open=1-fall;
 const lip=-h+drop;
 return breakers[index]=sprite(288,112,()=>{
  c.save();c.translate(157,86);
  // Long back slope and hollow underside of the curling crest.
  waterline(75,-157,1,[-71,-4,-55,-h+4,-8,-h],[16,-h-3,tip,-h+3,tip,lip],
    [tip-9,lip-6,-4,-h+9,1,-h*.47],[6,-8,32,-3,94,0],[99,1,115,2,129,3],
    [50,15,-102,15,-157,1]);
  waterline(76,-154,1,[-80,-4,-53,-h+3,-8,-h],[12,-h-2,tip,-h+3,tip,lip],
    [tip-2,lip-10,10,-h+2,-3,-h*.71],[-22,-h*.34,8,-6,42,1],[-27,3,-86,3,-154,1]);
  waterline(77,-141,1,[-74,-6,-56,-h+5,-9,-h],[7,-h-3,tip-2,-h+4,tip,lip],
    [tip-7,-h+6,4,-h+4,-12,-h*.7],[-37,-h*.26,-11,-6,14,0],[-12,3,-85,3,-141,1]);
  waterline(78,-123,-1,[-70,-7,-55,-h+2,-9,-h],[6,-h-3,tip-3,-h+4,tip,lip],
    [tip-7,-h+1,0,-h+3,-16,-h*.72],[-34,-h*.43,-35,-h*.15,-13,-1],
    [-51,-4,-72,-6,-123,-1]);
  // Flow lines arc around the barrel, following the lip as it folds.
  for(let k=0;k<4;k++){
   const a=-19-8*k-5*sin(12*u+k),b=-h*(.79-k*.068);
   waterline(k%2?80:79,a-37,-3,[a-9,-h*.21,a-12,b+8,a+8,b],
    [a-16,b+7,a-13,-h*.3,a-37,-3])
  }
  waterline(79,-86,-h*.21,[-58,-h*.48,-42,-h-2,-5,-h-2],
    [tip-7,-h-4,tip+4,-h*.77,tip+2,lip],
    [tip-6,lip-5,tip-9,-h+2,-2,-h+5],[-35,-h+3,-54,-h*.49,-86,-h*.21]);
  // Whitewater follows the leading edge, not the sheltered face.
  waterline(81,-69,-h*.43,[-46,-h*.85,-32,-h-5,1,-h-2],
    [tip-9,-h,tip+4,-h*.8,tip+2,lip+2],
    [tip-6,lip-6,tip-6,-h+1,3,-h+2],[-27,-h+1,-40,-h*.78,-69,-h*.43]);
  for(let j=0;j<27;j++){
   const f=j/27,a=1-f;
   const x=R(-40*a*a+2*5*f*a+tip*f*f),y=R(-h+(.14*h*a*a)+(lip+h)*f**4);
   const r=1+R(1.4+1.15*sin(16*u+j*7));
   oval(x,y-1,r+1,r,j%4?81:72)
  }
  // Wind strips spray off the crest and back across the shoulder.
  for(let j=0;j<27;j++){
   const v=mod(u*3+rand(j),1),x=-9-55*v+rand(j+3)*14;
   const y=-h+3-(8+10*rand(j+5))*4*v*(1-v)*rise*open;
   if(v<.85&&h>20)box(x,y,1+R(4*(1-v)),j%3?1:2,55)
  }
  const splash=ease(.64,.75)*(1-ease(.82,1));
  for(let j=0;j<28;j++){
   const f=mod(rand(j*17)+2*u,1),x=tip-9+(25+38*splash)*f;
   const y=-3-4*f*(1-f)*splash*(6+19*rand(j*4+7));
   if(splash>.01)ball(x,y,R((1-f)*splash*4)+1,j%3?55:63);
  }
  for(let j=0;j<17;j++){
   const v=mod(j/17+u,1),x=tip-13+v*80;
   box(x,-1+3*sin(v*11),R(7*(1-v))+2,1+R(splash*3),j%2?72:79)
  }
  c.restore();
  c.globalCompositeOperation='source-atop';c.globalAlpha=.31;
  c.fillStyle=air[3];c.fillRect(0,0,288,112)
 })
}
// One summit, with ridges radiating from a shallow crater rim.
const fuji=sprite(256,96,()=>{
 c.translate(128,0);
 poly(9,-128,85,-93,72,-66,58,-43,42,-24,22,-11,4,-6,5,-3,3,6,5,11,4,28,26,47,44,70,60,95,73,127,84,127,96,-128,96);
 poly(10,-125,85,-68,58,-45,42,-22,20,-11,4,-4,5,-24,40,-45,56,-60,61,-82,76);
 poly(12,-87,70,-51,47,-29,28,-20,21,-39,47,-59,58);
 poly(8,3,10,24,26,49,48,81,68,115,83,81,77,54,64,65,76,38,63,42,76,18,50,9,47);
 poly(8,-68,79,-28,52,-11,36,-15,54,-8,46,0,25,4,44,-1,71,-10,65,-29,77,-19,60);
 poly(10,-19,27,-8,10,-4,12,-6,22,-23,48,-37,56);
 poly(10,16,20,37,40,58,56,49,52,83,75,57,63,43,53,38,53,29,42);
 poly(55,-59,54,-42,40,-25,22,-11,4,-6,5,-3,3,6,5,11,4,28,26,48,45,61,55,42,44,47,52,27,35,31,46,15,31,21,51,5,28,1,41,-2,25,-15,45,-11,28,-30,45,-24,32,-47,53,-37,39);
 poly(63,2,6,11,4,28,26,48,45,30,33,34,40,20,26,24,36,10,22,12,33,3,20,1,31,-1,19,-10,31,-4,14,6,20);
 poly(7,-34,32,-11,4,-6,5,-3,3,6,5,-4,8,-14,20,-14,15);
 for(const [a,b,l] of [[-35,42,9],[-20,42,7],[34,46,10],[17,44,4],[-56,56,8],[49,51,9],[-7,37,6]])line(a,b,a+Math.sign(a)*l,b+l,62);
 // A pale fog bank separates the snow line from the foothills.
 poly(8,-128,80,-93,73,-65,77,-38,74,-19,80,20,75,35,70,58,69,92,77,127,71,127,96,-128,96);
 poly(10,-128,89,-89,81,-51,84,-25,81,5,85,40,78,85,84,127,82,127,96,-128,96);
 for(let j=0;j<28;j++){
  const x=R(rand(j+8)*206)-103, b=70+R(rand(j+12)*18);
  box(x,b,6+R(22*rand(4*j)),1,j%4?9:62)
 }
 poly(62,-128,86,-70,91,28,86,74,88,127,83,127,96,-128,96);
 poly(63,-128,91,-40,90,19,94,127,89,127,96,-128,96);
 c.globalCompositeOperation='source-atop';c.globalAlpha=.24;c.fillStyle=air[2];c.fillRect(-128,0,256,96)
});
function snowPeak(cx,y,t){
 c.save();c.translate(0,y);
 const sunX=R(viewW*.785);
 c.globalAlpha=.78;ball(sunX,47,17,37);ball(sunX,46,15,38);box(sunX-18,54,44,1,39);
 c.translate(cx,0);c.globalAlpha=1;blit(fuji,-128,26);
 c.globalAlpha=.72;
 for(const [x,b,w,dir] of [[-80,71,60,1],[55,64,39,-1],[-17,92,88,-1]]){
  const a=x+R(13*sin(t*.5+dir*b));
  box(a,b,w,2,63);box(a+8,b-2,w-16,2,55);box(a+13,b+4,w-5,1,63);
  box(a-9,b,6,1,55)
 }
 c.restore()
}
const beacon=sprite(152,87,()=>{
 c.translate(76,0);
 // Basalt point, lantern keeper's house and red bands on the tower.
 poly(16,-76,85,-53,76,-46,71,-30,69,-21,61,14,61,32,66,44,74,69,83,74,87,-76,87);
 poly(17,-64,82,-39,71,-21,64,14,63,26,70,12,68,-8,73,-17,70,-29,79,-38,77);
 poly(26,-39,69,-20,61,12,61,30,65,40,70,21,68,-3,66,-17,68);
 box(14,53,18,12,63);box(15,53,12,12,7);poly(34,11,55,19,47,28,47,35,55);
 box(17,57,3,4,17);box(23,57,3,8,17);
 for(let j=0;j<39;j++){
  const w=7+F(j/8),b=23+j,red=F((j+4)/9)%2;
  box(-w-1,b,2*w+3,1,16);box(-w,b,w*2+1,1,red?33:69);
  box(-w,b,w+4,1,red?34:71);box(-w,b,2,1,red?35:72)
 }
 for(const j of [30,47])box(-2,j,3,5,16);
 stepped(-3,55,6,8,16,1);box(-15,62,30,2,16);
 box(-8,11,17,12,16);box(-6,12,13,9,46);box(-4,13,9,8,47);
 for(let j of [-4,3])box(j,12,1,9,43);
 box(-12,21,25,3,16);box(-11,21,23,1,63);
 box(-1,1,2,7,16);poly(34,-11,12,-3,5,3,5,11,12);poly(35,-10,11,-2,5,2,5,4,11);
 box(-10,11,21,1,16);box(-14,64,29,1,62)
});
function harbour(cx,y,t){
 c.save();c.translate(R(cx),y+19);
 const beam=sin(t*1.3+.49),to=R(beam*249);
 for(let j=0;j<4;j++){
  c.globalAlpha=.068+j*.028;
  const w=19-4*j;
  poly(j===3?47:54,0,14,to,16-w,to,16+w,0,19)
 }
 c.globalAlpha=1;
 blit(beacon,-76,0);
 c.globalAlpha=.31;c.fillStyle='#3a4694';c.fillRect(-6,12,13,9);
 c.globalAlpha=.23;ball(0,16,12,53);ball(0,16,8,47);
 c.globalAlpha=1;
 box(-4,13,9,7,47);gleam(0,16,55,3+R(3*(1-abs(beam))));
 box(23,57,2,3,53);box(-1,31,2,3,53);box(-1,48,2,3,53);box(17,57,3,4,47);
 c.restore()
}

// Cache the two skies' centrepieces. Draw near and far halves of the rings
// on opposite sides of the disc so that the ring gaps stay transparent.
const saturn=sprite(188,104,()=>{
 c.translate(94,52);
 function ring(front){
  for(let x=-91;x<=91;x++)for(let y=-42;y<=42;y++){
   const depth=y+x*.29;
   if((depth>=0)!==front)continue;
   const r=Math.sqrt(x*x+(depth/.276)**2);
   if(r<52||r>90||r>77&&r<80||r>85&&r<87)continue;
   const shade=front?[55,39,46,37,59,39,7,45,7]:[39,45,44,34,57,45,38,44,39];
   px(x,y,shade[r<54?0:r<58?1:r<62?3:r<65?4:r<69?2:r<75?5:r<77?6:r<83?7:8])
  }
 }
 ring(false);
 for(let j=-40;j<=40;j++)for(let i=-40;i<=40;i++){
  if(i*i+j*j>40.3**2)continue;
  const z=Math.sqrt(Math.max(0,1600-i*i-j*j));
  const b=F(j+i*.29+.14*z);
  const light=(.59*z-.52*i-.57*j)/40;
  const shade=light<-.22?4:light<.04?3:light<.26?2:light<.58?1:0;
  let row=[38,37,59,58,57];
  if(b<-30||b>=-22&&b<-18||b>=-9&&b<2||b>=27)row=[39,38,37,59,57];
  if(b>=-27&&b<-25||b>=-14&&b<-11||b>=7&&b<10||b>=22&&b<24)row=[37,59,58,57,56];
  if(b>=12&&b<16||b===-3)row=[7,39,38,59,57];
  px(i,j,row[shade])
 }
 ring(true)
});
const lunar=sprite(112,112,()=>{
 c.translate(56,56);
 ball(0,0,46,17);ball(0,0,44,18);ball(0,0,42,61);
 for(let j=-41;j<=41;j++)for(let i=-41;i<=41;i++){
  if(i*i+j*j>41.5**2)continue;
  const z=Math.sqrt(Math.max(0,1722-i*i-j*j)),light=(z*.37-i*.82-j*.57)/41;
  px(i,j,light<-.19?16:light<-.12?17:light<.03?18:light<.18?20:light<.38?21:light<.78?14:63)
 }
 for(const [x,y,r,n] of [[-11,-23,7,12],[-22,-15,3,12],[-26,4,8,20],[-19,15,3,19],[-7,18,6,19],[8,-18,4,19],[-2,-11,2,20],[21,8,10,17],[7,28,4,17],[26,-9,5,17],[-30,-5,2,12]]){
  oval(x,y+1,r,F(r*.84),n===17?8:63);oval(x,y,r,F(r*.84),n);
  if(r>4)oval(x+1,y+1,r-2,F(r*.84)-2,n===17?16:n===12?13:n+1)
 }
});
function orbit(n,cx,y,t){
 c.save();c.translate(cx,y+67-cap(R((viewH-212)*.16),-3,44));
 if(n===4){
  const a=.76*t+.45,x=R(97*cos(a)),b=R(29*sin(a)-x*.29);
  const probe=()=>{c.globalAlpha=.71;satellite(x,b);if(mod(t,1.6)<.23)gleam(x-8,b-14,47,1)};
  if(sin(a)<0)probe();
  c.globalAlpha=.81;blit(saturn,-94,-52);
  if(sin(a)>=0)probe();
  c.globalAlpha=.95;
  for(let i=0;i<4;i++){
   const f=mod(t*.082+i*.25,1),u=2*Math.PI*f;
   const x=R(84*cos(u)),b=R(23*sin(u)-x*.29);
   if(f<.5||abs(x)>41)gleam(x,b,55,1+R(.5+.5*sin(t*4+i)))
  }
 }else{
  c.globalAlpha=.82;blit(lunar,-56,-56);
  for(let j=0;j<3;j++){
   const f=mod(t*.23+j/3,1),x=R(103-200*f),b=R(-62+j*10+f*85);
   c.globalAlpha=.8*Math.min(1,f*8,(1-f)*8);
   for(let k=0;k<33;k++)box(x+k,b-R(k*.425),1,k<10?2:1,k<6?55:k<13?61:k<23?20:19);
   gleam(x,b,55,1)
  }
 }
 c.restore()
}

function surf(t,y){
 // A second, distant set is offset in time so the horizon stays in motion.
 const swell=t/5.6+.32;
 for(const [scale,offset,base] of [[.48,.57,100],[.8,0,115]]){
  const f=mod(swell+offset,1),x=R(viewW*.45+R(282*scale)*(f-.5));
  const img=waveFrame(F(f*112));
  const space=R(282*scale);
  for(let i=-2;i<=2;i++){
   const left=x+i*space-R(157*scale);
   if(left+288*scale<0||left>=viewW)continue;
   c.drawImage(img,left,y+base-R(86*scale),R(288*scale),R(112*scale))
  }
 }
}

function driftingDetails(n,t,offset,y){
 if(n===1||n===2)return;
 const old=c;c=airCtx;c.clearRect(0,0,320,180);landmarks(n,t);
 c.save();c.globalCompositeOperation='source-atop';c.fillStyle=air[n];c.globalAlpha=strength[n];c.fillRect(0,0,320,180);c.restore();c=old;
 let start=-mod(offset,320);
 for(let x=start;x<viewW;x+=320){
  if(mod(x+offset,640)===0)blit(airLayer,x,y);
  else{c.save();c.translate(x+320,y);c.scale(-1,1);blit(airLayer,0,0);c.restore()}
 }
}

// The horizon follows distance, not elapsed time. The road travels ~2480
// scene pixels and the far panorama ~208. A single landmark travels at
// most 80, with less travel on narrow screens so the silhouette stays in view.
function horizonX(width){
 if(reduced)return width/2;
 const span=width===240?34:80;
 const progress=cap(run.x/course.finish,0,1);
 // One physical canvas pixel per step keeps the unfiltered artwork sharp.
 return width/2+R((1-2*progress)*span)/2
}
function centrepiece(n,cx,y,t,d){
 switch(n){
  case 0:{
   const x=R(viewW*.855);
   c.save();c.globalAlpha=.64;
   oval(x,y+47,21,21,14);oval(x,y+47,17,17,23);oval(x,y+47,14,14,7);
   box(x-22,y+52,32,1,23);box(x+10,y+57,16,1,23);c.restore();
   octopus(cx,y,t);break
  }
  case 1:erupt(cx,y,t,d);break;
  case 2:snowPeak(cx,y,t);c.save();c.translate(0,y);cable(t);c.restore();break;
  case 3:harbour(cx,y,t);surf(t,y);break;
  case 4:case 5:orbit(n,cx,y,t);break
 }
}
function scenery(n,d,t,y=0,hide=0){
 if(special?.kind==="giant")return Giants.draw(viewW,viewH,y+122,d);
 if(special?.secret)return secretSky(special.secret,viewW,viewH,y+122,d,reduced?0:t);
 if(n===3)return stormCoast(d,reduced?0:t,y,horizonX(viewW));
 const {far,near}=backdrop(n),W=viewW,H=viewH;
 if(reduced)t=0;
 if(y>0){
  c.drawImage(far,0,0,W,1,0,0,W,y);
  if(y>57){
   c.save();c.globalAlpha=.36;
   if(n>=4){sparkleField(23,64,0,y,62,7);line(142,y-30,187,y-51,61)}
   else if(n===1){sparkleField(43,36,0,y,36,45);puff(43,y-13,47,4,35,34)}
   else {puff(22,y-20,56,6,7,14);puff(143,y-48,69,7,7,14);if(n===2)sparkleField(20,45,6,y,63,55)}
   c.restore()
  }
 }
 if(y+180<H)box(0,y+180,W,H-y-180,1);
 const pass=(b,rate,x0)=>{let x=mod(R(d*rate)+x0,640);blit(b,-x,y);if(x+W>640)blit(b,640-x,y)};
 pass(far,reduced?0:.084,0);
 driftingDetails(n,t,reduced?0:R(d*.084),y);
 centrepiece(n,horizonX(W),y,t,reduced?0:d);
 if(hide<.16)pass(near,reduced?0:.31,0);
 if(!reduced&&hide===0){
  const intensity=course.intensity[cap(F((run.x-course.start)/170),0,47)];
  c.globalAlpha=.52;
  for(let i=0;i<Math.min(28,8+intensity*15);i++){
   let x=mod(i*117-t*9-d*.11,W+20)-8,py=mod(i*31+t*(n===2?9:-12),85)+35+y;
   if(n===1)box(x,py,1,2,47);else if(n===2)box(x,py,2,2,55);
   else if(n===3&&py>86+y){px(x,py,7);px(x+1,py+1,7)}
   else if(n>=4&&i%5===2)px(x,py,55)
  }
  c.globalAlpha=1
 }
}
function seaGlints(t,y,w){
 for(let i=0;i<26;i++){
  const a=sin(i*3.2+t*2.7);
  if(a>0)box(mod(i*83+t*4,w),y+mod(i*7,14),1+R(6*a),1,i%3?14:7)
 }
}
function breeze(tree,x,y,t){
 for(let row=0;row<tree.height;row+=3){
  const sway=R(Math.max(0,1-row/72)*sin(t*1.7+row*.03)*3);
  c.drawImage(tree,0,row,tree.width,3,x+sway,y+row,tree.width,3)
 }
}
function gulls(t,x,y){
 for(let i=0;i<3;i++){
  const a=x+11*i,b=y+R(2*sin(t*1.7+i))+(i===1?-4:0),tip=b+R(1.8*sin(t*4+i)) -1;
  line(a-3,tip,a,b,17);line(a,b,a+3,tip,17)
 }
}
// One repeating ribbon of hills drives the ground, suspension and contact patches.
function homeHill(x){
 const a=x*Math.PI/192;
 return 6.5*sin(a)+2.25*sin(2*a+.6)+1.4*sin(3*a-1.1)
}
function title(){
 const t=reduced?0:clock,W=viewW,H=viewH,tall=W===240;
 const ground=R(H*(tall?.554:.712)),speed=86,d=R(speed*t),skyY=ground-137;
 box(0,0,W,H,10);
 c.save();c.translate(0,skyY);
 const skyX=tall?-87:20;
 c.drawImage(sky,0,0,1,180,0,0,W,180);
 blit(sky,skyX,0);
 // Distant clouds and headlands drift more slowly than the shoreline.
 for(let i=0;i<4;i++)blit(clouds[i],mod(83+131*i-t*(3+i),550)-100,31+mod(13*i,31));
 for(let j=0;j<4;j++)blit(isles[j%2],mod(167*j-t*6+64,668)-130,51);
 seaGlints(t,97,W);boat(mod(159-t*8,W+58)-26,104,t);
 gulls(t,mod(209+t*8,W+58)-32,37);
 c.save();c.globalAlpha=.84;
 for(let i=0;i<4;i++){
  const u=mod(i*293+87-t*30,1172)-108;
  if(u>-108&&u<W)breeze(trees[i%2],R(u),i%2?19:16,t+1.4*i)
 }
 c.restore();
 const scrub=mod(R(t*18),384);
 blit(bank,-scrub,110);blit(bank,384-scrub,110);
 c.restore();
 const scale=tall?cap(F((H-165)/57)*.25+1,1,2):2;
 const x=tall?W/2+R(scale*5):R(W*.768),rise=tall?Math.min(1,H/400):1;
 const lane=p=>ground+rise*homeHill(p);
 road(d,p=>R(lane(p)));
 const lw=tall?Math.min(165,R((H*.416-scale*40-20)*169/78)):169;
 const lh=R(lw*78/169),logoY=tall?R(.137*H):R(.371*H-lh/2);
 grandPrix(R((tall?W/2:W*.325)-lw/2),logoY,lw,lh,t,reduced?2:t-logoStart);
 const l=lane(x+speed*t-13*scale),r=lane(x+speed*t+13*scale),pitch=Math.atan2(r-l,26*scale);
 const base=(l+r)/2+.63*scale;
 for(let j=-19;j<=19;j++)box(x+j*scale,lane(x+d+j*scale),scale,1,41);
 for(let i=0;i<4;i++){
  const u=mod(t*1.25+i/4,1),px=x-scale*(20+17*u);
  ball(px,lane(px+d)-4-10*u,R((3-2*u)*scale*.68),u>.58?39:7)
 }
 gecko(x,base,t,scale,pitch,false,0,false,false,false,save.skin,save.kit,save.hat,speed*t/(6.5*scale))
}

function drawMap(){
 const W=viewW,H=viewH,t=reduced?0:performance.now()/1000,tall=W===240;
 box(0,0,W,H,17);bands(0,10,21,11,38,12,52,13,55,20,64,19,142,18,165,17);
 blit(clouds[1],R(mod(t*3+70,W+60))-53,23);
 blit(clouds[3],R(mod(t*2+W-13,W+65))-57,20);
 gulls(t,mod(t*6+W*.58,W+42)-30,49);
 for(let i=0;i<94;i++){let x=R(mod(rand(i*7)*W+3*t,W)),y=R(60+rand(i*3)*(H-60));box(x,y,3+6*rand(i*8),1,i%4?20:14)}
 boat((tall?W-28:24)+R(sin(t*.5)*8),tall?H*.29:H*.43,t);
 const points=tall?[[.26,.25],[.74,.38],[.26,.51],[.74,.64],[.26,.77]]:[[.145,.64],[.32,.38],[.5,.64],[.69,.38],[.856,.64]];
 const pts=points.map(([x,y])=>[R(x*W),R(y*H)]);
 for(let i=0;i<4;i++){
 let [x,y]=pts[i],[u,v]=pts[i+1];
 for(let j=0;j<16;j++){let q=j/16;box(x+(u-x)*q,y+(v-y)*(.5-.5*cos(q*Math.PI)),2,2,7)}
 }
 pts.forEach(([x,y],i)=>{
 const b=$('isle'+i);
 if(b){b.style.left=x*100/W+'%';b.style.top=(y+6)*100/H+'%'}
 islandIcon(i,x,y+R(sin(t*2+i)));
 if(save.treasures.includes(i))blit(gemIcon,x+13,y-24)
 });
}
// The ground anchor and collision test never move. Each obstacle has a
// separate idle cycle with a phase offset based on its original position.
function obstacle(n,x,ground,time,seed){
 const t=reduced?0:time+rand(seed)*3;
 if(n===0){crab(x,ground,t);return}
 const e=enemies[n],left=R(x-e.width/2),top=ground-e.height;
 const blink=mod(t,2.1)>1.94;
 if(n===1){
  // Curl the flame tip, keeping its eyes and base steady.
  for(let row=0;row<9;row++){
   const dx=R(sin(t*10+row*.5)*(9-row)*.25);
   c.drawImage(e,0,row,e.width,1,left+dx,top+row,e.width,1)
  }
  c.drawImage(e,0,9,e.width,e.height-9,left,top+9,e.width,e.height-9);
  const a=mod(t*1.9,1);if(a<.75)box(x+3*sin(t*8),top-2-a*6,1,2,a<.42?36:46)
 }else if(n===2){
  const dy=R(.65*sin(4*t)),h=top+dy;
  c.drawImage(e,0,0,18,17,left,h,18,17-dy);
  c.drawImage(e,0,17,18,3,left,ground-3,18,3);
  for(let s of [-1,1]){
   const tip=h+11+R(2*sin(t*5+s*.8));
   line(x+s*6,h+11,x+s*10,tip,0,3);line(x+s*6,h+11,x+s*10,tip,8);
  }
  if(blink)for(const i of [6,10]){box(left+i,h+6,2,2,55);box(left+i,h+7,2,1,0)}
 }else if(n===3){
  const h=top-4+R(1.3*sin(t*4)),q=R(sin(t*4));
  c.drawImage(e,0,0,e.width,12,left,h,e.width,12+q);
  for(let i=0;i<3;i++){
   const a=left+3+5*i,b=h+11+q,dx=R(1.6*sin(5*t+i*.6));
   line(a,b,a+dx,b+4,0,3);line(a,b+1,a+dx,b+3,59)
  }
 }else{
  const h=top-6+R(1.4*sin(4*t));
  blit(e,left,h);
  const lamp=F(t*7)%5;
  for(let i=0;i<5;i++)box(left+2+4*i,h+9,2,1,i===lamp?55:n===5?60:36);
  box(left+7,h+12,8,1,n===5?61:46);
  if(blink){box(left+9,h+4,4,2,61);box(left+9,h+5,4,1,0)}
 }
}

function race(){
 if(run.time<-.24&&run.pair){unfold();return}
 const W=viewW,H=viewH,n=level,k=course,a=run,t=reduced?0:clock;
 const {z,pos,off,cam,gy,gx,lineY}=camera();
 scenery(n,off,t,lineY-122);
 if(academyLap?.sea){c.save();c.globalAlpha=.68;drawFleet(academyLap.sea,t,reduced?0:off,W,lineY-44);c.restore()}
 if(n===0)road(off,x=>gy(x/z));else earth(n,x=>gy((x+off)/z),off);
 for(const p of k.pads)if(gx(p)>-15&&gx(p)<W+15){boost(gx(p),()=>gy(p));if(n===3&&p===k.rush){box(gx(p)-11,gy(p)-8,22,2,46);gleam(gx(p)+10,gy(p)-10,46,2)}}
 for(const p of k.barriers)if(!a.hits.has(p)&&gx(p)>-15&&gx(p)<W+15){
  obstacle(n,gx(p),gy(p),t,p);
 }
 for(const s of k.stars)if(!s.got&&gx(s.x)>-10&&gx(s.x)<W+10)blit(cutie,gx(s.x)-8,R(s.y*z)+cam-7+R(sin(t*5+s.x)));
 if(!k.found){let x=gx(k.gem),y=gy(k.gem)-R(z*170);blit(gemIcon,x-8,y-7);if(sin(t*6)>.2)gleam(x+7,y-6,7,1)}
 if(gx(k.finish)<W+30){let x=gx(k.finish),y=gy(k.finish);box(x,y-66,3,66,0);box(x+1,y-66,1,66,7);flag(x+3,y-65);ball(x+1,y-67,2,46)}
 const car=(x,height,skin,isGhost)=>{
 const X=gx(x),v=isGhost?0:a.vy;
 const {base,pitch}=rideHeight(x,height,v,k,z,lineY);
 if(!isGhost){oval(X,gy(x)+1,height>25?10:18,1,0);
 if(a.boost&&!a.slow)for(let i=0;i<3;i++)box(X-47+R(sin(19*t+i)*4),base-15+4*i,21,2,i===1?7:61)}
 // Composite the translucent ghost separately so its colours never affect the racer.
 gecko(X,base,t,1,pitch,!isGhost&&a.boost>0,v,!isGhost&&a.slow>.45,!isGhost&&a.lick>clock,false,skin,save.kit,save.hat,reduced?0:x*z/6.5,!isGhost)
 };
 const ref=ghost||match?.first,record=ref?.trace[Math.max(0,F((a.ticks-1)/4))];
 if(record&&Math.abs(record[0]-a.x)+Math.abs(record[1]-a.z)>25){
  c.save();c.globalAlpha=.43;car(record[0],record[1],(save.skin+1)%6,true);c.restore();
  if(gx(record[0])>0&&gx(record[0])<W&&Math.abs(record[0]-a.x)>175)caption(special?.rival?'GHOST':ghost?'BEST':'P1',gx(record[0]),gy(record[0])-R(record[1]*z)-50,7)
 }
 car(a.x,a.z,match&&!match.first?(save.skin+1)%6:save.skin,false);
 for(const b of a.bits){const size=b.life>.22?2:1;box(gx(b.x),R(b.y*z)+cam,size,size,b.color===sun?46:b.color==='#ff64d1'?59:7)}
 hud();
 const messageY=H-(W===240?Math.max(58,R(H*.22)):31);
 if(a.time<.6)caption(a.time<0?'READY':a.rocket?'TURBO!':'GO!',W/2,messageY-3,46,2);
 else if(a.time<3)caption('TAP TO JUMP!',W/2,messageY,7);
 else if(a.slow>.32)caption('OOPS!',W/2,messageY,7);
 else if(a.boost>.25)caption(a.rush?'VOLUME RUSH!':'ORCA BOOST!',W/2,messageY,61)
}
// Read unrounded heights. Two passes account for the shorter projected
// wheelbase on steep hills. Blend pitch in and out of a jump continuously.
function rideHeight(x,height,vy,k,z,lineY){
 const mid=465-k.rise/2;
 const rawCam=lineY-z*(mid+(k.ground(run.x)-mid)*.58);
 const sample=u=>k.ground(u)*z+rawCam;
 let pitch=0,left,right;
 for(let i=0;i<2;i++){
  const half=13*cos(pitch)/z;
  left=sample(x-half);right=sample(x+half);
  pitch=Math.atan2(right-left,2*half*z)
 }
 const f=cap(height/60,0,1),air=f*f*(3-2*f);
 return {base:(left+right)/2-height*z+.5,pitch:pitch*(1-air)-air*vy*.00024}
}
function camera(){
 const W=viewW,H=viewH,k=course;
 const z=.28,pos=W===240?57:84,off=R(run.x*z)-pos;
 const mid=465-k.rise/2,lineY=R(H*(W===240?.595:.69)),cam=R(lineY-z*(mid+(k.ground(run.x)-mid)*.58));
 return {z,pos,off,cam,gy:x=>R(k.ground(x)*z)+cam,gx:x=>R(x*z)-off,lineY}
}
function hud(){
 const W=viewW,compact=W===240,x=W/2-64,y=compact?R(viewH*.025+33):9,k=course;
 const edge=compact?10:12;
 tileFrame(edge,9,55,17,7);blit(cutie,edge+3,10);text(String(run.score).padStart(2,'0')+'/24',edge+36,14);
 if(k.found)blit(gemIcon,edge+60,11);
 tileFrame(x-3,y,134,17,7);let fraction=cap((run.x-k.start)/(k.end-k.start),0,1);
 const py=u=>R(y+13-(465-k.ground(k.start+u*(k.end-k.start)))*10/k.rise);
 for(let i=1;i<=122;i++)line(x+i,py((i-1)/122),x+i+1,py(i/122),i/122<=fraction?26:5);
 if(special?.rival){
  const rival=special.rival,pt=rival.trace[Math.max(0,F((run.ticks-1)/4))];
  const f=pt?cap((pt[0]-k.start)/(k.end-k.start),0,1):1;
  const m=x+1+f*122;
  box(m-2,py(f)-6,5,5,0);box(m-1,py(f)-5,3,3,59);
 }
 // Small cyan ticks mark the boost pads on the same horizontal scale as the hills.
 for(const pad of k.pads){
  const p=(pad-k.start)/(k.end-k.start);
  if(p<0||p>1)continue;
  const px=R(x+1+p*122);
  box(px-2,y+14,5,3,0);box(px-1,y+14,3,2,p<=fraction?26:61)
 }
 ball(x+1+fraction*122,py(fraction),3,0);ball(x+1+fraction*122,py(fraction),2,46);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)box(x+123+i*2,y+1+j*2,2,2,(i+j)%2?1:55);
 const tag=special?.kind==='giant'?Giants.places[special.giant].name:special?.secret?PitRewards.find(special.secret).name:special?({hour:'HOURLY RACE',mystery:'MYSTERY',chase:'GHOST '+(special.rival?.score??0)+' STARS',pace:'SET THE PACE'}[special.kind]):school?school.nick:lab?routeName()+' / PEAK':match?match.first?'P2 / CHASE THE GHOST':'P1 / SET THE PACE':dayRace?'DAILY CUP':names[level];
 caption(tag.toUpperCase(),compact?W/2:edge+tag.length*3+6,y+23,7)
}

function revealFrame(now){
 const W=viewW,H=viewH,k=course,q=chartState;
 const u=phase==='quiz'||reduced?1:cap((now-fadeAt)/2300,0,1);
 const {pos,z,off,cam,gy,lineY}=camera();
 if(u<.35){
   scenery(level,off,clock,lineY-122,u);
   if(level)earth(level,x=>gy((x+off)/z),off);else road(off,x=>gy(x/z));
 }else box(0,0,W,H,7);
 const v=cap((u-.32)/.58,0,1),mix=v*v*(3-2*v),tween=(a,b)=>R(a+(b-a)*mix);
 const left=W*.1,right=W*.9,top=R(H*.31),bottom=R(H*.69),step=(right-left)/47;
 const p=k.data.map(row=>row[1]),lo=q.other?Math.min(...q.values,...q.other):k.low,hi=q.other?Math.max(...q.values,...q.other):k.high;
 const yy=y=>R(bottom-(bottom-top)*(y-lo)/(hi-lo||1));
 const xx=i=>tween((k.start+i*170)*z-off,left+i*step);
 if(u>=.35){
  for(let i=0;i<=8;i++)box(left,top+(bottom-top)*i/8,right-left,1,63);
  for(let i=0;i<=47;i++)box(left+i*step,top,1,bottom-top,63);
  if(!q.other&&q.n!==1)for(let j=1;j<3;j++)for(let y=top;y<=bottom;y+=4)box(left+(right-left)*j/3,y,1,2,5);
 }
 const polyline=(arr,col)=>{
  let prev=0;for(let i=0;i<=47;i++){
   let y=tween(gy(k.start+i*170),yy(arr[i]));
   if(i)line(xx(i-1),prev,xx(i),y,col,2);prev=y;
  }
 };
 if(q.bars&&u>.78){
  const high=Math.max(...q.values)||1;
  q.values.forEach((v,i)=>{let height=R((bottom-top)*v/high*cap((u-.78)/.22,0,1));box(left+(right-left)*(i+.12)/48,bottom-height,(right-left)*.76/48,height,q.n===2?8:26)})
 }else{
  const values=q.other?q.values:p;polyline(values,26);
  if(q.other&&u>.78){polyline(q.other,58);ball(right,yy(q.other.at(-1)),2,58)}
  const y=tween(gy(k.finish),yy(values[47])),x=tween(pos,right);
  line(xx(47),y,x,y,26,2);
  if(u<1)gecko(x,y,clock,1,0,false,0,false,false,u>.7);
  else{ball(left,yy(values[0]),2,0);ball(left,yy(values[0]),1,46);ball(right,y,2,26)}
 }
 if(u>=.42&&u<1)caption('48 HOURS OF REAL DATA',W/2,H*.15,7);
 if(u===1&&phase==='reveal')showQuiz(q)
}
const stickers=new Map();
function sticker(i){
 if(!stickers.has(i))stickers.set(i,sprite(64,49,()=>islandIcon(i,32,38)).toDataURL());
 return '<img class="patch" alt="" src="'+stickers.get(i)+'">'
}
// Redraw only visible banners, at a low sprite cadence.
let paintBanner=null;
function decorate(title){
 paintBanner=null;
 const style=title==='Developer'?'dev':title==='Garage'?'garage':title==='Daily cup'?'daily':title==='Class cup'?'duel':title==='Classroom'?'school':/wins!|Dead heat/.test(title)?'win':title==='Sticker book'?'album':'';
 dialog.dataset.art=style;
 if(!style||style==='album')return;
 const pic=sprite(220,64,()=>{}),surface=pic.getContext('2d');
 let last=-1;
 paintBanner=now=>{
  const tick=reduced?0:F(now/83);
  if(last===tick)return;
  last=tick;
  const t=tick/12,old=c;c=surface;
  c.imageSmoothingEnabled=false;
  if(style==='dev'){
   blit(sky,0,-40);blit(isles[0],30,6);breeze(trees[0],-42,-19,t);breeze(trees[1],156,-18,t+.7);
   box(0,52,220,12,0);box(0,51,220,2,7);checker(-F(mod(t*36,12)),56,39,1,1,7);
   for(const x of [58,161]){box(x,20,2,31,1);flag(x,18,x<100?-1:1)}
   oval(110,53,29,2,0);gecko(110,52,t,1,0,false,0,false,false,true,save.skin,save.kit,save.hat,t*5);
   if(mod(t,3)<.65)gleam(136,14,55,2);
  }else if(style==='garage'){
   bands(0,2,47,3);for(let i=0;i<8;i++)box(0,i*6,220,1,1);
   for(let x of [14,201]){box(x,0,6,48,0);box(x+2,0,1,48,4)}
   for(let j=0;j<4;j++){stripe(25,42-j*10,26,10,0);stripe(27,44-j*10,22,5,2);box(28,44-j*10,16,1,4)}
   tileFrame(68,3,84,6,7);oval(110,55,51,7,0);oval(110,54,49,6,4);oval(110,53,45,5,1);gecko(110,54,t);
   box(70+R(38*(1+sin(t*1.6))),4,4,3,55);
   flag(146,12)
  }else if(style==='duel'){
   box(0,0,220,64,35);poly(8,123,0,220,0,220,64,96,64);line(122,0,94,64,7,3);
   gecko(48,53,t,1,0,false,0,false,false,false,(save.skin+1)%6);
   c.save();c.translate(169,0);c.scale(-1,1);gecko(0,53,t+.42);c.restore();
   c.drawImage(assembled,78,75,23,23,164,37,11.5,11.5);
   ball(110,32,18,0);text('VS',110,25,46,2,'center',1)
  }else if(style==='school'){
   box(0,0,220,64,25);gecko(49,55,t,1,0,false,0,false,false,true);
   line(13,56,71,56,7);line(71,56,90,44,7);gleam(90,44,46,1+R(sin(t*3)));text('RACE',151,17,46,2,'center',1);text('SCHOOL',151,36,7,2,'center',1)
  }else{
   blit(sky,0,-40);blit(isles[0],35,10);breeze(trees[0],-48,-17,t);breeze(trees[1],159,-17,t+1);checker(0,56,37,2,0,7);
   gecko(116,55,t,1,0,false,0,false,false,style==='win');cup(51,22);if(mod(t,2)<.35)gleam(58,21,55,2);flag(152,16)
  }
  c=old;
 };
 paintBanner(0);
 pic.className='banner';pic.setAttribute('aria-hidden','true');($('heading').closest('.panelBar')||$('heading')).after(pic)
}
// Launch challenge. Use separated points on opposite sides of the chart.
function readyGrid(){
 const p=course.data.map(row=>row[1]);
 // Compare two climbs, two stretches of road, or two volume bars.
 run.kind=level===1?'slope':level===2?'smooth':level===3?'volume':'price';
 const metric=i=>run.kind==='slope'?p[i]-p[i-2]:run.kind==='smooth'?-course.intensity.slice(i-3,i+1).reduce((a,b)=>a+b,0):run.kind==='volume'?course.data[i][2]:p[i];
 $('launchHint').textContent={price:'Pick the higher dot',slope:'Pick the steeper climb',smooth:'Pick the smoother section',volume:'Pick the taller bar'}[run.kind]+' for turbo';
 let gap=-1;
 for(let i=run.kind==='smooth'?4:3;i<21;i++)for(let j=27;j<45;j++){
   if(run.kind==='slope'&&Math.min(metric(i),metric(j))<=0)continue;const d=Math.abs(metric(i)-metric(j));
   if(d>gap){gap=d;run.pair=[i,j];run.higher=metric(i)>metric(j)?0:1}
 }
 if(gap<0){run.kind='price';run.pair=[8,36];gap=abs(p[8]-p[36]);run.higher=p[8]>p[36]?0:1;$('launchHint').textContent='Pick the higher dot for turbo'}
 if(gap===0){run.time=-1.8;run.pair=null}
 $('launch').hidden=!run.pair;
 $('controls').hidden=!!run.pair;
 $('announce').textContent=(special?.kind==='giant'?Giants.places[special.giant].name:names[level])+'. '+$('launchHint').textContent+'. Press 1 for A or 2 for B. Space skips.';
}
function predict(i){
 if(phase!=='race'||run.time>=-1.8||!run.pair)return;
 run.pick=i;run.rocket=i===run.higher;
 run.time=i<0?-1.05:-1.8;
 $('launch').hidden=true;
 if(i>=0)tone(run.rocket?784:294);
}
function unfold(){
 const W=viewW,H=viewH,k=course,a=run;
 const {gy,gx,lineY,off}=camera();
 const v=reduced?0:cap((a.time+1.12)/.87,0,1),mix=v*v*(3-2*v);
 const blend=(x,y)=>R(x+(y-x)*mix);
 if(v>.5)scenery(level,off,clock,lineY-122);
 else box(0,0,W,H,7);
 const l=R(W*.1),r=W-l,top=R(H*.34),bottom=R(H*.66);
 if(v<=.5){
  for(let j=0;j<=6;j++)box(l,top+j*(bottom-top)/6,r-l,1,63);
  for(let i=0;i<48;i++)box(l+i*(r-l)/47,top,1,bottom-top,63);
 }
 const xx=i=>blend(l+(r-l)*i/47,gx(k.start+i*170));
 const bars=a.kind==='volume'&&v===0;
 const yy=i=>blend(bottom-(bottom-top)*(bars?k.data[i][2]/(Math.max(...k.data.map(row=>row[2]))||1):(k.data[i][1]-k.low)/(k.high-k.low||1)),gy(k.start+i*170));
 const head=blend(l,gx(0));
 if(mix>0)line(0,yy(0),xx(0),yy(0),26,2);
 if(bars){for(let i=0;i<48;i++)box(xx(i)-1,yy(i),3,bottom-yy(i)+1,a.pair.includes(i)?26:5)}
 else for(let i=1;i<48;i++)line(xx(i-1),yy(i-1),xx(i),yy(i),26,2);
 if(v===0&&['smooth','slope'].includes(a.kind))for(const dot of a.pair){
  for(let i=Math.max(1,dot-(a.kind==='smooth'?3:1));i<=dot;i++)line(xx(i-1),yy(i-1),xx(i),yy(i),35,3)
 }
 if(v>.5){gecko(head,yy(0),clock,1,0,false,0,false,false,false,save.skin,save.kit,save.hat);return}
 const active=a.time< -1.8;
 const task={slope:'STEEPER CLIMB?',smooth:'SMOOTHER ROAD?',volume:'TALLER BAR?',price:W===240?'HIGHER DOT?':'WHICH DOT IS HIGHER?'}[a.kind];
 const label=active?task:a.pick>=0?'AB'[a.higher]+(a.rocket?' WINS! TURBO!':' WINS!'):'RACE THE LINE!';
 caption(bars?'ORCA / VOLUME':routeName()+' / 48 HOURS',W/2,H*.086,21);
 text(label,W/2,R(H*.21)-7,0,2);
 if(active||a.pick>=0)a.pair.forEach((index,j)=>{
  const x=xx(index),y=yy(index),lit=!active&&j===a.higher;
  if(lit)gleam(x+10,y-8,45,3);
  ball(x,y,8,0);ball(x,y,7,active?46:lit?21:63);text('AB'[j],x,y-3,0);
 });
 if(active){
  const len=R((r-l)*( -a.time-1.8)/5);
  box(l,H*.715,r-l,2,63);box(l,H*.715,len,2,26);
 }else caption(bars?'VOLUME POWERS THE BLUE BOOSTS':'THE LINE BECOMES YOUR ROAD',W/2,H*.79,46)
}

canvas.addEventListener('pointerdown',e=>{
 if(phase!=='race'||$('launch').hidden)return;
 const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*viewW,y=(e.clientY-rect.top)/rect.height*viewH;
 const l=R(viewW*.1),bottom=R(viewH*.66);
 run.pair.forEach((i,j)=>{
  const dx=l+i*(viewW-2*l)/47-x,dy=bottom-(bottom-R(viewH*.34))*(run.kind==='volume'?course.data[i][2]/(Math.max(...course.data.map(r=>r[2]))||1):(course.data[i][1]-course.low)/(course.high-course.low||1))-y;
  if(Math.hypot(dx,dy)<16)predict(j)
 })
});
