// The receipt, drawn like an old supermarket till slip. All layout numbers are for a paper 380 units wide.
// Type: Merchant Copy by S. John Ross (free for non-commercial use only). Name: Archivo Expanded.
const W=380,K=3,L0=28,R0=24,INK='#262038',SIGN='#24214f',FS=22.5,CODES=[101,1056,1406,1548,1550,2037,2115,3052,3067,4011,4103,4180,4206,4311,4590];let ready=null;
const img=async u=>{const i=new Image;i.src=u;await i.decode();return i},prep=()=>ready||(ready=(async()=>{for(const[n,f]of[['Till','till'],['Sign','sign']]){const x=new FontFace(n,`url(assets/${f}.ttf)`);await x.load();document.fonts.add(x)}return Promise.all([img('assets/paper.webp'),img('assets/wear.webp')])})());export const preload=()=>prep().catch(()=>{ready=null});
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
export {pct as odds} from './money.js';import {pct as odds,text} from './money.js';const cash=v=>text(v).replace('−','-');
export const verdict=s=>s<=0?'YOU DIED RICH':s>=.995?'YOU WILL BE FINE':s>=.9?'YOU WILL PROBABLY BE FINE':'GOOD LUCK';
// items: [{name, price}]. The canvas gets .rows: how far the paper has fed after each line, 0..1
export async function receipt(items,survival,now=new Date){const[paper,wear]=await prep(),total=items.reduce((a,b)=>a+b.price,0),no=String((Math.round(Math.abs(total)*100)+items.length*7919)%1e5).padStart(5,'0');
 const L=[],t=(h,o={})=>L.push({h,...o}),mid=(s,h=17.4,k=1)=>t(h,{mid:s,k}),pair=(a,b,x=0)=>t(17.9,{a,b,x});
 const day=now.toLocaleDateString('en-US',{month:'short',day:'numeric'}).toUpperCase()+" '"+String(now.getFullYear()).slice(2),hour=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s/g,' ');
 t(34);t(37,{sign:'MEATSPACE'});t(20);mid('STORE MGR. A. I.');t(17.4);mid('THANK YOU FOR SELLING');mid('YOUR PARTS');t(10);pair(no,`${day}  ${hour}`);t(14);
 items.forEach((i,n)=>t(17.9,{q:String(CODES[n%15]),a:i.name.toUpperCase(),b:cash(i.price).replace('$',''),x:58}));t(7);
 pair('**** TOTAL',cash(total),38);pair('**** SURVIVAL',odds(survival),38);t(24,{rule:1});pair('REASON FOR SALE','AI',38);pair('REFUNDS','NONE',38);t(17.4);
 mid('YOUR CASHIER TODAY WAS');t(6);mid('ALSO AI');t(17.4);mid(verdict(survival));t(17.4);pair('TWITTER','@ARUKANISM',38);pair('GITHUB','DOTRURU',38);t(17.4);mid('A JOKE. SELLING ORGANS IS ILLEGAL.',17.4,.84);t(40);
 const H=Math.ceil(L.reduce((a,l)=>a+l.h,0)),[c,g]=make(W*K,H*K);g.scale(K,K);g.imageSmoothingQuality='high';
 // paper: its top half and its bottom half, faded into each other
 {const s=W/paper.width,cut=Math.round(H*.6),f=30,[b,x]=make(W*K,H*K);x.scale(K,K);x.imageSmoothingQuality='high';x.drawImage(paper,0,H-paper.height*s,W,paper.height*s);x.globalCompositeOperation='destination-in';let q=x.createLinearGradient(0,cut-f,0,cut);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,W,H);
  g.save();g.beginPath();g.rect(0,0,W,cut);g.clip();g.drawImage(paper,0,0,W,paper.height*s);g.restore();g.drawImage(b,0,0,W,H)}
 g.globalCompositeOperation='source-atop';g.textBaseline='alphabetic';let y=0;const rows=[];
 const put=(s,X,by,al,max,k=1)=>{g.font=`${FS*k}px Till`;g.textAlign=al;const w=g.measureText(s).width;g.save();g.translate(X,by);if(w>max)g.scale(max/w,1);g.fillStyle=g.strokeStyle=INK;g.lineWidth=.2;g.fillText(s,0,0);g.strokeText(s,0,0);g.restore();return Math.min(w,max)};
 g.font=`${FS}px Till`;const cap=g.measureText('H').actualBoundingBoxAscent;
 for(const l of L){const by=y+l.h/2+cap*(l.k||1)/2;
  if(l.sign){const w=224,h=l.h,[b,x]=make(w*K,h*K);x.scale(K,K);x.fillStyle=SIGN;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';x.font='27px Sign';x.textAlign='center';const m=x.measureText(l.sign),k=(w-20)/m.width;x.save();x.translate(w/2,h/2+m.actualBoundingBoxAscent*k/2);x.scale(k,k);x.fillText(l.sign,0,0);x.restore();x.drawImage(wear,0,0,w,h);g.save();g.translate(W/2,y+h/2);g.rotate(.007);g.drawImage(b,-w/2,-h/2,w,h);g.restore();rows.push((y+h/2)/H)}
  else if(l.rule){g.strokeStyle=INK;g.lineWidth=1.3;g.setLineDash([4.2,2.4]);g.beginPath();g.moveTo(L0,y+l.h/2);g.lineTo(W-R0,y+l.h/2);g.stroke();g.setLineDash([])}
  else if(l.mid)put(l.mid,W/2+1,by,'center',W-L0-R0,l.k);
  else if(l.a){if(l.q)put(l.q,L0+32,by,'right',34);const w=put(l.b,W-R0,by,'right',220);put(l.a,L0+l.x,by,'left',W-L0-R0-l.x-w-8)}
  y+=l.h;rows.push(Math.min(1,y/H))}
 rows[rows.length-1]=1;c.rows=rows;return c}
// the picture people share, 4:5: the receipt on white
export function card(r,w=1080,h=1350){const[c,g]=make(w,h);g.fillStyle='#fff';g.fillRect(0,0,w,h);const k=Math.min((h-84)/r.height,(w-120)/r.width);g.translate(w/2,h/2-4);g.rotate(-.012);g.imageSmoothingQuality='high';g.shadowColor='rgba(48,34,16,.42)';g.shadowBlur=36;g.shadowOffsetX=6;g.shadowOffsetY=14;g.drawImage(r,-r.width*k/2,-r.height*k/2,r.width*k,r.height*k);return c}
