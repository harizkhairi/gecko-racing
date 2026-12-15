// USD prices aligned by UTC timestamp with WEEK. CoinGecko /coins/{id}/market_chart?vs_currency=usd&days=7
const extraUSD=[[47524.377141884506,47585.76781340843,47604.25645994941,47788.287457962186,47513.00719319446,47514.47852206018,47831.92825071294,47610.145495040786,47627.82124306667,46717.929452799784,46392.849376129205,46282.16138744182,46887.81735171187,47600.53348399198,47640.72074256528,47462.88173958165,47412.948732332115,47531.68721103654,47300.27622161948,47341.059963447944,47678.81685635293,47034.17188835662,47411.95841223545,47520.696819263365,47536.702582224854,47601.60691004678,48230.44951507206,48519.9079191337,48145.72113349969,48540.515404467835,48559.760041875285,49620.94326815404,49577.73014704377,50537.038000078326,50559.88267082759,50709.5629673866,50832.84554859023,50893.70481465058,49894.01692218558,50139.60854444215,49985.44999229036,50365.80239864448,50425.15649091969,49749.06174975484,48955.035533124596,48926.96636792562,48881.44525780446,48812.48663427209,48678.73461849716,48808.19067395325,48461.14830797815,47605.06457030865,47761.03608852514,47899.04955596295,48229.24444196159,48216.974721697305,48148.84963781651,47867.38848772417,47235.29583861035,47568.05071554036,47491.06677400602,47397.617172207785,47454.58298905394,47300.98212572097,47345.43244153615,46950.76541294415,46899.53614841343,47324.4743402015,47228.0018525962,46733.49081083184,46621.59885515763,46671.07515733609,46588.038852452504,46818.25370756164,46266.95256388733,46481.4932809257,46816.71711141537,46808.18454577609,46907.504690681315,46721.390800711764,46557.416919498595,45689.578763585596,46700.960227104675,46713.87656088321,46938.44634276847,46775.150648453695,46624.9045033617,46471.59968423108,46703.89911931523,46766.26850214459,46947.138622943574,47157.40594098008,47446.21247293402,47393.73255015465,47437.43928392068,47564.570116465715,47453.699011208264,47558.71451964324,47467.27546686763,47545.87453028466,47624.14663900572,47689.05204949973,47653.90969572325,47745.88359993007,47803.9208329732,48003.806620229756,48089.91605324716,47959.85615792018,47884.39849556056,47666.52009977789,47766.89637316038,47802.29960530127,47997.17661290619,48035.49469139386,47613.85492753436,47720.256095097866,47868.06482370134,47928.69597509275,47944.643482804604,48087.80959538034,48424.54159753876,48350.34438289853,48627.366742703634,48238.6509317377,48198.09401505758,47673.909732926484,47666.67448137591,47740.45483004739,47856.458660117125,47951.474166920685,47832.0039888364,47625.47452961748,47960.283109404656,47973.04497020553,47951.607128378964,47932.71597562332,47875.596768504,47804.519324302564,47577.08209871103,47677.586708901115,47179.95298752401,47655.82163475188,47350.935749592056,47275.52509912682],[1449.645591674473,1452.6641531693708,1441.7560493762464,1446.8294515422142,1443.0959468890624,1449.2617670506306,1457.499948428126,1449.6443523311198,1446.9009681215687,1417.571995135872,1412.4663449578543,1409.1108554603186,1426.045425514261,1439.1498625837478,1433.8636232476767,1433.8537031959336,1432.4753109677754,1434.2835822482118,1428.579866180493,1428.2047002527004,1433.5714856625834,1414.030903170563,1421.4702987995247,1421.8423931368634,1419.3504232093094,1416.8785545391727,1437.1028701312423,1443.6194353123049,1435.3918881220918,1446.5089791421278,1441.8365493276538,1472.4632050783355,1474.016184818473,1521.6320013875218,1526.6322718716453,1508.7941743466142,1505.8248506972989,1512.9480232469712,1492.663242780171,1503.5348301454235,1502.8241906687258,1510.057325064444,1509.9988179101967,1496.947522511606,1475.323108758382,1481.9828939893289,1480.661663543157,1479.8033005288605,1478.411631948272,1486.8191464590948,1481.3635044320347,1453.2917120207915,1460.5164862956674,1467.366687283403,1472.7212847321648,1473.2871009211553,1470.5814694470032,1464.8496297833065,1456.883388111641,1471.7263423166414,1468.92917701901,1462.9654832416306,1470.9677929158229,1462.8613059441125,1460.0097112843466,1449.3221687292587,1448.645601327462,1462.9582439042154,1456.9505503045932,1447.6141066021987,1448.6059696814123,1451.2618227126054,1444.0142402295626,1447.8959688940736,1432.9485497759506,1437.6601785266946,1452.9937423422195,1460.2204861201512,1458.69131737927,1451.8855953841776,1443.4361021200166,1414.5423169340984,1440.0536993417538,1441.214159708708,1444.3118525998798,1445.0939094423877,1441.1302797698445,1435.2888563096908,1443.3284548534448,1445.0610635078694,1449.0855167933364,1451.6092157933672,1456.5004899281714,1454.5480901394048,1456.8929418879636,1459.270921291158,1457.7953894500379,1461.3519940396984,1458.865683240735,1462.6951994728201,1462.3351819709917,1462.7353433764206,1463.5880416409868,1466.1025022891095,1467.0207501600814,1471.2256421485288,1471.8140795538354,1465.8226099370163,1463.301401595522,1458.241551630803,1463.4862560167314,1462.7571637578637,1467.343873702991,1468.6347202883198,1458.0203808541846,1463.5804155982223,1466.4567090406513,1470.2561631347287,1470.461250806104,1474.3264068926067,1487.5552637435212,1486.0544658082683,1492.4351018324387,1484.7899148679364,1486.3694908458624,1471.935442557523,1474.1147579198912,1472.3106482916771,1479.8238168271578,1481.1668250174046,1480.9665582889459,1468.2671735588674,1477.4297965580586,1477.1327329434914,1476.5698908662991,1477.9831236560644,1475.34690913463,1473.3791143791984,1469.0898707077001,1474.8594546242593,1459.833291689216,1480.9021206000364,1471.4783070510102,1472.540112618193],[3757.271599607863,3764.632521005548,3759.75864354447,3754.8459069050414,3755.1532367495774,3757.059235643804,3759.857107848962,3751.695497251758,3747.8784580874326,3765.579300920846,3754.984354233606,3749.7495525019203,3748.8242046768673,3746.419800753564,3741.7765700240725,3741.7858379091163,3737.8341208017723,3739.7237279987107,3731.3472372507526,3740.0524516029973,3723.412203421887,3730.811216546245,3754.9820541004556,3758.9592832035933,3735.7146740605353,3732.141048108121,3746.4828346680615,3752.7468154177645,3758.9371851367364,3757.9773194009654,3754.9772766939473,3754.149359717333,3756.433955403146,3770.4915340165344,3774.7335723590404,3763.4812795839803,3759.85971564621,3760.075501551125,3766.1026193682383,3822.3066943586973,3808.599889602176,3804.5828175922193,3799.081363261778,3792.893926109265,3741.477048624813,3759.112564513413,3755.041887478253,3771.0351326849463,3758.3948278555313,3760.090395228218,3743.9446880755745,3746.4080644747687,3739.7707275041257,3755.4654871871685,3760.533252185178,3755.4881938455947,3762.6670190369723,3746.9356137929244,3720.354309989335,3719.0287266181876,3707.5711229949657,3699.4134010565413,3683.7046902777415,3678.2963221058612,3668.8252694909156,3667.72412662583,3649.912984667068,3659.8312385195354,3648.8463521732538,3632.185529067071,3629.7123778020605,3634.493473413712,3636.7628420902615,3646.258723746602,3677.4702777152015,3689.246438129715,3706.2022500284693,3706.878668205355,3712.895003408838,3691.51126577384,3695.362829252452,3668.2994863769636,3672.174337066529,3696.1021707943705,3693.9137821634617,3703.5505372528487,3697.210256747609,3695.959590344893,3707.7979278196635,3704.055148430489,3701.6147587664655,3703.5483154646245,3703.688431782617,3704.4249028934964,3705.2417979331653,3704.9051119008927,3707.6902189223147,3708.5050459149807,3707.361119617632,3702.296669645959,3702.1016758278483,3702.3889000450476,3701.92474850974,3701.221100255408,3703.141124836165,3706.4006721387846,3706.832749540825,3708.9367692650353,3707.6260302040005,3709.061900141363,3708.2741191489276,3707.9813206672816,3708.326814257976,3707.4123640460143,3704.277106007566,3705.544654785238,3707.1709475013304,3707.1435192001613,3707.1608132189385,3707.119790064425,3707.81202039898,3706.5659026611756,3707.04454161262,3706.7968443762,3705.2234617325294,3705.345776031139,3707.218620225043,3705.668519723158,3704.5736365410726,3706.4913030326115,3706.0549323886908,3705.255499604634,3705.7099332870725,3704.955829287204,3706.0660700549824,3704.090546409316,3703.1486649520766,3704.8520733821374,3713.4879788646817,3711.1252623112955,3691.434280412354,3693.6281042891233,3684.7835133229214,3681.380032156652]];
// Grand Prix. Only coarse progress, points and answer bits leave a player screen.
const gpNames=['SOL','BONK','BTC','ETH','PAXG','Mystery'],gpTopics=['Peak','Direction','Volume'],gpLevels=[0,1,3];
let lab=null,prixTimer=null,prixPulse=null;
function stopPrix(){
 clearInterval(prixTimer);clearInterval(prixPulse);clearTimeout(school?.startTimer);
 if(lab)level=lab.old;
 lab=null;dialog.classList.remove('grand','projector')
}
function sourceName(){return lab?gpNames[lab.asset]:currency()}
function routeName(){return lab?.hidden?'MYSTERY':sourceName()}
function labRows(asset){
 if(asset<=1)return asset===0?WEEK:BONK;
 return WEEK.map(([t,p,v],i)=>[t,extraUSD[asset-2][i],v])
}
function dataLab(host=false){
 const first=day=>stamp(WEEK[day])+' – '+stamp(WEEK[day+47])+' UTC';
 panel(host?'Class Grand Prix':'Build a track',
 '<p>'+(host?'Up to 40 racers. Three warm-up graphs, three races and three new graphs. You start the five-minute clock.':'Choose a real price series. The line becomes a race you can play on this screen.')+'</p>'+
 '<div class="pickers"><label>Price line<select id="asset">'+['Solana · SOL','Bonk · BONK','Bitcoin · BTC','Ethereum · ETH','PAX Gold · PAXG',...(host?[]:['Mystery ride'])].map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label><label>First 48 hours<select id="range">'+[96,48,0,72,24].map(i=>'<option value="'+i+'">'+first(i)+'</option>').join('')+'</select></label></div>'+
 '<div id="preview"></div><p class="details" id="pool"></p>'+(host?'<p class="details">The lobby stays open for five minutes. Racers join before the flag. Check results use only paired warm-ups and finishes.</p>':'')+credit()+'<p id="problem" role="status"></p>',
 [['Back',classroom],[host?'Open lobby':'Race this line',async()=>{
  const asset=+$('asset').value,offset=+$('range').value;
  if(!host){lab={asset:asset===5?F(Math.random()*5):asset,offset,old:level,hidden:asset===5};level=0;start();return}
  const el=$('problem'),b=document.querySelector('.actions .primary');b.disabled=true;el.textContent='Opening…';
  try{
   const d=await callRoom('gpCreate',{asset,offset});
   if(el!==$('problem')){callRoom('gpClose',auth(d)).catch(()=>{});return}
   board=d;prixWall()
  }catch(e){el.textContent=e.message;b.disabled=false}
 },true]]);
 const preview=()=>{
  const a=+$('asset').value,f=+$('range').value;
  $('preview').innerHTML=a===5?'<p>Race first. Discover the source at the finish.</p>':drawChart(makeCourse(labRows(a),0,f));
  $('pool').textContent=(a===5?'Each blue pad comes from an Orca pool':(a===4?'PAXG tracks tokenized gold. ':'')+'Boosts use Orca '+(a===1?'BONK/SOL':'SOL/USDC')+' volume')+' on Solana for the same hours. Heights are scaled per course.'
 };
 $('asset').onchange=$('range').onchange=preview;preview()
}
function auth(w){return {room:w.room,secret:w.secret}}
function gridStart(d,j){return (d.offset+[0,48,73][j])%97}
function labCourse(){return makeCourse(labRows(lab.asset),level,school?.gp?gridStart(lab,school.round):lab.offset)}
function warmQuestion(d,j,post){
 // Reserve two different windows outside this skill's own race.
 const rows=labRows(d.asset),base=gridStart(d,j),col=j===2?2:1;
 const options=[];
 for(let i=0;i<=132;i+=12){
  if(i<base+48&&i+12>base)continue;
  const data=rows.slice(i,i+12),v=data.map(r=>r[col]),low=Math.min(...v),high=Math.max(...v);
  if(high===low)continue;
  const at=v.indexOf(high),answer=j===1?(v[11]>v[0]?0:v[11]<v[0]?1:2):F(at/4);
  const clarity=j===1?abs(v[11]-v[0]):high-v.filter((x,k)=>F(k/4)!==answer).reduce((a,b)=>Math.max(a,b),0);
  options.push({data,v,high,low,answer,clarity:clarity/(high-low)})
 }
 options.sort((a,b)=>b.clarity-a.clarity);
 const q=options[0],choice=post?(options.slice(1).find(t=>t.answer!==q.answer&&t.clarity>.05)||options[1]):q;
 return {...choice,ask:['Where is the highest dot?','Did the line finish higher or lower?','Where is the tallest bar?'][j],choices:j===1?['Higher','Lower','Same']:['Start','Middle','End']}
}
function checkArt(q,j,proof=''){
 let art='<svg viewBox="0 0 300 104" class="chart" role="img" aria-label="Twelve real hourly readings">';
 if(j!==1)art+='<path d="M100 1V102M200 1V102" stroke="#8db5ac" stroke-dasharray="4 4"/>';
 const y=x=>92-80*(x-q.low)/(q.high-q.low);
 if(j===2)art+=q.v.map((x,i)=>'<path d="M'+(12+i*25)+' 96V'+(96-86*x/q.high)+'" stroke="#087265" stroke-width="14"/>').join('');
 else art+='<polyline points="'+q.v.map((x,i)=>(12+i*25)+','+y(x)).join(' ')+'" stroke="#087265" stroke-width="4"/>'+q.v.map((x,i)=>'<circle cx="'+(12+i*25)+'" cy="'+y(x)+'" r="4" fill="#ffd545"/>').join('');
 return art+proof+'</svg>'
}
function warmCheck(post=false,bits=''){
 const s=school,j=bits.length;
 if(!s?.gp)return;
 if(j===3){submitCheck(post,bits);return}
 const q=warmQuestion(s,j,post);
 panel((post?'Final check':'Warm-up')+' '+(j+1)+'/3','<p>'+s.nick+' · '+(post?'New charts':'Before the race')+'</p><h2>'+q.ask+'</h2>'+checkArt(q,j)+'<small>'+(j===2?'Orca trading volume':sourceName()+' price')+' · '+stamp(q.data[0])+' UTC</small>'+credit(),
 q.choices.map((t,i)=>[t,()=>recordGraphChoice(s,j,post,bits,i,q.answer),true]))
}
async function submitCheck(post,bits){
 const s=school;
 if(s.solo)return soloCheck(s,post,bits);
 panel('Check complete','<p id="sendCheck">Saving your three answers…</p>');
 try{
  const d=await callRoom(post?'gpPost':'gpPre',{...auth(s),bits});
  if(s!==school)return;
  if(post){
   if(s.tomorrow)return pilotFeedback(s,bits);
   const count=v=>v.split('1').length-1;
   panel('Grand Prix finish',ribbon('★',s.points+' / 96 points')+'<p>'+s.nick+' · Three races complete</p><p>Warm-up '+count(s.before)+'/3 · Final '+count(bits)+'/3</p>'+bits.split('').map((v,i)=>ribbon(v==='1'?'✓':'?',gpTopics[i]+(v==='1'?' · Got it':' · Try again together'))).join('')+'<p class="details">Different charts, same skills. Ask your teacher about the class result.</p>',[['Home',home,true]]);return
  }
  s.before=bits;
  panel('On the grid',ribbon('★',s.nick)+'<p id="waiting" role="status">Waiting for the teacher to start…</p><p>Pick a dot for turbo. Tap to jump. Each correct finish answer earns 6 points.</p>',[['Leave',home]]);
  waitFlag(d)
 }catch(e){if(s===school)panel('Check not saved','<p>'+e.message+'</p>',[['Home',home],['Retry',()=>submitCheck(post,bits),true]])}
}
function waitFlag(state){
 const s=school;
 const watch=d=>{
  if(s!==school||!$('waiting'))return;
  if(d.go===null)return;
  clearInterval(prixTimer);s.until=Date.now()+d.remaining;
  const at=Date.now()+Math.max(0,d.go);
  const begin=()=>{
   if(s!==school||!$('waiting'))return;
   if(Date.now()>=at){clearInterval(prixTimer);level=gpLevels[0];start();return}
   $('waiting').textContent='Start in '+Math.ceil((at-Date.now())/1000)+'…'
  };
  prixTimer=setInterval(begin,120);begin()
 };
 let pending=false;
 prixTimer=setInterval(async()=>{
  if(pending||s!==school)return;pending=true;
  try{watch(await callRoom('gpWait',auth(s)))}catch(e){if(s===school&&$('waiting'))$('waiting').textContent=e.message}finally{pending=false}
 },1250);watch(state)
}
function trackRacer(){
 clearInterval(prixPulse);
 const s=school,a=run;
 if(!s?.gp||s.solo)return;
 let pending=false,last=-1;
 prixPulse=setInterval(async()=>{
  if(s!==school||run!==a||phase==='result'){clearInterval(prixPulse);return}
  const progress=F(100*Math.min(1,a.x/course.finish));
  if(pending||last===progress||phase!=='race')return;
  pending=true;
  try{await callRoom('gpMove',{...auth(s),round:s.round,progress});last=progress}catch{}finally{pending=false}
 },1350)
}
async function sendPrix(right){
 const s=school,msg=$('sendMsg'),group=document.querySelector('.actions');
 group.innerHTML='';
 try{
  if(!s.solo)await callRoom('gpAnswer',{...auth(s),right,stars:run.score,round:s.round,rocket:+!!run.rocket});
  if(s!==school||msg!==$('sendMsg'))return;
  s.round++;s.points+=run.score+6*right+2*!!run.rocket;
  msg.textContent=s.nick+' · '+s.points+' pts · '+s.round+' / 3 races';
  group.innerHTML='<button class="primary" id="advance">'+(s.round<3?'Next race':'Final check')+'</button>';
  $('advance').onclick=()=>{if(s.round===3)warmCheck(true);else{level=gpLevels[s.round];start()}}
 }catch(e){if(s!==school)return;msg.textContent=e.message;group.innerHTML='<button id="leave">Leave</button><button id="again">Retry</button>';$('leave').onclick=home;$('again').onclick=()=>sendPrix(right)}
}
function grandBanner(){
 return sprite(540,66,()=>{
  for(let i=0;i<3;i++){
   const n=gpLevels[i],{far,near}=backdrop(n);
   c.save();c.translate(i*180,0);c.beginPath();c.rect(0,0,180,66);c.clip();
   blit(far,-60,-47);centrepiece(n,130,-46,.8,60);blit(near,-60,-47);
   box(0,0,2,66,0);tileFrame(9,9,18,17,46);text(i+1,18,14);
   const label=gpTopics[i].toUpperCase();stepped(8,43,12+6*label.length,15,0);text(label,14,47,7,1,'left');
   c.restore()
  }
 }).toDataURL()
}
function prixWall(){
 clearInterval(boardTick);dialog.classList.add('wall','grand');
 const host=board,link=location.origin+'/'+langQuery()+'#join='+host.room,qr=qrcode(0,'M');qr.addData(link);qr.make();
 panel(host.tomorrow?'Class pilot':'Class Grand Prix','<div id="lobby"><div><img width="174" height="174" alt="Join the Grand Prix" src="'+qr.createDataURL(6,24)+'"><b id="pin">'+host.room+'</b></div><div><h2>'+gpNames[host.asset]+' · 3 races</h2><p>Scan to join. Complete the warm-up and wait for the flag.</p><small>5 minutes to join · Up to 40 racers</small></div></div>'+
 '<div id="gpStatus" role="status"></div><img id="stages" hidden alt="Peak, direction, volume" src="'+grandBanner()+'"><div id="lanes"></div><div id="growth"></div><div id="pilotTotals" hidden></div><p id="problem"></p>',
 [['Close room',closeRoomPrompt],['Copy join link',async()=>{try{await navigator.clipboard.writeText(link);$('problem').textContent='Copied!'}catch{$('problem').textContent=link}}],['Save recap',prixReport],['Start race',async()=>{
  const b=$('goPrix');if(!b)return;b.disabled=true;
  try{await callRoom('gpGo',auth(host));if(host===board){host.started=true;refreshPrix()}}catch(e){if(host===board&&$('problem')){$('problem').textContent=e.message;b.disabled=false}}
 },true]]);
 const buttons=document.querySelectorAll('.actions button');buttons[3].id='goPrix';buttons[3].disabled=true;buttons[1].id='copyPrix';
 if(host.tomorrow){
  buttons[2].textContent='Save report';
  const leave=document.createElement('button');leave.textContent='Keep for tomorrow';leave.onclick=()=>{home();pilotHome()};
  if(pilotGet('host')?.room===host.room)buttons[0].parentNode.append(leave)
 }
 refreshPrix();boardTick=setInterval(refreshPrix,1300)
}
function pairedLines(d){
 return gpTopics.map((topic,i)=>topic+'   '+d.pre[i]+'/'+d.paired+' → '+d.post[i]+'/'+d.paired)
}
function prixReport(){
 const d=board.report;if(!d)return;if(d.pilot)return pilotDownload(board,d);
 const txt=['Gecko Racing / Class Grand Prix',new Date().toISOString().slice(0,10)+' UTC · '+gpNames[board.asset],d.racers.length+' joined · '+d.ready+' ready · '+d.paired+' completed both checks','',
 'Race questions · correct / answered',...gpTopics.map((t,i)=>t+'   '+d.right[i]+' / '+d.totals[i]),'',
 'Only racers who completed both checks · correct before → after',...(d.paired?pairedLines(d):['No pairs yet.']),'','Discuss which part of the graph supports your answer.','These are different charts. This short activity cannot establish a learning effect.','Teacher notes (optional, anonymous)','What could the group explain?','Where did they need help?','Would you use this again?'];
 downloadFile('data:text/plain;charset=utf-8,'+encodeURIComponent(txt.join('\n')),'Gecko-Grand-Prix.txt')
}
const gpNick=slot=>['Red','Blue','Plum','Sunny','Mint'][(slot-1)%5]+' '+['Otter','Panda','Tiger','Gecko','Koala','Turtle','Owl','Lynx'][(slot-1)%8];
const raceIcons=new Map();
function laneIcon(slot){
 const skin=(slot-1)%6;
 if(!raceIcons.has(skin))raceIcons.set(skin,sprite(64,48,()=>gecko(38,45,0,1,0,false,0,false,false,false,skin,0,0,0)).toDataURL());
 return raceIcons.get(skin)
}
async function refreshPrix(){
 const b=board;if(!b?.gp||b.fetching||!$('gpStatus'))return;b.fetching=true;
 try{
  const d=await callRoom('gpBoard',auth(b));if(board!==b||!$('gpStatus'))return;
  b.report=d;const start=d.go!==null,secs=Math.ceil(d.remaining/1000);
  if(!start&&b.started)return;
  $('lobby').hidden=$('copyPrix').hidden=$('goPrix').hidden=start;
  $('goPrix').disabled=!d.ready||!secs;
  if(d.pilot){
   $('copyPrix').hidden=false;$('copyPrix').textContent=start?'Copy replay link':'Copy join link';
   if(!secs&&!start){$('lobby').hidden=true;$('goPrix').hidden=true;$('copyPrix').hidden=true}
   pilotTotals(b,d)
  }
  dialog.classList.toggle('projector',start);
  $('stages').hidden=!start||d.racers.length>9;
  const complete=d.racers.filter(r=>r.done),top=Math.max(0,...complete.map(r=>r.points));
  const result=complete.filter(r=>r.points===top),over=d.remaining<=0||complete.length===d.racers.length;
  const state=!start?d.ready+' ready / '+d.racers.length+' joined':d.go>0?'Flag in '+Math.ceil(d.go/1000):complete.length+' / '+d.racers.length+' finished';
  const time=secs?F(secs/60)+':'+String(secs%60).padStart(2,'0'):'Time up';
  $('gpStatus').textContent=start&&over&&result.length?(result.length>1?result.length+' tied':gpNick(result[0].slot)+' wins')+' · '+top+' pts':state+' · '+time;
  const grid=$('lanes');
  if(grid.childElementCount!==d.racers.length){
   grid.style.setProperty('--cols',d.racers.length>20?3:d.racers.length>9?2:1);
   grid.classList.toggle('dense',d.racers.length>9);
   grid.innerHTML=d.racers.map(r=>'<div class="lane"><b>'+gpNick(r.slot)+'</b><div><img alt="" src="'+laneIcon(r.slot)+'"></div><strong></strong></div>').join('')
  }
  d.racers.forEach((r,i)=>{
   const el=grid.children[i];
   el.querySelector('img').style.left=r.position/3+'%';
   el.querySelector('strong').textContent=start?r.points+' pts':r.ready?'Ready':'…';
   el.classList.toggle('done',r.done);el.classList.toggle('winner',!!(r.done&&over&&r.points===top))
  });
  $('growth').innerHTML=start?'<p class="splitKey">24 stars + 2 turbo + 6 graph per race</p><b>Before → after · '+d.paired+' paired</b>'+(d.paired?'<div>'+pairedLines(d).map(t=>'<span>'+t+'</span>').join('')+'</div>':'<small> · Waiting for final checks</small>'):'';
  if(!secs&&!d.pilot)clearInterval(boardTick);
  if(!secs&&d.pilot&&!b.slow){b.slow=true;clearInterval(boardTick);boardTick=setInterval(refreshPrix,12000)}
 }catch(e){if(board===b&&$('problem'))$('problem').textContent=e.message}finally{b.fetching=false}
}


// Scrub the actual 30 Hz race trace against the underlying hourly observations.
function replayLap(guide=null){
 if(guide!==academyLap?.guide)guide=null;
 const result=Array.from($('content').childNodes),title=dialog.dataset.view,oldScroll=dialog.scrollTop;
 const k=course,a=run,data=k.data;
 let elapsed=0,last=performance.now(),play=!guide&&!reduced;
 const maxVolume=Math.max(...data.map(r=>r[2]))||1;
 function back(){
  $('content').replaceChildren(...result);dialog.dataset.view=title;dialog.scrollTop=oldScroll
 }
 const pool=academyLap?.pool??((lab?lab.asset===1:currency()==='BONK')?1:0);
 const hot=(k.rush-k.start)/170;
 panel('Race Recap','<canvas id="film" width="352" height="147" aria-label="Recorded kart path, jumps and volume boosts"></canvas><input type="range" aria-label="Race Recap" id="seek" value="0" min="0" max="1000"><div id="sample"></div>'+credit()+replayControls(k)+
 '<details class="acSource"><summary>How to read this lap · CoinGecko + Solana</summary><p>Tap any hill or bar to see that hour. The line follows '+sourceName()+' prices. Blue bars show dollars traded on <a target="_blank" rel="noreferrer" href="'+poolURL(pool)+'">Orca '+poolName(pool)+'</a> on Solana in the preceding hour. The tallest bar in each group of 12 is gold and places a boost. Pink marks a jump. Red marks a bump.</p><p>'+acTime(data[0])+' – '+acTime(data[47])+' · GeckoTerminal</p></details>',
 [['Back',back],[play?'Pause':'Play',()=>{if(elapsed>=a.time)elapsed=0;play=!play;redraw()},!guide],...(guide?[['Compare pools',()=>poolLab(guide),true]]:[])]);
 const film=$('film'),seek=$('seek'),label=document.querySelectorAll('dialog .actions button')[1];
 function inspect(i){
  play=false;elapsed=(tracePoint(a.trace,k.start+i*170)+.0001)/30;redraw()
 }
 $('peakJump').onclick=()=>inspect(k.peak);
 $('hotJump').onclick=()=>inspect(hot);
 document.querySelectorAll('[data-pad]').forEach(el=>el.onclick=()=>inspect(boostHours(k)[+el.dataset.pad]-1));
 film.onclick=e=>{const b=film.getBoundingClientRect();inspect(cap(R(((e.clientX-b.left)/b.width*352-30)*47/292),0,47))};
 seek.oninput=()=>{play=false;elapsed=a.time*seek.value/1000;redraw()};
 const X=x=>R(30+(x-k.start)*292/(k.end-k.start)),Y=x=>R(91-(465-k.ground(x))*46/k.rise);
 function redraw(){
  const old=c;c=film.getContext('2d');c.imageSmoothingEnabled=false;
  const [x,z]=a.trace[Math.min(a.trace.length-1,F(elapsed*30))],idx=cap(R((x-k.start)/170),0,47);
  const [t,p,v]=data[idx];
  box(0,0,352,147,7);box(0,97,352,50,1);
  for(let j=0;j<48;j++){
   const at=k.start+j*170,px=X(at),h=Math.max(1,R(36*data[j][2]/maxVolume));
   box(px-2,138-h,4,h,k.pads.includes(at)?46:60);
   if(j)line(X(at-170),Y(at-170),px,Y(at),at<=x?26:5,2)
  }
  for(const pt of a.jumps)ball(X(pt),Y(pt)-4,2,58);
  for(const pt of a.hits){line(X(pt)-2,Y(pt)-6,X(pt)+2,Y(pt)-2,35,2);line(X(pt)+2,Y(pt)-6,X(pt)-2,Y(pt)-2,35,2)}
  box(X(x),Y(x),1,142-Y(x),0);box(X(x),98,1,44,55);
  c.save();c.translate(X(x),Y(x)-z*.105);c.scale(.5,.5);gecko(0,0,elapsed,1,0,false,0,false,false,false,save.skin,save.kit,save.hat,x/40);c.restore();
  text('HOUR '+(idx+1),8,6,0,1,'left');text(elapsed.toFixed(1)+' S',344,6,0,1,'right');c=old;
  const pad=k.pads.includes(k.start+idx*170);
  const note=idx===hot?'Boost · busiest of all 48 hours':pad?'Boost · busiest in hours '+(12*F(idx/12)+1)+'–'+(12*F(idx/12)+12):'No boost here';
  $('sample').innerHTML='Hour '+(idx+1)+' · '+sourceName()+' '+usd(p)+' · '+usd(Math.round(v))+' traded<small>'+(idx===k.peak?'Highest hill · ':'')+note+' · '+poolName(pool)+'</small>';
  document.querySelectorAll('[data-pad]').forEach(el=>el.setAttribute('aria-pressed',boostHours(k)[+el.dataset.pad]===idx+1));
  label.textContent=play?'Pause':elapsed>=a.time?'Watch Again':'Play';
  seek.value=R(1000*elapsed/a.time)
 }
 function animate(now){
  if(film!==$('film')||!dialog.open)return;
  if(play){elapsed=Math.min(a.time,elapsed+Math.min(.1,(now-last)/1000)*2);if(elapsed>=a.time)play=false;redraw()}
  last=now;requestAnimationFrame(animate)
 }
 if(guide)inspect(k.peak);else redraw();requestAnimationFrame(animate)
}

// Solo runs follow the classroom scoring rules. Only this tab holds the checks.
function soloGrid(){
 panel('Solo Grand Prix','<img class="gp-strip" src="'+grandBanner()+'" alt="Coconut Coast, Volcano Valley and Ocean Rush">'+
 '<h2>Three races on one screen</h2><p>Try three quick graphs. Race the hills, then read three different graphs and see which clues you spotted.</p>'+
 '<div class="gp-score"><b>24 stars</b><b>+2 turbo</b><b>+6 answer</b></div>'+
 '<p class="details">Each race is worth 32 points. Your graph checks are separate. No timer, room or shared results.</p>'+credit(),
 [['Home',home],['Start warm-up',()=>{
  const offset=Math.floor(Math.random()*97);
  lab={asset:0,offset,old:level};
  school={gp:true,solo:true,nick:'Solo',round:0,points:0,asset:0,offset,picks:[[],[]]};
  warmCheck()
 },true]])
}
function recordGraphChoice(s,j,post,bits,index,answer){
 if(s!==school)return;
 if(s.solo)s.picks[+post][j]=index;
 warmCheck(post,bits+(index===answer?'1':'0'))
}
function soloCheck(s,post,bits){
 if(post){s.after=bits;soloReport();return}
 s.before=bits;
 level=gpLevels[0];start()
}
function soloReport(){
 const s=school,score=v=>[...v].filter(x=>x==='1').length;
 const mark=b=>b==='1'?'<b class="gp-ok">Got it</b>':'<b class="gp-retry">Review</b>';
 const first=Math.max(0,s.after.indexOf('0'));
 panel('Your race report','<img class="gp-strip" src="'+grandBanner()+'" alt="">'+
 '<p class="gp-total">'+s.points+' / 96 race points</p>'+
 '<table class="gp-table"><thead><tr><th>Skill</th><th>Before</th><th>After</th></tr></thead><tbody>'+
 gpTopics.map((name,j)=>'<tr><th>'+name+'</th><td>'+mark(s.before[j])+'</td><td>'+mark(s.after[j])+'</td></tr>').join('')+
 '<tr><th>Graphs</th><td>'+score(s.before)+' / 3</td><td>'+score(s.after)+' / 3</td></tr></tbody></table>'+
 '<p>'+(s.after.includes('0')?'Let’s look at '+['the highest dot','the first and last dots','the tallest bar'][first]+'.':'Three for three! Can you explain how you knew?')+'</p><p class="details">Solo practice · Only visible on this screen</p>',
 [['Home',home],['Race Again',soloGrid],['See the clues',()=>soloReview(first),true]])
}
function soloReview(j){
 const s=school;
 const cards=s.picks.map((p,k)=>{
  const q=warmQuestion(s,j,!!k),idx=q.v.indexOf(q.high);
  const spots=j===1?[0,11]:[idx],v=q.v;
  const proof=spots.map(i=>{
   const y=j===2?96-86*v[i]/q.high:92-80*(v[i]-q.low)/(q.high-q.low);
   return '<circle cx="'+(12+25*i)+'" cy="'+y+'" r="9" stroke="#10192f" stroke-width="3" fill="#ffd545"/>'
  }).join('');
  const explain=j===1?'The last dot is '+['higher than','lower than','level with'][q.answer]+' the first.':
    (j===2?'Bar ':'Dot ')+(idx+1)+' of 12 is '+(j===2?'tallest':'highest')+'.';
  const picked=p[j]===q.answer?'You got it':'You picked '+q.choices[p[j]];
  return '<article><div><strong>'+(k?'After':'Before')+'</strong> · '+picked+'</div>'+checkArt(q,j,proof)+
   '<b>'+q.choices[q.answer]+'</b> · '+explain+'</article>'
 }).join('');
 panel('Read the clues','<h2>'+warmQuestion(s,j,true).ask+'</h2><div class="gp-cards">'+cards+'</div>'+
 '<p class="details">'+(j===2?'Orca SOL/USDC trading volume':'SOL price')+' · 12 hours per graph</p>'+credit(),
 [['Report',soloReport],['Next skill',()=>soloReview((j+1)%3),true]])
}

