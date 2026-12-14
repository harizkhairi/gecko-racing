'use strict';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),sun='#ffd545';
const ink=`
10192f 192647 243553 385374 608695 8db5ac cde3c7 fff9de
214985 267dbc 36a6d6 4dbfdf 6fd7e0 96e5df bef0d9 ffe5ac
273c72 226093 278db1 38b8c5 5bd8cd 8befcf b7edcb fff6bc
0d3443 0b5153 087265 16a06b 55c655 9fe743 d7fa63 fffbb2
421c3e 782443 b12c49 e74439 ff683e ff9960 ffc888 ffe5bf
34233a 593142 82433f b4593e d88048 f4a94b ffd545 fff68c
152f3b 225554 368276 50a689 8dc399 f7d195 ffedb1 fffff9
47204d 883364 d74482 ff77a4 00d5e7 6dfff4 95c3d8 dcebe5`.trim().split(/\s+/).map(x=>'#'+x);
let c=ctx;
const R=Math.round,F=Math.floor,abs=Math.abs,sin=Math.sin,cos=Math.cos,cap=(n,l,h)=>Math.max(l,Math.min(h,n)),mod=(n,k)=>((n%k)+k)%k;
function box(x,y,w,h,n){if(w<=0||h<=0)return;c.fillStyle=ink[n];c.fillRect(R(x),R(y),R(w),R(h))}
function px(x,y,n){box(x,y,1,1,n)}
function line(x,y,X,Y,n,width=1){
 x=R(x);y=R(y);X=R(X);Y=R(Y);
 const d=Math.max(abs(X-x),abs(Y-y),1);
 for(let i=0;i<=d;i++)box(x+(X-x)*i/d,y+(Y-y)*i/d,width,width,n)
}
function oval(x,y,w,h,n){for(let i=-h;i<=h;i++){let r=F(w*Math.sqrt(1-i*i/((h+.35)**2))+.25);box(x-r,y+i,r*2+1,1,n)}}
function sprite(w,h,draw){let b=document.createElement('canvas');b.width=w;b.height=h;let old=c;c=b.getContext('2d',{willReadFrequently:true});c.imageSmoothingEnabled=false;draw();c=old;return b}
function blit(b,x,y,scale=1){c.drawImage(b,R(x),R(y),b.width*scale,b.height*scale)}
function rand(i){return mod(sin(i*324.7839+2)*43758.5453,1)}
function stepped(x,y,w,h,n,k=2){box(x+k,y,w-k*2,h,n);box(x,y+k,w,h-2*k,n);if(k>1)box(x+1,y+1,w-2,h-2,n)}
function tileFrame(x,y,w,h,col,edge=0){stepped(x,y,w,h,edge);stepped(x+1,y+1,w-2,h-2,col,1)}
// Original 5 x 7 bitmap letters. Each two digits represent one row.
const alphabet={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
 0:'0e11111315110e',1:'040c040404040e',2:'1e01010e10101f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f101e0101011e',6:'0e10101e11110e',7:'1f010204040808',8:'0e11110e11110e',9:'0e11110f01010e','!':'04040404040004','?':'0e110102040004','/':'01010204081010','-':'0000001f000000','.':'00000000000606',':':'00040400040400','+':'0004041f040400',"'":'04040800000000','|':'04040404040404'};
for(const ch in alphabet)alphabet[ch]=alphabet[ch].match(/../g).map(x=>parseInt(x,16));
function text(t,x,y,n=0,s=1,align='center',bold=0){
 t=String(t);let w=(t.length*6-1)*s+bold;x=R(x-(align==='center'?w/2:align==='right'?w:0));
 for(let ch of t){let data=alphabet[ch];if(data)for(let i=0;i<7;i++)for(let j=0;j<5;j++)if(data[i]&(16>>j))box(x+j*s,y+i*s,s+bold,s,n);x+=6*s}
}
function outlined(t,x,y,col=7,s=1,b=0){for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1],[0,2]])text(t,x+dx,y+dy,0,s,'center',b);text(t,x,y,col,s,'center',b)}
function flag(x,y,flip=1){
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){let col=(i+j)%2?7:1;box(x+flip*i*3,y+j*3+R(1.7*sin(i*.95)),3,3,col)}
}
const logo=sprite(157,72,()=>{
 function word(t,x,y,s,h,l,shadow){
 const pixels=[];
 for(const ch of t){alphabet[ch].forEach((v,i)=>{for(let j=0;j<5;j++)if(v&(16>>j))for(let u=0;u<s+1;u++)pixels.push([x+j*s+F((7*s-i*s-u)*.22),y+i*s+u,i*s+u])});x+=s*6+1}
 for(const [dx,dy,r,col] of [[-2,4,3,1],[0,0,2,0],[0,1,1,0]])for(const [x,y] of pixels)box(x+dx-r,y+dy-r,s+2+2*r,1+2*r,col);
 for(const [x,y,i] of pixels)box(x,y,s+2,1,i===0?55:i<h?l:i<7*s-3?shadow:shadow-1)
 }
 flag(20,12,-1);flag(134,12);
 word('GECKO',13,3,4,13,30,29);
 word('RACING',21,34,3,10,7,47);
 for(let j=0;j<13;j++){let trim=6-abs(6-j);box(18+trim,59+j,121-2*trim,1,0);if(j&&j<12)box(20+trim,59+j,117-2*trim,1,j>9?34:35)}
 text('WORLD TOUR',79,62,7)
});


const dyes=[[33,34,35,36,37],[16,8,10,60,61],[56,57,58,59,39],[42,44,45,46,47],[24,26,27,28,30],[57,58,59,37,39]];
const skins=dyes.map(v=>[ink[v[2]]]);
const packed=i=>{let v=parseInt(ink[i].slice(1),16);return (0xff000000 | (v&255)<<16 | v&65280 | (v>>16))>>>0};
const paintMaps=dyes.map(v=>new Map(dyes[0].map((k,i)=>[packed(k),packed(v[i])])));

// Hand-pixelled parts share a 48 by 40 registration box.
const rider=sprite(48,40,()=>{
 // Curled tail and lime racing jersey
 oval(12,23,7,5,0);oval(12,23,5,4,27);oval(12,23,4,3,29);oval(13,24,3,3,0);box(12,23,3,2,28);
 oval(22,24,7,6,0);oval(22,24,5,5,27);oval(24,23,4,4,29);box(16,20,12,2,34);
 line(31,24,36,20,0,2);line(32,19,37,24,0,2);line(34,20,36,22,4);
 line(22,22,30,25,0,3);line(30,25,33,22,0,3);line(23,22,30,25,29,2);line(30,25,33,22,29,2);box(33,22,2,2,31)
});
function bitmap(rows,pal){return sprite(Math.max(...rows.map(r=>r.length)),rows.length,()=>rows.forEach((r,y)=>[...r].forEach((s,x)=>{if(s in pal)px(x,y,pal[s])})))}
const head=bitmap([
'.......#########...............',
'.....##rrrroowww##.............',
'....#rrroooorowwww#............',
'...#rroowworrrowwww#...........',
'..#rrowwoorrrrrowwww#..........',
'..#rooworrrrrrrrOWWWW#.........',
'.#rrooorrRRRRRRRRRRRR######....',
'.#RrrrRRRR###########rrrrrr##..',
'.#RR###RR#OOOOOOOOOOOOOOOOOOO#.',
'.#R#yyy##WWWWWWWWWW############',
'.##yyYyy#Wwwwwwwww#ggggg#......',
'.##yYYYy#Wwwwwwwww#GGGGGG###...',
'.##yyYyy#Wwwwwwwww#GGGGGGGGG#..',
'..##yyy##WWwwwwwwW#GGGG#GG#GG#.',
'...####gg#WWWWWWW#gGGGGGGGGGG#.',
'....#gGGGG#######gGGGGGGGGGGG#.',
'....#ggGpppGGGGGGGGGGGGGG###.#.',
'.....#ggGppGGG##GGGGGG####LL#..',
'......#gggGGGGGL######LLLLL#...',
'.......##ggggGGGLLLLLLLLL##....',
'.........###gggggggLLL###......',
'............##########.........'
].map((r,i)=>i===16?r.replace('###.#','####.'):r),{'#':0,r:35,R:34,o:36,O:33,w:55,W:63,g:27,G:29,L:31,p:37,y:45,Y:47});
const shell=bitmap([
'................................................',
'.##########.........................####........',
'..#wwwwwww##......................##oooo##......',
'...#rrrrrrr########################orrrrrr#.....',
'....##RRR##rrrooooooooowwwwwwwwwworrRRRrrr#....',
'.....#RR#oorrrrrrrrrrrrrrrrrrrrrrrrRRRRRRR##...',
'....##RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#yy#..',
'...#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#wwy#.',
'..#EEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRE###..',
'..#ssssEEEERRRRRRRRRREEEEEEEEEEEEEEEEEEEEEE###.',
'...#ssssssEEEEEEEEEEEEEEEEEEEEEEE##ssssssssss#.',
'....##############################.##########..'
],{'#':0,r:35,o:37,w:55,R:34,E:33,s:4,y:46});
const rubber=bitmap([
'....#####....','..##bbbbb##..','.#bbccbbbb##.','.#bc#####bb#.','#bb#yyyyy#bb#','#bb#ywwwy#bb#','#bb#yw#wy#bb#','#ab#ywwwy#ba#','#ab#yyyyy#ba#','.#ab#####ba#.','.##abbbbba##.','..##aaaaa##..','....#####....'
],{'#':0,a:1,b:2,c:4,y:45,w:47});
const cutie=bitmap([
'.......##.......','......#yy#......','......#wy#......','.....#wwyy#.....','#####wwyyyy#####','#wwwwyyyyyyyyyo#','.#wyyyyyyyyyyo#.','..#yyyyyyyyyo#..','...#yyyyyyyo#...','...#yyyyyyyo#...','..#yyyyyyyyoo#..','..#yyyo##yyoo#..','..#yo##..##yo#..','..###......###..'
],{'#':0,w:55,y:46,o:44});
const gemIcon=bitmap(['...###########...','..#wppppppphhh#..','.#wwqhppppphhhq#.','#wwqhhpppppphhqq#','#################','.#qqhhppppphhqq#.','..#qqhhppphhqq#..','...#qqhhphhqq#...','....#qqhphqq#....','.....#qqhqq#.....','......#qhq#......','.......#q#.......','........#........'],{'#':0,w:55,p:59,h:58,q:57});
function wheel(x,y,t){blit(rubber,x-6,y-6);for(let i=0;i<3;i++){const v=2.0944*i+t;px(x+cos(v)*2,y+sin(v)*2,42)}}
// Leave 14 columns behind the kart for the free edge of the cape.
// The neck stays fixed. The travelling fold grows toward the pointed hem.
function cape(t,dy,fast){
 const phase=t*(fast?14:8);
 function fold(i){
  const u=i/29;
  return 20+dy-u*(fast?4:6)+(3.6*sin(phase-i*.29)+1.3*sin(phase*.68-i*.16))*u;
 }
 function edge(i){
  const u=i/29,wind=fold(i);
  return [R(wind-1-3*u),R(wind+1+5*u)]
 }
 for(let i=0;i<30;i++){
  const x=19-i,[top,low]=edge(i),[p,q]=edge(Math.max(0,i-1));
  const notch=Math.max(0,i-24);
  box(x,Math.min(top,p)-1,1,Math.max(low,q)-Math.min(top,p)+3,0);
  if(i<29){
   box(x,top,1,low-top+1,34);box(x,top,1,Math.max(1,R((low-top)*.64)),35);
   box(x,top,1,1,36);
   if(i>3&&i<12||i>19&&i<26)px(x,top,37);
   if(i>15)px(x,low-1,36)
  }
  if(notch){
   const middle=R(fold(i)+1);
   box(x,middle-notch+1,1,2*notch-1,0);
   if(notch>1)c.clearRect(x,middle-notch+2,1,2*notch-3)
  }
 }
}
const riderBuff=sprite(62,48,()=>{}),bike=riderBuff.getContext("2d",{willReadFrequently:true});
const rot=sprite(96,72,()=>{}),rr=rot.getContext("2d"),pixels=rr.createImageData(96,72);
function gecko(x,base,t,sz=1,angle=0,boost=false,jump=0,hit=false,tongue=false,win=false,skin=save.skin,kit=save.kit,hat=save.hat){
 const old=c;c=bike;c.clearRect(0,0,62,48);c.save();c.translate(14,8);
 const shift=R(sin(t*13)),dy=jump?1:shift===1?1:0;
 cape(t,dy,boost);
 blit(rider,0,0);
 const hy=1+dy,eye=hy+10;blit(head,12,hy);
 if(hit){line(24,eye,28,eye+4,0);line(28,eye,24,eye+4,0)}
 else if((mod(t,3.8)>3.65&&!jump)||win){line(24,eye+3,26,eye+1,0);line(26,eye+1,28,eye+3,0)}
 else {let ey=eye+(jump<0?1:0);oval(27,ey+1,3,3,0);box(25,ey-1,2,2,55);px(28,ey+2,4);
 if(boost){line(22,eye-1,29,eye+1,0,2)}}
 box(36,17+hy,2,1,35);box(37,18+hy,2,1,59);
 if(tongue){line(35,hy+17,42,hy+20,0,2);line(42,hy+20,46,hy+18,0,2);line(35,hy+17,42,hy+20,59);line(42,hy+20,46,hy+18,59)}
 if(win){line(22,24,15,15,0,4);line(23,24,16,15,29,2);box(14,14,6,4,0);box(15,15,4,2,30)}
 if(hat===1){box(26,8+hy,17,2,46);box(24,7+hy,12,1,45)}
 if(hat===2){poly(0,16,7,14,0,21,4,25,0,29,4,36,0,34,8);poly(46,17,7,16,2,22,5,25,1,29,5,34,2,33,7);px(25,5,35)}
 if(hat===3){line(18,9,12,3,0,2);ball(12,3,3,0);ball(12,3,2,61)}
 blit(shell,0,22+dy);
 box(14,26+dy,20,8,35);box(14,26+dy,17,1,37);box(16,33+dy,16,2,34);box(17,35+dy,14,1,0);
 oval(24,29+dy,5,5,0);oval(24,29+dy,4,4,7);box(22,26+dy,5,1,0);line(26,27+dy,23,32+dy,0,1);line(25,27+dy,22,32+dy,0,1);
 if(kit===1){c.clearRect(0,31,48,9);poly(0,1,29,11,33,37,33,47,28,42,37,12,39,4,35);poly(60,3,31,11,34,36,34,45,31,40,36,12,37);box(13,35,23,1,7)}
 else if(kit===2){poly(0,1,20,15,28,8,37,1,38,5,29);poly(46,2,22,12,28,7,35,3,36,6,29);box(7,31,8,6,0);box(7,32,7,3,4);box(16,35,21,2,60);box(18,37,16,1,0);ball(38,30,4,0);ball(38,30,3,61)}
 else for(let u of [11,37])wheel(u,33,t*17);
 c.restore();
 if(skin){let image=c.getImageData(0,0,62,48),pixels=new Uint32Array(image.data.buffer),map=paintMaps[skin];for(let i=0;i<pixels.length;i++)pixels[i]=map.get(pixels[i])??pixels[i];c.putImageData(image,0,0)}
 c=old;
 angle=R(cap(angle,-.62,.62)*32)/32;
 if(!angle)blit(riderBuff,x-38*sz,base-48*sz,sz);
 else {
  const src=new Uint32Array(bike.getImageData(0,0,62,48).data.buffer),out=new Uint32Array(pixels.data.buffer),co=cos(angle),si=sin(angle);
  out.fill(0);
  for(let j=0;j<72;j++)for(let i=0;i<96;i++){
   const X=R(38+co*(i-48)+si*(j-48)),Y=R(41+co*(j-48)-si*(i-48));
   if(X>=0&&X<62&&Y>=0&&Y<48)out[j*96+i]=src[Y*62+X]
  }
  rr.putImageData(pixels,0,0);blit(rot,x-48*sz,base-55*sz,sz)
 }
}
function crab(x,y,t){
 x=R(x);y=R(y);let bob=R(sin(6*t));
 for(let dir of [-1,1]){
 let arm=x+dir*10,level=y-10+dir*bob*2;
 line(x+5*dir,y-6,arm-1,level,0,2);oval(arm,level,3,3,0);oval(arm,level,2,2,35);box(arm-1,level-3,2,2,0);px(arm-2,level-1,38);
 for(let k=0;k<2;k++){line(x+dir*(3+2*k),y-4,x+dir*(5+3*k),y-2,0,2);box(x+dir*(5+3*k),y-2,2,2,0)}
 }
 oval(x,y-6,8,5,0);oval(x,y-6,7,4,35);oval(x,y-4,4,2,37);
 for(let d of [-3,3]){oval(x+d,y-10+bob,3,3,0);oval(x+d,y-10+bob,2,2,7);box(x+d-1,y-10+bob,2,mod(t,2.3)>2.15?1:2,0)}
 box(x-1,y-5,3,1,0)
}

// Coconut Coast. Four scrolling planes with integer-pixel motion.
const sky=sprite(320,180,()=>{
 box(0,0,320,98,11);box(0,0,320,16,10);
 for(let [y,n] of [[35,12],[54,13],[70,14],[86,15]])box(0,y,320,100-y,n);
 oval(239,49,26,26,14);oval(239,49,21,21,23);oval(239,49,18,18,7);
 box(214,58,24,1,23);box(249,62,16,1,23);
 box(0,95,320,85,18);box(0,95,320,2,14);box(0,97,320,8,20);box(0,105,320,10,19);
 for(let i=0;i<95;i++){let y=97+F(rand(110+i)**2*34);box(rand(i+6)*318,y,2+rand(i+46)*10,1,i%4?20:13)}
});
function cloud(w,h,seed){return sprite(w,h,()=>{
 for(let i=0;i<9;i++){
 let x=(i+1)*w/11,r=F(Math.min(h-3,w/7)*(.28+.72*sin(i/9*Math.PI))* (.58+.48*rand(seed+i)));
 oval(x,h-3,r+3,r,14);oval(x-1,h-4,r+1,r-1,7)
 }
 box(0,h-4,w-6,2,7);box(4,h-2,w-14,1,14);box(w-5,h-4,5,1,7);
 box(12,h-7,w*.36,2,63);box(w*.48,h-6,w*.25,2,63)
})}
const clouds=[cloud(78,21,3),cloud(47,14,19),cloud(96,26,41),cloud(51,11,56)];
function island(style){
 return sprite(230,48,()=>{
 let pts=style===0?[[0,43],[16,40],[32,34],[35,25],[42,23],[50,9],[53,8],[56,5],[66,4],[71,15],[81,18],[88,32],[94,27],[101,23],[106,18],[110,17],[118,33],[139,38],[146,43]]:[[24,43],[44,36],[54,34],[67,26],[78,26],[89,15],[96,13],[100,22],[116,33],[120,27],[124,18],[126,8],[131,7],[137,3],[146,3],[149,13],[155,17],[159,31],[167,36],[171,34],[180,33],[191,41],[209,43]];
 for(let i=1;i<pts.length;i++){
  let [x,y]=pts[i-1],[u,v]=pts[i];
  for(let k=x;k<u;k++){
   let top=R(y+(v-y)*(k-x)/(u-x)+sin(k*1.3)*.45);
   let light=style===0?19:20;
   box(k,top,1,45-top,light);if(v>y)box(k,top+2,1,43-top,style===0?18:19);
   if(k%5<2&&top<33)box(k,top+4,1,rand(k)*10,light);
   if(k%4===1)oval(k,top+2,3,2,light);
   box(k,41-R(2*sin(k/8)),1,3,style===0?18:19)
  }
 }
 box(0,44,230,1,14);
 })
}
const isles=[island(0),island(1)];
function palm(mirror,scale,alt=0){
 return sprite(108,111,()=>{
 let sign=mirror?-1:1,ox=54,oy=26;
 for(let j=0;j<85;j++){
 let k=ox-sign*R(j*j/289),col=j%7===0?24:25;
 box(k-2,oy+j,5+F(j/24),1,col);box(k+1,oy+j,2,1,j%7===0?25:26)
 }
 function frond(dx,dy,bend,width,top,bottom){
   let len=F(Math.sqrt(dx*dx+dy*dy))+8;
   for(let j=0;j<len;j++){
     let f=j/len,x=ox+sign*dx*f,y=oy+dy*f-bend*f*(1-f)*4;
     let size=1+sin(f*Math.PI)*width;
     if(j%7===2&&j>9)size*=.37;
     let dd=R(size*.48);
     line(x,y,x-sign*dd,y+size,bottom,2);line(x,y,x-sign*dd*.55,y+size*.35,top,1)
   }
 }
 frond(-34,-14,7,7,27,25);frond(21,-19,5,7,27,25);
 frond(-48,14,15,9,26,24);frond(45,11+alt,14,10,27,25);
 frond(-29,31,15,10,27,25);frond(22,34,13,9,26,24);
 frond(-8,34,3,5,26,25);
 for(let [dx,dy] of [[-4,4],[3,3],[1,9]]){oval(ox+dx,oy+dy,4,4,24);oval(ox+dx+1,oy+dy-1,2,2,43)}
 })
}
const trees=[palm(false),palm(true,1,8)];
const bank=sprite(387,55,()=>{box(0,28,387,27,25);
 for(let layer=0;layer<2;layer++)for(let j=-5;j<=390;j+=5){
 let y=R(13+layer*8+sin(j/17+layer)*5+rand(j+7)*4);
 let n=layer?25:26;oval(j,y,8,7,n+1);oval(j-2,y+3,9,8,n);box(j,y+5,7,18,n);
 if(j%20===0)line(j-1,y,j+1,y-4,n+1,2)
 }
});
function boat(x,y,t){
 y+=R(sin(2*t));box(x-15,y,31,2,17);box(x-12,y+2,24,2,17);
 box(x-13,y-1,27,1,38);box(x+5,y-9,2,8,17);box(x-6,y-9,2,8,17);box(x-9,y-10,19,2,43);
 box(x-2,y-18,1,8,17);box(x-1,y-18,6,3,36);box(x,y-16,6,1,7);box(x-18,y+4,21,1,13);box(x+8,y+5,11,1,13)
}
const stall=sprite(77,63,()=>{
 for(let k=0;k<2;k++){box(10+51*k,20,4,42,41);box(12+51*k,20,1,42,43)}
 box(12,20,51,18,25);box(12,24,49,5,25);
 box(16,7,45,11,41);box(17,8,43,9,54);text('KELAPA',38,9,41);
 for(let i=0;i<10;i++){
  let x=i*7+2;
  for(let j=0;j<9;j++)box(x+R((4-i)*(9-j)*.2),17+j,8,1,i%2?39:36);
  box(x,26,7,3,i%2?53:34);box(x+1,29,5,1,i%2?53:34)
 }
 box(6,40,61,23,42);box(6,40,61,3,38);box(8,43,58,1,41);
 for(let j=11;j<66;j+=7)box(j,44,1,16,41);
 for(let [x,y] of [[18,36],[25,36],[21,33],[33,36]]){oval(x,y,4,4,26);oval(x+1,y-1,3,3,28);box(x,y-3,3,1,31)}
 // Ginger shop cat asleep on the counter.
 oval(50,36,8,4,44);box(43,34,9,6,45);box(43,32,2,3,45);box(50,32,2,3,45);
 box(44,36,2,1,41);box(49,36,2,1,41);box(46,37,3,2,39);
 for(let k=0;k<3;k++)box(52+2*k,33,1,2,43)
});

const soil=sprite(384,104,()=>{
 for(let i=0;i<24;i++){
 let x=i*16;
 box(x,0,16,104,1);box(x,0,16,39,40);box(x,0,16,21,41);box(x,0,16,13,42);
 for(let k=0;k<8;k++){
 let y=[9,17,35,57][k%4]+F(rand(i+k*66)*10),x0=x+F(rand(i*9+k)*11);
 let n=[43,40,1,2][k%4];box(x0,y,5,2,n);box(x0+1,y-1,3,1,n)
 }
 let r=F(rand(i)*5);
 box(x,0,16,7+r,41);box(x,0,16,4+r,26);box(x,0,16,3+r,28);box(x+1,2+r,9,2,27);
 box(x+6,3+r,3,2,27);box(x+10,1,4,1,30);box(x,0,16,1,31)
 }
});
function road(offset,gy){
 for(let i=0;i<320;i++){
 let x=i+offset,y=gy(x);if(canvas.height>y+104)box(i,y+104,1,canvas.height-y-104,1);
 c.drawImage(soil,mod(x,384),0,1,104,i,y+3,1,104);
 box(i,y-1,1,1,25);box(i,y,1,3,54);px(i,y,7);
 if(mod(x,16)<3)px(i,y+2,45)
 }
}


ctx.imageSmoothingEnabled=false;
function poly(n,...points){
 let min=300,max=-300;for(let i=1;i<points.length;i+=2){min=Math.min(points[i],min);max=Math.max(points[i],max)}
 for(let y=R(min);y<=R(max);y++){let cut=[];
 for(let i=0;i<points.length;i+=2){let j=(i+2)%points.length;let x1=points[i],y1=points[i+1],x2=points[j],y2=points[j+1];if((y1<=y&&y2>y)||(y2<=y&&y1>y))cut.push(x1+(x2-x1)*(y-y1)/(y2-y1))}
 cut.sort((a,b)=>a-b);for(let i=0;i<cut.length;i+=2)box(R(cut[i]),y,R(cut[i+1])-R(cut[i])+1,1,n)
 }
}
function bands(...colors){for(let i=0;i<colors.length;i+=2)box(0,colors[i],320,180-colors[i],colors[i+1])}
function gleam(x,y,n=55,r=2){box(x-r,y,2*r+1,1,n);box(x,y-r-1,1,2*r+3,n)}
function dots(x,y,X,Y,d,col){for(let i=0;i<=d;i++)box(x+(X-x)*i/d,y+(Y-y)*i/d,2,2,col)}
function ball(x,y,r,n){oval(x,y,r,r,n)}
function stripe(x,y,w,h,n){box(x+1,y,w-2,h,n);box(x,y+1,w,h-2,n)}
function sparkleField(seed,num,top,bottom,A,B){
 for(let i=0;i<num;i++){let x=rand(i*17+seed)*320,y=rand(i*22+seed+4)*(bottom-top)+top;if(i%19===7)gleam(x,y,B,1);else px(x,y,i%5?A:B)}
}
function hills(base,depth,n,seed){for(let x=0;x<320;x++){const y=base+R(depth*(.52*sin(seed+x*.039)+.34*sin(.11*x+seed*3)+.08*sin(x*.63)));box(x,y,1,180-y,n)}}
function puff(x,y,w,h,a,b){for(let k=0;k<5;k++){let r=R(h*(.32+rand(k*19+x)*.68));oval(x+R(k*.17*w),y-r,R(w*.16),r,a)}
 box(x-w*.2,y-3,w,4,a);box(x-w*.08,y,w*.98,2,b);box(x+w*.28,y+4,w*.42,1,b)}

const flame=bitmap([
'.......##.......','.......#r#......','......#ro#......','......#ror#.....','...#.#rooor#....','..#r##royyo#....','..#rroroyyyo#...','.#roooroyyyo##..','.#roooyyyyyo#r#.','#roooyyyyyyyor#.', '#rooyyyyyyyyyo#.', '#royywwyyywwyy#.', '#royy##yyy##yy#.', '.#oyy##yyy##y#..','.#royyyyyyyyo#..','..#royyyyyyo#...','...##ooooo##....','.....#####......'],{'#':0,r:35,o:36,y:46,w:7});
const penguin=bitmap([
'......######......','.....#bbbbbb#.....','....#bbbbbbbb#....','...#bbbccccbbb#...','...#bcwwccwwcb#...','...#bwwwwwwwwb#...','...#bw##ww##wb#...','...#bw##yy##wb#...','...#bwwyyyywwb#...','..#bbwwoooowwbb#..','.#bbrrrwwwwrrrbb#.','#bbrrrrrrrrrrrrbb#','#bc#wwwrrwwwww#cb#','###bwwwrrwwwwwb###','..#bwwwwwwwwwwb#..','..#bcwwwwwwwwcb#..','...#bccccccccb#...','..##yy######yy##..','..#yyyy#..#yyyy#..','..######..######..'],{'#':0,b:2,c:8,w:55,y:46,o:44,r:35});
const jelly=bitmap([
'......######......','....##wwpppp##....','...#wppppppppp#...','..#wppppppppppq#..','.#wpppppppppppqq#.','.#ppppppppppppqq#.','#pppp##pppp##ppqq#','#pppp##pppp##ppqq#','#ppppppp##pppppqq#','#qqpppppppppppqqq#','.##qqqqqqqqqqq##..','...############...','..#p#..#p#..#p#...','..#p#..#p#..#p#...','...#p#..#p#..#p#..','....#....#....#...'],{'#':0,w:55,p:59,q:58});
const saucer=bitmap([
'........######........','.......#ccaaab#.......','......#ccaaaabb#......','.....#caaaaaaaaa#.....','.....#aaa#aa#aaab#....','.....#aaa#aa#aaab#....','....##############....','..##wwwwwwwwwwwwww##..','.#pppppppppppppppppp#.','#pwyypprryypprryypppp#','#ssssssssssssssssssss#','.####################.','......#yyyyyyyy#......','.......########.......'],{'#':0,w:55,p:62,s:3,y:46,r:36,c:7,a:61,b:60});
const enemies=[null,flame,penguin,jelly,saucer,saucer];

function earth(n,ground,offset){
 let [rim,lip,base,shade,dark,detail]=[[7,28,42,41,40,43],[47,36,33,32,40,34],[55,63,62,8,16,11],[7,21,18,17,16,19],[59,58,56,2,1,57],[61,20,25,1,0,26]][n];
 for(let x=0;x<320;x++){
  let g=ground(x),p=x+offset,v=F((p+5)/15),k=F(p/7);
  box(x,g,1,canvas.height-g,dark);box(x,g,1,22+F(rand(v)*10)+R(4*sin(p*.09)),shade);
  box(x,g,1,10+F(rand(k)*8),base);box(x,g,1,4+F(rand(k+20)*4),lip);
  box(x,g-1,1,2,rim);px(x,g+1,n===4?7:rim);
  if(n===2&&mod(p,13)<3)box(x,g+4,1,10-mod(p,13)*3,63);
  if(n>=4&&mod(p,13)<7)box(x,g+4,1,1,0);
 }
 for(let i=0;i<33;i++){
 let x=mod(R(rand(i*3+n)*354)-offset,354)-17,y=Math.max(ground(x),ground(x+12))+10+rand(7*i)*31;
 if(n<4){stripe(x,y,3+R(rand(i)*5),3,i%2?shade:dark);box(x+1,y-1,2,1,i%2?detail:base)}
 else {line(x,y,x+6,y,shade);line(x+6,y,x+12,y-6,shade);px(x+12,y-6,detail)}
 }
}

function boost(x,g){let y=g(x);tileFrame(x-14,y-7,29,9,60);
 for(let i=-1;i<=1;i++){let d=x+i*8-2;line(d,y-6,d+3,y-4,7,2);line(d+3,y-4,d,y-2,7,2)}}
