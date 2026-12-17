'use strict';
// All sounds are generated locally. Nothing is streamed from music services.
function makeHarbourAudio(){
 let audio,master,timer;
 const state={on:false,scene:'sea',stop,play};
 function stop(){
   state.on=false;clearInterval(timer);
   if(!audio)return;
   const previous=audio;
   master.gain.setTargetAtTime(0,audio.currentTime,.035);
   setTimeout(()=>previous.close(),240);audio=null;
 }
 function play(scene,demo){
   stop();
   const ac=audio=new AudioContext();
   ac.resume();state.on=true;state.scene=scene;
   master=ac.createGain();master.gain.value=.55;master.connect(ac.destination);
   const t=ac.currentTime;
   function bus(){const g=ac.createGain();g.connect(master);return g}
   const room=bus(),music=bus();
   room.gain.setValueAtTime(0,t);
   room.gain.linearRampToValueAtTime(demo?.09:1,t+.8);
   function tone(target,freq,start,len,level,duration=.018){
     const osc=ac.createOscillator(),env=ac.createGain();
     osc.frequency.value=freq;
     env.gain.setValueAtTime(0,start);
     env.gain.linearRampToValueAtTime(level,start+duration);
     env.gain.exponentialRampToValueAtTime(.0001,start+len);
     osc.connect(env).connect(target);osc.start(start);osc.stop(start+len+.03);
     return osc;
   }
   if(demo){
     // Original four-bar motif with a quiet plucked overtone.
     const notes=scene==='tram'
       ? [64,71,76,73,71,68,66,68,69,73,76,80,76,73,71,69,68,71,75,78,76,71,68,66,64,68,71,73,71,68,66,64]
       : [62,66,69,76,74,69,66,64,59,62,69,71,76,78,76,71,57,61,64,69,73,71,69,64,55,59,66,69,71,74,78,74];
     // Queue the next phrase on the audio clock while this one is playing.
     function phrase(start){
       for(const [j,note] of notes.entries()){
         const f=440*2**((note-69)/12),at=start+j*.5+(scene==='tram'&&j%2?.08:0);
         const pluck=tone(music,f,at,2.2,.15);
         tone(music,f*2.008,at,.74,.029);
         if(!(j%4))tone(music,f/2,at,3.5,.118,.05);
         if(j===0)pluck.onended=()=>{
           if(audio===ac)phrase(Math.max(start+notes.length*.5,ac.currentTime));
         };
       }
     }
     phrase(t);
   }
   const src=ac.createBufferSource();
   src.buffer=ac.createBuffer(1,ac.sampleRate*8,ac.sampleRate);
   const data=src.buffer.getChannelData(0);
   for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;
   const filter=ac.createBiquadFilter(),wash=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
   filter.type='lowpass';filter.frequency.value=scene==='sea'?820:415;
   lfo.frequency.value=scene==='sea'?.157:.081;depth.gain.value=.129;wash.gain.value=.216;
   lfo.connect(depth).connect(wash.gain);lfo.start();
   src.loop=true;src.connect(filter).connect(wash).connect(room);src.start();
   if(scene==='sailing'||scene==='forest'){
     // Independent swells in the low wake, foamy crest and higher wind band.
     filter.frequency.value=530;lfo.frequency.value=.17;
     function breeze(freq,q,volume,rate,depth){
       const band=ac.createBiquadFilter(),gain=ac.createGain();
       const wave=ac.createOscillator(),range=ac.createGain();
       band.type='bandpass';band.frequency.value=freq;band.Q.value=q;
       gain.gain.value=volume;wave.frequency.value=rate;range.gain.value=depth;
       wave.connect(range).connect(gain.gain);wave.start();
       src.connect(band).connect(gain).connect(room);
     }
     if(scene==='forest'){
       // Slower canopy gusts and independent bands of rustling leaves.
       filter.frequency.value=350;lfo.frequency.value=.075;
       wash.gain.value=.16;depth.gain.value=.075;
       breeze(980,.72,.046,.12,.036);
       breeze(3200,.8,.025,.197,.019);
       breeze(5700,1.3,.012,.057,.011);
       function chatter(){
         const pitch=1850+Math.random()*680;
         for(let j=0;j<2+Math.floor(Math.random()*3);j++){
           const start=ac.currentTime+.95+j*.17+Math.random()*.06;
           const hz=pitch*(1+Math.random()*.24);
           const call=tone(room,hz,start,.17,.011,.032);
           call.frequency.setValueAtTime(hz,start);
           call.frequency.exponentialRampToValueAtTime(hz*1.32,start+.055);
           call.frequency.exponentialRampToValueAtTime(hz*.89,start+.14);
         }
         timer=setTimeout(chatter,3800+Math.random()*6100);
       }
       chatter();return;
     }
     breeze(1250,.7,.056,.194,.045);
     breeze(360,.92,.14,.069,.075);
     breeze(3100,.55,.019,.133,.016);
     const engine=ac.createOscillator(),motor=ac.createGain();
     engine.frequency.value=62;motor.gain.value=.021;
     engine.connect(motor).connect(room);engine.start();
     function birds(){
       for(const delta of [0,.33+Math.random()*.15]){
         const start=ac.currentTime+1+delta,base=1050+Math.random()*270;
         const call=ac.createOscillator(),level=ac.createGain();
         call.frequency.setValueAtTime(base,start);
         call.frequency.exponentialRampToValueAtTime(base*1.37,start+.08);
         call.frequency.exponentialRampToValueAtTime(base*.86,start+.27);
         level.gain.setValueAtTime(0,start);
         level.gain.linearRampToValueAtTime(.019,start+.055);
         level.gain.exponentialRampToValueAtTime(.0001,start+.28);
         call.connect(level).connect(room);call.start(start);call.stop(start+.3);
       }
     }
     birds();timer=setInterval(birds,9000+Math.random()*4500);
     return;
   }
   function signal(){
     const at=ac.currentTime+.4;
     if(scene==='tram')for(const delta of [0,.29]){
       tone(room,922,at+delta,1.04,.12);tone(room,1448,at+delta,.5,.06);
     }
     else for(const f of [179,225,268])tone(room,f,at,3.6,.075,.55);
   }
   signal();timer=setInterval(signal,scene==='sea'?16400:10600);
 }
 return state;
}
