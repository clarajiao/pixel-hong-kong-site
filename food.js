'use strict';
// Coordinates use the same projection as source/transport.py. Keep personal
// scores in a different data model from the read-only Google place widget.
const foodTypes={
 congee:['粥品','Congee'],beef:['牛腩','Beef brisket'],tea:['飲茶點心','Dim sum'],roast:['燒味','Siu mei'],
 chacha:['茶餐廳','HK café'],snack:['街頭小食','Snacks'],local:['粵菜小炒','Cantonese'],noodles:['粉麵','Noodles'],
 dessert:['甜品糖水','Desserts'],bakery:['餅店麵包','Bakery'],cafe:['咖啡早午餐','Café & brunch'],
 hotpot:['火鍋','Hot pot'],japanese:['日本料理','Japanese'],asian:['亞洲菜','Asian'],western:['西餐','Western'],other:['美食','Food']
};
const foodData=(()=>{
 const {project,coords}=guideCoordinates;
 const validPoint=({lat,lng})=>lat>=22.13&&lat<=22.59&&lng>=113.81&&lng<=114.47;
 function mapURL(s){
  if(!s)return '';
  try{
   const u=new URL(s);
   if(u.protocol!=='https:'||u.username||u.password||u.port)return '';
   if(u.hostname==='maps.app.goo.gl'||(u.hostname==='goo.gl'&&u.pathname.startsWith('/maps/')))return u.href;
   if(/^(?:(?:www|maps)\.)?google\.com(?:\.hk)?$/.test(u.hostname)&&
      (u.hostname.startsWith('maps.')||/^\/maps(?:\/|$)/.test(u.pathname)))return u.href;
  }catch{}
  return '';
 }
 function link(s){
  if(mapURL(s.url))return mapURL(s.url);
  const u=new URL('https://www.google.com/maps/search/');
  u.searchParams.set('api','1');
  u.searchParams.set('query',[s.name,s.address||(s.lat?[s.lat,s.lng].join(','):''),'香港'].filter(Boolean).join(' '));
  if(s.placeId)u.searchParams.set('query_place_id',s.placeId);
  return u.href;
 }
 function parse(raw){
  const result={};
  for(const key of ['name','en','address','addressEn','review','url','placeId']){
   result[key]=String(raw[key]??'').trim().slice(0,key==='review'?1600:key==='url'?4096:200);
  }
  if(!result.name)throw Error('name');
  if(result.url&&!mapURL(result.url))throw Error('url');
  if(result.url&&!result.placeId)result.placeId=new URL(result.url).searchParams.get('query_place_id')||'';
  if(result.placeId&&!/^[a-zA-Z0-9_-]{8,255}$/.test(result.placeId))throw Error('placeId');
  result.type=typeof raw.type==='string'&&Object.hasOwn(foodTypes,raw.type)?raw.type:'other';
  result.rating=Number(raw.rating||0);
  if(!Number.isInteger(result.rating)||result.rating<0||result.rating>5)throw Error('rating');
  if(raw.lat||raw.lng){
   result.lat=Number(raw.lat);result.lng=Number(raw.lng);
   if(!validPoint(result))throw Error('coords');
  }
  return result;
 }
 // Quoted fields in a saved-list CSV can contain commas, newlines and quotes.
 function read(text){
  text=text.replace(/^\uFEFF/,'').trim();
  if(/^[\[{]/.test(text)){
   const data=JSON.parse(text);return Array.isArray(data)?data:data.places;
  }
  const rows=[];let row=[],v='',quote=false;
  for(let k=0;k<=text.length;k++){
   const ch=text[k]??'\n';
   if(ch==='"'){
    if(quote&&text[k+1]==='"'){v+='"';k++}else quote=!quote;
   }else if(!quote&&(ch===','||ch==='\n')){
    row.push(v.trim());v='';
    if(ch==='\n'){if(row.some(Boolean))rows.push(row);row=[]}
   }else v+=ch;
  }
  if(quote||!rows.length)throw Error('csv');
  const keys=rows.shift().map(k=>k.toLowerCase().trim());
  return rows.map(values=>{
   const field=(...names)=>values[keys.findIndex(key=>names.includes(key))]||'';
   return {name:field('title','name','店名','標題','标题'),address:field('address','地址'),
    lat:field('lat','latitude','緯度','纬度'),lng:field('longitude','lng','lon','經度','经度'),
    url:field('url','google maps','網址','网址'),review:field('review','note','comment','短評','短评','備註','备注'),
    rating:field('my rating','個人評分','个人评分'),placeId:field('placeid','place_id'),type:field('type')};
  });
 }
 return {parse,read,project,coords,validPoint,link};
})();

let foodGoogleLoader;
async function showGoogleRating(host,placeId){
 const key=document.querySelector('meta[name="google-maps-browser-key"]')?.content;
 if(!key||!placeId||!host)return;
 try{
  if(!foodGoogleLoader)foodGoogleLoader=new Promise((resolve,reject)=>{
   if(window.google?.maps?.importLibrary)return resolve();
   const script=document.createElement('script');
   const params=new URLSearchParams({key,v:'weekly',loading:'async',callback:'pixelHkMapsReady'});
   window.pixelHkMapsReady=()=>{delete window.pixelHkMapsReady;resolve()};
   script.async=true;script.onerror=reject;
   script.src='https://maps.googleapis.com/maps/api/js?'+params;
   document.head.append(script);
  });
  await foodGoogleLoader;
  await google.maps.importLibrary('places');
  if(!host.isConnected)return;
  const widget=document.createElement('gmp-place-details');
  const request=document.createElement('gmp-place-details-place-request');
  request.setAttribute('place',placeId);
  widget.append(request,document.createElement('gmp-place-name'),document.createElement('gmp-place-rating'));
  widget.addEventListener('gmp-error',()=>widget.remove());
  host.replaceChildren(widget);
 }catch{foodGoogleLoader=null}
}

function makeFoodMap({t,i,escape,tagged,tray,screen,frame,narrow,notify,active,hidden,open,changed}){
 const key='phk.food.1',state={changes:{}};
 const {parse,read,project,coords,validPoint,link}=foodData;
 // The editor publishes a vetted list. Visitors always start with blank personal notes.
 const editorial=new Map(foodGuide.map(s=>[s.id,s]));
 // Keep guide-only fields out of personal edits and exports.
 const base=new Map(foodGuide.map(s=>[s.id,{...parse(s),id:s.id,rating:0,review:''}]));
 let rows=new Map(base);
 try{
  const local=JSON.parse(localStorage.getItem(key)||'{}');
  for(const [id,raw] of Object.entries(local.changes||{})){
   if(!/^[\w-]+$/.test(id)||Object.hasOwn(Object.prototype,id))continue;
   if(raw===null){state.changes[id]=null;rows.delete(id);continue}
   const s={...parse(raw),id};rows.set(id,s);state.changes[id]=s;
  }
 }catch{}
 const types=foodTypes;
 // Curated filters overlap the ordinary cuisine categories. Keep personal
 // edits and exported records on the existing one-type schema.
 const categories={...types,stalls:['大排檔','Dai pai dong'],pasta:['手工意粉','Handmade pasta']};
 function originalListing(s){
  const original=base.get(s.id);
  return original&&original.name===s.name&&original.address===s.address&&original.en===s.en;
 }
 const collectionFor=s=>originalListing(s)?editorial.get(s.id)?.collection:undefined;
 const title=s=>t(s.name,s.en||s.name),address=s=>t(s.address,s.addressEn||s.address);
 // Small illustrated signs are shared by the list and its matching map pins.
 const bowl='<path fill="#fff6dd" d="M2 11h20v3h-1v2h-2v2h-2v1h-2v2H9v-2H7v-1H5v-2H3v-2H2Z"/><path fill="#64cca9" d="M2 12h20v2H2zM6 16h12v1H6z"/>';
 const steam='<path fill="#fff2bb" d="M6 3h2v2H7v2H5V5h1zM11 1h2v2h-1v3h-2V3h1z"/>';
 const dishes={
  bakery:'<path fill="#ffcf62" d="M2 10h1V8h2V6h3V5h8v1h3v2h2v2h1v6h-2v2H4v-2H2z"/><path fill="#fff3b4" d="M4 12h16v2H4zM8 7h2v8H8zm6 0h2v8h-2zM5 8h14v2H5z"/><path fill="#dc7527" d="M4 16h16v2H4z"/>',
  dessert:'<path fill="#ffdf98" d="M3 10h18v10H3z"/><path fill="#fff6dd" d="M3 9h2V7h14v2h2v3H3zm0 6h18v2H3z"/><path fill="#f37076" d="M9 4h1V3h4v1h1v4H9zM3 13h18v2H3z"/><path fill="#9adc80" d="M12 1h4v2h-4z"/>',
  cafe:steam+'<path fill="#fff6dd" d="M3 8h14v2h5v6h-5v2h-2v1H6v-1H3zm0 12h17v1H3z"/><path fill="#9a532d" d="M5 9h10v2H5zm12 3h3v2h-3z"/><path fill="#ffbb54" d="M3 13h14v2H3z"/>',
  chacha:'<path fill="#d4fffa" d="M4 7h16v5h-1v5h-1v4H6v-4H5v-5H4z"/><path fill="#ea9e42" d="M6 9h12v3h-1v5h-1v2H8v-2H7v-5H6z"/><path fill="#fff7cb" d="M7 9h4v3H7zm6 4h3v3h-3z"/><path fill="#ff7566" d="M13 4h2V2h5v2h-4v2h-1v5h-2z"/>',
  snack:'<path fill="#ffeed4" d="M11 1h2v22h-2z"/><path fill="#ffd068" d="M7 3h10v4H7zM6 9h12v4H6zm1 6h10v4H7z"/><path fill="#ea8337" d="M9 6h8v2H9zm1 6h8v2h-8zm-1 6h8v2H9z"/>',
  hotpot:steam+'<path fill="#ffe5b2" d="M1 11h22v3h-2v3h-2v2H5v-2H3v-3H1z"/><path fill="#f87831" d="M4 9h16v3H4zm4 11h8v2H8z"/><path fill="#90dc60" d="M7 7h3v4H7zm7 2h3v3h-3z"/>',
  japanese:'<path fill="#fff6dd" d="M3 11h18v6h-2v2H5v-2H3z"/><path fill="#ff8164" d="M1 10h2V8h2V6h14v2h2v2h2v4h-3v-1H4v1H1z"/><path fill="#ffc9a2" d="M6 7h2v5H6zm10 0h2v5h-2z"/><path fill="#163837" d="M10 6h4v13h-4z"/>',
  western:'<path fill="#ffe390" d="M3 6h18v3h-2v3h-2v3h-2v3h-2v3h-2v-3H9v-3H7v-3H5V9H3z"/><path fill="#ee973a" d="M2 5h2V4h16v1h2v3H2z"/><path fill="#cd4530" d="M7 9h3v3H7zm7 0h3v3h-3zm-3 5h3v3h-3z"/>',
  congee:steam+'<path fill="#c7ecff" d="M15 10h-3v2h5V9h2V7h2V5h2V2h-3v2h-2v2h-2v2h-1z"/><path fill="#ffdf96" d="M3 11V9h3V8h9v1h5v2z"/><path fill="#6ab641" d="M7 8h2v2H7zM13 9h2v2h-2z"/>'+bowl,
  beef:'<path fill="#ffcf57" d="M7 3h2v8H7zm4 0h2v8h-2zM3 9h18v2H3z"/><path fill="#ffe9b1" d="M5 2h17v1H5zM5 5h17v1H5z"/><path fill="#682d15" d="M13 8h5v3h-5zM4 8h3v3H4z"/><path fill="#95dd60" d="M18 7h4v2h-2v2h-2z"/>'+bowl,
  tea:steam+'<path fill="#ffcc72" d="M2 9h20v11h-2v1H4v-1H2z"/><path fill="#a8551d" d="M2 13h20v2H2zM5 16h2v4H5zm12 0h2v4h-2z"/><path fill="#fff6dd" d="M4 11V9h1V7h4v1h2v3zm9 0V8h1V6h4v2h2v3z"/>'
 };
 dishes.noodles=dishes.beef;
 dishes.asian=steam+'<path fill="#f3c96d" d="M4 11V9h3V7h7v2h6v2z"/><path fill="#91d963" d="M15 6h3v2h2v3h-5z"/>'+bowl;
 dishes.local='<path fill="#fff6dd" d="M1 15h22v2h-3v2H4v-2H1z"/><path fill="#ffab4d" d="M3 11h3V8h12v3h3v4H3z"/><path fill="#b94924" d="M6 12h4v3H6zm8-4h3v4h-3z"/><path fill="#a1e36b" d="M6 5h4v5H6zm4 1h3v2h-3zm5 6h4v3h-4z"/>';
 dishes.roast=dishes.local;
 const dish=type=>dishes[type]?`<svg aria-hidden="true" class="dishIcon" viewBox="0 0 24 24" shape-rendering="crispEdges">${dishes[type]}</svg>`:i('food');
 const searchKey=s=>guideSearchKey(s).replaceAll('大牌档','大排档');
 const stars=s=>s.rating?'★ '+s.rating+'/5':'';
 const layer=document.createElement('div');layer.id='foodPins';markers.after(layer);
 const picker=document.createElement('div');picker.id='foodPicker';picker.hidden=true;app.append(picker);
 let mode='list',current='',draft=null,groups=[],last='';
 let filter='',category='',listTop=0,matches=null;
 function resetSearch(){
  filter='';category='';listTop=0;matches=null;
 }
 const picking=()=>active()&&mode==='pick';
 const point=()=>coords(cx-X0,cy-Y0);
 function persist(){
  try{localStorage.setItem(key,JSON.stringify(state));return true}
  catch{notify(t('儲存空間不足，請匯出備份','Storage unavailable. Export a backup.'));return false}
 }
 function start(id=''){
  if(!rows.has(id))id='';
  if(!id||!active())resetSearch();
  else if(mode==='list')listTop=el('mealList').scrollTop;
  if(id&&mode==='list')camera.remember();
  current=id;mode=id?'detail':'list';
  if(!active())open();else render();
  if(id)focusShop(rows.get(id));
 }
 const camera=guideCamera({frame,narrow,tray,
  active:()=>active()&&mode!=='edit',project:s=>s.lat?project(s):null});
 const {focus:focusShop,fit,padding}=camera;
 function draw(){
  layer.hidden=hidden()||picking();
  layer.inert=active()&&mode==='edit';
  if(layer.hidden)return [];
  const signature=[w,h,cx,cy,zoom,current,active(),language.english].join('/');
  if(last===signature)return groups;last=signature;
  groups=[];
  const sorted=active()&&matches?[...matches]:[...rows.values()];
  if(active()&&current)sorted.sort((a,b)=>Number(b.id===current)-Number(a.id===current));
  for(const s of sorted){
   if(!s.lat)continue;
   const [x,y]=screen(project(s));
   if(x< -30||x>w+30||y< -10||y>h+50)continue;
   const g=groups.find(a=>Math.abs(a.x-x)<46&&Math.abs(a.y-y)<44);
   if(g)g.shops.push(s);else groups.push({x,y,baseX:x,baseY:y,shops:[s]});
  }
  if(active()&&mode==='list')revealCoveredPin(groups,tray);
  layer.replaceChildren(...groups.map(({x,y,shops},k)=>{
   const b=document.createElement('button'),s=shops[0],count=shops.length;
   b.dataset.eat=k;b.className='mealPin '+s.type+(s.id===current&&active()?' selectedMeal':'');
   b.style.left=Math.round(x)+'px';b.style.top=Math.round(y)+'px';
   b.title=b.ariaLabel=shops.map(title).join('、');
   b.innerHTML=count>1?'<b>'+count+'</b>':dish(s.type);
   return b;
  }));
  drawGuideLeaders(layer,groups);
  return groups;
 }
 layer.onclick=e=>{
  const button=e.target.closest('[data-eat]');if(!button)return;
  const shops=groups[+button.dataset.eat].shops;
  if(shops.length===1)return start(shops[0].id);
  if(!active()){mode='list';resetSearch();open()}
  // Shops in the same building can share a pin even at maximum zoom.
  const samePoint=shops.every(s=>s.lat===shops[0].lat&&s.lng===shops[0].lng);
  if(samePoint||unit*zoom>=5.99){go('list','');listItems(shops);el('mealList').scrollTop=0;return}
  fit(shops,6,unit*zoom*1.5);
 };
 function go(modeName,id=current){
  mode=modeName;current=id;last='';render();mark();draw();
 }
 function leave(){
  camera.reset();
  picker.hidden=true;app.classList.remove('foodPicking');mode='list';current='';last='';draft=null;resetSearch();
 }
 function back(){
  if(mode==='pick'){go('edit');return true}
  if(mode==='edit'){go(current?'detail':'list');return true}
  if(mode==='detail'){camera.back();go('list','');return true}
  return false;
 }
 function header(text){
  return `<div class="tray-head">${mode!=='list'?tagged('foodBack','next',t('返回','Back'),'mealBack'):''}
    <h2>${text}</h2>${mode==='list'?guideFitButton('mealCount',i,t):''}
    ${mode==='edit'?tagged('exit','close',t('關閉','Close')):
     `<button data-do="exit" class="showPins" title="${t('收起清單，保留美食標記','Keep food pins on the map')}">${i('map')}${t('地圖','Map')}</button>
     ${tagged('hideFood','close',t('關閉美食圖層','Close food layer'))}`}</div>`;
 }
 const badge=s=>`<span class="mealBadge ${s.type}">${dish(s.type)}</span>`;
 function mapsLink(s){
  const label=t('到 Google Maps 看評分和路線','Ratings & directions on Google Maps');
  return `<a class="mealMap" href="${escape(link(s))}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">
    <svg viewBox="0 0 24 24" aria-hidden="true">
     <path fill="#34a853" d="M12 23c-1.1 0-1.1-2.2-3.5-5.2C6.3 15 4 12.7 4 9a8 8 0 1 1 16 0c0 3.7-2.3 6-4.5 8.8C13.1 20.8 13.1 23 12 23Z"/>
     <path fill="#fbbc04" d="M6.6 15.3C5.1 13.3 4 11.4 4 9a8 8 0 0 1 12.9-6.3Z"/>
     <path fill="#4285f4" d="M4.2 10.7A8 8 0 0 1 16.9 2.7L12 9 9.6 6.9Z"/>
     <path fill="#ea4335" d="M7.1 2.7A8 8 0 0 1 16.9 2.7L12 9Z"/>
     <circle cx="12" cy="9" r="3.2" fill="white"/>
    </svg></a>`;
 }
 function listItems(items=[...rows.values()]){
  const q=searchKey(filter);
  const list=camera.nearby(items.filter(s=>{
   const collection=collectionFor(s);
   if(category&&s.type!==category&&collection!==category)return false;
   if(!q)return true;
   const entry=editorial.get(s.id);
   const fields=[s.name,s.en,s.address,s.addressEn,s.review,...types[s.type],...(categories[collection]||[]),
    entry?.review,entry?.aliases,...(entry?.note||entry?.pick||[])];
   return fields.some(value=>value&&searchKey(value).includes(q));
  }));
  matches=q||category?list:null;last='';
  el('mealCount').parentElement.disabled=!list.some(s=>s.lat);
  el('mealCount').textContent=list.length+' '+t('間','spots');
  el('mealList').innerHTML=list.map(s=>`<button data-shop="${s.id}">${badge(s)}
    <span><strong>${escape(title(s))}</strong><small>${escape(address(s)||types[s.type][language.english?1:0])}</small></span>
    ${s.lat?s.rating?`<b>${stars(s)}</b>`:i('next',15):`<b>${t('待定位','Pin')}</b>`}</button>`).join('')||
    `<p class="hint">${q||category?t('找不到這間店','No matching spots'):t('加入第一間心水小店','Add a favourite spot')}</p>`;
 }
 function applySearch(){
  filter=el('mealFilter').value;category=el('mealCategory').value;
  listTop=el('mealList').scrollTop=0;
  listItems();mark();
 }
 // Only the original guide listing can supply pictures. An edited review is
 // fine, but an imported or repurposed listing must not inherit a gallery.
 function photosFor(s){
  return originalListing(s)?foodPhotos[s.id]||[]:[];
 }
 function dishImage(photo,full=false){
  const src='cards/dishes/'+photo.file;
  if(!photo.frame)return `<img src="${src}" alt="" draggable="false">`;
  // Keep the source post intact. Clip to the individual photo even in
  // letterboxed view, where the outer SVG can be wider than its viewBox.
  const [sw,sh,x,y,w,h]=photo.frame;
  return `<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${full?'meet':'slice'}">
   <svg width="${w}" height="${h}" overflow="hidden"><image x="-${x}" y="-${y}" width="${sw}" height="${sh}" href="${src}"/></svg>
  </svg>`;
 }
 function gallery(s){
  const photos=photosFor(s);
  if(!photos.length)return '';
  if(!photos[0].file){
   const items=photos.map(p=>{
    const label=escape(t(...p.label));
    return p.url?`<a href="${escape(p.url)}" target="_blank" rel="noopener noreferrer" title="${escape(p.credit)}">${label} ↗</a>`:`<span>${label}</span>`;
   });
   return `<div class="mealSources"><strong>${t('菜式','Dishes')}</strong>${items.join('')}</div>`;
  }
  const preview=photos.slice(0,3);
  return `<div class="mealPhotos" role="group" aria-label="${t('菜式相片','Dish photos')}">`+
   preview.map((photo,n)=>`<button data-dish="${n}" aria-haspopup="dialog" aria-label="${escape(t(...photo.label))} · ${n+1} / ${photos.length}">
    ${dishImage(photo)}${n===preview.length-1?`<span aria-hidden="true">${i('photo',14)}${photos.length}</span>`:''}</button>`).join('')+'</div>';
 }
 function openPhoto(s,index){
  const photos=photosFor(s),dialog=el('dishViewer');
  if(!photos[index]?.file)return;
  dialog.innerHTML=`<div class="dishTop"><strong id="dishShop">${escape(title(s))}</strong>
    <button autofocus aria-label="${t('關閉相片','Close photos')}">${i('close',22)}</button></div>
   <div class="dishStage"></div>
   <div class="dishBottom">
    <button data-step="-1" aria-label="${t('上一張','Previous photo')}">${i('left',24)}</button>
    <div aria-live="polite" aria-atomic="true"></div>
    <button data-step="1" aria-label="${t('下一張','Next photo')}">${i('next',24)}</button>
   </div>`;
  const stage=dialog.querySelector('.dishStage'),caption=dialog.querySelector('[aria-live]');
  function show(step){
   index=(index+step+photos.length)%photos.length;
   const photo=photos[index],source=escape(photo.credit);
   const credit=photo.url?`<a href="${escape(photo.url)}" target="_blank" rel="noopener noreferrer">${source} ↗</a>`:source;
   stage.innerHTML=dishImage(photo,true);
   caption.innerHTML=`<strong>${escape(t(...photo.label))}</strong> <span>${index+1} / ${photos.length}</span>
    <small>${photo.brand?t('分店未核實','Branch unconfirmed')+' · ':''}${credit}</small>`;
  }
  dialog.onclick=e=>{
   const button=e.target.closest('button');
   if(button?.dataset.step)show(Number(button.dataset.step));
   else if(button||e.target===dialog)dialog.close();
  };
  dialog.onkeydown=e=>{
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.preventDefault();show(e.key==='ArrowLeft'?-1:1);
  };
  let touch;
  stage.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};
  stage.ontouchend=e=>{
   if(!touch)return;
   const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
   touch=null;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)show(dx<0?1:-1);
  };
  show(0);dialog.showModal();
 }
 function guideNote(entry){
  const body=entry?.note||entry?.pick;
  if(!body)return '';
  const label=entry.pick?t('清單推薦','List pick'):t('食客筆記','Diner notes');
  const branch=entry.referenceBranch?'<small>'+t('參考分店','Example branch')+'</small>':'';
  return '<div class="mealNote diner"><div><strong>'+label+'</strong>'+branch+'</div><p>'+escape(t(...body))+'</p>'+
   (entry.notice?'<p class="mealNotice">'+escape(t(...entry.notice))+'</p>':'')+'</div>';
 }
 function render(){
  const s=rows.get(current),editor=editorial.get(current);
  tray.dataset.tool='food';tray.hidden=mode==='pick';picker.hidden=mode!=='pick';
  app.classList.toggle('foodPicking',picking());
  if(mode==='pick'){
   picker.innerHTML=`<div class="pickTarget">${i('pin')}</div><div class="pickBar">
     <span>${t('拖動地圖，對準店舖','Move the map under the pin')}</span>
     <button data-meal="nearby">${i('search',16)}${t('找地標','Search')}</button>
     <button data-meal="cancel">${t('取消','Cancel')}</button>
     <button class="primary" data-meal="locate">${t('選擇此處','Set pin')}</button></div>`;
   return;
  }
  if(mode==='list'){
   const available=new Set([...rows.values()].flatMap(s=>[s.type,collectionFor(s)]));
   if(!available.has(category))category='';
   tray.innerHTML=header(t('美食地圖','Food map'))+`<div class="mealSearch">${i('search')}<input type="search" id="mealFilter" placeholder="${t('店名、菜式、地區','Spot, dish or area')}" aria-label="${t('搜尋美食','Search food')}">
    <select id="mealCategory" aria-label="${t('類別','Category')}"><option value="">${t('全部','All')}</option>
    ${Object.keys(categories).filter(k=>available.has(k)).map(k=>`<option value="${k}">${t(...categories[k])}</option>`).join('')}</select></div>
    <div id="mealList"></div>
    <div class="mealFoot"><button class="primary" data-meal="add">${i('plus',16)}${t('加店','Add spot')}</button>
    <button data-meal="import">${t('匯入','Import')}</button><button data-meal="export">${t('匯出','Export')}</button></div>
    <input hidden type="file" id="mealFile" accept=".csv,.json">
    <p class="mealFine">${t('新增和修改只儲存在這個瀏覽器。','Edits are saved in this browser only.')}</p>`;
   el('mealFilter').value=filter;el('mealFilter').oninput=applySearch;
   el('mealCategory').value=category;el('mealCategory').onchange=applySearch;
   el('mealFile').onchange=e=>importList(e.target.files[0]);
   listItems();el('mealList').scrollTop=listTop;
  }else if(mode==='detail'&&s){
   tray.innerHTML=header(t('美食地圖','Food map'))+`<div class="mealTitle">${badge(s)}
     <div><h3>${escape(title(s))}</h3><small>${escape(address(s)||t(...types[s.type]))}</small></div>
     ${mapsLink(s)}</div>
     ${gallery(s)}
     ${guideNote(editor)}
     ${editor?.review||editor?.rating?`<div class="mealNote curated"><div><strong>${t('私心推介','Editor’s pick')}</strong><b>${stars(editor)}</b></div>
     ${editor.review?`<p>${escape(editor.review)}</p>`:''}</div>`:''}
     <div class="mealNote${s.review||s.rating?'':' emptyReview'}"><div><strong>${t('我的食評','My review')}</strong><b>${stars(s)}</b></div>
     ${s.review?`<p>${escape(s.review)}</p>`:''}
     <button data-meal="edit">${s.review||s.rating?t('編輯店舖與食評','Edit spot & review'):t('寫食評','Write a review')} ${i('next')}</button></div>
     <div id="mealRating"></div>
     ${!s.lat?`<button class="mealLocate" data-meal="pin">${t('標記位置','Set a pin')}</button>`:''}`;
   showGoogleRating(el('mealRating'),s.placeId);
  }else if(mode==='edit')editForm();
  tray.scrollTop=0;
 }

 function editForm(){
  const field=(k,label,placeholder='')=>`<label>${label}<input name="${k}" value="${escape(draft[k]||'')}"
   placeholder="${placeholder}" maxlength="${k==='url'?4096:200}" ${k==='name'?'required':''}></label>`;
  tray.innerHTML=header(current?t('編輯小店','Edit spot'):t('加入小店','Add a spot'))+
  `<form id="mealForm">
   ${field('name',t('店名','Name'))}
   <fieldset><legend>${t('我的評分','My rating')}</legend>
    <div class="mealStars">${[1,2,3,4,5].map(n=>`<button type="button" data-stars="${n}" aria-label="${n} / 5">★</button>`).join('')}
    <button type="button" data-stars="0">${t('清除','Clear')}</button></div></fieldset>
   <label>${t('我的食評','My review')}<textarea name="review" maxlength="1600" placeholder="${t('記低想再食的菜式…','What would you order again?')}">${escape(draft.review)}</textarea></label>
   ${field('address',t('地址或分店','Address or branch'))}
   <button type="button" data-meal="pin">${i('pin')}${draft.lat?t('更改地圖位置','Adjust map pin'):t('在地圖上選點','Pick on map')}</button>
   <details ${!current?'open':''}><summary>${t('Google Maps 及其他資料','Google Maps & details')}</summary>
    ${field('url',t('Google Maps 分享連結','Google Maps share link'),'https://maps.app.goo.gl/…')}
    ${field('placeId','Google Place ID','ChIJ…')}
    <label>${t('類別','Category')}<select name="type">${Object.keys(types).map(k=>`<option value="${k}" ${k===draft.type?'selected':''}>${t(...types[k])}</option>`).join('')}</select></label>
    ${field('en',t('英文店名','English name'))}${field('addressEn',t('英文地址','English address'))}
    <div class="mealCoords">${field('lat',t('緯度','Latitude'))}${field('lng',t('經度','Longitude'))}</div>
   </details>
   <p class="mealFine">${t('只儲存在這個瀏覽器，可隨時匯出。','Saved in this browser. Export a copy anytime.')}</p>
   <div class="mealFoot">${current?`<button type="button" data-meal="remove">${t('移除','Remove')}</button>`:''}
   <button class="primary" type="submit">${t('儲存','Save')}</button></div>
  </form>`;
  const form=el('mealForm');
  form.oninput=e=>{if(e.target.name)draft[e.target.name]=e.target.value};
  form.onsubmit=e=>{
   e.preventDefault();
   let s;
   try{s=parse(draft)}catch(err){return notify(({
    name:t('請輸入店名','Enter a name'),url:t('請使用 Google Maps 分享連結','Use a Google Maps link'),
    placeId:t('請核對 Place ID','Check the Place ID'),coords:t('請核對香港經緯度','Check the Hong Kong coordinates')
   })[err.message]||t('請核對輸入資料','Check the details'))}
   if(!s.lat&&(!current||rows.get(current)?.lat))return choosePoint();
   const id=current||newId();s.id=id;
   state.changes[id]=s;rows.set(id,s);
   if(!current)resetSearch();else if(matches)matches=matches.map(item=>item.id===id?s:item);
   persist();changed();draft=null;go('detail',id);focusShop(s);
  };
  updateStars();
 }
 function updateStars(){
  for(const button of tray.querySelectorAll('[data-stars]')){
   const n=Number(button.dataset.stars);
   button.classList.toggle('lit',n>0&&n<=draft.rating);
   button.setAttribute('aria-pressed',String(n===draft.rating));
  }
 }
 function choosePoint(){
  if(mode!=='edit')draft={...rows.get(current)};
  const s=validPoint(draft)?draft:point();
  go('pick');
  frame(...project(s),Math.max(unit*zoom,1.2));
 }
 const newId=()=>'spot-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
 function remove(){
  const s=rows.get(current);
  if(!confirm(t('從這個瀏覽器的清單移除「','Remove from this browser: ')+title(s)+t('」？','?')))return;
  if(base.has(current))state.changes[current]=null;else delete state.changes[current];
  rows.delete(current);persist();draft=null;resetSearch();go('list','');
 }
 function exportList(){
  const body=JSON.stringify({places:[...rows.values()]},null,2);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'application/json'}));
  a.download='Pixel-Hong-Kong-Food.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
 }
 async function importList(file){
  if(!file)return;
  try{
   if(file.size>5*1024*1024)throw Error('large');
   const items=read(await file.text());
   if(!Array.isArray(items)||items.length>5000)throw Error('data');
   const match=s=>[s.name,s.address].map(searchKey).join('|');
   const seen=new Map([...rows].map(([id,s])=>[match(s),id]));
   let skipped=0,count=0;
   for(const item of items){
    let s;
    try{s=parse(item)}catch{skipped++;continue}
    const known=typeof item.id==='string'&&rows.has(item.id)&&searchKey(rows.get(item.id).name)===searchKey(s.name);
    const found=seen.get(match(s))||(known&&item.id),id=found||newId();
    if(found){
     const prev=rows.get(id);
     // Restore missing notes/pins from backup, never overwrite a personal review.
     s={...prev,review:prev.review||s.review,rating:prev.rating||s.rating,
      lat:prev.lat||s.lat,lng:prev.lng||s.lng,url:prev.url||s.url,placeId:prev.placeId||s.placeId};
     if(JSON.stringify(prev)===JSON.stringify(s)){skipped++;continue}
    }
    s.id=id;state.changes[id]=s;rows.set(id,s);seen.set(match(s),id);count++;
   }
   resetSearch();last='';
   const ok=persist();changed();
   if(active()&&mode==='list'){render();mark()}
   if(ok)notify(t(`已匯入 ${count} 間，略過 ${skipped} 間`,`${count} imported · ${skipped} skipped`));
  }catch{notify(t('請選擇含店名的 CSV 或 JSON 清單','Choose a CSV or JSON list with names'))}
  if(el('mealFile'))el('mealFile').value='';
 }
 tray.addEventListener('click',e=>{
  if(!active())return;
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.do==='foodBack')return back();
  if(b.dataset.do==='guideFit')return fit(matches||[...rows.values()]);
  if(b.dataset.shop)return start(b.dataset.shop);
  if(b.hasAttribute('data-dish'))return openPhoto(rows.get(current),Number(b.dataset.dish));
  if(b.dataset.stars){draft.rating=+b.dataset.stars;updateStars();return}
  switch(b.dataset.meal){
   case 'add':draft={name:'',rating:0,review:'',type:'other'};go('edit','');el('mealForm').elements.name.focus();break;
   case 'edit':draft={...rows.get(current)};go('edit');break;
   case 'pin':choosePoint();break;
   case 'remove':remove();break;
   case 'export':exportList();break;
   case 'import':el('mealFile').click();break;
  }
 });
 picker.onclick=e=>{
  const action=e.target.closest('button')?.dataset.meal;
  if(action==='nearby')el('lookup').click();
  if(action==='locate'){
   if(!validPoint(point()))return notify(t('請選擇香港境內的位置','Select a spot in Hong Kong'));
   Object.assign(draft,point());go('edit');
   el('mealForm').querySelector('[type=submit]').focus();
  }else if(action==='cancel')back();
 };
 return {titles:()=>Array.from(rows.values(),title),count:()=>rows.size,picking,padding,start,render,draw,back,leave};
}
