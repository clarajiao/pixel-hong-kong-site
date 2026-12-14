/* The same metre-scaled drawing is used for the overview, printed crops and live zoom tiles. */
'use strict';
const canopyCache=new WeakMap();
function createIslandScene(data, art, terrainIndex, makeCanvas) {
  const [worldWidth,worldHeight]=data.world;
  const [ox,oy]=data.origin||[0,0];
  const terrainRect=data.terrainRect||[0,0,worldWidth,worldHeight];
  const terrainStep=data.sampleStep||4;
  const step=672, columns=Math.ceil(worldWidth/step), rows=Math.ceil(worldHeight/step);
  const bins=Array.from({length:columns*rows},()=>({}));
  const unit=data.unit, sizes=art.scale;
  const {adultMetres,entranceMetres,carMetres,verticalUnitsPerMetre:vertical}=sizes;
  const motifs=art.sprites;
  const gardens=(data.gardens||[]).filter(g=>art.gardenArt?.[g.id]);
  const illustrated={build:new Set(),pod:new Set()};
  for(const garden of gardens){
    garden.box=bounds(garden.grounds[0]);
    put('garden',garden,garden.box);
    for(const kind of ['build','pod'])for(const index of garden.covered[kind])illustrated[kind].add(index);
  }
  const isletSurfaces=new Map();
  for(const [id,tile] of Object.entries(data.isletSurfaces||{})){
    const [w,h]=tile.size,canvas=makeCanvas(w,h),brush=canvas.getContext('2d');
    const rgba=brush.createImageData(w,h);
    for(let i=0;i<w*h;i++){
      rgba.data[i*4]=tile.colors[i*3];rgba.data[i*4+1]=tile.colors[i*3+1];
      rgba.data[i*4+2]=tile.colors[i*3+2];rgba.data[i*4+3]=255;
    }
    brush.putImageData(rgba,0,0);isletSurfaces.set(Number(id),{canvas,rect:tile.rect});
  }
  const canopies=canopyCache.get(motifs.canopy)||Array.from({length:7},(_,level)=>motifs.canopy.map(img=>{
    const c=makeCanvas(img.width,img.height),brush=c.getContext('2d');
    brush.drawImage(img,0,0);brush.globalCompositeOperation='source-atop';
    brush.fillStyle=level<3?'rgba(18,64,62,'+((3-level)*.17)+')':'rgba(229,218,118,'+((level-3)*.12)+')';
    brush.fillRect(0,0,c.width,c.height);return c;
  }));
  canopyCache.set(motifs.canopy,canopies);
  function hash(x,y,s=0) {
    let n=Math.imul(x|0,0x1f1f1f1f)^Math.imul(y|0,0x45d9f3b)^Math.imul(s|0,0x119de1f3);
    n=Math.imul(n^(n>>>16),0x85ebca6b);return ((n^(n>>>13))>>>0)/4294967296;
  }
  function bounds(r) {
    let l=Infinity,t=Infinity,b=-Infinity,k=-Infinity;
    for(let i=0;i<r.length;i+=2){l=Math.min(l,r[i]);t=Math.min(t,r[i+1]);k=Math.max(k,r[i]);b=Math.max(b,r[i+1]);}
    return [l,t,k,b];
  }
  function put(kind,obj,rect){
    const [l,t,r,b]=rect;
    for(let j=Math.max(0,Math.floor((t-oy)/step));j<=Math.min(rows-1,Math.floor((b-oy)/step));j++)
      for(let i=Math.max(0,Math.floor((l-ox)/step));i<=Math.min(columns-1,Math.floor((r-ox)/step));i++){
        const bin=bins[j*columns+i];(bin[kind]||(bin[kind]=[])).push(obj);
      }
  }
  function features(kind,x,y,w,h){
    const result=new Set();
    for(let j=Math.max(0,Math.floor((y-oy)/step));j<=Math.min(rows-1,Math.floor((y+h-oy)/step));j++)
      for(let i=Math.max(0,Math.floor((x-ox)/step));i<=Math.min(columns-1,Math.floor((x+w-ox)/step));i++)
        for(const f of bins[j*columns+i][kind]||[]) {
          const [l,t,r,b]=f.box;if(r>=x&&l<=x+w&&t<=y+h&&b>=y)result.add(f);
        }
    return [...result];
  }
  function classify(kind,arr,box,seed,measured) {
    const [l,t,r,b]=box,sz=(r-l)*(b-t);
    if(kind==='pod')return [3+seed*6,5+Math.floor(seed*4),0];
    const hMin=sz<75?3:sz<250?5:9;
    const atBay=(l>8220&&l<9880&&t>7190&&t<8300)||(l>3280&&l<6150&&t>6500&&t<7950);
    const index=at((l+r)/2,(t+b)/2);
    const elevated=art.height?art.height[Math.floor(index/4)]:0;
    const urban=data.territory?(elevated<90&&sz>185):(t<5750||(l>13200&&t<6540)||atBay)&&elevated<82;
    const tower=urban&&sz>170&&sz<2600&&seed>.33;
    const metres=measured>1.9?measured:tower?26+seed*60:Math.min(elevated>200?15:33,hMin+seed*(urban?19:8));
    const mat=(measured?measured>32:tower)&&seed>.60?Math.floor(seed*19)%4:4+Math.floor(seed*30)%12;
    return [metres,mat,Math.floor(seed*47)%16];
  }
  for(const [kind,recs] of Object.entries(data.layers)){
    for(const [index,record] of recs.entries()){
      const [sym,ints,measured,terminal,roofPlan]=record;
      const curves=ints.map(row=>Float32Array.from(row,(n,i)=>n*unit+(i%2?oy:ox))),box=bounds(curves[0]),seed=hash(box[0]*4,box[1]*4,31);
      const item={sym,curves,box:[...box],seed,terminal,roofPlan};
      if(kind==='build'||kind==='pod'){
        item.inGarden=illustrated[kind].has(index);
        [item.m,item.skin,item.roof]=classify(kind,curves[0],box,seed,measured);
        if(roofPlan?.[0]==='yeung')item.skin=9;
        item.rise=item.m*vertical;item.box[1]-=item.rise+2;item.box[2]+=3;item.foot=box[3];
      }
      put(kind,item,item.box);
    }
  }
  function trace(ctx,rings,closed,offset=0){
    ctx.beginPath();
    for(const r of rings){
      if(!r.length)continue;ctx.moveTo(r[0],r[1]-offset);
      for(let k=2;k<r.length;k+=2)ctx.lineTo(r[k],r[k+1]-offset);
      if(closed)ctx.closePath();
    }
  }
  function shape(ctx,arr,color,outline,width=.4) {
    trace(ctx,arr,true);ctx.fillStyle=color;ctx.fill('evenodd');
    if(outline){ctx.strokeStyle=outline;ctx.lineWidth=width;ctx.stroke();}
  }
  function at(x,y){
    const ix=Math.max(0,Math.min(terrainIndex.width-1,Math.floor((x-terrainRect[0])/terrainStep))),iy=Math.max(0,Math.min(terrainIndex.height-1,Math.floor((y-terrainRect[1])/terrainStep)));
    return 4*(iy*terrainIndex.width+ix);
  }
  function sprite(ctx,img,x,foot,height,aspect=img.width/img.height){
    ctx.drawImage(img,x-height*aspect/2,foot-height,height*aspect,height);
  }
  function person(ctx,x,y,seed,metre=1){
    const img=motifs.street[Math.floor(seed*8)%8],h=adultMetres*vertical*metre*(.97+.06*seed);
    ctx.fillStyle='#6c756b';ctx.beginPath();ctx.ellipse(x+.23*metre,y+.04*metre,.34*metre,.12*metre,0,0,Math.PI*2);ctx.fill();
    sprite(ctx,img,x,y,h,Math.min(.48,Math.max(.23,img.width/img.height)));
  }
  function line(ctx,x,y,a,b,col,w){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
  function drawCar(ctx,x,y,dx,dy,seed){
    // Heading is on the ground plane. Height stays vertical even on a north–south street.
    const ex=sizes.eastUnitsPerMetre,ny=sizes.northUnitsPerMetre;
    const n=Math.hypot(dx/ex,dy/ny),ax=dx/ex/n,ay=dy/ny/n,L=carMetres/2,B=.86;
    const point=(a,b,h)=>[x+(a*ax-b*ay)*ex,y+(a*ay+b*ax)*ny-h*vertical];
    const paint=(verts,fill)=>{
      ctx.beginPath();ctx.moveTo(...verts[0]);for(let i=1;i<verts.length;i++)ctx.lineTo(...verts[i]);
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    };
    const body=['#a74837','#4e7d91','#e5d8b8','#a44736'][Math.floor(seed*8)%4];
    const surround=[[-L,-B*.72],[-L+.26,-B],[L-.32,-B],[L,-B*.65],[L,B*.65],[L-.32,B],[-L+.26,B],[-L,B*.72]];
    const top=surround.map(([a,b])=>point(a,b,.76));
    paint(surround.map(([a,b])=>point(a,b,.13)),'#44535c');
    for(let i=0;i<8;i++){
      let j=(i+1)%8;if(top[j][0]-top[i][0]>0)continue;
      paint([top[i],top[j],point(...surround[j],.22),point(...surround[i],.22)],'#73564c');
    }
    paint(top,body);
    paint([point(-1.4,-.72,.78),point(1.25,-.7,.78),point(1.25,.7,.78),point(-1.4,.72,.78)],'#406376');
    paint([point(-.86,-.56,1.38),point(.52,-.56,1.38),point(.52,.56,1.38),point(-.86,.56,1.38)],seed<.19?'#f1e2c3':body);
    line(ctx,...point(1.95,-.60,.80),...point(1.95,-.26,.80),'#f8e2b2',.19);
    line(ctx,...point(1.95,.27,.80),...point(1.95,.6,.80),'#f8e2b2',.19);
  }

  const brushes=new WeakMap();
  function texture(ctx,image){
    if(!brushes.has(ctx))brushes.set(ctx,new Map());
    const patterns=brushes.get(ctx);
    if(!patterns.has(image))patterns.set(image,ctx.createPattern(image,'repeat'));
    return patterns.get(image);
  }
  // World-aligned sheet seams stay continuous across tile edges. The new
  // Huanggang hall has a field of skylights inside its rounded roof perimeter.
  function terminalRoof(ctx,obj){
    const [name,cx,cy,angle,w,h]=obj.terminal;
    trace(ctx,obj.curves,true,obj.rise);
    ctx.save();ctx.clip('evenodd');ctx.translate(cx,cy-obj.rise);ctx.rotate(angle);
    const l=-w/2,t=-h/2;
    ctx.fillStyle=name==='huanggang'?'#d5dcd6':'#c7d2ce';ctx.fillRect(l-2,t-2,w+4,h+4);
    for(let x=l;x<w/2;x+=4)line(ctx,x,t-1,x,h/2+1,'#92a7a5',.35);
    if(name==='huanggang'){
      for(let row=0;row<7;row++)for(let col=0;col<11;col++){
        const x=(col-5)*w*.079+(row%2)*w*.018,y=(row-3)*h*.119;
        if((col===0||col===10)&&(row===0||row===6))continue;
        ctx.beginPath();ctx.ellipse(x,y,4.8,3.15,-.18,0,Math.PI*2);
        ctx.fillStyle='#759ca6';ctx.fill();ctx.strokeStyle='#eff1df';ctx.lineWidth=1.15;ctx.stroke();
        line(ctx,x-3.3,y+.2,x+3.3,y-.45,'#b2c9c9',.52);
      }
    }
    ctx.restore();
  }
  // The campus roof survey uses the axes of the main wings. Distances here are
  // measured on the orthophoto grid (4 pixels per map unit), before extrusion.
  function academicRoof(ctx){
    ctx.translate(-12.5,-12.5);
    ctx.scale(.25,.25);
    ctx.transform(1,.707,-1,.762,175,157);
    function panel(x,y,w,h,fill,border){
      ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);
      if(border){ctx.strokeStyle=border;ctx.lineWidth=.9;ctx.strokeRect(x,y,w,h);}
    }
    function face(points,color){
      trace(ctx,[points],true);ctx.fillStyle=color;ctx.fill();
    }
    function plant(x,y,w,h,fan){
      panel(x+1.8,y+2.8,w,h,'#58686b');
      panel(x,y,w,h,'#c4c8bb','#6c7976');
      panel(x+.7,y+.7,w-1.4,1.1,'#f0ead7');
      if(fan){
        const radius=Math.min(w,h)*.32;
        ctx.beginPath();ctx.arc(x+w/2,y+h/2,radius,0,Math.PI*2);
        ctx.fillStyle='#778a89';ctx.fill();ctx.strokeStyle='#e1dfcd';ctx.stroke();
        line(ctx,x+w/2-radius,y+h/2,x+w/2+radius,y+h/2,'#a9b5ab',.8);
        line(ctx,x+w/2,y+h/2-radius,x+w/2,y+h/2+radius,'#b8c1b7',.65);
      }else{
        for(let k=2;k<w-1;k+=2.4)line(ctx,x+k,y+1.8,x+k,y+h-1,'#98a499',.55);
      }
    }
    function raisedDeck(x,y,w,h,elevation){
      // A vertical rise in this orthographic view lifts both local axes equally.
      const e=elevation;
      face([x+w,y,x+w,y+h,x+w-e,y+h-e,x+w-e,y-e],'#8b9692');
      face([x,y+h,x+w,y+h,x+w-e,y+h-e,x-e,y+h-e],'#b6b7a7');
      panel(x-e,y-e,w,h,'#e6e2cd','#9da395');
      line(ctx,x-e+1,y-e+1,x+w-e-1,y-e+1,'#fff1d4',1.2);
      for(let v=y+15;v<y+h-2;v+=15)line(ctx,x-e+1,v-e,x+w-e-1,v-e,'#c6c8b5',.7);
    }
    panel(-180,-210,890,570,'#758988');
    for(let u=-38;u<540;u+=61){
      for(const [v,h] of [[-141,47],[83,48]]){
        panel(u,v,58,h,'#889997','#677e7e');
        panel(u+2,v+2,54,h-4,'#899b99','#aebbb0');
        for(let i=9;i<54;i+=9)line(ctx,u+i,v+3,u+i,v+h-2,'#80918e',.55);
      }
    }
    // Continuous upper decks and the five square roof bays seen on the aerial.
    panel(-47,-92,576,176,'#bebdb0');
    for(const [u,v,light] of [[0,0,'#b7c9bf'],[123,1,'#a6b9b7'],[245,1,'#bbc9bf'],[367,3,'#d3c1a2'],[491,4,'#94aaa5']]){
      panel(u-38,v-82,83,37,'#c9c9ba','#89928c');
      panel(u-34,v-73,68,6,'#9fa8a1');
      panel(u-39,v-48,83,17,'#eee7cd','#a6a99a');
      panel(u-41,v-28,87,61,'#e6e2ce','#a1a89e');
      panel(u-38,v-25,81,56,'#566c71');
      face([u-38,v-25,u+43,v-25,u+36,v-18,u-31,v-18],'#576d70');
      face([u-38,v-25,u-31,v-18,u-31,v+24,u-38,v+31],'#617577');
      panel(u-31,v-18,67,42,'#8e9f98');
      panel(u-17,v-15,37,34,'#5f7475','#b7c0ad');
      const peak=[u+1,v-4];
      face([u-15,v-13,u+18,v-13,...peak],light);
      face([u+18,v-13,u+18,v+16,...peak],'#91aba8');
      face([u+18,v+16,u-15,v+16,...peak],'#6e9096');
      face([u-15,v+16,u-15,v-13,...peak],'#bdc9b8');
      for(const [px,py] of [[-15,-13],[18,-13],[18,16],[-15,16]])line(ctx,...peak,u+px,v+py,'#d4dfcc',.74);
      for(const a of [.33,.66]){
        line(ctx,u-15+a*16,v-13+a*9,u+18-a*17,v-13+a*9,'#8fa4a0',.55);
        line(ctx,u+18-a*17,v-13+a*9,u+18-a*17,v+16-a*20,'#708c8f',.55);
      }
      panel(u-38,v+35,81,11,'#d4d5c2','#9aa39a');
      panel(u-36,v+52,73,25,'#97a39c');
      for(let j=0;j<3;j++)plant(u-29+j*21,v+56,17,8,false);
    }
    // Long access roofs, drainage edges and adjacent plant strips.
    for(const [u,start,end,units] of [[64,-137,134,[-46,19,46]],[186,-137,133,[-72,-53,-35,-15,9,31,53]],[305,-112,130,[-60,-38,40]],[423,-138,281,[-51,-28,13,41,65,124,153,180]]]){
      panel(u-20,start,45,end-start,'#b2b5a7','#818e88');
      panel(u-15,start+3,19,end-start-8,'#d4d4bf');
      raisedDeck(u+5,start+4,17,end-start-8,3);
      for(const v of units)plant(u-14,v,11,14,true);
      line(ctx,u-17,start+7,u-17,end-5,'#eff0d8',1.35);
      line(ctx,u-1,start+8,u-1,end-7,'#808f86',1.6);
      line(ctx,u-2,start+8,u-2,end-7,'#d8daca',1.1);
    }
    // The south-west service wing turns below the last row of roof bays.
    panel(443,174,81,102,'#b3b7a8','#768681');
    panel(447,178,69,12,'#d9d7bd');
    for(const [x,y,w,h] of [[448,201,23,12],[454,221,19,13],[448,249,17,11],[486,206,21,15],[493,233,16,15],[482,256,21,13]])plant(x,y,w,h,true);
    line(ctx,477,191,477,268,'#ece5ce',2);
    line(ctx,477,267,506,267,'#ece5ce',2);
  }
  const bareMaterials=new WeakMap();
  function bareMaterial(roof){
    if(!bareMaterials.has(roof)){
      const size=Math.max(8,Math.floor(roof.width*.25)),tile=makeCanvas(size,size);
      tile.getContext('2d').drawImage(roof,roof.width*.37,roof.height*.38,size,size,0,0,size,size);
      bareMaterials.set(roof,tile);
    }
    return bareMaterials.get(roof);
  }
  function campusRoof(ctx,obj,roof){
    const [left,top,right,bottom]=bounds(obj.curves[0]);
    ctx.save();ctx.clip('evenodd');ctx.translate(left,top-obj.rise);
    if(obj.roofPlan[0]==='yeung'){
      ctx.save();academicRoof(ctx);ctx.restore();
      const stone=bareMaterial(motifs.roof[5]),ratio=9.75/stone.width;
      ctx.save();ctx.scale(ratio,ratio);ctx.globalCompositeOperation='soft-light';
      ctx.globalAlpha=.46;ctx.fillStyle=texture(ctx,stone);
      ctx.fillRect(0,0,(right-left)/ratio,(bottom-top)/ratio);ctx.restore();
    }else{
      const [,x,y,angle,scale]=obj.roofPlan;
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);
      // Repeat only bare surface material. Equipment belongs to the building.
      const bare=bareMaterial(roof),ratio=9.75/bare.width;
      const reach=Math.hypot(right-left,bottom-top)/ratio;
      ctx.save();ctx.scale(ratio,ratio);ctx.fillStyle=texture(ctx,bare);
      ctx.fillRect(-reach,-reach,2*reach,2*reach);ctx.restore();
      ctx.scale(scale,scale);
      ctx.fillStyle='#9b9c8e';ctx.fillRect(-5.4,-2.2,10.8,5.4);
      ctx.fillStyle='#c4c6b7';ctx.fillRect(-5.6,-2.9,6,4.3);
      ctx.strokeStyle='#7d8b87';ctx.lineWidth=.24;ctx.strokeRect(-5.6,-2.9,6,4.3);
      line(ctx,-5.3,-2.6,.1,-2.6,'#e9e7d4',.32);
      for(const x of [1.4,3.6]){
        ctx.fillStyle='#d7d8c7';ctx.fillRect(x,-2.2,1.85,2.4);
        ctx.beginPath();ctx.arc(x+.92,-1.05,.62,0,Math.PI*2);ctx.fillStyle='#7e9190';ctx.fill();
      }
      ctx.restore();
    }
    ctx.translate(-left,obj.rise-top);
    trace(ctx,obj.curves,true,obj.rise);
    ctx.lineWidth=1.15;ctx.strokeStyle='#e9e3cb';ctx.stroke();
    ctx.restore();
  }
  // Raised solar deck and viewing gallery, traced in the local aerial frame
  // of the EMSD headquarters. The panel racks face south on both wings.
  function headquartersRoof(ctx,obj){
    ctx.save();ctx.clip('evenodd');ctx.translate(42638,21303-obj.rise);ctx.scale(.25,.25);
    ctx.fillStyle='#d7d4c2';ctx.fillRect(0,0,830,720);
    for(const r of [[224,620,282,575,318,597,261,642],[343,544,375,520,409,539,375,564],
                    [418,490,472,448,503,466,447,510],[627,265,694,215,716,231,652,282]]){
      shape(ctx,[r],'#a5ad91','#c1bdab',1.6);
    }
    const deck=[43,513,651,44,788,134,162,604];
    shape(ctx,[deck],'#adb6b5','#7a8683',2.7);
    ctx.save();ctx.clip('evenodd');
    for(let y=56;y<607;y+=9.2){
      ctx.fillStyle='#506a75';ctx.fillRect(38,y,753,5.8);
      ctx.fillStyle='#758c96';ctx.fillRect(38,y,753,1.6);
      for(let x=42;x<790;x+=5.9){
        ctx.fillStyle='#99a8a8';ctx.fillRect(x,y,.55,5.6);
      }
    }
    line(ctx,86,576,730,79,'#c2c5b9',3);
    for(const r of [[191,520,224,496,246,510,212,537],[275,395,294,381,313,393,295,410],
                     [308,439,327,425,348,438,330,454],[451,324,471,310,493,324,475,338],
                     [357,268,406,231,467,274,420,311],[518,209,542,191,560,203,537,220],
                     [560,171,590,149,609,163,578,185],[618,135,641,118,657,131,636,148],
                     [545,273,568,255,589,269,566,287],[573,250,600,230,621,243,592,266]]){
      shape(ctx,[r],'#dddccd','#9baba6',2);
    }
    shape(ctx,[[303,343,369,343,369,392,303,392]],'#799296','#536f78',2.5);
    for(let x=307;x<369;x+=7)line(ctx,x,344,x,391,'#a6b5b2',.85);
    for(let y=349;y<391;y+=7)line(ctx,304,y,368,y,'#a6b5b2',.85);
    ctx.restore();ctx.restore();
  }
  function building(ctx,obj,quality){
    const r=obj.curves[0],rise=obj.rise;let signed=0;
    for(let i=0;i<r.length;i+=2){let j=(i+2)%r.length;signed+=r[i]*r[j+1]-r[j]*r[i+1];}
    const mat=motifs.facades[obj.skin],roof=motifs.roof[obj.roof];
    let door=null;
    for(let k=0;k<r.length;k+=2){
      const n=(k+2)%r.length,x=r[k],y=r[k+1],u=r[n],v=r[n+1],dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
      if(len<.55||dx*(signed>0?1:-1)>=0)continue;
      const sign=dx<0?-1:1;
      ctx.save();ctx.transform(dx/len,dy/len,0,1,x,y-rise);
      ctx.fillStyle=['#54879a','#5790a0','#789aa9','#7597a1','#d9c3a2','#dbc2a5','#b9c6b2','#d8ae93','#cad2c6','#d4c6af','#d1b89e','#9faab4','#7297a6','#dbceae','#dbb8a0','#c3b6ad'][obj.skin];
      ctx.fillRect(0,0,len,rise);
      const bays=Math.max(1,Math.round(len/3.1)),levels=Math.max(1,Math.round(obj.m/3.3));
      const tw=len/bays*6,th=rise/levels*6;
      ctx.save();ctx.beginPath();ctx.rect(0,0,len,rise);ctx.clip();
      if(obj.terminal){
        ctx.fillStyle='#6d97a4';ctx.fillRect(0,0,len,rise);
        const floors=obj.terminal[0]==='huanggang'?5:levels;
        for(let j=0;j<floors;j++){
          const y=j*rise/floors;
          ctx.fillStyle='#d9e0d8';ctx.fillRect(0,y,len,Math.max(.5,rise/floors*.18));
          ctx.fillStyle='#88b2b8';ctx.fillRect(0,y+rise/floors*.22,len,rise/floors*.27);
        }
        for(let k=0;k<len;k+=4.2){ctx.fillStyle='#c0d4cc';ctx.fillRect(k,0,.28,rise);}
      }else if(quality>.33&&len>1.1&&rise>2){
        const pat=texture(ctx,mat);ctx.scale(tw/mat.width,th/mat.height);
        ctx.fillStyle=pat;ctx.fillRect(0,0,len*mat.width/tw,rise*mat.height/th);
      }else{
        ctx.fillStyle=obj.skin<4?'#87bec4':'#7f9a94';
        for(let f=2;f<rise-.7;f+=4.4)ctx.fillRect(0,f,len,.65);
      }
      ctx.restore();
      const dim=Math.min(.35,.05+.20*Math.max(0,dy/len*sign));
      ctx.fillStyle='rgba(43,65,79,'+dim+')';ctx.fillRect(0,0,len,rise);
      ctx.strokeStyle='#657476';ctx.lineWidth=.28;ctx.strokeRect(0,0,len,rise);
      if(!door&&len>5.5&&rise>2&&Math.abs(dx)/len>.43)door={x,y,dx,dy,len,f:.25+obj.seed*.5};
      ctx.restore();
    }
    if(door){
      const {x,y,dx,dy,len,f}=door,atX=x+dx*f,atY=y+dy*f,eh=entranceMetres*vertical;
      // Size the opening between the threshold and lintel, allowing for the painted stone frame.
      const framed=eh/.80;
      ctx.save();ctx.transform(dx/len,dy/len,0,1,atX,atY);
      ctx.drawImage(motifs.street[14+(obj.seed>.57?1:0)],-.79,-framed*.94,1.58,framed);ctx.restore();
      if(obj.seed<.16&&quality>.65)person(ctx,atX+.55,atY+.62,obj.seed*4.5);
    }
    trace(ctx,obj.curves,true,rise);ctx.fillStyle='#e7ddc2';ctx.fill('evenodd');
    if(obj.terminal)terminalRoof(ctx,obj);
    else if(obj.roofPlan?.[0]==='emsd')headquartersRoof(ctx,obj);
    else if(obj.roofPlan)campusRoof(ctx,obj,roof);
    else if(quality>.34){
      ctx.save();ctx.clip('evenodd');let rbox=bounds(r),pat=texture(ctx,roof);ctx.translate(rbox[0],rbox[1]-rise);
      let a=39/roof.width;ctx.scale(a,a);ctx.fillStyle=pat;ctx.fillRect(0,0,(rbox[2]-rbox[0])/a+.1,(rbox[3]-rbox[1])/a+.1);ctx.restore();
    }
    trace(ctx,obj.curves,true,rise);ctx.strokeStyle='#728482';ctx.lineWidth=.52;ctx.stroke();
    if(rise>6){ctx.strokeStyle='#f7e6c7';ctx.lineWidth=.25;ctx.stroke();}
  }
  function follow(ctx,rec,spacing,callback){
    const r=rec.curves[0];let next=spacing*(.17+.65*rec.seed);
    for(let p=0;p+3<r.length;p+=2){
      const x=r[p],y=r[p+1],dx=r[p+2]-x,dy=r[p+3]-y,len=Math.hypot(dx,dy);
      if(!len)continue;
      for(;next<len;next+=spacing)callback(x+next*dx/len,y+next*dy/len,dx/len,dy/len,hash(x+next,y,29));
      next-=len;
    }
  }
  function drawCourt(ctx,court){
    const {ring,frame,sport,size:[length,width]}=court;
    const soccer=sport==='soccer',basket=sport==='basketball';
    shape(ctx,[ring],soccer?'#93aa70':basket?'#76a89a':'#8baf9e','#c8b798',.65);
    ctx.save();ctx.clip('evenodd');ctx.transform(...frame);
    if(soccer){
      ctx.fillStyle='#9bb276';
      for(let x=0;x<length;x+=length/4)ctx.fillRect(x,0,length/8,width);
    }
    const pad=.75,cx=length/2,cy=width/2;
    ctx.strokeStyle='#f2e7c9';ctx.lineWidth=.22;
    ctx.strokeRect(pad,pad,length-2*pad,width-2*pad);
    line(ctx,cx,pad,cx,width-pad,'#f2e7c9',.22);
    if(soccer||basket){
      ctx.beginPath();ctx.arc(cx,cy,Math.min(width*.15,basket?1.8:6),0,Math.PI*2);ctx.stroke();
      const boxW=width*(soccer?.49:.32),depth=Math.min(length*.16,soccer?11:5.8);
      for(const end of [pad,length-pad-depth])ctx.strokeRect(end,cy-boxW/2,depth,boxW);
    }else{
      for(const end of [cx-length*.18,cx+length*.18])line(ctx,end,pad,end,width-pad,'#f2e7c9',.18);
    }
    ctx.restore();
  }
  function gardenSurface(ctx,g){
    for(const path of g.approaches){
      trace(ctx,[path],false);ctx.strokeStyle='#dac9a4';ctx.lineWidth=2.1;ctx.stroke();
    }
    for(const court of g.courts){
      trace(ctx,[court.ring],true);ctx.strokeStyle=court.sport==='soccer'?'#b7b28c':'#c39f82';
      ctx.lineWidth=court.sport==='soccer'?3.2:4.1;ctx.stroke();
    }
    for(const court of g.courts)drawCourt(ctx,court);
    ctx.save();trace(ctx,g.rings,true);ctx.clip('evenodd');
    ctx.drawImage(art.gardenArt[g.id],...g.rect);ctx.restore();
    for(const [type,edge] of g.walls){
      const wall=type==='wall';
      trace(ctx,[edge],false);ctx.strokeStyle=wall?'#9e9780':'#8b9985';ctx.lineWidth=wall?1.55:.7;ctx.stroke();
      trace(ctx,[edge],false,wall?.95:.45);ctx.strokeStyle=wall?'#e2d7b4':'#aeb99b';ctx.lineWidth=wall?.8:.42;ctx.stroke();
    }
    for(const [x,y,size,index] of g.canopies){
      const img=canopies[3][index];
      sprite(ctx,img,x,y,size,img.width/img.height);
    }
  }
  function draw(ctx,rect,density,options={}){
    const [x,y,w,h]=rect,expanded=[x-12,y-12,w+24,h+24];const group=k=>features(k,...expanded);
    ctx.save();ctx.setTransform(density,0,0,density,-x*density,-y*density);ctx.lineJoin='round';ctx.lineCap='round';
    const geo=options.survey===true;
    const visibleGardens=geo?[]:group('garden');
    ctx.fillStyle=geo?(data.territory?'#87bbcf':'#eee9d8'):'#ebdabc';ctx.fillRect(x,y,w,h);
    if(!geo){
      if(art.exterior){
        ctx.drawImage(art.exterior,...terrainRect);
        for(const land of group('hydro')){
          ctx.save();trace(ctx,land.curves,true);ctx.clip('evenodd');ctx.drawImage(art.terrain,...terrainRect);ctx.restore();
        }
      }else ctx.drawImage(art.terrain,...terrainRect);
    }
    if(geo&&art.surveyBack)ctx.drawImage(art.surveyBack,...terrainRect);
    if(geo)for(const rec of group('hydro'))shape(ctx,rec.curves,data.territory?'#eee9d8':'#87bbcf');
    for(const rec of group('shoreDetail')){
      shape(ctx,rec.curves,geo?'#eee9d8':'#c7bc9c');
      if(geo||density<.18)continue;
      ctx.save();trace(ctx,rec.curves,true);ctx.clip('evenodd');
      const [l,t,r,b]=rec.box;
      for(let j=Math.floor(Math.max(y,t)/8);j<=Math.min(y+h,b)/8;j++)
        for(let i=Math.floor(Math.max(x,l)/8)-1;i<=Math.min(x+w,r)/8;i++){
          const f=hash(i,j,84),u=(i+f)*8,v=(j+hash(i,j,85))*8;
          line(ctx,u,v,u+2+3*f,v-1,f>.6?'#e5d9b8':'#a89f85',.7);
        }
      ctx.restore();
    }
    for(const rec of group('contextGreen'))shape(ctx,rec.curves,geo?'#adbf99':'#9ab37d');
    for(const rec of group('riverPark'))shape(ctx,rec.curves,geo?'#adc19e':'#b7c59f');
    for(const rec of group('riverLawn'))shape(ctx,rec.curves,geo?'#a7bd95':'#a7bd8b');
    for(const garden of visibleGardens)shape(ctx,garden.grounds,'rgba(145,170,105,.28)');
    if(!geo){
      const size=density<.5?25:11;
      for(let j=Math.floor(y/size)-1;j<=(y+h)/size+1;j++)for(let i=Math.floor(x/size)-1;i<=(x+w)/size+1;i++){
        const f=hash(i,j,2),u=(i+hash(i,j,4))*size,v=(j+hash(i,j,8))*size,idx=at(u,v);
        if(terrainIndex.data[idx+2]<16&&f>.67)line(ctx,u,v,u+1.3+f*4,v-.20,f>.90?'#439aba':'#3391b3',.36+f*.23);
      }
      const cell=data.territory&&density<.4?19.2:8.6;
      for(let j=Math.floor((y-14)/cell);j<=(y+h+18)/cell;j++)for(let i=Math.floor((x-14)/cell);i<=(x+w+18)/cell;i++){
        const u=(i-.14+1.28*hash(i,j,6))*cell,v=(j-.14+1.28*hash(i,j,7))*cell,idx=at(u,v),f=hash(i,j,17);
        const vegetation=terrainIndex.data[idx]/255,light=terrainIndex.data[idx+1]/255;
        if(f>vegetation*.98||terrainIndex.data[idx+2]!==40)continue;
        const sz=(5.8+7.8*vegetation+4.8*hash(i,j,23))*(cell/8.6)**.75,img=canopies[Math.max(0,Math.min(6,Math.round((light*255-75)/19)))][Math.floor(hash(i,j,71)*16)];
        sprite(ctx,img,u,v,sz,img.width/img.height*(.94+light*.26));
      }
    }
    if(!geo)for(const rec of group('isletSurface')){
      const surface=isletSurfaces.get(rec.sym);
      ctx.save();trace(ctx,rec.curves,true);ctx.clip('evenodd');
      ctx.drawImage(surface.canvas,...surface.rect);ctx.restore();
    }
    if(geo)for(const rec of group('park'))shape(ctx,rec.curves,'#a7bb94');
    for(const rec of group('pond'))if(rec.sym===1||rec.sym===2)shape(ctx,rec.curves,geo?'#91c3d0':'#5b9da6');
    for(const rec of group('river')){
      // Surveyed open water ends at the culvert mouths. Roads and bridges
      // are drawn later, in the same coordinate system as the banks.
      if(geo){shape(ctx,rec.curves,'#91c3d0');continue;}
      trace(ctx,rec.curves,true);ctx.lineWidth=2.8;ctx.strokeStyle='#c8c8b2';ctx.stroke();
      shape(ctx,rec.curves,'#5799a2','#819794',.55);
      ctx.save();ctx.clip('evenodd');
      ctx.lineWidth=1.6;ctx.strokeStyle='#508991';ctx.stroke();
      const [l,t,r,b]=rec.box;
      for(let j=Math.floor(Math.max(t,y)/7);j<=Math.min(b,y+h)/7;j++)
        for(let i=Math.floor(Math.max(l,x-5)/8);i<=Math.min(r,x+w)/8;i++){
          const f=hash(i,j,118);
          if(f<.58)continue;
          const u=(i+hash(i,j,119))*8,v=(j+hash(i,j,120))*7;
          line(ctx,u,v,u+1+f*2.7,v-.16,f>.89?'#87b8b8':'#6ca8ae',.30);
        }
      ctx.restore();
    }
    if(!geo&&data.territory&&density>.5&&group('pond').length){
      const cell=12;
      for(let j=Math.floor(y/cell);j<=(y+h)/cell;j++)for(let i=Math.floor(x/cell)-1;i<=(x+w)/cell;i++){
        const seed=hash(i,j,93),u=(i+hash(i,j,94))*cell,v=(j+hash(i,j,95))*cell;
        if(seed>.73&&terrainIndex.data[at(u,v)+2]===240)
          line(ctx,u,v,u+1.6+seed*3.7,v-.18,seed>.92?'#79b1b5':'#67a5ad',.37);
      }
    }
    for(const garden of visibleGardens)gardenSurface(ctx,garden);
    if(!geo)for(const rec of group('coast')){trace(ctx,rec.curves,false);ctx.strokeStyle='#8cbfc3';ctx.lineWidth=.9;ctx.stroke();}
    if(!geo){
      for(const rec of group('road')){
        trace(ctx,rec.curves,true);ctx.lineWidth=2.8;ctx.strokeStyle='#e8d8bb';ctx.stroke();
      }
      for(const rec of group('build')){
        if(rec.inGarden)continue;
        trace(ctx,rec.curves,true);ctx.lineWidth=2.2;ctx.strokeStyle='#e6d6b9';ctx.stroke();
      }
    }
    for(const kind of ['walk','road','fly']){
      for(const rec of group(kind)){
        const fill=geo?(kind==='walk'?'#d3cbb8':'#bdbbb1'):(kind==='walk'?'#ebd8af':kind==='fly'?'#83909a':'#839098');
        shape(ctx,rec.curves,fill,!geo&&kind!=='walk'?'#aaafa9':null,.40);
      }
    }
    if(data.territory){
      for(const rec of group('railbed'))shape(ctx,rec.curves,geo?'#b9b4a5':'#a69e8e','#8d8c82',.35);
    }
    if(data.territory&&!geo&&density>.38){
      const trackBeds=group('railbed');
      if(trackBeds.length){
        ctx.save();trace(ctx,trackBeds.flatMap(r=>r.curves),true);ctx.clip('evenodd');
        for(const railway of group('rail')){
          trace(ctx,railway.curves,false);ctx.strokeStyle='#757b77';ctx.lineWidth=1.6;ctx.stroke();
          ctx.lineWidth=.75;ctx.strokeStyle='#cbc7b4';ctx.stroke();
        }
        ctx.restore();
      }
    }
    const actors=[];
    for(const rec of group('street')){
      if(geo)continue;
      trace(ctx,rec.curves,false);ctx.lineWidth=rec.sym===0?.37:.22;ctx.strokeStyle=rec.sym<=1?'#ebcd8c':'#ebe3c9';
      ctx.setLineDash(rec.sym===0?[4,4]:[2.1,5.6]);ctx.stroke();ctx.setLineDash([]);
      if(density>.38)follow(ctx,rec,rec.sym===0?43:66,(u,v,dx,dy,f)=>{
        if(f>.49||u<x-8||u>x+w+8||v<y-8||v>y+h+8)return;
        const ix=at(u,v);if(terrainIndex.data[ix+2]===0&&rec.sym>1)return;
        drawCar(ctx,u-dy*1.6,v+dx*1.6,dx,dy,f);
      });
    }
    // Surveyed streets keep one drawing across the park boundary. Generic trail
    // strokes stop at the same perimeter as the illustrated paths.
    const pathExclusions=visibleGardens.flatMap(g=>[...g.rings,...g.courts.map(c=>c.ring)]);
    function clipPaths(){
      trace(ctx,[[x,y,x+w,y,x+w,y+h,x,y+h],...pathExclusions],true);
      ctx.clip('evenodd');
    }
    ctx.save();if(pathExclusions.length)clipPaths();
    for(const rec of group('trail')){
      if(rec.sym===2)continue;trace(ctx,rec.curves,false);
      ctx.strokeStyle=geo?'#c9bfa8':'#d7c49c';ctx.lineWidth=rec.sym===1?1.35:1.15;ctx.stroke();
      if(!geo&&density>.42)follow(ctx,rec,38,(u,v,dx,dy,f)=>{
        if(f>.50||terrainIndex.data[at(u,v)+2]===0)return;
        actors.push({x:u+dy*.44,y:v-dx*.44,foot:v-dx*.44,seed:f*1.94});
      });
    }
    for(const rec of group('riverPath')){
      trace(ctx,rec.curves,false);ctx.strokeStyle=geo?'#c8bfa7':'#c4b799';ctx.lineWidth=2.5;ctx.stroke();
      ctx.strokeStyle=geo?'#dfdac7':'#e4dbc5';ctx.lineWidth=1.85;ctx.stroke();
      if(!geo&&density>.42)follow(ctx,rec,45,(u,v,dx,dy,f)=>{
        if(f>.65)actors.push({x:u,y:v,foot:v,seed:f});
      });
    }
    for(const deck of group('riverDeck'))shape(ctx,deck.curves,geo?'#d5d0c1':'#dfd6bf','#89938a',.5);
    ctx.restore();
    const pods=group('pod'),blocks=group('build');
    if(geo){
      for(const rec of [...pods,...blocks])shape(ctx,rec.curves,'#c2baa9','#a9a595',.42);
    }else{
      const visibleBlocks=blocks.filter(b=>!b.inGarden);
      for(const rec of visibleBlocks){
        ctx.save();ctx.translate(Math.min(6,rec.rise*.11),Math.min(3.6,rec.rise*.07));
        shape(ctx,rec.curves,'#aaa895');ctx.restore();
      }
      pods.sort((a,b)=>a.foot-b.foot);for(const p of pods)if(!p.inGarden)building(ctx,p,options.detailDensity||density);
      const queue=visibleBlocks.concat(actors).sort((a,b)=>a.foot-b.foot);
      for(const item of queue){
        if(item.curves)building(ctx,item,options.detailDensity||density);
        else if(!pathExclusions.length)person(ctx,item.x,item.y,item.seed);
        else{ctx.save();clipPaths();person(ctx,item.x,item.y,item.seed);ctx.restore();}
      }
    }
    if(!geo&&art.plates){
      for(const plate of art.plates){
        const [l,t,pw,ph]=plate.rect;
        if(l<x+w&&l+pw>x&&t<y+h&&t+ph>y)ctx.drawImage(plate.image,l,t,pw,ph);
      }
      for(const p of art.platePeople||[])if(p[0]>x-3&&p[0]<x+w+3&&p[1]>y-3&&p[1]<y+h+3)person(ctx,p[0],p[1],p[2]);
    }
    ctx.restore();
  }
  return {draw,person,features,world:data.world,scale:{adultMetres,entranceMetres,carMetres,vertical}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={createIslandScene};
