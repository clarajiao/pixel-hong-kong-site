'use strict';

function sightPhotoLicence(licence,t){
 const version=licence.replace(/\/$/,'').split('/').pop();
 return licence.endsWith('#Licensing')?t('公有領域','Public domain'):
   (licence.includes('/zero/')?'CC0':licence.includes('/by-sa/')?'CC BY-SA':'CC BY')+' '+version;
}

function makeSightMap({t,i,escape,tagged,tray,screen,frame,narrow,extras,active,hidden,open}){
 const types={
  temple:['廟宇','Temples','#a54931','M3 10q6-1 9-6 3 5 9 6M3 10h18M5 13h14M6 13v7m12-7v7m-8 0v-4h4v4M3 20h18'],
  campus:['大學校園','Campuses','#257b76','M2 8l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6M22 8v8'],
  city:['城市地標','City icons','#40588e','M3 21h18M5 21V9h6v12m0-13V3h8v18M8 12v1m0 3v1m7-10h1m-1 4h1m-1 4h1'],
  heritage:['古蹟宗祠','Heritage','#974539','M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M3 21h18'],
  photo:['街拍熱點','Street photos','#a34c73','M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
  ride:['遊樂交通','Rides','#126086','M5 16V6q0-3 7-3t7 3v10q0 2-2 2H7q-2 0-2-2M5 11h14M5 7h14M8 14h1m6 0h1M8 18l-2 3m10-3 2 3'],
  art:['文化展館','Arts & museums','#694c92','M3 3h18v18H3zM3 17l6-6 5 5 3-3 4 4M15 8h1'],
  view:['海濱離島','Coasts & islands','#106779','M12 15V3l7 10h-7M9 7l-5 7h5zM3 17h17l-3 3H6z'],
  green:['山海公園','Nature & parks','#397546','M2 19 10 5l8 14ZM13 10l3-5 6 14h-4M7 11l3 2 3-2']
 };
 const collections={
  museum:['博物館','Museums','M2 9l10-6 10 6H2zM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18'],
  gallery:['美術館','Galleries',types.art[3]],
  reuse:['活化建築','Revitalised','M3 21h18M5 20V7l7-4 7 4v13M9 20v-5a3 3 0 0 1 6 0v5M11 8h2'],
  temple:[...types.temple.slice(0,2),types.temple[3]]
 };
 const collectionKeywords={
  museum:'博物院 museum',
  gallery:'藝術館 art gallery',
  reuse:'歷史建築 歷史改造建築 舊建築活化 adaptive reuse historic buildings'
 };
 const regions=[['','全港','All'],['island','港島','HK Island'],['kowloon','九龍','Kowloon'],['nt','新界','New Territories'],['isles','離島','Islands']];
 const inRegion={
  kowloon:'h2 stars mplus star clock palace west icc space hkmoa k11 temple ladies mongkok wts nanlian chilin garden kai-tak hkbu polyu',
  nt:'cuhk hkust heritage chekung tenthousand railway wetland saikung eastdam sam-tung-uk',
  isles:'buddha disney ngong polin taio cheungchau lamma peng'
 };
 const project=([lat,lng])=>guideCoordinates.project({lat,lng});
 const guide=sightGuide.map(([id,type,anchor,zh,en,area,areaEn,note,noteEn,keywords])=>{
  const point=Array.isArray(anchor)?project(anchor):entries.get(anchor).slice(3,5);
  const culture=sightCulture[id];
  const region=culture?.region||Object.keys(inRegion).find(k=>inRegion[k].split(' ').includes(id))||'island';
  const shots=sightShots[id].map(([z,e,tip,tipEn,ll])=>({z,e,tip,tipEn,point:ll&&project(ll)}));
  const terms=[zh,en,area,areaEn,keywords,...types[type].slice(0,2),...shots.flatMap(o=>[o.z,o.e])].map(guideSearchKey);
  if(culture){
   for(const key of culture.themes)terms.push(...collections[key].slice(0,2).map(guideSearchKey),guideSearchKey(collectionKeywords[key]));
   terms.push(guideSearchKey(culture.aliases||''));
  }
  return {id,type,anchor,point,region,culture,terms,zh,en,area,areaEn,note,noteEn,shots};
 });
 const byId=new Map(guide.map(s=>[s.id,s]));
 const catalog=guide.slice();
 const templeList=mapSites.temples.map(record=>{
  const {id,d,zh,en,point,god,address=[],sight}=record;
  const [,area,areaEn]=districts.get(d);
  const region='ABCD'.includes(d)?'island':'EFGHJ'.includes(d)?'kowloon':d==='T'?'isles':'nt';
  const terms=[zh,en,area+'區',areaEn,god||'',record.alias||'',...address,'廟宇','寺廟','Temple'].map(guideSearchKey);
  if(sight){
   const existing=byId.get(sight);
   existing.record=record;existing.terms.push(...terms);return existing;
  }
  const s={id,point,zh,en,area:area+'區',areaEn,type:'temple',region,terms,record};
  catalog.push(s);byId.set(id,s);return s;
 });
 const stops=southCoast.map(([id])=>byId.get(id));
 const tourTitle=()=>t('先海後山','Sea to hills');
 const tourName=()=>t('港島南一日遊','South Island day trip');
 const tourKeys=['先海後山','一日遊','港島南一日遊','淺水灣赤柱','South Island day trip','Sea to hills'].map(guideSearchKey);
 const trail=outdoorsData.trails.find(r=>r.id==='ws_1');
 const lookout=byId.get('twins');
 // Keep just the initial ascent to the lookout. The full trail continues over both peaks.
 const climb=trail.paths[0].slice(0,trail.paths[0].findIndex(p=>p[1]<lookout.point[1])).concat([lookout.point]);
 const entry={point:climb[0],z:'衞奕信徑入口',e:'Wilson Trail entrance'};
 const coastLine=[stops[0].point,stops[1].point,...southRoad,stops[2].point,[2512,9456],[2464,9457],[2444,9496],stops[3].point,[2444,9496],stops[4].point];
 const routeBounds=[...stops,...southRoad.map(point=>({point}))];
 const name=s=>t(s.zh,s.en),area=s=>t(s.area,s.areaEn);
 const symbol=s=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none"><path d="${types[s.type][3]}"/></svg>`;
 const layer=document.createElement('div');
 const bar=el('mapBar'),zoomTools=document.querySelector('.zoom'),player=el('radioPanel');
 layer.id='sightPins';markers.after(layer);
 let current=null,query='',category='',region='',listTop=0,results=guide,groups=[],signature='';
 let touring=false,spot=null,tripTop=0;
 const camera=guideCamera({frame,narrow,active,tray,wideFit:true,project:s=>s.point});
 function cameraFit(){
  if(spot)return camera.fit([spot],2.5);
  if(current===lookout)return camera.fit([entry,lookout],1.6,0,44);
  if(current)return current.point&&camera.focus(current);
  if(touring)return camera.fit(routeBounds,1.6,0,narrow()?8:28);
  camera.fit(results);
 }
 function reset(){
  touring=false;current=spot=null;clearFilters();
 }
 function saveScroll(){
  if(!active()||current)return;
  if(touring)tripTop=el('southTrip').scrollTop;
  else listTop=el('sightList').scrollTop;
 }
 function leave(){
  saveScroll();
  camera.reset();
  current=spot=null;signature='';
  if(!results.length)clearFilters();
 }
 function clearFilters(){
  query=category=region=signature='';listTop=0;results=guide;
 }
 function collection(key){
  reset();category=key;start();
 }
 function trip(){
  saveScroll();
  if(!current&&!touring)camera.remember();
  if(!touring)tripTop=0;
  touring=true;current=spot=null;signature='';
  if(active())render();else open();
  cameraFit();
 }
 function start(id){
  if(id==='south')return trip();
  saveScroll();
  if(byId.has(id)&&!current&&!touring)camera.remember();
  spot=null;
  current=byId.get(id)||null;
  if(current&&!stops.includes(current))touring=false;
  if(current&&!touring&&!results.includes(current)){
   clearFilters();
   if(current.record){category='temple';results=templeList}
  }
  if(active())render();else open();
  if(current)cameraFit();
 }
 function back(){
  if(spot){locate(null);return true}
  if(!current&&!touring)return false;
  if(current&&touring){current=null;render();cameraFit();return true}
  touring=false;current=null;camera.back();render();mark();return true;
 }
 function drawPath(points,cls){
  const line=points.map(p=>screen(p).join(',')).join(' ');
  return `<polyline points="${line}" class="${cls} outline"/><polyline points="${line}" class="${cls}"/>`;
 }
 function backLabel(){
  return spot?t('返回景點','Back to sight'):current&&touring?t('返回行程','Back to itinerary'):t('返回清單','Back to list');
 }
 function locate(position){
  spot=position;
  const back=tray.querySelector('[data-do=sightBack]');
  if(back)back.ariaLabel=back.title=backLabel();
  for(const b of tray.querySelectorAll('[data-position]')){
   const target=b.dataset.position==='entry'?entry:current.shots[+b.dataset.position];
   b.setAttribute('aria-pressed',String(spot===target));
  }
  cameraFit();
 }
 function draw(){
  const outside=extras.pins();
  layer.hidden=!outside&&hidden();
  if(layer.hidden){signature='';return []}
  const onTour=touring&&!outside;
  const drawerOpen=app.classList.contains('drawer')&&!mapOnly;
  const key=[outside?.version,w,h,cx,cy,zoom,current?.id,onTour,spot?.z,active(),language.english,drawerOpen,bar.classList.contains('folded'),player.hidden].join('/');
  if(key===signature)return groups;
  signature=key;
  groups=[];
  const visible=outside?outside.items:onTour?stops:results;
  const chosen=outside?outside.chosen:current;
  const places=chosen?[chosen,...visible.filter(s=>s!==chosen)]:visible;
  if(spot&&spot!==entry)places.unshift(spot);
  if(current===lookout)places[spot===entry?'unshift':'push'](entry);
  for(const s of places){
   if(!s.point)continue;
   const [x,y]=screen(s.point);
   if(x< -20||x>w+20||y<0||y>h+45)continue;
   const group=!onTour&&!spot&&s!==entry&&groups.find(g=>g.items[0]!==chosen&&Math.abs(x-g.baseX)<48&&Math.abs(y-g.baseY)<46);
   if(group)group.items.push(s);
   else groups.push({x,y,baseX:x,baseY:y,items:[s]});
  }
  // Separate nearby sights and connect displaced pins to their true coordinates.
  const taken=[];
  const [right,bottom]=onTour&&!current?camera.padding():[0,0];
  // A visible pin is the way back into a filtered guide after closing the list.
  const controls=[];
  if(!active()&&!outside){
   const nodes=[bar,zoomTools,player];
   if(!mapOnly)nodes.push(document.querySelector('#top-nav .identity'),el('extras'),el('hkNow'));
   if(drawerOpen)nodes.push(el('places-nav'));
   for(const node of nodes){
    const rect=node?.getBoundingClientRect();
    if(rect?.width)controls.push(rect);
   }
  }
  for(const g of groups){
   let best=Infinity;
   for(let ring=0;ring<=5;ring++){
    for(let a=-ring;a<=ring;a++)for(let b=-ring;b<=ring;b++){
     if(Math.max(Math.abs(a),Math.abs(b))!==ring)continue;
     const x=g.baseX+a*45,y=g.baseY+b*45,d=a*a+b*b;
     if(d>=best||ring&&(x<22||x>w-right-22||y<(right||bottom?115:49)||y>h-bottom-9))continue;
     if(controls.some(r=>x>r.left-24&&x<r.right+24&&y>r.top-4&&y<r.bottom+47))continue;
     if(taken.some(p=>Math.abs(p.x-x)<43&&Math.abs(p.y-y)<43))continue;
     best=d;g.x=x;g.y=y;
    }
    if(best<(ring+1)**2)break;
   }
   taken.push(g);
  }
  if((active()||outside)&&!chosen&&!onTour)revealCoveredPin(groups,tray);
  layer.replaceChildren();
  if((onTour&&!current)||current===lookout){
   layer.innerHTML=`<svg class="sightPath" aria-hidden="true">${!current?drawPath(coastLine,'coast'):''}${drawPath(climb,'ascent')}</svg>`;
  }
  layer.append(...groups.map((g,k)=>{
   const el=document.createElement('button'),s=g.items[0],n=g.items.length;
   const local=s===entry||s===spot,seq=onTour?stops.indexOf(s)+1:0;
   const selected=spot?spot===s:chosen===s;
   el.className='sightPin'+(selected?' chosen':'')+(seq?' dayPin':'');
   el.dataset.sightPin=k;
   if(seq)el.dataset.seq=seq;
   el.ariaLabel=local?t(s.z,s.e):(seq?seq+' · ':'')+g.items.map(name).join('、');
   if(n>1)el.title=g.items.slice(0,4).map(name).join('、')+(n>4?'…':'');
   else el.dataset.label=el.ariaLabel;
   const colour=local?'#983d63':seq||n>1?'#114e57':outside?outside.color:types[s.type][2];
   el.style.cssText=`left:${g.x}px;top:${g.y}px;--inkpin:${colour}`;
   const face=local?i(s===entry?'hiker':'camera',19):seq|| (n===1?(outside?i(outside.icon,20):symbol(s)):i('pin',17)+'<b>'+n+'</b>');
   el.innerHTML=`<span class="sightFace">${face}</span>`;
   return el;
  }));
  drawGuideLeaders(layer,groups);
  return groups;
 }
 // Recheck space once controls finish moving, without moving the map.
 function reposition(){
  if(!layer.hidden&&!active()&&!extras.pins()){signature='';mark()}
 }
 zoomTools.addEventListener('transitionend',e=>{if(e.propertyName==='bottom')reposition()});
 bar.addEventListener('transitionend',e=>{if(e.target===bar&&e.propertyName==='width')reposition()});
 new ResizeObserver(reposition).observe(player);
 layer.onclick=e=>{
  const button=e.target.closest('[data-sight-pin]');
  if(!button)return;
  const {items}=groups[+button.dataset.sightPin];
  if(extras.pins())return extras.tap(items);
  if(items[0]===spot)return locate(null);
  if(items[0]===entry)return locate(entry);
  if(items.length===1)return start(items[0].id);
  if(!active())open();
  current=spot=null;listTop=0;render();
  camera.fit(items,6,unit*zoom*1.6);
 };
 function invitation(){
  return `<button class="southInvite" data-south>
   <img src="brand/sights.svg" alt=""><span><strong>${tourTitle()} · ${tourName()}</strong>
   <small>${t('淺水灣 → 赤柱 → 孖崗山觀景台','Repulse Bay → Stanley → The Twins Lookout')}</small></span>${i('next',17)}</button>`;
 }
 function dayTrip(){
  const rows=stops.map((s,index)=>{
   const [,time,timeEn,connection,connectionEn]=southCoast[index];
   const angles=s.shots.map(o=>escape(t(o.z,o.e))).join(' · ');
   return `<li><button data-sight="${s.id}"><span class="tourNo">${index+1}</span>
    <span><strong>${escape(name(s))}</strong><small>${t(time,timeEn)}</small>
    <small class="shotPreview">${i('camera',14)} ${angles}</small></span>${i('next',16)}</button>
    <p>${t(connection,connectionEn)}</p></li>`;
  }).join('');
  return `<article id="southTrip" class="sightDetail">
   <div class="southIntro"><div><small>${tourName()} · ${t('6 站','6 stops')}</small>
    <h3>${tourTitle()}</h3><span>${i('camera',15)}${t('12 個拍照角度','12 photo angles')}</span></div><img src="brand/sights.svg" alt=""></div>
   <p class="tripKey">${t('路線示意','Overview')}<span>${t('市區及海旁','Road & coast')}</span><span>${t('上山步道','Trail')}</span></p>
   <ol class="southStops">${rows}</ol>
   <div class="tripReturn"><strong>${i('bus',17)}${t('回程','Return')}</strong>
    <p>${t('沿原路下山，從「衛奕信徑」乘 260 往中環，海富中心下車轉金鐘站東鐵綫。留意往落馬洲的班次及口岸通關時間。','Retrace the steps. Take 260 towards Central, get off at Admiralty Centre and follow signs to East Rail. Check Lok Ma Chau trains and border hours.')}</p>
    <a class="sightLink" href="https://www.hkemobility.gov.hk/" target="_blank" rel="noopener">${t('香港出行易 · 查班次','HKeMobility · Check services')} ↗</a></div>
   </article>`;
 }
 function locator(key,o){
  return `<button class="shotLocate" data-position="${key}" aria-pressed="${spot===o}" aria-label="${t('定位','Locate')} · ${escape(t(o.z,o.e))}">${i('pin',15)}${key==='entry'?t('山徑入口','Trailhead'):t('機位示意','Show spot')}</button>`;
 }
 function shooting(s){
  const rows=s.shots.map((o,j)=>`<li>
   <div><strong>${escape(t(o.z,o.e))}</strong>${o.point?locator(j,o):''}</div>
   <p>${escape(t(o.tip,o.tipEn))}</p></li>`).join('');
  return `<section class="shooting" id="sightAngles" tabindex="-1"><h4>${i('camera',18)}${t('拍照機位','Where to shoot')}${s===lookout?locator('entry',entry):''}</h4><ol>${rows}</ol></section>`;
 }
 function tripNav(s){
  const n=stops.indexOf(s);
  if(n<0)return '';
  if(!touring)return invitation();
  const prev=stops[n-1],next=stops[n+1];
  return `<div class="tripNav">
   ${prev?`<button data-sight="${prev.id}" aria-label="${t('上一站','Previous')} · ${escape(name(prev))}">${i('left',17)}</button>`:''}
   <button data-south>${t('全程','Itinerary')} · ${n+1}/${stops.length}</button>
   ${next?`<button data-sight="${next.id}">${t('下一站','Next')}<span>${escape(name(next))}</span>${i('next',17)}</button>`:`<button data-south data-return>${t('回程交通','Return trip')}${i('bus',17)}</button>`}</div>`;
 }
 function row(s){
  if(s.type==='temple'){
   const {god,gov}=s.record;
   const info=god&&!language.english?god:gov?t(...gov):s.en!==s.zh?t(s.en,s.zh):'';
   return `<button data-sight="${s.id}"><span class="sightBadge" style="--inkpin:${s.point?'#a54931':'#637676'}">${s.point?symbol(s):i('book')}</span>
    <span><strong>${escape(name(s))}</strong><small>${escape([area(s),!s.point?t('名錄','Entry')+' #'+s.record.reg:'',info].filter(Boolean).join(' · '))}</small></span>${i('next',17)}</button>`;
  }
  const thumb=collections[category]&&s.culture;
  return `<button data-sight="${s.id}">${thumb?`<img class="cultureThumb" src="cards/sights/${s.id}.webp" alt="" loading="lazy">`:`<span class="sightBadge" style="--inkpin:${types[s.type][2]}">${symbol(s)}</span>`}
   <span><strong>${escape(name(s))}</strong><small>${escape(area(s))} · ${i('camera',13)} ${escape(t(s.shots[0].z,s.shots[0].e))}</small></span>${i('next',17)}</button>`;
 }
 function filter(){
  const key=guideSearchKey(query);
  const day=tourKeys.includes(key);
  const pool=category==='temple'?templeList:key?catalog:guide;
  const matchesType=s=>!category||category==='temple'||category===s.type||
   s.culture?.themes.includes(category)||
   (category==='art'&&s.culture?.themes.some(k=>k==='museum'||k==='gallery'));
  results=pool.filter(s=>matchesType(s)&&(!region||region===s.region)&&(!key||s.terms.some(term=>term.includes(key))||(day&&stops.includes(s))));
  signature='';
  camera.nearby(results);
  const pinned=results.filter(s=>s.point).length;
  el('sightCount').textContent=category==='temple'?pinned+t(' 個標記',' pins'):results.length+t(' 處',' sights');
  el('sightCount').parentElement.disabled=!pinned;
  const note=el('templeCount');
  note.hidden=category!=='temple';
  note.innerHTML=`<span>${t('地圖標記','Mapped')} · ${pinned}</span><button data-directory>${t('未定位名錄','Directory only')} · ${results.length-pinned} ${i('down',14)}</button>`;
  if(pinned===results.length)note.hidden=true;
  el('sightReset').hidden=!(query||category||region);
  const showTrip=(!key||day||results.some(s=>stops.includes(s)))&&(!region||region==='island')&&!category;
  const rows=results.map(row);
  if(pinned<results.length)rows.splice(pinned,0,`<h4 id="directoryStart" tabindex="-1">${t("僅名錄 · 暫無定位","Directory only · No pin")}</h4>`);
  if(showTrip)rows.splice(key?0:3,0,invitation());
  el('sightList').innerHTML=rows.join('')||`<button class="resetSights" data-clear-sights>${t('沒有符合的景點 · 清除篩選','No matches · Clear filters')}</button>`;
 }
 function browse(){
  const opts=Object.entries({...collections,...types}).map(([id,labels])=>`<option value="${id}">${t(...labels)}</option>`).join('');
  return `<div class="sightForm"><input type="search" id="sightFilter" autocomplete="off" aria-label="${t('搜尋景點','Search sights')}" placeholder="${t('景點、地區或機位','Sights or photo spots')}">
   <select id="sightType" aria-label="${t('景點類別','Category')}"><option value="">${t('全部類別','All types')}</option>${opts}</select></div>
   <div class="sightCollections" role="group" aria-label="${t('主題篩選','Collections')}">${Object.entries(collections).map(([key,[zh,en,path]])=>
    `<button data-collection="${key}" ${key==='temple'?'data-temple':''} aria-pressed="${category===key}">
     <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>${t(zh,en)}</button>`).join('')}</div>
   <div class="sightAreas">${regions.map(([k,z,e])=>`<button data-region="${k}" aria-label="${t(z,e)}" aria-pressed="${k===region}">${t(z,k==='nt'?'NT':e)}</button>`).join('')}</div>`+
   `<div id="templeCount" hidden></div><div id="sightList"></div>`;
 }
 const visits={
  arcade:['影灣園商場平面圖','Arcade directory','https://www.therepulsebay.com/zh/the-arcade'],
  blake:['碼頭的故事','Pier history','https://www.discoverhongkong.com/tc/place-to-go/travel.guide-stanley-blake-pier.html'],
  murray:['美利樓的故事','Murray House history','https://www.discoverhongkong.com/tc/place-to-go/travel.guide-murray-house.html'],
  twins:['漁護署 · 衞奕信徑第一段全程','AFCD · Full Wilson Trail section 1',trail.url],
  hku:['港大訪客安排','HKU visitor access','https://www.hku.hk/tc/campus-life/visit-hku'],
  hkbu:['浸大校園地圖','HKBU campus map','https://www.hkbu.edu.hk/zh_hk/quick-links/campus-map.html'],
  hkust:['科大校園地標','HKUST highlights','https://hkust.edu.hk/zh-hant/campus-highlights'],
  polyu:['理大校園地圖','PolyU campus map','https://www.polyu.edu.hk/cdo/docdrive/Useful%20Information/CampusMap.pdf'],
  cuhk:['中大校園資訊','CUHK campus','https://www.cuhk.edu.hk/'],
  h2:['觀光城巴班次','Bus departures','https://www.hkcitysightseeing.com/faq'],
  john:['座堂歷史','Cathedral history','https://stjohnscathedral.org.hk/Page.aspx?id=110&lang=2']
 };
 // Vertical focal points for the shallow, responsive photo strip.
 const photoFocus={ifc:9,icc:4,clock:0,bank:22,buddha:8,wheel:8,disney:23,
  golden:22,john:54,h2:43,monster:20,mongkok:80,ladies:44,west:80,kennedy:62,
  'main-street':37,murray:40,temple:40,railway:43,park:65};
 function cover(s){
  const [by,url,licence]=sightImages[s.id];
  const subject=s.culture?.subject||{cuhk:['合一亭','Pavilion of Harmony'],hkbu:['逸夫校園 · 2016','Shaw Campus · 2016'],twins:['赤柱半島','Stanley Peninsula'],'main-street':['赤柱海旁 · 2010','Stanley waterfront · 2010']}[s.id];
  const label=sightPhotoLicence(licence,t);
  const credit=escape((subject?t(...subject)+' · ':'')+by);
  return `<figure><img alt="${escape(subject?t(...subject):name(s))} · ${t('實景','Photo')}" src="cards/sights/${s.id}.webp" style="object-position:50% ${photoFocus[s.id]??50}%">
   <button class="shotJump" aria-controls="sightAngles">${i('camera',16)}${t('看機位','Photo tips')}${i('down',14)}</button>
   <figcaption><a href="${escape(url)}" title="${credit}" target="_blank" rel="noopener">${credit}</a> · <a href="${escape(licence)}" target="_blank" rel="noopener">${label}</a></figcaption></figure>`;
 }
 function templeSources(s){
  const {reg,osm,gov}=s.record;
  const link=(url,label)=>`<a class="sightLink" target="_blank" rel="noopener" href="${url}">${label} ↗</a>`;
  return `<div class="siteLinks">${reg?link('https://www.ctc.org.hk/registered-temple-list/temple-info?id='+reg,t('華人廟宇委員會 · 登記資料','CTC registry (中文)')):''}
   ${gov?link('https://portal.csdi.gov.hk/csdi-webpage/dataset/hyab_rcd_1674024876262_65833',t('民政及青年事務局','Home & Youth Affairs Bureau')):''}
   ${osm?link('https://www.openstreetmap.org/'+osm,'© OpenStreetMap'):''}</div>`;
 }
 function templePage(s){
  const {god,address,gov}=s.record;
  const coords=s.point&&guideCoordinates.coords(...s.point);
  const text=coords?t('參訪前請查詢開放安排，拍照前先徵得同意。','Check visitor access and ask before taking photos.'):t('只有註冊資料，暫未核實位置。部分佛堂屬私人場所，請先向廟方查詢。','Registry entry only. The location is unverified and access may be private. Contact the temple before visiting.');
  return `<article class="sightDetail siteArticle">
    <div class="sightTitle"><span class="sightBadge" style="--inkpin:#a54931">${symbol(s)}</span>
    <div><h3>${escape(name(s))}</h3><small>${escape(area(s))} · ${gov?t(...gov):t('廟宇','Temple')}</small></div>
    ${coords?`<a href="https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}" target="_blank" rel="noopener" aria-label="Google Maps">${i('pin',21)}${i('next',13)}</a>`:''}</div>
    ${s.zh!==s.en?`<p>${escape(t(s.en,s.zh))}</p>`:''}
    ${god?`<section class="shooting"><h4>${t('所奉神靈','Deities · 中文')}</h4>${escape(god)}</section>`:''}
    ${address?`<p>${escape(t(...address))}</p>`:''}
    <p class="siteNote">${text}</p>${templeSources(s)}
   </article>`;
 }
 function details(s){
  if(s.type==='temple')return templePage(s);
  const [x,y]=s.point;
  const distance=o=>Math.hypot(x-o.point[0],y-o.point[1]);
  const nearby=guide.filter(o=>o!==s).sort((a,b)=>distance(a)-distance(b)).slice(0,2);
  const {lat,lng}=guideCoordinates.coords(x,y);
  const map='https://www.google.com/maps/search/?api=1&query='+lat+','+lng;
  const link=!s.culture&&visits[s.id];
  const themes=s.culture?.themes.map(key=>t(...collections[key])).join(' · ')||t(...types[s.type]);
  const site=s.culture?`<a class="cultureSite" href="${escape(s.culture.site)}" target="_blank" rel="noopener" aria-label="${escape(name(s))} · ${t('官方網站','Official website')}">${t('官網','Website')} ↗</a>`:'';
  const school=campusSchools[s.id];
  return `<article class="sightDetail">
    ${cover(s)}
    <div class="sightTitle"><div><h3>${escape(name(s))}</h3><small>${escape(area(s))} · ${themes}</small></div>
    ${site}
    <a href="${map}" target="_blank" rel="noopener" title="Google Maps" aria-label="Google Maps">${i('pin',21)}${i('next',13)}</a></div>
    <p class="sightHighlight"><b>${s.culture?t('簡介','About'):t('打卡','Highlight')}</b>${escape(t(s.note,s.noteEn))}</p>
    ${school?`<button class="cu-enter" data-do="campus" data-campus="${s.id}">${i('map',20)}<span>${t('漫遊'+school.short+'校園','Explore '+school.en)}<small>${t(...school.intro)}</small></span>${i('next',18)}</button>`:''}
    ${shooting(s)}${s.record?templeSources(s):''}
    ${s.id==='h2'?`<button class="primary" data-do="tourH2">${i('bus')}${t('查看 H2 路線','Explore route H2')}${i('next',16)}</button>`:''}
    ${link?`<a class="sightLink" href="${link[2]}" target="_blank" rel="noopener">${t(...link)} ↗</a>`:''}
    ${touring?'':`<h4>${t('附近景點','Nearby sights')}</h4>${nearby.map(row).join('')}`}
   </article>${tripNav(s)}`;
 }
 function render(){
  tray.dataset.tool='sights';tray.hidden=false;tray.scrollTop=0;
  const subpage=current||touring;
  tray.innerHTML=`<div class="tray-head">${subpage?tagged('sightBack','left',backLabel()):''}
    <h2>${touring&&current?tourTitle():t('景點地圖','Sights')}</h2>${subpage?'':guideFitButton('sightCount',i,t)+`<button id="sightReset" data-clear-sights hidden>${t('重設','Reset')}</button>`}
    <button data-do="exit" class="showPins" title="${t('收起清單，保留景點標記','Keep sight pins on the map')}">${i('map',16)}${t('地圖','Map')}</button>
    ${tagged('hideSights','close',t('關閉景點圖層','Hide sights'))}</div>`+(current?details(current):touring?dayTrip():browse());
  if(current)return;
  if(touring){el('southTrip').scrollTop=tripTop;return}
  const input=el('sightFilter'),select=el('sightType');
  input.value=query;select.value=category;
  if(category==='temple')input.placeholder=t('廟名、神靈或地區','Temple or district');
  input.oninput=()=>{query=input.value;listTop=0;filter();mark()};
  select.onchange=()=>{category=select.value;listTop=0;render();mark();el('sightType').focus({preventScroll:true})};
  filter();el('sightList').scrollTop=listTop;
 }
 tray.addEventListener('click',e=>{
  if(!active())return;
  const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('shotJump')){
   const angles=el('sightAngles');
   angles.focus({preventScroll:true});
   angles.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   return;
  }
  if(b.dataset.do==='sightBack')return back();
  if(b.dataset.do==='guideFit')return cameraFit();
  if(b.hasAttribute('data-directory')){
   const first=el('directoryStart'),list=el('sightList');
   if(!first)return;
   list.scrollTop+=first.getBoundingClientRect().top-list.getBoundingClientRect().top;
   first.focus({preventScroll:true});return;
  }
  if(b.hasAttribute('data-south')){
   trip();
   if(b.hasAttribute('data-return'))el('southTrip').scrollTop=el('southTrip').scrollHeight;
   return;
  }
  if(b.hasAttribute('data-position')){
   const target=b.dataset.position==='entry'?entry:current.shots[+b.dataset.position];
   return locate(spot===target?null:target);
  }
  if(b.dataset.sight)return start(b.dataset.sight);
  if(b.hasAttribute('data-clear-sights'))clearFilters();
  else if(b.dataset.collection){category=category===b.dataset.collection?'':b.dataset.collection;listTop=0}
  else if(b.hasAttribute('data-region')){region=b.dataset.region;listTop=0}
  else return;
  render();mark();
  if(!e.detail)tray.querySelector(b.dataset.collection?`[data-collection="${b.dataset.collection}"]`:'.sightAreas [data-region][aria-pressed=true]').focus();
 });
 function lookup(q){
  const key=guideSearchKey(q);
  if(key.length<2)return [];
  if(tourKeys.includes(key))return [{id:'south',zh:'先海後山 · 港島南一日遊',en:'Sea to hills · South Island day trip'}];
  return catalog.filter(s=>s.terms.some((term,k)=>(s.type==='temple'||k===0||k===1||k===4||k>=7)&&term.includes(key))).slice(0,4);
 }
 return {reset,start,trip,collection,back,render,leave,draw,lookup,padding:camera.padding,
  refit(){if(!current&&!touring)return false;cameraFit();return true}};
}
