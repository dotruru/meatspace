// Paying out: the slices shut, the printer pops up and pushes the body off the screen, prints, and you pull the receipt out of it.
import {receipt,card,odds,preload} from './receipt.js';import {text} from './money.js';
// printer.webp is a crop (230..1170 x 90..740) of a 1400-wide photo; these are in that photo's units
const P={x:230,y:90,w:940,bar:324,foot:697,mid:700.5,paper:488,led:[894,585]},$=q=>document.querySelector(q),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeSlip({shop,emit,wake,now,shut,reopen,body,after,reset}){const box=$('#slip'),gate=$('#gate'),mach=$('#mach'),led=$('#led'),say=$('#said'),take=$('#take');
 let st='',c=null,pic=null,busy=false,g={},T=0,row=0,fed=0,from=0,fresh=false,nudge=0,auto=0,ticks=0,grab=null;
 // my/mv printer height, sq squash, jx shake, k how far the receipt has come to you, ox/oy where your hand holds it, tilt
 let my=0,mv=0,sq=0,sv=0,jx=0,jv=0,k=0,kv=0,ox=0,oy=0,ovx=0,ovy=0,tilt=0,tv=0,up=0,uv=0,wob=0,wv=0,drop=0,air=false;
 const words=()=>{const n=shop.basket().length;return`AGI is here so i sold ${n} part${n==1?'':'s'} of myself for ${text(shop.total())}. survival odds: ${odds(shop.alive())}.`};
 const by='made by <a href="https://x.com/arukanism" target=_blank rel=noopener>@arukanism</a> · <a href="https://github.com/dotruru" target=_blank rel=noopener>github</a>',note=t=>{if(t)say.textContent=t;else say.innerHTML=by},blob=()=>new Promise(r=>pic.toBlob(r,'image/png')),name='meatspace-receipt.png',here=location.origin+location.pathname;
 const layout=()=>{if(!c)return;const W=innerWidth,H=innerHeight,r=c.height/c.width,tray=96*Math.max(1,+getComputedStyle(document.body).getPropertyValue('--u')||1),hw=Math.min((H-tray-36)/r,W-32,H*.56),pw=Math.min(W*.64,H*.36),u=pw/P.paper,bar=H-(P.foot-P.bar)*u-Math.min(24,H*.03);g={W,H,r,hw,pw,u,bar,ph:pw*r,out:H-bar+(P.bar-P.y)*u+20,thr:clamp(H*.15,70,130),hy:(H-tray)/2+4};c.style.width=hw+'px';c.style.height=hw*r+'px';const X=W/2-(P.mid-P.x)*u,Y=bar-(P.bar-P.y)*u;mach.style.cssText=`width:${P.w*u}px;left:${X}px;top:${Y}px`;led.style.cssText=`left:${X+(P.led[0]-P.x)*u}px;top:${Y+(P.led[1]-P.y)*u}px;width:${66*u}px;height:${66*u}px`;take.style.cssText=`left:${W/2-pw*.16}px;top:${bar+(P.foot-P.bar)*u*.36}px`;place()};
 const place=()=>{const{W,H,r,hw,pw,bar,hy,ph}=g,y=my-up,mt=`translate(${jx.toFixed(2)}px,${y.toFixed(2)}px)`;mach.style.transform=`${mt} scale(${(1+sq*.45).toFixed(4)},${(1-sq).toFixed(4)})`;led.style.transform=`${mt} translate(-50%,-50%)`;take.style.transform=`${mt} translateX(-50%)`;
  const s0=pw/hw,s=s0+(1-s0)*k,free=k>0,st1=free?0:up*.35,rot=tilt+-1.1*k,a=rot*Math.PI/180,cy0=bar+(free?0:y)-ph*fed+ph/2-st1/2,cy=cy0+(hy-cy0)*k+oy+drop,cx=W/2+(free?0:jx)+ox+Math.sin(a)*ph/2*(1-Math.min(1,k));
  c.style.transform=`translate(${(cx-hw/2).toFixed(2)}px,${(cy-hw*r/2).toFixed(2)}px) perspective(1400px) scale(${s.toFixed(4)},${(s*(1+st1/ph)).toFixed(4)}) rotateX(${((1-Math.min(1,k))*(5+wob)).toFixed(2)}deg) rotate(${rot.toFixed(2)}deg)`;
  gate.style.clipPath=free?'none':`inset(0 0 ${Math.max(0,H-bar-y).toFixed(2)}px 0)`};
 // the printer is a real object: it falls, lands and bounces
 const fall=dt=>{if(!air)return;mv+=3800*dt;my+=mv*dt;if(my>=0&&mv>0){my=0;emit('l',mv/600);sv+=mv*.0052;mv*=-.24;if(mv>-70){mv=0;air=false}}};
 const rip=()=>{st='take';T=0;k=.0001;kv=1.2;my=-up;mv=0;air=true;up=uv=0;auto=0;tv+=tilt*2;emit('x',1);box.classList.remove('wait')};
 const close=f=>{if(st!='held'&&st!='take')return;if(f)reset();fresh=f===true;st='out';T=0;grab=null;box.classList.remove('done','wait')};
 const quit=()=>{st='';box.className='';body(0);document.body.classList.remove('paying');reopen(fresh);after()};
 async function print(){if(busy||st)return;busy=true;wake();try{c=await receipt(shop.basket(),shop.alive(),now())}catch(e){busy=false;console.error(e);return}pic=card(c);c.setAttribute('role','img');c.setAttribute('aria-label',words());gate.replaceChildren(c);note('');T=row=fed=from=k=kv=ox=oy=ovx=ovy=tilt=tv=up=uv=wob=wv=sq=sv=jx=jv=mv=drop=auto=ticks=0;air=false;fresh=false;grab=null;st='in';my=1e4;layout();my=g.out;place();box.className='on';document.body.classList.add('paying');shut();busy=false}
 $('#print').onclick=print;$('#print').onpointerenter=preload;addEventListener('resize',layout);
 box.onpointerdown=e=>{if(grab||(st!='wait'&&st!='held'&&st!='take')||(e.target.closest('button,a')&&e.target!=take))return;wake();grab={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,far:0};try{box.setPointerCapture(e.pointerId)}catch{}box.classList.add('grab');ticks=0};
 box.onpointermove=e=>{if(!grab||e.pointerId!=grab.id)return;grab.dx=e.clientX-grab.x;grab.dy=e.clientY-grab.y;grab.far=Math.max(grab.far,Math.hypot(grab.dx,grab.dy))};
 const let_go=e=>{if(!grab||e.pointerId!=grab.id)return;if(st=='wait'&&grab.far<7&&e.type=='pointerup')auto=.0001;grab=null;box.classList.remove('grab')};box.onpointerup=let_go;box.onpointercancel=let_go;take.onclick=()=>{if(st=='wait'&&!auto)auto=.0001};
 // copy the picture itself, so it can be pasted straight into a post. The blob goes in as a promise: Safari only allows the copy inside the tap
 const copy=()=>navigator.clipboard.write([new ClipboardItem({'image/png':blob()})]);
 $('#copy').onclick=async()=>{try{await copy();note('picture copied. paste it into your post.')}catch{note('copying did not work here. use save.')}};
 $('#save').onclick=async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(await blob());a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);note('saved.')};
 // phones: the share sheet takes the picture straight into the X app. computers: X cannot receive a picture from a link, so it is copied and you paste it.
 const post=$('#share'),touch=navigator.canShare&&matchMedia('(hover:none)').matches;post.textContent=touch?'share':'post on X';
 post.onclick=async()=>{try{if(touch){const f=new File([await blob()],name,{type:'image/png'});if(!navigator.canShare({files:[f]}))throw 0;await navigator.share({files:[f],text:words()+' '+here})}else{await copy();note('picture copied. paste it into your post.');const w=window.open('https://x.com/intent/post?text='+encodeURIComponent(words())+'&url='+encodeURIComponent(here),'_blank');if(w)w.opener=null;else note('picture copied. open X and paste it.')}}catch(e){if(e&&e.name=='AbortError')return;note('that did not work here. use save.')}};
 $('#close').onclick=()=>close();$('#again').onclick=()=>close(true);addEventListener('keydown',e=>{if(e.key=='Escape')close()});
 const spring=(x,v,to,s,d,dt)=>{v+=((to-x)*s-v*d)*dt;return[x+v*dt,v]};
 return{open:()=>!!st,state:()=>st,step(dt){if(!st)return;T+=dt;[wob,wv]=spring(wob,wv,0,160,9,dt);[sq,sv]=spring(sq,sv,0,620,20,dt);[jx,jv]=spring(jx,jv,0,2600,34,dt);fall(dt);const lit=st=='feed'?T<.045:true;led.style.opacity=st=='feed'&&lit?1:st=='wait'?.5+.5*Math.sin(T*7):0;
  if(st=='in'){const t0=.36,rise=.36,q=clamp((T-t0)/rise,0,1);if(!air&&my>0){const a=rise*560/g.out;my=g.out*(1-(a*q+(1-a)*(1-(1-q)**2)));body(-(g.out-my)/g.out*g.H*1.06);if(q>=1){my=-.01;mv=-560;air=true}}else if(!air&&my===0){st='settle';T=0}}
  else if(st=='settle'){if(T>.3){st='feed';T=0;emit('p',1)}}
  else if(st=='feed'){const to=c.rows[row],need=.016+(to-from)*1.2,q=Math.min(1,T/need);fed=from+(to-from)*q;if(T>=need+.05){from=to;row++;T=0;wv+=15;jv+=(row%2?1:-1)*95;if(row>=c.rows.length){st='cut';fed=1}else emit('p',1)}}
  else if(st=='cut'){if(T>.24){st='wait';T=0;nudge=1.5;wv-=70;sv+=1.1;emit('k',1);box.classList.add('wait');take.focus({preventScroll:true})}}
  else if(st=='wait'){let d=0,dx=0;if(grab){dx=grab.dx;d=Math.hypot(dx,grab.dy);nudge=T+1.8}else if(auto){auto+=dt/.26;d=g.thr*1.04*Math.min(1,auto)**1.6}else if(T>nudge){nudge=T+1.8;uv+=190}
   const want=24*(1-Math.exp(-d/(g.thr*.75)));[up,uv]=spring(up,uv,want,d?900:260,d?48:13,dt);[tilt,tv]=spring(tilt,tv,clamp(dx/g.thr*5,-7,7),420,24,dt);const n=Math.floor(d/(g.thr/7));if(n>ticks)emit('r',d/g.thr);ticks=n;if(d>=g.thr)rip()}
  else if(st=='take'||st=='held'){[k,kv]=spring(k,kv,1,90,14,dt);k=Math.max(.0001,k);const tx=grab?grab.dx*.6:0,ty=grab?grab.dy*.6:0;[ox,ovx]=spring(ox,ovx,tx,grab?420:130,grab?34:11,dt);[oy,ovy]=spring(oy,ovy,ty,grab?420:130,grab?34:11,dt);[tilt,tv]=spring(tilt,tv,clamp(ovx*.011,-13,13),150,10,dt);
   if(st=='take'){if(!air&&T>.5){const q=Math.min(1,(T-.5)/.3);my=g.out*q*q}if(T>.6)box.classList.add('done');if(T>.95){st='held';my=g.out}}}
  else if(st=='out'){const q=Math.min(1,T/.36),b=clamp((T-.16)/.5,0,1);drop=g.H*1.15*q*q;tilt+=26*dt;body(-g.H*1.06*(1-b)**3);if(b>=1)return quit()}
  place()}}}
