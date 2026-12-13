// What is for sale. The odds are real figures from different studies and time spans, so multiplying them is part of the joke, not a medical risk.
// Prices: see prices.js [1]-[5]. Odds: share of people alive afterwards, see sources/_queue/2026-12-13-survival-odds.md
const S={
heart:{code:'000000000001',u:[['heart',1918700,0,'you only had one. you’re dead.','NO SPARE.']]},
brain:{code:'000000000000',u:[['brain',0,0,'no resale value. also, you’re dead.','NO RESALE VALUE.']]},
lung:{code:'004711000002',u:[['lung',1810700,.944,'you have another one.','1 OF 2. TAKE THE STAIRS SLOWLY.'],['other lung',535800,0,'that was the other one. you’re dead.','2 OF 2.']]},
liver:{code:'004711000003',u:[['part of liver',1017800,.9983,'it grows back.','GROWS BACK. SEE YOU SOON.']]},
kidney:{code:'004711000004',u:[['kidney',446800,.99991,'you have a spare.','1 OF 2. YOU KEEP ONE.'],['other kidney',446800,.783,'that was the spare.','2 OF 2. SEE YOU AT DIALYSIS.']]},
pancreas:{code:'004711000005',u:[['pancreas',609400,.92,'you will need insulin.','INSULIN NOT INCLUDED.']]},
gut:{code:'004711000006',u:[['intestine',1729500,.75,'no more dinner.','NO MORE DINNER.']]},
marrow:{code:'004711000007',u:[['bone marrow',1261800,.99999,'it grows back.','GROWS BACK. SEE YOU SOON.']]},
eye:{code:'004711000008',u:[['eye',96700,1,'you have another one.','1 OF 2.'],['other eye',96700,1,'that is the last one.','2 OF 2. THIS IS A RECEIPT.']]},
teeth:{code:'004711000009',u:[['teeth',186.88,1,'all 32, at the tooth fairy’s rate.','32 AT 5.84. TOOTH FAIRY RATE.']]},
fat:{code:'004711000010',u:[['fat',-4711,1,'you pay them.','YOU PAY US.']]},
skin:{code:'004711000011',flat:true,u:[['skin',1000,1,'one square foot, at 2004 prices.','1 SQ FT AT 1,000.00']]},
};
const TAG={heart:'heart',lung:'lung',liver:'liver',kidney:'kidney',pancreas:'pancreas',smallgut:'gut',eye:'eye',tooth:'teeth',fat:'fat',skin:'skin'};for(const t of['hip','sacrum','spine','sternum','rib','skull','scapula','humerus'])TAG[t]='marrow';for(const t of['grey','white','frontal','temporal','cerebellum','brainstem','thalamus','basal'])TAG[t]='brain';
const sold={},order=[];export const itemOf=tag=>TAG[tag];
export const count=k=>sold[k]||0;
// what is next to sell in this part: an item, null when it is all gone, undefined when it is not for sale
export function next(tag){const k=TAG[tag];if(!k)return undefined;const q=S[k].u[count(k)];return q?{k,name:q[0],price:q[1],note:q[3]}:null}
// tap: sell the next one; when all are gone, take everything back
export function tap(tag){const k=TAG[tag];if(!k)return null;const u=S[k].u,c=count(k);if(c<u.length){sold[k]=c+1;order.push([k,c]);return{k,n:c+1,price:u[c][1]}}sold[k]=0;for(let i=order.length;i--;)if(order[i][0]==k)order.splice(i,1);return{k,n:0,price:-u.reduce((a,q)=>a+q[1],0),back:true}}
export const clear=()=>{for(const k in sold)sold[k]=0;order.length=0};
export const basket=()=>order.map(([k,c])=>{const q=S[k].u[c];return{name:q[0],price:q[1],note:q[4],code:S[k].code}});
export const total=()=>order.reduce((a,[k,c])=>a+S[k].u[c][1],0);export const alive=()=>order.reduce((a,[k,c])=>a*S[k].u[c][2],1);
// 0 = there, .5 = the left one is gone, 1 = gone
export const gone=tag=>{const k=TAG[tag];return!k||S[k].flat?0:count(k)/S[k].u.length};
