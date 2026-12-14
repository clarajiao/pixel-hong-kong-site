/* Only visible parts of the offline atlas are decoded. Sector margins contain neighbouring
   roofs and roads, so drawing a viewport tile never stretches an adjacent illustration. */
function territoryLayers(meta,worldSize,containers,spriteFiles){
  const [W,H]=worldSize;
  const sectors=new Map(meta.sectors.map(s=>[s.key,s]));
  const landmarks=meta.plates.filter(p=>!p.ground);
  const gardenAssets=new Map(meta.plates.filter(p=>p.ground).map(p=>[p.id,p.asset]));
  const read=atlasAsset;
  const image=async id=>{const item=new Image();item.src=read(id);await item.decode();return item;};
  const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a;};
  function place(el,rect){
    const [x,y,w,h]=rect;
    Object.assign(el.style,{left:x/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'});
  }
  const images=new Map(),cells=new Map(),scenes=new Map(),errors=new Set();
  let materials=null,target=new Map(),animation=0,busy=false;
  function bitmap(key,id,rect,container,keep,css){
    keep.add(key);if(images.has(key))return;
    const img=new Image();img.className=css;img.alt='';img.decoding='async';img.draggable=false;
    place(img,rect);img.src=read(id);container.append(img);images.set(key,img);
  }
  function sceneFor(s){
    if(!materials)materials=Promise.all(Object.entries(spriteFiles).map(async ([key,ids])=>[key,await Promise.all(ids.map(image))])).then(Object.fromEntries);
    if(!scenes.has(s.key)){
      const pending=Promise.all([atlasGeometry(s.geometry),image(s.terrain),image(s.index),materials]).then(async ([g,t,i,m])=>{
        const gardens=await loadGardenArt(g,id=>image(gardenAssets.get(id)));
        return createTerritoryScene(g,t,i,m,meta.scale,canvas,gardens);
      });
      scenes.set(s.key,pending);
    }
    const existing=scenes.get(s.key);scenes.delete(s.key);scenes.set(s.key,existing);
    return existing;
  }
  function enqueue(){
    if(!busy&&!animation&&[...target].some(([k,t])=>!cells.has(k)&&!errors.has(t.sector.key)))animation=requestAnimationFrame(next);
  }
  async function next(){
    animation=0;
    const entry=[...target].find(([key,t])=>!cells.has(key)&&!errors.has(t.sector.key));
    if(!entry)return;
    const [key,t]=entry;busy=true;
    try{
      const scene=await sceneFor(t.sector);
      if(target.has(key)){
        const [x,y,w,h]=t.rect,px=Math.round(w*t.density);
        const c=canvas(px,Math.round(h*t.density));scene.draw(c.getContext('2d'),t.rect,px/w,{survey:t.survey});
        c.className='region-detail';c.dataset.mode=t.survey?'survey':'art';c.dataset.sector=t.sector.key;
        place(c,t.rect);containers.high.append(c);cells.set(key,c);
      }
    }catch(e){errors.add(t.sector.key);console.error('地圖圖塊未能載入',t.sector.key,e);}
    finally{
      const visible=new Set([...target.values()].map(t=>t.sector.key));
      for(const id of scenes.keys())if(scenes.size>5&&!visible.has(id))scenes.delete(id);
      busy=false;enqueue();
    }
  }
  return {update(left,top,scale,width,height,survey){
    const keep=new Set(),now=new Map(),d=scale*(window.devicePixelRatio||1);
    const leftMap=-left/scale,topMap=-top/scale,rightMap=leftMap+width/scale,bottomMap=topMap+height/scale;
    const intersects=([x,y,w,h])=>x<rightMap&&x+w>leftMap&&y<bottomMap&&y+h>topMap;
    if(width>0&&height>0){
      if(!survey&&d>.085){
        for(const s of sectors.values())if(intersects(s.rect))bitmap('base/'+s.key,s.preview,s.rect,containers.mid,keep,'region-preview');
        for(const p of landmarks)if(intersects(p.rect))bitmap('landmark/'+p.id,p.asset,p.rect,containers.plates,keep,'region-plate');
      }
      if(d>(survey?.17:.38)){
        const span=448;
        const level=survey?(d>.85?1.7:.65):(d<=.85?.98:d<=1.65?1.75:d<=3.3?3.25:4);
        const entries=[];
        for(let j=Math.max(0,Math.floor(topMap/span));j<Math.min(Math.ceil(H/span),Math.ceil(bottomMap/span));j++){
          for(let i=Math.max(0,Math.floor(leftMap/span));i<Math.min(Math.ceil(W/span),Math.ceil(rightMap/span));i++){
            const x=i*span,y=j*span,sector=sectors.get(Math.floor(x/meta.span)+'-'+Math.floor(y/meta.span));
            if(!sector||(!survey&&d>=.41&&meta.oldSolid.has(i+','+j)))continue;
            const rect=[x,y,Math.min(span,W-x),Math.min(span,H-y)];
            entries.push([i+','+j+'/'+level+'/'+Number(survey),{sector,rect,density:level,survey,priority:Math.hypot(x+span/2-(leftMap+rightMap)/2,y+span/2-(topMap+bottomMap)/2)}]);
          }
        }
        entries.sort((a,b)=>a[1].priority-b[1].priority);for(const [k,t] of entries)now.set(k,t);
      }
    }
    for(const [key,c] of cells)if(!now.has(key)){c.remove();c.width=c.height=1;cells.delete(key);}
    for(const [key,img] of images)if(!keep.has(key)){img.remove();images.delete(key);}
    target=now;enqueue();
  }};
}
