{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,ac,ING,imgOf,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
/* skin words -> what answers them */
const NEED={dry:['Calendula','Sea kelp','Rhassoul'],oily:['Nettle','Sea salt','Kaolin','Charcoal'],red:['Rose','Calendula','Chamomile'],
 tight:['Sea kelp','Rhassoul','Calendula'],dull:['Spirulina','Neroli','Sea salt'],breakouts:['Kaolin','Charcoal','Nettle'],tired:['Lavender','Chamomile','Neroli'],
 sensitive:['Chamomile','Calendula','Rose'],itchy:['Chamomile','Calendula'],flaky:['Rhassoul','Sea kelp']};
const ALIAS={shaving:'red',sunburn:'red',sun:'red',winter:'dry',flight:'dry',period:'breakouts',redness:'red',reddish:'red',irritated:'red',pores:'breakouts',acne:'breakouts',spots:'breakouts',sleep:'tired',stressed:'tired',greasy:'oily',shiny:'oily',dehydrated:'dry',rough:'flaky',peeling:'flaky',sensitive:'sensitive',itchy:'itchy'};
const KEYS=[...Object.keys(NEED),...Object.keys(ALIAS)];
const needOf=w=>{w=(w||'').toLowerCase().replace(/[^a-z]/g,'');if(w.length<3)return null;const k=KEYS.find(k=>k===w)||KEYS.find(k=>k.startsWith(w));return k?(ALIAS[k]||k):null};
const answers=(g,n)=>!!n&&NEED[n].includes(g.n);
const BASE='Soapwort';
const FW=600,FX=24,FY=28,FH=56;

function base(s){
 s.B=ING.map((g,i)=>({x:300+Math.cos(i*2.4)*60,y:260+Math.sin(i*2.4)*40,r:0,g,i,op:1,inB:g.n===BASE}));
 s.tok=[];s.cur='';s.focus=0;s.hi=-1;s.wk={};
 const inp=s.el.parentElement.querySelector('input');s.inp=inp;
 inp.addEventListener('focus',()=>{s.focus=1});inp.addEventListener('blur',()=>{s.focus=0});
 inp.addEventListener('input',()=>{const v=inp.value;
  if(s.mode!=='C'&&/[\s,]$/.test(v)){const w=v.trim().toLowerCase();inp.value='';s.cur='';if(w)commit(s,w);return}
  s.cur=s.mode==='C'?v:v.toLowerCase().trimStart();SND.tick()});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&s.mode!=='C'){const w=inp.value.trim().toLowerCase();inp.value='';s.cur='';if(w)commit(s,w);e.preventDefault()}
  if(e.key==='Backspace'&&!inp.value){const t=[...s.tok].reverse().find(q=>!q.dead);if(t){kill(s,t);e.preventDefault()}}});
}
const live=s=>s.tok.filter(t=>!t.dead);
function commit(s,w){if(live(s).length>=4||live(s).some(t=>t.w===w))return;const n=needOf(w);s.tok.push({w,n,k:0});n?SND.drop(26):SND.soft();if(!n)s.st=s.t}
function kill(s,t){t.dead=s.t;SND.pop(12)}
function layoutTokens(s){let x=FX+46;s.tok.forEach(t=>{const w=tw(t.w,15)+30;t.tx=x;t.w0=w;if(!t.dead)x+=w+8});s.cx_=x}
function stepTokens(s){layoutTokens(s);s.tok.forEach(t=>{t.x=t.x==null?t.tx:lerp(t.x,t.tx,.25);t.k=calm(t,'k',t.dead?0:1,.07,.55)});s.tok=s.tok.filter(t=>!(t.dead&&t.k<.03&&s.t-t.dead>.3))}
/* sentence mode: words laid out in the field, recognised ones swell into pills */
function sentence(s){const out=[];let x=FX+46;const parts=s.cur.split(/(\s+)/);parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){x+=tw(' ',17)*p.length;return}
  const n=needOf(p),done=/\s$/.test(s.cur)||parts[parts.length-1]!==p;const on=n&&(done||needOf(p)===n&&KEYS.includes(p.toLowerCase().replace(/[^a-z]/g,'')));
  const key=out.length+':'+p.toLowerCase();const k=s.wk[key]=lerp(s.wk[key]||0,on?1:0,.2);const w=tw(p,17)+20*k;out.push({p,n:on?n:null,x,w,k});x+=w+(k>.05?4*k:0)});s.cx_=x;return out}
function field(s,ph){
 const f=go(s,'fo',s.focus?1:0,.15),sh=Math.sin(s.t*38)*7*Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0);
 let o=`<path d="${capsule(FX+sh,FY,FW-FX*2,FH)}" fill="${W(.08+.05*f)}"/>`;
 if(f>.02)o+=`<path d="${capsule(FX+.5+sh,FY+.5,FW-FX*2-1,FH-1)}" fill="none" stroke="${W(.2*f)}"/>`;
 o+=`<g transform="translate(${FX+22+sh},${FY+FH/2-8})" opacity="${.45+.3*f}"><circle cx="7" cy="7" r="5.2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
 const cy=FY+FH/2;
 if(s.mode==='C'){s.SW_.forEach(w=>{if(w.k>.02)o+=`<path d="${capsule(w.x+sh,cy-15,w.w,30)}" fill="#fff" fill-opacity="${.92*w.k}"/>`;o+=tx(w.x+sh+10*w.k,cy+6,w.p,17,{c:w.k>.5?INK:'#fff',a:'start',op:w.k>.5?1:.92})})}
 else{s.tok.forEach(t=>{if(t.k<.02)return;const k=t.k,w=t.w0*k,hh=34*(.5+.5*k);
  o+=`<path d="${capsule(t.x+sh+(t.w0-w)/2,cy-hh/2,w,hh)}" fill="${t.n?W(.92):W(.2)}" fill-opacity="${k}"/>`;if(k>.5)o+=tx(t.x+sh+t.w0/2,cy+5,t.w,15,{c:t.n?INK:'#fff',op:(k-.5)*2})});
  if(s.cur)o+=tx(s.cx_+sh,cy+6,s.cur,17,{c:'#fff',a:'start'})}
 const cx=s.cx_+(s.mode==='C'?0:(s.cur?tw(s.cur,17):0));
 if(s.focus&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${cx+1+sh}" y="${cy-11}" width="1.6" height="22" fill="#fff"/>`;
 if(!s.cur&&!live(s).length&&!s.focus)o+=tx(FX+46,cy+6,ph,17,{c:'#fff',op:.42,a:'start'});
 if(live(s).length||s.cur)o+=`<circle cx="${FW-FX-28+sh}" cy="${cy}" r="14" fill="${W(.13)}"/>`+tx(FW-FX-28+sh,cy+5,'×',15,{c:'#fff',op:.8});
 return o}
function onField(s){return s.py>FY-6&&s.py<FY+FH+6&&s.px>FX&&s.px<FW-FX}
function fieldDown(s){if(!onField(s))return false;
 if(s.px>FW-FX-46&&(live(s).length||s.cur)){s.tok.forEach(t=>{if(!t.dead)t.dead=s.t});s.cur='';s.inp.value='';SND.soft()}
 else if(s.mode!=='C'){const t=live(s).find(t=>s.px>t.x&&s.px<t.x+t.w0);if(t)kill(s,t)}
 s.inp.focus();setTimeout(()=>s.inp.focus(),0);return true}
/* suggested words under an empty field */
const HINTS=['dry','red','oily','tired','dull'];
function hints(s,y){const show=!live(s).length&&!s.cur;s.hk=go(s,'hk',show?1:0,.12);if(s.hk<.02){s.hr=[];return''}
 let x=300-(HINTS.reduce((a,h)=>a+tw(h,14)+28,0)+8*(HINTS.length-1))/2,o='';s.hr=[];
 HINTS.forEach((h,i)=>{const w=tw(h,14)+28,hv=s.hh===i;s.hr.push([x,y,w,34,h]);o+=`<path d="${capsule(x,y+8*(1-s.hk),w,34)}" fill="${W(hv?.18:.08)}" fill-opacity="${s.hk}"/>`+tx(x+w/2,y+22+8*(1-s.hk),h,14,{c:'#fff',op:.75*s.hk});x+=w+8});return o}
function hintHit(s){s.hh=(s.hr||[]).findIndex(r=>s.px>r[0]&&s.px<r[0]+r[2]&&s.py>r[1]&&s.py<r[1]+r[3])}
function hintDown(s){if(s.hh>=0&&s.hk>.5){const h=s.hr[s.hh][4];if(s.mode==='C'){s.cur=(s.cur?s.cur+' ':'')+h+' ';s.inp.value=s.cur}else commit(s,h);s.inp.focus();return true}return false}

/* the bottle */
function bottlePath(G){const{cx,y,nw,nh,bw,bh}=G,sy=y+nh,by=sy+46,Y2=by+bh,r=44,L=cx-bw/2,R=cx+bw/2;
 return `M${cx-nw/2},${y}H${cx+nw/2}V${sy}C${cx+nw/2},${sy+26} ${R},${sy+8} ${R},${by}V${Y2-r}A${r},${r} 0 0 1 ${R-r},${Y2}H${L+r}A${r},${r} 0 0 1 ${L},${Y2-r}V${by}C${L},${sy+8} ${cx-nw/2},${sy+26} ${cx-nw/2},${sy}Z`}
function bodyOf(G){const by=G.y+G.nh+46;return{x0:G.cx-G.bw/2+8,x1:G.cx+G.bw/2-8,y0:by-18,y1:by+G.bh-8,cx:G.cx,cy:by+G.bh*.55}}
function shares(s){const In=s.B.filter(b=>b.inB);const add=In.filter(b=>b.g.n!==BASE);const tot=add.reduce((a,b)=>a+(b.sc||1),0);
 In.forEach(b=>{b.pc=b.g.n===BASE?(add.length?40:100):Math.round(60*(b.sc||1)/tot)});const err=100-In.reduce((a,b)=>a+b.pc,0);if(add.length)add[0].pc+=err}
function drawBottle(s,G){const d=bottlePath(G),id='bt'+s.uid;const In=s.B.filter(b=>b.r>.5&&(b.inB||b.leaving));
 let o=`<path d="${d}" fill="${W(.035)}"/><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">`;
 o+=foam(In.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.2:.38,veilC:'#000',op:b.op})),3);
 In.forEach(b=>{if(b.r>26){o+=tx(b.x,b.y+(b.r>34?-1:4),b.g.n,Math.max(10.5,Math.min(14,b.r*.26)),{c:'#fff',op:.95*b.op});if(b.r>34&&b.pc!=null)o+=tx(b.x,b.y+16,b.pc+'%',12,{c:'#fff',op:.75*b.op})}});
 o+=`</g><path d="${d}" fill="none" stroke="${W(.22)}" stroke-width="1.2"/>`;
 o+=`<path d="${capsule(G.cx-G.nw/2-6,G.y-18,G.nw+12,20)}" fill="${W(.2)}"/>`;
 const n=s.B.filter(b=>b.inB).length,Y=G.y+G.nh+46+G.bh;o+=tx(G.cx,Y+28,`No. 216 · ${n} ingredient${n>1?'s':''}`,13,{c:'#fff',op:.5});
 return o}

const rOf=(G,b,hov)=>{const area=(G.bw-16)*(G.bh+30);let r=Math.sqrt(.6*area*(b.pc||0)/100/Math.PI);r=Math.min(r,G.bw/2-18,G.bh/2+4);return Math.max(22,r)+(hov?4:0)};
/* pick what goes in: per word its best answers, at most four besides the soapwort base */
function choose(s,N){const sc=g=>N.filter(n=>answers(g,n)).length,rank=g=>Math.min(...N.filter(n=>answers(g,n)).map(n=>NEED[n].indexOf(g.n)));
 return ING.filter(g=>g.n!==BASE&&sc(g)>0&&!s.no.has(g.n)).sort((a,b)=>sc(b)-sc(a)||rank(a)-rank(b)).slice(0,4).map(g=>g.n)}
let UID=0;
/* A · type how your skin feels, ingredients gather under each word, tap one to drop it in the bottle */
COMP.KA={w:FW,h:700,init(s){s.uid=UID++;s.mode='A';base(s);s.G={cx:300,y:440,nw:70,nh:24,bw:240,bh:136}},
 move(s){s.hi=hit(s.B.filter(b=>b.r>4),s.px,s.py);if(s.hi>=0)s.hi=s.B.filter(b=>b.r>4)[s.hi].i;hintHit(s);s.el.style.cursor=onField(s)?'text':(s.hi>=0||s.hh>=0)?'pointer':''},leave(s){s.hi=-1;s.hh=-1},
 down(s){if(fieldDown(s))return;if(hintDown(s))return;if(s.hi>=0){const b=s.B[s.hi];if(b.g.n===BASE)return;b.inB=!b.inB;b.inB?SND.drop(b.r):SND.pop(b.r)}},up(){},
 step(s){stepTokens(s);const T=live(s).filter(t=>t.n);const Bd=bodyOf(s.G);
  T.forEach((t,k)=>{const tg=T.length===1?300:110+k*(380/(T.length-1));t.ax=t.ax==null?tg:lerp(t.ax,tg,.08)});
  s.B.forEach(b=>{b.sc=T.filter(t=>answers(b.g,t.n)).length});shares(s);
  const out=s.B.filter(b=>!b.inB),inn=s.B.filter(b=>b.inB);
  out.forEach(b=>{const H=T.filter(t=>answers(b.g,t.n));let tr=0,ax=null,ay=null;
   if(H.length){tr=H.length>1?50:40;if(b.i===s.hi)tr+=5;ax=H.reduce((a,t)=>a+t.ax,0)/H.length;ay=H.length>1?290:236}
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=1});
  inn.forEach(b=>{b.ax=Bd.cx;b.ay=Bd.cy;b.r=calm(b,'r',rOf(s.G,b,b.i===s.hi),.06,.6)});
  for(let k=0;k<3;k++){relax(out.filter(b=>b.r>1),{grav:.03,cx:300,cy:260,ov:.9});relax(inn,{grav:.05,cx:Bd.cx,cy:Bd.cy,ov:.92})}
  clampRect(out,8,592,FY+FH+60,430);clampRect(inn,Bd.x0,Bd.x1,Bd.y0,Bd.y1)},
 draw(s){let o='';const T=live(s).filter(t=>t.n);
  T.forEach(t=>{const M=s.B.filter(b=>!b.inB&&answers(b.g,t.n)&&b.r>10);if(!M.length||t.k<.3)return;const cx=M.reduce((a,b)=>a+b.x,0)/M.length,cy=M.reduce((a,b)=>a+b.y,0)/M.length;
   const x0=t.x+t.w0/2,y0=FY+FH/2+17;o+=`<path d="M${x0},${y0}C${x0},${y0+60} ${cx},${cy-110} ${cx},${cy}" fill="none" stroke="${W(.16*t.k)}" stroke-width="2" stroke-linecap="round"/>`});
  const out=s.B.filter(b=>!b.inB&&b.r>.5);o+=foam(out.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.1:.32,veilC:'#000'})),3);
  out.forEach(b=>{if(b.r>24){o+=tx(b.x,b.y+(b.i===s.hi?-2:4),b.g.n,Math.max(11,b.r*.26),{c:'#fff',op:.95});if(b.i===s.hi)o+=tx(b.x,b.y+14,b.g.d,10.5,{c:'#fff',op:.75})}});
  o+=hints(s,150)+drawBottle(s,s.G)+field(s,'How’s your skin tonight?');return o}};

/* B · the words write the formula: what answers them pours straight into the bottle; tap one in the bottle to leave it out */
COMP.KB={w:FW,h:700,init(s){s.uid=UID++;s.mode='B';base(s);s.G={cx:300,y:196,nw:90,nh:30,bw:310,bh:330};s.no=new Set()},
 move(s){s.ht=onField(s)?live(s).find(t=>s.px>t.x&&s.px<t.x+t.w0):null;const v=s.B.filter(b=>b.r>4&&(b.inB||b.leaving));const h=hit(v,s.px,s.py);s.hi=h>=0?v[h].i:-1;hintHit(s);s.el.style.cursor=onField(s)?'text':(s.hi>=0||s.hh>=0)?'pointer':''},leave(s){s.hi=-1;s.hh=-1},
 down(s){if(fieldDown(s))return;if(hintDown(s))return;if(s.hi>=0){const b=s.B[s.hi];if(b.g.n===BASE)return;s.no.add(b.g.n);SND.pop(b.r)}},up(){},
 step(s){stepTokens(s);const T=live(s).filter(t=>t.n);const Bd=bodyOf(s.G);
  if(!T.length)s.no.clear();
  const pick=choose(s,T.map(t=>t.n));s.B.forEach(b=>{b.sc=T.filter(t=>answers(b.g,t.n)).length;const was=b.inB;b.inB=b.g.n===BASE||pick.includes(b.g.n);if(was&&!b.inB){b.leaving=1;b.lt=s.t}if(b.inB)b.leaving=0;if(!was&&b.inB&&b.g.n!==BASE){b.x=Bd.cx+(Math.random()-.5)*40;b.y=s.G.y+10;b.r=4;SND.drop(22)}});
  shares(s);const inn=s.B.filter(b=>b.inB);
  inn.forEach(b=>{b.ax=Bd.cx;b.ay=Bd.cy;b.r=calm(b,'r',rOf(s.G,b,b.i===s.hi),.06,.6);b.op=1});
  s.B.filter(b=>b.leaving).forEach(b=>{b.y-=2.2;b.r=calm(b,'r',0,.05,.6);if(b.r<.6)b.leaving=0});
  for(let k=0;k<3;k++)relax(inn,{grav:.05,cx:Bd.cx,cy:Bd.cy,ov:.92});clampRect(inn,Bd.x0,Bd.x1,Bd.y0,Bd.y1)},
 draw(s){let o='';const T=live(s).filter(t=>t.n);
  T.forEach(t=>{t.born=t.born??s.t;const hb=s.hi>=0&&answers(s.B[s.hi].g,t.n);const a=Math.max(cl(1.4-(s.t-t.born),0,1),hb?1:0,s.ht===t?1:0)*t.k;if(a<.02)return;
   s.B.filter(b=>b.inB&&answers(b.g,t.n)&&b.r>10).forEach(b=>{const x0=t.x+t.w0/2,y0=FY+FH/2+17;
   o+=`<path d="M${x0},${y0}C${x0},${y0+70} ${b.x},${b.y-140} ${b.x},${b.y-b.r+6}" fill="none" stroke="${W(.22*a)}" stroke-width="1.6" stroke-linecap="round"/>`})});
  o+=hints(s,120)+drawBottle(s,s.G)+field(s,'How’s your skin tonight?');return o}};

/* C · say it in a sentence; the words it understands swell inside the text and fill the bottle */
COMP.KC={w:FW,h:700,init(s){s.uid=UID++;s.mode='C';base(s);s.G={cx:300,y:196,nw:90,nh:30,bw:310,bh:330};s.no=new Set();s.SW_=[];s.inp.maxLength=46},
 move:COMP.KB.move,leave:COMP.KB.leave,down:COMP.KB.down,up(){},
 step(s){s.SW_=sentence(s);const N=[...new Set(s.SW_.filter(w=>w.n).map(w=>w.n))];const Bd=bodyOf(s.G);
  if(!N.length)s.no.clear();const prev=s.nN||0;if(N.length>prev)SND.drop(26);s.nN=N.length;
  const pick=choose(s,N);s.B.forEach(b=>{b.sc=N.filter(n=>answers(b.g,n)).length;const was=b.inB;b.inB=b.g.n===BASE||pick.includes(b.g.n);if(was&&!b.inB){b.leaving=1}if(b.inB)b.leaving=0;if(!was&&b.inB&&b.g.n!==BASE){b.x=Bd.cx+(Math.random()-.5)*40;b.y=s.G.y+10;b.r=4}});
  shares(s);const inn=s.B.filter(b=>b.inB);
  inn.forEach(b=>{b.ax=Bd.cx;b.ay=Bd.cy;b.r=calm(b,'r',rOf(s.G,b,b.i===s.hi),.06,.6)});
  s.B.filter(b=>b.leaving).forEach(b=>{b.y-=2.2;b.r=calm(b,'r',0,.05,.6);if(b.r<.6)b.leaving=0});
  for(let k=0;k<3;k++)relax(inn,{grav:.05,cx:Bd.cx,cy:Bd.cy,ov:.92});clampRect(inn,Bd.x0,Bd.x1,Bd.y0,Bd.y1)},
 draw(s){let o='';
  s.SW_.filter(w=>w.n&&w.k>.3).forEach(w=>{const key=w.n;s.wb=s.wb||{};s.wb[key]=s.wb[key]??s.t;const hb=s.hi>=0&&answers(s.B[s.hi].g,w.n);const a=Math.max(cl(1.4-(s.t-s.wb[key]),0,1),hb?1:0)*w.k;if(a<.02)return;
   s.B.filter(b=>b.inB&&answers(b.g,w.n)&&b.r>10).forEach(b=>{const x0=w.x+w.w/2,y0=FY+FH/2+15;
   o+=`<path d="M${x0},${y0}C${x0},${y0+70} ${b.x},${b.y-140} ${b.x},${b.y-b.r+6}" fill="none" stroke="${W(.22*a)}" stroke-width="1.6" stroke-linecap="round"/>`})});
  if(s.wb)Object.keys(s.wb).forEach(k=>{if(!s.SW_.some(w=>w.n===k&&w.k>.3))delete s.wb[k]});
  o+=hints(s,120)+drawBottle(s,s.G)+field(s,'Tell us about your skin tonight');return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
