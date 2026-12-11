{
const {COMP,mount,foam,calm,relax,clampRect,tx,tw,SND,AU,ac,capsule}=window.SW;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
let UIT=null,CURC='#6e7a5c';const W=a=>UIT?UIT(a):`rgba(255,255,255,${a})`,INK='#141413';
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
const CONCERN={redness:/red|rosacea|irritat|flush|calm|sooth|angry/,dry:/dry|dehydrat/,tight:/tight|stretch/,oily:/oily|greas|shin(y|e)/,pores:/pore|blackhead/,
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
 add(/fragrance|scent|perfume|essential oil|\bnuts?\b/);add(/\b(no|without|free of|avoid|allergic)\b/);
 /* a 'no' / 'without' is one thought with the word after it: 'no fragrance' reads as one pill, not two */
 out.sort((a,b)=>a[0]-b[0]);const NEG=/^(no|without|free of|avoid|allergic)$/;for(let i=0;i<out.length-1;i++){const a=out[i],b=out[i+1];if(NEG.test(s.slice(a[0],a[1]))&&/^\s+$/.test(s.slice(a[1],b[0]))){a[1]=Math.max(a[1],b[1]);out.splice(i+1,1);i--}}return out}

/* live: what the letters typed so far point at */
function live(q){const s=q.toLowerCase();const words=s.split(/[^a-z]+/).filter(Boolean);if(!words.length)return[];const w=words[words.length-1];if(w.length<2&&words.length<2)return[];
 const hit=new Map();const add=(g,k)=>hit.set(g.n,Math.max(hit.get(g.n)||0,k));
 I.forEach(g=>{const n=g.n.toLowerCase();if(n.startsWith(s.trim()))add(g,3);else if(w.length>=2&&n.split(' ').some(p=>p.startsWith(w)))add(g,2)});
 words.forEach(x=>{if(x.length<3)return;Object.keys(CONCERN).forEach(k=>{if(CONCERN[k].test(x)||k.startsWith(x))I.forEach(g=>{if(g.c.includes(k))add(g,g.h?2:1)})});
  if('fragrance'.startsWith(x)||'scent'.startsWith(x))I.forEach(g=>{if(g.sc)add(g,2)});
  FAM.forEach(f=>{if(f.n.toLowerCase().split(/[^a-z]+/).some(p=>p.length>2&&p.startsWith(x)))I.forEach(g=>{if(g.f===f.k)add(g,1)})})});
 return [...hit.entries()]}
const SOLOK={field:['fg','frect','att','text','mag','ghost','fclose','stage','what'],
 chips:['fg','frect','text','send','fclose','chips','fly'],
 skin:['fg','skinpill','fclose','menus0','skinmenu'],plus:['fg','plus','fclose','menus0','plusmenu'],
 upload:['drop'],photos:['fg','att','fclose'],
 link:['fg','frect','att','text','plus','send','fclose','menus0','plusmenu'],pager:['pager'],filter:['fg','skinpill','fclose','menus0','skinmenu','stage']};
/* ---------- the composer ---------- */
const ST=['plant','oil','water','active','keep','sea'],BH=300,SMAX=6*BH-538+60;
const SBG={plant:'#4a5040',oil:'#463a2c',water:'#26363a',active:'#2a2230',keep:'#1a1917',sea:'#0b1114'};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const FX=160,FW=880,FY=104,LH=28,TS=18,TX=FX+66;
const SKIN=['Any skin','Dry skin','Oily skin','Sensitive skin'],SKINC={'Dry skin':'dry','Oily skin':'oily','Sensitive skin':'sensitive'};
const LABEL={img:['Aqua','Sulfates','Glycerin','Cocamidopropyl betaine','Aloe','Shea butter','Lavender','Citric acid','Xanthan gum','Phenoxyethanol','Parabens','Synthetic fragrance'],
 link:['Aqua','Niacinamide','Glycerin','Silicones','Squalane','Hyaluronic acid','Butylene glycol','Citric acid','Phthalates','Carbomer']};
/* a link reads as its page: the domain while it loads, then the page's title */
const LINKT={'theordinary.com':'Niacinamide 10% + Zinc 1%','sephora.com':'Glow Drops','cerave.com':'Hydrating Facial Cleanser','glossier.com':'Milky Jelly Cleanser','aesop.com':'Parsley Seed Facial Cleanser'};
const EZs=u=>u*u*(3-2*u);
function linkInfo(v){const u=v.trim().replace(/^https?:\/\//,'').replace(/^www\./,''),d=u.split('/')[0].toLowerCase(),seg=u.split('/').filter(Boolean).slice(1).pop()||'';
 const fromSlug=seg.replace(/[?#].*$/,'').replace(/\.[a-z]+$/,'').replace(/[-_]+/g,' ').replace(/\b(rdn|p|products?|en us|en)\b/gi,'').trim();
 const t=LINKT[d]||(fromSlug.length>2?fromSlug.replace(/\b\w/g,c=>c.toUpperCase()).slice(0,34):'Product page');return{d,t,url:v.trim()}}
const DEMOATT={img:{name:'my cleanser, back label',kind:'Your bottle'},link:{name:'sephora.com · Glow Drops',kind:'Glow Drops'}};
const src_link=live=>live.some(a=>a.type==='link');
const SKINWHY={dry:'drying',oily:'heavy',sensitive:'can sting'};
const QUICK=[['redness','anything for redness?'],['no fragrance','no fragrance please'],['what is rhassoul','what is rhassoul?'],['parabens?','do you use parabens?'],['dry and tight','dry and tight after washing']];
const DEMO=[{q:'anything for redness?'},{q:'no fragrance please'},{q:'what is rhassoul?'},{att:'img',q:'is this one ok for me?'},{q:'my skin gets tight in winter and a bit red after shaving, anything gentle?'}];
function wrap(str,width){const out=[];str.split('\n').forEach(par=>{/* Chinese and Japanese have no spaces: every character is its own break point */const words=par.split(/(\s+|[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF])/).filter(Boolean);let line='';words.forEach(w=>{if(mw(line+w,TS)>width&&line.trim()){out.push(line);line=w.replace(/^\s+/,'')}else line+=w;while(line.length>1&&mw(line,TS)>width){let k=line.length-1;while(k>1&&mw(line.slice(0,k),TS)>width)k--;out.push(line.slice(0,k));line=line.slice(k)}});out.push(line)});return out}
/* bubble squeeze: the hovered one swells and the rest give up the room, nearest give the most — the row keeps its length */
/* one family header for every mode: big name, a count, and a row of drops. pos is the (fractional) current family, or -1 for none.
   hovered drops open into a capsule with the family's name; the current mark is one cream drop that stretches across as it moves */
function famHead(s,pos,k,X,Y,title,count,L){let o='';const n=FAM.length;L=L||{fs:34,a:'start',d:'h'};const fs=L.fs,mid=L.a==='middle',sub=Math.max(13,fs*.36);
 const head=(x,y,t,c,op)=>L.eb?tx(x,y-fs*.95,c,sub,{c:'#fff',op:.55*op,a:L.a})+tx(x,y,t,fs,{c:'#fff',op,a:L.a}):tx(x,y,t,fs,{c:'#fff',op,a:L.a})+tx(x,y+sub+16,c,sub,{c:'#fff',op:.5*op,a:L.a});
 if(title)o+=head(X,Y,title,count,k);
 else if(s.PG==='4'&&!mid){}
 else FAM.forEach((f,j)=>{const w=Math.max(0,1-Math.abs(j-pos));const e=Math.pow(cl((w-.42)/.58,0,1),1.6);if(e<.01)return;const off=(j-pos)*-40,c=I.filter(g=>g.f===f.k).length;
  o+=head(mid?X:X+off,mid?Y+off*.5:Y,f.n,`${c} ingredients`,e*k)});
 const E=FAM.map((f,j)=>{const e=cs(s,'fhE'+j,s.hd===j?1:0);s['fhE'+j]=e;return e}),ws=FAM.map((f,j)=>lerp(8,mw(f.n,11)+22,E[j])),hs=E.map(e=>lerp(8,24,e));let cur=-1,ec=0;
 if(L.d==='v'){const right=L.dx>600,X0=L.dx,n2=n,y0=(L.eb?Y-fs*2.2:Y-fs)-((n2-1)*26)/2+40,ys=FAM.map((f,j)=>y0+j*26);
  FAM.forEach((f,j)=>{const x=right?X0-ws[j]+8:X0;s.dots.push([x-4,ys[j]-13,ws[j]+8,26]);o+=`<path d="${capsule(x,ys[j]-hs[j]/2,ws[j],hs[j])}" fill="${W(.22*k+.1*E[j])}"/>`;if(E[j]>.3)o+=tx(x+ws[j]/2,ys[j]+4,f.n,11,{c:'#fff',op:(E[j]-.3)/.7*k})});
  if(pos>=0){const p0=cl(Math.floor(pos),0,n-1),p1=cl(p0+1,0,n-1),fr=cl(pos-p0,0,1);cur=Math.round(pos);const T=lerp(ys[p0],ys[p1],fr*fr)-4,B=lerp(ys[p0],ys[p1],1-(1-fr)*(1-fr))+4,xc=right?X0:X0;
   if(!(E[cur]>.3))o+=`<path d="${rr(xc,T,8,B-T,4)}" fill="#efe8dc" fill-opacity="${k}"/>`}
  return o}
 if(s.PG&&!mid){const cy_=L.eb?Y+30:Y+sub+16+30;return o+famPager(s,pos,k,X,cy_+(s.PG==='3'||s.PG==='4'?6:16))}
 const tot=ws.reduce((a,b)=>a+b,0)+8*(n-1),xs=[];let x0=mid?X-tot/2:X;const cy=L.eb?Y+30:Y+sub+16+30;
 FAM.forEach((f,j)=>{xs.push(x0);s.dots.push([x0-4,cy-14,ws[j]+8,28]);o+=`<path d="${capsule(x0,cy-hs[j]/2,ws[j],hs[j])}" fill="${W(.22*k+.1*E[j])}"/>`;x0+=ws[j]+8});
 if(pos>=0){const p0=cl(Math.floor(pos),0,n-1),p1=cl(p0+1,0,n-1),fr=cl(pos-p0,0,1),cxs=j=>xs[j]+ws[j]/2;cur=Math.round(pos);
  const L0=lerp(cxs(p0),cxs(p1),fr*fr)-4,R0=lerp(cxs(p0),cxs(p1),1-(1-fr)*(1-fr))+4;ec=E[cur]*(Math.abs(pos-cur)<.15?1:0);
  const La=lerp(L0,xs[cur],ec),Ra=lerp(R0,xs[cur]+ws[cur],ec),ha=lerp(8,hs[cur],ec);o+=`<path d="${capsule(La,cy-ha/2,Ra-La,ha)}" fill="#efe8dc" fill-opacity="${k}"/>`}
 FAM.forEach((f,j)=>{const e=E[j];if(e>.3)o+=tx(xs[j]+ws[j]/2,cy+4,f.n,11,{c:j===cur&&ec>.5?INK:'#fff',op:(e-.3)/.7*k})});return o}
/* family pager, three ways in the foam grammar
   1 · tab bar (Othership 09): the current family is a cream capsule with its photo and name, the others wait as photo bubbles; the air moves into the one you pick
   2 · lines (Proposal · Navigation): photo bubbles in a bag; hover inflates, neighbours give way; the current one carries a cream dot and its name
   3 · radio (Proposal · Selector): small dots; the current one inflates into a cream bubble holding its count */
function famPager(s,pos,k,X,cy){let o='';const n=FAM.length,cur=cl(Math.round(pos),0,n-1),U=s.uid||'u',ez=u=>u*u*(3-2*u);
 if(!s.pgR)s.pgR=FAM.map(()=>0);if(!s.pgW)s.pgW=FAM.map(()=>0);
 const img=(j,x,y,r,op=1)=>{const id=U+'pg'+j;return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${Math.max(.5,r)}"/></clipPath><image href="${FIMG[FAM[j].k]}" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})" opacity="${op}"/>`};
 const cnt=j=>I.filter(g=>g.f===FAM[j].k).length;
 if(s.PG==='1'){
  /* widths follow live springs so the capsule hands its air to the next one */
  FAM.forEach((f,j)=>{const hv=s.hd===j,tw=j===cur?mw(f.n,13)+62:(hv?40:34);s.pgW[j]=lerp(s.pgW[j]||tw,tw,.14)});
  const H=40,gap=3;let x=X;const tot=s.pgW.reduce((a,b)=>a+b,0)+gap*(n-1);
  o+=`<path d="${capsule(X-5,cy-H/2-5,tot+10,H+10)}" fill="#fff" fill-opacity="${.08*k}"/>`;
  FAM.forEach((f,j)=>{const w=s.pgW[j],hv=s.hd===j,on=j===cur,e=cl((w-40)/(mw(f.n,13)+22),0,1);s.dots.push([x,cy-H/2,w,H]);
   o+=`<path d="${capsule(x,cy-H/2,w,H)}" fill="${on?'#efe8dc':'#fff'}" fill-opacity="${(on?.95*cl(e*1.4,0,1)+(1-cl(e*1.4,0,1))*.14:hv?.26:.14)*k}"/>`;
   o+=img(j,x+H/2,cy,on?14:hv?15:13,k);
   if(on&&e>.4)o+=tx(x+H+4,cy+4.5,f.n,13,{c:INK,op:k*cl((e-.4)/.6,0,1),a:'start'});x+=w+gap});
  return o}
 if(s.PG==='2'){
  FAM.forEach((f,j)=>{const hv=s.hd===j,tr=hv?30:j===cur?25:20;s.pgR[j]=lerp(s.pgR[j]||tr,tr,.14)});
  const gap=-3,xs=[];let x=X;FAM.forEach((f,j)=>{xs.push(x+s.pgR[j]);x+=2*s.pgR[j]+gap});const B=FAM.map((f,j)=>({x:xs[j],y:cy+4,r:s.pgR[j]}));
  {const pts=[];B.forEach(b=>{for(let q=0;q<28;q++){const t=q/28*TAU;pts.push([b.x+(b.r+7)*Math.cos(t),b.y+(b.r+7)*Math.sin(t)])}});o+=`<path d="${fkSmooth(fkHull(pts))}" fill="#fff" fill-opacity="${.08*k}"/>`}
  B.forEach((b,j)=>{s.dots.push([b.x-b.r,b.y-b.r,2*b.r,2*b.r]);o+=img(j,b.x,b.y,b.r-1.5,k)});
  const c=B[cur],sh=s.hd>=0&&s.hd!==cur?B[s.hd]:null;o+=`<circle cx="${c.x}" cy="${c.y-c.r-9}" r="3.5" fill="#efe8dc" fill-opacity="${k}"/>`;
  if(sh)o+=tx(sh.x,sh.y+sh.r+22,FAM[s.hd].n,13,{c:'#fff',op:.8*k});return o}
 if(s.PG==='4'){
 /* 4 · radio title, after the Proposal's Skin type: the current family is the big bubble and its name is the page title;
    the others wait as small dots with their names under them; the row lays itself out from the live sizes */
 const big=j=>Math.max(50,mw(FAM[j].n,16)/2+18),lw=j=>mw(FAM[j].n,12)+14;
 FAM.forEach((f,j)=>{const hv=s.hd===j,tr=j===cur?big(j):hv?10:6;if(s.pgR[j]==null||s.pgR[j]===0)s.pgR[j]=tr;s.pgR[j]=lerp(s.pgR[j],tr,.12)});
 const Wd=FAM.map((f,j)=>Math.max(2*s.pgR[j],lw(j)*cl(1-(s.pgR[j]-12)/30,0,1))),gap=14,yc=VH-112;let x=X;const xs=[];FAM.forEach((f,j)=>{xs.push(x+Wd[j]/2);x+=Wd[j]+gap});
 FAM.forEach((f,j)=>{const r=s.pgR[j],on=j===cur,hv=s.hd===j,c=on?1:0;s.dots.push([xs[j]-Wd[j]/2,yc-Math.max(r,18),Wd[j],2*Math.max(r,18)+26]);
  o+=`<circle cx="${xs[j]}" cy="${yc}" r="${r}" fill="${r>20?'#efe8dc':'#fff'}" fill-opacity="${(r>20?1:hv?.55:.32)*k}"/>`;
  const inT=cl((r-30)/18,0,1);if(inT>.01){o+=tx(xs[j],yc+2,f.n,16,{c:INK,op:k*inT})+tx(xs[j],yc+21,`${cnt(j)} ingredients`,11.5,{c:INK,op:.55*k*inT})}
  const unT=cl(1-(r-8)/12,0,1);if(unT>.01)o+=tx(xs[j],yc+r+20,f.n,12,{c:'#fff',op:(hv?.95:.6)*k*unT})});
 return o
 }
 /* 3 · radio */
 FAM.forEach((f,j)=>{const hv=s.hd===j,tr=j===cur?19:hv?8:5;s.pgR[j]=lerp(s.pgR[j]||tr,tr,.14)});
 const gap=12,xs=[];let x=X;FAM.forEach((f,j)=>{xs.push(x+s.pgR[j]);x+=2*s.pgR[j]+gap});
 FAM.forEach((f,j)=>{const r=s.pgR[j],on=j===cur,hv=s.hd===j;s.dots.push([xs[j]-Math.max(r,9),cy-14,2*Math.max(r,9),28]);
  o+=`<circle cx="${xs[j]}" cy="${cy+4}" r="${r}" fill="${on?'#efe8dc':'#fff'}" fill-opacity="${(on?1:hv?.5:.3)*k}"/>`;
  if(on&&r>14)o+=tx(xs[j],cy+8.5,String(cnt(j)),12.5,{c:INK,op:k*cl((r-14)/5,0,1),w:500});
  if(hv&&!on)o+=tx(xs[j],cy+30,f.n,11.5,{c:'#fff',op:.75*k})});
 return o}
function sq(s,key,base,hi,grow){const tg=base.slice();if(hi>=0&&base.length>1){const wt=base.map((_,i)=>i===hi?0:1/Math.pow(Math.abs(i-hi),1.5)),ws=wt.reduce((a,b)=>a+b,0);tg[hi]+=grow;base.forEach((_,i)=>{if(i!==hi)tg[i]-=grow*wt[i]/ws})}
 return tg.map((v,i)=>{const k=key+i;if(s[k]==null)s[k]=v;return calm(s,k,v,.06,.6)})}
/* film grain, made once: the soft photographic backdrops in the references all carry a fine grain */
let GRAIN=null;function grainURL(){if(!GRAIN){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=7+Math.random()*9}g.putImageData(d,0,0);GRAIN=c.toDataURL()}return GRAIN}
const grainRect=(U,op)=>`<defs><pattern id="${U}gr" width="64" height="64" patternUnits="userSpaceOnUse"><image href="${grainURL()}" width="64" height="64"/></pattern></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}gr)" opacity="${op}"/>`;
/* chip → field animation variants (data-chip): 1 drop divides · 2 stretch & split · 3 the field breathes it in · 4 words rise one by one */
const CHF={'1':.62,'2':.55,'3':.5,'4':.02,'5':.72,'6':.8,'7':.78,'8':.85,'9':1.05,'10':.8},CHR={'1':[.78,.06,.22],'2':[.42,.07,.2],'3':[.28,.09,.26],'4':[.62,.13,.18],'5':[.1,.06,.22],'6':[.18,.08,.24],'7':[.12,.07,.26],'8':[0,0,.12],'9':[.02,.05,.2],'10':[.42,.07,.2]};
const BANIMG={'Parabens':'https://images.unsplash.com/photo-1606878862321-cef047940a0c','Sulfates':'https://images.unsplash.com/photo-1646724068096-8aae9995aa0c','Silicones':'https://images.unsplash.com/photo-1632012643837-1163a4297c24','Mineral oil':'https://images.unsplash.com/photo-1565049321928-af453d2c0a16','Phthalates':'https://images.unsplash.com/photo-1610562966490-fbee642e7821','Synthetic fragrance':'https://images.unsplash.com/photo-1458538977777-0549b2370168','Microplastics':'https://images.unsplash.com/photo-1576037728058-ab2c538ac8d0','Dyes':'https://images.unsplash.com/photo-1642285230633-cf8012546f14'};
const FIMG={plant:'../img/sw2_herb9.jpg',oil:'../img/cos_s20.jpg',water:'../img/sw2_tide1.jpg',active:'../img/sw2_bloom4.jpg',keep:'../img/cos_t0.jpg',sea:'../img/cos_s4.jpg'};
window.SWF={get FAM(){return FAM},FIMG};
const PICK={Rose:'bloom',Lavender:'bloom',Neroli:'bloom',Chamomile:'bloom',Calendula:'bloom',Kaolin:'clay',Rhassoul:'clay','Green clay':'sw3_greenclay.jpg',Charcoal:'clay','Sea salt':'foam'};
const POOLOF={plant:'herb',oil:'foam',water:'tide',active:'bloom',keep:'clay',sea:'tide'};
/* every ingredient gets its own photo: walk its preferred pool, take the first one nobody has yet, fall back to the other pools */
const hash=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%9973;return h/9973};
window.PICMAP=null;const PICMAP={};
/* one look per family, so a family reads as one set: plants = green leaves, actives = pressed flowers, sea = under water,
   oils & butters = warm amber and cream, water keepers = white water and foam, keepers = dark stone */
/* each ingredient's photo is chosen for what it is; within a family the photos share a look */
const NAMEPIC={'Soapwort':'sw2_herb1.jpg','Calendula':'sw3_calendula.jpg','Chamomile':'cos_f22.jpg','Nettle':'sw2_herb9.jpg','Centella':'sw2_herb2.jpg','Oat':'sw2_tide3.jpg',
 'Green tea':'sw2_herb7.jpg','Licorice root':'cos_s2.jpg','Rose':'cos_f23.jpg','Lavender':'cos_f6.jpg','Neroli':'cos_f16.jpg',
 'Sea kelp':'cos_s4.jpg','Spirulina':'cos_s8.jpg','Sea salt':'sw2_foam3.jpg','Kaolin':'sw2_clay1.jpg','Rhassoul':'sw2_clay5.jpg','Charcoal':'cos_t9.jpg','Green clay':'cos_s6.jpg',
 'Jojoba':'sw3_jojoba.jpg','Shea butter':'sw2_clay4.jpg','Squalane':'sw3_squalane.jpg','Rosehip':'cos_t19.jpg','Sunflower':'sw3_sunflower.jpg','Marula':'sw2_clay2.jpg',
 'Glycerin':'cos_o22.jpg','Aloe':'sw3_aloe.jpg','Hyaluronic acid':'sw2_tide6.jpg','Panthenol':'sw2_foam2.jpg','Allantoin':'sw2_tide5.jpg',
 'Niacinamide':'cos_f5.jpg','Zinc PCA':'sw2_bloom2.jpg','Lactic acid':'sw2_bloom3.jpg','Ceramides':'cos_s10.jpg','Bakuchiol':'cos_p6.jpg','Vitamin C':'sw3_vitc.jpg',
 'Xanthan gum':'cos_t0.jpg','Citric acid':'sw3_citric.jpg','Sodium benzoate':'cos_t18.jpg','Potassium sorbate':'sw2_clay3.jpg','Tocopherol':'cos_s22.jpg','Lecithin':'sw2_herb5.jpg'};
Object.assign(PICMAP,NAMEPIC);
window.PICMAP=PICMAP;const picOf=g=>{const f=PICMAP[g.n];return f?f:window.SW.imgOf(PICK[g.n]||POOLOF[g.f],Math.floor(hash(g.n)*97))};
const LINEIMG={lather:'../img/sw2_foam2.jpg',clay:'../img/sw2_clay5.jpg',body:'../img/sw2_herb7.jpg',tide:'../img/sw2_tide6.jpg',light:'../img/sw2_bloom4.jpg'};
const STIMG={plant:'../img/sw2_herb7.jpg',oil:'../img/sw2_foam2.jpg',water:'../img/sw2_tide6.jpg',active:'../img/sw2_bloom4.jpg',keep:'../img/sw2_clay5.jpg',sea:'../img/cos_s4.jpg'};
const SKINW={dry:['Kaolin','Green clay','Charcoal','Sea salt'],oily:['Shea butter','Marula'],sensitive:['Rose','Lavender','Neroli','Lactic acid','Vitamin C']};
const OXI=560;
let CYA=548,SXA=800,SYA=548-4,LAYO=null;const TX0=76,SCX=830,SCY=572;               /* A: text column left, stage foam right */
const SECH=400,SECC=52;             /* B: section height open / folded */
function secLayout(s){const CT=FY+s.H+112,hs=FAM.map((f,i)=>s['sh'+i]??SECH);let y=CT-(s.syx2||0);return FAM.map((f,i)=>{const r={k:f.k,y,h:hs[i],x:i%2?330:870,tx:i%2?640:TX0};y+=hs[i]+16;return r})}
const FINTRO={plant:'Leaves, petals and roots — the gentle, everyday workers.',sea:'Minerals from the shore: clean, tighten, rebalance.',oil:'Pressed from seeds and nuts to soften and seal.',water:'They pull water in and hold it there.',active:'Measured and purposeful — a little goes a long way.',keep:'Quiet helpers that keep a formula stable and safe.'};
function wrapT(t,w,fs){const out=[];let l='';t.split(' ').forEach(x=>{const n=l?l+' '+x:x;if(mw(n,fs)>w){out.push(l);l=x}else l=n});if(l)out.push(l);return out}
const NAV=['Shop','Ingredients','Ritual','About'];
/* each line is a formula; the bottles in it differ by scent (or none) */
const SCENTS={lather:['Unscented','Rose','Lavender'],clay:['Unscented','Rose'],body:['Lavender','Neroli','Unscented'],tide:['Lavender','Rose','Unscented'],light:['Neroli','Rose','Unscented']};
const SIZE={lather:['120 ml','$26'],clay:['90 ml','$32'],body:['250 ml','$22'],tide:['500 g','$18'],light:['30 ml','$48']};
/* each scent is its own version: a shared base, plus a few ingredients only that scent carries */
const SVAR={lather:{Unscented:['Calendula','Aloe','Panthenol'],Rose:['Chamomile','Sea kelp'],Lavender:['Nettle','Green tea','Zinc PCA']},
 clay:{Unscented:['Charcoal','Green clay','Nettle','Zinc PCA'],Rose:['Rhassoul','Spirulina','Calendula','Lactic acid']},
 body:{Lavender:['Sea kelp','Aloe'],Neroli:['Jojoba','Sunflower'],Unscented:['Oat','Shea butter','Allantoin']},
 tide:{Lavender:['Chamomile'],Rose:['Sea kelp'],Unscented:['Oat']},
 light:{Neroli:['Bakuchiol','Rosehip','Licorice root','Vitamin C'],Rose:['Marula','Calendula','Ceramides'],Unscented:['Centella','Chamomile','Panthenol','Jojoba']}};
const SVSET={};Object.keys(SVAR).forEach(k=>{SVSET[k]=new Set(Object.values(SVAR[k]).flat())});
function formula(k,sc){const L=I.filter(g=>g.p.includes(k)&&!g.sc&&!(SVSET[k]&&SVSET[k].has(g.n)));((SVAR[k]||{})[sc]||[]).forEach(n=>{const g=I.find(g=>g.n===n);if(g&&!L.includes(g))L.push(g)});if(sc!=='Unscented'){const g=I.find(g=>g.n===sc);if(g)L.push(g)}
 return L.map(g=>({g,pct:g.f==='keep'?.5:g.sc?1:g.h?4+(g.i%4):1+(g.i%3)*.7})).sort((a,b)=>b.pct-a.pct)}
const pctS=v=>v<1?'0.5%':(Math.round(v*10)/10)+'%';
const cs=(o,k,t)=>{if(o[k]==null||isNaN(o[k]))o[k]=t;return calm(o,k,t,.06,.6)};
function inR(s,r){return r&&s.px>r[0]&&s.px<r[0]+r[2]&&s.py>r[1]&&s.py<r[1]+r[3]}


/* ===== skin menu in the foam grammar (W9 sidebar / Othership kit) =====
   1: foam stack — one bubble per skin, stretched into a capsule, neighbours share flat walls, a bag hugs the group;
      the chosen one is solid cream and the colour travels through the ones in between; hover swells and pushes, everything breathes
   2: radio — the chosen skin is one big bubble with its name inside, the others wait as small dots with their names under */
function fkClip(P,nx,ny,d){const o=[];for(let k=0;k<P.length;k++){const A=P[k],B=P[(k+1)%P.length],fa=nx*A[0]+ny*A[1]-d,fb=nx*B[0]+ny*B[1]-d;if(fa<=0)o.push(A);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}return o}
function fkHull(p){p=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const q of p){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(const q of p.reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}return lo.slice(0,-1).concat(up.slice(0,-1))}
function fkSmooth(p){if(p.length<3)return '';const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v.map(n=>n.toFixed(1)).join(',');let d='M'+f(m(p[p.length-1],p[0]));for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];d+=`Q${f(p[i])} ${f(m(p[i],q))}`}return d+'Z'}
function fkCap(cx,cy,r,M,N=64){const P=[];for(let k=0;k<N;k++){const t=(k+.5)/N*TAU,c=Math.cos(t);P.push([cx+r*c+(c>=0?M:-M),cy+r*Math.sin(t)])}return P}
function fkV(I,gap=2){return I.map((a,i)=>{let P=fkCap(a.x,a.y,Math.max(1,a.r-gap*.5),a.M);[i-1,i+1].forEach(j=>{const b=I[j];if(!b)return;const dy=b.y-a.y,D=Math.abs(dy);if(D>=a.r+b.r||D<.01)return;const q=(D*D+a.r*a.r-b.r*b.r)/(2*D)-gap/2;P=dy>0?fkClip(P,0,1,a.y+q):fkClip(P,0,-1,-(a.y-q))});return fkSmooth(P)})}
function fkBag(I,pad){const p=[];I.forEach(it=>{for(let k=0;k<36;k++){const t=k/36*TAU,c=Math.cos(t);p.push([it.x+(it.r+pad)*c+(c>=0?it.M:-it.M),it.y+(it.r+pad)*Math.sin(t)])}});return fkSmooth(fkHull(p))}
function skinIcon(t,ix,iy,c,so){const st=`fill="none" stroke="${c}" stroke-opacity="${so}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"`;
 return t==='Any skin'?[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].map(([dx,dy])=>`<circle cx="${ix+dx}" cy="${iy+dy}" r="2.3" ${st}/>`).join('')
  :t==='Dry skin'?`<path d="M${ix},${iy-7}C${ix+5},${iy-1} ${ix+6},${iy+1} ${ix+6},${iy+2.5}a6,6 0 0 1 -12,0C${ix-6},${iy+1} ${ix-5},${iy-1} ${ix},${iy-7}Z" ${st}/><path d="M${ix-3},${iy+3}h6" ${st}/>`
  :t==='Oily skin'?`<path d="M${ix},${iy-7}C${ix+5},${iy-1} ${ix+6},${iy+1} ${ix+6},${iy+2.5}a6,6 0 0 1 -12,0C${ix-6},${iy+1} ${ix-5},${iy-1} ${ix},${iy-7}Z" fill="${c}" fill-opacity="${.85*so}"/>`
  :`<path d="M${ix-6},${iy+6}C${ix-6},${iy-2} ${ix-1},${iy-7} ${ix+6},${iy-7}C${ix+6},${iy} ${ix+1},${iy+6} ${ix-6},${iy+6}Z" ${st}/><path d="M${ix-6},${iy+6}L${ix+2},${iy-2}" ${st}/>`}
/* + menu in the same foam grammar as the skin stack: two cells sharing a flat wall inside a bag.
   these are actions, not a choice, so nothing stays solid: the pressed one squeezes, then the menu folds away */
/* 3 · icon chain (Foam · in every place, card icon buttons): round icon bubbles in a row sharing flat walls, one bag around them;
   the hovered one swells a lot and the others give way, its name shows under it */
function fkH(I,gap=2){return I.map((a,i)=>{let P=fkCap(a.x,a.y,Math.max(1,a.r-gap*.5),0);[i-1,i+1].forEach(j=>{const b=I[j];if(!b)return;const dx=b.x-a.x,D=Math.abs(dx);if(D>=a.r+b.r||D<.01)return;const q=(D*D+a.r*a.r-b.r*b.r)/(2*D)-gap/2;P=dx>0?fkClip(P,1,0,a.x+q):fkClip(P,-1,0,-(a.x-q))});return fkSmooth(P)})}
function iconChain(s,o_,opt){/* opt: {items:[{l,draw(x,y,c,op)}], ks:[], hv, sel, anchorX, alignRight, y, c0, key} */
 let o='';const ez=u=>u*u*(3-2*u),N=opt.items.length,R0=21,OV=.9,key=opt.key;if(!s[key+'R'])s[key+'R']=opt.items.map(()=>R0);const RR=s[key+'R'];
 opt.items.forEach((it,i)=>{let r=R0;if(opt.hv===i)r+=11;else if(opt.sel===i&&opt.sel>=0)r+=opt.hv>=0?2:9;else if(opt.hv>=0)r-=Math.abs(opt.hv-i)===1?3:1.2;else if(opt.sel>=0)r-=Math.abs(opt.sel-i)===1?2:.8;if(opt.press===i)r*=.9;r+=Math.sin(s.t*(5+i*1.3)/60*TAU+i*1.7)*.6;RR[i]=lerp(RR[i],r,.16)});
 const ks=opt.ks.map(k=>Math.max(0,k));const xs=[];let acc=0;opt.items.forEach((_,i)=>{if(i)acc+=(RR[i-1]+RR[i])*OV;xs.push(acc)});
 const span=acc+RR[0]+RR[N-1],x0=opt.alignRight?opt.anchorX-span+RR[0]:opt.anchorX+RR[0];
 const I=opt.items.map((it,i)=>{const kk=ez(Math.min(1,ks[i]*1.15));return {x:lerp(opt.c0.x,x0+xs[i],kk),y:lerp(opt.c0.y,opt.y,kk),r:Math.max(.6,RR[i]*Math.min(1,ks[i]*1.25)),M:0,k:ks[i],i,it}});
 const vis=I.filter(v=>v.k>.02);if(!vis.length)return {o:'',rects:[]};
 const ke=ez(Math.max(...ks));o+=`<path d="${fkBag(vis,6)}" fill="#fff" fill-opacity="${.08*ke}"/>`;const D=fkH(vis,2.2);const rects=[];
 vis.forEach((v,j)=>{const hv=opt.hv===v.i,lift=opt.lift?opt.lift(v.i):0;o+=`<path d="${D[j]}" fill="#fff" fill-opacity="${(.14+(hv?.12:0)+.16*lift).toFixed(3)}"/>`;
  const io=cl((v.k-.6)/.4,0,1),c='#fff',sc_=v.r/R0;o+=`<g transform="translate(${v.x},${v.y}) scale(${sc_.toFixed(3)}) translate(${-v.x},${-v.y})">${v.it.draw(v.x,v.y,c,(hv||lift>.5?1:.8)*io)}</g>`;
  rects[v.i]=v.k>.6?[v.x-v.r*.95,v.y-v.r,2*v.r*.95,2*v.r]:null});
 /* the name under the hovered one, or under the chosen one when nothing is hovered */
 const li=opt.hv>=0?opt.hv:opt.sel;if(li!=null&&li>=0){const v=I[li];if(v&&v.k>.6)o+=tx(v.x,v.y+v.r+22,opt.items[li].l,12.5,{c:'#fff',op:.9*cl((v.k-.6)/.4,0,1)})}
 return {o,rects}}
function plusFoam(s,c0,P0,top){let o='';if(s.SK==='3'){const icons={img:(x,y,c,op)=>`<g transform="translate(${x-9},${y-7})" opacity="${op}"><rect x="0" y="0" width="18" height="14" rx="3" fill="none" stroke="${c}" stroke-width="1.4"/><path d="M2,12l5,-5l4,4l3,-3l3,3" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"/></g>`,link:(x,y,c,op)=>`<g transform="translate(${x},${y})" opacity="${op}"><path d="M-3,3l6,-6M-6,1l-2,2a3.5,3.5 0 0 0 5,5l2,-2M6,-1l2,-2a3.5,3.5 0 0 0 -5,-5l-2,2" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/></g>`};
  const res=iconChain(s,o,{key:'pfc',items:P0.map(q=>({l:q.l,draw:icons[q.k]})),ks:s.pk,hv:s.hpet,press:s.hpet>=0&&s.down?s.hpet:-1,sel:-1,anchorX:c0.x-18,alignRight:false,y:top+14+21,c0});
  res.rects.forEach((r,i)=>{if(r)s.pet[i]={k:P0[i].k,l:P0[i].l,rect:r,x:r[0],y:r[1]}});return res.o}const ez=u=>u*u*(3-2*u),r0_=24,OV=.86,wF=226,M=wF/2-r0_,cx=c0.x-18+wF/2;let y=top+14+r0_;
 if(!s.pfR)s.pfR=[r0_,r0_];const I=[];
 P0.forEach((q,i)=>{const k=Math.max(0,s.pk[i]),hv=s.hpet===i,press=hv&&s.down;let r=r0_;if(hv)r+=5;else if(s.hpet>=0)r-=1.6;if(press)r*=.9;r+=Math.sin(s.t*(5+i*1.3)/60*TAU+i*1.7)*.7;
  s.pfR[i]=lerp(s.pfR[i],r,.18);const kk=ez(Math.min(1,k*1.15));if(i)y+=(I[i-1].rr0+s.pfR[i])*OV;
  I.push({x:lerp(c0.x,cx,kk),y:lerp(c0.y,y,kk),r:Math.max(.6,s.pfR[i]*Math.min(1,k*1.25)),M:M*ez(cl((k-.3)/.7,0,1)),k,q,i,hv,rr0:s.pfR[i]})});
 const vis=I.filter(it=>it.k>.02);if(!vis.length)return '';
 const ke=ez(Math.max(...s.pk));o+=`<path d="${fkBag(vis,6)}" fill="#fff" fill-opacity="${.08*ke}"/>`;const D=fkV(vis,2.2);
 vis.forEach((it,j)=>{o+=`<path d="${D[j]}" fill="#fff" fill-opacity="${it.hv?.26:.14}"/>`;const L=it.x-it.M-it.r,io=cl((it.k-.6)/.4,0,1),ix=L+26,iy=it.y,so=it.hv?1:.85;o+=`<circle cx="${ix}" cy="${iy}" r="${Math.max(1,Math.min(17,it.r-5))}" fill="#fff" fill-opacity="${.12*io}"/>`;
  if(it.q.k==='img')o+=`<g transform="translate(${ix-9},${iy-7})" opacity="${io*so}"><rect x="0" y="0" width="18" height="14" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M2,12l5,-5l4,4l3,-3l3,3" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></g>`;
  else o+=`<g transform="translate(${ix},${iy})" opacity="${io*so}"><path d="M-3,3l6,-6M-6,1l-2,2a3.5,3.5 0 0 0 5,5l2,-2M6,-1l2,-2a3.5,3.5 0 0 0 -5,-5l-2,2" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></g>`;
  const fs=cl(10+it.r*.17,13,15);o+=tx(L+52,iy-1,it.q.l,fs,{c:'#fff',op:io,a:'start'})+tx(L+52,iy+14,it.q.sub,11,{c:'#fff',op:.5*io,a:'start'});
  const rect=[it.x-it.M-it.r,it.y-it.r*OV,2*(it.M+it.r),2*it.r*OV];s.pet[it.i]={k:it.q.k,l:it.q.l,rect,x:ix,y:iy}});
 return o}

function skinFoam(s,r0,R,c0,km){let o='';const n=SKIN.length,cur=SKIN.indexOf(s.skin),CR='#efe8dc',CI='#1a1816',ez=u=>u*u*(3-2*u);
 if(s.SK==='3'){if(s.skPrev==null)s.skPrev=cur;if(s.skPrev!==cur){s.skTr={from:s.skPrev,to:cur,t:s.t};s.skPrev=cur}const T=s.skTr,dur=T?.16*Math.abs(T.to-T.from)+.14:0,tp=T?cl((s.t-T.t)/dur,0,1):1,pos=T?T.from+(T.to-T.from)*ez(tp):cur;
  if(!s.skSel)s.skSel=SKIN.map((_,i)=>i===cur?1:0);SKIN.forEach((_,i)=>{s.skSel[i]=lerp(s.skSel[i],i===cur&&(!T||tp>.96||i!==T.to)?1:0,.2)});
  const res=iconChain(s,o,{key:'skc',items:SKIN.map(t=>({l:t,draw:(x,y,c,op)=>skinIcon(t,x,y,c,op)})),ks:s.so,hv:s.skinOpen?s.hso:-1,press:s.pressSo,sel:cur,anchorX:R-2,alignRight:true,y:Math.max(r0[1]+r0[3],FY+s.H)+14+21,c0,lift:i=>Math.max(s.skSel[i],T&&tp<1?Math.exp(-Math.pow(pos-i,2)*2.4)*.55:0)});
  res.rects.forEach((r,i)=>{s.skinOpts[i]=r&&s.skinOpen?r:null});return res.o}
 /* the chosen colour travels through the ones in between */
 if(s.skPrev==null)s.skPrev=cur;if(s.skPrev!==cur){s.skTr={from:s.skPrev,to:cur,t:s.t};s.skPrev=cur}
 const T=s.skTr,dur=T?.16*Math.abs(T.to-T.from)+.14:0,tp=T?cl((s.t-T.t)/dur,0,1):1,pos=T?T.from+(T.to-T.from)*ez(tp):cur;
 const pass=i=>T&&tp<1?Math.exp(-Math.pow(pos-i,2)*2.4):0,arr=i=>!T||i!==T.to||tp>.96;
 if(!s.skR)s.skR=SKIN.map(()=>0);if(!s.skX)s.skX=SKIN.map(()=>c0.x);if(!s.skY)s.skY=SKIN.map(()=>c0.y);if(!s.skSel)s.skSel=SKIN.map((_,i)=>i===cur?1:0);
 const spr=(arr_,i,v,a)=>{arr_[i]=lerp(arr_[i],v,a)};
 if(s.SK==='1'){
  const r0_=19,OV=.86,wF=Math.max(...SKIN.map(t=>mw(t,14)))+70,M=wF/2-r0_,cx=R-wF/2-4;let y=Math.max(r0[1]+r0[3],FY+s.H)+14+r0_;const I=[];
  SKIN.forEach((t,i)=>{const k=Math.max(0,s.so[i]),hv=s.hso===i&&s.skinOpen,press=s.pressSo===i&&s.t-(s.pressT||0)<.18;
   /* the chosen one stays the biggest; only a hovered neighbour can outgrow it while you point at it */
   const anyHv=s.hso>=0&&s.skinOpen;let r=r0_;if(hv)r+=7;else if(i===cur)r+=anyHv?1.5:7;else if(anyHv)r-=Math.abs(s.hso-i)===1?1.6:.6;else r-=Math.abs(cur-i)===1?1.4:.5;if(press)r*=.9;r+=Math.sin(s.t*(5+i*1.3)/60*TAU+i*1.7)*.7;
   spr(s.skR,i,r,.18);spr(s.skSel,i,i===cur&&arr(i)?1:0,.2);
   const kk=ez(Math.min(1,k*1.15)),rr_=s.skR[i]*Math.min(1,k*1.25);if(i)y+=(I[i-1].rr0+s.skR[i])*OV;
   const it={x:lerp(c0.x,cx,kk),y:lerp(c0.y,y,kk),r:Math.max(.6,rr_),M:M*ez(cl((k-.3)/.7,0,1)),k,t,i,hv,rr0:s.skR[i]};I.push(it)});
  const vis=I.filter(it=>it.k>.02);if(!vis.length)return '';
  const ke=ez(km);o+=`<path d="${fkBag(vis,6)}" fill="#fff" fill-opacity="${.08*ke}"/>`;
  const D=fkV(vis,2.2);
  vis.forEach((it,j)=>{const sel=s.skSel[it.i],ps=pass(it.i),lift=Math.max(sel,ps*.55);
   /* chosen = the same glass, just lighter and bigger (like the settings rows): no solid colour */
   o+=`<path d="${D[j]}" fill="#fff" fill-opacity="${(.14+.12*(it.hv?1:0)+.16*lift).toFixed(3)}"/>`;
   const tio=cl((it.k-.6)/.4,0,1),ink='#fff',so=(sel>.5?1:it.hv?.95:.65)*tio,L=it.x-it.M-it.r;
   {const cr=Math.min(15,it.r-4);o+=`<circle cx="${L+24}" cy="${it.y}" r="${Math.max(1,cr)}" fill="#fff" fill-opacity="${((.12+.06*lift))*tio}"/>`}
   o+=skinIcon(it.t,L+24,it.y,ink,so);const fs=cl(10+it.r*.2,12,15.5);o+=tx(L+48,it.y+fs*.36,it.t,fs,{c:ink,op:so,a:'start'});
   s.skinOpts[it.i]=it.k>.6&&s.skinOpen?[it.x-it.M-it.r,it.y-it.r*OV,2*(it.M+it.r),2*it.r*OV]:null});
  return o}
 /* 2 · radio, exactly as the Proposal's Skin type selector: small dots, the chosen one inflates into a big bubble holding its name;
    the row is laid out from the live radii with a fixed gap between edges, so the big one pushes the others apart */
 const short=t=>t.replace(' skin',''),gap=36;
 SKIN.forEach((t,i)=>{const hv=s.hso===i&&s.skinOpen,tr=i===cur?42:hv?14:9;if(s['skRr'+i]==null)s['skRr'+i]=tr;s.skR[i]=calm(s,'skRr'+i,tr,.07,.6)});
 const k0=SKIN.map((_,i)=>Math.max(0,s.so[i])),tot=s.skR.reduce((a,r)=>a+2*r,0)+gap*(n-1),y0=Math.max(r0[1]+r0[3],FY+s.H)+20+42;
 let x=R-6-tot;const XS=s.skR.map(r=>{const cx=x+r;x+=2*r+gap;return cx});
 const ke=ez(km),its=SKIN.map((t,i)=>{const kk=ez(Math.min(1,k0[i]*1.15));return {t,i,k:k0[i],x:lerp(c0.x,XS[i],kk),y:lerp(c0.y,y0,kk),r:s.skR[i]*Math.min(1,k0[i]*1.3)}});
 const vis=its.filter(v=>v.k>.02);if(!vis.length)return '';
 {const L_=R-6-tot-20,top=y0-42-14,h_=42*2+28+6;o+=`<path d="${capsule(lerp(R-r0[3],L_,ke),lerp(r0[1],top,ke),lerp(r0[3],R+2-L_,ke),lerp(r0[3],h_,ke))}" fill="#fff" fill-opacity="${.08*ke}"/>`}
 vis.forEach(v=>{const on=v.i===cur,hv=s.hso===v.i&&s.skinOpen,io=cl((v.k-.6)/.4,0,1);
  o+=`<circle cx="${v.x}" cy="${v.y}" r="${Math.max(.5,v.r)}" fill="${on?CR:'#fff'}" fill-opacity="${on?1:hv?.4:.24}"/>`;
  if(v.r>30)o+=tx(v.x,v.y+5,short(v.t),14,{c:CI,op:io*Math.min(1,(v.r-30)/10)});else o+=tx(v.x,v.y+v.r+20,short(v.t),12,{c:'#fff',op:.6*io*(hv?1.4:1)});
  s.skinOpts[v.i]=v.k>.6&&s.skinOpen?[v.x-Math.max(v.r,16),v.y-46,2*Math.max(v.r,16),92]:null});
 return o}

COMP.Garden={w:VW,h:VH,init(s){
  s.B=I.map(g=>({g,x:CX,y:CY,r:0,op:1}));
  s.home={};FAM.forEach((f,j)=>{const a=j/7*TAU-Math.PI/2-.45;s.home[f.k]={x:CX+Math.cos(a)*440,y:CY+Math.sin(a)*172}});
  {const a=6/7*TAU-Math.PI/2-.45;s.home.ban={x:CX+Math.cos(a)*440,y:CY+Math.sin(a)*172}}
  s.Bn=BAN.map(n=>({n,x:s.home.ban.x,y:s.home.ban.y,r:0,on:0}));
  s.PR=P.map(p=>({...p}));s.att=[];s.skin='Any skin';
  (window.__gs=window.__gs||[]).push(s);s.BK=s.el.dataset.bk||'0';if(s.el.dataset.preload==='link'){const L=linkInfo('https://www.sephora.com/product/glow-drops');s.att.push({type:'link',name:L.d,title:L.t,url:L.url,k:0,born:0,read:1});s.readAt=.6}s.mode=s.el.dataset.v||'';s.vert=s.el.dataset.ax==='y';s.rd=s.el.dataset.rd||'1';s.REF=s.el.dataset.ref||'';s.SK=s.el.dataset.sk||'';s.CLEAN=!!s.el.dataset.clean;s.SOLO=s.el.dataset.solo||'';s.FH=!!s.el.dataset.fh||s.SOLO==='pager';s.NOCHIPS=!!s.el.dataset.nochips;s.PG=s.el.dataset.pg||'';s.DROP=s.el.dataset.drop||'2';{/* UI colour themes (data-ui) for the glass surfaces: field, chips, pills, buds */const mix=(h,t)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return[r+(255-r)*t,g+(255-g)*t,b+(255-b)*t].map(Math.round)};
   UIT={'2':a=>`rgba(236,218,188,${Math.min(1,a*2)})`,'3':a=>{const c=mix(CURC,.2);return`rgba(${c[0]},${c[1]},${c[2]},${Math.min(1,a*3)})`},'4':a=>`rgba(14,13,12,${Math.min(.9,.4+a*2.4)})`,'5':a=>`rgba(255,255,255,${Math.min(1,a*1.9+.02)})`,'6':a=>`rgba(168,122,92,${Math.min(1,a*2.6)})`}[s.el.dataset.ui]||null}{const L=s.el.dataset.lay||'1',H0=104+64;LAYO={'1':{sx:800,sy:544,X:76,Y:H0+150,fs:34,a:'start',d:'h'},'2':{k:1.1,sx:600,sy:540,X:76,Y:880-215,fs:28,a:'start',d:'h'},'3':{sx:840,sy:512,X:76,Y:880-178,fs:72,a:'start',d:'v',dx:1200-48,eb:1},'4':{sx:600,sy:572,X:600,Y:H0+104,fs:24,a:'middle',d:'h'},'5':{sx:790,sy:548,X:112,Y:520,fs:40,a:'start',d:'v',dx:76}}[L];SXA=LAYO.sx;SYA=LAYO.sy}s.dw=s.el.dataset.dw||'0';if(s.el.dataset.prod){const k=s.el.dataset.prod;setTimeout(()=>{const sc=SCENTS[k][1];s.prod={k,sc,F:formula(k,sc),p:P.find(p=>p.k===k)};s.at=s.t},900)}s.pic=!!s.el.dataset.pic;s.pm=s.el.dataset.p||'1';s.Q=s.el.dataset.q||'list';s.pl=-1;s.plT=0;s.prod=null;s.dr=0;s.vars=[];s.hvv=-1;s.BT=P.map((p,i)=>({x:CX+(i-2)*70,y:VH-66,r:30,i}));s.menuK=0;s.skinK=0;s.uid='g'+Math.floor(Math.random()*1e6);s.pg=0;s.pgx=0;s.sy=0;s.syx=0;s.so=SKIN.map(()=>0);s.pk=[0,0];s.dotY=null;s.fam=null;
  s.el.addEventListener('wheel',e=>{if(s.mode==='scroll'){const n=cl((s.sy2||0)+e.deltaY,0,s.smax2||0);if(n===(s.sy2||0))return;e.preventDefault();s.sy2=n;return}
   if(s.mode==='tabs'&&s.browse&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){s.wacc=(s.wacc||0)+e.deltaX;if(Math.abs(s.wacc)>60&&s.t-(s.wt||0)>.8){s.tab=cl(s.tab+Math.sign(s.wacc),0,FAM.length-1);s.wacc=0;s.wt=s.t;SND.soft()}e.preventDefault();return}
   if(!s.browse)return;
   if(s.mode==='swipe'){const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;s.wacc=(s.wacc||0)+d;const nx=cl(s.pg+Math.sign(s.wacc),0,FAM.length-1);if(nx===s.pg&&Math.abs(s.wacc)>0)return;e.preventDefault();if(Math.abs(s.wacc)>50&&s.t-(s.wt||0)>.8){s.pg=nx;s.wacc=0;s.wt=s.t;SND.soft()}}
   else if(s.mode==='strata'){const n=cl(s.sy+e.deltaY,0,SMAX);if(n===s.sy)return;e.preventDefault();s.sy=n}},{passive:false});
  s.cur='';s.A=null;s.at=-9;s.focus=0;s.wk={};s.menu=0;s.skinOpen=0;s.H=64;
  const box=s.el.parentElement,ta=box.querySelector('textarea'),fi=box.querySelector('input[type=file]');s.ta=ta;s.fi=fi;
  ta.addEventListener('focus',()=>{s.focus=1});ta.addEventListener('blur',()=>{s.focus=0});
  ta.addEventListener('input',()=>{s.prod=null;s.cur=ta.value;s.demo=null;s.A=null;SND.tick()});
  ta.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(s.linkMode){COMP.Garden.addLink(s)}else COMP.Garden.ask(s)}
   if(e.key==='Escape'&&s.dropL&&!s.dropL.ct){s.dropL.ct=s.t;return}if(e.key==='Escape'&&s.backA){s.A=s.backA;s.backA=null;s.at=s.t;return}if(e.key==='Escape'){/* Esc closes what's open first; it only clears the field when nothing is open */if(s.menu||s.skinOpen){s.menu=0;if(s.skinOpen){s.skinOpen=0;s.closeT=s.t}return}if(s.linkMode){s.linkMode=0;s.autoLink=null;ta.value=s.keep||'';s.cur=ta.value}else COMP.Garden.reset(s)}
   if(e.key==='Backspace'&&!ta.value&&s.att.length){const a=[...s.att].reverse().find(a=>!a.dead);if(a){a.dead=s.t;SND.pop(14)}}});
  s.fi=fi;fi.multiple=true;fi.addEventListener('change',()=>{const FS=[...(fi.files||[])].slice(0,6);if(FS.length&&s.dropL&&!s.dropL.ct){const L=s.dropL;FS.forEach(f=>L.items.push({name:f.name.replace(/\.[a-z0-9]+$/i,''),url:URL.createObjectURL(f),t0:s.t,bx:s.pickXY?s.pickXY[0]:null,by:s.pickXY?s.pickXY[1]:null}));L.items=L.items.slice(0,6);L.la=s.t;SND.drop(24)}else if(FS.length){COMP.Garden.reset(s);/* a real upload gets the same read-and-done moment as a drop; several photos = several bubbles */s.dropL={t:s.t,bx:s.pickXY?s.pickXY[0]:null,by:s.pickXY?s.pickXY[1]:null,kind:'img',items:FS.map(f=>({name:f.name.replace(/\.[a-z0-9]+$/i,''),url:URL.createObjectURL(f)}))};SND.drop(24)}fi.value=''});
  /* drop a file anywhere on the page, or paste a link into the field */
  {let dc=0;const isF=e=>e.dataTransfer&&[...e.dataTransfer.types].includes('Files');
   const T=window,hit=e=>{const r=box.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
   T.addEventListener('dragover',e=>{if(!isF(e))return;e.preventDefault();if(!hit(e)){s.dz=0;return}s.dz=1;s.dzT=performance.now();{const it=e.dataTransfer.items&&e.dataTransfer.items[0];s.dzType=it?it.type:''}s.dzR=performance.now();{const sv=s.el.querySelector('svg'),m=sv&&sv.getScreenCTM();if(m){const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());s.px=q.x;s.py=q.y}}});
   T.addEventListener('dragleave',e=>{if(!isF(e))return;if(e.clientX<=0||e.clientY<=0||e.clientX>=innerWidth||e.clientY>=innerHeight)s.dz=0});
   T.addEventListener('dragend',()=>{s.dz=0});
   T.addEventListener('drop',e=>{if(!isF(e))return;e.preventDefault();const was=s.dz;s.dz=0;if(!was&&!hit(e))return;const FS=[...e.dataTransfer.files].slice(0,6);if(!FS.length)return;if(s.dropL&&!s.dropL.ct){const L=s.dropL;FS.forEach(f=>L.items.push({name:f.name.replace(/\.[a-z0-9]+$/i,''),url:/^image/.test(f.type)?URL.createObjectURL(f):null,t0:s.t,bx:s.dbx,by:s.dby}));L.items=L.items.slice(0,6);L.la=s.t;SND.drop(24);return}COMP.Garden.reset(s);s.dropL={t:s.t,bx:s.dbx,by:s.dby,kind:'img',items:FS.map(f=>({name:f.name.replace(/\.[a-z0-9]+$/i,''),url:/^image/.test(f.type)?URL.createObjectURL(f):null}))};SND.drop(24)})}
  ta.addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData).getData('text').trim();if(/^(https?:\/\/|www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(t)&&(s.linkMode||!ta.value.trim())){if(s.linkMode){e.preventDefault();s.linkMode=0;ta.value=s.keep||'';s.cur=ta.value;const L=linkInfo(t);s.att.push({type:'link',name:L.d,title:L.t,url:L.url,k:0,born:s.t,read:1});s.A=null;s.prod=null;s.readAt=s.t+1.6;s.drops=[];SND.drop(22);return}e.preventDefault();COMP.Garden.reset(s);/* a pasted link becomes a link chip at once; the chip itself shows it being read */{const L=linkInfo(t);s.att.push({type:'link',name:L.d,title:L.t,url:L.url,k:0,born:s.t,read:1});s.A=null;s.prod=null;s.readAt=s.t+1.6;s.drops=[];SND.drop(22)}}});
  const bt=box.querySelector('.demo');if(bt)bt.onclick=()=>{COMP.Garden.reset(s);s.demo={i:0,t:s.t,ph:'att',c:0}};
  /* system controls live outside the page frame, in the page's own bar */
  const SYS=box.closest('.wrap')||box;if(!s.el.dataset.solo){/* the bar above drives the main field only; every card keeps its own look */const BB=[...SYS.querySelectorAll('.bar.sys button[data-bgi]')],KB=[...SYS.querySelectorAll('.bar.sys button[data-ski]')];BB.forEach(b=>b.addEventListener('click',()=>{s.bgSel=+b.dataset.bgi;BB.forEach(x=>x.classList.toggle('on',x===b))}));KB.forEach(b=>b.addEventListener('click',()=>{s.SK=b.dataset.ski;s.skR=null;s.skSel=null;s.skX=null;s.skY=null;KB.forEach(x=>x.classList.toggle('on',x===b))}))}
  const sp=SYS.querySelector('.spec');if(sp)sp.onclick=()=>{s.spec=!s.spec;sp.textContent=s.spec?'Close spec':'Spec'};
 },
 focus(s){s.ta.focus();setTimeout(()=>s.ta.focus(),0)},
 addImg(s,name,url){s.att.push({type:'img',name,url,k:0,born:s.t});s.A=null;SND.drop(22)},
 addLink(s){const v=s.ta.value.trim();if(/\./.test(v)){const d=v.replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0];{const L=linkInfo(v);s.att.push({type:'link',name:L.d,title:L.t,url:L.url,k:0,born:s.t,read:1});s.A=null;s.prod=null;s.readAt=s.t+1.6;s.drops=[];SND.drop(22)}}else{s.st=s.t;SND.soft();return}
  s.linkMode=0;s.ta.value=s.keep||'';s.cur=s.ta.value;s.A=null},
 demoAtt(s,k){s.att.forEach(a=>a.dead=a.dead||s.t);s.att.push({type:k,name:DEMOATT[k].name,k:0,born:s.t,read:1});s.A=null;s.prod=null;s.readAt=s.t+(s.el.dataset.att==='C'?.35:1.4);s.drops=[];SND.drop(22)},
 ask(s){s.backA=null;s.prod=null;const live=s.att.filter(a=>!a.dead);let A;
  if(live.length){const L=[...new Set(live.flatMap(a=>LABEL[a.type]))];A={t:'label',all:L,ours:L.filter(n=>I.some(g=>g.n===n)),bans:L.filter(n=>BAN.includes(n)),other:L.filter(n=>!BAN.includes(n)&&!I.some(g=>g.n===n)),src:live.map(a=>a.type)};
   const at=live[live.length-1],r=at.rect||[TX,FY+16,40,40];s.drops=L.map((n,i)=>({n,kind:I.some(g=>g.n===n)?'ours':BAN.includes(n)?'ban':'other',t0:s.t+.15+i*.13,x0:r[0]+20,y0:r[1]+r[2]*0+20,oi:A.other.indexOf(n)}));
   if(src_link(live))s.cmpAt=s.t+.15+L.length*.13+.9}
  else A=understand(s.cur);
  if(!A)return;s.A=A;s.at=s.t;
  if(A.t==='unknown'){s.st=s.t;SND.soft()}else SND.drop(34)},
 reset(s){s.backA=null;s.A=null;s.drops=[];s.cmpAt=null;s.readAt=null;s.prod=null;s.pl=-1;s.cur='';s.ta.value='';s.att.forEach(a=>a.dead=a.dead||s.t);s.linkMode=0;s.menu=0;s.demo=null},
 move(s){if(s.dropL&&!s.dropL.ct){const h=(r)=>r&&s.px>=r[0]&&s.px<=r[0]+r[2]&&s.py>=r[1]&&s.py<=r[1]+r[3];s.dzHv=h(s.dzDone)?'done':h(s.dzAdd)?'add':null;s.el.style.cursor=s.dzHv?'pointer':'';return}
  s.hf=inR(s,[FX,FY,FW,s.H]);s.hplus=Math.hypot(s.px-s.plus.x,s.py-s.plus.y)<20;s.hsend=Math.hypot(s.px-s.send.x,s.py-s.send.y)<20;s.hskin=inR(s,s.skinR);s.hclr=!!(s.clrC&&s.clrK>.6&&Math.hypot(s.px-s.clrC.x,s.py-s.clrC.y)<16);
  s.hpet=-1;(s.pet||[]).forEach((p,i)=>{if(s.menu&&s.pk[i]>.6&&inR(s,p.rect))s.hpet=i});
  s.hso=-1;(s.skinOpts||[]).forEach((r,i)=>{if(r&&s.skinOpen&&inR(s,r))s.hso=i});
  s.hatt=null;s.att.forEach(a=>{if(!a.dead&&inR(s,a.rect))s.hatt=a});s.hca=!!(s.caR&&inR(s,s.caR));
  s.hc=-1;(s.chips||[]).forEach((c,i)=>{if(inR(s,c))s.hc=i});
  s.hp=-1;if(s.pm==='3'){s.BT.forEach((b,i)=>{if(Math.hypot(s.px-b.x,s.py-b.y)<b.r)s.hp=i})}else if(!(s.dr>.5))s.PR.forEach((p,i)=>{if(inR(s,p.rect))s.hp=i});
  s.hvv=-1;s.vars.forEach((v,i)=>{if(v.c?Math.hypot(s.px-v.x,s.py-v.y)<v.r:inR(s,v.rect))s.hvv=i});
  s.hds=-1;if(s.dr>.6)(s.drSc||[]).forEach((r,i)=>{if(inR(s,r))s.hds=i});s.hdb=s.dr>.6&&inR(s,s.drBag);s.hdc=s.dr>.6&&s.drX&&Math.hypot(s.px-s.drX.x,s.py-s.drX.y)<20;
  s.famHv=null;if(s.mode==='one'||s.mode==='index')(s.famR||[]).forEach(([k,r])=>{if(inR(s,r))s.famHv=k});
  s.hfb=-1;if(s.mode==='index'&&s.FB)s.FB.forEach((f,i)=>{if(f.r>12&&Math.hypot(s.px-f.x,s.py-f.y)<f.r)s.hfb=i});
  s.htab=-1;(s.tabR||[]).forEach((r,i)=>{if(inR(s,r))s.htab=i});s.hl=null;(s.rowR||[]).forEach(([n,r])=>{if(inR(s,r))s.hl=n});s.hnext=!!(s.nextR&&inR(s,s.nextR));
  s.hn=-1;(s.navR||[]).forEach((r,i)=>{if(inR(s,r))s.hn=i});
  s.hd=-1;(s.dots||[]).forEach((r,i)=>{if(inR(s,r))s.hd=i});s.hbg=-1;(s.bgR||[]).forEach((r,i)=>{if(inR(s,r))s.hbg=i});
  if(s.drag&&s.down){const d=s.drag;d.m=Math.max(d.m,Math.hypot(s.px-d.x,s.py-d.y));if(s.mode==='swipe')s.pgT=cl(d.pg-(s.vert?(s.py-d.y)/(VH*.6):(s.px-d.x)/VW),-.3,FAM.length-.7);if(s.mode==='strata')s.sy=cl(d.sy-(s.py-d.y),0,SMAX)}
  const v=s.B.filter(b=>b.r>6&&b.op>.3&&!(s.dr>.3&&s.py>VH-360));s.hi=null;let bd=1e9;v.forEach(b=>{const d=Math.hypot(b.x-s.px,b.y-s.py);if(d<b.r&&d<bd){bd=d;s.hi=b}});s.hback=!!(s.backA&&s.backR&&inR(s,s.backR));s.hbn=null;if(s.A&&s.A.t==='label')s.Bn.forEach(b=>{if(b.r>20&&Math.hypot(b.x-s.px,b.y-s.py)<b.r)s.hbn=b});
  const btn=s.hback||!!s.hbn||s.hbg>=0||s.htab>=0||!!s.hl||s.hnext||s.hfb>=0||!!s.famHv||s.hclr||s.hds>=0||(s.hvv>=0&&!!s.el.dataset.prod)||s.hdb||s.hdc||s.hn>=0||s.hd>=0||s.hplus||s.hsend||s.hskin||s.hpet>=0||s.hso>=0||s.hatt||s.hca||s.hc>=0||s.hp>=0||s.hi;
  s.el.style.cursor=btn?'pointer':s.hf?'text':s.drag&&s.down?'grabbing':s.browse&&(s.mode==='swipe'||s.mode==='strata')&&s.py>FY+s.H+40?'grab':''},
 leave(s){s.hf=s.hplus=s.hsend=s.hskin=false;s.hpet=s.hso=s.hc=s.hp=-1;s.hatt=null;s.hi=null},
 down(s){if(s.SOLO){const K=SOLOK[s.SOLO]||[];if(!K.includes('skinpill'))s.hskin=false;if(!K.includes('plus'))s.hplus=false;if(!K.includes('send'))s.hsend=false;if(!K.includes('clr'))s.hclr=false}if(s.SOLO==='upload'&&!s.dropL&&s.fi){s.pickXY=[s.px,s.py];s.fi.click();return}if(s.dropL&&!s.dropL.ct){if(s.dzHv==='done'){s.dropL.ct=s.t;SND.drop(20)}else if(s.dzHv==='add'&&s.fi){s.pickXY=[s.dzAdd[0]+22,s.dzAdd[1]+22];s.fi.click();SND.tick()}return}s.pressAt=s.t;
  if(s.hds>=0&&s.prod){const sc=SCENTS[s.prod.k][s.hds];if(sc!==s.prod.sc){s.prod={...s.prod,sc,F:formula(s.prod.k,sc)};s.at=s.t;SND.tick()}return}
  if(s.hdc){s.prod=null;s.A=null;SND.soft();return}
  if(s.hdb){s.bag=s.bag?0:1;s.bagT=s.t;SND.drop(26);return}
  if(s.prod&&s.py>VH-360){return}

  if(s.hpet>=0){const k=s.pet[s.hpet].k,pe=s.pet[s.hpet];s.menu=0;/* adding a link keeps what you've typed and what's attached */if(k!=='img'){s.A=null;s.prod=null}/* + is the same upload as a drop: the field opens into the bubble, reads, says done, folds back */if(k==='img'&&s.fi){s.pickXY=[pe.x,pe.y];s.fi.click();SND.tick();return}/* a link is not an upload: the field just asks for it */s.keep=s.ta.value;s.ta.value='';s.cur='';s.linkMode=1;s.autoLink=s.t+.45;s.autoTyped=0;COMP.Garden.focus(s);SND.tick();return}
  if(s.hso>=0){const nv=SKIN[s.hso];s.pressSo=s.hso;s.pressT=s.t;if(nv!==s.skin){s.skin=nv;s.skinT=s.t+.35;SND.tick();if(s.A)s.at=s.t}s.closeAt=s.t+(s.SK?1:.45);return}
  if(s.hbg>=0){if(s.bgSel!==s.hbg){s.bgSel=s.hbg;SND.soft()}return}
  if(s.hd>=0){if(s.mode==='scroll'){const L=secLayout({...s,syx2:0});s.sy2=cl(L[s.hd].y-L[0].y,0,s.smax2||0);SND.soft();return}if(s.mode==='tabs'){s.tab=s.hd;SND.soft();return}if(s.mode==='index'){const k=FAM[s.hd].k;s.famPin=s.famPin===k?null:k;SND.drop(28);return}if(s.mode==='swipe')s.pg=s.hd;else s.sy=cl(s.bandTop[s.hd]-(FY+s.H+70),0,SMAX);SND.soft();return}
  if(s.menu&&!s.hplus){s.menu=0}if(s.skinOpen&&!s.hskin){s.skinOpen=0;s.closeT=s.t}
  if(s.backA&&(s.BK==='1'||s.BK==='2')&&s.hatt&&s.hatt.type==='link'){const r=s.hatt.rect;if(!(s.px>r[0]+r[2]-22&&s.py<r[1]+22)){s.A=s.backA;s.backA=null;s.at=s.t;SND.soft();return}}
  if(s.hback){s.A=s.backA;s.backA=null;s.at=s.t;SND.soft();return}
  if(s.hca){s.att.forEach(a=>{if(a.type==='img'&&!a.dead)a.dead=s.t});s.hca=false;SND.pop(14);s.A=null;return}
  if(s.hatt){const a=s.hatt,r=a.rect,cxa=r[0]+r[2]/2,cya=r[1]+r[3]/2,rr=r[2]/2;if(a.type==='img'&&a.cr!=null?Math.hypot(s.px-(cxa+rr*.72),s.py-(cya-rr*.72))<12:(s.px>r[0]+r[2]-22&&s.py<r[1]+22)){a.dead=s.t;SND.pop(14);s.A=null;return}}
  if(s.hplus){s.menu=s.menu?0:1;s.menuT=s.t;s.pressed='plus';SND.tick();return}
  if(s.hsend){s.pressed='send';if(s.linkMode)COMP.Garden.addLink(s);else COMP.Garden.ask(s);COMP.Garden.focus(s);return}
  if(s.htab>=0){if(s.tab!==s.htab){s.tab=s.htab;SND.soft()}return}
  if(s.hnext){s.tab=(s.tab+1)%FAM.length;SND.soft();return}
  if(s.hl){const q='what is '+s.hl.toLowerCase()+'?';s.ta.value=q;s.cur=q;COMP.Garden.ask(s);SND.drop(26);return}
  if(s.hfb>=0){const k=s.FB[s.hfb].k;s.famPin=s.famPin===k?null:k;SND.drop(28);return}
  if(s.famHv){s.famPin=s.famPin===s.famHv?null:s.famHv;SND.tick();return}
  if(s.hclr){s.ghost={t:s.t,txt:s.cur};s.typing=null;s.fly=null;COMP.Garden.reset(s);SND.soft();COMP.Garden.focus(s);return}
  if(s.hskin){s.skinOpen=s.skinOpen?0:1;if(s.skinOpen)s.openT=s.t;else s.closeT=s.t;s.closeAt=null;s.pressed='skin';SND.tick();return}
  if(s.hf){s.pressed='field';COMP.Garden.focus(s);return}
  if(s.hc>=0){if(s.fly)return;s.fly={q:QUICK[s.hc][1],i:s.hc,r:s.chips[s.hc].slice(),t:s.t};SND.tick();COMP.Garden.focus(s);return}
  /* from a read label: open one ingredient, keep the label to come back to */
  if(s.A&&s.A.t==='label'&&(s.hi||s.hbn)){s.backA=s.A;s.A=s.hi?{t:'what',g:s.hi.g}:{t:'ban',ban:[s.hbn.n]};s.at=s.t;SND.drop(26);return}
  if(s.hi){const q='what is '+s.hi.g.n.toLowerCase()+'?';s.ta.value=q;s.cur=q;s.demo=null;COMP.Garden.ask(s);return}
  if(s.hvv>=0&&s.el.dataset.prod){const v=s.vars[s.hvv];s.prod={k:v.k,sc:v.sc,F:formula(v.k,v.sc),p:P.find(p=>p.k===v.k)};s.A=null;s.cur='';s.ta.value='';s.at=s.t;s.pl=-1;s.bag=0;SND.drop(30);return}
  if(s.hp>=0){if(s.pm==='3'){s.pl=s.pl===s.hp?-1:s.hp;s.plT3=s.t;if(s.pl>=0)SCENTS[P[s.pl].k].forEach((_,i)=>{s['v3'+s.pl+'_'+i]=0;s['v3'+s.pl+'_'+i+'_v']=0})}s.prod=null;s.A={t:'product',p:s.PR[s.hp]};s.at=s.t;SND.drop(30);return}
  s.drag={x:s.px,y:s.py,pg:s.pgx,sy:s.sy,m:0}},
 up(s){s.pressed=null;s.pressSo=null;const d=s.drag;s.drag=null;
  if(d){if(d.m<6){if(s.A)COMP.Garden.reset(s);else if(s.mode==='index'&&s.famPin&&s.hi==null){s.famPin=null;SND.soft()}}else if(s.mode==='swipe'){const v=s.pgT-d.pg;s.pg=cl(v>.12?Math.ceil(d.pg+.12):v<-.12?Math.floor(d.pg-.12):Math.round(d.pg),0,FAM.length-1);SND.soft()}s.pgT=null}},
 step(s,dt){
  /* Link: the demo pastes a product page for you, then runs the same read as a real paste */
  if(s.autoLink&&!s.linkMode){s.autoLink=null;s.autoTyped=0}
  if(s.autoLink&&s.t>=s.autoLink){const U_='https://www.sephora.com/product/glow-drops';if(!s.autoTyped){s.ta.value=U_;s.cur=U_;s.autoTyped=1;s.autoLink=s.t+.7;SND.tick()}else{s.autoLink=null;s.autoTyped=0;s.linkMode=0;s.ta.value=s.keep||'';s.cur=s.ta.value;const L=linkInfo(U_);s.att.push({type:'link',name:L.d,title:L.t,url:L.url,k:0,born:s.t,read:1});s.A=null;s.prod=null;s.readAt=s.t+1.6;s.drops=[];SND.drop(22)}}
  /* demo */
  if(s.demo){const d=s.demo,it=DEMO[d.i],e=s.t-d.t;
   if(d.ph==='att'){if(it.att){if(e>.3){s.menu=1}if(e>1.1){s.menu=0;COMP.Garden.addImg(s,'label.jpg',null);d.ph='type';d.t=s.t;d.c=0}}else{d.ph='type';d.t=s.t;d.c=0}}
   else if(d.ph==='type'){const Q=it.q,n=Math.min(Q.length,Math.floor(e/.045));if(n!==d.c){d.c=n;s.cur=Q.slice(0,n);s.ta.value=s.cur;SND.tick()}if(n>=Q.length&&e>Q.length*.045+.6){COMP.Garden.ask(s);d.ph='hold';d.t=s.t}}
   else if(d.ph==='hold'&&e>4.4){d.ph='clear';d.t=s.t;s.A=null}
   else if(d.ph==='clear'&&e>1){s.cur='';s.ta.value='';s.att.forEach(a=>a.dead=a.dead||s.t);d.i++;d.ph='att';d.t=s.t;if(d.i>=DEMO.length)s.demo=null}}
  s.att.forEach(a=>{a.k=calm(a,'k',a.dead?0:1,.08,.6)});s.att=s.att.filter(a=>!(a.dead&&a.k<.03));
  if(s.dropL&&s.dropL.ct&&s.t-s.dropL.ct>.65){const d=s.dropL;s.dropL=null;if(d.link){COMP.Garden.demoAtt(s,'link');const a=s.att[s.att.length-1];a.name=d.link}else{const IT=d.items||[{name:d.name||'label',url:d.url}];COMP.Garden.demoAtt(s,'img');const a=s.att[s.att.length-1];a.url=IT[0].url;a.name=IT[0].name;IT.slice(1).forEach(it=>s.att.push({type:'img',name:it.name,url:it.url,k:0,born:s.t}))}}
  if(s.readAt&&s.t>s.readAt){s.readAt=null;COMP.Garden.ask(s)}
  if(s.cmpAt&&!s.el.dataset.prod)s.cmpAt=null;/* the product drawer is retired: a pasted link no longer pops it open */
  if(s.cmpAt&&s.t>s.cmpAt&&s.A&&s.A.t==='label'){s.cmpAt=null;const A=s.A;let best=null,bs=-1;P.forEach(p=>SCENTS[p.k].forEach(sc=>{const F=formula(p.k,sc),n=F.filter(f=>A.ours.includes(f.g.n)).length+(sc==='Unscented'?.5:0);if(n>bs){bs=n;best={k:p.k,sc,F,p}}}));
   if(best){best.vs={name:DEMOATT.link.kind,src:'sephora.com',shared:A.ours.filter(n=>best.F.some(f=>f.g.n===n)),bans:A.bans,only:best.F.filter(f=>!A.ours.includes(f.g.n)&&f.g.f!=='keep').slice(0,3).map(f=>f.g.n)};s.prod=best;SND.drop(30)}}
  const CM=s.el.dataset.chip||'1';if(s.fly&&s.t-s.fly.t>CHF[CM]){s.ta.value=s.fly.q;s.cur=s.fly.q;s.bloom={t:s.t,r:s.fly.r,i:s.fly.i};s.fly=null;SND.drop(26)}
  if(s.bloom&&s.t-s.bloom.t>(CHR[CM][0]+CHR[CM][1]*((s.segs||[]).length)+CHR[CM][2]+.25)){s.bloom=null;s.bW=null;s.demo=null;COMP.Garden.ask(s)}
  if(s.typing){const q=s.typing.q,n=Math.min(q.length,Math.floor((s.t-s.typing.t)/.022));if(s.ta.value!==q.slice(0,n)){s.ta.value=q.slice(0,n);s.cur=s.ta.value}
   if(n>=q.length&&s.t-s.typing.t>q.length*.022+.18){s.typing=null;s.demo=null;COMP.Garden.ask(s)}}
  if(s.closeAt&&s.t>s.closeAt){s.skinOpen=0;s.closeT=s.t;s.closeAt=null}
  s.menuK=calm(s,'menuK',s.menu?1:0,.05,.62);s.skinK=calm(s,'skinK',s.skinOpen?1:0,.05,.62);
  SKIN.forEach((_,i)=>{const on=s.skinOpen?(s.t-(s.openT||0))>i*.12:(s.t-(s.closeT||0))<(SKIN.length-1-i)*.05&&s.so[i]>.02;s['so'+i]=s.so[i];s.so[i]=calm(s,'so'+i,on?1:0,s.skinOpen?.03:.055,.7)});
  [0,1].forEach(i=>{const on=s.menu&&(s.t-(s.menuT||0))>i*.14;s['pk'+i]=s.pk[i];s.pk[i]=calm(s,'pk'+i,on?1:0,s.menu?.03:.05,.7)});
  {const si=SKIN.indexOf(s.skin);s.dotY=s.dotY==null?si:s.dotY;s.dotY=calm(s,'dotY',si,.06,.6)}
  /* field size: attachments row + wrapped lines */
  const sendW=36,skinW=mw(s.skin,13)+40;s.tw_=FW-66-skinW-sendW-40-(s.cur?36:0);
  s.lines=wrap(s.cur||'',s.tw_);const nl=Math.min(5,Math.max(1,s.lines.length)),hasAtt=s.att.some(a=>!a.dead);
  const Ht=18+(hasAtt?52:0)+nl*LH+18;s.H=calm(s,'H',Math.max(64,Ht)+((s.el.dataset.chip==='3'&&s.bloom)?18*Math.sin(Math.PI*cl((s.t-s.bloom.t)/.7,0,1)):0)+((s.el.dataset.chip==='6'&&s.fly)?16*Math.sin(Math.PI*cl((s.t-s.fly.t-.45)/.5,0,1)):0)+((s.el.dataset.chip==='8'&&s.fly)?8*Math.sin(Math.PI*cl((s.t-s.fly.t-.25)/.6,0,1)):0)+((s.el.dataset.chip==='10'&&s.fly)?18*Math.sin(Math.PI*cl((s.t-s.fly.t-.3)/(CHF[s.el.dataset.chip]-.15),0,1)):0),.08,.6);
  s.shake=Math.max(0,s.st!=null?1-(s.t-s.st)/.4:0);
  /* answer */
  /* hovering a skin in the open menu previews it on the page before you choose */
  {const ef=(s.skinOpen&&s.hso>=0)?SKIN[s.hso]:s.skin;if(ef!==s.skinEff){s.skinEff=ef;s.skinT=s.t}}
  const A=s.A,skinC=SKINC[s.skin];let ans=[],out=[];const score=new Map();
  if(A&&A.t==='concern'){const cons=[...A.cons,...(skinC&&!A.cons.includes(skinC)?[skinC]:[])];I.forEach(g=>{const k=A.cons.filter(c=>g.c.includes(c)).length;if(k){score.set(g.n,k*(g.h?2:1)+(skinC&&g.c.includes(skinC)?1:0))}});ans=[...score.keys()]}
  if(A&&A.t==='list')ans=A.L.map(g=>g.n);
  if(A&&A.t==='what')ans=[A.g.n];
  if(A&&A.t==='avoid')out=A.L.map(g=>g.n);
  if(A&&A.t==='formula'&&s.prod)ans=s.prod.F.map(f=>f.g.n);
  if(A&&A.t==='product')ans=I.filter(g=>g.p.includes(A.p.k)&&g.f!=='keep').map(g=>g.n);
  if(A&&A.t==='label'){ans=A.ours;A.ours.forEach(n=>{const g=I.find(g=>g.n===n);score.set(n,g.f==='keep'?1:2)})}
  s.live=null;if(!A&&s.cur.trim()&&!s.linkMode){const q1=s.cur.trim().toLowerCase(),L=q1.length===1?I.filter(g=>g.n.toLowerCase().split(' ').some(w=>w.startsWith(q1))).map(g=>[g.n,g.n.toLowerCase().startsWith(q1)?3:2]):live(s.cur);{const lw=q1.split(/[^a-z]+/).filter(Boolean).pop()||'';if(lw.length>=3)I.forEach(g=>{if(!L.some(x=>x[0]===g.n)&&g.d.split(' ').some(w=>w.startsWith(lw)))L.push([g.n,1])})}s.live=L;if(L.length){L.forEach(([n,k])=>{ans.push(n);score.set(n,k+(skinC&&I.find(g=>g.n===n).c.includes(skinC)?1:0))})}}
  s.ans=ans;s.out=out;
  /* products */
  s.PR.forEach(p=>{let lit=0,dim=0,cut=0;p.cnt=0;
   if(A&&(A.t==='concern'||A.t==='list'||A.t==='label')){p.cnt=I.filter(g=>ans.includes(g.n)&&g.p.includes(p.k)&&g.f!=='keep').length}
   if(A&&(A.t==='concern'||A.t==='list')){lit=p.cnt?1:0;dim=1-lit}
   else if(A&&A.t==='what'){lit=SCENTS[p.k].some(sc=>formula(p.k,sc).some(f=>f.g===A.g))?1:0;dim=1-lit}
   else if(A&&A.t==='avoid'&&A.what==='scent'){lit=1}
   else if(A&&A.t==='avoid'){cut=I.some(g=>out.includes(g.n)&&g.p.includes(p.k))?1:0;lit=1-cut;dim=cut}
   else if(A&&A.t==='product'){lit=p===A.p?1:0;dim=1-lit}
   else if(A&&A.t==='formula'&&s.prod){lit=p===s.prod.p?1:0;dim=1-lit}
   p.lit_=go(p,'lit_',lit,.12);p.dim_=go(p,'dim_',dim,.12);p.cut_=go(p,'cut_',cut,.12)});
  if(A&&A.t==='label'){const best=Math.max(...s.PR.map(p=>p.cnt));s.PR.forEach(p=>{const l=p.cnt===best&&best>0?1:0;p.lit_=go(p,'litl',l,.12);p.dim_=go(p,'diml',1-l,.12)})}
  {const best=Math.max(0,...s.PR.map(p=>p.cnt));s.best=best?s.PR.filter(p=>p.cnt===best).map(p=>p.n):[]}
  /* bubbles: matches come forward; the others keep their families and step back */
  const back=!!(s.live||(A&&A.t!=='unknown')),push=s.live?1.16:1,nA=ans.length;
  s.dr=cs(s,'dr_',s.prod?1:0);
  /* P1: a line stays open while you're on it or on its bottles */
  if(s.pm!=='3'){if(s.hp>=0&&!s.prod){if(s.pl!==s.hp){s.plT0=s.t;SCENTS[P[s.hp].k].forEach((_,i)=>{s['v1'+s.hp+'_'+i]=0;s['v1'+s.hp+'_'+i+'_v']=0})}s.pl=s.hp;s.plT=s.t}else if(s.hvv>=0)s.plT=s.t;else if(s.t-s.plT>.35)s.pl=-1}
  /* P3: the bottles are one small foam; the hovered one swells, the open one swells more */
  if(s.pm==='3'){s.BT.forEach((b,i)=>{b.ax=CX+(i-2)*72;b.ay=VH-64;b.r=cs(b,'r_',30+(s.hp===i?7:0)+(s.pl===i?6:0)-(s.hp>=0&&s.hp!==i?2:0))});for(let i=0;i<3;i++)relax(s.BT,{grav:.08,ov:.9})}
  if(A&&A.t==='formula'&&s.prod){const F=s.prod.F;s.liveOrd=F.map(f=>f.g.n);s.fp=new Map(F.map(f=>[f.g.n,f.pct]));s.restOrd=I.filter(g=>!s.fp.has(g.n)).map(g=>g.n)}
  if(s.live&&!A){const sc=new Map(s.live);s.liveOrd=[...sc.keys()].sort((a,b)=>sc.get(b)-sc.get(a)||a.localeCompare(b));s.restOrd=I.filter(g=>!sc.has(g.n)).map(g=>g.n)}
  const browse=s.browse=!back&&!(A&&A.t==='ban')&&!s.linkMode;
  /* browse modes */
  const M=s.mode;let cen=k=>({x:CX+(s.home[k].x-CX)*push,y:CY+(s.home[k].y-CY)*push});
  /* B: sections fold when they have nothing for the question; the page scrolls under a pinned field */
  const hitSet=new Set([...(ans||[]),...(s.live?(s.live.map(x=>x[0])):[])]),qOn=!!(s.live||(A&&A.t!=='unknown'));
  if(M==='scroll'){FAM.forEach((f,i)=>{if(s['sh'+i]==null)s['sh'+i]=SECH;const has=!qOn||I.some(g=>g.f===f.k&&hitSet.has(g.n));s['sh'+i]=calm(s,'sh'+i,has?(qOn?330:SECH):SECC,.06,.62)});if(s.syx2==null)s.syx2=0;
   const L=secLayout({...s,syx2:0}),tot=L[L.length-1].y+L[L.length-1].h-L[0].y,vis=VH-104-(FY+s.H+112);s.smax2=Math.max(0,tot-vis+30);if(qOn&&!s.qWas)s.sy2=0;s.qWas=qOn;s.sy2=cl(s.sy2||0,0,s.smax2);s.syx2=calm(s,'syx2',s.sy2,.07,.6);
   const SL=secLayout(s);s.SL=SL;cen=k=>{const r=SL.find(x=>x.k===k);return{x:r.x,y:r.y+r.h/2}}}
  CYA=M==='tabs'?CY-80:CY;
  if(M==='tabs'){if(s.SOLO==='filter'){const j=FAM.findIndex(f=>f.k==='sea');s.tab=j;if(s.tabx==null||s.tabx<j-.5)s.tabx=j}s.tab=s.tab||0;if(s.tabx==null)s.tabx=0;s.tabx=calm(s,'tabx',s.tab,.06,.6)}
  if(M==='swipe'){const tgt=s.pgT!=null?s.pgT:s.pg,old=s.pgx;s.pgx=s.pgT!=null?lerp(s.pgx,tgt,.35):calm(s,'pgx',tgt,.05,.62);
   if(browse&&!s.vert){const d=(s.pgx-old)*VW;s.B.forEach(b=>{b.x-=d})}
   if(browse)cen=s.vert?(k=>({x:SCX,y:SCY})):(k=>({x:CX+(FAM.findIndex(f=>f.k===k)-s.pgx)*VW+120,y:CY+10}))}
  if(M==='strata'){const old=s.syx;s.syx=calm(s,'syx',s.sy,.06,.62);if(browse){const d=s.syx-old;s.B.forEach(b=>{b.y-=d})}
   s.bandTop=ST.map((k,j)=>FY+64+70+j*BH);
   if(browse)cen=k=>({x:CX,y:s.bandTop[ST.indexOf(k)]+BH/2+14-s.syx})}
  if(M==='follow'){let cand=null;if(browse&&s.py>FY+s.H+40&&s.py<VH-100){let bd=210;FAM.forEach(f=>{const G=s.B.filter(b=>b.g.f===f.k);if(!G.length)return;const x=G.reduce((t,b)=>t+b.x,0)/G.length,y=G.reduce((t,b)=>t+b.y,0)/G.length,d=Math.hypot(s.px-x,s.py-y);if(d<bd){bd=d;cand=f.k}})}
   if(!browse)cand=null;if(cand!==s.ffc){s.ffc=cand;s.fft=s.t}if(s.t-(s.fft||0)>(cand?.12:.45))s.fam=cand;
   if(s.fam){const F=s.home[s.fam];cen=k=>{const H=s.home[k];if(k===s.fam)return{x:CX+(H.x-CX)*.82,y:CY+(H.y-CY)*.7};return{x:H.x+(H.x-F.x)*.16,y:H.y+(H.y-F.y)*.22}}}}
  if((M==='one'||M==='index')&&!s.mixed){s.mixed=1;s.B.forEach(b=>{const fi=FAM.findIndex(f=>f.k===b.g.f),a=fi/FAM.length*TAU-Math.PI/2+(hash(b.g.n)-.5)*.9,r=60+hash(b.g.n+'q')*150;b.x=CX+Math.cos(a)*r;b.y=CY+Math.sin(a)*r*.8})}
  s.B.forEach(b=>{const g=b.g,C0=cen(g.f);let tr=g.f==='keep'?13:g.h?27:19,ax=C0.x,ay=C0.y,op=1,grp=g.f;
   if(browse&&M==='swipe')tr=(g.f==='keep'?40:g.h?60:46)*(s.pic?1.22:1);
   if(browse&&M==='swipe'&&s.vert){const w=Math.max(0,1-Math.abs(FAM.findIndex(f=>f.k===g.f)-s.pgx));tr=(g.f==='keep'?52:g.h?70:58)*Math.sqrt(w)*(s.hl===g.n||(s.hi&&s.hi.g===g)?1.16:1);ax=SCX;ay=SCY;grp=w>.03?'scene':'hid'}
   if(browse&&M==='strata'){const G=I.filter(x=>x.f===g.f),j=G.indexOf(g),n=G.length;tr=(g.f==='keep'?21:g.h?30:25)+(s.hi===b?30:0);ax=110+((j+.5)/n)*(VW-220)+(hash(g.n)-.5)*60;ay=C0.y-80+hash(g.n+'y')*150}
   if(browse&&M==='follow'&&s.fam){if(g.f===s.fam)tr*=1.6;else{tr*=.74;op=.42}}
   if((M==='one'||M==='index')){const fk=s.famPin||s.famHv;
     if(!back&&M==='index'){const FBx=(s.FB||[]).find(x=>x.k===g.f);if(s.famPin===g.f&&!s.prod){tr=g.f==='keep'?34:g.h?54:44;ax=OXI;ay=CY-6;grp='all';b.dim=0}else{tr=0;grp='hid';ax=FBx?FBx.x:OXI;ay=FBx?FBx.y:CY;b.dim=0}}
     else if(!back){tr=g.f==='keep'?26:g.h?45:36;const fi=FAM.findIndex(f=>f.k===g.f),fa=fi/FAM.length*TAU-Math.PI/2,OX=M==='index'?OXI:CX;ax=OX+Math.cos(fa)*130;ay=CY-6+Math.sin(fa)*100;grp='all';if(fk){if(g.f===fk){tr*=1.22;b.dim=0}else{tr*=.86;b.dim=1}}else b.dim=0}
     else{const k=I.indexOf(g),N=I.length,a=k/N*TAU-Math.PI/2+(hash(g.n)-.5)*.12,rr_=1+(hash(g.n+'r')-.5)*.22,OX=M==='index'?OXI:CX,RX=M==='index'?300:440;tr=9+hash(g.n+'s')*6;ax=OX+Math.cos(a)*RX*rr_;ay=CY-20+Math.sin(a)*235*rr_;op=.3;grp='rest';b.dim=0}}
   if(M==='tabs'&&back&&A&&A.t==='what'&&!ans.includes(g.n)){/* only the answer's own family stays — a few photo bubbles spaced evenly on one quiet arc around it */
     const F=I.filter(x=>x.f===A.g.f&&x!==A.g),k=F.indexOf(g);if(k<0){tr=0;grp='hid';ax=CX-170;ay=CYA}else{const n=F.length,a=-Math.PI/2+(k+.5)/n*TAU;tr=12*(s.hi===b?1.6:1);ax=CX+Math.cos(a)*330;ay=CYA+Math.sin(a)*195;op=.55;grp='ring'+k}}
   else if(M==='tabs'&&back){const k=I.indexOf(g),N=I.length,a=k/N*TAU-Math.PI/2+(hash(g.n)-.5)*.12,rr_=1+(hash(g.n+'r')-.5)*.22;tr=9+hash(g.n+'s')*6;ax=CX+Math.cos(a)*440*rr_;ay=CY-20+Math.sin(a)*235*rr_;op=.3;grp='rest'}
   if(back&&M!=='one'&&M!=='tabs'){op=.32;tr*=s.live?.66:.82}
   if(A&&A.t==='ban'){/* the never-list takes the middle; ingredients step back to a quiet ring so nothing overlaps */const k=I.indexOf(g),N=I.length,a_=k/N*TAU-Math.PI/2+(hash(g.n)-.5)*.12,rr_=1+(hash(g.n+'r')-.5)*.22;tr=9+hash(g.n+'s')*6;ax=CX+Math.cos(a_)*440*rr_;ay=CY-20+Math.sin(a_)*235*rr_;op=.3;grp='rest'}
   if(ans.includes(g.n)){grp='ans';op=1;ax=(M==='index'?OXI:M==='tabs'&&A&&A.t==='label'?CX-150:CX);ay=CYA;
    if(A&&A.t==='what'){tr=92;ax=(M==='index'?OXI:CX-170)}else{const sc=score.get(g.n)||1;tr=A&&A.t==='product'?(g.h?40:28):cl(18+sc*11,24,58)*(M==='tabs'&&A&&A.t==='label'?1.6:1);if(nA>10)tr*=.8}}
   if(out.includes(g.n)){grp='out';op=1;tr=26;ax=(M==='index'?OXI:CX);ay=CY}
   if(A&&A.t==='formula'&&s.prod){const hit=s.liveOrd.indexOf(g.n);grp=hit>=0?'live':'rest';
    if(hit>=0){const n=s.liveOrd.length,pct=s.fp.get(g.n);tr=14+Math.sqrt(pct)*15;ax=(M==='index'?OXI:CX);ay=FY+s.H+200;op=1}
    else{const k=s.restOrd.indexOf(g.n),N=s.restOrd.length,a=k/N*TAU-Math.PI/2+(hash(g.n)-.5)*.12,rr_=1+(hash(g.n+'r')-.5)*.22;tr=8+hash(g.n+'s')*5;ax=(M==='index'?OXI:CX)+Math.cos(a)*(M==='index'?300:430)*rr_;ay=FY+s.H+200+Math.sin(a)*150*rr_;op=.28}}
   else if(s.live&&!A){const hit=s.liveOrd.indexOf(g.n);if(hit>=0){const n=s.liveOrd.length,rows=n>9?2:1,per=Math.ceil(n/rows),row=Math.floor(hit/per),col=hit%per,inRow=row<rows-1?per:n-per*(rows-1);
     tr=n===1?76:n<=3?62:n<=6?52:n<=9?46:n<=16?38:32;ax=(M==='index'?OXI:CX);ay=CYA-20;if(hit===0)tr*=1.12;op=1;grp='live'}
    else{const k=s.restOrd.indexOf(g.n),N=s.restOrd.length,a=k/N*TAU-Math.PI/2+(hash(g.n)-.5)*.12,rr_=1+(hash(g.n+'r')-.5)*.22;tr=9+hash(g.n+'s')*6;ax=(M==='index'?OXI:CX)+Math.cos(a)*(M==='index'?300:440)*rr_;ay=CY-20+Math.sin(a)*235*rr_;op=.3;grp='rest'}}
   /* skin: a wave runs out from the selector — what suits that skin swells, what to go easy on shrinks back behind a dashed rim */
   /* A while searching or answering a concern: only the families that answered stay around it — the rest of each such family, small and evenly spaced on one quiet ring; every other family steps away */
   if(M==='tabs'&&A&&A.t==='label'&&!ans.includes(g.n)){tr=0;grp='hid';ax=CX;ay=CYA}
   else if(M==='tabs'&&(grp==='rest'||(back&&!(A&&A.t==='what')))&&!ans.includes(g.n)&&!(s.liveOrd&&s.live&&s.liveOrd.includes(g.n))){const hitN=new Set([...(s.live&&!A&&s.liveOrd?s.liveOrd:[]),...ans]),fams=new Set(I.filter(x=>hitN.has(x.n)).map(x=>x.f)),R_=I.filter(x=>fams.has(x.f)&&!hitN.has(x.n)),k=R_.indexOf(g);
     if(k<0){tr=0;grp='hid';ax=CX;ay=CY}else{const n=R_.length,a=-Math.PI/2+k/n*TAU;tr=12;ax=CX+Math.cos(a)*300;ay=(s.live&&!A?CYA-10:CYA)+Math.sin(a)*185;op=.55;grp='ring'+k}}
   b.watch=0;{const sk=SKINC[s.skinEff||s.skin];if(sk&&!A&&!s.live&&!s.prod&&grp!=='out'){const d=Math.hypot(b.x-(FX+FW-120),b.y-(FY+s.H));if(s.t-(s.skinT||0)>d/1500){
     if(g.c.includes(sk)){tr*=1.3}else if(SKINW[sk].includes(g.n)){tr*=.82;b.watch=1}else{tr*=.9;op=Math.min(op,.7)}}}}
   if(s.prod)op*=.3;
   if(s.hi===b&&!(A&&A.t==='what')&&!(s.browse&&s.mode==='strata'))tr+=Math.max(8,tr*.38);
   if(M==='tabs'&&!back&&!s.prod){const wj=Math.max(0,1-Math.abs(FAM.findIndex(f=>f.k===g.f)-s.tabx));if(wj>.03){const nF=I.filter(x=>x.f===g.f).length;tr=(g.f==='keep'?46:g.h?70:55)*(LAYO.k||1)*Math.min(1.2,Math.pow(11/nF,.28))*Math.sqrt(wj)*(s.hl===g.n||(s.hi&&s.hi.g===g)?1.16:1);ax=SXA;ay=SYA;grp='stage';op=1}else{tr=0;grp='hid';ax=SXA;ay=SYA}}
   /* skin, chosen or just hovered in the menu: what suits it swells a little, what it should go easy on is pressed down and dimmed */
   if(M==='tabs'&&grp==='stage'){const sk=SKINC[s.skinEff||s.skin];if(sk&&!A&&!s.live&&!s.prod){const d=Math.hypot(b.x-(FX+FW-120),b.y-(FY+s.H)),on=s.t-(s.skinT||0)>d/1800;if(on){if(SKINW[sk].includes(g.n)){tr*=s.SOLO==='filter'?.74:.62;b.watch=1}else if(g.c.includes(sk))tr*=1.12}}}
   if(M==='scroll'){const hit=!qOn||hitSet.has(g.n),C=cen(g.f);grp=g.f;ax=C.x;ay=C.y;const secOpen=!qOn||I.some(x=>x.f===g.f&&hitSet.has(x.n));tr=qOn?(hit?(g.h?58:50):secOpen?17:0):(g.f==='keep'?30:g.h?50:40);if(s.hl===g.n)tr*=1.18;op=hit?1:.4;b.dim=!hit;if(s.hi===b)tr+=8}
   b.ax=ax;b.ay=ay;b.grp=grp;b.r=calm(b,'r',tr,.065,.6);b.op=go(b,'op',op,.12)});
  if(M==='index'){if(!s.FB)s.FB=FAM.map(f=>({k:f.k,x:OXI,y:CY,r:0}));const pin=s.famPin;
   s.FB.forEach((fb,i)=>{const fa=i/FAM.length*TAU-Math.PI/2,n=I.filter(g=>g.f===fb.k).length;let tr=0,ax=OXI,ay=CY;
    if(!back&&!s.prod){if(!pin){tr=46+Math.sqrt(n)*13;ax=OXI+Math.cos(fa)*95;ay=CY-6+Math.sin(fa)*85}else if(pin!==fb.k){tr=32;ax=OXI+Math.cos(fa)*300;ay=CY-6+Math.sin(fa)*230}}
    if((s.hfb===i||s.famHv===fb.k)&&tr>0)tr+=Math.max(8,tr*.12);fb.ax=ax;fb.ay=ay;fb.r=Math.max(0,calm(fb,'r',tr,.065,.6))})}
  const groups={};s.B.forEach(b=>{if(b.grp==='hid'){b.x+=(b.ax-b.x)*.25;b.y+=(b.ay-b.y)*.25;return}(groups[b.grp]=groups[b.grp]||[]).push(b)});
  if(M==='index'&&s.FB){const live=s.FB.filter(f=>f.r>1);if(live.length)(groups.all=groups.all||[]).push(...live)}
  const gv=browse&&M==='strata'?.09:.05;
  Object.entries(groups).forEach(([k,G])=>{if(k.startsWith('ring')){G.forEach(b=>{b.x+=(b.ax-b.x)*.08;b.y+=(b.ay-b.y)*.08});return}const c=k==='scene'?{x:SCX,y:SCY}:k==='stage'?{x:SXA,y:SYA}:k==='all'?{x:M==='index'?OXI:CX,y:CY+6}:k==='live'||k==='rest'?{x:M==='index'?OXI:CX,y:CYA}:k==='ans'||k==='out'?{x:k==='ans'&&A&&A.t==='what'?CX-170:k==='ans'&&M==='tabs'&&A&&A.t==='label'?CX-150:CX,y:CYA}:cen(k);for(let i=0;i<3;i++)relax(G,{grav:gv,cx:c.x,cy:c.y,ov:.92})});
  if(browse&&M==='swipe'&&!s.vert)s.B.forEach(b=>{b.y=cl(b.y,FY+s.H+90+b.r*.9,VH-104-b.r*.9)});
  else if(browse&&M==='strata')s.B.forEach(b=>{b.x=cl(b.x,20+b.r,VW-20-b.r)});
  else if(M==='scroll')s.B.forEach(b=>{b.x=cl(b.x,20+b.r,VW-20-b.r)});
  else if(!(A&&A.t==='formula'))clampRect(s.B,20,VW-20,FY+s.H+70,s.pm==='3'?VH-118-(s.pl>=0?70:0):VH-104);
  /* never-in-Soapwort */
  const banOn=A&&A.t==='ban',labelBans=A&&A.t==='label'?A.bans:[];
  s.Bn.forEach(b=>{const on=(banOn&&A.ban.includes(b.n))||labelBans.includes(b.n);const LB=M==='tabs'&&A&&A.t==='label';b.ax=banOn?CX:LB?CX+220:s.home.ban.x;b.ay=banOn?CY:LB?CYA:s.home.ban.y;b.r=calm(b,'r',banOn?(on?62:30):LB?(on?54:0):(on?34:16),.065,.6);b.on=go(b,'on_',on?1:0,.12)});
  for(let i=0;i<3;i++)relax(s.Bn,{grav:.05,cx:s.Bn[0].ax,cy:s.Bn[0].ay,ov:.9});
 },
 draw(s){const A=s.A,a=A?cl((s.t-s.at)/.6,0,1):0;let o='';s._sg=[['top',0]];
  /* ---- browse backdrops ---- */
  const M=s.mode,bg=go(s,'bgk',s.browse?1:0,.04),U=s.uid,BT=FY+s.H+40;
  /* swipe: each family lives in its own photograph; pages slide with a little parallax and the picture breathes slowly.
     When you type, the picture stays but sinks back — blurred and dim — so the answer sits on top of it */
  /* swipe with pictures in the bubbles: the page itself stays dark, tinted by the family you're on */
  /* swipe with pictures in the bubbles: the page is the family's photograph melted into colour — so blurred it has no detail left,
     just its light; it changes as you swipe, and the sharp pictures live only in the bubbles */
  if(M==='swipe'&&s.pic){o+=`<defs><filter id="${U}mb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="46"/></filter>
    <linearGradient id="${U}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0b0a" stop-opacity=".7"/><stop offset=".35" stop-color="#0c0b0a" stop-opacity=".25"/><stop offset=".75" stop-color="#0c0b0a" stop-opacity=".2"/><stop offset="1" stop-color="#0c0b0a" stop-opacity=".7"/></linearGradient></defs>`;
   FAM.forEach((f,j)=>{const w=Math.max(0,1-Math.abs(j-s.pgx));if(w>.01)o+=`<image href="${FIMG[f.k].replace('../img/','../img/blur_')}" x="-60" y="-60" width="${VW+120}" height="${VH+120}" preserveAspectRatio="xMidYMid slice" opacity="${w}"/>`});
   o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}sh)"/><rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity="${.36+.4*(1-bg)}"/>`}
  else if(M==='swipe'){const z=1.06+.02*Math.sin(s.t*.12);o+=`<defs><filter id="${U}pb" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${lerp(22,s.vert&&s.rd==='1'?5:0,bg)}"/></filter><filter id="${U}cb" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7"/></filter><filter id="${U}fr" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="16"/></filter>
    <linearGradient id="${U}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0b0a" stop-opacity=".88"/><stop offset=".3" stop-color="#0c0b0a" stop-opacity=".35"/><stop offset=".72" stop-color="#0c0b0a" stop-opacity=".12"/><stop offset="1" stop-color="#0c0b0a" stop-opacity=".8"/></linearGradient></defs>`;
   FAM.forEach((f,j)=>{const w=Math.max(0,1-Math.abs(j-s.pgx));if(w<.01)return;const dx=s.vert?0:(j-s.pgx)*VW*.08,dy=s.vert?(j-s.pgx)*VH*.1:0,W0=VW*z*1.16,H0=VH*z*1.16;
    o+=`<image href="${s.vert&&s.rd==='3'?FIMG[f.k].replace('../img/','../img/blur_'):FIMG[f.k]}" x="${(VW-W0)/2+dx}" y="${(VH-H0)/2+dy}" width="${W0}" height="${H0}" preserveAspectRatio="xMidYMid slice" opacity="${w*(.25+.75*bg)}" filter="url(#${U}pb)"/>`});
   /* once you ask, the picture follows the answer: a product shows where it comes from, an ingredient shows its family, a search shows the family of its best match */
   if(bg<.99){const A=s.A;let ck=null;if(s.prod)ck=LINEIMG[s.prod.k];else if(A&&A.t==='product')ck=LINEIMG[A.p.k];else if(A&&A.t==='what')ck=FIMG[A.g.f];
     else if(A&&A.t==='formula'&&s.prod)ck=LINEIMG[s.prod.k];else{const n0=(s.liveOrd&&s.live&&s.liveOrd[0])||(s.ans&&s.ans[0]);const g=n0&&I.find(g=>g.n===n0);if(g)ck=FIMG[g.f]}
     if(ck!==s.ciCur){s.ciPrev=s.ciCur;s.ciCur=ck;s.ciT=s.t}const u=cl((s.t-(s.ciT||0))/.9,0,1),e=u*u*(3-2*u);
     [[s.ciPrev,1-e],[s.ciCur,e]].forEach(([h,a])=>{if(h&&a>.01)o+=`<image href="${h}" x="${(VW-VW*z*1.1)/2}" y="${(VH-VH*z*1.1)/2}" width="${VW*z*1.1}" height="${VH*z*1.1}" preserveAspectRatio="xMidYMid slice" opacity="${a*.55*(1-bg)}" filter="url(#${U}cb)"/>`})}
   o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}sh)"/><rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity="${(s.vert?.3:.56)*(1-bg)}"/>`;
   /* B2 readability: 1 a scrim behind the words, 2 the words get their own dark page and the photo keeps the right, 3 the photo melts to light and stays sharp only inside the cells */
   if(s.vert&&bg>.01){const st=a=>a.map(([o_,v])=>`<stop offset="${o_}" stop-color="#0c0b0a" stop-opacity="${v*bg}"/>`).join('');
    const L=s.rd==='2'?[[0,.97],[.4,.97],[.52,0],[1,0]]:s.rd==='3'?[[0,.45],[.5,.15],[1,0]]:[[0,.86],[.38,.62],[.62,.12],[1,.2]];
    o+=`<defs><linearGradient id="${U}rd" x1="0" y1="0" x2="1" y2="0">${st(L)}</linearGradient></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}rd)"/><rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity="${(s.rd==='3'?.34:s.rd==='2'?.1:.4)*bg}"/>`}}
  if(M==='strata'&&bg>.01){const top=s.bandTop[0]-s.syx;o+=`<defs><linearGradient id="${U}st" x1="0" y1="${top-120}" x2="0" y2="${top+ST.length*BH}" gradientUnits="userSpaceOnUse">${ST.map((k,j)=>`<stop offset="${(j+.5)/ST.length*.92+.04}" stop-color="${SBG[k]}"/>`).join('')}</linearGradient>
    <linearGradient id="${U}fm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".09" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="${U}mk" maskUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><rect x="0" y="${BT}" width="${VW}" height="${VH-100-BT}" fill="url(#${U}fm)"/></mask></defs>`;
   o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}st)" opacity="${bg}"/>`}
  if(M==='follow'){const f=FAM.find(f=>f.k===s.fam);s.fc=f?f.c:s.fc;const fk=go(s,'fk',f&&s.browse?1:0,.05);if(fk>.01&&s.fc){const G=s.B.filter(b=>b.g.f===(s.fam||s.lastFam));if(s.fam)s.lastFam=s.fam;
    if(G.length){const x=G.reduce((t,b)=>t+b.x,0)/G.length,y=G.reduce((t,b)=>t+b.y,0)/G.length;s.fx=s.fx==null?x:lerp(s.fx,x,.08);s.fy=s.fy==null?y:lerp(s.fy,y,.08)}
    o+=`<defs><radialGradient id="${U}fl" cx="${s.fx}" cy="${s.fy}" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${s.fc}" stop-opacity=".8"/><stop offset=".5" stop-color="${s.fc}" stop-opacity=".25"/><stop offset="1" stop-color="${s.fc}" stop-opacity="0"/></radialGradient></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}fl)" opacity="${fk}"/>`}}
  /* A: the stage takes the colour of the family on show */
  if(M==='tabs'){const fa=A&&A.t==='what'?A.g.f:FAM[cl(Math.round(s.tabx),0,FAM.length-1)].k;CURC=FAM.find(f=>f.k===fa).c;}
  if(M==='tabs'){const kq=go(s,'tq',(s.live||(A&&A.t!=='unknown')||s.prod)?0:1,.06);o+='<defs>';FAM.forEach(f=>{o+=`<radialGradient id="${U}t${f.k}" cx="${SXA/VW}" cy="${SYA/VH}" r=".55"><stop offset="0" stop-color="${f.c}" stop-opacity=".5"/><stop offset=".6" stop-color="${f.c}" stop-opacity=".1"/><stop offset="1" stop-color="${f.c}" stop-opacity="0"/></radialGradient>`});o+='</defs>';
   /* A's backdrop, five ways (data-bg): 1 soft focus · 2 colour field · 3 motion streak · 4 arch window · 5 spotlight */
   const BGS=s.el.dataset.bg?[s.el.dataset.bg]:['0','1','3','5'];if(s.bgSel==null)s.bgSel=s.el.dataset.bg?0:2;const ws_=1,FC={plant:'#4b6620',oil:'#86601f',water:'#0d5654',sea:'#285c58',active:'#563a4f',keep:'#44413d'},ws=FAM.map((f,j)=>Math.max(0,1-Math.abs(j-s.tabx)));
   const vig=`<defs><radialGradient id="${U}tv" cx="${SXA/VW}" cy=".55" r=".85"><stop offset="0" stop-color="#0c0b0a" stop-opacity=".05"/><stop offset=".6" stop-color="#0c0b0a" stop-opacity=".45"/><stop offset="1" stop-color="#0c0b0a" stop-opacity=".85"/></radialGradient>
    <linearGradient id="${U}tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c0b0a" stop-opacity=".55"/><stop offset=".45" stop-color="#0c0b0a" stop-opacity="0"/></linearGradient></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}tv)"/><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}tl)"/>`;
   const img=(pre,op)=>FAM.map((f,j)=>ws[j]>.01?`<image href="${FIMG[f.k].replace('../img/','../img/'+pre)}" x="-80" y="-80" width="${VW+160}" height="${VH+160}" preserveAspectRatio="xMidYMid slice" opacity="${ws[j]*op}"/>`:'').join('');
   const lay=BV=>{let o='';if(BV==='0'){/* the original: plain dark, with the family's colour glowing behind the foam */FAM.forEach((f,j)=>{if(ws[j]>.01)o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}t${f.k})" opacity="${ws[j]*(.3+.7*kq)}"/>`})}
   else if(BV==='1')o+=img('blur_',.55+.3*kq)+vig;
   else if(BV==='2'){FAM.forEach((f,j)=>{if(ws[j]>.01)o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="${FC[f.k]}" opacity="${ws[j]}"/>`});
    o+=`<defs><radialGradient id="${U}tg" cx="${SXA/VW}" cy=".56" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}tg)"/>`+vig}
   else if(BV==='3')o+=img('mb_',.75+.25*kq)+`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity=".3"/>`+vig;
   else if(BV==='4'){const ax=SXA-250,aw=500,ay=FY+s.H+40,id=U+'ar';o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#141312"/><clipPath id="${id}"><path d="M${ax},${VH+20}V${ay+aw/2}A${aw/2},${aw/2} 0 0 1 ${ax+aw},${ay+aw/2}V${VH+20}Z"/></clipPath><g clip-path="url(#${id})">${img('blur_',.95)}<rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity=".12"/></g>`}
   else if(BV==='5'){o+=img('',.9)+`<defs><radialGradient id="${U}ts" cx="${SXA/VW}" cy="${SYA/VH}" r=".42"><stop offset="0" stop-color="#0c0b0a" stop-opacity=".25"/><stop offset=".55" stop-color="#0c0b0a" stop-opacity=".55"/><stop offset="1" stop-color="#0c0b0a" stop-opacity=".93"/></radialGradient></defs><rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}ts)"/><rect x="0" y="0" width="${VW}" height="${VH}" fill="#0c0b0a" opacity=".25"/>`}
   return o};
   BGS.forEach((BV,n)=>{const w_=cs(s,'bgw'+BV,n===s.bgSel%BGS.length?1:0);if(w_>.01)o+=`<g opacity="${w_}">${lay(BV)}</g>`});
   o+=grainRect(U,.4)}
  s._sg.push(['clean',o.length]);if(s.CLEAN)o+=`<rect x="-10" y="-10" width="${VW+20}" height="${VH+20}" fill="#161615"/>`;
  /* site frame */
  s._sg.push(['nav',o.length]);if(!s.CLEAN)o+=tx(60,52,'Soapwort',20,{c:'#fff',a:'start',w:300});
  if(!s.CLEAN){const ws=sq(s,'nw',NAV.map(t=>mw(t,14)+28),s.hn,14);let nx=546;s.navR=[];NAV.forEach((t,i)=>{const w=ws[i],hk=go(s,'nh'+i,s.hn===i?1:0,.1),h=30+6*hk;s.navR.push([nx,32,w,32]);
   if(hk>.01)o+=`<path d="${capsule(nx,47-h/2,w,h)}" fill="${W(.09*hk)}"/>`;o+=tx(nx+w/2,52,t,14,{c:'#fff',op:t==='Ingredients'?.95:.45+.4*hk});
   if(t==='Ingredients')o+=`<rect x="${nx+w/2-mw(t,14)/2}" y="66" width="${mw(t,14)}" height="1.4" fill="#fff" fill-opacity="${.8*(1-hk)}"/>`;nx+=w})}
  s._sg.push(['stage',o.length]);s.dots=[];
  if(M==='scroll'){const CT=FY+s.H+112;o+=`<defs><clipPath id="${U}scl"><rect x="0" y="${CT-24}" width="${VW}" height="${VH-104-(CT-24)}"/></clipPath></defs><g clip-path="url(#${U}scl)">`;
   /* B: one section per family; the text sits opposite its foam */
   const hitSet=new Set([...(s.ans||[]),...(s.live?s.live.map(x=>x[0]):[])]),qOn=!!(s.live||(A&&A.t!=='unknown'));s.rowR=[];
   (s.SL||[]).forEach((r,i)=>{if(r.y>VH||r.y+r.h<CT-40)return;const f=FAM[i],L=I.filter(g=>g.f===f.k),hits=L.filter(g=>hitSet.has(g.n)),open=r.h>120,ko=cl((r.h-120)/200,0,1);
    o+=`<defs><linearGradient id="${U}sg${i}" x1="${i%2?1:0}" y1="0" x2="${i%2?0:1}" y2="0"><stop offset="0" stop-color="${f.c}" stop-opacity=".2"/><stop offset=".45" stop-color="${f.c}" stop-opacity=".07"/><stop offset="1" stop-color="${f.c}" stop-opacity="0"/></linearGradient></defs><path d="${rr(48,r.y,VW-96,r.h,Math.min(28,r.h/2))}" fill="url(#${U}sg${i})"/><path d="${rr(48,r.y,VW-96,r.h,Math.min(28,r.h/2))}" fill="${W(.025)}"/>`;
    if(!open){o+=tx(76,r.y+r.h/2+5,`${f.n}`,14,{c:'#fff',op:.45,a:'start'})+tx(76+mw(f.n,14)+10,r.y+r.h/2+5,'nothing for this',12,{c:'#fff',op:.3,a:'start'});return}
    /* same header as the other modes: the name and a count, nothing else; the ingredients speak from their own bubbles */
    const X=r.tx;o+=famHead(s,i,ko,X,r.y+r.h/2-30,f.n,qOn?`${hits.length} of ${L.length}`:`${L.length} ingredients`)})}
  else o+=M==='strata'?`<g mask="url(#${U}mk)">`:'<g>';
  const LENS=M==='strata'&&bg>.02;
  if(LENS){o+=`<defs><linearGradient id="${U}bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="${U}bm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${U}bf)"/></mask><filter id="${U}gb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs>`;
   ST.forEach((k,j)=>{const y=s.bandTop[j]-s.syx-130;if(y>VH||y+BH+260<0)return;o+=`<image href="${STIMG[k]}" x="0" y="${y}" width="${VW}" height="${BH+260}" preserveAspectRatio="xMidYMid slice" opacity="${.62*bg}" mask="url(#${U}bm)"/>`});
   o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${U}st)" opacity="${.42*bg}"/>`}
  /* families */
  const groups={};s.B.forEach(b=>{if(b.r>.5&&b.grp!=='hid')(groups[b.grp]=groups[b.grp]||[]).push(b)});if(M==='index'&&s.FB&&!groups.all&&s.FB.some(f=>f.r>.5))groups.all=[];
  Object.entries(groups).forEach(([k,G])=>{
   if(k==='out'){o+=foam(G.map(b=>({x:b.x,y:b.y,r:b.r,fill:'#2b2927',op:b.op})),2.4);return}
   if(s.vert&&!s.browse&&!s.prod){/* after a question the cells stay windows onto their family's photograph: the answer clear, the rest dimmer */
     foam(G,3);const ansG=k==='ans'||k==='live',W0=VW*1.2,H0=VH*1.2;
     G.filter(b=>b._d&&b.r>60).forEach((b,i)=>{const id=U+'qb'+k+i,z=b.r*2.6;o+=`<clipPath id="${id}"><path d="${b._d}"/></clipPath><g clip-path="url(#${id})"><image href="${FIMG[b.g.f]}" x="${b.x-z/2}" y="${b.y-z/2}" width="${z}" height="${z}" preserveAspectRatio="xMidYMid slice"/><path d="${b._d}" fill="#141312" fill-opacity="${s.hi===b?.16:.3}"/></g>`});
     FAM.forEach(f=>{const H=G.filter(b=>b.g.f===f.k&&b._d&&b.r>.5&&b.r<=60);if(!H.length)return;const id=U+'qa'+k+f.k;
      o+=`<clipPath id="${id}">${H.map(b=>`<path d="${b._d}"/>`).join('')}</clipPath><g clip-path="url(#${id})"><image href="${FIMG[f.k]}" x="${(VW-W0)/2}" y="${(VH-H0)/2}" width="${W0}" height="${H0}" preserveAspectRatio="xMidYMid slice"/>${H.map(b=>`<path d="${b._d}" fill="#141312" fill-opacity="${s.hi===b?.2:ansG?.38:.66}"/>`).join('')}</g>`});return}
   if(k==='scene'&&s.rd==='1')o+=`<defs><radialGradient id="${U}gv" cx=".5" cy=".52" r=".55"><stop offset="0" stop-color="#141312" stop-opacity=".5"/><stop offset=".65" stop-color="#141312" stop-opacity=".22"/><stop offset="1" stop-color="#141312" stop-opacity=".05"/></radialGradient><radialGradient id="${U}gh" cx=".34" cy=".22" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
   if(k==='scene'){/* one foam; each cell is a window onto its own family's photograph, so the cells change picture as they change family */
     foam(G,3);const z=1.06+.02*Math.sin(s.t*.12),W0=VW*z*1.16,H0=VH*z*1.16;
     FAM.forEach((f,j)=>{const H=G.filter(b=>b.g.f===f.k&&b._d&&b.r>.5);if(!H.length)return;const id=U+'sc'+f.k,dy=(j-s.pgx)*VH*.1;
      o+=`<clipPath id="${id}">${H.map(b=>`<path d="${b._d}"/>`).join('')}</clipPath><g clip-path="url(#${id})"><image href="${FIMG[f.k]}" x="${(VW-W0)/2}" y="${(VH-H0)/2+dy}" width="${W0}" height="${H0}" preserveAspectRatio="xMidYMid slice" ${s.rd==='3'||s.rd==='1'?'':`filter="url(#${U}fr)"`}/>${H.map(b=>s.rd==='1'?`<path d="${b._d}" fill="url(#${U}gv)" opacity="${s.hi===b?.55:1}"/><path d="${b._d}" fill="url(#${U}gh)"/>`:`<path d="${b._d}" fill="#141312" fill-opacity="${(s.hi===b||s.hl===b.g.n?.12:s.rd==='3'?.46:.56)}"/>`).join('')}</g>`});return}
   if(M==='swipe'&&!s.pic&&s.browse&&FAM.some(f=>f.k===k)){/* frosted glass cells over the photo: same picture, blurred and dimmed, cut by the foam */
     const vis=G.filter(b=>b.x>-200&&b.x<VW+200);if(!vis.length)return;foam(vis,3);const id=U+'gf'+k,j=FAM.findIndex(f=>f.k===k),z=1.06+.02*Math.sin(s.t*.12),dx=(j-s.pgx)*VW*.08,W0=VW*z*1.16,H0=VH*z*1.16;
     o+=`<clipPath id="${id}">${vis.map(b=>b._d?`<path d="${b._d}"/>`:'').join('')}</clipPath><g clip-path="url(#${id})"><image href="${FIMG[k]}" x="${(VW-W0)/2+dx}" y="${(VH-H0)/2}" width="${W0}" height="${H0}" preserveAspectRatio="xMidYMid slice" filter="url(#${U}fr)"/>${vis.map(b=>b._d?`<path d="${b._d}" fill="#3a3835" fill-opacity="${s.hi===b?.2:.38}"/>`:'').join('')}</g>`;return}
   if(LENS&&k!=='live'&&k!=='rest'&&FAM.some(f=>f.k===k)){const j=ST.indexOf(k),y=s.bandTop[j]-s.syx-130,id=U+'l'+k;
     /* dark glass: what's behind, blurred and dimmed — no rim, no shine. one blurred picture per band, cut by all its bubbles */
     o+=`<clipPath id="${id}">${G.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}"/>`).join('')}</clipPath><g clip-path="url(#${id})"><image href="${STIMG[k]}" x="0" y="${y}" width="${VW}" height="${BH+260}" preserveAspectRatio="xMidYMid slice" filter="url(#${U}gb)"/>${G.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#141312" fill-opacity="${b.r>34?.4:.22}"/>`).join('')}</g>`;
     G.forEach(b=>{const hv=b.r>34;if(hv){o+=tx(b.x,b.y-2,b.g.n,cl(b.r*.26,12,16),{c:'#fff'})+tx(b.x,b.y+16,b.g.d,11,{c:'#fff',op:.75})}
     else if(mw(b.g.n,11)<b.r*1.7)o+=tx(b.x,b.y+4,b.g.n,11,{c:'#fff',op:.9});else o+=`<text x="${b.x}" y="${b.y+b.r+14}" text-anchor="middle" font-size="11" fill="#fff" fill-opacity=".85">${b.g.n}</text>`});return}
   const FBc=M==='index'&&k==='all'&&s.FB?s.FB.filter(f=>f.r>.5).map(f=>({x:f.x,y:f.y,r:f.r,img:FIMG[f.k].slice(4),veil:s.hfb===s.FB.indexOf(f)?.12:.34,veilC:'#0e0d0c',fb:f})):[];
   o+=foam([...G.map(b=>({...b,img:s.pic?picOf(b.g):null,veil:s.pic?(b.watch&&s.SOLO==='filter'?.84:b.watch||b.dim?.66:s.hi===b?.06:.26):0,veilC:'#0e0d0c',fill:b.watch?mix(FAM.find(f=>f.k===b.g.f).c,'#2a2826',cl((s.t-(s.skinT||0))/.8,0,.85)):FAM.find(f=>f.k===b.g.f).c,op:b.op*(b.g.h?1:.82)})),...FBc],2.6);FBc.forEach(c=>{const f=FAM.find(x=>x.k===c.fb.k),n=I.filter(g=>g.f===f.k).length;if(c.r>40){o+=tx(c.x,c.y+1,f.n,cl(c.r*.2,12,17),{c:'#fff'})+tx(c.x,c.y+19,String(n),11,{c:'#fff',op:.65})}else if(c.r>14)o+=tx(c.x,c.y+c.r+16,f.n,11.5,{c:'#fff',op:.6})})});
  FAM.forEach(f=>{const G=s.B.filter(b=>b.grp===f.k&&b.x>-80&&b.x<VW+80&&b.y>BT-40&&b.y<VH);if(!G.length||(M==='one'||M==='index'||M==='tabs'||M==='scroll')||(s.browse&&(M==='swipe'||M==='strata')))return;const top=Math.min(...G.map(b=>b.y-b.r)),cx=G.reduce((t,b)=>t+b.x,0)/G.length;
   o+=tx(cx,top-12,f.n,M==='follow'&&s.fam===f.k&&s.browse?15:12,{c:'#fff',op:s.live||(A&&A.t!=='unknown')?.28:M==='follow'&&s.fam&&s.browse?(s.fam===f.k?.9:.3):.6})});
  s.B.forEach(b=>{b.fit=false;if((M==='one'||M==='index')&&!s.live&&!A&&!b.g.h&&s.hi!==b&&!((s.famPin||s.famHv)===b.g.f))return;if(b.r<12||b.op<.2||b.grp==='hid'||(b.grp==='scene'&&b.r<34)||(LENS&&FAM.some(f=>f.k===b.grp)))return;const big=b.r>30,show=b.r>17;if(!show)return;
   let fs=cl(b.r*.3,9.5,b.grp==='ans'&&A&&A.t==='what'?22:13);while(fs>10.5&&mw(b.g.n,fs)>b.r*1.6)fs-=.5;b.fit=mw(b.g.n,fs)<=b.r*1.6;if(!b.fit)return;o+=tx(b.x,b.y+(big&&b.grp==='ans'?-1:fs*.35),b.g.n,fs,{c:'#fff',op:.95*b.op});
   const bf=(M==='tabs'&&b.grp==='stage')||M==='scroll'||s.browse&&(M==='swipe'||M==='strata'||(M==='follow'&&s.fam===b.g.f));
   if(A&&A.t==='formula'&&b.grp==='live'&&s.fp){o+=tx(b.x,b.y+(big?14:fs+8),pctS(s.fp.get(b.g.n)),10.5,{c:'#fff',op:.7})}else if((b.grp==='ans'||b.grp==='live'||bf)&&big&&!(A&&A.t==='what')&&mw(b.g.d,10.5)<=b.r*1.6)o+=tx(b.x,b.y+14,b.g.d,10.5,{c:'#fff',op:.65*b.op})});
  if(s.hi&&s.hi.grp!=='scene'&&(s.hi.r<=17||s.hi.fit===false))o+=tx(s.hi.x,s.hi.y-s.hi.r-8,s.hi.g.n,12,{c:'#fff',op:.9});
  o+='</g>';
  s._sg.push(['skinline',o.length]);{const sk=SKINC[s.skin],kk=go(s,'skn',sk&&!A&&!s.live&&!s.prod&&s.t-(s.skinT||0)>.3?1:0,.06);if(kk>.01&&sk){const n=I.filter(g=>g.c.includes(sk)).length,m=SKINW[sk].length;
   o+=tx(CX,FY+s.H+66,`${s.skin}: ${n} suit it. Go easy on ${SKINW[sk].join(', ')} (${SKINWHY[sk]}).`,12,{c:'#fff',op:.55*kk*(1-Math.min(1,Math.max(...(s.so||[0]))*1.5))})}}
  /* one foam: the families are a quiet list at the side — point at one and its bubbles light up inside the foam */
  /* one foam, sorted into wedges: each family's name sits just outside its wedge; point at it and the wedge swells */
  s._sg.push(['misc',o.length]);s.famR=[];if(M==='one'){const k=go(s,'flk',!(s.live||A||s.prod)?1:0,.08);if(k>.02){FAM.forEach(f=>{const G=s.B.filter(b=>b.g.f===f.k);if(!G.length)return;
    const gx=G.reduce((t,b)=>t+b.x,0)/G.length,gy=G.reduce((t,b)=>t+b.y,0)/G.length,ang=Math.atan2(gy-(CY+6),gx-CX),R0=Math.max(...G.map(b=>Math.hypot(b.x-CX,b.y-CY-6)+b.r))+26;
    const lx=CX+Math.cos(ang)*R0*1.04,ly=CY+6+Math.sin(ang)*R0*.98+4,an=Math.cos(ang)>.25?'start':Math.cos(ang)<-.25?'end':'middle';
    const on=(s.famPin||s.famHv)===f.k,e=cs(s,'fl'+f.k,on?1:0),w=mw(f.n,13)+20,x0=an==='start'?lx-10:an==='end'?lx-w+10:lx-w/2;
    s.famR.push([f.k,[x0-6,ly-20,w+12,32]]);if(e>.01)o+=`<path d="${capsule(x0,ly-16,w,26)}" fill="${W((s.famPin===f.k?.16:.1)*e*k)}"/>`;
    o+=tx(lx,ly+1,f.n,13,{c:'#fff',op:(.55+.4*e)*k,a:an})})}}
  /* index: a quiet family list on the left, and on the right a card for the ingredient you're pointing at */
  if(M==='index'){const fk=s.famPin||s.famHv,ansSet=new Set([...(s.ans||[]),...((s.live&&s.liveOrd)||[])]),q=!!(s.live||A);let y=FY+s.H+150;

   /* which ingredient the card shows */
   const hf=s.hfb>=0?s.FB[s.hfb].k:(!s.famPin&&!q&&s.famHv)||null;
   if(hf){const f=FAM.find(x=>x.k===hf),L=I.filter(g=>g.f===hf),key='F'+hf;if(key!==s.cardKey){s.cardKey=key;s.cardT=s.t}const u=cl((s.t-(s.cardT||0))/.35,0,1);
    const CXc=880,CW=284,CYc=FY+s.H+60,id=U+'cdf';o+=`<path d="${rr(CXc,CYc,CW,456,26)}" fill="${W(.05)}"/><clipPath id="${id}"><path d="${rr(CXc+14,CYc+14,CW-28,168,18)}"/></clipPath><image href="${FIMG[hf]}" x="${CXc+14}" y="${CYc+14-6*(1-u)}" width="${CW-28}" height="180" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})" opacity="${u}"/>`;
    const ty=CYc+214;o+=tx(CXc+22,ty,`${L.length} ingredients`,12,{c:'#fff',op:.5*u,a:'start'})+tx(CXc+22,ty+36,f.n,mw(f.n,30)>CW-44?24:30,{c:'#fff',op:u,a:'start'});
    let yy=ty+64;wrapT(FINTRO[hf],CW-44,14).forEach(l=>{o+=tx(CXc+22,yy,l,14,{c:'#fff',op:.7*u,a:'start'});yy+=20});
    let tx0=CXc+22,ty1=yy+18;L.filter(g=>g.h).concat(L.filter(g=>!g.h)).slice(0,5).forEach(g=>{const w=mw(g.n,12)+20;if(tx0+w>CXc+CW-18){tx0=CXc+22;ty1+=30}o+=`<path d="${capsule(tx0,ty1-15,w,24)}" fill="${W(.09*u)}"/>`+tx(tx0+w/2,ty1+1,g.n,12,{c:'#fff',op:.8*u});tx0+=w+6});
    o+=tx(CXc+22,ty1+42,'Tap to open',12,{c:'#fff',op:.45*u,a:'start'})}
   else{s.cardKey='I';
   let g=s.hi&&s.hi.op>.5?s.hi.g:null;if(!g&&A&&A.t==='what')g=A.g;if(!g&&s.live&&s.liveOrd&&s.liveOrd[0])g=I.find(x=>x.n===s.liveOrd[0]);if(!g&&s.ans&&s.ans[0])g=I.find(x=>x.n===s.ans[0]);
   /* the card only speaks when there is something to say: a hovered ingredient or an answer. otherwise it isn't there */
   const real=!!g;if(!g)g=s.cardG||I[0];
   if(g!==s.cardG){s.cardPrev=s.cardG;s.cardG=g;s.cardT=s.t}const u=cl((s.t-(s.cardT||0))/.35,0,1),ck=go(s,'cardk',s.prod||!real?0:1,.12);
   const CXc=880,CW=284,CYc=FY+s.H+60,id=U+'cd';o+=`<g opacity="${ck}"><path d="${rr(CXc,CYc,CW,456,26)}" fill="${W(.05)}"/><clipPath id="${id}"><path d="${rr(CXc+14,CYc+14,CW-28,168,18)}"/></clipPath>`;
   const im=picOf(g);if(im)o+=`<image href="../img/${im}" x="${CXc+14}" y="${CYc+14-6*(1-u)}" width="${CW-28}" height="${168+12}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})" opacity="${u}"/>`;
   const f=FAM.find(f=>f.k===g.f),ty=CYc+214;o+=tx(CXc+22,ty,f.n,12,{c:'#fff',op:.5*u,a:'start'})+tx(CXc+22,ty+36,g.n,mw(g.n,30)>CW-44?24:30,{c:'#fff',op:u,a:'start'});
   const line=(g.d[0].toUpperCase()+g.d.slice(1))+'.';o+=tx(CXc+22,ty+62,line,14,{c:'#fff',op:.7*u,a:'start'});
   let tx0=CXc+22,tyy=ty+90;g.c.slice(0,4).forEach(c=>{const w=mw(c,12)+20;if(tx0+w>CXc+CW-18){tx0=CXc+22;tyy+=30}o+=`<path d="${capsule(tx0,tyy-15,w,24)}" fill="${W(.09*u)}"/>`+tx(tx0+w/2,tyy+1,c,12,{c:'#fff',op:.8*u});tx0+=w+6});
   const lines=P.filter(p=>SCENTS[p.k].some(sc=>formula(p.k,sc).some(x=>x.g===g)));o+=tx(CXc+22,tyy+42,lines.length?'Found in':'Not in a bottle yet',12,{c:'#fff',op:.5*u,a:'start'});
   tx0=CXc+22;let ty2=tyy+68;lines.forEach(p=>{const w=mw(p.n,12)+22;if(tx0+w>CXc+CW-18){tx0=CXc+22;ty2+=30}o+=`<path d="${capsule(tx0,ty2-15,w,24)}" fill="#efe8dc" fill-opacity="${u}"/>`+tx(tx0+w/2,ty2+1,p.n,12,{c:INK,op:u});tx0+=w+6});
   o+='</g>'}}
  /* A: family tabs, and the family's text beside its foam */
  s._sg.push(['misc2',o.length]);if(M==='tabs'){s.tabR=[];s.rowR=[];s.nextR=null}
  /* browse chrome: titles + where-am-I dots */
  s.bgR=[];
  s._sg.push(['pager',o.length]);if(M==='tabs'&&(!s.CLEAN||s.FH)){const k=go(s,'tq2',(s.live||(A&&A.t!=='unknown'))?0:1,.08);if(k>.02)o+=famHead(s,s.tabx,k,LAYO.X,LAYO.Y,null,null,LAYO)}
  s._sg.push(['misc3',o.length]);if(M==='index'){const q=!!(s.live||A),pi=s.famPin?FAM.findIndex(f=>f.k===s.famPin):-1;if(pi>=0){if(s.fpx==null||s.fpx<0)s.fpx=pi;s.fpx=calm(s,'fpx',pi,.08,.62)}else s.fpx=-1;
   const k=go(s,'fhk',q?.35:1,.08);o+=famHead(s,s.fpx,k,58,FY+s.H+150,pi<0?'The garden':null,`${I.length} ingredients · ${FAM.length} families`)}
  if(M==='swipe'&&s.vert){s.rowR=[];const vk=go(s,'vk',s.browse?1:0,.14),bg=vk*vk;if(bg>.02){FAM.forEach((f,j)=>{const w=Math.max(0,1-Math.abs(j-s.pgx));if(w<.02)return;const e=w*w*w*bg,dy=(j-s.pgx)*150,L=I.filter(g=>g.f===f.k),cur=j===Math.round(s.pgx);let y=BT+70+dy;
     o+=tx(TX0,y,`${String(j+1).padStart(2,'0')} · ${L.length} ingredients`,12,{c:'#fff',op:.55*e,a:'start'});y+=48;o+=tx(TX0,y,f.n,44,{c:'#fff',op:e,a:'start'});y+=36;
     wrapT(FINTRO[f.k],380,15).forEach(l=>{o+=tx(TX0,y,l,15,{c:'#fff',op:.72*e,a:'start'});y+=22});
     });
   /* where-am-I, down the right edge: drops that open into the family name on hover; the current one is a cream drop that stretches between them as you scroll */
   {const X=VW-44,hs=FAM.map((f,j)=>lerp(8,24,cs(s,'dh'+j,s.hd===j?1:0))),ys=FAM.map((f,j)=>BT+120+j*30);
    FAM.forEach((f,j)=>{const e=s['dh'+j],wd=lerp(8,mw(f.n,11)+24,e);s.dots.push([X-Math.max(wd,24)+4,ys[j]-14,Math.max(wd,24)+8,28]);o+=`<path d="${capsule(X+8-wd,ys[j]-hs[j]/2,wd,hs[j])}" fill="${W(.24*bg+.1*e)}"/>`;if(e>.3)o+=tx(X+8-wd/2,ys[j]+4,f.n,11,{c:'#fff',op:(e-.3)/.7*bg})});
    const p0=cl(Math.floor(s.pgx),0,FAM.length-1),p1=cl(p0+1,0,FAM.length-1),fr=cl(s.pgx-p0,0,1),T=lerp(ys[p0],ys[p1],fr*fr)-4,Bm=lerp(ys[p0],ys[p1],1-(1-fr)*(1-fr))+4;
    if(!(s['dh'+Math.round(s.pgx)]>.3))o+=`<path d="${rr(X,T,8,Bm-T,4)}" fill="#efe8dc" fill-opacity="${bg}"/>`}}}
  else if(M==='swipe'&&bg>.02){FAM.forEach((f,j)=>{const w=Math.max(0,1-Math.abs(j-s.pgx));if(w<.02)return;const dx=s.vert?0:(j-s.pgx)*-60,dy=s.vert?(j-s.pgx)*70:0,ww=s.vert?w*w:w,n=I.filter(g=>g.f===f.k).length;
    o+=tx(70+dx,BT+92+dy,f.n,34,{c:'#fff',op:ww*bg,a:'start'})+tx(70+dx,BT+122+dy,`${n} ingredients`,14,{c:'#fff',op:.5*ww*bg,a:'start'})});
   /* where-am-I: small drops; the hovered one opens into a capsule with the family's name; the current-page mark is one cream drop that stretches across as you swipe */
   {const ws=FAM.map((f,j)=>{const e=cs(s,'dh'+j,s.hd===j?1:0);s['dhE'+j]=e;return lerp(8,mw(f.n,11)+22,e)}),hs=FAM.map((f,j)=>lerp(8,24,s['dhE'+j])),xs=[];let dx0=70;const cy=BT+154;
    FAM.forEach((f,j)=>{xs.push(dx0);s.dots.push([dx0-4,cy-14,ws[j]+8,28]);o+=`<path d="${capsule(dx0,cy-hs[j]/2,ws[j],hs[j])}" fill="${W(.22*bg+.1*s['dhE'+j])}"/>`;dx0+=ws[j]+8});
    const p0=cl(Math.floor(s.pgx),0,FAM.length-1),p1=cl(p0+1,0,FAM.length-1),fr=cl(s.pgx-p0,0,1),ein=fr*fr,eout=1-(1-fr)*(1-fr),cxs=j=>xs[j]+ws[j]/2;
    const L0=lerp(cxs(p0),cxs(p1),ein)-4,R0=lerp(cxs(p0),cxs(p1),eout)+4,cur=Math.round(s.pgx),hc=hs[cur];
    const ec=s['dhE'+cur]*(Math.abs(s.pgx-cur)<.15?1:0),La=lerp(L0,xs[cur],ec),Ra=lerp(R0,xs[cur]+ws[cur],ec),ha=lerp(8,hs[cur],ec);o+=`<path d="${capsule(La,cy-ha/2,Ra-La,ha)}" fill="#efe8dc" fill-opacity="${bg}"/>`;
    FAM.forEach((f,j)=>{const e=s['dhE'+j];if(e>.3)o+=tx(xs[j]+ws[j]/2,cy+4,f.n,11,{c:j===cur&&ec>.5?INK:'#fff',op:(e-.3)/.7*bg})})}}
  if(M==='strata'&&bg>.02){ST.forEach((k,j)=>{const f=FAM.find(f=>f.k===k),y=s.bandTop[j]-s.syx+40,vis=cl(Math.min((y-BT)/40,(VH-110-y)/40),0,1);
    if(vis>0)o+=tx(60,y,f.n,16,{c:'#fff',op:.8*vis*bg,a:'start'})+tx(60,y+20,`${I.filter(g=>g.f===k).length} · ${['near the surface','a little deeper','below the oils','deeper still','holding it together','the bottom'][j]}`,12,{c:'#fff',op:.42*vis*bg,a:'start'});
    const e=cs(s,'dh'+j,s.hd===j?1:0),wd=lerp(8,mw(f.n,11)+24,e),hh=lerp(8,24,e),yy=BT+44+j*34;s.dots.push([VW-36-Math.max(wd,24),yy-14,Math.max(wd,24)+8,28]);
    o+=`<path d="${capsule(VW-40-wd,yy-hh/2,wd,hh)}" fill="${W(.22*bg+.1*e)}"/>`;if(e>.3)o+=tx(VW-40-wd/2,yy+4,f.n,11,{c:'#fff',op:(e-.3)/.7*bg});
    if(j===ST.length-1){/* depth mark: one cream drop that stretches between markers as you scroll */const pos=cl((s.syx+(VH-100-BT)/2-BH/2)/BH,0,ST.length-1),q0=Math.floor(pos),fr=pos-q0,y0=BT+44+q0*34,T=y0+fr*fr*34-4,B=y0+(1-(1-fr)*(1-fr))*34+4;o+=`<path d="${rr(VW-48,T,8,B-T,4)}" fill="#efe8dc" fill-opacity="${bg}"/>`}})}
  /* never in Soapwort */
  s._sg.push(['bans',o.length]);const banOn=A&&A.t==='ban',bh=((M==='swipe'||M==='strata')?1-bg:(M==='one'||M==='index'||M==='tabs'||M==='scroll')?((A&&(A.t==='ban'||A.t==='label'))?1:0):1)*(1-go(s,'lvk',(s.live&&!A)||s.prod?1:0,.08));o+=`<g opacity="${bh}">`;
  /* never in Soapwort: dark glass; the ones found on your label keep their place, named and struck through — on your label, taken out of ours */
  {const BV_=s.Bn.filter(b=>b.r>.5);foam(BV_,2.4);BV_.forEach((b,i)=>{if(!b._d)return;const id=U+'bn'+i,src=('../img/ban_'+b.n.toLowerCase().replace(/ /g,'_')+'.jpg'),z=b.r*2.4;
   o+=`<clipPath id="${id}"><path d="${b._d}"/></clipPath><g clip-path="url(#${id})"><image href="${src}" x="${b.x-z/2}" y="${b.y-z/2}" width="${z}" height="${z}" preserveAspectRatio="xMidYMid slice" style="filter:grayscale(${b.on>.5?.2:.85})"/><path d="${b._d}" fill="#0b0a09" fill-opacity="${b.on>.5?.55:.72}"/>${b.on>.05?`<path d="M${b.x+b.r*.6},${b.y-b.r*.6}L${b.x+b.r*.6-b.r*1.2*cl(b.on,0,1)},${b.y-b.r*.6+b.r*1.2*cl(b.on,0,1)}" stroke="#efe8dc" stroke-width="1.2" stroke-linecap="round" stroke-opacity=".75"/>`:''}</g>`})}
  s.Bn.forEach(b=>{if(b.r<20)return;const words=b.n.split(' '),fs=cl(b.r*.24,10,13),lines=words.length>1&&mw(b.n,fs)>b.r*1.6?words:[b.n],op=b.on>.5?.95:.5;
   lines.forEach((l,j)=>{const y=b.y+4+(j-(lines.length-1)/2)*(fs+3),w=mw(l,fs);o+=tx(b.x,y,l,fs,{c:'#fff',op});})});
  {const BnV=s.Bn.filter(b=>b.r>2),L_=M==='tabs'&&A&&A.t==='label';if(BnV.length){const top=Math.min(...BnV.map(b=>b.y-b.r)),cx=BnV.reduce((t,b)=>t+b.x,0)/BnV.length;o+=tx(cx,top-14,L_?'Never in ours':'Never in Soapwort',12,{c:'#fff',op:.6})}
   if(L_){const G=s.B.filter(b=>b.grp==='ans'&&b.r>2);if(G.length){const top=Math.min(...G.map(b=>b.y-b.r)),cx=G.reduce((t,b)=>t+b.x,0)/G.length;o+=tx(cx,top-14,`On your label · in ours too`,12,{c:'#fff',op:.6})}
    const rd=(A.all||[]).length;if(rd)o+=tx(CX,FY+s.H+40,`Read ${rd} ingredients from ${(()=>{const la=[...s.att].reverse().find(a=>!a.dead);return la&&la.type==='link'?(la.title||la.name):'your label'})()}`,12,{c:'#fff',op:.4*a})}}o+='</g>';
  s._sg.push(['what',o.length]);
  if(A&&A.t==='what'&&M!=='index'&&M!=='scroll'){const g=A.g,X=CX-40,Y=CYA-40,f=FAM.find(f=>f.k===g.f);
   o+=tx(X,Y,g.n,30,{c:'#fff',op:a,a:'start',w:300})+tx(X,Y+26,`${f.n} · ${g.h?'does the main work':'supports the formula'}`,13,{c:'#fff',op:.5*a,a:'start'});
   o+=tx(X,Y+60,g.d[0].toUpperCase()+g.d.slice(1)+(g.c.length?` — for ${g.c.map(c=>CWORD[c]).join(', ')}.`:'.'),16,{c:'#fff',op:.85*a,a:'start'})}
  /* products */
  s._sg.push(['prod',o.length]);const PV=s.vars;s.vars=[];const PY=M==='tabs'?VH-140:VH-70;let x=CX-(P.length*168-12)/2;
  /* product row variants (data-prow): none = always shown; 1 only the bottles that answer rise from below; 2 bottles join the answer text; 3 bottles bud off the answer itself */
  const EZa=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,PRV=s.el.dataset.prow||'',ansOn=!!(A&&A.t!=='unknown'),prk=go(s,'prk',ansOn?1:0,.07),litP0=s.PR.filter(p=>(p.lit_||0)>.5&&!((p.cut_||0)>.5)),mxC=Math.max(0,...litP0.map(p=>p.cnt||0)),litP=A&&(A.t==='concern'||A.t==='list')&&mxC>0?litP0.filter(p=>p.cnt===mxC):litP0;
  if(PRV==='1'){const G=s.B.filter(b=>b.grp==='ans'&&b.r>2),ax_=G.length?G.reduce((t,b)=>t+b.x*b.r,0)/G.reduce((t,b)=>t+b.r,0):CX;x=cl(ax_,90+Math.max(1,litP.length)*84,VW-90-Math.max(1,litP.length)*84)-(Math.max(1,litP.length)*168-12)/2}
  if(s.pm==='3'){const BT=s.BT,opn=s.pl,vs=[];
   if(opn>=0){const b=BT[opn],k=P[opn].k,L=SCENTS[k];L.forEach((sc,i)=>{const key='v3'+opn+'_'+i;if(s[key]==null)s[key]=0;const g=Math.max(0,calm(s,key,(s.t-(s.plT3||0))>i*.08?1:0,.06,.6));const a=-Math.PI/2+(i-(L.length-1)/2)*.78,hv=s.hvv===i,rv=(30+7*cs(s,key+'h',hv?1:0))*g,d=b.r*(1-g*.08)+rv*.9;
     vs.push({x:b.x+Math.cos(a)*d,y:b.y+Math.sin(a)*d,r:Math.max(rv,.5),sc,k,c:true})})}
   o+=foam([...BT.map(b=>({x:b.x,y:b.y,r:b.r,fill:'#e7e0d4',op:s.dr>.5?.25:.94})),...vs.map(v=>({x:v.x,y:v.y,r:v.r,fill:'#fff',op:s.hvv===vs.indexOf(v)?.26:.15}))],2.4);
   BT.forEach((b,i)=>{o+=tx(b.x,b.y+(b.r>34?-1:3),P[i].n.split(' ')[0],cl(b.r*.33,10,13),{c:INK,op:s.dr>.5?.3:1});if(b.r>34)o+=tx(b.x,b.y+13,P[i].d,9.5,{c:INK,op:.55})});
   vs.forEach(v=>{if(v.r>14)o+=tx(v.x,v.y+4,v.sc,cl(v.r*.38,9,12),{c:'#fff',op:.9})});s.vars=vs}
  else{const pws=sq(s,'pw',P.map(()=>156),s.hp,30);
  s.PR.forEach((p,i)=>{if(PRV==='2'||PRV==='3'||+PRV>=4||(PRV==='1'&&(!ansOn||!litP.includes(p)))){p.rect=null;return}const w=pws[i],ph=go(p,'ph',s.hp===i?1:0,.1),h=50+6*ph-(s.hp===i&&s.down?3:0),PY0=PY+(PRV==='1'?(1-prk)*44:0);{const PY=PY0+25-h/2;p.rect=[x,PY0,w,50];const hv=s.hp===i,lit=(p.lit_||0)*(A?1:0),dim=p.dim_||0;
   o+=`<path d="${capsule(x,PY,w,h)}" fill="${s.REF?`rgba(255,255,255,${.12+.06*lit+.06*ph})`:W(.07+.2*lit+.06*ph)}" fill-opacity="${1-.55*dim}"/>`;
   const ink='#fff';o+=tx(x+w/2,PY0+22,p.n,14,{c:ink,op:1-.55*dim})+tx(x+w/2,PY0+38,A&&A.t==='avoid'&&A.what==='scent'?'Unscented':A&&A.t==='what'&&!s.prod&&lit>.5?(()=>{const L=SCENTS[p.k],n=L.filter(sc=>formula(p.k,sc).some(f=>f.g===A.g)).length;return n===L.length?`in every scent`:`${L.filter(sc=>formula(p.k,sc).some(f=>f.g===A.g)).join(' · ')} only`})():p.d,10.5,{c:ink,op:.55*(1-.55*dim)});
   if(s.Q==='dots'){const L=SCENTS[p.k],g0=A&&A.t==='what'&&!s.prod?A.g:null,dx=11,x0d=x+w-16-(L.length-1)*dx;L.forEach((sc,j)=>{const has=g0&&formula(p.k,sc).some(f=>f.g===g0),cxd=x0d+j*dx,cyd=PY0+25;
     o+=has?`<circle cx="${cxd}" cy="${cyd}" r="3.6" fill="${lit>.5?INK:'#fff'}"/>`:`<circle cx="${cxd}" cy="${cyd}" r="3.2" fill="none" stroke="${lit>.5?INK:'#fff'}" stroke-opacity="${g0?.5:.35}" stroke-width="1"/>`})}
   if((p.cut_||0)>.05)o+=`<rect x="${x+16}" y="${PY+h/2}" width="${(w-32)*p.cut_}" height="1.3" fill="#fff" fill-opacity=".7"/>`;
   }x+=w+12});
  /* P1: a line's bottles bud up out of it, one per scent. Hover a line to see them; ask about an ingredient and every line that has it opens,
     with the bottles that carry it lit — so you can follow an ingredient all the way to a bottle */
  let budL=[];const g0=A&&A.t==='what'&&!s.prod?A.g:null;
  if(!s.prod){const open=new Map();
   if(g0&&s.Q==='list')s.PR.forEach((p,li)=>{if(SCENTS[p.k].some(sc=>formula(p.k,sc).some(f=>f.g===g0)))open.set(li,'a'+s.at.toFixed(3))});
   budL=g0&&s.Q==='buds'&&(PRV===''||PRV==='1')?s.PR.map((p,li)=>SCENTS[p.k].some(sc=>formula(p.k,sc).some(f=>f.g===g0))?li:-1).filter(v=>v>=0):[];
   if(PRV===''&&s.pl>=0&&!open.has(s.pl)&&!budL.includes(s.pl))open.set(s.pl,'h'+(s.plT0||0).toFixed(3));
   open.forEach((tag,li)=>{if(!s.PR[li].rect)return;const p=s.PR[li],r=p.rect,L=SCENTS[p.k],hvl=s.hvv>=0&&PV[s.hvv]&&PV[s.hvv].li===li?PV[s.hvv].i:-1,hs=sq(s,'vh'+li,L.map(()=>36),hvl,10);let y=r[1]-8;
    const t0=tag[0]==='a'?s.at:(s.plT0||0);let topY=null,nHit=0;
    L.forEach((sc,i)=>{const key='v1'+li+'_'+i+tag;if(s[key]==null)s[key]=0;const k=Math.max(0,calm(s,key,(s.t-t0)>i*.06+(tag[0]==='a'?.25:0)?1:0,.06,.6));
     const has=!g0||formula(p.k,sc).some(f=>f.g===g0);if(has)nHit++;
     const h=hs[i]*k;y-=h+6*k;const w=r[2]+(hvl===i?10:0)*k,xx=r[0]+r[2]/2-w/2,rect=[xx,y,w,h];s.vars.push({rect,sc,k:p.k,li,i});if(has&&k>.5)topY=y;
     if(k>.02){const lit2=g0&&has;o+=`<path d="${capsule(xx,y,w,Math.max(h,1))}" fill="${lit2?(hvl===i?'#fffaf0':'#efe8dc'):hvl===i?'rgba(255,255,255,.26)':'rgba(255,255,255,.14)'}" fill-opacity="${g0&&!has?.55:1}"/>`;
      if(k>.5){const ink=lit2?INK:'#fff',op=(g0&&!has?.45:1)*k;o+=tx(xx+18,y+h/2+5,sc,13,{c:ink,op,a:'start'})+tx(xx+w-16,y+h/2+4,SIZE[p.k][1],11,{c:ink,op:.55*op,a:'end'})}}});
    if(false&&g0&&topY!=null){const cx2=r[0]+r[2]/2;o+=`<path d="M${s.mode==='index'?OXI:CX-170},${CY+92}C${s.mode==='index'?OXI:CX-170},${CY+170} ${cx2},${topY-70} ${cx2},${topY-4}" fill="none" stroke="${W(.28*a)}" stroke-width="1.2"/>`;
     }})}
   /* buds: each line grows a small cluster of its bottles; the ones that carry the ingredient are lit */
   budL=budL.filter(li=>s.PR[li].rect);if(budL.length){budL.forEach(li=>{const p=s.PR[li],r=p.rect,L=SCENTS[p.k],cx2=r[0]+r[2]/2,n=L.length,vs=[];
     /* in every scent of this bottle: no buds, one stem straight to the bottle */
     if(L.every(sc=>formula(p.k,sc).some(f=>f.g===g0))){const sx=s.mode==='index'?OXI:CX-170,sy=CYA+92,st=cl((s.t-s.at-.3)/.5,0,1),top=r[1];o+=`<path d="M${sx},${sy}C${sx},${sy+90} ${cx2},${top-80} ${cx2},${top-4}" fill="none" stroke="#fff" stroke-opacity="${.3*a*st}" stroke-width="1" stroke-dasharray="${600*st} 600"/>`;return}
     const hvi=s.hvv>=0&&PV[s.hvv]&&PV[s.hvv].li===li?PV[s.hvv].i:-1,ks=[],ws=[];
     L.forEach((sc,i)=>{const key='bd'+li+'_'+i+s.at.toFixed(3);if(s[key]==null)s[key]=0;const k=Math.max(0,calm(s,key,(s.t-s.at)>.25+i*.08?1:0,.06,.6));ks.push(k);
      const e=cs(s,'bde'+li+'_'+i,hvi===i?1:0);ws.push(lerp(30,mw(sc,12)+28,e)*k);s['bdE'+li+'_'+i]=e});
     const tot=ws.reduce((t,w)=>t+w,0)+4*(n-1);let bx=cx2-tot/2;const cy=r[1]-19;
     L.forEach((sc,i)=>{const w=ws[i],h=34*ks[i],e=s['bdE'+li+'_'+i],has=formula(p.k,sc).some(f=>f.g===g0),hv=hvi===i;
      vs.push({rect:[bx,cy-h/2,Math.max(w,1),Math.max(h,1)],x:bx+w/2,y:cy,r:h/2,sc,k:p.k,li,i,has,hv});
      /* the bottles sit right on top of their line like small cells of the same foam; full names, no stems */
      /* round buds with the scent's initial; the hovered one opens into its full name and the others make room */
      const hh=30*ks[i];if(ks[i]>.02){o+=`<path d="${capsule(bx,cy-hh/2,Math.max(w,1),Math.max(hh,1))}" fill="${s.REF?(has?(s.REF==='2'?'#1f1d1b':'#efe8dc'):W(hv?.26:.13)):has?W(hv?.34:.24):(hv?'rgba(255,255,255,.26)':'rgba(255,255,255,.13)')}"/>`;
       if(ks[i]>.5){const op=has?1:.55,bc=s.REF&&has&&s.REF!=='2'?INK:'#fff';o+=tx(bx+w/2,cy+4,sc[0],12,{c:bc,op:op*(1-e)});if(e>.05)o+=tx(bx+w/2,cy+4,sc,12,{c:bc,op:op*e})}}
      bx+=w+4});
     /* thin stems from the asked ingredient down to every bottle that carries it — fade in after the buds settle */
     vs.filter(v=>v.has&&v.r>4).forEach(v=>{const top=v.y-v.r,sx=s.mode==='index'?OXI:CX-170,sy=CYA+92,st=cl((s.t-s.at-.45)/.5,0,1);o+=`<path d="M${sx},${sy}C${sx},${sy+90} ${v.x},${top-80} ${v.x},${top-4}" fill="none" stroke="#fff" stroke-opacity="${.3*a*st}" stroke-width="1" stroke-dasharray="${600*st} 600"/>`});
     s.vars.push(...vs)})}
   /* 2: the bottles join the answer's own text — a quiet "Found in" line of small glass pills */
   if(PRV==='2'&&ansOn&&litP.length&&!(A.t==='avoid'&&A.what==='scent')){const isW=A.t==='what',X0=isW?CX-40:CX,Y0=isW?CY+56:FY+s.H+76,lab=isW?'Found in':A.t==='avoid'?'Free of it':'Most of them in';
    const ws=litP.map(p=>mw(p.n,13)+30),tot=ws.reduce((a,b)=>a+b,0)+6*(ws.length-1)+mw(lab,12)+14;let xx=isW?X0:X0-tot/2;
    o+=tx(xx,Y0+5,lab,12,{c:'#fff',op:.45*prk,a:'start'});xx+=mw(lab,12)+14;
    litP.forEach((p,i)=>{const w=ws[i],e=cl((prk-.1*i)/.6,0,1),hv=s.px>xx&&s.px<xx+w&&Math.abs(s.py-Y0)<16,hh=cs(s,'p2h'+i,hv?1:0);o+=`<path d="${capsule(xx,Y0-14-2*hh,w,28+4*hh)}" fill="${W((.1+.08*hh)*e)}"/>`+tx(xx+w/2,Y0+5,p.n,13,{c:'#fff',op:e});
     if(hh>.05){const sc=SCENTS[p.k].filter(sc=>!isW||formula(p.k,sc).some(f=>f.g===A.g)).join(' · ');o+=tx(xx+w/2,Y0+30,sc,11,{c:'#fff',op:.55*hh})}xx+=w+6})}
   /* 3: the bottles bud straight off the answer — small cells sharing a wall with it; hover one to read its scents */
   if(PRV==='3'&&ansOn&&litP.length&&!(A.t==='avoid'&&A.what==='scent')){const G=s.B.filter(b=>b.grp==='ans'&&b.r>2);if(G.length){
     const cx=G.reduce((t,b)=>t+b.x*b.r,0)/G.reduce((t,b)=>t+b.r,0),cy=G.reduce((t,b)=>t+b.y*b.r,0)/G.reduce((t,b)=>t+b.r,0),Rg=Math.max(...G.map(b=>Math.hypot(b.x-cx,b.y-cy)+b.r));
     const n=litP.length,base=Math.PI*.5,spread=.5,sat=litP.map((p,i)=>{const a=base+(i-(n-1)/2)*spread,e=cl((prk-.08*i)/.7,0,1),hv=s['p3h'+p.k]||0,r=(30+hv*8)*e,d=Rg+r*.72;return{p,x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d,r,e}});
     sat.forEach(c=>{const hv=Math.hypot(s.px-c.x,s.py-c.y)<c.r;s['p3h'+c.p.k]=lerp(s['p3h'+c.p.k]||0,hv?1:0,.15)});
     const big=G.reduce((m,b)=>b.r>m.r?b:m,G[0]),F=[{x:big.x,y:big.y,r:big.r,fill:'#000',op:0},...sat.filter(c=>c.r>1).map(c=>({x:c.x,y:c.y,r:c.r,fill:'#fff',op:.15}))];
     o+=foam(G.length===1?F:F.slice(1),2.4);
     sat.forEach(c=>{if(c.r<12)return;const h=s['p3h'+c.p.k]||0;o+=tx(c.x,c.y+(h>.3?-6:4),c.p.n,cl(c.r*.36,10,13),{c:'#fff',op:c.e});
      if(h>.3){const L=SCENTS[c.p.k].filter(sc=>A.t!=='what'||formula(c.p.k,sc).some(f=>f.g===A.g));L.forEach((sc,j)=>{o+=tx(c.x,c.y+12+j*11,sc,9.5,{c:'#fff',op:.6*(h-.3)/.7})})}})}}
   /* 4–6: the bottles as bubbles of their own photograph, with the scents written underneath; three ways to tie them to the answer */
   if(+PRV>=4&&+PRV<=6&&ansOn&&litP.length&&!(A.t==='avoid'&&A.what==='scent')){const G=s.B.filter(b=>b.grp==='ans'&&b.r>2);if(G.length){
    const cx=G.reduce((t,b)=>t+b.x*b.r,0)/G.reduce((t,b)=>t+b.r,0),cy=G.reduce((t,b)=>t+b.y*b.r,0)/G.reduce((t,b)=>t+b.r,0),Rg=Math.max(...G.map(b=>Math.hypot(b.x-cx,b.y-cy)+b.r)),n=litP.length,isW=A.t==='what';
    const pos=litP.map((p,i)=>{if(PRV==='5'){const a=(isW?.15:.35)*Math.PI+(i-(n-1)/2)*.62;return{x:cx+Math.cos(a)*(Rg+150),y:cy+Math.sin(a)*(Rg+120)}}return{x:CX+(i-(n-1)/2)*190,y:VH-150}});
    litP.forEach((p,i)=>{const P_=pos[i],e=EZa(cl((prk-.12*i)/.6,0,1)),hv=Math.hypot(s.px-P_.x,s.py-P_.y)<46,hk=cs(s,'b4h'+p.k,hv?1:0),R_=(40+6*hk)*e,id=U+'pb'+p.k;if(R_<1)return;
     const scs=SCENTS[p.k].filter(sc=>!isW||formula(p.k,sc).some(f=>f.g===A.g)),y0=P_.y;
     /* tie */
     if(PRV==='4'){const sx=cx,sy=cy+Rg*.98,gid=U+'sg'+p.k,ex=P_.x,ey=y0-R_-6;o+=`<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs><path d="M${sx},${sy}C${sx},${(sy+ey)/2} ${ex},${(sy+ey)/2} ${ex},${ey}" fill="none" stroke="url(#${gid})" stroke-width="1.3" stroke-dasharray="${900*e} 900"/>`}
     if(PRV==='5'){const dx=P_.x-cx,dy=P_.y-cy,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,a0=Rg+6,a1=d-R_-6,k=7;for(let j=0;j<k;j++){const t=(j+.5)/k,rr=lerp(7,3,t)*cl(e*k-j,0,1),w=Math.sin(s.t*1.4+j*.9+i)*3;if(rr>.3)o+=`<circle cx="${cx+ux*lerp(a0,a1,t)-uy*w}" cy="${cy+uy*lerp(a0,a1,t)+ux*w}" r="${rr}" fill="#fff" fill-opacity="${.22-.12*t}"/>`}}
     if(PRV==='6'){const gid=U+'bm'+p.k,sx=cx,sy=cy+Rg*.6,hw=Rg*.55;o+=`<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${sx}" y1="${sy}" x2="${P_.x}" y2="${y0}"><stop offset="0" stop-color="#efe8dc" stop-opacity="${.13*e}"/><stop offset="1" stop-color="#efe8dc" stop-opacity="0"/></linearGradient></defs><path d="M${sx-hw},${sy}L${sx+hw},${sy}L${P_.x+R_},${y0}L${P_.x-R_},${y0}Z" fill="url(#${gid})"/>`}
     /* the bottle bubble */
     o+=`<clipPath id="${id}"><circle cx="${P_.x}" cy="${y0}" r="${R_}"/></clipPath><g clip-path="url(#${id})"><image href="${LINEIMG[p.k]}" x="${P_.x-R_*1.3}" y="${y0-R_*1.3}" width="${R_*2.6}" height="${R_*2.6}" preserveAspectRatio="xMidYMid slice"/><circle cx="${P_.x}" cy="${y0}" r="${R_}" fill="#141312" fill-opacity="${.25-.15*hk}"/></g>`;
     const ty=y0+R_+22;o+=tx(P_.x,ty,p.n,14,{c:'#fff',op:e})+tx(P_.x,ty+18,scs.join(' · '),11,{c:'#fff',op:.5*e})})}}
   /* 7–9: fine lines kept — one per bottle that carries it — but the bottles become small photo bubbles with their scents spelled out, placed left, right, or under the words */
   if(+PRV>=7&&ansOn&&litP.length&&!(A.t==='avoid'&&A.what==='scent')){const G=s.B.filter(b=>b.grp==='ans'&&b.r>2);if(G.length){
    const cx=G.reduce((t,b)=>t+b.x*b.r,0)/G.reduce((t,b)=>t+b.r,0),cy=G.reduce((t,b)=>t+b.y*b.r,0)/G.reduce((t,b)=>t+b.r,0),Rg=Math.max(...G.map(b=>Math.hypot(b.x-cx,b.y-cy)+b.r)),n=litP.length,isW=A.t==='what';
    litP.forEach((p,i)=>{const e=EZa(cl((prk-.12*i)/.6,0,1));if(e<.02)return;const L=SCENTS[p.k],has=L.map(sc=>!isW||formula(p.k,sc).some(f=>f.g===A.g)),R_=26*e;
     /* block origin: the bubble's centre */
     let bx,by,sx0,sy0;if(PRV==='7'){bx=cx-Rg-72;by=cy+(i-(n-1)/2)*104;sx0=cx-Rg;sy0=cy}else if(PRV==='8'){bx=940;by=cy+70+(i-(n-1)/2)*104;sx0=cx+Rg*.7;sy0=cy+Rg*.7}else{bx=isW?CX-40+26:CX+Rg+60;by=(isW?CY+100:cy-((n-1)/2)*92)+i*92;sx0=cx+Rg*.72;sy0=cy+Rg*.69}
     const id=U+'pf'+p.k,hv=Math.hypot(s.px-bx,s.py-by)<R_+4,hk=cs(s,'pfh'+p.k,hv?1:0);
     o+=`<clipPath id="${id}"><circle cx="${bx}" cy="${by}" r="${R_+3*hk}"/></clipPath><g clip-path="url(#${id})"><image href="${LINEIMG[p.k]}" x="${bx-R_*1.4}" y="${by-R_*1.4}" width="${R_*2.8}" height="${R_*2.8}" preserveAspectRatio="xMidYMid slice" opacity="${e}"/></g>`;
     /* on the left the words sit left of the bubble, so the line never crosses them */
     const LFT=PRV==='7',dsc=P.find(q=>q.k===p.k).d,capW=L.map((sc,j)=>mw(sc,11)+(has[j]?24:18)),capT=capW.reduce((a,b)=>a+b,0)+5*(L.length-1),tx0=LFT?bx-R_-14-Math.max(mw(p.n,14)+8+mw(dsc,11),capT):bx+R_+14;
     o+=tx(tx0,by-6,p.n,14,{c:'#fff',op:e,a:'start'})+tx(tx0+mw(p.n,14)+8,by-6,dsc,11,{c:'#fff',op:.4*e,a:'start'});
     let cxx=tx0;const caps=[];L.forEach((sc,j)=>{const w=mw(sc,11)+(has[j]?24:18),y=by+16;caps.push({x:cxx,y,w,on:has[j]});o+=`<path d="${capsule(cxx,y-10,w,20)}" fill="${W((has[j]?.14:.04)*e)}"/>`;if(has[j])o+=`<circle cx="${cxx+9}" cy="${y}" r="2.2" fill="#efe8dc" fill-opacity="${e}"/>`;o+=tx(cxx+(has[j]?14:9),y+4,sc,11,{c:'#fff',op:(has[j]?.9:.32)*e,a:'start'});cxx+=w+5});
     /* one fine line from the answer to this bottle's bubble, drawn on */
     const ex=PRV==='7'?bx+R_+2:bx-R_-2,ey=by,mx=(sx0+ex)/2,gid=U+'fl'+p.k,dr=EZa(cl((prk-.15-.12*i)/.7,0,1));
     o+=`<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${sx0}" y1="${sy0}" x2="${ex}" y2="${ey}"><stop offset="0" stop-color="#efe8dc" stop-opacity=".1"/><stop offset=".5" stop-color="#efe8dc" stop-opacity=".45"/><stop offset="1" stop-color="#efe8dc" stop-opacity=".7"/></linearGradient></defs><path d="M${sx0},${sy0}C${mx},${sy0} ${mx},${ey} ${ex},${ey}" fill="none" stroke="url(#${gid})" stroke-width="1" stroke-dasharray="${1200*dr} 1200"/>`;
     if(dr>.95)o+=`<circle cx="${ex}" cy="${ey}" r="2.4" fill="#efe8dc"/>`})}}
   if(false)s.PR.forEach((p,li)=>{if(!SCENTS[p.k].some(sc=>formula(p.k,sc).some(f=>f.g===g0)))return;const r=p.rect,cx2=r[0]+r[2]/2;
     o+=`<path d="M${s.mode==='index'?OXI:CX-170},${CY+92}C${s.mode==='index'?OXI:CX-170},${CY+170} ${cx2},${r[1]-70} ${cx2},${r[1]-6}" fill="none" stroke="${W(.28*a)}" stroke-width="1.2"/>`})
  }

  s._sg.push(['fvars',o.length]);const H=s.H,fo=go(s,'fo',s.focus?1:0,.15),hv=go(s,'hv',s.hf&&!s.focus?1:0,.2),pr=go(s,'pr',s.pressed==='field'&&s.down?1:0,.3),sh=Math.sin(s.t*38)*7*s.shake;
  const sc=1-.015*pr,X0=FX+FW/2,Y0=FY+H/2;
  s._sg.push(['fg',o.length]);o+=`<g transform="translate(${X0+sh},${Y0}) scale(${sc}) translate(${-X0},${-Y0})">`;
  s._sg.push(['frect',o.length]);const rad=H>70?28:32;
  if(s.mode==='swipe'&&!s.pic)o+=`<path d="${rr(FX,FY,FW,H,rad)}" fill="#121110" fill-opacity=".62"/>`;
  if(s.REF){/* flat frosted glass: one even milky layer, no top light, no depth */o+=`<path d="${rr(FX,FY,FW,H,rad)}" fill="#fff" fill-opacity="${.12+.03*hv+.06*fo}"/>`}
  else o+=`<path d="${rr(FX,FY,FW,H,rad)}" fill="${W(.08+.03*hv+.07*fo+.02*pr)}"/>`;
  /* attachments */
  s._sg.push(['att',o.length]);let ax=FX+20;const live=s.att;
  /* several photos: they sit as a chain of photo bubbles sharing walls (like the photo-bubble navigation); the hovered one swells and shows its name */
  const imgs=live.filter(a=>a.type==='img'&&a.k>.02&&!a.dead),multi=imgs.length>1;
  if(multi){/* after the Proposal's photo-bubble navigation: round photos with a little air between them inside one bag; the hovered one swells, its neighbours give way */
   const I=[];let x=FX+20;const hi=imgs.indexOf(s.hatt);
   imgs.forEach((at,i)=>{const ag=cs(at,'ag',s.hatt===at?1:0),tr=hi<0?19:i===hi?25:Math.abs(i-hi)===1?16.5:17.5;at.cr=lerp(at.cr||tr,tr,.18);const r=(at.cr+.45*Math.sin(s.t*1.3+i*2.1))*at.k;if(i)x+=I[i-1].r+r+6;else x+=r;I.push({x:x+.6*Math.sin(s.t*.9+i*1.7),y:FY+36+.9*Math.sin(s.t*1.1+i*2.6),r:Math.max(.6,r),M:0,at,ag})});
   o+=`<path d="${fkBag(I,7)}" fill="#fff" fill-opacity=".1"/>`;
   I.forEach((c,i)=>{const at=c.at,cid='ac'+i+Math.round(at.born*1000);at.rect=[c.x-c.r,c.y-c.r,2*c.r,2*c.r];
    o+=at.url?`<clipPath id="${cid}"><circle cx="${c.x}" cy="${c.y}" r="${c.r}"/></clipPath><image href="${at.url}" x="${c.x-c.r}" y="${c.y-c.r}" width="${2*c.r}" height="${2*c.r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/>`:`<circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="${W(.18)}"/>`;
    /* remove this one: a dark badge on its top-right, like the % badges */
    if(c.ag>.05){const bx=c.x+c.r*.72,by=c.y-c.r*.72;o+=`<circle cx="${bx}" cy="${by}" r="${9*c.ag}" fill="#1d1a16"/><path d="M${bx-3},${by-3}L${bx+3},${by+3}M${bx+3},${by-3}L${bx-3},${by+3}" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity="${c.ag}"/>`;
     /* its name, set on a solid dark pill so it reads over anything */
     const nm=at.name.length>30?at.name.slice(0,28)+'…':at.name,nw=mw(nm,12)+22;o+=`<path d="${capsule(c.x-nw/2,c.y-c.r-36,nw,26)}" fill="#1d1a16" fill-opacity="${.94*c.ag}"/>`+tx(c.x,c.y-c.r-19,nm,12,{c:'#fff',op:c.ag})}});
   /* remove all: one badge at the bag's top-right */
   {const L_=I[I.length-1],cx_=L_.x+L_.r+10,cy_=I.reduce((m,c)=>Math.min(m,c.y-c.r),1e9)-2,hv=s.hca,rr_=hv?11:9.5;s.caR=[cx_-12,cy_-12,24,24];
    o+=`<circle cx="${cx_}" cy="${cy_}" r="${rr_}" fill="${hv?'#efe8dc':'#1d1a16'}"/><path d="M${cx_-3},${cy_-3}L${cx_+3},${cy_+3}M${cx_+3},${cy_-3}L${cx_-3},${cy_+3}" stroke="${hv?INK:'#fff'}" stroke-width="1.4" stroke-linecap="round"/>`;
    if(hv){const t_='Remove all '+imgs.length,tw=mw(t_,12)+22;o+=`<path d="${capsule(cx_-tw/2,cy_+16,tw,26)}" fill="#1d1a16" fill-opacity=".94"/>`+tx(cx_,cy_+33,t_,12,{c:'#fff'})}}
   ax=I[I.length-1].x+I[I.length-1].r+28}else s.caR=null;
  live.forEach(at=>{if(multi&&imgs.includes(at))return;const k0=at.k;if(k0<.02){at.rect=null;return}const ag=cs(at,'ag',s.hatt===at?1:0),k=k0*(1+.12*ag),y=FY+16-2*ag,hh=40+4*ag;
   if(at.type==='img'){const w=40*k+mw(at.name,12)*k+22*k;at.rect=[ax,y,w,hh];
    o+=`<path d="${capsule(ax,y,w,hh)}" fill="${W(.1)}"/>`;
    const id='im'+Math.round(at.born*1000);
    if(at.url)o+=`<defs><clipPath id="${id}"><circle cx="${ax+20}" cy="${y+hh/2}" r="${16*k}"/></clipPath></defs><image href="${at.url}" x="${ax+4}" y="${y+hh/2-16}" width="32" height="32" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
    else{o+=`<circle cx="${ax+20}" cy="${y+hh/2}" r="${16*k}" fill="${W(.18)}"/><g transform="translate(${ax+11},${y+hh/2-7}) scale(${k})" opacity=".8"><rect x="0" y="0" width="18" height="14" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M2,12l5,-5l4,4l3,-3l3,3" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></g>`}
    if(k>.6)o+=tx(ax+44,y+hh/2+4.5,at.name,12,{c:'#fff',op:.8*k,a:'start'})}
   else{/* link: the page's mark, then its title over its domain once it has been read; while reading, only the domain and 'Reading page' */
    const reading=!!(at.read&&s.readAt&&!at.dead),rv=at.rv=lerp(at.rv||0,reading?0:1,.12),T1=at.title||at.name,
     w0=mw(at.name,12)+mw('  ·  Reading page',11)+60,w1=Math.max(mw(T1,12.5),mw(at.name,10.5))+62,w=lerp(w0,w1,EZs(rv))*k;at.rect=[ax,y,w,hh];
    o+=`<path d="${capsule(ax,y,w,hh)}" fill="${W(.1)}"/><circle cx="${ax+20}" cy="${y+hh/2}" r="${13*k}" fill="${W(.2)}"/>`;
    o+=`<g transform="translate(${ax+20},${y+hh/2}) scale(${.85*k})" opacity="${k}"><path d="M-3,3l6,-6M-6,1l-2,2a3.5,3.5 0 0 0 5,5l2,-2M6,-1l2,-2a3.5,3.5 0 0 0 -5,-5l-2,2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></g>`;
    if(k>.6){if(rv<.98)o+=tx(ax+40,y+hh/2+4.5,at.name,12,{c:'#fff',op:.85*k*(1-rv),a:'start'})+tx(ax+40+mw(at.name,12)+8,y+hh/2+4.5,'·  Reading page',11,{c:'#fff',op:.45*k*(1-rv),a:'start'});
     if(rv>.02)o+=tx(ax+40,y+hh/2-1+4*(1-rv),T1,12.5,{c:'#fff',op:k*rv,a:'start'})+tx(ax+40,y+hh/2+13+4*(1-rv),at.name,10.5,{c:'#fff',op:.5*k*rv,a:'start'})}}
   if(at.read&&s.readAt&&!at.dead){const r=at.rect,u=((s.t-at.born)%0.9)/0.9,id='sc'+Math.round(at.born*1000);o+=`<clipPath id="${id}"><path d="${capsule(r[0],r[1],r[2],r[3])}"/></clipPath><rect x="${r[0]+u*r[2]-14}" y="${r[1]}" width="14" height="${r[3]}" fill="#efe8dc" fill-opacity=".35" clip-path="url(#${id})"/>`}
   if(s.hatt===at){const r=at.rect;o+=`<circle cx="${r[0]+r[2]-6}" cy="${r[1]+6}" r="9" fill="#fff"/>`+tx(r[0]+r[2]-6,r[1]+10,'×',12,{c:INK})}
   ax+=at.rect[2]+8});
  const hasAtt=s.att.some(a=>!a.dead),ty0=FY+18+(hasAtt?52:0);
  /* text, with understood words swelling into pills */
  s._sg.push(['text',o.length]);const lines=s.lines||[''];const marks=s.cur?heard(s.cur).map(([i0,i1])=>{const c=s.cur,L_=/[a-z0-9']/i;while(i0>0&&L_.test(c[i0-1]))i0--;while(i1<c.length&&L_.test(c[i1]))i1++;return[i0,i1]}):[];let idx=0;let lastX=TX,lastY=ty0+LH/2;
  s.segs=[];const BL=s.bloom?s.t-s.bloom.t:9,CR=CHR[s.el.dataset.chip||'1'],rv=()=>{const n=s.segs.length;return cl((BL-CR[0]-CR[1]*n)/CR[2],0,1)},rise=r_=>(s.el.dataset.chip==='3'||s.el.dataset.chip==='7'?(1-r_)*(1-r_)*(s.el.dataset.chip==='7'?22:14):0);
  if(s.cur){/* longer than five lines: the field scrolls to keep the last lines, where you're typing, in view */const sk_=Math.max(0,lines.length-5);for(let q=0;q<sk_;q++){const off=s.cur.indexOf(lines[q],idx);idx=(off>=0?off:idx)+lines[q].length}lines.slice(sk_,sk_+5).forEach((ln,li)=>{const y=ty0+li*LH+LH/2;const off=s.cur.indexOf(ln,idx);const base=off>=0?off:idx;let xx=TX;
    const m=new Array(ln.length).fill(0);marks.forEach(([i0,i1])=>{for(let i=Math.max(i0,base);i<Math.min(i1,base+ln.length);i++)m[i-base]=1});
    let i=0;while(i<ln.length){let j=i;while(j<ln.length&&m[j]===m[i])j++;const raw=ln.slice(i,j),lead=raw.match(/^\s*/)[0];xx+=mw(lead,TS);const t=raw.slice(lead.length).replace(/\s+$/,''),w=mw(t,TS),tail=mw(raw.slice(lead.length),TS)-w;
     if(m[i]&&!s.linkMode){const key=(base+i)+':'+t;const k=s.wk[key]=lerp(s.wk[key]||0,1,.2),pd=9*k,r0__=rv(),r_=s.bloom&&(s.el.dataset.chip||'1')==='1'?(r0__>=.999?1:0):r0__;s.segs.push({x:xx,w:w+2*pd,y,pill:1,t});xx+=pd;o+=`<path d="${capsule(xx-pd,y-15+rise(r_),w+2*pd,30)}" fill="#fff" fill-opacity="${.9*k*r_}"/>`;o+=tx(xx,y+6+rise(r_),t,TS,{c:k>.5?INK:'#fff',op:r_,a:'start'});xx+=pd}
     else{t.split(/(\s+)/).forEach(wd=>{const ww=mw(wd,TS);if(wd.trim()){const r_=rv(),si=s.segs.length;s.segs.push({x:xx,w:ww,y});const lb=s.bloom&&(s.el.dataset.chip||'1')==='1'?s.t-s.bloom.t:null;if(lb!=null&&lb<1.6){/* plain words write themselves in, letter by letter: each one rises a little and clears */const t0=.42+.05*si;for(let j=0;j<wd.length;j++){const a_=cl((lb-t0-.035*j)/.2,0,1);if(a_<=0)break;const ea=1-(1-a_)*(1-a_);o+=tx(xx+mw(wd.slice(0,j),TS),y+6+7*(1-ea),wd[j],TS,{c:'#fff',op:ea,a:'start'})}}else o+=tx(xx,y+6+rise(r_),wd,TS,{c:'#fff',op:r_,a:'start'})}xx+=ww})}xx+=(m[i]&&!s.linkMode?w:0)+tail;i=j}
    lastX=xx;lastY=y;(s._li=s._li||[]).push([base,ln,y]);idx=base+ln.length})}
  /* the caret follows the real cursor (arrow keys, clicks), not just the end of the text */{const LI=s._li||[];s._li=null;const sel=s.ta.selectionStart;if(s.cur&&sel!=null&&sel<s.cur.length&&LI.length){let L=null;for(const q of LI)if(sel>=q[0]&&sel<=q[0]+q[1].length)L=q;if(L){let x=TX+mw(s.cur.slice(L[0],sel),TS);marks.forEach(([i0,i1])=>{if(!s.linkMode&&i0>=L[0]&&i0<sel)x+=i1<=sel?18:9});lastX=x;lastY=L[2]}}}
  if(s.focus&&!s.bloom&&Math.sin(s.t*6.5)>-.2)o+=`<rect x="${lastX+1}" y="${lastY-12}" width="1.6" height="24" fill="#fff"/>`;
  if(!s.cur&&!s.ghost){const ph=s.linkMode?'Paste a product link, then Enter':hasAtt?'Ask about it — “is this ok for me?”':(s.SOLO==='field'?'Look up an ingredient':'Ask our garden — “anything for redness?”');if(!s.focus||s.linkMode||hasAtt)o+=tx(TX,ty0+LH/2+6,ph,TS,{c:'#fff',op:.42,a:'start'})}
  /* add, skin, send — on the bottom row of the field */
  s._sg.push(['plus',o.length]);const by=FY+H-32;s.plus={x:FX+33,y:by};const ph_=go(s,'ph',s.hplus?1:0,.25),pp=s.pressed==='plus'&&s.down?1:0;
  if(Math.max(...s.pk)<=.01)o+=`<circle cx="${s.plus.x}" cy="${by}" r="${(18+3.5*cs(s,'phS',s.hplus?1:0))*(1-.08*pp)}" fill="${W(.1+.08*ph_+.08*s.menuK)}"/>`;
  o+=`<g transform="translate(${s.plus.x},${by}) rotate(${45*s.menuK})"><path d="M-7,0H7M0,-7V7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
  s._sg.push(['mag',o.length]);if(s.SOLO==='field'){/* search mark for the search-only card; three takes (data-mag) */const V=s.el.dataset.mag||'1',x=FX+33,y=by,on=s.cur&&s.cur.trim()?1:0,ko=cs(s,'magK',on),kf=cs(s,'magF',s.focus?1:0),lv=cs(s,'magL',s.live&&s.live.length?1:0);
   if(V==='1'){const r=8.2,a=Math.PI/4,hx=x+r*Math.cos(a),hy=y+r*Math.sin(a),L=5.8;o+=`<g fill="none" stroke="#fff" stroke-opacity="${.62+.3*Math.max(kf,ko)}" stroke-width="1.8" stroke-linecap="round"><circle cx="${x-1}" cy="${y-1}" r="${r}"/><path d="M${hx-1+.6},${hy-1+.6}l${L},${L}"/></g>`}
   else if(V==='2'){const R=18+1.5*kf;o+=`<circle cx="${x}" cy="${y}" r="${R}" fill="${W(.08+.06*kf+.05*lv)}"/>`;const r=6.2,hx=x-1+r*.707,hy=y-1+r*.707;o+=`<g fill="none" stroke="#fff" stroke-opacity="${.62+.38*kf}" stroke-width="1.4" stroke-linecap="round"><circle cx="${x-1}" cy="${y-1}" r="${r}"/><path d="M${hx+.5},${hy+.5}l${4.6-1.2*ko},${4.6-1.2*ko}"/></g>`}
   else{/* foam lens: the lens is a small bubble, the handle a bead joined to it by a neck; while there are matches the lens fills cream */
    const r=8+.8*Math.sin(s.t*1.6)*(1-ko)*.4,bx=x+r*.95+2,by_=y+r*.95+2,br=3.2+1.2*lv,c=lv>.5?'#efe8dc':'#fff';o+=`<circle cx="${x-2}" cy="${y-2}" r="${r}" fill="${c}" fill-opacity="${.1+.75*lv}" stroke="#fff" stroke-opacity="${.55*(1-lv)+.2}" stroke-width="1.2"/>`;
    o+=`<path d="M${x-2+r*.62},${y-2+r*.78}Q${bx-2},${by_-4} ${bx-br*.7},${by_-br*.7}" stroke="#fff" stroke-opacity="${.55+.4*kf}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="${bx}" cy="${by_}" r="${br}" fill="#fff" fill-opacity="${.55+.4*kf}"/>`}}
  s._sg.push(['skinpill',o.length]);const hsS=cs(s,'hsS',s.hsend?1:0),hkS=cs(s,'hkS',s.hskin?1:0),sr=18+3.5*hsS;
  const skinW=mw(s.skin,13)+40+10*hkS,sendX=FX+FW-34;s.send={x:sendX,y:by};const skX=sendX-sr-8-skinW;s.skinR=[skX,by-18-2*hkS,skinW,36+4*hkS];
  const hk=go(s,'hk',s.hskin?1:0,.25);if(Math.max(...s.so)<=.01)o+=`<path d="${capsule(skX,by-18-2*hkS,skinW,36+4*hkS)}" fill="${W(.07+.07*hk+.08*s.skinK)}"/>`;o+=tx(skX+16,by+5,s.skin,13,{c:'#fff',op:.85,a:'start'});
  o+=`<path d="M${skX+skinW-20},${by-2}l4,4l4,-4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round" transform="rotate(${180*s.skinK} ${skX+skinW-16} ${by})"/>`;
  /* clear all: a small × buds in beside the skin pill once there's anything to clear */
  s._sg.push(['clr',o.length]);{const any=!!(s.cur||hasAtt||s.A),k=s.clrK=cs(s,'clrK_',any?1:0),hc=cs(s,'clrH',s.hclr?1:0);if(k>.02){const r=(12+2.5*hc)*k,cx=skX-10-r;s.clrC={x:cx,y:by};
   o+=`<circle cx="${cx}" cy="${by}" r="${r*(s.hclr&&s.down?.9:1)}" fill="${W(.08+.08*hc)}"/><path d="M${cx-4*k},${by-4*k}l${8*k},${8*k}M${cx+4*k},${by-4*k}l${-8*k},${8*k}" stroke="#fff" stroke-opacity="${.75*k}" stroke-width="1.4" stroke-linecap="round"/>`}else s.clrC=null}
  s._sg.push(['ghost',o.length]);if(s.ghost){const u=(s.t-s.ghost.t)/.45;if(u>1)s.ghost=null;else o+=tx(TX-24*u*u,FY+18+LH/2+6,s.ghost.txt.slice(0,80),TS,{c:'#fff',op:.8*(1-u),a:'start'})}
  s._sg.push(['send',o.length]);const ready=!!(s.cur.trim()||hasAtt),hs=go(s,'hs',s.hsend?1:0,.25),ps=s.pressed==='send'&&s.down?1:0;
  o+=`<circle cx="${sendX}" cy="${by}" r="${sr*(1-.08*ps)}" fill="${ready?'#fff':W(.1+.06*hs)}" fill-opacity="${ready?.9+.1*hs:1}"/>`;
  o+=`<path d="M${sendX},${by+7}V${by-7}M${sendX-6},${by-1}L${sendX},${by-7}L${sendX+6},${by-1}" fill="none" stroke="${ready?INK:'#fff'}" stroke-opacity="${ready?1:.5}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  s._sg.push(['fclose',o.length]);o+='</g>';
  /* ---- menus: liquid while they move, a plain sheet once they rest ---- */
  s._sg.push(['menus0',o.length]);const gray=(...al)=>{let g=18;al.forEach(a=>{g=g+(255-g)*a});g=Math.round(g);return `rgb(${g+3},${g+1},${g-2})`};
  const fA=.08+.05*fo,GOO=`<filter id="${U}goo" filterUnits="userSpaceOnUse" x="0" y="0" width="${VW}" height="${VH}"><feGaussianBlur stdDeviation="6.5"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10"/></filter>`;
  /* add: Image and Link bud off the plus on a short stem of foam */
  s._sg.push(['plusmenu',o.length]);s.pet=[];const pm=Math.max(...s.pk);
  if(pm>.01){const c0={x:FX+33,y:FY+H-32},col='#2c2a27';o+=`<circle cx="${c0.x}" cy="${c0.y}" r="${18+3.5*(s.phS||0)}" fill="${W(.2)}"/>`;
   /* each option buds off the + as a round drop, travels down, then stretches into a capsule; the hovered one swells and the other gives way */
   const P0=[{k:'img',l:'Image',sub:'a photo of a label'},{k:'link',l:'Link',sub:'a product page'}],HS=sq(s,'pmh',[46,46],s.hpet,10);let yy=FY+H+12;
   if(s.SK)o+=plusFoam(s,c0,P0,FY+H);else P0.forEach((q,i)=>{const k=Math.max(0,s.pk[i]),hvp=s.hpet===i,pr=hvp&&s.down?1:0,ph=cs(s,'pph'+i,hvp?1:0);const h=HS[i]*Math.min(1,k*1.2),
     wFull=196+10*ph,st=cl((k-.35)/.65,0,1),w=lerp(h,wFull,st*st*(3-2*st)),x=c0.x-18+0,y=lerp(c0.y,yy,Math.min(1,k));
     const rect=[x+2*pr,y+2*pr,w-4*pr,Math.max(1,h-4*pr)];s.pet.push({k:q.k,l:q.l,rect,x:x+23,y:y+h/2});
     o+=`<path d="${capsule(...rect)}" fill="${s.REF?(hvp?'rgba(255,255,255,.26)':'rgba(255,255,255,.13)'):hvp?'rgba(255,255,255,.26)':'rgba(255,255,255,.13)'}"/>`;const io=cl((k-.6)/.4,0,1),ix=x+23,iy=y+h/2;
     if(q.k==='img')o+=`<g transform="translate(${ix-9},${iy-7})" opacity="${io}"><rect x="0" y="0" width="18" height="14" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M2,12l5,-5l4,4l3,-3l3,3" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></g>`;
     else o+=`<g transform="translate(${ix},${iy})" opacity="${io}"><path d="M-3,3l6,-6M-6,1l-2,2a3.5,3.5 0 0 0 5,5l2,-2M6,-1l2,-2a3.5,3.5 0 0 0 -5,-5l-2,2" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></g>`;
     const tio=cl((st-.6)/.4,0,1);o+=tx(x+46,iy-1+(ph*0),q.l,14,{c:'#fff',op:tio,a:'start'})+tx(x+46,iy+14,q.sub,11,{c:'#fff',op:.5*tio,a:'start'});
     yy+=HS[i]+6});
   o+=`<g transform="translate(${c0.x},${c0.y}) rotate(${45*s.menuK})"><path d="M-7,0H7M0,-7V7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`}
  /* skin: the pill lets down a sheet (liquid only while it moves); rows squeeze when one swells */
  s._sg.push(['skinmenu',o.length]);s.skinOpts=[];const km=Math.max(...s.so);
  if(km>.01){const r0=s.skinR,hk2=go(s,'hk',s.hskin?1:0,.25),col='#2c2a27',R=r0[0]+r0[2],c0={x:R-16,y:r0[1]+r0[3]/2};
   o+=`<path d="${capsule(r0[0],r0[1],r0[2],r0[3])}" fill="${W(.1+.07*hk2+.1*s.skinK)}"/>`;
   /* same grammar as +: each skin buds off the pill as a round drop, falls into place and stretches into a capsule; the hovered one swells, the rest give way */
   const RHS=sq(s,'rh',SKIN.map(()=>40),s.skinOpen?s.hso:-1,20);const wF=Math.max(...SKIN.map(t=>mw(t,14)))+74,TY0=r0[1]+r0[3]+10,TH=SKIN.length*40+3*(SKIN.length-1)+10,ke=km*km*(3-2*km);let yy=TY0+5;
   if(s.SK){o+=skinFoam(s,r0,R,c0,km)}else{
   /* the tray: one darker frame that holds the options, like the sections of the Breath sidebar */
   if(ke>.01){const tw=lerp(r0[3],wF+10,ke),th=lerp(r0[3],TH,ke);o+=`<path d="${rr(R-tw,lerp(r0[1],TY0,ke),tw,th,Math.min(22,th/2))}" fill="#fff" fill-opacity="${.07*ke}"/>`}
   SKIN.forEach((t,i)=>{const k=Math.max(0,s.so[i]),hv=s.hso===i&&s.skinOpen,pr=s.pressSo===i?1:0,ph=cs(s,'sph'+i,hv?1:0),on=t===s.skin,h=RHS[i]*Math.min(1,k*1.2),
     st=cl((k-.35)/.65,0,1),w=lerp(h,wF,st*st*(3-2*st)),x=R-5-w,y=lerp(c0.y-h/2,yy,Math.min(1,k));
     const rect=[x+2*pr,y+2*pr,w-4*pr,Math.max(1,h-4*pr)];s.skinOpts.push(k>.6&&s.skinOpen?rect:null);
     const SOL=s.REF==='2'?'#1f1d1b':'#efe8dc',SIK=s.REF==='2'?'#fff':INK;o+=`<path d="${capsule(...rect)}" fill="${s.REF?(on?SOL:hv?'rgba(255,255,255,.26)':'rgba(255,255,255,.13)'):on?'rgba(255,255,255,.34)':hv?'rgba(255,255,255,.26)':'rgba(255,255,255,.13)'}"/>`;const tio=cl((st-.6)/.4,0,1);
     /* a small line icon per skin, like Image / Link in the + menu; the chosen one is drawn in cream */
     {const ix=x+22,iy=y+h/2,c=s.REF&&on?SIK:on?'#efe8dc':'#fff',so=(on?1:hv?.9:.6)*tio,st=`fill="none" stroke="${c}" stroke-opacity="${so}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"`;
      o+=t==='Any skin'?[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].map(([dx,dy])=>`<circle cx="${ix+dx}" cy="${iy+dy}" r="2.3" ${st}/>`).join('')
       :t==='Dry skin'?`<path d="M${ix},${iy-7}C${ix+5},${iy-1} ${ix+6},${iy+1} ${ix+6},${iy+2.5}a6,6 0 0 1 -12,0C${ix-6},${iy+1} ${ix-5},${iy-1} ${ix},${iy-7}Z" ${st}/><path d="M${ix-3},${iy+3}h6" ${st}/>`
       :t==='Oily skin'?`<path d="M${ix},${iy-7}C${ix+5},${iy-1} ${ix+6},${iy+1} ${ix+6},${iy+2.5}a6,6 0 0 1 -12,0C${ix-6},${iy+1} ${ix-5},${iy-1} ${ix},${iy-7}Z" fill="${c}" fill-opacity="${.85*so}"/><path d="M${ix-2.6},${iy+1.5}a2.8,2.8 0 0 0 2.4,2.6" fill="none" stroke="#141312" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round"/>`
       :`<path d="M${ix-6},${iy+6}C${ix-6},${iy-2} ${ix-1},${iy-7} ${ix+6},${iy-7}C${ix+6},${iy} ${ix+1},${iy+6} ${ix-6},${iy+6}Z" ${st}/><path d="M${ix-6},${iy+6}L${ix+2},${iy-2}" ${st}/>`}
     /* type follows the cell: the swollen one reads larger, the squeezed ones get small and quiet */
     const fs=cl(9.5+RHS[i]*.11,12,16),sq_=RHS[i]<36?(RHS[i]-28)/8:1;o+=tx(x+40,y+h/2+fs*.36,t,fs,{c:s.REF&&on?SIK:'#fff',op:(on||hv?1:.7*cl(sq_,.55,1))*tio,a:'start'});yy+=RHS[i]+3});}
   /* label and caret are drawn once, with the pill above */
   }
  /* answer line / quick asks */
  s._sg.push(['answer',o.length]);let line=null;const LY=FY+H+34;
  if(A){if(A.t==='concern'){const n=s.ans.length,c=A.cons.map(c=>CWORD[c]).join(' and ');line=`${num(n)} that help with ${c}${SKINC[s.skin]?', for '+s.skin.toLowerCase():''}.${s.best.length?` ${s.best.join(' and ')} ${s.best.length>1?'have':'has'} the most of them.`:''}`}
   else if(A.t==='list')line=`${num(s.ans.length)} ${A.what==='scent'?'carry scent':'in '+A.what}.`;
   else if(A.t==='avoid'&&A.what==='scent')line=`${s.out.join(', ')} set aside. Every line comes Unscented.`;
   else if(A.t==='avoid'){const free=s.PR.filter(p=>!I.some(g=>s.out.includes(g.n)&&g.p.includes(p.k)));line=`${s.out.join(', ')} ${s.out.length>1?'are':'is'} set aside. ${num(free.length)} of ${P.length} are free of ${A.what}${free.length?': '+free.map(p=>p.n).join(', '):''}.`}
   else if(A.t==='ban')line=`Never in Soapwort. No ${A.ban.join(' or ').toLowerCase()}, in any bottle.`;
   else if(A.t==='formula'&&s.prod)line=`${s.prod.p.n} · ${s.prod.sc}: ${s.prod.F.length} ingredients. Bigger bubble, more of it in the bottle.`;else if(A.t==='product')line=`${A.p.n} · ${A.p.d}. What does the work in it.`;
   else if(A.t==='label'&&M==='tabs')line=null;
   else if(A.t==='label')line=`Read ${(A.all||[]).length||A.ours.length+A.bans.length} ingredients. ${num(A.ours.length)} we use too${A.bans.length?`; ${A.bans.length} are never in Soapwort: ${A.bans.join(', ')}`:''}.${s.best.length?` Closest: ${s.best[0]}.`:''}`;
   else if(A.t==='unknown')line='We don’t know that one yet. Try how your skin feels, or an ingredient.'}
  if(!A&&s.live&&!s.live.length)line='No ingredient starts like that. Enter to ask it as a question.';else if(!A&&s.live)line=`${num(s.live.length)} ${s.live.length>1?'matches':'match'} so far. Enter to ask.`;
  const mo=Math.max(s.menuK,Math.max(...s.so));if(line&&mo<.5&&!s.bloom)o+=tx(CX,LY,line,15,{c:'#fff',op:!A&&s.live?.55:.8*Math.max(a,.2)});
  /* back to the label you were reading — four ways (data-bk): 0 pill · 1 the link bubble buds an arrow · 2 a thread of foam to the link · 3 a small bubble sharing a wall with the link */
  const LK=s.att.find(a_=>!a_.dead&&a_.type==='link'&&a_.rect),bkK=go(s,'bkK',s.backA?1:0,.12);
  if(s.BK==='0'){if(s.backA){const lt=(s.att.filter(a_=>!a_.dead&&a_.type==='link').map(a_=>a_.title)[0])||'your label',lb='Back to '+lt,hv=s.hback?1:0,w=mw(lb,13)+44,x0=FX,y0=LY-15;s.backR=[x0,y0,w,30];o+=`<path d="${capsule(x0,y0,w,30)}" fill="rgba(255,255,255,${.12+.1*hv})"/><path d="M${x0+22},${y0+10}L${x0+16},${y0+15}L${x0+22},${y0+20}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`+tx(x0+30,y0+19.5,lb,13,{c:'#fff',op:.9,a:'start'})}else s.backR=null;}
  else if(LK&&bkK>.01){const r=LK.rect,cy=r[1]+r[3]/2,hvc=(s.hatt===LK&&!!s.backA)||s.hback?1:0,hk=go(s,'bkH',hvc,.18);
   /* the link lights up: it's where you came from */
   o+=`<path d="${capsule(r[0]-3*bkK,r[1]-3*bkK,r[2]+6*bkK,r[3]+6*bkK)}" fill="none" stroke="#fff" stroke-opacity="${(.35+.35*hk)*bkK}" stroke-width="1.4"/>`;
   const arrow=(x,y,c,sz)=>`<path d="M${x+sz*.35},${y-sz*.5}L${x-sz*.25},${y}L${x+sz*.35},${y+sz*.5}" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
   if(s.BK==='1'){/* a small bud grows out of the link's end, carrying the arrow */const R=(11+3*hk)*(bkK*bkK*(3-2*bkK)),bx=r[0]+r[2]+R-3,by=cy;o+=`<circle cx="${bx}" cy="${by}" r="${R}" fill="#fff" fill-opacity="${.92*bkK}"/>`+arrow(bx,by,INK,9*bkK);s.backR=s.backA?[bx-R,by-R,2*R,2*R]:null}
   else if(s.BK==='2'){/* a thread of small bubbles ties the open ingredient back to the link */let tx_=CX,ty_=CYA;const ab=s.B.find(b=>b.grp==='ans');if(ab){tx_=ab.x;ty_=ab.y-ab.r}else if(s.A&&s.A.t==='ban'){const on=s.Bn.filter(b=>b.r>20);if(on.length){tx_=on[0].x;ty_=on[0].y-on[0].r}}
    const x0=r[0]+r[2]/2,y0=r[1]+r[3]+4,n=9;for(let k=1;k<n;k++){const u=k/n,vis=cl(bkK*1.4-u*.4,0,1),x=lerp(x0,tx_,u)+Math.sin(u*Math.PI)*-40,y=lerp(y0,ty_,u),rr=(2.2+2.4*Math.sin(u*Math.PI))*vis*(1+.25*hk)+.6*Math.sin(s.t*2+k);if(rr>.3)o+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="#fff" fill-opacity="${.55*vis}"/>`}
    s.backR=null}
   else if(s.BK==='3'){/* its own small bubble, pressed against the link: one shared wall, one group */const R=(15+2*hk)*(bkK*bkK*(3-2*bkK)),ov=7,bx=r[0]+r[2]+R-ov,by=cy,wy=Math.sqrt(Math.max(0,R*R-(R-ov)*(R-ov)));o+=`<circle cx="${bx}" cy="${by}" r="${R}" fill="rgba(255,255,255,${(.16+.12*hk)*bkK})"/><line x1="${r[0]+r[2]-ov+1}" y1="${by-wy}" x2="${r[0]+r[2]-ov+1}" y2="${by+wy}" stroke="#fff" stroke-opacity="${.35*bkK}" stroke-width="1"/>`+arrow(bx+1,by,'#fff',10*bkK);s.backR=s.backA?[bx-R,by-R,2*R,2*R]:null}}
  else s.backR=null;
  s._sg.push(['chips',o.length]);s.chips=[];if(!s.NOCHIPS&&!s.prod&&!A&&(!s.cur||s.typing)&&!s.typing&&!hasAtt&&mo<.05&&!s.linkMode){const cws=sq(s,'cw',QUICK.map((q,i)=>s.fly&&s.fly.i===i?-8:mw(q[0],13)+26),s.hc,26);let cx2=CX-(cws.reduce((t,w)=>t+w,0)+8*(QUICK.length-1))/2;
   QUICK.forEach(([t],i)=>{if(s.fly&&s.fly.i===i){cx2+=cws[i]+8;return}const w=cws[i],ch=go(s,'ch'+i,s.hc===i?1:0,.1),cp=s.hc===i&&s.down?1:0,hh=30+6*ch-3*cp,y=FY+H+18;s.chips.push([cx2,y,w,30]);o+=`<path d="${capsule(cx2,y+15-hh/2,w,hh)}" fill="${s.REF?`rgba(255,255,255,${.13+.1*ch+.05*cp})`:W(.07+.09*ch+.05*cp)}"/>`+tx(cx2+w/2,y+20,t,13,{c:'#fff',op:.7+.25*ch});cx2+=w+8})}
  s._sg.push(['bottle',o.length]);/* the bottle: a full-bleed picture of where the line comes from rises from the bottom; its formula floats on it as one foam;
     name, scents and the bag sit on a band of dark glass at the foot */
  if(s.dw!=='0'&&s.dr>.005&&(s.prod||s.lastProd)){if(s.prod)s.lastProd=s.prod;const pr=s.lastProd,d=s.dr,DH=360,y0=VH-DH*d,io=cl((d-.4)/.6,0,1),p=pr.p,img=LINEIMG[pr.k],X0=28,WW=VW-56,id=U+'dw',V=s.dw;
   /* 1 dark glass: the photo fades into the page and the controls sit on it. 2 split: the photo is a framed picture, the words get a quiet page. 3 the bottle's photo is only seen through its own formula foam */
   const FC=V==='1'?{x:VW-310,y:y0+128,k:1}:V==='2'?{x:X0+24+200,y:y0+DH/2-4,k:1.05}:{x:VW-320,y:y0+178,k:1.45};
   o+=`<defs><clipPath id="${id}c"><path d="${rr(X0,y0,WW,DH+40,30)}"/></clipPath><filter id="${id}b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121110" stop-opacity=".38"/><stop offset=".4" stop-color="#121110" stop-opacity=".45"/><stop offset=".66" stop-color="#121110" stop-opacity=".86"/><stop offset="1" stop-color="#121110" stop-opacity=".96"/></linearGradient></defs><g clip-path="url(#${id}c)">`;
   if(V==='1')o+=`<image href="${img}" x="${X0}" y="${y0-20}" width="${WW}" height="${DH+80}" preserveAspectRatio="xMidYMid slice"/><rect x="${X0}" y="${y0}" width="${WW}" height="${DH+40}" fill="url(#${id}g)"/>`;
   else{o+=`<rect x="${X0}" y="${y0}" width="${WW}" height="${DH+40}" fill="#171615"/>`;
    if(V==='2')o+=`<clipPath id="${id}ph"><path d="${rr(X0+24,y0+24,400,DH-48,20)}"/></clipPath><image href="${img}" x="${X0+24}" y="${y0+24}" width="400" height="${DH-48}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}ph)"/>`;
    else o+=`<image href="${img}" x="${X0-60}" y="${y0-40}" width="${WW+120}" height="${DH+80}" preserveAspectRatio="xMidYMid slice" opacity=".3" filter="url(#${id}b)"/><defs><linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="0"><stop offset=".38" stop-color="#171615"/><stop offset=".78" stop-color="#171615" stop-opacity="0"/></linearGradient></defs><rect x="${X0}" y="${y0}" width="${WW}" height="${DH+40}" fill="url(#${id}e)"/>`}
   /* formula foam */
   /* changing the scent re-forms the same foam: shared ingredients stay put and resize, a new one swells up from inside, a dropped one sinks away */
   const key=pr.k+pr.sc+V;if(s.dfK!==key){const keep=s.dfP===pr.k+V&&s.dF?s.dF:[];s.dfK=key;s.dfP=pr.k+V;
    s.dF=pr.F.map((f,i)=>{const o_=keep.find(b=>b.n===f.g.n);if(o_){o_.pct=f.pct;o_.gone=0;return o_}const a=i*2.4;return{n:f.g.n,pct:f.pct,f:f.g.f,x:FC.x+Math.cos(a)*6,y:FC.y+Math.sin(a)*6,r:0}});
    keep.forEach(b=>{if(!s.dF.includes(b)){b.gone=1;s.dF.push(b)}})}
   s.dF=s.dF.filter(b=>!(b.gone&&b.r<.6));
   const hvF=s.dF.find(b=>!b.gone&&Math.hypot(s.px-b.x,s.py-b.y)<b.r);
   s.dF.forEach(b=>{b.ax=FC.x;b.ay=FC.y;b.r=lerp(b.r,b.gone?0:((9+Math.sqrt(b.pct)*13)*FC.k+(b===hvF?6:0))*io,.07)});for(let i=0;i<3;i++)relax(s.dF,{grav:.06,cx:FC.x,cy:FC.y,ov:.9});
   const shared=pr.vs?pr.vs.shared:null,vis=s.dF.filter(b=>b.r>1);foam(vis,2.4);
   const Wd=V==='2'?400:WW,Hd=V==='2'?DH-48:DH+80,Xd=V==='2'?X0+24:X0,Yd=V==='2'?y0+24:V==='3'?y0-40:y0-20;
   o+=`<clipPath id="${id}fc">${vis.map(b=>`<path d="${b._d}"/>`).join('')}</clipPath><g clip-path="url(#${id}fc)"><image href="${img}" x="${Xd}" y="${Yd}" width="${Wd}" height="${Hd}" preserveAspectRatio="xMidYMid slice" ${V==='3'?'':`filter="url(#${id}b)"`}/></g>`;
   vis.forEach(b=>{const lit=shared&&shared.includes(b.n);o+=`<path d="${b._d}" fill="${lit?'#efe8dc':'#121110'}" fill-opacity="${lit?.9:b===hvF?.26:.52}"/>`});
   vis.forEach(b=>{const lit=shared&&shared.includes(b.n),fs=b.r>30?12.5:10.5;if(mw(b.n,fs)<b.r*1.6||b===hvF){o+=tx(b.x,b.y+(b.r>22?-1:4),b.n,fs,{c:lit?INK:'#fff',op:.95*io});if(b.r>22)o+=tx(b.x,b.y+14,pctS(b.pct),10,{c:lit?INK:'#fff',op:.65*io})}});
   o+='</g>';
   if(pr.vs)o+=tx(FC.x,y0+30,`Shares ${pr.vs.shared.length} with ${pr.vs.name} · leaves out ${pr.vs.bans.join(', ')}`,12,{c:'#fff',op:.75*io});
   /* words + controls */
   const TXL=V==='2'?X0+464:76,TY=V==='1'?y0+DH-196:y0+66;
   o+=tx(TXL,TY,`${p.d} · ${SIZE[pr.k][0]}`,12,{c:'#fff',op:.55*io,a:'start'})+tx(TXL,TY+40,p.n,34,{c:'#fff',op:io,a:'start'});
   /* scents: one little foam, cells share walls; the chosen one is the fullest, a hovered one swells and shoves the others along */
   const SY=V==='1'?TY+96:TY+118,Ls=SCENTS[pr.k],si=Ls.indexOf(pr.sc);s.drSc=[];if(V!=='1')o+=tx(TXL,SY-52,'Scent',12,{c:'#fff',op:.45*io,a:'start'});
   const sr=Ls.map((t,i)=>{const base=mw(t,13)/2+12;return cs(s,'dsr'+V+pr.k+i,(base+(i===si?5:0)+(s.hds===i?5:0))*io)});
   let cx_=TXL;const SB=Ls.map((t,i)=>{if(i)cx_+=(sr[i-1]+sr[i])*.8;else cx_+=sr[0];const on=i===si,e=cs(s,'dsl'+V+pr.k+i,on?1:s.hds===i?.5:0);s.drSc.push([cx_-sr[i],SY-sr[i],sr[i]*2,sr[i]*2]);return{x:cx_,y:SY,r:sr[i],t,on,e}});
   o+=foam(SB.map(b=>({x:b.x,y:b.y,r:b.r,fill:'#fff',op:(.07+.15*b.e)*io})),2.4);
   SB.forEach(b=>{o+=tx(b.x,b.y+4.5,b.t,13,{c:'#fff',op:(.55+.45*b.e)*io})});
   /* bag: a big cell joined to a small price cell; hover swells the price, adding pulls the price cell into the big one so they become a single bubble */
   const bgh=cs(s,'bgh',s.hdb?1:0),bk=cs(s,'bgk',s.bag?1:0),pressed=s.hdb&&s.down?1:0;
   const R1=(44+3*bgh-2*pressed+6*bk)*io,R2=Math.max(0,(30+5*bgh)*(1-bk))*io;
   const bcx=V==='1'?VW-76-R1-R2*1.4:TXL+R1,bcy=V==='1'?SY:y0+DH-70;
   const BB=[{x:bcx,y:bcy,r:R1,fill:'#fff',op:(.12+.06*bgh+.1*bk)*io},{x:bcx+(R1+R2)*.86,y:bcy,r:R2,fill:'#fff',op:(.2+.1*bgh)*io}];
   s.drBag=[bcx-R1,bcy-R1,R1*2+R2*1.6,R1*2];o+=foam(BB.filter(b=>b.r>.6),2.4);
   o+=tx(bcx,bcy+(bk>.5?-2:5),bk>.5?'In your bag':'Add to bag',13,{c:'#fff',op:io})+(bk>.5?tx(bcx,bcy+14,'tap to take out',10,{c:'#fff',op:.5*io}):'');
   if(R2>8)o+=tx(BB[1].x,bcy+4.5,SIZE[pr.k][1],12,{c:'#fff',op:.85*io*(1-bk)});
   s.drX={x:X0+WW-34,y:y0+34};const xh=cs(s,'xh',s.hdc?1:0);o+=`<circle cx="${s.drX.x}" cy="${s.drX.y}" r="${17+3*xh}" fill="#fff" fill-opacity="${(.1+.08*xh)*io}"/><path d="M${s.drX.x-5},${s.drX.y-5}l10,10M${s.drX.x+5},${s.drX.y-5}l-10,10" stroke="#fff" stroke-opacity="${.85*io}" stroke-width="1.5" stroke-linecap="round"/>`}
  else if(s.dr>.005&&(s.prod||s.lastProd)){if(s.prod)s.lastProd=s.prod;const pr=s.lastProd,d=s.dr,DH=360,y0=VH-DH*d,io=cl((d-.4)/.6,0,1),p=pr.p,img=LINEIMG[pr.k],X0=28,WW=VW-56,id=U+'dw';
   o+=`<defs><clipPath id="${id}c"><path d="${rr(X0,y0,WW,DH+40,30)}"/></clipPath><filter id="${id}b" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="18"/></filter>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121110" stop-opacity=".15"/><stop offset=".55" stop-color="#121110" stop-opacity=".05"/><stop offset="1" stop-color="#121110" stop-opacity=".55"/></linearGradient></defs>`;
   const BY=y0+DH-132;
   o+=`<g clip-path="url(#${id}c)"><image href="${img}" x="${X0}" y="${y0-20}" width="${WW}" height="${DH+80}" preserveAspectRatio="xMidYMid slice"/><rect x="${X0}" y="${y0}" width="${WW}" height="${DH+40}" fill="url(#${id}g)"/>
    <clipPath id="${id}bc"><rect x="${X0}" y="${BY}" width="${WW}" height="200"/></clipPath><g clip-path="url(#${id}bc)"><image href="${img}" x="${X0}" y="${y0-20}" width="${WW}" height="${DH+80}" preserveAspectRatio="xMidYMid slice" filter="url(#${id}b)"/><rect x="${X0}" y="${BY}" width="${WW}" height="200" fill="#121110" fill-opacity=".58"/></g></g>`;
   /* formula foam: every ingredient of this bottle, sized by how much of it there is */
   const key=pr.k+pr.sc;if(s.dfK!==key){s.dfK=key;s.dF=pr.F.map((f,i)=>{const a=i*2.4;return{n:f.g.n,pct:f.pct,f:f.g.f,x:VW-330+Math.cos(a)*30*Math.sqrt(i),y:y0+110+Math.sin(a)*24*Math.sqrt(i),r:0}})}
   s.dF.forEach(b=>{b.ax=VW-330;b.ay=y0+112;b.r=lerp(b.r,(9+Math.sqrt(b.pct)*13)*io,.12)});for(let i=0;i<3;i++)relax(s.dF,{grav:.06,cx:VW-330,cy:y0+112,ov:.9});
   const shared=pr.vs?pr.vs.shared:null,hvF=s.dF.find(b=>Math.hypot(s.px-b.x,s.py-b.y)<b.r);
   o+=foam(s.dF.map(b=>({x:b.x,y:b.y,r:b.r+(b===hvF?4:0),fill:shared?(shared.includes(b.n)?'#efe8dc':'#1b1a18'):'#1b1a18',op:shared&&shared.includes(b.n)?.92:.62})),2.4);
   s.dF.forEach(b=>{const lit=shared&&shared.includes(b.n),fs=b.r>26?12:10.5;if(mw(b.n,fs)<b.r*1.6||b===hvF){o+=tx(b.x,b.y+(b.r>22?-1:4),b.n,fs,{c:lit?INK:'#fff',op:.92*io});if(b.r>22)o+=tx(b.x,b.y+13,pctS(b.pct),10,{c:lit?INK:'#fff',op:.6*io})}});
   if(pr.vs)o+=tx(VW-330,y0+34,`Shares ${pr.vs.shared.length} with ${pr.vs.name} · leaves out ${pr.vs.bans.join(', ')}`,12,{c:'#fff',op:.75*io});
   /* band: name */
   o+=tx(76,BY+40,`${p.n} · ${p.d}`,12,{c:'#fff',op:.6*io,a:'start'})+tx(76,BY+80,pr.sc,32,{c:'#fff',op:io,a:'start'})+tx(76,BY+106,`${SIZE[pr.k][0]} · ${SIZE[pr.k][1]}`,12,{c:'#fff',op:.55*io,a:'start'});
   /* scents: one foam of bubbles sharing walls; the chosen one is lit, a hovered one stretches into its name */
   const Ls=SCENTS[pr.k],si=Ls.indexOf(pr.sc);s.drSc=[];let sx=380;const sy=BY+66;
   const ws=Ls.map((t,i)=>{const e=cs(s,'dse'+pr.k+i,(s.hds===i||i===si)?1:0);return lerp(38,mw(t,13)+34,e)});
   Ls.forEach((t,i)=>{const w=ws[i],h=38;s.drSc.push([sx,sy-h/2,w,h]);const on=i===si,hv=s.hds===i;
    o+=`<path d="${capsule(sx,sy-h/2,w,h)}" fill="${on?'#efe8dc':W(hv?.2:.12)}" fill-opacity="${io}"/>`;
    const e=(w-38)/(mw(t,13)-4);o+=tx(sx+w/2,sy+5,e>.6?t:t[0],13,{c:on?INK:'#fff',op:io});sx+=w-4});
   /* bag: a dark-glass pill; when added, a bubble of it settles in the corner */
   const bgh=cs(s,'bgh',s.hdb?1:0),bk=cs(s,'bgk',s.bag?1:0),bw=210+14*bgh,bh=56+4*bgh-(s.hdb&&s.down?4:0),bx=VW-76-bw,by=sy-bh/2;s.drBag=[bx,by,bw,bh];
   o+=`<path d="${capsule(bx,by,bw,bh)}" fill="${bk>.5?'#efe8dc':W(.16+.08*bgh)}" fill-opacity="${io}"/>`+tx(bx+bw/2,by+bh/2+5,bk>.5?'In your bag':`Add to bag · ${SIZE[pr.k][1]}`,14,{c:bk>.5?INK:'#fff',op:io});
   s.drX={x:X0+WW-34,y:y0+34};const xh=cs(s,'xh',s.hdc?1:0);o+=`<circle cx="${s.drX.x}" cy="${s.drX.y}" r="${17+3*xh}" fill="#121110" fill-opacity="${(.45+.15*xh)*io}"/><path d="M${s.drX.x-5},${s.drX.y-5}l10,10M${s.drX.x+5},${s.drX.y-5}l-10,10" stroke="#fff" stroke-opacity="${.85*io}" stroke-width="1.5" stroke-linecap="round"/>`}
  s._sg.push(['misc4',o.length]);if(false&&s.rip){const u=(s.t-s.rip.t)/.9;if(u>1)s.rip=null;else{const id=U+'rp';o+=`<clipPath id="${id}"><path d="${capsule(FX,FY,FW,s.H)}"/></clipPath><g clip-path="url(#${id})"><circle cx="${s.rip.x}" cy="${s.rip.y}" r="${10+u*260}" fill="none" stroke="#efe8dc" stroke-opacity="${.45*(1-u)}" stroke-width="${2+6*(1-u)}"/><circle cx="${s.rip.x}" cy="${s.rip.y}" r="${6+u*120}" fill="#efe8dc" fill-opacity="${.08*(1-u)}"/></g>`}}
  /* what was read falls out of the attachment: ours join their bubble, the never-list goes to its corner, the rest stay out here, grey */
  s._sg.push(['reads',o.length]);const ATV=s.el.dataset.att||'';
  /* A: the label's ingredients come out of the photo as a little foam of their own, hang there a beat, then each cell drifts into its match and is taken in — the match swells softly, no rings */
  if(ATV==='A'&&s.drops&&s.drops.length&&s.A&&s.A.t==='label'){const N=s.drops.length,t00=Math.min(...s.drops.map(d=>d.t0));
   const C=s.drops.map((d,i)=>{const a=i*2.4,rr0=Math.sqrt(i)*15,u=(s.t-t00-.9-i*.09)/.9,e=cl(u,0,1),ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,bx=CX+Math.cos(a)*rr0,by=FY+s.H+96+Math.sin(a)*rr0*.7;
    let tx_,ty_,b=null;if(d.kind==='ours'){b=s.B.find(b=>b.g.n===d.n);tx_=b?b.x:CX;ty_=b?b.y:CY}else if(d.kind==='ban'){tx_=s.home.ban.x;ty_=s.home.ban.y}else{tx_=bx;ty_=by}
    const g=cl((s.t-t00-i*.04)/.4,0,1),r=(13*g)*(d.kind==='other'?1:1-cl((u-.75)/.25,0,1));return{d,b,u,x:lerp(bx,tx_,ee),y:lerp(by,ty_,ee),r}});
   o+=foam(C.filter(c=>c.r>.5).map(c=>({x:c.x,y:c.y,r:c.r,fill:c.d.kind==='ban'?'#7a4f48':c.d.kind==='other'?'#4a4744':'#efe8dc',op:.92})),2.4);
   C.forEach(c=>{if(c.u<0&&c.r>10)o+=tx(c.x,c.y-c.r-6,c.d.n,10,{c:'#fff',op:.6});
    if(c.b&&c.u>.95&&c.u<2){const v=cl((c.u-.95)/1,0,1);o+=`<circle cx="${c.b.x}" cy="${c.b.y}" r="${c.b.r+5*Math.sin(Math.PI*v)}" fill="#efe8dc" fill-opacity="${.16*Math.sin(Math.PI*v)}"/>`}});
   const others=C.filter(c=>c.d.kind==='other');if(others.length&&C.every(c=>c.u>1))o+=tx(CX,FY+s.H+160,'Not from our garden',11,{c:'#fff',op:.45})}
  /* B: nothing flies — the garden simply lights up, one match after another, as the label is read */
  else if(ATV==='B'&&s.drops&&s.drops.length&&s.A&&s.A.t==='label'){s.drops.forEach((d,i)=>{const u=(s.t-d.t0)/.9;if(u<0||u>1.6)return;const b=d.kind==='ours'?s.B.find(b=>b.g.n===d.n):null;if(!b)return;const v=cl(u/1.6,0,1),id=U+'lg'+i;
    o+=`<defs><radialGradient id="${id}"><stop offset="0" stop-color="#efe8dc" stop-opacity="${.35*Math.sin(Math.PI*v)}"/><stop offset="1" stop-color="#efe8dc" stop-opacity="0"/></radialGradient></defs><circle cx="${b.x}" cy="${b.y}" r="${b.r*1.6}" fill="url(#${id})"/>`})}
  else if(ATV==='C'){}
  else if(s.drops&&s.drops.length&&s.A&&s.A.t==='label'){s.drops.forEach(d=>{const u=(s.t-d.t0)/.75;if(u<0)return;let tx_,ty_;
    if(d.kind==='ours'){const b=s.B.find(b=>b.g.n===d.n);tx_=b?b.x:CX;ty_=b?b.y:CY}else if(d.kind==='ban'){tx_=s.home.ban.x;ty_=s.home.ban.y}else{tx_=VW-130-d.oi*84;ty_=FY+s.H+120+(d.oi%2)*40}
    const e=cl(u,0,1),ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,x=lerp(d.x0,tx_,ee),y=lerp(d.y0,ty_,ee)-Math.sin(Math.PI*ee)*60;
    if(u<1){o+=`<circle cx="${x}" cy="${y}" r="${6+2*Math.sin(Math.PI*e)}" fill="${d.kind==='ban'?'#8a5a52':d.kind==='other'?'#6b6864':'#efe8dc'}"/>`;if(u<.25)o+=tx(x,y-12,d.n,10.5,{c:'#fff',op:.8*(1-u/.25)})}
    else if(d.kind==='ours'&&u<1.8){const v=(u-1)/.8;const b=s.B.find(b=>b.g.n===d.n);if(b)o+=`<circle cx="${b.x}" cy="${b.y}" r="${b.r+4+v*22}" fill="none" stroke="#efe8dc" stroke-opacity="${.6*(1-v)}" stroke-width="2"/>`}
    else if(d.kind==='other'){const k=cl((u-1)/.4,0,1);o+=`<circle cx="${tx_}" cy="${ty_}" r="${16*k}" fill="#3a3835"/>`+tx(tx_,ty_+30,d.n,10.5,{c:'#fff',op:.5*k})}});
   const done=s.drops.every(d=>s.t-d.t0>.75);const kk=go(s,'nf',done?1:0,.06);if(kk>.01&&s.A.other.length)o+=tx(VW-90,FY+s.H+82,'Not from our garden',11,{c:'#fff',op:.45*kk,a:'end'})}
  /* a quick ask leaves its row as a drop and lands in the field */
  s._sg.push(['fly',o.length]);const CMv=s.el.dataset.chip||'1',EZ=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  if(s.fly&&CMv==='2'){const f=s.fly,u=cl((s.t-f.t)/CHF['2'],0,1),e=EZ(u),r=f.r,w=r[2],x=lerp(r[0]+w/2,TX+w/2-8,e),y=lerp(r[1]+15,FY+32,e)-Math.sin(Math.PI*e)*36;
   o+=`<path d="${capsule(x-w/2,y-15,w,30)}" fill="#efe8dc" fill-opacity=".92"/>`+tx(x,y+5,QUICK[f.i][0],13,{c:INK})}
  if(s.fly&&CMv==='3'){const f=s.fly,u=cl((s.t-f.t)/CHF['3'],0,1),e=EZ(u),r=f.r,w=lerp(r[2],r[2]*.6,e),x=r[0]+r[2]/2,y=lerp(r[1]+15,FY+s.H-10,e);
   o+=`<path d="${capsule(x-w/2,y-15,w,30)}" fill="#efe8dc" fill-opacity="${.92*(1-Math.max(0,u-.7)/.3)}"/>`;if(u<.6)o+=tx(x,y+5,QUICK[f.i][0],13,{c:INK,op:1-u/.6})}
  /* 8 · merge, for real: the chip and the field are the same glass. a neck grows between them, the chip drains up through it,
     its words travel with the water and settle in the field, then the neck pinches off. nothing grows for show */
  if(s.fly&&CMv==='8'){const f=s.fly,D=CHF['8'],u=cl((s.t-f.t)/D,0,1),r=f.r,E=FY+s.H,cx=r[0]+r[2]/2,yc=r[1],
    ng=EZ(cl(u/.3,0,1)),dr=EZ(cl((u-.2)/.55,0,1)),pin=EZ(cl((u-.72)/.28,0,1)),n=(11*ng)*(1-pin),a_=n+9*ng*(1-pin),b_=n+7*ng*(1-pin),gl=W(.13);
   /* the chip, draining: it loses height from the bottom and narrows toward the neck */
   const ch=30*(1-dr),cw=lerp(r[2],2*b_+2,dr);if(ch>.6)o+=`<path d="${capsule(cx-cw/2,yc,Math.max(cw,1),ch)}" fill="${gl}"/>`;
   /* the neck: concave sides, flaring into both cells so there is no seam */
   if(n>.3){const top=E-1,bot=yc+Math.min(6,ch*.4),mid=(top+bot)/2;o+=`<path d="M${cx-a_},${top}Q${cx-n},${mid} ${cx-b_},${bot}L${cx+b_},${bot}Q${cx+n},${mid} ${cx+a_},${top}Z" fill="${gl}"/>`}
   /* the words ride the water up and land where they will be typed */
   const tw_=mw(f.q,TS),lx=lerp(cx,TX+tw_/2,dr),ly=lerp(yc+20,FY+38,dr),fs=lerp(13,TS,dr);
   const sw_=cl((dr-.45)/.4,0,1),qx=lerp(cx,TX,dr);o+=tx(lx,ly,QUICK[f.i][0],fs,{c:'#fff',op:.85*(1-sw_)})+tx(qx,ly,f.q,fs,{c:'#fff',op:.95*sw_,a:'start'})}
  /* 9 · rise: the chip folds into a small bubble (compact = bubble); small things rise, so it floats straight up with a little sway,
     presses a flat wall into the field's edge, passes through it, and once inside opens back into words (open = normal UI) */
  if(s.fly&&CMv==='9'){const f=s.fly,D=CHF['9'],u=cl((s.t-f.t)/D,0,1),r=f.r,edge=FY+s.H,cp=EZ(cl(u/.22,0,1)),ri=cl((u-.15)/.6,0,1),op_=EZ(cl((u-.78)/.22,0,1));
   const rad=13,x0=r[0]+r[2]/2,tgx=TX+40,y0=r[1]+15,ty=FY+32,y=lerp(y0,ty,Math.pow(ri,1.7)),x=lerp(x0,lerp(x0,tgx,.6),EZ(ri))+Math.sin(ri*11)*4*(1-ri),
     w=op_>0?lerp(2*rad,mw(f.q,TS)+18,op_):lerp(r[2],2*rad,cp),h=op_>0?lerp(2*rad,30,op_):lerp(30,2*rad,cp),idA=(s.uid||'u')+'cra',idB=(s.uid||'u')+'crb';
   const body=`<path d="${capsule((op_>0?lerp(x,TX-9+ (mw(f.q,TS)+18)/2,op_):x)-w/2,y-h/2,w,h)}" fill="#efe8dc" fill-opacity="${1-op_*.9}"/>`;
   o+=body;
   if(cp<1)o+=tx(x,y+5,QUICK[f.i][0],13,{c:INK,op:1-cp})}
  /* 5 · the chip becomes a drop that stretches as it travels: the head leads, the tail catches up, it lands as a bead and spreads into the words */
  if(s.fly&&CMv==='5'){const f=s.fly,u=cl((s.t-f.t)/CHF['5'],0,1),r=f.r,x0=r[0]+r[2]/2,y0=r[1]+15,x1=TX+18,y1=FY+32,P=e=>[lerp(x0,x1,e),lerp(y0,y1,e)-Math.sin(Math.PI*e)*44];
   const hd=EZ(cl(u*1.25,0,1)),tl=EZ(cl(u*1.25-.25,0,1)),rad=lerp(15,8,cl(u*2,0,1))+3*Math.sin(Math.PI*u),sq0=cl(u/.25,0,1);
   if(u<.25){const w=lerp(r[2],30,EZ(sq0));o+=`<path d="${capsule(x0-w/2,y0-15,w,30)}" fill="#efe8dc"/>`+tx(x0,y0+5,QUICK[f.i][0],13,{c:INK,op:1-sq0})}
   else{let d='';for(let q=0;q<=12;q++){const e=lerp(tl,hd,q/12),[px,py]=P(e);d+=(q?'L':'M')+px.toFixed(1)+','+py.toFixed(1)}o+=`<path d="${d}" fill="none" stroke="#efe8dc" stroke-width="${2*rad}" stroke-linecap="round" stroke-linejoin="round"/>`}}
  /* 6 · the chip rounds into a bubble, flies to the field's lower edge, shares a flat wall with it and melts in; the field swells where it lands */
  if(s.fly&&CMv==='6'){const f=s.fly,u=cl((s.t-f.t)/CHF['6'],0,1),r=f.r,x0=r[0]+r[2]/2,y0=r[1]+15,lx=TX+60,edge=FY+s.H,a=EZ(cl(u/.5,0,1)),m=EZ(cl((u-.5)/.5,0,1)),rad=lerp(15,20,a),w=lerp(r[2],2*rad,EZ(cl(u/.2,0,1)));
   const x=lerp(x0,lx,a),y=lerp(y0,edge+rad+4,a)-Math.sin(Math.PI*a)*20-m*(2*rad+4),id=(s.uid||'u')+'chm';
   o+=`<clipPath id="${id}"><rect x="0" y="${edge+1.5}" width="${VW}" height="${VH}"/></clipPath><g clip-path="url(#${id})"><path d="${capsule(x-w/2,y-rad,w,2*rad)}" fill="#efe8dc"/></g>`;
   if(u<.2)o+=tx(x,y+5,QUICK[f.i][0],13,{c:INK,op:1-u/.2})}
  /* 7 · the chip swallows its words and rounds into a bubble, drops into the field and pops; the words float up out of the pop */
  if(s.fly&&CMv==='7'){const f=s.fly,u=cl((s.t-f.t)/CHF['7'],0,1),r=f.r,x0=r[0]+r[2]/2,y0=r[1]+15,x1=TX+40,y1=FY+30,sw=EZ(cl(u/.3,0,1)),tr=EZ(cl((u-.25)/.55,0,1)),pop=cl((u-.82)/.18,0,1);
   const rad=lerp(15,13,sw)*(1+.25*pop),w=lerp(r[2],2*rad,sw),x=lerp(x0,x1,tr),y=lerp(y0,y1,tr)-Math.sin(Math.PI*tr)*60;
   if(pop<1)o+=`<path d="${capsule(x-w/2,y-rad,w,2*rad)}" fill="#efe8dc" fill-opacity="${1-pop}"/>`;if(sw<1)o+=tx(x,y+5,QUICK[f.i][0],13,{c:INK,op:1-sw});
   if(pop>0)for(let q=0;q<9;q++){const an=q/9*TAU+.4,d_=rad+28*EZ(pop);o+=`<circle cx="${x+Math.cos(an)*d_}" cy="${y+Math.sin(an)*d_}" r="${3.2*(1-pop)+.4}" fill="#efe8dc" opacity="${1-pop}"/>`}}
  if(s.fly&&(CMv==='1')){const f=s.fly,u=cl((s.t-f.t)/.62,0,1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,r=f.r,x0=r[0]+r[2]/2,y0=r[1]+15,x1=TX+8,y1=FY+32,
    x=lerp(x0,x1,e),y=lerp(y0,y1,e)-Math.sin(Math.PI*e)*30,mid=Math.sin(Math.PI*u),w=lerp(r[2],14,Math.min(1,u*1.6))*(u>.8?1-(u-.8)*4:1)+0,h=lerp(30,14,Math.min(1,u*1.6))+4*mid;
    o+=`<path d="${capsule(x-w/2,y-h/2,Math.max(w,1),Math.max(h,1))}" fill="#efe8dc" fill-opacity="${.9-.5*Math.max(0,u-.8)*5}"/>`;if(u<.35)o+=tx(x,y+5,QUICK[f.i][0],13,{c:INK,op:1-u/.35})}
  /* the chip, now a drop, swells into one bubble in the field, then divides: one cell per word, sharing walls while they part, each settling into its word */
  if(s.bloom&&s.segs.length&&(CMv==='2'||CMv==='10')){const b_=s.t-s.bloom.t,S=s.segs,X0=S[0].x-8,X1=S[S.length-1].x+S[S.length-1].w+8,cw=s.bloom.r[2],a=EZ(cl(b_/.32,0,1)),y=S[0].y;
   /* the chip stretches to cover the whole sentence, then splits where the words part */
   if(b_<.42){const L=lerp(TX-8,X0,a),Rr=lerp(TX-8+cw,X1,a);o+=`<path d="${capsule(L,y-15,Rr-L,30)}" fill="#efe8dc" fill-opacity="${.92*cl((.42-b_)/.1,0,1)}"/>`;if(a<.6)o+=tx(lerp(TX-8+cw/2,(X0+X1)/2,a),y+5,QUICK[s.bloom.i][0],13,{c:INK,op:1-a/.6})}
   if(b_>.3)S.forEach((q,i)=>{const lv=cl((b_-CHR[CMv][0]-CHR[CMv][1]*i)/CHR[CMv][2],0,1),sp=EZ(cl((b_-.3)/.2,0,1)),pad=lerp(5,0,sp);if(lv<.999)o+=`<path d="${capsule(q.x-(q.pill?0:8)-pad,y-15,q.w+(q.pill?0:16)+2*pad,30)}" fill="#efe8dc" fill-opacity="${.92*(1-lv)}"/>`})}
  if(s.bloom&&s.segs.length&&CMv==='4'){const b_=s.t-s.bloom.t,S=s.segs,r=s.bloom.r,N=S.length;
   /* the chip comes apart where it sits — one drop per word — and the drops rise one after another, each opening into its word */
   S.forEach((q,i)=>{const t0=i*CHR['4'][1],u=cl((b_-t0)/.5,0,1),e=EZ(u),sx=r[0]+r[2]*(i+.5)/N,sy=r[1]+15,tx_=q.x+q.w/2,x=lerp(sx,tx_,e),y=lerp(sy,q.y,e)-Math.sin(Math.PI*e)*40,
     lv=cl((b_-CHR['4'][0]-CHR['4'][1]*i)/CHR['4'][2],0,1),rr0=lerp(9,13,e);if(lv>=.999)return;
     if(lv<.02)o+=`<circle cx="${x}" cy="${y}" r="${rr0}" fill="#efe8dc" fill-opacity=".92"/>`;else{const w=lerp(rr0*2,q.w+(q.pill?0:16),EZ(lv)),h=lerp(rr0*2,30,EZ(lv));o+=`<path d="${capsule(x-w/2,y-h/2,w,h)}" fill="#efe8dc" fill-opacity="${.92*(1-lv)}"/>`}})}
  /* 1 · the drop lands as one bubble, then parts like a drop of water would: the children stay joined by necks that thin and snap,
     each child slides to its word, and then turns INTO that word — a pill word becomes its pill, a plain word sinks into its letters. no ghosts */
  if(s.bloom&&s.segs.length&&CMv==='1'){const b_=s.t-s.bloom.t,x0=TX+8,y0=s.segs[0].y,ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,g=ez(cl(b_/.3,0,1)),sp=ez(cl((b_-.3)/.5,0,1)),CRr=CHR['1'];
   const C=s.segs.map((q,i)=>({q,i})).filter(o_=>o_.q.pill).map(({q,i},ci)=>{const tx_=q.x+q.w/2,d=cl((b_-.3-.05*ci)/.42,0,1),e=ez(d),R0=lerp(7,18,g)*lerp(1,.8,sp);return{x:lerp(x0+12*g,tx_,e),y:y0,r:R0,q,i,lv:cl((b_-CRr[0]-CRr[1]*i)/CRr[2],0,1)}});
   let g_='',txt_='';
   /* necks between neighbours that are still close: they thin as the two part and vanish when they snap */
   for(let i=0;i<C.length-1;i++){const A_=C[i],B_=C[i+1];if(A_.lv>.02||B_.lv>.02)continue;const d=B_.x-A_.x,touch=A_.r+B_.r,k=1-cl((d-touch*.6)/(touch*.32),0,1);if(k<=.05)continue;
    const wst=Math.min(A_.r,B_.r)*.62*k*k,ha=A_.r*.82,hb=B_.r*.82,mx=(A_.x+B_.x)/2;g_+=`<path d="M${A_.x},${y0-ha}Q${mx},${y0-wst} ${B_.x},${y0-hb}L${B_.x},${y0+hb}Q${mx},${y0+wst} ${A_.x},${y0+ha}Z"/>`}
   if(!s.bW)s.bW=[];
   C.forEach(c=>{const pill=!!c.q.pill;
    if(!pill)return;
    if(c.lv>=.999)return;const e=ez(c.lv),w=lerp(2*c.r,c.q.w,e),h=lerp(2*c.r,30,e);
    if(w>.5&&h>.5)g_+=`<path d="${capsule(c.x-w/2,c.y-h/2,w,h)}"/>`;if(c.lv>.45&&c.q.t)txt_+=tx(c.q.x+9,y0+6,c.q.t,TS,{c:INK,op:ez(cl((c.lv-.45)/.55,0,1)),a:'start'})});
   if(g_)o+=`<g fill="#fff" opacity=".9">${g_}</g>`+txt_}
  /* drag over: the page steps back and one big bubble opens in the middle with a +; drop: the bubble fills like a tide, then shrinks into the field as the attachment */
  s._sg.push(['drop',o.length]);if(s.dz&&performance.now()-(s.dzT||0)>300)s.dz=0;if(s.SOLO==='upload'&&!s.dropL){s.dz=1;s.dzT=performance.now()}
  {const dz=s.dzk=cs(s,'dzk_',s.dz?1:0),L=s.dropL,lt=L?s.t-L.t:0;if(dz>.01||L){const ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    /* the field becomes one big bubble; what you drag is a small bubble that presses against it (shared wall), and on drop swells to fill it */
    const EZx=u=>u*u*(3-2*u),FR=s.DROP==='2',grow=L?ez(cl(lt/.55,0,1)):0,fill=L?ez(cl((lt-.55)/.9,0,1)):0,la=L?s.t-(L.la||L.t):0,ok=L?cl((la-1.55)/.8,0,1):0,back=L&&L.ct?ez(cl((s.t-L.ct)/.6,0,1)):0,m=L?1-back:ez(dz),vk=L?1-back:dz;
    const FHh=s.H||64,R=Math.min(VH*.36,320)+(L?0:4*Math.sin(s.t*1.6)),tcx=CX,tcy=VH*.53;
    const w=lerp(FW,2*R,m),h=lerp(FHh,2*R,m),cx=lerp(FX+FW/2,tcx,m),cy=lerp(FY+FHh/2,tcy,m),x0=cx-w/2,y0=cy-h/2,id=U+'dz',ti=cl((m-.6)/.4,0,1);
    if(s.SOLO){}else if(FR){const bid=U+'dzb';o=`<filter id="${bid}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${(16*vk).toFixed(1)}"/></filter><g filter="url(#${bid})">`+o+`</g>`;
     o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#0e0d0c" fill-opacity="${.6*vk}"/>`}
    else o+=`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#100e0c" fill-opacity="${.97*vk}"/>`;
    const BF=FR?'#fff':'#3a3430',BO=FR?.13:1,SOL='#efe8dc',SIK='#1a1816';
    /* the small bubble: follows the cursor while dragging, remembers where it was dropped */
    const kind=L?L.kind:/^image/.test(s.dzType||'')?'img':/pdf|text\/plain/.test(s.dzType||'')?'doc':'img';
    if(!L){s.dbx=lerp(s.dbx??s.px,s.px,.25);s.dby=lerp(s.dby??s.py,s.py,.25)}
    const sx0=L?(L.bx??cx-R*.5):s.dbx,sy0=L?(L.by??cy+R*.35):s.dby,sr0=28*cl((dz-.9)/.1,0,1)*(L||!s.SOLO||performance.now()-(s.dzR||0)<300?1:0);
    const sx=lerp(sx0,cx,grow),sy=lerp(sy0,cy,grow),sr=lerp(sr0,R,grow)*(1+.07*Math.sin(Math.PI*cl(ok*2.2,0,1))*(1-cl(ok*2.2-1,0,1)));
    if(m<.98||back>0){const shp=capsule(x0,y0,w,h);o+=`<clipPath id="${id}"><path d="${shp}"/></clipPath><path d="${shp}" fill="${BF}" fill-opacity="${BO*cl(m*1.6,0,1)}"/>`;
     if(L&&back>0)(L.items||[{url:L.url}]).forEach((it,i)=>{/* each photo rides back with the field and lands where its attachment will sit */const qx=lerp(cx,FX+40+i*150,back),qy=lerp(cy+R*.08,FY+36,back),qr=lerp(R*.24,16,back),qid=U+'dzq'+i,Lu=it.url;o+=Lu?`<clipPath id="${qid}"><circle cx="${qx}" cy="${qy}" r="${qr}"/></clipPath><image href="${Lu}" x="${qx-qr}" y="${qy-qr}" width="${2*qr}" height="${2*qr}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${qid})"/>`:`<circle cx="${qx}" cy="${qy}" r="${qr}" fill="#fff" fill-opacity=".22"/>`})}
    else if(L){/* reading, after the foam-vision Container: the big bubble stays the same frosted glass as while dragging;
       a thin cream ring runs round the outside as the progress, a small pill counts it, and what you dropped floats inside as a glass bubble with two smaller ones */
     const done=ok>0,p=done?1:cl((la-.25)/1.25,0,1),pe=1-Math.pow(1-p,2.2),RR=R+16,C2=2*Math.PI*RR,fl=s.t*.9;
     o+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" fill-opacity=".13"/>`;
     o+=`<circle cx="${cx}" cy="${cy}" r="${RR}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"/>`;
     o+=`<circle cx="${cx}" cy="${cy}" r="${RR}" fill="none" stroke="${SOL}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="${(C2*pe).toFixed(1)} ${C2.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" opacity="${1-back}"/>`;
     /* what you dropped: one glass cell per photo, packed together (shared walls), flown in from where you let go; no outlines, no extra bubbles */
     const IT=L.items||[{url:null}],n=IT.length,g_=EZx(grow),base=R*(n===1?.3:.36/Math.sqrt(n)*1.05);
     /* organic packing: each photo its own size, pulled to the middle, pushing its neighbours away until they share a wall */
     IT.forEach((it,i)=>{if(it.px==null){const a_=i*2.4;it.px=cx+Math.cos(a_)*base*.6;it.py=cy+R*.06+Math.sin(a_)*base*.6;it.t0=it.t0??L.t;it.fx=it.bx??sx0;it.fy=it.by??sy0}it.tr=base*(.82+.36*hash((it.name||'x')+i))*EZx(cl((s.t-it.t0)/.5,0,1))});
     for(let k=0;k<4;k++){IT.forEach(it=>{it.px+=(cx-it.px)*.03;it.py+=(cy+R*.06-it.py)*.03});for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const A_=IT[i],B_=IT[j],dx=B_.px-A_.px,dy=B_.py-A_.py,d=Math.hypot(dx,dy)||.1,w_=(A_.tr+B_.tr)*.9;if(d<w_){const f=(w_-d)/d*.25;A_.px-=dx*f;A_.py-=dy*f;B_.px+=dx*f;B_.py+=dy*f}}}
     const cells=IT.map((it,i)=>{const e_=EZx(cl((s.t-it.t0)/.55,0,1)),bob=Math.sin(fl+i*1.7)*1.4;return{x:lerp(it.fx,it.px,e_),y:lerp(it.fy,it.py,e_)+bob,r:Math.max(1,lerp(22,it.tr,e_))*(done?1+.04*Math.sin(Math.PI*cl(ok*2.2,0,1)):1),it}});
     if(n>1)foam(cells,2.4);cells.forEach((c,i)=>{const d_=n>1&&c._d?c._d:capsule(c.x-c.r,c.y-c.r,2*c.r,2*c.r),gid=U+'dzg'+i;
      if(c.it.url)o+=`<clipPath id="${gid}"><path d="${d_}"/></clipPath><image href="${c.it.url}" x="${c.x-c.r*1.1}" y="${c.y-c.r*1.1}" width="${2.2*c.r}" height="${2.2*c.r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${gid})" opacity="${(1-back).toFixed(2)}"/>`;
      else{o+=`<path d="${d_}" fill="#fff" fill-opacity=".16"/>`;const k=c.r/28;o+=`<g transform="translate(${c.x},${c.y}) scale(${Math.min(k,1.8)})" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85">`+(kind==='link'?`<path d="M-2,4l-2,2a4,4 0 0 1-5.6-5.6l3-3a4,4 0 0 1 5.6,0M2,-4l2,-2a4,4 0 0 1 5.6,5.6l-3,3a4,4 0 0 1-5.6,0"/>`:`<rect x="-9" y="-7" width="18" height="14" rx="3"/><circle cx="-3" cy="-2" r="1.6"/><path d="M-9,5l5-5l4,4l3-3l6,6"/>`)+`</g>`}});
     /* count pill and its word */
     const pct=Math.round(pe*100),lw=done?54:mw(pct+'%',13)+20,ty_=cy-R*.62;o+=`<path d="${capsule(cx-lw/2,ty_-14,lw,26)}" fill="${SOL}" opacity="${1-back}"/>`;
     if(done){const a0=[cx-6,ty_],a1=[cx-1.5,ty_+4.5],a2=[cx+7,ty_-5],cp=EZx(cl(ok*2,0,1));o+=`<path d="M${a0[0]},${a0[1]}L${a1[0]},${a1[1]}L${a2[0]},${a2[1]}" fill="none" stroke="${SIK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${(26*cp).toFixed(1)} 26" opacity="${1-back}"/>`}
     else o+=tx(cx,ty_+4.5,pct+'%',13,{c:SIK,op:1-back});
     o+=tx(cx,ty_+32,done?(n>1?n+' LABELS READ':'LABEL READ'):(n>1?'READING '+n+' PHOTOS':'READING YOUR LABEL'),10.5,{c:'#fff',op:.55*(1-back)});
     /* wait for the person: add another photo, or say it's done */
     {const bo=cl((lt-.6)/.4,0,1)*(1-back),by_=cy+R*.66,dw=done?118:0;s.dzAdd=null;s.dzDone=null;if(bo>.02){
       const ah=s.dzHv==='add',ax=cx-(done?66:0),ar=22+(ah?3:0);o+=`<circle cx="${ax}" cy="${by_}" r="${ar}" fill="#fff" fill-opacity="${(ah?.24:.15)*bo}"/><path d="M${ax-7},${by_}H${ax+7}M${ax},${by_-7}V${by_+7}" stroke="#fff" stroke-opacity="${.9*bo}" stroke-width="1.6" stroke-linecap="round"/>`;s.dzAdd=[ax-ar,by_-ar,2*ar,2*ar];
       if(done){const dh=s.dzHv==='done',dx_=cx-6,dwid=96+(dh?6:0);o+=`<path d="${capsule(dx_-(dh?3:0),by_-20,dwid,40)}" fill="${SOL}" opacity="${bo}"/>`+tx(dx_+dwid/2-(dh?3:0),by_+5,'Done',14,{c:SIK,op:bo});s.dzDone=[dx_,by_-20,dwid,40]}}}
     /* done: the ring closes and lets go of a ring of drops */
     if(done){const sp_=EZx(cl(ok*1.6,0,1));if(sp_<1)for(let q=0;q<14;q++){const an=q/14*TAU,d_=RR+4+40*sp_;o+=`<circle cx="${cx+Math.cos(an)*d_}" cy="${cy+Math.sin(an)*d_}" r="${2.6*(1-sp_)+.3}" fill="${SOL}" opacity="${(1-sp_)*.85}"/>`}}}
    else{/* settled: big bubble + small bubble as two foam cells */
     const cells=[{x:cx,y:cy,r:R},{x:sx,y:sy,r:Math.max(.5,sr)}],inside=L||Math.hypot(sx-cx,sy-cy)<R-sr*.35;if(inside){cells[0]._d=capsule(cx-R,cy-R,2*R,2*R);cells[1]._d=capsule(sx-sr,sy-sr,2*sr,2*sr)}else foam(cells,3);
     o+=`<clipPath id="${id}"><path d="${cells[0]._d}"/></clipPath><path d="${cells[0]._d}" fill="${BF}" fill-opacity="${BO*(1-grow)}"/>`;
     if(sr>.6){const sid=U+'dzs';o+=`<clipPath id="${sid}"><path d="${cells[1]._d}"/></clipPath><path d="${cells[1]._d}" fill="${SOL}"/>`;
      /* icon inside the small bubble */
      const io=L?1-cl(fill*1.6,0,1):ti;const ic=io;
      if(ic>.02){const k=sr/28;o+=`<g transform="translate(${sx},${sy}) scale(${Math.min(k,1.6)})" stroke="${SIK}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${io.toFixed(2)}">`+
       (kind==='link'?`<path d="M-2,4l-2,2a4,4 0 0 1-5.6-5.6l3-3a4,4 0 0 1 5.6,0M2,-4l2,-2a4,4 0 0 1 5.6,5.6l-3,3a4,4 0 0 1-5.6,0"/>`:kind==='doc'?`<path d="M-6,-9h8l5,5v13h-13zM2,-9v5h5"/>`:`<rect x="-9" y="-7" width="18" height="14" rx="3"/><circle cx="-3" cy="-2" r="1.6"/><path d="M-9,5l5-5l4,4l3-3l6,6"/>`)+`</g>`}
      /* reading: a soft band rises through what you dropped */
      if(L&&fill>0&&fill<1){const top=cy+R-2*R*fill;let d=`M${cx-R},${cy+R}`;for(let x=-R;x<=R;x+=6)d+=`L${cx+x},${top+Math.sin(x/22+s.t*3)*6}`;d+=`L${cx+R},${cy+R}Z`;o+=`<g clip-path="url(#${sid})"><path d="${d}" fill="${SIK}" fill-opacity=".07"/></g>`}
      /* done: a check draws itself, the bubble takes one breath, and a ring of drops flies off its skin */
      if(L&&ok>0&&back<1){const cp=ez(cl(ok*1.7,0,1)),cs_=Math.min(R*.22,58),a0=[sx-cs_,sy+cs_*.05],a1=[sx-cs_*.3,sy+cs_*.62],a2=[sx+cs_,sy-cs_*.55],l1=Math.hypot(a1[0]-a0[0],a1[1]-a0[1]),l2=Math.hypot(a2[0]-a1[0],a2[1]-a1[1]),tot=l1+l2;
       o+=`<path d="M${a0[0]},${a0[1]}L${a1[0]},${a1[1]}L${a2[0]},${a2[1]}" fill="none" stroke="${SIK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${(tot*cp).toFixed(1)} ${tot}" opacity="${1-back}"/>`;
       const sp_=ez(cl(ok*1.6,0,1));if(sp_<1)for(let q=0;q<12;q++){const an=q/12*TAU+.3*Math.sin(q*7.1),d_=sr+8+70*sp_*(.7+.3*Math.sin(q*3.3)),rr_=(4+3*Math.abs(Math.sin(q*5.7)))*(1-sp_);if(rr_>.3)o+=`<circle cx="${sx+Math.cos(an)*d_}" cy="${sy+Math.sin(an)*d_}" r="${rr_}" fill="${SOL}" opacity="${(1-sp_)*.9}"/>`}}}}
    /* words: what this is (top) and what it takes (bottom), set like the rest of the page */
    const tw_=L?0:ti*(1-grow);
    if(tw_>.01){o+=tx(cx,cy-R*.52,'Drop it in, we read the label',20,{c:'#f3ede4',op:tw_,w:300})+tx(cx,cy+R*.64,'label photos · screenshots · product pages',12,{c:'#fff',op:.45*tw_})}
    if(false&&L&&grow>.5&&back<.3){const q=cl((grow-.5)*2,0,1)*(1-back/.3);o+=`<path d="${capsule(cx-80,cy+R-58,160,30)}" fill="#0e0d0c" fill-opacity="${.55*q}"/>`+tx(cx,cy+R-38,fill<1?(L.link?'Reading '+L.link:'Reading the label'):(L.link?'Page read':'Label read'),12,{c:'#fff',op:.9*q})}}}
  s._sg.push(['spec',o.length]);if(s.spec)o+=COMP.Garden.specView(s);
   if(s.SOLO){const K=SOLOK[s.SOLO]||[],G=s._sg.concat([['end',o.length]]);let r='';for(let i=0;i<G.length-1;i++)if(K.includes(G[i][0]))r+=o.slice(G[i][1],G[i+1][1]);return r}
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
