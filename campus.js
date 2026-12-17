'use strict';

// Geometries and map positions share the same local projection as the atlas.
// SVG does the hit testing, so roofs remain interactive at fractional zoom.
function makeCampus({t,i,escape,screen,frame,enabled,enter}){
 const types={
  college:['書院','College','book'],area:['校園分區','Campus area','map'],sight:['校園地標','Landmark','camera'],
  teach:['教學樓','Teaching','book'],library:['圖書館','Library','book'],
  arts:['藝文','Arts','photo'],life:['校園生活','Campus life','pin'],
  research:['科研','Research','grid'],sport:['體育','Sports','star']
 };
 const areas={main:['大學本部','Central Campus'],station:['大學站一帶','University Station']};
 const collegeCodes={na:'NA',cc:'CC',uc:'UC',shaw:'Shaw',wys:'WYS',lws:'LWS',cw:'CWC',mo:'MC',shho:'SHHO'};
 // Pin positions, optional minimum zoom and shorter labels. The rest of the
 // buildings are still addressable directly by their silhouettes and search.
 const anchors={
  harmony:[2436,-7694,0,'合一亭','Pavilion of Harmony'],
  lake:[2394,-7179,0,'未圓湖','Lake Ad Excellentiam'],
  mall:[2072,-7515,0,'百萬大道','University Mall'],
  na:[2264,-7717],cc:[2167,-7233],uc:[1954,-7667],shaw:[1504,-7826],
  cw:[2065,-8005],wys:[1650,-7731],lws:[1820,-7795],mo:[2492,-7482],shho:[2440,-7409],
  chapel:[2120,-7227,.75,'崇基禮拜堂','Chapel'],gate:[1945,-7516,.93,'仲門','The Gate'],
  concourse:[2266,-7654,1.45,'圓形廣場','Concourse'],ccGate:[2306,-6967,.85],
  culture:[1968,-7436,1.55],smallMall:[2220,-7685,2.25],
  yia:[2564,-7253,.83,'康本國際學術園','YIA'],library:[1896,-7530,1.45],
  naLib:[2286,-7682,2.4],sirrun:[2138,-7571,1.9],museum:[2032,-7482,2.3,'文物館','Art Museum'],
  science:[2232,-7518,1.65],ccLib:[2300,-7265,2.1],wmy:[2625,-7290,2.6],arc:[2634,-7245,2.8],
  ucLib:[1883,-7634,1.85],khb:[1726,-7520,1.7],bfc:[1926,-7426,1.8]
 };
 const schools=Object.entries(campusSchools).map(([id,school])=>({
  ...school,id,keys:[id,school.zh,school.short,...school.aliases].map(guideSearchKey)
 }));
 for(const {id,pins=[]} of schools){
  for(const [place,min,zh,en,x,y] of pins)anchors[id+'-'+place]=[x,y,min,zh,en];
 }
 const items=new Map(campusPlaces.map(([id,zone,type,code,zh,en,copy,copyEn,alias=''])=>{
  const school=schools.find(s=>id.startsWith(s.id+'-'))||schools[0];
  const keys=[zh,en,code,...alias.split(' ')].filter(Boolean).map(guideSearchKey);
  return [id,{id,school,zone,type,code,zh,en,copy,copyEn,keys}];
 }));
 const name=o=>t(o.zh,o.en);
 const district=o=>o.type==='college'||o.type==='area';
 let active=schools[0];
 function lookup(q){
  const key=guideSearchKey(q);
  if(key.length<2)return [];
  const exact=schools.find(s=>s.keys.includes(key));
  if(exact)return [{id:'cu:'+exact.id,school:exact,zh:exact.zh+' · 校園漫遊',en:exact.en+' · Campus walk'}];
  // Longest prefix wins, e.g. HKUST before HKU. Preserve full building names
  // such as 香港大學美術博物館 while allowing short searches like 港大 MB.
  let prefix='',school;
  for(const s of schools)for(const k of s.keys){
   if(k.length>prefix.length&&key.startsWith(k)){school=s;prefix=k}
  }
  const term=key.slice(prefix.length);
  const rank=k=>k===key||k===term?0:k.startsWith(term)?1:k.includes(term)&&term.length>1?2:3;
  return [...items.values()].filter(o=>!school||o.school===school)
   .map(o=>({id:'cu:'+o.id,school:o.school,zh:o.zh,en:o.en,rank:Math.min(...o.keys.map(rank))}))
   .filter(o=>o.rank<3).sort((a,b)=>a.rank-b.rank||
     (root&&!root.hidden?Number(b.school===active)-Number(a.school===active):0)).slice(0,5);
 }
 let root,group,halo,card,controls,current,locked=false,press,signature='',pins=[],english,mini;
 const ns='http://www.w3.org/2000/svg';
 function mount(){
  root=document.createElement('div');root.id='cuCampus';
  root.innerHTML=`<svg class="cu-map" xmlns="${ns}"><g><g class="cu-shapes"></g><g class="cu-halo" aria-hidden="true"><path/><path/></g></g></svg>
   <div class="cu-labels"></div><div class="cu-controls"></div><section class="cu-card" hidden></section>`;
  view.insertBefore(root,markers);
  group=root.querySelector('.cu-map>g');halo=root.querySelector('.cu-halo');
  card=root.querySelector('.cu-card');controls=root.querySelector('.cu-controls');
  // Larger districts go first. Buildings take precedence over a district,
  // and small landmarks (notably The Gate) over the area they sit inside.
  const ground=new Set(['mall','hku-garden','hkust-piazza','polyu-lam','polyu-plaza','polyu-memorial']);
  function order(o){
   if(district(o))return 0;
   if(ground.has(o.id))return 1;
   // Small targets obscured by taller roofs in the oblique projection.
   if(o.id==='hku-visitor'||o.id==='hkbu-gate'||o.school.id==='cuhk'&&o.type==='sight')return 3;
   return 2;
  }
  const sorted=Object.keys(campusShapes).map(id=>items.get(id)).sort((a,b)=>order(a)-order(b));
  for(const o of sorted){
   const node=document.createElementNS(ns,'path');
   node.dataset.cu=o.id;node.setAttribute('d',campusShapes[o.id]);node.setAttribute('role','button');
   group.firstElementChild.append(node);o.node=node;
  }
  for(const o of sorted){
   const {x,y,width,height}=o.node.getBBox();
   o.bounds={x:x+width/2,y:y+height/2,width,height};
  }
  for(const id of Object.keys(anchors)){
   const button=document.createElement('button');
   button.dataset.cu=id;button.className='cu-label '+items.get(id).type;
   root.querySelector('.cu-labels').append(button);items.get(id).button=button;
  }
  root.addEventListener('keydown',e=>{
   const o=target(e);
   if(!o||!['Enter',' '].includes(e.key))return;
   e.preventDefault();select(o,true);
  });
  root.addEventListener('focusin',e=>{
   const o=target(e);
   if(o&&e.target.matches(':focus-visible'))select(o,false);
  });
  root.addEventListener('focusout',e=>{if(!locked&&target(e))dismiss()});
  root.addEventListener('click',e=>{
   if(e.target.closest('[data-cu-close]')){dismiss();view.focus({preventScroll:true})}
   else if(e.target.closest('[data-cu-fit]'))visit(active.id);
   else if(e.target.closest('[data-cu-find]'))el('lookup').click();
   else if(e.target.closest('[data-cu-zoom]')&&current)visit(current.id);
   else if(!e.detail&&target(e))select(target(e),true);
  });
  view.addEventListener('pointermove',e=>{
   if(root.hidden)return;
   if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>5)press=null;
   if(locked||e.buttons||e.pointerType==='touch')return;
   const o=target(e);
   if(o!==current)select(o,false,e);
  });
  view.addEventListener('pointerleave',()=>{if(!locked)dismiss()});
  view.addEventListener('pointerdown',e=>{
   if(root.hidden||e.button!==0||e.target.closest('.cu-card,.cu-controls,.zoom,.credit,#open-nav,#lookup'))return;
   // The viewer captures pointers for panning. Remember the original hit,
   // but abandon it as soon as a pan or a second touch changes the view.
   press=e.isPrimary?{o:target(e),x:e.clientX,y:e.clientY,id:e.pointerId}:null;
  });
  view.addEventListener('pointercancel',()=>{press=null});
  view.addEventListener('pointerup',e=>{
   if(!press||press.id!==e.pointerId)return;
   const {o,x,y}=press;press=null;
   if(Math.hypot(e.clientX-x,e.clientY-y)>5)return;
   if(!o||locked&&current===o)dismiss();
   else select(o,true,e);
  });
 }
 function target(e){return items.get(e.target.closest('[data-cu]')?.dataset.cu)}
 function translate(){
  english=language.english;
  controls.innerHTML=`<button data-cu-fit aria-label="${t('查看'+active.short+'校園全圖','Show the whole '+active.en+' campus')}">${i('map',17)}${t(active.short+'校園',active.en)}${i('fit',15)}</button>
   <span>${matchMedia('(hover:hover)').matches?t('移到建築上查看，點一下固定','Hover to explore · Click to pin'):t('輕觸校園地點','Tap a campus place')}</span>
   <button data-cu-find aria-label="${t('搜尋地點或教室代號','Search places or building codes')}">${i('search',17)}</button>`;
  for(const o of items.values()){
   o.node.setAttribute('aria-label',name(o));
   if(!o.button)continue;
   const [,,,zh,en]=anchors[o.id];
   o.button.setAttribute('aria-label',name(o));
   const icon=district(o)?types[o.type][2]:o.type==='sight'?'camera':'pin';
   const label=mini&&o.type==='college'?t(o.zh.slice(0,-2),collegeCodes[o.id]):zh?t(zh,en):name(o);
   o.button.innerHTML=i(icon,15)+`<span>${escape(label)}</span>`;
  }
 }
 function dismiss(){
  press=null;
  if(!current)return false;
  current.button?.classList.remove('lit');
  current.node.setAttribute('aria-pressed','false');
  current=null;locked=false;card.hidden=true;halo.style.display='none';
  return true;
 }
 function photo(o){
  if(!campusPhotos[o.id])return '';
  const [zh,en,file,author,url,licence]=campusPhotos[o.id];
  return `<figure class="cu-photo">
   <img alt="${t(zh,en)}" src="cards/${file}.webp">
   <figcaption><a href="${escape(url)}" target="_blank" rel="noopener">${escape(author)}</a> ·
   <a href="${escape(licence)}" target="_blank" rel="noopener">${sightPhotoLicence(licence,t)} ↗</a></figcaption></figure>`;
 }
 function select(o,pin,event){
  if(!o){dismiss();return}
  if(current!==o)dismiss();
  current=o;locked=pin;
  o.node.setAttribute('aria-pressed',String(pin));
  o.button?.classList.add('lit');
  halo.style.display='';halo.classList.toggle('district',district(o));
  for(const p of halo.children)p.setAttribute('d',campusShapes[o.id]);
  const [zh,en,icon]=types[o.type],isCollege=o.type==='college';
  const area=isCollege?t('中大書院','CUHK College'):o.type==='area'?t(o.school.short,o.school.en):
   areas[o.zone]?t(...areas[o.zone]):name(items.get(o.zone));
  const badge=isCollege?t(o.code+' 年創立','Est. '+o.code):t(zh,en);
  const canZoom=unit*zoom<detailScale(o)*.88;
  card.classList.toggle('pinned',pin);
  card.innerHTML=`<div class="cu-type">${i(icon,15)}${area}<span>·</span>${badge}
   ${pin?`<button data-cu-close aria-label="${t('關閉','Close')}">${i('close',16)}</button>`:''}</div>
   <h3>${escape(name(o))}${o.code&&!isCollege?`<b>${o.code}</b>`:''}</h3>
   <small>${escape(t(o.en,o.zh))}</small>
   ${pin?photo(o):''}
   <p>${escape(t(o.copy,o.copyEn))}</p>
   ${pin&&canZoom?`<button data-cu-zoom>${i('plus',15)}${isCollege?t('放大書院','Zoom to college'):t('放大查看','Zoom in')}</button>`:''}`;
  card.hidden=false;
  const rect=view.getBoundingClientRect(),hit=o.node.getBoundingClientRect();
  const px=event?event.clientX-rect.left:hit.left-rect.left+hit.width/2;
  const py=event?event.clientY-rect.top:hit.top-rect.top+hit.height/2;
  // Keep the popup on one side of the whole roof, not under the cursor.
  const width=card.offsetWidth,height=card.offsetHeight;
  const label=o.button&&!o.button.hidden?o.button.getBoundingClientRect():hit;
  const left=Math.min(hit.left,label.left)-rect.left,right=Math.max(hit.right,label.right)-rect.left;
  const phone=w<660&&h>440;
  const centerX=(w-width)/2;
  const top=hit.top-rect.top, bottom=top+hit.height;
  const min=h>440?76:10, max=Math.max(10,h-height-(h>440?112:10));
  // Prefer the outer side of the pin so the rest of the campus stays visible.
  const fitsLeft=left>width+16,fitsRight=right+width+16<w;
  let x;
  if(fitsLeft&&(px<w/2||!fitsRight))x=left-width-16;
  else if(fitsRight)x=right+16;
  else x=px+width+32<w?px+18:px-18-width;
  let y=py-height*.47;
  if(h<=440){
   // Landscape phones keep navigation in the bottom-left corner.
   const onLeft=px>w/2;
   x=onLeft?12:w-width-12;
   y=onLeft?clamp(y,58,h-height-100):(h-height)/2;
  }else if(phone){
   x=centerX;y=py>h/2?min:max;
  }else if(!fitsLeft&&!fitsRight){
   if(bottom+16<=max){x=centerX;y=bottom+16}
   else if(top-height-16>=min){x=centerX;y=top-height-16}
  }
  card.classList.toggle('low',h<=440||phone&&y===max);
  card.style.left=clamp(x,10,w-width-10)+'px';
  card.style.top=clamp(y,min,max)+'px';
 }

 function draw(){
  const scale=unit*zoom;
  const x0=cx-X0,y0=cy-Y0;
  const visible=scale>=.22&&enabled()&&schools.some(({bounds:[l,t,r,b]})=>
   x0+w/2/scale>=l&&x0-w/2/scale<=r&&y0+h/2/scale>=t&&y0-h/2/scale<=b);
  if(!visible){
   if(root&&!root.hidden){dismiss();root.hidden=true;signature='';pins=[];app.classList.remove('campus-active')}
   return pins;
  }
  const key=[cx,cy,scale,w,h,language.english,mapOnly,labels].join('/');
  if(signature===key)return pins;
  const changingLanguage=english!==language.english;
  const keep=locked&&changingLanguage?current:null;
  if(!root)mount();
  dismiss();root.hidden=false;signature=key;
  const tight=scale<.4;
  const [x,y]=screen([0,0]);
  group.setAttribute('transform',`translate(${x} ${y}) scale(${scale})`);
  // Keep the header off neighbouring districts. Two campuses may appear
  // near opposite edges of a large viewport. Fit the one under its centre.
  const centered=mapOnly&&[...items.values()].find(({bounds:{x,y,width,height}})=>
   Math.abs(x0-x)<width/2+65&&Math.abs(y0-y)<height/2+65)?.school;
  const inside=!!centered;
  if(changingLanguage||mini!==tight||centered&&active!==centered){
   if(centered)active=centered;
   mini=tight;translate();
  }
  controls.hidden=!inside||h<400;
  app.classList.toggle('campus-active',inside);
  const compact=w<660||scale<.52;
  root.classList.toggle('compact',compact);
  pins=[];
  for(const [id,[a,b,min=0]] of Object.entries(anchors)){
   const o=items.get(id),button=o.button;
   const [u,v]=screen([a??o.bounds.x,b??o.bounds.y]);
   const radius=pinRadius(button.textContent,compact)+(compact&&o.type==='college'&&w<=660?-10:compact?-3:5);
   const fitsAt=mid=>mid>18&&mid<h-18&&(controls.hidden||mid>87||Math.abs(w/2-u)>radius+183)
    &&(mid<h-122||Math.abs(w/2-u)>radius+288||h<=440&&u-radius>w*.53)
    &&!pins.some(p=>Math.abs(p.x-u)<p.radius+radius+4&&Math.abs(p.mid-mid)<(compact?30:37));
   const dy=compact?20:23;
   const below=!fitsAt(v-dy);
   const fits=labels&&scale>=min&&u>=radius+2&&u<w-radius-2&&v>6&&v<h-6
    &&(!below||fitsAt(v+dy));
   button.hidden=!fits;
   if(fits){
    button.classList.toggle('below',below);
    button.style.left=u+'px';button.style.top=v+'px';pins.push({x:u,y:v,radius,mid:v+(below?dy:-dy)});
   }
  }
  for(const o of items.values()){
   const [u,v]=screen([o.bounds.x,o.bounds.y]);
   const visible=u>0&&v>0&&u<w&&v<h;
   const tab=visible&&(!o.button||o.button.hidden)?0:-1;
   if(o.node.tabIndex!==tab)o.node.tabIndex=tab;
  }
  if(keep)select(keep,true);
  return pins;
 }
 function detailScale(o){
  if(district(o))return clamp(Math.min((w-(w>850?386:40))/(o.bounds.width+24),(h-205)/(o.bounds.height+60)),.4,2.7);
  return Math.min(3.6,Math.max(1.6,w/380));
 }
 function visit(id){
  const o=items.get(id);
  const school=schools.find(s=>s.id===id);
  if(!school&&!o)return;
  enter();
  // Only explicit navigation changes the camera. Hover and tap never do.
  if(!o){
   const [x,y,width,height]=school.view;
   const fit=clamp(Math.min((w-58)/width,(h-(h<=440?118:220))/height),.23,1.6);
   frame(x,y,fit);
  }else{
   if(!root)mount();
   const scale=detailScale(o);
   const x=o.bounds.x,y=o.bounds.y;
   const side=district(o)&&w>850?162:w>=660||h<=440?78:0;
   frame(x+side/scale,y+(w<660&&h>440?75:0)/scale,scale);
   select(o,true);
  }
 }
 return {draw,visit,lookup,dismiss};
}
