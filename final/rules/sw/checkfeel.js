{
const {COMP,mount,foam,calm,hit,relax,tx,tw,SND,clampRect}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const FEEL=['Calm','Soft','Fresh','Tight','Oily','Red'];
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
/* the Checks motion (picks swell, push and fuse, tick fades in) — and the heading answers itself, like E */
const Y0=180;
COMP.FeelSentence={w:340,h:520,init(s){s.order=[];s.hv=-1;s.W={};s.B=FEEL.map((n,i)=>({ax:70+(i%3)*100,ay:Y0+70+Math.floor(i/3)*112,x:70+(i%3)*100,y:Y0+70+Math.floor(i/3)*112,r:44,n,i}))},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;const k=s.order.indexOf(i);if(k>=0){s.order.splice(k,1);SND.pop(14)}else{s.order.push(i);SND.drop(20)}},
 step(s){s.B.forEach((b,i)=>{const on=s.order.includes(i);b.r=calm(b,'r',on?58:(i===s.hv?48:44),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.03,ov:.9});clampRect(s.B,4,336,Y0,516);
  FEEL.forEach((f,i)=>{s.W[i]=lerp(s.W[i]||0,s.order.includes(i)?1:0,.12)})},
 draw(s){let o=tx(0,28,'How does it feel?',14,{c:'#fff',op:.5,a:'start'});
  const words=['It','feels'];s.order.forEach((i,k)=>{const last=k===s.order.length-1,sep=s.order.length>1&&k===s.order.length-2?' and':last?'.':',';words.push({i,t:FEEL[i].toLowerCase()+sep})});if(!s.order.length)words.push({t:'…',i:-1});
  let x=0,y=82;const fs=34,L=[];words.forEach(w=>{const t=typeof w==='string'?w:w.t,ww=tw(t,fs,200)+10;if(x+ww>335){x=0;y+=44}L.push({t,x,y,i:typeof w==='string'?null:w.i});x+=ww});
  L.forEach(l=>{const a=l.i==null||l.i<0?1:s.W[l.i];o+=tx(l.x,l.y+(1-a)*10,l.t,fs,{c:'#fff',w:200,a:'start',op:l.i===-1?.3:a})});
  o+=foam(s.B.map((b,i)=>({...b,fill:s.order.includes(i)?W(.94):W(i===s.hv?.16:.09)})),3);
  s.B.forEach((b,i)=>{const on=s.order.includes(i),c=on?INK:'#fff';o+=tx(b.x,b.y+5,b.n,15,{c});const k=go(b,'ck',on?1:0,.15);if(k>.05)o+=`<g opacity="${k}">${check(b.x,b.y+24,INK,.9)}</g>`});
  return o}};
document.querySelectorAll('[data-k]').forEach(el=>mount(el,COMP[el.dataset.k],{fit:true}));
}