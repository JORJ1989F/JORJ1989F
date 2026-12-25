// Draws a road from named corners. Used by the baking tool for the 15 fixed roads
// and at run time by Night Shift, which draws a new road every night.
// Produced by Jack Orville Rose Jr
import {rng,clamp,DEG} from '../core/util.js';
const STEP=2;
// integrate segments [len, angleDeg(+right), halfWidth] into points
export function integrate(segs,f){
  const k=[],w=[];
  segs.forEach((g,i)=>{const L=g[0]*(f?f[i]:1),n=Math.max(1,Math.round(L/STEP));for(let j=0;j<n;j++){k.push(g[1]*DEG/n);w.push(g[2])}});
  return{k,w};
}
function smoothArr(a,r,closed,pass=2){const n=a.length;let s=a;for(let p=0;p<pass;p++){const o=new Array(n);for(let i=0;i<n;i++){let t=0;for(let j=-r;j<=r;j++){const q=i+j;t+=closed?s[(q%n+n)%n]:s[clamp(q,0,n-1)]}o[i]=t/(2*r+1)}s=o}return s}
export function trace(segs,f,closed){
  let{k,w}=integrate(segs,f);const n=k.length;k=smoothArr(k,4,closed);w=smoothArr(w,8,closed);
  const x=[],z=[],h=[];let X=0,Z=0,H=0;
  for(let i=0;i<n;i++){x.push(X);z.push(Z);h.push(H);const m=H-k[i]/2;X+=Math.sin(m)*STEP;Z+=Math.cos(m)*STEP;H-=k[i]}
  return{x,z,h,k,w,n,ex:X,ez:Z,eh:H};
}
function close(segs,sign){ // solve lengths so that the loop meets itself
  const lock=segs.map(g=>g[3]?1:0);let tot=0,free=0;
  segs.forEach((g,i)=>{tot+=g[1];if(!lock[i])free+=Math.abs(g[1])});
  const need=360*sign-tot;if(Math.abs(need)>free*.75)return null;
  segs=segs.map((g,i)=>lock[i]||!g[1]?g:[g[0],g[1]+need*Math.abs(g[1])/free,g[2]]);
  segs=segs.map(g=>{if(!g[1])return g;const r=g[0]/(Math.abs(g[1])*DEG);return r<11?[11.5*Math.abs(g[1])*DEG,g[1],g[2],g[3]]:g});
  const N=segs.length,f=new Array(N).fill(1);
  for(let it=0;it<30;it++){
    const t=trace(segs,f,true);const e=Math.hypot(t.ex,t.ez);if(e<1.5)return{segs,f,t};
    // displacement contributed by each segment
    let p=0;const dx=[],dz=[];segs.forEach((g,i)=>{const L=Math.max(1,Math.round(g[0]*f[i]/STEP));const a=p,b=p+L;p=b;const x0=t.x[a],z0=t.z[a],x1=b<t.n?t.x[b]:t.ex,z1=b<t.n?t.z[b]:t.ez;const W=(g[1]?.35:1)*(lockw(segs[i]));dx.push((x1-x0)/f[i]*W);dz.push((z1-z0)/f[i]*W)});
    let a=0,b=0,c=0;for(let i=0;i<N;i++){a+=dx[i]*dx[i];b+=dx[i]*dz[i];c+=dz[i]*dz[i]}const D=a*c-b*b;if(Math.abs(D)<1)return null;
    const u=(-t.ex*c+t.ez*b)/D,v=(-t.ez*a+t.ex*b)/D;
    for(let i=0;i<N;i++){const W=(segs[i][1]?.35:1)*lockw(segs[i]);f[i]+=(dx[i]*u+dz[i]*v)*W;if(f[i]<.45||f[i]>2.3)return null}
  }
  return null;
}
const lockw=g=>g[3]?.15:1;
export function minGap(t,closed,near=110){ // closest approach between far parts of the road
  const n=t.n,st=4,q=Math.ceil(near/STEP);let m=1e9;
  for(let i=0;i<n;i+=st)for(let j=i+q;j<n;j+=st){if(closed&&n-(j-i)<q)break;const d=Math.hypot(t.x[i]-t.x[j],t.z[i]-t.z[j]);if(d<m){m=d;if(m<8)return m}}
  return m;
}
function build(spec,R){
  // spec: len, closed, sign, w:[min,max], r:[min,max], ang:[min,max], str:[min,max], chain, sig:[{at,segs}]
  const out=[];let L=0,dir=spec.sign||1,sigs=[...(spec.sig||[])].sort((a,b)=>a.at-b.at);
  const wid=()=>+(spec.w[0]+(spec.w[1]-spec.w[0])*R()).toFixed(1);
  out.push([spec.start||120,0,spec.w[1]]);L+=out[0][0];let turn=0;
  while(L<spec.len){
    if(sigs.length&&L/spec.len>=sigs[0].at){const s=sigs.shift();const fl=s.flip&&R()<.5?-1:1;for(const g of s.segs){out.push([g[0],g[1]*fl,g[2]||wid(),1]);L+=g[0];turn+=g[1]*fl}out.push([spec.str[0]+20,0,wid()]);L+=spec.str[0]+20;continue}
    const want=spec.closed?360*(spec.sign||1)*L/spec.len:0;
    const bias=clamp((want-turn)/120,-1,1);dir=R()<.5+.45*bias?1:-1;
    const n=R()<spec.chain?2+(R()*2|0):1;
    for(let i=0;i<n;i++){const tight=Math.pow(R(),spec.tight||1.2);const r=spec.r[0]+(spec.r[1]-spec.r[0])*tight;let a=spec.ang[0]+(spec.ang[1]-spec.ang[0])*R();if(r>80)a*=.6;if(!spec.closed){if(Math.abs(turn+a*dir)>95)dir=-dir;if(Math.abs(turn+a*dir)>95)a=Math.abs(turn)*.8+10}const l=r*a*DEG;out.push([l,a*dir,wid()]);L+=l;turn+=a*dir;dir=-dir;if(R()<.4){out.push([12+20*R(),0,wid()]);L+=20}}
    const s=spec.str[0]+(spec.str[1]-spec.str[0])*Math.pow(R(),1.6);out.push([s,0,wid()]);L+=s;
  }
  out.push([spec.end||60,0,spec.w[1]]);
  return out;
}
export function elevation(t,spec,R,marks=[]){
  const n=t.n,L=n*STEP,y=new Array(n).fill(0),c=spec.closed;const H=spec.hill||[];
  // H: [harmonic, amplitude, phase]
  for(const[h,a,p]of H)for(let i=0;i<n;i++)y[i]+=a*Math.sin((c?2*Math.PI:Math.PI)*h*i/n+p);
  if(spec.climb)for(let i=0;i<n;i++)y[i]+=spec.climb*i/n;
  const cr=spec.crests||[];for(let[at,h,wd,off]of cr){if(at==='sig')at=((marks[0]||0)*STEP+(off||0))/L;for(let i=0;i<n;i++){let d=(i/n-at)*L;if(c){if(d>L/2)d-=L;if(d<-L/2)d+=L}y[i]+=h*Math.exp(-d*d/(wd*wd))}}
  if(spec.rough)for(let k=0;k<spec.rough;k++){const h=c?5+k*3:5+k*4,a=spec.roughAmp/(1+k*.6),p=R()*6.28;for(let i=0;i<n;i++)y[i]+=a*Math.sin(2*Math.PI*h*i/n+p)}
  let ys=smoothArr(y,8,c);
  // cap the slope
  const G=(spec.maxGrade||.12)*STEP;for(let p=0;p<60;p++){let ch=0;for(let i=0;i<n-(c?0:1);i++){const j=(i+1)%n,d=ys[j]-ys[i];if(Math.abs(d)>G){const e=(Math.abs(d)-G)/2*Math.sign(d);ys[i]+=e;ys[j]-=e;ch=1}}if(!ch)break}
  return smoothArr(ys,6,c);
}
export function shortcut(t,y,spec,R,tries=6000){ // narrow side road that cuts a bend
  const n=t.n;let best=null;const c=spec.closed;const W=spec.cutW||2.7;
  for(let k=0;k<tries;k++){
    const a=60+R()*(n-240)|0,span=40+R()*120|0,b=a+span;if(b>n-60)continue;
    if(Math.abs(t.k[a])>.03||Math.abs(t.k[b])>.03)continue;
    const dx=t.x[b]-t.x[a],dz=t.z[b]-t.z[a],D=Math.hypot(dx,dz);const main=span*STEP;if(main-D<45||D<45)continue;
    const T=D*.9,h0=t.h[a],h1=t.h[b];const side=Math.sign(dx*-Math.cos(h0)+dz*Math.sin(h0));
    const pts=[];let len=0,ok=true,m=Math.max(20,Math.round(D*1.15/STEP));
    const ox=-Math.cos(h0)*side*(t.w[a]-W)*.7,oz=Math.sin(h0)*side*(t.w[a]-W)*.7;const side1=Math.sign((t.x[a]-t.x[b])*-Math.cos(h1)+(t.z[a]-t.z[b])*Math.sin(h1));const px=-Math.cos(h1)*side1*(t.w[b]-W)*.7,pz=Math.sin(h1)*side1*(t.w[b]-W)*.7;
    for(let i=0;i<=m;i++){const u=i/m,u2=u*u,u3=u2*u,A=2*u3-3*u2+1,B=u3-2*u2+u,C=-2*u3+3*u2,E=u3-u2;
      const x=A*(t.x[a]+ox)+B*T*Math.sin(h0)+C*(t.x[b]+px)+E*T*Math.sin(h1),z=A*(t.z[a]+oz)+B*T*Math.cos(h0)+C*(t.z[b]+pz)+E*T*Math.cos(h1);
      if(i)len+=Math.hypot(x-pts[i-1][0],z-pts[i-1][1]);pts.push([x,z])}
    const save=main-len;if(save<45||save>150)continue;
    // curvature and gap checks
    for(let i=1;i<m&&ok;i++){const p=pts[i-1],q=pts[i],r=pts[i+1];const h=Math.atan2(q[0]-p[0],q[1]-p[1]),g=Math.atan2(r[0]-q[0],r[1]-q[1]);let d=Math.abs(g-h);if(d>Math.PI)d=2*Math.PI-d;if(d/(len/m)>1/15)ok=false}
    if(!ok)continue;
    let near=0;for(let i=0;i<=m&&ok;i+=2){const u=i/m;let md=1e9,mj=0;for(let j=0;j<n;j+=3){const d=Math.hypot(t.x[j]-pts[i][0],t.z[j]-pts[i][1]);if(d<md){md=d;mj=j}}if((mj<a-8||mj>b+8)&&md<26)ok=false;if(u>.3&&u<.7&&md<15)ok=false;if(md<t.w[mj]+2.5&&u>.35&&u<.65)ok=false}
    if(!ok)continue;const gr=Math.abs(y[b]-y[a])/len;if(gr>.15)continue;
    const score=-Math.abs(save-75)-gr*100;if(!best||score>best.score)best={score,a,b,len,save,W,pts};
  }
  return best;
}
export const WHY={close:0,len:0,gap:0,height:0,cut:0};
export function makeRoad(spec,seed,tries=4000,quick){
  for(let q=0;q<tries;q++){
    const R=rng(seed*7919+q*31+1);let segs=build(spec,R),t,f=null;
    if(spec.closed){const c=close(segs,spec.sign||1);if(!c){WHY.close++;continue}segs=c.segs;f=c.f;t=c.t;
      // spread the last metre of error
      const n=t.n;for(let i=0;i<n;i++){t.x[i]-=t.ex*i/n;t.z[i]-=t.ez*i/n}
    }else t=trace(segs,null,false);
    if(Math.abs(t.n*STEP-spec.len)>spec.len*.22){WHY.len++;continue}
    if(minGap(t,spec.closed)<(spec.gap||48)){WHY.gap++;continue}
    const marks=[];{let a=0,in_=0,best=0,bi=0;segs.forEach((g,i)=>{const L=Math.max(1,Math.round(g[0]*(f?f[i]:1)/STEP));if(g[3]){const c=Math.abs(g[1])/g[0];if(!in_){in_=1;best=-1}if(c>best){best=c;bi=a+(L>>1)}}else if(in_){in_=0;marks.push(bi)}a+=L})}
    const y=elevation(t,spec,R,marks);
    let bad=false;if(!spec.flat){const st=5;for(let i=0;i<t.n&&!bad;i+=st)for(let j=i+55;j<t.n;j+=st){if(spec.closed&&t.n-(j-i)<55)break;const d=Math.hypot(t.x[i]-t.x[j],t.z[i]-t.z[j]);if(d<90&&Math.abs(y[i]-y[j])>(d-18)*.85){bad=true;break}}}if(bad){WHY.height++;continue}
    const cut=spec.noCut?null:shortcut(t,y,spec,R,quick?800:6000);if(!spec.noCut&&!cut&&!quick){WHY.cut++;continue}
    return{q,t,y,cut,segs,marks};
  }
  return null;
}
export const ROAD_STEP=STEP;
