'use strict';
// Each directed service is kept separate so changing branches at Tseung Kwan O
// or Sheung Shui is explicit. Costs rank transfers and stops, not elapsed time.
const trains=(()=>{
 const names={
   ISL:['港島綫','Island','#0876bb'],TWL:['荃灣綫','Tsuen Wan','#d61f35'],
   KTL:['觀塘綫','Kwun Tong','#168638'],TKL:['將軍澳綫','Tseung Kwan O','#8451a0'],
   TML:['屯馬綫','Tuen Ma','#9e5233'],EAL:['東鐵綫','East Rail','#459cd4'],
   TCL:['東涌綫','Tung Chung','#ed8200'],AEL:['機場快綫','Airport Express','#008782'],
   SIL:['南港島綫','South Island','#839814'],DRL:['迪士尼綫','Disneyland Resort','#cb428b']
 };
 const foot={CEN:'HOK',HOK:'CEN',ETS:'TST',TST:'ETS'};
 const edges={};
 for(const [line,stops] of rail.lines){
   for(const seq of [stops,stops.slice().reverse()]){
     seq.forEach((from,i)=>{
       const next=edges[from]??=[];
       // Board any through service. Airport Express is not a local train.
       for(let j=i+1;j<seq.length;j++){
         if(line==='AEL'&&![from,seq[j]].some(k=>k==='AIR'||k==='AWE'))continue;
         next.push({line,to:seq[j],toward:seq.at(-1),seq:seq.slice(i,j+1)});
       }
     });
   }
 }
 for(const [from,to] of Object.entries(foot)){
   edges[from].push({line:'walk',to,seq:[from,to]});
 }
 function plan(from,to){
   if(!edges[from]||!edges[to])return null;
   const queue=[{id:from,path:[],cost:0}],best=new Map([[from,0]]);
   while(queue.length){
     queue.sort((a,b)=>b.cost-a.cost);
     const {id,path,cost}=queue.pop();
     if(id===to)return path;
     if(cost>best.get(id))continue;
     for(const leg of edges[id]){
       const score=cost+(leg.line==='walk'?5:50+leg.seq.length-1);
       if((best.get(leg.to)??Infinity)<=score)continue;
       best.set(leg.to,score);
       queue.push({id:leg.to,path:[...path,leg],cost:score});
     }
   }
   return null;
 }
 return {names,plan};
})();
