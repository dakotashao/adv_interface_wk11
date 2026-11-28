/* rule: bubbles are pure foam by default; a photo only shows where the bubble IS a specific ingredient you need to recognise */
{const SW=window.SW,f0=SW.foam;SW.__keepA=0;
 const fam=f=>/herb|cos_p/.test(f)?'herb':/tide|cos_s/.test(f)?'tide':/clay|cos_t/.test(f)?'clay':/bloom|cos_f/.test(f)?'bloom':'foam';
 const A={herb:.26,tide:.18,clay:.11,bloom:.34,foam:.2};
 const h=s=>{let n=0;for(const c of s)n=(n*31+c.charCodeAt(0))%997;return n};
 SW.foam=(B,gap)=>{const a=SW.__keepA;if(a>=1)return f0(B,gap);
  const C=B.map(b=>{if(!b.img)return b;const al=A[fam(b.img)]+(h(b.img)%3)*.035+(b.veil!=null&&b.veil<.2?.1:0);const o={...b,fill:`rgba(255,255,255,${al.toFixed(3)})`};delete o.img;delete o.veil;return o});
  let s=f0(C,gap);C.forEach((c,i)=>{B[i]._d=c._d});
  if(a>0){const P=B.map(b=>b.img?{...b,op:a,veil:b.veil!=null?b.veil*a:b.veil}:{...b,fill:'none'});s+=f0(P,gap)}return s};}
