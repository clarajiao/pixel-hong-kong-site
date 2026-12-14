function atlasAsset(id){
  return pictures.files?.[id] || document.getElementById(id).textContent;
}

async function atlasGeometry(id){
  let bytes;
  if(pictures.files){
    const response=await fetch(atlasAsset(id));
    if(!response.ok)throw new Error('Map geometry HTTP '+response.status);
    bytes=new Uint8Array(await response.arrayBuffer());
  }else{
    const raw=atob(atlasAsset(id));
    bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
  }
  const blob=new Blob([bytes]);
  // Some static hosts deliver .gz data already decoded via Content-Encoding.
  if(bytes[0]===0x1f&&bytes[1]===0x8b)
    return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).json();
  return JSON.parse(await blob.text());
}
