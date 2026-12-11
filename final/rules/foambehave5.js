(function(){

/* shared foam geometry */
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
function cpoly(x,y,r,n){const P=[];for(let a=0;a<n;a++){const t=a/n*TAU;P.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return P}
function clip(P,nx,ny,ox,oy,q){const o=[];for(let a=0;a<P.length;a++){const A=P[a],B=P[(a+1)%P.length],fa=(A[0]-ox)*nx+(A[1]-oy)*ny-q,fb=(B[0]-ox)*nx+(B[1]-oy)*ny-q;if(fa<=0)o.push(A);if((fa<=0)!==(fb<=0)){const s=fa/(fa-fb);o.push([A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s])}}return o}
function cellsOf(B,g=2){return B.map((b,i)=>{let P=cpoly(b.x,b.y,Math.max(.4,b.r),b.seg||(b.r>26?60:b.r>10?32:18));
  for(let j=0;j<B.length;j++){if(j===i)continue;const o=B[j],dx=o.x-b.x,dy=o.y-b.y;if(Math.abs(dx)>b.r+o.r||Math.abs(dy)>b.r+o.r)continue;const d=Math.hypot(dx,dy);if(d>=b.r+o.r||d<.01)continue;P=clip(P,dx/d,dy/d,b.x,b.y,(d*d+b.r*b.r-o.r*o.r)/(2*d)-g/2)}return P})}
function shapePoly(c){if(!c.pw)return cpoly(c.x,c.y,c.r,56);if(c.rr&&c.ph>2*c.rr+2){const r=c.rr,x0=c.x-c.pw/2,x1=c.x+c.pw/2,y0=c.y-c.ph/2,y1=c.y+c.ph/2,P=[],arc=(cx,cy,a0)=>{for(let k=0;k<=8;k++){const a=a0+k/8*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(x1-r,y1-r,0);arc(x0+r,y1-r,Math.PI/2);arc(x0+r,y0+r,Math.PI);arc(x1-r,y0+r,Math.PI*1.5);return P}const W=c.pw,H=c.ph,r=H/2,cx1=c.x-W/2+r,cx2=c.x+W/2-r,P=[];
  for(let a=0;a<=18;a++){const t=Math.PI/2+a/18*Math.PI;P.push([cx1+r*Math.cos(t),c.y+r*Math.sin(t)])}
  for(let a=0;a<=18;a++){const t=-Math.PI/2+a/18*Math.PI;P.push([cx2+r*Math.cos(t),c.y+r*Math.sin(t)])}return P}
const ext=(c,ux,uy)=>c.pw?Math.abs(ux)*(c.pw/2-c.ph/2)+c.ph/2:(c.ph&&!c.pw?c.ph/2:c.r);
function cell2(C,i,g=2){const c=C[i];let P=shapePoly(c);C.forEach((o,j)=>{if(j===i)return;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d<.01)return;const ux=dx/d,uy=dy/d,e1=ext(c,ux,uy),e2=ext(o,ux,uy);if(d>=e1+e2)return;P=clip(P,ux,uy,c.x,c.y,(d*d+e1*e1-e2*e2)/(2*d)-g/2)});return P}
const pth=P=>P.length?'M'+P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L')+'Z':'';
function inPoly(p,P){let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])k=!k}return k}
function relax(B,o){const n=B.length;
  B.forEach(b=>{const g=o.grav;b.x+=((b.ax??o.cx)-b.x)*g;b.y+=((b.ay??o.cy)-b.y)*g});
  for(let it=0;it<(o.it||2);it++){
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=B[i],c=B[j];let dx=c.x-a.x,dy=c.y-a.y;const tg=(a.r+c.r)*(o.ov||.9);if(Math.abs(dx)>tg||Math.abs(dy)>tg)continue;let d=Math.hypot(dx,dy);if(d>=tg)continue;
      if(d<.01){dx=rnd(-.5,.5);dy=rnd(-.5,.5);d=Math.hypot(dx,dy)}const m=(tg-d)/d*.5,wa=c.r*c.r/(a.r*a.r+c.r*c.r+.01)*2,wc=2-wa;a.x-=dx*m*wa;a.y-=dy*m*wa;c.x+=dx*m*wc;c.y+=dy*m*wc}
    if(o.R!=null)B.forEach(b=>{const dx=b.x-o.cx,dy=b.y-o.cy,d=Math.hypot(dx,dy),lim=Math.max(0,o.R-b.r*(o.cin??.9));if(d>lim&&d>0){b.x=o.cx+dx/d*lim;b.y=o.cy+dy/d*lim}})}}
function spring(B,k=.16,d=.72){B.forEach(b=>{b.vr=((b.vr||0)+(b.tr-b.r)*k)*d;b.r+=b.vr})}
function sp(o,key,target,k=.2,d=.7){const v=key+'_v';o[v]=((o[v]||0)+(target-o[key])*k)*d;o[key]+=o[v];return o[key]}
const T=(x,y,s,fs,o={})=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${fs}" fill="${o.c}" fill-opacity="${o.op??1}" text-anchor="${o.a||'middle'}" font-weight="${o.w||400}" ${o.ls?`letter-spacing="${o.ls}"`:''} ${o.f?`font-family="${o.f}"`:''}>${s}</text>`;
const C0=[75,62,54],C1=[220,228,140],INK='#ece4d8';
const col=h=>`rgb(${C0.map((c,i)=>Math.round(c+(C1[i]-c)*Math.max(0,Math.min(1,h)))).join(',')})`;
const L=(a,b,t)=>a+(b-a)*t;
const pa=pth;
/* fm: the same loop as the foam page; a pointer still works, and when no one is pointing an auto() drives the demo */
function fm(id,o){const sv=document.getElementById(id);if(!sv)return;const st={mx:-999,my:-999,in:false,down:false,t:0},real={on:false};
 const pt=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());return [q.x,q.y]};
 sv.addEventListener('pointermove',e=>{[st.mx,st.my]=pt(e);st.in=true;real.on=true});
 sv.addEventListener('pointerleave',()=>{real.on=false;if(!st.down){st.in=false;st.mx=st.my=-999}});
 sv.addEventListener('pointerdown',e=>{[st.mx,st.my]=pt(e);st.down=true;real.on=true;o.down&&o.down(st)});
 window.addEventListener('pointerup',()=>{if(st.down){st.down=false;o.up&&o.up(st)}});
 sv.style.cursor=typeof o.cur==='string'?o.cur:'';
 let last=performance.now();(function fr(now){const dt=Math.min(.05,(now-last)/1000);last=now;st.t+=dt;if(!real.on&&o.auto)o.auto(st);o.step&&o.step(st,dt);sv.innerHTML=o.draw(st);requestAnimationFrame(fr)})(last)}
const mount=fm;
function pack(B,cx,cy,g=.02,ov=.86){B.forEach(b=>{if(b.pin)return;b.x+=(cx-b.x)*g;b.y+=(cy-b.y)*g});
 for(let k=0;k<3;k++)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||.01,t=(a.r+c.r)*ov;
  if(d<t){const wa=a.pin?0:1,wc=c.pin?0:1,s=(wa+wc)||1,m=(t-d)/d/s;a.x-=dx*m*wa;a.y-=dy*m*wa;c.x+=dx*m*wc;c.y+=dy*m*wc}}}
const cells=(B,g=4)=>B.map((b,i)=>b.r>.5?`<path d="${pth(cell2(B,i,g))}" fill="${col(b.h||0)}"/>`:'').join('');
const hit=(B,st)=>B.findIndex(b=>Math.hypot(st.mx-b.x,st.my-b.y)<b.r);
const hover=(B,st)=>{const i=st.in?hit(B,st):-1;B.forEach((b,j)=>b.h=L(b.h||0,j===i?1:0,j===i?.3:.1));return i};
/* auto pointer: rests on one bubble at a time, with a pause between */
const cycle=(B,per,gap)=>st=>{const n=B.length,k=Math.floor(st.t/per)%(n+gap),b=B[k];if(b){st.in=true;st.mx=b.x;st.my=b.y}else{st.in=false;st.mx=st.my=-999}};


function startAll(){
/* 3 · 120° — from the foam page; auto hover walks the three */
{const B=[[62,150,100],[56,250,105],[50,200,185]].map(([r,x,y])=>({x,y,r,r0:r}));
 fm('g-120',{auto:cycle(B,1.8,1),step(st){const i=hover(B,st);B.forEach((b,j)=>b.r=L(b.r,b.r0*(j===i?1.18:1),.15));pack(B,200,130,.02,.78)},
  draw(){const [a,b,c]=B,k=q=>q.x*q.x+q.y*q.y-q.r*q.r,A1=2*(b.x-a.x),B1=2*(b.y-a.y),C1=k(b)-k(a),A2=2*(c.x-a.x),B2=2*(c.y-a.y),C2=k(c)-k(a),D=A1*B2-A2*B1;
   let o=cells(B);if(Math.abs(D)>1){const px=(C1*B2-C2*B1)/D,py=(A1*C2-A2*C1)/D;B.forEach(q=>{const dx=q.x-px,dy=q.y-py,d=Math.hypot(dx,dy)||1;o+=`<text x="${(px+dx/d*36).toFixed(1)}" y="${(py+dy/d*36+4).toFixed(1)}" font-size="10" fill="${INK}" fill-opacity=".45" text-anchor="middle">120°</text>`})}
   return o}});}
/* Push — from the Soapwort site: one bubble moves through a crowd */
{const B=Array.from({length:22},()=>({x:rnd(30,290),y:rnd(30,210),r:rnd(9,20)})),big={x:60,y:120,r:54,h:1};B.forEach(b=>{b.ax=b.x;b.ay=b.y});
 fm('g-push',{step(st){const t=st.t*.55;const pos=()=>{big.x=160+Math.cos(t)*92;big.y=120+Math.sin(t*1.7)*50};pos();relax([big,...B],{grav:0,cx:0,cy:0,ov:.98,it:2});pos();
   B.forEach(b=>{b.x+=(b.ax-b.x)*.008;b.y+=(b.ay-b.y)*.008;b.x=clamp(b.x,b.r,320-b.r);b.y=clamp(b.y,b.r+10,230-b.r)})},
  draw(){return cells([big,...B],2.2)}});}
/* 6 · Breathe — from the foam page; the breathing mass carries the theme colour */
{const big={x:190,y:130,r:62,pin:true},S=[{a:.4,r:20,p:7},{a:2.1,r:16,p:9},{a:3.6,r:22,p:11},{a:5.0,r:14,p:8}].map(s=>({...s,x:0,y:0,k:0}));
 fm('g-breathe',{step(st){const w=Math.sin(st.t*Math.PI*2/10);big.r=62*(1+.1*w);big.h=.55+.35*w;S.forEach((s,i)=>{const stuck=Math.sin(st.t*Math.PI*2/s.p+i*1.7)>-.2;s.k=L(s.k,stuck?1:0,.02);s.a+=.0012*(i%2?1:-1);
   const d=big.r+s.r*L(1.35,.82,s.k);const tx=big.x+Math.cos(s.a)*d,ty=big.y+Math.sin(s.a)*d;s.x=s.x?L(s.x,tx,.06):tx;s.y=s.y?L(s.y,ty,.06):ty})},
  draw(){return cells([big,...S],3)}});}
/* 4 · Make room — from the foam page; auto hover walks the row */
{const R0=46,A=3*R0*R0,B=[0,1,2].map(i=>({x:120+i*80,y:130,r:R0}));
 fm('g-room',{auto:cycle(B,1.8,1),step(st){const i=st.in?hit(B,st):-1;B.forEach((b,j)=>{const tr=i<0?R0:j===i?62:Math.sqrt((A-62*62)/2);b.r=L(b.r,tr,.18);b.h=L(b.h||0,j===i?1:0,.2)});
   const w=B.reduce((s,b)=>s+b.r*2*.9,0)-(B[0].r+B[2].r)*.9;let x=200-w/2;B.forEach((b,j)=>{if(j)x+=(B[j-1].r+b.r)*.9;b.x=x})},draw(){return cells(B)}});}
/* Blow — exactly the foam page's blowTile; it already plays on its own */
{const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ez=t=>1-Math.pow(1-cl(t,0,1),3);const C=[46,34,30,26].map((r,i)=>({x:140+Math.cos(i*2.4)*i*12,y:150+Math.sin(i*2.4)*i*10,r}));for(let q=0;q<400;q++)pack(C,140,150,.03,.86);C.forEach(c=>c.pin=true);
 const M=C[0];let F=[],cur=null,tm=0,dir=-.6;
 fm('g-blow',{step(st,dt){if(st.in)dir+=(Math.atan2(st.my-M.y,st.mx-M.x)-dir)*.1;tm+=dt;
   if(!cur&&tm>.5){cur={t:0,R:18+Math.random()*12,a:dir+(Math.random()-.5)*.35,h:1};tm=0}
   if(cur){cur.t+=dt;const k=ez(cur.t/.45);cur.r=cur.R*k;const d=M.r+cur.r*.55;cur.x=M.x+Math.cos(cur.a)*d;cur.y=M.y+Math.sin(cur.a)*d;
    if(cur.t>.5){F.push({x:cur.x,y:cur.y,r:cur.r,vx:Math.cos(cur.a)*52,vy:Math.sin(cur.a)*52,life:0});cur=null}}
   F.forEach(f=>{f.life+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.985;f.vy=f.vy*.985-6*dt});F=F.filter(f=>f.life<2.4)},
  draw(){let o=cells(cur&&cur.r>.8?[...C,cur]:C,3);F.forEach((f,i)=>{const fade=Math.min(1,(2.4-f.life)/.8);o+=`<path d="${pth(cell2(F,i,3))}" fill="${col(Math.max(0,1-f.life/.6))}" fill-opacity="${fade}"/>`});return o}});}
/* Gather — exactly the foam page's version; it sprays by itself every few seconds */
{let P=[],tm=0,nG=0;const spray=(x,y)=>{P=[];for(let i=0;i<14;i++){const a=Math.random()*6.28,d=Math.random()*46;P.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,r:0,tr:9+Math.random()*5})}tm=.5};let idle=3;
 mount('g-gather',{cur:'pointer',down(st){idle=0;P=[];for(let i=0;i<14;i++){const a=Math.random()*6.28,d=Math.random()*46;P.push({x:st.mx+Math.cos(a)*d,y:st.my+Math.sin(a)*d,r:0,tr:7+Math.random()*7})}tm=.5},
  step(st,dt){idle+=dt;if(idle>3.2){idle=0;const S=[[200,130],[130,100],[270,160],[140,170],[265,95]];spray(...S[(nG++)%S.length])}P.forEach(p=>p.r+=(p.tr-p.r)*.25);tm-=dt;
   if(P.length>1){const cx=P.reduce((a,p)=>a+p.x,0)/P.length,cy=P.reduce((a,p)=>a+p.y,0)/P.length;P.forEach(p=>{p.x+=(cx-p.x)*.02;p.y+=(cy-p.y)*.02});
    if(tm<0){outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r+2){const A=a.tr*a.tr+b.tr*b.tr,w=a.tr*a.tr/A;P.splice(j,1);a.x=a.x*w+b.x*(1-w);a.y=a.y*w+b.y*(1-w);a.tr=Math.sqrt(A);tm=.09;break outer}}}}},
  draw(st){if(!P.length)return '';const C=P.map(p=>({x:p.x,y:p.y,r:Math.max(.5,p.r)}));let o='';C.forEach((c,i)=>o+=`<path d="${pa(cell2(C,i,2))}" fill="${col(Math.max(0,Math.min(1,(P[i].tr-16)/18)))}"/>`);return o}});}


/* Round — the film pulls a dented bubble back to a circle */
{const R=70;let a=0,ph=0,tm=0;
 fm('g-round',{step(st,dt){tm+=dt;if(tm>3.2){tm=0;a=.16;ph=Math.random()*6.28}a=L(a,0,.025)},
  draw(st){const P=[];for(let k=0;k<72;k++){const t=k/72*TAU,r=R*(1+a*Math.sin(3*t+ph)+a*.5*Math.sin(2*t-ph));P.push([200+Math.cos(t)*r,130+Math.sin(t)*r])}return `<path d="${pth(P)}" fill="${col(Math.min(1,a*4))}"/>`}});}
/* Share a wall — two bubbles drift together; where they touch, one flat wall */
{const A={x:0,y:130,r:58},B={x:0,y:130,r:46};
 fm('g-wall',{step(st){const d=(A.r+B.r)*(.82+.18*Math.sin(st.t*.9));A.x=200-d*.45;B.x=200+d*.55;const touch=d<A.r+B.r;A.h=L(A.h||0,touch?.6:0,.08);B.h=A.h},draw(){return cells([A,B],4)}});}
/* Rest — left alone, nothing moves; a touch, then it settles fast */
{const B=[[0,0,40],[66,-10,30],[-62,-14,32],[10,58,28],[-46,48,24],[56,50,26],[-8,-62,26]].map(([x,y,r])=>({x:200+x,y:130+y,r,r0:r}));let tm=0,hit=-1;
 fm('g-rest',{step(st,dt){tm+=dt;if(tm>3.6){tm=0;hit=Math.floor(Math.random()*B.length)}if(tm>.5)hit=-1;B.forEach((b,i)=>{b.r=L(b.r,b.r0*(i===hit?1.22:1),i===hit?.35:.16);b.h=L(b.h||0,i===hit?1:0,i===hit?.4:.08)});pack(B,200,130,.03,.86)},draw(){return cells(B,4)}});}
/* Bud — a new bubble grows out of the surface, small first */
{const M={x:200,y:140,r:66,pin:true};let bud=null,tm=0;
 fm('g-bud',{step(st,dt){tm+=dt;if(!bud&&tm>.6){bud={a:-Math.PI/2+(Math.random()-.5)*2.2,r:0,t:0,h:1};tm=0}
   if(bud){bud.t+=dt;const T1=1.4,T2=2.6;bud.r=bud.t<T1?L(bud.r,26,.06):bud.t<T2?bud.r:L(bud.r,0,.08);const d=M.r+bud.r*.62;bud.x=M.x+Math.cos(bud.a)*d;bud.y=M.y+Math.sin(bud.a)*d;bud.h=L(bud.h,bud.t<T1?1:.2,.04);if(bud.t>T2+1.2){bud=null;tm=0}}},
  draw(){return cells(bud&&bud.r>.6?[M,bud]:[M],4)}});}
/* Pop — gone at once; the rest close the gap */
{const mk=()=>({x:200+rnd(-60,60),y:130+rnd(-40,40),r:0,tr:rnd(26,40)});let B=Array.from({length:7},mk);B.forEach(b=>b.r=b.tr);let tm=0;
 fm('g-pop',{step(st,dt){tm+=dt;if(tm>2.4){tm=0;const i=Math.floor(Math.random()*B.length);B.splice(i,1);setTimeout(()=>B.push(mk()),1100)}B.forEach(b=>{b.r=L(b.r,b.tr,.05);b.h=L(b.h||0,b.r<b.tr*.8?.8:0,.05)});pack(B,200,130,.03,.86)},draw(){return cells(B,4)}});}
/* Shrink — closing goes back into where it came from */
{const S={x:110,y:130,r:40,pin:true,h:.8};const B=[0,1,2].map(i=>({x:190+i*62,y:130,r:30,tr:30}));let tm=0,ph=0;
 fm('g-shrink',{step(st,dt){tm+=dt;if(tm>1.6){tm=0;ph=(ph+1)%4}
   B.forEach((b,i)=>{const gone=ph>0&&i>=3-ph;b.tr=gone?0:30;b.r=L(b.r,b.tr,gone?.07:.05)});
   let x=S.x+S.r*.9;B.forEach(b=>{x+=b.r*.9;b.x=L(b.x,x,.2);x+=b.r*.9})},draw(){return cells([S,...B].filter(b=>b.r>.6),4)}});}


/* Respond — three separate controls; one at a time is touched: quick swell, slow settle; nothing else moves */
{const B=[0,1,2].map(i=>({x:110+i*90,y:130,r:34,r0:34}));let tm=0,k=-1,pr=0;
 fm('t-respond',{step(st,dt){tm+=dt;if(tm>1.6){tm=0;k=(k+1)%3;pr=0}pr+=dt;B.forEach((b,i)=>{const on=i===k&&pr<.9;const tr=on?(pr<.15?b.r0*.9:b.r0*1.12):b.r0;b.r=L(b.r,tr,on?.35:.12);b.h=L(b.h||0,on?1:0,on?.35:.1)})},
  draw(){return B.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r.toFixed(1)}" fill="${col(b.h)}"/>`).join('')}});}
/* Respond — a toggle: the knob bubble moves and fills; the track never changes size */
{let on=0,tm=0,x=0,h=0;
 fm('t-respond2',{step(st,dt){tm+=dt;if(tm>1.8){tm=0;on=1-on}x=L(x,on,.14);h=L(h,on,.14)},
  draw(){const X=160+x*80;return `<rect x="124" y="98" width="152" height="64" rx="32" fill="${col(h*.35)}"/><circle cx="${X.toFixed(1)}" cy="130" r="${(26+Math.sin(x*Math.PI)*3).toFixed(1)}" fill="${col(h)}"/>`}});}
/* Merge — small bubbles empty into one; the big one only grows */
{let B=[],tm=0;const reset=()=>{B=[{x:200,y:130,r:40,big:1}];for(let i=0;i<5;i++){const a=i/5*TAU+.3;B.push({x:200+Math.cos(a)*92,y:130+Math.sin(a)*70,r:18})}};reset();
 fm('t-merge',{step(st,dt){tm+=dt;const big=B[0];B.forEach((b,i)=>{if(i){b.x=L(b.x,big.x,.02);b.y=L(b.y,big.y,.02);if(Math.hypot(b.x-big.x,b.y-big.y)<big.r+b.r*.3){big.r=Math.sqrt(big.r*big.r+b.r*b.r);b.dead=1}}});B=B.filter(b=>!b.dead);big.h=L(big.h||0,B.length===1?1:.3,.05);if(B.length===1&&tm>4.5){tm=0;reset()}},
  draw(){return cells(B,4)}});}


/* Shape tier: the same share-a-wall as in How foam behaves */
{const A={x:0,y:130,r:58},B={x:0,y:130,r:46};
 fm('t-wall',{step(st){const d=(A.r+B.r)*(.82+.18*Math.sin(st.t*.9));A.x=200-d*.45;B.x=200+d*.55;const touch=d<A.r+B.r;A.h=L(A.h||0,touch?.6:0,.08);B.h=A.h},draw(){return cells([A,B],4)}});}


/* ===== W1 Progress — native, two modes each (data-mode on the cell: det | ind) ===== */
{const X0=108,X1=212,Y0=44,Y1=220,JW=X1-X0,JH=Y1-Y0;const modeOf=sv=>sv.parentElement.dataset.mode||'det';
 const sv=document.getElementById('p-bottle');if(sv){let B=[],p=0,hold=0,last='det',acc=0,done=0;
 const settle=(ceil,up)=>{B.forEach(b=>{b.r=L(b.r,b.tr,.12);b.y+=up?-(.5+8/b.tr*.12):.9});
   for(let k=0;k<4;k++){for(let i=0;i<B.length;i++)for(let q=i+1;q<B.length;q++){const a=B[i],c=B[q];let dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||.01,t=(a.r+c.r)*.9;if(d<t){const m=(t-d)/d*.5;a.x-=dx*m;a.y-=dy*m;c.x+=dx*m;c.y+=dy*m}}
    B.forEach(b=>{const m=b.r*.92;b.x=clamp(b.x,X0+4+m,X1-4-m);b.y=clamp(b.y,Math.max(Y0+4,ceil)+m,Y1-4-m)})}};
 fm('p-bottle',{step(st,dt){const md=modeOf(sv);if(md!==last){last=md;B=[];p=0;hold=0;done=0}
   if(md==='det'){if(p<1)p=Math.min(1,p+dt/9);else{hold+=dt;if(hold>2.6){B=[];p=0;hold=0}}
     const area=B.reduce((s,b)=>s+b.tr*b.tr*Math.PI,0),want=p*(JW-8)*(JH-8)*1.12;if(area<want){const r=rnd(7,12);B.push({x:rnd(X0+16,X1-16),y:Y1-8-p*(JH-12)*.9,r:0,tr:r})}
     settle(Y1-4-p*(JH-8),false);done=L(done,p>=1?1:0,.08);B.forEach(b=>b.h=done)}
   else{acc+=dt;if(acc>.16){acc=0;B.push({x:rnd(X0+18,X1-18),y:Y1-12,r:0,tr:rnd(6,12)})}
     B.forEach(b=>{if(b.y-b.r<Y0+JH*.42)b.tr=0;b.h=.5*clamp(1-(b.y-(Y0+JH*.42))/60,0,1)});settle(Y0,true);B=B.filter(b=>b.tr>0||b.r>.6)}},
  draw(){const md=modeOf(sv),C=B.filter(b=>b.r>.6);let o=`<rect x="${X0}" y="${Y0}" width="${JW}" height="${JH}" rx="26" fill="rgba(255,240,225,.07)"/><path d="M140,41V27Q140,19 148,19H172Q180,19 180,27V41Z" fill="rgba(255,240,225,.1)"/>`;
   C.forEach((b,i)=>o+=`<path d="${pth(cell2(C,i,1.6))}" fill="rgba(255,255,255,${(.14+.16*(b.h||0)).toFixed(3)})"/>`);
   const t=md==='ind'?'Mixing your bottle':p<1?`Mixing your bottle · ${Math.round(p*100)}%`:'Ready';return o+T(160,238,t,12.5,{c:INK,op:.55})}})}}
{const sv=document.getElementById('p-bar');if(sv){const X=36,Y=92,Wd=328,H=16;let p=0,hold=0,last='det',done=-1;const modeOf=()=>sv.parentElement.dataset.mode||'det';
 const W=a=>`rgba(255,255,255,${a})`,ez=t=>1-Math.pow(1-t,3);
 const capP=(x,y,w,h)=>{const r=Math.min(h,w)/2;return `M${x+r},${y}H${x+w-r}A${r},${r} 0 0 1 ${x+w-r},${y+h}H${x+r}A${r},${r} 0 0 1 ${x+r},${y}Z`};
 fm('p-bar',{step(st,dt){const md=modeOf();if(md!==last){last=md;p=0;hold=0;done=-1}if(md==='det'){if(p<1)p=Math.min(1,p+dt/4.2);else{if(done<0)done=0;done+=dt;hold+=dt;if(hold>2.4){p=0;hold=0;done=-1}}}},
  draw(st){const md=modeOf();let o=`<path d="${capP(X,Y,Wd,H)}" fill="${W(.12)}"/>`;
   if(md==='det'){o+=`<text x="${X}" y="${Y-18}" font-size="13" fill="#fff" fill-opacity=".75">${p<1?'Finding your balance':'Ready'}</text><text x="${X+Wd}" y="${Y-18}" font-size="13" fill="#fff" fill-opacity=".5" text-anchor="end">${Math.round(p*100)}%</text>`;
    const fw=Wd*p,lead=40*clamp((1-p)/.12,0,1),solid=fw-lead;
    if(solid>H)o+=`<path d="${capP(X,Y,solid,H)}" fill="#fff"/>`;
    if(fw>H&&lead>.5){const B=[];for(let x=X+H/2;x<=X+fw-H/2+.1;x+=12){const age=clamp((fw-(x-X))/40,0,1);B.push({x,y:Y+H/2,r:H/2*(.55+.45*age)})}
     const C=cellsOf(B,1.2);o+=C.map((c,i)=>B[i].x>X+solid-H/2?`<path d="${pth(c)}" fill="#fff"/>`:'').join('')}
    else if(fw>0&&solid<=H)o+=`<circle cx="${X+H/2}" cy="${Y+H/2}" r="${H/2*Math.min(1,fw/H)}" fill="#fff"/>`;
    if(done>=0){const q=clamp(done/.9,0,1);if(q<1)o+=`<circle cx="${X+Wd-H/2}" cy="${Y+H/2-34*ez(q)}" r="${H/2*(.5+q*.3)}" fill="${W(.9*(1-q))}"/>`}}
   else{o+=`<text x="${X}" y="${Y-18}" font-size="13" fill="#fff" fill-opacity=".75">Finding your balance</text>`;
    const B=[],n=7,sp=(st.t*.35)%1,cx=X+H/2+(Wd-H)*(.5-.5*Math.cos(sp*Math.PI*2));for(let i=0;i<n;i++){const d=(i-(n-1)/2)*11;const x=cx+d;if(x<X+H/2-.1||x>X+Wd-H/2+.1)continue;B.push({x,y:Y+H/2,r:H/2*(1-Math.abs(i-(n-1)/2)/n*.9)})}
    const C=cellsOf(B,1.2);o+=C.map(c=>`<path d="${pth(c)}" fill="#fff"/>`).join('')}
   return o}})}}
document.querySelectorAll('.pg .seg button').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('.pg');c.dataset.mode=b.dataset.m;c.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b))}));

}
if(document.readyState==="complete")startAll();else addEventListener("load",startAll);
})();
