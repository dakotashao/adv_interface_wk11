{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,SND,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const FEEL=['Calm','Soft','Fresh','Tight','Oily','Red'];
const LV=['','a little','quite','very'];
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* A · tap to pick, keep holding to say how much: the bubble inflates */
COMP.Inflate={w:340,h:330,init(s){s.L=[0,0,0,2,0,1];s.B=FEEL.map((n,i)=>({ax:70+(i%3)*100,ay:84+Math.floor(i/3)*120,x:70+(i%3)*100,y:84+Math.floor(i/3)*120,r:42,n,i,g:0}));s.hv=-1;s.pi=-1},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.pi=i;s.pt=s.t;s.was=s.L[i];s.grew=false;if(!s.L[i]){s.L[i]=1;SND.drop(18)}},
 up(s){const i=s.pi;s.pi=-1;if(i<0)return;if(!s.grew&&s.was&&s.t-s.pt<.3){s.L[i]=0;SND.pop(14)}},
 step(s){if(s.pi>=0&&s.down){const lv=cl(1+Math.floor((s.t-s.pt-.25)/.55),1,3);if(s.t-s.pt>.3&&lv>s.L[s.pi]){s.L[s.pi]=lv;s.grew=true;SND.tick()}}
  s.B.forEach((b,i)=>{const l=s.L[i],base=[42,54,62,70][l]+(i===s.hv?4:0)-(i===s.pi&&s.t-s.pt<.12?4:0);b.r=calm(b,'r',base,.07,.6);b.g=lerp(b.g,l?1:0,.12)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.035,ov:.9});clampRect(s.B,4,336,4,326)},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:s.L[i]?W([0,.55,.78,.95][s.L[i]]):W(i===s.hv?.15:.08)})),3);
  s.B.forEach((b,i)=>{const l=s.L[i],c=l?INK:'#fff';o+=tx(b.ax,b.ay+(l?0:5),b.n,15+l,{c});if(l)o+=tx(b.ax,b.ay+18,LV[l],11,{c,op:.6})});
  if(s.pi>=0&&s.down&&s.L[s.pi]<3){const b=s.B[s.pi],p=cl((s.t-s.pt-.25)/.55%1,0,1);o+=`<circle cx="${b.ax}" cy="${b.ay+30}" r="${2+2*p}" fill="${INK}" fill-opacity="${.3+.5*p}"/>`}
  return o}};

/* B · picking a feeling pulls it down into tonight's foam */
COMP.Join={w:340,h:430,init(s){s.on=[0,0,0,1,0,1];s.B=FEEL.map((n,i)=>{const ax=60+(i%3)*110+(Math.floor(i/3)?25:0)-12,ay=70+Math.floor(i/3)*92;return {ax,ay,x:ax,y:ay,r:36,n,i,hx:ax,hy:ay}});s.hv=-1;s.ct=0},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.on[i]^=1;s.on[i]?SND.drop(20):SND.pop(14)},
 step(s){const n=s.on.reduce((a,b)=>a+b,0);s.B.forEach((b,i)=>{if(s.on[i]){b.ax=170;b.ay=318}else{b.ax=b.hx;b.ay=b.hy}b.r=calm(b,'r',s.on[i]?(n>3?34:40):(i===s.hv?40:36),.07,.6)});
  const F=s.B.filter((b,i)=>!s.on[i]),T=s.B.filter((b,i)=>s.on[i]);F.forEach(b=>{b.x=lerp(b.x,b.hx,.06);b.y=lerp(b.y,b.hy,.06)});
  T.forEach(b=>{b.x=lerp(b.x,170,.035);b.y=lerp(b.y,318,.035)});for(let k=0;k<3;k++)relax(T,{grav:.03,cx:170,cy:318,ov:.9});s.ct=lerp(s.ct,n,.1)},
 draw(s){let o=`<path d="${capsule(20,240,300,156)}" fill="${W(.04)}"/>`;s.B.forEach((b,i)=>{if(s.on[i])o+=`<circle cx="${b.hx}" cy="${b.hy}" r="30" fill="${W(.035)}"/>`});
  const n=s.on.reduce((a,b)=>a+b,0);if(!n)o+=tx(170,322,'Tap what you feel',13,{c:'#fff',op:.35});
  o+=foam(s.B.map((b,i)=>({...b,fill:s.on[i]?W(.92):W(i===s.hv?.16:.09)})),3);
  s.B.forEach((b,i)=>{o+=tx(b.x,b.y+5,b.n,14,{c:s.on[i]?INK:'#fff'})});
  o+=tx(28,418,'Night 13',12,{c:'#fff',op:.45,a:'start'})+tx(312,418,n?`${n} noted`:'',12,{c:'#fff',op:.45,a:'end'});return o}};

document.querySelectorAll('[data-k]').forEach(el=>mount(el,COMP[el.dataset.k],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{window.SW.AU.on=!window.SW.AU.on;sb.textContent=window.SW.AU.on?'Sound on':'Sound off';if(window.SW.AU.on){window.SW.ac().resume();SND.chime()}};
}
