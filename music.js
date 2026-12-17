'use strict';
// Rows hold public catalogue identifiers, never preview URLs or audio data.
const soundtrack=(()=>{
 const tracks={};
 function song(key,title,artist,album,id,video,stamp='04'){
  tracks[key]={key,title,artist,album,id,video,stamp};
 }
 song('hongkong','Hong Kong','The Weeknd','6829122413','6829122414','hX9S94XsySk');
 // The official MV rejects embeds (150). The Apple Music widget still works.
 tracks.hongkong.watchOnly=true;
 song('tin','下一站天后','Twins','543651299','543651849','YHpdVHr2-X4','01');
 song('mong','油尖旺金毛玲','Serrini','1457944906','1457944910','HJ8FREaoyVo','05');
 song('susie','尖沙咀SUSIE','許冠傑','1702681082','1702681090',null,'05');
 song('queens','皇后大道東','羅大佑 · 蔣志光','1854013722','1854013723','ruUQg7E2-rQ','01');
 song('years','歲月如歌','陳奕迅','667921627','667921831','pr5jo1HZOu0');
 song('fuji','富士山下','陳奕迅','1720091272','1720091290','7qeShSmmsNg','01');
 song('moon','月半小夜曲','李克勤','1443304226','1443304352','NBrQaaEjYdQ','05');
 song('like','喜歡你','Beyond','1069347685','1069347695','U-bvp_hsinw','06');
 song('sky','海闊天空','Beyond','201575258','201575679','V4GUy2EHMMs');
 song('bike','單車','陳奕迅','667921627','667921841','AfPUiV-jamA','06');
 song('nextyear','明年今日','陳奕迅','667921627','667921833','8NJVNkzhJM4','05');
 song('wind','風箏與風','Twins','1061503395','1061503412','Sk1M0lBHcA4');
 song('heart','心淡','容祖兒','542187857','542187969','E4jPiazznkY','01');
 song('talk','Shall We Talk','陳奕迅','667921627','667921972','C4-TNnZdGQU','06');

 // Additional district selections. Video IDs below were checked with the
 // public iframe player. Use the catalogue widget for unavailable embeds.
 song('lion','獅子山下','羅文','651452700','651453009','tIWv2XHO2Mk');
 song('youth','牛頭角青年','my little airport','1542351618','1542351621','8QP_wfg8GU8','05');
 song('island','我以後不再去長洲','my little airport','1165414460','1165414581','7BuKW3qoS0Q');
 song('farewell','再見二丁目','楊千嬅','892772736','892772753','zBnibfbJ-fs','01');
 song('city','香港地','陳冠希','543330514','543330886','73G1aubwdHU','05');
 song('prayer','少女的祈禱','楊千嬅','892604183','892604185','DnNsXdCKXNM','01');
 song('red','你最紅','Twins','965106168','965106347','oLbwqbiud58','06');
 song('only','天下無雙','陳奕迅','1575742728','1575742917','qMH02suYLHM','04');
 song('pride','我的驕傲','容祖兒','535806546','535819996','O9dy5xw1Nv8','04');
 song('eyes','眼紅紅','Twins','820770171','820770445','Y5dgQWqw2qg','06');
 song('alice','給愛麗斯','陳奕迅','542910172','542910194','i3MZ_zmbVuM','06');
 song('forever','青春常駐','張敬軒','927355738','927355793','Wh27xW5vFqU','05');
 song('street','詩歌舞街','my little airport','1583189438','1583189439','iawYNtNw7G4','05');
 song('soft','綿綿','陳奕迅','651449675','651449688','eC9ZNLifjF4','01');
 song('tango','孤獨探戈','陳奕迅','667921627','667921837','IEnCNPNWlQ0','05');
 song('central','中環','側田','914679894','914679913',null,'01');
 song('wheel','幸福摩天輪','陳奕迅','892514705','892514706',null);
 song('tinshui','天水、圍城','李克勤','1477800148','1477800217',null,'05');
 song('saikung','出走半日到西貢','林一峰','1621283954','1621284490',null);
 song('sunset','夕陽無限好','陳奕迅','1443374875','1443375265',null);
 song('work','半斤八兩','許冠傑','1443411917','1443415044',null,'06');
 song('roam','浪子心聲','許冠傑','1443411917','1443415945',null);
 song('monsoon','季候風','王菲','1463501453','1463501764',null,'01');
 song('dream','夢中人','王菲','1463501453','1463501535',null,'05');
 song('breeze','風繼續吹','張國榮','892682410','892682436',null,'01');
 song('date','老派約會之必要','MC 張天賦','1635915573','1635915583',null,'06');
 song('small','小城大事','楊千嬅','905172864','905172869',null,'05');
 song('chase','追','張國榮','160063658','160063866',null);
 song('glory','光輝歲月','Beyond','1464503952','1464504134',null);
 song('photo','沙龍','陳奕迅','1443774258','1443774319',null,'05');

 // Four Heavenly Kings. Keep the Apple catalogue versions available even
 // when the corresponding official video cannot play in an iframe.
 song('endless','對你愛不完','郭富城','1726106312','1726106313','PwRbkDRG_vk');
 song('quiet','我是不是該安靜的走開','郭富城','1726103017','1726103018','ZPp_rvDB-pY','05');
 song('wild','狂野之城','郭富城','201659556','201659625',null,'01');
 song('calling','愛的呼喚','郭富城','68677240','68674254','SyzFsH4fcHk','06');
 song('sing','唱這歌','郭富城','269735238','269735258','UPB035PllHU','01');
 song('sakura','Para Para Sakura','郭富城','201543663','201543721',null,'06');

 song('tonight','今夜妳會不會來','黎明','1443389436','1443394752',null,'05');
 // The official video is Lai's re-recording. Apple Music has the original.
 song('summer','夏日傾情','黎明','1631307450','1631307524','MYfUybdXqYg');
 song('unspoken','情深說話未曾講','黎明','1443380795','1443380996',null,'06');
 song('sorry','對不起，我愛你','黎明','1443318090','1443318385',null,'01');
 song('rain','相逢在雨中','黎明','1443389436','1443393408',null,'05');
 song('travelEyes','眼睛想旅行','黎明','319988969','319989257',null);

 song('forget','忘情水','劉德華','892388435','892388446',null);
 song('together','一起走過的日子','劉德華','1443316109','1443316453',null,'06');
 song('ice','冰雨','劉德華','892687697','892687724',null,'05');
 song('secret','暗裡著迷','劉德華','892554643','892554659',null,'01');
 song('tenThousand','愛你一萬年','劉德華','892862347','892862372',null);
 song('seventeen','十七歲','劉德華','892787091','892787154',null,'06');

 song('kiss','吻別','張學友','1443431909','1443431915',null,'05');
 song('everyday','每天愛你多一些','張學友','1444116419','1444116580',null);
 song('far','遙遠的她','張學友','1443314619','1443314728',null,'01');
 song('foreverWalk','祇想一生跟你走','張學友','1443311335','1443311445',null,'06');
 song('concert','她來聽我的演唱會','張學友','1442587260','1442587367',null,'05');
 song('thousand','一千個傷心的理由','張學友','1440912481','1440912487',null,'01');
 const fourKings=[
  ['郭富城','Aaron Kwok'],['黎明','Leon Lai'],['劉德華','Andy Lau'],['張學友','Jacky Cheung']
 ].map(([artist,en])=>({artist,en,songs:Object.values(tracks).filter(s=>s.artist===artist)}));

 // A dedicated song wins over the landscape and district, including when
 // the same station was reached by panning or by completing a journey.
 const themes={
  tin:['tin','wind','like'],mong:['mong','heart','moon'],susie:['susie','nextyear','moon'],
  queens:['queens','talk','like'],harbour:['years','moon','sky','hongkong'],
  travel:['years','bike','sky','travelEyes'],summit:['fuji','nextyear','wind','far'],coast:['sky','wind','years','summer'],
  night:['moon','heart','nextyear','tonight'],streets:['like','talk','bike','wild'],park:['wind','bike','like','sakura']
 };
 // District codes correspond to the same 18 entries as the map navigator.
 // Each area starts on a different embeddable selection.
 const district={
  A:['city','central','wheel','dream','monsoon','secret'],B:['prayer','queens','heart','small','endless'],
  C:['tin','red','like','monsoon','rain'],D:['only','date','roam','breeze','everyday'],
  E:['mong','susie','street','moon','concert'],F:['forever','work','city','photo','together'],
  G:['years','pride','chase','sky','sing'],H:['lion','glory','tango','dream','tenThousand'],
  J:['youth','street','work','nextyear','unspoken'],K:['soft','small','fuji','heart','ice'],
  L:['nextyear','sunset','breeze','eyes','quiet'],M:['eyes','tinshui','small','wind','thousand'],
  N:['farewell','years','chase','soft','kiss'],P:['alice','bike','sunset','photo','foreverWalk'],
  Q:['wind','saikung','sky','roam','calling'],R:['bike','pride','glory','talk','seventeen'],
  S:['pride','tango','glory','city','sorry'],T:['island','sky','years','roam','forget']
 };
 Object.assign(themes,{
  tinsui:['tinshui','eyes','small','soft'],saikung:['saikung','wind','sky','roam'],
  wheel:['wheel','city','dream','monsoon'],stanley:['date','only','breeze','moon'],
  cheungchau:['sky','island','wind','years'],museum:['moon','photo','street','nextyear'],
  central:['central','city','wheel','dream'],taiKok:['street','mong','work','photo']
 });
 const stations=[
  ['tin','TIH',420],['mong','MOK',480],['susie','TST',455],['queens','WAC',475]
 ];
 const destinations=['centralpier','p1669','wan','mongkok','tst','airport','peak','west','cwb','cheungchau','shatin'];
 const fixed={
  central:'central',tinsui:'tinsui',stanley:'stanley',tai:'taiKok',wts:'H',tsz:'H',templewts:'H',
  nkt:'J',kwuntong:'J',kc:'G',ssp:'F',taipo:'P',tsuen:'K',tuen:'L',tko:'Q',tsingyi:'S',
  p1669:'tin',wan:'queens',mongkok:'mong',tst:'susie',clock:'susie',cultural:'susie',star:'susie',
  centralpier:'harbour',wheel:'wheel',ifc:'harbour',airport:'travel',stadium:'travel',
  expoasia:'travel',peak:'summit',tailung:'summit',ngong:'summit',shek:'H',dragon:'summit',
  cwb:'streets',west:'night',mplus:'museum',icc:'night',temple:'night',sea:'night',jordan:'night',
  shatin:'R',cheungchau:'cheungchau',lamma:'coast',saikung:'saikung',sheko:'coast',taio:'coast'
 };
 function themeOf(row){
  const [key,zh,,x,y,,d]=row;
  if(fixed[key])return fixed[key];
  for(const [theme,stop,radius] of stations){
   const [,,sx,sy]=rail.stops[stop];
   if((x-sx)**2+(y-sy)**2<radius**2)return theme;
  }
  if(/機場|航站|鐵路站|客運大樓|口岸|高鐵|啟德/.test(zh))return 'travel';
  if(/山頂|山峰|郊野公園|山徑|山道|行山|山嶺|遠足徑/.test(zh))return 'summit';
  if(/碼頭|海灘|泳灘|海岸|海濱|沙灘|避風塘|海旁|海灣/.test(zh))return 'coast';
  if(/夜市|戲院|劇院|音樂廳|酒吧|廟街/.test(zh))return 'night';
  if(/街市|小食|茶餐廳|咖啡|商場|餅店/.test(zh))return 'streets';
  if(/花園|公園|遊樂場|草地/.test(zh))return 'park';
  return d;
 }
 function playlist(theme){return (themes[theme]||district[theme]||themes.harbour).map(key=>tracks[key])}
 // A local cell index keeps map drags independent of the number of places.
 const size=640,grid=new Map(),cell=(a,b)=>a+':'+b;
 for(const row of directory){
  const key=cell(Math.floor(row[3]/size),Math.floor(row[4]/size));
  if(!grid.has(key))grid.set(key,[]);
  grid.get(key).push(row);
 }
 function nearest(x,y){
  let found,dist=size*size;
  const a=Math.floor(x/size),b=Math.floor(y/size);
  for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
   for(const row of grid.get(cell(i,j))||[]){
    const d=(x-row[3])**2+(y-row[4])**2;
    if(d<dist){dist=d;found=row}
   }
  }
  return found;
 }
 // A web-cleared local recording belongs only to the default opener.
 const openingTracks=[tracks.years,tracks.hongkong];
 const openingTrack=openingTracks[0];
 const openingAudio='';
 return {tracks,fourKings,destinations,themeOf,playlist,nearest,openingTracks,openingTrack,openingAudio};
})();
