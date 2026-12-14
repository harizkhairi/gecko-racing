// Vector scenery and sprites. Coordinates are in game units.
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d');
const ink='#112745',white='#fffcec',sun='#ffda39',TAU=Math.PI*2;
function at(x,y,s=1,r=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(r)}
function back(){c.restore()}
function paint(fill,stroke='',w=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function shape(d,...a){const p=new Path2D(d);if(a[0]){c.fillStyle=a[0];c.fill(p)}if(a[1]){c.strokeStyle=a[1];c.lineWidth=a[2]||1;c.stroke(p)}}
function disc(x,y,r,col,stroke,w,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);paint(col,stroke,w)}
function box(x,y,w,h,r,...a){c.beginPath();c.roundRect(x,y,w,h,r);paint(...a)}
function grad(y,h,...cols){let g=c.createLinearGradient(0,y,0,h);cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a));return g}
function label(t,x,y,size,color=white,line=0,face='Racing',outline=ink){
  c.font=size+'px '+face;c.textAlign='center';c.textBaseline='middle';
  if(line){c.strokeStyle=outline;c.lineWidth=line;c.strokeText(t,x,y)}
  c.fillStyle=color;c.fillText(t,x,y)
}
function star(x,y,s,r=0){
  at(x,y,s,r);
  const d='M-4 -23 Q0 -31 4 -23 L10 -11 24 -9 Q30 -8 25 -2 L15 8 17 22 Q18 28 12 25 L0 19 -13 25 Q-19 27 -17 20 L-15 8 -26 -3 Q-30 -9 -23 -10 L-10 -11Z';
  shape(d,'#ff9e12',ink,4);c.scale(.9,.85);c.translate(0,-2);shape(d,'#ffe439');
  shape('M-18 -5L-6 -7 0 -19 2 -10 -2 -3Z','#fffac2');back()
}
const skins=[['#ff4c38','#ac2042','#ff9461'],['#15cce6','#15539c','#9ffff2'],['#a56aff','#6933aa','#e4baff']];
function wheel(x,y,spin){
  at(x,y,1,spin);disc(0,0,31,'#263650',ink,5);
  for(let k=0;k<12;k++){c.rotate(TAU/12);box(-5,-31,10,6,2,'#435271')}
  disc(0,0,21,'#8598ab',ink,4);disc(0,0,15,'#ffbf24',ink,3);
  for(let i=0;i<5;i++){c.rotate(TAU/5);disc(0,10,2.5,ink)}
  disc(0,0,5,white,ink,2);back()
}
function kart(x,y,s,tilt,spin,skin,t){
  at(x,y,s,tilt);c.translate(0,-33);
  const [red,dark,light]=skins[skin];
  // Scarf, tail and seat
  at(-31,-82,1,Math.sin(t*8)*.06);
  shape('M0 3 Q-25 -14 -50 -6 Q-75 1 -100 -16 L-90 1 -104 9 Q-68 21 -45 11 Q-28 7 -9 22Z',red,ink,4);
  shape('M-32 0 Q-71 13 -89 0',null,light,4);back();
  shape('M-44 -32 C-105 -23 -116 -71 -88 -80 C-65 -88 -61 -59 -78 -63 Q-76 -74 -87 -68 Q-99 -48 -52 -53Z','#77d934',ink,4);
  shape('M-74 -10 L-74 -53 Q-74 -68 -59 -66 L-42 -62 L-10 -25 48 -58 Q54 -61 65 -52 L83 -21Z','#33435e',ink,5);
  shape('M-50 -20 Q-50 -77 -25 -88 L6 -81 Q19 -63 23 -24Z','#69c832',ink,5);
  disc(-8,-49,17,'#eaff8b',null,0,23);
  shape('M26 -35L48 -66 M39 -76L55 -55',null,ink,8);
  shape('M-25 -67 Q-5 -47 32 -63 Q40 -77 44 -64 Q58 -66 53 -54 Q53 -46 36 -47 Q-15 -28 -33 -56','#8ce142',ink,4);
  // Head and helmet
  at(-7,-104,1,Math.sin(t*4)*.024);
  shape('M-46 -18 Q-48 -67 1 -68 Q44 -67 48 -26 C90 -21 76 18 45 24 C9 36 -48 30 -46 -18Z','#90e549',ink,5);
  shape('M-26 8 Q15 19 67 0 Q63 28 9 24 Q-16 23 -26 8','#e4ff91');
  disc(55,-14,3,ink);disc(65,-12,2.5,ink);
  shape('M4 2 Q28 18 61 2 Q21 36 4 2Z',ink,ink,3);
  shape('M18 13 Q26 10 39 14 Q26 19 18 13','#fb7566');
  disc(-10,0,9,'#ff9569',null,0,5);
  for(let i=0;i<3;i++)disc(-29+i*6,-12+(i%2)*5,2.5,'#45aa46');
  disc(18,-29,22,white,ink,4,26);disc(25,-28,12,ink,null,0,16);disc(28,-34,5,'white');disc(21,-24,2,'white');
  shape('M-56 -15 Q-68 -80 -10 -85 Q36 -90 54 -55 L-1 -45 L-12 -17 L-39 -5Z',red,ink,5);
  shape('M-50 -43 Q-40 -76 -11 -77 Q-25 -71 -31 -44Z',light);
  shape('M-15 -82 Q1 -73 4 -49 L20 -51 Q15 -72 1 -82Z',white);
  shape('M-13 -44 Q40 -69 69 -54 Q82 -46 65 -43 L1 -37Z',dark,ink,4);
  helmet(t);disc(-33,-21,18,red,ink,4);star(-33,-22,.48,-.15);back();
  // Body
  shape('M-84 -30 L-118 -42 -112 -25 -90 -18 M-84 -26 L-115 -15 -110 -5 -75 -9','#96bdca',ink,5);
  shape('M-103 -38 Q-72 -60 -49 -38 L16 -40 L50 -53 Q94 -57 108 -24 L121 -19 117 2 76 8 -91 8Z',red,ink,5);
  shape('M-51 -17 L35 -24 70 -15 116 -13 112 0 -65 3Z',dark);
  shape('M33 -39 Q68 -55 88 -40 L50 -36Z',light);
  shape('M-110 -49 L-116 -69 -72 -63 -65 -46Z',red,ink,4);
  box(-42,-34,71,5,2,light);
  disc(-6,-18,21,white,ink,4);label(String((save.skin+7)%10),-6,-14,34,ink);
  disc(104,-23,10,'#fff5a0',ink,4,7);box(89,-7,38,11,5,'#b8d3d7',ink,4);
  wheel(-72,0,spin);wheel(67,0,spin);
  if(save.kit===1){shape('M-130 -3 Q-67 19 125 -1 L100 16 L-99 16Z','#19e4de',ink,4);disc(70,7,6,white)}
  if(save.kit===2){shape('M-79 -35L-144 -85L-124 -34Z',light,ink,5);shape('M-104 -17 L-158 -22 L-131 -6 L-164 -1 L-103 2Z',sun,ink,4)}
  back()
}
const palettes=[
 ['#30bdf5','#95e6fb','#fff0b7','#fbffff','#60c6ce','#32b3aa','#138e81','#09665f','#08464c','#80d72a','#975339'],
 ['#9e78eb','#ff9996','#ffe392','#ffebc0','#db86a3','#ba669c','#774988','#4a3670','#332654','#ffa63a','#893e47'],
 ['#252369','#4956bc','#e879ba','#b1b6ec','#6354ad','#444395','#2b3274','#17265a','#121c41','#50e3d1','#543879']
];
function palm(x,y,s,flip,p){
  at(x,y,s);c.scale(flip,1);
  shape('M-23 6Q15 -123 70 -227 L83 -222 Q38 -107 21 8Z',p[7]);
  for(let i=0;i<8;i++){at(75,-220,1,i*.65-2.25);
    shape('M0 0Q37 -90 138 -25 Q102 -36 84 -25 L65 -39 72 -23 46 -20 30 -30 34 -15Z',i%2?p[6]:p[7]);back()}
  disc(69,-205,13,p[8]);disc(88,-214,11,p[8]);back()
}
function cloud(x,y,s,col){
  at(x,y,s);shape('M-142 2 Q-135 -19 -96 -15 Q-86 -57 -46 -42 C-24 -125 68 -93 72 -36 Q116 -44 124 -13 Q163 -16 168 2Z',col);back()
}
function coast(w,h,x,t,level){
  const p=palettes[level],scale=h/720;at(0,0,scale);w/=scale;
  box(0,0,w,720,0,grad(0,460,...p.slice(0,3)));
  const sx=w*.76;
  for(let r of [105,84,65])disc(sx,170,r,'#fffcb42b');
  disc(sx,170,55,level===2?'#fff9e2':'#fff8b5');
  if(level===2)for(let i=1;i<70;i++)disc((i*143)%w,(i*i*51)%325,1+i%3/2,white);
  for(let i=0;i<w/410+2;i++)cloud(i*410-((x*.06+t*5)%410),212+Math.sin(i*7)*68,.55+(i%2)*.36,p[3]);
  for(let i=-1;i<w/350+1;i++){
    at(i*350-x*.09%350,440,1);
    shape('M-210 17 Q-114 -47 -46 -154 Q-15 -194 16 -158 Q125 -26 231 14Z',p[4]);
    shape('M-11 -170 L19 -100 -3 -111 9 -79 -46 -147Z','#ffffff38');back()
  }
  box(0,408,w,202,0,p[5]);
  for(let i=0;i<50;i++)box(((i*241-x*.2)%(w+60)+w+60)%(w+60)-60,417+i*29%110,20+i%7*9,3,2,'#d3fff771');
  for(let i=-1;i<w/320+2;i++){
    const dx=i*320-x*.3%320;
    disc(dx,500,210,p[6],null,0,i%2?109:60);
    if(i%2)palm(dx+25,414,.51,-1,p)
  }
  for(let i=-1;i<w/95+2;i++){
    const dx=i*95-x*.54%95;
    disc(dx,525,95,p[7],null,0,80+i%3*19);
    disc(dx+25,561,115,p[8],null,0,90+i%4*10)
  }
  for(let i=0;i<4;i++){
    at(w*.19+37*i+Math.sin(t*.5)*25,211-i%3*24,.7+i*.08);
    shape('M-11 -5Q-3 -5 0 2 Q6 -5 12 -4',null,p[7],3);back()
  }
  back()
}
function road(w,h,offset,y,level){
  const p=palettes[level];
  c.beginPath();c.moveTo(-20,h+60);
  for(let i=-20;i<w+28;i+=6)c.lineTo(i,y(i+offset));
  c.lineTo(w+28,h+60);paint(grad(h*.6,h,p[10],p[8]),ink,36);
  c.save();c.clip();
  for(let i=-1;i<w/65+2;i++){
    let xx=i*65-offset%65,yy=y(xx+offset);
    for(let j=0;j<7;j++){
      at(xx+(j%2)*31,yy+56+j*48,1,.25);
      box(-12,-7,24,14,5,'#30163d40');back()
    }
  }back();
  for(let [width,col] of [[31,p[7]],[24,p[9]],[12,'#fff4ae']]){
    c.beginPath();
    for(let i=-20;i<w+28;i+=5)c.lineTo(i,y(i+offset)-(width===12?10:0));
    paint(null,col,width)
  }
}
function flag(x,y,s=1,flip=1){
  at(x,y,s);c.scale(flip,1);
  box(-4,-178,8,178,4,white,ink,4);disc(0,-180,9,sun,ink,3);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    let a=i*17,b=-169+j*17,u=Math.sin(i)*5,v=Math.sin(i+1)*5;
    c.beginPath();c.moveTo(a,b+u);c.lineTo(a+17,b+v);c.lineTo(a+17,b+17+v);c.lineTo(a,b+17+u);paint((i+j)%2?ink:white)
  }back()
}
