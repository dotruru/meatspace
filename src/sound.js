// Real recordings (see sfx/SOURCES.md), cut together in assets/sfx.mp3. They follow each slice's real speed.
import {AT} from './sfx.js';const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];let buf=null,late=0,roll=0,last={};
let raw=null;export const preload=()=>raw||(raw=fetch('assets/sfx.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{raw=null;throw e}));
export const load=async c=>{if(!buf)buf=await c.decodeAudioData((await preload()).slice(0));const d=buf.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.35)i++;late=i/buf.sampleRate-.05;if(Math.abs(late)>.04)late=0};
export function desk(c){const out=c.createGain();out.gain.value=1;const k=c.createDynamicsCompressor();k.threshold.value=-10;k.ratio.value=4;k.attack.value=.003;k.release.value=.14;const lim=c.createGain();lim.gain.value=1.15;out.connect(k).connect(lim).connect(c.destination);return{out,lim}}
// one cut: name, time, volume, speed, and optionally only a piece of it (from, length)
const hit=(c,o,n,t,g=1,v=1,from=0,len=0)=>{const[a,d]=AT[n],x=c.createBufferSource(),e=c.createGain(),L=len||d-from;x.buffer=buf;x.playbackRate.value=v;if(len){e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.006);e.gain.setValueAtTime(g,t+L/v-.012);e.gain.linearRampToValueAtTime(0,t+L/v)}else e.gain.value=g;x.connect(e).connect(o);x.start(t,a+late+from,L)};
const other=(k,a)=>{let n;do n=pick(a);while(a.length>1&&n===last[k]);return last[k]=n};
export function play(c,o,t,e){if(!buf)return;switch(e.k){
 case'o':return hit(c,o,e.i==0?'cap':other('o',['open1','open2','open3','open4','open5','open6']),t,.3+.4*Math.min(1,(e.v||0)/5),R(.97,1.06)); // a slice starts to turn
 case'g':return hit(c,o,other('g',['turn1','turn2']),t,.08+.16*Math.min(1,e.v/6),R(.95,1.1)); // and clicks round
 case's':return hit(c,o,'shut',t,.3+.4*Math.min(1,e.v/6),R(1,1.06));
 case't':return hit(c,o,'tick',t,.3,R(.98,1.06));
 case'c':return e.v>0?hit(c,o,'cash',t,.8):hit(c,o,'no',t,.8);
 case'u':return hit(c,o,'pull',t,.4+.4*e.v,1+.5*e.v); // pulling an organ: a ratchet that climbs
 case'y':return hit(c,o,'out',t,1,1.15); // it pops out
 case'z':return hit(c,o,e.i?'set':'land',t,e.i?.25:.4+.5*Math.min(1,e.v)); // and lands
 case'p':{const L=.072;roll=(roll+L)%(AT.print[1]-.2);return hit(c,o,'print',t,1,1,roll,L)}
 case'k':return hit(c,o,'cut',t,.9);
 case'l':return hit(c,o,'set',t,.4+.5*Math.min(1,e.v));
 case'r':return hit(c,o,'paper',t,.5+.5*Math.min(1,e.v),1+.25*e.v,R(0,AT.paper[1]-.12),.07);
 case'x':return hit(c,o,'rip',t,.9)}}
// watches the slices and turns their movement into sounds
export function listener(emit){let t=0;return(ps,dt)=>{t+=dt;let left=1;for(const p of ps){if(p.fixed)continue;const a=Math.abs(p.a),v=Math.abs(p.v),was=p._a||0;p._r=(p._r||0)-dt;
  if(was<.035&&a>=.035&&p._r<=0){emit({t,k:'o',i:p.i,v});p._r=.4}else if(was>=.035&&a<.035&&p._r<=0){emit({t,k:'s',i:p.i,v});p._r=.4}
  p._p=(p._p||0)+v*dt;if(p._p>(p._x||.12)&&v>.3){p._p=0;p._x=.2;if(left-->0)emit({t,k:'g',i:p.i,v})}p._a=a}}}
