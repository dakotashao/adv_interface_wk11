{
const {COMP,mount,K,LINE,ING,imgOf,foam,capsule,rr,tx,calm,hit,SND,clampRect,pid,ease,relax,AU,ac,setAmbient}=window.SW;
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const PH=s=>s.el.closest('.ph');
const out=(s,k,v)=>{const e=PH(s)&&PH(s).querySelector(`[data-out="${k}"]`);if(e&&e.textContent!==v)e.textContent=v};
const P=s=>s.dark?{fg:s.photo?'#fff':'#efe8dd',mute:s.photo?'rgba(255,255,255,.78)':'rgba(239,232,221,.66)',cell:s.photo?'rgba(255,255,255,.24)':'rgba(255,255,255,.13)',cell2:s.photo?'rgba(255,255,255,.36)':'rgba(255,255,255,.22)',sel:'#efe8dd',selInk:'#1d1a16',wall:'rgba(255,255,255,.07)'}
 :{fg:'#1d1a16',mute:'rgba(29,26,22,.58)',cell:'#e6dfd4',cell2:'#d9d0c2',sel:'#1d1a16',selInk:'#f3efe8',wall:'#ebe5dc'};
const ingImg=n=>{const g=ING.find(x=>x.n===n);return g?{img:imgOf(g.l,g.i),l:g.l}:{}};

/* ---------- tab bar: the selected tab is a capsule, the others are bubbles; they share one row ---------- */
const ICON={
 Tonight:(x,y,c)=>`<path d="M${x+5} ${y-8} A9 9 0 1 0 ${x+8} ${y+5} A7 7 0 0 1 ${x+5} ${y-8}Z" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`,
 Bottle:(x,y,c)=>`<path d="M${x-3} ${y-10}h6v4c3 1 5 3 5 6v9a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2v-9c0-3 2-5 5-6z" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`,
 Explore:(x,y,c)=>`<circle cx="${x-4}" cy="${y+2}" r="5.5" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${x+5}" cy="${y-4}" r="4" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${x+5.5}" cy="${y+6.5}" r="2.6" fill="none" stroke="${c}" stroke-width="1.6"/>`,
 Me:(x,y,c)=>`<circle cx="${x}" cy="${y-4}" r="4.5" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M${x-8} ${y+10}c1-5 4-7 8-7s7 2 8 7" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`};
COMP.TabFoam={w:276,h:60,init(s){s.T=['Tonight','Bottle','Explore','Me'];s.sel=+s.el.dataset.sel||0;s.hv=-1;s.W=s.T.map((_,i)=>i===s.sel?124:46);s.X=[]},
 layout(s){let x=5;s.X=s.W.map(w=>{const o=x;x+=w+6;return o})},
 idx(s){this.layout(s);for(let i=0;i<4;i++)if(s.px>=s.X[i]-3&&s.px<=s.X[i]+s.W[i]+3)return i;return -1},
 move(s){const i=this.idx(s);s.hv=i===s.sel?-1:i},leave(s){s.hv=-1},
 down(s){const i=this.idx(s);if(i>=0&&i!==s.sel){s.sel=i;s.hv=-1;SND.soft()}},
 step(s){const tg=s.T.map((_,i)=>i===s.hv?54:46);const rest=266-18-tg.reduce((a,v,i)=>a+(i===s.sel?0:v),0);tg[s.sel]=rest;s.W=s.W.map((w,i)=>calm(s.W,i,tg[i]));this.layout(s)},
 draw(s){const p=P(s);let o=`<path d="${capsule(0,0,276,60)}" fill="${p.wall}"/>`;
  s.T.forEach((t,i)=>{const x=s.X[i],w=s.W[i],on=i===s.sel;const h=Math.min(w,50),y=30-h/2;
   if(on){o+=`<path d="${capsule(x,5,w,50)}" fill="${p.sel}"/>`+ICON[t](x+25,30,p.selInk)+tx(x+46,35,t,13,{a:'start',c:p.selInk,w:500,op:cl((w-74)/40,0,1)})}
   else{o+=`<circle cx="${x+w/2}" cy="30" r="${h/2}" fill="${i===s.hv?p.cell2:p.cell}"/>`+ICON[t](x+w/2,30,i===s.hv?p.fg:p.mute)}});return o}};

/* ---------- begin: a capsule with the duration riding in its own bubble ---------- */
COMP.PillBtn={w:276,h:56,init(s){s.hv=false;s.r=22},move(s){s.hv=true},leave(s){s.hv=false},down(){SND.soft()},
 step(s){s.r=calm(s,'r',s.hv?25:22)},
 draw(s){const p=P(s);return `<path d="${capsule(0,0,276,56)}" fill="${p.sel}"/>`+tx(26,33,'Begin tonight',15,{a:'start',c:p.selInk,w:500})+`<circle cx="${276-28}" cy="28" r="${s.r}" fill="${p.selInk}" fill-opacity=".1"/>`+tx(276-28,32,'14 min',11,{c:p.selInk})}};

/* ---------- this bottle: one bubble per night left; tonight's is the big one ---------- */
COMP.NightsBag={w:276,h:178,init(s){s.N=+s.el.dataset.n||18;s.hv=-1;const F=['Soapwort','Calendula','Sea kelp','Rhassoul','Rose'];
  s.B=[{x:90,y:90,r:0,tr:50,big:1,ph:0}];for(let i=1;i<s.N;i++){const f=i<=5?ingImg(F[i-1]):{};s.B.push({x:170+Math.random()*60,y:60+Math.random()*60,r:0,tr:17-i*.45+Math.random()*3,ph:Math.random()*TAU,...f})}},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 step(s){const t=s.t;s.B.forEach((b,i)=>{b.r=calm(b,'r',b.tr*(i===s.hv?(b.big?1.05:1.22):1));if(b.big){b.ax=96+Math.sin(t*.13)*3;b.ay=90+Math.cos(t*.11)*3}else{b.ax=178+Math.sin(t*.17+b.ph)*6;b.ay=90+Math.cos(t*.15+b.ph)*5}});
  relax(s.B,{grav:.03,ov:.97});clampRect(s.B,4,272,6,172)},
 draw(s){const p=P(s);const B=s.B.map(b=>b.big?{...b,fill:p.sel}:(b.img?b:{...b,fill:p.cell}));let o=foam(B,2.2);const b=s.B[0],k=b.r/50;
  o+=tx(b.x,b.y+6*k,String(s.N),36*k,{c:p.selInk,w:300})+tx(b.x,b.y+24*k,'nights left',11*k,{c:p.selInk,op:.7});return o}};

/* ---------- tonight's steps: capsules in one soft group; hovering one makes room ---------- */
COMP.StepFoam={w:276,h:190,init(s){s.L=[['Cleanse','1 min','Soapwort'],['Tone','30 sec','Rose'],['Mask','10 min','Rhassoul'],['Moisturise','1 min','Sea kelp']].map(([n,d,g])=>({n,d,h:39,...ingImg(g)}));s.hv=-1},
 rows(s){let y=8;return s.L.map(r=>{const o={y,h:r.h};y+=r.h+6;return o})},
 move(s){const R=this.rows(s);s.hv=R.findIndex(r=>s.py>=r.y&&s.py<=r.y+r.h)},leave(s){s.hv=-1},
 step(s){const n=s.L.length,avail=190-16-6*(n-1);const H=s.L.map((_,i)=>s.hv<0?avail/n:(i===s.hv?avail/n+12:avail/n-4));s.L.forEach((r,i)=>r.h=calm(r,'h',H[i]))},
 draw(s){const p=P(s);const R=this.rows(s);let o=`<path d="${rr(0,0,276,190,30)}" fill="${p.wall}"/>`;
  s.L.forEach((r,i)=>{const {y,h}=R[i],cy=y+h/2,ir=h/2-6;o+=`<path d="${capsule(8,y,260,h)}" fill="${i===s.hv?p.cell2:p.cell}"/>`;
   o+=r.img?`<circle cx="${8+h/2}" cy="${cy}" r="${ir}" fill="url(#${pid(r.img)})"/>`:`<circle cx="${8+h/2}" cy="${cy}" r="${ir}" fill="url(#g-${r.l})"/>`;
   o+=tx(8+h+6,cy+5,r.n,14,{a:'start',c:p.fg})+tx(254,cy+4.5,r.d,12,{a:'end',c:p.mute})});return o}};

/* ---------- where you are in the ritual ---------- */
COMP.StepDots={w:150,h:40,init(s){s.cur=2},step(){},
 draw(s){const p=P(s);let o='';const xs=[45,65,85,105];xs.forEach((x,i)=>{if(i<s.cur)o+=`<circle cx="${x}" cy="12" r="4.5" fill="${p.fg}" fill-opacity=".85"/>`;else if(i===s.cur){const k=.5+.5*Math.sin(s.t*.6);o+=`<circle cx="${x}" cy="12" r="${7+2*k}" fill="${K.pink}" fill-opacity=".25"/><circle cx="${x}" cy="12" r="6" fill="${K.pink}"/>`}else o+=`<circle cx="${x}" cy="12" r="4" fill="none" stroke="${p.fg}" stroke-opacity=".45" stroke-width="1.2"/>`});
  return o+tx(75,35,'Mask · 3 of 4',12,{c:p.fg,w:500})}};

/* ---------- the mask: breathe with the bubble for the first minute, then let it rest ---------- */
COMP.RitualOrb={w:276,h:400,init(s){s.total=600;s.left=600;s.run=false;s.bt=0;s.k=.45;s.r=100;s.D=[];s.done=false},
 down(s){if(Math.hypot(s.px-138,s.py-180)<s.r+20){if(s.left<=0){s.left=s.total;s.bt=0}s.run=!s.run;SND.soft();if(s.run)ac&&AU.on&&ac().resume()}},
 step(s,dt){const breathing=s.run&&(s.total-s.left)<60;
  if(s.run&&s.left>0){s.left-=dt*(breathing?1:6);if(breathing)s.bt+=dt;if(s.left<=0){s.left=0;s.run=false;SND.chime()}}
  const p=s.bt%10,tk=breathing?(p<4?ease(p/4):p<5?1:1-ease((p-5)/5)):(.42+.04*Math.sin(s.t*.25));s.k=calm(s,'k',tk,.05,.6);
  const R0=74+30*Math.sqrt(s.left/s.total);s.r=calm(s,'r',R0*(.82+.22*s.k),.05,.6);
  if(s.run&&Math.random()<(breathing&&p>5?.06:.012))s.D.push({a:Math.random()*TAU,d:0,r:2+Math.random()*3.5,v:5+Math.random()*6});
  s.D.forEach(b=>{b.d+=dt*b.v});s.D=s.D.filter(b=>b.d<70);
  s.lab=s.left<=0?'Rinse with warm water':!s.run?(s.left<s.total?'Paused':'Tap to begin'):breathing?(p<4?'Breathe in':p<5?'Hold':'Breathe out'):'Relax';
  s.sub=s.left<=0?'':(!s.run?'':breathing?'One minute of breathing':'We’ll chime when it’s time');
  out(s,'next',s.left<=0?'Rinse off · next step':'Skip')},
 draw(s){const p=P(s);const cx=138,cy=180,r=s.r,img=imgOf('clay',0),z=r/100;
  let o=`<defs><radialGradient id="vg${s.id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".7" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></radialGradient></defs>`;
  o+=`<circle cx="${cx}" cy="${cy}" r="${r+16+16*s.k}" fill="#fff" fill-opacity="${.04+.06*s.k}"/>`;
  o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g-clay)"/>`+(img?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${pid(img)})"/>`:'')+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#vg${s.id})"/>`;
  o+=s.D.map(b=>{const d=r+10+b.d;return `<circle cx="${cx+Math.cos(b.a)*d}" cy="${cy+Math.sin(b.a)*d}" r="${b.r}" fill="#fff" fill-opacity="${.45*(1-b.d/70)}"/>`}).join('');
  const m=Math.floor(s.left/60),sc=Math.floor(s.left%60);
  o+=tx(cx,cy+12*z,`${m}:${String(sc).padStart(2,'0')}`,44*z,{c:'#fff',w:200})+tx(cx,cy+36*z,s.lab,13*z,{c:'#fff',op:.85});
  if(!s.run&&s.left>0&&s.left===s.total)o+=`<path d="M${cx-6} ${cy-46*z} l12 8 l-12 8z" fill="#fff" fill-opacity=".85"/>`;
  return o+tx(cx,388,s.sub,12,{c:p.mute})}};

/* ---------- how the skin feels: four bubbles in one foam row ---------- */
const FEEL=[['Tight','clay'],['Balanced','herb'],['Shiny','tide'],['Red','bloom']];
COMP.FeelFoam={w:276,h:140,init(s){s.sel=-1;s.hv=-1;s.B=FEEL.map(([n,l],i)=>({n,l,x:40+i*66,y:68,r:30}))},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 down(s){const h=hit(s.B,s.px,s.py);if(h>=0&&h!==s.sel){s.sel=h;SND.pop(10);PH(s).dispatchEvent(new CustomEvent('feel',{detail:h}))}},
 step(s){const tg=s.B.map((_,i)=>s.sel<0?(i===s.hv?36:32):(i===s.sel?46:(i===s.hv?32:29)));const tot=tg.reduce((a,v)=>a+2*v,0)-3*4;let x=138-tot/2;s.B.forEach((b,i)=>{b.r=calm(b,'r',tg[i]);b.x=calm(b,'x',x+tg[i]);x+=2*tg[i]-4;b.y=68})},
 draw(s){const p=P(s);const B=s.B.map((b,i)=>i===s.sel?{...b,fill:LINE[b.l].c}:{...b,fill:i===s.hv?p.cell2:p.cell});let o=foam(B,2.4);
  s.B.forEach((b,i)=>{const on=i===s.sel;if(!on)o+=`<circle cx="${b.x}" cy="${b.y-11}" r="4" fill="${LINE[b.l].c}"/>`;o+=tx(b.x,b.y+(on?5:9),b.n,on?14:11,{c:on?'#1d1a16':p.fg,w:on?500:400})});return o}};

/* ---------- this bottle's nights, one foam strip; tonight joins it ---------- */
const HIST=[0,1,0,0,2,0,1,0,0,3,0,0];
COMP.BottleLog={w:276,h:86,init(s){s.f=-1;s.B=Array.from({length:30},(_,i)=>({x:12+(i%15)*18,y:i<15?24:62,r:i<12?9.6:2.6,l:i<12?FEEL[HIST[i]][1]:null}));PH(s).addEventListener('feel',e=>{s.f=e.detail;s.B[12].l=FEEL[e.detail][1];out(s,'logcap','This bottle · 13 of 30 nights logged')})},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',b.l?9.6:2.6)})},
 draw(s){const p=P(s);const on=s.B.filter(b=>b.l&&b.r>3).map(b=>({...b,fill:LINE[b.l].c}));let o=foam(on,1.6);
  s.B.forEach((b,i)=>{if(!b.l||b.r<=3)o+=`<circle cx="${b.x}" cy="${b.y}" r="${Math.min(b.r,2.6)}" fill="${p.fg}" fill-opacity=".3"/>`});
  if(s.f>=0){const b=s.B[12];o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r+4+2*Math.sin(s.t*.8)}" fill="none" stroke="${p.fg}" stroke-opacity=".5"/>`}return o}};

/* ---------- the formula: one bubble per ingredient, sized by its share ---------- */
COMP.FormulaFoam={w:276,h:236,init(s){s.hv=-1;s.app=false;s.B=[['Sea kelp',5],['Rhassoul',4],['Calendula',3],['Soapwort',2],['Rose',1.5]].map(([n,v],i)=>({n,v,...ingImg(n),x:138+Math.cos(i*1.3)*40,y:118+Math.sin(i*1.3)*30,r:0,veil:.26,veilC:'#000'}));
  PH(s).addEventListener('apply',e=>{s.app=e.detail;s.B[2].v=s.app?4:3;SND.drop(30)})},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 rad:v=>16+Math.sqrt(v)*16,
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',this.rad(b.v)*(i===s.hv?1.06:1))});relax(s.B,{grav:.03,cx:138,cy:118,ov:.97});clampRect(s.B,4,272,4,232)},
 draw(s){const p=P(s);let o=foam(s.B,2.4);const c=s.B[2];if(!s.app)o+=`<circle cx="${c.x}" cy="${c.y}" r="${this.rad(4)}" fill="none" stroke="${p.fg}" stroke-opacity=".55" stroke-dasharray="3 4"/>`;
  s.B.forEach(b=>{const z=b.r/45;o+=tx(b.x,b.y-2*z,(Math.round(b.v*2)/2)+'%',20*z,{c:'#fff',w:300})+tx(b.x,b.y+14*z,b.n,11*z,{c:'#fff',op:.9})});return o}};

/* ---------- making the next bottle: hold, foam fills ---------- */
COMP.HoldNext={w:276,h:56,init(s){s.p=0;s.st='idle';s.dt=0;s.B=[]},
 down(s){if(s.st==='idle'){s.st='hold';SND.soft()}},up(s){if(s.st==='hold')s.st='idle'},leave(s){if(s.st==='hold')s.st='idle'},
 step(s,dt){if(s.st==='hold'){s.p=Math.min(1,s.p+dt/1.6);if(Math.random()<.3)s.B.push({x:10+Math.random()*256,y:38,r:0,vy:-5-Math.random()*5});if(s.p>=1){s.st='done';s.dt=0;SND.chime()}}else if(s.st==='idle')s.p=Math.max(0,s.p-dt);else{s.dt+=dt;if(s.dt>2.6){s.st='idle';s.p=0}}s.B.forEach(b=>{b.r=Math.min(4,b.r+.12);b.y+=b.vy*dt});s.B=s.B.filter(b=>b.y>6)},
 draw(s){const p=P(s);let o=`<clipPath id="hn${s.id}"><path d="${capsule(0,0,276,56)}"/></clipPath><path d="${capsule(0,0,276,56)}" fill="${s.st==='done'?K.pink:p.sel}"/><g clip-path="url(#hn${s.id})"><rect x="0" y="0" width="${276*s.p}" height="56" fill="${K.pink}"/>${s.B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#fff" fill-opacity=".6"/>`).join('')}</g>`;
  const lab=s.st==='done'?'No. 216 ships Dec 2':(s.st==='hold'?'Keep holding':'Hold to make No. 216');return o+tx(138,33,lab,15,{c:(s.st!=='idle'||s.p>.5)?'#1d1a16':p.selInk,w:500})}};

/* ---------- wiring ---------- */
document.querySelectorAll('[data-apply]').forEach(b=>b.addEventListener('click',()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.textContent=on?'Applied':'Apply';b.closest('.ph').dispatchEvent(new CustomEvent('apply',{detail:on}))}));
document.querySelectorAll('[data-snd]').forEach(b=>b.addEventListener('click',()=>{const on=!(AU.on&&AU.want===b.dataset.snd);document.querySelectorAll('[data-snd]').forEach(x=>x.style.background='');if(on){AU.on=true;ac().resume();AU.want=b.dataset.snd;setAmbient(b.dataset.snd);SND.chime();b.style.background='rgba(234,163,176,.6)'}else{AU.on=false;AU.want=null;if(AU.ctx)for(const k in AU.amb)AU.amb[k].out.gain.setTargetAtTime(0,AU.ctx.currentTime,.3)}}));
let n=0;document.querySelectorAll('[data-x]').forEach(el=>mount(el,COMP[el.dataset.x],{id:'v'+(n++),fit:true,dark:el.dataset.dark==='1',photo:el.dataset.photo==='1'}));
}
