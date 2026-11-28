{
const {COMP,mount,foam,calm,relax,clampRect,tx,tw,SND,AU,ac,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.16)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const _cv=document.createElement('canvas').getContext('2d');const mw=(t,fs)=>{_cv.font=`400 ${fs}px "Inter Tight", Helvetica, Arial`;return _cv.measureText(t).width};
const VW=1200,VH=880,CX=600,CY=548;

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
/* ---------- the composer ---------- */
const FX=160,FW=880,FY=104,LH=28,TS=18,TX=FX+66;
const SKIN=['Any skin','Dry skin','Oily skin','Sensitive skin'],SKINC={'Dry skin':'dry','Oily skin':'oily','Sensitive skin':'sensitive'};
const LABEL={img:['Glycerin','Aloe','Shea butter','Lavender','Sodium benzoate','Xanthan gum','Parabens','Sulfates','Synthetic fragrance'],
 link:['Niacinamide','Glycerin','Squalane','Citric acid','Silicones','Phthalates']};
const QUICK=[['redness','anything for redness?'],['no fragrance','no fragrance please'],['what is rhassoul','what is rhassoul?'],['parabens?','do you use parabens?'],['dry and tight','dry and tight after washing']];
const DEMO=[{q:'anything for redness?'},{q:'no fragrance please'},{q:'what is rhassoul?'},{att:'img',q:'is this one ok for me?'},{q:'my skin gets tight in winter and a bit red after shaving, anything gentle?'}];
function wrap(str,width){const out=[];str.split('\n').forEach(par=>{const words=par.split(/(\s+)/);let line='';words.forEach(w=>{if(mw(line+w,TS)>width&&line.trim()){out.push(line);line=w.replace(/^\s+/,'')}else line+=w});out.push(line)});return out}
function inR(s,r){return r&&s.px>r[0]&&s.px<r[0]+r[2]&&s.py>r[1]&&s.py<r[1]+r[3]}

COMP.Garden={w:VW,h:VH,init(s){
  s.B=I.map(g=>({g,x:CX,y:CY,r:0,op:1}));
  s.home={};FAM.forEach((f,j)=>{const a=j/7*TAU-Math.PI/2-.45;s.home[f.k]={x:CX+Math.cos(a)*440,y:CY+Math.sin(a)*172}});
  {const a=6/7*TAU-Math.PI/2-.45;s.home.ban={x:CX+Math.cos(a)*440,y:CY+Math.sin(a)*172}}
  s.Bn=BAN.map(n=>({n,x:s.home.ban.x,y:s.home.ban.y,r:0,on:0}));
  s.PR=P.map(p=>({...p}));s.att=[];s.skin='Any skin';
  s.cur='';s.A=null;s.at=-9;s.focus=0;s.wk={};s.menu=0;s.skinOpen=0;s.H=64;
  const box=s.el.parentElement,ta=box.querySelector('textarea'),fi=box.querySelector('input[type=file]');s.ta=ta;s.fi=fi;
  ta.addEventListener('focus',()=>{s.focus=1});ta.addEventListener('blur',()=>{s.focus=0});
  ta.addEventListener('input',()=>{s.cur=ta.value;s.demo=null;s.A=null;SND.tick()});
  ta.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(s.linkMode){COMP.Garden.addLink(s)}else COMP.Garden.ask(s)}
   if(e.key==='Escape'){if(s.linkMode){s.linkMode=0;ta.value=s.keep||'';s.cur=ta.value}else COMP.Garden.reset(s)}
   if(e.key==='Backspace'&&!ta.value&&s.att.length){const a=[...s.att].reverse().find(a=>!a.dead);if(a){a.dead=s.t;SND.pop(14)}}});
  fi.addEventListener('change',()=>{const f=fi.files&&fi.files[0];if(f)COMP.Garden.addImg(s,f.name,URL.createObjectURL(f));fi.value=''});
  const bt=box.querySelector('.demo');if(bt)bt.onclick=()=>{COMP.Garden.reset(s);s.demo={i:0,t:s.t,ph:'att',c:0}};
  const sp=box.querySelector('.spec');if(sp)sp.onclick=()=>{s.spec=!s.spec;sp.textContent=s.spec?'Close spec':'Spec'};
 },
 focus(s){s.ta.focus();setTimeout(()=>s.ta.focus(),0)},
 addImg(s,name,url){s.att.push({type:'img',name,url,k:0,born:s.t});s.A=null;SND.drop(22)},
 addLink(s){const v=s.ta.value.trim();if(/\./.test(v)){const d=v.replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0];s.att.push({type:'link',name:d,k:0,born:s.t});SND.drop(22)}else{s.st=s.t;SND.soft();return}
  s.linkMode=0;s.ta.value=s.keep||'';s.cur=s.ta.value;s.A=null},
 ask(s){const live=s.att.filter(a=>!a.dead);let A;
  if(live.length){const L=[...new Set(live.flatMap(a=>LABEL[a.type]))];A={t:'label',ours:L.filter(n=>I.some(g=>g.n===n)),bans:L.filter(n=>BAN.includes(n)),src:live.map(a=>a.type)}}
  else A=understand(s.cur);
  if(!A)return;s.A=A;s.at=s.t;
  if(A.t==='unknown'){s.st=s.t;SND.soft()}else SND.drop(34)},
 reset(s){s.A=null;s.cur='';s.ta.value='';s.att.forEach(a=>a.dead=a.dead||s.t);s.linkMode=0;s.menu=0;s.demo=null},
 move(s){
  s.hf=inR(s,[FX,FY,FW,s.H]);s.hplus=Math.hypot(s.px-s.plus.x,s.py-s.plus.y)<20;s.hsend=Math.hypot(s.px-s.send.x,s.py-s.send.y)<20;s.hskin=inR(s,s.skinR);
  s.hpet=-1;(s.pet||[]).forEach((p,i)=>{if(s.menu>.6&&Math.hypot(s.px-p.x,s.py-p.y)<p.r)s.hpet=i});
  s.hso=-1;(s.skinOpts||[]).forEach((r,i)=>{if(s.skinOpen>.6&&inR(s,r))s.hso=i});
  s.hatt=null;s.att.forEach(a=>{if(!a.dead&&inR(s,a.rect))s.hatt=a});
  s.hc=-1;(s.chips||[]).forEach((c,i)=>{if(inR(s,c))s.hc=i});
  s.hp=-1;s.PR.forEach((p,i)=>{if(inR(s,p.rect))s.hp=i});
  const v=s.B.filter(b=>b.r>6&&b.op>.3);s.hi=null;let bd=1e9;v.forEach(b=>{const d=Math.hypot(b.x-s.px,b.y-s.py);if(d<b.r&&d<bd){bd=d;s.hi=b}});
  const btn=s.hplus||s.hsend||s.hskin||s.hpet>=0||s.hso>=0||s.hatt||s.hc>=0||s.hp>=0||s.hi;
  s.el.style.cursor=btn?'pointer':s.hf?'text':''},
 leave(s){s.hf=s.hplus=s.hsend=s.hskin=false;s.hpet=s.hso=s.hc=s.hp=-1;s.hatt=null;s.hi=null},
 down(s){s.pressAt=s.t;
  if(s.hpet>=0){const k=s.pet[s.hpet].k;s.menu=0;if(k==='img'){s.fi.click()}else{s.linkMode=1;s.keep=s.ta.value;s.ta.value='';s.cur='';COMP.Garden.focus(s)}SND.tick();return}
  if(s.hso>=0){s.skin=SKIN[s.hso];s.skinOpen=0;SND.tick();if(s.A)s.at=s.t;return}
  if(s.menu&&!s.hplus){s.menu=0}if(s.skinOpen&&!s.hskin){s.skinOpen=0}
  if(s.hatt){const a=s.hatt,r=a.rect;if(s.px>r[0]+r[2]-22&&s.py<r[1]+22){a.dead=s.t;SND.pop(14);s.A=null;return}}
  if(s.hplus){s.menu=s.menu?0:1;s.pressed='plus';SND.tick();return}
  if(s.hsend){s.pressed='send';if(s.linkMode)COMP.Garden.addLink(s);else COMP.Garden.ask(s);COMP.Garden.focus(s);return}
  if(s.hskin){s.skinOpen=s.skinOpen?0:1;s.pressed='skin';SND.tick();return}
  if(s.hf){s.pressed='field';COMP.Garden.focus(s);return}
  if(s.hc>=0){const q=QUICK[s.hc][1];s.ta.value=q;s.cur=q;s.demo=null;COMP.Garden.ask(s);return}
  if(s.hi){const q='what is '+s.hi.g.n.toLowerCase()+'?';s.ta.value=q;s.cur=q;s.demo=null;COMP.Garden.ask(s);return}
  if(s.hp>=0){s.A={t:'product',p:s.PR[s.hp]};s.at=s.t;SND.drop(30);return}
  if(s.A)COMP.Garden.reset(s)},
 up(s){s.pressed=null},
 step(s,dt){
  /* demo */
  if(s.demo){const d=s.demo,it=DEMO[d.i],e=s.t-d.t;
   if(d.ph==='att'){if(it.att){if(e>.3){s.menu=1}if(e>1.1){s.menu=0;COMP.Garden.addImg(s,'label.jpg',null);d.ph='type';d.t=s.t;d.c=0}}else{d.ph='type';d.t=s.t;d.c=0}}
   else if(d.ph==='type'){const Q=it.q,n=Math.min(Q.length,Math.floor(e/.045));if(n!==d.c){d.c=n;s.cur=Q.slice(0,n);s.ta.value=s.cur;SND.tick()}if(n>=Q.length&&e>Q.length*.045+.6){COMP.Garden.ask(s);d.ph='hold';d.t=s.t}}
   else if(d.ph==='hold'&&e>4.4){d.ph='clear';d.t=s.t;s.A=null}
   else if(d.ph==='clear'&&e>1){s.cur='';s.ta.value='';s.att.forEach(a=>a.dead=a.dead||s.t);d.i++;d.ph='att';d.t=s.t;if(d.i>=DEMO.length)s.demo=null}}
  s.att.forEach(a=>{a.k=calm(a,'k',a.dead?0:1,.08,.6)});s.att=s.att.filter(a=>!(a.dead&&a.k<.03));
  s.menuK=go(s,'menuK_',s.menu?1:0,.2);s.skinK=go(s,'skinK_',s.skinOpen?1:0,.2);
  /* field size: attachments row + wrapped lines */
  const sendW=36,skinW=mw(s.skin,13)+40;s.tw_=FW-66-skinW-sendW-40;
  s.lines=wrap(s.cur||'',s.tw_);const nl=Math.min(5,Math.max(1,s.lines.length)),hasAtt=s.att.some(a=>!a.dead);
  const Ht=18+(hasAtt?52:0)+nl*LH+18;s.H=calm(s,'H',Math.max(64,Ht),.08,.6);
  s.shake=Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0);
  /* answer */
  const A=s.A,skinC=SKINC[s.skin];let ans=[],out=[];const score=new Map();
  if(A&&A.t==='concern'){const cons=[...A.cons,...(skinC&&!A.cons.includes(skinC)?[skinC]:[])];I.forEach(g=>{const k=A.cons.filter(c=>g.c.includes(c)).length;if(k){score.set(g.n,k*(g.h?2:1)+(skinC&&g.c.includes(skinC)?1:0))}});ans=[...score.keys()]}
  if(A&&A.t==='list')ans=A.L.map(g=>g.n);
  if(A&&A.t==='what')ans=[A.g.n];
  if(A&&A.t==='avoid')out=A.L.map(g=>g.n);
  if(A&&A.t==='product')ans=I.filter(g=>g.p.includes(A.p.k)&&g.f!=='keep').map(g=>g.n);
  if(A&&A.t==='label'){ans=A.ours;A.ours.forEach(n=>{const g=I.find(g=>g.n===n);score.set(n,g.f==='keep'?1:2)})}
  s.live=null;if(!A&&s.cur.trim()&&!s.linkMode){const L=live(s.cur);if(L.length){s.live=L;L.forEach(([n,k])=>{ans.push(n);score.set(n,k+(skinC&&I.find(g=>g.n===n).c.includes(skinC)?1:0))})}}
  s.ans=ans;s.out=out;
  /* products */
  s.PR.forEach(p=>{let lit=0,dim=0,cut=0;p.cnt=0;
   if(A&&(A.t==='concern'||A.t==='list'||A.t==='label')){p.cnt=I.filter(g=>ans.includes(g.n)&&g.p.includes(p.k)&&g.f!=='keep').length}
   if(A&&(A.t==='concern'||A.t==='list')){lit=p.cnt?1:0;dim=1-lit}
   else if(A&&A.t==='what'){lit=A.g.p.includes(p.k)?1:0;dim=1-lit}
   else if(A&&A.t==='avoid'){cut=I.some(g=>out.includes(g.n)&&g.p.includes(p.k))?1:0;lit=1-cut;dim=cut}
   else if(A&&A.t==='product'){lit=p===A.p?1:0;dim=1-lit}
   p.lit_=go(p,'lit_',lit,.12);p.dim_=go(p,'dim_',dim,.12);p.cut_=go(p,'cut_',cut,.12)});
  if(A&&A.t==='label'){const best=Math.max(...s.PR.map(p=>p.cnt));s.PR.forEach(p=>{const l=p.cnt===best&&best>0?1:0;p.lit_=go(p,'litl',l,.12);p.dim_=go(p,'diml',1-l,.12)})}
  {const best=Math.max(0,...s.PR.map(p=>p.cnt));s.best=best?s.PR.filter(p=>p.cnt===best).map(p=>p.n):[]}
  /* bubbles: matches come forward; the others keep their families and step back */
  const back=!!(s.live||(A&&A.t!=='unknown'&&A.t!=='ban')),push=s.live?1.16:1,nA=ans.length;
  s.B.forEach(b=>{const g=b.g,H=s.home[g.f];let tr=g.f==='keep'?13:g.h?27:19,ax=CX+(H.x-CX)*push,ay=CY+(H.y-CY)*push,op=1,grp=g.f;
   if(back){op=.32;tr*=s.live?.66:.82}
   if(A&&A.t==='ban')op=.4;
   if(ans.includes(g.n)){grp='ans';op=1;ax=CX;ay=CY;
    if(A&&A.t==='what'){tr=92;ax=CX-170}else{const sc=score.get(g.n)||1;tr=A&&A.t==='product'?(g.h?40:28):cl(18+sc*11,24,58);if(nA>10)tr*=.8}}
   if(out.includes(g.n)){grp='out';op=1;tr=26;ax=CX;ay=CY}
   if(s.hi===b&&!(A&&A.t==='what'))tr+=4;
   b.ax=ax;b.ay=ay;b.grp=grp;b.r=calm(b,'r',tr,.065,.6);b.op=go(b,'op',op,.12)});
  const groups={};s.B.forEach(b=>{(groups[b.grp]=groups[b.grp]||[]).push(b)});
  Object.entries(groups).forEach(([k,G])=>{const c=k==='ans'||k==='out'?{x:k==='ans'&&A&&A.t==='what'?CX-170:CX,y:CY}:{x:CX+(s.home[k].x-CX)*push,y:CY+(s.home[k].y-CY)*push};for(let i=0;i<3;i++)relax(G,{grav:.05,cx:c.x,cy:c.y,ov:.92})});
  clampRect(s.B,20,VW-20,FY+s.H+70,VH-104);
  /* never-in-Soapwort */
  const banOn=A&&A.t==='ban',labelBans=A&&A.t==='label'?A.bans:[];
  s.Bn.forEach(b=>{const on=(banOn&&A.ban.includes(b.n))||labelBans.includes(b.n);b.ax=banOn?CX:s.home.ban.x;b.ay=banOn?CY:s.home.ban.y;b.r=calm(b,'r',banOn?(on?62:30):(on?34:16),.065,.6);b.on=go(b,'on_',on?1:0,.12)});
  for(let i=0;i<3;i++)relax(s.Bn,{grav:.05,cx:s.Bn[0].ax,cy:s.Bn[0].ay,ov:.9});
 },
 draw(s){const A=s.A,a=A?cl((s.t-s.at)/.6,0,1):0;let o='';
  /* site frame */
  o+=tx(60,52,'Soapwort',20,{c:'#fff',a:'start',w:300});
  ['Shop','Ingredients','Ritual','About'].forEach((t,i)=>{o+=tx(560+i*92,52,t,14,{c:'#fff',op:t==='Ingredients'?.95:.45,a:'start'})});
  o+=`<rect x="652" y="62" width="${tw('Ingredients',14)}" height="1.4" fill="#fff" fill-opacity=".8"/>`;
  /* families */
  const groups={};s.B.forEach(b=>{if(b.r>.5)(groups[b.grp]=groups[b.grp]||[]).push(b)});
  Object.entries(groups).forEach(([k,G])=>{
   if(k==='out'){G.forEach(b=>{o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="none" stroke="${W(.7*b.op)}" stroke-width="1.3" stroke-dasharray="4 4"/>`});return}
   o+=foam(G.map(b=>({...b,fill:FAM.find(f=>f.k===b.g.f).c,op:b.op*(b.g.h?1:.82)})),2.6)});
  FAM.forEach(f=>{const G=s.B.filter(b=>b.grp===f.k);if(!G.length)return;const top=Math.min(...G.map(b=>b.y-b.r)),cx=G.reduce((t,b)=>t+b.x,0)/G.length;
   o+=tx(cx,top-12,f.n,12,{c:'#fff',op:s.live||(A&&A.t!=='unknown')?.28:.6})});
  s.B.forEach(b=>{if(b.r<12||b.op<.2)return;const big=b.r>30,show=b.r>17;if(!show)return;
   const fs=cl(b.r*.3,9.5,b.grp==='ans'&&A&&A.t==='what'?22:13);o+=tx(b.x,b.y+(big&&b.grp==='ans'?-1:fs*.35),b.g.n,fs,{c:'#fff',op:.95*b.op});
   if(b.grp==='ans'&&big&&!(A&&A.t==='what'))o+=tx(b.x,b.y+14,b.g.d,10.5,{c:'#fff',op:.65})});
  if(s.hi&&s.hi.r<=17)o+=tx(s.hi.x,s.hi.y-s.hi.r-8,s.hi.g.n,12,{c:'#fff',op:.9});
  /* never in Soapwort */
  const banOn=A&&A.t==='ban';
  s.Bn.forEach(b=>{o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${W(.04+.85*b.on)}" stroke="${W(.35)}" stroke-width="1" stroke-dasharray="3 4"/>`;
   if(b.r>26)o+=tx(b.x,b.y+4,b.n,cl(b.r*.22,9.5,14),{c:b.on>.5?INK:'#fff',op:.85})});
  {const top=Math.min(...s.Bn.map(b=>b.y-b.r)),cx=s.Bn.reduce((t,b)=>t+b.x,0)/s.Bn.length;o+=tx(cx,top-12,'Never in Soapwort',12,{c:'#fff',op:.6})}
  if(A&&A.t==='what'){const g=A.g,X=CX-40,Y=CY-40,f=FAM.find(f=>f.k===g.f);
   o+=tx(X,Y,g.n,30,{c:'#fff',op:a,a:'start',w:300})+tx(X,Y+26,`${f.n} · ${g.h?'does the main work':'supports the formula'}`,13,{c:'#fff',op:.5*a,a:'start'});
   o+=tx(X,Y+60,g.d[0].toUpperCase()+g.d.slice(1)+(g.c.length?` — for ${g.c.map(c=>CWORD[c]).join(', ')}.`:'.'),16,{c:'#fff',op:.85*a,a:'start'})}
  /* products */
  const PY=VH-70;let x=CX-(P.length*168-12)/2;
  s.PR.forEach((p,i)=>{const w=156,h=50;p.rect=[x,PY,w,h];const hv=s.hp===i,lit=(p.lit_||0)*(A?1:0),dim=p.dim_||0;
   o+=`<path d="${capsule(x,PY,w,h)}" fill="${W(.07+.85*lit+(hv?.06:0))}" fill-opacity="${1-.55*dim}"/>`;
   const ink=lit>.5?INK:'#fff';o+=tx(x+w/2,PY+22,p.n,14,{c:ink,op:1-.55*dim})+tx(x+w/2,PY+38,p.d,10.5,{c:ink,op:.55*(1-.55*dim)});
   if((p.cut_||0)>.05)o+=`<rect x="${x+16}" y="${PY+h/2}" width="${(w-32)*p.cut_}" height="1.3" fill="#fff" fill-opacity=".7"/>`;
   if(A&&A.t==='what'&&lit>.5)o+=`<path d="M${x+w/2},${PY}C${x+w/2},${PY-60} ${CX-170},${CY+150} ${CX-170},${CY+92}" fill="none" stroke="${W(.25*a)}" stroke-width="1.2"/>`;
   x+=w+12});
  /* ===== the composer ===== */
  const H=s.H,fo=go(s,'fo',s.focus?1:0,.15),hv=go(s,'hv',s.hf&&!s.focus?1:0,.2),pr=go(s,'pr',s.pressed==='field'&&s.down?1:0,.3),sh=Math.sin(s.t*38)*7*s.shake;
  const sc=1-.015*pr,X0=FX+FW/2,Y0=FY+H/2;
  o+=`<g transform="translate(${X0+sh},${Y0}) scale(${sc}) translate(${-X0},${-Y0})">`;
  const rad=H>70?28:32;
  o+=`<path d="${rr(FX,FY,FW,H,rad)}" fill="${W(.08+.03*hv+.05*fo+.02*pr)}"/>`;if(fo>.02)o+=`<path d="${rr(FX+.5,FY+.5,FW-1,H-1,rad)}" fill="none" stroke="${W(.22*fo)}"/>`;
  /* attachments */
  let ax=FX+20;const live=s.att;
  live.forEach(at=>{const k=at.k;if(k<.02){at.rect=null;return}const y=FY+16,hh=40;
   if(at.type==='img'){const w=40*k+mw(at.name,12)*k+20*k;at.rect=[ax,y,w,hh];
    o+=`<path d="${rr(ax,y,w,hh,12)}" fill="${W(.1)}"/>`;
    const id='im'+Math.round(at.born*1000);
    if(at.url)o+=`<defs><clipPath id="${id}"><path d="${rr(ax+4,y+4,32*k,32,9)}"/></clipPath></defs><image href="${at.url}" x="${ax+4}" y="${y+4}" width="${32*k}" height="32" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
    else{o+=`<path d="${rr(ax+4,y+4,32*k,32,9)}" fill="${W(.18)}"/>`;[0,1,2].forEach(j=>{o+=`<rect x="${ax+11}" y="${y+12+j*6}" width="${(18-j*4)*k}" height="2" rx="1" fill="#fff" fill-opacity=".55"/>`})}
    if(k>.6)o+=tx(ax+44,y+25,at.name,12,{c:'#fff',op:.8*k,a:'start'})}
   else{const w=(mw(at.name,12)+52)*k;at.rect=[ax,y,w,hh];o+=`<path d="${capsule(ax,y,w,hh)}" fill="${W(.1)}"/>`+`<circle cx="${ax+20}" cy="${y+20}" r="${12*k}" fill="${W(.22)}"/>`;
    if(k>.6)o+=tx(ax+20,y+24,at.name[0].toUpperCase(),11,{c:'#fff',op:k})+tx(ax+38,y+25,at.name,12,{c:'#fff',op:.8*k,a:'start'})}
   if(s.hatt===at){const r=at.rect;o+=`<circle cx="${r[0]+r[2]-6}" cy="${r[1]+6}" r="9" fill="#fff"/>`+tx(r[0]+r[2]-6,r[1]+10,'×',12,{c:INK})}
   ax+=at.rect[2]+8});
  const hasAtt=s.att.some(a=>!a.dead),ty0=FY+18+(hasAtt?52:0);
  /* text, with understood words swelling into pills */
  const lines=s.lines||[''];const marks=s.cur?heard(s.cur):[];let idx=0;let lastX=TX,lastY=ty0+LH/2;
  if(s.cur){lines.slice(0,5).forEach((ln,li)=>{const y=ty0+li*LH+LH/2;const off=s.cur.indexOf(ln,idx);const base=off>=0?off:idx;let xx=TX;
    const m=new Array(ln.length).fill(0);marks.forEach(([i0,i1])=>{for(let i=Math.max(i0,base);i<Math.min(i1,base+ln.length);i++)m[i-base]=1});
    let i=0;while(i<ln.length){let j=i;while(j<ln.length&&m[j]===m[i])j++;const t=ln.slice(i,j),w=mw(t,TS);
     if(m[i]&&!s.linkMode){const key=(base+i)+':'+t;const k=s.wk[key]=lerp(s.wk[key]||0,1,.2);o+=`<path d="${capsule(xx-3,y-15,w+6,30)}" fill="#fff" fill-opacity="${.9*k}"/>`;o+=tx(xx,y+6,t,TS,{c:k>.5?INK:'#fff',a:'start'})}
     else o+=tx(xx,y+6,t,TS,{c:'#fff',a:'start'});xx+=w;i=j}
    lastX=xx;lastY=y;idx=base+ln.length})}
  if(s.focus&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${lastX+1}" y="${lastY-12}" width="1.6" height="24" fill="#fff"/>`;
  if(!s.cur){const ph=s.linkMode?'Paste a link — Enter to attach':hasAtt?'Ask about it — “is this ok for me?”':'Ask our garden — “anything for redness?”';if(!s.focus||s.linkMode||hasAtt)o+=tx(TX,ty0+LH/2+6,ph,TS,{c:'#fff',op:.42,a:'start'})}
  /* add, skin, send — on the bottom row of the field */
  const by=FY+H-32;s.plus={x:FX+33,y:by};const ph_=go(s,'ph',s.hplus?1:0,.25),pp=s.pressed==='plus'&&s.down?1:0;
  o+=`<circle cx="${s.plus.x}" cy="${by}" r="${18*(1-.08*pp)}" fill="${W(.1+.08*ph_+.08*s.menuK)}"/>`;
  o+=`<g transform="translate(${s.plus.x},${by}) rotate(${45*s.menuK})"><path d="M-7,0H7M0,-7V7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const skinW=mw(s.skin,13)+40,sendX=FX+FW-34;s.send={x:sendX,y:by};const skX=sendX-26-skinW;s.skinR=[skX,by-16,skinW,32];
  const hk=go(s,'hk',s.hskin?1:0,.25);o+=`<path d="${capsule(skX,by-16,skinW,32)}" fill="${W(.07+.07*hk+.08*s.skinK)}"/>`+tx(skX+16,by+5,s.skin,13,{c:'#fff',op:.85,a:'start'});
  o+=`<path d="M${skX+skinW-20},${by-2}l4,4l4,-4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round" transform="rotate(${180*s.skinK} ${skX+skinW-16} ${by})"/>`;
  const ready=!!(s.cur.trim()||hasAtt),hs=go(s,'hs',s.hsend?1:0,.25),ps=s.pressed==='send'&&s.down?1:0;
  o+=`<circle cx="${sendX}" cy="${by}" r="${18*(1-.08*ps)}" fill="${ready?'#fff':W(.1+.06*hs)}" fill-opacity="${ready?.9+.1*hs:1}"/>`;
  o+=`<path d="M${sendX},${by+7}V${by-7}M${sendX-6},${by-1}L${sendX},${by-7}L${sendX+6},${by-1}" fill="none" stroke="${ready?INK:'#fff'}" stroke-opacity="${ready?1:.5}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  o+='</g>';
  /* add menu: two petals bud from the plus */
  s.pet=[];if(s.menuK>.02){const k=s.menuK;[['img','Image'],['link','Link']].forEach(([kk,lab],i)=>{const p={k:kk,x:FX+33+i*82*k,y:FY+H+52*k,r:34*k};s.pet.push(p);
   const hv2=s.hpet===i;o+=`<path d="M${FX+33-8*k},${FY+H-14}Q${p.x},${p.y-30} ${p.x-10*k},${p.y-p.r+4}L${p.x+10*k},${p.y-p.r+4}Q${p.x},${p.y-30} ${FX+33+8*k},${FY+H-14}Z" fill="${W(.08*k)}"/>`;
   o+=`<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${hv2?'#fff':W(.14)}"/>`;
   if(kk==='img')o+=`<g transform="translate(${p.x-9},${p.y-14})" opacity="${k}"><rect x="0" y="0" width="18" height="14" rx="3" fill="none" stroke="${hv2?INK:'#fff'}" stroke-width="1.4"/><path d="M2,12l5,-5l4,4l3,-3l3,3" fill="none" stroke="${hv2?INK:'#fff'}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
   else o+=`<g transform="translate(${p.x},${p.y-7})" opacity="${k}"><path d="M-3,3l6,-6M-6,1l-2,2a3.5,3.5 0 0 0 5,5l2,-2M6,-1l2,-2a3.5,3.5 0 0 0 -5,-5l-2,2" fill="none" stroke="${hv2?INK:'#fff'}" stroke-width="1.4" stroke-linecap="round"/></g>`;
   o+=tx(p.x,p.y+16,lab,12,{c:hv2?INK:'#fff',op:k})})}
  /* skin menu */
  s.skinOpts=[];if(s.skinK>.02){const k=s.skinK,r0=s.skinR;SKIN.forEach((t,i)=>{const w=r0[2]+30,y=r0[1]+40+i*38*k;const r=[r0[0]+r0[2]-w,y,w,34];s.skinOpts.push(r);const on=t===s.skin,hv3=s.hso===i;
   o+=`<path d="${capsule(r[0],r[1],r[2],r[3]*k)}" fill="${on?W(.9):W(hv3?.2:.12)}" fill-opacity="${k}"/>`;if(k>.5)o+=tx(r[0]+16,r[1]+22,t,13,{c:on?INK:'#fff',op:k,a:'start'})})}
  /* answer line / quick asks */
  let line=null;const LY=FY+H+34;
  if(A){if(A.t==='concern'){const n=s.ans.length,c=A.cons.map(c=>CWORD[c]).join(' and ');line=`${num(n)} that help with ${c}${SKINC[s.skin]?', for '+s.skin.toLowerCase():''}.${s.best.length?` ${s.best.join(' and ')} ${s.best.length>1?'have':'has'} the most of them.`:''}`}
   else if(A.t==='list')line=`${num(s.ans.length)} ${A.what==='scent'?'carry scent':'in '+A.what}.`;
   else if(A.t==='avoid'){const free=s.PR.filter(p=>!I.some(g=>s.out.includes(g.n)&&g.p.includes(p.k)));line=`${s.out.join(', ')} ${s.out.length>1?'are':'is'} set aside. ${num(free.length)} of ${P.length} are free of ${A.what}${free.length?': '+free.map(p=>p.n).join(', '):''}.`}
   else if(A.t==='ban')line=`Never in Soapwort. No ${A.ban.join(' or ').toLowerCase()}, in any bottle.`;
   else if(A.t==='product')line=`${A.p.n} · ${A.p.d}. What does the work in it.`;
   else if(A.t==='label')line=`Read ${A.ours.length+A.bans.length} ingredients. ${num(A.ours.length)} we use too${A.bans.length?`; ${A.bans.length} are never in Soapwort: ${A.bans.join(', ')}`:''}.${s.best.length?` Closest: ${s.best[0]}.`:''}`;
   else if(A.t==='unknown')line='We don’t know that one yet. Try how your skin feels, or an ingredient.'}
  if(!A&&s.live)line=`${num(s.live.length)} ${s.live.length>1?'matches':'match'} so far. Enter to ask.`;
  if(line&&s.menuK<.5)o+=tx(CX,LY,line,15,{c:'#fff',op:!A&&s.live?.55:.8*Math.max(a,.2)});
  s.chips=[];if(!A&&!s.cur&&!hasAtt&&s.menuK<.05&&!s.linkMode){let cx2=CX-(QUICK.reduce((t,q)=>t+mw(q[0],13)+26,0)+8*(QUICK.length-1))/2;
   QUICK.forEach(([t],i)=>{const w=mw(t,13)+26,y=FY+H+18;s.chips.push([cx2,y,w,30]);o+=`<path d="${capsule(cx2,y,w,30)}" fill="${W(s.hc===i?.16:.07)}"/>`+tx(cx2+w/2,y+20,t,13,{c:'#fff',op:.7});cx2+=w+8})}
  if(s.spec)o+=COMP.Garden.specView(s);
  return o},
 specView(s){let o=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#0d0c0b" fill-opacity=".96"/>`;
  o+=tx(60,60,'Spec · Ask our garden',22,{c:'#fff',a:'start',w:300});
  /* the four states, drawn at full size */
  const st=[['Enabled',.08,0,0],['Hover',.11,0,0],['Pressed',.13,0,1],['Selected',.13,1,0]];
  st.forEach(([n,f,sel,pr],i)=>{const x=60,y=100+i*84,w=520,h=60,sc=pr?.985:1;
   o+=tx(x,y-6,n,12,{c:'#fff',op:.5,a:'start'});o+=`<g transform="translate(${x+w/2},${y+h/2+6}) scale(${sc}) translate(${-(x+w/2)},${-(y+h/2+6)})"><path d="${capsule(x,y+6,w,h)}" fill="${W(f)}"/>`;
   if(sel)o+=`<path d="${capsule(x+.5,y+6.5,w-1,h-1)}" fill="none" stroke="${W(.22)}"/>`;
   o+=`<circle cx="${x+33}" cy="${y+36}" r="18" fill="${W(.1+(i===1?.08:0))}"/><path d="M${x+26},${y+36}H${x+40}M${x+33},${y+29}V${y+43}" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
   o+=tx(x+66,y+42,sel?'anything for ':'Ask our garden',18,{c:'#fff',op:sel?1:.42,a:'start'});if(sel){const wx=x+66+mw('anything for ',18);o+=`<path d="${capsule(wx-3,y+21,mw('red',18)+6,30)}" fill="#fff" fill-opacity=".9"/>`+tx(wx,y+42,'red',18,{c:INK,a:'start'})+`<rect x="${wx+mw('red',18)+2}" y="${y+24}" width="1.6" height="24" fill="#fff"/>`}
   o+=`<circle cx="${x+w-34}" cy="${y+36}" r="18" fill="${sel?W(.9):W(.1)}"/></g>`});
  /* multi line + attachments */
  {const x=60,y=448,w=520,h=18+52+3*LH+18;o+=tx(x,y-6,'Multi-line, with an image and a link',12,{c:'#fff',op:.5,a:'start'});
   o+=`<path d="${rr(x,y+6,w,h,28)}" fill="${W(.13)}"/><path d="${rr(x+.5,y+6.5,w-1,h-1,28)}" fill="none" stroke="${W(.22)}"/>`;
   o+=`<path d="${rr(x+20,y+22,112,40,12)}" fill="${W(.1)}"/><path d="${rr(x+24,y+26,32,32,9)}" fill="${W(.18)}"/>`+tx(x+64,y+47,'label.jpg',12,{c:'#fff',op:.8,a:'start'});
   o+=`<path d="${capsule(x+140,y+22,150,40)}" fill="${W(.1)}"/><circle cx="${x+160}" cy="${y+42}" r="12" fill="${W(.22)}"/>`+tx(x+160,y+46,'O',11,{c:'#fff'})+tx(x+178,y+47,'otherbrand.com',12,{c:'#fff',op:.8,a:'start'});
   ['my skin gets tight in winter and a bit','red after shaving, is this one ok for','me?'].forEach((t,i)=>{o+=tx(x+66,y+6+18+52+i*LH+LH/2+6,t,18,{c:'#fff',a:'start'})})}
  /* numbers */
  const R=[['Field','880 wide · 64 high (one line) · grows 28 per line, up to 5 lines'],['Corner','32 one line · 28 multi-line'],['Padding','18 top and bottom · text starts 66 from the left'],
   ['Fill','white 8% enabled · 11% hover · 13% pressed (scale 98.5%) · 13% selected + 1 px stroke white 22%'],['Text','Inter Tight Regular 18 / line height 28 · white 100% · hint white 42%'],
   ['Understood words','white pill 30 high, radius 15 · text #141413'],['Add','36 circle · white 10% → 18% hover · + turns 45° to × when open · petals 68 circle'],
   ['Attachments','40 high · image thumb 32, radius 9 · link chip radius 20 · gap 8 · × on hover'],['Skin selector','32 high, radius 16 · Inter Tight 13 · menu items 34 high'],
   ['Send','36 circle · white 10% empty · white 90% when there is something to send · arrow 1.7 stroke'],['Answer line','Inter Tight 15 · white 80% · 34 below the field'],
   ['Bubbles','main work r 27 · support r 19 · keepers r 13 · walls 2.6 · answers r 24–58 by how much they help']];
  let yy=100;R.forEach(([k,v])=>{o+=tx(640,yy,k,12,{c:'#fff',op:.5,a:'start'});const parts=v.split(' · ');let ln='';const L=[];parts.forEach(p=>{const t=ln?ln+' · '+p:p;if(mw(t,14)>500&&ln){L.push(ln);ln=p}else ln=t});L.push(ln);
   L.forEach((l,j)=>{o+=tx(640,yy+20+j*19,l,14,{c:'#fff',op:.85,a:'start'})});yy+=30+L.length*19});
  return o}};
const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return `M${x+r},${y}H${x+w-r}A${r},${r} 0 0 1 ${x+w},${y+r}V${y+h-r}A${r},${r} 0 0 1 ${x+w-r},${y+h}H${x+r}A${r},${r} 0 0 1 ${x},${y+h-r}V${y+r}A${r},${r} 0 0 1 ${x+r},${y}Z`};

document.querySelectorAll('[data-b]').forEach(el=>mount(el,COMP[el.dataset.b],{fit:true}));
const sb=document.getElementById('snd');if(sb)sb.onclick=()=>{AU.on=!AU.on;sb.textContent=AU.on?'Sound on':'Sound off';if(AU.on){ac().resume();SND.chime()}};
}
