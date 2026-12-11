{
/* ============ palette, content ============ */
const NS='http://www.w3.org/2000/svg';
const K={bg:'#f1ece4',ink:'#1d1a16',mute:'#8a8176',cell:'#ddd3c6',cellD:'#cfc4b5',hov:'#fbf8f3',pink:'#eaa3b0',pinkD:'#d98495',night:'#1e1b16',nc:'#3a342b',nc2:'#4a4337',nink:'#efe8dd'};
const TH=document.documentElement.dataset.th;K.inv='#fbf8f3';K.onHov='#1d1a16';if(['dark','photo','color'].includes(TH))K.inv='#1d1a16';
if(TH==='dark')Object.assign(K,{ink:'#ece6da',mute:'#8f897d',cell:'#2b2d25',cellD:'#3b3c32',hov:'#f3efe9'});
if(TH==='photo')Object.assign(K,{ink:'#ffffff',mute:'rgba(255,255,255,.7)',cell:'rgba(255,255,255,.22)',cellD:'rgba(255,255,255,.36)',hov:'#ffffff'});
if(TH==='color')Object.assign(K,{ink:'#f6efe3',mute:'rgba(246,239,227,.7)',cell:'rgba(255,255,255,.2)',cellD:'rgba(255,255,255,.34)',hov:'#f6efe3'});
if(TH==='white')Object.assign(K,{ink:'#121212',mute:'#8d8d8a',cell:'#ececE8',cellD:'#dcdcd7',hov:'#ffffff'});
const LINE={herb:{c:'#8c9f72',n:'Herb',lede:'Leaves and roots that calm and clean.',sound:'rain'},tide:{c:'#7aa0aa',n:'Tide',lede:'Kelp, salt and algae from cold water.',sound:'waves'},clay:{c:'#c39579',n:'Clay',lede:'Earths that draw out and soften.',sound:'wind'},bloom:{c:'#d79eaa',n:'Bloom',lede:'Petals for scent and for rest.',sound:'birds'}};
const LK=Object.keys(LINE);
const ING=[['Soapwort','herb','gentle lather'],['Calendula','herb','soothes'],['Nettle','herb','balances oil'],['Chamomile','herb','calms'],['Sea kelp','tide','hydrates'],['Sea salt','tide','clarifies'],['Spirulina','tide','brightens'],['Kaolin','clay','draws out'],['Rhassoul','clay','softens'],['Charcoal','clay','deep clean'],['Rose','bloom','calms redness'],['Neroli','bloom','lifts'],['Lavender','bloom','rest']].map(([n,l,d],i)=>({n,l,d,i}));

/* ============ images: files in img/, missing ones fall back to colour ============ */
const IMGS={herb:['cos_p6.jpg','sw2_herb1.jpg','cos_p23.jpg','sw2_herb3.jpg','sw2_herb7.jpg','sw2_herb9.jpg','cos_p16.jpg','sw2_herb8.jpg','sw2_herb4.jpg','sw2_herb2.jpg','cos_p17.jpg','sw2_herb5.jpg','sw2_herb6.jpg','cos_p4.jpg'],
tide:['cos_s4.jpg','cos_s16.jpg','cos_s11.jpg','cos_s20.jpg','cos_s7.jpg','cos_s6.jpg','cos_s2.jpg','cos_s10.jpg','cos_s9.jpg','sw2_tide1.jpg','sw2_tide3.jpg','cos_s1.jpg','cos_s18.jpg','cos_s22.jpg','cos_s8.jpg','sw2_tide2.jpg','sw2_tide4.jpg','sw2_tide6.jpg'],
clay:['cos_t19.jpg','sw2_clay2.jpg','sw2_clay4.jpg','sw2_clay5.jpg','sw2_clay1.jpg','cos_t9.jpg','cos_t0.jpg','sw2_clay3.jpg','cos_t18.jpg','cos_t15.jpg'],
bloom:['cos_f22.jpg','cos_f16.jpg','sw2_bloom2.jpg','cos_f23.jpg','cos_f10.jpg','sw2_bloom4.jpg','cos_f5.jpg','sw2_bloom3.jpg','cos_f6.jpg'],
foam:['cos_o22.jpg','sw2_foam1.jpg','sw2_foam2.jpg','sw2_foam3.jpg','sw2_tide5.jpg'],wort:['sw2_herb1.jpg'],dark:['cos_p4.jpg','sw2_herb7.jpg','cos_s4.jpg'],sw3:['sw3_aloe.jpg','sw3_calendula.jpg','sw3_citric.jpg','sw3_greenclay.jpg','sw3_jojoba.jpg','sw3_squalane.jpg','sw3_sunflower.jpg','sw3_vitc.jpg'],pics:['cos_f23.jpg','sw2_herb9.jpg','sw2_bloom4.jpg','cos_s16.jpg']};
const READY={},POOL={};
const defs=document.getElementById('defs');
const pid=f=>'p-'+f.replace(/\W/g,'_');
function addPattern(f){defs.insertAdjacentHTML('beforeend',`<pattern id="${pid(f)}" patternContentUnits="objectBoundingBox" width="1" height="1"><image href="img/${f}" width="1" height="1" preserveAspectRatio="xMidYMid slice"/></pattern>`)}
for(const k in IMGS){POOL[k]=[];IMGS[k].forEach(f=>{const im=new Image();im.onload=()=>{READY[f]=1;addPattern(f);POOL[k].push(f);document.querySelectorAll(`[data-img="${k}"]`).forEach(el=>{if(!el.style.backgroundImage)el.style.backgroundImage=`url(img/${f})`})};im.src='img/'+f})}
const imgOf=(k,i)=>{const p=(IMGS[k]||[]).filter(f=>READY[f]);return p.length?p[i%p.length]:null};
LK.forEach(k=>defs.insertAdjacentHTML('beforeend',`<radialGradient id="g-${k}" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="${LINE[k].c}" stop-opacity=".85"/><stop offset="1" stop-color="${LINE[k].c}"/></radialGradient>`));

/* ============ sound (WebAudio, synthesized) ============ */
const AU={on:false,ctx:null,amb:{}};
const ac=()=>AU.ctx||(AU.ctx=new (window.AudioContext||window.webkitAudioContext)());
function tone(f=520,d=.14,v=.12,type='sine',slide=1.5){if(!AU.on)return;const c=ac(),t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*slide,t+d*.7);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02)}
const SND={pop:(r=10)=>tone(1500/Math.sqrt(r),.09,.1,'sine',1.9),drop:(r=20)=>tone(520/Math.sqrt(r/6),.22,.14,'sine',.55),tick:()=>tone(1800,.03,.03,'triangle',1),chime:()=>{tone(880,1.4,.08,'sine',1);setTimeout(()=>tone(1320,1.2,.05,'sine',1),90)},soft:()=>tone(420,.18,.06,'sine',1.2)};
let NOISE=null;function noise(){const c=ac();if(NOISE)return NOISE;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NOISE=b}
function ambient(kind){const c=ac();const src=c.createBufferSource();src.buffer=noise();src.loop=true;const f=c.createBiquadFilter(),g=c.createGain(),out=c.createGain();g.gain.value=0;out.gain.value=0;
 if(kind==='rain'){f.type='highpass';f.frequency.value=3200;g.gain.value=.05}
 if(kind==='waves'){f.type='lowpass';f.frequency.value=700;const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.11;lg.gain.value=.06;l.connect(lg).connect(g.gain);l.start();g.gain.value=.07}
 if(kind==='wind'){f.type='bandpass';f.Q.value=.8;f.frequency.value=500;const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.07;lg.gain.value=300;l.connect(lg).connect(f.frequency);l.start();g.gain.value=.08}
 if(kind==='birds'){f.type='highpass';f.frequency.value=6000;g.gain.value=.012}
 src.connect(f).connect(g).connect(out).connect(c.destination);src.start();return {out,kind,birds:kind==='birds'}}
function setAmbient(k){if(!AU.on)return;const c=ac();for(const key in AU.amb){AU.amb[key].out.gain.setTargetAtTime(key===k?1:0,c.currentTime,.8)}if(k&&!AU.amb[k]){AU.amb[k]=ambient(LINE[k].sound);AU.amb[k].out.gain.setTargetAtTime(1,c.currentTime,.8)}AU.cur=k}
setInterval(()=>{if(AU.on&&AU.cur==='bloom'&&Math.random()<.5){const f=2400+Math.random()*1600;tone(f,.08,.035,'sine',1.25);setTimeout(()=>tone(f*1.12,.07,.03,'sine',1.2),110)}},700);
const sb=document.getElementById('sound');
if(sb)sb.addEventListener('click',()=>{AU.on=!AU.on;sb.setAttribute('aria-pressed',AU.on);sb.querySelector('span').textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime();setAmbient(AU.want||null)}else if(AU.ctx){for(const k in AU.amb)AU.amb[k].out.gain.setTargetAtTime(0,AU.ctx.currentTime,.2)}});

/* ============ engine ============ */
const W=[];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target.__w)e.target.__w.vis=e.isIntersecting}),{rootMargin:'160px'});
function mount(el,C,opt={}){const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${C.w} ${C.h}`);svg.classList.add('cv');if(opt.fit)svg.setAttribute('preserveAspectRatio','xMidYMid meet');el.appendChild(svg);
 const s={w:C.w,h:C.h,t:0,px:-999,py:-999,down:false,dark:!!opt.dark,el,...opt};C.init(s);const w={C,s,svg,vis:false};W.push(w);svg.__w=w;
 const pt=e=>{const m=svg.getScreenCTM();if(!m)return[-999,-999];const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return[p.x,p.y]};
 svg.addEventListener('pointermove',e=>{[s.px,s.py]=pt(e);C.move&&C.move(s)});
 svg.addEventListener('pointerleave',()=>{if(s.down)return;s.px=s.py=-999;C.leave&&C.leave(s)});
 svg.addEventListener('pointerdown',e=>{[s.px,s.py]=pt(e);s.down=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}C.down&&C.down(s)});
 svg.addEventListener('pointerup',e=>{[s.px,s.py]=pt(e);s.down=false;C.up&&C.up(s);if(e.pointerType!=='mouse'){s.px=s.py=-999;C.leave&&C.leave(s)}});
 svg.addEventListener('pointercancel',()=>{s.down=false;s.px=s.py=-999});
 io.observe(svg);return w}
let last=performance.now();
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;for(const w of W){if(!w.vis)continue;w.s.t+=dt;w.C.step(w.s,dt);w.svg.innerHTML=w.C.draw(w.s)}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
setInterval(()=>{const H=innerHeight;for(const w of W){if(w.always)continue;const r=w.svg.getBoundingClientRect();w.vis=r.bottom>-160&&r.top<H+160&&r.width>0}},200);

/* helpers */
const calm=(o,key,target,k=.06,d=.6)=>sp(o,key,target,Math.min(k,.07),Math.min(d,.62));
const hit=(B,x,y,pad=0)=>{let best=-1,bd=1e9;B.forEach((b,i)=>{const d=Math.hypot(x-b.x,y-b.y);if(d<b.r+pad&&d<bd){bd=d;best=i}});return best};
function cellFill(b){let s='';const d=b._d;if(b.img&&READY[b.img]){s+=`<path d="${d}" fill="url(#${pid(b.img)})"${b.op!=null?` fill-opacity="${b.op}"`:''}/>`}else s+=`<path d="${d}" fill="${b.fill||'rgba(255,255,255,.18)'}"${b.op!=null?` fill-opacity="${b.op}"`:''}/>`;if(b.veil)s+=`<path d="${d}" fill="${b.veilC||'#fff'}" fill-opacity="${b.veil}"/>`;return s}
const NOW=()=>performance.now()/1000;
function hullPts(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))}
function smoothP(p){if(p.length<3)return '';const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let d='M'+m(p[p.length-1],p[0]).map(v=>v.toFixed(1)).join(',');for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];d+=`Q${p[i][0].toFixed(1)},${p[i][1].toFixed(1)} ${m(p[i],q).map(v=>v.toFixed(1)).join(',')}`}return d}
function bag(B,pad=7,fill,op=1){const pts=[];B.forEach(b=>{if(b.r<1)return;for(let k=0;k<28;k++){const t=k/28*TAU;pts.push([b.x+(b.r+pad)*Math.cos(t),b.y+(b.r+pad)*Math.sin(t)])}});if(pts.length<3)return '';return `<path d="${smoothP(hullPts(pts))}" fill="${fill||K.cell}" fill-opacity="${op}"/>`}
function foam(B,gap=2.4){const P=cellsOf(B.map(b=>({x:b.x,y:b.y,r:Math.max(.3,b.r),seg:64})),gap);let s='';B.forEach((b,i)=>{if(b.r<.5)return;b._d=pth(P[i]);s+=cellFill(b)});return s}
function clampRect(B,x0,x1,y0,y1,k=.92){B.forEach(b=>{const m=b.r*k,cx=clamp(b.x,x0+m,x1-m),cy=clamp(b.y,y0+m,y1-m);b.x+=(cx-b.x)*.25;b.y+=(cy-b.y)*.25})}
function relax(B,o){const n=B.length,ov=o.ov||.9,g=(o.grav||0);
 for(const b of B){if(b.vx==null){b.vx=0;b.vy=0;b.dr=(Math.random()<.5?1:-1)}const tx=b.ax??o.cx,ty=b.ay??o.cy;if(g>0&&tx!=null){b.vx+=(tx-b.x)*Math.min(.02,g*.6);b.vy+=(ty-b.y)*Math.min(.02,g*.6)}}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=B[i],q=B[j];let dx=q.x-p.x,dy=q.y-p.y;const want=(p.r+q.r)*ov;if(Math.abs(dx)>want||Math.abs(dy)>want)continue;let d=Math.hypot(dx,dy);if(d>=want)continue;if(d<.01){dx=Math.random()-.5;dy=Math.random()-.5;d=Math.hypot(dx,dy)}
  let nx=dx/d,ny=dy/d;nx+=.35*q.dr*Math.abs(ny)*.3;const f=(want-d)*.16,ma=p.r*p.r,mb=q.r*q.r,wa=mb/(ma+mb+.01),wb=ma/(ma+mb+.01);if(!p.pin){p.vx-=nx*f*wa;p.vy-=ny*f*wa}if(!q.pin){q.vx+=nx*f*wb;q.vy+=ny*f*wb}}
 if(o.R!=null)for(const b of B){const dx=b.x-o.cx,dy=b.y-o.cy,d=Math.hypot(dx,dy),lim=Math.max(0,o.R-b.r*(o.cin??.9));if(d>lim&&d>0){b.vx-=dx/d*(d-lim)*.2;b.vy-=dy/d*(d-lim)*.2}}
 for(const b of B){if(b.pin){b.vx=b.vy=0;continue}b.vx*=.6;b.vy*=.6;b.x+=b.vx;b.y+=b.vy}}
const pack=(B,o)=>relax(B,{grav:0,ov:o.ov??.92});
const capsule=(x,y,w,h)=>{const r=Math.min(h,w)/2;return `M${x+r},${y}H${x+w-r}A${r},${r} 0 0 1 ${x+w-r},${y+h}H${x+r}A${r},${r} 0 0 1 ${x+r},${y}Z`};
const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return `M${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h-r}Q${x+w},${y+h} ${x+w-r},${y+h}H${x+r}Q${x},${y+h} ${x},${y+h-r}V${y+r}Q${x},${y} ${x+r},${y}Z`};
const tx=(x,y,s,fs,o={})=>T(x,y,s,fs,{c:o.c||K.ink,a:o.a,w:o.w,op:o.op});
const MC=document.createElement('canvas').getContext('2d');
const tw=(s,fs,w=400)=>{MC.font=`${w} ${fs}px "Inter Tight",Helvetica,Arial`;return MC.measureText(s).width};
const col=s=>{const c=s.dark?{ink:K.nink,cell:'rgba(255,255,255,.14)',cell2:'rgba(255,255,255,.24)',mute:'rgba(239,232,221,.6)',hov:'rgba(255,255,255,.16)'}:{ink:K.ink,cell:K.cell,cell2:K.cellD,mute:K.mute,hov:K.hov};if(s.glass&&!s.dark){c.cell='rgba(255,255,255,.55)';c.cell2='rgba(255,255,255,.8)';c.hov='rgba(255,255,255,.4)'}if(s.bare)c.mute='transparent';return c};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/* ============ components ============ */
const COMP={};

/* Loader: a bottle being mixed */
COMP.Brew={w:320,h:240,init(s){s.B=[];s.p=0;s.acc=0},
 step(s,dt){s.p+=dt*.07;s.acc+=dt;if(s.p<1&&s.acc>.09){s.acc=0;const l=LK[(Math.random()*4)|0];s.B.push({x:rnd(126,194),y:206,r:0,tr:rnd(5,12),l})}
  s.B.forEach(b=>{b.r+=(b.tr-b.r)*.12;b.y-=(14+24/b.tr)*dt});pack(s.B,{ov:.94});clampRect(s.B,116,204,52,212);
  if(s.p>1.25){s.B.forEach(b=>b.tr=0)}if(s.p>1.45){s.B=[];s.p=0}},
 draw(s){const c=col(s);const pct=Math.min(100,Math.round(s.p*100));return `<path d="${rr(108,44,104,176,26)}" fill="${c.hov}"/><path d="M140,41V27Q140,19 148,19H172Q180,19 180,27V41Z" fill="${c.cell}"/>`+foam(s.B,1.6)+tx(160,234,s.p<1?`Mixing your bottle · ${pct}%`:'Ready',13,{c:c.mute})}};

/* Badges and tooltip */
COMP.Tip={w:320,h:240,init(s){s.B=[ING[1],ING[4],ING[10]].map((g,i)=>({x:72+i*88,y:132,r:40,tr:40,l:g.l,img:null,g,badge:[3,5,2][i]}));s.hv=-1;s.tip=0},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(b.l,i+2);b.tr=s.hv<0?40:(i===s.hv?52:34);b.r=calm(b,'r',b.tr)});s.B.forEach((b,i)=>b.x=calm(b,'x',s.hv<0?72+i*88:[[86,182,262],[52,160,268],[58,138,234]][s.hv][i]));s.tip=calm(s,'tip',s.hv<0?0:1,.06,.84)},
 move(s){const h=hit(s.B,s.px,s.py);if(h!==s.hv&&h>=0)SND.soft();s.hv=h},leave(s){s.hv=-1},
 draw(s){const c=col(s);let o=bag(s.B,8,c.cell,.6)+foam(s.B,2.4);s.B.forEach((b,i)=>{const bx=b.x+b.r*.72,by=b.y-b.r*.72,br=9+(i===s.hv?2:0);o+=`<circle cx="${bx}" cy="${by}" r="${br}" fill="${K.ink}"/>`+tx(bx,by+3.8,b.badge+'%',9.5,{c:K.inv,w:500})});
  if(s.hv>=0&&s.tip>.02){const b=s.B[s.hv],str=`${b.g.n} · ${b.g.d}`,w=tw(str,13)+28,x=clamp(b.x-w/2,8,312-w),y=b.y-b.r-46;o+=`<g transform="translate(${b.x},${y+17}) scale(${s.tip}) translate(${-b.x},${-y-17})"><path d="${capsule(x,y,w,34)}" fill="${K.ink}"/>${tx(x+w/2,y+21.5,str,13,{c:K.inv})}</g>`}
  return o+tx(160,226,s.hv<0?'Hover an ingredient':s.B[s.hv].g.n,13,{c:c.mute})}};

/* Selector: skin type, the chosen dot inflates */
COMP.Skin={w:320,h:240,init(s){s.o=['Dry','Normal','Oily','Sensitive'];s.sel=1;s.hv=-1;s.R=s.o.map((_,i)=>({r:i===1?42:9,x:0}))},
 tr(s,i){return i===s.sel?42:(i===s.hv?14:9)},
 step(s){let tot=0;const rs=s.o.map((_,i)=>this.tr(s,i));const gap=22;tot=rs.reduce((a,r)=>a+2*r,0)+gap*3;let x=160-tot/2;s.o.forEach((_,i)=>{const R=s.R[i];R.r=calm(R,'r',rs[i]);R.x=calm(R,'x',x+rs[i]);x+=2*rs[i]+gap})},
 move(s){let h=-1;s.R.forEach((R,i)=>{if(Math.abs(s.px-R.x)<Math.max(R.r,16)&&Math.abs(s.py-118)<46)h=i});s.hv=h},leave(s){s.hv=-1},
 down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.pop(8)}},
 draw(s){const c=col(s);let o=tx(24,34,'Skin type',13,{c:c.mute,a:'start'});s.R.forEach((R,i)=>{const on=i===s.sel;o+=`<circle cx="${R.x}" cy="118" r="${R.r}" fill="${on?K.pink:(i===s.hv?c.hov:c.cell)}"/>`;if(R.r>30)o+=tx(R.x,123,s.o[i],14,{c:K.onHov,op:Math.min(1,(R.r-30)/10)});else o+=tx(R.x,118+R.r+20,s.o[i],12,{c:c.mute})});return o}};

/* Slider: dose of one ingredient, the bottle makes room */
COMP.Dose={w:320,h:240,init(s){s.v=3;s.B=[ING[1],ING[4],ING[7],ING[11],ING[5]].map((g,i)=>({x:160+Math.cos(i*1.3)*30,y:84+Math.sin(i*1.3)*20,r:20,tr:20,l:g.l,g}));s.hr=14},
 step(s){const a=s.B;a[0].tr=12+s.v*4.2;const rest=Math.sqrt(Math.max(200,4*28*28-a[0].tr*a[0].tr)/4);for(let i=1;i<a.length;i++)a[i].tr=rest*[1,.85,.75,.62][i-1];a.forEach((b,i)=>{b.img=imgOf(b.l,i);b.r=calm(b,'r',b.tr)});relax(a,{grav:.02,cx:160,cy:86,ov:.95,R:74,it:2});s.hr=calm(s,'hr',(s.down?17:13)+s.v*.8)},
 set(s){const v=clamp((s.px-40)/240*9+1,1,10);if(Math.floor(v)!==Math.floor(s.v))SND.tick();s.v=v},
 down(s){if(s.py>150)this.set(s);s.drag=s.py>150},move(s){if(s.down&&s.drag)this.set(s)},up(s){if(s.drag){s.v=Math.round(s.v*2)/2;SND.drop(s.v*3)}s.drag=false},
 draw(s){const c=col(s);let o=`<circle cx="160" cy="86" r="78" fill="${c.hov}"/>`+foam(s.B,2.2);const hx=40+(s.v-1)/9*240;for(let i=0;i<=18;i++){const x=40+i*240/18,on=x<=hx;o+=`<circle cx="${x}" cy="194" r="${on?3.4:2.4}" fill="${on?K.ink:c.cell2}"/>`}
  o+=`<circle cx="${hx}" cy="194" r="${s.hr}" fill="${K.pink}"/>`+tx(hx,198.5,(Math.round(s.v*2)/2)+'%',11.5,{w:500,c:K.onHov})+tx(24,226,'Calendula',13,{c:c.mute,a:'start'})+tx(296,226,'drag',13,{c:c.mute,a:'end'});return o}};

/* List: tonight's steps */
COMP.Steps={w:320,h:240,init(s){s.L=[['Cleanse','Soapwort foam · 1 min'],['Tone','Rose water'],['Mask','Rhassoul · 10 min'],['Moisturise','Kelp cream']].map(([n,d])=>({n,d,h:34}));s.cur=2;s.done=[true,true,false,false];s.hv=-1;s.rt=0},
 step(s,dt){const H=[];s.L.forEach((r,i)=>H.push(i===s.cur?64:(i===s.hv?40:34)));const tot=H.reduce((a,b)=>a+b,0)+18,k=196/tot;s.L.forEach((r,i)=>{r.h=calm(r,'h',H[i]*Math.min(1,k))});if(s.cur>=s.L.length){s.rt+=dt;if(s.rt>2){s.cur=0;s.done=s.done.map(()=>false);s.rt=0}}},
 rows(s){let y=22;return s.L.map(r=>{const o={y,h:r.h};y+=r.h+6;return o})},
 move(s){const R=this.rows(s);s.hv=R.findIndex(r=>s.py>=r.y&&s.py<=r.y+r.h&&s.px>24&&s.px<296)},leave(s){s.hv=-1},
 down(s){if(s.hv===s.cur){s.done[s.cur]=true;s.cur++;SND.pop(9)}},
 draw(s){const c=col(s);const R=this.rows(s);let o='';s.L.forEach((r,i)=>{const {y,h}=R[i],cur=i===s.cur,dn=s.done[i];o+=`<path d="${rr(24,y,272,h,h/2)}" fill="${cur?K.ink:(i===s.hv?c.hov:c.cell)}" fill-opacity="${dn&&!cur?.55:1}"/>`;
  o+=`<circle cx="${24+h/2}" cy="${y+h/2}" r="${cur?8:5}" fill="${cur?K.pink:(dn?K.ink:c.cell2)}"/>`;
  o+=tx(24+h/2+(cur?20:14),y+(cur?h/2-3:h/2+4.5),r.n,cur?16:13,{a:'start',c:cur?K.inv:c.ink,op:dn&&!cur?.5:1});
  if(cur&&h>50)o+=tx(24+h/2+20,y+h/2+15,r.d,12,{a:'start',c:'#b8ae9f'})+tx(284,y+h/2+4.5,'tap when done',11.5,{a:'end',c:'#b8ae9f'})});return o}};

/* Menu: the product opens into its actions */
COMP.Menu={w:320,h:240,init(s){s.open=0;s.on=false;s.hv=-1;s.sat=['Reorder','Adjust','Share'].map((n,i)=>({n,a:-150+i*60,s:0}));s.msg='';s.mt=0},
 step(s,dt){s.open=calm(s,'open',s.on?1:0,.05,.84);s.sat.forEach((t,i)=>{t.s=calm(t,'s',s.on?(i===s.hv?1.06:1):0,.05-.008*i,.84)});if(s.mt>0)s.mt-=dt},
 pos(s,t){const a=t.a*Math.PI/180,d=(s.bare?92:78)*s.open+10;return[160+Math.cos(a)*d,140+Math.sin(a)*d]},
 move(s){s.hv=-1;if(!s.on)return;s.sat.forEach((t,i)=>{const[x,y]=this.pos(s,t);if(Math.hypot(s.px-x,s.py-y)<28)s.hv=i})},leave(s){s.hv=-1},
 down(s){if(s.on&&s.hv>=0){s.msg=s.sat[s.hv].n==='Reorder'?'Another bottle is on its way':s.sat[s.hv].n==='Adjust'?'Opening your formula':'Link copied';s.mt=1.8;s.on=false;SND.drop(14);return}const d=Math.hypot(s.px-160,s.py-140);if(d<(s.bare?60:44)){s.on=!s.on;SND.pop(12)}else s.on=false},
 draw(s){const c=col(s);const main={x:160,y:140,r:(s.bare?56:42)+4*s.open,l:'tide',img:imgOf('tide',3)};const B=[main];s.sat.forEach(t=>{const[x,y]=this.pos(s,t);B.push({x,y,r:27*t.s,fill:s.sat.indexOf(t)===s.hv?c.hov:K.ink})});let o=(s.open>.05?bag(B.filter(b=>b.r>3),8,c.cell,.55*s.open):'')+foam(B,3);
  s.sat.forEach((t,i)=>{if(t.s>.5){const[x,y]=this.pos(s,t);o+=tx(x,y+4,t.n,11,{c:i===s.hv?K.onHov:K.inv,op:Math.min(1,(t.s-.5)*2)})}});
  o+=tx(160,222,s.mt>0?s.msg:(s.on?'Tide No. 214':'Tap the bottle'),13,{c:s.mt>0?c.ink:c.mute});return o}};

/* Toolbar: compare two bottles, items make room */
COMP.Tools={w:320,h:240,init(s){s.I=['Swap','Overlay','Save','Share'].map(n=>({n,w:60}));s.hv=-1;s.ov=false;s.sw=false;s.A={x:110,y:82};s.Bb={x:210,y:82};s.msg='';s.mt=0},
 step(s,dt){const ws=s.I.map((_,i)=>s.hv<0?60:(i===s.hv?84:52));s.I.forEach((it,i)=>it.w=calm(it,'w',ws[i]));const ax=s.ov?(s.sw?170:150):(s.sw?210:110),bx=s.ov?(s.sw?150:170):(s.sw?110:210);s.A.x=calm(s.A,'x',ax);s.Bb.x=calm(s.Bb,'x',bx);if(s.mt>0)s.mt-=dt},
 items(s){const tot=s.I.reduce((a,b)=>a+b.w,0)+3*4;let x=160-tot/2;return s.I.map(it=>{const o={x,w:it.w};x+=it.w+4;return o})},
 move(s){const X=this.items(s);s.hv=s.py>164&&s.py<214?X.findIndex(o=>s.px>=o.x&&s.px<=o.x+o.w):-1},leave(s){s.hv=-1},
 down(s){if(s.hv<0)return;const n=s.I[s.hv].n;if(n==='Swap')s.sw=!s.sw;if(n==='Overlay')s.ov=!s.ov;if(n==='Save'){s.msg='Saved to your bottles';s.mt=1.6}if(n==='Share'){s.msg='Link copied';s.mt=1.6}SND.pop(10)},
 draw(s){const c=col(s);const B=[{x:s.A.x,y:s.A.y,r:44,l:'herb',img:imgOf('herb',1)},{x:s.Bb.x,y:s.Bb.y,r:44,l:'tide',img:imgOf('tide',0)}];let o=foam(B,s.ov?3:2);
  const X=this.items(s);o+=`<path d="${capsule(X[0].x-6,166,X[3].x+X[3].w-X[0].x+12,48)}" fill="${c.hov}"/>`;X.forEach((p,i)=>{const on=(i===1&&s.ov)||(i===0&&s.sw);o+=`<path d="${capsule(p.x,172,p.w,36)}" fill="${on?K.pink:(i===s.hv?c.cell:c.hov)}"/>`+tx(p.x+p.w/2,194.5,s.I[i].n,12.5,{c:K.onHov})});
  o+=tx(160,234,s.mt>0?s.msg:'A · Herb  /  B · Tide',12,{c:c.mute});return o}};

/* Button: hold to make the bottle */
COMP.Hold={w:320,h:240,init(s){s.p=0;s.state='idle';s.B=[];s.burst=[];s.sw=1;s.dt=0},
 down(s){if(Math.abs(s.px-160)<110&&Math.abs(s.py-120)<44&&s.state==='idle'){s.state='hold';SND.soft()}},up(s){if(s.state==='hold')s.state='idle'},leave(s){if(s.state==='hold')s.state='idle'},
 step(s,dt){if(s.state==='hold'){s.p=Math.min(1,s.p+dt/1.4);if(Math.random()<.5)s.B.push({x:rnd(70,250),y:rnd(110,140),r:0,tr:rnd(3,7),vy:rnd(-14,-6)});if(s.p>=1){s.state='done';s.dt=0;SND.chime();for(let i=0;i<16;i++){const a=rnd(0,TAU);s.burst.push({x:160+Math.cos(a)*90,y:120+Math.sin(a)*24,vx:Math.cos(a)*rnd(40,110),vy:Math.sin(a)*rnd(40,110)-30,r:rnd(3,8),l:LK[i%4]})}}}
  else if(s.state==='idle')s.p=Math.max(0,s.p-dt*1.6);else{s.dt+=dt;if(s.dt>2.2){s.state='idle';s.p=0}}
  s.B.forEach(b=>{b.r+=(b.tr-b.r)*.2;b.y+=b.vy*dt});s.B=s.B.filter(b=>b.y>104&&(s.state==='hold'||Math.random()>.08));s.burst.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=40*dt;b.r*=.985});s.burst=s.burst.filter(b=>b.r>.8);s.sw=calm(s,'sw',s.state==='hold'?1.05:(s.state==='done'?.96:1))},
 draw(s){const c=col(s);let o='';const w=220*s.sw,h=64*s.sw,x=160-w/2,y=120-h/2;if(s.p>0)o+=`<path d="${capsule(x-14*s.p,y-14*s.p,w+28*s.p,h+28*s.p)}" fill="${K.pink}" fill-opacity="${.35*s.p}"/>`;
  o+=`<path d="${capsule(x,y,w,h)}" fill="${s.state==='done'?K.pink:K.ink}"/>`;o+=`<clipPath id="hc${s.id||0}"><path d="${capsule(x,y,w,h)}"/></clipPath><g clip-path="url(#hc${s.id||0})"><rect x="${x}" y="${y}" width="${w*s.p}" height="${h}" fill="#3a342b"/>`+s.B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${K.pink}" fill-opacity=".8"/>`).join('')+'</g>';
  o+=tx(160,126,s.state==='done'?'Made · No. 215':(s.state==='hold'?'Keep holding':'Hold to make'),16,{c:s.state==='done'?K.onHov:K.inv});o+=s.burst.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${LINE[b.l].c}"/>`).join('');return o+tx(160,214,'Press and hold',13,{c:c.mute,op:s.state==='idle'?1:0})}};

/* Navigation: four worlds, hover inflates, neighbours give way */
COMP.Lines={w:320,h:240,init(s){s.B=LK.map((k,i)=>({k,l:k,x:58+i*68,y:110,r:28,tr:28}));s.sel=1;s.hv=-1},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(b.k,i);b.tr=i===s.sel?38:28;if(i===s.hv)b.tr*=1.14;b.r=calm(b,'r',b.tr);b.ax=58+i*68;b.ay=110});relax(s.B,{grav:.06,cx:160,cy:110,ov:1,it:3})},
 move(s){const h=hit(s.B,s.px,s.py,6);if(h!==s.hv&&h>=0)SND.soft();s.hv=h},leave(s){s.hv=-1},down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(18);AU.want=s.B[s.sel].k}},
 draw(s){const c=col(s);let o=bag(s.B,7,c.cell,.7)+foam(s.B,3);s.B.forEach((b,i)=>{if(i===s.sel||i===s.hv)o+=tx(b.x,b.y+b.r+22,LINE[b.k].n,13,{c:i===s.sel?c.ink:c.mute})});o+=`<circle cx="${s.B[s.sel].x}" cy="${s.B[s.sel].y-s.B[s.sel].r-12}" r="4" fill="${K.pink}"/>`;return o}};

/* Text input: name the bottle */
COMP.Name={w:320,h:240,init(s){s.v='';s.f=false;s.B=[];s.cp=0},
 down(s){if(s.py>60&&s.py<170){s.f=true;const g=document.getElementById('ghost');g.value=s.v;g.focus({preventScroll:true});NAME=s}},
 step(s,dt){s.cp+=dt;s.B.forEach(b=>{b.y+=b.vy*dt;b.r*=.97});s.B=s.B.filter(b=>b.r>.7);if(s.f&&document.activeElement!==document.getElementById('ghost'))s.f=false},
 type(s,v){const add=v.length>s.v.length;s.v=v.slice(0,18);const x=160+tw(s.v,22,300)/2;for(let i=0;i<(add?3:1);i++)s.B.push({x:x+rnd(-4,4),y:112,r:rnd(3,6),vy:rnd(-40,-20),add});add?SND.pop(12):SND.tick()},
 draw(s){const c=col(s);let o=`<path d="${rr(64,58,192,118,40)}" fill="${c.hov}"/>`;const str=s.v||'Name your bottle',w=tw(str,22,300);o+=tx(160,126,str,22,{c:s.v?K.onHov:'#8a8176',w:300});
  if(s.f){const r=4+1.5*Math.sin(s.cp*4);o+=`<circle cx="${160+(s.v?w/2:w/2)+10}" cy="118" r="${r}" fill="${K.pink}"/>`}o+=s.B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${b.add?K.pink:c.cell2}"/>`).join('');
  return o+tx(160,152,s.v?`${s.v.length}/18`:'',11,{c:c.mute})+tx(160,214,s.f?'Typing':'Tap the label',13,{c:c.mute})}};
let NAME=null;const ghost=document.getElementById('ghost');if(ghost)ghost.addEventListener('input',()=>{if(NAME)COMP.Name.type(NAME,ghost.value)});if(ghost)ghost.addEventListener('keydown',e=>{if(e.key==='Enter')ghost.blur()});

/* Timer: the mask bubble goes down */
COMP.Timer={w:320,h:240,init(s){s.total=600;s.left=600;s.run=false;s.B=[];s.r=84},
 down(s){if(Math.hypot(s.px-160,s.py-112)<90){if(s.left<=0){s.left=s.total;s.run=false}else s.run=!s.run;SND.soft()}},
 step(s,dt){if(s.run&&s.left>0){s.left-=dt*30;if(Math.random()<.25){const a=rnd(-2.6,-.5);s.B.push({x:160+Math.cos(a)*s.r,y:112+Math.sin(a)*s.r,r:rnd(2,5),vy:rnd(-30,-14),vx:rnd(-6,6)})}if(s.left<=0){s.left=0;s.run=false;SND.chime()}}
  s.r=calm(s,'r',18+66*Math.sqrt(s.left/s.total));s.B.forEach(b=>{b.y+=b.vy*dt;b.x+=b.vx*dt;b.r*=.985});s.B=s.B.filter(b=>b.r>.8&&b.y>-10)},
 draw(s){const c=col(s);const m=Math.floor(s.left/60),sec=Math.floor(s.left%60);let o=`<circle cx="160" cy="112" r="86" fill="${c.hov}"/><circle cx="160" cy="112" r="${s.r}" fill="url(#g-clay)"/>`;const img=imgOf('clay',0);if(img)o+=`<circle cx="160" cy="112" r="${s.r}" fill="url(#${pid(img)})" fill-opacity=".85"/>`;
  o+=s.B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${LINE.clay.c}"/>`).join('');o+=`<path d="${capsule(118,98,84,30)}" fill="${K.ink}" fill-opacity=".72"/>`+tx(160,118,`${m}:${String(sec).padStart(2,'0')}`,16,{c:K.inv,w:500});
  return o+tx(160,224,s.left<=0?'Rinse off · tap to reset':(s.run?'Rhassoul mask · tap to pause':'Rhassoul mask · tap to start'),13,{c:c.mute})}};

/* Breathe */
COMP.Breathe={w:320,h:240,init(s){s.ph=0},
 step(s,dt){s.ph=(s.ph+dt*.8)%12;const p=s.ph;let k=p<4?ease(p/4):p<6?1:1-ease((p-6)/6);s.k=k;s.lab=p<4?'Breathe in':p<6?'Hold':'Breathe out'},
 draw(s){const c=col(s);const r=36+46*s.k;let o=`<circle cx="160" cy="112" r="${r+18*s.k}" fill="${K.pink}" fill-opacity="${.12+.15*s.k}"/><circle cx="160" cy="112" r="${r}" fill="${s.dark?K.nc2:K.pink}"/>`;
  [0,1,2,3,4].forEach(i=>{const a=i/5*TAU-Math.PI/2,d=r*.55*s.k;o+=`<circle cx="${160+Math.cos(a)*d}" cy="${112+Math.sin(a)*d}" r="${3+4*s.k}" fill="${s.dark?K.nink:K.hov}" fill-opacity=".6"/>`});return o+tx(160,224,s.lab,14,{c:c.mute})}};

/* Counter: nights in a row */
COMP.Streak={w:320,h:240,init(s){s.n=12;s.today=false;s.D=[1,1,1,1,1,1,0].map((d,i)=>({d,r:d?11:5}));s.roll=0;s.hv=false},
 move(s){s.hv=Math.hypot(s.px-160,s.py-196)<60&&s.py>170},leave(s){s.hv=false},
 down(s){if(s.py>168){s.today=!s.today;s.n+=s.today?1:-1;s.roll=1;s.D[6].d=s.today?1:0;s.today?SND.pop(9):SND.tick()}},
 step(s,dt){s.D.forEach(d=>d.r=calm(d,'r',d.d?11:5));s.roll=Math.max(0,s.roll-dt*2.4)},
 draw(s){const c=col(s);const y=74+s.roll*14;let o=tx(160,y,String(s.n),64,{w:300,op:1-s.roll*.6})+tx(160,100,'nights in a row',13,{c:c.mute});
  s.D.forEach((d,i)=>{const x=82+i*26;o+=`<circle cx="${x}" cy="136" r="${d.r}" fill="${d.d?(i===6?K.pink:K.ink):c.cell2}"/>`});
  o+=`<path d="${capsule(92,178,136,40)}" fill="${s.today?c.cell:(s.hv?K.pink:c.hov)}"/>`+tx(160,203,s.today?'Done · undo':'Done tonight',13,{c:s.today?c.ink:K.onHov});return o}};

/* Bottle (phone): tap a bubble to take it out, tap empty space to add */
COMP.Bottle={w:320,h:240,init(s){s.B=[1,4,7,10,5].map((i,k)=>({g:ING[i],l:ING[i].l,x:160+rnd(-30,30),y:120+rnd(-30,30),r:0,tr:[34,26,22,24,18][k]}));s.hv=-1},
 step(s){const f=(s.glass||s.dark)?1.45:1;s.B.forEach((b,i)=>{b.img=imgOf(b.l,b.g.i);b.r=calm(b,'r',b.tr*f*(i===s.hv?1.08:1))});relax(s.B,{grav:.03,cx:160,cy:124,ov:.96,it:2});if(f>1)clampRect(s.B,30,290,24,226);else clampRect(s.B,96,224,40,214);s.B=s.B.filter(b=>!(b.tr===0&&b.r<1))},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 down(s){const h=hit(s.B,s.px,s.py);if(h>=0&&s.B.filter(b=>b.tr>0).length>2){s.B[h].tr=0;SND.pop(s.B[h].r)}else if(h<0&&s.px>40&&s.px<280){const g=ING[(Math.random()*ING.length)|0];s.B.push({g,l:g.l,x:s.px,y:s.py,r:0,tr:rnd(16,28)});SND.drop(20)}},
 draw(s){const c=col(s);let o=(s.glass||s.dark?'':`<path d="${rr(92,34,136,186,40)}" fill="${c.hov}"/>`)+foam(s.B,2.2);const h=s.B[s.hv];o+=tx(160,234,h?`${h.g.n} · tap to remove`:'Tap inside to add',12,{c:c.mute});return o}};

/* motion + terms helpers */
COMP.Push={w:320,h:240,init(s){s.B=Array.from({length:22},(_,i)=>({x:rnd(30,290),y:rnd(30,210),r:rnd(9,20),l:LK[i%4]}));s.big={x:60,y:120,r:44,fill:K.pink}},
 step(s){const t=s.t*.22;s.big.x=160+Math.cos(t)*100;s.big.y=120+Math.sin(t*1.7)*60;const all=[s.big,...s.B];s.B.forEach(b=>{b.ax=b.ax??b.x;b.ay=b.ay??b.y});relax(all,{grav:0,cx:0,cy:0,ov:.98,it:2});s.big.x=160+Math.cos(t)*100;s.big.y=120+Math.sin(t*1.7)*60;s.B.forEach(b=>{b.x+=(b.ax-b.x)*.008;b.y+=(b.ay-b.y)*.008});clampRect(s.B,0,320,0,240,.6)},
 draw(s){const c=col(s);return foam([s.big,...s.B.map(b=>({...b,fill:c.cell,l:null}))],2.2)}};
COMP.Room={w:320,h:240,init(s){s.B=[0,1,2,3,4].map(i=>({x:40+i*60,y:120,r:26,l:LK[i%4]}));s.hv=-1},
 move(s){const h=hit(s.B,s.px,s.py,8);s.hv=h},leave(s){s.hv=-1},
 step(s){const auto=Math.floor(s.t/3)%5;const hv=s.hv>=0?s.hv:auto;const rs=s.B.map((_,i)=>i===hv?52:22);const tot=rs.reduce((a,r)=>a+2*r,0);const k=280/tot;let x=20;s.B.forEach((b,i)=>{const r=rs[i]*k;b.r=calm(b,'r',r);b.x=calm(b,'x',x+r);x+=2*r})},
 draw(s){const c=col(s);return bag(s.B,8,s.dark?'#2a261f':c.cell,.8)+foam(s.B.map((b,i)=>({...b,fill:i%2?c.cell2:c.cell,l:s.dark?null:b.l,img:s.dark?null:imgOf(b.l,i)})),2.4)}};
COMP.Settle={w:320,h:240,init(s){s.B=[]},
 step(s,dt){if(s.B.length<26&&Math.random()<.3){const r=rnd(5,22);s.B.push({x:rnd(110,210),y:rnd(90,150),r:0,tr:r,l:LK[(Math.random()*4)|0]})}s.B.forEach(b=>{b.r+=(b.tr-b.r)*.08;b.y+=(b.tr>13?1:-1)*(Math.abs(b.tr-13)*1)*dt})
  ;pack(s.B,{ov:.95});clampRect(s.B,96,224,24,222);if(s.t%9<dt){s.B.forEach(b=>b.tr=0)}s.B=s.B.filter(b=>!(b.tr===0&&b.r<1))},
 draw(s){const c=col(s);return `<path d="${rr(90,18,140,210,36)}" fill="${s.dark?'#25211b':c.hov}"/>`+foam(s.B.map(b=>({...b,fill:b.tr>13?(s.dark?'#5b5245':c.cell2):(s.dark?K.pink:K.pink)})),1.8)}};
COMP.Breath5={w:320,h:240,init(s){},step(){},
 draw(s){const c=col(s);const B=[0,1,2,3,4,5,6].map(i=>{const a=i/6*TAU,k=.5+.5*Math.sin(s.t*.45-i*.7);return i===6?{x:160,y:120,r:28+14*(.5+.5*Math.sin(s.t*.45)),fill:K.pink}:{x:160+Math.cos(a)*62,y:120+Math.sin(a)*62,r:22+12*k,fill:i%2?c.cell2:c.cell}});return foam(B,2.4)}};
COMP.Pop={w:320,h:240,init(s){s.B=[];for(let i=0;i<14;i++)s.B.push({x:rnd(60,260),y:rnd(50,190),r:0,tr:rnd(12,26),l:LK[i%4]})},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(b.l,i);b.r=calm(b,'r',b.tr)});relax(s.B,{grav:.012,cx:160,cy:120,ov:.96,it:2});clampRect(s.B,0,320,0,240);s.B=s.B.filter(b=>!(b.tr===0&&b.r<1));if(s.B.length<6)for(let i=0;i<8;i++)s.B.push({x:rnd(60,260),y:rnd(50,190),r:0,tr:rnd(12,26),l:LK[i%4]})},
 down(s){const h=hit(s.B,s.px,s.py);if(h>=0){SND.pop(s.B[h].r);s.B[h].tr=0}},
 draw(s){return foam(s.B,2.2)}};
COMP.One={w:320,h:240,init(s){s.r=56;s.hv=false},move(s){s.hv=Math.hypot(s.px-160,s.py-118)<s.r},leave(s){s.hv=false},down(s){if(s.hv)SND.pop(20)},
 step(s){s.r=calm(s,'r',s.down&&s.hv?50:(s.hv?66:56))},draw(s){const c=col(s);return `<circle cx="160" cy="118" r="${s.r}" fill="${s.hv?c.hov:K.pink}"/>`}};

/* ============ hero field ============ */
COMP.Hero={w:1200,h:560,init(s){s.B=[];const n=30;for(let i=0;i<n;i++){const g=ING[i%ING.length];s.B.push({g,l:g.l,x:rnd(60,1140),y:rnd(60,500),r:0,tr:i<6?rnd(70,96):rnd(26,62),ph:rnd(0,TAU)})}s.cur={x:-300,y:-300,r:0,fill:K.pink}},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(b.l,i);b.r=calm(b,'r',b.tr,.05,.86);b.x+=Math.sin(s.t*.12+b.ph)*.09;b.y+=Math.cos(s.t*.1+b.ph)*.07});const on=s.px>-900;s.cur.x=calm(s.cur,'x',on?s.px:s.cur.x,.06,.82);s.cur.y=calm(s.cur,'y',on?s.py:s.cur.y,.06,.82);s.cur.r=calm(s.cur,'r',on?46:0);relax([s.cur,...s.B],{grav:.0025,cx:600,cy:280,ov:.97,it:2});clampRect(s.B,-20,1220,-20,580,.4)},
 down(s){const h=hit(s.B,s.px,s.py);if(h>=0){const b=s.B[h];SND.pop(b.r/3);b.tr=0;setTimeout(()=>{b.x=rnd(100,1100);b.y=rnd(80,480);b.tr=rnd(30,70)},600)}},
 draw(s){let o=foam([s.cur,...s.B],3);s.B.forEach(b=>{if(b.r>66)o+=`<path d="${capsule(b.x-tw(b.g.n,14)/2-14,b.y-15,tw(b.g.n,14)+28,30)}" fill="#fbf8f3" fill-opacity=".82"/>`+tx(b.x,b.y+5,b.g.n,14,{c:'#1d1a16'})});return o}};

/* ============ origin mark ============ */
COMP.Mark={w:600,h:420,init(s){s.t0=0},down(s){s.t0=s.t;SND.soft()},step(){},
 draw(s){const t=s.t-s.t0,cx=300,cy=196;let o='';const p1=clamp(t/1.4,0,1),p2=clamp((t-1.4)/.6,0,1),p3=ease(clamp((t-2.2)/1.2,0,1));const R=96;
  if(p2<1){const len=2*Math.PI*R;o+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${K.pink}" fill-opacity="${p2}" stroke="${K.ink}" stroke-width="1.6" stroke-dasharray="${len*p1} ${len}" transform="rotate(-90 ${cx} ${cy})" stroke-opacity="${1-p2}"/>`}
  else{const cols=['herb','tide','clay','bloom',null];const B=cols.map((l,i)=>{const a=i/5*TAU-Math.PI/2;return{x:cx+Math.cos(a)*62*p3,y:cy+Math.sin(a)*62*p3,r:R-(R-58)*p3,fill:l?LINE[l].c:K.pink}});o+=foam(B,3*p3+.1)}
  o+=tx(cx,384,t>3.4?'Soapwort':' ',22,{w:300,op:clamp((t-3.4)/.6,0,1)})+tx(cx,408,t>3.4?'tap to draw again':'',12,{c:K.mute,op:clamp((t-3.6)/.6,0,1)});return o}};

/* ============ worlds ============ */
COMP.World={w:600,h:480,init(s){s.B=[];for(let i=0;i<8;i++)s.B.push({l:s.k,x:rnd(150,450),y:rnd(120,360),r:0,tr:i===0?130:rnd(40,92)});s.hv=-1},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(s.k,i);b.r=calm(b,'r',b.tr*(i===s.hv?1.08:1),.03,.84)});relax(s.B,{grav:.012,cx:300,cy:240,ov:.97,it:2});clampRect(s.B,0,600,0,480,.5)},
 move(s){const h=hit(s.B,s.px,s.py);if(h!==s.hv&&h>=0)SND.soft();s.hv=h},leave(s){s.hv=-1},
 draw(s){return bag(s.B,10,LINE[s.k].c,.22)+foam(s.B,3)}};

/* ============ generated bottle ============ */
COMP.Gen={w:240,h:300,init(s){this.mix(s)},
 mix(s){const n=4+((Math.random()*4)|0);s.B=[];s.no=200+((Math.random()*99)|0);const ls=new Set();for(let i=0;i<n;i++){const g=ING[(Math.random()*ING.length)|0];ls.add(LINE[g.l].n);s.B.push({g,l:g.l,x:120+rnd(-30,30),y:170+rnd(-40,40),r:0,tr:rnd(16,40)})}s.name=[...ls].slice(0,2).join(' & ');s.lab=s.B.slice().sort((a,b)=>b.tr-a.tr).slice(0,2).map(b=>b.g.n).join(', ');if(s.cb)s.cb(s)},
 step(s){s.B.forEach((b,i)=>{b.img=imgOf(b.l,b.g.i+i);b.r=calm(b,'r',b.tr,.035,.84)});relax(s.B,{grav:.012,cx:120,cy:188,ov:.97,it:2});clampRect(s.B,52,188,74,272)},
 draw(s){const c=col(s);return `<path d="${rr(96,18,48,40,10)}" fill="${c.cell}"/><path d="${rr(46,50,148,232,44)}" fill="${c.hov}"/>`+foam(s.B,2.2)}};

/* ============ build the page ============ */
const HAS=id=>document.getElementById(id);
if(HAS('parts')){
const parts=[['Brew','Loader','Mixing'],['Tip','Badge & tooltip','Ingredients'],['Skin','Selector','Skin type'],['Dose','Slider','Strength'],['Steps','List','Tonight'],['Menu','Menu','Product'],['Tools','Toolbar','Compare'],['Hold','Button','Make'],['Lines','Navigation','Worlds'],['Name','Text input','Label'],['Timer','Countdown','Mask'],['Breathe','Breathe','Ritual'],['Streak','Counter','Nights']];
const PG=document.getElementById('parts');parts.forEach(([c,n,sub])=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<div class="lab">${n} <em>· ${sub}</em></div>`;PG.appendChild(d);mount(d,COMP[c])});
const terms=[['One','Bubble','Every piece is one bubble.'],['Room','Make room','When one grows, the rest give way.'],['Settle','Settle','Small ones rise, big ones sink.'],['Breathe','Breathe','Waiting is a slow inhale.'],['Menu','Bloom','Choices open from what you touch.'],['Pop','Pop','Done things leave. Tap one.']];
const TG=document.getElementById('terms');terms.forEach(([c,n,d])=>{const el=document.createElement('div');el.className='card';el.innerHTML=`<div class="lab">${n}<small>${d}</small></div>`;TG.appendChild(el);mount(el,COMP[c])});
const mot=[['Push','Push','Crowded bubbles share a flat wall and never overlap, like soap film.'],['Room','Make room','Total space is fixed. One grows, its neighbours shrink.'],['Settle','Settle','Buoyancy sorts by size. Small rises, large sinks.'],['Breath5','Breathe','Foam swells and drains slowly. Waiting looks like breathing.']];
const MG=document.getElementById('mgrid');mot.forEach(([c,n,d])=>{const el=document.createElement('div');el.className='mtile';el.innerHTML=`<div class="lab">${n}<small>${d}</small></div>`;MG.appendChild(el);mount(el,COMP[c],{dark:true})});
mount(document.getElementById('heroField'),COMP.Hero);
mount(document.getElementById('originMark'),COMP.Mark);
const WD=document.getElementById('worlds');LK.forEach(k=>{const L=LINE[k];const sec=document.createElement('div');sec.className='world';sec.dataset.k=k;const chips=ING.filter(g=>g.l===k).map(g=>`<span>${g.n}</span>`).join('');sec.innerHTML=`<div class="wfoam" style="background:color-mix(in srgb,${L.c} 18%,#f1ece4)"></div><div><h2>${L.n}</h2><p class="lede mute">${L.lede}</p><div class="chips">${chips}</div></div>`;WD.appendChild(sec);mount(sec.querySelector('.wfoam'),COMP.World,{k})});
const wio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){AU.want=e.target.dataset.k;setAmbient(AU.want)}else if(AU.want===e.target.dataset.k){AU.want=null;setAmbient(null)}}),{threshold:.5});document.querySelectorAll('.world').forEach(w=>wio.observe(w));
const BG=document.getElementById('bottles');const gens=[];for(let i=0;i<8;i++){const d=document.createElement('div');d.className='card';d.innerHTML='<div class="lab"></div>';BG.appendChild(d);const w=mount(d,COMP.Gen,{cb:s=>{d.querySelector('.lab').innerHTML=`No. ${s.no} · ${s.name}<small>${s.lab}</small>`}});w.s.cb(w.s);gens.push(w)}
document.getElementById('mixAll').addEventListener('click',()=>{gens.forEach((w,i)=>setTimeout(()=>{w.s.B.forEach(b=>b.tr=0);setTimeout(()=>COMP.Gen.mix(w.s),260)},i*70));SND.drop(16)});
}
window.SW={relax,bag,AU,ac,setAmbient,COMP,mount,K,LINE,LK,ING,imgOf,foam,capsule,rr,tx,tw,col,calm,hit,SND,clampRect,pid,READY,ease,IMGS,ready:f=>!!READY[f]};
let hid=0;document.querySelectorAll('[data-c]').forEach(el=>{mount(el,COMP[el.dataset.c],{id:'p'+(hid++),fit:true,dark:el.dataset.dark==='1',bare:el.dataset.bare==='1',glass:el.dataset.glass==='1'})});
document.querySelectorAll('.card').forEach((el,i)=>{const w=el.querySelector('svg')?.__w;if(w)w.s.id=w.s.id||'c'+i});

/* chapter rail */
if(HAS('rail')){
const CH=[['s-hero','Soapwort'],['s-origin','Origin'],['s-terms','Words'],['s-parts','Pieces'],['s-motion','Motion'],['s-worlds','Worlds'],['s-bottles','Bottles'],['s-use','In use'],['s-over','Overview']];
COMP.Rail={w:170,h:CH.length*44+20,init(s){s.I=CH.map(()=>({w:14,h:14}));s.hv=-1;s.act=0},
 step(s){s.I.forEach((it,i)=>{const on=i===s.hv,a=i===s.act;it.w=calm(it,'w',on?tw(CH[i][1],13)+34:(a?20:12));it.h=calm(it,'h',on?32:(a?20:12))})},
 move(s){const i=Math.round((s.py-10-22)/44);s.hv=(i>=0&&i<CH.length&&s.px<160)?i:-1},leave(s){s.hv=-1},
 down(s){if(s.hv>=0){document.getElementById(CH[s.hv][0]).scrollIntoView({behavior:'smooth'});SND.soft()}},
 draw(s){let o='';s.I.forEach((it,i)=>{const y=32+i*44;o+=`<path d="${capsule(10,y-it.h/2,it.w,it.h)}" fill="${i===s.hv?K.hov:(i===s.act?K.pink:'rgba(29,26,22,.14)')}"/>`;if(it.w>40)o+=tx(10+17,y+4.5,CH[i][1],13,{a:'start',c:K.onHov,op:clamp((it.w-40)/30,0,1)})});return o}};
const rw=mount(document.getElementById('rail'),COMP.Rail);rw.vis=true;rw.always=true;io.unobserve(rw.svg);
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)rw.s.act=CH.findIndex(c=>c[0]===e.target.id)}),{rootMargin:'-45% 0px -50% 0px'});CH.forEach(c=>cio.observe(document.getElementById(c[0])));}

/* overview modal */
const ov=document.getElementById('over');if(ov){document.getElementById('openOver').onclick=()=>{ov.classList.add('on');SND.soft()};document.getElementById('closeOver').onclick=()=>ov.classList.remove('on');ov.addEventListener('click',e=>{if(e.target===ov)ov.classList.remove('on')});addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('on')});}

if(TH==='photo'){const P={'s-hero':'cos_p16.jpg','s-origin':'sw2_herb4.jpg','s-terms':'cos_s8.jpg','s-parts':'cos_t0.jpg','s-worlds':'cos_p6.jpg','s-bottles':'sw2_clay2.jpg','s-use':'cos_s4.jpg','s-over':'sw2_foam1.jpg'};for(const id in P){const e=document.getElementById(id);if(e)e.style.backgroundImage=`url(img/${P[id]})`}}
/* ============ intro: four worlds gather into the mark ============ */
if(HAS('intro')){const intro=document.getElementById('intro'),isvg=document.getElementById('introSvg'),cnt=document.getElementById('count');
const IB=[['herb',-200,-200],['tide',1200,-200],['clay',1200,900],['bloom',-200,900],[null,500,1000]].map(([l,x,y],i)=>({l,x,y,r:70,fill:l?LINE[l].c:K.pink,i}));
let it0=performance.now(),idone=false;
function introStep(now){const t=(now-it0)/1000;const p=clamp(t/1.9,0,1);cnt.textContent=String(Math.round(ease(p)*100)).padStart(3,'0');
 IB.forEach((b,i)=>{const a=i/5*TAU-Math.PI/2,tx_=500+Math.cos(a)*62,ty_=350+Math.sin(a)*62,k=ease(clamp(t/1.6-i*.06,0,1));b.cx=b.x+(tx_-b.x)*k;b.cy=b.y+(ty_-b.y)*k;b.rr=96-(96-58)*ease(clamp((t-1.2)/.8,0,1))});
 const B=IB.map(b=>({x:b.cx,y:b.cy,r:b.rr,fill:b.fill}));isvg.innerHTML=foam(B,3)+(t>1.9?T(500,520,'Soapwort',34,{c:K.ink,w:300,op:clamp((t-1.9)/.5,0,1)}):'');
 if(t>2.9&&!idone){idone=true;intro.classList.add('gone');setTimeout(()=>intro.remove(),1200)}if(!idone)requestAnimationFrame(introStep)}
requestAnimationFrame(introStep);intro.addEventListener('click',()=>{if(!idone){idone=true;intro.classList.add('gone');setTimeout(()=>intro.remove(),900)}});
}
}
