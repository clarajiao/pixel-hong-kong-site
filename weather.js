'use strict';
// Hong Kong has a single city weather symbol. Do not silently substitute a
// district temperature for the Observatory's reading or a forecast for live data.
const hongKongSky=(()=>{
 const endpoint='https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=en';
 const hhmm=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const codes={
  50:['晴朗','Sunny'],51:['部分時間有陽光','Sunny periods'],52:['短暫時間有陽光','Sunny intervals'],
  53:['陽光驟雨','Sunny with showers'],54:['間中有驟雨','Showers'],60:['多雲','Cloudy'],61:['密雲','Overcast'],
  62:['微雨','Light rain'],63:['有雨','Rain'],64:['大雨','Heavy rain'],65:['雷暴','Thunderstorms'],
  76:['大致多雲','Mainly cloudy'],77:['大致天晴','Mainly fine'],80:['有風','Windy'],
  81:['乾燥','Dry'],82:['潮濕','Humid'],83:['有霧','Fog'],84:['薄霧','Mist'],85:['煙霞','Haze'],
  90:['炎熱','Hot'],91:['溫暖','Warm'],92:['清涼','Cool'],93:['寒冷','Cold']
 };
 for(let k=70;k<=75;k++)codes[k]=['天晴','Fine'];
 const types=[
  ['clear','晴朗','Clear','<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'],
  ['cloud','多雲','Cloudy','<path d="M7 19a5 5 0 1 1 0-10 6 6 0 0 1 11.7 1.4A4.3 4.3 0 0 1 18 19Z"/>'],
  ['rain','下雨','Rain','<path d="M6 14a4 4 0 1 1 .5-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1-.5 7M7 17l-1 2m6-3-2 5m7-4-1 2"/>'],
  ['fog','薄霧','Mist','<path d="M5 6h14M2 10h15m3 0h2M3 14h3m3 0h12M6 18h12"/>']
 ];
 function parse(json,now=Date.now()){
  const r=json?.temperature?.data?.find(v=>v.place==='Hong Kong Observatory');
  const at=Date.parse(json?.temperature?.recordTime);
  const code=json?.icon?.[0];
  if(!Number.isFinite(at)||at>now+5*60000||!Number.isFinite(r?.value)||r.unit!=='C'||r.value< -20||r.value>60)throw Error('No current HKO observation');
  const kind=[53,54,62,63,64,65].includes(code)?'rain':[60,61,76].includes(code)?'cloud':[83,84,85].includes(code)?'fog':'clear';
  return {at,temp:r.value,weather:codes[code]||null,kind:codes[code]?kind:'unknown',code};
 }
 // "Live" uses HK civil time. These are scene presets, not sunrise predictions.
 function local(now){
  const time=hhmm.format(now),[h,m]=time.split(':').map(Number),min=h*60+m;
  return {time,light:min<345||min>=1140?'night':min<465?'morning':min<1020?'day':'gold'};
 }
 function icon(k,night=false){
  const mark=night&&k==='clear'?'<path d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>':types.find(r=>r[0]===k)?.[3]||'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+mark+'</svg>';
 }
 function observe(notify){
  let last,busy=false,failed=false,next=0;
  function tick(){
   if(document.hidden)return;
   const now=Date.now();
   if(now>=next&&!busy)read();
   const fresh=last&&now-last.at<=90*60000;
   notify({...local(now),report:fresh?last:null,at:last?hhmm.format(last.at):'',stale:!!last&&!fresh,failed,busy});
  }
  async function read(){
   if(busy)return;
   busy=true;
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),9000);
   try{
    const res=await fetch(endpoint,{signal:ctl.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});
    if(!res.ok)throw Error('HKO unavailable');
    const item=parse(await res.json());
    if(!last||item.at>=last.at)last=item;
    failed=false;
   }catch{failed=true}
   finally{
    clearTimeout(timer);busy=false;
    next=Date.now()+(failed?2:10)*60000;
    tick();
   }
  }
  setInterval(tick,15000);
  document.addEventListener('visibilitychange',tick);
  window.addEventListener('online',()=>{next=0;tick()});
  tick();
  return ()=>{next=0;tick()};
 }
 // One small repeating texture, animated by the compositor only while raining.
 // The shutter captures the same layer for the exported card.
 function drops(){
  const tile=document.createElement('canvas');tile.width=tile.height=360;
  const c=tile.getContext('2d');
  let seed=107;
  const rand=()=>((seed=Math.imul(48271,seed)>>>0)/4294967296);
  for(let j=0;j<155;j++){
   const x=rand()*360,y=rand()*360,n=4+rand()*16;
   c.strokeStyle='rgba(229,250,255,'+(.19+.42*rand())+')';
   c.lineWidth=.55+rand()*.95;
   c.beginPath();c.moveTo(x,y);c.lineTo(x-n/3,y+n);c.stroke();
  }
  return tile;
 }
 return {types,parse,local,icon,observe,drops};
})();
