{
const {READY,COMP,mount,K,LINE,ING,imgOf,foam,capsule,rr,tx,calm,hit,SND,clampRect,pid,ease,relax,AU,ac,setAmbient}=window.SW;
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const PH=s=>s.el.closest('.ph');
const out=(s,k,v)=>{const e=PH(s)&&PH(s).querySelector(`[data-out="${k}"]`);if(e&&e.textContent!==v)e.textContent=v};
/* neutral palette, one accent (pink = tonight) */
const P0=s=>s.dark?{fg:'#fff',mute:'rgba(255,255,255,.66)',cell:'rgba(255,255,255,.16)',cell2:'rgba(255,255,255,.28)',sel:'#fff',selInk:'#111'}
 :{fg:'#1d1a16',mute:'rgba(29,26,22,.55)',cell:'#ddd5c8',cell2:'#d2c9ba',sel:'#1d1a16',selInk:'#f3efe8'};
const PIC={'Sea kelp':'cos_s16.jpg','Rhassoul':'cos_t19.jpg','Calendula':'cos_f23.jpg','Soapwort':'sw2_herb9.jpg','Rose':'sw2_bloom4.jpg'};const P=s=>{const p={...P0(s)},d=s.el.dataset;if(d.fill){p.sel=d.fill;p.selInk=d.ink||'#fff'}return p};
const ingImg=n=>({pic:PIC[n]});
const ICON={
 Tonight:(x,y,c)=>`<path d="M${x+5} ${y-8} A9 9 0 1 0 ${x+8} ${y+5} A7 7 0 0 1 ${x+5} ${y-8}Z" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`,
 Bottle:(x,y,c)=>`<path d="M${x-3} ${y-10}h6v4c3 1 5 3 5 6v9a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2v-9c0-3 2-5 5-6z" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`,
 Explore:(x,y,c)=>`<circle cx="${x-4}" cy="${y+2}" r="5.5" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${x+5}" cy="${y-4}" r="4" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${x+5.5}" cy="${y+6.5}" r="2.6" fill="none" stroke="${c}" stroke-width="1.6"/>`,
 Me:(x,y,c)=>`<circle cx="${x}" cy="${y-4}" r="4.5" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M${x-8} ${y+10}c1-5 4-7 8-7s7 2 8 7" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`};

COMP.Tabs={w:276,h:62,init(s){s.T=['Tonight','Bottle','Explore','Me'];s.sel=+s.el.dataset.sel||0;s.hv=-1;s.W=s.T.map((_,i)=>i===s.sel?124:44);s.X=[]},
 layout(s){let x=6;s.X=s.W.map(w=>{const o=x;x+=w+6;return o})},
 idx(s){this.layout(s);for(let i=0;i<4;i++)if(s.px>=s.X[i]-3&&s.px<=s.X[i]+s.W[i]+3)return i;return -1},
 move(s){const i=this.idx(s);s.hv=i===s.sel?-1:i},leave(s){s.hv=-1},
 down(s){const i=this.idx(s);if(i>=0&&i!==s.sel){s.sel=i;s.hv=-1;SND.soft()}},
 step(s){const tg=s.T.map((_,i)=>i===s.hv?50:44);tg[s.sel]=264-18-tg.reduce((a,v,i)=>a+(i===s.sel?0:v),0);s.W=s.W.map((w,i)=>calm(s.W,i,tg[i]));this.layout(s)},
 draw(s){const p=P(s);let o='';s.T.forEach((t,i)=>{const x=s.X[i],w=s.W[i];
   if(i===s.sel)o+=`<path d="${capsule(x,6,w,50)}" fill="${p.sel}"/>`+ICON[t](x+25,31,p.selInk)+tx(x+46,36,t,13,{a:'start',c:p.selInk,w:500,op:cl((w-74)/40,0,1)});
   else{if(i===s.hv)o+=`<circle cx="${x+w/2}" cy="31" r="${Math.min(w,50)/2}" fill="${p.cell}"/>`;o+=ICON[t](x+w/2,31,i===s.hv?p.fg:p.mute)}});return o}};

/* one bubble per night left in the bottle; tonight's is the accent */
COMP.Nights={w:170,h:168,init(s){s.N=+s.el.dataset.n||18;s.hv=-1;s.B=[{x:80,y:84,r:0,tr:26,now:1,ph:0}];for(let i=1;i<s.N;i++)s.B.push({x:60+Math.random()*60,y:50+Math.random()*70,r:0,tr:13-i*.32+Math.random()*2,ph:Math.random()*TAU})},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 step(s){const t=s.t;s.B.forEach((b,i)=>{b.r=calm(b,'r',b.tr*(i===s.hv?1.12:1));b.ax=(b.now?78:92)+Math.sin(t*.14+b.ph)*5;b.ay=84+Math.cos(t*.12+b.ph)*4});s.B.forEach(b=>b.r+=3);for(let k=0;k<4;k++)relax(s.B,{grav:.012,ov:1});s.B.forEach(b=>b.r-=3);clampRect(s.B,6,164,8,160)},
 draw(s){const p=P(s);return s.B.map((b,i)=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#fff" fill-opacity="${b.now?.92:(i===s.hv?.6:(+s.el.dataset.op||.22))}"/>`).join('')}};

/* how the skin feels: one row of foam; the chosen one swells and the others make room */
const FEEL=['Tight','Balanced','Shiny','Red'];
COMP.Feel={w:276,h:172,init(s){s.sel=-1;s.hv=-1;s.B=FEEL.map((n,i)=>({n,x:42+i*64,y:78,r:32}))},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 down(s){const h=hit(s.B,s.px,s.py);if(h>=0&&h!==s.sel){s.sel=h;SND.pop(10);PH(s).dispatchEvent(new CustomEvent('feel',{detail:h}))}},
 step(s){const tg=s.B.map((_,i)=>s.sel<0?(i===s.hv?35:32):(i===s.sel?48:(i===s.hv?31:28)));const tot=tg.reduce((a,v)=>a+2*v,0)-12;let x=138-tot/2;s.B.forEach((b,i)=>{b.r=calm(b,'r',tg[i]);b.x=calm(b,'x',x+tg[i]);x+=2*tg[i]-4})},
 draw(s){const p=P(s);let o=foam(s.B.map((b,i)=>({...b,fill:i===s.sel?p.sel:(i===s.hv?p.cell2:p.cell)})),2.4);
  s.B.forEach((b,i)=>{const on=i===s.sel;o+=tx(b.x,b.y+5,b.n,on?14:12,{c:on?p.selInk:p.fg,w:on?500:400})});return o}};

/* this bottle's nights as one strip of foam; tonight joins it */
COMP.Log={w:276,h:40,init(s){s.on=false;s.B=Array.from({length:30},(_,i)=>({x:16+i*8.4,y:20,r:i<12?4.4:1.6}));PH(s).addEventListener('feel',()=>{if(!s.on){s.on=true;out(s,'lognum','13')}})},
 step(s){s.B.forEach((b,i)=>b.r=calm(b,'r',i===12&&s.on?6.2:(i<12?4.4:1.6)))},
 draw(s){const p=P(s);const L=s.B.filter((b,i)=>i<12||(i===12&&s.on&&b.r>2)).map((b,i)=>({...b,fill:p.fg,op:i===12?1:.55}));let o=foam(L,1.2);
  s.B.forEach((b,i)=>{if(i>12||(i===12&&!s.on))o+=`<circle cx="${b.x}" cy="${b.y}" r="1.6" fill="${p.fg}" fill-opacity=".3"/>`});return o}};

/* the formula: one bubble per ingredient, sized by its share, filled with the ingredient itself */
COMP.Formula={w:276,h:210,init(s){s.hv=-1;s.B=[['Sea kelp',5],['Rhassoul',4],['Calendula',3],['Soapwort',2],['Rose',1.5]].map(([n,v],i)=>({n,v,...ingImg(n),x:138+Math.cos(i*1.3)*40,y:105+Math.sin(i*1.3)*30,r:0,veil:.3,veilC:'#000'}));
  PH(s).addEventListener('apply',e=>{s.B[2].v=e.detail?4:3;out(s,'cal',(e.detail?4:3)+'%');SND.drop(30)})},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 rad:v=>15+Math.sqrt(v)*15,
 step(s){s.B.forEach((b,i)=>{b.img=READY[b.pic]?b.pic:null;b.r=calm(b,'r',this.rad(b.v)*(i===s.hv?1.05:1))});relax(s.B,{grav:.03,cx:138,cy:105,ov:.97});clampRect(s.B,4,272,4,206)},
 draw(s){const p=P(s);let o=foam(s.B.map(b=>b.img?b:{...b,fill:p.cell2}),2.4);
  s.B.forEach(b=>{const z=b.r/45;o+=tx(b.x,b.y-1*z,(Math.round(b.v*2)/2)+'%',20*z,{c:'#fff',w:300})+tx(b.x,b.y+14*z,b.n,11*z,{c:'#fff',op:.9})});return o}};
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

COMP.Hold={w:276,h:56,init(s){s.p=0;s.st='idle';s.dt=0;s.B=[]},
 down(s){if(s.st==='idle'){s.st='hold';SND.soft()}},up(s){if(s.st==='hold')s.st='idle'},leave(s){if(s.st==='hold')s.st='idle'},
 step(s,dt){if(s.st==='hold'){s.p=Math.min(1,s.p+dt/1.6);if(Math.random()<.3)s.B.push({x:10+Math.random()*256,y:38,r:0,vy:-5-Math.random()*5});if(s.p>=1){s.st='done';s.dt=0;SND.chime()}}else if(s.st==='idle')s.p=Math.max(0,s.p-dt);else{s.dt+=dt;if(s.dt>2.6){s.st='idle';s.p=0}}s.B.forEach(b=>{b.r=Math.min(4,b.r+.12);b.y+=b.vy*dt});s.B=s.B.filter(b=>b.y>6)},
 draw(s){const p=P(s);let o=`<clipPath id="hn${s.id}"><path d="${capsule(0,0,276,56)}"/></clipPath><path d="${capsule(0,0,276,56)}" fill="${p.sel}"/><g clip-path="url(#hn${s.id})"><rect x="0" y="0" width="${276*s.p}" height="56" fill="rgba(255,255,255,.22)"/>${s.B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#fff" fill-opacity=".6"/>`).join('')}</g>`;
  const lab=s.st==='done'?'No. 216 ships Dec 2':(s.st==='hold'?'Keep holding':'Hold to make No. 216');return o+tx(138,33,lab,15,{c:p.selInk,w:400})}};


COMP.HoldRing={w:64,h:64,init(s){s.p=0;s.st='idle';s.dt=0},
 down(s){if(s.st==='idle'){s.st='hold';SND.soft()}},up(s){if(s.st==='hold')s.st='idle'},leave(s){if(s.st==='hold')s.st='idle'},
 step(s,dt){if(s.st==='hold'){s.p=Math.min(1,s.p+dt/1.6);if(s.p>=1){s.st='done';s.dt=0;SND.chime();out(s,'holdlab','No. 216 ships Dec 2')}}else if(s.st==='idle')s.p=Math.max(0,s.p-dt*1.5);else{s.dt+=dt;if(s.dt>2.6){s.st='idle';s.p=0;out(s,'holdlab','Hold to make No. 216')}}},
 draw(s){const r=26,c=2*Math.PI*r,on=s.st==='done';return `<circle cx="32" cy="32" r="28" fill="#fff" fill-opacity="${on?.9:.16}"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="${c*s.p} ${c}" transform="rotate(-90 32 32)"/>`+(on?`<path d="M23 32.5l6 6 12-13" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M29.5 21h5M30 21v3c-2.2.7-3.6 2.4-3.6 4.6V39a2 2 0 0 0 2 2h7.2a2 2 0 0 0 2-2V28.6c0-2.2-1.4-3.9-3.6-4.6v-3" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`)}};
document.querySelectorAll('[data-apply]').forEach(b=>b.addEventListener('click',()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);if(!b.dataset.keep)b.textContent=on?'Undo':(b.dataset.lab||'Make it 4%');b.closest('.ph').dispatchEvent(new CustomEvent('apply',{detail:on}))}));
document.querySelectorAll('[data-snd]').forEach(b=>b.addEventListener('click',()=>{const on=!(AU.on&&AU.want===b.dataset.snd);document.querySelectorAll('[data-snd]').forEach(x=>x.style.background='');if(on){AU.on=true;ac().resume();AU.want=b.dataset.snd;setAmbient(b.dataset.snd);SND.chime();b.style.background='rgba(255,255,255,.32)'}else{AU.on=false;AU.want=null;if(AU.ctx)for(const k in AU.amb)AU.amb[k].out.gain.setTargetAtTime(0,AU.ctx.currentTime,.3)}}));
let n=0;document.querySelectorAll('[data-x]').forEach(el=>mount(el,COMP[el.dataset.x],{id:'w'+(n++),fit:true,dark:el.dataset.dark==='1',photo:el.dataset.photo==='1'}));
}
