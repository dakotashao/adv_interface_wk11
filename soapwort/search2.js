{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,ac,ING,imgOf,capsule}=window.SW;
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const FAM={herb:'leaf',tide:'kelp',clay:'silt',bloom:'petal'};
const TAGS={Soapwort:'gentle clean lather',Calendula:'soothing calm dry',Nettle:'oily balance',Chamomile:'calm soothing sleep',
 'Sea kelp':'hydrating dry','Sea salt':'oily clean clarify',Spirulina:'glow bright',Kaolin:'oily clean pores',Rhassoul:'dry soft',
 Charcoal:'clean pores oily',Rose:'calm redness soothing',Neroli:'glow bright lift',Lavender:'sleep rest calm'};
const words=g=>(g.n+' '+g.d+' '+FAM[g.l]+' '+TAGS[g.n]).toLowerCase();
const m=(g,w)=>!!w&&words(g).split(/\s+/).some(x=>x.startsWith(w));
const VOCAB=[...new Set(ING.flatMap(g=>(FAM[g.l]+' '+TAGS[g.n]).split(/\s+/)))].filter(x=>x.length>2);
const FW=600,FX=24,FY=28,FH=56;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

/* a soft neck between a point on the field edge and a bubble (metaball bridge) */
function neck(x0,y0,b,w0,k){if(k<.02)return'';const a=Math.atan2(b.y-y0,b.x-x0),sp=.9;
 const l1={x:b.x+Math.cos(a+Math.PI-sp)*b.r,y:b.y+Math.sin(a+Math.PI-sp)*b.r},l2={x:b.x+Math.cos(a+Math.PI+sp)*b.r,y:b.y+Math.sin(a+Math.PI+sp)*b.r};
 const hw=w0*k/2,p1={x:x0-hw,y:y0},p2={x:x0+hw,y:y0},mx=(x0+b.x)/2,my=(y0+b.y)/2;
 const pull=.55;const c1={x:lerp(mx,(p1.x+l2.x)/2,pull)-6*k,y:my},c2={x:lerp(mx,(p2.x+l1.x)/2,pull)+6*k,y:my};
 const [L,R]=l1.x<l2.x?[l1,l2]:[l2,l1];
 return `M${p1.x},${p1.y}Q${c1.x},${c1.y} ${L.x},${L.y}L${R.x},${R.y}Q${c2.x},${c2.y} ${p2.x},${p2.y}Z`}

function base(s){
 s.B=ING.map((g,i)=>({x:300+Math.cos(i*2.4)*80,y:300+Math.sin(i*2.4)*60,r:0,g,i,op:1}));
 s.tok=[];s.cur='';s.focus=0;s.fo=0;s.hi=-1;s.shake=0;s.flat=0;
 const box=s.el.parentElement,inp=box.querySelector('input');s.inp=inp;
 inp.addEventListener('focus',()=>{s.focus=1});inp.addEventListener('blur',()=>{s.focus=0});
 inp.addEventListener('input',()=>{const v=inp.value;
  if(s.mode!=='B'&&/[\s,]$/.test(v)){const w=v.trim().toLowerCase();inp.value='';s.cur='';if(w)COMP[s.C].commit(s,w);return}
  s.cur=v.toLowerCase().trimStart();s.sel=0;SND.tick()});
 inp.addEventListener('keydown',e=>{
  if(e.key==='Backspace'&&!inp.value&&s.tok.length){const t=s.tok.find(t=>!t.dead&&t===[...s.tok].reverse().find(q=>!q.dead));if(t){t.dead=s.t;SND.pop(12)}e.preventDefault()}
  if(COMP[s.C].key)COMP[s.C].key(s,e)});
}
function live(s){return s.tok.filter(t=>!t.dead)}
function layoutTokens(s){let x=FX+46;s.tok.forEach(t=>{const w=tw(t.w,15)+30;t.tx=x;t.w0=w;if(!t.dead)x+=w+8});s.cx_=x;}
function stepTokens(s){layoutTokens(s);s.tok.forEach(t=>{t.x=t.x==null?t.tx:lerp(t.x,t.tx,.25);t.k=calm(t,'k',t.dead?0:1,.07,.55)});s.tok=s.tok.filter(t=>!(t.dead&&t.k<.03&&s.t-t.dead>.3))}
function field(s,o={}){
 const f=go(s,'fo',s.focus?1:0,.15),sh=Math.sin(s.t*38)*8*s.shake,fl=s.flat;
 const h=FH-10*fl,y=FY+(FH-h)/2,x=FX+sh;let out=`<path d="${capsule(x,y,FW-FX*2,h)}" fill="${W(.08+.06*f)}"/>`;
 if(f>.02)out+=`<path d="${capsule(x+.5,y+.5,FW-FX*2-1,h-1)}" fill="none" stroke="${W(.22*f)}"/>`;
 out+=`<g transform="translate(${x+22},${FY+FH/2-8})" opacity="${.45+.3*f}"><circle cx="7" cy="7" r="5.2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
 s.tok.forEach(t=>{if(t.k<.02)return;const k=t.k,w=t.w0*k,hh=34*(.5+.5*k),cy=FY+FH/2;const n=s.B.filter(b=>m(b.g,t.w)).length;
  out+=`<path d="${capsule(t.x+sh+(t.w0-w)/2,cy-hh/2,w,hh)}" fill="${n?W(.9):W(.22)}" fill-opacity="${k}"/>`;
  if(k>.5)out+=tx(t.x+sh+t.w0/2,cy+5,t.w,15,{c:n?INK:'#fff',op:(k-.5)*2})});
 const cx=s.cx_+sh;
 if(s.cur)out+=tx(cx,FY+FH/2+6,s.cur,17,{c:'#fff',a:'start'});
 const cw=s.cur?tw(s.cur,17):0;
 if(s.focus&&Math.sin(s.t*6.5)>-.2)out+=`<rect x="${cx+cw+1}" y="${FY+FH/2-11}" width="1.6" height="22" fill="#fff"/>`;
 if(!s.cur&&!live(s).length&&!s.focus)out+=tx(cx,FY+FH/2+6,o.ph||'Search, or try “calm”',17,{c:'#fff',op:.4,a:'start'});
 if(live(s).length||s.cur){const k=s.ck=go(s,'ck',1,.2);out+=`<circle cx="${FW-FX-28+sh}" cy="${FY+FH/2}" r="${14*k}" fill="${W(.14)}"/>`+tx(FW-FX-28+sh,FY+FH/2+5,'×',15,{c:'#fff',op:k})}else s.ck=0;
 return out}
function onField(s){return s.py>FY-6&&s.py<FY+FH+6&&s.px>FX&&s.px<FW-FX}
function fieldDown(s){if(!onField(s))return false;
 if(s.px>FW-FX-46&&(live(s).length||s.cur)){s.tok.forEach(t=>{if(!t.dead)t.dead=s.t});s.cur='';s.inp.value='';SND.soft();s.inp.focus();return true}
 const t=live(s).find(t=>s.px>t.x&&s.px<t.x+t.w0);if(t){t.dead=s.t;SND.pop(12)}
 s.inp.focus();setTimeout(()=>s.inp.focus(),0);return true}
function bubbles(s,veilOf){let o=foam(s.B.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:veilOf?veilOf(b):(b.i===s.hi?.16:.36),veilC:'#000',op:b.op})),3);
 s.B.forEach(b=>{if(b.r>24)o+=tx(b.x,b.y+4,b.g.n,Math.max(10,b.r*.27),{c:'#fff',op:.92*b.op})});return o}

/* A · every word becomes a bubble; what it finds gathers under it */
COMP.SA={w:FW,h:520,init(s){s.C='SA';s.mode='A';base(s)},
 commit(s,w){if(live(s).length>=4||live(s).some(t=>t.w===w))return;s.tok.push({w,k:0,born:s.t});const n=s.B.filter(b=>m(b.g,w)).length;n?SND.drop(26):SND.soft()},
 move(s){s.hi=hit(s.B,s.px,s.py);s.el.style.cursor=onField(s)?'text':s.hi>=0?'pointer':''},leave(s){s.hi=-1},
 down(s){if(fieldDown(s))return;if(s.hi>=0){const g=s.B[s.hi].g;COMP.SA.commit(s,g.n.toLowerCase().split(' ')[0])}},up(){},
 step(s){stepTokens(s);const T=live(s),ghost=s.cur.length>1?{w:s.cur.trim(),x:s.cx_,w0:tw(s.cur,17),ax:s.gax}:null;const all=ghost?[...T,ghost]:T;all.forEach((t,k)=>{const tgt=all.length===1?300:110+k*(380/(all.length-1));t.ax=t.ax==null?tgt:lerp(t.ax,tgt,.08)});if(ghost)s.gax=ghost.ax;
  s.B.forEach(b=>{const hits=all.filter(t=>m(b.g,t.w));let tr,ax=null,ay=null,op=1;
   if(!all.length){tr=b.i===s.hi?36:31}
   else if(hits.length){const n=s.B.filter(q=>all.some(t=>m(q.g,t.w))).length;tr=(n<=3?60:n<=6?48:38)*(hits.includes(ghost)&&hits.length===1?.86:1);if(b.i===s.hi)tr+=5;
    ax=hits.reduce((a,t)=>a+t.ax,0)/hits.length;ay=hits.length>1?300:250}
   else{tr=11;op=.32;const R=s.B.filter(q=>!all.some(t=>m(q.g,t.w))),j=R.indexOf(b);ax=300+(j-(R.length-1)/2)*26;ay=492}
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=go(b,'op',op,.08)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.03,cx:300,cy:all.length?260:300,ov:.9});clampRect(s.B,8,592,FY+FH+16,512)},
 draw(s){let o='';const T=live(s);
  T.forEach(t=>{const M=s.B.filter(b=>m(b.g,t.w)&&b.op>.6);if(!M.length||t.k<.3)return;const cx=M.reduce((a,b)=>a+b.x,0)/M.length,cy=M.reduce((a,b)=>a+b.y,0)/M.length;
   const x0=t.x+t.w0/2,y0=FY+FH/2+17;o+=`<path d="M${x0},${y0}C${x0},${y0+60} ${cx},${cy-110} ${cx},${cy}" fill="none" stroke="${W(.16*t.k)}" stroke-width="2" stroke-linecap="round"/>`});
  o+=bubbles(s)+field(s);return o}};

/* B · suggestions bud off the field while you type */
COMP.SB={w:FW,h:520,init(s){s.C='SB';s.mode='B';base(s);s.S=[];s.sel=0;s.pick=null},
 sugg(s){const q=s.cur.trim();if(!q)return[];const names=ING.filter(g=>g.n.toLowerCase().startsWith(q)).map(g=>({t:g.n,g}));
  const tags=VOCAB.filter(v=>v.startsWith(q)&&v!==q&&!names.some(n=>n.t.toLowerCase()===v)).map(v=>({t:v,n:ING.filter(g=>m(g,v)).length}));return[...names,...tags].slice(0,4)},
 choose(s,i){const c=s.S[i];if(!c)return;s.inp.value=c.t;s.cur=c.t.toLowerCase();s.pick=c.t.toLowerCase();SND.drop(24);s.inp.focus()},
 key(s,e){const L=s.S.filter(x=>!x.dead);if(!L.length)return;if(e.key==='ArrowDown'||e.key==='ArrowRight'&&s.inp.selectionStart===s.inp.value.length){s.sel=(s.sel+1)%L.length;e.preventDefault()}
  if(e.key==='ArrowUp'||e.key==='ArrowLeft'&&s.sel>0&&s.inp.selectionStart===s.inp.value.length){s.sel=(s.sel-1+L.length)%L.length;e.preventDefault()}
  if(e.key==='Tab'||e.key==='Enter'){COMP.SB.choose(s,s.S.indexOf(L[s.sel]));e.preventDefault()}},
 move(s){s.hs=s.S.findIndex(b=>!b.dead&&dist(b,{x:s.px,y:s.py})<b.r);s.hi=s.hs>=0?-1:hit(s.B,s.px,s.py);s.el.style.cursor=onField(s)?'text':(s.hs>=0||s.hi>=0)?'pointer':''},leave(s){s.hs=-1;s.hi=-1},
 down(s){if(s.hs>=0){COMP.SB.choose(s,s.hs);return}if(fieldDown(s))return;if(s.hi>=0){const g=s.B[s.hi].g;s.inp.value=g.n;s.cur=g.n.toLowerCase();s.pick=s.cur;SND.drop(24)}},up(){},
 step(s){stepTokens(s);const q=s.cur.trim();const want=s.pick===q?[]:COMP.SB.sugg(s);
  s.S.forEach(b=>{if(!want.some(w=>w.t===b.t))b.dead=b.dead||s.t});want.forEach((w,i)=>{let b=s.S.find(b=>b.t===w.t&&!b.dead);if(!b){b={...w,x:s.cx_+tw(s.cur,17),y:FY+FH,r:0,born:s.t};s.S.push(b)}b.idx=i});
  const L=s.S.filter(b=>!b.dead);if(s.sel>=L.length)s.sel=0;const x0=cl(s.cx_+tw(s.cur,17)-30,80,FW-80-(L.length-1)*96);
  s.S.forEach(b=>{const tr=b.dead?0:(L.indexOf(b)===s.sel?40:34)+(b.t.length>8?6:0);b.r=calm(b,'r',tr,.07,.55);
   if(!b.dead){const tx_=x0+b.idx*96,ty=FY+FH+50+(b.idx%2)*14;b.x=lerp(b.x,tx_,.16);b.y=lerp(b.y,ty,.16)}});
  s.S=s.S.filter(b=>!(b.dead&&b.r<.6));
  const act=s.pick===q&&q?q:q.length>1?q:'';const M=act?s.B.filter(b=>m(b.g,act)||b.g.n.toLowerCase().startsWith(act)):[];const n=M.length;let mi=0,ni=0,N=s.B.length-n;
  s.B.forEach(b=>{const ok=M.includes(b);let tr,ax=null,ay=null,op=1;
   if(!act){tr=b.i===s.hi?36:31}
   else if(ok){tr=n<=3?54:n<=6?44:36;if(b.i===s.hi)tr+=5;ax=300+(mi-(n-1)/2)*Math.min(tr*2.05,540/Math.max(1,n-1)||0);ay=s.pick===q?250:290;mi++}
   else{tr=12;op=.3;ax=300+(ni-(N-1)/2)*28;ay=490;ni++}
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=go(b,'op',op,.08)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.03,cx:300,cy:300,ov:.9});clampRect(s.B,8,592,FY+FH+40,512)},
 draw(s){let o=bubbles(s,b=>b.i===s.hi?.16:.4);const L=s.S.filter(b=>!b.dead);
  s.S.forEach(b=>{if(b.r<1)return;const on=L.indexOf(b)===s.sel&&!b.dead,hv=s.S.indexOf(b)===s.hs;
   o+=`<path d="${neck(cl(b.x,FX+40,FW-FX-40),FY+FH-4,b,18,cl(b.r/34,0,1))}" fill="${W(on||hv?.2:.1)}"/>`;
   o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${on||hv?W(.92):W(.12)}"/>`;
   if(b.r>20){o+=tx(b.x,b.y+(b.n!=null?0:4),b.t,13,{c:on||hv?INK:'#fff',op:cl((b.r-20)/10,0,1)});if(b.n!=null)o+=tx(b.x,b.y+15,`${b.n}`,10,{c:on||hv?INK:'#fff',op:.55*cl((b.r-20)/10,0,1)})}});
  o+=field(s,{ph:'Search, or try “ca”'});return o}};

/* C · several words: bubbles sort into layers by how many words they match; nothing found deflates the field */
COMP.SC={w:FW,h:520,init(s){s.C='SC';s.mode='C';base(s);s.miss=null},
 commit(s,w){if(live(s).length>=4||live(s).some(t=>t.w===w))return;s.tok.push({w,k:0,born:s.t});const n=s.B.filter(b=>m(b.g,w)).length;if(!n){s.st=s.t;SND.soft()}else SND.drop(26)},
 move(s){s.hi=hit(s.B,s.px,s.py);const r=s.rect;s.hr=!!(r&&s.px>r[0]&&s.px<r[0]+r[2]&&s.py>r[1]&&s.py<r[1]+r[3]);s.el.style.cursor=onField(s)?'text':(s.hi>=0||s.hr)?'pointer':''},leave(s){s.hi=-1;s.hr=false},
 down(s){if(s.hr&&s.miss){const bad=live(s).filter(t=>!s.B.some(b=>m(b.g,t.w)));bad.forEach(t=>t.dead=s.t);COMP.SC.commit(s,'soothing');return}
  if(fieldDown(s))return;if(s.hi>=0){COMP.SC.commit(s,s.B[s.hi].g.n.toLowerCase().split(' ')[0])}},up(){},
 step(s){stepTokens(s);const T=live(s),q=s.cur.trim();const all=[...T.map(t=>t.w),...(q.length>1?[q]:[])];
  const sc=b=>all.filter(w=>m(b.g,w)).length;const max=Math.max(0,...s.B.map(sc));
  const dead=T.length&&T.every(t=>!s.B.some(b=>m(b.g,t.w)))&&!(q.length>1&&s.B.some(b=>m(b.g,q)));s.miss=dead;
  s.shake=Math.max(0,s.st!=null?1-(s.t-s.st)/.45:0);s.flat=go(s,'flat',dead?1:0,.1);
  const rows={};s.B.forEach(b=>{const k=sc(b);(rows[k]=rows[k]||[]).push(b)});
  s.B.forEach(b=>{const k=sc(b);let tr,ax=null,ay=null,op=1;
   if(!all.length){tr=b.i===s.hi?36:31}
   else if(dead){tr=12;op=.28;ay=490;ax=300+(s.B.indexOf(b)-6)*30}
   else if(k===0){tr=11;op=.28;const R=rows[0],j=R.indexOf(b);ax=300+(j-(R.length-1)/2)*26;ay=492}
   else{const lv=max-k;tr=[52,34,24,18][lv]||16;if(b.i===s.hi)tr+=5;const R=rows[k],j=R.indexOf(b),gap=Math.min(tr*2.1,540/Math.max(1,R.length-1)||0);ax=300+(j-(R.length-1)/2)*gap;ay=[200,320,410,450][lv]||450;op=[1,.85,.65,.5][lv]||.5}
   b.ax=ax;b.ay=ay;b.r=calm(b,'r',tr,.06,.6);b.op=go(b,'op',op,.08)});
  for(let k=0;k<3;k++)relax(s.B,{grav:.035,cx:300,cy:all.length?300:300,ov:.9});clampRect(s.B,8,592,FY+FH+16,512)},
 draw(s){let o=bubbles(s)+field(s,{ph:'Try “calm dry”'});s.rect=null;
  if(s.flat>.05){const a=s.flat,w=tw('Nothing grew under that. Try',15)+tw('soothing',15)+40;const x0=300-w/2;
   o+=tx(x0,236,'Nothing grew under that. Try',15,{c:'#fff',op:.6*a,a:'start'});const bx=x0+tw('Nothing grew under that. Try',15)+10,bw=tw('soothing',15)+26;s.rect=[bx,214,bw,32];
   o+=`<path d="${capsule(bx,214+6*(1-a),bw,32)}" fill="${W(s.hr?.95:.85)}" fill-opacity="${a}"/>`+tx(bx+bw/2,235+6*(1-a),'soothing',15,{c:INK,op:a})}
  return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true,always:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
