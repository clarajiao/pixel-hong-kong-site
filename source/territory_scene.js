/* Decode one surveyed district-sized square. Neighbouring squares share map coordinates,
   a margin of building geometry and the same deterministic drawing materials. */
function createTerritoryScene(geometry,terrain,index,motifs,scale,makeCanvas,gardenArt={}){
  const c=makeCanvas(index.width,index.height),ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(index,0,0);
  const samples=ctx.getImageData(0,0,c.width,c.height);
  const land=makeCanvas(c.width,c.height),ocean=makeCanvas(c.width,c.height);
  const landContext=land.getContext('2d',{willReadFrequently:true}),oceanContext=ocean.getContext('2d');
  landContext.drawImage(terrain,0,0,c.width,c.height);
  const ground=landContext.getImageData(0,0,c.width,c.height),sea=oceanContext.createImageData(c.width,c.height);
  const original=new Uint8ClampedArray(ground.data);
  const base=ctx.createImageData(c.width,c.height),heights=new Uint16Array(c.width*c.height);
  const dry=[238,233,216],water=[135,187,207],outside=[199,205,184],pond=[145,195,208];
  const neighbours=[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]];
  const sand=[224,215,183],shallows=[45,155,172];
  for(let n=0;n<heights.length;n++){
    const i=n*4,packed=samples.data[i+2],kind=packed&7;
    // Extend the colour on both sides of the shoreline; the surveyed polygon will cut the exact shore.
    const waterPixel=kind===0,external=kind===5;
    let landPixel=i;
    if(waterPixel||external){
      const px=n%c.width,py=Math.floor(n/c.width);
      for(const [dx,dy] of neighbours){
        const x=px+dx,y=py+dy;
        if(x<0||y<0||x>=c.width||y>=c.height)continue;
        const q=(y*c.width+x)*4,k=samples.data[q+2]&7;
        if(k>=1&&k<=4){landPixel=q;break;}
      }
    }
    for(let channel=0;channel<3;channel++){
      ground.data[i+channel]=landPixel===i&&(waterPixel||external)?sand[channel]:original[landPixel+channel];
      sea.data[i+channel]=waterPixel||external?original[i+channel]:shallows[channel];
    }
    sea.data[i+3]=255;
    heights[n]=(packed>>3)*32;
    const colour=kind===0?water:kind===5?outside:kind===6?pond:dry;
    base.data[i]=colour[0];base.data[i+1]=colour[1];base.data[i+2]=colour[2];base.data[i+3]=255;
  }
  for(let i=2;i<samples.data.length;i+=4)samples.data[i]=(samples.data[i]&7)*40;
  landContext.putImageData(ground,0,0);oceanContext.putImageData(sea,0,0);
  ctx.putImageData(base,0,0);
  return createIslandScene(geometry,{terrain:land,exterior:ocean,surveyBack:c,sprites:motifs,scale,height:heights,gardenArt},samples,makeCanvas);
}
async function loadGardenArt(geometry,load){
  return Object.fromEntries(await Promise.all((geometry.gardens||[]).map(async g=>[g.id,await load(g.id)])));
}
if(typeof module!=='undefined'&&module.exports)module.exports={createTerritoryScene,loadGardenArt};
