'use strict';
// Smooth the camera, keeping the hiker and the elevation cursor on the trail.
// Equal-time samples give tight switchbacks the same weight as straight sections.
function makeTrailCamera(pointAt,duration){
 const steps=Math.ceil(duration/40),radius=32; // about 1.3 s on each side
 const path=Array.from({length:steps+1},(_,j)=>pointAt(j/steps));
 const weights=Array.from({length:radius*2+1},(_,j)=>(1-Math.cos(Math.PI*j/radius))/(2*radius));
 const centres=path.map((_,j)=>{
  let x=0,y=0;
  for(let k=0;k<weights.length;k++){
   const p=path[Math.max(0,Math.min(steps,j+k-radius))];
   x+=weights[k]*p[0];y+=weights[k]*p[1];
  }
  return [x,y];
 });
 // Index by progress so a seek, resize or resume gives exactly the same view.
 return f=>{
  const u=f*steps,j=Math.min(steps-1,Math.floor(u)),a=centres[j],b=centres[j+1];
  return [a[0]+(b[0]-a[0])*(u-j),a[1]+(b[1]-a[1])*(u-j)];
 };
}

// Follow the same fraction of the polyline as the map. The chart is sampled
// at equal intervals of that distance, not at equal numbers of vertices.
function makeTrailGuide({t,name,i,escape,source}){
 function time(r){
  const minutes=trailProfiles[r.id]?.[0]||Math.max(5,Math.round(r.metres/250)*5);
  const h=Math.floor(minutes/60),m=minutes%60;
  return [h?h+t(' 小時','h'):'',m?m+t(' 分鐘','m'):''].filter(Boolean).join(' ');
 }
 function summary(r){
  if(!trailProfiles[r.id])return '';
  const caption=trailProfiles[r.id][0]?t('步行約 ','Walk · '):t('按 3 km/h 約 ','At 3 km/h · ');
  return `<small class="trailTime">${i('hiker',16)}${caption+time(r)}</small>`;
 }
 function figure(id,alt,copy){
  const [by,url,license]=trailImages[id]||shoreImages[id];
  const path=trailImages[id]?'trails':'shore';
  const cc=license.replace(/\/$/,'').split('/').slice(-2).join(' ').toUpperCase().replace('ZERO ','0 ');
  return `<img src="cards/${path}/${id}.webp" alt="${escape(alt)}" draggable="false">
   <h3>${escape(alt)}</h3><p>${escape(copy)}</p>
   <figcaption>${source(url,escape(by))} · ${source(license,'CC '+cc)}</figcaption>`;
 }
 function journey(r,title,notes){
  const [minutes,heights]=trailProfiles[r.id];
  const length=r.metres/1000,low=Math.min(...heights),high=Math.max(...heights);
  const chapters=trailStories[r.id];
  const local=['hk_8','oth_44','lamma','mc_1','mc_2','mc_7','mc_8','hk_1','ws_1','lt_2','lt_3','oth_58'].includes(r.id);
  const guideLabel=local?t('沿途風景','Along the trail'):t('一帶風景','Around the trail');
  const peak=heights.indexOf(high)/(heights.length-1);
  const km=f=>length<1?Math.round(f*r.metres)+' m':+(length*f).toFixed(2)+' km';
  const yy=z=>Math.round(49-40*(z-low)/Math.max(50,high-low));
  const points=heights.map((z,n)=>(n*320/(heights.length-1))+','+yy(z)).join(' ');
  const profile=`<div class="trailPlot">
    <svg viewBox="0 0 320 54" preserveAspectRatio="none" aria-hidden="true">
     <path d="M0 16H320M0 34H320" stroke="#35593430" stroke-dasharray="2 4"/>
     <path id="relief" d="M0,54 L${points} L320,54Z" fill="#c6dbcb"/>
     <clipPath id="trekClip"><rect width="0" height="54"/></clipPath>
     <use href="#relief" clip-path="url(#trekClip)" fill="#659e78"/>
     <polyline points="${points}" fill="none" stroke="#21634e" stroke-linejoin="round" stroke-width="1.6"/>
     <g id="trailMarker"><path d="M0 0V54" stroke="#a94614" stroke-dasharray="3 2"/><circle r="5" stroke="white" stroke-width="2.5" fill="#ed742b"/></g>
    </svg>
    <input type="range" min="0" max="1000" value="0" id="trailSeek" aria-label="${t('拖動海拔圖，跳到山徑任一段','Scrub the elevation profile to move along the trail')}" title="${t('拖動查看沿途風景','Drag to explore the trail')}">
   </div>`;
  const guide=`<div class="shoreGallery trailGallery">
   ${chapters.map(([at,id,zh,en,body,copy],n)=>`<figure ${n?'hidden':''}>
    ${figure(id,t(zh,en),t(body,copy))}</figure>`).join('')}
   <div class="trailPager"><button data-do="trailJump" aria-label="${t('上一段','Previous scene')}">${i('next',17)}</button>
    <span></span><button data-do="trailJump" aria-label="${t('下一段','Next scene')}">${i('next',17)}</button></div>
   </div>`;
  const metric=(key,text)=>`<div><span>${key}</span><strong>${escape(text)}</strong></div>`;
  const end=r.id==='ws_2'?t('太古站','Tai Koo Station'):name(r.end);
  const ends=[name(r.start),end].filter(Boolean);
  const summaryTime=minutes?t('步行約 ','Walk · '):t('步行估算 ','Est. walk · ');
  const schedule=`<div class="trailFacts">
   <h3>${escape(ends.join(' → ')||name(r.region))}</h3>
   <div class="trailGrid">
    ${metric(t('全程','Distance'),(r.osm?'≈ ':'')+length+' km')}
    ${metric(minutes?t('參考時間','Walking time'):t('步行估算','Est. walk'),time(r))}
    ${metric(t('難度','Difficulty'),name(r.level)||t('未評級','Unrated'))}
    ${metric(t('海拔範圍（估算）','Est. elevation'),low+' – '+high+' m')}
   </div>
   ${high-low>=20?`<button class="trailHigh" data-do="trailJump" data-at="${peak}">${i('hike',17)}${t('查看路線最高點','View highest point')} · ${km(peak)} ${i('next',15)}</button>`:''}
   <p>${[name(r.region),name(r.kind)].filter(Boolean).map(escape).join(' · ')}</p>
   ${local?'':`<p>${t('相片介紹附近地貌與景點，部分在山徑以外。','Photos explore the surrounding area, including places off the trail.')}</p>`}
   <p>${minutes?t('步行時間參考漁護署資料。','Walking times from AFCD. '):t('以每小時 3 公里估算，未計坡度及休息。','Estimated at 3 km/h, excluding gradients and breaks. ')}${t('拖動海拔圖可跳到沿途不同位置。','Drag the elevation profile to explore any stretch.')}</p>
   ${notes}
   <div class="wayInfo">${source(r.url||'https://www.hiking.gov.hk/',r.osm?'OpenStreetMap':t('漁護署資料','AFCD guide'))}
   ${source('https://www.hiking.gov.hk/news/',t('郊遊通告','Trail notices'))}</div>
   <small>${t('模擬路線及海拔僅供預覽，不作導航。','Route and elevation are for preview only, not navigation.')}<br>
   © ${source('https://www.mapzen.com/rights/','Mapzen')}, ${source('https://openstreetmap.org/copyright','OpenStreetMap')} & ${source('https://www.mapzen.com/rights/#services-and-data-sources',t('其他來源','others'))}</small>
   </div>`;
  let current=-1,last=-1;
  function update(panel,f){
   const pos=Math.round(f*1000);
   if(pos===last&&f!==1&&f!==0)return;
   last=pos;
   const sample=f*(heights.length-1),index=Math.floor(sample);
   const h=heights[index]+((heights[index+1]??heights[index])-heights[index])*(sample-index);
   const seek=panel.querySelector('#trailSeek');
   seek.value=pos;
   const distance=length<1?Math.round(f*r.metres)+' / '+r.metres+' m':(length*f).toFixed(2)+' / '+length+' km';
   const altitude=t('海拔約 ','Elev. ≈ ')+Math.round(h)+' m';
   seek.setAttribute('aria-valuetext',distance+', '+altitude);
   panel.querySelector('#rider').textContent=distance;
   const caption=panel.querySelector('.seaTitle small').lastChild;
   const label=t('模擬行山','Hike')+' · '+altitude;
   if(caption.textContent!==label)caption.textContent=label;
   panel.querySelector('#trailMarker').setAttribute('transform',`translate(${320*f},0)`);
   panel.querySelector('#trailMarker circle').setAttribute('cy',yy(h));
   panel.querySelector('#trekClip rect').setAttribute('width',f*320);
   const chapter=chapters.findLastIndex(([start])=>start<=f);
   if(chapter===current)return;
   current=chapter;
   const gallery=panel.querySelector('.trailGallery');
   gallery.querySelectorAll('figure').forEach((fig,n)=>fig.hidden=n!==chapter);
   const pager=gallery.querySelector('.trailPager'),count=chapters.length;
   pager.querySelector('span').textContent=`${chapter+1} / ${count}`;
   pager.firstElementChild.dataset.at=chapters[(chapter+count-1)%count][0];
   pager.lastElementChild.dataset.at=chapters[(chapter+1)%count][0];
   if(!gallery.parentNode.hidden)panel.querySelector('.seaRead').scrollTop=0;
  }
  return {title,duration:summaryTime+time(r),profile,guide,guideLabel,schedule,update};
 }
 return {summary,journey};
}
