'use strict';
// Venues can belong to multiple collections but share one pin and one detail page.
// Reference directories: Hong Kong Museum Festival (LCSD + partners) and
// https://www.heritage.gov.hk/tc/about-us/revitalisation-scheme/index.html
// Photos under the indicated Commons licences, resized to WebP for these cards.
const sightCulture=Object.create(null);
{
 const venue=(id,themes,site,aliases='',region,subject)=>{
  sightCulture[id]={themes,site,aliases,region,subject};
 };
 function add(id,themes,site,region,anchor,area,areaEn,zh,en,note,noteEn,shot,photo,subject,aliases){
  venue(id,themes,site,aliases,region,subject);
  sightGuide.push([id,themes[0]==='reuse'?'heritage':'art',anchor,zh,en,area,areaEn,note,noteEn,aliases||'']);
  sightShots[id]=[shot];
  sightImages[id]=photo;
 }
 // Existing stops keep their original photographs and camera positions.
 venue("tai-kwun",["gallery","reuse"],"https://www.taikwun.hk/zh/","中區警署 維多利亞監獄 大館當代美術館 Tai Kwun Contemporary JC Contemporary");
 venue("mplus",["museum","gallery"],"https://www.mplus.org.hk/tc/","M＋ M plus museum 視覺文化");
 venue("hkmoa",["museum","gallery"],"https://hk.art.museum/","香港美術館 HKMoA");
 venue("palace",["museum","gallery"],"https://www.hkpm.org.hk/tc/home","西九故宮 HKPM");
 venue("heritage",["museum","gallery"],"https://hk.heritage.museum/","金庸館 文化館");
 venue("blue",["museum","reuse"],"https://vivabluehouse.hk/","香港故事館 We嘩藍屋 Hong Kong House of Stories");
 venue("pmq",["gallery","reuse"],"https://www.pmq.org.hk/?lang=ch","前荷李活道已婚警察宿舍 當代印藝 Print Art Contemporary");
 venue("murray",["reuse"],"https://www.discoverhongkong.com/tc/place-to-go/travel.guide-murray-house.html","Murray House");
 venue("space",["museum"],"https://hk.space.museum/","天象廳");
 venue("railway",["museum","reuse"],"https://www.heritagemuseum.gov.hk/tc/branch_museum/railway.html","舊大埔墟火車站");
 venue("sam-tung-uk",["museum","reuse"],"https://www.icho.hk/tc/web/icho/sam_tung_uk_museum.html","香港非物質文化遺產中心 非遺中心 ICH");
 add("history",["museum"],"https://hk.history.museum/","kowloon",[22.301975,114.17727],"尖沙咀","Tsim Sha Tsui",
  "香港歷史博物館", "Hong Kong Museum of History",
  "從考古出土的器物到市民的日常用品，沿着展品尋找香港不同年代的生活痕跡。", "Everyday objects and archaeological finds trace the lives of Hong Kong people across the centuries.",
  ["科學館廣場","Museum plaza","從廣場另一邊拍下博物館的弧形外牆。","Step back across the plaza to show the curve of the facade."],
  ["Ziko van Dijk","https://commons.wikimedia.org/wiki/File:2013-08_HK_MoH_24.JPG","https://creativecommons.org/licenses/by-sa/3.0"]);
 add("science",["museum"],"https://hk.science.museum/","kowloon",[22.301122,114.177604],"尖沙咀","Tsim Sha Tsui",
  "香港科學館", "Hong Kong Science Museum",
  "沿樓層追蹤能量穿梭機的軌道，在互動展品前親手試驗力與運動。", "Follow the Energy Machine between floors and experiment with force and motion at hands-on exhibits.",
  ["能量穿梭機","Energy Machine","用直幅把高低幾層的軌道放進同一張照片。","Shoot vertically to fit several levels of track in one frame."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:HKScienceMuseumview.jpg","https://creativecommons.org/licenses/by/3.0"]);
 add("sun",["museum","reuse"],"https://hk.drsunyatsen.museum/","island",[22.282029,114.150858],"半山","Mid-Levels",
  "孫中山紀念館", "Dr Sun Yat-sen Museum",
  "甘棠第曾是何甘棠的住宅，今天以文物和影像講述孫中山在香港求學及從事革命活動的歲月。", "Kom Tong Hall was a family residence. Its exhibits follow Sun Yat-sen’s student years and revolutionary activities in Hong Kong.",
  ["衛城道","Castle Road","從斜路向上取景，讓弧形露台和白柱一層層展開。","Look uphill to layer the curved balconies and columns."],
  ["文子言木","https://commons.wikimedia.org/wiki/File:Dr.SunYat-senMuseum.JPG","https://creativecommons.org/licenses/by-sa/3.0"]);
 add("coastal",["museum","reuse"],"https://hk.waranddefence.museum/","island",[22.283401,114.235126],"筲箕灣","Shau Kei Wan",
  "香港抗戰及海防博物館", "Hong Kong Museum of the War of Resistance and Coastal Defence",
  "館舍由鯉魚門炮台改建。沿古蹟徑找炮位和地下工事，回望守衞海峽的地形。", "The old Lei Yue Mun fort tells the story of wartime Hong Kong. Gun emplacements along the trail overlook the narrow channel.",
  ["炮台瞭望處","Fort outlook","把岸邊的炮位和對岸山勢放在同一個畫面。","Frame the gun position against the opposite headland."],
  ["Gp03dhk at English Wikipedia","https://commons.wikimedia.org/wiki/File:Hong_Kong_Museum_of_Coastal_Defence.JPG","https://creativecommons.org/publicdomain/zero/1.0/"], null, "香港海防博物館");
 add("sheung",["museum","reuse"],"https://www.heritagemuseum.gov.hk/tc/branch_museum/sheungyiufolk.html","nt",[22.392558,114.321311],"西貢","Sai Kung",
  "上窰民俗文物館", "Sheung Yiu Folk Museum",
  "北潭涌的客家村落保存了農具、灶頭和房舍，村外還有從前燒製石灰的窰。", "Kitchen hearths and farm tools remain inside this Hakka village at Pak Tam Chung. A lime kiln stands just outside.",
  ["村前空地","Village forecourt","沿屋簷斜拍，留一角山林交代村落位置。","Look along the eaves with a little woodland in the frame."],
  ["Underwaterbuffalo","https://commons.wikimedia.org/wiki/File:Sheung_Yiu_Folk_Museum_02.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "上窯");
 add("law",["museum","reuse"],"https://hk.history.museum/tc/web/mh/about-us/law-uk-folk-museum.html","island",[22.264193,114.235549],"柴灣","Chai Wan",
  "羅屋民俗館", "Law Uk Folk Museum",
  "高樓之間留下一座客家村屋。天井引入的光線照亮了舊廚房和起居空間。", "This Hakka house survives among the high-rises of Chai Wan. A small open courtyard brings light into the living quarters.",
  ["羅屋門外","House entrance","把低矮瓦頂和遠處的住宅大樓一併入鏡。","Contrast the tiled roof with the towers behind it."],
  ["Cara Chow (Charlotte1125)","https://commons.wikimedia.org/wiki/File:Law_Uk_Folk_Museum.jpg","https://creativecommons.org/licenses/by-sa/2.5"]);
 add("lei",["museum"],"https://hk.history.museum/tc/web/mh/about-us/lei-cheng-uk-han-tomb-museum.html","kowloon",[22.33801,114.159971],"深水埗","Sham Shui Po",
  "李鄭屋漢墓博物館", "Lei Cheng Uk Han Tomb Museum",
  "修整山坡時發現的東漢磚墓保存在原址。透過玻璃看墓室，再對照展廳內的出土器物。", "A Han brick tomb uncovered during hillside works remains in place. Look through the glass, then see objects excavated here.",
  ["漢花園","Han Garden","用花園的亭柱框住中式屋簷。","Use the pavilion columns to frame the eaves."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:Image-HK_LeiChengUkHanTombMuseum_Outside.jpg","https://creativecommons.org/publicdomain/zero/1.0/"]);
 add("fire",["museum"],"https://hk.history.museum/tc/web/mh/about-us/fireboat-alexander-grantham-exhibition-gallery.html","island",[22.289269,114.219169],"鰂魚涌","Quarry Bay",
  "葛量洪號滅火輪展覽館", "Fireboat Alexander Grantham Exhibition Gallery",
  "退役的葛量洪號停在鰂魚涌海旁。沿船身看水炮與甲板設備，認識維港的海上消防工作。", "A retired fireboat sits beside the harbour. Its water cannons and deck equipment tell the story of firefighting at sea.",
  ["鰂魚涌公園海旁","Quarry Bay promenade","從船頭斜側面收進整艘紅色船身。","Stand off the bow to fit the red hull into the frame."],
  ["Wrightbus","https://commons.wikimedia.org/wiki/File:Fireboat_grantham2.jpg","https://creativecommons.org/licenses/by-sa/3.0/"]);
 add("teaware",["museum","gallery","reuse"],"https://hk.art.museum/tc/web/ma/tea-ware.html","island",[22.27827,114.162519],"金鐘","Admiralty",
  "茶具文物館", "Flagstaff House Museum of Tea Ware",
  "香港公園裏的前英軍司令官邸，展出不同年代的壺、杯和茶具，能看見泡茶方法如何改變。", "The former military commander’s residence in Hong Kong Park displays pots and cups from successive eras of tea drinking.",
  ["香港公園小徑","Hong Kong Park path","隔着樹影拍白色外牆和百葉窗。","Frame the white walls and shutters through the trees."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:HK_Museum_of_Tea_Ware_2012.JPG","https://creativecommons.org/licenses/by/3.0"], null, "旗杆屋");
 add("film",["museum"],"https://www.filmarchive.gov.hk/","island",[22.285128,114.222128],"西灣河","Sai Wan Ho",
  "香港電影資料館", "Hong Kong Film Archive",
  "這裏保存香港電影拷貝、海報和劇照，也有專題展覽及經典電影放映。", "Film prints, posters and stills are preserved here. Check the programme for screenings of restored Hong Kong films.",
  ["資料館入口","Archive entrance","把當期電影海報和館名放進畫面，記下到訪日期。","Include the current film poster beside the entrance sign."],
  ["Cara Chow (Charlotte1125)","https://commons.wikimedia.org/wiki/File:Hong_Kong_Film_Archive01.jpg","https://creativecommons.org/licenses/by-sa/2.5"]);
 add("oi",["gallery","reuse"],"https://www.apo.hk/tc/web/apo/oi.html","island",[22.288414,114.192825],"北角","North Point",
  "油街實現", "Oi!",
  "舊香港遊艇會的紅磚會所換上藝術用途。展覽延伸到草坪，從舊屋一路走到玻璃展廳。", "The former yacht clubhouse hosts contemporary art. Cross the lawn between its red-brick rooms and glass pavilion.",
  ["油街草坪","Oi! lawn","從草坪邊找新展廳玻璃上的紅磚倒影。","Find a reflection of brick in the new pavilion’s glass."],
  ["Oil Street Art Space","https://commons.wikimedia.org/wiki/File:Grade_II_historic_building_Oi%21_with_its_new_extension.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "Oi! Art Space 油街艺术空间");
 add("vac",["gallery","reuse"],"https://www.apo.hk/tc/web/apo/va.html","island",[22.276683,114.159318],"中環","Central",
  "香港視覺藝術中心", "Hong Kong Visual Arts Centre",
  "卡素樓原屬域多利軍營，現有陶藝、雕塑和版畫工作室，展覽與創作在同一座樓裏進行。", "Cassels Block, once part of Victoria Barracks, now houses exhibitions and studios for ceramics, sculpture and printmaking.",
  ["堅尼地道入口","Kennedy Road entrance","順着台階向上拍拱廊與綠色窗框。","Aim up the steps towards the arches and green windows."],
  ["HK Arun","https://commons.wikimedia.org/wiki/File:Hong_Kong_Visual_Arts_Center.JPG","https://creativecommons.org/licenses/by-sa/3.0"], null, "vA");
 add("asia",["gallery","reuse"],"https://asiasociety.org/hong-kong","island",[22.275411,114.165526],"金鐘","Admiralty",
  "亞洲協會香港中心", "Asia Society Hong Kong Center",
  "昔日軍火庫藏在樹林中，沿高架步道可走到由舊庫房改成的藝術展廳。", "An elevated path through the trees leads to galleries adapted from an old explosives magazine.",
  ["林間步道","Woodland walkway","順着欄杆取景，把盡頭的舊建築留在中央。","Let the railings lead the eye towards the old buildings."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Former_Explosives_Magazine_of_the_Old_Victoria_Barracks_Magazine_A_01.JPG","https://creativecommons.org/licenses/by/3.0"]);
 add("mills",["museum","gallery","reuse"],"https://www.mill6chat.org/zh-hant/","nt",[22.37521,114.109652],"荃灣","Tsuen Wan",
  "南豐紗廠 · CHAT 六廠", "The Mills · CHAT",
  "昔日棉紡廠保留了樓梯和廠房結構。六廠紡織文化藝術館把工人的故事、織機和當代創作放在一起。", "A former cotton mill brings workers’ stories, textile machinery and contemporary art together at the Centre for Heritage, Arts and Textile.",
  ["紗廠中庭","The Hall","從上層向下拍，讓綠色欄杆串起不同樓層。","Look down from the upper floor to connect the green railings."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:The_Mills_CHAT_The_D.H._Chen_Foundation_Gallery_201807.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "六廠紡織文化藝術館 南丰纱厂");
 add("clp",["museum","reuse"],"https://www.clpulse.com/zh.html","kowloon",[22.320639,114.175812],"何文田","Ho Man Tin",
  "中電鐘樓文化館", "CLP Pulse",
  "前中電總部的鐘樓留下來了。展品從舊式家電說起，回顧電力如何改變香港人的生活。", "Inside the clock tower of CLP’s former headquarters, household appliances help explain how electricity changed life in Hong Kong.",
  ["亞皆老街","Argyle Street","退到對面行人路，拍出鐘面和塔身的比例。","Photograph the clock and tower from across the street."],
  ["LN9267","https://commons.wikimedia.org/wiki/File:CLP_Pulse_30-05-2023%281%29.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["中電鐘樓","CLP Clock Tower"]);
 add("climate",["museum"],"https://www.mocc.cuhk.edu.hk/zh-tw/","nt",[22.416077,114.211127],"香港中文大學","CUHK",
  "賽馬會氣候變化博物館", "Jockey Club Museum of Climate Change",
  "康本國際學術園內的展館從極地考察裝備出發，介紹氣候科學和日常生活中的減碳方法。", "Polar expedition gear at the Yasumoto International Academic Park leads into the science of climate change and everyday ways to reduce emissions.",
  ["康本國際學術園","Yasumoto International Academic Park","在入口留一張館名與極地圖像的合照。","Look for the museum sign and polar imagery at the entrance."],
  ["Hoising","https://commons.wikimedia.org/wiki/File:Mocc-entrance.PNG","https://creativecommons.org/licenses/by-sa/3.0"], null, "中大 CUHK");
 add("mei",["museum","reuse"],"https://www.yha.org.hk/zh/heritage-mei-ho-house/","kowloon",[22.3339,114.163692],"石硤尾","Shek Kip Mei",
  "美荷樓生活館", "Heritage of Mei Ho House",
  "從一個徙置單位的大小，到幾戶人共用的設施，舊樓裏的生活館重現早期公共房屋的日常。", "Recreated rooms and shared facilities in a former resettlement block show what early public housing felt like.",
  ["美荷樓外院","Mei Ho House courtyard","沿長廊側拍，突出重複的門窗與欄杆。","Look down the corridors for repeating doors and railings."],
  ["Nathanthomaswilliams","https://commons.wikimedia.org/wiki/File:HK_Mei_Ho_House_exhibition_2013_-_Hong_Kong_residential_building_history_%E9%96%93%E6%9D%BF%E6%88%BF_room_interior_%E6%9D%BF%E9%96%93%E6%88%BF_partition.jpg","https://creativecommons.org/licenses/by-sa/3.0"], null, "YHA美荷樓青年旅舍");
 add("arts",["gallery"],"https://hkac.org.hk/tc","island",[22.28016,114.170859],"灣仔","Wan Chai",
  "香港藝術中心", "Hong Kong Arts Centre",
  "包氏畫廊呈現本地與海外藝術家的作品。走出展廳，還可以留意樓梯和公共空間的小型展覽。", "The Pao Galleries show work by local and international artists. Look for smaller displays along the stairs and in shared spaces.",
  ["中庭樓梯","Atrium stairs","從轉角望向對面樓層，利用斜線構圖。","Look across the atrium from a stair landing."],
  ["Flau2018","https://commons.wikimedia.org/wiki/File:Hong_Kong_Arts_Centre.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "包氏畫廊 Pao Galleries");
 add("cm",["museum"],"https://cmmuseum.hkbu.edu.hk/","kowloon",[22.335731,114.182488],"香港浸會大學","HKBU",
  "孔憲紹博士伉儷中醫藥博物館", "Dr & Mrs Hung Hin Shiu Museum of Chinese Medicine",
  "浸大賽馬會中醫藥學院大樓內，從藥材標本到傳統製藥工具，介紹藥材辨識和炮製。", "At HKBU’s School of Chinese Medicine, specimens and tools show how traditional medicines are identified and prepared.",
  ["中醫藥學院大樓","School of Chinese Medicine","在樓外拍下校園路牌和學院名稱。","Include the school’s name and the campus sign outside."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_BaptistUniversity_HoSinHangCampus.JPG","https://creativecommons.org/publicdomain/zero/1.0/"], ["浸大善衡校園","HKBU, Ho Sin Hang Campus"], "浸大中醫藥博物館 HKBU");
 add("maritime",["museum"],"https://www.hkmaritimemuseum.org/?lang=zh","island",[22.286653,114.162021],"中環","Central",
  "香港海事博物館", "Hong Kong Maritime Museum",
  "八號碼頭裏的船模、海圖和航海儀器講述海上貿易。望出窗外，維港的渡輪還在穿梭。", "Models, charts and navigation instruments trace maritime trade at Pier 8. Ferries still cross the harbour just outside.",
  ["中環八號碼頭","Central Pier 8","把碼頭橫樑當作畫框，等一艘小輪駛過。","Use the pier beams to frame a passing ferry."],
  ["KTo288","https://commons.wikimedia.org/wiki/File:Hong_Kong_Maritime_Museum_2014-2.jpg","https://creativecommons.org/licenses/by-sa/3.0"]);
 add("medical",["museum","reuse"],"https://www.hkmms.org.hk/zh/home-zh/","island",[22.283412,114.148475],"上環","Sheung Wan",
  "香港醫學博物館", "Hong Kong Museum of Medical Sciences",
  "前細菌學檢驗所以紅磚和寬闊遊廊見稱，展覽回顧香港防疫與公共衞生的歷史。", "The old Bacteriological Institute tells the story of epidemics and public health in Hong Kong behind a red-brick veranda.",
  ["堅巷","Caine Lane","由花園小徑斜拍拱廊，保留前景的樹枝。","Frame the veranda with branches beside the garden path."],
  ["The original uploader was 78kachiu at English Wikipedia.","https://commons.wikimedia.org/wiki/File:HK_Med_Mus.jpg","https://creativecommons.org/licenses/by-sa/3.0/"]);
 add("banga",["gallery"],"https://www.cityu.edu.hk/zh-hk/bg/","kowloon",[22.338096,114.172325],"香港城市大學","CityU",
  "般哥展覽館", "Indra and Harry Banga Gallery",
  "城大劉鳴煒學術樓的展廳常把文物和數碼影像並置，從不同角度觀看藝術藏品。", "CityU’s gallery in the Lau Ming Wai Academic Building pairs historical objects with digital interpretations.",
  ["劉鳴煒學術樓","Lau Ming Wai Academic Building","從校園步道取景，收進大樓和行人天橋的交接處。","Frame the building where the campus walkway meets it."],
  ["City University of Hong Kong","https://commons.wikimedia.org/wiki/File:C01-086.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["香港城市大學校園","CityU campus"], "CityU 城大");
 add("jao",["gallery","reuse"],"https://www.jtia.hk/","kowloon",[22.337938,114.141929],"荔枝角","Lai Chi Kok",
  "饒宗頤文化館", "Jao Tsung-I Academy",
  "前荔枝角醫院順山勢分層而建。從保育館認識舊址歷史，再到藝術館欣賞饒宗頤的書畫。", "Paths link the hillside blocks of the former Lai Chi Kok Hospital. The galleries introduce the site’s history and Jao Tsung-I’s calligraphy.",
  ["下區庭院","Lower courtyard","利用紅磚屋的窗框帶出後面的綠樹。","Frame the hillside foliage between brick buildings."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Lai_Chi_Kok_Hospital.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["前荔枝角醫院","Former Lai Chi Kok Hospital"]);
 add("nina",["museum"],"https://www.ninapark.org/zh-hk","nt",[22.3683,114.1124],"荃灣","Tsuen Wan",
  "如心園 · 木化石體驗館", "Nina Park",
  "在如心廣場旁的花園裏近看木化石，從樹幹的年輪和結晶認識木材變成石頭的過程。", "Petrified trunks beside Nina Tower reveal growth rings and mineral patterns left as wood gradually turned to stone.",
  ["木化石花園","Fossil garden","以側光拍下石面仍能辨認的木紋。","Use side lighting to show the grain in the stone."],
  ["Sanmosa","https://commons.wikimedia.org/wiki/File:20240211-%E5%A6%82%E5%BF%83%E5%9C%92-%E5%85%A5%E5%8F%A3.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "化石公園");
 add("po",["museum","reuse"],"https://www.poleungkuk.org.hk/service/po-leung-kuk-museum","island",[22.276709,114.184738],"銅鑼灣","Causeway Bay",
  "保良局歷史博物館", "Po Leung Kuk Museum",
  "保良局主樓內的文書、相片與生活用品，記錄婦女和兒童福利服務的變遷。", "Case records, photographs and everyday objects in the main building trace the history of services for women and children.",
  ["主樓正面","Main building","從獲准參觀的範圍拍攝窗戶與樓名，避開服務使用者。","Photograph architectural details from visitor areas without including service users."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:PoLeungKuk.jpg","https://creativecommons.org/publicdomain/zero/1.0/"], ["保良局主樓","Po Leung Kuk Main Building"]);
 add("police",["museum"],"https://www.police.gov.hk/museum/tc/","island",[22.267662,114.169296],"山頂","The Peak",
  "警隊博物館", "Police Museum",
  "甘道山坡上的展館收藏舊制服和警務裝備，可從不同年代的實物看香港警務工作的演變。", "Uniforms and equipment from different periods illustrate the development of policing in Hong Kong.",
  ["甘道入口","Coombe Road entrance","以路邊樹蔭襯托入口的館名。","Frame the sign with the trees along Coombe Road."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Hk_police_museum_outlook2012.JPG","https://creativecommons.org/licenses/by/3.0"]);
 add("umag",["museum","gallery"],"https://umag.hku.hk/tc/","island",[22.283745,114.139093],"香港大學","HKU",
  "香港大學美術博物館", "University Museum and Art Gallery, HKU",
  "馮平山樓和徐展堂樓相連，從中國陶瓷、青銅器到當代藝術，展品跨越多個時代。", "Linked galleries in the Fung Ping Shan and T. T. Tsui buildings display Chinese ceramics, bronzes and contemporary art.",
  ["般咸道校門","Bonham Road gate","從入口斜拍馮平山樓紅磚和白色窗框。","Frame the red brick and white windows from the gate."],
  ["University Museum and Art Gallery (The University of Hong Kong)","https://commons.wikimedia.org/wiki/File:Fung_Ping_Shan_Building_and_T.T_Tsui_Building.jpg","https://creativecommons.org/licenses/by-sa/3.0"], null, "港大 UMAG 馮平山博物館");
 add("jccac",["gallery","reuse"],"https://www.jccac.org.hk/","kowloon",[22.334802,114.165633],"石硤尾","Shek Kip Mei",
  "賽馬會創意藝術中心", "JCCAC",
  "石硤尾工廠大廈變成工作室與展廳，沿回廊可看到舊廠房的貨梯和今天的藝術創作。", "Artists’ studios and galleries ring the courtyard of a former factory. Look for traces of industrial use around the old goods lifts.",
  ["中央天井","Central courtyard","從天井中央仰拍層層回廊。","Look straight up at the stacked walkways."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:The_Jockey_Club_Creative_Arts_Centre_2009.jpg","https://creativecommons.org/licenses/by/3.0"], null, "Jockey Club Creative Arts Centre");
 add("tsz",["museum","gallery"],"https://www.tszshanmuseum.org/zh/","nt",[22.475357,114.206177],"大埔","Tai Po",
  "慈山寺佛教藝術博物館", "Tsz Shan Monastery Buddhist Art Museum",
  "觀音像下的展館展出亞洲各地的佛像和經卷。到訪前先查看寺院及博物館的預約安排。", "Below the Guanyin statue, sculptures and manuscripts trace Buddhist art across Asia. Check both monastery and museum admission arrangements.",
  ["寺外山景","Monastery landscape","在准許拍照的戶外位置，用山稜襯托觀音像。","Where outdoor photography is permitted, set the statue against the ridge."],
  ["Underwaterbuffalo","https://commons.wikimedia.org/wiki/File:Tsz_Shan_Monastery_-_Upper_courtyard_12.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["慈山寺","Tsz Shan Monastery"]);
 add("news",["museum","reuse"],"https://hkne.org.hk/","island",[22.283365,114.151036],"上環","Sheung Wan",
  "香港新聞博覽館", "Hong Kong News-Expo",
  "舊必列者士街街市內，從報紙頭版和電視片段重看香港的重大新聞，還能了解消息如何採編。", "The former Bridges Street Market uses newspaper front pages and broadcast footage to show how Hong Kong stories were reported.",
  ["必列者士街","Bridges Street","從斜路拍下舊街市的橫排窗戶。","Use the slope to emphasise the long rows of windows."],
  ["Prosperity Horizons","https://commons.wikimedia.org/wiki/File:Hong_Kong_News-Expo.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "必利啫士街街市");
 add("dragon",["museum","reuse"],"https://www.firedragon.org.hk/","island",[22.278971,114.191849],"大坑","Tai Hang",
  "大坑火龍文化館", "Tai Hang Fire Dragon Heritage Centre",
  "書館街的舊校舍介紹中秋舞火龍的習俗，從紮龍材料看到街坊如何合力把龍舞上街頭。", "A former school on School Street explains how neighbours build and carry Tai Hang’s incense-covered fire dragon at Mid-Autumn.",
  ["書館街轉角","School Street corner","從轉角拍白色校舍與兩旁小巷。","Include the narrow lane beside the white school building."],
  ["Lord Jaraxxus","https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF_Hong_Kong_%E5%A4%A7%E5%9D%91%E7%81%AB%E9%BE%8D%E6%96%87%E5%8C%96%E9%A4%A8_Tai_Hang_Fire_Dragon_Heritage_Centre%2C_2023.09.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("farm",["museum","reuse"],"https://www.pokfulamfarm.org.hk/zh/home/","island",[22.260768,114.135209],"薄扶林","Pok Fu Lam",
  "薄鳧林牧場", "The Pokfulam Farm",
  "牛奶公司舊職員宿舍化身為牧場故事館，從牧牛、擠奶到送奶，串起薄扶林村與乳業的記憶。", "In the Dairy Farm’s former staff quarters, village stories follow milk from the cow sheds to the doorstep.",
  ["牧場外牆","Farm exterior","沿着石牆拍低矮的屋頂和山坡。","Follow the stone wall towards the low roof and hillside."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Old_Dairy_Farm%2C_Senior_Staff_Quarters_2012.JPG","https://creativecommons.org/licenses/by/3.0"], ["舊牛奶公司宿舍 · 2012","Dairy Farm quarters · 2012"], "薄扶林牧場 牛奶公司");
 add("lui",["reuse"],"https://lsc.hkbu.edu.hk/content/lsc/zh-hk.html","kowloon",[22.324745,114.1651],"旺角","Mong Kok",
  "雷生春堂", "Lui Seng Chun",
  "圓角唐樓從前開設跌打藥店，活化後成為浸大的中醫服務及教學中心，參觀須留意導賞安排。", "Once home to a bone-setting shop, this curved tenement now houses an HKBU Chinese medicine clinic. Check guided visit arrangements.",
  ["荔枝角道街角","Lai Chi Kok Road corner","從馬路對面正對圓角，讓四層露台向兩邊伸展。","Face the curved corner from across the road."],
  ["李家宇","https://commons.wikimedia.org/wiki/File:2012%E5%B9%B44%E6%9C%8825%E6%97%A5%E9%96%8B%E5%B9%95%E7%95%B6%E6%97%A5%E7%9A%84%E9%9B%B7%E7%94%9F%E6%98%A5.jpg","https://creativecommons.org/publicdomain/zero/1.0/"]);
 add("stone",["museum","reuse"],"https://www.stonehouses.org/zh/%e4%b8%bb%e9%a0%81","kowloon",[22.333074,114.186859],"九龍城","Kowloon City",
  "石屋家園", "Stone Houses Family Garden",
  "侯王廟新村剩下的一排石屋保存了麻石牆和瓦頂。走進展覽，可認識附近的電影片場與社區往事。", "Granite walls and tiled roofs survive in this row of village houses. Exhibits recall neighbourhood life and the film studios once nearby.",
  ["石屋前庭","Stone house courtyard","用斜射陽光拍出石牆紋理。","Catch the texture of the stone in raking light."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:Stone_Houses_Family_Garden_2018.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("cattle",["gallery","reuse"],"https://www.heritage.gov.hk/tc/about-us/revitalisation-scheme/cattle-depot-artist-village/index.html","kowloon",[22.320691,114.191495],"土瓜灣","To Kwa Wan",
  "牛棚藝術村", "Cattle Depot Artist Village",
  "前馬頭角牲畜檢疫站保留紅磚棚舍和舊食槽，今天由藝術家使用，展覽開放範圍隨活動而變。", "Red-brick sheds and feeding troughs remain in the former quarantine depot. Artists use the buildings today, with access varying by event.",
  ["馬頭角道入口","Ma Tau Kok Road entrance","把紅磚大門與棚舍的屋頂排在同一條線上。","Line the brick gateway up with the roofs beyond."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:Cattle_Depot_Artist_Village_View_5.jpg","https://creativecommons.org/licenses/by/3.0"]);
 add("taiohotel",["reuse"],"https://www.taioheritagehotel.com/tc/","isles",[22.253319,113.853696],"大澳","Tai O",
  "大澳文物酒店", "Tai O Heritage Hotel",
  "舊大澳警署守着小漁港，拱廊和報案室留下警署時代的痕跡。請按酒店安排參觀。", "The former police station overlooks the fishing harbour. Its arches and report room survive within the hotel. Check visitor access first.",
  ["石仔埗街","Shek Tsai Po Street","從海旁向上拍白色拱廊與山坡。","Look up from the waterfront towards the white arches."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Old_Tai_O_Police_Station_201302.JPG","https://creativecommons.org/licenses/by/3.0"], ["舊大澳警署","Old Tai O Police Station"], "大嶼山 大屿山");
 add("green",["reuse"],"https://www.greenhub.hk/tc/","nt",[22.44654,114.169752],"大埔","Tai Po",
  "綠匯學苑", "Green Hub",
  "舊大埔警署的庭院和迴廊連着低碳生活活動空間。樹蔭底下仍可找到昔日警署的建築細節。", "Sustainability workshops take place around the shaded courtyards and verandas of the old Tai Po Police Station.",
  ["警署庭院","Police station courtyard","在迴廊盡頭利用一排柱子製造縱深。","Align the veranda columns for a long view through the courtyard."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Green_hub_main_building_2015.jpg","https://creativecommons.org/licenses/by/3.0"], null, "旧大埔警署");
 add("lead",["reuse"],"https://leadershipinstitute.hk/zh","nt",[22.494861,114.14002],"粉嶺","Fanling",
  "前粉嶺裁判法院 · 領袖學院", "Former Fanling Magistracy",
  "舊法院改作香港青年協會領袖學院。保留的法庭空間讓人看到昔日審訊時各席位的安排，先查導賞場次。", "A leadership institute occupies the former court. Guided visits explore the preserved courtroom and its seating plan.",
  ["法院正門","Main entrance","從大樓前方拍下石柱和高窗的對稱。","Face the columns and tall windows head on."],
  ["Wing1990hk","https://commons.wikimedia.org/wiki/File:Fanling_Magistrates%27_Courts_2012.JPG","https://creativecommons.org/licenses/by/3.0"], ["粉嶺裁判法院 · 2012","Fanling Magistracy · 2012"], "香港青年協會領袖學院 HKFYG Leadership Institute");
 add("hotung",["reuse"],"https://ladyhotungecolearn.hk/","nt",[22.502852,114.098906],"古洞","Kwu Tung",
  "何東夫人醫局 · 生態研習中心", "Lady Ho Tung Welfare Centre",
  "這座鄉郊醫局曾服務附近村落，現在從舊醫局建築和周邊生境，認識古洞的社區與自然。", "The former rural clinic served nearby villages. Its eco-learning centre links the history of Kwu Tung with the surrounding habitats.",
  ["醫局前庭","Clinic forecourt","讓兩旁大樹圍着低矮的醫局。","Frame the low clinic building between the trees."],
  ["Lookchard","https://commons.wikimedia.org/wiki/File:Ho_Tung_Clinic.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["舊醫局","Former clinic"], "嗇色園 上水");
 add("luen",["museum","reuse"],"https://lwm.org.hk/","nt",[22.498267,114.143062],"粉嶺","Fanling",
  "聯和市場 · 城鄉生活館", "Luen Wo Market",
  "舊街市的檔口格局仍可辨認，館內從墟市、農產和小店講述新界居民怎樣買賣和生活。", "The original stall layout helps tell the story of farming, retail and everyday exchange in the New Territories.",
  ["聯和墟入口","Market entrance","把市場招牌放在中央，讓兩邊屋簷自然延伸。","Centre the market sign between the rooflines."],
  ["Yuet Man Lee (李月文)","https://commons.wikimedia.org/wiki/File:Luen_Wo_Market%2C_19_November_2024.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "聯和巿場 聯和墟");
 add("lau",["reuse"],"https://www.hkgda.org.hk/","nt",[22.469155,113.983864],"流浮山","Lau Fau Shan",
  "前流浮山警署 · 香港導盲犬學苑", "Hong Kong Guide Dogs Academy",
  "山東街上的舊警署改成導盲犬培訓和教育場所。參觀須按學苑安排，請勿打擾工作中的犬隻。", "A former police station on Shan Tung Street now supports guide dog training. Check visits with the academy and give working dogs space.",
  ["流浮山海旁","Lau Fau Shan shore","在山下海旁拍后海灣，避開訓練區域。","Photograph Deep Bay from the shore away from training areas."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:Lau_Fau_Shan_Police_Station.JPG","https://creativecommons.org/licenses/by/3.0"], ["前流浮山警署","Old Lau Fau Shan Police Station"], "元朗");
 add("cuart",["museum","gallery"],"https://www.artmuseum.cuhk.edu.hk/zh/","nt",[22.41913,114.206215],"香港中文大學","CUHK",
  "香港中文大學文物館", "Art Museum, CUHK",
  "沿烽火台旁的小徑走到文物館，從書畫、碑帖到陶瓷，細看中國藝術的材料與筆法。", "Close to the University Mall, the museum brings together Chinese painting, calligraphy, rubbings and ceramics.",
  ["文物館庭院","Museum courtyard","從水池旁低角度取景，讓建築映在水面。","Look for reflections of the building at the edge of the pond."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:Art_Museum_The_Chinese_University_of_Hong_Kong_201607.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "中大文物館 Chinese University of Hong Kong");
 add("historycu",["museum"],"https://www.cuhk.edu.hk/ugallery/tc/","nt",[22.419475,114.205082],"香港中文大學","CUHK",
  "香港中文大學校史館", "University Gallery, CUHK",
  "大學圖書館入口旁，老照片、校刊和實物串起書院與大學的發展。離開前可以到百萬大道對照今昔。", "At the University Library entrance, photographs and publications trace CUHK and its colleges. Compare the old views with University Mall outside.",
  ["百萬大道","University Mall","沿大道中軸望向圖書館，把兩排樹放在畫面兩側。","Frame the library between the trees along the mall."],
  ["Nv7801","https://commons.wikimedia.org/wiki/File:Reference_Reading_Room%2C_University_Library%2C_CUHK.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["中大圖書館","CUHK Library"], "中大校史館 中大大學校史館 大學校史館");
 add("ed",["museum"],"https://www.museum.eduhk.hk/zh/about","nt",[22.468957,114.194911],"大埔","Tai Po",
  "香港教育博物館", "Hong Kong Museum of Education",
  "教大校園內的舊課本、教具和校園照片，記錄不同年代的香港學生如何上課。", "Textbooks, teaching aids and school photographs at EdUHK trace generations of classroom life.",
  ["博物館入口","Museum entrance","以門口的展覽海報和校園走廊作對照。","Frame the exhibition poster with the campus walkway."],
  ["Melocmw","https://commons.wikimedia.org/wiki/File:Hkmeoutlook.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "教大 教育大學");
 add("hui",["museum"],"https://shmuseum.hku.hk/tc","island",[22.282832,114.137858],"香港大學","HKU",
  "許士芬地質博物館", "Stephen Hui Geological Museum",
  "從礦物的晶體形狀、岩石的紋理到化石，循着港大的地質收藏回到遠古的香港。", "Minerals, rocks and fossils in HKU’s geological collection tell a story of Hong Kong long before the city existed.",
  ["許士芬館入口","Museum entrance","利用入口石材的紋理作前景。","Use the grain of the stone at the entrance as foreground."],
  ["Watstinwoods","https://commons.wikimedia.org/wiki/File:HKU_Stephen_Hui_Museum_James_Hsioung_Lee_Science_Building.JPG","https://creativecommons.org/licenses/by-sa/3.0"], null, "港大 HKU");
 add("bio",["museum"],"https://zh.hkbiodiversitymuseum.org/","island",[22.283481,114.137094],"香港大學","HKU",
  "香港生物多樣性博物館", "Hong Kong Biodiversity Museum",
  "嘉道理生物科學大樓內的標本櫃收藏昆蟲、鳥類和海洋生物。出發前留意公眾參觀時段。", "Specimen cabinets in the Kadoorie Biological Sciences Building hold insects, birds and marine life. Check public visiting sessions first.",
  ["嘉道理生物科學大樓","Kadoorie Biological Sciences Building","在大樓外以校園的植物作前景。","Frame the building through campus foliage."],
  ["Scotted400","https://commons.wikimedia.org/wiki/File:The_Hong_Kong_Biodiversity_Museum.jpg","https://creativecommons.org/publicdomain/zero/1.0/"], null, "港大 HKU");
 add("fung",["museum"],"https://www.ugallery.hku.hk/zh","island",[22.283477,114.134606],"香港大學","HKU",
  "香港大學校史館", "HKU History Gallery",
  "智華館內的校史展覽用照片和檔案回看港大的創校故事、校園建設和學生生活。", "The gallery in the Chi Wah Learning Commons traces HKU’s foundation, its growing campus and student life through photographs and archives.",
  ["百周年校園","Centennial Campus","從平台拍曲折步道和校園的高低層次。","Use the terraces to show how paths wind up the hillside."],
  ["Ka-Fai,So","https://commons.wikimedia.org/wiki/File:Main_Building_HKU_20100926_03.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["港大本部大樓","HKU Main Building"], "港大校史館");
 add("hkdi",["gallery"],"https://www.hkdi.edu.hk/hkdi_gallery/","nt",[22.305737,114.253515],"調景嶺","Tiu Keng Leng",
  "香港知專設計學院展覽館", "HKDI Gallery",
  "校園裏的設計展從平面、產品到建築，展廳外還有懸在半空的白色建築和長扶梯。", "Exhibitions explore graphic, product and architectural design. Outside, a long escalator reaches towards the floating white block.",
  ["景嶺路","King Ling Road","從平台下仰拍，把長扶梯當作斜線。","Use the escalator as a diagonal below the elevated block."],
  ["Srr","https://commons.wikimedia.org/wiki/File:HKDI_201001.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["香港知專設計學院","HKDI campus"], "香港知專設計學院");
 add("sunart",["museum","gallery"],"https://www.sunmuseum.org.hk/","island",[22.287628,114.141786],"西營盤","Sai Ying Pun",
  "一新美術館", "Sun Museum",
  "西源里的小型美術館以香港與中國藝術為主，從專題展覽認識不同世代的藝術家。", "This Sai Yuen Lane museum presents generations of Hong Kong and Chinese artists through focused exhibitions.",
  ["西源里","Sai Yuen Lane","從街角帶出美術館入口與周邊舖面。","Frame the entrance within the lane’s shopfronts."],
  ["WickerterEXPERTZ MMYPOOA","https://commons.wikimedia.org/wiki/File:HK_%E8%A5%BF%E7%87%9F%E7%9B%A4_Sai_Ying_Pun_%E8%A5%BF%E6%BA%90%E9%87%8C_1_Sai_Yuen_Lane_%E7%91%A7%E8%93%BA_Artisan_House_%E4%B8%80%E6%96%B0%E7%BE%8E%E8%A1%93%E9%A4%A8_Sun_Museum_October_2025_R12S_07.jpg","https://creativecommons.org/publicdomain/zero/1.0/"], ["西源里","Sai Yuen Lane"]);
 add("kwai",["museum","gallery"],"https://www.guweimuseum.com/","island",[22.248747,114.163308],"黃竹坑","Wong Chuk Hang",
  "古魏博物館", "GuWei Museum",
  "環匯廣場內的私人博物館以中國古代文物為主，可從器物造型和紋飾認識古人的生活。", "A private collection in Global Trade Square explores life in ancient China through the form and decoration of objects.",
  ["黃竹坑道","Wong Chuk Hang Road","以天橋和工廈的幾何線條襯托玻璃幕牆。","Contrast the glazed facade with the industrial streetscape."],
  ["Ceeseven","https://commons.wikimedia.org/wiki/File:Facade_of_Global_Trade_Square_in_2014_%281%29.JPG","https://creativecommons.org/licenses/by-sa/4.0"], ["環匯廣場","Global Trade Square"]);
 add("wtscc",["museum"],"https://wtscc.siksikyuen.org.hk/","kowloon",[22.342478,114.193559],"黃大仙","Wong Tai Sin",
  "黃大仙信俗文化館", "Wong Tai Sin Belief and Custom Cultural Centre",
  "祠內的展覽介紹黃大仙信俗、節慶與儀式，參觀時請讓路給前來上香的善信。", "Exhibits within the temple explain the customs, festivals and rituals associated with Wong Tai Sin. Leave space for worshippers.",
  ["祠外牌樓","Temple gate","避開人流，取牌樓的彩繪細節。","Focus on painted details above the gate, away from visitors."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_WongTaiSinTemple.JPG","https://creativecommons.org/publicdomain/zero/1.0/"], ["黃大仙祠","Wong Tai Sin Temple"], "嗇色園");
 add("discovery",["museum","reuse"],"https://www.amo.gov.hk/tc/visitor-centre/heritage-discovery-centre/","kowloon",[22.29928,114.169775],"尖沙咀","Tsim Sha Tsui",
  "香港文物探知館", "Hong Kong Heritage Discovery Centre",
  "九龍公園內的前威菲路軍營改成展館，考古文物和建築模型呈現香港的聚落變遷。", "Archaeological finds and models inside the former Whitfield Barracks reveal how Hong Kong’s settlements grew.",
  ["九龍公園","Kowloon Park","讓白色拱廊從樹蔭後伸出來。","Frame the white arcade behind the trees."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:HK_Hertiage_Discovery_Centre_View_201607.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("ping",["museum","reuse"],"https://www.amo.gov.hk/tc/heritage-trails/ping-shan-heritage-trail/visitors-centre/index.html","nt",[22.44565,114.010249],"屏山","Ping Shan",
  "屏山鄧族文物館", "Ping Shan Tang Clan Gallery",
  "舊屏山警署高踞小山上，族人提供的器具和照片為山下的宗祠、圍村和古塔補上家族故事。", "Photographs and household objects from the Tang clan fill a hilltop police station above the villages of the heritage trail.",
  ["警署迴廊","Station veranda","在柱廊下框出山下村屋。","Frame the village roofs between the columns."],
  ["Quality of life HK","https://commons.wikimedia.org/wiki/File:Ping_Shan_Tang_Clan_Gallery_12.JPG","https://creativecommons.org/licenses/by-sa/3.0"], null, "元朗 屏山文物徑");
 add("city",["museum"],"https://www.citygallery.gov.hk/","island",[22.282607,114.162135],"中環","Central",
  "展城館", "City Gallery",
  "在愛丁堡廣場旁，從城市模型與規劃圖看海岸線的移動和新市鎮的形成。", "Models and planning maps beside Edinburgh Place chart the shifting coastline and growth of new towns.",
  ["愛丁堡廣場","Edinburgh Place","把展館外牆與大會堂放進同一個廣角畫面。","Take a wide view with City Hall beside the gallery."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:HK_City_Gallery_201207.jpg","https://creativecommons.org/licenses/by/3.0"]);
 add("race",["museum"],"https://corporate.hkjc.com/zh-hk/who-we-are/our-history/the-hong-kong-racing-museum/plan-your-visit","island",[22.274191,114.179941],"跑馬地","Happy Valley",
  "香港賽馬博物館", "Hong Kong Racing Museum",
  "跑馬地馬場內的獎盃、綵衣和歷史照片，帶你回看香港賽馬運動與馬場的變化。", "Trophies, racing silks and historical photographs follow the development of racing at Happy Valley.",
  ["馬場外圍","Racecourse perimeter","從公眾位置拍下彎曲的跑道和背後的樓群。","Follow the curve of the track against the skyline from public areas."],
  ["HKJC28 (attributed)","https://commons.wikimedia.org/wiki/File:HK_HappyValley_Museum_60326.jpg","https://creativecommons.org/licenses/by-sa/2.5"]);
 add("correction",["museum"],"https://www.csd.gov.hk/emuseum/tc/index.html","island",[22.216242,114.217993],"赤柱","Stanley",
  "香港懲教博物館", "Hong Kong Correctional Services Museum",
  "舊式囚室、制服和工場製品呈現香港監獄制度與更生服務的轉變。", "Reconstructed cells, uniforms and workshop products trace changes in imprisonment and rehabilitation in Hong Kong.",
  ["展館門前","Museum entrance","只在獲准位置拍攝展館招牌，避開附近的懲教設施。","Where permitted, frame the museum sign and keep nearby prison facilities out of view."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_HongKongCorrectionalServicesMuseum.JPG","https://creativecommons.org/licenses/by-sa/3.0"]);
 add("tung",["museum","reuse"],"https://www.tungwah.org.hk/heritage/tw-museum/","kowloon",[22.315029,114.171817],"油麻地","Yau Ma Tei",
  "東華三院文物館", "Tung Wah Museum",
  "廣華醫院舊大堂內的牌匾和歷史檔案保存了華人慈善、醫療及社區互助的記憶。", "Plaques and archives in the former Kwong Wah Hospital hall record a history of charity and medical care.",
  ["舊大堂","Former main hall","在准許的位置仰拍屋脊裝飾，請勿拍攝病人。","From a permitted position, photograph the roof details without including patients."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:KwongWahHospital_OldBldg.jpg","https://creativecommons.org/publicdomain/zero/1.0/"]);
 add("safety",["museum"],"https://eform.cefs.gov.hk/form/fsd084/tc/","nt",[22.306427,114.274371],"將軍澳","Tseung Kwan O",
  "消防及救護教育中心暨博物館", "Fire and Ambulance Services Education Centre cum Museum",
  "消防及救護學院內可見歷代救援工具和車輛，展示前線工作如何轉變。參觀要先預約。", "Historic equipment and vehicles at the academy trace changes in emergency services. Book a visit in advance.",
  ["學院入口","Academy entrance","在准許範圍內，從車頭斜側拍攝展車。","Where permitted, photograph a display vehicle from a front corner."],
  ["Exploringlife","https://commons.wikimedia.org/wiki/File:Fire_and_Ambulance_Services_Academy_%28brighter%29.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["消防及救護學院","Fire & Ambulance Services Academy"], "消防博物館");
 add("hkrail",["museum"],"https://stationrailvoyageinfo.mtr.com.hk/tc/introduction","kowloon",[22.3029,114.1816],"紅磡","Hung Hom",
  "載遇・站見鐵路展", "Station Rail Voyage",
  "走進紅磡站的舊月台，近看退役列車和車廂內飾，從乘客的視角回味昔日鐵路。", "Retired trains on the former platforms at Hung Hom station let you revisit railway travel from a passenger’s point of view.",
  ["展覽月台","Exhibition platform","從指定參觀線內側拍長長的車窗。","Look along the train windows from inside the visitor area."],
  ["Qwer132477","https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_2022_05_part1.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["紅磡站","Hung Hom Station"], "紅磡站 港鐵 MTR");
 add("archive",["museum"],"https://www.grs.gov.hk/tc/","kowloon",[22.312559,114.229549],"觀塘","Kwun Tong",
  "香港歷史檔案大樓", "Hong Kong Public Records Building",
  "政府檔案處透過專題展覽讓公眾閱讀舊公文、相片和地圖，了解城市如何運作。", "The Government Records Service uses maps, photographs and official papers to explore how the city has changed.",
  ["翠屏道","Tsui Ping Road","從路邊以直幅完整收錄立面的垂直線條。","Photograph the vertical lines of the facade in portrait orientation."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_HongKongPublicRecordsBuilding.JPG","https://creativecommons.org/publicdomain/zero/1.0/"], null, "香港歷史檔案館");
 add("liang",["museum","gallery"],"https://www.liangyimuseum.com/","island",[22.284722,114.149667],"上環","Sheung Wan",
  "兩依藏博物館", "Liang Yi Museum",
  "荷李活道上的私人收藏以中國古典家具和西方珍品聞名，留意木作榫卯與金屬工藝，先查導賞安排。", "Chinese furniture and European objets d’art invite a close look at joinery and metalwork. Check the guided tour schedule.",
  ["荷李活道","Hollywood Road","從街對面把窄長的立面完整收進畫面。","Use the opposite pavement to fit in the tall facade."],
  ["Liang Yi Museum","https://commons.wikimedia.org/wiki/File:LiangYi-Exterior.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("tao",["museum"],"https://www.taoheung.com.hk/tc/museum/introduction/index.html","nt",[22.395973,114.196226],"火炭","Fo Tan",
  "稻鄉飲食文化博物館", "Tao Heung Museum of Food Culture",
  "火炭的展廳以舊餐具、廚具和餐館場景，帶你從備菜走到上桌。先向館方查詢參觀安排。", "Old cookware, tableware and recreated dining spaces reveal how food was prepared and served. Check visit arrangements with the museum.",
  ["懷舊餐館","Period restaurant","如展區允許，從餐桌高度拍舊式茶樓布置。","Where allowed, photograph the recreated dining room from table height."],
  ["Cara Chow (Charlotte1125)","https://commons.wikimedia.org/wiki/File:Cantonese_restaurant_Tao_Heung_Museum_of_Food_Culture.jpg","https://creativecommons.org/licenses/by-sa/3.0"], ["館藏餐廳場景","Restaurant display"], "稻香 飲食文化");
 add("fringe",["gallery","reuse"],"https://www.hkfringeclub.com/","island",[22.28014,114.15575],"中環","Central",
  "藝穗會", "Fringe Club",
  "下亞厘畢道的舊牛奶公司冰庫，紅白相間的磚牆裏藏着劇場和展覽空間。", "A former Dairy Farm cold store on Lower Albert Road hides galleries and theatres behind striped brickwork.",
  ["雲咸街路口","Wyndham Street junction","沿彎位取景，讓紅白磚紋帶出街道弧度。","Follow the brick stripes around the curve."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_TheFringeClub.jpg","https://creativecommons.org/publicdomain/zero/1.0/"]);
 add("market",["reuse"],"https://www.centralmarket.hk/","island",[22.284368,114.155779],"中環","Central",
  "中環街市", "Central Market",
  "舊街市變成穿梭中環的小徑。水磨石樓梯、舊檔口和天井仍然看得出從前買菜的動線。", "Terrazzo stairs, old stalls and an open atrium survive inside this former produce market linking streets in Central.",
  ["大樓梯","Grand staircase","從樓梯底正面取景，等人走到半層平台。","Frame the stairs head on and wait for someone to reach the landing."],
  ["LN9267","https://commons.wikimedia.org/wiki/File:Central_Market_staircase_09-05-2022%282%29.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("marine",["reuse"],"https://www.1881heritage.com/","kowloon",[22.295645,114.169959],"尖沙咀","Tsim Sha Tsui",
  "1881 Heritage · 前水警總部", "1881 Heritage",
  "前水警總部改成酒店與商舖。報時塔曾以降球訊號讓海港中的船隻校準時間。", "The former Marine Police headquarters now houses shops and a hotel. A time ball once let ships set their clocks from the harbour.",
  ["廣東道廣場","Canton Road plaza","從低處把報時塔和主樓一起拍下。","Frame the time ball tower with the main block."],
  ["Nath87","https://commons.wikimedia.org/wiki/File:1881_Heritage_Complex.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "水警總區總部");
 add("hotel",["reuse"],"https://www.niccolohotels.com/en/the-murray-hong-kong","island",[22.278042,114.160157],"金鐘","Admiralty",
  "美利酒店", "The Murray, Hong Kong",
  "昔日政府辦公大樓改成酒店，深凹的方窗控制陽光，大拱門則把車道與庭園連起來。", "Recessed windows shade this former government office block, now a hotel. Tall arches connect the driveway to the garden.",
  ["紅棉路","Cotton Tree Drive","用斜角拍密集方窗形成的明暗格子。","Look obliquely across the grid of shaded windows."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:The_Murray_Lobby_2018.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "美利大廈");
 add("yau",["reuse"],"https://www.lcsd.gov.hk/tc/ymtt/","kowloon",[22.31243,114.169159],"油麻地","Yau Ma Tei",
  "油麻地戲院", "Yau Ma Tei Theatre",
  "從前放映電影的街坊戲院，連同毗鄰的紅磚屋活化為戲曲表演場地。", "A neighbourhood cinema and the neighbouring Red Brick Building found a new use as a home for Chinese opera.",
  ["窩打老道","Waterloo Road","靠近轉角，讓舊戲院招牌和山牆同時入鏡。","Include the theatre sign and the gable in the same frame."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_YaumatiTheatre_2012.JPG","https://creativecommons.org/licenses/by-sa/3.0"], null, "粵劇");
 add("western",["reuse"],"https://www.westernmarket.com.hk/","island",[22.287314,114.150345],"上環","Sheung Wan",
  "西港城", "Western Market",
  "上環街市北座的紅磚建築曾經售賣食材，後來改作商場，以布匹商戶和拱窗聞名。出發前先查修繕安排。", "The red-brick north block of the old market became a shopping arcade known for fabric merchants. Check renovation notices before visiting.",
  ["德輔道中","Des Voeux Road Central","隔街等電車駛進紅磚建築前方。","Wait for a tram to cross the brick facade."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:Western_Market_Overview_201008.jpg","https://creativecommons.org/licenses/by-sa/3.0"], null, "上環街市");
 add("oldpost",["reuse"],"https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_40/index.html","island",[22.274344,114.173281],"灣仔","Wan Chai",
  "舊灣仔郵政局", "Old Wan Chai Post Office",
  "舊郵局後來活化為環境資源中心，狹長屋身和三角山牆仍留在皇后大道東的街角。", "The old post office gained a second life as an environmental resource centre. Its gabled roof still marks the corner on Queen’s Road East.",
  ["皇后大道東","Queen’s Road East","從街口拍山牆上的郵政局字樣。","Look up at the lettering on the gable."],
  ["WiNG","https://commons.wikimedia.org/wiki/File:Old_Wan_Chai_Post_Office.jpg","https://creativecommons.org/licenses/by/3.0"], null, "環保軒");
 add("haw",["reuse"],"https://www.heritage.gov.hk/tc/revitalisation-scheme/batch-iii-of-revitalisation-scheme/virtual-tour-on-batch-iii-historic-buildings/haw-par-mansion/index.html","island",[22.275356,114.195342],"大坑","Tai Hang",
  "虎豹別墅", "Haw Par Mansion",
  "胡文虎家族的舊宅留下中式屋頂、彩繪玻璃和私人花園。到訪前查閱古蹟導賞安排。", "The former Aw family residence combines Chinese rooflines, stained glass and a private garden. Check the guided visit schedule first.",
  ["別墅花園","Mansion garden","如導賞許可，用樹枝框住彩色瓦頂。","If allowed on the tour, frame the tiled roof between branches."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:Haw_Par_Mansion_Former_Sitting_Room_202104.jpg","https://creativecommons.org/licenses/by/4.0"]);
 add("hope",["museum","reuse"],"https://www.ura.org.hk/tc/news-centre/feature-stories/feature_20240628","island",[22.277267,114.176574],"灣仔","Wan Chai",
  "茂蘿街 7 號 · 香港文學舘", "7 Mallory Street · Museum of Hong Kong Literature",
  "從前的綠屋唐樓保留了騎樓與舊樓梯，今天可以在樓上從手稿和出版物認識香港作家。", "Balconies and staircases survive from the Green House tenements. Upstairs, manuscripts and publications introduce Hong Kong writers.",
  ["茂蘿街","Mallory Street","沿街拍整排騎樓，利用街角保留一點縱深。","Look down the street along the row of balconies."],
  ["Lord Jaraxxus","https://commons.wikimedia.org/wiki/File:%E7%81%A3%E4%BB%94_Wan_Chai_%E8%8C%82%E8%98%BF%E8%A1%977%E8%99%9F_7_Mallory_Street_M7%2C_2022.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["茂蘿街 7 號","7 Mallory Street"], "香港文學館 M7 綠屋");
 add("f11",["museum","gallery","reuse"],"https://www.facebook.com/f11museum/","island",[22.268538,114.185785],"跑馬地","Happy Valley",
  "F11 攝影博物館", "F11 Foto Museum",
  "毓秀街一座戰前洋樓改成私人攝影博物館，館藏包括相機和攝影作品，預約及展覽請看館方公告。", "A pre-war house on Yuk Sau Street holds a private collection of cameras and photography. Check the museum’s notices for visits.",
  ["毓秀街","Yuk Sau Street","從對面行人路拍黃色立面和圓弧露台。","Isolate the yellow facade and curved balcony from across the street."],
  ["Lord Jaraxxus","https://commons.wikimedia.org/wiki/File:%E8%B7%91%E9%A6%AC%E5%9C%B0_Happy_Valley_%E6%AF%93%E7%A7%80%E8%A1%97_Yuk_Sau_Street_F11_%E6%94%9D%E5%BD%B1%E5%8D%9A%E7%89%A9%E9%A4%A8_F11_Foto_Museum%2C_2021.06.jpg","https://creativecommons.org/licenses/by-sa/4.0"]);
 add("beth",["museum","reuse"],"https://www.hkapa.edu/campus/bethanie-campus","island",[22.262149,114.135209],"薄扶林","Pok Fu Lam",
  "伯大尼 · 法國巴黎銀行伯大尼博物館", "Béthanie · BNP Paribas Museum",
  "法國傳教士的療養院變成演藝學院校舍。館內展品與教堂建築講述傳教士在薄扶林的生活。", "A sanatorium for French missionaries became an Academy for Performing Arts campus. The museum recalls life at Béthanie beside its chapel.",
  ["教堂外牆","Chapel exterior","參觀時留意尖拱窗與白色迴廊的節奏。","Look for repeating pointed arches along the white walls."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_B%C3%A9thanie_Front.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["伯大尼","Béthanie"], "伯大尼修院");
 add("tskwan",["museum","reuse"],"https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=TKO+Heritage+Post+and+Innspired+Heritage","nt",[22.309194,114.25175],"調景嶺","Tiu Keng Leng",
  "將軍澳風物汛", "TKO Heritage Post",
  "前調景嶺警署改為展覽空間，從舊照片與口述歷史看調景嶺村落如何變成將軍澳新市鎮。", "Oral histories and photographs in a former police station follow the changes from Tiu Keng Leng village to Tseung Kwan O new town.",
  ["舊警署入口","Former station entrance","把入口標誌和山坡上的小樓一同拍下。","Frame the entrance with the hillside buildings."],
  ["Chill哥Channel","https://commons.wikimedia.org/wiki/File:TKO_Heritage_Post_in_June_2025.png","https://creativecommons.org/licenses/by/3.0"]);
 add("hkma",["museum"],"https://www.hkma.gov.hk/chi/about-us/the-hkma-information-centre/","island",[22.285163,114.159815],"中環","Central",
  "金管局資訊中心", "HKMA Information Centre",
  "國際金融中心二期的展覽由鈔票與硬幣說起，介紹港元的發行和香港的銀行制度。先查訪客登記安排。", "In Two IFC, banknotes and coins introduce the Hong Kong dollar and the banking system. Check visitor registration before going.",
  ["國際金融中心","Two IFC","從碼頭方向仰拍大樓向上收窄的輪廓。","Look up from the piers to follow the taper of the tower."],
  ["Alan Mak","https://commons.wikimedia.org/wiki/File:Hong_Kong_Monetary_Authority.jpg","https://creativecommons.org/licenses/by-sa/3.0"], ["金管局","HKMA"], "香港金融管理局資訊中心");
 add("wax",["museum"],"https://www.madametussauds.com/hong-kong/","island",[22.271199,114.149789],"山頂","The Peak",
  "香港杜莎夫人蠟像館", "Madame Tussauds Hong Kong",
  "凌霄閣內的蠟像分成電影、音樂和體育等主題，可以近看服裝、頭髮和表情的細節。", "Film, music and sports displays at the Peak Tower reward a close look at the hair, expressions and costumes of wax figures.",
  ["展廳合照位","Gallery portraits","讓鏡頭與蠟像視線齊平，避開頭頂強光。","Keep the camera at eye level and avoid harsh overhead light."],
  ["Aldwinteo at English Wikipedia","https://commons.wikimedia.org/wiki/File:Madame_Tussauds_HK.jpg","https://creativecommons.org/licenses/by/2.5"], null, "太平山");
 add("lions",["museum"],"https://www.afcd.gov.hk/tc_chi/country/cou_lea/centres/lions.html","nt",[22.374154,114.264102],"西貢","Sai Kung",
  "獅子會自然教育中心", "Lions Nature Education Centre",
  "蕉坑的展館和戶外步道介紹香港的農業、漁業和林地生態，逛完展覽可以沿池塘散步。", "Exhibits and outdoor paths at Tsiu Hang explore local farming, fisheries and woodland habitats.",
  ["自然教育徑","Nature trail","在步道旁用葉片框住水面倒影。","Frame reflections in the pond with leaves beside the path."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_LNEC_MainOffice.JPG","https://creativecommons.org/licenses/by-sa/3.0"]);
 add("farmart",["museum"],"https://www.kfbg.org/","nt",[22.433701,114.117327],"大埔","Tai Po",
  "嘉道理農場暨植物園博物館", "Kadoorie Farm and Botanic Garden Museum",
  "林村山坡上的農場以老照片與農具記下香港農村生活，沿山路還能了解自然保育工作。", "Period photographs and tools recall rural Hong Kong at this hillside farm and conservation centre.",
  ["山坡梯田","Hillside terraces","從步道側面拍出層疊的田地。","Look across the terraces from the side of the path."],
  ["Sl (attributed)","https://commons.wikimedia.org/wiki/File:Kadoorie_farm_lower_farm.jpg","https://creativecommons.org/licenses/by-sa/2.5"], ["嘉道理農場","Kadoorie Farm"], "KFBG");
 add("ark",["museum"],"https://www.noahsark.com.hk/","isles",[22.348194,114.061556],"馬灣","Ma Wan",
  "挪亞方舟 · 方舟博覽館", "Noah’s Ark · Ark Expo",
  "青馬大橋旁的方舟建築內有互動展覽，從動物、生態與洪水故事談人與自然的關係。", "Interactive displays inside the ark beside Tsing Ma Bridge explore animals, ecology and the story of the flood.",
  ["馬灣東灣","Ma Wan Tung Wan","在沙灘把船身與青馬大橋放在一起。","Photograph the ark and Tsing Ma Bridge together from the beach."],
  ["HK Arun","https://commons.wikimedia.org/wiki/File:Noah%27s_Ark_and_Tshing_Ma_Bridge.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["挪亞方舟","Noah’s Ark"]);
 add("narc",["museum"],"https://www.druginfocentre.hk/","island",[22.2777,114.16342],"金鐘","Admiralty",
  "香港賽馬會禁毒資訊天地", "Hong Kong Jockey Club Drug InfoCentre",
  "金鐘道政府合署內的展館以互動裝置和個人經歷，介紹香港的禁毒教育與支援服務。", "Interactive exhibits and personal accounts introduce prevention and support services in the Queensway Government Offices.",
  ["展館入口","Entrance","在允許拍照的入口區記下展館設計，避免拍到其他訪客。","Where allowed, photograph the entrance design without including visitors."],
  ["QWB656 (attributed)","https://commons.wikimedia.org/wiki/File:HK_JC_Drug_InfoCentre_opening_hrs.jpg","https://creativecommons.org/licenses/by-sa/2.5"], null, "藥物資訊天地");
 add("sai",["museum","reuse"],"https://www.yimtintsai.com/","nt",[22.3775,114.303174],"西貢","Sai Kung",
  "鹽田梓 · 澄波學校文物陳列室", "Yim Tin Tsai Heritage Exhibition Centre",
  "島上的澄波學校舊校舍化身文物陳列室，昔日農具與生活用品記下客家村民的日常。", "The former village school displays tools and household objects from the island’s Hakka community.",
  ["聖若瑟小堂","St Joseph’s Chapel","從樹蔭下拍白色教堂和鐘樓。","Photograph the white chapel and bell tower through the trees."],
  ["Isaac Wong (惡德神父)","https://commons.wikimedia.org/wiki/File:St_Joseph%27s_Chapel_in_Yim_Tin_Tsai.JPG","https://creativecommons.org/licenses/by-sa/3.0/"], ["鹽田梓小堂","Yim Tin Tsai chapel"], "鹽田仔");
 add("newasia",["museum"],"https://www.na.cuhk.edu.hk/new-asia-online-history-archives/introduction-to-new-asia-history-gallery/background/?lang=zh-hant","nt",[22.421276,114.207956],"香港中文大學","CUHK",
  "新亞校史館", "New Asia History Gallery",
  "誠明館地下珍藏校友捐出的學生證、畢業證書和照片，從新亞在九龍辦學的歲月看到遷入沙田後的校園生活。", "Student cards, diplomas and photographs in Cheng Ming Building trace New Asia College from its Kowloon days to the Sha Tin campus.",
  ["小百萬大道","New Asia campus walk","從誠明館外沿樹蔭拍向書院廣場。","Frame the college square through the trees outside Cheng Ming Building."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:New_Asia_College_Overview_201607.jpg","https://creativecommons.org/licenses/by/4.0"], ["新亞書院","New Asia College"], "中大 新亞書院 CUHK");
 add("hkmu",["museum"],"https://museum.lib.hkmu.edu.hk/","kowloon",[22.316544,114.180225],"何文田","Ho Man Tin",
  "香港都會大學中國現代文學館", "Museum of Modern Chinese Literature, HKMU",
  "何鴻燊圖書館裏的展館以書信、手稿與版本資料呈現現代作家之間的往來，先查公眾預約安排。", "Letters and manuscripts inside the Stanley Ho Library reveal friendships between modern writers. Check public bookings before visiting.",
  ["正校園","Main campus","從校園平台回望圖書館所在的大樓。","Look towards the library block from the campus terrace."],
  ["LN9267","https://commons.wikimedia.org/wiki/File:HKMU_Main_Campus_14-08-2026%284%29.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["都大正校園","HKMU main campus"], "都大 張愛玲");
 add("sds",["museum"],"https://www.ssc.edu.hk/links/ssctrail/chi/trail.html","island",[22.216541,114.217176],"赤柱","Stanley",
  "聖士提反書院文物館", "St Stephen’s College Heritage Gallery",
  "書院文物徑串連舊校舍、戰時遺址與校史展品。這裏仍是校園，參觀須跟從校方安排。", "The heritage trail links historic school buildings, wartime sites and school memorabilia. Follow the college’s visitor arrangements.",
  ["書院大樓","School House","在導賞准許的位置，拍下斜屋頂與前方草地。","Where permitted on the tour, include the lawn below the pitched roof."],
  ["Tksteven","https://commons.wikimedia.org/wiki/File:St._Stephen%27s_College_-_School_House.JPG","https://creativecommons.org/licenses/by/3.0"], ["書院大樓","School House"], "聖士提反書院文物徑");
 add("tpart",["gallery","reuse"],"https://tpac.hk/","nt",[22.451529,114.168417],"大埔","Tai Po",
  "大埔藝術中心", "Tai Po Arts Centre",
  "前大埔官立中學的課室變成工作室與藝文空間。透過展覽和開放日，看看藝術家怎樣使用舊校舍。", "Classrooms in a former government school now house artists. Exhibitions and open days reveal how the school has been adapted.",
  ["安邦路","On Pong Road","沿校舍外牆側拍重複的長廊。","Look along the old classroom corridors from the street."],
  ["Wing1990hk","https://commons.wikimedia.org/wiki/File:Tai_Po_Government_Secondary_School_201401.jpg","https://creativecommons.org/licenses/by/3.0"], ["原校舍 · 2014","Former school · 2014"], "前大埔官立中學");
 add("asiaarchive",["gallery"],"https://aaa.org.hk/","island",[22.285474,114.148136],"上環","Sheung Wan",
  "亞洲藝術文獻庫", "Asia Art Archive",
  "在荷李活道的圖書館翻閱藝術家檔案、展覽圖錄和獨立出版物，展覽也會從館藏出發。", "Exhibitions draw on artists’ records, catalogues and independent publications in this library on Hollywood Road.",
  ["荷李活道","Hollywood Road","從街角拍下圖書館所在大樓和沿路的畫廊。","Frame the library’s building with galleries along the road."],
  ["Hikarumori","https://commons.wikimedia.org/wiki/File:Asia_Art_Archive.jpg","https://creativecommons.org/licenses/by-sa/4.0"], null, "AAA");
 add("hkc",["gallery"],"https://www.hkculturalcentre.gov.hk/tc/hkcc/facilities/exhibitiongallery.html","kowloon",[22.294518,114.171254],"尖沙咀","Tsim Sha Tsui",
  "香港文化中心展覽館", "Hong Kong Cultural Centre Exhibition Gallery",
  "在行政大樓四樓看輪換展覽，走到海旁還能看到文化中心的弧形屋頂與尖沙咀鐘樓。", "Changing exhibitions occupy the fourth floor of the Administration Building. Step outside for the curve of the roof beside the Clock Tower.",
  ["尖沙咀海旁","Tsim Sha Tsui waterfront","從海濱花園用低角度帶出屋頂的曲線。","Use a low angle on the waterfront to follow the roofline."],
  ["Wing1990hk","https://commons.wikimedia.org/wiki/File:Hong_Kong_Cultural_Centre_201408.jpg","https://creativecommons.org/licenses/by/3.0"], ["香港文化中心","Hong Kong Cultural Centre"]);
 add("scout",["museum"],"https://scout.org.hk/tc/scouting/history-of-hk-scouting/scout-gallery.html","kowloon",[22.302955,114.1695],"佐敦","Jordan",
  "童軍文物廊", "Scout Gallery",
  "香港童軍中心十一樓的制服、徽章和紀念品，記錄童軍活動的變化。先向總會查詢參觀安排。", "Uniforms, badges and memorabilia at the Hong Kong Scout Centre trace local scouting history. Ask the association about visits.",
  ["柯士甸道","Austin Road","從九龍公園一側拍攝童軍中心的外牆。","Photograph the centre from the Kowloon Park side of the street."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:BP_International_House_2014.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["香港童軍中心","Hong Kong Scout Centre"], "香港童軍總會");
 add("peakmall",["museum"],"https://moihongkong.com.hk/zh-hant/","island",[22.270584,114.150023],"山頂","The Peak",
  "香港幻覺博物館", "Museum of Illusions Hong Kong",
  "山頂廣場裏的鏡面、斜房間和透視裝置，讓鏡頭裏的人物比例跟着站位改變。", "Mirrors and perspective installations inside the Peak Galleria change how large people appear in a photograph.",
  ["錯視裝置","Perspective installations","從指定機位對準畫面，讓朋友分站房間兩端。","Use the marked camera position with friends at opposite ends of the room."],
  ["Wpcpey","https://commons.wikimedia.org/wiki/File:The_Peak_Galleria_202003.jpg","https://creativecommons.org/licenses/by/4.0"], ["山頂廣場","The Peak Galleria"], "山頂廣場 太平山");
 add("ap",["museum","reuse"],"https://www.geopark.gov.hk/tc/discover/attractions/ap-chau","nt",[22.551617,114.269791],"鴨洲","Ap Chau",
  "鴨洲故事館", "Ap Chau Story Room",
  "漁村學校舊址裏的照片和口述記錄，留下島上居民從船居到定居的故事。留意村民導賞及船期。", "In the former village school, photographs and oral histories trace how fishing families settled ashore. Check tours and sailings first.",
  ["鴨洲碼頭","Ap Chau pier","抵岸時回望紅色岩岸與白色村屋。","Look back at the red shoreline and village houses from the pier."],
  ["惡德神父","https://commons.wikimedia.org/wiki/File:Ap_Chau.JPG","https://creativecommons.org/licenses/by-sa/3.0/"], ["鴨洲","Ap Chau"], "地質公園 沙頭角");
 add("kat",["museum"],"https://www.geopark.gov.hk/tc/discover/attractions/kat-o","nt",[22.548119,114.291607],"吉澳","Kat O",
  "吉澳故事館", "Kat O Story Room",
  "天后宮旁的故事館收藏島民的舊物與相片，講述避風港、漁業與聚落的變化。先查開館日及船期。", "Objects and photographs beside Tin Hau Temple trace life around the sheltered fishing harbour. Check visiting days and ferries.",
  ["吉澳天后宮","Kat O Tin Hau Temple","從廟前留出空間，取屋脊和背後的山坡。","Step back from the entrance to frame the roof against the hill."],
  ["姒姓賢寧","https://commons.wikimedia.org/wiki/File:Tin_Hau_Temple%2C_Kat_O_in_May_2026.jpg","https://creativecommons.org/licenses/by/4.0"], ["吉澳天后宮","Kat O Tin Hau Temple"], "沙頭角 地質公園");
 add("kau",["museum"],"https://www.geopark.gov.hk/tc/discover/attractions/kau-sai-chau","nt",[22.342311,114.321759],"西貢","Sai Kung",
  "滘西村故事館", "Kau Sai Village Story Room",
  "船隻、捕魚工具與口述回憶連起滘西洲南端漁村的故事，出發前先查導賞與交通。", "Village memories and fishing equipment tell the story of this settlement at the southern end of Kau Sai Chau. Check tours and boat access.",
  ["滘西村海邊","Kau Sai village shore","從岸邊拍漁船與山脊的高低對比。","Contrast boats in the foreground with the island ridges."],
  ["Tksteven at zh.wikipedia","https://commons.wikimedia.org/wiki/File:Kau_Sai_Chau.JPG","https://creativecommons.org/publicdomain/zero/1.0/"], ["滘西洲","Kau Sai Chau"], "滘西洲 地質公園");
 add("lai",["museum"],"https://www.geopark.gov.hk/tc/discover/attractions/lai-chi-wo","nt",[22.526743,114.259704],"荔枝窩","Lai Chi Wo",
  "華懋荔枝窩故事館", "Chinachem Lai Chi Wo Story Room",
  "從客家村落的生活物件、耕作工具和村民回憶認識荔枝窩，沿村徑還能看到復耕的田地。", "Everyday objects and residents’ memories introduce this Hakka settlement, with farmland along the paths outside.",
  ["荔枝窩村門","Village gate","以村門框住村巷與屋頂。","Use the village gate to frame the lane and rooftops."],
  ["Chong Fat","https://commons.wikimedia.org/wiki/File:HK_LaiChiWo_MainEntranceGateway.JPG","https://creativecommons.org/licenses/by-sa/3.0"], ["荔枝窩村門","Lai Chi Wo village gate"], "沙頭角 地質公園");
 add("ying",["museum","reuse"],"https://www.geopark.gov.hk/tc/about_us/news/siu-ying-story-room-opens","nt",[22.527128,114.260756],"荔枝窩","Lai Chi Wo",
  "小瀛故事館", "Siu Ying Story Room",
  "昔日小瀛學校的擴建校舍展示慶春約七村的故事，從上課、趁墟到太平清醮，都有村民的親身回憶。", "A former school annexe brings together memories of classes, market days and festivals in the seven Hing Chun Alliance villages.",
  ["小瀛學校","Siu Ying School","從操場正面對準校名，保留兩側的門窗。","Line up the school name above the doors from the courtyard."],
  ["姒姓賢寧","https://commons.wikimedia.org/wiki/File:HK_LaiChiWo_SiuYingSchool_in_October_2025.jpg","https://creativecommons.org/licenses/by/4.0"], ["小瀛學校","Siu Ying School"], "沙頭角 地質公園");
 add("sha",["museum","reuse"],"https://www.amo.gov.hk/tc/heritage-trails/dongjiang-column-heritage-trail/law-uk/index.html","nt",[22.537466,114.211828],"沙頭角","Sha Tau Kok",
  "香港沙頭角抗戰紀念館", "Hong Kong Sha Tau Kok Anti-War Memorial Hall",
  "石涌凹的羅家大屋曾是戰時交通與情報站，展覽從羅氏家族的經歷講述抗戰歷史。標記為石涌凹一帶，請按館方指引前往。", "The Law family home served as a wartime communications post. The pin shows the Shek Chung Au area. Follow the venue’s directions to the house.",
  ["石涌凹村路","Shek Chung Au village road","在獲准位置拍大屋正面，留意對稱門窗。","Where permitted, face the house to show the symmetry of the windows."],
  ["建園春秋","https://commons.wikimedia.org/wiki/File:2025%E5%B9%B41%E6%9C%88-%E6%B2%99%E9%A0%AD%E8%A7%92%E5%85%A8%E8%B2%8C.jpg","https://creativecommons.org/licenses/by-sa/4.0"], ["沙頭角","Sha Tau Kok"], "羅家大屋 石涌凹");
}
