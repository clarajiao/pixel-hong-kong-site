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
   }
   if(demo){
     // Original four-bar motif with a quiet plucked overtone.
     const notes=scene==='tram'
       ? [64,71,76,73,71,68,66,68,69,73,76,80,76,73,71,69,68,71,75,78,76,71,68,66,64,68,71,73,71,68,66,64]
       : [62,66,69,76,74,69,66,64,59,62,69,71,76,78,76,71,57,61,64,69,73,71,69,64,55,59,66,69,71,74,78,74];
     for(let j=0;j<60;j++){
       const f=440*2**((notes[j%32]-69)/12),at=t+j*.5+(scene==='tram'&&j%2?.08:0);
       tone(music,f,at,2.2,.15);
       tone(music,f*2.008,at,.74,.029);
       if(!(j%4))tone(music,f/2,at,3.5,.118,.05);
     }
     room.gain.setValueAtTime(.09,t+25);room.gain.linearRampToValueAtTime(1,t+30);
     music.gain.setValueAtTime(1,t+25);music.gain.linearRampToValueAtTime(0,t+30);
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
