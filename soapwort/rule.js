{const SW=window.SW,C=SW.COMP,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const wrap=(k,fa)=>{const C0=C[k];if(!C0)return;const d=C0.draw;C0.draw=function(s){SW.__keepA=fa(s);try{return d.call(this,s)}finally{SW.__keepA=0}}};
 /* library: the bubble is the ingredient, keep the photo */
 ['Side','Find','Bag'].forEach(k=>wrap(k,()=>1));
 /* the bar mixer paints its cells directly: hide photos while it draws */
 {const C0=C.MixB,d=C0.draw,R=SW.READY;C0.draw=function(s){const k=Object.keys(R);k.forEach(x=>delete R[x]);try{return d.call(this,s)}finally{k.forEach(x=>R[x]=1)}}}
 /* reveals: foam while forming, the photos arrive at the moment it's done */
 wrap('Brew',s=>s.done?cl((s.t-s.t0-s.done)/.8,0,1):0);
 wrap('Gather',s=>cl((s.t-s.c0-2.7)/.8,0,1));
 wrap('Form',s=>s.done?cl((s.t-s.done)/.8,0,1):0);}
