{
const {COMP,mount,foam,calm,hit,relax,clampRect,tx,SND,AU,ac}=window.SW;
const TAU=Math.PI*2,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const W=(a)=>`rgba(255,255,255,${a})`;

/* Foam Lab teaser: point at a cell and it grows, its neighbours give way; hold to press harder */
COMP.Lab={w:600,h:380,init(s){s.hv=-1;s.B=[78,64,70,58,50].map((r0,i)=>({r0,r:r0,x:300+Math.cos(i*1.26)*60,y:190+Math.sin(i*1.26)*50,n:'0'+(i+1)}))},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1;s.down=false},
 down(s){if(s.hv>=0)SND.drop(s.B[s.hv].r)},up(){},
 step(s){const h=s.hv,p=s.down&&h>=0;s.B.forEach((b,i)=>{const t=h<0?b.r0:(i===h?b.r0*(p?1.55:1.3):b.r0*(p?.78:.88));b.r=calm(b,'r',t,.05,.6)});
  for(let k=0;k<2;k++)relax(s.B,{grav:.02,cx:300,cy:190,ov:.9});clampRect(s.B,12,588,12,368)},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:W(i===s.hv?(s.down?.34:.24):.11)})),3);
  s.B.forEach(b=>{o+=tx(b.x,b.y+5,b.n,13*b.r/64,{c:'#fff',op:.55})});return o}};

/* the six rules, each a small loop */
const P={
 expand(s){const k=(Math.sin(s.t*.6)+1)/2,rs=[26-4*k,26+16*k,26-4*k];let x=130-(rs[0]+rs[1]+rs[2])+rs[0]+4;return rs.map((r,i)=>{const b={x,y:85,r,a:i===1?.22+.1*k:.12};x+=r+(rs[i+1]||0)-4;return b})},
 share(s){const c=Math.floor(s.t/4)%3;s.S=s.S||[0,1,2].map(i=>({x:130+Math.cos(i*2.1)*30,y:85+Math.sin(i*2.1)*24,r:30}));s.S.forEach((b,i)=>{b.r=calm(b,'r',i===c?42:24,.04,.6);b.a=i===c?.24:.12});for(let k=0;k<2;k++)relax(s.S,{grav:.02,cx:130,cy:85,ov:.9});return s.S},
 merge(s){const ph=(s.t%9)/9,g=ph<.35?1-ease(ph/.35):ph<.7?0:ease((ph-.7)/.3);const d=50+34*g;return [-1,0,1].map(i=>({x:130+i*d,y:85,r:28,a:.14}))},
 separate(s){const ph=(s.t%9)/9,o=ph<.4?ease(ph/.4):ph<.7?1:1-ease((ph-.7)/.3);s.S=s.S||[{x:110,y:70,r:30},{x:110,y:110,r:24},{x:150,y:90,r:26}];const B=[...s.S,{x:150+30+70*o,y:85-10*o,r:26,a:.24,pin:1}];s.S.forEach(b=>b.a=.12);for(let k=0;k<2;k++)relax(B,{grav:.02,cx:125,cy:88,ov:.9});return B},
 breathe(s){const p=s.t%10,k=p<4?ease(p/4):p<5?1:1-ease((p-5)/5),r=52*(.86+.14*k);return [{x:130,y:85,r,a:.12+.1*k,lab:'0:42',z:r/52}]},
 dissolve(s){const ph=(s.t%7)/7,g=ph<.45?ease(ph/.45):ph<.7?1:1-ease((ph-.7)/.3);const B=[{x:130,y:85,r:40*(1-.85*g),a:.18}];for(let i=0;i<7;i++){const a=i/7*TAU+.4,d=20+46*g;B.push({x:130+Math.cos(a)*d,y:85+Math.sin(a)*d,r:5*g*(1-Math.max(0,(g-.6))*1.6),a:.3*(1-g*.6),dot:1})}return B}};
COMP.Rule={w:260,h:170,init(s){s.k=s.el.dataset.rule},step(){},
 draw(s){const B=P[s.k](s).filter(b=>b.r>.6);const cells=B.filter(b=>!b.dot),dots=B.filter(b=>b.dot);let o=foam(cells.map(b=>({...b,fill:W(b.a)})),2.5);
  o+=dots.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#fff" fill-opacity="${b.a}"/>`).join('');
  B.forEach(b=>{if(b.lab)o+=tx(b.x,b.y+6*b.z,b.lab,18*b.z,{c:'#fff',w:200})});return o}};


/* Toggle: two cells share one wall; the chosen side takes the room */
COMP.Toggle={w:320,h:240,init(s){s.on=false;s.hv=false;s.B=[{x:132,y:112,r:40},{x:188,y:112,r:30}]},
 move(s){s.hv=Math.hypot(s.px-160,s.py-112)<80},leave(s){s.hv=false},
 down(s){if(Math.hypot(s.px-160,s.py-112)<80){s.on=!s.on;s.on?SND.drop(20):SND.pop(10)}},
 step(s){const big=s.on?1:0;s.B.forEach((b,i)=>{b.r=calm(b,'r',(i===big?44:28)*(s.hv?1.03:1))})},
 draw(s){const a=s.B[0],b=s.B[1];const L=160-(2*a.r+2*b.r-12)/2;a.x=L+a.r;b.x=L+2*a.r-12+b.r;
  let o=foam([{...a,fill:W(s.on?.1:.3)},{...b,fill:W(s.on?.3:.1)}],2.5);
  o+=tx(a.x,a.y+5,'Off',s.on?11:14,{c:'#fff',op:s.on?.5:.9})+tx(b.x,b.y+5,'On',s.on?14:11,{c:'#fff',op:s.on?.9:.5});
  return o+tx(160,214,'Night reminder · '+(s.on?'9:30 pm':'off'),13,{c:'rgba(255,255,255,.55)'})}};

/* Checklist: anchors stay put, chosen cells grow, neighbours share walls */
const CH=['Comfortable','Tight','Oily','Sensitive','Red','Not sure'];
COMP.Checks={w:320,h:240,init(s){s.sel=new Set([1]);s.hv=-1;s.B=CH.map((n,i)=>({n,x:76+(i%3)*84,y:78+Math.floor(i/3)*86,r:32}))},
 move(s){s.hv=hit(s.B,s.px,s.py)},leave(s){s.hv=-1},
 down(s){const h=hit(s.B,s.px,s.py);if(h<0)return;if(s.sel.has(h)){s.sel.delete(h);SND.pop(8)}else{s.sel.add(h);SND.drop(14)}},
 step(s){s.B.forEach((b,i)=>{b.r=calm(b,'r',s.sel.has(i)?44:(i===s.hv?34:31))})},
 draw(s){let o=foam(s.B.map((b,i)=>({...b,fill:W(s.sel.has(i)?.3:(i===s.hv?.16:.1))})),2.5);
  s.B.forEach((b,i)=>{const on=s.sel.has(i);o+=tx(b.x,b.y+(on?10:4),b.n,on?12:11,{c:'#fff',op:on?.95:.65});if(on)o+=`<path d="M${b.x-6} ${b.y-9}l4 4l8 -9" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`});
  return o+tx(160,232,'More than one thing can be true.',12,{c:'rgba(255,255,255,.5)'})}};

let n=0;document.querySelectorAll('[data-p]').forEach(el=>mount(el,COMP[el.dataset.p],{id:'q'+(n++),fit:true,dark:true}));

/* sound tokens */
document.querySelectorAll('[data-snd]').forEach(b=>b.addEventListener('click',()=>{AU.on=true;ac().resume();const k=b.dataset.snd;({drop:()=>SND.drop(20),pop:()=>SND.pop(10),tick:()=>SND.tick(),chime:()=>SND.chime()})[k]();b.classList.add('on');setTimeout(()=>b.classList.remove('on'),600)}));
}
