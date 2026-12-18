{
const {COMP,mount,foam,calm,hit,relax,tx,tw,SND,clampRect}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const FEEL=['Calm','Soft','Fresh','Tight','Oily','Red'];
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
/* the Checks motion (picks swell, push and fuse, tick fades in) — and the heading answers itself, like E */
const Y0=180;
COMP.FeelSentence={w:340,h:520,init(s){window.__feel=s;s.phase='pick';s.order=[];s.hv=-1;s.W={};s.B=FEEL.map((n,i)=>({ax:70+(i%3)*100,ay:Y0+70+Math.floor(i/3)*112,x:70+(i%3)*100,y:Y0+70+Math.floor(i/3)*112,r:44,n,i}))},
 move(s){if(s.phase!=='pick'){s.hv=-1;s.el.style.cursor='';return}s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){if(s.phase!=='pick')return;const i=hit(s.B,s.px,s.py);if(i<0)return;const k=s.order.indexOf(i);if(k>=0){s.order.splice(k,1);SND.pop(14)}else{s.order.push(i);SND.drop(20)}},
 step(s,dt){if(s.phase!=='pick'){stepSave(s,dt);return}
  s.B.forEach((b,i)=>{const on=s.order.includes(i);b.r=calm(b,'r',on?58:(i===s.hv?48:44),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.03,ov:.9});clampRect(s.B,4,336,Y0,516);
  FEEL.forEach((f,i)=>{s.W[i]=lerp(s.W[i]||0,s.order.includes(i)?1:0,.12)})},
 draw(s){let o=tx(0,28,'How does it feel?',14,{c:'#fff',op:.5,a:'start'});
  const words=['It','feels'];s.order.forEach((i,k)=>{const last=k===s.order.length-1,sep=s.order.length>1&&k===s.order.length-2?' and':last?'.':',';words.push({i,t:FEEL[i].toLowerCase()+sep})});if(!s.order.length)words.push({t:'…',i:-1});
  let x=0,y=82;const fs=34,L=[];words.forEach(w=>{const t=typeof w==='string'?w:w.t,ww=tw(t,fs,200)+10;if(x+ww>335){x=0;y+=44}L.push({t,x,y,i:typeof w==='string'?null:w.i});x+=ww});
  L.forEach(l=>{const a=l.i==null||l.i<0?1:s.W[l.i];o+=tx(l.x,l.y+(1-a)*10,l.t,fs,{c:'#fff',w:200,a:'start',op:l.i===-1?.3:a})});
  if(s.phase!=='pick'){const L=s.B.filter(b=>b.r>.5);o+=foam(L.map(b=>({...b,fill:b.on?W(.94):W(.09)})),3);
   if(s.phase==='done'){const b=s.B.find(b=>b.on&&!b.dead),k=s.dk||0;o+=`<path d="M${b.x-10} ${b.y+1}l7 7 13-14" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30" stroke-dashoffset="${(30*(1-k)).toFixed(1)}"/>`+tx(b.x,b.y+b.r+28,'Saved · today',13,{c:'#fff',op:.5*k})}
   return o}
  o+=foam(s.B.map((b,i)=>({...b,fill:s.order.includes(i)?W(.94):W(i===s.hv?.16:.09)})),3);
  s.B.forEach((b,i)=>{const on=s.order.includes(i),c=on?INK:'#fff';o+=tx(b.x,b.y+5,b.n,15,{c});const k=go(b,'ck',on?1:0,.15);if(k>.05)o+=`<g opacity="${k}">${check(b.x,b.y+24,INK,.9)}</g>`});
  return o}};
/* Save: the ones you didn't pick shrink away; the picked ones drift together and merge, the first touching pair at a time
   (area kept), until they are one bubble — then a tick. Press again to check in again. */
function save(s){if(s.phase!=='pick'||!s.order.length)return;s.phase='gather';s.tm=.15;s.dk=0;const n=s.order.length,FR=70;
 let A=0,cx=0,cy=0;s.B.forEach((b,i)=>{b.on=s.order.includes(i);b.dead=0;if(b.on){b.tr=FR/Math.sqrt(n);const a=b.r*b.r;A+=a;cx+=b.x*a;cy+=b.y*a}else b.tr=0});s.cx=cx/A;s.cy=cy/A;SND.soft&&SND.soft()}
function stepSave(s,dt){const L=s.B.filter(b=>b.on&&!b.dead);
 s.B.forEach(b=>{if(!b.on){b.r=lerp(b.r,0,.3);return}if(b.dead)return;b.r=lerp(b.r,b.tr,.25)});
 L.forEach(b=>{b.ax=s.phase==='done'?170:s.cx;b.ay=s.phase==='done'?Y0+150:s.cy});for(let k=0;k<3;k++)relax(L,{grav:.05,ov:.9});
 s.tm-=dt;if(s.phase==='gather'&&L.length>1&&s.tm<0){outer:for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],c=L[j];if(Math.hypot(a.x-c.x,a.y-c.y)<a.r+c.r+2){const A=a.tr*a.tr+c.tr*c.tr,w=a.tr*a.tr/A;a.x=a.x*w+c.x*(1-w);a.y=a.y*w+c.y*(1-w);a.tr=Math.sqrt(A);a.r=Math.sqrt(a.r*a.r+c.r*c.r);c.dead=1;c.r=0;s.tm=.11;SND.drop&&SND.drop(18);break outer}}}
 if(s.phase==='gather'&&L.length===1){s.phase='done';setLab('Check in again')}
 if(s.phase==='done')s.dk=lerp(s.dk,1,.12)}
function reset(s){s.phase='pick';s.order=[];s.W={};s.B=FEEL.map((n,i)=>({ax:70+(i%3)*100,ay:Y0+70+Math.floor(i/3)*112,x:70+(i%3)*100,y:Y0+70+Math.floor(i/3)*112,r:0,n,i}));setLab('Save check-in')}
function setLab(t){const e=document.querySelector('[data-a="Press"] svg');if(e&&e.__w)e.__w.s.lab=t}
document.querySelectorAll('[data-k]').forEach(el=>mount(el,COMP[el.dataset.k],{fit:true}));
{const p=document.querySelector('[data-a="Press"]');if(p)p.addEventListener('pointerup',()=>{const s=window.__feel;if(!s)return;if(s.phase==='done')reset(s);else save(s)})}
}