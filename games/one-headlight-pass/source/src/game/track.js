// A road you can drive on: position, height, grip, walls, racing line.
// Produced by Jack Orville Rose Jr
import {clamp,lerp,smooth,noise2,rng,wrapAng} from '../core/util.js';
import {PLACES} from '../data/places.js';
export const STEP=2,G=9.81;
export const GRIP={asphalt:1.10,wet:.99,gravel:.70,snow:.91,ice:.40,verge:.62};
export class Track{
  constructor(def,road,opt={}){
    this.def=def;this.opt=opt;const m=opt.mirror?-1:1;this.mirror=!!opt.mirror;this.closed=road.closed;
    this.x=Float32Array.from(road.x,v=>v*m);this.z=Float32Array.from(road.z);this.y=Float32Array.from(road.y);this.w=Float32Array.from(road.w);
    const n=this.n=this.x.length;this.len=n*STEP;this.marks=road.marks.map(q=>({name:q[0],i:q[1]}));
    // place per sample (the last road crosses all five)
    this.zone=new Uint8Array(n).fill(def.place||0);if(def.zones){for(let i=0;i<n;i++){let z=0;for(const[f,id]of def.zones)if(i/n>=f)z=PLACES.findIndex(p=>p.id===id);this.zone[i]=z}}
    const h=this.h=new Float32Array(n),k=this.k=new Float32Array(n),g=this.g=new Float32Array(n),b=this.b=new Float32Array(n);
    const I=i=>this.closed?(i%n+n)%n:clamp(i,0,n-1);this.I=I;
    for(let i=0;i<n;i++){const a=I(i-1),c=I(i+1);h[i]=Math.atan2(this.x[c]-this.x[a],this.z[c]-this.z[a]);g[i]=(this.y[c]-this.y[a])/(STEP*(this.closed?2:Math.max(1,c-a)))}
    for(let i=0;i<n;i++){k[i]=-wrapAng(h[I(i+2)]-h[I(i-2)])/(4*STEP)}
    for(let i=0;i<n;i++){let s=0;for(let j=-5;j<=5;j++)s+=k[I(i+j)];b[i]=clamp(s/11*1.9,-.075,.075)}
    this.rx=Float32Array.from(h,a=>-Math.cos(a));this.rz=Float32Array.from(h,a=>Math.sin(a));
    // tunnels and bridges, measured from the named corner
    const m0=this.marks[0]?this.marks[0].i:0;this.tunnel=new Uint8Array(n);this.tunnels=(def.tunnels||[]).map(([a,c])=>{const s=[I(m0+(a/STEP|0)),I(m0+(c/STEP|0))];for(let i=s[0];i!==s[1];i=I(i+1)){this.tunnel[i]=1;if(!this.closed&&i>=n-1)break}return s});
    this.bridge=def.bridge!=null?[I(m0+(def.bridge/STEP|0)-9),I(m0+(def.bridge/STEP|0)+9)]:null;this.isBridge=new Uint8Array(n);if(this.bridge)for(let i=this.bridge[0];i!==this.bridge[1];i=I(i+1))this.isBridge[i]=1;
    // wall distance on each side
    this.wl=new Float32Array(n);this.wr=new Float32Array(n);
    for(let i=0;i<n;i++){const p=PLACES[this.zone[i]];let v=p.verge;if(this.tunnel[i])v=.75;if(this.isBridge[i])v=.5;this.wl[i]=this.wr[i]=this.w[i]+v}
    for(let p=0;p<6;p++)for(const a of[this.wl,this.wr]){const o=a.slice();for(let i=0;i<n;i++)a[i]=(o[I(i-1)]+2*o[i]+o[I(i+1)])/4}
    this.buildGrid();
    this.cut=null;if(road.cut&&!opt.noCut)this.addCut(road.cut,m);
    // ice
    this.ice=[];if(def.ice){const R=rng(def.id.length*31+n);for(let q=0;q<def.ice*(def.open?5:2);q++){const i=60+R()*(n-120)|0;if(this.tunnel[i])continue;const s=R()<.5?-1:1;const zone=PLACES[this.zone[i]].id;if(def.open&&zone!=='summit'&&zone!=='hospital')continue;this.ice.push({i,r:6+R()*5,d:s*(.8+R()*2.4),hw:1.5+R()*1.2})}}
    this.statics=[];this.wind=0;
    this.line=this.racingLine();
  }
  buildGrid(){this.cell=24;this.grid=new Map();for(let i=0;i<this.n;i+=2){const q=((this.x[i]/this.cell)|0)*7919+((this.z[i]/this.cell)|0);let a=this.grid.get(q);if(!a)this.grid.set(q,a=[]);a.push(i)}}
  nearestIndex(x,z){let best=-1,bd=1e9;const cx=(x/this.cell)|0,cz=(z/this.cell)|0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const l=this.grid.get((cx+a)*7919+cz+b);if(l)for(const i of l){const d=(this.x[i]-x)**2+(this.z[i]-z)**2;if(d<bd){bd=d;best=i}}}
    if(best<0)for(let i=0;i<this.n;i+=4){const d=(this.x[i]-x)**2+(this.z[i]-z)**2;if(d<bd){bd=d;best=i}}return best}
  // fractional index + sideways distance (right is positive)
  project(x,z,hint,o){
    const n=this.n;let i=hint==null?this.nearestIndex(x,z):hint|0;let bd=1e18,b=i;
    for(let r=hint==null?3:8,j=-r;j<=r;j++){const q=this.I(i+j),d=(this.x[q]-x)**2+(this.z[q]-z)**2;if(d<bd){bd=d;b=q}}
    if(hint!=null&&bd>900){b=this.nearestIndex(x,z)}
    let t=((x-this.x[b])*Math.sin(this.h[b])+(z-this.z[b])*Math.cos(this.h[b]))/STEP;
    let f=b+clamp(t,-1,1);if(this.closed)f=(f+n)%n;else f=clamp(f,0,n-1.001);
    for(let it=0;it<2;it++){const a=f|0,c=this.I(a+1),u=f-a;const hx=lerp(this.rx[a],this.rx[c],u),hz=lerp(this.rz[a],this.rz[c],u);const px=lerp(this.x[a],this.x[c],u),pz=lerp(this.z[a],this.z[c],u);const e=((x-px)*hz+(z-pz)*-hx)/STEP; // forward = (rz,-rx)
      const k=lerp(this.k[a],this.k[c],u),d=(x-px)*hx+(z-pz)*hz;f+=clamp(e/Math.max(.3,1-k*d),-1,1);if(this.closed)f=(f+n)%n;else f=clamp(f,0,n-1.001)}
    const a=f|0,c=this.I(a+1),u=f-a;const hx=lerp(this.rx[a],this.rx[c],u),hz=lerp(this.rz[a],this.rz[c],u);
    o.f=f;o.i=a;o.u=u;o.d=(x-lerp(this.x[a],this.x[c],u))*hx+(z-lerp(this.z[a],this.z[c],u))*hz;return o;
  }
  at(arr,f){const a=this.closed?Math.floor(((f%this.n)+this.n)%this.n):clamp(Math.floor(f),0,this.n-1),c=this.I(a+1);return lerp(arr[a],arr[c],f-Math.floor(f))}
  point(f,d,o){const n=this.n;if(this.closed)f=((f%n)+n)%n;else f=clamp(f,0,n-1.001);const a=f|0,c=this.I(a+1),u=f-a;o.x=lerp(this.x[a],this.x[c],u)+lerp(this.rx[a],this.rx[c],u)*d;o.z=lerp(this.z[a],this.z[c],u)+lerp(this.rz[a],this.rz[c],u)*d;o.y=lerp(this.y[a],this.y[c],u)-d*lerp(this.b[a],this.b[c],u);o.h=this.h[a]+wrapAng(this.h[c]-this.h[a])*u;return o}
  roadY(i,u,d){const c=this.I(i+1);const hw=this.w[i],e=clamp(d,-hw-1,hw+1);return lerp(this.y[i],this.y[c],u)-e*lerp(this.b[i],this.b[c],u)}
  addCut(c,m){
    const N=c.pts.length,o={};const C=this.cut={a:c.a,b:c.b,W:c.w,lim:c.w+.8,n:N,x:new Float32Array(N),z:new Float32Array(N),y:new Float32Array(N),h:new Float32Array(N),k:new Float32Array(N),rx:new Float32Array(N),rz:new Float32Array(N),g:new Float32Array(N)};
    const ya=this.y[c.a],yb=this.y[c.b];
    for(let i=0;i<N;i++){C.x[i]=c.pts[i][0]*m;C.z[i]=c.pts[i][1]}
    for(let i=0;i<N;i++){const u=i/(N-1);this.project(C.x[i],C.z[i],null,o);const main=this.roadY(o.i,o.u,o.d),out=Math.abs(o.d)-this.w[o.i];C.y[i]=lerp(main,lerp(ya,yb,smooth(0,1,u)),smooth(0,11,out))}
    for(let p=0;p<4;p++){const q=C.y.slice();for(let i=1;i<N-1;i++)C.y[i]=(q[i-1]+2*q[i]+q[i+1])/4}
    for(let i=0;i<N;i++){const a=Math.max(0,i-1),b=Math.min(N-1,i+1);C.h[i]=Math.atan2(C.x[b]-C.x[a],C.z[b]-C.z[a]);C.ds=C.ds||Math.hypot(C.x[1]-C.x[0],C.z[1]-C.z[0]);C.g[i]=(C.y[b]-C.y[a])/Math.max(.1,Math.hypot(C.x[b]-C.x[a],C.z[b]-C.z[a]));C.rx[i]=-Math.cos(C.h[i]);C.rz[i]=Math.sin(C.h[i])}
    let L=0;for(let i=1;i<N;i++)L+=Math.hypot(C.x[i]-C.x[i-1],C.z[i]-C.z[i-1]);C.len=L;C.ds=L/(N-1);
    for(let i=0;i<N;i++){const a=Math.max(0,i-2),b=Math.min(N-1,i+2);C.k[i]=-wrapAng(C.h[b]-C.h[a])/((b-a)*C.ds)}
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<N;i++){x0=Math.min(x0,C.x[i]);x1=Math.max(x1,C.x[i]);z0=Math.min(z0,C.z[i]);z1=Math.max(z1,C.z[i])}C.box=[x0-9,x1+9,z0-9,z1+9];
  }
  projectCut(x,z,o){const C=this.cut;if(!C||x<C.box[0]||x>C.box[1]||z<C.box[2]||z>C.box[3])return null;let bd=1e9,b=0;for(let i=0;i<C.n;i++){const d=(C.x[i]-x)**2+(C.z[i]-z)**2;if(d<bd){bd=d;b=i}}if(bd>144)return null;
    let t=((x-C.x[b])*Math.sin(C.h[b])+(z-C.z[b])*Math.cos(C.h[b]))/C.ds;if((b===0&&t<-.6)||(b===C.n-1&&t>.6))return null;let f=clamp(b+t,0,C.n-1.001);const i=f|0,u=f-i;const hx=lerp(C.rx[i],C.rx[i+1],u),hz=lerp(C.rz[i],C.rz[i+1],u);o.cf=f;o.ci=i;o.cu=u;o.cd=(x-lerp(C.x[i],C.x[i+1],u))*hx+(z-lerp(C.z[i],C.z[i+1],u))*hz;return o}
  // everything a wheel or a car body needs to know about one spot
  probe(x,z,hint,o){
    this.project(x,z,hint,o);const i=o.i,u=o.u,d=o.d,c=this.I(i+1);const hw=lerp(this.w[i],this.w[c],u);o.hw=hw;
    const p=PLACES[this.zone[i]];let y=this.roadY(i,u,d),gr=lerp(this.g[i],this.g[c],u),bk=lerp(this.b[i],this.b[c],u),h=this.h[i],surf=p.surface,amp=.006;o.onCut=0;
    const ad=Math.abs(d);if(this.tunnel[i])surf='wet';
    if(ad>hw){surf='verge';amp=.03;y-=.03*smooth(0,.6,ad-hw)}
    o.f2=o.f;
    if(this.cut&&ad>hw-.2){const q=this.projectCut(x,z,o);if(q&&Math.abs(q.cd)<this.cut.lim+2&&ad>hw){const C=this.cut;const t=smooth(0,2.5,ad-hw);const cy=lerp(C.y[q.ci],C.y[q.ci+1],q.cu);y=lerp(y,cy,t);gr=lerp(gr,C.g[q.ci],t);bk*=1-t;if(t>.5){h=C.h[q.ci];o.onCut=1}surf='gravel';amp=.026;o.f2=C.a+(C.b-C.a)*q.cf/(C.n-1)}}
    for(const e of this.ice){let di=o.f-e.i;if(Math.abs(di)*STEP<e.r&&Math.abs(d-e.d)<e.hw&&ad<hw){surf='ice';break}}
    y+=amp*noise2(x*.55,z*.55)+(amp>.02?.02*noise2(x*.17+9,z*.17):0);
    o.y=y;o.surf=surf;o.h=h;const sx=Math.sin(h),cx=Math.cos(h);// normal
    let nx=-gr*sx+bk*-cx,nz=-gr*cx+bk*sx,ny=1;const L=1/Math.hypot(nx,ny,nz);o.nx=nx*L;o.ny=ny*L;o.nz=nz*L;return o;
  }
  // how far outside the walls is this point? fills push direction
  wall(x,z,hint,o){
    this.project(x,z,hint,o);const c=this.I(o.i+1),L=lerp(this.wl[o.i],this.wl[c],o.u),R=lerp(this.wr[o.i],this.wr[c],o.u);let pen=0,sx=0,sz=0;
    if(!this.closed){if(o.f<=.01){}}
    if(o.d>R){pen=o.d-R;sx=-this.rx[o.i];sz=-this.rz[o.i]}else if(o.d<-L){pen=-L-o.d;sx=this.rx[o.i];sz=this.rz[o.i]}else{o.pen=0;return o}
    const q=this.projectCut(x,z,o);if(q){const e=Math.abs(q.cd)-this.cut.lim;if(e<=0){o.pen=0;return o}if(e<pen){pen=e;const s=-Math.sign(q.cd);sx=this.cut.rx[q.ci]*s;sz=this.cut.rz[q.ci]*s}}
    o.pen=pen;o.px=sx;o.pz=sz;return o;
  }
  racingLine(){
    const n=this.n,I=this.I;const o=new Float32Array(n);const lim=new Float32Array(n);for(let i=0;i<n;i++)lim[i]=Math.max(.6,this.w[i]-1.55);
    const S=4;const px=i=>this.x[i]+this.rx[i]*o[i],pz=i=>this.z[i]+this.rz[i]*o[i];
    for(let it=0;it<260;it++){const st=it<130?S*3:it<210?S:2;for(let q=0;q<n;q++){const i=q,a=I(i-st),b=I(i+st),a2=I(i-2*st),b2=I(i+2*st);if(!this.closed&&(i<2*st||i>=n-2*st)){continue}
      const tx=(-px(a2)+4*px(a)+4*px(b)-px(b2))/6,tz=(-pz(a2)+4*pz(a)+4*pz(b)-pz(b2))/6;let e=(tx-this.x[i])*this.rx[i]+(tz-this.z[i])*this.rz[i];o[i]=clamp(o[i]+(e-o[i])*.55,-lim[i],lim[i])}}
    for(let p=0;p<3;p++){const s=o.slice();for(let i=0;i<n;i++)o[i]=(s[I(i-2)]+s[I(i-1)]+s[i]+s[I(i+1)]+s[I(i+2)])/5}
    const kl=new Float32Array(n);for(let i=0;i<n;i++){const a=I(i-3),b=I(i+3);const x0=px(a),z0=pz(a),x1=px(i),z1=pz(i),x2=px(b),z2=pz(b);const A=Math.hypot(x1-x0,z1-z0),B=Math.hypot(x2-x1,z2-z1),C=Math.hypot(x2-x0,z2-z0);const cr=(x1-x0)*(z2-z0)-(z1-z0)*(x2-x0);kl[i]=2*cr/Math.max(.01,A*B*C)}
    // speed in units of sqrt(grip*g)
    const u=new Float32Array(n);for(let i=0;i<n;i++){let m=0;for(let j=-2;j<=2;j++)m=Math.max(m,Math.abs(kl[I(i+j)]));u[i]=Math.min(60,1/Math.sqrt(Math.max(m,1e-4)))}
    return{o,k:kl,u};
  }
  gripAt(i){const p=PLACES[this.zone[i]];return GRIP[this.tunnel[i]?'wet':p.surface]}
  // target speeds for one car on one night
  speedPlan(mu,vmax,acc,brk){const n=this.n,v=new Float32Array(n);for(let i=0;i<n;i++){const gr=this.gripAt(i)*mu*G;const cr=this.g[this.I(i-3)]-this.g[this.I(i+5)];let c=Math.sqrt(gr)*this.line.u[i];if(cr>.045)c=Math.min(c,Math.sqrt(16*STEP*G*.75/cr));v[i]=Math.min(vmax,c)}
    const B=this.closed?2:1;for(let p=0;p<B;p++)for(let i=n-1;i>=0;i--){if(!this.closed&&i===n-1)continue;const j=this.I(i+1);const kk=Math.abs(this.line.k[i])*v[i]*v[i]/(this.gripAt(i)*mu*G);const a=brk*this.gripAt(i)*mu*G*Math.sqrt(Math.max(.12,1-Math.min(1,kk*kk*.8)))+this.g[i]*G;v[i]=Math.min(v[i],Math.sqrt(v[j]*v[j]+2*Math.max(1,a)*STEP))}
    return v}
}
