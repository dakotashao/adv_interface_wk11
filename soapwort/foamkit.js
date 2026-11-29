/* foamkit: a group of rows is one foam. Each row is a bubble stretched into a capsule; neighbours share a curved wall;
   a soft hull wraps the group. Satellites are small bubbles that belong to one row and share a wall with its end. */
(function(){
const NS='http://www.w3.org/2000/svg';
const W=a=>`rgba(255,255,255,${a})`,INK='#141413',lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sp=x=>({x,v:0}),step=(s,t,k=.07,d=.6)=>{s.v=(s.v+(t-s.x)*k)*d;s.x+=s.v};
function el(tag,a,p){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
const IC={leaf:'M4.5 15.5C4.5 8.5 9 4.5 16 4.5c0 7-4 11-11 11zM4.5 15.5l6-6',moon:'M15.5 12.2A6 6 0 0 1 7.8 4.5a6 6 0 1 0 7.7 7.7z',box:'M4 6.5h12v9H4zM4 6.5l2-2.5h8l2 2.5',drop:'M10 3.5C14 8 14.5 11 14.5 12.5a4.5 4.5 0 0 1-9 0C5.5 11 6 8 10 3.5z',user:'M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4.5 16.5c.8-2.8 3-4.3 5.5-4.3s4.7 1.5 5.5 4.3',share:'M10 3.5v9M6.5 7 10 3.5 13.5 7M5 10.5v5h10v-5',pause:'M7 5v10M13 5v10',link:'M8.5 11.5l3-3M7 13.5a2.5 2.5 0 0 1 0-3.5l1.5-1.5M13 6.5a2.5 2.5 0 0 1 0 3.5l-1.5 1.5',gift:'M4 8.5h12v3H4zM5 11.5h10v5H5zM10 8.5v8M10 8.5C8 8.5 6.5 6 8 5s2 3.5 2 3.5c0 0 .5-4.5 2-3.5s0 3.5-2 3.5',pen:'M12.5 4.5l3 3L8 15H5v-3z',sort:'M4 6h12M4 10h8M4 14h4',grid:'M4 4.5h4.5V9H4zM11.5 4.5H16V9h-4.5zM4 11h4.5v4.5H4zM11.5 11H16v4.5h-4.5z'};
const CH='M1 1l5 5-5 5';
function clipHP(P,nx,ny,d){const o=[];for(let k=0;k<P.length;k++){const A=P[k],B=P[(k+1)%P.length],fa=nx*A[0]+ny*A[1]-d,fb=nx*B[0]+ny*B[1]-d;if(fa<=0)o.push(A);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}return o}
function smooth(p){if(p.length<3)return '';const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let d='M'+m(p[p.length-1],p[0]).map(v=>v.toFixed(1)).join(',');for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];d+=`Q${p[i][0].toFixed(1)},${p[i][1].toFixed(1)} ${m(p[i],q).map(v=>v.toFixed(1)).join(',')}`}return d}
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))}
/* circle at (0,cy) clipped by vertical neighbours' radical planes, then stretched into a capsule of half-flat-width m around cx */
function rowPoly(it,list,ins,m,cx){const r=Math.max(1,it.r.x-ins),cy=it.cy.x;let P=[];for(let k=0;k<56;k++){const t=k/56*Math.PI*2;P.push([r*Math.cos(t),cy+r*Math.sin(t)])}
 list.forEach(b=>{if(b===it||b.r.x<.5||P.length<3)return;const by=b.cy.x,br=b.r.x;if(Math.abs(by-cy)>it.r.x+br)return;const ny=2*(by-cy),nl=Math.abs(ny)||1,d=(by*by-br*br)-(cy*cy-it.r.x*it.r.x);P=clipHP(P,0,ny,d-ins*nl)});
 const o=[];for(let k=0;k<P.length;k++){const A=P[k],B=P[(k+1)%P.length];o.push([cx+A[0]+(A[0]<0?-m:m),A[1]]);if((A[0]<0)!==(B[0]<0)){const t=(0-A[0])/(B[0]-A[0]),y=A[1]+(B[1]-A[1])*t;if(A[0]<0)o.push([cx-m,y],[cx+m,y]);else o.push([cx+m,y],[cx-m,y])}}return o}
function circ(x,y,r,others,ins){let P=[];for(let k=0;k<48;k++){const t=k/48*Math.PI*2;P.push([x+(r-ins)*Math.cos(t),y+(r-ins)*Math.sin(t)])}others.forEach(o=>{const dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);if(d>=r+o.r||d<.01)return;P=clipHP(P,dx/d,dy/d,(x*dx+y*dy)/d+(d*d+r*r-o.r*o.r)/(2*d)-ins)});return P}

window.Foam=function(svg,cfg){
 const defs=el('defs',{},svg),bags=el('g',{},svg),cells=el('g',{},svg),labs=el('g',{'pointer-events':'none'},svg);
 const S={hovered:null,pressed:null,selected:cfg.selected||null,open:cfg.open??1,openT:0,satOpen:null,expand:null,ALL:[],G:[]};
 const ACC=cfg.accent||W(.94);
 cfg.groups.forEach((g0,gi)=>{const g={...g0,list:[]};g.bag=el('path',{fill:cfg.bagFill||W(cfg.bag??.07)},bags);if(g.h){g.ht=el('text',{'font-size':10.5,'font-weight':500,'letter-spacing':'.84',fill:W(.55)},labs);g.ht.textContent=g.h.toUpperCase()}
  const add=(d,sub,parent)=>{const it={...d,g,sub:!!sub,parent,rs:d.r,idx:S.ALL.length};it.r0=sub?16:(d.b?27:22);it.r=sp(0);it.cy=sp(0);it.sel=sp(0);
   it.cell=el('path',{fill:W(.14),class:'hit',style:'cursor:pointer'},cells);it.slp=el('path',{fill:ACC,'pointer-events':'none'},cells);
   it.lab=el('g',{},labs);it.t1=el('text',{'font-size':sub?13.5:15,fill:d.danger?'#ffb4a8':'#fff'},it.lab);it.t1.textContent=d.a;if(d.b){it.t2=el('text',{'font-size':12,fill:'#fff','fill-opacity':.6},it.lab);it.t2.textContent=d.b}
   if(d.lead){if(d.lead.img){const id='fk'+Math.random().toString(36).slice(2,7);it.lc=el('circle',{},el('clipPath',{id},defs));it.li=el('image',{href:d.lead.img,preserveAspectRatio:'xMidYMid slice','clip-path':`url(#${id})`},it.lab)}
    else if(d.lead.av){it.lb=el('circle',{fill:W(.92)},it.lab);it.lt=el('text',{'font-size':14,'font-weight':500,fill:INK,'text-anchor':'middle'},it.lab);it.lt.textContent=d.lead.av}
    else{it.lb=el('circle',{fill:W(.16)},it.lab);it.lp=el('path',{d:IC[d.lead.ic],fill:'none',stroke:'#fff','stroke-width':1.3,'stroke-linecap':'round','stroke-linejoin':'round'},it.lab)}}
   if(sub)it.dot=el('circle',{r:3,fill:'#fff'},it.lab);
   const R=it.rs;if(R){if(R.t==='text'){it.rt=el('text',{'font-size':13,fill:'#fff','fill-opacity':.6,'text-anchor':'end'},it.lab);it.rt.textContent=R.v}
    if(R.t==='chev'||R.t==='badge')it.rc=el('path',{d:CH,fill:'none',stroke:'#fff','stroke-opacity':.55,'stroke-width':1.6,'stroke-linecap':'round','stroke-linejoin':'round'},it.lab);
    if(R.t==='badge'){it.bc=el('circle',{r:10,fill:W(.94)},it.lab);it.bt=el('text',{'font-size':11,'font-weight':600,fill:INK,'text-anchor':'middle'},it.lab);it.bt.textContent=R.v}
    if(R.t==='key'){it.rt=el('text',{'font-size':12,fill:'#fff','fill-opacity':.45,'text-anchor':'end'},it.lab);it.rt.textContent=R.v}
    if(R.t==='toggle'){it.on=sp(R.on?1:0);it.onv=!!R.on;it.tg=el('rect',{width:46,height:28,rx:14},it.lab);it.tk=el('circle',{r:11},it.lab)}
    if(R.t==='check')it.rk=el('path',{d:'M1 5l3.5 3.5L11 1',fill:'none',stroke:'#fff','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'},it.lab)}
   if(d.sat){it.sats=d.sat.map(s=>{const o={a:s.a||s,ic:s.ic,r:sp(0)};o.cell=el('path',{fill:W(.18),class:'hit',style:'cursor:pointer'},cells);o.lab=el('g',{'pointer-events':'none'},labs);
     if(o.ic)o.p=el('path',{d:IC[o.ic],fill:'none',stroke:'#fff','stroke-width':1.3,'stroke-linecap':'round','stroke-linejoin':'round'},o.lab);o.t=el('text',{'font-size':11,fill:'#fff','text-anchor':'middle'},o.lab);o.t.textContent=o.a;
     o.cell.addEventListener('pointerenter',()=>o.hv=1);o.cell.addEventListener('pointerleave',()=>o.hv=0);o.cell.addEventListener('click',()=>{cfg.onSat&&cfg.onSat(it,o)});return o})}
   it.cell.addEventListener('pointerenter',()=>{S.hovered=it;if(it.sats)S.satOpen=it;else if(S.satOpen&&S.satOpen.g===g&&!cfg.satSticky)S.satOpen=null});
   it.cell.addEventListener('pointerleave',()=>{if(S.hovered===it)S.hovered=null;if(S.pressed===it)S.pressed=null});
   it.cell.addEventListener('pointerdown',()=>S.pressed=it);
   it.cell.addEventListener('pointerup',()=>{if(S.pressed!==it)return;S.pressed=null;if(it.exp){S.expand=S.expand===it?null:it;return}if(it.tg){it.onv=!it.onv;cfg.onToggle&&cfg.onToggle(it);return}if(it.sats){S.satOpen=S.satOpen===it?null:it;return}if(it.sub)return;if(cfg.selectable!==false)S.selected=it.k;cfg.onPick&&cfg.onPick(it)});
   S.ALL.push(it);g.list.push(it);return it};
  g.items.forEach(d=>{const it=add(d);if(d.exp)d.exp.forEach((s,j)=>add({k:d.k+'s'+j,a:s},1,it))});S.G.push(g)});
 const OVER=.84,PAD=cfg.pad??5;S.mw=sp(cfg.width);S.tw=cfg.width;S.x0=sp(cfg.x0);S.tx0=cfg.x0;let X0=cfg.x0,MW=cfg.width;
 S.frame=function(dt=1/60){step(S.mw,S.tw,.07,.62);step(S.x0,S.tx0,.07,.62);MW=S.mw.x;X0=S.x0.x;const TA=clamp((MW-70)/90,0,1);S.openT=lerp(S.openT,S.open?1:0,S.open?.09:.16);
  S.ALL.forEach(it=>{let r=it.r0;if(it.sub&&S.expand!==it.parent)r=0;
   if(cfg.cascade){const k=clamp(S.openT*1.6-it.idx*.08,0,1);r*=k}
   if(S.hovered===it&&r>1)r+=cfg.hoverGrow??6;if(S.pressed===it)r*=.9;step(it.r,r);step(it.sel,S.selected===it.k?1:0,.08,.6);
   if(it.sats)it.sats.forEach((o,j)=>step(o.r,S.satOpen===it&&S.openT>.5?(o.hv?26:23):0,.08,.6))});
  let y=cfg.top;const first=S.G[0];S.G.forEach((g,gi)=>{if(g.h){g.hy=y+16;y+=26}else if(gi)y+=cfg.groupGap??8;
   g.list.forEach((it,i)=>{const prev=g.list.slice(0,i).reverse().find(q=>q.r.x>.5);const ty=prev?prev.cy.x+(prev.r.x+it.r.x)*OVER:y+PAD+it.r.x;if(!it.init){it.cy.x=ty;it.init=1}step(it.cy,ty,.09,.6)});
   const last=g.list.slice().reverse().find(q=>q.r.x>.5);y=last?last.cy.x+last.r.x+PAD*2:y});
  S.G.forEach(g=>{const pts=[];g.list.forEach(it=>{if(it.r.x<.5)return;const ind=it.sub?(cfg.subIndent??18):0,m=Math.max(0,MW/2-it.r0-ind),cx=X0+ind;for(let k=0;k<28;k++){const t=k/28*Math.PI*2,u=(it.r.x+PAD)*Math.cos(t);pts.push([cx+u+(u<0?-m:m),it.cy.x+(it.r.x+PAD)*Math.sin(t)])}});
   g.bag.setAttribute('d',pts.length>2?smooth(hull(pts)):'');if(g.ht){g.ht.setAttribute('x',X0-MW/2+6);g.ht.setAttribute('y',g.hy);g.ht.style.opacity=S.openT*TA}
   g.list.forEach(it=>{const rr=it.r.x;if(rr<.5){it.cell.setAttribute('d','');it.slp.setAttribute('d','');it.lab.style.opacity=0;if(it.sats)it.sats.forEach(o=>{o.cell.setAttribute('d','');o.lab.style.opacity=0});return}
    const ind=it.sub?(cfg.subIndent??18):0,m=Math.max(0,MW/2-it.r0-ind),cx=X0+ind,d=smooth(rowPoly(it,g.list,1.4,m,cx));it.cell.setAttribute('d',d);it.slp.setAttribute('d',d);it.slp.style.opacity=clamp(it.sel.x,0,1);
    it.cell.setAttribute('fill',W(S.hovered===it?(S.pressed===it?.28:.22):.14));const s=clamp(it.sel.x,0,1),ink=s>.5?INK:(it.danger?'#ffb4a8':'#fff'),lx=cx-m,ty=it.cy.x;it.lab.style.opacity=clamp(rr/it.r0,0,1);
    const tx=lx+(it.sub?14:(it.lead?it.r0+8:0));[it.t1,it.t2,it.rt,it.rc,it.bc,it.bt,it.rk,it.tg,it.tk].forEach(e=>{if(e)e.style.opacity=TA});if(it.dot){it.dot.setAttribute('cx',lx+2);it.dot.setAttribute('cy',ty)}
    it.t1.setAttribute('x',tx);it.t1.setAttribute('y',it.b?ty-2:ty+5);it.t1.setAttribute('fill',ink);if(it.t2){it.t2.setAttribute('x',tx);it.t2.setAttribute('y',ty+15);it.t2.setAttribute('fill',ink)}
    const lr=Math.max(4,Math.min(rr-6,it.lead&&it.lead.img?rr-6:16));if(it.lc){it.lc.setAttribute('cx',lx);it.lc.setAttribute('cy',ty);it.lc.setAttribute('r',lr);it.li.setAttribute('x',lx-lr);it.li.setAttribute('y',ty-lr);it.li.setAttribute('width',2*lr);it.li.setAttribute('height',2*lr)}
    if(it.lb){it.lb.setAttribute('cx',lx);it.lb.setAttribute('cy',ty);it.lb.setAttribute('r',lr);if(!it.lead.av)it.lb.setAttribute('fill',s>.5?'rgba(20,20,19,.1)':W(.16))}
    if(it.lt){it.lt.setAttribute('x',lx);it.lt.setAttribute('y',ty+5)}if(it.lp){it.lp.setAttribute('transform',`translate(${lx-10},${ty-10})`);it.lp.setAttribute('stroke',ink)}
    const rx=cx+m+it.r0-14;if(it.rt){it.rt.setAttribute('x',rx);it.rt.setAttribute('y',ty+4.5);it.rt.setAttribute('fill',ink)}
    if(it.bc){it.bc.setAttribute('cx',rx-22);it.bc.setAttribute('cy',ty);it.bt.setAttribute('x',rx-22);it.bt.setAttribute('y',ty+4)}
    if(it.tg){step(it.on,it.onv?1:0,.12,.6);const o=clamp(it.on.x,0,1);it.tg.setAttribute('x',rx-46);it.tg.setAttribute('y',ty-14);it.tg.setAttribute('fill',o>.5?W(.92):W(.2));it.tk.setAttribute('cx',rx-32+18*o);it.tk.setAttribute('cy',ty);it.tk.setAttribute('fill',o>.5?INK:'#fff')}
    if(it.rk){it.rk.setAttribute('transform',`translate(${rx-12},${ty-5})`);it.rk.setAttribute('stroke',ink)}
    if(it.rc){const rot=it.exp?(S.expand===it?-90:90):0;it.rc.setAttribute('transform',`translate(${rx-3},${ty}) rotate(${rot}) translate(-3,-6)`);it.rc.setAttribute('stroke',ink)}
    /* satellites: bubbles that belong to this row, sharing a wall with its right end */
    if(it.sats){const ex=cx+m,er=rr;let px=ex+er*.5;const S2=it.sats.map((o,j)=>{const c={x:px+o.r.x,y:ty,r:o.r.x,o};px+=o.r.x*1.7;return c});
     S2.forEach((c,j)=>{if(c.r<.5){c.o.cell.setAttribute('d','');c.o.lab.style.opacity=0;return}const others=[{x:ex,y:ty,r:er}].concat(S2.filter((_,q)=>q!==j&&S2[q].r>.5));c.o.cell.setAttribute('d',smooth(circ(c.x,c.y,c.r,others,1.4)));c.o.cell.setAttribute('fill',W(c.o.hv?.3:.2));
      c.o.lab.style.opacity=clamp(c.r/20,0,1);if(c.o.p){c.o.p.setAttribute('transform',`translate(${c.x+4-10},${c.y-14}) scale(.8)`)}c.o.t.setAttribute('x',c.x+4);c.o.t.setAttribute('y',c.o.p?c.y+11:c.y+4)})}})});
  S.ALL.forEach(it=>{const sc=S.openT;it.cell.style.opacity=sc;it.slp.style.opacity=clamp(it.sel.x,0,1)*sc});S.G.forEach(g=>g.bag.style.opacity=S.openT)};
 return S};
window.FoamUtil={el,W,INK,IC,sp,step,lerp,clamp,smooth,circ,clipHP};
})();
