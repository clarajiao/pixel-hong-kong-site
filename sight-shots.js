'use strict';
// Order on the map, suggested time on site and the connection from the previous stop.
const southCoast=[
 ['arcade','上午 · 25 分鐘','Morning · 25 min',
  '從福田口岸過關，在落馬洲乘東鐵綫到金鐘。到金鐘花園轉乘 6、6X 或 260 往赤柱，在「淺水灣海灘」下車。',
  'From Futian, take East Rail from Lok Ma Chau to Admiralty. At Admiralty Garden, take 6, 6X or 260 towards Stanley. Alight at Repulse Bay Beach.'],
 ['repulse','上午 · 50 分鐘','Morning · 50 min',
  '從商場沿行人過路處到沙灘，和影灣園合共預留約 1 至 1.5 小時。',
  'Use the crossing to reach the beach. Allow about 1–1½ hours for the arcade and the sand together.'],
 ['main-street','午餐 · 75 分鐘','Lunch · 75 min',
  '回到「淺水灣海灘」乘 6、6X 或 260 往赤柱，在「赤柱村」下車，穿過市集往海旁走。',
  'Take 6, 6X or 260 towards Stanley from the beach. Get off at Stanley Village and walk through the market to the seafront.'],
 ['blake','午後 · 20 分鐘','Afternoon · 20 min',
  '沿海濱長廊往赤柱廣場，經美利樓外的海旁走到碼頭。',
  'Follow the promenade towards Stanley Plaza and pass the seaward side of Murray House to reach the pier.'],
 ['murray','午後 · 25 分鐘','Afternoon · 25 min',
  '從碼頭回到岸上，走進旁邊的石柱長廊。',
  'Walk back along the pier into the stone colonnade beside the waterfront.'],
 ['twins','天黑前 · 往返預留 1 小時以上','Daylight · allow 1 hr or more',
  '回赤柱村乘 260 往中環，在赤柱峽道「衛奕信徑」下車。沿第一段石級上行，至山腰觀景台折返。如天色已晚或天氣欠佳，留在海旁。',
  'From Stanley Village take 260 towards Central to Wilson Trail on Stanley Gap Road. Climb the steps of Section 1 only to the lookout and return the same way. Skip the climb in poor light or weather.']
];

// Simplified Repulse Bay Road – Stanley Gap Road – Stanley Village Road.
// © OpenStreetMap contributors, ODbL 1.0. Local map units, for the overview only.
const southRoad=[
 [872,7777],[936,7788],[991,7838],[1038,7851],[1071,7847],[1217,7788],[1257,7794],[1296,7832],
 [1303,7850],[1291,7918],[1325,8022],[1353,8056],[1478,8141],[1469,8164],[1422,8213],[1351,8265],
 [1307,8423],[1310,8446],[1377,8514],[1557,8617],[1602,8652],[1654,8735],[1723,8878],[1751,8901],
 [1785,8913],[1935,8921],[1977,8969],[2004,8986],[2196,9044],[2297,9039],[2341,9020],[2366,8988],
 [2377,8893],[2400,8877],[2431,8887],[2531,8985],[2586,9012],[2617,9005],[2700,8943],[2815,8950],
 [2879,8940],[2926,8917],[2944,8919],[2842,8990],[2845,9011],[2881,9028],[2912,9060],[2913,9072],
 [2896,9102],[2859,9125],[2860,9198],[2840,9259],[2836,9308],[2771,9385],[2750,9392],[2752,9407]
];

// Standing positions and framing suggestions. Only outdoor positions with a
// distinct map reference get a locator. Indoor angles share the venue pin.
const sightShots={
 arcade:[
  ['旋轉樓梯上層','Upper landing','從平台往下俯拍，讓扶手的弧線繞着畫面，等同行的人走到轉彎處。','Look down from the landing and let the banister curl around a friend as they turn the corner.'],
  ['中庭長椅','Courtyard bench','站在長椅斜後方，從拱窗一側拍背影，讓噴水池留在遠處。','From behind the bench on the arched-window side, frame a seated figure against the fountain.']
 ],
 repulse:[
  ['沙灘北端','North end of the beach','從樹蔭邊往南拍，讓棕櫚葉垂在畫面上方，沙灘從左下角彎進海裏。','Face south from the shade. Let the palm fronds hang over the curve of the sand.',[22.23783,114.1955]],
  ['泳灘大樓前','In front of the beach building','沿乾沙走到泳灘大樓前，回望北面的山坡。用長焦把岸邊散步的人和山上樓群疊在一起。','Stay on the dry sand and look north. Zoom in to stack the hillside buildings behind walkers on the beach.',[22.23705,114.19642]]
 ],
 'main-street':[
  ['黃屋對面的海濱長廊','Promenade opposite the yellow house','從海旁斜拍 86–88 號的轉角，白色窗框和側牆塗鴉可以同時入鏡。','Aim diagonally at the corner of Nos. 86–88 for the white window frames and the mural on the side wall.',[22.218344,114.211759]],
  ['往赤柱廣場的海旁','Waterfront towards Stanley Plaza','走到長廊西端再回望，把小船放在畫面下方，讓彩色餐吧沿岸排開。','Look back from the west end of the promenade. Leave space below the colourful façades for the boats.',[22.21859,114.21042]]
 ],
 blake:[
  ['鐵拱正中','Under the iron arches','在通道暢通時對準中線，稍微仰拍，讓兩排柱子消失在海平線上。','When the way is clear, centre the walkway and tip the camera up so the arches recede to the horizon.'],
  ['岸邊長椅','Shore-side benches','從長椅一側望向碼頭，讓拱頂從畫面左邊伸進海裏，拍下看海的側影。','Look along the pier from beside the benches. Frame a seated silhouette beneath the sweep of the roof.',[22.21786,114.2101]]
 ],
 murray:[
  ['海側石柱廊','Seaward colonnade','站在長廊一端，手機保持垂直。等同行的人走到第二道柱間，讓海面從背後透出。','Keep the phone upright at one end of the colonnade. Frame a friend in the second gap with the sea behind.'],
  ['卜公碼頭回望','Looking back from Blake Pier','沿碼頭走出一段再回頭，橫拍美利樓的三層立面，畫面底部留一道水面。','Turn back towards the building from the pier. Shoot across all three storeys with a strip of water below.',[22.217394,114.210157]]
 ],
 twins:[
  ['觀景台內側','Inside the lookout','面向南方，讓赤柱半島落在畫面中央，左右各留一片海，橫拍海灣輪廓。','Face south. Centre the peninsula with water on both sides and shoot wide to trace the bays.'],
  ['同一平台望向赤柱灣','Stanley Bay from the same deck','留在欄內，鏡頭稍向右移。放大碼頭和美利樓，找回剛才走過的海岸線。','Stay inside the railing and pan slightly right. Zoom in on the pier and Murray House to retrace the shoreline.']
 ],
 hku:[['本部大樓拱廊','Main Building arcade','在開放的拱廊盡頭對準白柱，讓紅磚拱門一層層框住穿廊的同伴。','From the end of an open arcade, line up the white columns so the brick arches frame a walking companion.']],
 peak:[['盧吉道臨海一側','Harbour side of Lugard Road','在開揚的路段靠內側停下，讓前景樹枝框住維港，等藍調時刻的樓燈。','Stop on the inside of a wide, open stretch. Use the branches to frame the harbour as the lights come on.']],
 ifc:[['中環碼頭外的天橋','Walkway by Central Piers','沿天橋朝陸地方向拍，用欄杆引向二期塔頂，畫面上方多留一點天空。','Face inland. Use the rails to lead up to the crown of Two IFC and leave some sky above it.']],
 cuhk:[['合一亭池邊','Poolside at the Pavilion of Harmony','在池邊步道蹲低，把遠山和水面的交界放在正中，等水面平靜再拍倒影。','Lower the camera from the poolside path. Split the frame evenly between the hills and their reflection.']],
 john:[['花園道入口','Garden Road entrance','隔着樹枝向鐘樓仰拍，用樹葉圍住淺黃色尖拱，避開進出崇拜的人。','Frame the pale arches and tower through the leaves, keeping worshippers out of the shot.']],
 sunset:[['B1 出口行人路','Pavement outside exit B1','站在行人路內側順着街道拍，把日光放在車頂後，等車身邊緣亮起。','Shoot along the street from well back on the pavement. Wait for sunlight to outline a passing vehicle.']],
 h2:[['上層靠窗座位','Upper-deck window seat','坐好後向行車方向斜拍，留一截車欄在近處，等街燈逐盞掠過。','Stay seated and aim diagonally forwards. Keep a strip of railing in the frame as the lights glide past.']],
 stars:[['李小龍銅像側面','Beside the Bruce Lee statue','移到銅像側邊，稍微蹲低，讓伸出的手臂落在天空，避開對岸樓頂。','Move to the side and lower the lens until the outstretched arm clears the skyline.']],
 'tai-kwun':[['檢閱廣場邊緣','Edge of the Parade Ground','貼着廣場一角斜拍，地磚引向紅磚牆，等同伴走進拱門的光影裏。','Shoot diagonally across the paving towards the brick walls as a friend steps into the light under an arch.']],
 mplus:[['博物館前的海濱步道','Waterfront below M+','往海邊退到能看全屏幕的位置，平拍立面，讓路人剪影交代屏幕的大小。','From the waterfront, level the camera with the entire screen in view. A silhouette gives it scale.']],
 buddha:[['長階下方廣場','Plaza at the foot of the stairs','從廣場正對石階的地方仰拍，讓兩側欄杆在大佛下方收攏。','Look up from the plaza and let both handrails converge beneath the Buddha.']],
 disney:[['美國小鎮大街入口','Entrance to Main Street, U.S.A.','從街邊把兩排店舖當成畫框，稍微拉近遠處的城堡，留下街上的氣球。','Use the shopfronts on both sides to frame the castle. Zoom in a little and keep the balloons in view.']],
 peaktram:[['上行車廂窗邊','Uphill tram window','坐穩後把相機與窗框對齊，待纜車爬坡，拍下看似傾斜的大樓。','Hold the camera level with the window frame as you climb to catch the city towers appearing to lean.']],
 wheel:[['中環九號碼頭一帶','Around Central Pier 9','沿海旁斜望摩天輪，讓紅車廂和海面的小輪分別落在畫面兩端。','Look diagonally along the shore, balancing a red gondola at one end with a ferry at the other.']],
 star:[['鐘樓旁海濱欄杆','Waterfront rail by the Clock Tower','從岸上望向泊位，等小輪駛出碼頭，讓白色尾浪把畫面一分為二。','Look towards the berth and wait for a departing ferry to draw a white diagonal wake.']],
 clock:[['水池遠端','Far end of the pool','從離鐘樓最遠的池邊放低鏡頭，直拍鐘面和水中倒影。','From the far side of the water, lower the lens and frame the clock and its reflection vertically.']],
 bank:[['花園道行人路','Garden Road pavement','從樓下街角往上看，將幕牆其中一條斜線對準相片的角落。','From the pavement, tilt up and run one diagonal of the glass façade into a corner of the frame.']],
 manmo:[['荷李活道廟門外','Temple entrance on Hollywood Road','從門外斜拍紅門與屋簷，讓門口石獅留在近處，避開上香的善信。','From outside, angle the red doors and eaves behind a stone lion. Avoid photographing worshippers.']],
 pmq:[['中庭對面的外廊','Gallery overlooking the courtyard','在開放的走廊正對另一幢樓，把每一格門窗拍成整齊的方格。','Face the opposite block from an open gallery and line up the doors and windows in a grid.']],
 escalator:[['荷李活道交界','Hollywood Road crossing','離開扶梯後從旁邊的行人路回拍，把扶梯頂篷和舊樓招牌排成對角線。','Step off the escalator. From the pavement, line up the canopy diagonally against the old signs.']],
 pottinger:[['石階下端','Foot of the steps','靠石階旁邊往上拍，讓最近一塊石的紋理佔滿下方，再帶出兩邊攤檔。','From one side at the bottom, fill the foreground with stone texture and let the stalls lead uphill.']],
 park:[['人工湖步道','Lakeside path','從樹蔭下隔湖拍高樓，把樹葉放進上緣，留下水中的城市倒影。','Look across the pond from the shade. Frame the reflected towers with a fringe of leaves.']],
 blue:[['石水渠街對面','Opposite on Stone Nullah Lane','在對面行人路直拍藍牆和露台，取一小片相鄰的牆色，避開住戶和窗內。','Shoot vertically from the opposite pavement. Include a sliver of the next façade and respect residents’ privacy.']],
 golden:[['廣場外圈','Outer edge of the square','沿外圈移動，直到花瓣與背後樓群錯開，略微仰拍金色花瓣。','Walk around the outer edge until the petals clear the buildings, then tilt up slightly.']],
 monster:[['英皇道公共行人路','Public pavement on King’s Road','遵守現場告示。從街上遠拍外牆色塊，留一角天空，不進私人天井。','Observe posted rules. From the street, frame the blocks of colour against the sky without entering private courtyards.']],
 kennedy:[['新海旁欄杆','New Praya railing','向西沿欄杆取景，等船影駛進水面的金色光帶。','Face west along the railing and wait for a boat to cross the gold streak on the water.']],
 ocean:[['纜車車廂內','Inside a cable car','從座位向側前方拍，讓前一架纜車掛在山坡和海面之間。','From your seat, angle forwards so another cabin hangs between the slope and the sea.']],
 stanley:[['市集近海出口','Seaward market exit','從遮篷下往海邊看，用兩旁攤檔框出巷尾的一小塊藍。','Stand under the awnings and frame the sliver of blue at the end of the lane between the stalls.']],
 sheko:[['沙灘面向村落的一側','Beach facing the village','背向海面拍村屋和山脊，在前景留幾行腳印，帶出沙灘的寬度。','Turn inland towards the village and ridge. Leave a trail of footprints in front to show the width of the beach.']],
 palace:[['面海的觀景平台','Harbour-facing terrace','從平台內側向海拍，讓建築邊緣框住一艘過港的船。','Look out from inside the terrace and frame a passing boat within the edges of the building.']],
 west:[['大草坪近海一端','Waterfront end of the lawn','從草地邊緣向港島橫拍，讓野餐的人和對岸高樓各佔一層。','Shoot across the lawn towards Hong Kong Island in landscape, with picnickers below the skyline.']],
 icc:[['西九海濱長廊','West Kowloon promenade','從海旁轉身朝九龍站方向直拍，讓遠處塔頂和近處草坪同時入鏡。','Turn inland towards Kowloon Station and frame the tower above the lawn in portrait.']],
 space:[['梳士巴利道館外','Outside on Salisbury Road','在行人路上平拍白色穹頂，讓一位同伴站在弧線旁作比例。','Frame the dome from the pavement with a friend near the curve for scale.']],
 hkmoa:[['臨海落地窗旁','Beside a harbour-facing window','在容許拍攝的位置退後幾步，用窗框將維港分成幾幅小畫。','Where photography is allowed, step back and use the window frames to split the harbour into panels.']],
 k11:[['中庭底層','Base of the atrium','從中庭一側向上拍，讓弧形欄杆繞着天花的亮處旋轉。','Tilt up from one side of the atrium and let the balcony curves spiral around the ceiling lights.']],
 temple:[['夜市入口','Night market entrance','入夜從路旁向街內拍，讓兩列攤燈延伸到街尾，壓低曝光保留燈色。','Look along the stalls after dark. Lower exposure slightly to keep the colours of the lamps.']],
 ladies:[['通菜街攤檔之間','Between Tung Choi Street stalls','靠邊停下向上仰拍，用兩片遮篷夾住招牌和天空。','Pause to one side and angle upwards. Frame the signs and sky between two awnings.']],
 mongkok:[['市政大廈旁天橋','Bridge by the municipal building','從欄杆內側俯拍，把中間的通道放正，等一把鮮色雨傘走進畫面。','Look down from behind the rail. Centre the aisle between the stalls and wait for a bright umbrella.']],
 wts:[['牌坊外側','Outside the ceremonial arch','避開上香隊伍，從牌坊一角仰拍，讓屋脊上的裝飾落在天空前。','Stand clear of worshippers. From the side of the gateway, frame the roof ornaments against the sky.']],
 nanlian:[['圓滿閣對岸','Across from the golden pavilion','沿池邊移到紅橋與金閣錯開的位置，降低鏡頭，留出完整倒影。','Follow the pond until the red bridge clears the pavilion. Lower the lens to include the reflection.']],
 chilin:[['蓮池前院','Lotus pond courtyard','在准許攝影的院落隔池平拍木殿，讓蓮葉落在前景。','Where permitted, look across the pond towards the timber hall with lotus leaves in front.']],
 garden:[['衙府外的園徑','Garden path near the yamen','沿園徑找一道門洞，站遠一些，讓門洞框住衙府的瓦頂。','Look through a gateway from the garden path. Step back until it frames the tiled roof of the yamen.']],
 'kai-tak':[['主場館外步道','Stadium walkway','沿場館外圍斜拍，讓反光的外牆由亮轉暗，留一位行人作比例。','Look along the curve of the façade as it changes from light to dark. A passer-by gives it scale.']],
 hkbu:[['逸夫校園長廊','Li Promenade, Shaw Campus','在開放時段從商學大樓三樓的長廊一端拍攝，讓玻璃天篷和兩側的植物把視線帶向遠處。','When open to visitors, look along the third-floor promenade at the business building. Use the canopy and plants as leading lines.']],
 polyu:[['創新樓前步道','Path outside Innovation Tower','在開放的步道取一角紅磚作前景，把白色弧線斜放在後方。','From an accessible path, place red brick in one corner and the white curves diagonally behind.']],
 hkust:[['校園向海的平台','Seaward campus terrace','在訪客可到的觀景位置向牛尾海拍，讓山坡帶出水面上的小島。','From a terrace open to visitors, follow the slope down to the islands in Port Shelter.']],
 heritage:[['城門河旁步道','Shing Mun River path','從河畔步道回望博物館，用河邊樹梢框住連綿的屋頂。','Turn from the riverside path towards the museum and frame its roofline between the trees.']],
 chekung:[['廟前廣場一側','Side of the temple forecourt','在廣場側邊把風車放在前景，斜拍背後的屋簷，避開參拜人潮。','From one side, set a pinwheel against the eaves and keep clear of people at prayer.']],
 tenthousand:[['登山石階轉彎處','Bend in the stairway','在較寬的平台回望，用兩排金色羅漢像帶出山路的曲線。','Look back from a wide landing and let the two rows of golden figures trace the curve of the path.']],
 railway:[['舊站月台','Old station platform','站在月台安全範圍內沿車廂側面拍，讓整排窗框指向舊站房。','From the safe area of the platform, follow the line of carriage windows towards the old station.']],
 wetland:[['觀鳥屋窗口','Bird hide window','從窗內用長焦等候水鳥落在泥灘，保留周圍水紋，關掉閃光燈。','Use a long lens from the hide. Wait for a bird to land, leave room for ripples and switch off the flash.']],
 saikung:[['公眾碼頭岸邊','Shore beside the public pier','從岸上朝漁船俯拍，讓彩色船篷和水中倒影交錯。','Look down from the shore towards the boats, alternating colourful canopies with their reflections.']],
 eastdam:[['東壩觀景位置','East Dam viewpoint','從有護欄的觀景位置用長焦拍岩柱，讓斜紋的石壁填滿畫面。','From behind the railing, zoom in until the angled rock columns fill the frame.']],
 ngong:[['昂坪站前廣場','Plaza outside Ngong Ping Station','從廣場望向纜線，等一架車廂剛好離開站房，背後只剩山脊。','Point towards the cable and wait for a cabin to clear the station against the ridge.']],
 polin:[['殿前石階下','Foot of the forecourt steps','在准許拍照的殿外，從石刻一側仰拍彩繪屋簷，保留兩層屋頂。','Where permitted outdoors, look past a stone carving and fit two layers of painted eaves into the shot.']],
 taio:[['涌上行人橋','Footbridge over the creek','從橋上沿水道平拍，等小艇駛過，讓水紋打散棚屋倒影。','Look along the creek from the bridge and let a passing boat break up the reflected stilt houses.']],
 cheungchau:[['碼頭旁單車泊位','Cycle parking by the pier','靠海旁步道取低角度，透過一排車輪看漁船和岸邊樓房。','Lower the camera beside the promenade and look past the row of wheels towards the boats and houses.']],
 lamma:[['榕樹灣碼頭岸端','Shore end of Yung Shue Wan Pier','從岸端斜拍長長的棧橋，等小輪靠近，把兩側山坡一起放進橫幅。','Aim along the pier from the shore and catch an arriving ferry between the hills in a wide frame.']],
 peng:[['永安街橫巷','Side lane off Wing On Street','站在巷口往街裏看，用兩側舊門框帶出騎單車經過的身影。','Look into a lane from the corner and frame a passing cyclist between the old doorways.']],
 'sam-tung-uk':[['圍村中軸入口','Main entrance on the central axis','站在中軸線向祠堂拍，讓前後幾重門框互相套疊。','Align the doorways along the central axis towards the ancestral hall, framing one inside the next.']]
};
