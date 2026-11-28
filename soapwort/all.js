{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,ING,imgOf,pid,READY,capsule,rr}=window.SW;
const TAU=Math.PI*2,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const F=[['Soapwort','herb',30,'gentle lather'],['Sea kelp','tide',25,'hydrates'],['Kaolin','clay',20,'draws out'],['Rose','bloom',15,'calms redness'],['Calendula','herb',10,'soothes']];
const fi=(f,i)=>imgOf(f[1],i+2);
const dots=(s,x,y,n=7,R=6)=>{s.D=s.D||[];for(let i=0;i<n;i++){const a=i/n*TAU+Math.random()*.4;s.D.push({x,y,a,t:s.t,R})}};
const drawDots=(s,c='#fff')=>{let o='';s.D=(s.D||[]).filter(d=>s.t-d.t<.7);s.D.forEach(d=>{const k=ease((s.t-d.t)/.7),r=d.R*(1-k);o+=`<circle cx="${d.x+Math.cos(d.a)*28*k}" cy="${d.y+Math.sin(d.a)*28*k}" r="${Math.max(0,r*.5)}" fill="${c}" fill-opacity="${.7*(1-k)}"/>`});return o};
const ICON={
 moon:(x,y,c)=>`<path d="M${x+4},${y-9}A9.5,9.5 0 1 0 ${x+9},${y+4}A7.5,7.5 0 0 1 ${x+4},${y-9}Z" fill="${c}"/>`,
 bottle:(x,y,c)=>`<path d="${rr(x-6,y-4,12,14,4)}" fill="${c}"/><path d="${rr(x-3,y-10,6,5,1.5)}" fill="${c}"/>`,
 you:(x,y,c)=>`<circle cx="${x}" cy="${y-4}" r="4.6" fill="${c}"/><path d="M${x-8},${y+10}Q${x-8},${y+2} ${x},${y+2}Q${x+8},${y+2} ${x+8},${y+10}Z" fill="${c}"/>`,
 spk:(x,y,c)=>`<path d="${rr(x-9,y-4,5,8,1.2)}" fill="${c}"/><path d="M${x-5},${y-4}L${x+2},${y-9}V${y+9}L${x-5},${y+4}Z" fill="${c}"/><path d="M${x+5},${y-4}Q${x+8},${y} ${x+5},${y+4}" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
 pause:(x,y,c)=>`<path d="${rr(x-6,y-8,4,16,1.5)}" fill="${c}"/><path d="${rr(x+2,y-8,4,16,1.5)}" fill="${c}"/>`,
 play:(x,y,c)=>`<path d="M${x-5},${y-8}L${x+8},${y}L${x-5},${y+8}Z" fill="${c}"/>`,
 next:(x,y,c)=>`<path d="M${x-7},${y-7}L${x+4},${y}L${x-7},${y+7}Z" fill="${c}"/><path d="${rr(x+4,y-7,3,14,1)}" fill="${c}"/>`,
 bag:(x,y,c)=>`<path d="${rr(x-11,y-5,22,19,5)}" fill="${c}"/><path d="M${x-5},${y-5}V${y-8}A5,5 0 0 1 ${x+5},${y-8}V${y-5}" stroke="${c}" stroke-width="2" fill="none"/>`};
const check=(x,y,c,k=1)=>`<path d="M${x-6*k},${y}L${x-2*k},${y+4*k}L${x+6*k},${y-5*k}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* W01 · loader: the formula settles into the bottle */
const BOT='M150,40H210Q216,40 216,46V96Q216,104 224,108L250,118Q270,126 270,150V384Q270,404 250,404H110Q90,404 90,384V150Q90,126 110,118L136,108Q144,104 144,96V46Q144,40 150,40Z';
COMP.Brew={w:360,h:470,init(s){s.B=[];s.n=0;s.t0=0;s.done=0;s.pc=0},
 step(s){const T=s.t-s.t0;if(s.n<F.length&&T>.5+s.n*.75){const f=F[s.n];s.B.push({x:170+Math.random()*20,y:30,r:3,tr:Math.sqrt(f[2]/100)*104,f,i:s.n,vx:0,vy:0,dr:1});s.n++;SND.drop(22)}
  s.B.forEach(b=>{b.r=calm(b,'r',b.tr,.06,.6);b.vy+=1.5});for(let k=0;k<3;k++){relax(s.B,{ov:.92});clampRect(s.B,94,266,46,402,.95)}
  const tgt=s.n/F.length*(s.done?100:92);s.pc=lerp(s.pc,tgt,.04);
  if(s.n===F.length&&!s.done&&T>.5+s.n*.75+1.2){s.done=T;SND.chime()}if(s.done&&T-s.done>3.2){s.B=[];s.n=0;s.done=0;s.t0=s.t;s.pc=0}},
 down(s){s.B=[];s.n=0;s.done=0;s.t0=s.t;s.pc=0},
 draw(s){let o=`<path d="${BOT}" fill="${W(.06)}"/><defs><clipPath id="bot"><path d="${BOT}"/></clipPath></defs><g clip-path="url(#bot)">`;
  o+=foam(s.B.map(b=>({...b,img:fi(b.f,b.i),veil:.25,veilC:'#000'})),3);s.B.forEach(b=>{if(b.r>34)o+=tx(b.x,b.y+4,b.f[0],12,{c:'#fff',op:.85})});o+='</g>';
  o+=tx(180,446,s.done?'No. 215 is ready.':'Finding your balance',15,{c:'#fff',op:.75})+tx(180,466,Math.round(s.pc)+'%',12,{c:'#fff',op:.4});return o}};

/* W02 · badges & tooltip on the formula */
COMP.Tip={w:360,h:330,init(s){s.sel=-1;s.hv=-1;s.k=0;s.B=F.map((f,i)=>({x:180+Math.cos(i*1.3)*50,y:165+Math.sin(i*1.3)*40,r:20,f,i}))},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i===s.sel||i<0){if(s.sel>=0)SND.pop(14);s.sel=-1}else{s.sel=i;s.k=0;SND.drop(18)}},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',112*Math.sqrt(F[i][2]/100)*(i===s.sel?1.08:1),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.02,cx:180,cy:170,ov:.9});clampRect(s.B,20,340,40,310);s.k=go(s,'k',s.sel>=0?1:0,.1)},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,img:fi(b.f,i),veil:i===s.sel||i===s.hv?.15:.38,veilC:'#000'})),3);
  s.B.forEach((b,i)=>{const a=Math.atan2(b.y-170,b.x-180)-.5,bx=b.x+Math.cos(a)*(b.r-12),by=b.y+Math.sin(a)*(b.r-12);o+=`<circle cx="${bx}" cy="${by}" r="13" fill="${W(.94)}"/>`+tx(bx,by+4,F[i][2],11,{c:INK,w:500})});
  if(s.sel>=0&&s.k>.02){const b=s.B[s.sel],f=F[s.sel],t=`${f[0]} · ${f[3]} · ${f[2]}%`,w=tw(t,13)+28,up=b.y-b.r>64,ty=up?b.y-b.r-34:b.y+b.r+34,k=ease(s.k);
   const x=cl(b.x,w/2+8,352-w/2),y=lerp(up?b.y-b.r+10:b.y+b.r-10,ty,k),ww=w*(.3+.7*k),dy=up?b.y-b.r-8:b.y+b.r+8;
   o+=`<circle cx="${b.x}" cy="${lerp(b.y+(up?-b.r:b.r)*.8,dy,k)}" r="${4.5*k}" fill="${W(.94)}"/>`;o+=`<path d="${capsule(x-ww/2,y-17*k,ww,34*k)}" fill="${W(.94)}"/>`;if(k>.6)o+=tx(x,y+4.5,t,13,{c:INK,op:(k-.6)/.4})}
  return o}};

/* W03 · toggles in settings */
const TG=[['Night reminder','9:30 pm'],['Ambient sound','Rain, waves, wind'],['Haptics','']];
COMP.Toggles={w:340,h:210,init(s){s.on=[1,0,1];s.p=s.on.slice();s.pr=-1;s.D=[]},
 idx(s){const i=Math.floor(s.py/70);return i>=0&&i<3?i:-1},
 down(s){s.pr=COMP.Toggles.idx(s)},up(s){const i=s.pr;s.pr=-1;if(i<0||i!==COMP.Toggles.idx(s))return;const x=lerp(286,306,s.p[i]);s.on[i]^=1;dots(s,x,i*70+35,5,8);s.on[i]?SND.drop(14):SND.pop(14)},
 move(s){s.el.style.cursor=COMP.Toggles.idx(s)>=0?'pointer':''},
 step(s){s.on.forEach((v,i)=>{s.p[i]=lerp(s.p[i],v,.14)})},
 draw(s){let o='';TG.forEach(([a,b],i)=>{const y=i*70+35,p=s.p[i],pr=s.pr===i;o+=tx(4,b?y-2:y+5,a,15,{c:'#fff',a:'start'});if(b)o+=tx(4,y+17,b,12,{c:'#fff',op:.45,a:'start'});
   o+=`<path d="${capsule(270,y-16,54,32)}" fill="${W(.14)}"/><path d="${capsule(270,y-16,54,32)}" fill="${W(.92)}" fill-opacity="${p}"/>`;
   const w=pr?16:13,x=lerp(286+(w-13),306-(w-13),p);o+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="13" fill="${p>.5?INK:'#fff'}"/>`;if(i<2)o+=`<rect x="4" y="${y+34}" width="320" height="1" fill="#fff" fill-opacity=".06"/>`});return o+drawDots(s,'#fff')}};

/* W03 · checkboxes: how the skin feels */
const FEEL=['Calm','Soft','Fresh','Tight','Oily','Red'];
COMP.Checks={w:340,h:300,init(s){s.on=[0,1,0,0,0,0];s.hv=-1;s.B=FEEL.map((n,i)=>({ax:70+(i%3)*100,ay:90+Math.floor(i/3)*112,x:70+(i%3)*100,y:90+Math.floor(i/3)*112,r:40,n,i}))},
 move(s){s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.on[i]^=1;s.on[i]?SND.drop(20):SND.pop(14)},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',s.on[i]?58:(i===s.hv?48:44),.07,.6)});for(let k=0;k<3;k++)relax(s.B,{grav:.03,ov:.9});clampRect(s.B,4,336,4,296)},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:s.on[i]?W(.94):W(i===s.hv?.16:.09)})),3);
  s.B.forEach((b,i)=>{const c=s.on[i]?INK:'#fff';o+=tx(b.ax,b.ay+5,b.n,15,{c});const k=go(b,'ck',s.on[i]?1:0,.15);if(k>.05)o+=`<g opacity="${k}">${check(b.ax,b.ay+24,INK,.9)}</g>`});return o}};

/* W03 · radio: skin type on the web */
const SKIN=['Dry','Balanced','Oily','Combination','Sensitive'];
COMP.Radio={w:760,h:190,init(s){s.sel=1;s.hv=-1;s.R=SKIN.map(()=>({r:46}));s.X=[]},
 move(s){s.hv=-1;s.X.forEach((x,i)=>{if(Math.hypot(s.px-x,s.py-95)<s.R[i].r)s.hv=i});s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(26)}},
 step(s){s.R.forEach((c,i)=>{c.r=calm(c,'r',i===s.sel?78:i===s.hv?56:52,.07,.6)});const tot=s.R.reduce((a,c)=>a+2*c.r-6,0);let x=380-tot/2;s.X=s.R.map(c=>{const cx=x+c.r;x+=2*c.r-6;return cx})},
 draw(s){const B=s.R.map((c,i)=>({x:s.X[i],y:95,r:c.r,fill:i===s.sel?W(.94):W(i===s.hv?.16:.09)}));let o=foam(B,3);B.forEach((b,i)=>{o+=tx(b.x,b.y+5,SKIN[i],i===s.sel?17:14,{c:i===s.sel?INK:'#fff',op:i===s.sel?1:.85})});return o}};

/* W04 · stepped: scent strength */
const SC=['None','Light','Medium','Strong'];
COMP.Scent={w:600,h:150,init(s){s.v=1;s.p=1;s.R=SC.map(()=>({r:20}))},
 xs:i=>90+i*140,
 pick(s){const v=cl(Math.round((s.px-90)/140),0,3);if(v!==s.v){s.v=v;SND.tick()}},
 down(s){if(s.py>20&&s.py<110){s.drag=true;COMP.Scent.pick(s);SND.drop(18)}},move(s){if(s.drag)COMP.Scent.pick(s);s.el.style.cursor=s.py>20&&s.py<110?'pointer':''},up(s){s.drag=false},
 step(s){s.p=lerp(s.p,s.v,.16);s.R.forEach((c,i)=>{c.r=calm(c,'r',i===s.v?(s.drag?30:28):i<s.v?16:13,.07,.6)})},
 draw(s){const y=64,x0=COMP.Scent.xs(0),x3=COMP.Scent.xs(3),xp=lerp(x0,x3,s.p/3);let o=`<path d="${capsule(x0,y-4,x3-x0,8)}" fill="${W(.1)}"/><path d="${capsule(x0,y-4,xp-x0,8)}" fill="${W(.75)}"/>`;
  s.R.forEach((c,i)=>{const x=COMP.Scent.xs(i),f=i<=s.v;o+=`<circle cx="${x}" cy="${y}" r="${c.r}" fill="${f?'#f2f2f0':'#2a2a28'}"/>`;o+=tx(x,y+62,SC[i],14,{c:'#fff',op:i===s.v?1:.5})});return o}};

/* W05 · tonight's steps */
const STEPS=[['Cleanse','1 min','Soapwort, warm water'],['Clay mask','8 min','Kaolin, Rhassoul'],['Rinse','1 min','Cool water'],['Tone','30 sec','Calendula'],['Seal','1 min','Rose oil']];
COMP.Steps={w:340,h:440,init(s){s.cur=0;s.done=STEPS.map(()=>0);s.H=STEPS.map((_,i)=>({h:i?56:96}));s.D=[];s.hv=-1;s.rows=[]},
 move(s){s.hv=-1;s.rows.forEach((r,i)=>{if(s.py>r.y&&s.py<r.y+r.h)s.hv=i});s.el.style.cursor=s.hv===s.cur||s.cur>=STEPS.length?'pointer':''},leave(s){s.hv=-1},
 down(s){if(s.cur>=STEPS.length){s.cur=0;s.done=s.done.map(()=>0);SND.soft();return}if(s.hv!==s.cur)return;const r=s.rows[s.cur];dots(s,30,r.y+r.h/2,8,9);s.done[s.cur]=1;SND.pop(18);const c=s.cur;setTimeout(()=>{s.cur=c+1;if(s.cur>=STEPS.length)SND.chime();else SND.drop(18)},380)},
 step(s){let y=8;s.rows=s.H.map((h,i)=>{h.h=calm(h,'h',i===s.cur?96:s.done[i]?46:56,.07,.62);const r={y,h:h.h};y+=h.h+6;return r})},
 draw(s){let o='';s.rows.forEach((r,i)=>{const cur=i===s.cur,dn=s.done[i],k=cl((r.h-56)/40,0,1),cy=r.y+(cur?32:r.h/2);
   o+=`<path d="${rr(0,r.y,340,r.h,24)}" fill="${W(cur?.1:dn?0:.05)}"/>`;
   const br=cur?14:dn?9:11;if(!(dn&&s.D.length&&i===s.cur-1&&0)){o+=`<circle cx="30" cy="${cy}" r="${br}" fill="${cur?'#f2f2f0':dn?W(.5):W(.14)}"/>`;if(dn)o+=check(30,cy,INK,.6)}
   o+=tx(56,cy+5,STEPS[i][0],cur?17:15,{c:'#fff',op:dn?.4:1,a:'start'})+tx(322,cy+5,STEPS[i][1],13,{c:'#fff',op:dn?.3:.55,a:'end'});
   if(k>.05)o+=tx(56,cy+30,STEPS[i][2]+' · tap the circle when done',12,{c:'#fff',op:.5*k,a:'start'})});
  if(s.cur>=STEPS.length)o+=tx(170,s.rows[4].y+s.rows[4].h+40,'All done. See how it feels.',14,{c:'#fff',op:.6});return o+drawDots(s)}};

/* W07 · toolbar in the ritual player, volume bubble shares a wall then separates */
const RSTEP=[['Clay mask',480],['Rinse',60],['Tone',30]];
COMP.Player={w:360,h:560,init(s){s.play=true;s.si=0;s.left=RSTEP[0][1]-38;s.vol=.6;s.vo=false;s.vk=0;s.pr=-1;s.R=[{r:28},{r:28},{r:28}]},
 X:[124,180,236],Y:500,
 which(s){const C=COMP.Player;let w=-1;C.X.forEach((x,i)=>{if(Math.hypot(s.px-x,s.py-C.Y)<30)w=i});return w},
 inVol(s){return s.vk>.5&&Math.abs(s.px-124)<30&&s.py>300&&s.py<465},
 setVol(s){s.vol=cl((452-s.py)/140,0,1)},
 down(s){if(COMP.Player.inVol(s)){s.vd=true;COMP.Player.setVol(s);return}const w=COMP.Player.which(s);s.pr=w;if(w<0&&s.vo){s.vo=false;SND.pop(14)}},
 move(s){if(s.vd){const b=Math.round(s.vol*10);COMP.Player.setVol(s);if(Math.round(s.vol*10)!==b)SND.tick()}s.el.style.cursor=COMP.Player.which(s)>=0||COMP.Player.inVol(s)?'pointer':''},
 up(s){if(s.vd){s.vd=false;return}const w=s.pr;s.pr=-1;if(w<0||w!==COMP.Player.which(s))return;
  if(w===0){s.vo=!s.vo;s.vo?SND.drop(20):SND.pop(14)}if(w===1){s.play=!s.play;SND.soft()}if(w===2){s.si=(s.si+1)%RSTEP.length;s.left=RSTEP[s.si][1];SND.drop(16)}},
 step(s,dt){if(s.play)s.left=Math.max(0,s.left-dt);s.R.forEach((c,i)=>{c.r=i===s.pr?24:lerp(c.r,28,.15)});s.vk=go(s,'vk',s.vo?1:0,.1)},
 draw(s){const C=COMP.Player;let o=tx(180,80,RSTEP[s.si][0],15,{c:'#fff',op:.8});const m=Math.floor(s.left/60),sec=Math.floor(s.left%60);o+=tx(180,170,`${m}:${String(sec).padStart(2,'0')}`,86,{c:'#fff',w:200});
  o+=tx(180,224,s.play?'Rain':'Paused',13,{c:'#fff',op:.55});
  if(s.vk>.01){const k=ease(s.vk),h=146*k,yb=C.Y-28-3-10*k,top=yb-h;o+=`<path d="${capsule(100,top,48,h)}" fill="rgba(255,255,255,.18)"/>`;const ih=Math.max(0,(h-8)*s.vol);if(k>.3)o+=`<path d="${capsule(104,yb-4-ih,40,ih)}" fill="${W(.88)}" fill-opacity="${(k-.3)/.7}"/>`}
  const B=C.X.map((x,i)=>({x,y:C.Y,r:s.R[i].r,fill:i===0&&s.vo?'rgba(255,255,255,.9)':'rgba(255,255,255,.18)'}));o+=foam(B,3);
  o+=ICON.spk(C.X[0],C.Y,s.vo?INK:'#fff')+(s.play?ICON.pause:ICON.play)(C.X[1],C.Y,'#fff')+ICON.next(C.X[2],C.Y,'#fff');return o}};

/* W08 · press, hold, bottle it */
COMP.Press={w:340,h:64,init(s){s.q=0;s.lab=s.el.dataset.l||'Begin tonight'},down(s){s.q=1;SND.drop(24)},up(s){s.q=.999;SND.soft()},leave(s){if(!s.down)s.q=s.q},
 move(s){s.el.style.cursor='pointer'},step(s){if(!s.down)s.q=lerp(s.q,0,.1)},
 draw(s){const q=s.q,w=336*(1-.035*q),h=58*(1-.09*q);return `<path d="${capsule(170-w/2,32-h/2,w,h)}" fill="${W(.94)}"/>`+tx(170,37,s.lab,16,{c:INK,w:500})}};
COMP.Hold={w:340,h:64,init(s){s.p=0;s.done=0;s.B=Array.from({length:9},(_,i)=>({x:10+i*40,y:32,r:0}))},
 move(s){s.el.style.cursor='pointer'},down(s){if(!s.done)SND.drop(30)},
 step(s,dt){if(s.done){if(s.t-s.done>2.6){s.done=0;s.p=0}}else if(s.down){s.p=Math.min(1,s.p+dt/1.4);if(s.p>=1){s.done=s.t;SND.chime()}}else s.p=Math.max(0,s.p-dt*.7);
  s.B.forEach((b,i)=>{const t=s.done?44:(s.p*9>i?40:0);b.r=calm(b,'r',t,.07,.6);b.y=32+Math.sin(s.t*1.4+i)*2})},
 draw(s){const d=capsule(2,3,336,58);let o=`<defs><clipPath id="hc"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${W(.1)}"/>`;
  const lab=s.done?'Set. No. 216 ships Dec 9':s.p>0?'Keep holding':'Hold to set your next bottle';
  o+=tx(170,37,lab,15,{c:'#fff'});const B=s.B.filter(b=>b.r>.5);if(B.length){const fm=foam(B.map(b=>({...b,fill:W(.94)})),2.4);o+=`<g clip-path="url(#hc)">${fm}</g><clipPath id="hf">${B.map(b=>`<path d="${b._d}"/>`).join('')}</clipPath><g clip-path="url(#hf)"><g clip-path="url(#hc)">${tx(170,37,lab,15,{c:INK})}</g></g>`}return o}};
COMP.Bag={w:640,h:300,init(s){s.n=0;s.B=F.map((f,i)=>({x:180+Math.cos(i*1.3)*40,y:150+Math.sin(i*1.3)*30,r:30,f,i,fly:-1}));s.bk=0;s.pr=0},
 onBtn(s){return s.px>380&&s.px<600&&s.py>200&&s.py<260},
 move(s){s.hb=COMP.Bag.onBtn(s);s.el.style.cursor=s.hb?'pointer':''},leave(s){s.hb=false},
 down(s){if(COMP.Bag.onBtn(s)){s.pr=1;SND.drop(24)}},
 up(s){if(s.pr&&COMP.Bag.onBtn(s)&&!s.go){s.go=s.t;s.B.forEach((b,i)=>b.fly=s.t+i*.07)}s.pr=0},
 step(s){s.B.forEach((b,i)=>{if(b.fly>0&&s.t>b.fly){const k=cl((s.t-b.fly)/.7,0,1),e=ease(k);if(b.sx==null){b.sx=b.x;b.sy=b.y}b.x=lerp(b.sx,592,e);b.y=lerp(b.sy,44,e)-Math.sin(e*Math.PI)*80;b.r=lerp(b.r,3,.2);if(k>=1&&!b.in){b.in=1;s.bk=1;if(i===F.length-1){s.n++;SND.pop(10)}}}else b.r=calm(b,'r',100*Math.sqrt(F[i][2]/100),.06,.6)});
  const free=s.B.filter(b=>b.fly<0);for(let k=0;k<3;k++)relax(free,{grav:.02,cx:180,cy:150,ov:.9});
  if(s.go&&s.t-s.go>1.6){s.go=0;s.B.forEach(b=>{b.fly=-1;b.in=0;b.sx=b.sy=null;b.x=180+Math.random()*10;b.y=150+Math.random()*10;b.r=2})}s.bk=lerp(s.bk,0,.06)},
 draw(s){let o=foam(s.B.filter(b=>b.fly<0).map(b=>({...b,img:fi(b.f,b.i),veil:.3,veilC:'#000'})),3);s.B.filter(b=>b.fly>0).forEach(b=>{o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${W(.9)}"/>`});
  o+=tx(380,110,'No. 215',28,{c:'#fff',w:300,a:'start'})+tx(380,140,'Silt · 200 ml · mixed for you',13,{c:'#fff',op:.55,a:'start'})+tx(380,180,'$38',18,{c:'#fff',a:'start'});
  const q=s.pr?1:0,w=220*(1-.035*q),h=56*(1-.09*q);o+=`<path d="${capsule(490-w/2,230-h/2,w,h)}" fill="${W(s.hb?1:.94)}"/>`+tx(490,235,'Bottle it',15,{c:INK,w:500});
  o+=ICON.bag(592,44,'#fff');if(s.n){const r=10+5*s.bk;o+=`<circle cx="606" cy="34" r="${r}" fill="#fff"/>`+tx(606,38,s.n,11,{c:INK,w:500})}return o}};

/* W09 · tab bar */
const TABS=[['Tonight','moon'],['Bottle','bottle'],['You','you']];
COMP.Tabs={w:340,h:76,init(s){s.sel=0;s.hv=-1;s.I=TABS.map((t,i)=>({w:i?52:52+tw(t[0],14)+10}));s.X=[];s.bd=0},
 move(s){s.hv=-1;s.X.forEach((x,i)=>{if(s.px>x&&s.px<x+s.I[i].w)s.hv=i});s.el.style.cursor=s.hv>=0?'pointer':''},leave(s){s.hv=-1},
 down(s){if(s.hv>=0&&s.hv!==s.sel){s.sel=s.hv;SND.drop(16)}},
 step(s){s.I.forEach((it,i)=>{it.w=calm(it,'w',i===s.sel?52+tw(TABS[i][0],14)+10:52,.07,.62)});const tot=s.I.reduce((a,b)=>a+b.w,0)+8;let x=170-tot/2;s.X=s.I.map(it=>{const r=x;x+=it.w+4;return r})},
 draw(s){const tot=s.I.reduce((a,b)=>a+b.w,0)+8+12,x0=170-tot/2+0;let o=`<path d="${capsule(170-tot/2-2,6,tot+4,64)}" fill="#1e1e1c"/>`;
  s.I.forEach((it,i)=>{const x=s.X[i],on=i===s.sel;if(on||i===s.hv)o+=`<path d="${capsule(x,12,it.w,52)}" fill="${W(on?.15:.06)}"/>`;o+=ICON[TABS[i][1]](x+26,38,on?'#fff':W(.55));
   if(it.w>70)o+=`<g opacity="${cl((it.w-70)/30,0,1)}">${tx(x+46,43,TABS[i][0],14,{c:'#fff',a:'start'})}</g>`;
   if(i===1){const k=(Math.sin(cl(s.t-.6,0,1.2)/1.2*Math.PI))*.25;o+=`<circle cx="${x+36}" cy="24" r="${8*(1+k)}" fill="#fff"/>`+tx(x+36,27.5,'3',10,{c:INK,w:500})}});return o}};

document.querySelectorAll('[data-a]').forEach(el=>mount(el,COMP[el.dataset.a],{fit:true}));

/* W10 · name the bottle (HTML input that grows like a label bubble) */
document.querySelectorAll('.namer').forEach(nm=>{const inp=nm.querySelector('input'),msg=nm.querySelector('.msg'),btn=nm.querySelector('button');
 const fit=()=>{inp.style.width=Math.max(120,tw(inp.value||inp.placeholder,18)+48)+'px'};fit();
 let last='';inp.addEventListener('input',()=>{inp.classList.remove('err');msg.textContent='';if(inp.value.length>last.length)SND.tick();last=inp.value;fit()});
 inp.addEventListener('keydown',e=>{if(e.key.length===1&&inp.value.length>=18&&inp.selectionStart===inp.selectionEnd){inp.classList.remove('full');void inp.offsetWidth;inp.classList.add('full');msg.textContent='18 letters fit on a label.'}if(e.key==='Enter')btn.click()});
 btn.onclick=()=>{if(!inp.value.trim()){inp.classList.add('err');msg.textContent='Your bottle needs a name.';SND.soft();return}msg.textContent=`Printed on No. 215 · “${inp.value.trim()}”`;SND.chime()}});
}
