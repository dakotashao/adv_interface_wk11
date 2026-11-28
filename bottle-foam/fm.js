{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,tw,SND,AU,ac,ING,imgOf,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const FAMN={herb:'Leaf',tide:'Kelp',clay:'Silt',bloom:'Petal'};
const ABOUT={Soapwort:'the root that lathers on its own',Calendula:'soothes skin that feels raw',Nettle:'balances oil without stripping',Chamomile:'calms redness and itch',
 'Sea kelp':'holds water in the skin','Sea salt':'clears pores, lifts dull skin',Spirulina:'brightens a tired face',Kaolin:'draws out oil gently',Rhassoul:'softens rough patches',
 Charcoal:'deep clean for congested pores',Rose:'calms and scents',Neroli:'orange blossom, lifts the mood',Lavender:'for the last ten minutes before sleep'};
const NEVER=['alcohol','paraben','parabens','sulfate','sulfates','silicone','silicones','mineral oil','phthalates','microplastics','dyes'];
const FW=600,FH=56,FX=24,FY=28,CX=300,CY=372,AREA=Math.PI*178*178*.92,MIN=3,MAX=60;
const G=n=>ING.find(g=>g.n===n);

function norm(P,keep){const ks=Object.keys(P);const fixed=keep&&P[keep]!=null?P[keep]:0;const rest=ks.filter(k=>k!==keep);const tot=rest.reduce((a,k)=>a+P[k],0)||1;
 rest.forEach(k=>P[k]=P[k]*(100-fixed)/tot);return P}
const rOf=pc=>Math.sqrt(AREA*pc/100/Math.PI);
function parse(q){q=q.toLowerCase().trim();if(!q)return null;let rm=false;q=q.replace(/^(no|remove|without|-)\s*/,m=>{rm=true;return''});
 const m=q.match(/^([a-z ]*?)\s*(\d{1,2})\s*%?$/);let name=m?m[1].trim():q,num=m?+m[2]:null;
 if(!name)return null;if(NEVER.some(n=>n.startsWith(name)&&name.length>2))return{never:NEVER.find(n=>n.startsWith(name))};
 const g=ING.find(g=>g.n.toLowerCase().startsWith(name))||ING.find(g=>g.n.toLowerCase().split(' ').some(p=>p.startsWith(name)));
 if(!g)return name.length>2?{miss:name}:null;return{g,num,rm}}

COMP.FM={w:FW,h:680,init(s){s.v=s.el.dataset.v||'ring';s.m=s.el.dataset.m||'';s.kick=-9;s.P={Soapwort:30,'Sea kelp':25,Kaolin:20,Rose:15,Calendula:10};
  s.B=ING.map((g,i)=>({x:CX+Math.cos(i*2.4)*80,y:CY+Math.sin(i*2.4)*70,r:0,g,i,op:1}));s.cur='';s.focus=0;s.drag=-1;s.hi=-1;s.sel=null;s.flash={};
  const inp=s.el.parentElement.querySelector('input');s.inp=inp;
  inp.addEventListener('focus',()=>{s.focus=1});inp.addEventListener('blur',()=>{s.focus=0});
  inp.addEventListener('input',()=>{s.cur=inp.value;s.kick=s.t;SND.tick()});
  inp.addEventListener('keydown',e=>{const R=parse(s.cur);
   if(e.key==='Enter'){COMP.FM.apply(s,R);e.preventDefault()}
   if((e.key==='ArrowUp'||e.key==='ArrowDown')){const n=R&&R.g?R.g.n:s.sel;if(n&&s.P[n]!=null){COMP.FM.set(s,n,s.P[n]+(e.key==='ArrowUp'?5:-5));e.preventDefault()}}
   if(e.key==='Escape'){inp.value='';s.cur='';s.sel=null}})},
 set(s,n,pc){pc=cl(Math.round(pc),MIN,MAX);s.P[n]=pc;norm(s.P,n);s.flash[n]=s.t;SND.tick()},
 add(s,n,pc=10){if(s.P[n]!=null)return;s.P[n]=pc;norm(s.P,n);s.flash[n]=s.t;const b=s.B.find(b=>b.g.n===n);b.join=s.t;SND.drop(30)},
 remove(s,n){if(s.P[n]==null||Object.keys(s.P).length<=1)return;delete s.P[n];norm(s.P);if(s.sel===n)s.sel=null;SND.pop(30)},
 apply(s,R){if(!R){return}if(R.never||R.miss){s.st=s.t;SND.soft();return}const n=R.g.n;
  if(R.rm)COMP.FM.remove(s,n);else if(R.num!=null){if(s.P[n]==null)COMP.FM.add(s,n,cl(R.num,MIN,MAX));else COMP.FM.set(s,n,R.num)}
  else if(s.P[n]==null)COMP.FM.add(s,n);
  s.sel=R.rm?null:n;s.inp.value='';s.cur=''},
 onField(s){return s.py>FY-6&&s.py<FY+FH+6&&s.px>FX&&s.px<FW-FX},
 move(s){if(s.drag>=0){const b=s.B[s.drag],d=Math.hypot(s.px-b.x,s.py-b.y);if(Math.abs(d-s.d0)>3)s.moved=1;
   if(s.moved){const r=Math.max(4,s.r0+(d-s.d0)*.55);const pc=s.p0*(r/s.r0)**2;const n=b.g.n;s.P[n]=cl(pc,1,MAX);norm(s.P,n);s.lt=s.lt||0;if(Math.round(pc)!==s.lp){s.lp=Math.round(pc);if(s.t-s.lt>.04){SND.tick();s.lt=s.t}}}return}
  const v=s.B.filter(b=>b.r>6);const h=hit(v,s.px,s.py);s.hi=h>=0?v[h].i:-1;s.el.style.cursor=COMP.FM.onField(s)?'text':s.hi>=0?(s.P[s.B[s.hi].g.n]!=null?'grab':'pointer'):''},
 leave(s){if(s.drag<0)s.hi=-1},
 down(s){if(COMP.FM.onField(s)){if(s.px>FW-FX-46&&s.cur){s.inp.value='';s.cur='';SND.soft()}s.inp.focus();setTimeout(()=>s.inp.focus(),0);return}
  if(s.hi<0){s.sel=null;return}const b=s.B[s.hi],n=b.g.n;
  if(s.P[n]==null){COMP.FM.add(s,n);s.sel=n;return}
  s.drag=s.hi;s.moved=0;s.d0=Math.max(8,Math.hypot(s.px-b.x,s.py-b.y));s.r0=b.r;s.p0=s.P[n];s.el.style.cursor='grabbing'},
 up(s){if(s.drag<0)return;const n=s.B[s.drag].g.n;
  if(!s.moved){s.sel=s.sel===n?null:n}else{if(s.P[n]<MIN+.5&&Object.keys(s.P).length>1)COMP.FM.remove(s,n);else{s.P[n]=Math.round(s.P[n]);norm(s.P,n);s.sel=n}}
  s.drag=-1;s.el.style.cursor=''},
 step(s){const R=parse(s.cur);s.R=R;const hl=R&&R.g?R.g.n:null;s.shake=Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0);
  const outs=s.B.filter(b=>s.P[b.g.n]==null),N=outs.length;
  s.B.forEach(b=>{const n=b.g.n,inB=s.P[n]!=null;let tr,ax=null,ay=null,op=1;
   if(inB){let pc=s.P[n];if(hl===n&&R.num!=null)pc=cl(R.num,MIN,MAX);tr=rOf(pc);if(b.i===s.hi&&s.drag<0)tr+=3;ax=null}
   else{const j=outs.indexOf(b);if(hl===n){tr=R.num!=null?rOf(cl(R.num,MIN,MAX)):34;ax=CX;ay=CY-40}
    else if(s.v==='ring'){const a=j/Math.max(1,N)*Math.PI*2-Math.PI/2+.2;ax=CX+Math.cos(a)*262;ay=CY+Math.sin(a)*236;tr=b.i===s.hi?24:19}
    else{ax=CX+(j-(N-1)/2)*48;ay=646;tr=b.i===s.hi?23:19}op=hl===n?1:.6}
   if(hl&&hl!==n)op*=.45;
   b.ax=ax;b.ay=ay;b.tr=tr;b.op=go(b,'op',op,.12)});
  let inn=s.B.filter(b=>s.P[b.g.n]!=null||(hl===b.g.n)),out=s.B.filter(b=>!inn.includes(b)),up=[];
  /* search motion */
  const q=s.cur.toLowerCase().replace(/^(no|remove|without|-)\s*/,'').replace(/\s*\d+\s*%?$/,'').trim();
  const M=q?ING.filter(g=>g.n.toLowerCase().startsWith(q)||g.n.toLowerCase().split(' ').some(p=>p.startsWith(q))).map(g=>g.n):[];
  if(hl&&!M.includes(hl))M.unshift(hl);
  const kick=cl(1-(s.t-s.kick)/.5,0,1);
  if(s.m&&q&&M.length){const n=M.length,num=R&&R.num!=null?cl(R.num,MIN,MAX):null;
   if(s.m==='gather'){let ni=0;const rest=s.B.filter(b=>!M.includes(b.g.n)),NR=rest.length;
    s.B.forEach(b=>{const k=M.indexOf(b.g.n);let tr;
     if(k>=0){tr=n===1?(num!=null?Math.max(60,rOf(num)):80):n<=3?60:n<=5?50:42;if(b.i===s.hi)tr+=4;b.ax=CX+(k-(n-1)/2)*Math.min(tr*2.08,520/Math.max(1,n-1)||0);b.ay=CY-30;b.op=go(b,'op',1,.12)}
     else{const a=ni/Math.max(1,NR)*Math.PI*2-Math.PI/2+.25;b.ax=CX+Math.cos(a)*262;b.ay=CY+Math.sin(a)*236;tr=b.i===s.hi?22:16;b.op=go(b,'op',.38,.12);ni++}
     b.tr=tr});up=s.B.filter(b=>M.includes(b.g.n));inn=[];out=s.B.filter(b=>!M.includes(b.g.n))}
   else if(s.m==='lift'){s.B.forEach(b=>{const k=M.indexOf(b.g.n);if(k<0)return;const tr=n===1?(num!=null?Math.min(56,Math.max(46,rOf(num))):56):n<=3?44:36;
     b.ax=CX+(k-(n-1)/2)*Math.min(tr*2.1,520/Math.max(1,n-1)||0);b.ay=FY+FH+104;b.tr=tr+(b.i===s.hi?4:0);b.op=go(b,'op',1,.12)});
    up=s.B.filter(b=>M.includes(b.g.n));inn=inn.filter(b=>!up.includes(b));out=out.filter(b=>!up.includes(b));
    inn.forEach(b=>{b.op=go(b,'op',.55,.12)})}
   else if(s.m==='narrow'){s.B.forEach(b=>{const on=M.includes(b.g.n),inB=s.P[b.g.n]!=null;
     if(inB){const base=rOf(hl===b.g.n&&num!=null?num:s.P[b.g.n]);b.tr=on?base*1.14+Math.sin(s.t*14+b.i)*3*kick:base*.86;b.op=go(b,'op',on?1:.42,.12)}
     else if(on){b.ax=CX+(M.indexOf(b.g.n)-(n-1)/2)*70;b.ay=FY+FH+120;b.tr=30+Math.sin(s.t*14+b.i)*3*kick;b.op=go(b,'op',1,.12)}});
    up=out.filter(b=>M.includes(b.g.n));out=out.filter(b=>!up.includes(b));inn=inn.filter(b=>!up.includes(b))}}
  if(s.m&&kick>.6&&s.kicked!==s.kick){s.kicked=s.kick;s.B.forEach(b=>{if(b.vx!=null){b.vx+=(Math.random()-.5)*2.4;b.vy+=(Math.random()-.5)*2.4}})}
  s.B.forEach(b=>{b.r=s.drag===b.i&&s.moved?rOf(s.P[b.g.n]):calm(b,'r',b.tr,.065,.6)});
  s.G1=inn;s.G2=out;s.G3=up;
  for(let k=0;k<3;k++){relax(inn,{grav:.04,cx:CX,cy:CY+(s.m==='lift'&&up.length?78:0),ov:.93});relax(out,{grav:.05,ov:.9});if(up.length)relax(up,{grav:.05,ov:.92})}
  clampRect(inn,40,560,FY+FH+70,s.v==='ring'?640:610);clampRect(out,8,592,FY+FH+50,672);clampRect(up,10,590,FY+FH+50,640)},
 draw(s){const R=s.R,hl=R&&R.g?R.g.n:null;let o='';
  const inn=(s.G1||[]).filter(b=>b.r>.5),out=(s.G2||[]).filter(b=>b.r>.5),up=(s.G3||[]).filter(b=>b.r>.5);
  out.forEach(b=>{o+=foam([{...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.25:.5,veilC:'#000'}],0);if(b.i===s.hi)o+=tx(b.x,b.y-b.r-9,b.g.n,12,{c:'#fff',op:.85})});
  o+=foam(inn.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi||s.sel===b.g.n?.2:.36,veilC:'#000'})),3);
  if(up.length)o+=foam(up.map(b=>({...b,img:imgOf(b.g.l,b.i),veil:b.i===s.hi?.16:.3,veilC:'#000'})),3);
  [...inn,...up].forEach(b=>{const n=b.g.n,pc=hl===n&&R.num!=null?cl(R.num,MIN,MAX):s.P[n];const f=s.flash[n]!=null?cl(1-(s.t-s.flash[n])/.6,0,1):0;
   if(s.sel===n||s.drag===b.i)o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r-2}" fill="none" stroke="${W(.8)}" stroke-width="1.6"/>`;
   if(s.P[n]==null&&(hl===n||up.includes(b)))o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r-2}" fill="none" stroke="${W(.7)}" stroke-width="1.4" stroke-dasharray="4 5"/>`;
   if(b.r>22){const big=s.drag===b.i&&s.moved;o+=tx(b.x,b.y+(b.r>34?-2:4),n,Math.max(11,Math.min(16,b.r*.22)),{c:'#fff',op:.95*b.op});
    if(b.r>34&&pc!=null)o+=tx(b.x,b.y+(big?26:17),Math.round(pc)+'%',big?22:12+4*f,{c:'#fff',op:(big?.95:.72)*b.op})}});
  /* field */
  const f=go(s,'fo',s.focus?1:0,.15),sh=Math.sin(s.t*38)*7*s.shake,cy=FY+FH/2;
  o+=`<path d="${capsule(FX+sh,FY,FW-FX*2,FH)}" fill="${W(.08+.05*f)}"/>`;if(f>.02)o+=`<path d="${capsule(FX+.5+sh,FY+.5,FW-FX*2-1,FH-1)}" fill="none" stroke="${W(.2*f)}"/>`;
  o+=`<g transform="translate(${FX+22+sh},${cy-8})" opacity="${.45+.3*f}"><circle cx="7" cy="7" r="5.2" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const x0=FX+46+sh;if(s.cur)o+=tx(x0,cy+6,s.cur,17,{c:'#fff',a:'start'});
  if(s.focus&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${x0+(s.cur?tw(s.cur,17):0)+1}" y="${cy-11}" width="1.6" height="22" fill="#fff"/>`;
  if(!s.cur&&!s.focus)o+=tx(x0,cy+6,'Look up an ingredient, or “rose 20”',17,{c:'#fff',op:.42,a:'start'});
  if(s.cur)o+=`<circle cx="${FW-FX-28+sh}" cy="${cy}" r="14" fill="${W(.13)}"/>`+tx(FW-FX-28+sh,cy+5,'×',15,{c:'#fff',op:.8});
  /* the line under the field: what the field understood */
  let line=null,dim=.6;const sn=s.sel&&!s.cur?s.sel:null;
  if(R&&R.g){const n=R.g.n,p=s.P[n];if(R.rm)line=p!=null?`${n}  ${Math.round(p)}% → out`:`${n} isn’t in your bottle`;
   else if(R.num!=null)line=p!=null?`${n}  ${Math.round(p)}% → ${cl(R.num,MIN,MAX)}%`:`Add ${n} at ${cl(R.num,MIN,MAX)}%`;else line=`${n} · ${ABOUT[n]} · ${p!=null?Math.round(p)+'% of your bottle':'not in your bottle'}`;dim=.75}
  else if(R&&R.never)line=`Never in Soapwort — no ${R.never}, in any bottle.`;else if(R&&R.miss)line=`We don’t grow “${R.miss}”.`;
  else if(sn)line=`${sn} · ${ABOUT[sn]} · ${Math.round(s.P[sn])}%`;
  if(line)o+=tx(CX,FY+FH+34,line,13.5,{c:'#fff',op:dim});
  const k=Object.keys(s.P).length;o+=tx(CX,s.v==='ring'?668:612,`No. 215 · ${k} ingredient${k>1?'s':''}`,12,{c:'#fff',op:.4});
  return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
