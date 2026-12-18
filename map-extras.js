'use strict';

// The point guides share the sight pin renderer. Footbridges are drawn as
// paths on the transit canvas and loaded only when the visitor opens them.
function makeMapExtras({t,i,escape,tagged,tray,screen,frame,narrow,panel,mode,refresh,redraw}){
 const walkInfo={
  Central:{title:['IFC 商場 → 中環 7 號碼頭','IFC Mall → Central Pier 7'],positions:[0,7,27,39],cuts:[0,3,10,31,39],stops:[
   ['IFC 商場','IFC Mall','從香港站一側的 1/F 出發，留意通道開放時間。','Start on 1/F by Hong Kong Station. Check access hours.'],
   ['交易廣場','Exchange Square','經一樓室內通道接上天橋。','Follow the indoor passage on 1/F to the footbridge.'],
   ['龍和道升降機','Lung Wo Road lift','在天橋交匯處乘升降機轉層。','Change levels at the footbridge junction.'],
   ['中環 7 號碼頭','Central Pier 7','沿有蓋天橋走到碼頭一樓，接駁天星小輪。','Continue under cover to the Star Ferry on 1/F.']]},
  Admiralty:{title:['海富中心 → 太古廣場','Admiralty Centre → Pacific Place'],positions:[0,5,9,14],cuts:[0,2,8,10,14],stops:[
   ['海富中心','Admiralty Centre','從一樓經樓梯前往金鐘站天橋。','Take the stairs from 1/F to the Admiralty Station footbridge.'],
   ['金鐘廊','Queensway Plaza','穿過一樓通道，登記時段為 08:00–22:00。','Walk through 1/F. Listed hours are 08:00–22:00.'],
   ['金鐘道','Queensway','沿有蓋天橋橫過金鐘道。','Cross Queensway on the covered footbridge.'],
   ['太古廣場','Pacific Place','接上一座 L2，登記時段為 10:00–22:00。','Enter Level 2 of One Pacific Place. Listed hours are 10:00–22:00.']]}
 };
 const camera=guideCamera({frame,narrow,tray,active:()=>!!mode(),wideFit:true,project:r=>r.point});
 const local=pair=>t(...pair);
 const area=k=>{const [,z,e]=districts.get(k);return t(z+'區',e)};
 const terms=(d,...fields)=>guideSearchKey([...districts.get(d).slice(1,3),...fields.flat()].join(' '));
 const out=Object.fromEntries(['camps','beaches'].map(k=>[k,mapSites[k].map(s=>({...s,
    key:terms(s.d,s.zh,s.en,s.park||s.address||[],k==='camps'?['露營','營地','camping']:['沙灘','beach'])}))]));
 const name=s=>s.title?local(s.title):s.zh?t(s.zh,s.en):s.names.length?local(s.names[0]):area(s.d)+t('行人天橋',' footbridge');
 const sky=()=>mode()==='skywalk',camp=()=>mode()==='camps';
 const style=()=>camp()?{color:'#247052',icon:'tent'}:{color:'#126982',icon:'beach'};
 const link=(url,label)=>`<a class="sightLink" href="${escape(url)}" target="_blank" rel="noopener">${escape(label)} ↗</a>`;
 const source=()=>link('https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-3d-pedestrian-network',t('地政總署 · 三維行人道路網','LandsD · 3D Pedestrian Network'));
 const nodes=s=>s.paths.flatMap(r=>r[2]);
 const length=s=>Math.round(s.paths.reduce((v,row)=>v+row[1],0))+' m';
 let bridges,loading=false,failed=false,walks=[],items=[],chosen=null,hover=null,section=-1;
 let query='',district='',option='',limit=40,version=0,listTop=0;
 function reset(){
  chosen=hover=null;section=-1;query=district=option='';items=[];limit=40;version++;listTop=0;camera.reset();
 }
 function fetchSky(){
  if(loading||failed||bridges)return;
  loading=true;
  const script=document.createElement('script');
  script.src='skywalk-data.js';
  script.onerror=()=>{failed=true;loading=false;script.remove();if(sky())refresh()};
  script.onload=()=>{
   loading=false;
   const stations=Object.values(rail.stops);
   bridges=skywalkData.groups.map(([d,names,paths],n)=>{
    const pts=paths.flatMap(r=>r[2]),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
    const point=pts[Math.floor(pts.length/2)];
    // Many bridges have only a generic name. Index the nearest station as
    // context, without suggesting it is a connected station entrance.
    let station=null,best=650*650;
    for(const [zh,en,x,y] of stations){
     const distance=((x-point[0])*.95)**2+((y-point[1])*1.31)**2;
     if(distance<best){best=distance;station=[zh+'站',en+' Station']}
    }
    return {id:'bridge'+n,d,names,paths,point,bounds,station,key:terms(d,...names,station||[])};
   });
   walks=Object.entries(walkInfo).map(([id,data])=>({...data,id,paths:skywalkData.walks[id],
    key:guideSearchKey([id,...data.title,...data.stops.flat()].join(' '))}));
   if(sky()){refresh();redraw()}
  };
  document.head.append(script);
 }
 function cover(s){
  const flags=new Set(s.paths.map(p=>p[0]));
  if(flags.size>1)return t('部分有蓋','Part covered');
  return flags.has(1)?t('有蓋','Covered'):flags.has(2)?t('露天','Open air'):t('未分類','Unknown');
 }
 function row(s){
  const icon=sky()?'bridge':style().icon,color=sky()?'#1b6871':style().color;
  const sub=sky()?(s.station?t('近','Near ')+local(s.station):area(s.d))+' · '+cover(s)+' · '+length(s):camp()?local(s.park)+' · '+local(s.tents)+t(' 營位',' tents'):area(s.d)+' · '+(s.links?t('康文署泳灘','LCSD beach'):t('其他海灘','Other beach'));
  return `<button class="siteRow" data-do="site" data-site="${s.id}">
    <span class="sightBadge" style="--inkpin:${color}">${i(icon)}</span><span><strong>${escape(name(s))}</strong><small>${escape(sub)}</small></span>${i('next',16)}</button>`;
 }
 // Prefer place names to references in neighbouring street addresses.
 function rank(s,key){
  const names=(s.names?s.names.flat():[s.zh,s.en]).map(guideSearchKey);
  return names.includes(key)?0:names.some(n=>n.startsWith(key))?1:names.some(n=>n.includes(key))?2:3;
 }
 function matches(){
  const keys=query.trim().split(/\s+/).map(guideSearchKey).filter(Boolean);
  const match=s=>keys.every(k=>s.key.includes(k));
  const rows=sky()?bridges:out[mode()];
  let list=rows.filter(s=>(!district||s.d===district)&&match(s));
  if(option){
   if(sky()){
    // The coverage flag belongs to each segment, not the entire bridge.
    list=list.map(s=>({...s,paths:s.paths.filter(p=>p[0]===+option)})).filter(s=>s.paths.length)
     .map(s=>({...s,point:s.paths[0][2][0]}));
   }else list=list.filter(s=>camp()?s.tents[0]===option:option==='lcsd'?s.links:s.osm);
  }
  items=camera.nearby(list);version++;hover=null;
  if(keys.length){
   const key=guideSearchKey(query);
   items.sort((a,b)=>rank(a,key)-rank(b,key));
  }
  const featured=sky()&&option!=='2'&&(!district||district==='A')?walks.filter(match):[];
  const count=sky()?items.reduce((n,s)=>n+s.paths.length,0):items.length;
  el('siteCount').textContent=count.toLocaleString('en')+(sky()?t(' 段',' segments'):t(' 處',' sites'));
  el('siteCount').parentElement.disabled=!items.length;
  const stories=featured.map(s=>`<button data-do="site" data-site="${s.id}" class="walkStory"><span>${escape(name(s))}</span><small>${length(s)}</small>${i('next',16)}</button>`).join('');
  el('wayList').innerHTML=(stories?`<div class="walkStories"><h4>${i('bridge',17)}${t('有蓋步行路線','Covered walks')}</h4>${stories}</div>`:'')+
   items.slice(0,limit).map(row).join('')+(items.length>limit?`<button class="showMore" data-do="moreSites">${t('顯示更多','Show more')} ${i('down',15)}</button>`:'')+
   (!items.length&&!stories?`<button class="showMore" data-do="resetSites">${t('沒有結果 · 清除篩選','No matches · Clear filters')}</button>`:'')+
   (sky()?source():'');
 }
 function render(tabs){
  const title=sky()?t('行人天橋','Skywalks'):t('戶外','Outdoors');
  if(sky()&&!bridges){
   panel(title,tabs+(failed?`<button data-do="retrySky">${t('重新載入天橋','Retry loading bridges')}</button>`:`<p>${t('載入天橋路網…','Loading footbridges…')}</p>`));
   fetchSky();return;
  }
  if(chosen){
   const label=t('返回清單','Back to list');
   panel(`${tagged('siteBack','left',label)}${sky()?title:camp()?t('露營地','Campsites'):t('沙灘','Beaches')}`,sky()?walkPage(chosen):placePage(chosen));
   return;
  }
  const all=sky()?bridges:out[mode()];
  const areas=[...new Set(all.map(s=>s.d))].sort().map(d=>[d,area(d)]);
  const opts=sky()?[['1',t('有蓋','Covered')],['2',t('露天','Open air')]]:camp()?
   [...new Map(all.map(s=>[s.tents[0],local(s.tents)]))]:[['lcsd',t('康文署泳灘','LCSD beaches')],['other',t('其他海灘','Other beaches')]];
  const menu=(id,label,rows,value)=>`<select id="${id}" aria-label="${label}"><option value="">${label}</option>${rows.map(([v,n])=>`<option value="${escape(v)}" ${v===value?'selected':''}>${escape(n)}</option>`).join('')}</select>`;
  const prompt=sky()?t('搜尋天橋、街道或地區','Bridge, street or district'):camp()?t('搜尋營地或郊野公園','Campsite or country park'):t('搜尋沙灘、地區或地址','Beach, district or address');
  panel(title,tabs+`<div class="waySearch seaSearch">${i('search',17)}<input type="search" id="siteSearch" placeholder="${prompt}" aria-label="${prompt}" value="${escape(query)}" autocomplete="off"></div>
   <div class="wayFilters siteFilters">${menu('siteArea',t('所有地區','District'),areas,district)}
    ${menu('siteOption',sky()?t('全部天橋','Cover'):camp()?t('營位數目','Tent spaces'):t('全部沙灘','All beaches'),opts,option)}${guideFitButton('siteCount',i,t)}</div>
   ${sky()?`<div class="walkKey"><span>${t('有蓋','Covered')}</span><span>${t('露天','Open air')}</span><small>${t('點選路段查看','Tap a segment')}</small></div>`:''}
   <div id="wayList" class="siteList"></div>`);
  const filter=()=>{
   query=el('siteSearch').value;district=el('siteArea').value;option=el('siteOption').value;
   limit=40;matches();el('wayList').scrollTop=0;tray.scrollTop=0;mark();redraw();
  };
  el('siteSearch').oninput=el('siteArea').onchange=el('siteOption').onchange=filter;
  matches();el('wayList').scrollTop=listTop;
 }
 function placePage(s){
  const p=guideCoordinates.coords(...s.point);
  const flag=camp()?t('漁護署指定營地','AFCD designated campsite'):s.links?t('康文署泳灘','LCSD beach'):t('其他海灘','Other beach');
  const facts=camp()?[[t('郊野公園','Country park'),local(s.park)],[t('營位數目','Tent spaces'),local(s.tents)],[t('水源','Water source'),local(s.water)]]:
   s.links?[[t('地址','Address'),local(s.address)],[t('設施','Facilities'),local(s.fac)]]:[];
  const note=camp()?t('請自備足夠飲用水。出發前查閱郊遊通告，確認營地開放。','Bring drinking water and check current park notices before setting out.'):
   s.links?t('救生服務及開放情況會隨季節和天氣改變，請先查閱康文署通告。','Check current lifeguard services and closures with LCSD before visiting.'):
   t('這是地圖標示的海灘，未核實通行或救生服務，不作游泳建議。','A mapped beach. Access and lifeguard services are unverified. No swimming recommendation.');
  return `<article class="siteArticle"><div class="sightTitle"><span class="sightBadge" style="--inkpin:${style().color}">${i(style().icon)}</span>
   <div><h3>${escape(name(s))}</h3><small>${area(s.d)} · ${flag}</small></div>
   <a target="_blank" rel="noopener" aria-label="Google Maps" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}">${i('pin',20)}${i('next',14)}</a></div>
   <dl>${facts.filter(([,v])=>v&&v!=='N.A.').map(([l,v])=>`<div><dt>${l}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>
   <p class="siteNote">${note}</p><div class="siteLinks">${s.links?link(local(s.links),camp()?t('漁護署 · 營地資料','AFCD campsite'):t('康文署 · 泳灘資料','LCSD beach')):link('https://www.openstreetmap.org/'+s.osm,'© OpenStreetMap')}
   ${camp()?link('https://www.hiking.gov.hk/news',t('郊遊通告','Park notices')):''}</div></article>`;
 }
 function walkPage(s){
  const steps=s.stops?.map(([z,e,hint,en],j)=>`<button data-do="walkStep" data-step="${j}" aria-pressed="${section===j}"><b>${j+1}</b><span>${t(z,e)}<small>${t(hint,en)}</small></span>${i('next',14)}</button>`).join('');
  return `<article class="siteArticle"><div class="sightTitle"><div><h3>${escape(name(s))}</h3><small>${s.stops?t('全程有蓋','Covered walk'):area(s.d)+' · '+cover(s)} · ${length(s)}</small></div>${tagged('siteFit','fit',t('查看全段','Fit route'))}</div>
   ${steps?`<div class="walkKey walkIndoor"><span>${t('天橋','Footbridge')}</span><span>${t('接駁通道','Connections')}</span></div><div class="walkSteps">${steps}</div>`:
    `<p>${s.station?t('鄰近','Near ')+escape(local(s.station)):''}</p><p>${s.names.slice(1).map(p=>escape(local(p))).join(' · ')}</p><p>${s.paths.length+t(' 段相連路段',' connected segments')}</p>`}
   <p class="siteNote">${t('路線僅供預覽，經商場或升降機時請留意現場開放時間。','Preview only. Check mall and lift hours on site.')}</p>${source()}</article>`;
 }
 function visit(id){
  const record=[...walks,...items].find(s=>s.id===id);
  if(!record)return;
  if(!chosen){camera.remember();listTop=el('wayList')?.scrollTop||0}
  chosen=record;hover=null;section=-1;version++;tray.scrollTop=0;refresh();refit();
 }
 function refit(){
  if(!chosen)return false;
  if(sky())camera.fit(nodes(chosen).map(point=>({point})),3.5);
  else camera.focus(chosen);
  return true;
 }
 function back(){
  if(!chosen)return false;
  chosen=null;section=-1;hover=null;version++;camera.back();refresh();mark();redraw();return true;
 }
 function tap(rows){
  if(rows.length===1)return visit(rows[0].id);
  camera.fit(rows,6,unit*zoom*1.6);
 }
 function handle(b){
  switch(b.dataset.do){
   case 'site':visit(b.dataset.site);break;
   case 'siteBack':back();break;
   case 'siteFit':section=-1;refresh();refit();break;
   case 'walkStep':
    section=section===+b.dataset.step?-1:+b.dataset.step;
    for(const step of tray.querySelectorAll('[data-step]'))step.setAttribute('aria-pressed',String(+step.dataset.step===section));
    redraw();break;
   case 'moreSites':limit+=60;matches();el('wayList').querySelectorAll('.siteRow')[limit-60]?.focus({preventScroll:true});break;
   case 'resetSites':query=option=district='';limit=40;refresh();redraw();mark();break;
   case 'guideFit':{
    if(!sky())camera.fit(items);
    else if(items.length)camera.fit(items.flatMap(s=>nodes(s).map(point=>({point}))),3);
    break;
   }
   case 'retrySky':failed=false;refresh();break;
   default:return false;
  }
  return true;
 }
 function pins(){
  return out[mode()]?{items,chosen,version,...style()}:null;
 }
 function lookup(q){
  const key=guideSearchKey(q);
  if(key.length<2)return [];
  return Object.entries(out).flatMap(([k,rows])=>rows.filter(s=>s.key.includes(key)).sort((a,b)=>rank(a,key)-rank(b,key)).slice(0,3).map(s=>({
   id:'out:'+k+':'+s.id,zh:s.zh,en:s.en,categoryLabel:k==='camps'?t('露營','Camping'):t('沙灘','Beaches')
  })));
 }
 function unhover(){if(hover){hover=null;redraw()}}
 function hit(x,y,click){
  if(!bridges)return;
  if(chosen){
   if(click&&chosen.stops){
    const step=walkPoints(chosen).findIndex(([a,b])=>Math.hypot(a-x-w/2,b-y-h/2)<19);
    if(step>=0){
     const button=tray.querySelector('[data-step="'+step+'"]');
     button.click();button.scrollIntoView({block:'nearest'});
    }
   }
   return;
  }
  const u=x/(unit*zoom)+cx-X0,v=y/(unit*zoom)+cy-Y0,margin=11/(unit*zoom);
  let best=margin**2,closest=null;
  for(const s of items){
   const [l,top,r,b]=s.bounds;
   if(u<l-margin||u>r+margin||v<top-margin||v>b+margin)continue;
   for(const [,,path] of s.paths)for(let j=1;j<path.length;j++){
    const [a,b]=path[j-1],dx=path[j][0]-a,dy=path[j][1]-b;
    const f=clamp(((u-a)*dx+(v-b)*dy)/(dx*dx+dy*dy||1),0,1);
    const dist=(u-a-f*dx)**2+(v-b-f*dy)**2;
    if(dist<best){best=dist;closest=s}
   }
  }
  if(closest&&click)return visit(closest.id);
  if(hover!==closest){hover=closest;redraw()}
 }
 function walkPoints(s){
  return s.positions.map(n=>screen(n===s.paths.length?s.paths.at(-1)[2].at(-1):s.paths[n][2][0]));
 }
 function draw(ctx){
  if(!bridges)return;
  const groups=[[],[],[],[]],scale=unit*zoom;
  const width=(w/2+14)/scale,height=(h/2+14)/scale;
  for(const s of chosen?[chosen]:items){
   if(s.bounds){
    const [l,top,r,b]=s.bounds;
    if(l>cx-X0+width||r<cx-X0-width||top>cy-Y0+height||b<cy-Y0-height)continue;
   }
   s.paths.forEach(([kind,,path],j)=>{
    const highlight=s===hover||section>=0&&j>=s.cuts[section]&&j<s.cuts[section+1];
    groups[highlight?3:s.stops?kind===2?0:1:kind===1?0:kind===2?1:2].push(path);
   });
  }
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash([]);
  const colors=['#ffdc50',chosen?.stops?'#6fffe0':'#ff9464','#dfebff','#fff'];
  groups.forEach((paths,j)=>{
   if(!paths.length)return;
   const size=j===3?8:chosen?5.5:clamp(2.3+scale*2,2.3,6);
   ctx.beginPath();
   for(const path of paths)path.forEach((p,k)=>k?ctx.lineTo(...screen(p)):ctx.moveTo(...screen(p)));
   ctx.strokeStyle=j===3?'#00746a':'#103942';ctx.lineWidth=size+3;ctx.stroke();
   ctx.strokeStyle=colors[j];ctx.lineWidth=size;ctx.stroke();
  });
  if(chosen?.stops){
   const s=chosen;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 13px system-ui';
   walkPoints(s).forEach(([x,y],j)=>{
    ctx.fillStyle=j===section?'#007165':'#103942';ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);
    ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();ctx.fill();ctx.fillStyle='#fff';ctx.fillText(j+1,x,y+1);
   });
  }
  if(hover){
   const [x,y]=screen(hover.point),label=name(hover);
   ctx.font='bold 14px system-ui';const half=Math.min(w/2-4,ctx.measureText(label).width/2+12);
   const a=clamp(x,half+4,w-half-4),b=clamp(y-31,19,h-19);
   ctx.fillStyle='#103942';ctx.beginPath();ctx.roundRect(a-half,b-16,2*half,32,9);ctx.fill();
   ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,a,b,2*half-12);
  }
  ctx.restore();
 }
 return {reset,render,draw,hit,unhover,pins,tap,handle,visit,lookup,back,refit,padding:camera.padding};
}
