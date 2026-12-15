'use strict';
// Fetch independently of the CPU-heavy projection. Only the current viewport
// competes for workers. Keep a bounded set of nearby finished views for panning.
function createDetailRenderer(redraw){
  const web=typeof packedPages!=='undefined'&&packedPages;
  const source=URL.createObjectURL(new Blob(['('+atlasWorker.toString()+')()'],{type:'text/javascript'}));
  const pool=[],cache=new Map(),failed=new Set(),jobs=new Map();
  const desktop=innerWidth>700&&navigator.hardwareConcurrency>=6&&(navigator.deviceMemory||8)>=4;
  const reserve=(desktop?96:24)*1024*1024;
  const connection=navigator.connection;
  function direct(key){
    if(typeof streetPages==='undefined'||!streetPages.has(key)||connection?.saveData)return false;
    if(['slow-2g','2g','3g'].includes(connection?.effectiveType))return false;
    // Use actual transfer times, if available. Browsers can report an
    // initial downlink estimate far below the real connection speed.
    const sample=performance.getEntriesByType('resource').filter(e=>
      e.transferSize>100000&&e.responseEnd>e.responseStart).slice(-4);
    const bytes=sample.reduce((n,e)=>n+e.transferSize,0);
    const ms=sample.reduce((n,e)=>n+e.responseEnd-e.responseStart,0);
    return !ms||bytes/ms>1000;
  }
  const network=desktop?5:3;
  let target=new Map(),busy=0,paused=false;

  function trim(){
    let bytes=0;
    // Offscreen allowance is independent of the number of visible pages.
    for(const [k,item] of cache)if(!target.has(k))bytes+=item.bytes;
    for(const [k,item] of cache){
      if(bytes<=reserve)break;
      if(!target.has(k)){item.bitmap.close?.();bytes-=item.bytes;cache.delete(k)}
    }
  }
  function discard(job){
    jobs.delete(job.key);
    job.controller?.abort();
    job.tag?.remove();
    if(job.worker){job.worker.terminate();busy--}
  }
  function done(job,bitmap,error){
    const {key,worker,scale}=job;
    if(jobs.get(key)!==job){bitmap?.close?.();return}
    jobs.delete(key);
    if(worker){
      busy--;worker.onmessage=worker.onerror=null;
      if(error)worker.terminate();else pool.push(worker);
    }
    if(error){console.error('Detail page',key,error);failed.add(key)}
    if(bitmap){
      cache.get(key)?.bitmap.close?.();
      cache.delete(key);
      cache.set(key,{scale,bitmap,bytes:bitmap.width*bitmap.height*4});
      trim();redraw();
    }
    pump();
  }
  function render(job){
    const worker=job.worker=pool.pop()||new Worker(source);
    busy++;
    worker.onmessage=e=>done(job,e.data.bitmap,e.data.error);
    worker.onerror=e=>done(job,null,e.message);
    const {key,scale,bytes,base,model}=job;
    worker.postMessage({key,scale,bytes,base,model},bytes?[bytes]:[]);
    job.bytes=job.base=job.model=null;
  }
  async function load(job){
    const key=job.key;
    const controller=job.controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const file=job.direct?'tiles/'+key+'.webp':'pack/'+key+'.bin';
      const response=await fetch(file,{signal:controller.signal,priority:'high'});
      if(!response.ok)throw Error('HTTP '+response.status);
      if(job.direct){
        // Match the offline WebP decoding and canvas sampling path.
        const image=new Image();
        image.decoding='async';
        image.src=URL.createObjectURL(await response.blob());
        try{await image.decode()}finally{URL.revokeObjectURL(image.src)}
        if(image.naturalWidth!==2304||image.naturalHeight!==2304)throw Error('Invalid street image');
        done(job,image);
      }else{
        job.bytes=await response.arrayBuffer();
        if(jobs.get(key)===job){job.ready=true;pump()}
      }
    }catch(error){
      if(jobs.get(key)!==job)return;
      // The exact same scene can always be drawn from its map packet.
      if(job.direct){job.direct=false;load(job)}
      else if(++job.retries<3)setTimeout(()=>{if(jobs.get(key)===job)load(job)},250*job.retries);
      else done(job,null,error);
    }finally{clearTimeout(timeout)}
  }
  globalThis.pixelPage=(key,base,model)=>{
    const job=jobs.get(key);
    if(job){job.base=base;job.model=model;job.ready=true;pump()}
  };
  function start(item){
    const {key,scale}=item;
    const job={key,scale,ready:!detailed.has(key),retries:0};
    jobs.set(key,job);
    if(job.ready)return;
    if(web){
      job.direct=scale===6&&direct(key);
      load(job);
    }else{
      const tag=job.tag=document.createElement('script');
      tag.src='detail/'+key+'.js';
      tag.onload=()=>tag.remove();
      tag.onerror=()=>{tag.remove();done(job,null,'File not found')};
      document.head.append(tag);
    }
  }
  function needed(item){
    return !failed.has(item.key)&&!(cache.get(item.key)?.scale>=item.scale);
  }
  function pump(){
    if(paused)return;
    for(const item of target.values()){
      if(!needed(item))continue;
      const slots=desktop?(item.scale===6?2:3):1;
      if(!jobs.has(item.key)&&jobs.size<(web?network:slots))start(item);
      const job=jobs.get(item.key);
      if(job?.ready&&!job.worker&&busy<slots)render(job);
    }
  }
  function update(list,hold=false){
    paused=hold;
    list.sort((a,b)=>a.distance-b.distance);
    target=new Map(list.map(p=>[p.key,p]));
    for(const job of jobs.values()){
      const next=target.get(job.key);
      if(!next)discard(job);
      else if(!job.worker)job.scale=Math.max(job.scale,next.scale);
    }
    for(const key of failed)if(!target.has(key))failed.delete(key);
    trim();pump();
  }
  if(web)addEventListener('online',()=>{failed.clear();redraw()});
  return {update,get(key){
    const hit=cache.get(key);
    if(hit){cache.delete(key);cache.set(key,hit);return hit.bitmap}
  },get loading(){return jobs.size>0||[...target.values()].some(needed)},
  get count(){return [...target.keys()].filter(k=>cache.has(k)).length},get missing(){return [...failed]}};
}
