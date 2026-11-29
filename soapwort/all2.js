{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,setAmbient,ING,imgOf,pid,READY,capsule,rr}=window.SW;
const TAU=Math.PI*2,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const F=[['Soapwort','herb',30],['Sea kelp','tide',25],['Kaolin','clay',20],['Rose','bloom',15],['Calendula','herb',10]];
const fi=(f,i)=>imgOf(f[1],i+2);
const imgP=(d,f,veil=.38)=>f&&READY[f]?`<path d="${d}" fill="url(#${pid(f)})"/><path d="${d}" fill="#000" fill-opacity="${veil}"/>`:`<path d="${d}" fill="${W(.12)}"/>`;
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const ptr=(s,on)=>{s.el.style.cursor=on?'pointer':''};
/* a tooltip that buds out of an anchor through a thin neck */
function bud(x,y,w,h,k,lines,dir=1){if(k<.02)return '';const e=ease(k),ty=y+dir*(14+h/2)*e,ww=w*(.35+.65*e),hh=h*e;let o=`<circle cx="${x}" cy="${y+dir*7*e}" r="${4*e}" fill="${W(.94)}"/>`;
 o+=`<path d="${rr(x-ww/2,ty-hh/2,ww,hh,Math.min(16,hh/2))}" fill="${W(.94)}"/>`;if(k>.6)lines.forEach((l,i)=>{o+=tx(x,ty-(lines.length-1)*9+i*18+4.5,l,i?12:13,{c:INK,op:((k-.6)/.4)*(i?.6:1),w:i?400:500})});return o}

/* W01 B · gather, then become the content */
COMP.Gather={w:520,h:400,init(s){s.c0=s.t;COMP.Gather.reset(s)},
 reset(s){s.c0=s.t;s.ch=0;s.B=F.map((f,i)=>{const a=i/5*TAU+.6;return {x:260+Math.cos(a)*320,y:190+Math.sin(a)*260,r:8,f,i}})},
 down(s){COMP.Gather.reset(s)},move(s){ptr(s,1)},
 step(s){const T=s.t-s.c0;s.B.forEach((b,i)=>{const k=cl((T-i*.25)/2,0,1);b.r=calm(b,'r',T>7?2:8+(118*Math.sqrt(b.f[2]/100)-8)*ease(k),.06,.6);if(T<2.6){b.x=lerp(b.x,260,.02);b.y=lerp(b.y,190,.02)}});
  for(let k=0;k<3;k++)relax(s.B,{grav:.02,cx:260,cy:190,ov:.9});if(T>2.6&&!s.ch){s.ch=1;SND.chime()}if(T>7.6)COMP.Gather.reset(s)},
 draw(s){const T=s.t-s.c0,lk=cl((T-2.7)/.6,0,1);let o=foam(s.B.map(b=>({...b,img:fi(b.f,b.i),veil:.25+.15*lk,veilC:'#000'})),3);
  if(lk>0)s.B.forEach(b=>{const z=b.r/60;o+=tx(b.x,b.y+z*4,b.f[2]+'%',Math.max(14,24*z),{c:'#fff',w:300,op:lk})+tx(b.x,b.y+z*4+Math.max(12,15*z),b.f[0],Math.max(10,11*z),{c:'#fff',op:.75*lk})});
  o+=tx(260,388,T<2.7?'Putting your formula together.':'Meet No. 215.',15,{c:'#fff',op:.75});return o}};

/* W01 C · the small two-cell loader */
COMP.Duo={w:340,h:80,init(){},step(){},
 draw(s){const k=Math.sin(s.t*1.6),r1=17+5*k,r2=17-5*k,x1=60-r1+2,x2=60+r2-2;return foam([{x:x1,y:40,r:r1,fill:W(.85)},{x:x2,y:40,r:r2,fill:W(.25)}],2.4)+tx(108,36,'Reading 13 nights of notes',14,{c:'#fff',a:'start'})+tx(108,55,'Your suggestion will be ready in a moment.',12,{c:'#fff',op:.45,a:'start'})}};

/* W02 B · "In your bottle" badges in the web library */
const LIB=[['Soapwort','In your bottle',['No. 215 · 30%','Part of your current formula.']],['Calendula','+1%',['No. 216 · 4%','Up from 3% in No. 215.']],['Nettle',null],['Chamomile',null]];
COMP.LibBadge={w:760,h:380,init(s){s.hb=-1;s.op=-1;s.K=LIB.map(()=>({k:0}))},
 card:i=>({x:10+i*188,y:20,w:176,h:300}),
 bpos(i){const c=COMP.LibBadge.card(i),t=LIB[i][1];const w=tw(t,11)+22;return {x:c.x+12,y:c.y+12,w,h:26}},
 move(s){s.hb=-1;LIB.forEach((l,i)=>{if(!l[1])return;const b=COMP.LibBadge.bpos(i);if(s.px>b.x-4&&s.px<b.x+b.w+4&&s.py>b.y-4&&s.py<b.y+b.h+4)s.hb=i});ptr(s,s.hb>=0)},
 leave(s){s.hb=-1},down(s){s.op=s.hb===s.op?-1:s.hb;if(s.op>=0)SND.soft()},
 step(s){s.K.forEach((k,i)=>{k.k=lerp(k.k,(i===s.hb||i===s.op)?1:0,.12)})},
 draw(s){let o='';const g=ING.filter(x=>x.l==='herb');LIB.forEach((l,i)=>{const c=COMP.LibBadge.card(i),d=rr(c.x,c.y,c.w,c.h,20);o+=imgP(d,imgOf('herb',i),.3);o+=tx(c.x+16,c.y+c.h-36,l[0],17,{c:'#fff',a:'start'})+tx(c.x+16,c.y+c.h-16,g[i].d,12,{c:'#fff',op:.6,a:'start'});
   if(l[1]){const b=COMP.LibBadge.bpos(i),k=s.K[i].k;o+=`<path d="${capsule(b.x,b.y,b.w+k*4,b.h)}" fill="${W(.94)}"/>`+tx(b.x+b.w/2+k*2,b.y+17,l[1],11,{c:INK,w:500})}});
  LIB.forEach((l,i)=>{if(!l[1])return;const b=COMP.LibBadge.bpos(i);o+=bud(b.x+b.w/2+20,b.y+b.h,180,52,s.K[i].k,l[2],1)});return o}};

/* W02 C · Estimated badge on nights left */
COMP.Est={w:340,h:170,init(s){s.k=0;s.on=false},
 inB(s){return s.px>110&&s.px<206&&s.py>58&&s.py<90},move(s){ptr(s,COMP.Est.inB(s))},down(s){if(COMP.Est.inB(s)){s.on=!s.on;SND.soft()}else s.on=false},
 step(s){s.k=lerp(s.k,s.on?1:0,.12)},
 draw(s){let o=tx(4,92,'18',84,{c:'#fff',w:200,a:'start'})+tx(6,118,'nights left',14,{c:'#fff',op:.6,a:'start'});o+=`<path d="${capsule(114,62,88,26)}" fill="${W(.14+.1*s.k)}"/>`+tx(158,79,'Estimated',11,{c:'#fff'});
  return o+bud(158,88,196,52,s.k,['Based on your usual use.','About one pump a night.'],1)}};

/* W03 B · radio: bottle size, the bubbles are the sizes */
const SZ=[['30 ml','$24',38],['60 ml','$38',50],['90 ml','$52',62]];
COMP.Size={w:600,h:230,init(s){s.sel=1;s.hv=-1;s.R=SZ.map(z=>({r:z[2]}));s.X=[]},
 move(s){s.hv=-1;s.X.forEach((x,i)=>{if(Math.hypot(s.px-x,s.py-100)<s.R[i].r)s.hv=i});ptr(s,s.hv>=0)},leave(s){s.hv=-1},
 down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(SZ[s.sel][2]/2)}},
 step(s){s.R.forEach((c,i)=>{c.r=calm(c,'r',SZ[i][2]+(i===s.sel?14:i===s.hv?5:0),.07,.6)});const tot=s.R.reduce((a,c)=>a+2*c.r-6,0);let x=300-tot/2;s.X=s.R.map(c=>{const cx=x+c.r;x+=2*c.r-6;return cx})},
 draw(s){const B=s.R.map((c,i)=>({x:s.X[i],y:100+(62-c.r)*.6,r:c.r,fill:i===s.sel?W(.94):W(i===s.hv?.16:.09)}));let o=foam(B,3);
  B.forEach((b,i)=>{o+=tx(b.x,b.y+5,SZ[i][0],15,{c:i===s.sel?INK:'#fff'})+tx(b.x,196,SZ[i][1],14,{c:'#fff',op:i===s.sel?.9:.45})});return o}};

/* W03 B · checkboxes as chips that widen to make room for a check */
const FEEL=['Comfortable','Tight','Oily','Dry','Red','Not sure'];
COMP.Chips={w:340,h:170,init(s){s.on=[0,1,0,0,1,0];s.Wd=FEEL.map((f,i)=>({w:tw(f,15)+36+(s.on[i]?24:0)}));s.L=[];s.hv=-1},
 move(s){s.hv=-1;s.L.forEach((c,i)=>{if(s.px>c.x&&s.px<c.x+c.w&&s.py>c.y&&s.py<c.y+46)s.hv=i});ptr(s,s.hv>=0)},leave(s){s.hv=-1},
 down(s){if(s.hv<0)return;s.on[s.hv]^=1;s.on[s.hv]?SND.drop(18):SND.pop(14)},
 step(s){s.Wd.forEach((c,i)=>{c.w=calm(c,'w',tw(FEEL[i],15)+36+(s.on[i]?26:0),.07,.62)});let x=0,y=8;s.L=s.Wd.map(c=>{if(x+c.w>340){x=0;y+=54}const r={x,y,w:c.w};x+=c.w+8;return r})},
 draw(s){let o='';s.L.forEach((c,i)=>{const on=s.on[i];o+=`<path d="${capsule(c.x,c.y,c.w,46)}" fill="${on?W(.94):W(i===s.hv?.15:.08)}"/>`+tx(c.x+18,c.y+28,FEEL[i],15,{c:on?INK:'#fff',a:'start'});const k=cl((c.w-(tw(FEEL[i],15)+36))/26,0,1);if(k>.3)o+=`<g opacity="${(k-.3)/.7}">${check(c.x+c.w-22,c.y+23,INK,.85)}</g>`});return o}};

/* W03 B · toggle whose knob stretches like a membrane while it travels */
const TG=[['Breathing cues','First minute of each night'],['Ambient sound','Kelp · water moving'],['Night reminder','9:30 pm']];
COMP.Liquid={w:340,h:210,init(s){s.on=[1,1,0];s.p=s.on.slice();s.pr=-1},
 idx(s){const i=Math.floor(s.py/70);return i>=0&&i<3?i:-1},move(s){ptr(s,COMP.Liquid.idx(s)>=0)},
 down(s){s.pr=COMP.Liquid.idx(s)},up(s){const i=s.pr;s.pr=-1;if(i<0||i!==COMP.Liquid.idx(s))return;s.on[i]^=1;s.on[i]?SND.drop(14):SND.pop(14)},
 step(s){s.on.forEach((v,i)=>{s.p[i]=lerp(s.p[i],v,.09)})},
 draw(s){let o='';TG.forEach(([a,b],i)=>{const y=i*70+35,p=s.p[i],st=(1-Math.abs(2*p-1))*20+(s.pr===i?4:0),x=lerp(285,307,p),w=26+st;
   o+=tx(4,y-2,a,15,{c:'#fff',a:'start'})+tx(4,y+17,b,12,{c:'#fff',op:.45,a:'start'});
   o+=`<path d="${capsule(270,y-16,52,32)}" fill="${W(.14)}"/>`;const fx=270,fw=x+w/2+3-fx;if(p>.02)o+=`<path d="${capsule(fx,y-16,Math.max(32,fw),32)}" fill="${W(.92)}" fill-opacity="${cl(p*1.6,0,1)}"/>`;
   o+=`<path d="${capsule(x-w/2,y-13,w,26)}" fill="${p>.5?INK:'#fff'}"/>`;if(i<2)o+=`<rect x="4" y="${y+34}" width="320" height="1" fill="#fff" fill-opacity=".06"/>`});return o}};

/* W04 B · one ingredient against the base, stepped within its range */
COMP.CalBase={w:560,h:300,init(s){s.v=3;s.p=3;s.over=0;s.A={r:60};s.Bs={r:120};s.tk={r:13}},
 X:v=>60+(v-1)/4*440,
 pick(s){const raw=1+(s.px-60)/440*4;s.over=Math.max(0,raw-5);const v=cl(Math.round(raw),1,5);if(v!==s.v){s.v=v;SND.tick()}},
 down(s){if(s.py>220){s.drag=true;COMP.CalBase.pick(s);SND.drop(20)}},move(s){if(s.drag)COMP.CalBase.pick(s);ptr(s,s.py>220)},up(s){s.drag=false;s.over=0},
 step(s){s.p=lerp(s.p,s.v,.3);s.A.r=calm(s.A,'r',44+s.v*10,.07,.6);s.Bs.r=calm(s.Bs,'r',128-s.v*4,.07,.6);s.tk.r=s.drag?16:lerp(s.tk.r,13,.2)},
 draw(s){const ra=s.A.r,rb=s.Bs.r,cx=380,xa=cx-rb-ra*0.15,xb=cx;let o=foam([{x:xb-rb-ra+16,y:115,r:ra,img:imgOf('herb',1),veil:.2,veilC:'#000'},{x:xb,y:115,r:rb,fill:W(.08)}],3);
  o+=tx(xb-rb-ra+16,120,'Calendula',13,{c:'#fff'})+tx(xb,112,'Base',14,{c:'#fff',op:.6})+tx(xb,132,(100-s.v-0)+'%',12,{c:'#fff',op:.4});
  o+=tx(14,64,s.v+'%',56,{c:'#fff',w:200,a:'start'});if(s.v!==3)o+=tx(16,90,'Started at 3%',12,{c:'#fff',op:.45,a:'start'});
  const X=COMP.CalBase.X,y=252;o+=`<path d="${capsule(52,y-4,456,8)}" fill="${W(.1)}"/><path d="${capsule(52,y-4,X(s.p)-52+8,8)}" fill="${W(.6)}"/>`;for(let v=1;v<=5;v++)o+=`<circle cx="${X(v)}" cy="${y}" r="2.5" fill="#fff" fill-opacity=".5"/>`+tx(X(v),y+28,v+'%',12,{c:'#fff',op:v===s.v?.9:.35});
  const sq=Math.min(s.over*6,4);o+=`<ellipse cx="${X(s.p)}" cy="${y}" rx="${s.tk.r-sq}" ry="${s.tk.r+sq*.5}" fill="#fff"/>`;if(s.over>.15)o+=tx(280,212,"You've reached the upper limit.",13,{c:'#fff',op:.6});return o}};

/* W04 C · stepped: move the next delivery */
const DL=[['Dec 9','On time'],['Dec 16','+1 week'],['Dec 23','+2 weeks'],['Dec 30','+3 weeks']];
COMP.Deliv={w:340,h:190,init(s){s.v=0;s.p=0;s.R=DL.map(()=>({r:12}))},
 xs:i=>30+i*93,pick(s){const v=cl(Math.round((s.px-30)/93),0,3);if(v!==s.v){s.v=v;SND.tick()}},
 down(s){if(s.py>100){s.drag=true;COMP.Deliv.pick(s)}},move(s){if(s.drag)COMP.Deliv.pick(s);ptr(s,s.py>100)},up(s){s.drag=false},
 step(s){s.p=lerp(s.p,s.v,.18);s.R.forEach((c,i)=>{c.r=calm(c,'r',i===s.v?(s.drag?17:15):i<s.v?8:6,.07,.6)})},
 draw(s){let o=tx(0,24,'Next bottle ships',13,{c:'#fff',op:.5,a:'start'})+tx(-2,74,DL[s.v][0],46,{c:'#fff',w:200,a:'start'});const y=130,x0=30,x3=309,xp=lerp(x0,x3,s.p/3);
  o+=`<path d="${capsule(x0-4,y-3,x3-x0+8,6)}" fill="${W(.1)}"/><path d="${capsule(x0-4,y-3,xp-x0+8,6)}" fill="${W(.7)}"/>`;s.R.forEach((c,i)=>{const x=COMP.Deliv.xs(i);o+=`<circle cx="${x}" cy="${y}" r="${c.r}" fill="${i<=s.v?'#f2f2f0':'#2a2a28'}"/>`+tx(x,y+36,DL[i][1],11,{c:'#fff',op:i===s.v?.9:.4})});return o}};

/* W05 B · check-in history: typographic rows that open */
const HIS=[[13,'Tight · Red','Nov 27','Tight around the nose after the mask.'],[12,'Comfortable','Nov 26','Nothing to note.'],[11,'Tight · Dry','Nov 25','Skipped the toner.'],[10,null,'Nov 24',''],[9,'Comfortable','Nov 23','Rain on, felt calm.'],[8,'Oily','Nov 22','Warm night.']];
COMP.Hist={w:340,h:470,init(s){s.R=HIS.map(h=>({d:h,h:56,a:1}));s.open=-1;s.hv=-1;s.add=false},
 move(s){s.hv=-1;let y=56;s.R.forEach((r,i)=>{if(s.py>y&&s.py<y+r.h)s.hv=i;y+=r.h});s.ha=s.py<44&&s.px>220;ptr(s,s.hv>=0||s.ha)},leave(s){s.hv=-1},
 down(s){if(s.ha&&!s.add){s.add=true;s.R.unshift({d:[14,'Comfortable','Nov 28','Rain on.'],h:0,a:0,nw:1});s.open=-1;SND.drop(18);return}if(s.hv>=0){s.open=s.open===s.hv?-1:s.hv;SND.soft()}},
 step(s){s.R.forEach((r,i)=>{r.h=calm(r,'h',i===s.open&&r.d[1]?104:56,.07,.62);r.a=lerp(r.a,1,.06)})},
 draw(s){let o=tx(0,26,'The past few nights.',20,{c:'#fff',w:300,a:'start'});o+=`<path d="${capsule(240,6,100,32)}" fill="${s.add?W(.06):W(s.ha?.18:.12)}"/>`+tx(290,27,s.add?'Saved':'Add tonight',12,{c:'#fff',op:s.add?.5:1});
  o+='<defs><clipPath id="hcl"><rect x="0" y="52" width="340" height="418"/></clipPath></defs><g clip-path="url(#hcl)">';let y=56;s.R.forEach((r,i)=>{const [n,t,dt,note]=r.d,a=r.a,cy=y+28;
   if(r.nw&&a<.98)o+=`<circle cx="14" cy="${cy}" r="${10*(1-a)}" fill="#fff" fill-opacity="${1-a}"/>`;
   o+=`<g opacity="${a}">`+tx(0,cy+8,n,26,{c:'#fff',w:200,a:'start'})+tx(46,cy+5,t||'No check-in',15,{c:'#fff',op:t?.95:.35,a:'start'})+tx(340,cy+5,dt,12,{c:'#fff',op:.4,a:'end'});
   const k=cl((r.h-56)/48,0,1);if(k>.05)o+=tx(46,cy+36,note,13,{c:'#fff',op:.6*k,a:'start'})+tx(46,cy+60,'Edit note',12,{c:'#fff',op:.4*k,a:'start'});
   o+=`</g><rect x="0" y="${y+r.h-.5}" width="340" height="1" fill="#fff" fill-opacity=".08"/>`;y+=r.h});return o+'</g>'}};

/* W06 B · ambient sound menu emerging from the sound button; background crossfades */
const SNDS=[['Leaf','Rain on leaves','herb'],['Kelp','Water moving','tide'],['Silt','Wind over stone','clay'],['Petal','Birds in the garden','bloom'],['Silence','Just the room',null]];
COMP.SoundMenu={w:360,h:700,init(s){s.sel=1;s.prev=1;s.ft=-9;s.open=false;s.k=0;s.hv=-1;s.H=SNDS.map(()=>({h:52}))},
 item(s,i){const y0=560-(SNDS.length)*55;return {x:30,y:y0+i*55,w:230,h:s.H[i].h}},
 move(s){s.hv=-1;if(s.open)SNDS.forEach((m,i)=>{const r=COMP.SoundMenu.item(s,i);if(s.px>r.x&&s.px<r.x+r.w&&s.py>r.y&&s.py<r.y+52)s.hv=i});s.hb=Math.hypot(s.px-60,s.py-630)<28;ptr(s,s.hv>=0||s.hb)},
 down(s){if(s.hb){s.open=!s.open;s.open?SND.drop(20):SND.pop(14);return}if(s.hv>=0){if(s.hv!==s.sel){s.prev=s.sel;s.sel=s.hv;s.ft=s.t;SND.drop(16);if(AU.on)setAmbient(SNDS[s.sel][2])}return}if(s.open){s.open=false;SND.pop(14)}},
 step(s){s.k=go(s,'k',s.open?1:0,.1);s.H.forEach((h,i)=>{h.h=calm(h,'h',i===s.hv?56:52,.07,.62)})},
 draw(s){const bg=(k,a)=>{const f=k?imgOf(k,0):null;return f&&READY[f]?`<rect width="360" height="700" fill="url(#${pid(f)})" opacity="${a}"/>`:`<rect width="360" height="700" fill="#151514" opacity="${a}"/>`};
  const fk=cl((s.t-s.ft)/1.6,0,1);let o=bg(SNDS[s.prev][2],1)+bg(SNDS[s.sel][2],fk)+`<rect width="360" height="700" fill="#000" fill-opacity="${.35+.25*s.k}"/>`;
  const br=(Math.sin(s.t/10*TAU)+1)/2;o+=tx(180,190,'0:48',86*(.9+.1*br),{c:'#fff',w:200})+tx(180,232,'Breathe out.',15,{c:'#fff',op:.75});
  const k=s.k;SNDS.forEach((m,i)=>{const r=COMP.SoundMenu.item(s,i),p=ease(cl(k*1.4-(SNDS.length-1-i)*.08,0,1));if(p<.02)return;const y=lerp(612,r.y,p),on=i===s.sel;
   o+=`<path d="${capsule(r.x,y,r.w*(.4+.6*p),r.h*p)}" fill="${on?W(.92):W(i===s.hv?.3:.2)}"/>`;if(p>.6){const a=(p-.6)/.4,c=on?INK:'#fff';o+=tx(r.x+22,y+22,m[0],14,{c,op:a,a:'start'})+tx(r.x+22,y+39,m[1],11,{c,op:.6*a,a:'start'});if(on)o+=`<g opacity="${a}">${check(r.x+r.w-26,y+26,INK,.85)}</g>`}});
  if(k>.02)o+=`<path d="M${52},${612-10*k}Q60,${600-20*k} 68,${612-10*k}V${612}H52Z" fill="${W(.2)}" fill-opacity="${1-k}"/>`;
  o+=foam([{x:60,y:630,r:28,fill:s.open?W(.92):W(.2)},{x:116,y:630,r:28,fill:W(.2)}],3);
  o+=`<path d="${rr(51,624,5,12,1.2)}" fill="${s.open?INK:'#fff'}"/><path d="M56,624L63,618V642L56,636Z" fill="${s.open?INK:'#fff'}"/><path d="${rr(110,622,4,16,1.5)}" fill="#fff"/><path d="${rr(118,622,4,16,1.5)}" fill="#fff"/>`;
  o+=tx(300,636,SNDS[s.sel][0],13,{c:'#fff',op:.7,a:'end'});return o}};

/* W07 B · formula toolbar that gathers when there is something to undo */
COMP.Edit={w:640,h:330,init(s){s.base=[40,35,25];s.P=s.base.slice();s.hist=[];s.fut=[];s.B=[0,1,2].map(i=>({x:320+(i-1)*60,y:140,r:40,i}));s.T=[0,1,2].map(()=>({r:0}));s.hv=-1;s.ht=-1;s.D=[]},
 TX:[262,320,378],TY:290,
 move(s){s.hv=hit(s.B,s.px,s.py);s.ht=-1;COMP.Edit.TX.forEach((x,i)=>{if(Math.hypot(s.px-x,s.py-COMP.Edit.TY)<28&&s.T[i].r>20)s.ht=i});ptr(s,s.hv>=0||s.ht>=0)},leave(s){s.hv=-1;s.ht=-1},
 down(s){if(s.hv>=0){const i=s.hv;if(s.P[i]>=60)return;s.hist.push(s.P.slice());s.fut=[];const add=5;s.P=s.P.map((p,j)=>j===i?p+add:Math.max(5,p-add/2));SND.drop(20);return}
  if(s.ht===0&&s.hist.length){s.fut.push(s.P.slice());s.P=s.hist.pop();SND.soft()}else if(s.ht===1&&s.fut.length){s.hist.push(s.P.slice());s.P=s.fut.pop();SND.soft()}else if(s.ht===2){s.P=s.base.slice();s.hist=[];s.fut=[];SND.pop(14)}},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',150*Math.sqrt(s.P[i]/100),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.02,cx:320,cy:135,ov:.9});
  const dirty=s.hist.length||s.fut.length;s.T.forEach((t,i)=>{const show=dirty&&(i!==1||true);t.r=calm(t,'r',show?(i===s.ht?(s.down?24:28):26):0,.06,.6)})},
 draw(s){const NM=['Leaf','Kelp','Petal'],LL=['herb','tide','bloom'];let o=foam(s.B.map((b,i)=>({...b,img:imgOf(LL[i],i+1),veil:i===s.hv?.15:.35,veilC:'#000'})),3);
  s.B.forEach((b,i)=>{o+=tx(b.x,b.y+2,Math.round(s.P[i])+'%',Math.max(14,b.r*.3),{c:'#fff',w:300})+tx(b.x,b.y+20,NM[i],11,{c:'#fff',op:.7})});
  const C=COMP.Edit,gap=s.T.reduce((a,t)=>a+t.r,0)/78;const xs=C.TX.map((x,i)=>320+(x-320)*Math.min(1,gap*1.05));const T=s.T.map((t,i)=>({x:xs[i],y:C.TY,r:t.r,fill:W(i===s.ht?.24:.12)})).filter(t=>t.r>.6);
  o+=foam(T,3);const can=[s.hist.length,s.fut.length,1];s.T.forEach((t,i)=>{if(t.r<14)return;const a=(t.r-14)/14*(can[i]?1:.35),x=xs[i],y=C.TY;
   if(i<2)o+=`<g opacity="${a}" transform="translate(${x},${y}) scale(${i?-1:1},1)"><path d="M5,6 A7,7 0 1 0 -6,-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9,-8 L-6,-2 L0,-5Z" fill="#fff"/></g>`;else o+=tx(x,y+4,'Reset',11,{c:'#fff',op:a})});
  if(!s.hist.length&&!s.fut.length)o+=tx(320,296,'Tap an ingredient to add a little more.',13,{c:'#fff',op:.4});return o}};

/* W08 B · hold, and the ingredients form the next bottle */
const BOT='M150,40H190Q196,40 196,46V86Q196,94 204,98L226,108Q244,116 244,138V330Q244,350 224,350H116Q96,350 96,330V138Q96,116 114,108L136,98Q144,94 144,86V46Q144,40 150,40Z';
const ANC=[[170,290,44],[134,210,30],[204,214,32],[170,154,26],[170,70,14]];
COMP.Form={w:340,h:480,init(s){s.p=0;s.done=0;s.B=F.map((f,i)=>({x:170+Math.cos(i*1.3)*40,y:200+Math.sin(i*1.3)*30,r:30,f,i}));s.q=0},
 onBtn(s){return s.py>392&&s.py<452},move(s){ptr(s,COMP.Form.onBtn(s))},
 down(s){if(!COMP.Form.onBtn(s))return;if(s.done){s.done=0;s.p=0;SND.soft();return}s.hold=true;s.q=1;SND.drop(30)},up(s){s.hold=false},
 step(s,dt){if(s.hold&&!s.done){s.p=Math.min(1,s.p+dt/1.5);if(s.p>=1){s.done=s.t;s.hold=false;SND.chime()}}else if(!s.done)s.p=Math.max(0,s.p-dt/.85);s.q=lerp(s.q,s.hold?1:0,.25);
  const e=ease(s.p);s.B.forEach((b,i)=>{const free=100*Math.sqrt(b.f[2]/100),a=ANC[i];b.r=calm(b,'r',lerp(free,a[2],e),.07,.6);if(e>.02){b.x=lerp(b.x,a[0],.08*e);b.y=lerp(b.y,a[1],.08*e)}});
  for(let k=0;k<2;k++)relax(s.B,{grav:.02*(1-e),cx:170,cy:200,ov:.9});clampRect(s.B,10,330,30,370)},
 draw(s){const e=ease(s.p);let o=`<path d="${BOT}" fill="${W(.07*e)}"/>`;o+=foam(s.B.map(b=>({...b,img:fi(b.f,b.i),veil:.3,veilC:'#000'})),3);
  if(s.done){const a=cl((s.t-s.done)/.5,0,1);o+=`<path d="${capsule(118,214,104,30)}" fill="${W(.94)}" fill-opacity="${a}"/>`+tx(170,234,'No. 216',13,{c:INK,op:a,w:500})}
  const q=s.q,w=330*(1-.035*q),h=56*(1-.09*q),d=capsule(170-w/2,422-h/2,w,h);o+=`<path d="${d}" fill="${s.done?W(.94):W(.12)}"/>`;
  if(!s.done&&s.p>0)o+=`<defs><clipPath id="fm"><path d="${d}"/></clipPath></defs><rect x="${170-w/2}" y="${422-h/2}" width="${w*s.p}" height="${h}" fill="${W(.2)}" clip-path="url(#fm)"/>`;
  o+=tx(170,427,s.done?'Review order':s.p>0?'Taking shape':'Hold to set formula',15,{c:s.done?INK:'#fff',w:s.done?500:400});o+=tx(170,474,s.done?'No. 216 is ready.':'No order will be placed yet.',12,{c:'#fff',op:.45});return o}};

/* W09 B · tab bar: icons stay put, the highlight stretches across */
const TABS=[['Tonight','moon'],['Bottle','bottle'],['You','you']];
const ICON={moon:(x,y,c)=>`<path d="M${x+4},${y-9}A9.5,9.5 0 1 0 ${x+9},${y+4}A7.5,7.5 0 0 1 ${x+4},${y-9}Z" fill="${c}"/>`,bottle:(x,y,c)=>`<path d="${rr(x-6,y-4,12,14,4)}" fill="${c}"/><path d="${rr(x-3,y-10,6,5,1.5)}" fill="${c}"/>`,you:(x,y,c)=>`<circle cx="${x}" cy="${y-4}" r="4.6" fill="${c}"/><path d="M${x-8},${y+10}Q${x-8},${y+2} ${x},${y+2}Q${x+8},${y+2} ${x+8},${y+10}Z" fill="${c}"/>`};
COMP.TabsB={w:340,h:84,init(s){s.sel=0;s.L=26;s.R=118;s.hv=-1},X:i=>26+i*96,
 move(s){const i=Math.floor((s.px-26)/96);s.hv=i>=0&&i<3&&s.py>8&&s.py<76?i:-1;ptr(s,s.hv>=0)},leave(s){s.hv=-1},
 down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(16)}},
 step(s){const tl=COMP.TabsB.X(s.sel),tr=tl+92,right=tr>s.R;s.L=lerp(s.L,tl,right?.06:.2);s.R=lerp(s.R,tr,right?.2:.06)},
 draw(s){let o=`<path d="${capsule(18,8,304,68)}" fill="#1e1e1c"/><path d="${capsule(s.L,14,s.R-s.L,56)}" fill="${W(.15)}"/>`;
  TABS.forEach((t,i)=>{const x=COMP.TabsB.X(i)+46,on=i===s.sel;o+=ICON[t[1]](x,32,on?'#fff':W(i===s.hv?.8:.5))+tx(x,60,t[0],11,{c:'#fff',op:on?1:.5})});return o}};

document.querySelectorAll('[data-x]').forEach(el=>mount(el,COMP[el.dataset.x],{fit:true}));

/* W10 B · conventional field, the label on the bottle updates live */
document.querySelectorAll('.namer2').forEach(nm=>{const inp=nm.querySelector('input'),lab=nm.querySelector('.lab2'),cnt=nm.querySelector('.n'),msg=nm.querySelector('.msg'),save=nm.querySelector('.save'),skip=nm.querySelector('.skip');
 const upd=()=>{const v=inp.value.trim();lab.classList.toggle('on',!!v);lab.querySelector('b').textContent=v||'';cnt.textContent=`${inp.value.length}/18`;cnt.classList.toggle('max',inp.value.length>=18);msg.textContent=inp.value.length>=18?'18 characters fit on the label.':''};
 inp.addEventListener('input',upd);save.onclick=()=>{msg.textContent=inp.value.trim()?'Saved to No. 215.':'Saved as No. 215.';SND.chime()};skip.onclick=()=>{inp.value='';upd();msg.textContent='Just the number, then.';SND.soft()};upd()});
}
