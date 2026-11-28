{
const {COMP,mount,foam,calm,hit,relax,tx,tw,SND,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const FEEL=['Calm','Soft','Fresh','Tight','Oily','Red'];
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const grid=(y0,dx=104,dy=104)=>FEEL.map((n,i)=>({ax:66+(i%3)*dx,ay:y0+Math.floor(i/3)*dy,n,i}));
const flights=(s)=>{s.F=(s.F||[]).filter(f=>s.t-f.t<.8);return s.F};

/* C · options stay put; a drop splits off and rides into the Save button */
COMP.IntoBtn={w:340,h:400,init(s){s.on=[0,0,0,1,0,1];s.B=grid(70).map(b=>({...b,x:b.ax,y:b.ay,r:44,pin:1}));s.hv=-1;s.F=[];s.cnt=2;s.q=0},
 move(s){s.hv=hit(s.B,s.px,s.py);s.hb=s.py>320&&s.py<384;s.el.style.cursor=s.hv>=0||s.hb?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i>=0){s.on[i]^=1;const b=s.B[i];s.F.push({x:b.ax,y:b.ay,t:s.t,dir:s.on[i]?1:-1,k:i});s.on[i]?SND.drop(20):SND.pop(14);return}if(s.hb){s.q=1;SND.chime()}},
 up(s){},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',s.on[i]?50:(i===s.hv?46:44),.07,.6)});s.cnt=lerp(s.cnt,s.on.reduce((a,b)=>a+b,0),.15);s.q=lerp(s.q,0,.1)},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:s.on[i]?W(.94):W(i===s.hv?.15:.08)})),3);
  s.B.forEach((b,i)=>{const c=s.on[i]?INK:'#fff';o+=tx(b.ax,b.ay+(s.on[i]?0:5),b.n,15,{c});if(s.on[i])o+=check(b.ax,b.ay+20,INK,.8)});
  const n=s.on.reduce((a,b)=>a+b,0),bw=320*(1-.03*s.q),bh=60*(1-.08*s.q),bx=170-bw/2,by=352-bh/2;o+=`<path d="${capsule(bx,by,bw,bh)}" fill="${W(.94)}"/>`;
  /* the drops that have arrived, packed at the left of the button */
  const D=[];for(let k=0;k<n;k++)D.push({x:bx+30+k*15,y:352,r:9});o+=foam(D.map(d=>({...d,fill:INK})),1.6);
  o+=tx(bx+34+Math.max(0,n-1)*15+(n?22:-4),357,n?`Save ${n} note${n>1?'s':''}`:'Save check-in',15,{c:INK,w:500,a:'start'});
  flights(s).forEach(f=>{const k=ease(cl((s.t-f.t)/.7,0,1)),tx_=bx+30+(n-(f.dir>0?1:0))*15,a=f.dir>0?k:1-k,x=lerp(f.x,tx_,a),y=lerp(f.y+30,352,a)-Math.sin(a*Math.PI)*40;o+=`<circle cx="${x}" cy="${y}" r="${9}" fill="${f.dir>0?'#fff':W(.6)}" fill-opacity="${f.dir>0?1:1-k}"/>`});
  return o}};

/* D · nothing moves: picked feelings swell until they touch and fuse in place */
COMP.Fuse={w:340,h:300,init(s){s.on=[0,0,0,1,0,1];s.B=grid(80,104,112).map(b=>({...b,x:b.ax,y:b.ay,r:40,pin:1}));s.hv=-1},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.on[i]^=1;s.on[i]?SND.drop(20):SND.pop(14)},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',s.on[i]?60:(i===s.hv?44:40),.06,.6)})},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:s.on[i]?W(.94):W(i===s.hv?.15:.08)})),3);
  s.B.forEach((b,i)=>{o+=tx(b.ax,b.ay+5,b.n,s.on[i]?16:15,{c:s.on[i]?INK:'#fff'})});return o}};

/* E · the question answers itself: each pick flies up into the sentence */
COMP.Sentence={w:340,h:520,init(s){s.order=[3,5];s.B=grid(300).map(b=>({...b,x:b.ax,y:b.ay,r:44,pin:1}));s.hv=-1;s.F=[];s.W={}},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;const k=s.order.indexOf(i);if(k>=0){s.order.splice(k,1);SND.pop(14)}else{s.order.push(i);s.F.push({i,t:s.t});SND.drop(20)}},
 step(s){s.B.forEach((b,i)=>{const on=s.order.includes(i);b.r=calm(b,'r',on?48:(i===s.hv?46:44),.07,.6)});FEEL.forEach((f,i)=>{s.W[i]=lerp(s.W[i]||0,s.order.includes(i)?1:0,.12)})},
 draw(s){let o=tx(0,28,'How does it feel?',14,{c:'#fff',op:.5,a:'start'});
  /* the sentence, wrapping at 330px */
  const words=['It','feels'];s.order.forEach((i,k)=>{const last=k===s.order.length-1,sep=s.order.length>1&&k===s.order.length-2?' and':last?'.':',';words.push({i,t:FEEL[i].toLowerCase()+sep})});if(!s.order.length)words.push({t:'…',i:-1});
  let x=0,y=82;const fs=34,L=[];words.forEach(w=>{const t=typeof w==='string'?w:w.t,ww=tw(t,fs,200)+10;if(x+ww>335){x=0;y+=44}L.push({t,x,y,i:typeof w==='string'?null:w.i});x+=ww});
  L.forEach(l=>{const a=l.i==null||l.i<0?1:s.W[l.i];o+=tx(l.x,l.y+(1-a)*10,l.t,fs,{c:'#fff',w:200,a:'start',op:l.i===-1?.3:a})});
  o+=foam(s.B.map((b,i)=>({...b,fill:s.order.includes(i)?W(.94):W(i===s.hv?.15:.08)})),3);
  s.B.forEach((b,i)=>{const on=s.order.includes(i);o+=tx(b.ax,b.ay+5,b.n,15,{c:on?INK:'#fff'})});
  flights(s).forEach(f=>{const k=ease(cl((s.t-f.t)/.6,0,1)),l=L.find(q=>q.i===f.i);if(!l)return;const b=s.B[f.i],x=lerp(b.ax,l.x+tw(l.t,34,200)/2,k),y=lerp(b.ay,l.y-12,k);o+=`<circle cx="${x}" cy="${y}" r="${10*(1-k)+2}" fill="#fff" fill-opacity="${1-k*.8}"/>`});
  return o}};

document.querySelectorAll('[data-k]').forEach(el=>mount(el,COMP[el.dataset.k],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{window.SW.AU.on=!window.SW.AU.on;sb.textContent=window.SW.AU.on?'Sound on':'Sound off';if(window.SW.AU.on){window.SW.ac().resume();SND.chime()}};
}
