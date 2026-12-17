'use strict';
// Map captures and illustrations share the same 3:2 window in every frame.
function composeCard(paper,image,{style,stamp,place,message,tone,zoom,logo,credit,dish,dishNo}){
 paper.width=1800;paper.height=1200;
 const c=paper.getContext('2d');
 const paperTone='#fff8e8',red='#bf3928',ink='#132f3c',green='#065751',yellow='#ffe369';
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const text=(s,x,y,font,color,max,align='left')=>{
  c.font=font;c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y,max);
 };
 function map(x,y,w,h){
   c.save();
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   if('filter' in c)c.filter=tone;
   c.drawImage(image,x,y,w,h);c.restore();
 }
 function circle(x,y,r,color,width=0){
   c.beginPath();c.arc(x,y,r,0,Math.PI*2);
   if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
   else{c.fillStyle=color;c.fill()}
 }
 function border(x,y,w,h,stroke,width=3){
  c.strokeStyle=stroke;c.lineWidth=width;c.strokeRect(x,y,w,h);
 }
 function logoAt(x,y,s){
   if(!logo.naturalWidth)return;
   c.save();c.imageSmoothingEnabled=false;c.drawImage(logo,x,y,s,s);c.restore()
 }
 function source(x,y,col){
   if(dish){
     text('香 港 味 道    /    TASTES OF HONG KONG',x,y,'bold 22px Menlo,monospace',col,775);
     return;
   }
   if(credit.naturalWidth)c.drawImage(credit,x,y-19,20,20);
   text('Map from Lands Department · © Lands Department, HKSAR / CSDI   ·   © OpenStreetMap contributors',x+27,y,'17px Arial',col,865);
 }
 function cancel(x,y){
   c.save();c.translate(x,y);c.rotate(-.23);
   circle(0,0,76,red,4);circle(0,0,68,red,2);circle(0,0,44,red,2);
   for(let m=0;m<2;m++){
     const s='★ HONG KONG ★';
     for(let j=0;j<s.length;j++){
       c.save();c.rotate((j-6)*.222+m*Math.PI);text(s[j],0,-51,'bold 17px Courier',red,15,'center');c.restore();
     }
   }
   text('香港',0,10,'bold 28px "Songti TC",serif',red,75,'center');
   c.strokeStyle=red;c.lineWidth=3;
   for(let k=0;k<4;k++){
     c.beginPath();for(let j=-240;j<-62;j++)c.lineTo(j,k*16-25+5*Math.sin(j*.08));c.stroke();
   }
   c.restore();
 }
 function stripe(y){
  c.save();c.beginPath();c.rect(0,y,1800,21);c.clip();
  for(let j=-1;j<40;j++){
   c.save();c.translate(j*56,y);c.rotate(.58);rect(0,-35,31,90,j%2?red:'#207092');c.restore()
  }
  c.restore();
 }
 c.fillStyle=paperTone;c.fillRect(0,0,1800,1200);
 const title=place.trim()||'Hong Kong',note=message.trim();
 if(dish){
   const caption=dish.title.filter(s=>s!==title).join('  ·  ');
   zoom=String(dishNo).padStart(2,'0')+'  /  '+caption.toUpperCase();
 }
 if(style===0){
   stripe(0);stripe(1179);
   map(54,60,1434,956);
   c.save();c.translate(1556,59);c.rotate(Math.PI/2);
   text('HONG KONG',0,0,'bold 157px Georgia',green,960);
   text('香  港     /     PIXEL HONG KONG      ·      BY AIR MAIL',4,-164,'bold 23px Menlo',red,948);
   c.restore();
   if(stamp){
     const [sx,sy]=stamp.offset;
     c.save();c.translate(1352,861);c.rotate(.073);
     c.imageSmoothingQuality='high';
     c.shadowColor='#0f242d66';c.shadowOffsetY=6;c.shadowBlur=9;
     c.drawImage(stamp.sheet,sx,sy,464,558,-102,-123,204,246);
     c.restore();
   }
   cancel(1524,1001);
   text(title,54,1090,'bold 48px "Songti TC",Georgia,serif',ink,466);
   text(note||'Greetings from Hong Kong',556,1090,'italic 41px Georgia',red,801);
   text(zoom,1738,1142,'24px Menlo',green,550,'right');
   source(55,1140,ink);
 }else if(style===1){
   // A projecting pawn-shop sign, theatre bulbs and enamel letter tubes.
   const dark='#190f24',plum='#40192f',jade='#064344',mint='#59ffdd',pink='#ff364f',amber='#ffb733';
   rect(0,0,1800,1200,dark);
   const glow=c.createRadialGradient(208,590,70,199,582,978);
   glow.addColorStop(0,'#742040');glow.addColorStop(1,'#211328');
   rect(0,0,1800,1200,glow);
   for(let j=0;j<1200;j+=11)rect(0,j,1800,2,'#130d2259');
   const tube=(path,color,w=9,core='#fff2ce')=>{
     c.save();c.lineCap=c.lineJoin='round';
     c.shadowBlur=23;c.shadowColor=color;c.strokeStyle=color;c.lineWidth=w;c.stroke(path);
     c.shadowBlur=6;c.strokeStyle=core;c.lineWidth=w*.32;c.stroke(path);c.restore();
   };
   const neonText=(s,x,y,font,color,max,align='center',w=9)=>{
     c.save();c.font=font;c.textAlign=align;c.lineJoin='round';
     c.shadowBlur=24;c.shadowColor=color;c.lineWidth=w;c.strokeStyle=color;c.strokeText(s,x,y,max);
     c.shadowBlur=7;c.lineWidth=w*.32;c.strokeStyle='#fff5cd';c.strokeText(s,x,y,max);c.restore()
   };
   const rr=(x,y,w,h,r=10)=>{const b=new Path2D();b.roundRect(x,y,w,h,r);return b};
   function bulbs(x,y,count,spacing,vert=false){
    c.save();c.shadowColor='#ff932c';c.shadowBlur=10;
    for(let j=0;j<count;j++)circle(x+(vert?0:j*spacing),y+(vert?j*spacing:0),5.8,'#ffe993');
    c.restore()
   }
   rect(426,47,1326,899,jade);
   map(446,68,1284,856);
   tube(rr(427,49,1322,894),mint,8);
   tube(rr(406,27,1364,939,16),pink,6);
   // Stepped sign and crown, inspired by the silhouette of a Hong Kong pawn sign.
   const plaque=new Path2D('M42 766 V232 Q109 234 110 172 Q167 185 208 84 Q247 185 305 172 Q309 234 374 232 V766 Q374 835 208 914 Q42 835 42 766Z');
   c.fillStyle=jade;c.fill(plaque);tube(plaque,amber,11);
   const inset=new Path2D('M66 750 V256 Q117 249 127 201 Q178 197 208 146 Q238 197 289 201 Q299 249 350 256 V750 Q350 813 208 884 Q66 813 66 750Z');
   c.fillStyle=plum;c.fill(inset);tube(inset,pink,9);
   bulbs(84,280,19,26,true);bulbs(332,280,19,26,true);
   const font='900 219px "Kaiti TC","Songti TC","Noto Serif CJK TC",serif';
   neonText('香',208,472,font,pink,211,'center',10);
   neonText('港',208,704,font,pink,216,'center',10);
   tube(new Path2D('M124 515h60m46 0h62M156 771h104'),mint,7);
   for(const [x,y,r] of [[208,47,22],[104,93,10],[311,93,10],[208,514,11],[208,217,12]]){
    const sun=new Path2D();for(let n=0;n<=8;n++){const a=n*Math.PI/4,len=n%2?r*.34:r;sun.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len)}
    sun.closePath();tube(sun,amber,6)
   }
   rect(38,946,338,188,jade);tube(rr(41,949,332,179,12),mint);
   neonText('HONG',209,1029,'900 77px Helvetica,Arial',amber,300,'center',5);
   neonText('KONG',209,1105,'900 77px Helvetica,Arial',amber,300,'center',5);
   bulbs(457,991,43,30);
   c.save();c.shadowBlur=15;c.shadowColor='#00cfea';
   text(title,432,1088,'900 66px "Songti TC",Georgia,serif','#9affeb',550);c.restore();
   c.save();c.shadowBlur=14;c.shadowColor='#ff3847';
   text(note||'今晚，香港見。',1748,1087,'bold 47px "Songti TC",Georgia,serif','#ffdeb2',714,'right');
   c.restore();
   source(433,1153,'#ead8cb');
   text(zoom,1748,1151,'23px Menlo','#ffe193',407,'right');
 }else if(style===2){
   rect(0,0,1800,1200,'#093752');
   rect(18,18,1764,1164,yellow);
   map(45,47,1455,970);
   border(45,47,1455,970,'#093752',9);
   for(let k=0;k<19;k++)rect(1534,44+k*53,8,24,'#093752');
   logoAt(1572,56,162);
   c.save();c.translate(1590,257);c.rotate(Math.PI/2);text('HONG KONG',0,0,'182px Jersey',ink,745);c.restore();
   text('PIXEL',39,1122,'123px Jersey',ink,346);
   text(title,374,1105,'bold 52px "PingFang HK",sans-serif',ink,491);
   text(note||'A LITTLE PIECE OF HONG KONG',1744,1105,'54px Jersey,"PingFang HK",sans-serif',ink,796,'right');
   source(47,1161,ink);
   text(zoom,1746,1160,'bold 23px Menlo',ink,650,'right');
 }else{
   rect(0,0,1800,1200,'#10191e');
   map(158,85,1482,988);
   border(158,85,1482,988,'#efe9dc55',2);
   for(const x of [57,1684])for(let j=0;j<16;j++){
    c.beginPath();c.roundRect(x,67+j*69,57,31,7);c.fillStyle='#fae1af';c.fill();
   }
   text('HONG KONG     /     香港',158,58,'bold 28px Menlo',yellow,630);
   text('P I X E L    H O N G   K O N G      35 MM   ▸',1640,58,'25px Menlo','#eddcb5',800,'right');
   const grad=c.createLinearGradient(0,760,0,1074);
   grad.addColorStop(0,'#10141600');grad.addColorStop(1,'#071423d9');rect(158,760,1482,314,grad);
   c.shadowColor='black';c.shadowBlur=7;c.shadowOffsetY=2;
   text(note||'我們在這裡見。',900,964,'bold 50px "Songti TC",Georgia,serif','#ffdf81',1350,'center');
   text(title,900,1021,'italic 36px Georgia',paperTone,1200,'center');
   c.shadowBlur=0;c.shadowOffsetY=0;
   text(zoom,1644,1140,'25px Menlo','#eddcb5',490,'right');source(157,1137,'#eddcb5');
 }
}


// Bake the scene once on shutter release. Neither a live clock tick nor a
// change of frame should alter the captured light, weather or map centre.
function exposeView(raw,sky){
 const img=document.createElement('canvas');
 img.width=raw.width;img.height=raw.height;
 const c=img.getContext('2d');
 c.save();
 if('filter' in c)c.filter=sky.tone;
 c.drawImage(raw,0,0);
 c.restore();
 if(!('filter' in c)){
   // Older Safari has CSS filters but lacks CanvasRenderingContext2D.filter.
   c.fillStyle=({night:'#0b1b4f86',morning:'#ffdae736',gold:'#fa982b50'})[sky.light]||'transparent';
   c.fillRect(0,0,img.width,img.height);
 }
 c.fillStyle=sky.tint;c.fillRect(0,0,img.width,img.height);
 if(sky.intensity){
   const pat=c.createPattern(sky.tile,'repeat');
   pat.setTransform(new DOMMatrix().scale(img.width/1200));
   c.fillStyle=pat;c.globalAlpha=sky.intensity;
   c.fillRect(0,0,img.width,img.height);
 }
 return img;
}

// A print treatment of the actual user's crop. Select a limited palette for
// broad shapes, then return some local detail with ink contours and paper grain.
function printTreatment(image,style){
 const ink=style==='ink',out=document.createElement('canvas');
 const width=ink?1050:1320,height=width*2/3;
 out.width=width;out.height=height;
 const c=out.getContext('2d',{willReadFrequently:true});
 c.imageSmoothingQuality='high';
 c.drawImage(image,0,0,width,height);
 const frame=c.getImageData(0,0,width,height);
 const p=frame.data,src=p.slice(),tone=new Float32Array(width*height);
 for(let k=0;k<tone.length;k++)tone[k]=.28*p[4*k]+.55*p[4*k+1]+.17*p[4*k+2];
 let seed=2559;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const paper=[255,236,196],blue=[26,46,81];
 const palettes=[
  [[30,54,88],[49,108,148],[69,155,180],[146,205,201],paper],
  [[23,67,79],[22,118,116],[88,151,110],[193,197,92],paper],
  [[67,46,68],[171,64,64],[226,97,72],[255,183,93],paper],
  [blue,[65,84,122],[119,154,173],[242,194,115],paper]
 ];
 // Pull pigment from neighbouring pixels in the same tonal region; keep
 // lines across a roof edge sharp while grouping small panes and tree leaves.
 const step=ink?3:2;
 const taps=[-step,step,-width*step,width*step,-width-1,-width+1,width-1,width+1];
 for(let y=0;y<height;y++){
  for(let x=0;x<width;x++){
   const k=y*width+x,j=k*4;
   const inset=y>=step&&x>=step&&x<width-step&&y<height-step;
   const g=rand()-.5;
   let a=k;
   if(inset&&!ink)a+=Math.round(g*1.5)+width*Math.round(rand()*1.35-.68);
   let red=src[4*a]*2,green=src[4*a+1]*2,blueVal=src[4*a+2]*2,wt=2;
   if(inset)for(const off of taps){
    const z=k+off;
    const delta=tone[z]-tone[a];
    const q=1/(1+delta*delta*.00042);
    red+=src[4*z]*q;green+=src[4*z+1]*q;blueVal+=src[4*z+2]*q;wt+=q;
   }
   red/=wt;green/=wt;blueVal/=wt;
   const l=.28*red+.55*green+.17*blueVal;
   const edge=inset?Math.max(0,Math.max(tone[k-step],tone[k+step],tone[k-width*step],tone[k+width*step])-tone[k]):0;
   if(ink){
    const family=green>blueVal+9&&green>red-4?1:blueVal>red+14?0:red>blueVal+21?2:3;
    const bin=l<54?0:l<89?1:l<138?2:l<184?3:4;
    const col=palettes[family][bin];
    const dot=(x+Math.floor(y/4)*2)%5<2&&y%4<2;
    const kInk=Math.min(.97,Math.max(0,(edge-22)*.023)+(dot&&l<195?.21:0));
    for(let n=0;n<3;n++)p[j+n]=col[n]*(1-kInk)+blue[n]*kInk+g*15;
   }else{
    const wash=.22+.095*Math.sin((x+y*.63)*.027)*Math.sin(y*.043);
    const soft=1-wash;
    const lead=Math.max(0,edge-21)*.39;
    const grain=g*19+3*Math.sin((x*.6+y)*1.4)-lead;
    const warm=blueVal>red+30?0:1;
    p[j]=soft*(l+1.24*(red-l))+wash*(warm?305:247)+grain+9;
    p[j+1]=soft*(l+1.18*(green-l))+wash*238+grain+6;
    p[j+2]=soft*(l+1.16*(blueVal-l))+wash*(warm?212:289)+grain+7;
   }
  }
 }
 c.putImageData(frame,0,0);
 return out;
}
