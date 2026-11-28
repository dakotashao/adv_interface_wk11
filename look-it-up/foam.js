/* shared foam geometry */
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
function cpoly(x,y,r,n){const P=[];for(let a=0;a<n;a++){const t=a/n*TAU;P.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return P}
function clip(P,nx,ny,ox,oy,q){const o=[];for(let a=0;a<P.length;a++){const A=P[a],B=P[(a+1)%P.length],fa=(A[0]-ox)*nx+(A[1]-oy)*ny-q,fb=(B[0]-ox)*nx+(B[1]-oy)*ny-q;if(fa<=0)o.push(A);if((fa<=0)!==(fb<=0)){const s=fa/(fa-fb);o.push([A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s])}}return o}
function cellsOf(B,g=2){return B.map((b,i)=>{let P=cpoly(b.x,b.y,Math.max(.4,b.r),b.seg||(b.r>26?60:b.r>10?32:18));
  for(let j=0;j<B.length;j++){if(j===i)continue;const o=B[j],dx=o.x-b.x,dy=o.y-b.y;if(Math.abs(dx)>b.r+o.r||Math.abs(dy)>b.r+o.r)continue;const d=Math.hypot(dx,dy);if(d>=b.r+o.r||d<.01)continue;P=clip(P,dx/d,dy/d,b.x,b.y,(d*d+b.r*b.r-o.r*o.r)/(2*d)-g/2)}return P})}
function shapePoly(c){if(!c.pw)return cpoly(c.x,c.y,c.r,56);if(c.rr&&c.ph>2*c.rr+2){const r=c.rr,x0=c.x-c.pw/2,x1=c.x+c.pw/2,y0=c.y-c.ph/2,y1=c.y+c.ph/2,P=[],arc=(cx,cy,a0)=>{for(let k=0;k<=8;k++){const a=a0+k/8*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(x1-r,y1-r,0);arc(x0+r,y1-r,Math.PI/2);arc(x0+r,y0+r,Math.PI);arc(x1-r,y0+r,Math.PI*1.5);return P}const W=c.pw,H=c.ph,r=H/2,cx1=c.x-W/2+r,cx2=c.x+W/2-r,P=[];
  for(let a=0;a<=18;a++){const t=Math.PI/2+a/18*Math.PI;P.push([cx1+r*Math.cos(t),c.y+r*Math.sin(t)])}
  for(let a=0;a<=18;a++){const t=-Math.PI/2+a/18*Math.PI;P.push([cx2+r*Math.cos(t),c.y+r*Math.sin(t)])}return P}
const ext=(c,ux,uy)=>c.pw?Math.abs(ux)*(c.pw/2-c.ph/2)+c.ph/2:(c.ph&&!c.pw?c.ph/2:c.r);
function cell2(C,i,g=2){const c=C[i];let P=shapePoly(c);C.forEach((o,j)=>{if(j===i)return;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d<.01)return;const ux=dx/d,uy=dy/d,e1=ext(c,ux,uy),e2=ext(o,ux,uy);if(d>=e1+e2)return;P=clip(P,ux,uy,c.x,c.y,(d*d+e1*e1-e2*e2)/(2*d)-g/2)});return P}
const pth=P=>P.length?'M'+P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L')+'Z':'';
function inPoly(p,P){let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])k=!k}return k}
function relax(B,o){const n=B.length;
  B.forEach(b=>{const g=o.grav;b.x+=((b.ax??o.cx)-b.x)*g;b.y+=((b.ay??o.cy)-b.y)*g});
  for(let it=0;it<(o.it||2);it++){
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=B[i],c=B[j];let dx=c.x-a.x,dy=c.y-a.y;const tg=(a.r+c.r)*(o.ov||.9);if(Math.abs(dx)>tg||Math.abs(dy)>tg)continue;let d=Math.hypot(dx,dy);if(d>=tg)continue;
      if(d<.01){dx=rnd(-.5,.5);dy=rnd(-.5,.5);d=Math.hypot(dx,dy)}const m=(tg-d)/d*.5,wa=c.r*c.r/(a.r*a.r+c.r*c.r+.01)*2,wc=2-wa;a.x-=dx*m*wa;a.y-=dy*m*wa;c.x+=dx*m*wc;c.y+=dy*m*wc}
    if(o.R!=null)B.forEach(b=>{const dx=b.x-o.cx,dy=b.y-o.cy,d=Math.hypot(dx,dy),lim=Math.max(0,o.R-b.r*(o.cin??.9));if(d>lim&&d>0){b.x=o.cx+dx/d*lim;b.y=o.cy+dy/d*lim}})}}
function spring(B,k=.16,d=.72){B.forEach(b=>{b.vr=((b.vr||0)+(b.tr-b.r)*k)*d;b.r+=b.vr})}
function sp(o,key,target,k=.2,d=.7){const v=key+'_v';o[v]=((o[v]||0)+(target-o[key])*k)*d;o[key]+=o[v];return o[key]}
const T=(x,y,s,fs,o={})=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${fs}" fill="${o.c}" fill-opacity="${o.op??1}" text-anchor="${o.a||'middle'}" font-weight="${o.w||400}" ${o.ls?`letter-spacing="${o.ls}"`:''} ${o.f?`font-family="${o.f}"`:''}>${s}</text>`;
