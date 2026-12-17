'use strict';
// Scheduled departures are from TD GTFS. The published tables take precedence
// for journey times, concessions, decks, headways and temporary adjustments.
function makeSailings({t,escape,label}){
 const {routes,holidays}=ferryData;
 const dates=new Set(holidays);
 const td='https://www.td.gov.hk/';
 const times={7003:35,7005:'35–60',7006:'35–40',7007:'25–30',7008:'30–40',7015:'49–55',
  7025:'70–98',7036:20,7041:25,7000008:'49–55',7000009:'31–35',7000010:'18–20',7000016:30,
  7000025:75,7000030:85,7000029:480,taxi:110,'tin-hau':'24–40'};
 const sunday={7003:22.4,7004:21,7005:24.8,7006:48.5,7007:46.6,7008:43.5,7009:34.7,7014:67.6,7041:15};
 const weekend={7026:30,7027:16,7031:6.5,7000014:30};
 const regularChau=[
  [610,740,900,1015,1115,1215,1315,1415,1515,1615,1720,1800,1845,1930,1940,2030,2130,2230,2330],
  [550,640,715,750,840,1000,1115,1215,1315,1415,1515,1615,1715,1820,1930,2030,2130,2230,2330]];
 // Each row is the first sailing, end of band, then interval in minutes.
 const star={
  7030:[[
   [[630,725,'10–12'],[725,955,6],[955,2040,'6–8'],[2040,2330,'10–12']],
   [[630,725,'10–12'],[725,2240,'6–8'],[2240,2330,'10–12']]],[
   [[630,715,'10–12'],[715,945,6],[945,2030,'6–8'],[2030,2330,'10–12']],
   [[630,715,'10–12'],[715,2230,'6–8'],[2230,2330,'10–12']]]],
  7031:[[
   [[730,752,11],[752,912,8],[912,1648,12],[1648,1824,8],[1824,2000,12],[2000,2220,'10–14'],[2220,2300,20]],
   [[740,1300,20],[1300,1900,12],[1900,2220,'10–14'],[2220,2300,20]]],[
   [[720,730,10],[730,741,11],[741,900,8],[900,1636,12],[1636,1812,8],[1812,1936,12],[1936,2230,'10–14'],[2230,2250,20]],
   [[730,1250,20],[1250,1900,12],[1900,2230,'10–14'],[2230,2250,20]]]]
 };
 const hk=()=>new Date(Date.now()+8*3600000);
 const key=d=>d.toISOString().slice(0,10).replaceAll('-','');
 function week(){
  const now=hk(),today=(now.getUTCDay()+6)%7;
  return Array.from({length:7},(_,i)=>{
   const date=new Date(+now+(i-today)*86400000),stamp=key(date),holiday=dates.has(stamp);
   return {i,stamp,holiday,today:i===today,day:holiday?6:i,date:(date.getUTCMonth()+1)+'/'+date.getUTCDate()};
  });
 }
 function url(f){
  return td+t('tc','en')+'/transport_in_hong_kong/public_transport/ferries/'+(f.codes?'kaito_services_map/kfsstd/index.html':
   (f.ref.startsWith('k')?'kaito_services_map/':'')+'service_details/index.html#'+f.ref);
 }
 const link=(href,s)=>`<a href="${escape(href)}" target="_blank" rel="noopener">${s} ↗</a>`;
 function duration(id){
  const value=times[id]||routes[id]?.mins;
  return value?t('約 '+value+' 分鐘','~'+value+' min'):t('請向船家查詢','Ask operator');
 }
 const price=n=>'HK$'+n;
 function fares(id,day,back){
  const sun=day===6,sat=day>=5;
  const one=t('成人單程','Adult single'),both=t('成人來回','Adult return');
  const normal=t('普通船','Ordinary'),fast=t('高速船','Fast');
  switch(id){
   case '7030':return [[t('下層','Lower'),sat?5.6:4],[t('上層','Upper'),sat?6.5:5]];
   case '7005':return [[normal+t(' 55–60 分',' 55–60m'),sun?24.8:16.7],[t('豪華位','Deluxe seat'),sun?38:26.1],[fast+t(' 35–40 分',' 35–40m'),sun?47.6:32.9]];
   case '7025':return [[fast+t(' 70 分',' 70m'),sun?38.7:32.2],[normal+t(' 98 分',' 98m'),sun?32.2:25.8]];
   case '7000003':return [[fast,23.3],[normal,19.3]];
   case '7000004':return [[t('單程參考','Base fare'),21.6]];
   case '7016':return [[both,100]];
   case '7035':return [[both,45]];
   case '7053':return [back?[one,30]:[both,60]];
   case '7000025':case '7000030':return [[t('每程','Each leg'),40]];
   case '7000029':return [[t('大水坑上船','From Tai Shui Hang'),80]];
   case '7000009':return [[one,16.3]];
   case '7000013':case '7032':return [[one,9],[t('深夜特別班','Late special'),45]];
   case 'taxi':return [[t('普通船全程','Full loop'),100],[t('豪華船全程','Premium loop'),150]];
   case 'tin-hau':return [[normal+' · '+(back?one:both),back?30:60],[fast+' · '+(back?one:both),back?35:70]];
   default:return [[one,(sun&&sunday[id])||(sat&&weekend[id])||routes[id]?.fare]];
  }
 }
 function summary(f,back=false){
  if(f.codes)return t('按需開航 · 船費面議','On request · Ask for fare');
  const day=week().find(d=>d.today).day;
  const cost=fares(f.id,day,back);
  const round=['7016','7035'].includes(f.id)||(!back&&['7053','tin-hau'].includes(f.id));
  return duration(f.id)+' · '+(round?t('來回 ','Return '):'')+price(Math.min(...cost.map(c=>c[1])))+(cost.length>1?t('起','+'):'');
 }
 function board(f,back,d){
  const {id}=f,{day,stamp}=d,service=routes[id];
  if(star[id])return star[id][+back][+(day>=(id==='7030'?5:6))];
  if(!service)return [];
  let list=Object.entries(service.dirs[+back]).filter(([mask])=>mask[day]==='1').flatMap(([,times])=>times);
  // Use the operator's day pattern over stale GTFS variants.
  if(id==='7000016'){
   if(stamp>='20261221'&&stamp<='20261231')return [];
   if(!back&&list.length){
    if(stamp>='20261209'&&stamp<='20261215')return [1120];
    if(stamp==='20261218')return [1300];
   }
  }
  if(id==='7000031'||(id==='7057'&&back))list=day===4?[]:list;
  if(id==='7058'&&!back&&[1,3,5].includes(day))list=[1030,...list];
  if(id==='7051'||id==='7052')list=list.map(([a,b])=>[a,b,'5–8']);
  return list.sort((a,b)=>(a[0]||a)-(b[0]||b));
 }
 const clock=n=>String(n%2400).padStart(4,'0').replace(/^(..)/,'$1:');
 function special(f,back,d){
  const {id,ref}=f;
  if(id==='7000016'&&d.day<5){
   const pdf=td+'filemanager/tc/content_1408/2026.12%20Temporary%20Service%20Adjustments%20for%20Discovery%20Bay%20-%20Mui%20Wo%20Licensed%20Ferry%20Service%20CHIN.pdf';
   if(d.stamp>='20261221'&&d.stamp<='20261231')return link(pdf,t('學校假期停航','School holiday suspension'));
   if(!back&&((d.stamp>='20261209'&&d.stamp<='20261215')||d.stamp==='20261218'))return link(pdf,t('臨時調整 · 原 15:15 班次提早','The 15:15 sailing leaves early'));
   return t('只限上課日。','School days only.');
  }
  if(ref==='o08')return link(td+'tc/traffic_notices/index_id_89259.html',t('梅窩中途站有臨時調整','Temporary changes at Mui Wo'));
  if(id==='7014')return t('經坪洲轉乘，兩段船費合計。','Change at Peng Chau. Fares combined.');
  if(id==='7000006'&&back)return t('12:30 自鴨洲開出，15:30 自吉澳續往馬料水。','Leave Ap Chau at 12:30 and continue from Kat O at 15:30.');
  if(id==='7000029')return t('約 8 小時包括各站停留，預計 17:00 抵達大水坑。','The 8 hours include time ashore. Return to Tai Shui Hang around 17:00.');
  if(id==='7000004')return t('船種及假日收費請向營辦商核實。','Check holiday and vessel supplements with the operator.');
  if(ref==='k20')return t('沙頭角屬禁區，進出安排及回程須另行確認。','Restricted area. Check access and return arrangements.');
  if(ref==='k10')return t('部分班次經赤柱，請核對停靠安排。','Check calls at Stanley before travelling.');
  if(id==='westk')return link(td+'filemanager/tc/content_13/TPF2/Traffic%20Advice%20Water%20Taxi%20WK%20C%20c.pdf',t('試辦航線安排','Trial timetable'));
  return '';
 }
 function schedule(f,r,chosen){
  const days=week(),d=days[chosen]||days.find(d=>d.today);
  const back=r.ids[0]!==f.stops[0],{id}=f;
  const weekday=t([... '一二三四五六日'],['Mo','Tu','We','Th','Fr','Sa','Su']);
  const source=link(url(f),f.codes?t('船家聯絡名錄','Operator directory'):t('運輸署船期及票價','TD timetable & fares'));
  if(f.codes)return `<div class="sailWeek"><strong>${t('按需街渡','On demand')}</strong><p>${t('本週無固定班次。請先向船家確認開船時間、費用、航程和回程安排。','No fixed departures this week. Ask the operator about times, fare, duration and the return trip.')}</p>${source}<p>${f.codes.join(' · ')}</p></div>`;
  const list=board(f,back,d),note=special(f,back,d);
  const faresHTML=fares(id,d.day,back).map(([kind,amount])=>`<span>${kind}<strong>${price(amount)}</strong></span>`).join('');
  const next=hk(),now=next.getUTCHours()*100+next.getUTCMinutes();
  const upcoming=d.today?list.find(v=>!Array.isArray(v)&&v>now):null;
  const empty=id==='tin-hau'?t('只在天后誕及前一天服務，請查閱特別班次。','Festival only. Check the special timetable.'):
   id==='7055'&&d.day<5?t('平日按需求開航，請聯絡船家。','On request only. Contact the operator.'):t('當天沒有定期班次，請另選日期。','No scheduled sailings. Try another day.');
  const frequent=Array.isArray(list[0]);
  const cells=list.map(n=>{
   if(frequent)return `<span>${clock(n[0])} – ${clock(n[1])}<strong>${t('每 '+n[2]+' 分鐘','Every '+n[2]+' min')}</strong></span>`;
   const slow=id==='7005'&&(d.day===6?n>=630&&n<=2330&&n%100===30:regularChau[+back].includes(n));
   return `<span${n===upcoming?' class="nextBoat"':''}>${clock(n)}${slow?'*':''}${n>=2400?'<sup>+1</sup>':''}</span>`;
  }).join('');
  return `<div class="sailWeek">
   <div class="seaDays">${days.map(a=>`<button data-do="sailDay" data-day="${a.i}" aria-pressed="${a.i===d.i}" ${a.today?'aria-current="date"':''}>${a.today?t('今','Today'):weekday[a.i]}<strong>${a.date}</strong></button>`).join('')}</div>
   <div class="seaFares">${faresHTML}</div>
   <p>${escape(label(r.ids[0]))}${t(' 開出',' departures')} · ${t('香港時間','HKT')}${d.holiday?t(' · 公眾假期',' · Holiday'):''}${upcoming?t(' · 下一班 ',' · Next ')+clock(upcoming)+(upcoming>=2400?t('（翌日）',' (+1)'):''):''}</p>
   ${note?`<p class="seaNotice">${note}</p>`:''}
   ${cells?`<div class="${frequent?'seaBands':'seaTimes'}">${cells}</div>`:`<p class="seaNotice">${empty}</p>`}
   <div class="seaSource">${id==='7005'?t('* 普通船，其餘為高速船。','* Ordinary, others fast. '):''}${list.some(n=>n>=2400)?t('+1 翌日。','+1 Next day. '):''}
   ${t('成人參考票價 · 常規船期','Adult fares · Scheduled')} ${ferryData.date} · ${t('非即時','Not live')}<br>${source}</div>
  </div>`;
 }
 return {summary,duration,schedule,board,week,fares};
}
