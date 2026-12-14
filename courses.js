// Align CoinGecko hourly USD observations to the preceding completed Orca hour.
const POOL = 'Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE';
const PRICE_URL = 'https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7';
const VOLUME_URL = 'https://api.geckoterminal.com/api/v2/networks/solana/pools/'+POOL+'/ohlcv/hour?aggregate=1&limit=169&currency=usd';
function pairHours(market, chain) {
  const hours=new Map(chain.data.attributes.ohlcv_list.map(row=>[row[0]+3600,row[5]]));
  const rows=market.prices.filter(([t])=>t%3600000===0 && hours.has(t/1000))
    .map(([t,p])=>[t/1000,p,hours.get(t/1000)]).sort((a,b)=>a[0]-b[0]);
  return validate(rows.slice(-144));
}
function validate(rows) {
  if(rows.length!==144 || rows.some(([t,p,v],i)=>!Number.isSafeInteger(t)||!Number.isFinite(p)||p<=0||!Number.isFinite(v)||v<0||(i&&t-rows[i-1][0]!==3600))) throw Error('Incomplete observations');
  return rows;
}
function makeCourse(rows,level,first=[96,48,0,72,96,20][level]) {
  const data=rows.slice(first,first+48);
  const price=data.map(r=>r[1]), low=Math.min(...price), high=Math.max(...price);
  const intensity=price.map((p,i)=>i?Math.abs(p/price[i-1]-1)*100:0);
  const rise=[130,174,202,158,192,207][level];
  const height=price.map(p=>(p-low)/(high-low||1)*rise);
  const spacing=170, start=460, end=start+47*spacing;
  function ground(x){
    const f=Math.max(0,Math.min(47,(x-start)/spacing)), i=Math.min(46,Math.floor(f)), t=f-i;
    return 465-(height[i]+(height[i+1]-height[i])*t*t*(3-2*t));
  }
  const pads=[];
  for(let i=0;i<4;i++){
    const from=i*12, vols=data.slice(from,from+12).map(r=>r[2]);
    pads.push(start+(from+vols.indexOf(Math.max(...vols)))*spacing);
  }
  const barriers=[6,14,22,30,38,44].map(i=>start+i*spacing);
  const stars=[];
  for(let i=0;i<48;i+=2){
    const spot=start+spacing*i;
    // A pair of stars traces the jump over each obstacle.
    const ahead=barriers.includes(spot+spacing*2),over=barriers.includes(spot);
    const x=ahead?spot+spacing*2-54:over?spot+54:spot;
    stars.push({x,air:ahead||over,y:ground(x)-(ahead?136:over?157:55),got:false});
  }
  const peak=price.indexOf(high), answer=Math.floor(peak/16);
  const volume=data.map(r=>r[2]);
  const rush=start+spacing*volume.indexOf(Math.max(...volume));
  return {rush,data,rise,intensity,ground,pads,barriers,stars,answer,peak,start,end,finish:end+400,low,high};
}
function dailyRows(pair,day){
  return pair.map(rows=>{
    validate(rows);
    const end=rows.findIndex(r=>r[0]===day*86400);
    if(end<47)throw Error('No full midnight course');
    return rows.slice(end-47,end+1)
  })
}
if(typeof module!=='undefined')module.exports={dailyRows,pairHours,makeCourse,PRICE_URL,VOLUME_URL,validate};
