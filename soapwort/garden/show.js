/* component cards: each card is the live engine, cropped, playing a short scripted demo.
   Move into a card and the demo stops so you can use it yourself; leave and it starts again. */
(()=>{
const G=()=>window.SW.COMP.Garden;
const cards=[...document.querySelectorAll('.sc')].map(sc=>({sc,o:sc.querySelector('.o'),st:sc.querySelector('.st')}));
/* each card frames its component: centred on the component's own extent, at a scale shared as far as the card allows */
function frame(){cards.forEach(c=>{const sv=c.st.querySelector('svg');if(!sv||!c.st.dataset.bb)return;const [x0,y0,x1,y1]=c.st.dataset.bb.split(',').map(Number),W=c.st.clientWidth,H=c.st.clientHeight;if(!W||!H)return;
 const pad=28,k=Math.min(W/(x1-x0+2*pad),H/(y1-y0+2*pad),1.6),vw=W/k,vh=H/k,cx=(x0+x1)/2,cy=(y0+y1)/2;sv.setAttribute('viewBox',`${cx-vw/2} ${cy-vh/2} ${vw} ${vh}`)})}
frame();addEventListener('resize',frame);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let FILES=null;
async function files(){if(FILES)return FILES;FILES=await Promise.all([['marigold','sw3_calendula.jpg'],['aloe gel','sw3_aloe.jpg'],['orange peel','sw3_vitc.jpg']].map(async([n,f])=>{const b=await fetch('../img/'+f).then(r=>r.blob());return new File([b],n+'.jpg',{type:'image/jpeg'})}));return FILES}
const cen=r=>r?[r[0]+r[2]/2,r[1]+r[3]/2]:null;

function api(c){
 const s=c.s,sv=c.st.querySelector('svg');let cx=600,cy=500;
 const chk=()=>{if(c.stop)throw 'stop'};
 const w=async ms=>{const t0=performance.now();while(performance.now()-t0<ms){chk();await sleep(40)}};
 const P=(x,y)=>{const m=sv.getScreenCTM();return new DOMPoint(x,y).matrixTransform(m)};
 const ev=(type,x,y)=>{const p=P(x,y);sv.dispatchEvent(new PointerEvent(type,{clientX:p.x,clientY:p.y,bubbles:true,pointerId:7,pointerType:'mouse'}))};
 const move=async(x,y,ms=380)=>{const x0=cx,y0=cy,n=Math.max(2,Math.round(ms/30));for(let i=1;i<=n;i++){chk();const u=i/n,e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;cx=x0+(x-x0)*e;cy=y0+(y-y0)*e;ev('pointermove',cx,cy);await sleep(30)}};
 const click=async(x,y)=>{await move(x,y);await w(140);ev('pointerdown',x,y);await w(90);ev('pointerup',x,y)};
 const type=async(t,ms=55)=>{for(const ch of t){chk();s.ta.value+=ch;s.ta.dispatchEvent(new Event('input'));await sleep(ms)}};
 const key=k=>s.ta.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
 const drag=async(fs,x0,y0,x1,y1,ms)=>{const dt=new DataTransfer();fs.forEach(f=>dt.items.add(f));const n=Math.round(ms/60);
  for(let i=0;i<=n;i++){chk();const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,p=P(x,y);window.dispatchEvent(new DragEvent('dragover',{dataTransfer:dt,clientX:p.x,clientY:p.y,bubbles:true,cancelable:true}));await sleep(60)}
  const p=P(x1,y1);window.dispatchEvent(new DragEvent('drop',{dataTransfer:dt,clientX:p.x,clientY:p.y,bubbles:true,cancelable:true}))};
 const leave=()=>sv.dispatchEvent(new PointerEvent('pointerleave',{bubbles:false}));
 return {s,w,move,click,type,key,drag,leave,
  away:async()=>{await move(1150,30,300);leave()}}
}
function clean(s){try{G().reset(s)}catch(_){}Object.assign(s,{menu:0,skinOpen:false,dropL:null,dz:0,linkMode:0,bloom:null,fly:null,typing:null,A:null,cur:'',skin:'Any skin',pressSo:-1});s.ta.value='';s.att=[]}
function addPhotos(s){[['marigold','../img/sw3_calendula.jpg'],['aloe gel','../img/sw3_aloe.jpg'],['orange peel','../img/sw3_vitc.jpg']].forEach(([n,u])=>s.att.push({type:'img',name:n,url:u,k:0,born:s.t}))}

const DEMO={
 field:async a=>{const s=a.s;await a.w(700);await a.click(600,136);await a.w(500);
  /* letters first: what starts with them floats up while you type */
  await a.type('r',0);await a.w(1300);await a.type('o',0);await a.w(2200);await a.type('se',140);await a.w(1200);a.key('Enter');await a.w(4800);
  await a.away();await a.w(400)},
 filter:async a=>{const s=a.s;await a.w(1000);let p=cen(s.skinR);await a.move(...p);await a.w(400);await a.click(...p);await a.w(1700);
  {const r=cen(s.skinOpts[1]);if(r){await a.move(...r,420);await a.w(3600)}}
  {const r=cen(s.skinOpts[0]);if(r){await a.move(...r,360);await a.w(1600)}}
  await a.click(...cen(s.skinR));await a.w(900);await a.away();await a.w(1200)},
 skin:async a=>{const s=a.s;await a.w(700);let p=cen(s.skinR);await a.move(...p);await a.w(500);await a.click(...p);await a.w(1800);
  for(const i of [1,2,3,2]){const r=cen(s.skinOpts[i]);if(r){await a.move(...r,320);await a.w(1100)}}
  {const r=cen(s.skinOpts[2]);if(r)await a.click(...r)}await a.w(1700);p=cen(s.skinR);await a.click(...p);await a.w(1100);
  {const r=cen(s.skinOpts[0]);if(r)await a.click(...r)}await a.w(1200);await a.away();await a.w(600)},
 plus:async a=>{const s=a.s;await a.w(700);await a.move(s.plus.x,s.plus.y);await a.w(500);await a.click(s.plus.x,s.plus.y);await a.w(1900);
  for(const i of [0,1,0]){const r=s.pet[i]&&cen(s.pet[i].rect);if(r){await a.move(...r,320);await a.w(1000)}}
  await a.click(s.plus.x,s.plus.y);await a.w(900);await a.away();await a.w(800)},
 upload:async a=>{const s=a.s,F=await files();await a.w(800);await a.drag([F[0]],900,790,640,480,1500);await a.w(3200);
  await a.drag([F[1],F[2]],880,180,700,470,1100);await a.w(3400);{const r=cen(s.dzDone);if(r){await a.move(...r);await a.w(500);await a.click(...r)}}
  await a.w(3800);await a.away();await a.w(400)},
 photos:async a=>{const s=a.s;addPhotos(s);await a.w(1400);
  for(let i=0;i<3;i++){const at=s.att.filter(x=>!x.dead)[i];const r=at&&cen(at.rect);if(r){await a.move(...r,320);await a.w(1100)}}
  {const r=cen(s.caR);if(r){await a.move(...r,320);await a.w(1300);await a.click(...r)}}await a.w(1200);await a.away();await a.w(300)},
 link:async a=>{const s=a.s;await a.w(700);await a.click(s.plus.x,s.plus.y);await a.w(1900);{let r=s.pet[1]&&cen(s.pet[1].rect);if(r){await a.move(r[0]+12,r[1],320);await a.w(450);r=cen(s.pet[1].rect);await a.move(...r,120);await a.w(300);r=cen(s.pet[1].rect);await a.click(...r)}}
  await a.w(800);await a.type('https://theordinary.com/en-us/niacinamide-10-zinc-1',28);await a.w(600);a.key('Enter');await a.w(4200);await a.away();await a.w(300)},
 pager:async a=>{const s=a.s;await a.w(900);for(const i of [1,2,3,4,5,3]){const r=s.dots&&cen(s.dots[i]);if(r){await a.move(...r,300);await a.w(700)}}
  for(const i of [2,4,0]){const r=s.dots&&cen(s.dots[i]);if(r){await a.move(...r,300);await a.w(300);await a.click(...r);await a.w(1400)}}await a.away();await a.w(400)},
 chips:async a=>{const s=a.s;await a.w(700);for(let i=0;i<5;i++){const r=cen(s.chips[i]);if(r){await a.move(...r,260);await a.w(380)}}
  {const r=cen(s.chips[4]);if(r)await a.click(...r)}await a.w(4600);await a.away();await a.w(300)},
};

function attach(){
 const GS=window.__gs||[];
 cards.forEach(c=>{
  c.s=GS.find(s=>s.el===c.st);if(!c.s)return;const s=c.s;
  /* demo typing must not pull the page's focus */
  const f0=s.ta.focus.bind(s.ta);s.ta.focus=o=>{if(c.user)f0({preventScroll:true})};
  c.user=false;c.vis=false;
  /* every card sits on a scene: a soft photograph behind the glass. the pager's scene is the family you're on, and changes as you page */
  if(c.st.dataset.bgi!=null||c.st.dataset.show==='pager'){const L=[0,1].map(()=>{const d=document.createElement('div');d.className='pbg';c.o.insertBefore(d,c.o.firstChild);return d});
   const sh=document.createElement('div');sh.className='pshade';c.o.insertBefore(sh,c.st);
   if(c.st.dataset.show!=='pager'){L[0].style.backgroundImage=`url(../img/${c.st.dataset.bgi})`;L[0].style.opacity=1}
   else{c.o.classList.add('pg');const SWF=window.SWF;let cur=-1,top=0;
    (function tick(){const i=Math.max(0,Math.min(SWF.FAM.length-1,Math.round(s.tabx||0)));if(i!==cur){cur=i;top^=1;L[top].style.transition='none';L[top].style.transform='scale(1.08)';L[top].style.backgroundImage=`url(${SWF.FIMG[SWF.FAM[i].k]})`;
     L[top].offsetWidth;L[top].style.transition='';L[top].style.opacity=1;L[top].style.transform='scale(1)';L[top^1].style.opacity=0}requestAnimationFrame(tick)})()}}
  /* the first press after a demo starts from a clean component, so your typing never joins the demo's half-typed word */
  c.o.addEventListener('pointerdown',e=>{if(e.isTrusted&&c.dirty){c.dirty=false;c.stop=true;clean(s)}},true);
  c.o.addEventListener('pointerenter',e=>{if(!e.isTrusted)return;c.user=true;c.stop=true;clearTimeout(c.back)});
  c.o.addEventListener('pointerleave',e=>{if(!e.isTrusted)return;c.back=setTimeout(()=>{c.user=false},2200)});
  new IntersectionObserver(es=>es.forEach(en=>{c.vis=en.isIntersecting})).observe(c.o);
  (async function run(){
   for(;;){
    while(c.user||!c.vis)await sleep(300);
    c.stop=false;clean(s);c.dirty=true;
    try{await DEMO[c.st.dataset.show](api(c))}catch(e){if(e!=='stop')console.warn(e)}
    if(c.user){/* hand over: leave the card as the demo left it, the person takes it from here */while(c.user)await sleep(300);clean(s)}
   }})()
 })
}
setTimeout(attach,500);
})();
