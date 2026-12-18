'use strict';
// WGS84 to local map units, matching source/transport.py.
const guideCoordinates={
 project:({lat,lng})=>[(lng-114.187396)/.00000925,(22.330554-lat)/.00001183333333333],
 coords:(x,y)=>({lat:+(22.330554-y*.00001183333333333).toFixed(6),lng:+(114.187396+x*.00000925).toFixed(6)})
};
// Traditional to simplified pairs used in this guide, including common Hong Kong spellings.
const guideVariants=new Map('儷俪 協协 將将 憲宪 戲戏 書书 樣样 窩窝 窰窑 紹绍 聞闻 舘馆 蠟蜡 見见 訊讯 許许 質质 載载 郵邮 鳧凫 縫缝 遷迁 鍾钟 術术 攝摄 歷历 織织 講讲 藥药 醫医 濟济 戰战 擊击 鄧邓 劉刘 駒驹 賽赛 視视 紡纺 孫孙 聯联 聲声 絲丝 遺遗 紗纱 滅灭 錄录 鄭郑 塚冢 薈荟 驗验 閱阅 綠绿 蹟迹 夢梦 夥伙 懲惩 養养 導导 島岛 態态 數数 產产 獻献 針针 參参 鎮镇 鄉乡 農农 裏里 僑侨 饒饶 頤颐 應应 證证 貨货 計计 瑪玛 職职 務务 鉛铅 蓋盖 乾干 亞亚 來来 個个 倫伦 備备 價价 儲储 內内 兩两 凍冻 別别 則则 剛刚 劇剧 勁劲 動动 匯汇 區区 卻却 員员 單单 國国 圍围 園园 圖图 堅坚 報报 場场 墊垫 壽寿 學学 實实 寧宁 寫写 寶宝 專专 尋寻 對对 層层 師师 帶带 幫帮 幾几 庫库 廈厦 廚厨 廟庙 廠厂 廣广 廳厅 張张 強强 彈弹 彌弥 後后 從从 愛爱 慶庆 懷怀 拋抛 換换 撈捞 撻挞 擇择 擔担 攤摊 於于 昇升 時时 會会 東东 條条 業业 極极 槤莲 梿莲 樂乐 樓楼 標标 樸朴 檔档 檸柠 歡欢 氣气 沒没 涼凉 湯汤 準准 滷卤 滲渗 滿满 漢汉 漸渐 漿浆 潤润 濃浓 瀏浏 瀨濑 灑洒 灣湾 烏乌 無无 煙烟 熱热 燉炖 燒烧 營营 現现 環环 畢毕 當当 疊叠 發发 盤盘 硤硖 禮礼 種种 簡简 籠笼 粵粤 約约 紅红 細细 組组 結结 給给 經经 網网 線线 編编 緯纬 總总 繡绣 義义 聰聪 腸肠 膠胶 膩腻 膽胆 臘腊 與与 興兴 舊旧 舖铺 鋪铺 荳豆 莊庄 華华 萬万 蓮莲 蔔卜 蔥葱 蔭荫 薦荐 蘇苏 蘭兰 蘿萝 處处 號号 蜆蚬 蝦虾 蟶蛏 裝装 裡里 襯衬 覺觉 覽览 訂订 記记 訪访 設设 註注 評评 試试 詩诗 話话 語语 說说 調调 誠诚 請请 謝谢 議议 譽誉 變变 讓让 讚赞 豐丰 豬猪 貓猫 貴贵 資资 賢贤 賣卖 賦赋 賬账 贊赞 車车 軒轩 軟软 較较 輔辅 輕轻 輪轮 輯辑 輸输 這这 連连 進进 運运 過过 達达 適适 選选 還还 邊边 醬酱 銅铜 銷销 錢钱 錯错 鍋锅 鐵铁 鑊镬 鑼锣 長长 門门 閉闭 開开 間间 關关 陳陈 隊队 際际 隨随 雙双 雜杂 雞鸡 雲云 電电 靈灵 韌韧 韓韩 順顺 預预 頓顿 頭头 題题 類类 風风 飯饭 飲饮 飽饱 餃饺 餅饼 餡馅 館馆 馬马 駱骆 驚惊 鬧闹 魚鱼 鮮鲜 鯪鲮 鳳凤 鴉鸦 鴛鸳 鴦鸯 鴨鸭 鴻鸿 鴿鸽 鹹咸 鹽盐 麵面 麼么 黃黄 點点 龍龙 龜龟 藝艺 軍军 聖圣 臺台 馳驰 團团 飛飞 軌轨 棟栋 誼谊 遊游 觀观 葉叶 頂顶 帳帐 誌志 蕩荡 澤泽 鐘钟 樹树 濱滨 隱隐 駐驻 嶼屿 崙仑 鑽钻 閣阁 碼码 領领 築筑 眾众 統统 欖榄 纜缆 霧雾 補补 獅狮 麗丽 燈灯 紀纪 機机 臨临 灘滩 緊紧 賞赏 盡尽 藍蓝 縣县 靜静 燦灿 偉伟 濕湿 習习 維维 銀银 壇坛 啟启 淨净 體体 漁渔 獸兽 創创 淺浅 宮宫 貿贸 龕龛 崗岗 衛卫 衞卫 徑径 轉转 階阶 欄栏 鏡镜 牆墙 畫画 繞绕 鋼钢 橋桥 繪绘 塗涂 髮发 財财 鵝鹅 曬晒 寬宽 製制 鵪鹌 鶉鹑 禪禅 彿佛 齋斋 齊齐 嗇啬 羅罗 靂雳 毘毗 據据 暫暂 護护 諸诸 薩萨 黨党 鳴鸣 復复 廬庐 爐炉 響响 鑪炉 祐佑 驛驿 盧卢 齡龄 嶺岭 瀝沥 鬚须 蘆芦 礦矿 竈灶 聽听 穩稳 賓宾 榮荣 壓压 療疗 爺爷 媽妈 韋韦 殼壳'.split(' ').map(pair=>[pair[0],pair[1]]));
const guideSearchKey=s=>norm(s.normalize('NFD')).replace(/[\u0300-\u036f]/g,'').replace(/[\u3400-\u9fff]/g,x=>guideVariants.get(x)||x);

// The bottom bar and a side panel can occupy different edges at the same time.
function mapBarInset(){
 const bar=el('mapBar');
 return bar.offsetHeight?Math.max(0,h-bar.offsetTop):0;
}
function guideFitButton(id,i,t){
 const title=t('在地圖上顯示全部結果','Fit all results on map');
 return `<button data-do="guideFit" title="${title}" aria-label="${title}"><small id="${id}" aria-live="polite"></small>${i('fit',15)}</button>`;
}
// On small screens a list can cover every local pin. Expose the closest one
// by the edge of the sheet and keep a leader anchored at the real coordinate.
function revealCoveredPin(groups,tray){
 const visible=groups.filter(p=>p.x>=0&&p.x<=w&&p.y>=0&&p.y<=h);
 if(!visible.length)return;
 const box=tray.getBoundingClientRect();
 if(!visible.every(p=>p.x>box.left-20&&p.x<box.right+20&&p.y>box.top&&p.y<box.bottom+40))return;
 const g=visible.sort((a,b)=>Math.hypot(a.x-w/2,a.y-h/2)-Math.hypot(b.x-w/2,b.y-h/2))[0];
 const left=box.left>60;
 if(left)g.x=box.left-32;
 else g.y=box.top-13;
}
function drawGuideLeaders(layer,groups){
 for(const g of groups){
  const dx=g.baseX-g.x,dy=g.baseY-g.y;
  if(!dx&&!dy)continue;
  const leader=document.createElement('span');
  leader.className='sightLeader';
  leader.style.cssText=`left:${g.x}px;top:${g.y}px;width:${Math.hypot(dx,dy)}px;transform:rotate(${Math.atan2(dy,dx)}rad)`;
  layer.append(leader);
 }
}
// Layers share the map camera. Only an explicit focus or fit reserves tray space.
function guideCamera({frame,narrow,active,tray,project,wideFit=false}){
 let minZoom=1,framed=false,returnView=null;
 function remember(){
  const restore=rememberMapView(),wasFramed=framed,min=minZoom;
  returnView=()=>{framed=wasFramed;minZoom=min;restore()};
 }
 function back(){
  returnView?.();returnView=null;
 }
 function reset(){
  framed=false;minZoom=1;returnView=null;
 }
 function nearby(list){
  const distance=s=>{
   const p=project(s);
   return p?Math.hypot(p[0]+X0-cx,p[1]+Y0-cy):Infinity;
  };
  return list.sort((a,b)=>distance(a)-distance(b));
 }
 // The viewer clamps the camera to the map sheet. Reserve the area under
 // the tray so southern pins stay above the list on tall phones.
 function padding(){
  if(!framed||!active()||tray.hidden)return [0,0];
  const side=!narrow()||(h<=605&&w>h);
  const right=side?Math.max(0,w-tray.offsetLeft):0;
  const bottom=side?mapBarInset():Math.max(0,h-tray.offsetTop);
  return [right,bottom,wideFit?86:0,minZoom];
 }
 function centre(x,y,z){
  framed=true;
  const [right,bottom,inset]=padding();
  const top=inset||(bottom?88:48);
  frame(x+right/(2*z),y+(bottom-top)/(2*z),z);
 }
 function focus(s){
  const point=s&&project(s);
  if(point)centre(...point,Math.max(1.2,unit*zoom));
 }
 function fit(list,maxScale=1.6,minScale=wideFit?0:unit,headroom=0){
  const pts=list.map(project).filter(Boolean);if(!pts.length){mark();return}
  framed=true;
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
  const dx=Math.max(...xs)-x,dy=Math.max(...ys)-y;
  const [right,bottom]=padding();
  const width=Math.max(60,w-right-76);
  const height=Math.max(50,h-bottom-(bottom?148:190)-headroom);
  const scale=clamp(Math.min(width/(dx||1),height/(dy||1)),minScale,maxScale);
  if(wideFit)minZoom=Math.min(1,scale/unit);
  centre(x+dx/2,y+dy/2-headroom/(2*scale),scale);
 }
 return {fit,focus,padding,remember,back,reset,nearby};
}
