'use strict';
// The deep zoom layer is drawn from local triangles and vector features.
// Queue only the visible pages. Previous frames stay on screen until the
// requested level arrives, and discarded ImageBitmaps release their memory.
function createDetailRenderer(redraw){
  const source=URL.createObjectURL(new Blob(['('+atlasWorker.toString()+')()'],{type:'text/javascript'}));
  const pool=[],cache=new Map(),failed=new Set(),waiting=new Map();
  const slots=Math.min(navigator.hardwareConcurrency>=6&&innerWidth>700?2:1,2);
  let target=new Map(),timer=0,busy=0;
  function take(job,base='',model=''){
    const {key,scale}=job;
    if(!target.has(key)){done(job);return}
    job.worker.postMessage({key,scale,base,model});
  }
  function done(job,bitmap=null,error=null){
    const {key,scale,worker}=job;
    if(error){console.error('Detail page',key,error);failed.add(key)}
    waiting.delete(key);busy--;
    if(bitmap&&target.has(key)){
      cache.get(key)?.bitmap.close();
      cache.set(key,{scale,bitmap});
      redraw();
    }else bitmap?.close();
    pool.push(worker);pump();
  }
  globalThis.pixelPage=(key,base,model)=>{
    const job=waiting.get(key);
    if(job)take(job,base,model);
  };
  function start(worker,item){
    const job={...item,worker};
    waiting.set(job.key,job);busy++;
    worker.onmessage=e=>done(job,e.data.bitmap,e.data.error);
    worker.onerror=e=>done(job,null,e.message);
    if(!detailed.has(job.key)){take(job);return}
    if(typeof packedPages!=='undefined'&&packedPages){
      const url=new URL('pack/'+job.key+'.bin',document.baseURI).href;
      worker.postMessage({key:job.key,scale:job.scale,url});
      return;
    }
    const tag=document.createElement('script');
    tag.src='detail/'+job.key+'.js';
    tag.onload=()=>tag.remove();
    tag.onerror=()=>{tag.remove();done(job,null,'File not found')};
    document.head.append(tag);
  }
  function pump(){
    for(const item of target.values()){
      if(!pool.length)return;
      if(waiting.has(item.key)||failed.has(item.key)||cache.get(item.key)?.scale>=item.scale)continue;
      start(pool.pop(),item);
    }
  }
  function update(list){
    list.sort((a,b)=>a.distance-b.distance);
    target=new Map(list.map(p=>[p.key,p]));
    for(const [key,entry] of cache)if(!target.has(key)){entry.bitmap.close();cache.delete(key)}
    if(!list.length){clearTimeout(timer);timer=0;return}
    while(pool.length+busy<slots)pool.push(new Worker(source));
    if(!timer)timer=setTimeout(()=>{timer=0;pump()},65);
  }
  return {update,get:key=>cache.get(key)?.bitmap,
    get loading(){return busy>0||[...target.values()].some(t=>!failed.has(t.key)&&!(cache.get(t.key)?.scale>=t.scale))},
    get count(){return cache.size},get missing(){return [...failed]}};
}
