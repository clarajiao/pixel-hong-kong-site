'use strict';
function makeShore({t,escape,label}){
 const same={1102:1126,1104:1126,1108:1126,1337:1126,1339:1126,1358:1126,204:1126,
  1348:1124,1356:1109,1350:1107,1128:1127,19:1127,1349:1110,1357:1111,1351:1321,
  1332:1125,1333:1125,1327:1352,23:1133,201:1119,203:1118};
 const chapters={
  307:['麻南笏半島 · 白沙灣','Ma Nam Wat & Hebe Haven','麻南笏半島把白沙灣與外面的西貢海分開。從船上比較兩側海面，朝白沙灣的一面是帆船聚集的泊區。','The Ma Nam Wat peninsula separates sheltered Hebe Haven from Port Shelter. Look back towards the yacht moorings on the inner side.'],
  308:['早禾坑 · 西貢內海','Tso Wo Hang & Inner Port Shelter','離開西貢墟往東北，岸線在早禾坑一帶轉了個彎。回望對岸，可辨認西貢市中心海旁的一排碼頭。','Northeast of Sai Kung the shore curls around Tso Wo Hang. Look back across Inner Port Shelter to pick out the row of piers at Sai Kung.'],
  309:['大頭洲 · 滘西洲水道','Tai Tau Chau & Kau Sai Chau','大頭洲在滘西洲北面，兩島之間隔着狹窄的水道。從海面望去，兩邊的山坡像是連成了一片。','Tai Tau Chau is just north of Kau Sai Chau. The narrow channel separating the two can disappear from view as their hillside silhouettes overlap.'],
  310:['沙咀 · 三星灣','Sha Tsui & Trio Beach','沙咀位於白沙灣口附近，沿岸是小岬角和沙灘。從水面循岸線望去，可找找鄰近的三星灣泳灘。','Near the mouth of Hebe Haven, small headlands break up the sandy coves at Sha Tsui. Trace the shore from the water to nearby Trio Beach.'],
  311:['北丫 · 糧船灣','Pak A & High Island','北丫是糧船灣的一條小村。靠岸時看看近岸的小島洲仔，再回望村後連向萬宜水庫的山坡。','Pak A is a small village on High Island. Look for the islet of Chau Tsai just offshore and the hills rising behind the village towards High Island Reservoir.'],
  313:['南風灣 · 天文公園','Nam Fung Wan & Astropark','南風灣在萬宜水庫西壩附近。沿岸有創興水上活動中心和天文公園，另一邊是水庫的堤岸。','Nam Fung Wan lies by the west dam of High Island Reservoir. The nearby shore is home to the water sports centre and the Astropark.'],
  1123:['榕樹灣大街 · 洪聖爺灣','Main Street & Hung Shing Yeh Beach',
   '南丫島西北的村屋沿海灣排開。從碼頭走進大街，經過天后古廟，往南便是洪聖爺灣。抬頭找找山脊上的白色風車，那是南丫風采發電站。',
   'Houses wrap around the bay in northwest Lamma. Walk down Main Street past Tin Hau Temple towards Hung Shing Yeh Beach. The white turbine on the ridge is Lamma Winds.'],
  1124:['索罟灣海鮮街 · 漁排','Waterfront restaurants & fish rafts','山丘圍出避風的海灣，漁排浮在村前。沿海鮮街走到天后廟，再往海邊走，可見二戰時開鑿的神風洞。','Hills shelter the village and its floating fish farms. Follow the seafood restaurants to Tin Hau Temple and look for shoreline tunnels dug during World War II.'],
  1101:['北帝廟 · 東灣','Pak Tai Temple & Tung Wan','長洲南北兩片山丘，由狹窄的沙堤連起。從西岸碼頭穿過舊街，很快就到東灣。每年太平清醮，北帝廟前是節慶的中心。','A narrow strip of sand links the hilly ends of Cheung Chau. Cross the old streets from the western harbour to Tung Wan beach. Pak Tai Temple is at the heart of the annual Bun Festival.'],
  1107:['銀礦灣 · 銀礦瀑布','Silvermine Bay & waterfall','梅窩河谷向東伸展成銀礦灣。沿海濱走向沙灘，再循村路往瀑布，礦洞遺跡記下昔日採銀的歷史。','Mui Wo’s valley opens onto Silvermine Bay. Follow the waterfront to the beach, then the village paths towards the waterfall and the remains of an old silver mine.'],
  1109:['永安街 · 手指山','Wing On Street & Finger Hill','從碼頭走進永安街，再往手指山看大嶼山東岸。今天安靜的坪洲曾有火柴廠和皮廠，舊皮廠如今藏着彩色裝置。','Head up Finger Hill for views of east Lantau. Peng Chau once produced matches and leather. The old tannery now houses colourful installations.'],
  1126:['中環海濱 · 摩天輪','Central waterfront & Observation Wheel','今天的碼頭在填海造出的新岸線上。沿海濱走過摩天輪，回望皇后像廣場一帶，就能想像昔日海岸離現在有多遠。','The piers sit on reclaimed land. Walk past the Observation Wheel and look back towards Statue Square to trace how far the waterfront has moved.'],
  1119:['前九廣鐵路鐘樓 · 星光大道','Clock Tower & Avenue of Stars','紅磚鐘樓原是九廣鐵路尖沙咀總站的一部分。總站遷到紅磡後，鐘樓留在海邊。沿文化中心向東走，來到星光大道看港島天際線。','The clock tower belonged to the old Kowloon railway terminus. When trains moved to Hung Hom the tower stayed. Walk east to the Avenue of Stars for the island skyline.'],
  1118:['金紫荊廣場 · 會展','Golden Bauhinia Square & HKCEC','會展的弧形屋頂伸出灣仔北岸。金紫荊廣場紀念香港在 1997 年回歸，從這裡隔海可望尖沙咀。','The curved roof of the Convention Centre projects into the harbour. Golden Bauhinia Square commemorates the 1997 handover and faces Tsim Sha Tsui.'],
  1120:['大澳涌 · 棚屋','Tai O Creek & stilt houses','潮水沿大澳涌進出，棚屋靠木樁架在水道上。從橫水渡橋望向兩岸，再走進街市，還能看見漁村曬製的鹹魚。','The tide runs between timber stilt houses along Tai O Creek. Look both ways from the footbridge, then head to the market for a glimpse of the salt fish trade.'],
  1103:['東灣泳灘 · 青馬大橋','Tung Wan & Tsing Ma Bridge','馬灣在青衣與大嶼山之間。站在東灣沙灘，可看見公路與鐵路兩用的青馬大橋跨過馬灣海峽。','Ma Wan lies between Tsing Yi and Lantau. From Tung Wan beach look up at Tsing Ma Bridge, which carries both road and rail across the channel.'],
  1127:['大白灣 · 海濱長廊','Tai Pak Beach & promenade','愉景灣在大嶼山東北，住宅沿山坡一層層向上。沿海邊走到大白灣沙灘，轉身便能看清這道弧形海岸。','Discovery Bay rises in terraces above northeast Lantau. Follow the promenade to Tai Pak Beach and look back along the arc of the shore.'],
  1132:['更樓石 · 龍落水','Kang Lau Shek & Lung Lok Shui','東平洲的海岸由薄薄的沉積岩層疊成。更樓石像兩座小塔，龍落水則是一道伸進海中的岩脊。','Thin sedimentary layers line Tung Ping Chau. Look for the twin rock towers at Kang Lau Shek and the ridge dipping into the sea at Lung Lok Shui.'],
  1134:['塔門草坡 · 疊石','Grass slopes & Balanced Rock','塔門在赤門水道東端。碼頭這邊是避風的漁村，沿天后廟旁的小路翻過山坡，另一邊是迎風的草地和海蝕崖。','Tap Mun stands at the mouth of Tolo Channel. A path by Tin Hau Temple leads from a sheltered village towards exposed grass slopes and coastal cliffs.'],
  1326:['蒲台島石刻 · 南角咀','Rock carvings & Nam Kok Tsui','蒲台在香港南端。海風和雨水把花崗岩雕出奇特輪廓，近岸岩面還留有史前石刻。','Wind and rain have shaped Po Toi’s granite at Hong Kong’s southern edge. Prehistoric carvings survive beside the sea.'],
  1352:['東龍洲炮台 · 海崖','Tung Lung Fort & sea cliffs','東龍洲守在佛堂門水道旁。清代炮台選在島的東北角，從這個位置可看出水道昔日的防禦價值。','The Qing-era fort stands on the northeast coast of Tung Lung Chau. Its position above Fat Tong Mun shows how the channel was guarded.'],
  1342:['吉澳大街 · 天后宮','Kat O Main Street & Tin Hau Temple','吉澳曲折的岸線圍出小港灣，過去漁船在此躲風。沿大街到天后宮，從廟宇看漁民與海的關係。','The winding shore forms small harbours that sheltered fishing boats. Follow Main Street to the temple dedicated to the protector of seafarers.'],
  1354:['客家圍村 · 風水林','Hakka village & woodland','荔枝窩村前是紅樹林，村後保留風水林。走過村門，看看排列整齊的巷道如何順着山腳伸展。','Mangroves face the water and a feng shui wood shelters the Hakka village from behind. Look through the gate to see the compact grid of lanes.'],
  8:['鴨眼 · 紅色角礫岩','Duck’s Eye & red breccia','鴨洲紅褐色的岩石中能看見帶稜角的碎塊。海浪沿裂隙侵蝕，形成「鴨眼」海蝕拱。','Angular fragments give Ap Chau’s reddish breccia its texture. Waves widened cracks into the sea arch known as the Duck’s Eye.'],
  6:['西貢海旁 · 舊墟','Sai Kung waterfront & old town','在公路開通之前，船是鄰近村落到西貢墟的要道。從海旁看漁船泊岸，再拐入舊街巷。','Boats brought villagers to market before roads linked the peninsula. Watch the boats by the pier, then turn into the old market lanes.'],
  302:['連島沙洲 · 菠蘿包石','Tombolo & pineapple bun rocks','橋咀洲與橋頭之間有一道隨潮水隱現的沙洲。附近火山岩表面風化成格子，模樣像菠蘿包。','A tidal sandbar links Sharp Island and Kiu Tau. Weathering has divided the nearby volcanic rocks into patterns like a pineapple bun crust.'],
  303:['廈門灣泳灘','Half Moon Bay','橋咀洲南面的沙灘彎成半月，兩端是岩石岬角。山徑通往島西面的橋咀。','Rocky headlands frame this crescent beach on southern Sharp Island. The hill path connects it to Kiu Tsui on the western shore.'],
  304:['聖若瑟小堂 · 鹽田','St Joseph’s Chapel & salt pans','鹽田仔也叫鹽田梓。客家村民曾引海水入田曬鹽，修復後的鹽田和山坡上的小堂記下小島兩段歷史。','Hakka villagers once drew seawater into shallow pans. Restored salt pans and the hillside chapel tell two chapters of the island’s history.'],
  1125:['避風塘 · 香港仔海濱','Typhoon shelter & promenade','鴨脷洲把香港仔與外海隔開，狹長水道成了漁船的避風塘。沿海濱往魚市場方向走，留意穿梭兩岸的小艇。','Ap Lei Chau shields Aberdeen from the open sea. Walk towards the fish market and watch the boats weave through the narrow harbour.'],
  1331:['洪聖古廟 · 海濱長廊','Hung Shing Temple & promenade','從鴨脷洲北岸隔着避風塘望香港仔。海旁的洪聖古廟見證了這裡從漁村到市鎮的變遷。','The north shore faces Aberdeen across a sheltered channel. Hung Shing Temple recalls Ap Lei Chau’s life as a fishing village.'],
  1114:['東涌炮台 · 東涌灣','Tung Chung Fort & bay','東涌在大嶼山北岸。海灣旁是機場和新市鎮，往舊村方向則能找到清代炮台的石牆。','The airport and new town skirt the bay on north Lantau. Inland, the stone walls of a Qing-era fort survive near the older villages.'],
  1336:['卜公碼頭 · 美利樓','Blake Pier & Murray House','碼頭的鐵製上蓋和海旁的美利樓都曾坐落中環。它們在赤柱重新組裝，面向港島南岸的赤柱灣。','Both the iron canopy of Blake Pier and Murray House once stood in Central. They were reassembled facing Stanley Bay on the south coast.'],
  1355:['啟德跑道公園','Kai Tak Runway Park','舊機場的跑道伸入維港，今天末端成了公園。沿筆直的岸線走，仍能辨認往日航機降落的方向。','The old runway reached out into Victoria Harbour. A park occupies its tip, with the old landing alignment still visible along the straight shore.'],
  1320:['觀塘海濱花園','Kwun Tong Promenade','昔日的貨物裝卸區變成海濱步道。沿岸的機械造型裝置呼應舊碼頭的起重機，對面是啟德跑道。','A former cargo area has become a promenade. Sculptures recall the cranes of the old waterfront, opposite the former Kai Tak runway.'],
  202:['M+ · 西九藝術公園','M+ & Art Park','西九文化區建在填海土地上。從 M+ 走向海旁草坪，能望見港島北岸和維港西面的船道。','The cultural district occupies reclaimed land. Walk from M+ to the Art Park lawns for a view of the western harbour approaches.'],
  1133:['吐露港 · 科學園海濱','Tolo Harbour & Science Park','馬料水面向吐露港，對岸是馬鞍山。沿海濱單車徑可一直看到科學園一帶的開闊水面。','Ma Liu Shui faces Ma On Shan across Tolo Harbour. The waterfront cycle track opens out towards Science Park.'],
  1130:['黃石碼頭 · 黃石家樂徑','Wong Shek Pier & Family Walk','碼頭在西貢東郊野公園內，面向赤門一帶的島嶼。黃石家樂徑繞過林蔭山坡，途中可望見海灣。','The pier sits in Sai Kung East Country Park. The family walk winds through wooded slopes with glimpses of the bay and islands.'],
  1343:['沙頭角海 · 中英街','Starling Inlet & Chung Ying Street','沙頭角在深圳與香港交界，從水面可看見兩岸山脊。碼頭和中英街的出入規定不同，出發前要核對許可範圍。','Starling Inlet meets the Hong Kong–Shenzhen boundary. Look across the inlet from the water. Access rules differ for the pier and Chung Ying Street.'],
  1110:['北角海濱 · 春秧街','North Point waterfront & Chun Yeung Street','北角在港島東北岸。從海旁往內街走，走到春秧街就會看到電車在街市之間穿行。','North Point sits on the island’s northeast shore. Head inland to Chun Yeung Street to see trams thread through a busy street market.'],
  1111:['紅磡海濱 · 黃埔','Hung Hom waterfront & Whampoa','紅磡曾有大型船塢。從海濱走進黃埔，留意商場中那艘留在陸地上的大船。','Hung Hom was a centre for ship repairs. Inland from the promenade, a ship-shaped shopping centre marks the old Whampoa dockyard.'],
  1112:['九龍城碼頭 · 土瓜灣海濱','Kowloon City Pier & To Kwa Wan','碼頭伸入九龍灣，對岸是啟德。沿海旁往北看，昔日機場跑道的筆直輪廓清晰可見。','The pier projects into Kowloon Bay from To Kwa Wan. Look across the water for the straight edge of the former airport runway.'],
  1321:['蘇豪東 · 鯉景灣海濱','SoHo East & Lei King Wan','西灣河臨着維港東部。沿海濱向東走，水面漸漸收窄，盡頭是鯉魚門水道。','Sai Wan Ho looks out over eastern Victoria Harbour. Walk east along the waterfront and watch the channel narrow towards Lei Yue Mun.'],
  1322:['鯉魚門燈塔 · 三家村','Lei Yue Mun beacon & Sam Ka Tsuen','沿海鮮街走向燈塔，對岸就是筲箕灣。兩岸夾着維港東面的出入口，岸上仍留有採石的痕跡。','Follow the seafood stalls to the beacon opposite Shau Kei Wan. Traces of old quarries remain by this narrow eastern gateway to the harbour.'],
  1105:['荃灣海濱 · 南豐紗廠','Tsuen Wan waterfront & The Mills','隔着藍巴勒海峽便是青衣。從海濱走入舊工業區，可到南豐紗廠看看昔日紡織廠如何變成文化空間。','Tsing Yi sits across the Rambler Channel. Inland, the former cotton mills at The Mills tell the story of the local textile industry.'],
  1113:['屯門海濱 · 蝴蝶灣','Tuen Mun promenade & Butterfly Beach','屯門面向青山灣，從碼頭向西走便是蝴蝶灣公園。晴天可隔着龍鼓水道眺望大嶼山。','Tuen Mun faces Castle Peak Bay. Walk west to Butterfly Beach Park and look across the Urmston Road channel to Lantau.'],
  20:['將軍澳跨灣大橋','Cross Bay Link','將軍澳南的海濱沿填海岸線伸展。從海旁可看到跨灣大橋的雙拱和佛堂澳方向的山坡。','The waterfront follows reclaimed land in southern Tseung Kwan O. Look for the twin arches of the Cross Bay Link against the surrounding hills.'],
  1324:['喜靈洲海岸','Hei Ling Chau coastline','小島在坪洲以南，過去曾設麻風病院，現有懲教設施。從船上看島嶼輪廓，登岸前須確認許可。','South of Peng Chau, this former leprosarium island now houses correctional facilities. View the coast from the ferry and check access before landing.'],
  301:['白沙灣遊艇泊區','Hebe Haven anchorage','山丘圍出狹長的白沙灣，平靜的灣內停滿帆船。從碼頭看桅杆後方，就是西貢半島。','Hills enclose this long bay on the Sai Kung peninsula. Look across the sheltered anchorage at the rows of sailing masts.'],
  7:['伙頭墳洲海岸','Town Island coast','伙頭墳洲在糧船灣海一帶，岸上設有晨曦會院舍。從水面欣賞岩岸，探訪須事先聯絡。','The coastline of Town Island lies off High Island. View the rocky shore from the boat and contact Operation Dawn before visiting its centre.'],
  11:['大水坑 · 馬鞍山海濱','Tai Shui Hang & Ma On Shan','位於沙田海東岸，河口向吐露港敞開。沿海濱向北可看見馬料水與八仙嶺方向的山勢。','On the eastern side of Sha Tin Hoi, the estuary opens into Tolo Harbour. The waterfront looks towards Ma Liu Shui and the Pat Sin Leng ridge.'],
  205:['佛堂門天后古廟','Joss House Bay Tin Hau Temple','大廟灣臨近佛堂門水道。天后誕時，乘船而來的善信在海邊古廟祈求出海平安。','The temple faces the Fat Tong Mun channel. During the Tin Hau Festival pilgrims arrive by boat to pray for safe voyages.'],
  17:['糧船灣 · 沙橋','High Island & Sha Kiu','昔日糧船灣洲與西貢半島之間隔着海峽。興建萬宜水庫後，兩道堤壩把小島和半島相連。','A sea channel once separated High Island from Sai Kung. Two dams joined them to form High Island Reservoir.'],
  16:['滘西村 · 洪聖古廟','Kau Sai Village & Hung Shing Temple','滘西洲南端的村落以漁業起家，海旁的洪聖古廟是村民祭祀海神的地方。','This village at the southern end of Kau Sai Chau grew around fishing. A temple to Hung Shing stands by the water.'],
  305:['黃宜洲村','Wong Yi Chau Village','從西貢出海往白沙灣方向，岸線被小灣分隔。留意黃宜洲村前山坡與海岸之間的窄地。','Look for the narrow strip of village land between the hillside and the sheltered inlets on the way to Hebe Haven.'],
  306:['三星灣泳灘','Trio Beach','白沙灣外的三星灣背靠林坡，沙灘伸入小海灣。從水上看，可辨出兩旁的岩岸。','Beyond Hebe Haven, wooded slopes rise behind a sandy cove. The two rocky margins of Trio Beach are easiest to see from the water.'],
  312:['鹹田灣 · 大浪灣','Ham Tin Wan & Tai Long Wan','鹹田是西貢東面大浪灣的沙灘之一。長長的白沙帶朝向外海，背後的山徑屬麥理浩徑第二段。','Ham Tin is one of the east-facing beaches of Tai Long Wan. Stage 2 of the MacLehose Trail runs behind the long strip of white sand.'],
  314:['創興水上活動中心 · 萬宜水庫','Chong Hing & High Island Reservoir','中心臨近萬宜水庫西壩。從岸上能比較水庫和外海兩邊不同的水色。','The water sports centre is near the west dam of High Island Reservoir. Look at the contrasting colours of the reservoir and the sea.']
 };
 const photos={1119:[2119,1119],1126:[1126,2126],1123:[1123,3113,3112],1118:[1118,2118],1336:[3104],1113:[3101],8:[3106],16:[3107],305:[3108],314:[3110],17:[17,3110,3111]};
 const captions={
  2119:['尖沙咀海濱','Tsim Sha Tsui waterfront'],1119:['鐘樓銅鐘','Clock Tower bell'],2126:['香港摩天輪','Hong Kong Observation Wheel'],
  1123:['榕樹灣鳥瞰','Yung Shue Wan from above'],3113:['洪聖爺灣','Hung Shing Yeh Beach'],3112:['南丫風采發電站','Lamma Winds'],
  1118:['灣仔會展','Convention Centre'],2118:['灣仔海濱','Wan Chai waterfront'],3104:['赤柱八間屋','Stanley Pat Kan Uk'],
  3107:['滘西洲石刻','Kau Sai Chau rock carving'],3108:['黃宜洲村','Wong Yi Chau Village'],1322:['鯉魚門水道遠眺','Lei Yue Mun channel'],
  1103:['汲水門大橋','Kap Shui Mun Bridge'],1324:['往喜靈洲的渡輪','Hei Ling Chau ferry'],17:['沙橋','Sha Kiu'],3110:['萬宜水庫','High Island Reservoir'],3111:['東壩岩柱','East Dam rock columns']
 };
 function images(id){const k=same[id]||id;return photos[k]||[k]}
 function image(id,thumb=false,n=0){
  const k=images(id)[n],pic=shoreImages[k],caption=captions[k];
  const alt=pic?(caption?t(...caption):label(id)):label(id)+t(' · 海岸地圖',' · Coast map');
  const img=`<img src="cards/shore/${k}.webp" alt="${thumb?'':escape(alt)}" ${thumb?'loading="lazy"':''}>`;
  if(thumb)return img;
  const credit=pic?`<a href="${escape(pic[1])}" target="_blank" rel="noopener">${escape(pic[0])}</a> · <a href="${escape(pic[2])}" target="_blank" rel="noopener">CC ${pic[2].split('/').slice(-2).join(' ').toUpperCase()}</a>`:t('地政總署 · CSDI','Lands Department · CSDI')+' · © OpenStreetMap';
  return `<figure ${n?'hidden':''}><div>${img}<span>${escape(alt)}</span></div><figcaption>${credit}</figcaption></figure>`;
 }
 function guide(id){
  const k=same[id]||id;
  const [zh,en,story,text]=chapters[k];
  const list=images(id);
  return `<div class="shoreGallery">${list.map((_,n)=>image(id,false,n)).join('')}
    ${list.length>1?`<button data-do="seaPhoto" aria-label="${t('下一張相片','Next image')}"><span>1 / ${list.length}</span> ›</button>`:''}</div>
   <h3>${escape(t(zh,en))}</h3><p>${t(story,text)}</p>`;
 }
 function itinerary(ids){
  if(ids[0]!==ids.at(-1))return guide(ids.at(-1));
  const stops=[...new Set(ids.slice(1).filter(id=>id!==ids[0])),ids[0]];
  const tabs=stops.map((id,n)=>`<button data-do="seaStop" data-shore="${n}" aria-pressed="${n===0}">${escape(label(id))}</button>`);
  return `<div class="shoreStops" role="group" aria-label="${t('沿途景點','Stops along the way')}">${tabs.join('')}</div>`+
   stops.map((id,n)=>`<section ${n?'hidden':''}>${guide(id)}</section>`).join('');
 }
 return {image,itinerary,images};
}
