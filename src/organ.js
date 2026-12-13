// One organ at a time: it stretches while you pull, pops out of the body, and lands alone on white with its price.
import {money} from './money.js';
const $=q=>document.querySelector(q),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),HAVE='heart lung liver kidney brain eye gut pancreas teeth marrow fat skin'.split(' '),pics={};
const pic=k=>pics[k]||(pics[k]=[k,k+'-s'].map(n=>{const i=new Image;i.src=`assets/o/${n}.webp`;i.alt='';i.draggable=false;i.decode?.().catch(()=>{});return i}));
export const preload=()=>HAVE.forEach(pic);
export function makeOrgan({emit,fade,done,size}){const box=$('#one'),hold=$('#hold'),name=$('#what'),note=$('#note'),price=money($('#price'),(k,v)=>emit(k,k=='t'?v:good?1:-1));const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // z is the height above the table (1 in the air, 0 resting); q how far it has come from the body to the middle
 let st='',T=0,k='',good=true,x0=0,y0=0,dx=0,dy=0,x=0,y=0,vx=0,vy=0,s=0,vs=0,r=0,vr=0,z=0,vz=0,hits=0,sq=0,vq=0,f=0,ticks=0,auto=0,drop=0,vd=0,from=0,then=null,item=null,g={};
 const spring=(p,v,to,a,d,dt)=>{v+=((to-p)*a-v*d)*dt;return[p+v*dt,v]},layout=()=>{g=size();hold.style.width=hold.style.height=g.d+'px'};
 const show=key=>{k=key;const[a,b]=pic(k);hold.replaceChildren(b,a);layout();box.className='on'};
 const place=()=>{const[a,b]=pic(k),c=s*(1+.1*z);hold.style.transform=`translate(${(x-g.d/2).toFixed(2)}px,${(y-g.d/2+drop).toFixed(2)}px)`;a.style.transform=`translateY(${(-z*g.d*.05).toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${(c*(1+sq*.5)).toFixed(4)},${(c*(1-sq)).toFixed(4)})`;b.style.transform=`translate(${(z*g.d*.03).toFixed(2)}px,${(z*g.d*.07).toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${(s*(1+.1*z)).toFixed(4)})`;b.style.opacity=clamp(st=='pull'||st=='back'?0:(1-z*.75)*f*(drop?1-drop/g.H*3:1),0,1).toFixed(3)};
 const out=()=>{st='fly';T=0;hits=0;z=1;vz=0;vs+=5;vr+=clamp(dx,-60,60)*3+(dx<0?-90:90);emit('y',1);const it=then();item=it;name.textContent=it.name;note.textContent=it.note;good=it.price>0;price.set(null);price.clear();if(calm){x=g.x;y=g.y;s=1;z=0;r=0}};
 return{open:()=>!!st,state:()=>st,layout:()=>{if(st){layout();if(st=='rest'){x=g.x;y=g.y}place()}},
  // press on a part: nothing shows until the finger really pulls
  grab(key,px,py,sell){if(st)return false;then=sell;x0=x=px;y0=y=py;dx=dy=vx=vy=r=vr=sq=vq=z=vz=f=drop=vd=ticks=auto=0;s=.16;vs=0;st='pull';T=0;show(key);from=.24;place();return true},
  pull(ax,ay){if(st=='pull'&&!auto){dx=ax;dy=ay}},
  letGo(){if(st=='pull'&&!auto){st='back';T=0}},
  tap(key,px,py,sell){if(this.grab(key,px,py,sell)){auto=.0001;dy=0}},
  next(){if(st=='rest'&&T>.35||st=='fly'&&T>.75){st='gone';T=0;vd=-260;box.classList.remove('say')}},
  step(dt){if(!st)return;T+=dt;price.step(dt);const need=g.need;
   if(st=='pull'){if(auto){auto+=dt/.17;dy=-need*1.02*Math.min(1,auto)**2}const d=Math.hypot(dx,dy),e=1-Math.exp(-d/(need*.8)),a=d||1;[x,vx]=spring(x,vx,x0+dx/a*e*need*.5,900,46,dt);[y,vy]=spring(y,vy,y0+dy/a*e*need*.5,900,46,dt);[s,vs]=spring(s,vs,from+.14*e,500,34,dt);r=Math.sin(T*46)*2.4*e*e+clamp(dx*.06,-6,6);sq=-.16*e;const n=Math.floor(d/(need/6));if(n>ticks&&n<6)emit('u',d/need);ticks=n;if(d>=need)out()}
   else if(st=='back'){[x,vx]=spring(x,vx,x0,520,20,dt);[y,vy]=spring(y,vy,y0,520,20,dt);s+=(0-s)*Math.min(1,dt*16);sq*=.8;if(T>.28){st='';box.className='';return}}
   else if(st=='fly'||st=='rest'){[x,vx]=spring(x,vx,g.x,105,17,dt);[y,vy]=spring(y,vy,g.y,105,17,dt);[s,vs]=spring(s,vs,1,120,17,dt);[r,vr]=spring(r,vr,0,90,9,dt);[sq,vq]=spring(sq,vq,0,520,17,dt);f=Math.min(1,f+dt/.22);fade(f);
    if(st=='fly'&&T>.3){vz-=34*dt;z+=vz*dt;if(z<=0&&vz<0){const v=-vz;z=0;hits++;emit('z',clamp(v/8,.1,1),hits>1);vq+=v*.42;if(hits==1){box.classList.add('say');price.set(item.price)}vz=v>2?v*.3:0;if(!vz){st='rest';T=0}}}
    if(st=='rest'&&T>(good?2.6:3.6))this.next()}
   else if(st=='gone'){vd+=5200*dt;drop+=vd*dt;r+=40*dt;if(T>.16){f=Math.max(0,f-dt/.26);fade(f)}if(drop>g.H&&f<=0){st='';box.className='';done();return}}
   place()}}}
