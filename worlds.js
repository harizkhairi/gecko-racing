// All artwork is drawn in canvas coordinates so the terrain and actors scale together.
skins.push(['#ffaf23','#e14c21','#ffed91'],['#6af098','#1d9183','#cbff87'],['#ff75be','#b62d93','#ffe4dd']);
palettes[1]=['#651657','#ff6650','#ffc65e','#ffb580','#c54646','#ff7022','#962935','#541e40','#371637','#ff8127','#881e2a'];
palettes[2]=['#4b68cd','#67e2ff','#eef9ff','#f8ffff','#b8eeff','#60bddf','#4385b5','#355792','#182e60','#47dfed','#629bde'];
palettes.push(['#007fd2','#3bddea','#b7fcef','#defefc','#1594bb','#248cdc','#046fbb','#065394','#0a3062','#2bfdc2','#1464a9'],
['#151244','#482591','#e754ae','#9570e4','#62369d','#532583','#462275','#26125d','#130e39','#db71ff','#602699'],
['#081836','#07546e','#41e6b6','#89fadd','#136779','#095766','#173864','#0d234d','#090d33','#66ffe9','#246596']);
function helmet(t){
 if(save.hat===1){at(-9,-80,1,-.08);shape('M-26 1Q-49 -25 -12 -22L26 -20Q39 4 20 3Z','#ffd337',ink,4);disc(-5,-18,11,white,ink,4);back()}
 if(save.hat===2){at(-10,-75,1,-.12);shape('M-27 -2L-36 -35L-11 -21L0 -46L14 -22L33 -36L26 -2Z',sun,ink,4);disc(0,-15,6,'#ff477f',ink,3);back()}
 if(save.hat===3){shape('M-15 -79L-25 -112',null,ink,6);disc(-25,-113,12,'#48ffff',ink,4);disc(-28,-116,4,'white')}
}
function gem(x,y,s,t){
 at(x,y,s,.12*Math.sin(t*4));disc(0,0,36,'#ffe5fb59');
 shape('M-19 -20H19L30 -4L0 30L-30 -4Z','#ff3d93',ink,4);
 shape('M-18 -18H18L26 -5H-26Z','#ffb0ee');shape('M-13 -5L0 24L12 -5Z','#ff7fde');shape('M-18 -7L-7 -17L-1 -17L-13 -7Z',white);back()
}
function volcano(x,y,s,t){
 at(x,y,s);for(let j=0;j<6;j++)disc(Math.sin(j*4+t*.6)*19,-126-j*23,18+j*6,'#50204451');
 shape('M-181 10L-65 -70L-33 -127L28 -127L73 -57L172 11Z','#913143','#67233c',4);
 shape('M-135 -20L-22 -104L-73 0L0 -56L48 -6L113 -23L165 7H-170Z','#6e2444');
 shape('M-50 -101L-34 -129L30 -129L62 -77L38 -93L49 -53L5 -111L-22 -60L-20 -103L-67 -66Z','#ff6a16');
 disc(0,-127,34,sun,'#ff6721',7,9);
 for(let i=0;i<11;i++){const u=(i*.19+t*.66)%1;disc((i*23%100-42)*u,-127-245*u*(1-u),2+i%4,sun)}
 back()
}
function ice(x,y,s){
 at(x,y,s);shape('M-162 0L-8 -214L18 -202L135 0Z','#86b8eb');shape('M-8 -214L18 -202L135 0H17Z','#517fc2');
 shape('M-8 -214L18 -202L81 -93L30 -126L18 -87L-5 -136L-61 -82L-50 -129L-96 -91Z','#fffef3');back()
}
function fir(x,y,s){
 at(x,y,s);box(-5,-74,10,82,4,'#43528d');
 for(let j=0;j<3;j++){at(0,-j*26,.95-j*.15);shape('M-45 -9L0 -83L45 -9Z','#185e80');shape('M-40 -17L0 -83L40 -17L19 -25L10 -16L-2 -26L-24 -14L-23 -24Z','#c9f8ff');back()}back()
}
function wave(x,y,s,col){
 at(x,y,s);shape('M-182 25Q-112 9 -67 -62Q-10 -154 56 -73Q11 -93 14 -43Q19 -2 184 20L185 70H-182Z',col);
 shape('M-88 -37Q-68 -88 -21 -104Q44 -120 62 -62Q47 -75 29 -70Q-3 -56 -24 -67L-21 -49L-53 -62Z','#cafff5');disc(71,-87,7,white);disc(86,-71,4,white);back()
}
function planet(x,y,s,color){
 at(x,y,s,-.34);disc(0,0,72,color,ink,4);c.save();c.clip();
 for(let i=0;i<5;i++)box(-90,-66+i*31,180,16,6,i%2?'#37167135':'#ffffff3b');back();
 shape('M-69 -17C-153 -9 -112 31 0 31S153 -9 69 -17',null,ink,17);
 shape('M-69 -17C-153 -9 -112 31 0 31S153 -9 69 -17',null,sun,10);
 disc(-26,-43,12,'#fffff068');back()
}
function habitat(w,h,x,t,n){
 if(n===0){coast(w,h,x,t,n);return}
 const p=palettes[n],scale=h/720;at(0,0,scale);w/=scale;
 box(0,0,w,722,0,grad(0,520,...p.slice(0,3)));
 const wind=(phase==='race'&&course)?Math.min(2,course.intensity[Math.max(0,Math.min(47,Math.floor((x-course.start)/170)))]*2):.3;
 if(n<4){
  disc(.77*w,174,81,'#fffcbd48');disc(.77*w,174,64,'#fffcd0');
  for(let j=0;j<w/350+2;j++)cloud(j*350-(x*.05+t*5)%350,152+47*Math.sin(5*j),.56+(j%2)*.37,p[3])
 }else{
  for(let j=0;j<99;j++){let u=(j*167-x*.032+w*30)%w,v=(j*71)%430;disc(u,v,1+j%3*.46,'#faf0ff');if(j%13===0){box(u-6,v-1,12,2,1,white);box(u-1,v-6,2,12,1,white)}}
  planet(w*.7-x*.024,175,1,n===4?'#fa79b6':'#3eddbd');planet(w*.24-x*.024,253,.37,'#32bcd3');
  for(let j=0;j<4;j++){at(((t*109+j*313)%(w+290))-100,(t*41+15+j*90)%370,.7,.39);box(-134,-2,137,4,3,'#fbf4ff80');disc(0,0,4,white);back()}
 }
 for(let i=-1;i<w/400+2;i++){
  const dx=i*400-x*.12%400;
  if(n===1)volcano(dx,387,.96+i%2*.43,t);
  if(n===2){ice(dx,420,1.06+i%3*.14);ice(dx+155,432,.76)}
  if(n===3){disc(dx,398,172,p[4],null,0,92);palm(dx+40,354,.53,1,p)}
  if(n>=4){disc(dx,414,226,p[5],null,0,97);at(dx,402,.8);shape('M-75 0L-54 -90L-27 -123L-3 -96L16 0Z',p[6]);shape('M-54 -90L-27 -123L-46 -36Z','#ffffff55');back()}
 }
 box(0,385,w,345,0,grad(385,540,p[5],p[8]));
 for(let i=-1;i<w/267+2;i++){
  const dx=i*267-x*.26%267;
  if(n===1){box(dx,389+Math.sin(t*2+i)*5,198,9,6,'#ffcc45');disc(dx,500,143,p[7],null,0,71);volcano(dx+102,496,.47,t)}
  if(n===2){disc(dx,430,187,'#d1f9ff',null,0,40);for(let j=0;j<4;j++)fir(dx+j*68,424,.78+(j%3)*.34)}
  if(n===3){wave(dx,405+Math.sin(t*2+i)*12,.82,p[6]);wave(dx-116,501,.69,p[7])}
  if(n>=4){disc(dx,450,144,p[7],null,0,63);for(let j=0;j<4;j++)disc(dx+j*43,417+j*6,15,p[8],null,0,6)}
  disc(dx,604,253,p[8],null,0,91)
 }
 if(!reduced)for(let i=0;i<26+wind*18;i++){
  const xx=(i*177-x*.43-t*38+100*w)%w,yy=(i*79+t*(33+i%11*4))%528;
  if(n===2)disc(xx,yy,1+i%4,'#ffffffb5');
  if(n===1)disc(xx,528-yy,2+i%3,'#ffce48b8',null,0,4);
  if(n===3)disc(xx,512-yy*.38,3+i%6,null,'#eaffff9e',2)
 }
 back()
}
function scenery(w,h,x,t,n){habitat(w,h,x,reduced?0:t,n)}
function hazard(x,y,t){
 if(level===0)return crab(x,y,t);
 at(x,y-39+Math.sin(t*5)*2,.97);
 if(level===1){shape('M-27 12Q-38 -3 -17 -30L-11 -14Q5 -20 3 -50Q41 -8 20 16Z','#ff5a13',ink,4);disc(0,3,20,sun,null,0,18)}
 if(level===2){disc(0,-3,26,'#203568',ink,4,32);disc(0,1,22,white);shape('M-11 2H11L1 11Z',sun,ink,2);box(-30,-19,58,9,4,'#ff4450',ink,3)}
 if(level===3){for(let i=-2;i<=2;i++)disc(i*12,10,7,'#ff829e',ink,3,12);disc(0,-6,31,'#ff68a7',ink,4,24);disc(-10,-20,6,'#ffe6f7')}
 if(level>=4){at(0,0,1,Math.sin(t*3)*.14);disc(0,-7,21,'#a1f5ff',ink,4);disc(0,9,39,'#d282ed',ink,4,12);for(let i=-1;i<=1;i++)disc(i*22,8,4,sun);back()}
 for(let j of [-1,1]){disc(j*10,-5,4,ink,null,0,6);disc(j*10+1,-7,1.5,white)}back()
}
function miniIsland(x,y,n,s,t){
 const p=palettes[n];at(x,y,s);disc(0,13,116,'#137f9e66',null,0,36);disc(0,0,107,'#fff7cf',ink,5,32);disc(0,-7,96,p[9],p[7],4,25);
 if(n===0){palm(-64,-4,.42,1,p);palm(48,-6,.31,-1,p);disc(-5,-10,24,'#46b95c',p[7],3,14)}
 if(n===1)volcano(0,-9,.64,t);
 if(n===2){ice(-6,-11,.54);fir(-51,-9,.48);fir(46,-4,.6)}
 if(n===3)wave(-6,-21,.55,p[6]);
 if(n===4)planet(0,-51,.51,'#e584fa');
 if(save.patches.includes(n))star(70,-51,.81,.14);
 back()
}
function sticker(n){
 const p=palettes[n],x=['#77ea72','#ff9464','#99ecff','#31e8dd','#cb9cff'][n];
 const paths=['M14 63Q20 32 42 24L52 28L65 60L46 49L33 70Z','M12 65L31 32H50L70 65Z M27 30L40 9L55 30Z','M40 12V68M16 26L64 54M16 54L64 26M29 17L40 25L51 17M29 63L40 55L51 63','M9 57Q19 60 30 30Q52 4 69 34Q24 34 65 61Q31 72 9 57Z','M41 9L49 29L71 32L55 48L60 70L41 57L20 70L26 48L9 32L31 29Z'];
 return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="37" fill="'+x+'" stroke-width="4"/><path d="'+paths[n]+'" fill="'+(n===2?'none':n===1?'#ef5b36':n===4?'#ffde32':'#fefbcf')+'" stroke-width="4" stroke-linecap="round"/></svg>'
}
