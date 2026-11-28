{
const {COMP,mount,foam,calm,hit,relax,tx,tw,SND,capsule,rr}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=a=>`rgba(255,255,255,${a})`,INK='#141413',TAU=Math.PI*2;
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const ptr=(s,on)=>{s.el.style.cursor=on?'pointer':''};
const inR=(s,x,y,w,h)=>s.px>x&&s.px<x+w&&s.py>y&&s.py<y+h;
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const chev=(x,y,c,op=1,rot=0)=>`<path d="M${x-3},${y-6}L${x+3},${y}L${x-3},${y+6}" stroke="${c}" stroke-opacity="${op}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`;
const T=(x,y,s,fs,o={})=>tx(x,y,s,fs,{c:'#fff',...o});

/* ============ W01 ============ */
/* A · determinate: two surfaces close a seam in proportion to progress, then become the formula card */
COMP.Seam={w:340,h:300,init(s){s.t0=0;s.p=0},down(s){s.t0=s.t;s.p=0;s.ch=0},move(s){ptr(s,1)},
 step(s){const T_=s.t-s.t0;const tgt=cl(T_/4.2,0,1);s.p=lerp(s.p,tgt<.35?tgt*.9:tgt<.6?.32+(tgt-.35)*.6:tgt,.06);if(T_>4.4&&!s.ch){s.ch=1;SND.chime()}if(T_>8)s.t0=s.t},
 draw(s){const T_=s.t-s.t0,p=s.p,done=cl((T_-4.3)/.7,0,1),e=ease(done);let o='';
  if(e<1){const gap=(1-p)*90,r=56;o+=foam([{x:170-r-gap/2+6,y:130,r,fill:W(.14)},{x:170+r+gap/2-6,y:130,r,fill:W(.26)}],3*(1-e)+.01)}
  if(e>0){const w=lerp(250,300,e),h=lerp(140,150,e);o+=`<path d="${rr(170-w/2,130-h/2,w,h,lerp(70,26,e))}" fill="${W(.94)}" fill-opacity="${e}"/>`+T(170-w/2+22,110,'No. 215',22,{c:INK,a:'start',op:e,w:300})+T(170-w/2+22,180,'Silt · Kaolin, Rose, Calendula',12,{c:INK,a:'start',op:.6*e})}
  o+=T(170,252,done>0?'Meet No. 215.':'Putting your formula together.',14,{op:.75})+T(170,276,Math.round(p*100)+'%',12,{op:.4});return o}};
/* B · indeterminate: a pocket of air passes through three cells; when data arrives they flatten into the list's dividers */
COMP.Pocket={w:340,h:300,init(s){s.ld=false;s.lt=0},down(s){s.ld=!s.ld;s.lt=s.t;SND.soft()},move(s){ptr(s,1)},
 step(){},
 draw(s){const k=s.ld?ease(cl((s.t-s.lt)/.6,0,1)):1-ease(cl((s.t-s.lt)/.4,0,1));let o='';
  if(k<.99){const ph=(s.t*.7)%1,B=[0,1,2].map(i=>{const d=Math.abs(((ph*4-i-.5)%4+4)%4-.5),r=14+6*cl(d,0,1);return {x:120+i*50,y:80,r:r*(1-k),fill:W(.2+.08*i)}});o+=foam(B.filter(b=>b.r>.6),2.4)}
  [0,1,2].forEach(i=>{const y=lerp(80,60+i*60,k),w=lerp(0,300,k);if(k>0)o+=`<rect x="${170-w/2}" y="${y+28}" width="${w}" height="1" fill="#fff" fill-opacity=".1"/>`;if(k>.5)o+=T(20,y+10,['Night 13 · Tight, Red','Night 12 · Comfortable','Night 11 · Tight, Dry'][i],14,{a:'start',op:(k-.5)*2})});
  if(k<.5)o+=T(170,150,'Loading your notes',13,{op:.45*(1-k*2)});o+=T(170,286,s.ld?'Tap to reload':'Tap when it arrives',11,{op:.3});return o}};

/* ============ W02 ============ */
/* A · the badge opens to show what changed; dot / number / text on one screen */
COMP.BadgeOpen={w:340,h:330,init(s){s.op=-1;s.K=[0,0,0];s.n=3;s.ab=-9;s.dot=1},
 rows:[['Calendula','Leaf','+1%','3% → 4%'],['Rhassoul','Silt','−2%','12% → 10%'],['Rose','Petal','New','Added at 2%']],
 move(s){s.hv=-1;COMP.BadgeOpen.rows.forEach((r,i)=>{if(inR(s,0,84+i*58,340,54))s.hv=i});s.hn=inR(s,250,8,90,44);ptr(s,s.hv>=0||s.hn)},leave(s){s.hv=-1},
 down(s){if(s.hn){s.ab=s.t;SND.drop(10);return}if(s.hv>=0){s.op=s.op===s.hv?-1:s.hv;SND.soft()}},
 step(s){s.K=s.K.map((k,i)=>lerp(k,i===s.op?1:0,.16));if(s.ab>0&&s.t-s.ab>.45&&!s.abd){s.n++;s.abd=1}if(s.t-s.ab>.9)s.abd=0},
 draw(s){let o=T(0,26,'No. 216',22,{a:'start',w:300})+T(0,48,'What changes',12,{a:'start',op:.45});
  /* icons with a dot and a number badge */
  o+=`<path d="${rr(262,18,22,22,7)}" fill="${W(.55)}"/><circle cx="283" cy="19" r="4.5" fill="#fff"/>`;
  const sw=cl((s.t-s.ab)/.45,0,1),nr=9+(s.abd?3*(1-cl((s.t-s.ab-.45)/.4,0,1)):0);o+=`<path d="${rr(302,18,22,22,11)}" fill="${W(.55)}"/>`;
  if(s.ab>0&&sw<1)o+=`<circle cx="${lerp(270,322,ease(sw))}" cy="${lerp(70,20,ease(sw))}" r="${4}" fill="#fff" fill-opacity="${1-sw*.5}"/>`;
  o+=foam([{x:322,y:20,r:nr,fill:'#fff'}],1)+T(322,24,s.n,10,{c:INK,w:600});
  COMP.BadgeOpen.rows.forEach(([n,f,b,d],i)=>{const y=84+i*58,k=ease(s.K[i]);if(i===s.hv)o+=`<path d="${rr(-6,y,352,54,16)}" fill="${W(.05)}"/>`;
   o+=T(0,y+24,n,15,{a:'start'})+T(0,y+42,f,12,{a:'start',op:.45});
   const w0=tw(b,11)+20,w1=tw(d,12)+26,w=lerp(w0,w1,k),x=340-w;o+=`<path d="${capsule(x,y+15,w,26)}" fill="${W(lerp(.14,.94,k))}"/>`;
   o+=T(x+w/2,y+32,k<.5?b:d,k<.5?11:12,{c:k<.5?'#fff':INK,op:Math.abs(k-.5)*2,w:500});if(i<2)o+=`<rect x="0" y="${y+56}" width="340" height="1" fill="#fff" fill-opacity=".07"/>`});
  o+=T(0,282,'Tap a badge',11,{a:'start',op:.3})+T(340,282,'Tap the bell to add a note',11,{a:'end',op:.3});return o}};
/* B · a drop separates from the info dot and unfolds where there is room */
COMP.DropTip={w:600,h:340,init(s){s.hv=-1;s.K=[0,0,0,0]},
 pts:[[40,40,'Leaf · 3 ingredients','bottom'],[560,40,'Up from 3%','left'],[40,300,'About one pump a night','right'],[300,300,'Ships Dec 9','top']],
 move(s){s.hv=-1;COMP.DropTip.pts.forEach((p,i)=>{if(Math.hypot(s.px-p[0],s.py-p[1])<20)s.hv=i});ptr(s,s.hv>=0)},leave(s){s.hv=-1},
 step(s){s.K=s.K.map((k,i)=>lerp(k,i===s.hv?1:0,i===s.hv?.14:.2))},
 draw(s){let o=`<path d="${rr(80,70,440,200,28)}" fill="${W(.05)}"/>`+T(300,160,'No. 215',30,{w:200})+T(300,190,'Hover the dots',12,{op:.4});
  COMP.DropTip.pts.forEach(([x,y,t,side],i)=>{const k=ease(s.K[i]);o+=`<circle cx="${x}" cy="${y}" r="9" fill="${W(.2+.6*k)}"/>`+T(x,y+4,'i',11,{c:k>.5?INK:'#fff',w:600});
   if(k>.02){const w=tw(t,13)+30,h=36,dx={left:-1,right:1,top:0,bottom:0}[side],dy={top:-1,bottom:1,left:0,right:0}[side],dist=24+(dx?w/2:h/2),cx=x+dx*dist*k,cy=y+dy*dist*k;
    o+=`<circle cx="${x+dx*16*k}" cy="${y+dy*16*k}" r="${3.5*k}" fill="${W(.94)}"/><path d="${rr(cx-w*k/2,cy-h*k/2,w*k,h*k,h*k/2)}" fill="${W(.94)}"/>`;if(k>.6)o+=T(cx,cy+4.5,t,13,{c:INK,op:(k-.6)/.4})}});return o}};

/* ============ W03 ============ */
/* toggle · the active colour rolls over the track behind the thumb */
const TG=[['Breathing cues','First minute of each night'],['Ambient sound','Kelp · water moving'],['Night reminder','9:30 pm'],['Haptics','Unavailable on this device']];
COMP.Roll={w:340,h:280,init(s){s.on=[1,0,1,0];s.p=s.on.slice();s.dis=[0,0,0,1];s.pr=-1;s.hv=-1},
 idx(s){const i=Math.floor(s.py/70);return i>=0&&i<4?i:-1},move(s){s.hv=COMP.Roll.idx(s);ptr(s,s.hv>=0&&!s.dis[s.hv])},leave(s){s.hv=-1},
 down(s){const i=COMP.Roll.idx(s);if(i>=0&&!s.dis[i])s.pr=i},up(s){const i=s.pr;s.pr=-1;if(i<0||i!==COMP.Roll.idx(s))return;s.on[i]^=1;s.on[i]?SND.drop(14):SND.pop(14)},
 step(s){s.on.forEach((v,i)=>{s.p[i]=lerp(s.p[i],v,.11)})},
 draw(s){let o='';TG.forEach(([a,b],i)=>{const y=i*70+35,p=s.p[i],d=s.dis[i],op=d?.35:1;o+=T(4,y-2,a,15,{a:'start',op})+T(4,y+17,b,12,{a:'start',op:.45*op});
   const X=270,Wd=54,H=32,id='rl'+i+(s.id||'');o+=`<defs><clipPath id="${id}"><path d="${capsule(X,y-H/2,Wd,H)}"/></clipPath></defs><path d="${capsule(X,y-H/2,Wd,H)}" fill="${W(d?.06:i===s.hv?.18:.14)}"/>`;
   const kx=lerp(X+16,X+Wd-16,p),R=p*70;if(p>.01)o+=`<g clip-path="url(#${id})"><circle cx="${X+16-12}" cy="${y}" r="${R}" fill="${W(.92)}"/></g>`;
   const pr=s.pr===i;o+=`<ellipse cx="${kx}" cy="${y}" rx="${pr?15:13}" ry="${pr?12:13}" fill="${p>.5?INK:(d?W(.3):'#fff')}"/>`;if(i<3)o+=`<rect x="4" y="${y+34}" width="320" height="1" fill="#fff" fill-opacity=".06"/>`});return o}};
/* radio · the selected centre leaves as a drop and settles in the new choice */
const SZ=[['30 ml','$24'],['60 ml','$38'],['90 ml','$52'],['120 ml','Back in Jan']];
COMP.Transfer={w:340,h:300,step(){},init(s){s.sel=1;s.from=1;s.tt=-9;s.hv=-1;s.dis=[0,0,0,1]},
 move(s){const i=Math.floor((s.py-10)/70);s.hv=i>=0&&i<4&&s.px<340?i:-1;ptr(s,s.hv>=0&&!s.dis[s.hv])},leave(s){s.hv=-1},
 down(s){const i=s.hv;if(i<0||s.dis[i]||i===s.sel)return;s.from=s.sel;s.sel=i;s.tt=s.t;SND.drop(16)},
 draw(s){let o='';const k=ease(cl((s.t-s.tt)/.42,0,1));SZ.forEach(([a,b],i)=>{const y=10+i*70+30,d=s.dis[i];if(i===s.hv&&!d)o+=`<path d="${rr(-4,y-28,348,56,18)}" fill="${W(.05)}"/>`;
   o+=`<circle cx="22" cy="${y}" r="13" fill="${W(d?.05:.14)}"/>`+T(50,y+5,a,15,{a:'start',op:d?.35:1})+T(336,y+5,b,13,{a:'end',op:d?.3:.5})});
  const ya=10+s.from*70+30,yb=10+s.sel*70+30;if(k<1){const y=lerp(ya,yb,k),st=Math.sin(k*Math.PI);o+=`<ellipse cx="22" cy="${y}" rx="${7-2*st}" ry="${7+6*st}" fill="#fff"/>`;if(k<.3)o+=`<circle cx="22" cy="${ya}" r="${7*(1-k/.3)}" fill="#fff"/>`}else o+=`<circle cx="22" cy="${yb}" r="7" fill="#fff"/>`;return o}};

/* ============ W04 ============ */
/* stepped · each step borrows one drop from the base */
COMP.Borrow={w:560,h:300,init(s){s.v=3;s.p=3;s.F=[];s.A={r:74};s.B_={r:116}},
 X:v=>60+(v-1)/4*440,pick(s){const v=cl(Math.round(1+(s.px-60)/440*4),1,5);if(v!==s.v){s.F.push({t:s.t,d:Math.sign(v-s.v)});s.v=v;SND.tick()}},
 down(s){if(s.py>220){s.drag=true;COMP.Borrow.pick(s)}},move(s){if(s.drag)COMP.Borrow.pick(s);ptr(s,s.py>220)},up(s){s.drag=false},
 step(s){s.p=lerp(s.p,s.v,.35);s.A.r=calm(s.A,'r',50+s.v*8,.07,.6);s.B_.r=calm(s.B_,'r',126-s.v*3,.07,.6);s.F=s.F.filter(f=>s.t-f.t<.5)},
 draw(s){const ra=s.A.r,rb=s.B_.r,xb=380,xa=xb-rb-ra+14;let o=foam([{x:xa,y:115,r:ra,fill:W(.3)},{x:xb,y:115,r:rb,fill:W(.08)}],3);
  s.F.forEach(f=>{const k=ease((s.t-f.t)/.5),fx=f.d>0?lerp(xb-rb*.4,xa,k):lerp(xa,xb-rb*.4,k),fy=115-Math.sin(k*Math.PI)*60;o+=`<circle cx="${fx}" cy="${fy}" r="${7-3*k}" fill="#fff" fill-opacity="${.9-.5*k}"/>`});
  o+=T(xa,120,'Calendula',13)+T(xb,112,'Base',14,{op:.6})+T(xb,132,(100-s.v)+'%',12,{op:.4})+T(14,64,s.v+'%',56,{w:200,a:'start'});
  const X=COMP.Borrow.X,y=252;o+=`<path d="${capsule(52,y-4,456,8)}" fill="${W(.1)}"/><path d="${capsule(52,y-4,X(s.p)-52+8,8)}" fill="${W(.6)}"/>`;for(let v=1;v<=5;v++)o+=T(X(v),y+28,v+'%',12,{op:v===s.v?.9:.35});
  o+=`<circle cx="${X(s.p)}" cy="${y}" r="${s.drag?16:13}" fill="#fff"/>`;return o}};
/* continuous · the filled track bends into a wake behind the thumb */
COMP.Wake={w:340,h:150,init(s){s.v=.55;s.vel=0;s.bend=0},X0:30,X1:310,
 down(s){if(s.py>60){s.drag=true;COMP.Wake.set(s);SND.drop(20)}},set(s){const v=cl((s.px-30)/280,0,1);s.vel=v-s.v;s.v=v},move(s){if(s.drag)COMP.Wake.set(s);ptr(s,s.py>60)},up(s){s.drag=false},
 step(s){s.bend=lerp(s.bend,cl(s.vel*260,-16,16),.3);s.vel*=.6},
 draw(s){const y=100,x=30+s.v*280,b=s.bend;let o=T(0,30,'Sound level',13,{a:'start',op:.5})+T(340,30,Math.round(s.v*100),13,{a:'end',op:.8});
  o+=`<path d="${capsule(26,y-4,288,8)}" fill="${W(.1)}"/>`;o+=`<path d="M26,${y}Q${(26+x)/2},${y+b} ${x},${y}" stroke="${W(.75)}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  o+=`<circle cx="${x}" cy="${y}" r="${s.drag?16:13}" fill="#fff"/>`+T(0,140,'Kelp · water moving',11,{a:'start',op:.35});return o}};

/* ============ W05 ============ */
/* one row anatomy: thumbnail / icon / avatar / none · one or two lines · text / icon / both on the right */
const ROWS=[{l:'thumb',a:'No. 214',b:'Oct 30 · Leaf',r:'chev',go:1},{l:'icon',a:'Calendula',b:'Leaf · soothes',r:'3%',rc:1},{l:'avatar',a:'Dakota',b:'Account',r:'edit'},{l:'none',a:'Night 13',b:'2 notes',r:'exp',sub:['Tight','Red']},{l:'none',a:'Next delivery',r:'Dec 12'}];
COMP.Rows={w:340,h:520,init(s){s.hv=-1;s.pr=-1;s.ex=0;s.ek=0;s.nav=0;s.nk=0;s.H=ROWS.map(r=>r.b?64:52)},
 lay(s){let y=40;return ROWS.map((r,i)=>{const h=s.H[i]+(r.sub?s.ek*s.sub2:0);const o={y,h};y+=h;return o})},
 move(s){if(s.nav){s.hb=inR(s,0,0,80,40);ptr(s,s.hb);return}s.hv=-1;COMP.Rows.lay(s).forEach((r,i)=>{if(inR(s,0,r.y,340,s.H[i]))s.hv=i});ptr(s,s.hv>=0&&(ROWS[s.hv].go||ROWS[s.hv].sub))},leave(s){s.hv=-1},
 down(s){if(s.nav){if(s.hb){s.nav=0;SND.soft()}return}s.pr=s.hv;s.prt=s.t},
 up(s){const i=s.pr;s.pr=-1;if(i<0||i!==s.hv)return;if(ROWS[i].go){s.nav=1;SND.drop(18)}if(ROWS[i].sub){s.ex^=1;SND.soft()}},
 step(s){s.sub2=88;s.ek=lerp(s.ek,s.ex,.14);s.nk=lerp(s.nk,s.nav,.12)},
 draw(s){const L=COMP.Rows.lay(s),nk=ease(s.nk);let o=T(0,22,'Bottle',13,{a:'start',op:.45*(1-nk)});
  ROWS.forEach((r,i)=>{const {y,h}=L[i],a=1-nk*(i===0?0:1);if(a<.02&&i)return;const base=s.H[i],cy=y+base/2,pr=s.pr===i;
   if(i===s.hv&&!s.nav)o+=`<path d="${rr(-6,y+2,352,base-4,14)}" fill="${W(pr?.08:.05)}"/>`;
   let lx=0;const g=`<g opacity="${a}">`;let q='';
   if(r.l==='thumb'){const sz=lerp(44,120,nk),xx=lerp(0,0,nk),yy=lerp(cy-22,60,nk);q+=`<path d="${rr(xx,yy,sz,sz,lerp(12,30,nk))}" fill="${W(.22)}"/>`+(nk>.1?'':'');lx=58}
   if(r.l==='icon'){q+=`<circle cx="22" cy="${cy}" r="18" fill="${W(.1)}"/><path d="M22,${cy-9}C30,${cy-4} 30,${cy+6} 22,${cy+9}C14,${cy+6} 14,${cy-4} 22,${cy-9}Z" fill="${W(.7)}"/>`;lx=58}
   if(r.l==='avatar'){q+=`<circle cx="22" cy="${cy}" r="18" fill="${W(.85)}"/>`+T(22,cy+5,'D',14,{c:INK,w:500});lx=58}
   if(i===0&&nk>0){const tx_=lerp(58,0,nk),ty=lerp(r.b?cy-2:cy+5,212,nk);q+=T(tx_,ty,r.a,lerp(15,34,nk),{a:'start',w:nk>.5?200:400})+T(tx_,ty+lerp(18,26,nk),r.b,lerp(12,13,nk),{a:'start',op:.45});
     if(nk>.6){const k2=(nk-.6)/.4;['Kaolin 20%','Calendula 3%','Rose 15%'].forEach((t,j)=>{q+=T(0,280+j*40,t,15,{a:'start',op:k2})+`<rect x="0" y="${292+j*40}" width="340" height="1" fill="#fff" fill-opacity="${.07*k2}"/>`});q+=chev(8,22,'#fff',k2,180)+T(20,26,'Bottle',13,{a:'start',op:.6*k2})}}
   else{q+=T(lx,r.b?cy-2:cy+5,r.a,15,{a:'start'});if(r.b)q+=T(lx,cy+17,r.b,12,{a:'start',op:.45})}
   if(i===0&&nk>0){o+=q;return}
   o+=g+q;
   if(r.r==='chev')o+=chev(332,cy,'#fff',.5);if(r.rc)o+=T(314,cy+5,r.r,13,{a:'end',op:.6})+chev(332,cy,'#fff',.5);
   if(r.r==='edit')o+=`<path d="M326,${cy-7}L331,${cy-2}L321,${cy+8}H316V${cy+3}Z" fill="${W(.55)}"/>`;
   if(r.r==='Dec 12')o+=T(334,cy+5,'Dec 12',13,{a:'end',op:.6});
   if(r.r==='exp')o+=T(314,cy+5,'2',13,{a:'end',op:.6})+chev(332,cy,'#fff',.5,90*s.ek);
   /* divider; pressed bends it inward; the expandable row's divider opens into a pocket */
   const dy=y+base-.5,bend=pr?4:0;
   if(r.sub){const k=ease(s.ek),pd=88*k;if(k>.02){o+=`<path d="M0,${dy}Q170,${dy+bend} 340,${dy}" stroke="#fff" stroke-opacity=".07" fill="none"/><path d="M0,${dy+pd}Q170,${dy+pd} 340,${dy+pd}" stroke="#fff" stroke-opacity=".07" fill="none"/>`;
     o+=`<path d="M16,${dy+4}H324Q332,${dy+4} 332,${dy+12}V${dy+pd-8}Q332,${dy+pd-4} 324,${dy+pd-4}H16Q8,${dy+pd-4} 8,${dy+pd-12}V${dy+12}Q8,${dy+4} 16,${dy+4}Z" fill="${W(.04)}" fill-opacity="${k}"/>`;
     r.sub.forEach((t,j)=>{o+=`<circle cx="30" cy="${dy+28+j*32}" r="4" fill="#fff" fill-opacity="${.6*k}"/>`+T(46,dy+33+j*32,t,14,{a:'start',op:k})})}else o+=`<path d="M0,${dy}Q170,${dy+bend} 340,${dy}" stroke="#fff" stroke-opacity=".08" fill="none"/>`}
   else if(i<ROWS.length-1)o+=`<path d="M${lx},${dy}Q170,${dy+bend*2} 340,${dy}" stroke="#fff" stroke-opacity=".08" fill="none"/>`;
   o+='</g>'});return o}};

/* ============ W06 ============ */
/* menu with sections, icons, shortcut, badge and a submenu that branches off on a membrane */
const MENU=[{h:'View'},{i:'grid',t:'Grid',r:'check'},{i:'list',t:'List'},{h:'Organize'},{i:'sort',t:'Sort by',r:'sub'},{i:'filter',t:'Filters',r:'badge',b:'2'},{i:'search',t:'Search',r:'⌘K'}];
const SUBM=['Name A–Z','Ingredient family','In your bottle'];
const ic=(k,x,y,c)=>({grid:`<path d="${rr(x-7,y-7,6,6,1.5)}" fill="${c}"/><path d="${rr(x+1,y-7,6,6,1.5)}" fill="${c}"/><path d="${rr(x-7,y+1,6,6,1.5)}" fill="${c}"/><path d="${rr(x+1,y+1,6,6,1.5)}" fill="${c}"/>`,list:[-5,0,5].map(d=>`<path d="${capsule(x-7,y+d-1.2,14,2.4)}" fill="${c}"/>`).join(''),sort:`<path d="${capsule(x-7,y-5,14,2.4)}" fill="${c}"/><path d="${capsule(x-7,y-1,10,2.4)}" fill="${c}"/><path d="${capsule(x-7,y+3,6,2.4)}" fill="${c}"/>`,filter:`<path d="M${x-7},${y-6}H${x+7}L${x+2},${y}V${y+6}L${x-2},${y+4}V${y}Z" fill="${c}"/>`,search:`<circle cx="${x-1}" cy="${y-1}" r="5" stroke="${c}" stroke-width="2" fill="none"/><path d="M${x+3},${y+3}L${x+7},${y+7}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`}[k]);
COMP.Branch={w:640,h:420,init(s){s.open=0;s.k=0;s.sub=0;s.sk=0;s.hv=-1;s.hs=-1;s.sel=0;s.sortSel=2;s.hy=null},
 lay(){let y=96;return MENU.map(m=>{const r={y,h:m.h?30:40};y+=r.h;return r})},
 move(s){s.hb=inR(s,30,30,150,42);s.hv=-1;s.hs=-1;if(s.open){COMP.Branch.lay().forEach((r,i)=>{if(!MENU[i].h&&inR(s,30,r.y,240,r.h))s.hv=i});if(s.sub)SUBM.forEach((t,j)=>{if(inR(s,282,256+j*40,200,40))s.hs=j})}
  if(s.hv===4&&!s.sub){s.sub=1;SND.soft()}if(s.hv>=0&&s.hv!==4&&s.hs<0)s.sub=0;ptr(s,s.hb||s.hv>=0||s.hs>=0)},
 down(s){if(s.hb){s.open^=1;s.sub=0;s.open?SND.drop(18):SND.pop(14);return}if(s.hs>=0){s.sortSel=s.hs;SND.drop(14);return}if(s.hv===1||s.hv===2){s.sel=s.hv-1;SND.drop(14);return}if(s.hv<0&&s.hs<0&&s.open){s.open=0;s.sub=0;SND.pop(14)}},
 step(s){s.k=lerp(s.k,s.open,.16);s.sk=lerp(s.sk,s.open&&s.sub?1:0,.18);if(s.hv>=0){const r=COMP.Branch.lay()[s.hv];s.hy=s.hy==null?r.y:lerp(s.hy,r.y,.35)}},
 draw(s){let o=`<path d="${capsule(30,30,150,42)}" fill="${W(s.open?.2:s.hb?.14:.1)}"/>`+ic('sort',52,51,'#fff')+T(70,56,'Sort & view',14,{a:'start'});
  const k=ease(s.k);if(k<.02)return o+T(640,410,'Library · 13 ingredients',12,{a:'end',op:.3});
  const L=COMP.Branch.lay(),H=(L[L.length-1].y+40-84)*k,W0=240;
  o+=`<path d="M60,${72}Q66,${80} 74,${84}H${30+W0*k-20}" stroke="none" fill="none"/><path d="${rr(30,84,lerp(150,W0,k),Math.max(42,H),22)}" fill="#232321"/>`;
  o+=`<defs><clipPath id="bm"><path d="${rr(30,84,lerp(150,W0,k),Math.max(42,H),22)}"/></clipPath></defs><g clip-path="url(#bm)">`;
  if(s.hv>=0&&s.hy!=null)o+=`<path d="${rr(36,s.hy+3,W0-12,34,14)}" fill="${W(s.down?.16:.1)}"/>`;
  MENU.forEach((m,i)=>{const r=L[i],a=cl(k*1.6-i*.08,0,1);if(m.h){o+=T(50,r.y+20,m.h.toUpperCase(),10,{a:'start',op:.4*a,ls:1});if(i)o+=`<rect x="50" y="${r.y+2}" width="200" height="1" fill="#fff" fill-opacity="${.07*a}"/>`;return}
   const cy=r.y+20;o+=`<g opacity="${a}">`+ic(m.i,58,cy,W(.75))+T(80,cy+5,m.t,14,{a:'start'});
   if(m.r==='check'||(i===1&&s.sel===0)||(i===2&&s.sel===1))o+=(i===1&&s.sel===0)||(i===2&&s.sel===1)?check(248,cy,'#fff',.8):'';
   if(m.r==='sub')o+=chev(250,cy,'#fff',.6);if(m.r==='badge')o+=`<circle cx="248" cy="${cy}" r="10" fill="#fff"/>`+T(248,cy+4,m.b,11,{c:INK,w:600});if(m.r==='⌘K')o+=T(256,cy+5,'⌘K',12,{a:'end',op:.45});o+='</g>'});o+='</g>';
  const sk=ease(s.sk);if(sk>.02){const y0=L[4].y,sy=256;o+=`<path d="M${30+W0-10},${y0+8}C${30+W0+6},${y0+8} ${30+W0+4},${sy+6} ${282},${sy+6}V${sy+34}C${30+W0+4},${sy+34} ${30+W0+6},${y0+32} ${30+W0-10},${y0+32}Z" fill="#232321" fill-opacity="${1-sk*.85}"/>`;
   o+=`<path d="${rr(282,sy-2,200*sk+0.1,(SUBM.length*40+8)*sk+.1,20)}" fill="#232321"/>`;if(sk>.5)SUBM.forEach((t,j)=>{const y=sy+2+j*40;if(j===s.hs)o+=`<path d="${rr(288,y+2,188,34,14)}" fill="${W(.1)}"/>`;o+=T(306,y+24,t,14,{a:'start',op:(sk-.5)*2});if(j===s.sortSel)o+=check(458,y+19,'#fff',.8)})}
  return o}};

/* ============ W07 ============ */
/* three toolbars, one per alignment, each built from the same cells */
COMP.Bars={w:640,h:460,init(s){s.hv=null;s.pr=null;s.play=true;s.pk=1;s.selN=0;s.sel=[0,0,0,0];s.sk=0;s.hist=2},
 left:[{t:'',i:'undo'},{t:'',i:'redo'},{t:'Reset'}],
 move(s){s.hv=null;if(inR(s,30,40,46,46))s.hv='u';else if(inR(s,80,40,46,46))s.hv='r';else if(inR(s,130,40,80,46))s.hv='x';else if(Math.hypot(s.px-320,s.py-210)<26)s.hv='p';else if(Math.hypot(s.px-264,s.py-210)<24)s.hv='b';else if(Math.hypot(s.px-376,s.py-210)<24)s.hv='n';
  for(let i=0;i<4;i++)if(Math.hypot(s.px-(70+i*80),s.py-360)<30)s.hv='c'+i;if(s.selN>=2&&inR(s,430,336,200,48))s.hv='cmp';ptr(s,s.hv!=null)},leave(s){s.hv=null},
 down(s){s.pr=s.hv;const h=s.hv;if(!h)return;if(h==='p'){s.play=!s.play;SND.soft()}else if(h[0]==='c'&&h!=='cmp'){const i=+h[1];s.sel[i]^=1;s.selN=s.sel.reduce((a,b)=>a+b,0);SND.drop(14)}else if(h==='u'&&s.hist>0){s.hist--;SND.soft()}else if(h==='r'&&s.hist<2){s.hist++;SND.soft()}else if(h==='x'){s.hist=0;SND.pop(14)}else SND.soft()},up(s){s.pr=null},
 step(s){s.pk=lerp(s.pk,s.play?1:0,.2);s.sk=lerp(s.sk,s.selN>=2?1:s.selN===1?.4:0,.14)},
 draw(s){let o=T(30,24,'LEFT · formula editor',10,{a:'start',op:.4,ls:1})+T(320,150,'CENTER · ritual player',10,{op:.4,ls:1})+T(610,300,'RIGHT · comparing ingredients',10,{a:'end',op:.4,ls:1});
  const cell=(x,y,w,h,key,dis)=>`<path d="${capsule(x+(s.pr===key?2:0),y+(s.pr===key?2:0),w-(s.pr===key?4:0),h-(s.pr===key?4:0))}" fill="${W(dis?.04:s.hv===key?.2:.12)}"/>`;
  /* left · icon-only + text-only, undo disabled when there is nothing to undo */
  o+=cell(30,40,46,46,'u',s.hist===0)+cell(80,40,46,46,'r',s.hist===2)+cell(130,40,80,46,'x',s.hist===0);
  o+=`<g opacity="${s.hist?1:.3}" transform="translate(53,63)"><path d="M5,6 A7,7 0 1 0 -6,-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9,-8 L-6,-2 L0,-5Z" fill="#fff"/></g><g opacity="${s.hist<2?1:.3}" transform="translate(103,63) scale(-1,1)"><path d="M5,6 A7,7 0 1 0 -6,-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9,-8 L-6,-2 L0,-5Z" fill="#fff"/></g>`+T(170,68,'Reset',13,{op:s.hist?1:.3});
  /* center · pause strokes reform into play, a Resume label emerges behind */
  const pk=ease(s.pk);o+=foam([{x:264,y:210,r:24,fill:W(s.hv==='b'?.2:.12)},{x:320,y:210,r:s.pr==='p'?24:28,fill:W(s.hv==='p'?.94:.88)},{x:376,y:210,r:24,fill:W(s.hv==='n'?.2:.12)}],3);
  o+=`<path d="M${314-2*(1-pk)},${201+1*(1-pk)}L${314+lerp(14,0,pk)},${210-lerp(0,9,pk)}V${219}Z" fill="none"/>`;
  if(pk>.5)o+=`<path d="${rr(312,202,5,16,1.5)}" fill="${INK}" opacity="${(pk-.5)*2}"/><path d="${rr(323,202,5,16,1.5)}" fill="${INK}" opacity="${(pk-.5)*2}"/>`;else o+=`<path d="M315,201L329,210L315,219Z" fill="${INK}" opacity="${(.5-pk)*2}"/>`;
  o+=T(320,262,'Resume',12,{op:.6*(1-pk)})+`<path d="${rr(256,203,5,14,1.2)}" fill="#fff"/><path d="M261,203L268,198V222L261,217Z" fill="#fff"/><path d="M370,203L380,210L370,217Z" fill="#fff"/><path d="${rr(380,203,3,14,1)}" fill="#fff"/>`;
  /* right · four ingredients; selecting grows a count chip that unfolds into an icon+text toolbar */
  ['Kaolin','Rose','Calendula','Kelp'].forEach((n,i)=>{const on=s.sel[i];o+=`<circle cx="${70+i*80}" cy="360" r="${on?32:28}" fill="${on?W(.9):W(s.hv==='c'+i?.16:.08)}"/>`+T(70+i*80,364,n,11,{c:on?INK:'#fff'})});
  const k=ease(s.sk);if(k>.02){const w=lerp(84,200,cl((k-.4)/.6,0,1)),x=610-w;o+=`<path d="${capsule(x,336,w,48)}" fill="${W(s.hv==='cmp'?.24:.14)}"/>`;
   if(s.selN===1||k<.7)o+=T(x+w/2,365,`${s.selN} selected`,12,{op:cl(1-(k-.4)*3,.2,1)});
   if(k>.7){const a=(k-.7)/.3;o+=`<g opacity="${a}"><circle cx="${x+30}" cy="360" r="6" stroke="#fff" stroke-width="1.8" fill="none"/><circle cx="${x+38}" cy="360" r="6" stroke="#fff" stroke-width="1.8" fill="none"/>`+T(x+52,365,'Compare 2',13,{a:'start'})+T(x+w-24,365,'×',16,{op:.6})+'</g>'}}
  return o}};

/* ============ W08 ============ */
/* primary turns inside out, secondary's edges meet, tertiary's underline gathers; each with its disabled twin */
COMP.Btns={w:640,h:330,step(){},init(s){s.hv=null;s.pr=null;s.fl=-9;s.sec=-9;s.ter=-9;s.saved=0},
 B:{p:[30,40,260,56],s:[30,140,260,56],t:[30,240,260,56]},
 move(s){s.hv=null;for(const k in COMP.Btns.B){const [x,y,w,h]=COMP.Btns.B[k];if(inR(s,x,y,w,h))s.hv=k}ptr(s,s.hv)},leave(s){s.hv=null},
 down(s){s.pr=s.hv;if(s.hv)SND.drop(20)},up(s){const k=s.pr;s.pr=null;if(!k||k!==s.hv)return;if(k==='p'){s.fl=s.t;s.saved^=1;SND.chime()}if(k==='s')s.sec=s.t;if(k==='t')s.ter=s.t},
 draw(s){let o='';const Bt=COMP.Btns.B;
  const lab=(x,y,t)=>T(x,y,t,10,{a:'start',op:.4,ls:1});o+=lab(30,28,'PRIMARY')+lab(30,128,'SECONDARY')+lab(30,228,'TERTIARY')+lab(350,28,'DISABLED')+lab(350,128,'DISABLED')+lab(350,228,'DISABLED');
  /* primary: the fill folds over along a curved seam; the reverse side reads Saved */
  {const [x,y,w,h]=Bt.p,q=s.pr==='p'?.03:0,f=ease(cl((s.t-s.fl)/.32,0,1)),sv=s.saved,cx=x+w/2,cy=y+h/2,ww=w*(1-q),hh=h*(1-q*2.5),d=capsule(cx-ww/2,cy-hh/2,ww,hh);
   const DARK='#4a4a47',LIGHT=s.hv==='p'?'#fff':W(.92),base=sv?(f>=1?DARK:LIGHT):(f>=1?LIGHT:DARK),over=sv?DARK:LIGHT;
   o+=`<defs><clipPath id="pf"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${base}"/>`;
   const sx=x+w*f;if(f<1)o+=`<g clip-path="url(#pf)"><path d="M${x-20},${y-10}H${sx}Q${sx+24},${cy} ${sx},${y+h+10}H${x-20}Z" fill="${over}"/></g>`;
   const showSaved=sv?f>.5:f<.5;o+=showSaved?check(cx-34,cy,'#fff',.8)+T(cx+6,cy+5,'Saved',15,{w:500}):T(cx,cy+5,'Save formula',15,{c:INK,w:500});
   o+=`<path d="${capsule(350,40,260,56)}" fill="${W(.08)}"/>`+T(480,73,'Save formula',15,{op:.3,w:500})}
  /* secondary: film; pressing draws its two edges together behind the label */
  {const [x,y,w,h]=Bt.s,k=s.pr==='s'?1:1-ease(cl((s.t-s.sec)/.35,0,1)),cx=x+w/2;o+=`<path d="${capsule(x,y,w,h)}" fill="${W(s.hv==='s'?.16:.1)}"/>`;
   if(k>.01){const m=w/2*k;o+=`<defs><clipPath id="sf"><path d="${capsule(x,y,w,h)}"/></clipPath></defs><g clip-path="url(#sf)"><path d="M${x},${y}H${x+m}Q${x+m+14},${y+h/2} ${x+m},${y+h}H${x}Z" fill="${W(.22)}"/><path d="M${x+w},${y}H${x+w-m}Q${x+w-m-14},${y+h/2} ${x+w-m},${y+h}H${x+w}Z" fill="${W(.22)}"/></g>`}
   o+=T(cx,y+33,'Keep current formula',15)+`<path d="${capsule(350,140,260,56)}" fill="${W(.04)}"/>`+T(480,173,'Keep current formula',15,{op:.3})}
  /* tertiary: text only; hover draws an underline, pressing gathers it into a drop */
  {const [x,y,w,h]=Bt.t,cx=x+w/2,hv=s.hv==='t',pr=s.pr==='t',u=go(s,'u',hv?1:0,.2),g=go(s,'g',pr?1:0,.3),uw=110*u*(1-g*.95);o+=T(cx,y+33,'Skip for now',15,{op:hv?1:.8});
   if(uw>1)o+=`<path d="${capsule(cx-uw/2,y+42,uw,2)}" fill="#fff" fill-opacity=".7"/>`;if(g>.3)o+=`<circle cx="${cx}" cy="${y+43}" r="${3*g}" fill="#fff"/>`;o+=T(480,y+33,'Skip for now',15,{op:.3})}
  return o}};

/* ============ W09 ============ */
/* sidebar with headers and right slots; collapsing: labels slip behind a moving membrane, number badges condense to dots */
const SB=[{h:'My bottle'},{i:'drop',t:'Current formula',r:'No. 215'},{i:'stack',t:'Past bottles',r:'3',b:1},{i:'note',t:'Skin notes',r:'2',b:1},{h:'Account'},{i:'box',t:'Deliveries',r:'Dec 12'},{i:'gear',t:'Settings'},{i:'out',t:'Help',r:'ext'}];
const sic=(k,x,y,c)=>({drop:`<path d="M${x},${y-8}C${x+7},${y-2} ${x+7},${y+7} ${x},${y+8}C${x-7},${y+7} ${x-7},${y-2} ${x},${y-8}Z" fill="${c}"/>`,stack:`<path d="${rr(x-7,y-6,14,5,2)}" fill="${c}"/><path d="${rr(x-7,y+1,14,5,2)}" fill="${c}"/>`,note:`<path d="${rr(x-6,y-7,12,14,3)}" fill="${c}"/>`,box:`<path d="${rr(x-7,y-5,14,11,3)}" fill="${c}"/>`,gear:`<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#161615"/>`,out:`<path d="M${x-6},${y+6}L${x+5},${y-5}M${x-1},${y-6}H${x+6}V${y+1}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`}[k]);
COMP.Shed={w:840,h:520,init(s){s.col=0;s.sw=240;s.sel=1;s.hv=-1;s.pr=-1;s.hy=null},
 lay(s){let y=86;return SB.map(m=>{const h=m.h?(s.sw>120?36:16):44,r={y,h};y+=h;return r})},
 move(s){s.hv=-1;s.ht=Math.hypot(s.px-(s.sw>120?16+s.sw-34:16+s.sw/2),s.py-44)<20;COMP.Shed.lay(s).forEach((r,i)=>{if(!SB[i].h&&inR(s,16,r.y,s.sw,r.h))s.hv=i});ptr(s,s.ht||s.hv>=0)},leave(s){s.hv=-1},
 down(s){if(s.ht){s.col^=1;SND.soft();return}s.pr=s.hv;if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(16)}},up(s){s.pr=-1},
 step(s){s.sw=calm(s,'sw',s.col?80:240,.07,.62);const r=COMP.Shed.lay(s)[s.sel];s.hy=s.hy==null?r.y:lerp(s.hy,r.y,.2)},
 draw(s){const sw=s.sw,op=cl((sw-100)/120,0,1),L=COMP.Shed.lay(s);let o=`<path d="${rr(16,16,sw,488,26)}" fill="${W(.06)}"/><defs><clipPath id="shc"><path d="${rr(16,16,sw,488,26)}"/></clipPath></defs><g clip-path="url(#shc)">`;
  const tb=sw>120?16+sw-34:16+sw/2;o+=`<circle cx="${tb}" cy="44" r="18" fill="${W(s.ht?.12:0)}"/><path d="${rr(tb-8,36,16,16,4)}" fill="${W(.7)}"/><path d="${rr(tb-5,39,s.col?3:5,10,1.5)}" fill="#161615"/>`+T(36,50,'Soapwort',15,{a:'start',op});
  /* the membrane that labels slip behind while it moves */
  const moving=Math.abs(sw-(s.col?80:240))>2;if(moving)o+=`<rect x="${16+sw-26}" y="16" width="26" height="488" fill="url(#mem)"/>`;
  /* selection: capsule in the open rail, circle when closed */
  {const r=L[s.sel],cw=lerp(48,sw-16,op);o+=`<path d="${capsule(op>0?24:16+sw/2-24,s.hy+2-(s.pr===s.sel?-1:0),cw,r.h-4-(s.pr===s.sel?2:0))}" fill="${W(.14)}"/>`}
  SB.forEach((m,i)=>{const r=L[i];if(m.h){if(op>.05)o+=T(36,r.y+24,m.h.toUpperCase(),10,{a:'start',op:.4*op,ls:1});else o+=`<rect x="${16+sw/2-10}" y="${r.y+8}" width="20" height="1" fill="#fff" fill-opacity=".15"/>`;return}
   const cy=r.y+r.h/2,ix=op>0?lerp(16+sw/2,48,op):16+sw/2,hv=i===s.hv;if(hv&&i!==s.sel)o+=`<path d="${capsule(op>0?24:16+sw/2-24,r.y+2,lerp(48,sw-16,op),r.h-4)}" fill="${W(s.pr===i?.1:.06)}"/>`;
   o+=sic(m.i,ix,cy,i===s.sel?'#fff':W(.6));if(op>.02)o+=T(72,cy+5,m.t,14,{a:'start',op:op*(i===s.sel?1:.75)});
   if(m.b){const k=op,bx=lerp(ix+11,16+sw-26,k),by=lerp(cy-9,cy,k),br=lerp(3.5,10,k);o+=`<circle cx="${bx}" cy="${by}" r="${br}" fill="#fff"/>`;if(k>.6)o+=T(bx,by+4,m.r,11,{c:INK,w:600,op:(k-.6)/.4})}
   else if(m.r==='ext'){if(op>.02)o+=`<g opacity="${op}">${sic('out',16+sw-24,cy,W(.45))}</g>`}else if(m.r&&op>.02)o+=T(16+sw-14,cy+5,m.r,12,{a:'end',op:.45*op})});
  o+='</g><defs><linearGradient id="mem" x1="0" x2="1"><stop offset="0" stop-color="#1b1b1a" stop-opacity="0"/><stop offset="1" stop-color="#1b1b1a"/></linearGradient></defs>';
  const X=16+sw+40;o+=T(X,64,SB[s.sel].t,30,{a:'start',w:200})+T(X,92,s.col?'Collapsed · icons keep their names on hover':'Expanded',12,{a:'start',op:.4});
  [0,1,2].forEach(j=>{o+=`<path d="${rr(X,120+j*120,820-X,104,22)}" fill="${W(.04)}"/>`});return o}};

document.querySelectorAll('[data-r]').forEach(el=>mount(el,COMP[el.dataset.r],{fit:true,id:el.dataset.r+Math.random().toString(36).slice(2,6)}));

/* ============ W10 ============ */
document.querySelectorAll('.fx').forEach(f=>{const inp=f.querySelector('input'),msg=f.nextElementSibling&&f.nextElementSibling.classList.contains('err')?f.nextElementSibling:null,btn=msg?msg.nextElementSibling:null;
 const sync=()=>{f.classList.toggle('filled',!!inp.value);f.classList.remove('bad')};inp.addEventListener('input',sync);inp.addEventListener('focus',()=>f.classList.add('foc'));inp.addEventListener('blur',()=>f.classList.remove('foc'));
 if(btn&&msg)btn.onclick=()=>{const v=inp.value.trim();if(!v){f.classList.add('bad');msg.textContent='Your bottle needs a name.';SND.soft()}else if(/[^a-zA-Z0-9 '&.-]/.test(v)){f.classList.add('bad');msg.textContent='Letters and numbers only.';SND.soft()}else{f.classList.remove('bad');msg.textContent='';btn.textContent='Saved';SND.chime();setTimeout(()=>btn.textContent='Save label',1600)}}});
const sb=document.getElementById('snd');sb.onclick=()=>{window.SW.AU.on=!window.SW.AU.on;sb.textContent=window.SW.AU.on?'Sound on':'Sound off';if(window.SW.AU.on){window.SW.ac().resume();SND.chime()}};
}
