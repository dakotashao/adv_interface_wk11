{const {COMP,mount,foam,calm,tx,col,K,SND}=window.SW;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
COMP.Dose2=Object.assign({},COMP.Dose,{
 set(s){const v=clamp(Math.round(((s.px-40)/240*9+1)*2)/2,1,10);if(v!==s.v){SND.tick();s.v=v}},
 up(s){if(s.drag)SND.drop(s.v*3);s.drag=false},
 draw(s){const c=col(s);let o=`<circle cx="160" cy="86" r="78" fill="${c.hov}"/>`+foam(s.B,2.2);
  {const t=40+(s.v-1)/9*240;s.hx=s.hx==null?t:s.hx+(t-s.hx)*.35};const hx=s.hx;
  o+=tx(24,172,'Calendula',13,{c:c.mute,a:'start'});
  for(let i=0;i<=18;i++){const x=40+i*240/18,on=x<=hx+.5;o+=`<circle cx="${x}" cy="194" r="${on?3.4:2.4}" fill="${on?c.ink:c.cell2}"/>`}
  o+=`<circle cx="${hx}" cy="194" r="${s.hr}" fill="${K.pink}"/>`+tx(hx,198.5,s.v+'%',11.5,{w:500,c:K.onHov})
   +tx(40,226,'1%',12,{c:c.mute})+tx(280,226,'10%',12,{c:c.mute});return o}});
document.querySelectorAll('[data-p]').forEach((el,n)=>mount(el,COMP[el.dataset.p],{id:'q'+n,fit:true,dark:true}));


}
