{
const {COMP,mount,foam,calm,relax,clampRect,tx,tw,SND,AU,ac,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.16)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const _cv=document.createElement('canvas').getContext('2d');const mw=(t,fs)=>{_cv.font=`400 ${fs}px "Inter Tight", Helvetica, Arial`;return _cv.measureText(t).width};
const VW=1200,VH=800,CX=600,CY=452;

/* ---------- data ---------- */
const FAM=[
 {k:'plant',n:'Plants & flowers',c:'#6e7a5c'},{k:'sea',n:'Sea & clay',c:'#5d717b'},{k:'oil',n:'Oils & butters',c:'#857257'},
 {k:'water',n:'Water keepers',c:'#647c80'},{k:'active',n:'Actives',c:'#83697a'},{k:'keep',n:'Keepers',c:'#5b5853'}];
const P=[{k:'lather',n:'Lather',d:'face foam'},{k:'clay',n:'Clay Night',d:'mask'},{k:'body',n:'Body Foam',d:'body wash'},{k:'tide',n:'Tide Soak',d:'bath salts'},{k:'light',n:'Last Light',d:'night serum'}];
// name, family, hero?, what it does (tag), concerns, products, scent?, nut?
const I=[
 ['Soapwort','plant',1,'lathers',['sensitive'],'lather body clay'],['Calendula','plant',1,'soothes',['redness','dry','sensitive','itch'],'lather clay light'],
 ['Chamomile','plant',1,'calms',['redness','sensitive','sleep','itch'],'lather light tide'],['Nettle','plant',0,'balances oil',['oily','breakouts'],'lather clay'],
 ['Centella','plant',0,'repairs',['redness','sensitive'],'light'],['Oat','plant',0,'eases itch',['itch','dry','sensitive'],'body tide'],
 ['Green tea','plant',0,'protects',['oily','dull'],'lather'],['Licorice root','plant',0,'evens tone',['dull','redness'],'light'],
 ['Rose','plant',0,'scents',['redness'],'light tide',1],['Lavender','plant',0,'scents',['sleep'],'tide body',1],['Neroli','plant',0,'scents',['dull','sleep'],'light',1],
 ['Sea kelp','sea',1,'holds water',['dry','tight'],'lather body tide'],['Spirulina','sea',0,'brightens',['dull'],'clay'],['Sea salt','sea',0,'clears',['pores','oily'],'tide'],
 ['Kaolin','sea',1,'draws out oil',['oily','pores','breakouts'],'clay'],['Rhassoul','sea',1,'softens',['dry','pores','tight'],'clay'],['Charcoal','sea',0,'deep cleans',['pores','breakouts'],'clay'],
 ['Green clay','sea',0,'tightens pores',['pores','oily'],'clay'],
 ['Jojoba','oil',0,'balances',['dry','oily'],'light body'],['Shea butter','oil',0,'seals in',['dry','tight'],'body',0,1],['Squalane','oil',1,'restores',['dry','tight','sensitive'],'light'],
 ['Rosehip','oil',0,'renews',['dull'],'light'],['Sunflower','oil',0,'protects barrier',['dry','sensitive'],'body lather'],['Marula','oil',0,'nourishes',['dry'],'light',0,1],
 ['Glycerin','water',0,'draws water in',['dry','tight'],'lather body clay light'],['Aloe','water',0,'cools',['redness','sensitive'],'lather body'],
 ['Hyaluronic acid','water',1,'holds water',['dry','tight'],'light'],['Panthenol','water',0,'comforts',['sensitive','dry'],'light lather'],['Allantoin','water',0,'softens',['sensitive','itch'],'body'],
 ['Niacinamide','active',1,'refines',['pores','redness','dull','oily'],'light'],['Zinc PCA','active',0,'controls oil',['oily','breakouts'],'lather clay'],
 ['Lactic acid','active',0,'gently resurfaces',['dull','tight'],'clay'],['Ceramides','active',1,'rebuilds barrier',['dry','sensitive','tight'],'light'],
 ['Bakuchiol','active',0,'smooths',['dull'],'light'],['Vitamin C','active',0,'brightens',['dull'],'light'],
 ['Xanthan gum','keep',0,'thickens',[],'lather body light'],['Citric acid','keep',0,'balances pH',[],'lather body clay'],['Sodium benzoate','keep',0,'keeps it fresh',[],'lather body light'],
 ['Potassium sorbate','keep',0,'keeps it fresh',[],'lather body'],['Tocopherol','keep',0,'keeps oils fresh',[],'light body'],['Lecithin','keep',0,'binds oil and water',[],'light']]
 .map(([n,f,h,d,c,p,sc,nut],i)=>({n,f,h:!!h,d,c,p:p.split(' '),sc:!!sc,nut:!!nut,i}));
const BAN=['Parabens','Sulfates','Silicones','Mineral oil','Phthalates','Synthetic fragrance','Microplastics','Dyes'];
const CONCERN={redness:/red|rosacea|irritat|flush/,dry:/dry|dehydrat/,tight:/tight|stretch/,oily:/oily|greas|shin(y|e)/,pores:/pore|blackhead/,
 breakouts:/break ?out|acne|spot|pimple|blemish/,dull:/dull|glow|tired skin|bright|uneven/,itch:/itch/,sensitive:/sensitiv|react|gentle|delicate/,sleep:/sleep|relax|stress|calm down|wind down/};
const CWORD={redness:'redness',dry:'dryness',tight:'tightness',oily:'oil',pores:'pores',breakouts:'breakouts',dull:'dullness',itch:'itch',sensitive:'sensitive skin',sleep:'sleep'};
const BANRX=[['Parabens',/paraben/],['Sulfates',/sulfate|sulphate|\bsls\b|sles/],['Silicones',/silicone|dimethicone/],['Mineral oil',/mineral oil|petrolatum|paraffin/],['Phthalates',/phthalate/],['Synthetic fragrance',/synthetic fragrance|parfum|perfume/],['Microplastics',/microplastic|microbead/],['Dyes',/\bdyes?\b|colou?rant/]];
const num=w=>['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'][w]||String(w);

/* ---------- understanding a sentence ---------- */
function understand(q){const s=q.toLowerCase().trim();if(!s)return null;
 const avoid=/\b(no|without|free of|avoid|allergic|can'?t (use|take|have)|cannot|react to|hate|skip|sensitive to)\b/.test(s);
 const ing=I.filter(g=>new RegExp('\\b'+g.n.toLowerCase().replace(/ /g,'\\s*')).test(s));
 const ban=BANRX.filter(([n,r])=>r.test(s)).map(([n])=>n);
 const scent=/fragrance|scent|perfume|essential oil|smell/.test(s)&&!/synthetic/.test(s);
 const nut=/\bnuts?\b|nut allerg/.test(s);
 const fam=FAM.find(f=>new RegExp('\\b'+({plant:'(plants?|flowers?|herbs?)',sea:'(clays?|sea|seaweed|algae)',oil:'(oils?|butters?)',water:'(humectant|hydrator)',active:'(actives?)',keep:'(preservatives?|keepers?)'})[f.k]).test(s));
 const cons=Object.keys(CONCERN).filter(k=>CONCERN[k].test(s));
 if(ban.length&&!ing.length)return{t:'ban',ban};
 if(avoid&&(scent||nut||ing.length||fam)){const L=scent?I.filter(g=>g.sc):nut?I.filter(g=>g.nut):ing.length?ing:I.filter(g=>g.f===fam.k);return{t:'avoid',L,what:scent?'scent':nut?'nuts':ing.length?ing.map(g=>g.n).join(' and '):fam.n.toLowerCase()}}
 if(ing.length)return{t:'what',g:ing[0]};
 if(scent)return{t:'list',L:I.filter(g=>g.sc),what:'scent'};
 if(cons.length)return{t:'concern',cons};
 if(fam)return{t:'list',L:I.filter(g=>g.f===fam.k),what:fam.n.toLowerCase()};
 return{t:'unknown'}}
/* which words in the sentence were understood: for highlighting while you type */
function heard(q){const out=[];const s=q.toLowerCase();const add=(re)=>{let m;const r=new RegExp(re.source,'g');while((m=r.exec(s))){out.push([m.index,m.index+m[0].length]);if(!m[0].length)r.lastIndex++}};
 Object.values(CONCERN).forEach(add);BANRX.forEach(([n,r])=>add(r));I.forEach(g=>add(new RegExp('\\b'+g.n.toLowerCase())));
 add(/fragrance|scent|perfume|essential oil|\bnuts?\b/);add(/\b(no|without|free of|avoid|allergic)\b/);return out}

/* live: what the letters typed so far point at */
function live(q){const s=q.toLowerCase();const words=s.split(/[^a-z]+/).filter(Boolean);if(!words.length)return[];const w=words[words.length-1];if(w.length<2&&words.length<2)return[];
 const hit=new Map();const add=(g,k)=>hit.set(g.n,Math.max(hit.get(g.n)||0,k));
 I.forEach(g=>{const n=g.n.toLowerCase();if(n.startsWith(s.trim()))add(g,3);else if(w.length>=2&&n.split(' ').some(p=>p.startsWith(w)))add(g,2)});
 words.forEach(x=>{if(x.length<3)return;Object.keys(CONCERN).forEach(k=>{if(CONCERN[k].test(x)||k.startsWith(x))I.forEach(g=>{if(g.c.includes(k))add(g,g.h?2:1)})});
  if('fragrance'.startsWith(x)||'scent'.startsWith(x))I.forEach(g=>{if(g.sc)add(g,2)});
  FAM.forEach(f=>{if(f.n.toLowerCase().split(/[^a-z]+/).some(p=>p.length>2&&p.startsWith(x)))I.forEach(g=>{if(g.f===f.k)add(g,1)})})});
 return [...hit.entries()]}
/* ---------- the page ---------- */
const FY=118,FH=60,FX=170,FW=860;
COMP.Garden={w:VW,h:VH,init(s){
  s.B=I.map(g=>({g,x:CX,y:CY,r:0,op:1}));
  s.home={};FAM.forEach((f,j)=>{const a=j/7*TAU-Math.PI/2-.45;s.home[f.k]={x:CX+Math.cos(a)*440,y:CY+40+Math.sin(a)*190}});
  {const a=6/7*TAU-Math.PI/2-.45;s.home.ban={x:CX+Math.cos(a)*440,y:CY+40+Math.sin(a)*190}}
  s.Bn=BAN.map((n,i)=>({n,x:s.home.ban.x,y:s.home.ban.y,r:0}));
  s.PR=P.map((p,i)=>({...p,lit:0,dim:0,cut:0}));
  s.cur='';s.A=null;s.at=-9;s.focus=0;s.hi=null;s.wk={};
  const inp=s.el.parentElement.querySelector('input');s.inp=inp;
  inp.addEventListener('focus',()=>{s.focus=1});inp.addEventListener('blur',()=>{s.focus=0});
  inp.addEventListener('input',()=>{s.cur=inp.value;s.demo=null;s.A=null;SND.tick()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){COMP.Garden.ask(s);e.preventDefault()}if(e.key==='Escape'){COMP.Garden.reset(s)}});
  const bt=s.el.parentElement.querySelector('.demo');if(bt)bt.onclick=()=>{s.demo={i:0,t:s.t,ph:'type',c:0};COMP.Garden.reset(s,true)};
 },
 DEMO:['anything for redness?','no fragrance please','what is rhassoul?','do you use parabens?','dry and tight after washing'],
 ask(s){const A=understand(s.cur);s.A=A;s.at=s.t;s.q=s.cur;if(!A)return;s.open=null;
  if(A.t==='unknown'){s.st=s.t;SND.soft()}else SND.drop(34)},
 reset(s,keep){s.A=null;s.cur='';s.inp.value='';if(!keep)s.demo=null},
 onField(s){return s.py>FY-6&&s.py<FY+FH+6&&s.px>FX&&s.px<FX+FW},
 move(s){const v=s.B.filter(b=>b.r>6&&b.op>.3);s.hi=null;let bd=1e9;v.forEach(b=>{const d=Math.hypot(b.x-s.px,b.y-s.py);if(d<b.r&&d<bd){bd=d;s.hi=b}});
  s.hp=-1;s.PR.forEach((p,i)=>{if(p.rect&&s.px>p.rect[0]&&s.px<p.rect[0]+p.rect[2]&&s.py>p.rect[1]&&s.py<p.rect[1]+p.rect[3])s.hp=i});
  s.hc=-1;(s.chips||[]).forEach((c,i)=>{if(s.px>c[0]&&s.px<c[0]+c[2]&&s.py>c[1]&&s.py<c[1]+c[3])s.hc=i});
  s.el.style.cursor=COMP.Garden.onField(s)?'text':(s.hi||s.hp>=0||s.hc>=0)?'pointer':''},
 leave(s){s.hi=null;s.hp=-1;s.hc=-1},
 down(s){if(COMP.Garden.onField(s)){if(s.px>FX+FW-50&&(s.cur||s.A))COMP.Garden.reset(s);s.inp.focus();setTimeout(()=>s.inp.focus(),0);return}
  if(s.hc>=0){const q=s.chipQ[s.hc];s.inp.value=q;s.cur=q;s.demo=null;COMP.Garden.ask(s);return}
  if(s.hi){const q='what is '+s.hi.g.n.toLowerCase()+'?';s.inp.value=q;s.cur=q;s.demo=null;COMP.Garden.ask(s);return}
  if(s.hp>=0){const p=s.PR[s.hp];s.A={t:'product',p};s.at=s.t;s.q='';SND.drop(30);return}
  if(s.A){COMP.Garden.reset(s)}},up(){},
 step(s,dt){
  /* demo: types each question, asks it, waits */
  if(s.demo){const d=s.demo,Q=COMP.Garden.DEMO[d.i%COMP.Garden.DEMO.length],e=s.t-d.t;
   if(d.ph==='type'){const n=Math.min(Q.length,Math.floor(e/.055));if(n!==d.c){d.c=n;s.cur=Q.slice(0,n);s.inp.value=s.cur;SND.tick()}if(n>=Q.length&&e>Q.length*.055+.45){COMP.Garden.ask(s);d.ph='hold';d.t=s.t}}
   else if(d.ph==='hold'&&e>4.2){d.ph='clear';d.t=s.t;s.A=null}
   else if(d.ph==='clear'&&e>1.1){s.cur='';s.inp.value='';d.i++;d.ph='type';d.t=s.t;d.c=0;if(d.i>=COMP.Garden.DEMO.length)s.demo=null}}
  const A=s.A,a=A?cl((s.t-s.at)/.6,0,1):0;s.shake=Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0);
  /* who is answering */
  let ans=[],out=[];const ansScore=new Map();
  if(A&&A.t==='concern'){I.forEach(g=>{const k=A.cons.filter(c=>g.c.includes(c)).length;if(k)ansScore.set(g.n,k*(g.h?2:1))});ans=[...ansScore.keys()]}
  if(A&&A.t==='list')ans=A.L.map(g=>g.n);
  if(A&&A.t==='what')ans=[A.g.n];
  if(A&&A.t==='avoid')out=A.L.map(g=>g.n);
  if(A&&A.t==='product')ans=I.filter(g=>g.p.includes(A.p.k)&&g.f!=='keep').map(g=>g.n);
  let L=[];if(!A&&s.cur.trim()){L=live(s.cur);L.forEach(([n,k])=>{ans.push(n);ansScore.set(n,k)})}
  s.live=L.length?L:null;
  s.ans=ans;s.out=out;
  /* products */
  s.PR.forEach(p=>{let lit=0,dim=0,cut=0;
   if(A&&(A.t==='concern'||A.t==='list')){const n=I.filter(g=>ans.includes(g.n)&&g.p.includes(p.k)).length;p.cnt=n;lit=n?1:0;dim=n?0:1}
   else if(A&&A.t==='what'){lit=A.g.p.includes(p.k)?1:0;dim=1-lit}
   else if(A&&A.t==='avoid'){cut=I.some(g=>out.includes(g.n)&&g.p.includes(p.k))?1:0;lit=1-cut;dim=cut}
   else if(A&&A.t==='product'){lit=p===A.p?1:0;dim=1-lit}
   p.lit=go(p,'lit_',lit,.12);p.dim=go(p,'dim_',dim,.12);p.cut=go(p,'cut_',cut,.12)});
  if(A&&(A.t==='concern'||A.t==='list')){const best=Math.max(...s.PR.map(p=>p.cnt||0));s.best=s.PR.filter(p=>p.cnt===best&&best>0).map(p=>p.k)}
  /* bubbles */
  const nA=ans.length;
  s.B.forEach(b=>{const g=b.g,H=s.home[g.f];let tr=g.f==='keep'?13:g.h?27:19,ax=H.x,ay=H.y,op=1,grp=g.f;
   if(A&&A.t!=='unknown'&&A.t!=='ban'){op=.32;tr*=.82}
   if(s.live&&!ans.includes(g.n)){const R=s.B.filter(q=>!ans.includes(q.g.n)),j=R.indexOf(b),an=j/R.length*TAU-Math.PI/2;ax=CX+Math.cos(an)*520;ay=CY+Math.sin(an)*235;tr=g.h?12:9;op=.34;grp='drift'}
   if(A&&A.t==='ban'){op=.4}
   if(ans.includes(g.n)){grp='ans';op=1;ax=CX;ay=CY;
    if(A&&A.t==='what'){tr=92;ax=CX-170}else{const sc=ansScore.get(g.n)||1;tr=!A?cl(18+sc*12,28,60)*(nA>10?.78:1):A.t==='product'?(g.h?40:28):cl(22+sc*9,26,58);if(nA>12)tr*=.8}}
   if(out.includes(g.n)){grp='out';op=1;tr=26;ax=CX;ay=CY}
   if(s.hi===b&&!(A&&A.t==='what'))tr+=4;
   b.ax=ax;b.ay=ay;b.grp=grp;b.r=calm(b,'r',tr,.065,.6);b.op=go(b,'op',op,.12)});
  const groups={};s.B.forEach(b=>{(groups[b.grp]=groups[b.grp]||[]).push(b)});
  Object.entries(groups).forEach(([k,G])=>{if(k==='drift'){for(let i=0;i<2;i++)relax(G,{grav:.06,ov:.9});return}const c=k==='ans'||k==='out'?{x:k==='ans'&&A&&A.t==='what'?CX-170:CX,y:CY}:s.home[k];for(let i=0;i<3;i++)relax(G,{grav:.05,cx:c.x,cy:c.y,ov:.92})});
  clampRect(s.B,20,VW-20,FY+FH+70,VH-110);
  /* ban list */
  const banOn=A&&A.t==='ban';s.Bn.forEach((b,i)=>{const on=banOn&&A.ban.includes(b.n);b.ax=banOn?CX:s.home.ban.x;b.ay=banOn?CY:s.home.ban.y;b.r=calm(b,'r',banOn?(on?62:30):16,.065,.6);b.on=go(b,'on_',on?1:0,.12)});
  for(let i=0;i<3;i++)relax(s.Bn,{grav:.05,cx:s.Bn[0].ax,cy:s.Bn[0].ay,ov:.9});
 },
 draw(s){const A=s.A,a=A?cl((s.t-s.at)/.6,0,1):0;let o='';
  /* site frame */
  o+=tx(60,52,'Soapwort',20,{c:'#fff',a:'start',w:300});
  ['Shop','Ingredients','Ritual','About'].forEach((t,i)=>{o+=tx(820+i*96,52,t,14,{c:'#fff',op:t==='Ingredients'?.95:.45,a:'start'})});
  o+=`<rect x="820" y="62" width="${tw('Ingredients',14)}" height="1.4" fill="#fff" fill-opacity=".8"/>`;
  /* family clusters */
  const fill=b=>{const f=FAM.find(f=>f.k===b.g.f);return b.grp==='out'?'rgba(255,255,255,0)':f.c};
  const groups={};s.B.forEach(b=>{if(b.r>.5)(groups[b.grp]=groups[b.grp]||[]).push(b)});
  Object.entries(groups).forEach(([k,G])=>{
   if(k==='drift'){G.forEach(b=>{o+=foam([{...b,fill:FAM.find(f=>f.k===b.g.f).c,op:b.op}],0)});return}
   if(k==='out'){G.forEach(b=>{o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="none" stroke="${W(.7*b.op)}" stroke-width="1.3" stroke-dasharray="4 4"/>`});return}
   o+=foam(G.map(b=>({...b,fill:fill(b),op:b.op*(b.g.h?1:.82)})),2.6)});
  /* family names */
  FAM.forEach(f=>{const H=s.home[f.k];const G=s.B.filter(b=>b.grp===f.k);if(!G.length||s.live)return;const top=Math.min(...G.map(b=>b.y-b.r));
   o+=tx(H.x,top-12,f.n,12,{c:'#fff',op:A&&A.t!=='unknown'?.3:.6})});
  /* labels */
  s.B.forEach(b=>{if(b.r<12||b.op<.2)return;const big=b.r>30,show=b.r>17||s.hi===b;if(!show)return;
   const fs=cl(b.r*.3,9.5,b.grp==='ans'&&A&&A.t==='what'?22:13);o+=tx(b.x,b.y+(big&&b.grp==='ans'?-1:fs*.35),b.g.n,fs,{c:'#fff',op:.95*b.op});
   if(b.grp==='ans'&&big&&!(A&&A.t==='what'))o+=tx(b.x,b.y+14,b.g.d,10.5,{c:'#fff',op:.65})});
  if(s.hi&&s.hi.r<=17)o+=tx(s.hi.x,s.hi.y-s.hi.r-8,s.hi.g.n,12,{c:'#fff',op:.9});
  /* ban list */
  const banOn=A&&A.t==='ban';
  s.Bn.forEach(b=>{o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${W(.04+.85*b.on)}" stroke="${W(.35)}" stroke-width="1" stroke-dasharray="3 4"/>`;
   if(b.r>26)o+=tx(b.x,b.y+4,b.n,cl(b.r*.22,10,14),{c:b.on>.5?INK:'#fff',op:.85})});
  {const H=s.home.ban,top=Math.min(...s.Bn.map(b=>b.y-b.r));o+=tx(banOn?CX:H.x,top-12,'Never in Soapwort',12,{c:'#fff',op:.6})}
  /* what is: the opened ingredient */
  if(A&&A.t==='what'){const g=A.g,X=CX-40,Y=CY-40;const f=FAM.find(f=>f.k===g.f);
   o+=tx(X,Y,g.n,30,{c:'#fff',op:a,a:'start',w:300})+tx(X,Y+26,`${f.n} · ${g.h?'does the main work':'supports the formula'}`,13,{c:'#fff',op:.5*a,a:'start'});
   o+=tx(X,Y+60,g.d[0].toUpperCase()+g.d.slice(1)+(g.c.length?` — for ${g.c.map(c=>CWORD[c]).join(', ')}.`:'.'),16,{c:'#fff',op:.85*a,a:'start'});
   o+=tx(X,Y+92,'Featured in',12,{c:'#fff',op:.45*a,a:'start'})}
  /* products */
  const PY=VH-72;let x=CX-(P.length*168-12)/2;
  s.PR.forEach((p,i)=>{const w=156,h=50;p.rect=[x,PY,w,h];const hv=s.hp===i;
   const fillA=.07+.85*p.lit*(A?1:0)+(hv?.06:0);o+=`<path d="${capsule(x,PY,w,h)}" fill="${W(fillA)}" fill-opacity="${1-.55*p.dim}"/>`;
   const ink=p.lit>.5&&A?INK:'#fff';o+=tx(x+w/2,PY+22,p.n,14,{c:ink,op:1-.55*p.dim})+tx(x+w/2,PY+38,p.d,10.5,{c:ink,op:.55*(1-.55*p.dim)});
   if(p.cut>.05)o+=`<rect x="${x+16}" y="${PY+h/2}" width="${(w-32)*p.cut}" height="1.3" fill="#fff" fill-opacity=".7"/>`;
   if(A&&A.t==='what'&&p.lit>.5){const sx=CX-40+80+i*0,sy=CY+58;o+=`<path d="M${x+w/2},${PY}C${x+w/2},${PY-60} ${CX-170},${CY+150} ${CX-170},${CY+92}" fill="none" stroke="${W(.25*a)}" stroke-width="1.2"/>`}
   if(A&&(A.t==='concern'||A.t==='list')&&p.cnt)o+=tx(x+w-16,PY+18,String(p.cnt),11,{c:INK,op:.6*p.lit,a:'end'});
   x+=w+12});
  /* the field */
  const fo=go(s,'fo',s.focus?1:0,.15),sh=Math.sin(s.t*38)*7*s.shake,cy=FY+FH/2;
  o+=`<path d="${capsule(FX+sh,FY,FW,FH)}" fill="${W(.08+.05*fo)}"/>`;if(fo>.02)o+=`<path d="${capsule(FX+.5+sh,FY+.5,FW-1,FH-1)}" fill="none" stroke="${W(.2*fo)}"/>`;
  const x0=FX+28+sh;
  if(s.cur){const H=heard(s.cur);let xx=x0;const str=s.cur;
   // highlight understood words as pills behind the text
   const marks=new Array(str.length).fill(0);H.forEach(([i0,i1])=>{for(let i=i0;i<i1;i++)marks[i]=1});
   const segs=[];let i=0;while(i<str.length){let j=i;while(j<str.length&&marks[j]===marks[i])j++;segs.push([str.slice(i,j),marks[i],i]);i=j}
   segs.forEach(([t,m,i0])=>{const w=mw(t,18);if(m){const key=i0+':'+t;const k=s.wk[key]=lerp(s.wk[key]||0,1,.2);o+=`<path d="${capsule(xx-3,cy-15,w+6,30)}" fill="#fff" fill-opacity="${.9*k}"/>`;o+=tx(xx,cy+6,t,18,{c:k>.5?INK:'#fff',a:'start'})}else o+=tx(xx,cy+6,t,18,{c:'#fff',a:'start'});xx+=w});s.cw=xx-x0}
  if(s.focus&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${x0+(s.cur?s.cw||mw(s.cur,18):0)+1}" y="${cy-12}" width="1.6" height="24" fill="#fff"/>`;
  if(!s.cur&&!s.focus)o+=tx(x0,cy+6,'Ask our garden — “anything for redness?”',18,{c:'#fff',op:.42,a:'start'});
  if(s.cur||A)o+=`<circle cx="${FX+FW-30+sh}" cy="${cy}" r="15" fill="${W(.13)}"/>`+tx(FX+FW-30+sh,cy+5,'×',16,{c:'#fff',op:.8});
  /* the answer line */
  let line=null;
  if(A){if(A.t==='concern'){const n=s.ans.length,c=A.cons.map(c=>CWORD[c]).join(' and ');const best=s.PR.filter(p=>s.best&&s.best.includes(p.k)).map(p=>p.n);line=`${num(n)} that help with ${c}.${best.length?` ${best.join(' and ')} ${best.length>1?'have':'has'} the most of them.`:''}`}
   else if(A.t==='list')line=`${num(s.ans.length)} ${A.what==='scent'?'carry scent':'in '+A.what}.`;
   else if(A.t==='avoid'){const free=s.PR.filter(p=>!I.some(g=>s.out.includes(g.n)&&g.p.includes(p.k)));line=`${s.out.join(', ')} ${s.out.length>1?'are':'is'} set aside. ${num(free.length)} of ${P.length} are free of ${A.what}${free.length?': '+free.map(p=>p.n).join(', '):''}.`}
   else if(A.t==='ban')line=`Never in Soapwort. No ${A.ban.join(' or ').toLowerCase()}, in any bottle.`;
   else if(A.t==='product')line=`${A.p.n} · ${A.p.d}. What does the work in it.`;
   else if(A.t==='unknown')line='We don’t know that one yet. Try how your skin feels, or an ingredient.'}
  if(!A&&s.live)line=`${num(s.live.length)} ${s.live.length>1?'matches':'match'} so far. Enter to ask.`;s.lineOp=.6;
  if(line)o+=tx(CX,FY+FH+38,line,15,{c:'#fff',op:!A&&s.live?.55:.8*Math.max(a,.2)});
  /* quick asks under the field when idle */
  s.chips=[];s.chipQ=[];if(!A&&!s.cur){const Q=['redness','no fragrance','what is rhassoul','parabens?','dry and tight'];let cx2=CX-(Q.reduce((t,q)=>t+tw(q,13)+26,0)+8*(Q.length-1))/2;
   Q.forEach((q,i)=>{const w=tw(q,13)+26;s.chips.push([cx2,FY+FH+20,w,30]);s.chipQ.push(['anything for redness?','no fragrance please','what is rhassoul?','do you use parabens?','dry and tight after washing'][i]);
    o+=`<path d="${capsule(cx2,FY+FH+20,w,30)}" fill="${W(s.hc===i?.16:.07)}"/>`+tx(cx2+w/2,FY+FH+40,q,13,{c:'#fff',op:.7});cx2+=w+8})}
  return o}};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');if(sb)sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
