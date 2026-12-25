// One Headlight Pass — Produced by Jack Orville Rose Jr
export const clamp=(x,a,b)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const sat=x=>x<0?0:x>1?1:x;
export const smooth=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
export const DEG=Math.PI/180;
export function rng(seed){let a=(seed*2654435761)>>>0||1;return ()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(77);const p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)P[i]=p[i&255]}
export function noise2(x,y){const X=Math.floor(x),Y=Math.floor(y);x-=X;y-=Y;const u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10);
 const g=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]&7;const s=h<4?a:b,t=h<4?b:a;return((h&1)?-s:s)+((h&2)?-t:t)*.9};
 return lerp(lerp(g(0,0,x,y),g(1,0,x-1,y),u),lerp(g(0,1,x,y-1),g(1,1,x-1,y-1),u),v)*.75}
export function fbm(x,y,o=4){let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise2(x,y);x=x*2.03+17.1;y=y*2.03-9.7;a*=.5}return s}
export const fmtTime=t=>{if(t==null||!isFinite(t))return'–:––';const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2)};
export function wrapAng(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a}
