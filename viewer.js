'use strict';
const el=id=>document.getElementById(id),view=el('viewport');
const app=el('app'),slot=el('map-slot'),menu=el('open-nav');
const navigation=[el('top-nav'),el('places-nav')];
// Retain a compact, linked attribution when the navigation is offscreen.
view.append(document.querySelector('aside .credit').cloneNode(true));
const buttons=[...document.querySelectorAll('[data-place]')];
const W=76800,H=38784,clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),X0=41088,Y0=21120;
const districts=new Map([["K","荃灣","Tsuen Wan",-8830,-3650,9300,5100],["L","屯門","Tuen Mun",-23200,-5210,12000,8400],["M","元朗","Yuen Long",-17470,-10080,15720,9030],["N","北","North",-2490,-14900,19950,9190],["P","大埔","Tai Po",-310,-10200,12400,7370],["Q","西貢","Sai Kung",12320,-1360,16320,13400],["R","沙田","Sha Tin",1490,-5130,10340,6890],["S","葵青","Kwai Tsing",-7886,-1563,8137,6354],["T","離島","Islands",-12872,7741,54600,15327],["A","中西","Central & Western",-4650,4440,6170,3210],["B","灣仔","Wan Chai",-659,4670,4130,2950],["C","東","Eastern",3730,4470,7350,3670],["D","南","Southern",200,8140,14900,7480],["E","油尖旺","Yau Tsim Mong",-2210,1950,3700,3460],["F","深水埗","Sham Shui Po",-3710,-86,5080,3150],["G","九龍城","Kowloon City",492,924,4110,4120],["H","黃大仙","Wong Tai Sin",1230,-1002,4400,2380],["J","觀塘","Kwun Tong",4050,1610,4920,4430]].map(r=>[r[0],r]));
const entries=new Map(directory.map(r=>[r[0],r])),featured=directory.slice(0,featuredCount);
const canvas=el('atlas'),ctx=canvas.getContext('2d',{alpha:false}),markers=el('markers');
let w,h,unit,cx,cy,zoom=1,place='start',dpr=1,maxZoom,labels=true,frameRequest=0,selected='';
let mapOnly=false,slotW,slotH;
const cache=new Map(),pending=new Set();
const packed=typeof packedPages!=='undefined'&&packedPages;
// Let successive wheel and pinch events settle before issuing a whole grid
// of intermediate requests. Keep already loaded layers on screen meanwhile.
let moving=0,lastMove=-Infinity,lastX,lastY,lastScale;
function cameraChanged(){
 if(!packed||lastX===cx&&lastY===cy&&lastScale===unit*zoom)return;
 const now=performance.now();
 if(moving||now-lastMove<105){
   clearTimeout(moving);
   pending.add('motion');
   moving=setTimeout(()=>{moving=0;pending.delete('motion');schedule()},95);
 }
 lastMove=now;lastX=cx;lastY=cy;lastScale=unit*zoom;
}
function schedule(){
 if(!frameRequest)frameRequest=requestAnimationFrame(paint);
}
function resource(url,live,hold=false){
 live.add(url);
 let img=cache.get(url);
 if(!img){
   if(hold)return null;
   img=new Image();img.decoding='async';pending.add(url);
   img.onload=()=>{pending.delete(url);schedule()};
   img.onerror=()=>{pending.delete(url);console.error('Missing map tile',url)};
   img.src=url;cache.set(url,img);
 }
 return img.complete&&img.naturalWidth?img:null;
}
const detail=createDetailRenderer(schedule);
// Paint a small margin around the visible map. Within it, only the position
// changes, so the compositor can pan the existing pixels between redraws.
let trailFrame=null;
function panTrail(){
 const s=unit*zoom*dpr,pad=Math.round(64*dpr);
 const x=w*dpr/2-cx*s,y=h*dpr/2-cy*s;
 const reuse=trailFrame&&trailFrame.s===s&&trailFrame.pad===pad&&
  Math.abs(x-trailFrame.x)<pad-1&&Math.abs(y-trailFrame.y)<pad-1;
 if(!reuse){
  trailFrame={x:Math.round(x),y:Math.round(y),s,pad};
  fitCanvas(pad);
 }
 canvas.style.transform=`translate3d(${(x-trailFrame.x-pad)/dpr}px,${(y-trailFrame.y-pad)/dpr}px,0)`;
 return reuse;
}
function positionAtlas(){
 if(window.exploreMap?.followingTrail()){
  if(panTrail())return;
 }else if(trailFrame){
  sizeCanvas();
 }else return schedule();
 // Redraw the buffer on the same frame as the route when crossing its edge.
 if(frameRequest)cancelAnimationFrame(frameRequest);
 paint();
}
function paint(){
 frameRequest=0;
 const scale=unit*zoom,live=new Set(),tasks=[],s=scale*dpr;
 // Use the same integer origin for late-loading tiles to avoid changing
 // tile widths by a pixel as the trail moves.
 const ox=trailFrame?trailFrame.x+trailFrame.pad:(w*.5-cx*scale)*dpr;
 const oy=trailFrame?trailFrame.y+trailFrame.pad:(h*.5-cy*scale)*dpr;
 const px=u=>Math.round(ox+u*s),py=v=>Math.round(oy+v*s);
 ctx.fillStyle='#e8ecdf';ctx.fillRect(0,0,canvas.width,canvas.height);
 if(window.exploreMap?.padding()[1]&&py(H)<canvas.height){
   ctx.fillStyle='#208cad';ctx.fillRect(0,py(H),canvas.width,canvas.height-py(H));
 }
 if(px(0)>0||py(0)>0){
   ctx.save();ctx.fillStyle='#dbe3c5';ctx.shadowBlur=10*dpr;ctx.shadowColor='#19475538';
   ctx.fillRect(px(0),py(0),px(W)-px(0),py(H)-py(0));ctx.restore();
 }
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 // A street bookmark only needs the local overview squares. The 6400px
 // atlas is useful for wide views, but would delay close-ups by 3.5 MB.
 const far=!(s>.087&&scale>.043);
 const poster=!packed||s*W>3200?'hong-kong.webp':s*W>1600?'atlas-3200.webp':'atlas-1600.webp';
 const small=packed?resource('atlas-1600.webp',live):null;
 const overview=packed&&(!far||moving)?small:resource(poster,live)||small;
 if(overview)ctx.drawImage(overview,px(0),py(0),px(W)-px(0),py(H)-py(0));
 function tiles(layer,span){
   const i0=Math.max(0,Math.floor(-ox/s/span)),i1=Math.min(Math.ceil(W/span),Math.ceil((canvas.width-ox)/s/span));
   const j0=Math.max(0,Math.floor(-oy/s/span)),j1=Math.min(Math.ceil(H/span),Math.ceil((canvas.height-oy)/s/span));
   for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){
     const key=i+'-'+j;
     const l=px(i*span),t=py(j*span),r=px(Math.min(W,(i+1)*span)),b=py(Math.min(H,(j+1)*span));
     let img;
     if(layer==='detail'){
       const level=s>2.25&&scale>=1.36?6:3;
       if(prepared.has(key))img=resource('tiles/'+key+'.webp',live);
       else{
         tasks.push({key,scale:level,distance:Math.hypot(l+r-canvas.width,t+b-canvas.height)});
         img=detail.get(key);
       }
     }else if(layer==='overview'||prepared.has(key)||detailed.has(key)){
       const hold=moving&&(layer==='mid'||s<.25);
       img=resource(layer+'/'+key+'.webp',live,hold);
     }
     if(img)ctx.drawImage(img,l,t,r-l,b-t);
   }
 }
 if(!far)tiles('overview',2304);
 if(s>.255&&scale>.143)tiles('mid',384);
 if(s>1.01&&scale>=Math.max(.69,Math.sqrt(slotW*slotH/1740000)))tiles('detail',384);
 detail.update(tasks,!!moving);
 for(const [url,img] of cache)if(!live.has(url)){
   cache.delete(url);pending.delete(url);
   if(!img.complete){img.onerror=img.onload=null;img.removeAttribute('src')}
 }
}

// Preserve the crossings bookmark from the former public entry point.
const crossings=['shenzhenbay','huanggang','futian','lowu','mankamto','liantang','shataukok'].map(id=>entries.get(id));
const pins=new Map();
const language=mapLanguage(()=>{
  mark();
  window.exploreMap?.translate();
  if(find.open)search();
});
// Measure each distinct label once at each text size. English names vary widely
// in width, so a character count can hide places or cause overlapping buttons.
const widths=new Map(),measure=document.createElement('canvas').getContext('2d');
function pinRadius(name,compact){
 const key=document.documentElement.lang+(compact?'s':'l')+name;
 if(!widths.has(key)){
   measure.font='660 '+(compact?12:13)+'px '+getComputedStyle(view).fontFamily;
   const spacing=language.english?0:.48*name.length;
   widths.set(key,Math.ceil((measure.measureText(name).width+spacing+34)/2));
 }
 return Math.min(w*.43,widths.get(key));
}
function mark(){
 const guidePins=window.exploreMap?.guideMarks()||[];
 if(!labels||window.exploreMap?.clean()){markers.hidden=true;return}
 markers.hidden=false;
 const scale=unit*zoom,active=new Set(),rects=[];
 const compact=matchMedia('(max-width:950px),(max-height:605px)').matches;
 function pin(row,focus=false){
   const [id,cn,en,x,y]=row;
   const name=language.english?en:cn;
   const u=Math.round(w*.5+(x+X0-cx)*scale),v=Math.round(h*.5+(y+Y0-cy)*scale);
   const radius=pinRadius(name,compact);
   const centre=focus?v+(id==='buddha'?37:-28):v;
   if(u<radius+5||u>w-radius-5||centre<20||centre>h-20)return;
   if(guidePins.some(g=>Math.abs(g.x-u)<radius+24&&Math.abs(g.y-18-centre)<39))return;
   if(mapOnly&&centre<76&&u-radius<70)return;
   if(!focus&&centre<90&&u+radius>w-(compact||mapOnly?70:675))return;
   if(!focus&&!mapOnly&&centre<95&&u-radius<(compact?200:270))return;
   if(!focus&&centre>h-(mapOnly?87:69)&&(u+radius>w-223||u-radius<147))return;
   if(!focus&&rects.some(([a,b,r])=>Math.abs(u-a)<r+radius+11&&Math.abs(centre-b)<(scale<.16?52:39)))return;
   rects.push([u,centre,radius]);active.add(id);
   let button=pins.get(id);
   if(!button){
     button=document.createElement('button');button.append(document.createElement('span'));button.dataset.pin=id;
     button.onclick=e=>{if(!e.detail)go(id)};
     markers.append(button);pins.set(id,button);
   }
   if(button.firstChild.textContent!==name){
     button.firstChild.textContent=name;
     button.title=cn===en?name:language.english?en+' · '+cn:cn+' · '+en;
   }
   button.className='pin'+(focus?' selected':'');button.style.left=u+'px';button.style.top=v+'px';
 }
 if(entries.has(selected))pin(entries.get(selected),true);
 const list=place==='ports'?crossings:scale<.19?['shatin','central','tuen','saikung','taipo','airport','cheungchau','yuen','sheung','pingchau','taio','lamma','stanley','tapmun','bridge','tko','buddha','potoi','tsuen','peng','maon','tinsui','fanling','ngong','tungchung','mui','db','eastdam','wetland','race','kat','taiwai','tst','mongkok','stadium','aberdeen','sheko','kennedy','quarry','kwuntong','ssp','wts','chaiwan','repulse','cwb','west','northpoint','peak','lym','stone','meifoo','kowloontong','hum','tsz','pier','ocean','taitam','pok','skw','dragon'].map(k=>entries.get(k)):featured;
 if(place!=='arrival')for(const row of list)if(row&&row[0]!==selected)pin(row);
 for(const [id,button] of pins)if(!active.has(id)){button.remove();pins.delete(id)}
}
// A detail page can focus a pin without losing the street view it came from.
function rememberMapView(){
 const x=cx,y=cy,scale=unit*zoom,location=place,pin=selected;
 return ()=>{
   cx=x;cy=y;place=location;selected=pin;
   zoom=clamp(scale/unit,window.exploreMap?.padding()[3]||1,maxZoom);
   draw();
 };
}
function draw(){
 const scale=unit*zoom;
 // Near the outer edge, allow just the newly revealed margins to overshoot
 // the sheet. Otherwise the first wheel tick would snap the map to centre.
 // Fit transport diagrams against the uncovered portion of the map. In
 // particular, a tall phone may have more pixels than the entire map height.
 const [right,bottom,top=0,minZoom=1]=window.exploreMap?.padding()||[0,0];
 // Keep northern and southern island labels clear of the toolbar and tray.
 const inset=top?36:0;
 const dx=Math.min((slotW-right-2*inset)/scale,W)/2-(w-slotW)/(2*scale);
 const dy=Math.min((slotH-bottom-top-2*inset)/scale,H)/2-(h-slotH)/(2*scale);
 const shiftX=right/(2*scale),shiftY=(bottom-top)/(2*scale);
 cx=clamp(cx,dx+shiftX,W-dx+shiftX);cy=clamp(cy,dy+shiftY,H-dy+shiftY);
 cameraChanged();
 el('pct').textContent=zoom>=10?Number(zoom.toFixed(1))+'×':Math.round(zoom*100)+'%';
 el('in').disabled=zoom>=maxZoom-.001;el('out').disabled=zoom<=minZoom+.001;
 const metres=[10000,5000,2000,1000,500,250,100,50,25,10,5,2,1].find(d=>d*scale*1.049<=(w<520?68:103))||1;
 el('ruler').style.width=metres*scale*1.049+'px';el('units').textContent=metres>=1000?metres/1000+' km':metres+' m';
 const highlighted=(scope==='port'||(scope==='isles'&&isleLinks.has(place)))?place:entries.get(selected)?.[6]||place;
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.place===highlighted));
 mark();positionAtlas();window.exploreMap?.move();
}
let scope='nt';
const scopes=[...document.querySelectorAll('[data-scope]')];
const sections=[...document.querySelectorAll('[data-section]')];
const highlights=new Set(buttons.filter(b=>b.closest('[data-section=port]')).map(b=>b.dataset.place));
const isleLinks=new Set(buttons.filter(b=>b.closest('[data-section=isles]')).map(b=>b.dataset.place));
function areaScope(d){
 return 'ABCD'.includes(d)?'island':'EFGHJ'.includes(d)?'north':d==='T'?'isles':'nt';
}
function showScope(value){
 scope=value;
 scopes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scope===value)));
 sections.forEach(nav=>nav.hidden=nav.dataset.section!==value);
}
scopes.forEach(b=>b.onclick=()=>go(b.dataset.scope));
function go(id,refit=false){
 if(!refit)window.exploreMap?.beforeJump(id);
 if(id==='overview')setMapOnly(false);
 let x=W/2-X0,y=H/2-Y0,scale=unit;selected='';
 if(id==='start'||id==='nt'||id==='isles'){
   const isles=id==='isles',north=id==='nt',portrait=w/h<.9;
   showScope(isles?'isles':'nt');
   x=isles?-19800:north?-5400:-5200;y=isles?7300:north?-9270:-2420;
   const width=isles?40300:north?54800:67000,height=isles?16500:north?22300:35900;
   scale=Math.min(w/width,h/height);
   if(north)scale=Math.max(scale,Math.min(w/38700,h/21900));
   if(portrait){
     x=isles?-23900:north?-4550:-2600;
     scale=Math.min(w/(isles?24800:north?24600:18200),h/(north?22000:27400));
   }
 }else if(id==='arrival'){
   showScope('port'); x=-2815;y=3755;scale=h/752;
 }else if(id==='central-traffic'){
   // Keep the car and bus silhouettes at the same street scale on phones.
   showScope('island');
   x=-3166;y=3673;scale=5.8;
 }else if(id==='central-light'){
   // North-up panorama at 30.6x on the reference 1196 × 749 viewport.
   // Narrow screens retain the ferry piers, IFC and the Bank of China tower.
   showScope('island');
   const [,,,a,b,span]=entries.get(id),portrait=w/h<.9;
   x=portrait?a+185:a;y=b;
   scale=portrait?Math.min(w/1150,h/1630):Math.min(w/span,h/1572);
 }else if(id==='ports'){
   showScope('nt');
   const xs=crossings.map(r=>r[3]),ys=crossings.map(r=>r[4]);
   x=(Math.min(...xs)+Math.max(...xs))/2;y=(Math.min(...ys)+Math.max(...ys))/2;
   scale=Math.min(w/(Math.max(...xs)-Math.min(...xs)+9000),h/11000);
 }else if(id==='port'){
   showScope('port');
   const portrait=w/h<.9;
   x=portrait?-1830:-1250;y=portrait?3370:3170;
   scale=portrait?Math.min(w/3820,h/4750):Math.min(w/7630,h/4650);
 }else if(id==='island'||id==='north'){
   showScope(id);
   const south=id==='island';
   x=south?-60:0;y=south?7160:950;
   scale=south?Math.min(w/16640,h/9310):Math.min(w/13056,h/7296);
   if(w/h<.9){
     // Keep the selected shore in view in portrait. Home still fits the full sheet.
     x=south?-905:-680;
     scale=Math.max(scale,Math.min(w/(south?6100:5350),h/(south?10000:7750)));
   }
 }else if(districts.has(id)){
   showScope(areaScope(id));
   const [,,,a,b,width,height]=districts.get(id);x=a;y=b;
   scale=Math.min(w/width,h/height);
   if(w/h<.9&&id!=='T')scale=Math.max(scale,Math.min(h/height*.86,w/(width*.49)));
 }else if(entries.has(id)){
   const [,,,a,b,span]=entries.get(id);x=a;y=b;selected=id;
   const area=entries.get(id)[6];
   showScope(highlights.has(id)?'port':isleLinks.has(id)?'isles':areaScope(area));
   scale=Math.min(w/span,h/(span*.73));
 }else id='overview';
 cx=x+X0;cy=y+Y0;zoom=clamp(scale/unit,1,maxZoom);place=id;draw();window.exploreMap?.jump(id);
}
function sizeCanvas(){
 w=view.clientWidth;h=view.clientHeight;
 trailFrame=null;canvas.style.transform='';fitCanvas(0);
}
function fitCanvas(pad){
 const width=Math.round(w*dpr)+2*pad,height=Math.round(h*dpr)+2*pad;
 canvas.style.width=pad?width/dpr+'px':'';
 canvas.style.height=pad?height/dpr+'px':'';
 if(canvas.width===width&&canvas.height===height)return;
 canvas.width=width;canvas.height=height;
}
function resize(){
 const prev=unit*zoom;
 dpr=Math.min(2,window.devicePixelRatio||1);
 // The zoom readout and limits refer to the same frame in both layouts.
 slotW=slot.clientWidth;slotH=slot.clientHeight;
 unit=Math.min(slotW/W,slotH/H);maxZoom=6/unit;
 sizeCanvas();
 // Refitting the current location on rotation must not close an open player.
 if(place)go(place,true);else if(!window.exploreMap?.refit()){zoom=clamp(prev/unit,1,maxZoom);draw()}
}
function setMapOnly(hidden){
 if(mapOnly===hidden)return;
 mapOnly=hidden;
 if(hidden&&navigation.some(panel=>panel.contains(document.activeElement)))view.focus({preventScroll:true});
 app.classList.toggle('map-only',hidden);
 for(const panel of navigation)panel.inert=hidden;
 sizeCanvas();
}
function showNavigation(){
 if(!mapOnly)return;
 setMapOnly(false);
 draw();
 view.focus({preventScroll:true});
}
menu.onclick=()=>{showNavigation();window.exploreMap?.reveal()};
function zoomAt(z,anchor,shiftX=0,shiftY=0){
 window.exploreMap?.interrupt();
 const [x,y]=anchor||[0,0];
 const next=clamp(z,window.exploreMap?.padding()[3]||1,maxZoom);
 if(next===zoom&&!shiftX&&!shiftY)return;
 if(!mapOnly&&next!==zoom){
   const before=view.getBoundingClientRect(),oldW=w,oldH=h;
   setMapOnly(true);
   const after=view.getBoundingClientRect();
   // Wheel, double-click and pinch are anchored to the screen. Button and
   // keyboard zoom keep the map centre in the middle of the larger canvas.
   if(anchor){
     shiftX+=before.left-after.left+(oldW-w)/2;
     shiftY+=before.top-after.top+(oldH-h)/2;
   }
 }
 cx+=x/(unit*zoom)-(x+shiftX)/(unit*next);
 cy+=y/(unit*zoom)-(y+shiftY)/(unit*next);
 zoom=next;place='';selected='';draw();
}
el('border').onclick=()=>{
 labels=!labels;el('border').setAttribute('aria-pressed',String(labels));mark();
};
buttons.forEach(b=>b.onclick=()=>go(b.dataset.place));
const find=el('find'),query=el('q'),results=el('results');
const norm=s=>s.toLowerCase().replace(/[\s·.'’‧-]/g,'');
const list=directory.map(r=>[r,[r[1],r[2],r[7]].map(norm)]);
function search(){
 const q=norm(query.value.trim());results.replaceChildren();
 const rows=q?list.filter(([,a])=>a.some(k=>k.includes(q))).sort(([,a],[,b])=>{
    const rank=k=>k.includes(q)?0:k.some(z=>z.startsWith(q))?1:2;
    return rank(a)-rank(b);
 }).map(([r])=>r):featured;
 const sights=q?window.exploreMap?.searchSights(q)||[]:[];
 const total=rows.length+sights.length;
 el('matches').textContent=language.count(total,!!q);
 if(!total){const p=document.createElement('p');p.textContent=language.english?'No matching places. Try a nearby neighbourhood or landmark.':'找不到這個地點，試試附近的街區或地標。';results.append(p)}
 for(const {id,zh,en,school,categoryLabel} of sights){
   const button=document.createElement('button'),label=document.createElement('span'),type=document.createElement('em');
   label.textContent=language.english?en:zh;
   type.textContent=categoryLabel?categoryLabel:school?(language.english?school.en:school.short):(language.english?'Sights':'景點');
   button.append(label,type);button.dataset.sightResult=id;
   button.onclick=()=>{find.close();window.exploreMap.openSight(id)};
   results.append(button);
 }
 for(const [id,cn,en,,,,d] of rows.slice(0,q?30:featuredCount)){
   const button=document.createElement('button'),span=document.createElement('span'),small=document.createElement('small'),em=document.createElement('em');
   span.textContent=language.english?en:cn;
   if(cn!==en){
     small.textContent=language.english?cn:en;
     small.lang=language.english?'zh-HK':'en';
     span.append(small);
   }
   em.textContent=language.english?districts.get(d)[2]:districts.get(d)[1]+'區';
   button.append(span,em);button.dataset.target=id;
   button.onclick=()=>{
     find.close();
     if(!window.exploreMap?.pickNearby(id))go(id);
     view.focus({preventScroll:true});
   };
   results.append(button);
 }
 results.scrollTop=0;
}
query.oninput=search;
find.querySelector('form').onsubmit=e=>{e.preventDefault();results.querySelector('button')?.click()};
el('search').onclick=el('lookup').onclick=()=>{query.value='';search();find.showModal();query.focus()};
el('cancel').onclick=()=>find.close();
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.defaultPrevented)return;
 if(e.key==='Escape'&&window.exploreMap?.escape()){e.preventDefault();return}
 if(e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='Escape'&&mapOnly){e.preventDefault();showNavigation()}
 if(e.key==='/'){e.preventDefault();el('lookup').click()}
});
el('home').onclick=()=>go('overview');
el('out').onclick=()=>zoomAt(zoom/1.55);el('in').onclick=()=>zoomAt(zoom*1.55);
el('about').onclick=()=>el('info').showModal();el('close').onclick=()=>el('info').close();
el('info').onclick=e=>{if(e.target===el('info')&&!el('info').matches(':hover'))el('info').close()};
const pointers=new Map();
let tap=null;
function track(){
  // Reproject both touches from client coordinates after a layout change.
  const [p,q]=[...pointers.values()].map(coords);
  if(!q)return [...p,0];
  return [(p[0]+q[0])/2,(p[1]+q[1])/2,Math.hypot(q[0]-p[0],q[1]-p[1])];
}
function coords(e){const r=view.getBoundingClientRect();return [e.clientX-r.left-w/2,e.clientY-r.top-h/2];}
view.onpointerdown=e=>{
  if(e.target.closest('#lookup,#open-nav,.zoom,.credit,[data-eat],[data-sight-pin],.cu-controls,.cu-card')||e.button!==0)return;
  const pin=e.target.closest('[data-pin],[data-cu]');
  tap=!pointers.size&&pin?{id:pin.dataset.pin,pointer:e.pointerId,x:e.clientX,y:e.clientY}:null;
  view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY});
  view.classList.add('moving');
};
view.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  if(tap&&tap.pointer===e.pointerId){if(Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<5)return;tap=null}
  const [x,y,d]=track();pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY});
  const [a,b,dist]=track();
  zoomAt(d>0?zoom*dist/d:zoom,[x,y],a-x,b-y);
};
view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  if(tap?.pointer===e.pointerId){if(e.type==='pointerup'&&tap.id)go(tap.id);tap=null}
  pointers.delete(e.pointerId);if(!pointers.size)view.classList.remove('moving');
};
view.addEventListener('wheel',e=>{
  if(e.target.closest('.credit,#open-nav'))return;
  e.preventDefault();zoomAt(zoom*Math.exp(-clamp(e.deltaY*(e.deltaMode?15:1)*(e.ctrlKey?.009:.0025),-.45,.45)),coords(e));
},{passive:false});
view.ondblclick=e=>{if(!e.target.closest('button,.zoom,.credit'))zoomAt(zoom>=maxZoom-.1?1:zoom*2,coords(e))};
view.onkeydown=e=>{
  if(e.target!==view)return;
  const delta={ArrowLeft:[50,0],ArrowRight:[-50,0],ArrowUp:[0,50],ArrowDown:[0,-50]}[e.key];
  if(delta)zoomAt(zoom,null,...delta);
  else if(e.key==='+'||e.key==='=')el('in').click();
  else if(e.key==='-')el('out').click();
  else if(e.key==='0')go('overview');
  else return;
  e.preventDefault();
};
const bookmark=new URLSearchParams(location.search).get('place');
const initial=location.hash.slice(1)||({kaitak:'stadium',hkcec:'expo',kowloon:'north'})[bookmark]||bookmark;
if(!initial)place='arrival';
if(entries.has(initial)||districts.has(initial)||['nt','isles','port','ports','island','north','overview','central-traffic'].includes(initial))place=initial;
if(initial==='central-light'||initial==='central-traffic'){
 labels=false;el('border').setAttribute('aria-pressed','false');
}
addEventListener('hashchange',()=>go(location.hash.slice(1)||'start'));
resize();
new ResizeObserver(resize).observe(slot);
