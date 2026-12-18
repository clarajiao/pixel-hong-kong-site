'use strict';
(()=>{
const icons={
 bridge:'<path d="M2 16h20M5 21V5m14 16V5M2 7c1 0 2-1 3-2q7 13 14 0l3 2M9 11v5m6-5v5"/>',
 tent:'<path d="m10 3 11 17H3L14 3M8 20l4-7 4 7"/>',
 beach:'<path d="M3 10q4-11 14-5 4 3 4 9L3 10Zm6 1q2-6 6-7 2 3 0 8m-3 0-2 8m-7 0q4-2 9 0t9 0"/>',
 shrine:'<path d="M3 10q6-1 9-6 3 5 9 6M3 10h18M5 13h14M6 13v7m12-7v7m-8 0v-4h4v4M3 20h18"/>',
 hike:'<path d="M2 19 10 5l8 14ZM13 10l3-5 6 14h-4M7 11l3 2 3-2"/>',
 hiker:'<circle cx="13" cy="4" r="2"/><path d="m4 21 5-7 2-6 5 5h4M9 14l5 2 1 5M19 10l-2 11M7 7l-2 6"/>',
 food:'<path d="M3 3v5a4 4 0 0 0 8 0V3M7 3v18M20 3c-3 1-5 6-5 10h5M20 3v18"/>',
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
 down:'<path d="m6 9 6 6 6-6"/>',
 waves:'<path d="M3 10v4m4.5-8v12M12 3v18m4.5-14v10m4.5-7v4"/>',
 note:'<path d="M9 17V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>',
 pause:'<path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
 skip:'<path fill="currentColor" d="m5 5 11 7-11 7Z"/><path d="M19 5v14"/>',
 stop:'<rect x="5" y="5" width="14" height="14" fill="currentColor" rx="2"/>',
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
let outdoorTab='trails';
const outdoorModes=[['trails','hike','行山','Hiking'],['camps','tent','露營','Camping'],['beaches','beach','沙灘','Beaches']];
function extraMode(){
 if(tool!=='routes'||ride)return '';
 if(transport==='skywalk')return 'skywalk';
 return transport==='hike'&&outdoorTab!=='trails'?outdoorTab:'';
}
const journeyModes=[['ferry','boat','渡輪','Ferry'],['mtr','map','港鐵','MTR'],['tram','tram','電車','Tram'],['bus','bus','巴士','Bus'],['skywalk','bridge','天橋','Skywalks']];
const actions=[['browse','compass','探索','Explore'],['routes','tram','交通','Transit'],['food','food','美食','Food'],['sights','pin','景點','Sights'],['hike','hike','戶外','Outdoors'],['photo','camera','取景','Photo'],['book','book','手帳','Journal']];
const params=new URLSearchParams(location.search);
// Local-only UI study. Previewing a layer must not change the visitor's saved map.
const layerVariant=['127.0.0.1','localhost','[::1]'].includes(location.hostname)&&/^[ABC]$/.test(params.get('variant')||'');
const comparing=layerVariant||(window.parent!==window&&params.has('compare'));
let layerPreview;
const guideKey='phk.guide.1';
function savedGuide(){
 if(comparing)return '';
 try{
   const stored=localStorage.getItem(guideKey);
   if(stored!==null)return stored==='food'||stored==='sights'?stored:'';
   // Older maps stored two independent flags with no selection order.
   const meals=JSON.parse(localStorage.getItem('phk.food.1')||'{}')?.enabled===true;
   const places=localStorage.getItem('phk.sights.1')==='on';
   const guide=meals===places?'':meals?'food':'sights';
   if(meals||places)try{localStorage.setItem(guideKey,guide)}catch{}
   return guide;
 }catch{return ''}
}
let selectedGuide=savedGuide();
function selectGuide(next){
 // A guide link is an entry point. Once dismissed it must not win on reload.
 if(!comparing&&(params.has('food')||params.has('sights'))){
   const url=new URL(location.href);
   for(const id of ['food','sights'])if(id!==next)url.searchParams.delete(id);
   if(url.href!==location.href)try{history.replaceState(history.state,'',url)}catch{}
 }
 if(next===selectedGuide)return;
 if(selectedGuide==='sights')sights.reset();
 selectedGuide=next;
 if(!comparing)try{localStorage.setItem(guideKey,next)}catch{}
 renderBar();mark();
}
const bar=['sign','cards'].includes(params.get('bar'))?params.get('bar'):'tools';
app.dataset.bar=bar;
const presets=[['morning','晨曦','Dawn','06:30'],['day','晴日','Day','12:00'],['gold','黃昏','Sunset','18:00'],['night','入夜','Night','21:00']];
const filters={morning:'sepia(.16) saturate(.89) hue-rotate(-12deg) brightness(1.08)',day:'none',gold:'sepia(.46) saturate(1.47) hue-rotate(-18deg) brightness(.96)',night:'saturate(1.22) hue-rotate(14deg) brightness(.69) contrast(1.1)'};
const site=el('places-nav');
let tab='picks', tool='', transport='ferry',bookTab='stamps';
let route=null, ride=null, modeDrag=false;
let start='TST',end='TIH',lineOverlay=false,service='1001-2',tramId='4007-2',busLoading=false,busError=false;
let stampTimer,radioOn=false;
let photoStyle=0, message='',photoPlace='',photoZoom;
const add=(host,html)=>host.insertAdjacentHTML('beforeend',html);
const elControls=document.querySelector('.controls');
elControls.insertAdjacentHTML('afterbegin','<div id="extras"></div>');
document.querySelector('.identity').appendChild(Object.assign(document.createElement('button'),{id:'show-places',innerHTML:i('sidebar')}));
add(app,`<div id="dock"><button id="layerToggle" aria-expanded="false" aria-controls="toolList"></button><div id="toolList" hidden></div></div>
 <div id="mapBar" role="group"></div><section id="tray" hidden></section>
 <div id="anchor" hidden></div><div id="moving" hidden></div>
 <section id="radioPanel" hidden></section><div id="ridePanel" hidden></div><div id="toaster" role="status"></div>
 <div id="finder" hidden><div id="crop"><span></span><span></span><span></span><span></span></div></div>
 <div id="snap" hidden></div>
 <dialog id="print"></dialog><dialog id="stampInfo"></dialog>`);
const dock=el('dock'),tray=el('tray'),anchor=el('anchor'),vehicle=el('moving'),net=el('network'),pen=net.getContext('2d'),toast=el('toaster');
const openPanel=()=>!!tool&&!['camera'].includes(tool);
const sound=makeHarbourAudio(),tripAudio=makeHarbourAudio();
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
const layerToggle=el('layerToggle'),toolList=el('toolList'),mapBar=el('mapBar');
function setTools(visible){
 toolList.hidden=!visible;
 layerToggle.setAttribute('aria-expanded',String(visible));
 layerToggle.innerHTML=i(visible?'close':layerVariant?'menu':'layers');
 if(visible)renderTools();
 followMusic();
}
function renderTools(){
 layerToggle.title=layerToggle.ariaLabel=t('地圖工具','Map tools');
 toolList.innerHTML=actions.map(([id,icon,zh,en])=>`<div class="toolRow">
    <button data-do="${id}" aria-pressed="${(tool==='routes'&&transport==='hike'?'hike':tool)===id}">${i(icon)}${id==='food'?t('美食清單','Food list'):t(zh,en)}</button>
   </div>`).join('');
 renderBar();
}
let barState='';
const barIdleMs=4000;
const compactBar=matchMedia('(max-width: 950px)');
let barTimer;
function deferFold(){
 clearTimeout(barTimer);
 if(compactBar.matches&&!tool&&!mapBar.classList.contains('folded')){
   barTimer=setTimeout(()=>{
     // Keep the tools in reach while tabbing through them or holding a press.
     if(!tool&&!mapBar.querySelector('button:focus-visible,button:active'))setBarOpen(false);
   },barIdleMs);
 }
}
function setBarOpen(expanded){
 if(bar!=='tools')return;
 clearTimeout(barTimer);
 const toggle=el('barToggle');
 mapBar.classList.toggle('folded',!!toggle&&!expanded);
 if(!toggle)return;
 toggle.setAttribute('aria-expanded',String(expanded));
 toggle.ariaLabel=expanded?t('收起工具列','Collapse tools'):t('展開工具列','Expand tools');
 if(expanded)deferFold();
}
function foldBar(){
 if(bar!=='tools'||!compactBar.matches||mapBar.classList.contains('folded'))return false;
 setBarOpen(false);
 return true;
}
if(bar==='tools'){
 compactBar.addEventListener('change',renderBar);
 for(const type of ['pointermove','pointerup','pointercancel','focusout']){
   mapBar.addEventListener(type,deferFold);
 }
}
function renderBar(){
 const on=selectedGuide==='food',count=food.count()+' '+t('間','spots');
 const list=t('美食清單','Food list');
 const state=[bar==='tools'?'':on,count,language.english,compactBar.matches].join('/');
 if(bar==='tools'){
   // Keep the buttons in place when toggling a guide, including keyboard focus.
   if(barState!==state){
     barState=state;
     mapBar.ariaLabel=t('地圖工具','Map tools');
     const labels={food:`${list} · ${count}`,sights:`${t('景點地圖','Sights')} · ${sightGuide.length}`};
     const toggle=compactBar.matches?`<button id="barToggle"><span>${i('layers',18)}${t('工具','Tools')}</span>${i('up',18)}</button>`:'';
     mapBar.innerHTML=actions.map(([id,icon,zh,en])=>{
       const label=id==='browse'?' aria-controls="places-nav"':labels[id]?` aria-label="${labels[id]}" aria-pressed="false"`:
         ['routes','hike','book'].includes(id)?' aria-controls="tray" aria-expanded="false"':'';
       return `<button class="barItem" data-do="${id}"${label}>${i(icon)}<span>${t(zh,en)}</span></button>`;
     }).join('')+toggle;
     setBarOpen(!mapBar.classList.contains('folded'));
   }
   const active=tool==='routes'?(transport==='hike'?'hike':'routes'):tool==='book'?'book':selectedGuide;
   for(const button of mapBar.querySelectorAll('.barItem:is([aria-pressed],[aria-expanded])')){
     const attr=button.hasAttribute('aria-pressed')?'aria-pressed':'aria-expanded';
     button.setAttribute(attr,button.dataset.do===active);
   }
   return;
 }
 if(barState===state)return;
 barState=state;
 mapBar.ariaLabel=t('地圖圖層','Map layers');
 mapBar.classList.toggle('withPins',on);
 if(bar==='cards'){
   const card=(id,label,selected)=>`<button data-do="${id}" aria-pressed="${selected}">
    <span>${label}</span>${selected?i('check'):''}</button>`;
   mapBar.innerHTML=card('hideFood',t('地圖','Map'),!on)+card('showFood',t('美食','Food'),on)+
     (on?`<button data-do="food" aria-label="${list} · ${count}"><span>${list}<small>${count}</small></span>${i('next')}</button>`:'');
 }else if(bar==='sign'){
   mapBar.innerHTML=`<button data-do="food" aria-pressed="${on}"><img src="brand/bun-tea.svg" alt="">
     <strong>${t('美食地圖','Food map')}</strong><span>${count}${i('next')}</span></button>`;
 }
}
layerToggle.onclick=()=>setTools(toolList.hidden);
document.addEventListener('pointerdown',e=>{
 if(!toolList.hidden&&!dock.contains(e.target))setTools(false);
},true);
dock.addEventListener('focusout',e=>{
 if(!toolList.hidden&&e.relatedTarget&&!dock.contains(e.relatedTarget))setTools(false);
});
function shell(){
 el('show-places').setAttribute('aria-label',t('探索地點','Explore places'));
 const playing=radioOn||!!ambience,menuTitle=t('香港聲音','Sounds of Hong Kong');
 const control=ambience&&!radioOn?['silent','muted',t('關閉環境聲','Stop ambience')]:['radio',radioOn?'stop':'play',t('沿途音樂','Music')];
 el('extras').innerHTML=`<button id="hkNow" data-do="light"></button>
  <div id="musicSwitch">
    <button id="radioToggle" data-do="${control[0]}" aria-pressed="${playing}" title="${radioOn?t('停止沿途音樂','Stop music'):control[2]}">${i(control[1],16)}${control[2]}</button>
    <button data-do="sounds" aria-label="${menuTitle}" title="${menuTitle}" aria-controls="tray" aria-expanded="${tool==='sounds'}">${i('down',16)}</button>
  </div>`;
 conditions();
 renderTools();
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
 const wasPadded=window.exploreMap.padding().some(Boolean);
 if(tool==='food')food.leave();
 if(tool==='sights')sights.leave();
 if(tool==='routes'){outdoors.reset();extras.reset();outdoorTab='trails'}
 const returnNav=tool==='camera'&&cameraNav;
 routePadding=[0,0];
 tool='';route=null;lineOverlay=false;modeDrag=false;
 if(returnNav)showNavigation();
 vehicle.hidden=true;
 toast.classList.remove('up');
 tray.hidden=true;tray.replaceChildren();app.classList.remove('editing','has-tray');
 el('finder').hidden=el('snap').hidden=true;
 app.classList.toggle('drawer',!narrow());
 // Closing the panel changes the overlay only. Don't clamp the camera again.
 if(wasPadded)el('out').disabled=zoom<=1.001;
 mark();shell();move();
 if(bar==='tools')deferFold();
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
 closeTool();
 if(k==='food'||k==='sights')selectGuide(k);
 tool=k;
 if(k==='photo'){beginPhoto();return}
 app.classList.remove('drawer');
 app.classList.add('has-tray');
 tray.scrollTop=0;
 shell();
 if(k==='routes')return; // openTransit renders the chosen mode once its data is set.
 renderPanel();mark();move();
}
function renderPanel(){
 if(tool==='routes')transitPanel();
 if(tool==='book')journal();
 if(tool==='light')weatherPanel();
 if(tool==='sounds')musicPanel();
 if(tool==='food')food.render();
 if(tool==='sights')sights.render();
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
   anchor.innerHTML=`<button data-do="${pier?'board':'here'}"><b>${i(pier?'boat':'pin')}</b><span>${escape(name(cn(row)))}<small>${pier?t('乘搭天星小輪','Ride the Star Ferry'):t('寫下回憶','Add memory')}</small></span></button>${outdoors.shortcuts(row)}${tagged('like','heart',t('收藏地點','Save place'))}`;
 }
 anchor.lastElementChild.classList.toggle('loved',saved.likes.includes(id));
 const [x,y]=screen(row.slice(3,5));
 anchor.hidden=x<0||x>w||y<100||y>h;
 const margin=anchor.offsetWidth/2+9;
 const sidePlayer=h<=480&&w>h&&app.classList.contains('onAir');
 const edge=sidePlayer?w-286:w;
 const left=clamp(x,margin,edge-margin);
 anchor.style.left=left+'px';
 // Keep place shortcuts above a bottom player while the dot stays on the map.
 const abovePlayer=!sidePlayer&&narrow()&&!radioPanel.hidden&&left+margin>radioPanel.offsetLeft;
 const lift=abovePlayer?Math.max(0,y-radioPanel.offsetTop-12):0;
 anchor.style.setProperty('--lift',lift+'px');
 anchor.style.setProperty('--pinOffset',clamp(x-left,-margin+24,margin-24)+'px');anchor.style.top=y+'px';
}
function frame(x,y,z){
 cx=X0+x;cy=Y0+y;zoom=clamp(z/unit,window.exploreMap.padding()[3]||1,maxZoom);place=selected='';draw()
}
function screen([x,y]){return [w/2+(x+X0-cx)*unit*zoom,h/2+(y+Y0-cy)*unit*zoom]}
let routePadding=[0,0];
function frameRoute(rows){
 const ax=rows.map(p=>p[0]),ay=rows.map(p=>p[1]);
 const lowX=Math.min(...ax),highX=Math.max(...ax),lowY=Math.min(...ay),highY=Math.max(...ay);
 const horizontal=narrow()&&h<=605&&w>h;
 const outside=transport==='ferry'||transport==='hike';
 if(ride?.guide){
  const panel=el('ridePanel');
  const right=horizontal||!narrow()?panel.offsetWidth+35:0;
  const below=right?0:panel.offsetHeight+40;
  const scale=Math.min(1.2,Math.max(50,w-right-82)/Math.max(1,highX-lowX),Math.max(55,h-below-82)/Math.max(1,highY-lowY));
  routePadding=[right,below,0,Math.min(1,scale/unit)];
  frame((highX+lowX+right/scale)/2,(highY+lowY+below/scale)/2,scale);
  return;
 }
 const side=ride?0:horizontal?Math.min(w*.47+20,396):narrow()?0:Math.min(424,w*.4);
 const bottom=ride?0:mapBarInset()+(side?0:(outside?h*.42:Math.min(385,h*.46))+12);
 if(outside&&!ride){
  const top=mapOnly?24:narrow()?76:108;
  const overview=route?.items?.length>8;
  const padX=overview?16:transport==='ferry'?Math.min(69,(w-side)*.18):39;
  const factor=Math.min(1.2,Math.max(50,w-side-padX*2)/Math.max(1,highX-lowX),
   Math.max(55,h-bottom-top-(overview?46:bottom?60:105))/Math.max(1,highY-lowY));
  // Full-region diagrams can need a smaller scale than the unobstructed map.
  routePadding=[side,bottom,top,Math.min(1,factor/unit)];
  frame((highX+lowX)/2+side/2/factor,(highY+lowY)/2+(bottom-top+(bottom?0:27))/2/factor,factor);
  return;
 }
 routePadding=[side,bottom];
 const factor=Math.max(unit,Math.min(1.2,(w-side-(transport==='ferry'?138:86))/Math.max(1,highX-lowX),Math.max(50,h-bottom-190)/Math.max(1,highY-lowY)));
 frame((highX+lowX)/2+side/2/factor,(highY+lowY)/2+bottom/2/factor,factor);
}
function midSailing(pts){
 const segments=pts.slice(1).map(([x,y],j)=>Math.hypot(x-pts[j][0],y-pts[j][1]));
 let left=segments.reduce((a,b)=>a+b,0)/2;
 for(const [j,d] of segments.entries()){
  if(left<=d&&d)return pts[j].map((v,n)=>v+(pts[j+1][n]-v)*left/d);
  left-=d;
 }
 return pts[0];
}
let keepBusView=false;
function loadBuses(keep){
 keepBusView=keep;
 if(busLoading)return;
 busLoading=true;busError=false;
 const script=document.createElement('script');
 script.src='buses.js';
 script.onload=()=>{busLoading=false;if(tool==='routes'&&transport==='bus')setMode('bus',keepBusView)};
 script.onerror=()=>{busLoading=false;busError=true;script.remove();if(tool==='routes')renderPanel()};
 document.head.appendChild(script);
}
const transitKey=()=>transport==='bus'?service:tramId;
function transitData(){return transport==='bus'?(typeof busData==='undefined'?null:busData):rail.tram}
function nearestService(table){
 let nearest,distance=Infinity;
 for(const [id,stop] of Object.entries(table.stops)){
  const [x,y]=XY(stop),d=(x+X0-cx)**2+(y+Y0-cy)**2;
  if(d<distance){distance=d;nearest=id}
 }
 const callsAt=key=>table.routes[key][6].some(id=>String(id)===nearest);
 return callsAt(transitKey())?transitKey():Object.keys(table.routes).find(callsAt)||transitKey();
}
function setMode(k,keep=false){
 if(k!==transport){routePadding=[0,0];extras.reset();outdoorTab='trails'}
 transport=k;lineOverlay=k==='mtr';route=null;pointPick='from';tray.scrollTop=0;
 if(extraMode()){
  routePadding=[0,0];
 }else if(k==='ferry'||k==='hike'){
  route=outdoors.route(k);
  if(k==='ferry'&&route)route.mid=midSailing(route.pts);
 }else if(k==='mtr'){
  if(!keep)frameRoute(Object.values(rail.stops).map(XY));
 }else{
  const table=transitData();
  if(!table)loadBuses(keep);
  else {
   if(keep){
    if(k==='bus')service=nearestService(table);
    else tramId=nearestService(table);
   }
   const ids=table.routes[transitKey()][6];
   route={key:k,pts:ids.map(id=>XY(table.stops[id])),color:k==='tram'?'#087657':'#d44b32',labels:ids.map(id=>table.stops[id])};
  }
 }
 renderPanel();
 if(route&&!keep)frameRoute(route.pts);
 renderTools();mark();move()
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
 let html=k==='hike'?tabs(outdoorModes,outdoorTab):tabs(journeyModes,k);
 if(extraMode())return extras.render(html);
 if(k==='ferry'||k==='hike')return outdoors.render(k,html);
 if(k==='mtr'){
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
 html+=intro(t('以站點連線示意，非實時導航。','Schematic stop connections, not live navigation.'));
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
 const outside=route?.key==='ferry'||route?.key==='hike';
 const maxX=w-(outside?routePadding[0]:0),maxY=h-(outside?routePadding[1]:0);
 const minY=outside?routePadding[2]||0:0;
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
  if(x>maxX||y>maxY)continue;
  const word=name(row),width=Math.min(maxX-6,pen.measureText(word).width+13);
  const left=clamp(x-width/2,3,maxX-width-3),important=priority.has(id);
  const top=(important||outside?[y-31,y+11]:[y-31]).find(t=>t>=minY+3&&t<maxY-21&&
    (!outside||!route.shipBox||!route.shipBox(left,t,width))&&
    !labelsUsed.some(([l,v,r])=>left<r+4&&left+width+4>l&&Math.abs(v-t)<24)&&
    (important||!dots.some(([u,v,key])=>priority.has(key)&&u>left-10&&u<left+width+10&&v>t-10&&v<t+30)));
  if(top===undefined)continue;
  labelsUsed.push([left,top,left+width]);pen.fillStyle='#102d3bec';
  pen.beginPath();pen.roundRect(left,top,width,20,6);pen.fill();pen.fillStyle='white';pen.fillText(word,left+6,top+14,width-12);
 }
}
// Opening and filtering a layer only change what is drawn at this scale.
function previewRoutes(k,items){
 if(!items.length){route=null;mapRoutes();return}
 const pts=items.flatMap(item=>item.paths.flat());
 route={key:k,items,pts};
 mapRoutes();
}
function pickLine(x,y,items){
 const scale=unit*zoom;
 const u=x/scale+cx-X0,v=y/scale+cy-Y0;
 let best=(10/scale)**2,id;
 for(const item of items)for(const path of item.paths){
  for(let j=1;j<path.length;j++){
   const [ax,ay]=path[j-1],dx=path[j][0]-ax,dy=path[j][1]-ay;
   const f=clamp(((u-ax)*dx+(v-ay)*dy)/(dx*dx+dy*dy||1),0,1);
   const d=(ax+f*dx-u)**2+(ay+f*dy-v)**2;
   if(d<best){best=d;id=item.id}
  }
 }
 if(id)outdoors.choose(transport,id);
}
function mapRoutes(){
 dots=[];
 if(!ride)vehicle.hidden=true;
 const sky=extraMode()==='skywalk';
 if(!route&&!lineOverlay&&!sky){
  if(netActive){pen.clearRect(0,0,w,h);netActive=false;net.hidden=true}
  return;
 }
 netActive=true;net.hidden=false;
 if(net.width!==Math.round(w*dpr)||net.height!==Math.round(h*dpr)){
   net.width=Math.round(w*dpr);net.height=Math.round(h*dpr);
 }
 pen.setTransform(dpr,0,0,dpr,0,0);pen.clearRect(0,0,w,h);
 if(sky)return extras.draw(pen);
 if(route?.items){
   const items=route.items;
   const stroke=items.length>15?2.4:items.length>3?3:4;
   for(let n=items.length-1;n>=0;n--){
    const item=items[n];
    for(const path of item.paths)line(path,item.color,[],stroke);
   }
   if(items.length<=8||unit*zoom>=.12){
    const labels=new Map();
    for(const item of items)for(const row of item.labels)labels.set(XY(row).join(','),row);
    plotStations([...labels]);
   }
   return;
 }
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
   if(route.paths){
     route.paths.forEach((path,j)=>line(path,route.stages&&j%2?'#ffcf56':route.color,[],4));
   }else line(route.pts,route.color,route.key==='ferry'?[9,10]:[8,5]);
   if(route.key==='ferry'&&!ride){
     let [x,y]=screen(route.mid);
     const span=w-routePadding[0];
     const size=span<480?42:63;
     const ports=route.labels.map(row=>screen(XY(row)));
     const clear=([u,v])=>ports.every(([a,b])=>Math.abs(u-a)>size*.56+8||Math.abs(v-b)>size*.32+9);
     if(!clear([x,y])){
      const alternate=route.pts.map(screen).filter(clear).sort((a,b)=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(b[0]-x,b[1]-y))[0];
      if(alternate)[x,y]=alternate;
     }
     if(!vehicle.querySelector('.ship'))vehicle.innerHTML=ferry;
     vehicle.hidden=!clear([x,y]);
     route.shipBox=vehicle.hidden?null:(l,t,b)=>l<x+size*.55&&l+b>x-size*.55&&t<y+size*.35&&t+20>y-size*.35;
     vehicle.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${size/69})`;
   }
   if(route.labels)plotStations(route.labels.map((row,j)=>[j,row]),[0,route.labels.length-1]);
 }
}
view.addEventListener('pointermove',e=>{
 if(extraMode()==='skywalk'&&!e.buttons&&e.pointerType==='mouse')extras.hit(...coords(e),false);
});
view.addEventListener('pointerleave',()=>extras.unhover());
view.addEventListener('click',e=>{
 if(ride||modeDrag||e.target.closest('button,.zoom,a'))return;
 const [x,y]=coords(e);
 if(extraMode()==='skywalk')return extras.hit(x,y,true);
 if(route?.items)return pickLine(x,y,route.items);
 if(!dots.length)return;
 const d=([u,v])=>Math.hypot(x+w/2-u,y+h/2-v);
 const hit=dots.filter(p=>d(p)<12).sort((a,b)=>d(a)-d(b))[0];
 if(!hit)return;
 if(transport==='mtr'){
  el(pointPick).value=hit[2];
  if(pointPick==='to'){planTrip();pointPick='from'}
  else{pointPick='to';notify(t('已選起點，請點選終點','Origin set. Select the destination.'))}
 }else if(route?.stages)outdoors.choose('hike',route.stages[hit[2]]||route.stages.at(-1));
 else if(route?.labels)frameRoute([XY(route.labels[hit[2]])]);
});
function move(){
 if(manualPlace){
   const [x,y]=points(manualPlace);
   if(Math.hypot(cx-X0-x,cy-Y0-y)>150)manualPlace='';
 }
 followMusic();
 app.classList.toggle('focuspin',!!selected&&!tool);
 updateAnchor();mapRoutes();guideMarks();
 if(tool==='sounds')updateTrack();
 if(tool==='book'&&bookTab==='notes'&&el('near'))el('near').textContent=titleHere();
}
const tripMuted={ferry:false,hike:false};
function tripSound(){
 if(!ride?.guide)return;
 const key=ride.r.key,forest=key==='hike',button=el('seaSound');
 if(tripMuted[key]||ride.done||ride.pause||document.hidden)tripAudio.stop();
 else if(!tripAudio.on){
  try{tripAudio.play(forest?'forest':'sailing')}catch{tripMuted[key]=true;tripAudio.stop()}
 }
 button.innerHTML=i(tripMuted[key]?'muted':'sound',18);
 button.setAttribute('aria-pressed',String(!tripMuted[key]));
 button.title=button.ariaLabel=tripMuted[key]?
  (forest?t('播放林間風聲與鳥鳴','Play woodland breeze and birds'):t('播放海浪、風聲與鳥鳴','Play waves, wind and birds')):
  t('關閉環境聲',forest?'Mute woodland sounds':'Mute sea sounds');
}
document.addEventListener('visibilitychange',tripSound);
function tripPanel(r,panel){
 const data=ride.guide=outdoors.onboard(r);
 const hike=r.key==='hike';
 const title=hike?data.title:name(r.labels[0])+(r.ids[0]===r.ids.at(-1)?t('環線',' loop'):' → '+name(r.destination));
 panel.classList.add('seaCabin');
 panel.classList.toggle('trailCabin',hike);
 panel.innerHTML=`<section class="seaHead">
  <div class="seaTitle"><div><small>${hike?i('hiker',16)+t('模擬行山','Simulated hike'):i('boat',16)+t('模擬航行','Simulated crossing')}</small>
   <strong>${escape(title)}</strong></div>
   <button id="seaSound" data-do="seaSound"></button>
   ${tagged('seaFold','down',t('收起導覽','Collapse guide'))}${tagged('exit','close',t('離開','Exit'))}</div>
  <div class="seaProgress"><span>${hike?data.duration:t('航程 ','Trip ')+data.duration}</span><span id="rider"></span></div>
  ${data.profile||''}
  <progress id="progress" value="0" max="1" aria-label="${t('模擬進度','Simulation progress')}"></progress>
  </section>
  <section id="seaBook">
    <div class="seaTabs"><button data-do="seaGuide" aria-pressed="true">${hike?data.guideLabel:t('上岸漫遊','Explore')}</button>
    <button data-do="seaSchedule" aria-pressed="false">${hike?t('山徑資料','Trail details'):t('本週船期與票價','Week & fares')}</button></div>
    <div class="seaRead"><article>${data.guide}</article><section hidden>${data.schedule}</section></div>
  </section>
  <section class="seaFoot">${i(hike?'hike':'waves',16)}<span id="seaClock"></span>
  <button data-do="pause">${t('暫停','Pause')}</button>
  <button data-do="arrive">${hike?t('走完','Finish'):t('靠岸','Dock')} ${i('arrow',15)}</button></section>`;
 panel.querySelector('[data-do="seaFold"]').setAttribute('aria-expanded','true');
 if(hike)el('trailSeek').oninput=e=>ride.seek(+e.target.value/1000);
 tripSound();
}
function tripControl(a,b){
 const panel=el('ridePanel');
 if(a==='trailJump'){
  if(b.classList.contains('trailHigh'))tripControl('seaGuide',panel.querySelector('[data-do=seaGuide]'));
  ride.seek(+b.dataset.at);return true;
 }
 if(a==='seaSound'){
  const key=ride.r.key;
  tripMuted[key]=!tripMuted[key];tripSound();return true;
 }
 if(a==='seaStop'){
  const tabs=b.parentNode;
  for(const btn of tabs.children)btn.setAttribute('aria-pressed',String(btn===b));
  tabs.parentNode.querySelectorAll(':scope > section').forEach((s,n)=>s.hidden=n!==+b.dataset.shore);
  return true;
 }
 if(a==='seaPhoto'){
  const images=[...b.parentNode.querySelectorAll('figure')];
  const next=(images.findIndex(f=>!f.hidden)+1)%images.length;
  images.forEach((f,n)=>f.hidden=n!==next);
  b.firstElementChild.textContent=(next+1)+' / '+images.length;
  return true;
 }
 if(a==='seaFold'){
  const fold=el('seaBook').hidden=!el('seaBook').hidden;
  b.innerHTML=i(fold?'up':'down');b.setAttribute('aria-expanded',String(!fold));
  b.title=b.ariaLabel=fold?t('展開導覽','Expand guide'):t('收起導覽','Collapse guide');
  ride.refit();
  return true;
 }
 if(a==='seaGuide'||a==='seaSchedule'){
  for(const item of panel.querySelectorAll('.seaTabs button'))item.setAttribute('aria-pressed',String(item===b));
  const read=panel.querySelector('.seaRead');
  read.firstElementChild.hidden=a!=='seaGuide';read.lastElementChild.hidden=a==='seaGuide';
  read.scrollTop=0;ride.refit();return true;
 }
 return false;
}
function hop(){
 if(!route?.pts.length||route.items||route.paths?.length>1)return;
 const r=route,pts=r.pts;
 const lengths=[0];
 for(let j=1;j<pts.length;j++)lengths.push(lengths.at(-1)+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));
 const total=lengths.at(-1);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hike=r.key==='hike',guided=hike||r.key==='ferry';
 const duration=hike?clamp(total*7.5,44000,86000):r.key==='ferry'?clamp(total*2.6,32000,70000):clamp(total*2.25,12000,58000);
 function pointAt(f){
   const s=f*total;
   let j=1,hi=lengths.length-1;
   while(j<hi){
     const mid=(j+hi)>>1;
     if(s>lengths[mid])j=mid+1;else hi=mid;
   }
   const ratio=(s-lengths[j-1])/Math.max(.001,lengths[j]-lengths[j-1]);
   return {j,p:pts[j-1].map((v,n)=>v+(pts[j][n]-v)*ratio)};
 }
 const camera=hike&&!reduced?makeTrailCamera(f=>pointAt(f).p,duration):null;
 r.shipBox=null;
 ride={r,frame:0,duration,start:performance.now(),pause:0,camera};
 tray.hidden=true;app.classList.remove('has-tray');app.classList.add('sailing');setMapOnly(true);
 vehicle.hidden=false;
 const icon=r.key==='hike'?'hiker':r.key==='bus'?'bus':r.key==='ferry'?'boat':'tram';
 vehicle.innerHTML=r.key==='ferry'?ferry:i(icon,29);
 const panel=el('ridePanel');panel.hidden=false;
 if(guided)tripPanel(r,panel);
 else panel.innerHTML=`<b>${i(icon)}<span id="rider"></span></b><progress id="progress" value="0" max="1"></progress><div><button data-do="pause">${t('暫停','Pause')}</button><button data-do="arrive">${t(r.key==='hike'?'走完':'到站','Arrive')}</button>${tagged('exit','close',t('離開','Exit'))}</div>`;
 routePadding=[0,0];
 if(reduced)frameRoute(pts);
 function position(f){
   const {p,j}=pointAt(hike?f:f*f*(3-2*f));
   if(!reduced){
    const focus=camera?camera(f):p;
    // Keep the scenery below 125 CSS pixels/s even on large screens.
    const scale=hike?Math.min(clamp(Math.min(w,h)*6/total,.25,1.65),.125*duration/total):
     r.key==='ferry'&&total<1600?Math.min(h/578,w/368):clamp(Math.min(w,h)*4/total,.09,.98);
    const side=guided&&(!narrow()||h<=605&&w>h);
    const dx=side?(panel.offsetWidth+20)/2:0,dy=guided&&!side?(panel.offsetHeight+20)/2:0;
    frame(focus[0]+dx/scale,focus[1]+dy/scale,scale);
   }
   const [x,y]=screen(p);vehicle.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
   return j;
 }
 ride.refit=()=>{
   if(reduced)frameRoute(pts);
   position(el('progress').value);
 };
 function renderTrip(f){
   if(hike)ride.guide.update(panel,f);
   const j=position(f);
   if(!hike){
    const next=r.indices?r.labels[r.indices.findIndex(n=>n>=j)]:r.destination||r.labels[j];
    el('rider').textContent=(r.key==='ferry'?t('下一站 · ','Next · '):t('模擬 · ','Sim · '))+name(next);
   }
   el('progress').value=f;
   if(guided){
    el('seaClock').textContent=t('模擬剩餘 ','Sim · ')+Math.ceil((1-f)*duration/1000)+t(' 秒','s');
    if(f>=1){
     ride.done=true;tripSound();
     panel.querySelector('[data-do=pause]').hidden=el('seaSound').hidden=true;
     el('seaClock').textContent=hike?t('已走完全程','Trail complete'):t('已抵達','Arrived');
     if(!hike)el('rider').textContent=name(r.destination);
     panel.querySelector('.seaHead small').textContent=hike?t('抵達終點','Finish reached'):t('已抵達','Arrived');
     panel.querySelector('[data-do=arrive]').textContent=hike?t('完成','Done'):t('上岸','Go ashore');
    }
   }else if(f>=1)stopRide(true);
 }
 function tick(now){
   if(!ride||ride.pause||ride.done)return;
   // A delayed frame (e.g. returning from a hidden tab) must not skip down the hillside.
   if(hike){
     now=Math.max(now,ride.lastTick);
     ride.start+=Math.max(0,now-ride.lastTick-64);
     ride.lastTick=now;
   }
   renderTrip(clamp((now-ride.start)/duration,0,1));
   if(ride&&!ride.done)ride.frame=requestAnimationFrame(tick);
 }
 if(hike)ride.seek=f=>{
   const now=performance.now();
   ride.lastTick=now;
   if(ride.done&&f<1){
    ride.done=false;ride.pause=now;
    const pause=panel.querySelector('[data-do=pause]');
    pause.hidden=el('seaSound').hidden=false;pause.textContent=t('繼續','Resume');
    panel.querySelector('.seaHead small').innerHTML=i('hiker',16)+t('模擬行山','Simulated hike');
    panel.querySelector('[data-do=arrive]').innerHTML=t('走完','Finish')+' '+i('arrow',15);
   }
   ride.start=(ride.pause||now)-duration*f;
   renderTrip(f);
 };
 ride.lastTick=ride.start;ride.tick=tick;ride.frame=requestAnimationFrame(tick);
}
function stopRide(arrived){
 if(!ride)return;
 const {r,done}=ride;
 if(ride.guide){
  tripAudio.stop();
  el('ridePanel').classList.remove('seaCabin','trailCabin');
  el('ridePanel').replaceChildren();
  if(done)arrived=true;
 }
 cancelAnimationFrame(ride.frame);ride=null;
 el('ridePanel').hidden=vehicle.hidden=true;app.classList.remove('sailing');closeTool();
 // Leaving mid-trail keeps the current view. Drop its oversized buffer now.
 if(!arrived&&r.key==='hike')positionAtlas();
 if(arrived){
   showNavigation();
   const printNo={bus:'05',tram:'01'}[r.key];
   if(printNo){
     saved.rides??=[];
     if(!saved.rides.includes(printNo)){saved.rides.push(printNo);save()}
   }
   if(r.key==='ferry'&&r.id==='7030'){
     earned('centralpier');earned('star');go(r.ids.at(-1)===1339?'centralpier':'star');
     notify(t('已靠岸 · 到訪紀錄已加入手帳','Arrived · Crossing added to journal'));
   }else{
     if(r.key==='ferry'&&r.id==='7031')earned('star');
     frame(...r.pts.at(-1),1.2);
     notify(t(r.key==='hike'?'走完 · ':r.key==='ferry'?'已靠岸 · ':'到站 · ','Arrived · ')+name(r.destination||r.labels.at(-1)));
   }
 }
}
function togglePause(b){
 if(ride?.done)return;
 if(!ride)return;
 if(ride.pause){
   ride.lastTick=performance.now();ride.start+=ride.lastTick-ride.pause;ride.pause=0;
   ride.frame=requestAnimationFrame(ride.tick);b.textContent=t('暫停','Pause');
 }else{
   ride.pause=ride.r.key==='hike'?ride.lastTick:performance.now();
   cancelAnimationFrame(ride.frame);b.textContent=t('繼續','Resume');
 }
 tripSound();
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
 ${intro(t('點選郵票可放大並前往取景。乘搭天星小輪、電車或巴士也可以集郵。','Open a stamp to visit its viewpoint. A Star Ferry, tram or bus ride also earns a stamp.'))}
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
// Keep the music provider's own controls and metadata in a single slot.
let ambience='';
function musicPanel(){
 const existing=tray.dataset.tool==='sounds'&&el('track');
 tray.dataset.tool='sounds';
 if(!existing){
   tray.innerHTML='<div class="tuning"></div><div id="track"></div><div class="openingPick"></div><label class="artistPick"></label><div id="soundOptions" hidden></div>';
   tray.hidden=false;
 }
 const options=el('soundOptions');
 if(!existing)options.hidden=!ambience;
 const location=t('切換地點','Change location');
 tray.querySelector('.tuning').innerHTML=`
   <label class="soundLocation">${i('pin',16)}<span></span>${i('down',14)}
     <select id="soundPlace" aria-label="${location}">
       <optgroup label="${t('精選地點','Highlights')}">${soundtrack.destinations.map(id=>`<option value="${id}">${locationName(entries.get(id))}</option>`).join('')}</optgroup>
       <optgroup label="${t('十八區','18 districts')}">${[...districts.keys()].sort().map(id=>`<option value="${id}">${locationName(districts.get(id))}</option>`).join('')}</optgroup>
       <option value="" disabled hidden>${t('香港','Hong Kong')}</option>
     </select>
   </label>
   ${tagged('nextPick','skip',t('下一首','Next song'))}
   <button data-do="ambience" aria-expanded="${!options.hidden}" aria-controls="soundOptions">${i('waves',18)} ${t('環境聲','Ambience')}</button>
   ${tagged('exit','close',t('關閉','Close'))}`;
 el('soundPlace').onchange=e=>{
   const id=e.target.value;
   const area=districts.get(id);
   manualPlace='';
   if(area){
     frame(area[3],area[4],Math.min(w/area[5],h/area[6]));
     place=id;
   }else{
     frame(...points(id),1);
     manualPlace=id;
   }
   updateTrack();
 };
 tray.querySelector('.openingPick').innerHTML=`<strong>${t('開場曲','Opening')}</strong>${openingChoices()}`;
 const title=t('四大天王','Four Heavenly Kings');
 const pick=t('按歌手點歌','Pick a song');
 tray.querySelector('.artistPick').innerHTML=`
   ${i('note',17)}<strong>${title}</strong><span>${pick}</span>${i('down',15)}
   <select id="artistSong" aria-label="${title} · ${pick} · Apple Music">
     <option value="" disabled selected hidden>${pick}</option>
     ${soundtrack.fourKings.map(({artist,en,songs})=>`<optgroup label="${t(artist,en)}">
       ${songs.map(s=>`<option value="${s.key}">${escape(s.title)}</option>`).join('')}
     </optgroup>`).join('')}
   </select>`;
 el('artistSong').onchange=e=>setRadio(true,soundtrack.tracks[e.target.value]);
 renderAmbience();
 updateTrack(true);
}
function renderAmbience(){
 const items=[['sea','wave','海浪','Waves'],['tram','tram','電車','Tram'],['demo','note','小曲','Theme']];
 el('soundOptions').innerHTML=items.map(([id,icon,zh,en])=>
   `<button data-do="${id}" aria-pressed="${ambience===id}">${i(ambience===id?'stop':icon,16)}${t(zh,en)}</button>`
 ).join('');
}
function stopAmbience(){
 ambience='';sound.stop();
}
function playAmbience(id){
 const next=ambience===id||id==='silent'?'':id;
 stopAmbience();
 if(next){
   // The theme is a different piece of music. Waves and tram sounds can mix.
   if(next==='demo'&&(radioOn||opening))setRadio(false);
   ambience=next;
   sound.play(next==='demo'?sound.scene:next,next==='demo');
 }
 shell();
 if(tool==='sounds')renderAmbience();
}
// Keep one media slot outside the replaceable map panels. Location changes
// influence the next track only when a song finishes or the user skips it.
const radioPanel=el('radioPanel');
// Local files and the dedicated clean panorama/traffic views stay offline.
const webEntry=location.protocol!=='file:'&&!['central-light','central-traffic'].includes(initial);
let opening=!layerVariant&&(webEntry||!!soundtrack.openingAudio),paused=false,activeTrack=null;
let player=null,playToken=0,playerTimer=0,ytReady;
// A browser can leave a new iframe cued without reporting a blocked event.
// Keep that state separate from a deliberate pause.
let awaitingStart=false,retriedOpening=false;
let menuTheme='',menuIndex=0,manualPlace='',playingPlace;
const queue=theme=>soundtrack.playlist(theme);
const youtubeUnavailable=new Set();
function musicPlace(){
 const row=entries.get(manualPlace||selected);
 if(row)return row;
 if(place==='arrival'||place==='central-light'||place==='central-traffic')return entries.get('centralpier');
 if(districts.has(place))return districts.get(place);
 return soundtrack.nearest(cx-X0,cy-Y0);
}
function locationTheme(row){
 if(!row)return 'coast';
 if(districts.has(row[0]))return row[0];
 return soundtrack.themeOf(row);
}
function locationName(row){
 if(!row)return t('香港','Hong Kong');
 if(districts.has(row[0]))return name(cn(row))+t('區',' District');
 return row[0]==='centralpier'?t('維港','Harbour'):name(cn(row));
}
function songCard(song){
 const content=`<span class="sleeve" aria-hidden="true"><span class="printArt print${song.stamp}"></span></span>
   <span class="songText"><strong>${escape(song.title)}</strong><span>${escape(song.artist)}</span></span>`;
 if(song.watchOnly){
   const label=t('在 YouTube 開啟官方 MV（新分頁）','Watch the official video on YouTube (new tab)');
   return `<a class="songPick watchSong" href="https://www.youtube.com/watch?v=${encodeURIComponent(song.video)}"
     target="_blank" rel="noopener" title="${label}" aria-label="${escape(song.title)} · ${escape(song.artist)} · ${label}">
     ${content}<span class="songAction">YouTube <span aria-hidden="true">↗</span></span></a>`;
 }
 return `<button class="songPick" data-do="listen">${content}
   <span class="songAction">${i('play',15)} Apple Music</span></button>`;
}
function applePlayer(song){
 const frame=document.createElement('iframe');
 frame.src='https://embed.music.apple.com/hk/album/'+encodeURIComponent(song.title)+'/'+song.album+'?i='+song.id;
 frame.allow='autoplay; encrypted-media *; fullscreen *; clipboard-write';
 frame.title='Apple Music · '+song.artist+' · '+song.title;
 frame.className='applePlayer';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 return frame;
}
function loadYouTube(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(!ytReady)ytReady=new Promise((resolve,reject)=>{
   window.onYouTubeIframeAPIReady=()=>resolve(window.YT);
   const script=document.createElement('script');
   script.async=true;script.src='https://www.youtube.com/iframe_api';
   script.onerror=reject;document.head.append(script);
 });
 return ytReady;
}
function releaseMedia(){
 playToken++;
 clearTimeout(playerTimer);
 if(player?.destroy)player.destroy();
 const audio=radioPanel.querySelector('audio');
 if(audio)audio.pause();
 player=null;activeTrack=null;paused=false;
 awaitingStart=false;retriedOpening=false;
 radioPanel.replaceChildren();radioPanel.hidden=true;
 app.classList.remove('onAir');
}
function setRadio(on,appleSong){
 const wasOpening=opening;
 opening=false;radioOn=on;
 if(on){
   if(ambience==='demo')stopAmbience();
   if(tool)closeTool();
   if(narrow())app.classList.remove('drawer');
   const song=appleSong||queue(locationTheme(musicPlace()))[0];
   if(wasOpening||!appleSong||activeTrack!==song||!radioPanel.querySelector('.applePlayer'))mountSong(song,!!appleSong);
 }else releaseMedia();
 shell();followMusic();
}
function syncPlayerBar(){
 const label=radioPanel.querySelector('.onAirPlace');if(!label)return;
 const where=opening?t('開場曲','Opening'):locationName(playingPlace);
 if(label.textContent!==where)label.textContent=where;
 const choices=radioPanel.querySelector('.openingChoices');
 if(choices)choices.ariaLabel=where;
 const official=radioPanel.querySelector('.openingMV');
 if(official){
   official.querySelector('span').textContent=t('官方 MV','Official MV');
   official.title=official.ariaLabel=t('在 YouTube 開啟官方 MV（新分頁）','Watch the official video on YouTube (new tab)');
 }
 const close=radioPanel.querySelector('[data-do=radioOff]');
 close.title=close.ariaLabel=t('關閉音樂','Close player');
 const next=radioPanel.querySelector('[data-do=skip]');
 if(next)next.title=next.ariaLabel=t('下一首','Next song');
 const source=radioPanel.querySelector('[data-do=openingSource]');
 if(source){
   const target=source.dataset.to==='apple'?'Apple Music':t('官方 MV','Official MV');
   source.querySelector('span').textContent=target;
   source.title=source.ariaLabel=t('切換至','Switch to ')+target;
 }
 const button=radioPanel.querySelector('[data-do=hold]');
 button.hidden=!player&&!radioPanel.querySelector('audio');
 const start=awaitingStart&&opening;
 button.title=button.ariaLabel=awaitingStart?t('播放','Play ')+activeTrack.title:paused?t('繼續播放','Resume'):t('暫停音樂','Pause');
 const icon=paused||awaitingStart?'play':'pause';
 button.classList.toggle('startSong',start);
 button.innerHTML=i(icon)+(start?t('播放','Play'):'');
 button.dataset.icon=icon;
}
function markPaused(value){
 if(value===paused&&!awaitingStart)return;
 awaitingStart=false;
 paused=value;
 syncPlayerBar();
}
function requestPlayback(){
 const audio=radioPanel.querySelector('audio');
 if(audio)audio.play().catch(()=>{if(audio.isConnected)markPaused(true)});
 else player?.playVideo();
}
function tryOpening(event){
 if(!event.isTrusted||!opening||!awaitingStart||retriedOpening||paused||radioPanel.hidden)return;
 if(event.target.closest('a,#open-nav,#lookup'))return;
 if(!player&&!radioPanel.querySelector('audio'))return;
 retriedOpening=true;
 requestPlayback();
}
view.addEventListener('pointerup',tryOpening);
el('places-nav').addEventListener('pointerup',e=>{
 if(e.target.closest('[data-go],[data-place],[data-scope]'))tryOpening(e);
});
view.addEventListener('keydown',e=>{
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','=','-'].includes(e.key))tryOpening(e);
});
function hold(){
 const audio=radioPanel.querySelector('audio');
 if(!player&&!audio)return;
 if(paused||awaitingStart){
   retriedOpening=true;
   requestPlayback();
 }else{
   markPaused(true);
   if(audio)audio.pause();else player.pauseVideo();
 }
}
function skipSong(automatic=false){
 if(!activeTrack||opening)return;
 const list=queue(locationTheme(musicPlace())).filter(track=>!track.watchOnly);
 const start=list.indexOf(activeTrack)+1;
 const ordered=list.slice(start).concat(list.slice(0,start));
 if(!automatic)return mountSong(ordered[0]);
 // Keep the same player and its playback permission for uninterrupted radio.
 // Apple previews need a separate tap, so offer them only on explicit choices.
 const next=[...ordered,...queue('harbour')].find(s=>s.video&&!s.watchOnly&&!youtubeUnavailable.has(s.video));
 if(!next)return false;
 if(!player?.loadVideoById){mountSong(next);return true}
 activeTrack=next;playingPlace=musicPlace();radioPanel.dataset.song=next.key;
 awaitingStart=true;
 radioPanel.querySelector('iframe').title='YouTube · '+next.artist+' · '+next.title;
 syncPlayerBar();
 player.loadVideoById(next.video);
 return true;
}
function openingChoices(){
 return `<div class="openingChoices" role="group" aria-label="${t('開場曲','Opening')}">${soundtrack.openingTracks.map(song=>
   `<button type="button" data-do="openingSong" data-key="${song.key}" aria-pressed="${opening&&activeTrack===song}"
     aria-label="${escape(song.title)} · ${escape(song.artist)}">
     ${escape(song.title)}<small>${escape(song.artist)}</small>
   </button>`).join('')}</div>`;
}
function chooseOpening(key){
 const song=soundtrack.openingTracks.find(s=>s.key===key);
 if(!song)return;
 if(tool)closeTool();
 if(!opening||activeTrack!==song){
   const url=new URL(location.href);
   if(song===soundtrack.openingTrack)url.searchParams.delete('intro');
   else url.searchParams.set('intro',song.key);
   try{history.replaceState(history.state,'',url)}catch{}
   if(ambience==='demo')stopAmbience();
   radioOn=false;opening=true;
   mountSong(song,url.searchParams.get('opening')==='apple');
   shell();
 }
 followMusic();
 radioPanel.querySelector('.openingChoices [aria-pressed=true]')?.focus({preventScroll:true});
}
function switchOpeningSource(btn){
 if(!opening||!activeTrack)return;
 const url=new URL(location.href);
 if(btn.dataset.to==='apple')url.searchParams.set('opening','apple');
 else url.searchParams.delete('opening');
 try{history.replaceState(history.state,'',url)}catch{}
 mountSong(activeTrack,btn.dataset.to==='apple');
 radioPanel.querySelector('[data-do=openingSource]:not([hidden]),[data-do=radioOff]').focus({preventScroll:true});
}
function mountSong(song,apple=false){
 releaseMedia();activeTrack=song;playingPlace=musicPlace();
 const token=playToken,valid=()=>token===playToken;
 const localAudio=opening&&song===soundtrack.openingTrack&&soundtrack.openingAudio;
 const canSwitch=opening&&!localAudio&&song.video&&!song.watchOnly;
 radioPanel.dataset.song=song.key;
 radioPanel.innerHTML=`<div class="tuning">${i(opening?'note':'pin',18)}
   <span class="onAirPlace"></span>
   ${opening&&song.watchOnly?`<a class="openingMV" href="https://www.youtube.com/watch?v=${encodeURIComponent(song.video)}"
     target="_blank" rel="noopener"><span></span><span aria-hidden="true">↗</span></a>`:''}
   ${canSwitch?`<button type="button" data-do="openingSource" data-to="${apple?'youtube':'apple'}">${i('swap',16)}<span></span></button>`:''}
   ${tagged('hold','pause',t('暫停音樂','Pause'))}
   ${opening?'':tagged('skip','skip',t('下一首','Next song'))}
   ${tagged('radioOff','close',t('關閉音樂','Close player'))}</div>
   ${opening?openingChoices():''}
   <div class="mediaSlot"></div>`;
 const slot=radioPanel.querySelector('.mediaSlot');
 radioPanel.hidden=false;app.classList.add('onAir');
 syncPlayerBar();
 // Use the official watch page for songs that prohibit embeds, including
 // when an optional recording cannot load.
 function fallback(){
   if(!valid())return;
   playToken++;clearTimeout(playerTimer);
   if(player?.destroy)player.destroy();
   player=null;markPaused(false);
   radioPanel.querySelector('[data-do=openingSource]')?.remove();
   if(activeTrack.watchOnly)slot.innerHTML=songCard(activeTrack);
   else slot.replaceChildren(applePlayer(activeTrack));
   syncPlayerBar();
 }
 if(localAudio){
   const audio=document.createElement('audio');
   audio.loop=true;
   audio.src=localAudio;
   const title=document.createElement('strong');
   title.textContent=song.title+' · '+song.artist;
   slot.append(audio,title);
   audio.onerror=fallback;
   awaitingStart=true;
   audio.onplay=()=>{if(valid())markPaused(false)};
   audio.onpause=()=>{if(valid())markPaused(true)};
   syncPlayerBar();
   audio.play().catch(e=>{if(valid()&&e.name!=='NotAllowedError')fallback()});
   return;
 }
 // The Apple widget owns its play button. Never load a second player behind it.
 // A watch-only video can still have a playable Apple Music opening.
 if(apple||(opening&&song.watchOnly)){slot.replaceChildren(applePlayer(song));return}
 if(song.watchOnly||!song.video||youtubeUnavailable.has(song.video)||location.protocol==='file:'){fallback();return}
 const frame=document.createElement('iframe');
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.title='YouTube · '+song.artist+' · '+song.title;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 slot.append(frame);
 const r=frame.getBoundingClientRect();
 if(r.width<200||r.height<200||r.top<0||r.bottom>innerHeight+1||document.hidden){fallback();return}
 const params=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',enablejsapi:'1',origin:location.origin});
 if(opening){params.set('loop','1');params.set('playlist',song.video)}
 awaitingStart=true;
 frame.src='https://www.youtube-nocookie.com/embed/'+song.video+'?'+params;
 playerTimer=setTimeout(fallback,14000);
 loadYouTube().then(YT=>{
   if(!valid())return;
   const api=new YT.Player(frame,{events:{
     onReady(){
       if(!valid())return;
       clearTimeout(playerTimer);player=api;
       const state=api.getPlayerState();
       if(state===1)markPaused(false);
       else if(awaitingStart&&state!==3)api.playVideo();
       syncPlayerBar();
     },
     onAutoplayBlocked(){
       if(!valid()||paused||player?.getPlayerState()===1)return;
       awaitingStart=true;syncPlayerBar();
     },
     onStateChange({data}){
       if(!valid())return;
       if(data===1)markPaused(false);
       if(data===2&&!awaitingStart)markPaused(true);
       if(data===0&&!paused&&!opening)skipSong(true);
     },
     onError({data}){
       if(!valid())return;
       if([100,101,150].includes(data)){
         youtubeUnavailable.add(activeTrack.video);
         if(activeTrack!==song&&!paused&&skipSong(true))return;
       }
       fallback();
     }
   }});
 }).catch(fallback);
}
function followMusic(){
 // Only change layout here. Opening a tool, moving the map, or leaving the
 // tab must never send pause/play commands or replace the current source.
 const busy=!!tool||!toolList.hidden||!!ride||(mapOnly&&app.classList.contains('campus-active'))||!!document.querySelector('dialog[open]')||
   (narrow()&&app.classList.contains('drawer')&&!mapOnly)||h<310||w<240;
 if(!activeTrack){
   if(opening&&!busy&&!document.hidden){
     const song=soundtrack.openingTracks.find(s=>s.key===params.get('intro'))||soundtrack.openingTrack;
     mountSong(song,params.get('opening')==='apple');
   }
   return;
 }
 if(radioPanel.hidden!==busy){
   radioPanel.hidden=busy;app.classList.toggle('onAir',!busy);
 }
}
document.addEventListener('visibilitychange',()=>followMusic());
// The player can appear asynchronously after the map has placed its action bubble.
new ResizeObserver(updateAnchor).observe(radioPanel);
const dialogObserver=new MutationObserver(()=>followMusic());
for(const d of document.querySelectorAll('dialog'))dialogObserver.observe(d,{attributes:true,attributeFilter:['open']});

function updateTrack(translate=false){
 const target=el('track');if(!target||tool!=='sounds')return;
 const row=musicPlace(),theme=locationTheme(row);
 const select=el('soundPlace');
 const where=locationName(row);
 const key=districts.has(row?.[0])||soundtrack.destinations.includes(row?.[0])?row[0]:'';
 if(select.value!==key||translate||tray.querySelector('.soundLocation span').textContent!==where){
   select.querySelector('[value=""]').textContent=where;
   select.value=key;
   tray.querySelector('.soundLocation span').textContent=where;
 }
 if(menuTheme!==theme){menuTheme=theme;menuIndex=0}
 const song=queue(theme)[menuIndex];
 if(target.dataset.song===song.key&&!translate)return;
 target.dataset.song=song.key;
 target.innerHTML=songCard(song);
}
function listen(){
 const target=el('track'),song=soundtrack.tracks[target?.dataset.song];
 if(!song)return;
 setRadio(true,song);
}

let exposure=0,cameraNav=false;
function beginPhoto(){
 cameraNav=!mapOnly;tool='camera';setMapOnly(true);app.classList.add('editing');draw();
 el('finder').hidden=false;el('snap').hidden=false;
 el('snap').innerHTML=`${tagged('exit','close',t('退出取景','Exit camera'))}<button data-do="snap" aria-label="${t('拍照','Take photo')}"></button><button class="taste" data-do="taste" aria-label="${t('做美食明信片','Make a food postcard')}">${i('food',16)}${t('美食','Food')}</button>`;
 notify(t('拖曳或縮放地圖，按快門取景','Pan or zoom, then tap the shutter'));
}
let rendering='original',editions,photoTitle;
const dishes=[
 {key:'roast',title:['燒味','Siu Mei'],note:['今晚斬料加餸，預埋你嗰份。','I saved you the crispiest piece.']},
 {key:'siu',title:['燒賣','Siu Mai'],note:['一盅兩件，留咗位畀你。','Tea for two. I saved you a seat.']},
 {key:'gow',title:['蝦餃','Har Gow'],note:['最後一隻蝦餃，留畀你。','The last dumpling is yours.']},
 {key:'congee',title:['生滾粥','Congee'],note:['早晨！食碗粥先慢慢行。','A bowl of congee before our morning walk.']},
 {key:'brisket',title:['牛腩麵','Brisket'],note:['下次一齊去食碗牛腩麵。','Let’s meet for noodles next time.']}
];
function makeFoodCard(){
 ++exposure;
 el('snap').querySelector('[data-do=snap]')?.removeAttribute('aria-busy');
 toast.classList.remove('up');
 photoPlace='';message='';rendering='';editions={};
 postage='auto';autoPostage='06';
 showPrint(null);
 selectPrint('roast');
}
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
 const fixed=!!pierPrints[key],dish=dishes.find(d=>d.key===key);
 const button=document.querySelector('[data-treatment="pier"]');
 const exporting=document.querySelectorAll('#print [data-do=download],#print [data-do=share]');
 const blockExport=value=>exporting.forEach(b=>b.disabled=value);
 status.textContent='';
 blockExport(false);
 if((fixed||dish)&&!editions[key]){
  blockExport(true);
  const art=new Image();
  status.textContent=t('載入插畫…','Loading artwork…');
  try{
   art.src=dish?`cards/food/${key}.webp`:pierPrints[key];await art.decode();
  }catch{
   if(request===renderRequest&&token===exposure){
    status.textContent=t('插畫未能載入，請重試或選另一張。','Couldn’t load this illustration. Retry or select another.');
    blockExport(!rendering);
   }
   return;
  }
  if(request!==renderRequest||token!==exposure||!el('print').open)return;
  editions[key]=art;
  blockExport(false);
 }
 const badge=el('artDetail');
 for(const b of document.querySelectorAll('[data-treatment]')){
   b.setAttribute('aria-pressed',fixed?b===button:b.dataset.treatment===key);
 }
 const atPier=t('中環七號碼頭','Central Pier No. 7');
 if(dish){
   el('greeting').placeholder=name(dish.note);
   badge.textContent=t('香港味道 · 主題插畫，店名可留空。','Hong Kong food illustration · Shop name optional.');
 }else if(fixed){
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

// Halve large reductions in stages so fine lettering survives the phone
// preview. The full-size canvas stays untouched for download and sharing.
function foodProof(){
 const proof=el('foodProof'),paper=el('printCanvas');
 if(!proof?.clientWidth||!paper)return;
 const width=Math.min(paper.width,Math.round(proof.clientWidth*devicePixelRatio));
 proof.width=width;proof.height=Math.round(width*2/3);
 let source=paper;
 while(source.width>width*2){
   const step=document.createElement('canvas');
   step.width=Math.round(source.width/2);step.height=Math.round(source.height/2);
   step.getContext('2d').drawImage(source,0,0,step.width,step.height);
   source=step;
 }
 const ctx=proof.getContext('2d');
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(source,0,0,proof.width,proof.height);
}
function postcard(){
 const box=el('print'),paper=el('printCanvas');
 if(!box.open||!editions?.[rendering])return;
 const number=chosenStamp(),row=el('postageChoice');
 row.hidden=photoStyle!==0;
 const autoButton=row.querySelector('[data-postage=auto]');
 autoButton.textContent=t('自動','Auto')+' '+(pierPrints[rendering]?'04':autoPostage);
 if(number&&!sheet.src)sheet.src='cards/hk-stamps.webp';
 const stamp=number&&sheet.naturalWidth?{sheet,offset:offsets[number]}:null;
 if(number&&sheet.complete&&!sheet.naturalWidth)el('printStatus').textContent=t('郵票未載入，請選「無」繼續。','Stamp unavailable. Select None to continue.');
 const dish=dishes.find(d=>d.key===rendering);
 composeCard(paper,editions[rendering],{style:photoStyle,stamp,dish,dishNo:dishes.indexOf(dish)+1,
  place:photoPlace.trim()||(dish?name(dish.title):''),message:message.trim()||(dish?name(dish.note):''),tone:'none',
  zoom:pierPrints[rendering]?'22.2861° N    114.1614° E':photoZoom,
  logo:document.querySelector('.brand img'),credit:document.querySelector('.credit img')});
 if(dish){
   el('foodProof').setAttribute('aria-label',[name(dish.title),photoPlace,message.trim()||name(dish.note)].filter(Boolean).join(' · '));
   foodProof();
 }
}

function take(){
 const click=++exposure;
 const time=performance.now();
 const shot=()=>{
  if(tool!=='camera'||click!==exposure)return;
  if((frameRequest||pending.size||detail.loading)&&performance.now()-time<9000){
    if(performance.now()-time>650)el('snap').querySelector('[data-do=snap]').setAttribute('aria-busy','true');
    setTimeout(shot,110);return;
  }
  el('snap').querySelector('[data-do=snap]').removeAttribute('aria-busy');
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
  showPrint(choices);
 };
 shot();
}
function showPrint(choices){
  const meal=!choices,dlg=el('print');
  dlg.classList.toggle('foodPrint',meal);
  const field=meal?t('店名（可選）','Shop name (optional)'):t('地點','Place');
  const back=meal?t('返回','Back'):t('再拍','Retake');
  const imageChoices=meal?
    `<div id="dishChoice" aria-label="${t('選擇美食','Choose a dish')}">${dishes.map(d=>
     `<button data-treatment="${d.key}" aria-pressed="false"><img src="cards/food/${d.key}-small.webp" alt=""><span>${name(d.title)}</span></button>`).join('')}</div>`:
    `<div class="printChoice"><b>${t('畫面','Image')}</b><div class="switches">${choices.map(([id,zh,en])=>`<button data-treatment="${id}" aria-pressed="${id===rendering}">${t(zh,en)}</button>`).join('')}</div></div>`;
  dlg.innerHTML=`<div class="tray-head"><h2>${meal?t('美食明信片','Food postcard'):t('我的明信片','My postcard')}</h2>${tagged('retake','close',back)}</div>
    <canvas id="printCanvas" width="1800" height="1200" ${meal?'hidden':''}></canvas>
    ${meal?'<canvas id="foodProof" width="600" height="400" role="img"></canvas>':''}
    ${imageChoices}
    <div class="printChoice"><b>${t('邊框','Frame')}</b><div class="switches">${mountNames.map((pair,j)=>`<button data-style="${j}" aria-pressed="${j===photoStyle}">${name(pair)}</button>`).join('')}</div></div>
    <div class="printChoice" id="postageChoice"><b>${t('郵票','Stamp')}</b><div class="switches">
     <button data-postage="auto" aria-pressed="true"></button>
     ${prints.map(p=>`<button data-postage="${p.no}" aria-label="${p.no} ${name(p.title)}" title="${name(p.title)}" aria-pressed="false">${stampArt(p)}</button>`).join('')}
     <button data-postage="none" aria-pressed="false">${t('無','None')}</button>
    </div></div>
    <div id="artDetail">${meal?'':t('保留取景時的地圖、光影和天氣。','Your map, light and weather at the shutter.')}</div>
    ${meal?`<datalist id="eateryNames">${food.titles().map(label=>`<option value="${escape(label)}"></option>`).join('')}</datalist>`:''}
    <div class="meta"><input aria-label="${field}" placeholder="${field}" id="titlePlace" maxlength="32" ${meal?'list="eateryNames"':''}><input id="greeting" maxlength="48" aria-label="${t('留言','Your message')}" placeholder="${t('寫一句給朋友的話…','A note to a friend…')}"></div>
    <div class="pair"><button data-do="retake">${back}</button><button class="primary" data-do="download">${i('photo')}${t('儲存圖片','Save PNG')}</button>${navigator.canShare?`<button data-do="share">${i('share')}${t('分享','Share')}</button>`:''}</div>
    <p id="printStatus" role="status"></p>`;
  el('titlePlace').value=photoPlace;
  el('titlePlace').oninput=e=>{photoPlace=e.target.value;postcard()};
  el('greeting').oninput=e=>{message=e.target.value;postcard()};
  const resize=meal?new ResizeObserver(foodProof):null;
  resize?.observe(el('foodProof'));
  dlg.onclose=()=>{resize?.disconnect();if(!dlg.open){editions=null;renderRequest++}};
  dlg.showModal();dlg.scrollTop=0;postcard();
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
   const subject=dishes.some(d=>d.key===rendering)?rendering+'-':'';
   const filename='Pixel-Hong-Kong-'+subject+(photoStyle+1)+'.png';
   const blob=await new Promise((ok,no)=>el('printCanvas').toBlob(b=>b?ok(b):no(Error('PNG unavailable'))));
   const file=new File([blob],filename,{type:'image/png'});
   if(share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Pixel Hong Kong'});return}
   const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
   status.textContent=t('已匯出 PNG','PNG exported');
 }catch(err){
   if(err.name==='AbortError')return;
   status.textContent=location.protocol==='file:'?t('本機檔案受瀏覽器限制。請用本機預覽網址開啟再儲存。','Use the local HTTP preview to export this card.'):t('無法匯出。請重試。','Unable to export. Please retry.');
 }
}
function openTransit(k,keep=false){
 if(k==='hike'){outdoorTab='trails';extras.reset()}
 if(tool!=='routes'){transport=k;open('routes')}
 setMode(k,keep);
}
function jumpTo(id){
 if(tool)closeTool();
 if(narrow())app.classList.remove('drawer');
 go(id);
}
function onButton(btn,keyboard){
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
 if(!toolList.hidden)setTools(false);
 if(a==='sights'){
   if(tool==='sights')return closeTool();
   sights.start();tray.querySelector('[data-do=exit]').focus({preventScroll:true});return;
 }
 if(a==='hideSights'){
   if(tool==='sights')closeTool();
   if(selectedGuide==='sights')selectGuide('');
   if(keyboard)mapBar.querySelector('[data-do=sights]')?.focus({preventScroll:true});
   return;
 }
 if(a==='tourH2'){service='8221-1';return openTransit('bus')}
 if(a==='campus')return campus.visit(btn.dataset.campus);
 if(a==='showFood'||a==='hideFood'){
   if(tool==='food')closeTool();
   const on=a==='showFood';
   if(on||selectedGuide==='food')selectGuide(on?'food':'');
   if(on&&!food.draw().length)notify(t('這一帶暫無標記，按「美食清單」查看全部店舖。','No pins in view. Open the food list for all spots.'));
   if(keyboard){
    const target=bar==='cards'?a:'food';
    mapBar.querySelector('[data-do="'+target+'"]').focus({preventScroll:true});
   }
   return;
 }
 if(a==='food'){
   if(tool==='food')return closeTool();
   food.start();tray.querySelector('[data-do=exit]').focus({preventScroll:true});return;
 }
 if(a==='browse'&&selectedGuide&&mapBar.contains(btn)){
   browse();selectGuide('');return;
 }
 if(['browse','book','light','sounds','photo'].includes(a))return open(a);
 if(a==='routes'||a==='hike'){
  const hike=a==='hike';
  if(tool==='routes'&&(transport==='hike')===hike)return closeTool();
  outdoors.reset();return openTransit(hike?'hike':transport==='hike'?'ferry':transport,true);
 }
 if(ride?.guide&&tripControl(a,btn))return;
 if(a==='pickRoute')return outdoors.choose(btn.dataset.mode,btn.dataset.route,btn.dataset.back==='true');
 if(a==='board')return outdoors.choose('ferry','7030',anchor.dataset.id==='star');
 if(tool==='routes'&&transport==='hike'&&outdoorModes.some(([id])=>id===a)){
   if(outdoorTab===a)return;
   extras.reset();outdoors.reset();outdoorTab=a;return setMode('hike',true);
 }
 if(extraMode()&&extras.handle(btn))return;
 if(tool==='routes'&&!extraMode()&&outdoors.handle(btn,transport,route))return;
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
 if(a==='taste')return makeFoodCard();
 if(a==='snap')return take();
 if(a==='retake')return el('print').close();
 if(a==='download'||a==='share')return exportPNG(a==='share');
 if(a==='listen')return listen();
 if(a==='openingSong')return chooseOpening(btn.dataset.key);
 if(a==='openingSource')return switchOpeningSource(btn);
 if(a==='radio'||a==='radioOff')return setRadio(a==='radio'&&!radioOn);
 if(a==='hold')return hold();
 if(a==='skip')return skipSong();
 if(a==='nextPick'){
   menuIndex=(menuIndex+1)%queue(menuTheme).length;
   updateTrack();return;
 }
 if(a==='ambience'){
   const options=el('soundOptions');
   options.hidden=!options.hidden;
   btn.setAttribute('aria-expanded',!options.hidden);
   if(!options.hidden)options.scrollIntoView({block:'nearest'});
   return;
 }
 if(a==='silent'||(['demo','tram','sea'].includes(a)&&tool==='sounds'))return playAmbience(a);
 if(journeyModes.some(([k])=>k===a)){outdoors.reset();return setMode(a,true)}
}
document.addEventListener('click',event=>{
 if(event.target.closest('#barToggle')){
   const expand=mapBar.classList.contains('folded');
   setBarOpen(expand);
   if(expand&&event.detail===0)mapBar.querySelector('.barItem').focus({preventScroll:true});
   return;
 }
 const b=event.target.closest('button');
 if(selectedGuide&&b?.dataset.do===selectedGuide&&mapBar.contains(b)&&b.getAttribute('aria-pressed')==='true'){
   if(tool===selectedGuide)closeTool();
   selectGuide('');
   return;
 }
 // Choosing a panel should not move the shortcuts out from under the pointer.
 if(!tool&&!mapBar.contains(event.target))foldBar();
 if(b)onButton(b,event.detail===0);
});
let nearbyTimer;
function interrupt(){
 if(!tool)foldBar();
 if(!toolList.hidden)setTools(false);
 modeDrag=true;
 if(ride)stopRide(false);
 // Pins track every frame. Reorder an idle list once the visitor stops panning,
 // without resetting a scrolled list or interrupting a search.
 clearTimeout(nearbyTimer);
 const list=tray.querySelector('#mealList,#sightList,#wayList');
 if(!list)return;
 const x=cx,y=cy;
 nearbyTimer=setTimeout(()=>{
  if(!list.isConnected||list.scrollTop||tray.scrollTop||tray.matches(':focus-within'))return;
  if(x===cx&&y===cy)return;
  renderPanel();mark();
 },250);
}
view.addEventListener('pointerdown',()=>{modeDrag=false},true);
function escapeTool(){
 if(campus.dismiss())return true;
 if(!toolList.hidden){setTools(false);layerToggle.focus();return true}
 if(!tool&&mapBar.offsetWidth&&foldBar()){
   el('barToggle').focus({preventScroll:true});return true;
 }
 if(tool==='food'&&food.back())return true;
 if(tool==='sights'&&sights.back())return true;
 if(ride){stopRide(false);return true}
 if(tool==='routes'&&(extraMode()?extras.back():outdoors.back(transport)))return true;
 if(tool){closeTool();return true}
 if(!mapOnly&&app.classList.contains('drawer')){app.classList.remove('drawer');followMusic();return true}
 return false;
}
function guideMarks(){
 layerPreview?.refresh();
 const meals=food.draw(),land=sights.draw();
 const campusPins=campus.draw();
 return selectedGuide==='food'?meals:campusPins.length?campusPins:land;
}
window.exploreMap={
 clean:()=>tool==='routes'||tool==='camera'||food.picking()||!!ride,
 followingTrail:()=>!!ride?.camera,
 pickNearby(id){
   if(!food.picking())return false;
   frame(...points(id),Math.max(.65,Math.min(w,h)/650));
   return true;
 },
 guideMarks,
 searchSights:q=>food.picking()?[]:[...campus.lookup(q),...sights.lookup(q),...extras.lookup(q)],
 openSight:id=>id.startsWith('out:')?goOutdoor(id):id.startsWith('cu:')?campus.visit(id.slice(3)):sights.start(id),
 refit(){
   if(tool==='sights')return sights.refit();
   if(extraMode())return extras.refit();
   if(ride?.guide){ride.refit();return true}
   if(!ride&&route&&!route.items&&(route.key==='ferry'||route.key==='hike')){frameRoute(route.pts);return true}
   return false;
 },
 move,escape:escapeTool,interrupt,padding:()=>tool==='food'?food.padding():tool==='sights'?sights.padding():extraMode()?extras.padding():routePadding,
 beforeJump(){manualPlace='';if(ride)stopRide(false);if(tool&&tool!=='camera')closeTool()},
 jump(id){
   if((districts.has(id)&&id!=='R')||scopes.some(b=>b.dataset.scope===id))tab='areas';
   updateTabs();
   if(narrow()&&(entries.has(id)||districts.has(id)))app.classList.remove('drawer');
   followMusic();
 },
 translate(){
   shell();renderPanel();syncPlayerBar();move();
   const watch=radioPanel.querySelector('.watchSong');
   if(watch)watch.outerHTML=songCard(activeTrack);
 },
 reveal(){if(tool)closeTool();if(!narrow())app.classList.add('drawer')}
};
const outdoors=makeOutdoors({t,name,i,escape,tagged,panel,tray,ferry,open:openTransit,fit:frameRoute,preview:previewRoutes,
 remember(){
  const padding=routePadding,restore=rememberMapView();
  return ()=>{routePadding=padding;restore()};
 }});
const guideHidden=()=>!!ride||tool==='routes'||tool==='book'||tool==='camera';
const food=makeFoodMap({t,i,escape,tagged,tray,screen,frame,narrow,notify,
 active:()=>tool==='food',hidden:()=>selectedGuide!=='food'||guideHidden(),
 open:()=>open('food'),changed:renderTools});
function goOutdoor(id){
 const [,section,place]=id.split(':');
 outdoors.reset();extras.reset();
 if(tool!=='routes'){transport='hike';open('routes')}
 transport='hike';outdoorTab=section;setMode('hike',true);
 if(place)extras.visit(place);
}
const extras=makeMapExtras({t,i,escape,tagged,tray,screen,frame,narrow,panel,mode:extraMode,refresh:renderPanel,redraw:mapRoutes});
const sights=makeSightMap({t,i,escape,tagged,tray,screen,frame,narrow,extras,
 active:()=>tool==='sights',hidden:()=>selectedGuide!=='sights'||guideHidden(),
 open:()=>open('sights')});
const campus=makeCampus({t,i,escape,screen,frame,
 enabled:()=>!selectedGuide&&!tool&&!ride&&!layerVariant,
 enter(){
   if(ride)stopRide(false);
   if(tool)closeTool();
   selectGuide('');app.classList.remove('drawer');
   setMapOnly(true);view.focus({preventScroll:true});
 }});
if(layerVariant){
 icons.menu='<path d="M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z"/>';
 app.dataset.bar='prototype';
 const sheet=document.createElement('link');
 sheet.rel='stylesheet';sheet.href='layers-prototype.css';document.head.append(sheet);
 import('./layers-prototype.js').then(({mount})=>{
   layerPreview=mount({guide:()=>selectedGuide,selectGuide,t,i,frame,screen,params,railNames,hidden:()=>!!ride||!!tool||food.picking()});
   layerPreview.refresh();
 });
}
layerToggle.innerHTML=i(layerVariant?'menu':'layers');
app.classList.toggle('drawer',!narrow());
shell();mark();move();
if(!location.hash){
 if(params.has('campus'))campus.visit(params.get('campus'));
 else if(params.get('transit')==='skywalk')openTransit('skywalk',true);
 else if(['camps','beaches'].includes(params.get('outdoor')))goOutdoor('out:'+params.get('outdoor'));
 else if(['temples','museums','galleries','reuse'].includes(params.get('sights')))sights.collection({temples:'temple',museums:'museum',galleries:'gallery',reuse:'reuse'}[params.get('sights')]);
 else if(params.has('hike'))outdoors.choose('hike',params.get('hike'));
 else if(params.has('ferry'))outdoors.choose('ferry',params.get('ferry'))||outdoors.choose('ferry','all');
 else if(params.get('sights')==='1')sights.start();
 else if(params.get('sights')==='south')sights.trip();
 else if(sightGuide.some(s=>s[0]===params.get('sights')))sights.start(params.get('sights'));
 else if(params.get('food')==='1')food.start();
 else if(foodGuide.some(s=>s.id===params.get('food')))food.start(params.get('food'));
}
const sources=el('info');
for(const section of sources.querySelectorAll('section[lang]')){
 const en=section.lang==='en';
 add(section,`<p class="fine">${en?'Campus walks · Districts and shared buildings have approximate outlines.':'校園漫遊 · 分區及相連樓宇的界線僅供示意。'}<br>
 <a href="https://www.maps.hku.hk/" target="_blank" rel="noopener">${en?'HKU':'港大'}</a> ·
 <a href="https://hkust.edu.hk/zh-hant/campus-highlights" target="_blank" rel="noopener">${en?'HKUST':'科大'}</a> ·
 <a href="https://www.hkbu.edu.hk/zh_hk/quick-links/campus-map.html" target="_blank" rel="noopener">${en?'HKBU':'浸大'}</a> ·
 <a href="https://www.polyu.edu.hk/cdo/docdrive/Useful%20Information/CampusMap.pdf" target="_blank" rel="noopener">${en?'PolyU':'理大'}</a> ·
 <a href="https://www.cuhk.edu.hk/chinese/campus/cuhk-campus-map.html" target="_blank" rel="noopener">${en?'CUHK map':'中大校園地圖'}</a> ·
 <a href="https://www.gs.cuhk.edu.hk/academics/teaching-timetable/building-abbreviation" target="_blank" rel="noopener">${en?'Building codes':'樓宇代號'}</a> ·
 <a href="https://www.conferencecentre.cuhk.edu.hk/tc/planner-resources/guide-for-foreign-visitors/explore-cuhk/landmarks/" target="_blank" rel="noopener">${en?'Campus landmarks':'校園地標'}</a></p>`);
 add(section,`<p class="fine">${section.lang==='en'?'Schematic routes · December 2026 snapshot':'交通示意 · 2026 年 12 月資料快照'}<br>
 <a href="https://data.gov.hk/en-data/dataset/mtr-data-routes-fares-barrier-free-facilities" target="_blank" rel="noopener">MTR Corporation · 港鐵</a> ·
 <a href="https://data.gov.hk/en-data/dataset/hk-td-tis_23-routes-fares-geojson" target="_blank" rel="noopener">Transport Department · 運輸署</a> ·
 <a href="https://data.gov.hk/en-data/dataset/hk-afcd-afcdlist-hikingtrailscp" target="_blank" rel="noopener">AFCD · 漁護署</a> ·
 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors (ODbL)</a></p>`);
}
})();
