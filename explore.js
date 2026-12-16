'use strict';
(()=>{
const icons={
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 fit:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.2"/>',
 next:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m14 6-6 6 6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
 arrow:'<path d="M3 12h18m-8-7 8 7-8 7"/>',back:'<path d="m10 5-7 7 7 7M3 12h18"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 sidebar:'<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M10 4v16M5.5 8H7M5.5 11H7"/>',
 star:'<path d="m12 2 3 6.6 7.2.9-5.4 5 1.5 7-6.3-3.6-6.3 3.6 1.5-7-5.4-5L9 8.6Z"/>',
 heart:'<path d="M12 20.5 4 13C-2 6 6 0 12 6.7 18 0 26 6 20 13Z"/>',
 save:'<path d="M5.5 5Q5.5 3 8 3h8q2.5 0 2.5 2v16L12 16.8 5.5 21Z"/>',
 tag:'<path d="M2 12 12 2h8a2 2 0 0 1 2 2v8L12 22Z"/><circle cx="16.5" cy="7.5" r="1.3"/>',
 pin:'<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.75"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5"/>',
 book:'<path d="M12 6c-3-2-6-2-10-1v14q5-2 10 0 5-2 10 0V5c-4-1-7-1-10 1v13"/>',
 boat:'<path d="M5 18 2 13l10-3 10 3-3 5M5 12V6h14v6M9 6V3h6v3M12 10v6M2 20q2 2 5-1 5 4 10 0 3 3 5 1"/>',
 tram:'<rect x="5" y="4" width="14" height="14" rx="3"/><path d="M5 11h14M9 15h.2M15 15h.2M12 4V2M8 2h8M9 18l-3 4m9-4 3 4"/>',
 bus:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 12h16M4 7h16M8 16h.3M16 16h.3M7 19v2m10-2v2"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 muted:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m-6 0 6-6"/>',
 share:'<path d="M12 15V2M7 7l5-5 5 5M7 10H4v11h16V10h-3"/>',
 camera:'<path d="m3 7 4-.1L9 4h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/>',
 map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2ZM9 3v16m6-14v16"/>',
 play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',
 photo:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 6"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 check:'<path d="m4 12 5 5L20 6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 tick:'<path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2"/>',
 bag:'<rect x="5" y="5" height="16" width="14" rx="4"/><path d="M9 5V2h6v3M8 20v-7h8v7M4 13H2v5h3m15-5h2v5h-3M9 9h6"/>',
 wave:'<path d="M2 6q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 18q2 2 5 0t5 0 5 0 5 0"/>',
 game:'<path d="M8 6h8c4 0 5 4 6 10 0 5-4 4-7-1H9c-3 5-7 6-7 1C3 10 4 6 8 6ZM6 11h4m-2-2v4m7-1h.2m2-2h.2"/>',
 cross:'<circle cx="12" cy="12" r="7"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 swap:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>'
};
const i=(key,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${icons[key]}</svg>`;
const ferry=`<svg viewBox="0 0 54 33" class="ship" shape-rendering="crispEdges">
 <path fill="#14334c" d="M2 18h5V9h12V4h4V1h7v3h4v5h11v5h4v5h4v4h-4v4h-4v2H11v-2H7v-2H4Z"/>
 <path fill="#fff6dc" d="M9 11h34v3h4v4H9zM21 6h11v3H21z"/><path fill="#148762" d="M5 20h45v2h-3v3h-3v2H11v-2H8v-2H5Z"/>
 <path fill="#174564" d="M11 12h3v4h-3zm5 0h3v4h-3zm5 0h3v4h-3zm5 0h3v4h-3zm5 0h3v4h-3zm5 0h3v4h-3zm5 0h2v4h-2z"/>
 <path fill="white" d="M0 27h6v2h5v3H3v-2H0zm46 2h4v-2h4v4h-8zM25 21h4v4h-4z"/><path fill="#ef9549" d="M12 18h4v4h-4zm28 0h4v4h-4z"/></svg>`;

const t=(zh,en)=>language.english?en:zh;
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const name=r=>r?.[language.english?1:0]||'';
const cn=r=>r.slice(1,3);
const tagged=(k,icon,title,cls='')=>`<button type="button" class="${cls}" data-do="${k}" aria-label="${title}" title="${title}">${i(icon)}</button>`;
const key='phk.travel.1';
let saved={likes:[],visits:[],notes:[]};
try{Object.assign(saved,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const narrow=()=>innerWidth<=950||innerHeight<=605;
const railNames=trains.names;
const XY=r=>r.slice(2,4);
const points=id=>entries.get(id).slice(3,5);
const sceneIds=['centralpier','star','wan','p1669','cwb','northpoint','mongkok','jordan','yaumatei','shatin','cheungchau','taio','airport','buddha'];
const journeyModes=[['ferry','boat','渡輪','Ferry'],['mtr','map','港鐵','MTR'],['tram','tram','電車','Tram'],['bus','bus','巴士','Bus']];
const actions=[['browse','compass','探索','Explore'],['routes','layers','交通','Transit'],['photo','camera','取景','Photo'],['book','book','手帳','Journal']];
const presets=[['morning','晨曦','Dawn','06:30'],['day','晴日','Day','12:00'],['gold','黃昏','Sunset','18:00'],['night','入夜','Night','21:00']];
const filters={morning:'sepia(.16) saturate(.89) hue-rotate(-12deg) brightness(1.08)',day:'none',gold:'sepia(.46) saturate(1.47) hue-rotate(-18deg) brightness(.96)',night:'saturate(1.22) hue-rotate(14deg) brightness(.69) contrast(1.1)'};
const site=el('places-nav');
let tab='picks', tool='', transport='ferry',bookTab='stamps';
let route=null, ride=null, reverse=false, modeDrag=false;
let start='TST',end='TIH',lineOverlay=false,service='1001-2',tramId='4007-2',busLoading=false,busError=false;
let stampTimer,radioOn=false;
let photoStyle=0, message='',photoPlace='',photoZoom;
const add=(host,html)=>host.insertAdjacentHTML('beforeend',html);
const elControls=document.querySelector('.controls');
elControls.insertAdjacentHTML('afterbegin','<div id="extras"></div>');
document.querySelector('.identity').appendChild(Object.assign(document.createElement('button'),{id:'show-places',innerHTML:i('sidebar')}));
add(app,`<div id="dock"></div><section id="tray" hidden></section>
 <div id="anchor" hidden></div><div id="moving" hidden></div>
 <section id="radioPanel" hidden></section><div id="ridePanel" hidden></div><div id="toaster" role="status"></div>
 <div id="finder" hidden><div id="crop"><span></span><span></span><span></span><span></span></div></div>
 <div id="snap" hidden></div>
 <dialog id="print"></dialog><dialog id="stampInfo"></dialog>`);
const dock=el('dock'),tray=el('tray'),anchor=el('anchor'),vehicle=el('moving'),net=el('network'),pen=net.getContext('2d'),toast=el('toaster');
const openPanel=()=>!!tool&&!['camera'].includes(tool);
const sound=makeHarbourAudio(),score=makeHarbourAudio();
function notify(msg){
 clearTimeout(stampTimer);toast.textContent=msg;toast.classList.add('up');
 stampTimer=setTimeout(()=>toast.classList.remove('up'),3100);
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(saved));return true}
 catch{notify(t('未能儲存，只在本頁暫存','Storage unavailable. Kept for this session only.'));return false}
}
function earned(id){
 if(!saved.visits.includes(id)){saved.visits.push(id);return save()}
 return false;
}
function localPlace(x=cx-X0,y=cy-Y0){
 let min=Infinity,r;
 for(const row of directory){
   const d=Math.hypot(row[3]-x,row[4]-y);
   if(d<min){min=d;r=row}
 }
 return min<1800?r:null;
}
const titleHere=()=>name(cn(entries.get(place==='arrival'?'centralpier':selected)||localPlace()||['','香港','Hong Kong']));
function updateTabs(){
 const area=tab==='areas';
 site.classList.toggle('area',area);
 el('picks').hidden=area;
 for(const [id,k] of [['featured','picks'],['areas','areas'],['saves','saves']])el(id).setAttribute('aria-pressed',tab===k);
 if(area)return;
 const rows=tab==='saves'?saved.likes.filter(k=>entries.has(k)):['central-light','R','cheungchau','taio'];
 el('picks').innerHTML=rows.map(id=>{
   const row=entries.get(id)||districts.get(id);
   const thumb=({'central-light':'central',R:0,cheungchau:11,taio:15})[id];
   const chosen=(id==='central-light'&&place==='arrival')||place===id;
   return `<button data-go="${id}" aria-pressed="${chosen}">${thumb!=null?`<img src="cards/${thumb}.webp" alt="">`:i('pin')}<span>${escape(name(cn(row)))}<small>${escape(row[language.english?1:2])}</small></span>${i('next',16)}</button>`
 }).join('')||`<p>${t('點選地點，再按愛心收藏。','Select a place and tap the heart to save it.')}</p>`;
}
function shell(){
 el('show-places').setAttribute('aria-label',t('探索地點','Explore places'));
 el('extras').innerHTML=`<button id="hkNow" data-do="light"></button><button id="radioToggle" data-do="radio" aria-pressed="${radioOn}" title="${t('沿途音樂 · YouTube','Music along the way · YouTube')}">${i(radioOn?'sound':'play',16)}${t('沿途音樂','Music')}</button>`+tagged('sounds',sound.on||radioOn?'sound':'muted',t('香港聲音','Sounds of Hong Kong'));
 conditions();
 el('extras').lastElementChild.classList.toggle('playing',sound.on);
 dock.innerHTML=actions.map(([id,icon,zh,en])=>`<button data-do="${id}" aria-pressed="${(tool||'browse')===id}">${i(icon)}<span>${t(zh,en)}</span></button>`).join('');
 updateTabs();
}
function browse(which=tab){
 stopRide(false);closeTool();showNavigation();tab=which;updateTabs();
 app.classList.toggle('drawer',true);followMusic();
}
function togBrowse(){
 if(tool||mapOnly||!app.classList.contains('drawer'))browse();
 else app.classList.remove('drawer');
 followMusic();
}
el('show-places').onclick=togBrowse;
el('featured').onclick=()=>browse('picks');
el('areas').onclick=()=>browse('areas');
el('saves').onclick=()=>browse('saves');
const intro=t=>`<p class="hint">${t}</p>`;
function tabs(items,active){
 return `<div class="switches">${items.map(([id,ic,zh,en])=>`<button data-do="${id}" aria-pressed="${id===active}">${ic?i(ic):''}${t(zh,en)}</button>`).join('')}</div>`
}
function closeTool(){
 const returnNav=tool==='camera'&&cameraNav;
 const wasPadded=routePadding.some(Boolean);routePadding=[0,0];
 tool='';route=null;lineOverlay=false;modeDrag=false;
 if(returnNav)showNavigation();
 vehicle.hidden=true;
 toast.classList.remove('up');
 tray.hidden=true;tray.replaceChildren();app.classList.remove('editing','has-tray');
 el('finder').hidden=el('snap').hidden=true;
 app.classList.toggle('drawer',!narrow());
 if(wasPadded)draw();else mark();shell();move();
}
function panel(title,html){
 tray.dataset.tool=tool;
 tray.innerHTML=`<div class="tray-head"><h2>${title}</h2>${tagged('exit','close',t('關閉','Close'))}</div>${html}`;
 tray.hidden=false;
}
function open(k){
 if(ride)stopRide(false);
 if(k==='browse'){togBrowse();return}
 if(tool===k){closeTool();return}
 closeTool();tool=k;
 if(k==='photo'){beginPhoto();return}
 app.classList.remove('drawer');
 app.classList.add('has-tray');
 tray.scrollTop=0;
 shell();renderPanel();mark();move();
}
function renderPanel(){
 if(tool==='routes')transitPanel();
 if(tool==='book')journal();
 if(tool==='light')weatherPanel();
 if(tool==='sounds')musicPanel();
}
const atmosphere=Object.assign(document.createElement('div'),{id:'weatherVeil'});
atmosphere.setAttribute('aria-hidden','true');canvas.after(atmosphere);
let current,skyChoice='',weatherChoice='',rainTile,skyShot;
const weatherFilters={clear:'',unknown:'',cloud:'saturate(.81) brightness(.96)',rain:'saturate(.72) hue-rotate(7deg) brightness(.86)',fog:'contrast(.88) saturate(.74)'};
const skyOptions=hongKongSky.types;
function statusText(){
 const {report,failed,busy,stale}=current;
 if(report)return name(report.weather)||t('暫無圖示','No symbol');
 return busy?t('讀取中','Checking'):stale?t('資料過期','Out of date'):failed?t('天氣暫缺','Unavailable'):'—';
}
function conditions(){
 const {time,report,at,failed,busy,stale}=current;
 const sky=report?.kind||'unknown';
 const temp=report?report.temp+'°C':'—';
 const wx=statusText();
 const chip=el('hkNow');
 if(chip){
  chip.innerHTML=`${hongKongSky.icon(sky,current.light==='night')}<b>HK ${time}</b><span>${wx}</span><b>${temp}</b>`;
  chip.title=chip.ariaLabel=t('香港時間與天氣','Hong Kong time and weather')+' · '+time+' '+wx+' '+temp;
 }
 const info=el('hkoData');
 if(info){
   const detail=report?(failed?t('上次讀數','Last reading'):t('觀測','Observed'))+' '+at:
    busy?t('讀取中','Checking'):stale?t('讀數已過期','Reading expired'):t('未能連線','No connection');
   info.innerHTML=`<div>${hongKongSky.icon(sky,current.light==='night')}<b>${time}</b> ${wx} ${temp}</div>
    <small><a href="https://www.hko.gov.hk/${t('tc','en')}/" target="_blank" rel="noopener">${t('香港天文台','Hong Kong Observatory')} ↗</a> · ${detail}${!busy&&(!report||failed)?' <button data-do="refreshWeather">'+t('重試','Retry')+'</button>':''}</small>`;
 }
}
function applySky(){
 const light=skyChoice||current.light,kind=weatherChoice||current.report?.kind||'unknown';
 const cloudy=weatherFilters[kind];
 const tone=[filters[light]==='none'?'':filters[light],cloudy].filter(Boolean).join(' ')||'none';
 const intensity=kind==='rain'?(weatherChoice ? .86 : current.report?.code===62 ? .46 : 1):0;
 if(intensity&&!rainTile){
   rainTile=hongKongSky.drops();atmosphere.style.setProperty('--rain','url('+rainTile.toDataURL()+')');
 }
 const tint=kind==='fog'?'#d3e6eb59':kind==='rain'?'#3865972b':kind==='cloud'?'#93a8ba16':'transparent';
 atmosphere.dataset.kind=kind;
 atmosphere.style.backgroundColor=tint;
 atmosphere.style.setProperty('--intensity',intensity);
 canvas.style.filter=tone;
 skyShot={light,kind,tone,tint,intensity,tile:rainTile};
}
function weatherPanel(){
 const manual=!!(skyChoice||weatherChoice);
 const auto=t('跟隨香港實況','Follow Hong Kong');
 panel(t('香港此刻','Hong Kong now'),`
  <div id="hkoData"></div>
  <button class="liveChoice" data-do="live" aria-pressed="${!manual}">${i(manual?'clock':'check',18)}${manual?t('回到香港實況','Return to live view'):auto}</button>
  <div class="skyTitle">${t('時間','Time')}<button data-do="resetTime" aria-pressed="${!skyChoice}">${t('自動','Auto')}</button></div>
  <div class="skies">${presets.map(([id,zh,en,at])=>`<button data-sky="${id}" aria-pressed="${skyChoice===id}"><img alt="" style="filter:${filters[id]}" src="cards/central.webp"><span>${t(zh,en)}<small>${at}</small></span></button>`).join('')}</div>
  <div class="skyTitle">${t('天氣','Weather')}<button data-do="resetWeather" aria-pressed="${!weatherChoice}">${t('自動','Auto')}</button></div>
  <div class="weatherChoices">${skyOptions.map(([id,zh,en])=>`<button data-wx="${id}" aria-pressed="${weatherChoice===id}">${hongKongSky.icon(id)}${t(zh,en)}</button>`).join('')}</div>
  ${intro(t('上方為香港時間及天文台總部氣溫。地圖按全港天氣圖示模擬，無資料時只跟隨時間。','The readout shows Hong Kong time and HKO headquarters temperature. The map follows the city icon when available.'))}`);
 conditions();
}
function setSky(time,weather){
 skyChoice=time;weatherChoice=weather;
 applySky();weatherPanel();
}
const refreshWeather=hongKongSky.observe(report=>{
 current=report;applySky();conditions();
});

function updateAnchor(){
 const id=place==='arrival'?'centralpier':selected;
 const row=entries.get(id);
 if(!row||!labels||tool||ride||mapOnly&&!selected){anchor.hidden=true;return}
 if(anchor.dataset.id!==id||anchor.lang!==document.documentElement.lang){
   anchor.dataset.id=id;anchor.lang=document.documentElement.lang;
   const pier=id==='centralpier'||id==='star';
   anchor.innerHTML=`<button data-do="${pier?'board':'here'}"><b>${i(pier?'boat':'pin')}</b><span>${escape(name(cn(row)))}<small>${pier?t('乘搭天星小輪','Ride the Star Ferry'):t('寫下回憶','Add memory')}</small></span></button>${tagged('like','heart',t('收藏地點','Save place'))}`;
 }
 anchor.lastElementChild.classList.toggle('loved',saved.likes.includes(id));
 const [x,y]=screen(row.slice(3,5));
 anchor.hidden=x<0||x>w||y<100||y>h;
 anchor.style.left=clamp(x,120,w-120)+'px';anchor.style.top=y+'px';
}
function frame(x,y,z){
 cx=X0+x;cy=Y0+y;zoom=clamp(z/unit,1,maxZoom);place=selected='';draw()
}
function screen([x,y]){return [w/2+(x+X0-cx)*unit*zoom,h/2+(y+Y0-cy)*unit*zoom]}
let routePadding=[0,0];
function frameRoute(rows){
 const ax=rows.map(p=>p[0]),ay=rows.map(p=>p[1]);
 const lowX=Math.min(...ax),highX=Math.max(...ax),lowY=Math.min(...ay),highY=Math.max(...ay);
 const horizontal=narrow()&&h<=605&&w>h;
 const side=ride?0:horizontal?Math.min(w*.47+20,396):narrow()?0:Math.min(424,w*.4);
 const bottom=ride||horizontal?0:narrow()?Math.min(385,h*.46):0;
 routePadding=[side,bottom];
 const factor=Math.max(unit,Math.min(1.2,(w-side-(transport==='ferry'?138:86))/Math.max(1,highX-lowX),Math.max(50,h-bottom-190)/Math.max(1,highY-lowY)));
 frame((highX+lowX)/2+side/2/factor,(highY+lowY)/2+bottom/2/factor,factor);
}
const startPoint=[-2808,3633],endPoint=[-2084,3169];
function water(){
 const seq=Array.from({length:61},(_,j)=>{
  const v=j/60,u=1-v;
  return startPoint.map((x,i)=>x*u**3+3*u*u*v*[-2711,3287][i]+3*u*v*v*[-2367,3160][i]+endPoint[i]*v**3)
 });
 return reverse?seq.reverse():seq;
}
function loadBuses(){
 if(busLoading)return;
 busLoading=true;busError=false;
 const script=document.createElement('script');
 script.src='buses.js';
 script.onload=()=>{busLoading=false;if(tool==='routes'&&transport==='bus')setMode('bus')};
 script.onerror=()=>{busLoading=false;busError=true;script.remove();if(tool==='routes')renderPanel()};
 document.head.appendChild(script);
}
const transitKey=()=>transport==='bus'?service:tramId;
function transitData(){return transport==='bus'?(typeof busData==='undefined'?null:busData):rail.tram}
function setMode(k,keep=false){
 transport=k;lineOverlay=k==='mtr';route=null;pointPick='from';tray.scrollTop=0;
 if(k==='ferry'){
  route={pts:water(),color:'#ffdf57',key:k};
 }else if(k==='mtr'){
  if(!keep)frameRoute(Object.values(rail.stops).map(XY));
 }else{
  const table=transitData();
  if(!table)loadBuses();
  else {
   const ids=table.routes[transitKey()][6];
   route={key:k,pts:ids.map(id=>XY(table.stops[id])),color:k==='tram'?'#087657':'#d44b32',labels:ids.map(id=>table.stops[id])};
  }
 }
 if(route&&!keep)frameRoute(route.pts);
 renderPanel();mark();move()
}
const railLabel=key=>name(rail.stops[key]);
const stations=()=>Object.keys(rail.stops).sort((a,b)=>railLabel(a).localeCompare(railLabel(b),t('zh-HK','en')));
function stationMenu(id,value){
 return `<label class="station"><span>${id==='from'?t('起點','From'):t('終點','To')}</span><select id="${id}">${stations().map(k=>`<option value="${k}" ${k===value?'selected':''}>${railLabel(k)} · ${k}</option>`).join('')}</select></label>`
}
function mtrDetails(){
 if(!route)return '';
 const legs=route.legs;
 if(!legs?.length)return intro(t('請選兩個不同車站。','Choose two different stations.'));
 return `<div class="steps">${legs.map((leg,j)=>{
   const from=railLabel(leg.seq[0]),to=railLabel(leg.to);
   if(leg.line==='walk')return `<p>${t('步行轉站','Walk')} · ${from} → ${to}</p>`;
   const l=railNames[leg.line];
   const transfer=j&&legs[j-1].line!=='walk'?t('於'+from+'轉乘','Change at '+from):'';
   return `${transfer?'<small>'+transfer+'</small>':''}<div style="--c:${l[2]}"><b>${name(l)}${leg.line==='AEL'?'':t('',' Line')} · ${t('往 ','to ')}${railLabel(leg.toward)}</b><span>${from} → ${to}　${leg.seq.length-1} ${t('站',leg.seq.length===2?'stop':'stops')}</span></div>`;
 }).join('')}</div>`
}
function planTrip(){
 start=el('from').value;end=el('to').value;pointPick='from';
 const legs=trains.plan(start,end)||[];
 const seq=legs.flatMap((leg,index)=>leg.seq.slice(index?1:0));
 route={key:'mtr',legs,pts:seq.map(k=>XY(rail.stops[k])),labels:seq.map(k=>rail.stops[k]),color:'#006c62'};
 if(seq.length)frameRoute(route.pts);
 renderPanel();move()
}
function optionText(key,record){
 const [no,agency,zh,en,dz,de]=record;
 const terminals=[t(zh,en),t(dz,de)];
 if(key.endsWith('-2'))terminals.reverse();
 return (no==='TRAM'?'':no+' · '+agency+'　')+terminals.join(' → ');
}
function populateOptions(q=''){
 const target=el('service');if(!target)return;
 const rows=transitData().routes;
 const needle=norm(q);
 let matches=Object.keys(rows).filter(k=>{
   if(!needle)return true;
   const r=rows[k];
   return norm(r.slice(0,6).join(' ')).includes(needle);
 });
 if(needle)matches.sort((a,b)=>Number(norm(rows[b][0])===needle)-Number(norm(rows[a][0])===needle));
 target.replaceChildren(...matches.map(k=>new Option(optionText(k,rows[k]),k,false,k===transitKey())));
 target.disabled=!matches.length;
 if(!matches.length)target.add(new Option(t('找不到路線','No services found'),''));
 el('showBus').disabled=!matches.length;
}
function transitPanel(){
 const k=transport;
 let html=tabs(journeyModes,k);
 if(k==='ferry'){
   html+=`<div class="ticket"><div>${ferry}<b>STAR FERRY</b><small>${t('維港 · 模擬航程','Harbour · Simulation')}</small></div>
   <div><strong>${reverse?t('尖沙咀','Tsim Sha Tsui'):t('中環','Central')}</strong>${tagged('reverse','swap',t('對調','Swap'))}<strong>${reverse?t('中環','Central'):t('尖沙咀','Tsim Sha Tsui')}</strong></div></div>
   <button class="primary yellow" data-do="ride">${t('上船','Board')} · Hop on! ${i('arrow')}</button>`;
 }else if(k==='mtr'){
   html+=`<div class="mtr-form">${stationMenu('from',start)}${stationMenu('to',end)}${tagged('swap','swap',t('對調','Swap'))}</div>
   <div class="pair"><button data-do="lines" aria-pressed="${lineOverlay}">${i('layers')} ${t('全綫','All lines')}</button><button class="primary" data-do="plan">${t('查路綫','Find route')}</button></div>
   ${mtrDetails()}${route?.pts.length?`<button class="primary" data-do="ride">${t('跟隨路綫','Follow route')} · Hop on!</button>`:''}`;
   html+=intro(t('可點地圖上的車站設定起終點。按換乘次數及站數建議，未計班次、票價與特別服務。','Tap station dots to select stops. Based on transfers and stops, not timetables, fares or special services.'));
 }else if(!transitData()){
   html+=busError?`<button data-do="bus">${t('重試載入','Try again')}</button>`:intro(t('正在載入巴士站…','Loading stops…'));
 }else{
   const d=transitData(),r=d.routes[transitKey()];
   html+=`<div class="service-search">${k==='bus'?`<input id="busSearch" type="search" aria-label="${t('搜尋巴士','Bus search')}" placeholder="${t('搜尋號碼或總站，例如 1、6、973','Number or terminus, e.g. 1, 6, 973')}">`:''}<select aria-label="${t('路線','Service')}" id="service"></select>
   <button id="showBus" data-do="display">${t('顯示路線','Show route')}</button></div>
   <div class="journeyTitle">${escape(optionText(transitKey(),r))}</div><button class="primary" data-do="ride">${t('上車','Ride')} · Hop on!</button>
   <details><summary>${r[6].length} ${t('站 · 展開查看','stops · View stops')}</summary>${r[6].map((key,j)=>`<button data-stop="${j}">${j+1}. ${escape(name(d.stops[key]))}</button>`).join('')}</details>`;
 }
 if(k!=='ferry')html+=intro(t('以站點連線示意，非實時導航。','Schematic stop connections, not live navigation.'));
 panel(t('搭一程','Hop on!'),html);
 if(el('service')){
  populateOptions();if(el('busSearch'))el('busSearch').oninput=e=>populateOptions(e.target.value);
  el('service').onchange=chooseService;
 }
 if(el('from'))for(const k of ['from','to'])el(k).onchange=planTrip;
}
function chooseService(){
 const v=el('service').value;
 if(!v)return;
 if(transport==='bus')service=v;else tramId=v;
 setMode(transport);
}


let dots=[],netActive=false,pointPick='from';
function line(pts,color,dash=[],size=5){
 const xy=pts.map(screen);
 pen.lineCap='round';pen.lineJoin='round';pen.beginPath();
 xy.forEach(([x,y],j)=>j?pen.lineTo(x,y):pen.moveTo(x,y));
 pen.lineWidth=size+3;pen.strokeStyle='#122e3b9c';pen.stroke();
 pen.setLineDash(dash);pen.lineWidth=size;pen.strokeStyle=color;pen.stroke();pen.setLineDash([]);
}
function plotStations(rows,forced=[]){
 const labelsUsed=[];
 for(const [id,row] of rows){
  const [x,y]=screen(XY(row));if(x<0||x>w||y<0||y>h)continue;
  dots.push([x,y,id]);
  pen.beginPath();pen.arc(x,y,forced.includes(id)?7:4.2,0,2*Math.PI);
  pen.fillStyle=forced.includes(id)?'#ffdc44':'#fffef2';pen.fill();pen.strokeStyle='#143744';pen.lineWidth=2;pen.stroke();
 }
 pen.font='bold 12px -apple-system,sans-serif';
 // Give endpoints first choice of space, including the last stop of a bus.
 const priority=new Set(forced);
 const ranked=priority.size?[...rows].sort((a,b)=>Number(priority.has(b[0]))-Number(priority.has(a[0]))):rows;
 for(const [id,row] of ranked){
  const [x,y]=screen(XY(row));
  if(x<0||x>w||y<0||y>h)continue;
  const word=name(row),width=Math.min(w-6,pen.measureText(word).width+13);
  const left=clamp(x-width/2,3,w-width-3),important=priority.has(id);
  const top=(important?[y-31,y+11]:[y-31]).find(t=>t>=3&&t<h-21&&
    !labelsUsed.some(([l,v,r])=>left<r+4&&left+width+4>l&&Math.abs(v-t)<24)&&
    (important||!dots.some(([u,v,key])=>priority.has(key)&&u>left-10&&u<left+width+10&&v>t-10&&v<t+30)));
  if(top===undefined)continue;
  labelsUsed.push([left,top,left+width]);pen.fillStyle='#102d3bec';
  pen.beginPath();pen.roundRect(left,top,width,20,6);pen.fill();pen.fillStyle='white';pen.fillText(word,left+6,top+14,width-12);
 }
}
function mapRoutes(){
 dots=[];
 if(!ride)vehicle.hidden=true;
 if(!route&&!lineOverlay){
  if(netActive){pen.clearRect(0,0,w,h);netActive=false;net.hidden=true}
  return;
 }
 netActive=true;net.hidden=false;
 if(net.width!==canvas.width||net.height!==canvas.height){
   net.width=canvas.width;net.height=canvas.height;
 }
 pen.setTransform(dpr,0,0,dpr,0,0);pen.clearRect(0,0,w,h);
 const coords=seq=>seq.map(id=>XY(rail.stops[id]));
 if(lineOverlay&&!ride){
   pen.fillStyle='#fffce73d';pen.fillRect(0,0,w,h);
   pen.globalAlpha=route?.pts.length ? .28 : 1;
   for(const [key,seq] of rail.lines)line(coords(seq),railNames[key][2],[],3.8);
   pen.globalAlpha=1;
 }
 if(route?.key==='mtr'&&route.pts.length){
   for(const leg of route.legs)line(coords(leg.seq),railNames[leg.line]?.[2]||'white',leg.line==='walk'?[3,6]:[],6);
   const keys=[start,end,...route.legs.flatMap(r=>r.seq)];
   plotStations([...new Set(keys)].map(k=>[k,rail.stops[k]]),[start,end]);
 }else if(lineOverlay)plotStations(Object.entries(rail.stops));
 else if(route){
   line(route.pts,route.color,route.key==='ferry'?[9,10]:[8,5]);
   if(route.key==='ferry'&&!ride){
     const [x,y]=screen(route.pts[30]);
     if(vehicle.innerHTML.indexOf('class="ship"')<0)vehicle.innerHTML=ferry;
     vehicle.hidden=false;
     vehicle.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(-28deg)`;
     const stops=reverse?['star','centralpier']:['centralpier','star'];
     plotStations(stops.map((id,j)=>[id,[...cn(entries.get(id)),...route.pts[j?60:0]]]),stops);
   }
   if(route.labels)plotStations(route.labels.map((row,j)=>[j,row]),[0,route.pts.length-1]);
 }
}
view.addEventListener('click',e=>{
 if(transport==='ferry'||!dots.length||ride||modeDrag||e.target.closest('button,.zoom,a'))return;
 const [x,y]=coords(e);
 const d=([u,v])=>Math.hypot(x+w/2-u,y+h/2-v);
 const hit=dots.filter(p=>d(p)<12).sort((a,b)=>d(a)-d(b))[0];
 if(!hit)return;
 if(transport==='mtr'){
  el(pointPick).value=hit[2];
  if(pointPick==='to'){planTrip();pointPick='from'}
  else{pointPick='to';notify(t('已選起點，請點選終點','Origin set. Select the destination.'))}
 }else if(route)frame(...route.pts[hit[2]],1.2);
});
function move(){
 followMusic();
 app.classList.toggle('focuspin',!!selected&&!tool);
 updateAnchor();mapRoutes();
 if(tool==='sounds')updateTrack();
 if(tool==='book'&&bookTab==='notes'&&el('near'))el('near').textContent=titleHere();
}
function hop(){
 if(!route?.pts.length)return;
 const r=route,pts=r.pts;
 const lengths=[0];
 for(let j=1;j<pts.length;j++)lengths.push(lengths.at(-1)+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));
 const total=lengths.at(-1);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=r.key==='ferry'?15500:clamp(total*2.25,12000,58000);
 ride={r,frame:0,duration,start:performance.now(),pause:0};
 tray.hidden=true;app.classList.remove('has-tray');app.classList.add('sailing');setMapOnly(true);
 vehicle.hidden=false;
 vehicle.innerHTML=r.key==='ferry'?ferry:i(r.key==='bus'?'bus':'tram',29);
 const panel=el('ridePanel');panel.hidden=false;
 panel.innerHTML=`<b>${i(r.key==='ferry'?'boat':r.key==='bus'?'bus':'tram')}<span id="rider"></span></b><progress id="progress" value="0" max="1"></progress><div><button data-do="pause">${t('暫停','Pause')}</button><button data-do="arrive">${t('到站','Arrive')}</button>${tagged('exit','close',t('離開','Exit'))}</div>`;
 routePadding=[0,0];
 if(reduced)frameRoute(pts);
 function tick(now){
   if(!ride||ride.pause)return;
   const f=clamp((now-ride.start)/duration,0,1);
   const s=f*f*(3-2*f)*total;
   let j=1;while(j<lengths.length-1&&s>lengths[j])j++;
   const p=pts[j-1].map((v,n)=>v+(pts[j][n]-v)*(s-lengths[j-1])/Math.max(.001,lengths[j]-lengths[j-1]));
   if(!reduced)frame(...p,r.key==='ferry'?Math.min(h/578,w/368):clamp(Math.min(w,h)*3/total,.15,.98));
   const [x,y]=screen(p);vehicle.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
   el('rider').textContent=t('模擬 · ','Sim · ')+(r.key==='ferry'?(reverse?t('中環','Central'):t('尖沙咀','Tsim Sha Tsui')):name(r.labels[j]));
   el('progress').value=f;
   if(f>=1)stopRide(true);
   else ride.frame=requestAnimationFrame(tick);
 }
 ride.tick=tick;ride.frame=requestAnimationFrame(tick);
}
function stopRide(arrived){
 if(!ride)return;
 const r=ride.r;
 cancelAnimationFrame(ride.frame);ride=null;
 el('ridePanel').hidden=vehicle.hidden=true;app.classList.remove('sailing');closeTool();
 if(arrived){
   showNavigation();
   const printNo={bus:'05',tram:'01'}[r.key];
   if(printNo){
     saved.rides??=[];
     if(!saved.rides.includes(printNo)){saved.rides.push(printNo);save()}
   }
   if(r.key==='ferry'){
     earned('centralpier');earned('star');go(reverse?'centralpier':'star');
     notify(t('已靠岸 · 到訪紀錄已加入手帳','Arrived · Crossing added to journal'));
   }else{
     frame(...r.pts.at(-1),1.2);notify(t('到站 · ','Arrived · ')+name(r.labels.at(-1)));
   }
 }
}
function togglePause(b){
 if(!ride)return;
 if(ride.pause){ride.start+=performance.now()-ride.pause;ride.pause=0;ride.frame=requestAnimationFrame(ride.tick);b.textContent=t('暫停','Pause')}
 else{ride.pause=performance.now();cancelAnimationFrame(ride.frame);b.textContent=t('繼續','Resume')}
}
// Four prints from the approved contact sheet. Keep original catalogue numbers.
const prints=[
 {no:'04',title:['天星渡海','Star Ferry'],at:'centralpier',also:['star'],lens:['遠景','Wide'],span:1760,
   copy:['中環碼頭，白色的船尾浪在維港畫了一道弧線。','A curve of white wake where the ferry leaves Central.']},
 {no:'01',title:['叮叮，香港','Ding Ding'],at:'wan',also:['p1669','cwb','northpoint'],lens:['遠景','Wide'],span:1470,
   copy:['從灣仔望向電車路，沿途都是彩色的窗。','Looking along the tramway in Wan Chai, a street of colourful windows.']},
 {no:'05',title:['日落彌敦道','Nathan Road'],at:'mongkok',also:['jordan'],lens:['中景','Medium'],span:730,
   copy:['旺角的巴士一輛接一輛，日落剛好停在樓宇之間。','Between the towers of Mong Kok, the sunset waits for the next bus.']},
 {no:'06',title:['落雨大','Shelter from the rain'],at:'yaumatei',also:[],lens:['近景','Close'],span:260,
   copy:['油麻地的街角，一杯熱奶茶，陪你等雨停。','Wait out the shower with milk tea on a Yau Ma Tei corner.']}
];
const hasPrint=p=>saved.rides?.includes(p.no)||[p.at,...p.also].some(id=>saved.visits.includes(id));
const stampArt=p=>`<span role="img" aria-label="${name(p.title)}" class="printArt print${p.no}"></span>`;
function album(){
 const collected=prints.filter(hasPrint).length;
 return `<div class="albumHead"><b>${t('香港街景','Hong Kong scenes')}</b><small>${collected} / ${prints.length} ${t('已收藏','collected')}</small></div>
 <div class="album">${prints.map(p=>`<button data-stamp="${p.no}" class="${hasPrint(p)?'collected':''}">
   ${stampArt(p)}<strong>${name(p.title)}</strong><small>${hasPrint(p)?i('check',15)+t('已收藏','Collected'):name(p.lens)+' · '+name(cn(entries.get(p.at)))}</small>
 </button>`).join('')}</div>
 ${intro(t('點選郵票可放大並前往取景。乘搭天星小輪、電車或巴士也可以集郵。','Open a stamp to visit its viewpoint. A ferry, tram or bus ride also earns a stamp.'))}
 <button class="primary" data-do="log">${t('記錄目前位置','Log this visit')}</button>
 <details><summary>${t('到訪記錄','Visited places')} · ${sceneIds.filter(id=>saved.visits.includes(id)).length} / ${sceneIds.length}</summary>
 <div class="visitList">${sceneIds.map(id=>`<button data-go="${id}">${i(saved.visits.includes(id)?'check':'pin',16)}${escape(name(cn(entries.get(id))))}</button>`).join('')}</div></details>`
}
function inspectStamp(p){
 const dialog=el('stampInfo'),where=name(cn(entries.get(p.at)));
 dialog.innerHTML=`<div class="tray-head"><h2>${name(p.title)}</h2>${tagged('hideStamp','close',t('關閉','Close'))}</div>
   ${stampArt(p)}
   <div class="albumHead"><b>${where} · ${name(p.lens)}</b><small>${hasPrint(p)?'✓ '+t('已收藏','Collected'):'# '+p.no}</small></div>
   <p>${name(p.copy)}</p>
   <button class="primary" data-visit="${p.no}">${i('pin')}${hasPrint(p)?t('回到這裏','Revisit'):t('前往取景並收藏','Visit & collect')}</button>`;
 dialog.showModal();
}
function visitPrint(p){
 el('stampInfo').close();
 closeTool();showNavigation();
 app.classList.remove('drawer');
 frame(...points(p.at),Math.min(w/p.span,h/(p.span*.72)));
 const fresh=!hasPrint(p);
 earned(p.at);
 notify((fresh?t('已收藏 · ','Collected · '):'')+name(p.title));
}

function journal(){
 let html=tabs([['stamps','book','集郵冊','Passport'],['notes','heart','香港回憶','Memories']],bookTab);
 if(bookTab==='stamps'){
   html+=album();
 }else{
   html+=`<div class="note-title">${i('pin')}<b id="near">${escape(titleHere())}</b></div><textarea id="note" maxlength="360" aria-label="${t('我的回憶','My memory')}" placeholder="${t('在這裡，你想記下甚麼？','What happened here?')}"></textarea>
   <button class="primary" data-do="save">${t('記下這一刻','Save memory')}</button>${intro(t('手帳只存在這個瀏覽器，清除網站資料會一併刪除。','Stored in this browser only. Clearing site data removes your journal.'))}
   ${saved.notes.map((o,j)=>`<article class="memory"><b>${escape(o.title)}</b><p>${escape(o.note)}</p><div><button data-note="${j}">${i('pin')} ${t('回到此處','Revisit')}</button><button data-delete="${j}">${t('刪除','Delete')}</button></div></article>`).join('')}`;
 }
 panel(t('香港手帳','My Hong Kong'),html);
}
function logVisit(){
 const distance=id=>Math.hypot(cx-X0-points(id)[0],cy-Y0-points(id)[1]);
 const k=sceneIds.filter(id=>distance(id)<450).sort((a,b)=>distance(a)-distance(b))[0];
 if(!k||unit*zoom<.15)return notify(t('先選一站，放大探索後再記錄。','Select a stop and zoom in first.'));
 earned(k);journal();notify(t('已記錄 · ','Logged · ')+name(cn(entries.get(k))));
}
function saveNote(){
 const note=el('note').value.trim();if(!note)return el('note').focus();
 saved.notes.unshift({title:titleHere(),note,x:cx-X0,y:cy-Y0,s:unit*zoom});
 save();journal();
}
function musicPanel(){
 panel(t('香港聲音','Sounds of Hong Kong'),`<button class="primary tuneIn" data-do="radio">${i(radioOn?'muted':'play')} ${radioOn?t('關閉沿途音樂','Stop music'):t('開啟沿途音樂','Play along the way')}</button>
 <p class="hint tuneHelp">${t('天后、旺角會自動切換 YouTube 歌曲，灣仔、維港則播放原創小曲和環境聲。若瀏覽器阻擋播放，請在播放器按一次播放。','Tin Hau and Mong Kok play tracks on YouTube. Wan Chai and the harbour have original themes and local sounds. If playback is blocked, press play in the player.')}</p>
 <div class="track" id="track"></div>
 <div class="pair"><button data-do="tin">${i('pin')} ${t('去天后','Tin Hau')}</button><button data-do="harbour">${t('去維港','Harbour')}</button></div>
 <h3>${t('環境聲','Ambience')}</h3>
 <div class="pair">${['sea','tram'].map((k,j)=>`<button data-do="${k}" aria-pressed="${sound.on&&sound.scene===k}">${i(j?'tram':'wave')}${j?t('街頭電車','Tram bells'):t('海浪汽笛','Harbour')}</button>`).join('')}</div>
 <button class="primary" data-do="demo">${i('play')} ${t('試聽原創小曲 · 30 秒','Original theme · 30s')}</button>
 <button class="flat" data-do="silent">${i('muted')} ${t('靜音','Mute')}</button>
 ${intro(t('點選後才載入 Apple Music，試聽長度依地區與登入狀態而定。只有原創小曲會淡入環境聲。','Apple Music loads on request. Availability varies by account and region. Only the original theme fades into ambience.'))}`);
 updateTrack();
}
const songs=[
 [XY(rail.stops.TIH),'天后','Tin Hau','下一站天后','Twins','543651299','543651849'],
 [XY(rail.stops.MOK),'旺角','Mong Kok','油尖旺金毛玲','Serrini','1457944906','1457944910'],
 [XY(rail.stops.TST),'尖沙咀','Tsim Sha Tsui','尖沙咀SUSIE','許冠傑','1702681082','1702681090'],
 [XY(rail.stops.WAC),'灣仔','Wan Chai','皇后大道東','羅大佑 · 蔣志光','1854013722','1854013723'],
 [null,'香港','Hong Kong','Hong Kong (feat. 王菲季候風)','The Weeknd','6829122413','6829122414']
];
// The opted-in player stays visible. Only the embed provider can start the
// stream. Keep the destination stable while crossing station boundaries.
const videos={
 '543651849':'YHpdVHr2-X4', // Tin Hau · Twins / EEG
 '1457944910':'HJ8FREaoyVo' // Mong Kok · Serrini
};
const themes={
 '1854013723':{scene:'tram',title:['軒尼詩道的鐘聲','Hennessy Road bells']},
 '6829122414':{scene:'sea',title:['天星尾浪','Star Ferry wake']}
};
const radioPanel=el('radioPanel');
let activeTrack=null,nextTrack=null,tuneTimer=0;
function citySong(){
 return songs.find(([p])=>!p||Math.hypot(...p.map((v,j)=>v-[cx-X0,cy-Y0][j]))<530);
}
function localSong(){
 const pick=citySong();
 if(unit*zoom>=.15&&pick[0]&&(videos[pick[6]]||themes[pick[6]]))return pick;
 // Both ferry piers and the Tsim Sha Tsui waterfront use the harbour song.
 // The Apple Music card retains Sam Hui's Tsim Sha Tsui recommendation.
 if(unit*zoom>=.10&&cx-X0>=-3440&&cx-X0<=-1200&&cy-Y0>=2600&&cy-Y0<=3960)return songs.at(-1);
 return activeTrack||songs.at(-1);
}
function parkRadio(){
 clearTimeout(tuneTimer);nextTrack=null;
 score.stop();
 if(!radioPanel.hidden){radioPanel.hidden=true;radioPanel.replaceChildren();app.classList.remove('onAir')}
}
function setRadio(on){
 radioOn=on;
 if(on){
   sound.stop();
   if(tool)closeTool();
   if(narrow())app.classList.remove('drawer');
 }else{parkRadio();activeTrack=null}
 shell();followMusic(true);
}
function trackLabel(song){
 const [,zh,en,title,,,id]=song,theme=themes[id];
 return (zh==='香港'?t('維港','Harbour'):t(zh,en))+' · '+(theme?name(theme.title):title);
}
function mountSong(song){
 const [,,,title,artist,album,id]=song;
 const video=videos[id],theme=themes[id],caption=trackLabel(song);
 score.stop();
 radioPanel.classList.toggle('localTheme',!!theme);
 if(theme){
   radioPanel.innerHTML=`<div class="tuning">${i(theme.scene==='sea'?'wave':'tram',18)}<strong></strong>
     ${tagged('radioOff','close',t('關閉沿途音樂','Stop music'))}</div>
     <div class="songCredit"><span>${t('原創配樂','Original score')}</span>
     <a target="_blank" rel="noopener" href="https://music.apple.com/hk/album/${album}?i=${id}">Apple Music · ${escape(title)} ↗</a></div>`;
   radioPanel.querySelector('strong').textContent=caption;
   radioPanel.hidden=false;
   app.classList.add('onAir');
   score.play(theme.scene,true);
   activeTrack=song;
   return;
 }
 radioPanel.innerHTML=`<div class="tuning"><strong></strong>
  <a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener" aria-label="YouTube">YouTube ↗</a>
  ${tagged('radioOff','close',t('關閉沿途音樂','Stop music'))}</div><div class="screen"></div>`;
 const label=radioPanel.querySelector('strong');label.textContent=caption;label.title=artist+' · '+title;
 radioPanel.hidden=false;app.classList.add('onAir');
 const area=radioPanel.querySelector('.screen');
 const r=area.getBoundingClientRect();
 if(r.width<200||r.height<200||r.top<0||r.bottom>innerHeight+1||document.hidden){parkRadio();return}
 const player=document.createElement('iframe');
 player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 player.title='YouTube · '+artist+' · '+title;
 player.referrerPolicy='strict-origin-when-cross-origin';
 player.src='https://www.youtube-nocookie.com/embed/'+video+'?autoplay=1&playsinline=1&rel=0';
 area.append(player);
 activeTrack=song;
}
function followMusic(immediate=false){
 if(!radioOn)return;
 if(tool||ride||document.hidden||document.querySelector('dialog[open]')||
   (narrow()&&app.classList.contains('drawer')&&!mapOnly)||h<310||w<240){
   parkRadio();return;
 }
 const choice=localSong();
 if(choice===activeTrack&&!radioPanel.hidden){
   clearTimeout(tuneTimer);nextTrack=null;
   const b=radioPanel.querySelector('strong'),text=trackLabel(choice);
   if(b.textContent!==text)b.textContent=text;
   const credit=radioPanel.querySelector('.songCredit span');
   if(credit)credit.textContent=t('原創配樂','Original score');
   const stop=radioPanel.querySelector('button');
   stop.setAttribute('aria-label',t('關閉沿途音樂','Stop music'));
   return;
 }
 if(choice===nextTrack&&!immediate)return;
 clearTimeout(tuneTimer);nextTrack=choice;
 if(immediate){nextTrack=null;mountSong(choice);return}
 tuneTimer=setTimeout(()=>{
   nextTrack=null;
   if(radioOn&&choice===localSong())followMusic(true);
 },720);
}
document.addEventListener('visibilitychange',()=>followMusic());
const dialogObserver=new MutationObserver(()=>followMusic());
for(const d of document.querySelectorAll('dialog'))dialogObserver.observe(d,{attributes:true,attributeFilter:['open']});


function updateTrack(){
 const target=el('track');if(!target||tool!=='sounds')return;
 const [,zh,en,track,artist,album,id]=citySong();
 if(target.dataset.song===id)return;
 target.dataset.song=id;
 const href='https://music.apple.com/hk/album/'+album+'?i='+id;
 target.innerHTML=`<small>${zh} · ${en} / ${t('城市歌單','City pick')}</small><strong>${track}</strong><span>${artist}</span>
  <button class="listen" data-do="listen">${i('play',16)} ${t('開啟 Apple Music 播放器','Open Apple Music player')}</button>
  <a href="${href}" target="_blank" rel="noopener">${t('在 Apple Music 收聽','Listen on Apple Music')} ↗</a>`;
}
function listen(){
 const target=el('track');
 const row=songs.find(r=>r[6]===target?.dataset.song);
 if(!row)return;
 setRadio(false);sound.stop();shell();
 tray.querySelectorAll('[data-do=sea],[data-do=tram]').forEach(b=>b.setAttribute('aria-pressed','false'));
 const iframe=document.createElement('iframe');
 const path='/hk/album/'+encodeURIComponent(row[3])+'/'+row[5]+'?i='+row[6];
 iframe.src='https://embed.music.apple.com'+path;
 iframe.setAttribute('allow','encrypted-media *; fullscreen *; clipboard-write');
 iframe.title='Apple Music · '+row[3];
 iframe.referrerPolicy='strict-origin-when-cross-origin';
 target.querySelector('.listen').replaceWith(iframe);
}

let exposure=0,cameraNav=false;
function beginPhoto(){
 cameraNav=!mapOnly;tool='camera';setMapOnly(true);app.classList.add('editing');draw();
 el('finder').hidden=false;el('snap').hidden=false;
 el('snap').innerHTML=`${tagged('exit','close',t('退出取景','Exit camera'))}<button data-do="snap" aria-label="${t('拍照','Take photo')}"></button><span>3 : 2</span>`;
 notify(t('拖曳或縮放地圖，按快門取景','Pan or zoom, then tap the shutter'));
}
let rendering='original',editions,photoTitle;
const printNames=[['original','地圖原圖','Map'],['wash','淡彩','Wash'],['ink','套色版畫','Print'],['pier','中環特繪','Central art']];
const mountNames=[['航空信','Airmail'],['霓虹招牌','Neon'],['像素海報','Pixel'],['午夜戲院','Cinema']];
const pierPrints={pier:'cards/central-gouache.webp',harbour:'cards/central-night.webp'};
let pierVersion='pier',renderRequest=0;
let postage='auto',autoPostage;
const sheet=new Image();
const offsets={'04':[0,564],'01':[0,0],'05':[469,564],'06':[938,564]};
function sceneStamp(){
 const span=Math.min(w,h/.72)/(unit*zoom);
 if(span<440)return '06';
 if(span<1080)return '05';
 return ['centralpier','star'].some(id=>{
   const [x,y]=points(id);
   return Math.hypot(cx-X0-x,cy-Y0-y)<1150;
 })?'04':'01';
}
function chosenStamp(){
 if(photoStyle!==0||postage==='none')return null;
 if(postage!=='auto')return postage;
 return pierPrints[rendering]?'04':autoPostage;
}
sheet.onload=()=>{if(chosenStamp()&&el('print').open)postcard()};
sheet.onerror=()=>{if(el('print').open)postcard()};
async function selectPrint(key){
 const status=el('printStatus');
 const request=++renderRequest,token=exposure;
 const fixed=!!pierPrints[key];
 const button=document.querySelector('[data-treatment="pier"]');
 const exporting=document.querySelectorAll('#print [data-do=download],#print [data-do=share]');
 const blockExport=value=>exporting.forEach(b=>b.disabled=value);
 status.textContent='';
 blockExport(false);
 if(fixed&&!editions[key]){
  blockExport(true);
  const art=new Image();
  status.textContent=t('載入中環特繪…','Loading Central artwork…');
  try{
   art.src=pierPrints[key];await art.decode();
  }catch{
   if(request===renderRequest&&token===exposure)status.textContent=t('特繪未能載入，仍可使用相片。','Artwork unavailable. Your photo is still here.');
   return;
  }
  finally{if(request===renderRequest&&token===exposure)blockExport(false)}
  if(request!==renderRequest||token!==exposure||!el('print').open)return;
  editions[key]=art;
 }
 const badge=el('artDetail');
 for(const b of document.querySelectorAll('[data-treatment]')){
   b.setAttribute('aria-pressed',fixed?b===button:b.dataset.treatment===key);
 }
 const atPier=t('中環七號碼頭','Central Pier No. 7');
 if(fixed){
   pierVersion=key;
   if(photoPlace===photoTitle)photoPlace=atPier;
   badge.innerHTML=`<span>${t('中環限定 · 固定構圖','Central · Fixed view')}</span><button data-art="pier" aria-pressed="${key==='pier'}">${t('晴日','Day')}</button>
    <button data-art="harbour" aria-pressed="${key==='harbour'}">${t('燈火','Night')}</button>`;
 }else{
   if(pierPrints[rendering]&&photoPlace===atPier)photoPlace=photoTitle;
   badge.textContent=key==='original'?t('保留取景時的地圖、光影和天氣。','Your map, light and weather at the shutter.'):t('直接以你取景的畫面作畫。','Printed from your own map crop.');
 }
 el('titlePlace').value=photoPlace;
 status.textContent='';
 if(!editions[key])editions[key]=printTreatment(editions.original,key);
 rendering=key;postcard();
}

function postcard(){
 const box=el('print'),paper=el('printCanvas');
 if(!box.open)return;
 const number=chosenStamp(),row=el('postageChoice');
 row.hidden=photoStyle!==0;
 const autoButton=row.querySelector('[data-postage=auto]');
 autoButton.textContent=t('自動','Auto')+' '+(pierPrints[rendering]?'04':autoPostage);
 if(number&&!sheet.src)sheet.src='cards/hk-stamps.webp';
 const stamp=number&&sheet.naturalWidth?{sheet,offset:offsets[number]}:null;
 if(number&&sheet.complete&&!sheet.naturalWidth)el('printStatus').textContent=t('郵票未載入，請選「無」繼續。','Stamp unavailable. Select None to continue.');
 composeCard(paper,editions[rendering],{style:photoStyle,stamp,place:photoPlace,message,tone:'none',
  zoom:pierPrints[rendering]?'22.2861° N    114.1614° E':photoZoom,
  logo:document.querySelector('.brand img'),credit:document.querySelector('.credit img')});
}

function take(){
 const click=++exposure;
 const time=performance.now();
 const shot=()=>{
  if(tool!=='camera'||click!==exposure)return;
  if((frameRequest||pending.size||detail.loading)&&performance.now()-time<9000){
    if(performance.now()-time>650)el('snap').lastElementChild.textContent='···';
    setTimeout(shot,110);return;
  }
  el('snap').lastElementChild.textContent='3 : 2';
  if(frameRequest||pending.size||detail.loading||detail.missing.length){
   notify(t('地圖尚未清晰，請稍後再拍','Detail is still loading. Please try again.'));return;
  }
  const bounds=el('crop').getBoundingClientRect(),m=canvas.getBoundingClientRect();
  const ratio=canvas.width/m.width;
  const photoCenter=document.createElement('canvas');photoCenter.width=Math.round(bounds.width*ratio);photoCenter.height=Math.round(photoCenter.width*2/3);
  photoCenter.getContext('2d').drawImage(canvas,(bounds.left-m.left)*ratio,(bounds.top-m.top)*ratio,bounds.width*ratio,bounds.height*ratio,0,0,photoCenter.width,photoCenter.height);
  photoZoom=`${(22.330554-(cy-Y0)*.00001183333333333).toFixed(4)}° N    ${(114.187396+(cx-X0)*.00000925).toFixed(4)}° E`;
  photoPlace=photoTitle=titleHere();message='';
  rendering='original';
  postage='auto';autoPostage=sceneStamp();
  pierVersion=skyShot.light==='night'?'harbour':'pier';
  editions={original:exposeView(photoCenter,skyShot)};
  const hasPierArt=Math.hypot(cx-X0+2815,cy-Y0-3755)<560;
  const choices=printNames.filter(([id])=>id!=='pier'||hasPierArt);
  const dlg=el('print');
  dlg.innerHTML=`<div class="tray-head"><h2>${t('我的明信片','My postcard')}</h2>${tagged('retake','close',t('重新取景','Retake'))}</div>
    <canvas id="printCanvas"></canvas>
    <div class="printChoice"><b>${t('畫面','Image')}</b><div class="switches">${choices.map(([id,zh,en])=>`<button data-treatment="${id}" aria-pressed="${id===rendering}">${t(zh,en)}</button>`).join('')}</div></div>
    <div class="printChoice"><b>${t('邊框','Frame')}</b><div class="switches">${mountNames.map((pair,j)=>`<button data-style="${j}" aria-pressed="${j===photoStyle}">${name(pair)}</button>`).join('')}</div></div>
    <div class="printChoice" id="postageChoice"><b>${t('郵票','Stamp')}</b><div class="switches">
     <button data-postage="auto" aria-pressed="true"></button>
     ${prints.map(p=>`<button data-postage="${p.no}" aria-label="${p.no} ${name(p.title)}" title="${name(p.title)}" aria-pressed="false">${stampArt(p)}</button>`).join('')}
     <button data-postage="none" aria-pressed="false">${t('無','None')}</button>
    </div></div>
    <div id="artDetail">${t('保留取景時的地圖、光影和天氣。','Your map, light and weather at the shutter.')}</div>
    <div class="meta"><input aria-label="${t('地點','Place')}" id="titlePlace" maxlength="32"><input id="greeting" maxlength="48" aria-label="${t('留言','Your message')}" placeholder="${t('寫一句給朋友的話…','A note to a friend…')}"></div>
    <div class="pair"><button data-do="retake">${t('再拍','Retake')}</button><button class="primary" data-do="download">${i('photo')}${t('儲存圖片','Save PNG')}</button>${navigator.canShare?`<button data-do="share">${i('share')}${t('分享','Share')}</button>`:''}</div>
    <p id="printStatus" role="status"></p>`;
  el('titlePlace').value=photoPlace;
  el('titlePlace').oninput=e=>{photoPlace=e.target.value;postcard()};
  el('greeting').oninput=e=>{message=e.target.value;postcard()};
  dlg.onclose=()=>{if(!dlg.open){editions=null;renderRequest++}};
  dlg.showModal();postcard();
 };
 shot();
}
async function exportPNG(share){
 const status=el('printStatus');
 try{
   if(chosenStamp()&&!sheet.naturalWidth){
     const token=exposure;
     try{await sheet.decode()}catch{
       status.textContent=t('郵票未載入，請選「無」繼續。','Stamp unavailable. Select None to continue.');return;
     }
     if(token!==exposure||!el('print').open)return;
     postcard();
   }
   const blob=await new Promise((ok,no)=>el('printCanvas').toBlob(b=>b?ok(b):no(Error('PNG unavailable'))));
   const file=new File([blob],'Pixel-Hong-Kong-'+(photoStyle+1)+'.png',{type:'image/png'});
   if(share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Pixel Hong Kong'});return}
   const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
   status.textContent=t('已匯出 PNG','PNG exported');
 }catch(err){
   if(err.name==='AbortError')return;
   status.textContent=location.protocol==='file:'?t('本機檔案受瀏覽器限制。請用本機預覽網址開啟再儲存。','Use the local HTTP preview to export this card.'):t('無法匯出。請重試。','Unable to export. Please retry.');
 }
}
function openTransit(k){
 if(tool!=='routes')open('routes');
 setMode(k);
}
function jumpTo(id){
 if(tool)closeTool();
 if(narrow())app.classList.remove('drawer');
 go(id);
}
function onButton(btn){
 if(btn.dataset.stamp)return inspectStamp(prints.find(p=>p.no===btn.dataset.stamp));
 if(btn.dataset.visit)return visitPrint(prints.find(p=>p.no===btn.dataset.visit));
 if(btn.dataset.do==='hideStamp')return el('stampInfo').close();
 if(btn.dataset.go){jumpTo(btn.dataset.go);return}
 if(btn.dataset.sky)return setSky(btn.dataset.sky,weatherChoice);
 if(btn.dataset.wx)return setSky(skyChoice,btn.dataset.wx);
 if(btn.dataset.do==='resetTime')return setSky('',weatherChoice);
 if(btn.dataset.do==='resetWeather')return setSky(skyChoice,'');
 if(btn.dataset.do==='live')return setSky('','');
 if(btn.dataset.do==='refreshWeather')return refreshWeather();
 if(btn.dataset.art)return selectPrint(btn.dataset.art);
 if(btn.dataset.treatment)return selectPrint(btn.dataset.treatment==='pier'?pierVersion:btn.dataset.treatment);
 if(btn.dataset.postage){
   postage=btn.dataset.postage;
   el('printStatus').textContent='';
   for(const b of document.querySelectorAll('[data-postage]'))b.setAttribute('aria-pressed',b===btn);
   postcard();return;
 }
 if(btn.dataset.style){
   photoStyle=+btn.dataset.style;
   for(const b of document.querySelectorAll('[data-style]'))b.setAttribute('aria-pressed',b===btn);
   postcard();return;
 }
 if(btn.dataset.stop){frame(...route.pts[+btn.dataset.stop],1.15);return}
 if(btn.dataset.note){
   const note=saved.notes[btn.dataset.note];closeTool();setMapOnly(true);frame(note.x,note.y,note.s);return;
 }
 if(btn.dataset.delete){
   const idx=+btn.dataset.delete;
   if(confirm(t('刪除這則回憶？','Delete this memory?'))){saved.notes.splice(idx,1);save();journal()}
   return;
 }
 const a=btn.dataset.do;
 if(!a)return;
 if(['browse','book','light','sounds','photo'].includes(a))return open(a);
 if(a==='routes'){if(tool===a)return closeTool();return openTransit(transport)}
 if(a==='board'){reverse=anchor.dataset.id==='star';return openTransit('ferry')}
 if(a==='exit'){if(ride)stopRide(false);else closeTool();return}
 if(a==='like'){
   const id=anchor.dataset.id;
   if(saved.likes.includes(id))saved.likes=saved.likes.filter(k=>k!==id);
   else saved.likes.unshift(id);save();updateTabs();updateAnchor();return;
 }
 if(a==='here'){bookTab='notes';open('book');return}
 if(a==='notes'||a==='stamps'){bookTab=a;journal();return}
 if(a==='log')return logVisit();
 if(a==='save')return saveNote();
 if(a==='reverse'){reverse=!reverse;setMode('ferry',true);return}
 if(a==='swap'){[start,end]=[el('to').value,el('from').value];el('from').value=start;el('to').value=end;return planTrip()}
 if(a==='plan')return planTrip();
 if(a==='lines'){lineOverlay=!lineOverlay;if(lineOverlay){route=null;frameRoute(Object.values(rail.stops).map(XY))}move();renderPanel();return}
 if(a==='display')return chooseService();
 if(a==='ride'){
   if(transport==='bus'&&el('service')){
     if(!el('service').value)return notify(t('請選一條路線','Choose a route first'));
     if(el('service').value!==service)chooseService();
   }
   return hop();
 }
 if(a==='pause')return togglePause(btn);
 if(a==='arrive')return stopRide(true);
 if(a==='snap')return take();
 if(a==='retake')return el('print').close();
 if(a==='download'||a==='share')return exportPNG(a==='share');
 if(a==='listen')return listen();
 if(a==='radio'||a==='radioOff')return setRadio(a==='radio'&&!radioOn);
 if(a==='tin'||a==='harbour'){
   const p=a==='tin'?XY(rail.stops.TIH):points('centralpier');
   frame(...p,1);
   if(radioOn){closeTool();followMusic(true)}
   return;
 }
 if(['demo','silent','tram','sea'].includes(a)&&tool==='sounds'){
   setRadio(false);
   if(a==='silent')sound.stop();else sound.play(a==='demo'?sound.scene:a,a==='demo');
   shell();musicPanel();return;
 }
 if(journeyModes.some(([k])=>k===a))return setMode(a);
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');
 if(b)onButton(b);
});
function interrupt(){
 modeDrag=true;
 if(ride)stopRide(false);
}
view.addEventListener('pointerdown',()=>{modeDrag=false},true);
function escapeTool(){
 if(ride){stopRide(false);return true}
 if(tool){closeTool();return true}
 if(!mapOnly&&app.classList.contains('drawer')){app.classList.remove('drawer');followMusic();return true}
 return false;
}
window.exploreMap={
 clean:()=>tool==='routes'||tool==='camera'||!!ride,
 move,escape:escapeTool,interrupt,padding:()=>routePadding,
 beforeJump(){if(ride)stopRide(false);if(tool&&tool!=='camera')closeTool()},
 jump(id){
   if((districts.has(id)&&id!=='R')||scopes.some(b=>b.dataset.scope===id))tab='areas';
   updateTabs();
   if(narrow()&&(entries.has(id)||districts.has(id)))app.classList.remove('drawer');
   followMusic();
 },
 translate(){
   shell();renderPanel();move();
 },
 reveal(){if(tool)closeTool();if(!narrow())app.classList.add('drawer')}
};
app.classList.toggle('drawer',!narrow());
shell();move();
const sources=el('info');
for(const section of sources.querySelectorAll('section[lang]')){
 add(section,`<p class="fine">${section.lang==='en'?'Schematic routes · December 2026 snapshot':'交通示意 · 2026 年 12 月資料快照'}<br>
 <a href="https://data.gov.hk/en-data/dataset/mtr-data-routes-fares-barrier-free-facilities" target="_blank" rel="noopener">MTR Corporation · 港鐵</a> ·
 <a href="https://data.gov.hk/en-data/dataset/hk-td-tis_23-routes-fares-geojson" target="_blank" rel="noopener">Transport Department · 運輸署</a> ·
 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors (ODbL)</a></p>`);
}
})();
