/* Render the surveyed geometry in viewport-sized batches. All assets live in the offline page. */
function createIslandLayers(meta, layer, worldSize) {
  const opaque=new Set(meta.opaqueCells),coverage=new Set(meta.coverage),partial=new Set(meta.partial);
  let mask;
  const span=448, [worldWidth,worldHeight]=worldSize;
  const makeCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const load=async id=>{const img=new Image();img.src=atlasAsset(id);await img.decode();return img;};
  function pixels(img){
    const c=makeCanvas(img.width,img.height), ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(img,0,0);const result=ctx.getImageData(0,0,c.width,c.height);c.width=c.height=1;return result;
  }
  let loading=null,scene=null,wanted=new Map(),canvases=new Map(),frame=0,broken=false;
  async function getScene(){
    const geometry=atlasGeometry(meta.geometry);
    const [terrain,index,elev,plates,groups,maskImage]=await Promise.all([
      load(meta.terrain),load(meta.index),load(meta.height),
      Promise.all(meta.plates.map(async p=>({...p,image:await load(p.asset)}))),
      Promise.all(Object.entries(meta.sprites).map(async ([k,ids])=>[k,await Promise.all(ids.map(load))])),load(meta.mask)
    ]);
    mask=maskImage;
    const heights=pixels(elev).data, height=new Uint16Array(heights.length/4);
    for(let i=0;i<height.length;i++)height[i]=heights[i*4]*2;
    return createIslandScene(await geometry,{terrain,sprites:Object.fromEntries(groups),plates,height,scale:meta.scale,platePeople:meta.people},pixels(index),makeCanvas);
  }
  function schedule(){
    if(!frame&&scene)frame=requestAnimationFrame(paintNext);
  }
  function paintNext(){
    frame=0;
    for(const [key,tile] of wanted){
      if(canvases.has(key))continue;
      const [x,y,w,h]=tile.rect;
      const c=makeCanvas(Math.round(w*tile.density),Math.round(h*tile.density));
      scene.draw(c.getContext('2d'),tile.rect,tile.density,{survey:tile.survey});
      if(partial.has((x/span)+','+(y/span))){
        const ctx=c.getContext('2d');ctx.globalCompositeOperation='destination-in';
        ctx.drawImage(mask,x*mask.width/worldWidth,y*mask.height/worldHeight,w*mask.width/worldWidth,h*mask.height/worldHeight,0,0,c.width,c.height);
      }
      c.className='full-scene-tile detail-tile';c.dataset.mode=tile.survey?'survey':'art';
      Object.assign(c.style,{left:(100*x/worldWidth)+'%',top:(100*y/worldHeight)+'%',width:(100*w/worldWidth)+'%',height:(100*h/worldHeight)+'%'});
      layer.append(c);canvases.set(key,c);schedule();break;
    }
  }
  return {update(left,top,scale,width,height,survey){
    const d=scale*(window.devicePixelRatio||1);
    const next=new Map(),xx=-left/scale,yy=-top/scale;
    if(width>0&&d>(survey?.29:.41)&&!broken){
      const density=d<=.98?1:d<=1.65?1.75:d<=3.3?3.25:4;
      const x0=Math.max(0,Math.floor(xx/span)),y0=Math.max(0,Math.floor(yy/span));
      const x1=Math.min(Math.ceil(worldWidth/span),Math.ceil((xx+width/scale)/span)),y1=Math.min(Math.ceil(worldHeight/span),Math.ceil((yy+height/scale)/span));
      const entries=[];
      for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){
        const x=i*span,y=j*span,w=Math.min(span,worldWidth-x),h=Math.min(span,worldHeight-y);
        if(!coverage.has(i+','+j))continue;
        if(!survey&&d>=.46&&opaque.has(i+','+j))continue;
        const key=[i,j,density,survey].join('-');
        entries.push([key,{rect:[x,y,w,h],density,survey,distance:Math.hypot(x+w/2-xx-width/(2*scale),y+h/2-yy-height/(2*scale))}]);
      }
      entries.sort((a,b)=>a[1].distance-b[1].distance);for(const [key,tile] of entries)next.set(key,tile);
    }
    wanted=next;
    for(const [key,c] of canvases)if(!wanted.has(key)){c.remove();c.width=c.height=1;canvases.delete(key);}
    if(!wanted.size)return;
    if(!loading)loading=getScene().then(s=>{scene=s;schedule();}).catch(e=>{broken=true;console.error('全島高解像圖層未能載入',e);});
    schedule();
  }};
}
