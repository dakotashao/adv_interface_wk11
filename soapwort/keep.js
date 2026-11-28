{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,ac,ING,imgOf,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const FAMN={herb:'Leaf',tide:'Kelp',clay:'Silt',bloom:'Petal'};
const ABOUT={Soapwort:'The root that lathers on its own. The base of every bottle.',Calendula:'Marigold petals. Soothes skin that feels raw.',Nettle:'Balances oil without stripping.',
 Chamomile:'Calms redness and itch.','Sea kelp':'Holds water in the skin.', 'Sea salt':'Clears pores, lifts dull skin.',Spirulina:'Algae that brightens a tired face.',
 Kaolin:'White clay. Draws out oil gently.',Rhassoul:'Moroccan clay. Softens rough patches.',Charcoal:'Deep clean for congested pores.',Rose:'Petal water. Calms and scents.',
 Neroli:'Orange blossom. Lifts the scent and the mood.',Lavender:'Petal oil for the last ten minutes before sleep.'};
const GROUP={fragrance:['Lavender','Neroli','Rose'],scent:['Lavender','Neroli','Rose'],'essential':['Lavender','Neroli','Rose'],perfume:['Lavender','Neroli','Rose'],
 flowers:['Rose','Neroli','Lavender','Calendula','Chamomile'],clay:['Kaolin','Rhassoul','Charcoal'],seaweed:['Sea kelp','Spirulina'],algae:['Sea kelp','Spirulina'],
 salt:['Sea salt'],daisy:['Calendula','Chamomile'],ragweed:['Calendula','Chamomile']};
const NEVER=['alcohol','paraben','parabens','sulfate','sulfates','sls','silicone','silicones','mineral oil','phthalate','phthalates','microplastic','microplastics','dye','dyes'];
const MY={Soapwort:30,'Sea kelp':25,Kaolin:20,Rose:15,Calendula:10};
const FAM_ORDER={herb:['Soapwort','Calendula','Chamomile','Nettle'],tide:['Sea kelp','Spirulina','Sea salt'],clay:['Kaolin','Rhassoul','Charcoal'],bloom:['Rose','Neroli','Lavender']};
const G=n=>ING.find(g=>g.n===n);
const FW=600,FX=24,FY=28,FH=56;
let UID=0;

/* ---------- shared field ---------- */
function base(s,mode){s.uid=UID++;s.mode=mode;s.cur='';s.focus=0;s.tok=[];
 const inp=s.el.parentElement.querySelector('input');s.inp=inp;
 inp.addEventListener('focus',()=>{s.focus=1});inp.addEventListener('blur',()=>{s.focus=0});
 inp.addEventListener('input',()=>{s.cur=inp.value.toLowerCase();s.sel=0;s.opened=null;SND.tick()});
 inp.addEventListener('keydown',e=>{COMP[s.C].key&&COMP[s.C].key(s,e)})}
const live=s=>s.tok.filter(t=>!t.dead);
function layoutTokens(s){let x=FX+46;s.tok.forEach(t=>{const w=tw(t.w,15)+30;t.tx=x;t.w0=w;if(!t.dead)x+=w+8});s.cx_=x}
function stepTokens(s){layoutTokens(s);s.tok.forEach(t=>{t.x=t.x==null?t.tx:lerp(t.x,t.tx,.25);t.k=calm(t,'k',t.dead?0:1,.07,.55)});s.tok=s.tok.filter(t=>!(t.dead&&t.k<.03&&s.t-t.dead>.3))}
function field(s,ph){const f=go(s,'fo',s.focus?1:0,.15),sh=Math.sin(s.t*38)*7*Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0),cy=FY+FH/2;
 let o=`<path d="${capsule(FX+sh,FY,FW-FX*2,FH)}" fill="${W(.08+.05*f)}"/>`;
 if(f>.02)o+=`<path d="${capsule(FX+.5+sh,FY+.5,FW-FX*2-1,FH-1)}" fill="none" stroke="${W(.2*f)}"/>`;
 o+=`<g transform="translate(${FX+22+sh},${cy-8})" opacity="${.45+.3*f}"><circle cx="7" cy="7" r="5.2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
 s.tok.forEach(t=>{if(t.k<.02)return;const k=t.k,w=t.w0*k,hh=34*(.5+.5*k),x=t.x+sh+(t.w0-w)/2,hv=s.htk===t;
  o+=`<path d="${capsule(x,cy-hh/2,w,hh)}" fill="${W(hv?.3:.16)}" fill-opacity="${k}"/>`;
  if(k>.5){o+=tx(t.x+sh+t.w0/2-(hv?6:0),cy+5,t.w,15,{c:'#fff',op:(k-.5)*2});if(hv)o+=tx(t.x+sh+t.w0-14,cy+5,'×',13,{c:'#fff',op:.7})}});
 const x0=(s.tok.length?s.cx_:FX+46)+sh;if(s.cur)o+=tx(x0,cy+6,s.cur,17,{c:'#fff',a:'start'});
 const cw=s.cur?tw(s.cur,17):0;if(s.focus&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${x0+cw+1}" y="${cy-11}" width="1.6" height="22" fill="#fff"/>`;
 if(!s.cur&&!live(s).length&&!s.focus)o+=tx(x0,cy+6,ph,17,{c:'#fff',op:.42,a:'start'});
 if(s.cur||s.opened!=null)o+=`<circle cx="${FW-FX-28+sh}" cy="${cy}" r="14" fill="${W(.13)}"/>`+tx(FW-FX-28+sh,cy+5,'×',15,{c:'#fff',op:.8});
 return o}
const onField=s=>s.py>FY-6&&s.py<FY+FH+6&&s.px>FX&&s.px<FW-FX;
function clearField(s){s.cur='';s.inp.value='';s.opened=null;SND.soft()}
function fieldDown(s){if(!onField(s))return false;if(s.px>FW-FX-46&&(s.cur||s.opened!=null)){clearField(s)}
 s.inp.focus();setTimeout(()=>s.inp.focus(),0);return true}
function label(b,op=1){if(b.r<24)return'';return tx(b.x,b.y+4,b.g.n,Math.max(11,Math.min(15,b.r*.26)),{c:'#fff',op:.95*op*(b.op??1)})}

/* ---------- 1 · Look it up: what is this, and is it in my bottle ---------- */
function look(q){q=q.trim();if(!q)return{M:[],kind:'none'};
 if(NEVER.some(n=>n.startsWith(q)&&q.length>2))return{M:[],kind:'never',w:NEVER.find(n=>n.startsWith(q))};
 const byName=ING.filter(g=>g.n.toLowerCase().startsWith(q)||g.n.toLowerCase().split(' ').some(p=>p.startsWith(q)));
 if(byName.length)return{M:byName,kind:'name'};
 const grp=Object.keys(GROUP).find(k=>k.startsWith(q)&&q.length>2);if(grp)return{M:GROUP[grp].map(G),kind:'group',w:grp};
 const byDo=q.length>2?ING.filter(g=>(ABOUT[g.n]+' '+g.d).toLowerCase().includes(q)):[];if(byDo.length)return{M:byDo,kind:'does'};
 return{M:[],kind:q.length>2?'miss':'none'}}
COMP.LU={w:FW,h:640,init(s){s.C='LU';s.v=s.el.dataset.v||'sink';base(s,'L');s.B=ING.map((g,i)=>({x:300+Math.cos(i*2.4)*70,y:330+Math.sin(i*2.4)*60,r:0,g,i,op:1}));s.opened=null;s.hi=-1;s.sel=0},
 key(s,e){const R=look(s.cur);if(e.key==='Enter'){if(R.M.length){COMP.LU.open(s,R.M[s.sel%R.M.length].n)}else if(s.cur.trim()){s.st=s.t;SND.soft()}e.preventDefault()}
  if(e.key==='ArrowDown'||e.key==='ArrowRight'&&s.inp.selectionStart===s.inp.value.length){if(R.M.length>1){s.sel=(s.sel+1)%R.M.length;e.preventDefault()}}
  if(e.key==='ArrowUp'){if(R.M.length>1){s.sel=(s.sel-1+R.M.length)%R.M.length;e.preventDefault()}}
  if(e.key==='Escape'){clearField(s)}},
 open(s,n){s.opened=n;s.ot=s.t;s.inp.value=n;s.cur=n.toLowerCase();SND.drop(30)},
 move(s){s.hi=hit(s.B.filter(b=>b.r>8),s.px,s.py);if(s.hi>=0)s.hi=s.B.filter(b=>b.r>8)[s.hi].i;s.el.style.cursor=onField(s)?'text':s.hi>=0?'pointer':''},leave(s){s.hi=-1},
 down(s){if(fieldDown(s))return;if(s.hi>=0){const n=s.B[s.hi].g.n;if(s.opened===n){clearField(s)}else COMP.LU.open(s,n)}},up(){},
 step(s){const R=s.opened?{M:[G(s.opened)],kind:'open'}:look(s.cur);s.R=R;const n=R.M.length;const hits=R.M.map(g=>g.n);let mi=0,ni=0;const N=s.B.length-n;
  s.B.forEach(b=>{const ok=hits.includes(b.g.n);let tr,ax=null,ay=null,op=1;
   const away=()=>{if(s.v==='drift'){const a=ni/Math.max(1,N)*Math.PI*2+.4;ax=300+Math.cos(a)*262;ay=350+Math.sin(a)*238;tr=13;op=.34}else{ax=300+(ni-(N-1)/2)*(s.opened?24:30);ay=604;tr=s.opened?10:12;op=s.opened?.28:.26}ni++};
   if(s.opened){if(ok){tr=96;ax=150;ay=280}else away()}
   else if(R.kind==='none'){tr=b.i===s.hi?38:33;if(MY[b.g.n]!=null)tr+=4}
   else if(ok){tr=n===1?76:n<=3?60:n<=5?50:40;const on=mi===s.sel%n;if(n>1&&on)tr+=6;if(b.i===s.hi)tr+=4;ax=300+(mi-(n-1)/2)*Math.min(tr*2.08,540/Math.max(1,n-1)||0);ay=260;mi++}
   else away();
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=go(b,'op',op,.08)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.032,cx:300,cy:330,ov:.9});clampRect(s.B,8,592,FY+FH+20,632)},
 draw(s){const R=s.R||{M:[],kind:'none'};let o='';
  o+=foam(s.B.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.18:.36,veilC:'#000',op:b.op})),3);
  const n=R.M.length;
  s.B.forEach(b=>{if(b.r<24)return;o+=label(b);if(MY[b.g.n]!=null&&!s.opened&&b.op>.6)o+=`<circle cx="${b.x+b.r*.62}" cy="${b.y-b.r*.62}" r="4" fill="#fff" fill-opacity="${.85*b.op}"/>`;
   if(n>1&&!s.opened&&R.M[s.sel%n]===b.g)o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r+5}" fill="none" stroke="${W(.55)}" stroke-width="1.4"/>`});
  if(R.kind==='none'&&!s.opened){o+=`<circle cx="214" cy="${FY+FH+44}" r="4" fill="#fff" fill-opacity=".85"/>`+tx(226,FY+FH+48,'in your bottle, No. 215',13,{c:'#fff',op:.5,a:'start'})}
  if(s.opened){const g=G(s.opened),a=cl((s.t-s.ot-.15)/.4,0,1),X=270,Y=210+10*(1-a);const pc=MY[g.n];
   o+=tx(X,Y,g.n,34,{c:'#fff',op:a,a:'start'})+tx(X,Y+28,`${FAMN[g.l]} · ${g.d}`,14,{c:'#fff',op:.5*a,a:'start'});
   const words=ABOUT[g.n].split(' ');let line='',ly=Y+70;const lines=[];words.forEach(w=>{if(tw(line+' '+w,16)>290){lines.push(line);line=w}else line=line?line+' '+w:w});lines.push(line);
   lines.forEach((l,i)=>{o+=tx(X,ly+i*24,l,16,{c:'#fff',op:.86*a,a:'start'})});ly+=lines.length*24+18;
   const t=pc!=null?`In your bottle · ${pc}%`:'Not in your bottle';const w=tw(t,13)+30;
   o+=`<path d="${capsule(X,ly,w,32)}" fill="${pc!=null?W(.92):W(.1)}" fill-opacity="${a}"/>`+tx(X+w/2,ly+21,t,13,{c:pc!=null?INK:'#fff',op:a})}
  if(R.kind==='never'){o+=tx(300,250,'Never in Soapwort.',24,{c:'#fff',op:.92})+tx(300,280,`No ${R.w}, in any bottle.`,15,{c:'#fff',op:.5})}
  if(R.kind==='miss'){o+=tx(300,250,'We don’t use that.',22,{c:'#fff',op:.85})+tx(300,278,'Everything we grow is below.',14,{c:'#fff',op:.45})}
  if(R.kind==='group'&&!s.opened)o+=tx(300,170,`${R.w} — ${n} in our garden`,13,{c:'#fff',op:.5});
  if(R.kind==='does'&&!s.opened)o+=tx(300,170,`${n} that ${s.cur.trim()}`,13,{c:'#fff',op:.5});
  o+=field(s,'Look up an ingredient');return o}};

/* ---------- 2 · Keep out: what you type never goes into a bottle ---------- */
function bottlePath(B){const{cx,y,nw,nh,bw,bh}=B,sy=y+nh,by=sy+46,Y2=by+bh,r=44,L=cx-bw/2,R=cx+bw/2;
 return `M${cx-nw/2},${y}H${cx+nw/2}V${sy}C${cx+nw/2},${sy+26} ${R},${sy+8} ${R},${by}V${Y2-r}A${r},${r} 0 0 1 ${R-r},${Y2}H${L+r}A${r},${r} 0 0 1 ${L},${Y2-r}V${by}C${L},${sy+8} ${cx-nw/2},${sy+26} ${cx-nw/2},${sy}Z`}
function formula(out){const F={};Object.entries(MY).forEach(([n,p])=>{if(!out.has(n)){F[n]=(F[n]||0)+p;return}
  const g=G(n),alt=FAM_ORDER[g.l].find(m=>!out.has(m)&&!(m in MY)&&!(m in F));if(alt)F[alt]=(F[alt]||0)+p;else F.__left=(F.__left||0)+p});
 const left=F.__left||0;delete F.__left;const keys=Object.keys(F);if(left&&keys.length){const tot=keys.reduce((a,k)=>a+F[k],0);keys.forEach(k=>F[k]=Math.round(F[k]+left*F[k]/tot))}
 const err=100-Object.values(F).reduce((a,b)=>a+b,0);if(keys.length)F[keys[0]]+=err;return F}
function kwFor(q){q=q.trim();if(q.length<2)return[];const names=ING.filter(g=>g.n.toLowerCase().startsWith(q)||g.n.toLowerCase().split(' ').some(p=>p.startsWith(q))).map(g=>({t:g.n,list:[g.n]}));
 const grps=q.length>2?Object.keys(GROUP).filter(k=>k.startsWith(q)).map(k=>({t:k,list:GROUP[k]})):[];return[...grps,...names].slice(0,4)}
COMP.KO={w:FW,h:640,init(s){s.C='KO';base(s,'K');s.out=new Set();s.Bt={cx:300,y:180,nw:84,nh:28,bw:290,bh:240};
  s.B=ING.map((g,i)=>({x:300,y:420,r:0,g,i,op:1}));s.S=[];s.sel=0;s.hi=-1;s.msg=null},
 add(s,c){const list=c.list.filter(n=>!s.out.has(n));if(!list.length){s.msg={t:'Already kept out.',at:s.t};return}
  list.forEach(n=>{s.out.add(n);const b=s.B.find(b=>b.g.n===n);b.kick=s.t});s.tok.push({w:c.t.toLowerCase()===list[0].toLowerCase()&&list.length===1?list[0]:c.t,list,k:0});
  s.inp.value='';s.cur='';SND.pop(24);s.msg=null},
 drop(s,t){t.dead=s.t;t.list.forEach(n=>{if(!s.tok.some(o=>o!==t&&!o.dead&&o.list.includes(n)))s.out.delete(n)});SND.drop(24)},
 key(s,e){const L=s.S.filter(x=>!x.dead);
  if(e.key==='Enter'){const q=s.cur.trim();if(L.length)COMP.KO.add(s,L[s.sel%L.length]);else if(q){if(NEVER.some(n=>n.startsWith(q)))s.msg={t:`No ${NEVER.find(n=>n.startsWith(q))} in any Soapwort bottle, ever.`,at:s.t};else{s.msg={t:`None of ours contain ${q}.`,at:s.t};s.st=s.t}s.inp.value='';s.cur='';SND.soft()}e.preventDefault()}
  if((e.key==='ArrowDown'||e.key==='ArrowRight'&&s.inp.selectionStart===s.inp.value.length||e.key==='Tab')&&L.length>1){s.sel=(s.sel+1)%L.length;e.preventDefault()}
  if(e.key==='ArrowUp'&&L.length>1){s.sel=(s.sel-1+L.length)%L.length;e.preventDefault()}
  if(e.key==='Backspace'&&!s.inp.value){const t=[...s.tok].reverse().find(t=>!t.dead);if(t){COMP.KO.drop(s,t);e.preventDefault()}}},
 move(s){s.htk=onField(s)?live(s).find(t=>s.px>t.x&&s.px<t.x+t.w0):null;s.hs=s.S.findIndex(b=>!b.dead&&Math.hypot(b.x-s.px,b.y-s.py)<b.r);
  const v=s.B.filter(b=>b.r>6);const h=hit(v,s.px,s.py);s.hi=h>=0?v[h].i:-1;s.el.style.cursor=s.htk||s.hs>=0||(s.hi>=0)?'pointer':onField(s)?'text':''},
 leave(s){s.htk=null;s.hs=-1;s.hi=-1},
 down(s){if(s.htk){COMP.KO.drop(s,s.htk);s.htk=null;s.inp.focus();setTimeout(()=>s.inp.focus(),0);return}if(s.hs>=0){COMP.KO.add(s,s.S[s.hs]);s.inp.focus();return}if(fieldDown(s))return;
  if(s.hi>=0){const b=s.B[s.hi];if(s.out.has(b.g.n)){const t=live(s).find(t=>t.list.includes(b.g.n));if(t)COMP.KO.drop(s,t)}else{COMP.KO.add(s,{t:b.g.n,list:[b.g.n]})}}},up(){},
 step(s){stepTokens(s);const want=kwFor(s.cur);
  s.S.forEach(b=>{if(!want.some(w=>w.t===b.t))b.dead=b.dead||s.t});want.forEach((w,i)=>{let b=s.S.find(b=>b.t===w.t&&!b.dead);if(!b){b={...w,x:(s.tok.length?s.cx_:FX+46)+tw(s.cur,17),y:FY+FH,r:0};s.S.push(b)}b.idx=i});
  const L=s.S.filter(b=>!b.dead);if(s.sel>=L.length)s.sel=0;const x0=cl((s.tok.length?s.cx_:FX+46)+tw(s.cur,17)-20,70,FW-70-(L.length-1)*104);
  s.S.forEach(b=>{const tr=b.dead?0:(L.indexOf(b)===s.sel?38:33)+(b.list.length>1?4:0);b.r=calm(b,'r',tr,.07,.55);if(!b.dead){b.x=lerp(b.x,x0+b.idx*104,.16);b.y=lerp(b.y,FY+FH+54+(b.idx%2)*12,.16)}});
  s.S=s.S.filter(b=>!(b.dead&&b.r<.6));
  const F=formula(s.out);s.F=F;const Bt=s.Bt,by=Bt.y+Bt.nh+46,body={x0:Bt.cx-Bt.bw/2+8,x1:Bt.cx+Bt.bw/2-8,y0:by-18,y1:by+Bt.bh-8},cy=by+Bt.bh*.55;
  const area=(Bt.bw-16)*(Bt.bh+30),outs=ING.filter(g=>s.out.has(g.n));
  s.B.forEach(b=>{const n=b.g.n,inB=n in F,o=s.out.has(n);const was=b.inB;b.inB=inB;
   if(inB){if(!was&&b.r<2){b.x=Bt.cx+(Math.random()-.5)*30;b.y=Bt.y+4}const r=Math.max(24,Math.sqrt(.6*area*F[n]/100/Math.PI));b.ax=Bt.cx;b.ay=cy;b.r=calm(b,'r',r+(b.i===s.hi?4:0),.06,.6);b.op=1;b.zone='in'}
   else if(o){const j=outs.findIndex(g=>g.n===n);b.ax=300+(j-(outs.length-1)/2)*58;b.ay=600;
    if(b.zone==='in'){b.zone='rise';b.rt=s.t}else if(b.zone!=='rise'){b.zone='out'}if(b.zone==='rise'){b.ax=Bt.cx;b.ay=Bt.y-30;if(s.t-b.rt>.45)b.zone='out'}
    b.r=calm(b,'r',b.zone==='rise'?18:(b.i===s.hi?26:22),.06,.6);b.op=go(b,'op',.55,.1)}
   else{b.r=calm(b,'r',0,.07,.6);b.zone=null}});
  const inn=s.B.filter(b=>b.inB),oo=s.B.filter(b=>!b.inB&&s.out.has(b.g.n));
  for(let k=0;k<3;k++){relax(inn,{grav:.05,cx:Bt.cx,cy,ov:.92});relax(oo,{grav:.06,ov:.9})}clampRect(inn,body.x0,body.x1,body.y0,body.y1);
  oo.forEach(b=>{if(b.zone==='rise'){b.x=lerp(b.x,Bt.cx,.18);b.y=lerp(b.y,Bt.y-30,.14)}})},
 draw(s){let o='';const Bt=s.Bt,d=bottlePath(Bt),id='ko'+s.uid,F=s.F||{};
  o+=`<path d="${d}" fill="${W(.035)}"/><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">`;
  const inn=s.B.filter(b=>b.inB&&b.r>.5);o+=foam(inn.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.22:.38,veilC:'#000'})),3);
  inn.forEach(b=>{if(b.r>26){o+=tx(b.x,b.y-1,b.g.n,Math.max(11,Math.min(14,b.r*.26)),{c:'#fff',op:.95});if(b.r>34)o+=tx(b.x,b.y+16,F[b.g.n]+'%',12,{c:'#fff',op:.75})}});
  o+=`</g><path d="${d}" fill="none" stroke="${W(.22)}" stroke-width="1.2"/><path d="${capsule(Bt.cx-Bt.nw/2-6,Bt.y-18,Bt.nw+12,20)}" fill="${W(.2)}"/>`;
  const Y2=Bt.y+Bt.nh+46+Bt.bh;o+=tx(Bt.cx,Y2+26,`No. 215 · ${Object.keys(F).length} ingredients`,13,{c:'#fff',op:.5});
  const oo=s.B.filter(b=>!b.inB&&s.out.has(b.g.n)&&b.r>.5);
  if(oo.some(b=>b.zone==='out'))o+=tx(300,570,'Never in my bottles',12,{c:'#fff',op:.45});
  oo.forEach(b=>{o+=`<defs><clipPath id="c${id}${b.i}"><circle cx="${b.x}" cy="${b.y}" r="${b.r}"/></clipPath></defs>`;
   o+=foam([{...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.3:.55,veilC:'#000'}],0);
   if(b.zone==='out')o+=`<path d="M${b.x-b.r*.7},${b.y+b.r*.7}L${b.x+b.r*.7},${b.y-b.r*.7}" stroke="#fff" stroke-opacity="${b.i===s.hi?.9:.6}" stroke-width="1.4"/>`});
  oo.forEach(b=>{if(b.zone==='out'&&b.i===s.hi)o+=tx(b.x,b.y-b.r-10,`${b.g.n} · put back`,12,{c:'#fff',op:.8})});
  const L=s.S.filter(b=>!b.dead);
  s.S.forEach(b=>{if(b.r<1)return;const on=L.indexOf(b)===s.sel&&!b.dead,hv=s.S.indexOf(b)===s.hs;
   o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${on||hv?W(.92):W(.12)}"/>`;
   if(b.r>20){const k=cl((b.r-20)/10,0,1);o+=tx(b.x,b.y+(b.list.length>1?-1:4),b.t,13,{c:on||hv?INK:'#fff',op:k});if(b.list.length>1)o+=tx(b.x,b.y+14,`${b.list.length}`,10,{c:on||hv?INK:'#fff',op:.55*k})}});
  if(s.msg){const a=cl((s.t-s.msg.at)/.25,0,1)*cl((3.2-(s.t-s.msg.at))/.5,0,1);if(a>0)o+=tx(300,FY+FH+40,s.msg.t,14,{c:'#fff',op:.7*a})}
  o+=field(s,'Keep out of my bottles');return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
