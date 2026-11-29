{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,ac,ING,imgOf,pid,READY,capsule,rr}=window.SW;
const TAU=Math.PI*2,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const FAM={herb:'Leaf',tide:'Kelp',clay:'Silt',bloom:'Petal'};
const imgP=(d,f,veil=.38)=>f&&READY[f]?`<path d="${d}" fill="url(#${pid(f)})"/><path d="${d}" fill="#000" fill-opacity="${veil}"/>`:`<path d="${d}" fill="${W(.12)}"/>`;
const rr2=(x,y,w,h,a,b)=>{a=Math.min(a,w/2,h/2);b=Math.min(b,w/2,h/2);return `M${x+a},${y}H${x+w-b}A${b},${b} 0 0 1 ${x+w},${y+b}V${y+h-b}A${b},${b} 0 0 1 ${x+w-b},${y+h}H${x+a}A${a},${a} 0 0 1 ${x},${y+h-a}V${y+a}A${a},${a} 0 0 1 ${x+a},${y}Z`};
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};

/* ---------- formula maths: total stays 100, each 5–40 ---------- */
const F0=[['Soapwort','herb',30],['Sea kelp','tide',25],['Kaolin','clay',20],['Rose','bloom',15],['Calendula','herb',10]];
const CAP=40,FLO=5;
function setShare(P,i,v){v=cl(v,FLO,CAP);const others=P.reduce((a,p,j)=>j===i?a:a+p,0),rest=100-v;let out=P.map((p,j)=>j===i?v:p/others*rest);
 for(let it=0;it<6;it++){const lo=out.reduce((a,p,j)=>j!==i&&p<FLO?a+FLO-p:a,0);if(lo<1e-6)break;const ab=out.map((p,j)=>j!==i&&p>FLO?p-FLO:0),as=ab.reduce((a,b)=>a+b,0);out=out.map((p,j)=>j===i?p:p<FLO?FLO:p-lo*ab[j]/as)}return out}
const fImg=(f,i)=>imgOf(f[1],i+2);
const capLine=(s,x,y,a='middle')=>{const o=go(s,'capO',s.over>0?1:0,.12);return o>.02?tx(x,y,"That's as far as this one goes.",13,{c:'#fff',op:.6*o,a}):''};

/* A · pull a bubble up or down */
COMP.MixA={w:520,h:440,init(s){s.P=F0.map(f=>f[2]);s.drag=-1;s.act=0;s.hv=-1;s.over=0;s.B=F0.map((f,i)=>({x:260+Math.cos(i*1.3)*60,y:205+Math.sin(i*1.3)*50,r:30,f,i}))},
 move(s){if(s.drag>=0){const raw=s.p0+(s.y0-s.py)*.22;s.over=Math.max(0,raw-CAP);const v=cl(raw,FLO,CAP),before=Math.round(s.P[s.drag]);s.P=setShare(s.P,s.drag,v);if(Math.round(s.P[s.drag])!==before)SND.tick()}else s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.drag>=0||s.hv>=0?'ns-resize':''},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.drag=i;s.act=i;s.y0=s.py;s.p0=s.P[i];SND.drop(s.B[i].r)},
 up(s){if(s.drag>=0)SND.pop(20);s.drag=-1;s.over=0},leave(s){s.hv=-1},
 step(s){s.B.forEach((b,i)=>{let t=150*Math.sqrt(s.P[i]/100);if(i===s.drag)t-=Math.min(s.over*.5,7);b.r=calm(b,'r',t,.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.02,cx:260,cy:205,ov:.9});clampRect(s.B,10,510,10,390)},
 draw(s){const a=s.act;let o=foam(s.B.map((b,i)=>i===a?{...b,fill:W(.94)}:{...b,img:fImg(b.f,i),veil:i===s.hv?.22:.4,veilC:'#000'}),3);
  s.B.forEach((b,i)=>{const c=i===a?INK:'#fff',z=b.r/60;o+=tx(b.x,b.y+z*6,Math.round(s.P[i])+'%',Math.max(14,26*z),{c,w:300});o+=tx(b.x,b.y+z*6+Math.max(12,15*z),b.f[0],Math.max(10,11*z),{c,op:.7})});
  return o+capLine(s,260,425)}};

/* B · one bar, drag the walls */
COMP.MixB={w:560,h:300,init(s){s.P=F0.map(f=>f[2]);s.act=0;s.drag=-1;s.hw=-1;s.hc=-1;s.over=0;s.D=s.P.map(p=>({w:0}))},
 geo(s){const X=24,Wd=512,g=4,inner=Wd-g*(s.P.length-1);let x=X;return s.D.map((d,i)=>{const r={x,w:d.w};x+=d.w+g;return r})},
 move(s){const G=COMP.MixB.geo(s);if(s.drag>=0){const i=s.drag,d=(s.px-s.x0)/(512-16)*100;let a=s.a0+d,b=s.b0-d;const lo=Math.max(FLO-s.a0,s.b0-CAP),hi=Math.min(CAP-s.a0,s.b0-FLO);const dd=cl(d,lo,hi);s.over=Math.abs(d-dd)*2;const before=Math.round(s.P[i]);s.P[i]=s.a0+dd;s.P[i+1]=s.b0-dd;if(Math.round(s.P[i])!==before)SND.tick();s.act=d>0?i:i+1;return}
  s.hw=-1;s.hc=-1;if(s.py>150&&s.py<250){G.forEach((g,i)=>{if(i<G.length-1&&Math.abs(s.px-(g.x+g.w+2))<10)s.hw=i});if(s.hw<0)G.forEach((g,i)=>{if(s.px>g.x&&s.px<g.x+g.w)s.hc=i})}s.el.style.cursor=s.hw>=0?'ew-resize':s.hc>=0?'pointer':''},
 down(s){if(s.hw>=0){s.drag=s.hw;s.x0=s.px;s.a0=s.P[s.hw];s.b0=s.P[s.hw+1];SND.drop(30)}else if(s.hc>=0){s.act=s.hc;SND.soft()}},
 up(s){if(s.drag>=0)SND.pop(20);s.drag=-1;s.over=0},leave(s){s.hw=s.hc=-1},
 step(s){const inner=512-16;s.D.forEach((d,i)=>{const t=s.P[i]/100*inner;d.w=d.w?lerp(d.w,t,s.drag>=0?.35:.14):t})},
 draw(s){const G=COMP.MixB.geo(s),y=165,h=76,n=G.length;let o='';const A=s.act;
  o+=tx(24,52,F0[A][0],14,{c:'#fff',op:.6,a:'start'})+tx(20,124,Math.round(s.P[A])+'<tspan font-size="34" dx="4">%</tspan>',78,{c:'#fff',w:200,a:'start'});
  o+=tx(536,124,'No. 215',14,{c:'#fff',op:.45,a:'end'});
  G.forEach((g,i)=>{const sq=(s.drag>=0&&(i===s.drag||i===s.drag+1)?Math.min(s.over,5):0);const d=rr2(g.x,y+sq,g.w,h-2*sq,i===0?38:14,i===n-1?38:14);const on=i===A;
   o+=on?`<path d="${d}" fill="${W(.94)}"/>`:imgP(d,fImg(F0[i],i),i===s.hc?.22:.42);const c=on?INK:'#fff';
   if(g.w>86)o+=tx(g.x+16,y+h-18,F0[i][0],12,{c,op:.75,a:'start'});if(g.w>34)o+=tx(g.x+(g.w>86?16:g.w/2),y+30,Math.round(s.P[i])+'',15,{c,a:g.w>86?'start':'middle'})});
  G.forEach((g,i)=>{if(i===n-1)return;const on=i===s.hw||i===s.drag;const k=go(s,'wk'+i,on?1:0,.2);if(k>.02)o+=`<path d="${capsule(g.x+g.w-1,y+h/2-16*k,6,32*k)}" fill="#fff" fill-opacity="${.9*k}"/>`});
  return o+capLine(s,24,282,'start')}};

/* C · pick one, slide it */
COMP.MixC={w:560,h:440,init(s){s.P=F0.map(f=>f[2]);s.act=0;s.drag=false;s.over=0;s.hc=-1;s.B=F0.map((f,i)=>({x:280+Math.cos(i*1.3)*40,y:140+Math.sin(i*1.3)*30,r:20,f,i}));s.tk={r:13}},
 chips(s){const ws=F0.map(f=>tw(f[0],13)+30),tot=ws.reduce((a,b)=>a+b,0)+8*(ws.length-1);let x=280-tot/2;return ws.map(w=>{const r={x,w};x+=w+8;return r})},
 tx_(s){return 48+s.P[s.act]/CAP*464},
 move(s){if(s.drag){const raw=(s.px-48)/464*CAP;s.over=Math.max(0,raw-CAP);const before=Math.round(s.P[s.act]);s.P=setShare(s.P,s.act,raw);if(Math.round(s.P[s.act])!==before)SND.tick();return}
  s.hc=-1;if(Math.abs(s.py-318)<18)COMP.MixC.chips(s).forEach((c,i)=>{if(s.px>c.x&&s.px<c.x+c.w)s.hc=i});s.ht=Math.abs(s.py-385)<22&&s.px>30&&s.px<530;s.el.style.cursor=s.hc>=0||s.ht?'pointer':''},
 down(s){if(s.hc>=0){if(s.act!==s.hc){s.act=s.hc;SND.drop(18)}return}if(s.ht){s.drag=true;SND.drop(30);COMP.MixC.move(s)}},
 up(s){if(s.drag)SND.pop(20);s.drag=false;s.over=0},leave(s){s.hc=-1;s.ht=false},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',118*Math.sqrt(s.P[i]/100),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.02,cx:280,cy:140,ov:.9});clampRect(s.B,150,410,8,272);s.tk.r=s.drag?17:lerp(s.tk.r,s.ht?14.5:13,.3);s.tx=s.tx==null?COMP.MixC.tx_(s):lerp(s.tx,COMP.MixC.tx_(s),.5)},
 draw(s){let o=foam(s.B.map((b,i)=>i===s.act?{...b,fill:W(.94)}:{...b,img:fImg(b.f,i),veil:.42,veilC:'#000'}),3);
  s.B.forEach((b,i)=>{if(b.r>22)o+=tx(b.x,b.y+5,Math.round(s.P[i])+'',Math.max(12,b.r*.36),{c:i===s.act?INK:'#fff',w:300})});
  o+=tx(24,40,F0[s.act][0],13,{c:'#fff',op:.55,a:'start'})+tx(22,84,Math.round(s.P[s.act])+'%',44,{c:'#fff',w:200,a:'start'});
  COMP.MixC.chips(s).forEach((c,i)=>{const on=i===s.act;o+=`<path d="${capsule(c.x,300,c.w,36)}" fill="${on?W(.94):W(i===s.hc?.16:.08)}"/>`+tx(c.x+c.w/2,323,F0[i][0],13,{c:on?INK:'#fff',op:on?1:.8})});
  const X=48,Y=385;o+=`<path d="${capsule(X-8,Y-4,480,8)}" fill="${W(.12)}"/><path d="${capsule(X-8,Y-4,s.tx-X+12,8)}" fill="${W(.6)}"/>`;
  const sq=Math.min(s.over*.6,4);o+=`<ellipse cx="${s.tx}" cy="${Y}" rx="${s.tk.r-sq}" ry="${s.tk.r+sq*.4}" fill="#fff"/>`;
  return o+capLine(s,280,428)}};

/* ---------- W09 sidebar: ingredient library on the web ---------- */
const GR=['herb','tide','clay','bloom'].map(l=>({l,n:FAM[l],items:ING.filter(g=>g.l===l)}));
const cluster=(x,y,l,k,gi)=>{const B=[{x:x-4*k,y:y-3*k,r:8*k},{x:x+6*k,y:y-1*k,r:6.5*k},{x:x-1*k,y:y+7*k,r:5.5*k}].map((b,i)=>({...b,img:imgOf(l,gi+i),veil:.15,veilC:'#000'}));return foam(B,1.6)};
COMP.Side={w:840,h:520,init(s){s.v=s.el.dataset.v;s.col=false;s.sw=236;s.sel=0;s.item=GR[0].items[0].i;s.hv=null;s.rows=[];s.H={};s.IB=[];s.k=1;COMP.Side.fill(s)},
 fill(s){const it=GR[s.sel].items;s.IB=it.map((g,j)=>({x:560+Math.cos(j*2)*60,y:300+Math.sin(j*2)*40,r:10,g,j}))},
 layout(s){const R=[],x0=16;let y=86;const exp=1-s.k*0+0,op=cl((s.sw-80)/150,0,1);
  if(s.v==='A'){GR.forEach((g,gi)=>{const key='g'+gi,h=go(s.H,key,s.hv===key?56:48,.16);R.push({key,kind:'g',gi,y,h});y+=h+4;
    const open=gi===s.sel?op:0;g.items.forEach(it=>{const k2='i'+it.i,h2=go(s.H,k2,open*(s.hv===k2?38:32),.16);if(h2>1)R.push({key:k2,kind:'i',gi,it,y,h:h2});y+=h2})})}
  else{GR.forEach((g,gi)=>{const key='g'+gi,sel=gi===s.sel,base=sel?(52+op*g.items.length*32+10):(s.col?64:52),h=go(s.H,key,base+(s.hv===key&&!sel?10:0),.14);R.push({key,kind:'g',gi,y,h});y+=h+3})}
  s.rows=R;return R},
 move(s){s.hv=null;s.hi=-1;if(Math.hypot(s.px-s.tbx,s.py-40)<20)s.hv='tog';else if(s.px>16&&s.px<16+s.sw){for(const r of s.rows)if(s.py>r.y&&s.py<r.y+r.h){s.hv=r.key;if(s.v==='B'&&r.gi===s.sel&&!s.col){const j=Math.floor((s.py-r.y-52)/32);if(j>=0&&j<GR[r.gi].items.length)s.hv='i'+GR[r.gi].items[j].i}break}}else s.hi=hit(s.IB,s.px,s.py);s.el.style.cursor=s.hv||s.hi>=0?'pointer':''},
 down(s){const h=s.hv;if(h==='tog'){s.col=!s.col;SND.soft();return}if(h&&h[0]==='g'){const gi=+h.slice(1);if(gi!==s.sel){s.sel=gi;s.item=GR[gi].items[0].i;COMP.Side.fill(s);SND.drop(22)}else if(s.col){}return}
  if(h&&h[0]==='i'){s.item=+h.slice(1);SND.drop(14);return}if(s.hi>=0){s.item=s.IB[s.hi].g.i;SND.drop(14)}},
 up(){},leave(s){s.hv=null;s.hi=-1},
 step(s){s.sw=calm(s,'sw',s.col?80:236,.07,.62);COMP.Side.layout(s);const cx=16+s.sw+24+(840-16-s.sw-24-16)/2;
  s.IB.forEach(b=>{const on=b.g.i===s.item,h=s.IB.indexOf(b)===s.hi;b.r=calm(b,'r',on?92:h?62:52,.07,.6)});for(let k=0;k<3;k++)relax(s.IB,{grav:.02,cx,cy:300,ov:.9});clampRect(s.IB,16+s.sw+30,820,120,505)},
 draw(s){const sw=s.sw,op=cl((sw-80)/150,0,1);let o=`<path d="${rr(16,16,sw,488,26)}" fill="${W(.06)}"/>`;
  o+=`<defs><clipPath id="sc${s.v}"><path d="${rr(16,16,sw,488,26)}"/></clipPath></defs><g clip-path="url(#sc${s.v})">`;
  s.tbx=s.col?16+sw/2:16+sw-34;
  if(op>.02)o+=tx(36,46,'Library',15,{c:'#fff',op,a:'start'});
  o+=`<circle cx="${s.tbx}" cy="40" r="18" fill="${W(s.hv==='tog'?.14:.0)}"/><path d="${rr(s.tbx-8,32,16,16,4)}" fill="${W(.7)}"/><path d="${rr(s.tbx-5,35,s.col?3:5,10,1.5)}" fill="${INK}"/>`;
  for(const r of s.rows){const sel=r.kind==='g'?r.gi===s.sel:r.it.i===s.item,hv=s.hv===r.key;
   if(r.kind==='g'){const g=GR[r.gi];
    if(s.v==='A'){if(sel||hv)o+=`<path d="${capsule(24,r.y+2,sw-16,r.h-4)}" fill="${W(sel?.13:.06)}"/>`;const ix=s.col?16+sw/2:52;o+=cluster(ix,r.y+r.h/2,g.l,hv?1.18:1,r.gi);
     if(op>.02)o+=tx(80,r.y+r.h/2+5,g.n,14,{c:'#fff',op:op*(sel?1:.8),a:'start'})+tx(sw-6,r.y+r.h/2+5,g.items.length,12,{c:'#fff',op:op*.4,a:'end'})}
    else{o+=`<path d="${rr(24,r.y,sw-16,r.h,22)}" fill="${W(sel?.13:hv?.09:.05)}"/>`;const ix=s.col?16+sw/2:50;o+=cluster(ix,r.y+(s.col?r.h/2:26),g.l,(hv||sel)?1.12:1,r.gi);
     if(op>.02){o+=tx(76,r.y+31,g.n,14,{c:'#fff',op:op*(sel?1:.8),a:'start'});if(!sel)o+=tx(sw-6,r.y+31,g.items.length,12,{c:'#fff',op:op*.4,a:'end'})}
     if(sel&&op>.02)g.items.forEach((it,j)=>{const yy=r.y+52+j*32,on=it.i===s.item,h2=s.hv==='i'+it.i;if(on||h2)o+=`<path d="${capsule(32,yy+2,sw-32,28)}" fill="${W(on?.16:.07)}"/>`;o+=tx(48,yy+21,it.n,13,{c:'#fff',op:op*(on?1:.62),a:'start'})})}}
   else{if(sel||hv)o+=`<path d="${capsule(40,r.y+2,sw-32,r.h-4)}" fill="${W(sel?.16:.06)}"/>`;if(op>.02&&r.h>14)o+=tx(80,r.y+r.h/2+4.5,r.it.n,13,{c:'#fff',op:op*(sel?1:.62)*cl(r.h/32,0,1),a:'start'})}}
  o+='</g>';
  const X=16+sw+40,g=GR[s.sel],cur=ING[s.item];o+=tx(X,64,g.n,32,{c:'#fff',w:200,a:'start'})+tx(X,92,`${cur.n} · ${cur.d}`,13,{c:'#fff',op:.55,a:'start'});
  o+=foam(s.IB.map((b,j)=>({...b,img:imgOf(g.l,j),veil:b.g.i===s.item?.08:j===s.hi?.2:.4,veilC:'#000'})),3);
  s.IB.forEach(b=>{if(b.r>40)o+=tx(b.x,b.y+5,b.g.n,Math.max(12,b.r*.16),{c:'#fff',op:.9})});return o}};

/* ---------- W10 search: the library makes room for what you typed ---------- */
COMP.Find={w:600,h:400,init(s){s.v=s.el.dataset.v;s.q='';s.B=ING.map((g,i)=>({x:300+Math.cos(i*2.4)*90,y:200+Math.sin(i*2.4)*70,r:30,g,i,op:1}));s.hi=-1;s.eo=0;
  const inp=s.el.parentElement.querySelector('input'),clr=s.el.parentElement.querySelector('.clr');inp.addEventListener('input',()=>{s.q=inp.value.trim().toLowerCase();clr.classList.toggle('on',!!inp.value);SND.tick()});clr.addEventListener('click',()=>{inp.value='';s.q='';clr.classList.remove('on');inp.focus();SND.soft()});s.cnt=s.el.parentElement.querySelector('.cnt')},
 m(s,g){if(!s.q)return true;return (g.n+' '+g.d+' '+FAM[g.l]).toLowerCase().includes(s.q)},
 move(s){s.hi=hit(s.B,s.px,s.py)},leave(s){s.hi=-1},down(s){if(s.hi>=0)SND.drop(s.B[s.hi].r)},up(){},
 step(s){const M=s.B.filter(b=>COMP.Find.m(s,b.g)),n=M.length;let mi=0,ni=0;const N=s.B.length-n;
  s.B.forEach((b,i)=>{const ok=COMP.Find.m(s,b.g);let tr,ax=null,ay=null;
   if(!s.q){tr=i===s.hi?40:34}
   else if(ok){tr=n<=3?58:n<=6?46:38;if(i===s.hi)tr+=6;if(s.v==='B'){ax=300+(mi-(n-1)/2)*Math.min(tr*2.05,520/Math.max(1,n-1)||0);ay=118}mi++}
   else{tr=s.v==='A'?9:13;if(s.v==='A'){const a=ni/Math.max(1,N)*TAU+.3;ax=300+Math.cos(a)*270;ay=200+Math.sin(a)*170}else{ax=300+(ni-(N-1)/2)*30;ay=352}ni++}
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=go(b,'op',!s.q||ok?1:.28,.08)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.025,cx:300,cy:s.v==='B'&&s.q?150:200,ov:.9});clampRect(s.B,6,594,6,394);
  s.eo=go(s,'eo',s.q&&!n?1:0,.08);if(s.cnt)s.cnt.textContent=s.q?`${n} of ${s.B.length}`:''},
 draw(s){let o=foam(s.B.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.18:.38,veilC:'#000',op:b.op})),3);
  s.B.forEach(b=>{if(b.r>26)o+=tx(b.x,b.y+4,b.g.n,Math.max(10,b.r*.27),{c:'#fff',op:.92*b.op})});
  if(s.eo>.02)o+=tx(300,206,'Nothing grew under that name.',17,{c:'#fff',op:.75*s.eo,w:300});return o}};

/* ---------- W06 menu: long-press the bottle ---------- */
const MI=[['Reorder','No. 216 ships Dec 9'],['Adjust formula','Opens the mixer'],['Share','Link copied'],['Pause delivery','Paused until you say so']];
COMP.Menu={w:400,h:600,init(s){s.v=s.el.dataset.v;s.open=false;s.k=1;s.dim=0;s.hv=-1;s.H=MI.map(()=>({h:48}));s.ot=-9;s.ct=-9;s.toast=null;s.hy=0},
 geo(s){const X=40,Y=306;let y=Y;return MI.map((m,i)=>{const r={x:X,y,w:228,h:s.H[i].h};y+=r.h+(s.v==='A'?3:0);return r})},
 onCard(s){return s.px>40&&s.px<360&&s.py>92&&s.py<292},
 pick(s){s.hv=-1;if(!s.open)return;COMP.Menu.geo(s).forEach((r,i)=>{if(s.px>r.x&&s.px<r.x+r.w&&s.py>r.y&&s.py<r.y+r.h)s.hv=i})},
 move(s){const b=s.hv;COMP.Menu.pick(s);if(s.hv!==b&&s.hv>=0)SND.tick();s.el.style.cursor=s.hv>=0||COMP.Menu.onCard(s)?'pointer':''},
 down(s){if(s.open){if(s.hv<0)COMP.Menu.close(s);else s.armed=s.hv;return}if(COMP.Menu.onCard(s)){s.pt=s.t;s.k=.965}},
 up(s){if(s.open&&s.hv>=0&&(s.armed===s.hv||s.held)){const i=s.hv;s.flash=i;s.ft=s.t;SND.drop(18);setTimeout(()=>{COMP.Menu.close(s);s.toast=MI[i];s.tt=s.t},220)}s.armed=-1;s.held=false;s.pt=null},
 leave(s){s.hv=-1},close(s){if(!s.open)return;s.open=false;s.ct=s.t;SND.pop(14)},
 step(s){if(s.pt!=null&&s.down&&!s.open&&s.t-s.pt>.42){s.open=true;s.ot=s.t;s.held=true;SND.drop(26);s.pt=null}
  if(!s.down&&!s.open)s.k=lerp(s.k,1,.12);else if(s.open)s.k=calm(s,'k',1.02,.07,.62);
  s.dim=go(s,'dim',s.open?.6:0,.1);s.H.forEach((h,i)=>{h.h=calm(h,'h',i===s.hv?56:48,.07,.62)});
  if(s.toast&&s.t-s.tt>2.4)s.toast=null},
 draw(s){let o='';const f=imgOf('clay',1);
  o+=tx(40,60,'Bottle',28,{c:'#fff',w:300,a:'start'});
  [['Formula','Silt · Kaolin, Rhassoul, Rose'],['Next bottle','Ships Dec 9'],['Nights left','18']].forEach(([a,b],i)=>{const y=330+i*70;o+=`<path d="${rr(40,y,320,58,20)}" fill="${W(.06)}"/>`+tx(60,y+25,a,12,{c:'#fff',op:.5,a:'start'})+tx(60,y+44,b,14,{c:'#fff',op:.85,a:'start'})});
  if(s.dim>.01)o+=`<rect width="400" height="600" fill="#000" fill-opacity="${s.dim}"/>`;
  const k=s.k,cx=200,cy=192,cw=320*k,ch=200*k,d=rr(cx-cw/2,cy-ch/2,cw,ch,28*k);o+=imgP(d,f,.22);
  o+=tx(cx-cw/2+24*k,cy-ch/2+48*k,'No. 215',30*k,{c:'#fff',w:300,a:'start'})+tx(cx-cw/2+24*k,cy+ch/2-24*k,'Clay night · 18 nights left',13*k,{c:'#fff',op:.75,a:'start'});
  if(s.pt!=null&&s.down&&!s.open){const p=cl((s.t-s.pt)/.42,0,1);o+=`<path d="${capsule(cx-cw/2+24,cy+ch/2-12,(cw-48)*p,3)}" fill="#fff" fill-opacity=".7"/>`}
  const G=COMP.Menu.geo(s),op=s.open,n=MI.length;
  const ph=i=>op?ease(cl((s.t-s.ot-i*.055)/.3,0,1)):1-ease(cl((s.t-s.ct-(n-1-i)*.04)/.22,0,1));
  if(s.v==='A'){G.forEach((r,i)=>{const p=ph(i);if(p<.01)return;const w=r.w*(.35+.65*p),h=r.h*p,fl=s.flash===i&&s.t-s.ft<.25;
    o+=`<path d="${capsule(r.x,r.y,w,h)}" fill="${fl?'#f2f2f0':i===s.hv?'#4a4a47':'#353533'}"/>`;if(p>.5)o+=tx(r.x+22,r.y+h/2+5,MI[i][0],15,{c:fl?INK:'#fff',op:(p-.5)*2,a:'start'})})}
  else{const p0=ph(0),last=G[n-1],H=(last.y+last.h-G[0].y);const ht=H*ease(cl(op?(s.t-s.ot)/.32:1-(s.t-s.ct)/.24,0,1));if(ht>1){const pd=rr(40,306,236,ht,22);
    o+=`<path d="${pd}" fill="#2a2a28" fill-opacity=".96"/><defs><clipPath id="mc"><path d="${pd}"/></clipPath></defs><g clip-path="url(#mc)">`;
    if(s.hv>=0){const r=G[s.hv];s.hy=s.hyo==null?r.y:lerp(s.hy,r.y,.3);s.hyo=1;s.hh=lerp(s.hh||r.h,r.h,.3);o+=`<path d="${rr(46,s.hy+4,224,s.hh-8,18)}" fill="${W(s.flash===s.hv&&s.t-s.ft<.25?.9:.14)}"/>`}else s.hyo=null;
    G.forEach((r,i)=>{const p=ph(i);const fl=s.flash===i&&s.t-s.ft<.25;o+=tx(64,r.y+r.h/2+5,MI[i][0],15,{c:fl?INK:'#fff',op:p,a:'start'});if(i<n-1)o+=`<rect x="64" y="${r.y+r.h-.5}" width="190" height="1" fill="#fff" fill-opacity="${.06*p}"/>`});o+='</g>'}}
  if(s.toast){const a=cl((s.t-s.tt)/.3,0,1)*cl((2.4-(s.t-s.tt))/.4,0,1),w=tw(s.toast[1],13)+40;o+=`<path d="${capsule(200-w/2,540-10*(1-a),w,40)}" fill="${W(.92)}" fill-opacity="${a}"/>`+tx(200,565-10*(1-a),s.toast[1],13,{c:INK,op:a})}
  return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
