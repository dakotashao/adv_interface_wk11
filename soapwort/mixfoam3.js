/* Mixer · pull a bubble — foam version.
   Base: COMP.MixA (build.js) unchanged: same formula maths, gesture, hover veil, selected fill, labels, sounds.
   Added: the share you move travels as small bubbles (Gather), packs on the receiving cell like
   Mixing your bottle, then merges in (Merge: small empties into big). Walls open and close while it settles (Breathe). */
{
const {COMP,mount,foam,relax,clampRect,tx,SND,imgOf,calm,hit}=window.SW;
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const W=a=>`rgba(255,255,255,${a})`,INK='#141413';
const go=(o,k,t,a=.18)=>{o[k]=o[k]==null?t:lerp(o[k],t,a);return o[k]};
const F0=[['Soapwort','herb',30],['Sea kelp','tide',25],['Kaolin','clay',20],['Rose','bloom',15],['Calendula','herb',10]];
const CAP=40,FLO=5;
function setShare(P,i,v){v=cl(v,FLO,CAP);const others=P.reduce((a,p,j)=>j===i?a:a+p,0),rest=100-v;let out=P.map((p,j)=>j===i?v:p/others*rest);
 for(let it=0;it<6;it++){const lo=out.reduce((a,p,j)=>j!==i&&p<FLO?a+FLO-p:a,0);if(lo<1e-6)break;const ab=out.map((p,j)=>j!==i&&p>FLO?p-FLO:0),as=ab.reduce((a,b)=>a+b,0);out=out.map((p,j)=>j===i?p:p<FLO?FLO:p-lo*ab[j]/as)}return out}
const fImg=(f,i)=>imgOf(f[1],i+2);
const capLine=(s,x,y,a='middle')=>{const o=go(s,'capO',s.over>0?1:0,.12);return o>.02?tx(x,y,"That's as far as this one goes.",13,{c:'#fff',op:.6*o,a}):''};
/* same grey pure.js gives a cell, so a small bubble leaves in its parent's colour */
const fam=f=>/herb|cos_p/.test(f)?'herb':/tide|cos_s/.test(f)?'tide':/clay|cos_t/.test(f)?'clay':/bloom|cos_f/.test(f)?'bloom':'foam';
const AL={herb:.26,tide:.18,clay:.11,bloom:.34,foam:.2};
const hs=s=>{let n=0;for(const c of s)n=(n*31+c.charCodeAt(0))%997;return n};
const grey=(s,i)=>{if(i===s.act)return .94;const img=fImg(F0[i],i),veil=i===s.hv?.22:.4;const al=img?AL[fam(img)]+(hs(img)%3)*.035:AL[F0[i][1]]+(i%3)*.035; /* without photos: the family grey */return al*(1-veil)};
const R=p=>150*Math.sqrt(Math.max(0,p)/100);



/* v3: the one that grows stays a cell; the ones that give are taken apart into small bubbles that flow to it and are swallowed.
   Pull down and it turns around. Let go: what is still loose fuses back into its own cell. */
const U=.2;
const TINT=[[178,170,190],[150,170,148],[196,182,166],[214,160,165],[226,190,120]]; // Soapwort, Sea kelp, Kaolin, Rose, Calendula · muted            // much smaller bubbles, wide spread of sizes (Kohei Nawa · Foam)
COMP.MixF={w:520,h:440,init(s){s.P=F0.map(f=>f[2]);s.drag=-1;s.act=0;s.hv=-1;s.over=0;
  s.B=F0.map((f,i)=>({x:260+Math.cos(i*1.3)*60,y:205+Math.sin(i*1.3)*50,r:30,lr:30,f,i}));
  s.S=s.P.slice();s.solid=F0.map(()=>true);s.T=[];s.dir=0},
 move(s){if(s.drag>=0){const raw=s.p0+(s.y0-s.py)*.22;s.over=Math.max(0,raw-CAP);const v=cl(raw,FLO,CAP),before=Math.round(s.P[s.drag]);s.P=setShare(s.P,s.drag,v);
   const d=Math.sign(Math.round((s.P[s.drag]-s.p0)*4));if(d&&d!==s.dir){s.dir=d;F0.forEach((_,i)=>setSolid(s,i,d>0?i===s.drag:i!==s.drag))}
   if(Math.round(s.P[s.drag])!==before)SND.tick()}
  else s.hv=hit(s.B,s.px,s.py);s.el.style.cursor=s.drag>=0||s.hv>=0?'ns-resize':''},
 down(s){const i=hit(s.B,s.px,s.py);if(i<0)return;s.drag=i;s.act=i;s.y0=s.py;s.p0=s.P[i];s.dir=0;SND.drop(s.B[i].r)},
 up(s){if(s.drag>=0){SND.pop(20);F0.forEach((_,i)=>setSolid(s,i,true))}s.drag=-1;s.over=0;s.dir=0},leave(s){s.hv=-1},
 step(s,dt){
  // layout: same as MixA, each place sized by its share
  s.B.forEach((b,i)=>{let t=R(s.P[i]);if(i===s.drag)t-=Math.min(s.over*.5,7);b.lr=calm(b,'lr',t,.07,.6)});
  const L=s.B.map(b=>({x:b.x,y:b.y,r:b.lr,vx:b.vx,vy:b.vy,dr:b.dr}));for(let k=0;k<3;k++)relax(L,{grav:.02,cx:260,cy:205,ov:.9});clampRect(L,10,510,10,390);
  s.B.forEach((b,i)=>{b.x=L[i].x;b.y=L[i].y;b.vx=L[i].vx;b.vy=L[i].vy;b.dr=L[i].dr});
  // loose bubbles: a giving group keeps only what it still owns; the rest are handed to cells that are owed
  const own=F0.map((_,i)=>s.T.filter(t=>t.g===i));
  for(let n=0;n<8;n++){
   const owed=F0.map((_,i)=>s.solid[i]?s.P[i]-s.S[i]-own[i].length*U:0);
   const to=owed.indexOf(Math.max(...owed));if(owed[to]<U*.5)break;
   const fr=F0.findIndex((_,i)=>!s.solid[i]&&own[i].length*U>s.P[i]+U*.5);if(fr<0)break;
   const T=s.B[to];let best=null,bd=1e9;for(const t of own[fr]){const q=Math.hypot(t.x-T.x,t.y-T.y);if(q<bd){bd=q;best=t}}
   own[fr].splice(own[fr].indexOf(best),1);own[to].push(best);best.pg=best.g;best.g=to;best.ct=0}
  for(const t of s.T){t.ct+=dt;const b=s.B[t.g];
   if(s.solid[t.g]){t.ax=b.x;t.ay=b.y;t.k=.05}else{t.ax=b.x+t.ox*b.lr*.75;t.ay=b.y+t.oy*b.lr*.75;t.k=.015}
   t.r=lerp(t.r,t.tr,.3)}
  for(let k=0;k<2;k++){for(const t of s.T){t.x+=(t.ax-t.x)*t.k;t.y+=(t.ay-t.y)*t.k}
   relax(s.T.concat(s.B.filter((b,i)=>s.solid[i]&&b.r>2).map(b=>({x:b.x,y:b.y,r:b.r,pin:1}))),{ov:.93})}
  // a cell swallows its bubbles when they reach it
  for(const t of s.T){const b=s.B[t.g];if(s.solid[t.g]&&Math.hypot(t.x-b.x,t.y-b.y)<b.r+t.r*.35){t.dead=1;s.S[t.g]+=U}}
  s.T=s.T.filter(t=>!t.dead);
  s.B.forEach((b,i)=>{const tgt=s.solid[i]?R(Math.min(s.S[i],s.P[i])):0;b.r=calm(b,'r',tgt,.09,.6)});
  // a cell that has nothing left loose takes its exact share
  s.B.forEach((b,i)=>{if(s.solid[i]&&!s.T.some(t=>t.g===i)&&s.drag<0)s.S[i]=s.P[i]})},
 draw(s){const a=s.act;
  const C=[];s.B.forEach((b,i)=>{if(b.r<1)return;C.push(i===a?{...b,fill:W(.94)}:{...b,img:fImg(b.f,i),fill:W((AL[b.f[1]]+(i%3)*.035).toFixed(3)),veil:i===s.hv?.22:.4,veilC:'#000'})});
  s.T.forEach(t=>{const k=cl(t.ct/.3,0,1),toSel=t.g===a&&s.solid[t.g];
   // loose foam is lighter and lets light through: small bubbles brightest, alpha varies bubble to bubble
   const loose=(window.MIXMODE||'c')==='b'?Math.min(.6,grey(s,t.pg)*1.6+.08)+t.j:.08+t.a+.3*Math.pow(1-cl(t.tr/R(U*4),0,1),2);
   const c=toSel?lerp(loose,.94,cl((t.ct-.05)/.35,0,1)):loose;C.push({x:t.x,y:t.y,r:t.r,fill:W(Math.min(.95,Math.max(.03,c)).toFixed(3))})});
  const MM=window.MIXMODE||'ink',nB=C.length-s.T.length;let o;
  if(MM==='walls')o=foam(C,s.T.length?1.5:3);
  else{o=foam(C.slice(0,nB),3);let defs='',g='';
   s.T.forEach((t,i)=>{const sz=1-cl(t.tr/R(U*4),0,1),k=cl(t.ct/.35,0,1),toSel=t.g===a&&s.solid[t.g],moving=t.g!==t.pg,r=Math.max(.3,t.r*1.08);let f;
    const sel=toSel?cl((t.ct-.05)/.35,0,1):0;
    if(MM==='ink'){f=`rgba(236,228,216,${(.1+t.a*.8+.22*sz*sz).toFixed(3)})`}                    // the system's own ink, see-through
    else if(MM==='tint'){const c=TINT[t.pg],d=TINT[t.g],m=[0,1,2].map(j=>Math.round(lerp(c[j],d[j],k)));f=`rgba(${m},${(.22+t.a+.2*sz).toFixed(3)})`} // each ingredient keeps a muted colour of its own
    else if(MM==='film'){f='url(#film)'}                                                         // light passes the middle, gathers on the rim
    else if(MM==='cloud'){f=`rgba(133,124,114,${(.35+t.a+.25*sz).toFixed(3)})`}                 // hover grey, softened
    else if(MM==='lime'){f=moving?`rgba(220,228,140,${(.25+t.a+.25*sz).toFixed(3)})`:`rgba(133,124,114,${(.28+t.a*.8).toFixed(3)})`} // what is moving is lit
    if(sel>0&&MM!=='film')f=f.replace(/rgba\(([^)]*),([\d.]+)\)/,(_,c,al)=>`rgba(${c},${(+al+(0.94-al)*sel).toFixed(3)})`);
    g+=`<circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}"${MM==='film'&&sel>0?` opacity="${(1-sel).toFixed(2)}"`:''}/>`});
   if(MM==='film')defs+='<radialGradient id="film" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#ece4d8" stop-opacity=".04"/><stop offset=".72" stop-color="#ece4d8" stop-opacity=".1"/><stop offset=".93" stop-color="#ece4d8" stop-opacity=".5"/><stop offset="1" stop-color="#ece4d8" stop-opacity=".12"/></radialGradient>';
   if(MM==='cloud')defs+='<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>';
   o+=(defs?`<defs>${defs}</defs>`:'')+`<g${MM==='cloud'?' filter="url(#soft)"':''}>${g}</g>`}
  s.B.forEach((b,i)=>{const lo=go(b,'lo',s.solid[i]?cl(b.r/Math.max(1,b.lr),0,1):0,.25);if(lo<.03)return;const c=i===a?INK:'#fff',z=Math.max(b.r,24)/60;o+=`<g opacity="${lo.toFixed(2)}">`+tx(b.x,b.y+z*6,Math.round(s.P[i])+'%',Math.max(14,26*z),{c,w:300})+tx(b.x,b.y+z*6+Math.max(12,15*z),b.f[0],Math.max(10,11*z),{c,op:.7})+'</g>'});
  // loose groups still say how much they hold
  const LB=window.MIXLBL||'row';
  if(LB==='edge')F0.forEach((f,i)=>{if(s.solid[i])return;const g=s.T.filter(t=>t.g===i);if(!g.length)return;
    let cx=0,cy=0;g.forEach(t=>{cx+=t.x;cy+=t.y});cx/=g.length;cy/=g.length;let rr=0;g.forEach(t=>{rr=Math.max(rr,Math.hypot(t.x-cx,t.y-cy)+t.r)});
    const a=Math.atan2(cy-205,cx-260),lx=cx+Math.cos(a)*(rr+16),ly=cy+Math.sin(a)*(rr+16);
    const L=go(s.B[i],'lbx',lx,.2),M=go(s.B[i],'lby',ly,.2),an=Math.cos(a)>.35?'start':Math.cos(a)<-.35?'end':'middle';
    o+=tx(L,M,Math.round(s.P[i])+'%',15,{c:'#fff',w:400,a:an})+tx(L,M+13,f[0],10,{c:'#fff',op:.6,a:an})});
  if(LB==='row'&&s.T.length){const w=96;F0.forEach((f,i)=>{const x=260-w*2+w*i,on=i===a;o+=tx(x,392,Math.round(s.P[i])+'%',15,{c:'#fff',w:on?500:300,op:on?1:.75})+tx(x,406,f[0],10,{c:'#fff',op:.55})})}
  return o+capLine(s,260,425)}};

function setSolid(s,i,on){if(s.solid[i]===on)return;const b=s.B[i];s.solid[i]=on;
 if(on){s.S[i]=0;return}     // its loose bubbles now head home and are swallowed
 // take the cell apart: uneven bubbles, same air
 const n=Math.round(s.S[i]/U);if(n<1){s.S[i]=0;return}
 const w=Array.from({length:n},()=>Math.pow(Math.random(),4)*7+.07),m=w.reduce((x,y)=>x+y,0)/n;
 w.forEach(v=>{const tr=R(U)*Math.sqrt(v/m);let ox,oy;do{ox=Math.random()*2-1;oy=Math.random()*2-1}while(ox*ox+oy*oy>1);
  s.T.push({x:b.x+ox*Math.max(1,b.r-tr)*.9,y:b.y+oy*Math.max(1,b.r-tr)*.9,r:tr*.6,tr,g:i,pg:i,ct:1,ox,oy,j:(Math.random()-.5)*.05,a:Math.random()*.2})});
 s.S[i]=0;b.r=0}
}
