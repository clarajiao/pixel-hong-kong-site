'use strict';
function makeOutdoors({t,name,i,escape,tagged,panel,tray,ferry,open,fit,preview,remember}){
 const {piers,ferries,legs,trails,fold}=outdoorsData;
 // Compact map labels. The full boarding locations are available on the ticket.
 const short={
  1326:'蒲台島|Po Toi',1336:'赤柱|Stanley',1125:'香港仔|Aberdeen',1323:'模達灣|Mo Tat Wan',1124:'索罟灣|Sok Kwu Wan',1122:'北角村|Pak Kok Tsuen',1123:'榕樹灣|Yung Shue Wan',
  1102:'中環 5 號|Central 5',1101:'長洲|Cheung Chau',1108:'中環 6 號|Central 6',1107:'梅窩|Mui Wo',1109:'坪洲|Peng Chau',1126:'中環 4 號|Central 4',1348:'索罟灣|Sok Kwu Wan',
  1337:'中環 3 號|Central 3',1127:'愉景灣|Discovery Bay',1324:'喜靈洲|Hei Ling Chau',1115:'芝麻灣|Chi Ma Wan',1133:'馬料水|Ma Liu Shui',1132:'東平洲|Tung Ping Chau',
  1103:'馬灣|Ma Wan',1104:'中環 2 號|Central 2',1105:'荃灣|Tsuen Wan',1110:'北角西|North Point W',1111:'紅磡北|Hung Hom N',1112:'九龍城|Kowloon City',1349:'北角東|North Point E',
  1320:'觀塘|Kwun Tong',1355:'啟德|Kai Tak',1321:'西灣河|Sai Wan Ho',1322:'三家村|Sam Ka Tsuen',1113:'屯門|Tuen Mun',1114:'東涌|Tung Chung',1117:'沙螺灣|Sha Lo Wan',1120:'大澳|Tai O',
  1136:'深涌|Sham Chung',1137:'荔枝莊|Lai Chi Chong',1134:'塔門|Tap Mun',13:'高流灣|Ko Lau Wan',1130:'黃石|Wong Shek',1119:'尖沙咀|Tsim Sha Tsui',1339:'中環 7 號|Central 7',1118:'灣仔|Wan Chai',
  1356:'坪洲|Peng Chau',1340:'聖母神樂院|Trappist Haven',1128:'愉景灣|Discovery Bay',1352:'東龍洲|Tung Lung Chau',1343:'沙頭角|Sha Tau Kok',1342:'吉澳|Kat O',1350:'梅窩|Mui Wo',
  1332:'香港仔海濱|Aberdeen Promenade',1331:'鴨脷洲|Ap Lei Chau',1333:'香港仔魚市場|Fish Market',1351:'西灣河|Sai Wan Ho',1327:'東龍洲北|Tung Lung N',23:'馬料水|Ma Liu Shui',
  1354:'荔枝窩|Lai Chi Wo',1358:'中環 8 號|Central 8',1357:'紅磡南|Hung Hom S',6:'西貢|Sai Kung',7:'伙頭墳洲|Town Island',8:'鴨洲|Ap Chau',1131:'赤徑|Chek Keng',
  17:'糧船灣|High Island',19:'愉景灣北|Discovery Bay N',20:'將軍澳南|Tseung Kwan O S',16:'滘西村|Kau Sai Village',11:'大水坑|Tai Shui Hang',
  201:'尖東|TST East',202:'西九龍|West Kowloon',203:'灣仔會展|HKCEC',204:'中環 9 號|Central 9',205:'大廟灣|Joss House Bay'
 };
 const pier=id=>short[id]?.split('|')||piers[id].slice(0,2);
 const label=id=>name(pier(id));
 const timetable=makeSailings({t,escape,label});
 const shore=makeShore({t,escape,label});
 const sailings=new Map(ferries.map(f=>[f.id,f]));
 const walks=new Map(trails.map(f=>[f.id,f]));
 const long=['mc','lt','hk','ws'];
 for(const id of long){
  const parts=trails.filter(r=>r.id.startsWith(id+'_')).sort((a,b)=>a.section-b.section);
  walks.set(id,{id,parts,title:parts[0].title,kind:parts[0].kind,region:[],level:[],
    start:parts[0].start,end:parts.at(-1).end,metres:parts.reduce((s,r)=>s+r.metres,0),paths:parts.flatMap(r=>r.paths)});
 }
 const groups={o:['離島及港外','Outlying islands'],i:['港內','Harbour'],k:['定期街渡','Scheduled kai-to'],d:['按需街渡','On-demand kai-to'],s:['特別航線','Special']};
 const aliases={
  mc_1:'萬宜水庫 東壩 High Island Reservoir',mc_2:'西灣 鹹田灣 咸田灣 大浪西灣 Ham Tin Sai Wan',mc_4:'馬鞍山 Ma On Shan',
  mc_5:'獅子山 Lion Rock',mc_8:'大帽山 Tai Mo Shan',lt_2:'大東山 Sunset Peak',lt_3:'鳳凰山 Lantau Peak',hk_8:"龍脊 Dragon's Back",
  hk_5:'渣甸山 畢拿山 Jardines Lookout Mount Butler',ws_1:'孖崗山 紫羅蘭山 The Twins Violet Hill',ws_2:'太古 Tai Koo',cty_23:'東平洲 Tung Ping Chau',
  lamma:'南丫岛 南Y島',wall:'Cheung Chau Mini Great Wall',oth_44:'龙脊'
 };
 const links={302:['oth_30'],312:['mc_2'],1101:['wall'],1123:['lamma'],1124:['lamma'],1348:['lamma'],1109:['peng'],1356:['peng'],1107:['lt_1','lt_12'],1350:['lt_1'],1120:['lt_6','lt_7'],1115:['cty_15'],1132:['cty_23'],1354:['nat_15','cty_33'],1342:['oth_40'],8:['oth_27'],1137:['oth_29'],1130:['fmy_9'],1131:['mc_2']};
 const paired=f=>[...new Set(f.stops.flatMap(k=>links[k]||[]))];
 const priority=['7005','7009','7008','7006','7007','7010','7015','7025','7017','7016','7026','7057','7030','7031'];
 const fav=['hk_8','lamma','wall','peng','mc_2','mc_5','mc_8','lt_2','lt_3','ws_1','cty_23'];
 const order=(rows,keys)=>[...rows].sort((a,b)=>(keys.indexOf(a.id)+1||999)-(keys.indexOf(b.id)+1||999)||a.id.localeCompare(b.id,'en',{numeric:true}));
 const bySea=order(ferries,priority),onFoot=order(trails,fav);
 const islandRoutes={saikung:'sk-6-302',tapmun:'7026',pingchau:'7016',kat:'7000006',sharp:'sk-6-302',tunglung:'7035',taio:'7025',cheungchau:'7005',lamma:'7009',peng:'7007',potoi:'7057',yung:'7009',sok:'7008',mui:'7006',db:'7010',shatau:'7000025',mawan:'7017',tungchung:'7000004',d1809:'7055',d1966:'7000006',d1275:'7000014'};
 const hikes={dragon:'hk_8',p1773:'hk_8',bigwave:'hk_8',tailung:'mc_8',d1873:'mc_5',d1507:'lt_2',d1837:'lt_3',eastdam:'mc_1',ngong:'lt_3',d930:'mc_3',d931:'mc_1',d1275:'mc_2',taio:'lt_6',mui:'lt_1',cheungchau:'wall',lamma:'lamma',yung:'lamma',sok:'lamma',peng:'peng',pingchau:'cty_23',kat:'oth_40',sharp:'oth_30',d1809:'nat_15',d1966:'oth_27'};
 function shortcuts(row){
  const [id,zh,,x,y]=row;
  let boat=islandRoutes[id],back=boat&&!['saikung','shatau','tungchung'].includes(id);
  if(!boat&&/碼頭|登岸|梯台/.test(zh)&&!['centralpier','star'].includes(id)&&!/汽車|貨運|郵輪/.test(zh)){
   const dist=k=>Math.hypot(x-piers[k][2],y-piers[k][3]);
   const dock=Object.keys(piers).map(Number).sort((a,b)=>dist(a)-dist(b))[0];
   const f=bySea.find(r=>r.stops[0]===dock)||bySea.find(r=>r.stops.includes(dock));
   if(f&&dist(dock)<130){boat=f.id;back=f.stops.at(-1)===dock}
  }
  const link=(k,key,icon,title,reverse=false)=>key?`<button data-do="pickRoute" data-mode="${k}" data-route="${key}" data-back="${reverse}" aria-label="${title}" title="${title}">${i(icon,19)}</button>`:'';
  return link('ferry',boat,'boat',t('查看航線','Show ferry'),back)+link('hike',hikes[id],'hike',t('行山路線','Show trail'));
 }
 const selected={ferry:'',hike:''};
 let listTop=0,day,showSchedule=false;
 let reversed=false,returnView=null,query='',group='',level='';
 const numerals=['','一','二','三','四','五','六','七','八','九','十','十一','十二'];
 const simplified=new Map(fold.match(/../gu).map(pair=>[...pair]));
 const normal=s=>[...s.toLowerCase()].map(c=>simplified.get(c)||c).join('').replace(/[\s·'’_()（）.\-→、]/g,'');
 const seaGroup=f=>f.id==='tin-hau'?'s':f.ref[0];
 function brand(f){
  if(['7030','7031'].includes(f.id))return t('天星小輪','Star Ferry');
  if(f.codes)return t('按需街渡','On demand');
  if(f.ref==='i07')return t('水上的士','Water Taxi');
  if(f.id==='tin-hau')return t('天后誕限定','Tin Hau Festival');
  return name(groups[seaGroup(f)]);
 }
 function title(r){
  return name(r.title)+(r.section?t(' · 第 '+r.section+' 段',' · Stage '+r.section):r.parts?t(' · 全程',' · Full trail'):'');
 }
 function trailEnds(r){
  return [...new Set([name(r.start),name(r.end)].filter(Boolean))].join(' → ');
 }
 function length(r){return (r.osm?'≈ ':'')+(r.metres/1000)+' km'}
 const longKey=r=>r.id.split('_')[0];
 const index=new Map();
 for(const r of walks.values()){
  const stage=r.section?[r.title[0]+r.section,r.title[0]+'第'+r.section+'段',r.title[0]+'第'+numerals[r.section]+'段',r.title[1]+' Stage '+r.section]:[];
  index.set(r.id,normal([r.id,...stage,...r.title,...r.kind,...r.region,...r.level,...r.start,...r.end,aliases[r.id]||'',r.section?'第'+r.section+'段':''].join(' ')));
 }
 for(const f of ferries){
  const words=f.stops.flatMap(k=>[...pier(k),piers[k][0],piers[k][1],piers[k][4]]);
  const extra=['7030','7031'].includes(f.id)?'天星小輪 天星小轮 Star Ferry':f.ref==='i07'?'水上的士 Water Taxi':f.id==='tin-hau'?'天后誕 天后诞':'';
  index.set(f.id,normal([...words,f.id,...groups[seaGroup(f)],extra,...(f.codes||[]),
   f.stops.includes(302)?'橋咀洲 橋嘴洲 Sharp Island':'',f.stops.includes(304)?'鹽田梓':'',f.stops.includes(303)?'半月灣 Half Moon Bay':'',f.ref==='k02'||f.ref==='k15'?'東龍島 东龙岛':'',f.stops.includes(1103)?'馬灣 马湾':''].join(' ')));
 }
 function choose(k,id,back=false){
  if(id==='all'||!id){
   reset();open(k,!id);return true;
  }
  const item=(k==='ferry'?sailings:walks).get(id);
  if(!item)return false;
  if(tray?.querySelector('#wayList')){
   listTop=tray.scrollTop;
   returnView=remember();
  }else if(!selected[k])reset();
  day=undefined;showSchedule=false;
  selected[k]=id;reversed=!!(back&&item.swap);
  open(k);return true;
 }
 function route(k,id=selected[k]){
  if(!id)return null;
  if(k==='hike'){
   const r=walks.get(id),pts=r.paths.flat(),labels=[];
   if(r.parts){
    for(const p of r.parts)labels.push([...p.start,...p.paths[0][0]]);
    if(r.id!=='lt')labels.push([...r.end,...pts.at(-1)]);
   }else if(r.paths.length===1){
    const first=pts[0],last=pts.at(-1);
    const loop=Math.hypot(first[0]-last[0],first[1]-last[1])<65;
    const start=r.start[0]&&r.id!=='wall'?r.start:['起點','Start'];
    const end=r.id==='ws_2'?['太古站','Tai Koo Station']:r.end[0]?r.end:['終點','Finish'];
    labels.push([...start,...first]);
    if(!loop)labels.push([...end,...last]);
   }
   return {id:r.id,key:k,pts,paths:r.paths,stages:r.parts?.map(p=>p.id),labels,color:'#ff9845',destination:r.title};
  }
  const f=sailings.get(id),ids=[...f.stops],pts=[],indices=[0];
  if(reversed&&f.swap)ids.reverse();
  for(let j=1;j<ids.length;j++){
   const a=ids[j-1],b=ids[j];
   const line=legs[Math.min(a,b)+'-'+Math.max(a,b)];
   const leg=a<b?line:[...line].reverse();
   pts.push(...leg.slice(j===1?0:1));indices.push(pts.length-1);
  }
  const labels=ids.map(id=>[...pier(id),...piers[id].slice(2,4)]);
  return {id:f.id,key:k,pts,ids,labels,indices,color:'#ffdf57',destination:labels.at(-1)};
 }
 const button=(k,id,label,sub='',ink='')=>`<button ${ink?`style="--route-ink:${ink}"`:''} data-do="pickRoute" data-mode="${k}" data-route="${id}"><span>${escape(label)}${sub?`<small>${escape(sub)}</small>`:''}</span>${i('next',15)}</button>`;
 function row(k,r,ink){
  if(k==='hike')return button(k,r.id,title(r),[length(r),name(r.level),trailEnds(r)].filter(Boolean).join(' · '),ink);
  return button(k,r.id,r.stops.map(label).join(' → '),brand(r),ink);
 }
 function colour(k,r){
  if(k==='ferry')return {o:'#ffdc50',k:'#ff9e4f',i:'#fff8d6',d:'#62f1d8',s:'#f6a9dc'}[seaGroup(r)];
  return {mc:'#ffd850',ws:'#93e6ff',lt:'#ff9f52',hk:'#ffc6db'}[longKey(r)]||'#ff9655';
 }
 function chooser(k,tabs=''){
  const hike=k==='hike';
  const prompt=hike?t('搜尋山徑、山峰或地區','Search trails, peaks or areas'):t('搜尋離島、碼頭或航線','Search islands, piers or routes');
  const options=hike?[['long',t('四大長徑','Long trails')],...Array.from(new Map(trails.map(r=>[r.region[0],name(r.region)])))]:Object.keys(groups).map(g=>[g,name(groups[g])]);
  function select(id,all,items,value){
   return `<select id="${id}" aria-label="${all}"><option value="">${all}</option>${items.map(([key,v])=>`<option value="${key}" ${key===value?'selected':''}>${escape(v)}</option>`).join('')}</select>`;
  }
  const levels=['Easy','Moderate','Demanding','Difficult','Very Difficult'].map(e=>[e,name(trails.find(r=>r.level[1]===e).level)]);
  const filters=[['',t('全部','All')],['o',t('離島','Islands')],['i',t('港內','Harbour')],['k',t('街渡','Kai-to')],['d',t('按需','On call')],['s',t('特別','Special')]];
  if(!hike)panel(t('搭一程','Hop on!'),tabs+`<div class="waySearch seaSearch">
    ${i('search',17)}<input type="search" id="wayQuery" autocomplete="off" aria-label="${prompt}" placeholder="${prompt}" value="${escape(query)}">
   </div><div class="seaFilters">${filters.map(([key,v])=>`<button data-group="${key}" aria-pressed="${key===group}">${v}</button>`).join('')}</div>
   <div class="seaHeading">${t('選擇航線','Choose a route')}${guideFitButton('wayCount',i,t)}</div><div id="wayList" class="wayList seaList"></div>`);
  else panel(t('選行山路線','Choose a trail'),`<div class="waySearch">
    <input type="search" id="wayQuery" autocomplete="off" aria-label="${prompt}" placeholder="${prompt}" value="${escape(query)}">
   </div><div class="wayFilters">${select('wayGroup',hike?t('所有地區','All areas'):t('所有航線','All services'),options,group)}
   ${select('wayLevel',t('所有難度','All levels'),levels,level)}${guideFitButton('wayCount',i,t)}</div><div id="wayList" class="wayList"></div>`);
  function results(){
   const terms=query.trim().split(/\s+/).map(normal).filter(Boolean);
   const matches=r=>terms.every(s=>index.get(r.id).includes(s));
   const rows=hike?onFoot.filter(r=>(!group||(group==='long'?r.section:r.region[0]===group))&&(!level||r.level[1]===level)&&matches(r)):
    bySea.filter(f=>(!group||seaGroup(f)===group)&&matches(f));
   const full=hike&&!level&&(!group||group==='long')?long.map(id=>walks.get(id)).filter(matches):[];
   const head=s=>`<h3>${s}</h3>`;
   const matchesOnMap=rows.length?rows:full;
   el('wayCount').textContent=String(matchesOnMap.length);
   el('wayCount').parentElement.disabled=!matchesOnMap.length;
   const distance=new Map();
   preview(k,matchesOnMap.map(item=>{
    const r=route(k,item.id);
    // Compare boarding points for ferries, and the path itself for a hike.
    let nearest=Infinity;
    for(const [x,y] of hike?r.pts:r.labels.map(p=>p.slice(2,4))){
     nearest=Math.min(nearest,(x+X0-cx)**2+(y+Y0-cy)**2);
    }
    distance.set(item.id,nearest);
    return {id:r.id,paths:r.paths||[r.pts],color:colour(k,item),labels:r.labels};
   }));
   rows.sort((a,b)=>distance.get(a.id)-distance.get(b.id));
   const lines=rows.map(r=>hike?row(k,r,colour(k,r)):seaRow(r,terms));
   if(full.length)lines.splice(group||terms.length?0:3,0,head(t('四大長徑 · 全程','Full-length trails')),full.map(r=>row(k,r)).join(''),head(t('路線及分段','Trails and stages')));
   el('wayList').innerHTML=lines.join('')||`<p class="hint">${t('找不到路線，請試其他地名或篩選條件。','No matches. Try another name or filter.')}</p>`;
  }
  el('wayQuery').oninput=e=>{query=e.target.value;results()};
  if(hike)el('wayGroup').onchange=e=>{group=e.target.value;results()};
  else for(const btn of tray.querySelectorAll('[data-group]'))btn.onclick=()=>{
   group=btn.dataset.group;
   for(const b of btn.parentNode.children)b.setAttribute('aria-pressed',b===btn);
   results();
  };
  if(hike)el('wayLevel').onchange=e=>{level=e.target.value;results()};
  results();
  tray.scrollTop=listTop;
 }

 function seaRow(f,terms){
  const stops=[...f.stops];
  // A single island search keeps the usual outbound trip. Two named piers
  // can request the opposite direction, e.g. "榕樹灣 中環".
  const matches=(id,s)=>normal([...pier(id),...piers[id].slice(0,2),piers[id][4]||''].join(' ')).includes(s);
  const back=!!(f.swap&&terms.length>1&&matches(stops.at(-1),terms[0])&&matches(stops[0],terms.at(-1)));
  if(back)stops.reverse();
  const loop=stops[0]===stops.at(-1);
  const line=loop?[...new Set(stops)].map(label).join(' · '):label(stops[0])+' → '+label(stops.at(-1));
  const sub=stops.length>2&&!loop?t('經 ','via ')+stops.slice(1,-1).map(label).join(' · '):seaGroup(f)==='o'?t('離島','Island'):brand(f);
  return `<button data-do="pickRoute" data-mode="ferry" data-route="${f.id}" data-back="${back}">
   ${shore.image(loop?stops[1]:stops.at(-1),true)}<span>${escape(line)}<small>${escape(sub)} · ${timetable.summary(f,back)}</small></span>${i('next',15)}</button>`;
 }

 const source=(href,text)=>`<a target="_blank" rel="noopener" href="${escape(href)}">${text} ↗</a>`;
 const menu=(text,n)=>`<button class="wayMenu" data-do="routeList">${i('search',17)}${text}<span>${n} ${i('down',14)}</span></button>`;
 const list=(title,items)=>items.length?`<div class="wayList"><h3>${title}</h3>${items.join('')}</div>`:'';
 function ticket(f,r){
  let note='';
  if(f.codes)note=t('按需求開航。圖示為服務地區，請先向營辦商確認上落點及時間。','On request. Points show service areas. Confirm boarding locations and times with the operator.');
  else if(f.id==='tin-hau')note=t('只在天后誕當日及前一天開航。','Only on the Tin Hau Festival and the day before.');
  else if(f.id==='westk')note=t('試辦航線。','Trial route.');
  else if(f.id==='7000029')note=t('只在星期二開航，公眾假期除外。','Tuesdays only, excluding public holidays.');
  else if(['k13','k02','k15'].includes(f.ref))note=t('只在週末及公眾假期開航。','Weekends and public holidays only.');
  else if(f.ref==='k20')note=t('沙頭角屬邊境禁區，請先查閱進出安排。','Check access arrangements for Sha Tau Kok before your trip.');
  else if(f.ref==='k10')note=t('指定日子開航，停靠碼頭按班次而異。','Selected days only. Calls vary by sailing.');
  else if(f.ref==='o08')note=t('部分班次不停芝麻灣。','Some sailings skip Chi Ma Wan.');
  else if(f.id==='7000016')note=t('限指定上課日。','Selected school days only.');
  const compact=r.ids.length<4,first=label(r.ids[0]),last=label(r.ids.at(-1));
  const boarding=key=>key===1108&&f.id==='7006'?t('中環六號碼頭（東面泊位）','Central Pier 6 (east berth)'):name(piers[key]);
  const line=compact?`<strong>${first}</strong>${r.ids.length===3?`<small>${t('經','via')} ${label(r.ids[1])}</small>`:i('down',14)}<strong>${last}</strong>`:
   `<strong>${r.ids.map(label).join(' → ')}</strong>`;
  return `<div class="seaBack"><button data-do="routeList">${i('back',17)}${t('所有航線','All routes')}</button><span>${timetable.summary(f,reversed)}</span></div>`+
   `<div class="wayTicket"><div>${ferry}<b>${brand(f)}</b></div><div>${line}</div>${f.swap?tagged('reverse','swap',t('對調方向','Reverse trip')):''}</div>
   <div class="wayActions"><button class="primary yellow" data-do="ride">${t('上船','Board ferry')} ${i('arrow',18)}</button>${tagged('routeFit','fit',t('查看全程','Fit route'))}</div>
   ${note?`<p class="wayNote">${note}</p>`:''}
   <details class="seaDetails" ${showSchedule?'open':''}><summary>${f.codes?t('預約與船費','Booking & fares'):t('本週船期與票價','This week & fares')}</summary>${timetable.schedule(f,r,day)}</details>
   <div class="wayList wayStops">${r.ids.map((key,j)=>`<button data-do="wayStop" data-index="${j}"><b>${j+1}</b>${escape(boarding(key))}</button>`).join('')}</div>
   <p class="hint">${t('航線示意 · 上船後播放海浪、風聲與鳥鳴，可隨時靜音。','Illustrative route · Mute waves, wind and birds any time on board.')}</p>`+
   list(t('上岸行山','Island walks'),(links[r.ids.at(-1)]||[]).map(id=>row('hike',walks.get(id))));
 }
 function notices(r){
  const callouts=[];
  const notes={
   lt_7:t('二澳一帶有通行限制。','Access is restricted near Yi O.'),
   lt_8:t('狗嶺涌至分水坳有封路通告。','There is a closure notice between Kau Ling Chung and Fan Shui Au.'),
   cty_2:t('南涌郊遊徑部分路段有封路通告。','A section of Nam Chung Country Trail has a closure notice.'),
   cty_7:t('大灘郊遊徑部分路段有封路通告。','A section of Tai Tan Country Trail has a closure notice.'),
   cty_15:t('十塱營地至十塱涌口有封路通告。','Check the closure near Shap Long Campsite.'),
   cty_33:t('烏蛟騰經三椏涌往三椏的山徑有封路通告。','Check the closure between Wu Kau Tang and Sam A via Sam A Chung.'),
   nat_4:t('八仙嶺自然教育徑部分路段有封路通告。','A section of Pat Sin Leng Nature Trail has a closure notice.'),
   mc_2:t('浪茄灣營地附近 M021 有改道通告。','Check the diversion at M021 near Long Ke Wan Campsite.')
  };
  const alert=(r.parts||[r]).map(s=>notes[s.id]).filter(Boolean).join(' ');
  if(alert)callouts.push(t('2026 年 12 月通告摘要 · ','Dec 2026 notices · ')+alert);
  if(r.id==='ws_2'||r.id==='ws')callouts.push(t('第 2 段在太古站轉乘港鐵至藍田站，地圖只繪步行部分。','Stage 2 includes an MTR ride from Tai Koo to Lam Tin. Only walking sections are drawn.'));
  if(!r.parts&&r.paths.length>1)callouts.push(t('圖中分開繪出各段，未連接的地方請查閱路線資料。','Separate mapped stretches. Check route details for connections.'));
  return callouts.map(text=>`<p class="wayNote">${text}</p>`).join('');
 }
 const trail=makeTrailGuide({t,name,i,escape,source});
 function trailTitle(r){
  return title(r)+(r.id==='hk_8'?t(' · 龍脊'," · Dragon’s Back"):'');
 }
 function pathCard(r){
  const related=bySea.filter(f=>paired(f).includes(r.id));
  const stage=r.section?walks.get(longKey(r)):r;
  const info=r.osm?t('地圖所示路段估算','Mapped portions only'):r.parts?t('各段合計','Sum of stages'):name(r.kind);
  const details=r.parts?'':source(r.url||'https://www.hiking.gov.hk/',r.osm?'OpenStreetMap':r.url?t('漁護署詳情','AFCD guide'):t('郊野樂行','Enjoy Hiking'));
  const subtitle=[name(r.region),length(r),r.parts?r.parts.length+t(' 段',' stages'):name(r.level)||t('未評級','Unrated')].filter(Boolean).join('  ·  ');
  return menu(t('選山徑 · 地區 / 難度','Find a trail'),trails.length)+
    `<div class="wayTrail"><div>${i('hike',21)}${escape(subtitle)}</div><h3>${escape(trailTitle(r))}</h3><p>${escape(trailEnds(r))}</p>${trail.summary(r)}</div>
    <div class="wayActions">${r.paths.length===1?`<button data-do="ride" class="primary">${i('hiker',18)} ${t('模擬行山','Follow trail')}</button>`:''}
    <button class="wayFit" data-do="routeFit">${i('fit',17)} ${t('全程','Fit trail')}</button></div>
    ${notices(r)}
    <div class="wayInfo"><span>${escape(info)}</span>${details}</div>
    <p class="wayCaution">${t('路線僅供預覽，出發前請查閱','For preview only. Check ')}${source('https://www.hiking.gov.hk/news/',t('郊遊通告','trail notices'))}</p>`+
    list(t('接駁渡輪','Nearby ferries'),related.map(f=>row('ferry',f)))+
    (stage.parts?list(t('分段選擇','Explore stages'),[...(r.section?[row('hike',stage)]:[]),...stage.parts.filter(s=>s!==r).map(s=>row('hike',s))]):'')+
    list(t('四大長徑','Long trails'),long.filter(id=>id!==stage.id).map(id=>row('hike',walks.get(id))));
 }
 function render(k,tabs){
  if(!selected[k]){chooser(k,tabs);return}
  const hike=k==='hike';
  const content=hike?pathCard(walks.get(selected.hike)):ticket(sailings.get(selected.ferry),route(k));
  panel(hike?t('行山路線','Hiking trails'):t('渡輪航線','Ferry crossing'),content);
 }
 function back(k){
  if(!selected[k])return false;
  selected[k]='';reversed=false;
  returnView?.();returnView=null;
  open(k,true);
  return true;
 }
 function handle(b,k,r){
  switch(b.dataset.do){
   case 'routeList':return back(k);
   case 'guideFit':
   case 'routeFit':fit(r.pts);break;
   case 'wayStop':fit([r.labels[+b.dataset.index].slice(2,4)]);break;
   case 'reverse':if(k==='ferry'&&sailings.get(r.id).swap){showSchedule=tray.querySelector('.seaDetails').open;reversed=!reversed;open(k,true)}break;
   case 'sailDay':{
    day=+b.dataset.day;
    const box=b.closest('.sailWeek'),container=box.parentNode;
    box.outerHTML=timetable.schedule(sailings.get(r.id),r,day);
    container.querySelector('[data-day="'+day+'"]').focus({preventScroll:true});break;
   }
   default:return false;
  }
  return true;
 }
 function reset(){selected.ferry=selected.hike='';returnView=null;reversed=showSchedule=false;query=group=level='';listTop=0;day=undefined}
 function onboard(r){
  if(r.key==='hike'){
   const walk=walks.get(r.id);
   return trail.journey(walk,trailTitle(walk),notices(walk));
  }
  const f=sailings.get(r.id);
  return {duration:timetable.duration(f.id),guide:shore.itinerary(r.ids),schedule:timetable.schedule(f,r,day)};
 }
 return {choose,route,render,back,handle,shortcuts,reset,onboard};
}
