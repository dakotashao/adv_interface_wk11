{
const {COMP,mount,calm,tx,tw,SND,capsule,rr,imgOf,pid,READY}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const ptr=(s,on)=>{s.el.style.cursor=on?'pointer':''};
const T=(x,y,s,fs,o={})=>tx(x,y,s,fs,{c:'#fff',...o});
const inR=(s,x,y,w,h)=>s.px>x&&s.px<x+w&&s.py>y&&s.py<y+h;
/* shared-wall cells for circles, capsules and rounded rects */
const bx_=c=>c.pw?[c.x-c.pw/2,c.x+c.pw/2,c.y-c.ph/2,c.y+c.ph/2]:[c.x-c.r,c.x+c.r,c.y-c.r,c.y+c.r];
const wall=(C,g=3)=>C.map((c,i)=>{let P=shapePoly(c.pw?c:{x:c.x,y:c.y,r:Math.max(.3,c.r)});const A=bx_(c);
 C.forEach((o,j)=>{if(j===i||o.hide)return;const B=bx_(o);const ox=Math.min(A[1],B[1])-Math.max(A[0],B[0]),oy=Math.min(A[3],B[3])-Math.max(A[2],B[2]);if(ox<=0||oy<=0)return;
  if(!c.pw&&!o.pw){const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d>=c.r+o.r||d<.01)return;P=clip(P,dx/d,dy/d,c.x,c.y,(d*d+c.r*c.r-o.r*o.r)/(2*d)-g/2);return}
  const hw=(A[1]-A[0]+B[1]-B[0])/2,hh=(A[3]-A[2]+B[3]-B[2])/2;if(Math.abs(o.x-c.x)/hw>Math.abs(o.y-c.y)/hh){const nx=Math.sign(o.x-c.x)||1,px=(Math.max(A[0],B[0])+Math.min(A[1],B[1]))/2;P=clip(P,nx,0,c.x,c.y,(px-c.x)*nx-g/2)}
  else{const ny=Math.sign(o.y-c.y)||1,py=(Math.max(A[2],B[2])+Math.min(A[3],B[3]))/2;P=clip(P,0,ny,c.x,c.y,(py-c.y)*ny-g/2)}});return pth(P)});
const fillOf=(d,f)=>typeof f==='string'&&f.startsWith('img:')?(READY[f.slice(4)]?`<path d="${d}" fill="url(#${pid(f.slice(4))})"/><path d="${d}" fill="#000" fill-opacity=".15"/>`:`<path d="${d}" fill="${W(.3)}"/>`):`<path d="${d}" fill="${f}"/>`;
const paint=(C,g)=>{const P=wall(C,g);return P.map((d,i)=>C[i].hide?'':fillOf(d,C[i].f)).join('')};
const chev=(x,y,c,rot=0,op=1)=>`<path d="M${x-3},${y-6}L${x+3},${y}L${x-3},${y+6}" stroke="${c}" stroke-opacity="${op}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`;
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const GL=a=>W(a);

/* ============ W05 · list: every row is a cell; its icon and its badge are small bubbles fused to the row ============ */
const RW=[{l:'img',a:'No. 214',b:'Oct 30 · Leaf',r:'chev',go:1},{l:'leaf',a:'Calendula',b:'Leaf · soothes',r:'3%'},{l:'D',a:'Dakota',b:'Account',r:'edit'},{a:'Night 13',b:'2 notes',r:'2',sub:['Tight','Red']},{a:'Next delivery',r:'Dec 12'}];
COMP.FList={w:340,h:560,init(s){s.H=RW.map(r=>({h:r.b?62:50}));s.hv=-1;s.pr=-1;s.ex=0;s.ek=0;s.nav=0;s.nk=0},
 lay(s){let y=46;return RW.map((r,i)=>{const h=s.H[i].h,o={y,h};y+=h+1+(r.sub?s.ek*96:0);return o})},
 move(s){if(s.nav>0){s.hb=inR(s,0,0,120,44);ptr(s,s.hb);return}s.hv=-1;COMP.FList.lay(s).forEach((r,i)=>{if(inR(s,10,r.y,330,r.h))s.hv=i});ptr(s,s.hv===0||s.hv===3)},leave(s){s.hv=-1},
 down(s){if(s.nav){if(s.hb){s.nav=0;SND.pop(14)}return}s.pr=s.hv},
 up(s){const i=s.pr;s.pr=-1;if(i<0||i!==s.hv)return;if(RW[i].go){s.nav=1;SND.drop(22)}if(RW[i].sub){s.ex^=1;s.ex?SND.drop(16):SND.pop(14)}},
 step(s){s.H.forEach((h,i)=>{h.h=calm(h,'h',(RW[i].b?62:50)+(i===s.hv?8:0),.07,.62)});s.ek=lerp(s.ek,s.ex,.12);s.nk=lerp(s.nk,s.nav,.1)},
 draw(s){const L=COMP.FList.lay(s),nk=ease(s.nk);let o=T(10,26,'Bottle',13,{a:'start',op:.55*(1-nk)});const C=[],labels=[];
  RW.forEach((r,i)=>{const {y,h}=L[i],pr=s.pr===i,inset=pr?3:0;
   if(i===0&&nk>0){/* the row becomes the page */const x=lerp(46,0,nk),yy=lerp(y,0,nk),w=lerp(290,340,nk),hh=lerp(h,560,nk);C.push({x:x+w/2,y:yy+hh/2,pw:w,ph:hh,rr:lerp(22,34,nk),f:GL(lerp(.16,.1,nk))});
     C.push({x:lerp(30,60,nk),y:lerp(y+h/2,110,nk),r:lerp(24,48,nk),f:'img:'+imgOf('herb',3)});labels.push(()=>T(lerp(82,124,nk),lerp(y+h/2-2,110,nk),r.a,lerp(15,30,nk),{a:'start',w:nk>.5?200:400})+T(lerp(82,124,nk),lerp(y+h/2+16,134,nk),r.b,12,{a:'start',op:.55}));
     if(nk>.6){const k=(nk-.6)/.4;labels.push(()=>['Kaolin · 20%','Calendula · 3%','Rose · 15%','Soapwort · 30%'].map((t,j)=>T(24,200+j*44,t,15,{a:'start',op:k})+`<rect x="24" y="${214+j*44}" width="292" height="1" fill="#fff" fill-opacity="${.08*k}"/>`).join('')+chev(22,22,'#fff',180,k)+T(34,26,'Bottle',13,{a:'start',op:.7*k}))}return}
   const a=1-nk;if(a<.05)return;const hv=i===s.hv,x0=r.l?46:12,w=(r.l?290:324)-inset*2;
   C.push({x:x0+inset+w/2,y:y+h/2,pw:w,ph:h-inset,rr:20,f:GL((hv?.22:.13)*a)});
   if(r.l){const lr=hv?26:24;C.push({x:30,y:y+h/2,r:lr,f:r.l==='img'?'img:'+imgOf('herb',3):r.l==='D'?W(.9*a):GL(.3*a)});if(r.l==='leaf')labels.push(()=>`<path d="M30,${y+h/2-9}C38,${y+h/2-4} 38,${y+h/2+6} 30,${y+h/2+9}C22,${y+h/2+6} 22,${y+h/2-4} 30,${y+h/2-9}Z" fill="#fff" opacity="${a}"/>`);if(r.l==='D')labels.push(()=>T(30,y+h/2+5,'D',15,{c:INK,w:500,op:a}))}
   /* right slot as a bubble fused to the row's right wall */
   if(r.r){const t=r.r,isT=t!=='chev'&&t!=='edit',bw=isT?tw(t,12)+22:30;C.push({x:336-bw/2+4,y:y+h/2,pw:bw,ph:30,f:t==='2'?W(.92*a):GL((hv?.3:.22)*a)});
    labels.push(()=>t==='chev'?chev(323,y+h/2,'#fff',0,a):t==='edit'?`<path d="M326,${y+h/2-7}L331,${y+h/2-2}L321,${y+h/2+8}H316V${y+h/2+3}Z" fill="#fff" opacity="${a}"/>`:t==='2'?T(336-bw/2+4,y+h/2+4.5,t,12,{c:INK,w:600,op:a})+chev(336-bw/2+4+10,y+h/2,'#141413',90*s.ek,0):T(336-bw/2+4,y+h/2+4.5,t,12,{op:a}))}
   labels.push(()=>T(x0+18,r.b?y+h/2-2:y+h/2+5,r.a,15,{a:'start',op:a})+(r.b?T(x0+18,y+h/2+16,r.b,12,{a:'start',op:.55*a}):''));
   /* sub-items bud from the row's bottom wall */
   if(r.sub){const k=ease(s.ek);r.sub.forEach((t,j)=>{if(k<.03)return;const sy=y+h+4+j*40*k+18*k,sw=tw(t,14)+56;C.push({x:x0+40+sw/2,y:sy,pw:sw*(.4+.6*k),ph:36*k,f:GL(.1*a)});labels.push(()=>k>.6?`<circle cx="${x0+58}" cy="${sy}" r="3.5" fill="#fff" fill-opacity="${.7*(k-.6)/.4}"/>`+T(x0+70,sy+5,t,14,{a:'start',op:(k-.6)/.4}):'')})}});
  o+=paint(C,3)+labels.map(f=>f()).join('');return o}};

/* ============ W06 · menu: each section is its own cluster; icons and badges are fused bubbles; the submenu stays attached ============ */
const MS=[[{i:'grid',t:'Grid',c:1},{i:'list',t:'List'}],[{i:'sort',t:'Sort by',sub:1},{i:'filter',t:'Filters',b:'2'},{i:'search',t:'Search',k:'⌘K'}]];
const SUB=['Name A–Z','Ingredient family','In your bottle'];
const IC=(k,x,y,c)=>({grid:[[-7,-7],[1,-7],[-7,1],[1,1]].map(([a,b])=>`<path d="${rr(x+a,y+b,6,6,1.5)}" fill="${c}"/>`).join(''),list:[-5,0,5].map(d=>`<path d="${capsule(x-7,y+d-1.2,14,2.4)}" fill="${c}"/>`).join(''),sort:[[14,-5],[10,-1],[6,3]].map(([w,d])=>`<path d="${capsule(x-7,y+d,w,2.4)}" fill="${c}"/>`).join(''),filter:`<path d="M${x-7},${y-6}H${x+7}L${x+2},${y}V${y+6}L${x-2},${y+4}V${y}Z" fill="${c}"/>`,search:`<circle cx="${x-1}" cy="${y-1}" r="5" stroke="${c}" stroke-width="2" fill="none"/><path d="M${x+3},${y+3}L${x+7},${y+7}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`}[k]);
COMP.FMenu={w:640,h:440,init(s){s.open=0;s.ot=-9;s.ct=-9;s.hv=null;s.sub=0;s.sk=0;s.view=0;s.sort=2;s.H={}},
 items(s){const out=[];let y=104;MS.forEach((g,gi)=>{if(gi)y+=26;g.forEach((m,j)=>{out.push({...m,key:gi+'-'+j,y,h:44});y+=45})});return out},
 move(s){s.hb=inR(s,40,30,180,46);s.hv=null;s.hs=-1;if(s.open){COMP.FMenu.items(s).forEach(it=>{if(inR(s,40,it.y,260,it.h))s.hv=it.key});if(s.sk>.5)SUB.forEach((t,j)=>{if(inR(s,310,190+j*45,210,44))s.hs=j})}
  if(s.hv==='1-0'&&!s.sub){s.sub=1;SND.soft()}else if(s.hv&&s.hv!=='1-0'&&s.hs<0)s.sub=0;ptr(s,s.hb||s.hv||s.hs>=0)},leave(s){s.hv=null},
 down(s){if(s.hb){s.open^=1;s.sub=0;s.open?(s.ot=s.t,SND.drop(18)):(s.ct=s.t,SND.pop(14));return}if(s.hs>=0){s.sort=s.hs;SND.drop(14);return}if(s.hv==='0-0'||s.hv==='0-1'){s.view=+s.hv[2];SND.drop(14);return}if(!s.hv&&s.hs<0&&s.open){s.open=0;s.ct=s.t;SND.pop(14)}},
 step(s){s.sk=lerp(s.sk,s.open&&s.sub?1:0,.15);COMP.FMenu.items(s).forEach(it=>{if(s.H[it.key]==null)s.H[it.key]=44;s.H[it.key]=calm(s.H,it.key,it.key===s.hv?50:44,.07,.62)})},
 draw(s){const C=[],L=[];const hb=s.hb;
  C.push({x:142,y:53,pw:150,ph:46,f:GL(s.open?.3:hb?.24:.16)},{x:62,y:53,r:23,f:W(.9)});L.push(IC('sort',62,53,INK)+T(92,58,'Sort & view',14,{a:'start'}));
  const its=COMP.FMenu.items(s),n=its.length;its.forEach((it,i)=>{const p=s.open?ease(cl((s.t-s.ot-i*.05)/.3,0,1)):1-ease(cl((s.t-s.ct-(n-1-i)*.035)/.22,0,1));if(p<.02)return;
   const h=(s.H[it.key]||44)*p,cy=it.y+22,hv=s.hv===it.key,w=240*(.5+.5*p);C.push({x:62+w/2-2,y:cy,pw:w,ph:h,f:GL(hv?(s.down?.34:.28):.16)});C.push({x:62,y:cy,r:(hv?22:20)*p,f:GL(hv?.5:.32)});
   if(p>.6){const a=(p-.6)/.4;L.push(`<g opacity="${a}">`+IC(it.i,62,cy,'#fff')+T(94,cy+5,it.t,14,{a:'start'})+(it.sub?chev(290,cy,'#fff',0,.7):'')+(it.k?T(292,cy+5,it.k,12,{a:'end',op:.55}):'')+((it.key==='0-0'&&s.view===0)||(it.key==='0-1'&&s.view===1)?check(285,cy,'#fff',.8):'')+'</g>')}
   if(it.b&&p>.3){C.push({x:300,y:cy,r:13*p,f:W(.92)});L.push(T(300,cy+4,it.b,11,{c:INK,w:600,op:p}))}});
  if(s.open)L.push(T(56,98,'VIEW',10,{a:'start',op:.45,ls:1})+T(56,214,'ORGANIZE',10,{a:'start',op:.45,ls:1}));
  const sk=ease(s.sk);if(sk>.02){const it=its[2];SUB.forEach((t,j)=>{const y=lerp(it.y+22,190+j*45+22,sk),w=210*sk;C.push({x:304+w/2,y,pw:w,ph:44*sk,f:GL(j===s.hs?.3:.18)});if(sk>.6)L.push(T(326,y+5,t,14,{a:'start',op:(sk-.6)/.4})+(j===s.sort?check(496,y,'#fff',.8):''))})}
  return paint(C,3)+L.join('')}};

/* ============ W07 · toolbars are clusters; alignment moves the whole cluster, labels open as fused capsules ============ */
COMP.FBar={w:640,h:380,init(s){s.vol=.35;s.vo=0;s.vk=0;s.SR=24;s.vd=0;s.al=1;s.cx=320;s.hv=-1;s.pr=-1;s.play=1;s.vk=0;s.vo=0;s.lab=0;s.lk=0;s.B=[{r:26},{r:30},{r:26}]},
 ALX:[150,320,490],
 EX:[52,46,46],LB:['Lather','','Rinse'],
 pos(s){const lk=s.lk,w0=s.B.map((b,i)=>i===1?2*b.r:2*b.r+lk*COMP.FBar.EX[i]);const SR=24,tot=w0.reduce((a,b)=>a+b,0)-12,G=18+2*SR;let x=s.cx-(tot+G)/2;const P=w0.map(w=>{const c=x+w/2;x+=w-6;return c});P.spk=x+6+18+SR;return P},
 ang(s,P){let a=Math.atan2(s.px-P.spk,-(s.py-200));if(a<0)a+=2*Math.PI;return a},
 move(s){const P=COMP.FBar.pos(s);if(s.vd){s.vol=cl((200-24-13-4-s.py)/138,0,1);return}s.hv=-1;const dS=Math.hypot(s.px-P.spk,s.py-200);if(dS<26)s.hv=3;{const h=146*s.vk,yb=200-24-3-10*s.vk;s.onRing=s.vk>.5&&Math.hypot(s.px-P.spk,s.py-(yb-h/2))<h/2;}P.forEach((x,i)=>{if(Math.abs(s.px-x)<s.B[i].r+(i!==1?s.lk*COMP.FBar.EX[i]/2:0)&&Math.abs(s.py-200)<30)s.hv=i});s.ha=-1;[0,1,2].forEach(j=>{if(inR(s,190+j*90,300,84,40))s.ha=j});s.hl=inR(s,470,300,140,40);ptr(s,s.hv>=0||s.ha>=0||s.hl||s.onRing)},leave(s){s.hv=-1},
 down(s){if(s.onRing){s.vd=1;s.vol=cl((200-24-13-4-s.py)/138,0,1);return}if(s.hv<0&&s.vo&&s.ha<0&&!s.hl){s.vo=0;SND.pop(14)}s.pr=s.hv;if(s.ha>=0){s.al=s.ha;SND.drop(14)}if(s.hl){s.lab^=1;SND.soft()}},
 up(s){if(s.vd){s.vd=0;return}const i=s.pr;s.pr=-1;if(i<0||i!==s.hv)return;if(i===3){s.vo^=1;s.vo?SND.drop(18):SND.pop(14);return}if(i===1){s.play^=1;SND.soft()}else SND.drop(14)},
 step(s){s.vk=lerp(s.vk||0,s.vo?1:0,.1);s.SR=calm(s,'SR',24-(s.pr===3?3:0)+(s.hv===3?2:0),.07,.6);s.cx=lerp(s.cx,COMP.FBar.ALX[s.al],.07);s.lk=lerp(s.lk,s.lab,.12);s.B.forEach((b,i)=>{b.r=calm(b,'r',(i===1?30:26)-(i===s.pr?3:0)+(i===s.hv?2:0),.07,.6)})},
 draw(s){const P=COMP.FBar.pos(s),lk=ease(s.lk);const C=s.B.map((b,i)=>i===1?{x:P[i],y:200,r:b.r,f:W(i===s.hv?1:.92)}:{x:P[i],y:200,pw:2*b.r+lk*COMP.FBar.EX[i],ph:2*b.r,f:GL(i===s.hv?.3:.18)});let o=paint(C,3);
  /* speaker sits apart — volume exactly as the W7 Ritual app: tap the speaker, a big circle opens above it; the white circle inside is the volume, drag it up/down */
  {const x=P.spk,r=s.SR||24,k=ease(cl(s.vk,0,1)),h=146*k,yb=200-r-3-10*k,top=yb-h;
   if(k>.01){o+=`<path d="${capsule(x-24,top,48,h)}" fill="rgba(255,255,255,.18)"/>`;const ih=Math.max(0,(h-8)*s.vol);if(k>.3)o+=`<path d="${capsule(x-20,yb-4-ih,40,ih)}" fill="${W(.88)}" fill-opacity="${(k-.3)/.7}"/>`}
   o+=`<circle cx="${x}" cy="200" r="${r}" fill="${s.vo?W(.9):GL(s.hv===3?.3:.18)}"/>`;const c=s.vo?INK:'#fff';
   o+=`<g transform="translate(${x},200)"><path d="${rr(-9,-4,5,8,1.2)}" fill="${c}"/><path d="M-4,-4L3,-9V9L-4,4Z" fill="${c}"/><path d="M7,-4Q10,0 7,4" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></g>`}
  /* icon + label sit together as one group, centred in the capsule (icon first, then text) */
  const lx=i=>P[i]-lk*(COMP.FBar.EX[i]-2)/2;o+=`<g transform="translate(${lx(0)},200)"><path d="${rr(-7,-7,3,14,1)}" fill="#fff"/><path d="M7,-7L-4,0L7,7Z" fill="#fff"/></g>`;
  o+=s.play?`<path d="${rr(P[1]-8,191,5,18,1.5)}" fill="${INK}"/><path d="${rr(P[1]+3,191,5,18,1.5)}" fill="${INK}"/>`:`<path d="M${P[1]-6},190L${P[1]+9},200L${P[1]-6},210Z" fill="${INK}"/>`;
  o+=`<g transform="translate(${lx(2)},200)"><path d="M-7,-7L4,0L-7,7Z" fill="#fff"/><path d="${rr(4,-7,3,14,1)}" fill="#fff"/></g>`;
  if(lk>.4){o+=T(lx(0)+15,205,'Lather',13,{a:'start',op:(lk-.4)/.6})+T(lx(2)+15,205,'Rinse',13,{a:'start',op:(lk-.4)/.6})}
  o+=T(P[1]-40,110,s.play?'7:42':'Paused',s.play?60:28,{w:200,op:.95});
  ['Left','Center','Right'].forEach((t,j)=>{const on=s.al===j;o+=`<path d="${capsule(190+j*90,300,84,40)}" fill="${on?W(.9):W(s.ha===j?.2:.1)}"/>`+T(232+j*90,325,t,13,{c:on?INK:'#fff'})});
  o+=`<path d="${capsule(470,300,140,40)}" fill="${s.lab?W(.9):W(s.hl?.2:.1)}"/>`+T(540,325,s.lab?'Icon + text':'Icon only',13,{c:s.lab?INK:'#fff'});return o}};

/* ============ W08 · buttons: a capsule with a fused bubble; pressing merges the bubble in; disabled lets it go slack ============ */
COMP.FBtn={w:640,h:340,init(s){s.hv=null;s.pr=null;s.done=0;s.dt=-9;s.k={p:0,s:0,t:0}},
 R:{p:[40,40],s:[40,140],t:[40,240]},
 move(s){s.hv=null;for(const k in COMP.FBtn.R){const [x,y]=COMP.FBtn.R[k];if(inR(s,x,y,280,60))s.hv=k}ptr(s,s.hv)},leave(s){s.hv=null},
 down(s){s.pr=s.hv;if(s.hv)SND.drop(20)},up(s){const k=s.pr;s.pr=null;if(k==='p'&&k===s.hv){s.done^=1;s.dt=s.t;s.done&&SND.chime()}},
 step(s){for(const k in s.k)s.k[k]=lerp(s.k[k],s.pr===k?1:0,s.pr===k?.4:.1)},
 draw(s){const C=[],L=[];
  /* primary */{const [x,y]=COMP.FBtn.R.p,m=s.k.p,hv=s.hv==='p',bx=x+250-m*26+(hv?6:0),br=24-m*10;C.push({x:x+120,y:y+30,pw:236-m*6,ph:58-m*4,f:W(.94)},{x:bx,y:y+30,r:br,f:s.done?W(.94):'#2d2d2b'});
   L.push(T(x+120,y+35,s.done?'Saved':'Save formula',15,{c:INK,w:500}));L.push(s.done?check(bx,y+30,INK,.7):`<path d="M${bx-5},${y+30}H${bx+5}M${bx+1},${y+25}L${bx+6},${y+30}L${bx+1},${y+35}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${1-m}"/>`);
   C.push({x:400+120,y:y+30,pw:236,ph:56,f:W(.12)},{x:400+250+14,y:y+30,r:18,f:W(.08)});L.push(T(520,y+35,'Save formula',15,{op:.35,w:500}))}
  /* secondary */{const [x,y]=COMP.FBtn.R.s,m=s.k.s,hv=s.hv==='s';C.push({x:x+120,y:y+30,pw:236-m*6,ph:58-m*4,f:GL(hv?.26:.16)},{x:x+250-m*26+(hv?6:0),y:y+30,r:24-m*10,f:GL(hv?.4:.28)});L.push(T(x+120,y+35,'Keep No. 215',15)+`<circle cx="${x+250-m*26+(hv?6:0)}" cy="${y+30}" r="4" fill="#fff" opacity="${1-m}"/>`);
   C.push({x:520,y:y+30,pw:236,ph:56,f:W(.05)},{x:664,y:y+30,r:18,f:W(.04)});L.push(T(520,y+35,'Keep No. 215',15,{op:.3}))}
  /* tertiary: just a label; hover lets a bubble surface beside it, pressing draws it under the text */{const [x,y]=COMP.FBtn.R.t,hv=s.hv==='t',m=s.k.t,k=go(s,'tk',hv?1:0,.15);L.push(T(x+120,y+35,'Skip for now',15,{op:hv?1:.8}));
   if(k>.02){const w=lerp(10,120,m);C.push({x:x+120+lerp(70,0,m),y:y+lerp(32,50,m),pw:w,ph:lerp(10,6,m)*k,f:W(.7)})}L.push(T(520,y+35,'Skip for now',15,{op:.3}))}
  return paint(C,3)+L.join('')+T(40,26,'PRIMARY',10,{a:'start',op:.45,ls:1})+T(40,126,'SECONDARY',10,{a:'start',op:.45,ls:1})+T(40,226,'TERTIARY',10,{a:'start',op:.45,ls:1})+T(400,26,'DISABLED · the bubble goes slack',10,{a:'start',op:.45,ls:1})}};

/* ============ W03 · toggle: two fused cells, the on side takes the space; radio: one bubble's worth of space moves between choices ============ */
const TGL=[['Breathing cues','First minute'],['Ambient sound','Kelp'],['Night reminder','9:30 pm'],['Haptics','Unavailable']];
COMP.FTog={w:340,h:300,init(s){s.on=[1,1,0,0];s.dis=[0,0,0,1];s.p=s.on.slice();s.hv=-1;s.pr=-1},
 idx(s){const i=Math.floor(s.py/72);return i>=0&&i<4&&s.px>240?i:-1},move(s){s.hv=COMP.FTog.idx(s);ptr(s,s.hv>=0&&!s.dis[s.hv])},leave(s){s.hv=-1},
 down(s){const i=COMP.FTog.idx(s);if(i>=0&&!s.dis[i])s.pr=i},up(s){const i=s.pr;s.pr=-1;if(i<0||i!==COMP.FTog.idx(s))return;s.on[i]^=1;s.on[i]?SND.drop(14):SND.pop(14)},
 step(s){s.p=s.p.map((v,i)=>lerp(v,s.on[i],.12))},
 draw(s){const C=[],L=[];TGL.forEach(([a,b],i)=>{const y=i*72+36,p=ease(s.p[i]),d=s.dis[i],pr=s.pr===i?3:0,r1=lerp(18,11,p)-(p<.5?pr:0),r2=lerp(11,18,p)-(p>=.5?pr:0),cx=296;
   C.push({x:cx-r2+2,y,r:r1,f:d?W(.06):W(lerp(.3,.18,p))},{x:cx+r1-2,y,r:r2,f:d?W(.05):p>.5?W(.94):W(.18)});L.push(T(4,y-2,a,15,{a:'start',op:d?.35:1})+T(4,y+17,b,12,{a:'start',op:d?.2:.5}))});return paint(C,2.4)+L.join('')}};
const RAD=[['30 ml','$24'],['60 ml','$38'],['90 ml','$52']];
COMP.FRad={w:340,h:200,init(s){s.sel=1;s.R=[{r:30},{r:44},{r:30}];s.hv=-1;s.X=[]},
 move(s){s.hv=-1;s.X.forEach((x,i)=>{if(Math.hypot(s.px-x,s.py-90)<s.R[i].r)s.hv=i});ptr(s,s.hv>=0)},leave(s){s.hv=-1},down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(16)}},
 step(s){s.R.forEach((c,i)=>{c.r=calm(c,'r',i===s.sel?46:(i===s.hv?34:30),.07,.6)});const tot=s.R.reduce((a,c)=>a+2*c.r-6,0);let x=170-tot/2;s.X=s.R.map(c=>{const cx=x+c.r;x+=2*c.r-6;return cx})},
 draw(s){const C=s.R.map((c,i)=>({x:s.X[i],y:90,r:c.r,f:i===s.sel?W(.94):GL(i===s.hv?.26:.16)}));return paint(C,3)+C.map((c,i)=>T(c.x,95,RAD[i][0],i===s.sel?16:13,{c:i===s.sel?INK:'#fff'})+T(c.x,168,RAD[i][1],12,{op:i===s.sel?.9:.45})).join('')}};

/* ============ W10 · the field is a cell; the counter is a bubble fused to its end that fills as you type; an error buds off the bottom ============ */
COMP.FField={w:420,h:200,init(s){s.v='';s.foc=0;s.fk=0;s.err=0;s.ek=0;s.ck=0;s.full=0},
 step(s){s.fk=lerp(s.fk,s.foc||s.v?1:0,.18);s.ek=lerp(s.ek,s.err?1:0,.16);s.ck=lerp(s.ck,s.v.length/18,.2);s.full=lerp(s.full,0,.08)},
 draw(s){const fk=ease(s.fk),ek=ease(s.ek),ck=s.ck,y=60,h=62+fk*4;const C=[{x:180,y,pw:340+fk*6,ph:h,rr:22,f:GL(s.foc?.2:.13)},{x:362+fk*3,y,r:20+ck*6-s.full*3,f:ck>=.999?W(.94):GL(.18+ck*.4)}];
  if(ek>.02){const mw=tw('Your bottle needs a name.',12)+32;C.push({x:20+mw/2,y:y+h/2+18*ek,pw:mw*(.4+.6*ek),ph:30*ek,f:W(.9)})}
  let o=paint(C,3);o+=T(30,lerp(y+6,y-12,fk),'Bottle name',lerp(16,11,fk),{a:'start',op:lerp(.45,.6,fk)});o+=T(362+fk*3,y+4.5,18-s.v.length,11,{c:ck>.6?INK:'#fff',w:600});
  if(ek>.6)o+=T(36,y+h/2+22,'Your bottle needs a name.',12,{c:INK,a:'start',op:(ek-.6)/.4});return o}};

document.querySelectorAll('[data-f]').forEach(el=>{const w=mount(el,COMP[el.dataset.f],{fit:true});
 if(el.dataset.f==='FField'){const s=w.s,inp=el.parentElement.querySelector('input'),btn=el.closest('.pg').querySelector('.go');inp.addEventListener('focus',()=>s.foc=1);inp.addEventListener('blur',()=>s.foc=0);
  inp.addEventListener('input',()=>{s.v=inp.value;s.err=0;if(inp.value.length>=18)s.full=1});inp.addEventListener('keydown',e=>{if(e.key.length===1&&inp.value.length>=18)s.full=1});
  btn.onclick=()=>{if(!inp.value.trim()){s.err=1;SND.soft()}else{s.err=0;SND.chime();btn.textContent='Saved';setTimeout(()=>btn.textContent='Save label',1500)}}}});
const sb=document.getElementById('snd');sb.onclick=()=>{window.SW.AU.on=!window.SW.AU.on;sb.textContent=window.SW.AU.on?'Sound on':'Sound off';if(window.SW.AU.on){window.SW.ac().resume();SND.chime()}};
}
