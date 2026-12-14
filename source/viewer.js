'use strict';
const pictures = JSON.parse(document.getElementById('pictures').textContent);
const $ = id => document.getElementById(id);
const [W,H]=pictures.world;
const [west, south, east, north]=pictures.bounds;
const harbourLocations = [
  {id:'central', name:'中環七號碼頭', en:'CENTRAL PIER NO. 7', point:[114.1612193,22.2870832], text:'沿着綠頂長廊走到水邊，候船的人聚在陰影下。從這裏出發，海的另一邊就是尖沙咀。'},
  {id:'tst', name:'尖沙咀天星碼頭', en:'TSIM SHA TSUI PIER', point:[114.168637,22.293722], text:'小輪擦過黑色防撞墊，船員在登船口收纜。站在上層欄杆旁，能看見對岸中環的樓群。'},
  {id:'clock', name:'尖沙咀鐘樓', en:'CLOCK TOWER', point:[114.169538,22.2935933], text:'從碼頭向東走，紅磚鐘樓就在海旁。把地圖拉遠，它仍是辨認尖沙咀岸線的好記號。'}
];
const locations=[...pictures.places,...harbourLocations];
const islandOrder=['belcher','saiying','western','central','hkcec','victoria','northpoint',...pictures.islandStops];
const kowloonOrder=['tst','clock','kowloonpark','mplus','tinhau','ladies',...pictures.regionalStops.kowloon];
const ntOrder=pictures.regionalStops.nt;
const shoreOf=p=>p.region||(islandOrder.includes(p.id)?'island':'kowloon');
const district=p=>p.district||({central:'中環',tst:'尖沙咀',clock:'尖沙咀'}[p.id]);
const shortName=p=>({northpoint:'北角海濱花園',hkcec:'香港會展',saiying:'高街舊拱廊',clock:'鐘樓'}[p.id]||p.name);
const atlas=$('atlas'), world=$('world'), detail=$('detail');
const cap=(value,lo,hi)=>Math.min(hi,Math.max(lo,value));
const project=([lon,lat])=>[(lon-west)/(east-west)*W,(north-lat)/(north-south)*H];
const compact=()=>matchMedia('(max-width:610px)').matches;
let width=0, height=0, base=1, minScale=1, scale=1, left=0, topY=0, selected=null;
const pins=new Map(), nav=new Map();
let selectedEndpoint=null;
const searchMarker=document.createElement('div');
searchMarker.className='search-marker';searchMarker.hidden=true;
searchMarker.innerHTML='<i></i><strong></strong>';world.append(searchMarker);
function place(element,point) {
  const [x,y]=project(point);
  element.style.left=(x/W*100)+'%';element.style.top=(y/H*100)+'%';
}
for(const p of locations) {
  const pin=document.createElement('button');
  pin.className='pin';pin.dataset.id=p.id;pin.dataset.region=shoreOf(p);pin.setAttribute('aria-label','查看'+p.name);
  pin.innerHTML='<span class="spot"></span><span class="label"></span>';
  pin.querySelector('.label').textContent=shortName(p);
  place(pin,p.point);world.append(pin);pins.set(p.id,pin);
  pin.addEventListener('click',()=>visit(p));
  const button=document.createElement('button');button.className='place';button.dataset.id=p.id;
  button.setAttribute('aria-pressed','false');button.innerHTML='<img class="thumb" alt=""><span><span class="pname"></span><span class="en" lang="en"></span></span>';
  button.querySelector('img').loading='lazy';button.querySelector('img').src=pictures[p.id];button.querySelector('.pname').textContent=district(p);button.querySelector('.en').textContent=shortName(p);
  if(p.region==='ports'){
    button.querySelector('.pname').textContent=p.name;
    button.querySelector('.en').textContent=p.district;
  }
  button.classList.add(shoreOf(p));button.setAttribute('aria-label',district(p)+' · '+p.name);
  button.addEventListener('click',()=>visit(p));$('placeList').append(button);nav.set(p.id,button);
}
let currentShore=location.hash==='#ports'?'ports':'kowloon';
const navTrack=$('placeList');
function showShore(shore){
  currentShore=shore;atlas.dataset.shore=shore;
  for(const id of ['island','kowloon','nt','ports'])$(id+'Tab').setAttribute('aria-pressed',String(shore===id));
  const order={island:islandOrder,kowloon:kowloonOrder,nt:ntOrder,ports:pictures.regionalStops.ports}[shore];
  const items=order.map(id=>nav.get(id));
  navTrack.replaceChildren(...items);navTrack.scrollLeft=0;
}
function switchShore(shore){

  clearSelected();showShore(shore);frameShore();
}
$('islandTab').onclick=()=>switchShore('island');
$('kowloonTab').onclick=()=>switchShore('kowloon');
$('ntTab').onclick=()=>switchShore('nt');
$('portsTab').onclick=()=>switchShore('ports');
showShore(currentShore);
const mini=$('mini'), miniFrame=$('miniFrame');
mini.style.aspectRatio=W+'/'+H;
$('miniImage').src=pictures.mini;
mini.addEventListener('click',e=>{
  if(e.detail===0){reset();return;}
  const r=mini.getBoundingClientRect();
  clearSelected();scale=Math.max(scale,Math.min(base*1.15,height/H*1.7));
  centerAt([(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H],width/2,height/2);
});
mini.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
  e.preventDefault();clearSelected();left+=(e.key==='ArrowLeft'?1:-1)*width*.55;paint();
});
// A single illustrative crossing; terminals and clock are survey-based anchors.
const crossing=[[114.16139,22.28748],[114.16242,22.28932],[114.16685,22.29130],[114.16808,22.29315]].map(project);
$('route').ownerSVGElement.setAttribute('viewBox','0 0 '+W+' '+H);
$('route').setAttribute('d','M '+crossing[0].join(' ')+' C '+crossing.slice(1).map(p=>p.join(' ')).join(', '));
const ferryPos = [0,1].map(i=>(crossing[0][i]+3*crossing[1][i]+3*crossing[2][i]+crossing[3][i])/8);
$('ferry').style.left=(ferryPos[0]/W*100)+'%';$('ferry').style.top=(ferryPos[1]/H*100)+'%';$('ferry').src=pictures.ferry;
// Place the images at their final display size so high-DPI screens can resolve
// the fine artwork. Markers and labels remain screen-sized across zoom levels.
const detailLayer=$('detailTiles'), visibleTiles=new Map();
const [priorX,priorY,priorW,priorH]=pictures.prior;
const prior=$('prior');
Object.assign(prior.style,{left:priorX/W*100+'%',top:priorY/H*100+'%',width:priorW/W*100+'%',height:priorH/H*100+'%'});
$('priorOverview').src=atlasAsset(pictures.priorOverview);
const fullLayer=createIslandLayers(pictures.fullIsland,$('islandTiles'),[priorW,priorH]);
pictures.territory.oldSolid=new Set(pictures.territory.oldSolid);
const regions=territoryLayers(pictures.territory,pictures.world,{mid:$('regionMedium'),high:$('regionHigh'),plates:$('regionPlates')},pictures.fullIsland.sprites);
function updateTiles(){
  regions.update(left,topY,scale,width,height,survey);
  prior.hidden=survey;
  fullLayer.update(left+priorX*scale,topY+priorY*scale,scale,survey?0:width,height,false);
  const density=scale*(window.devicePixelRatio||1);
  const show=!survey && width>0;
  detailLayer.hidden=!show;
  const margin=80;
  for(const tile of pictures.tiles){
    const [x,y,w,h]=tile.rect;
    const px=left+(priorX+x*priorW)*scale, py=topY+(priorY+y*priorH)*scale;
    const visible=show && density>=(tile.minDensity||0) &&
      px<width+margin && py<height+margin && px+w*priorW*scale>-margin && py+h*priorH*scale>-margin;
    const existing=visibleTiles.get(tile);
    if(!visible){
      if(existing){existing.remove();visibleTiles.delete(tile);}
      continue;
    }
    if(existing)continue;
    const img=new Image();
    img.alt='';img.draggable=false;img.decoding='async';
    img.className='detail-tile';img.style.zIndex=tile.level;
    const [ix,iy,iw,ih]=tile.rect;
    Object.assign(img.style,{left:ix*100+'%',top:iy*100+'%',width:iw*100+'%',height:ih*100+'%'});
    if(tile.mask){img.style.maskImage='url('+atlasAsset(tile.mask)+')';img.style.maskSize='100% 100%';}
    img.src=atlasAsset(tile.asset);detailLayer.append(img);visibleTiles.set(tile,img);
  }
}
let survey=false;
function setMode(isSurvey){
  survey=isSurvey;atlas.classList.toggle('survey',survey);
  $('mapimg').src=pictures[survey?'survey':'map'];
  $('mapimg').alt=survey?'全港海岸、街道、公園與建築測繪圖':'香港島、九龍與新界的晴天像素地圖';
  $('surveyMode').setAttribute('aria-pressed',survey);$('artMode').setAttribute('aria-pressed',!survey);
  $('ferry').hidden=survey;document.querySelector('.route').style.visibility=survey?'hidden':'visible';
  updateTiles();
}
$('artMode').onclick=()=>setMode(false);$('surveyMode').onclick=()=>setMode(true);setMode(false);
function constrain(offset,frame,worldSize){
  const span=worldSize*scale;
  return span<=frame?(frame-span)/2:cap(offset,frame-span,0);
}
function paint(){
  left=constrain(left,width,W);topY=constrain(topY,height,H);
  world.style.width=(W*scale)+'px';world.style.height=(H*scale)+'px';
  world.style.transform='translate('+left+'px,'+topY+'px)';
  updateTiles();
  const factor=scale/base;$('pct').textContent=Math.round(factor*100)+'%';
  atlas.classList.toggle('overview-scale',scale<.23);
  atlas.classList.toggle('country-scale',scale<.047);
  atlas.classList.toggle('sheet-edge',H*scale+1<height || W*scale+1<width);
  const x=cap(-left/(W*scale),0,1),y=cap(-topY/(H*scale),0,1);
  Object.assign(miniFrame.style,{left:x*100+'%',top:y*100+'%',width:Math.min(1-x,width/(W*scale))*100+'%',height:Math.min(1-y,height/(H*scale))*100+'%'});

  $('plus').disabled=factor>=5.995;$('minus').disabled=scale<=minScale*1.005;
  const metresPerPixel=111320*Math.cos((north+south)/2*Math.PI/180)*(east-west)/W/scale;
  const distance=[5,10,20,25,50,100,200,250,500,1000,2000,5000].filter(v=>v/metresPerPixel<74).pop()||5;
  $('distance').textContent=(distance>=1000?(distance/1000)+' km':distance+' m');$('bar').style.width=distance/metresPerPixel+'px';
}
function centerAt(point,screenX,screenY){
  left=screenX-point[0]*scale;topY=screenY-point[1]*scale;paint();
}
function fit(){
  atlas.dataset.scope='world';scale=minScale;centerAt([W/2,H/2],width/2,height/2);
}
function frameShore(){
  atlas.dataset.scope='region';
  const [l,t,r,b]=pictures.regionBounds[currentShore];
  scale=cap(Math.min(width/(r-l+480),height/(b-t+420)),minScale,base*1.5);
  centerAt([(l+r)/2,(t+b)/2],width/2,height/2);
}
function resize(){
  const oldBase=base, factor=scale/oldBase;
  const center=[(width/2-left)/scale,(height/2-topY)/scale];
  const initial=!width;
  const wasOverview=width>0 && Math.abs(scale-minScale)<.001;
  width=atlas.clientWidth;height=atlas.clientHeight;
  minScale=Math.min(width/W,height/H);
  base=compact()?Math.min(width/(2000*.574),height/(1200*.70)):Math.min(Math.max(width/2000,height/1200),width/(2000*.63),height/(1200*.69));
  if(initial){
    frameShore();return;
  }
  if(wasOverview){fit();return;}
  scale=cap(base*factor,minScale,base*6);
  if(selected)focusPlace(selected);else centerAt(center,width/2,height/2);
}
function zoomAt(factor,x=width/2,y=height/2){
  const point=[(x-left)/scale,(y-topY)/scale];
  scale=cap(scale*factor,minScale,base*6);centerAt(point,x,y);
}
function focusPlace(p){
  scale=base*(p.district?(compact()?2.25:1.55):(compact()?2.9:2.35));
  centerAt(project(selectedEndpoint?.point||p.point),width*(compact()?.52:.61),height*(compact()?.30:.48));
}
function clearSelected(){
  if(selectedEndpoint&&selected){place(pins.get(selected.id),selected.point);pins.get(selected.id).querySelector('.label').textContent=shortName(selected);}
  detail.hidden=true;selected=null;selectedEndpoint=null;searchMarker.hidden=true;
  for(const [id,b] of nav){b.setAttribute('aria-pressed','false');pins.get(id).classList.remove('on');}
}
function visit(p){
  clearSelected();selected=p;
  if(currentShore!==shoreOf(p))showShore(shoreOf(p));
  pins.get(p.id).classList.add('on');nav.get(p.id).setAttribute('aria-pressed','true');
  const navButton=nav.get(p.id), off=navButton.offsetLeft-navTrack.offsetLeft;
  if(off<navTrack.scrollLeft || off+navButton.offsetWidth>navTrack.scrollLeft+navTrack.clientWidth)navTrack.scrollLeft=off-navTrack.clientWidth/2+navButton.offsetWidth/2;
  $('cardTitle').textContent=p.name;$('cardText').textContent=p.text;
  $('coords').textContent=p.point[1].toFixed(5)+'° N   '+p.point[0].toFixed(5)+'° E';
  $('cardArt').src=pictures[p.id];$('cardArt').alt=p.name+'的像素近景';detail.hidden=false;focusPlace(p);
  const ends=$('portEnds');ends.replaceChildren();ends.hidden=!p.ends;
  const source=$('portSource');source.hidden=!p.source;
  if(p.source)source.href=p.source;else source.removeAttribute('href');
  (p.ends||[]).forEach((end,i)=>{
    const b=document.createElement('button');b.textContent=end.name;b.setAttribute('aria-pressed',String(i===0));
    b.onclick=()=>{
      selectedEndpoint=end;place(pins.get(p.id),end.point);pins.get(p.id).querySelector('.label').textContent=end.name;
      for(const btn of ends.children)btn.setAttribute('aria-pressed',String(btn===b));
      $('coords').textContent=end.point[1].toFixed(5)+'° N   '+end.point[0].toFixed(5)+'° E';focusPlace(p);
    };ends.append(b);
  });
}
function reset(){clearSelected();fit();}
$('reset').onclick=reset;
$('minus').onclick=()=>zoomAt(1/1.4);$('plus').onclick=()=>zoomAt(1.4);
$('closeCard').onclick=()=>{const id=selected?.id;clearSelected();if(id)nav.get(id).focus({preventScroll:true});};
$('info').onclick=()=>{
  if(!$('osmData').hasAttribute('href'))$('osmData').href=pictures.files?atlasAsset(pictures.osmDownload):'data:application/gzip;base64,'+atlasAsset(pictures.osmDownload);
  $('about').showModal();
};
$('expand').onclick=()=>{
  if(!selected)return;$('largeArt').src=pictures[selected.id];$('largeArt').alt=selected.name+'的像素近景';
  $('photoTitle').textContent=selected.name+' · 像素近景';$('photo').showModal();
};
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>$(b.dataset.close).close();
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
const directory=$('directory'),query=$('placeQuery'),placeResults=$('placeResults');
const placeById=new Map(locations.map(p=>[p.id,p]));
const directoryRows=[...pictures.directory,...locations.filter(p=>p.region!=='ports').map(p=>({
  name:p.name,en:p.en||'',kind:'地標',district:district(p)||'',place:p.id,region:shoreOf(p)
}))];
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·／/–-]+/g,'');
const categories={isles:['島嶼','群島'],areas:['行政區','地區','市鎮','村落','半島'],ports:['口岸']};
let filter='all',results=[],shown=0;
function locateRecord(r){
  directory.close();
  if(r.place){visit(placeById.get(r.place));return;}
  clearSelected();showShore(r.region);atlas.dataset.scope='location';
  const target=project(r.point);let center=target;
  if(r.frame){
    const [l,t,rr,b]=r.frame;center=[(l+rr)/2,(t+b)/2];
    scale=cap(Math.min(width/Math.max(170,(rr-l)*1.25),height/Math.max(140,(b-t)*1.30)),minScale,base*4);
  }else scale=cap(Math.min(width/720,height/540),minScale,base*2);
  place(searchMarker,r.point);searchMarker.querySelector('strong').textContent=r.name;searchMarker.hidden=false;
  centerAt(center,width/2,height/2);atlas.focus({preventScroll:true});
}
function appendMatches(){
  const part=results.slice(shown,shown+48),frag=document.createDocumentFragment();
  for(const r of part){
    const li=document.createElement('li'),b=document.createElement('button');
    b.innerHTML='<span><strong></strong><small lang="en"></small></span><span class="location-kind"></span>';
    b.querySelector('strong').textContent=r.name;b.querySelector('small').textContent=r.en===r.name?'':r.en;
    b.lastElementChild.textContent=r.kind==='口岸'?r.district:r.district+' · '+r.kind;
    b.onclick=()=>locateRecord(r);li.append(b);frag.append(li);
  }
  placeResults.append(frag);shown+=part.length;$('morePlaces').hidden=shown>=results.length;
}
function updateMatches(){
  const key=normalize(query.value.trim());
  results=directoryRows.filter(r=>{
    if(filter!=='all'&&!categories[filter].includes(r.kind))return false;
    return !key||[r.name,r.en,r.sc,r.aliases].some(v=>v&&normalize(v).includes(key));
  });
  if(key){
    const rank=r=>{
      const primary=[r.name,r.en,r.sc?.split(' ')[0]].filter(Boolean).map(normalize);
      if(primary.includes(key))return 0;
      if(r.kind==='口岸'&&primary.some(v=>v.startsWith(key)))return 1;
      return primary.some(v=>v.startsWith(key))?2:3;
    };
    results.sort((a,b)=>rank(a)-rank(b));
  }
  for(const b of $('placeFilters').children)b.setAttribute('aria-pressed',String(b.dataset.type===filter));
  $('resultCount').textContent=results.length?results.length.toLocaleString('zh-HK')+' 個地點':'找不到這個地名，可試試別名或英文名稱。';
  placeResults.replaceChildren();placeResults.scrollTop=0;shown=0;appendMatches();
}
$('findPlace').onclick=()=>{filter='all';query.value='';updateMatches();directory.showModal();query.focus();};
query.addEventListener('input',updateMatches);
query.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&results.length){e.preventDefault();locateRecord(results[0]);}});
$('placeFilters').onclick=e=>{const b=e.target.closest('[data-type]');if(b){filter=b.dataset.type;updateMatches();}};
$('morePlaces').onclick=appendMatches;
function local(e){const r=atlas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
const isControl=target=>target.closest('button,a,.detail,.actions');
atlas.addEventListener('wheel',e=>{
  if(isControl(e.target))return;e.preventDefault();const [x,y]=local(e);
  zoomAt(Math.exp(-cap(e.deltaY*(e.deltaMode===1?16:1),-180,180)*.0038),x,y);
},{passive:false});
atlas.addEventListener('dblclick',e=>{if(!isControl(e.target)){const [x,y]=local(e);zoomAt(1.75,x,y);}});
const pointers=new Map();
function pair(){
  const [a,b]=pointers.values();return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,dist:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))};
}
atlas.addEventListener('pointerdown',e=>{
  if(e.button!==0||isControl(e.target))return;
  pointers.set(e.pointerId,local(e));atlas.setPointerCapture(e.pointerId);atlas.classList.add('dragging');
});
atlas.addEventListener('pointermove',e=>{
  const old=pointers.get(e.pointerId);if(!old)return;
  const before=pointers.size===2?pair():null, now=local(e);pointers.set(e.pointerId,now);
  if(before){const after=pair();const at=[(before.x-left)/scale,(before.y-topY)/scale];
    scale=cap(scale*after.dist/before.dist,minScale,base*6);centerAt(at,after.x,after.y);
  }else if(pointers.size===1){left+=now[0]-old[0];topY+=now[1]-old[1];paint();}
});
function release(e){pointers.delete(e.pointerId);if(!pointers.size)atlas.classList.remove('dragging');}
for(const event of ['pointerup','pointercancel','lostpointercapture'])atlas.addEventListener(event,release);
atlas.addEventListener('keydown',e=>{
  if(e.target!==atlas)return;
  const moves={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]};
  if(moves[e.key]){e.preventDefault();left+=moves[e.key][0];topY+=moves[e.key][1];paint();}
  else if(['+','=','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else zoomAt(e.key==='-'?1/1.4:1.4);}
  else if(e.key==='Escape')clearSelected();
});
new ResizeObserver(resize).observe(atlas);resize();
const linkedPlace=new URLSearchParams(location.search).get('place');
if(linkedPlace){
  const record=pictures.directory.find(r=>r.id===linkedPlace);
  if(record)locateRecord(record);
  else if(placeById.has(linkedPlace))visit(placeById.get(linkedPlace));
}
