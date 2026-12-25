// One car: four wheel rays, springs, tyres, engine. Player and rivals use this same file.
// Produced by Jack Orville Rose Jr
import {Vector3,Quaternion,Matrix4} from 'three';
import {clamp,lerp,sat,smooth} from '../core/util.js';
import {GRIP,G} from './track.js';
const v1=new Vector3(),v2=new Vector3(),v3=new Vector3(),nr=new Vector3(),fw=new Vector3(),sd=new Vector3(),F=new Vector3(),T=new Vector3(),dq=new Quaternion(),qi=new Quaternion();
const TQ=[[0,.45],[.15,.62],[.35,.86],[.55,1],[.75,.97],[.9,.82],[1,.62],[1.08,0]];
const torque=r=>{for(let i=1;i<TQ.length;i++)if(r<TQ[i][0])return lerp(TQ[i-1][1],TQ[i][1],(r-TQ[i-1][0])/(TQ[i][0]-TQ[i-1][0]));return 0};
export class Car{
  constructor(spec,up={},track){
    this.spec=spec;this.track=track;const lv=k=>up[k]||0;
    this.m=spec.mass;this.power=spec.power*1000*(1+.09*lv('engine'));this.mu=spec.grip*(1+.028*lv('tyres'));this.brk=1.02+.07*lv('brakes');this.roll=1+.35*lv('springs');this.lamp=1+.22*lv('lamp');
    this.drag=spec.top*1.0;this.vmax=Math.cbrt(this.power*.86/this.drag)*.985;
    this.gears=[];const g1=13.5,N=5;for(let i=0;i<N;i++)this.gears.push(g1*Math.pow(this.vmax*1.06/g1,i/(N-1)));
    this.p=new Vector3();this.v=new Vector3();this.q=new Quaternion();this.w=new Vector3();
    const Ix=this.m*.30,Iy=this.m*(spec.wb*spec.wb*.22+.12),Iz=this.m*.22;this.I=[Ix*1.4,Iy,Iz];
    this.k=this.m*G/4/.085;this.c=2*.42*Math.sqrt(this.k*this.m/4);this.rest=.085;
    this.wheels=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,f])=>({lx:-s*spec.tw/2,lz:f*spec.wb/2,front:f>0,right:s>0,comp:.085,spin:0,slip:0,N:0,surf:'asphalt',probe:{},rot:0,skid:0,y:0}));
    this.steer=0;this.thr=0;this.bra=0;this.hand=0;this.gear=0;this.rpm=.2;this.shift=0;this.hint=null;this.pr={};this.wl={};
    this.in={steer:0,thr:0,brk:0,hand:0};this.assist=.5;this.abs=true;this.drift=0;this.driftPts=0;this.boost=0;this.slipAng=0;this.speed=0;this.fwdSpeed=0;this.hit=0;this.scrape=0;this.powerMul=1;this.draft=0;this.care=1;this.radius=spec.wid*.5;this.air=0;this.prog=0;this.lastF=null;
    this.hits=[];this.skid=0;this.frontSat=0;this.rearSat=0;this.stuck=0;
  }
  place(f,d,v=0){const o=this.track.point(f,d,{});const i=this.track.I(f|0);this.hint=i;this.p.set(o.x,o.y+this.spec.r+.30,o.z);this.q.setFromAxisAngle(v1.set(0,1,0),o.h);this.v.set(Math.sin(o.h)*v,0,Math.cos(o.h)*v);this.w.set(0,0,0);this.lastF=f;this.steer=0;this.drift=0;this.stuck=0;this.gear=0;this.track.probe(this.p.x,this.p.z,this.hint,this.pr)}
  // small box pushes used for walls and other cars
  impulse(px,pz,jx,jz){this.v.x+=jx/this.m;this.v.z+=jz/this.m;const rx=px-this.p.x,rz=pz-this.p.z;this.w.y+=(rz*jx-rx*jz)/this.I[1]}
  step(dt){
    const s=this.spec,tr=this.track,I=this.in;
    // controls ease in: throttle fills in 0.1 s
    this.thr+=clamp(I.thr-this.thr,-12*dt,10*dt);this.bra+=clamp(I.brk-this.bra,-14*dt,9*dt);this.hand=I.hand;
    fw.set(0,0,1).applyQuaternion(this.q);const up=v3.set(0,1,0).applyQuaternion(this.q);const upy=up.y;
    this.speed=this.v.length();this.fwdSpeed=this.v.dot(fw);const vf=this.fwdSpeed,av=Math.abs(vf);
    this.slipAng=this.speed>3?Math.atan2(this.v.x*-fw.z+this.v.z*fw.x,Math.max(1,vf)):0; // + = sliding right
    const lock=(33-20*sat(av/(this.vmax*.92)))*Math.PI/180; // lock drops 60% at top speed
    let want=I.steer*lock;if(this.assist>0&&av>6){want+=clamp(this.slipAng*.75*this.assist,-.32,.32)}want=clamp(want,-.62,.62);
    this.steer+=clamp(want-this.steer,-5.5*dt,5.5*dt);
    // gearbox
    const top=this.gears[this.gear],r=av/top;this.rpm+=((Math.max(.14,Math.min(1.08,r))+(this.gear===0&&av<4?this.thr*.45:0))-this.rpm)*Math.min(1,14*dt);
    if(this.shift>0)this.shift-=dt;else if(r>.97&&this.gear<4){this.gear++;this.shift=.16;this.shifted=1}else if(this.gear>0&&av<this.gears[this.gear-1]*(this.bra>.1?.86:.70)){this.gear--;this.shift=.10;this.shifted=-1}
    let drive=0;const rev=I.rev;
    if(this.thr>0&&this.shift<=0&&!rev)drive=Math.min(this.power*.86*this.powerMul/Math.max(top*.55,1)*torque(r)*1.03,this.m*9)*this.thr;
    if(this.thr<.05&&av>2)drive-=Math.sign(vf)*this.m*.55*(1-.15*this.gear);
    let brake=this.bra;if(rev){drive=-this.m*3.2*this.bra*(vf>-7?1:0);brake=vf>.5?this.bra:0}
    if(this.boost>0){this.boost-=dt;if(this.thr>.3)drive+=this.m*2.1*Math.min(1,this.boost*3)}
    F.set(0,-this.m*G,0);T.set(0,0,0);
    const dr=this.drag*(1-.32*this.draft)*this.speed;F.addScaledVector(this.v,-dr-(this.speed>.1?this.m*.012*G/Math.max(1,this.speed):0));
    if(tr.wind)F.x+=tr.wind*this.m*.35*(tr.windX||0),F.z+=tr.wind*this.m*.35*(tr.windZ||0);
    let ground=0,rearSat=0,frontSat=0,worst=0;
    for(let i=0;i<4;i++){const W=this.wheels[i];
      v1.set(W.lx,-.04,W.lz).applyQuaternion(this.q);const ax=this.p.x+v1.x,ay=this.p.y+v1.y,az=this.p.z+v1.z;
      const P=tr.probe(ax,az,this.hint,W.probe);nr.set(P.nx,P.ny,P.nz);
      const dist=(ay-P.y)/Math.max(.5,upy);let comp=s.r+.30+.0-dist+.045;W.y=-dist+s.r; // comp measured from full droop
      // velocity at contact
      const wx=this.w.x,wy=this.w.y,wz=this.w.z;v2.set(this.v.x+wy*v1.z-wz*v1.y,this.v.y+wz*v1.x-wx*v1.z,this.v.z+wx*v1.y-wy*v1.x);
      const vn=v2.dot(nr);W.surf=P.surf;
      if(comp<=0){W.N=0;W.comp=0;W.slip=0;W.skid=0;W.rot+=vf*dt/s.r;continue}
      let N=this.k*comp-this.c*vn;if(comp>.17)N+=this.k*7*(comp-.17);N=clamp(N,0,this.m*G*2.2);W.comp=comp;W.N=N;ground++;
      // tyre directions
      const a=W.front?-this.steer:0;const ca=Math.cos(a),sa=Math.sin(a);sd.set(-ca,0,sa).applyQuaternion(this.q);// right of wheel
      sd.addScaledVector(nr,-sd.dot(nr)).normalize();const fx=nr.y*sd.z-nr.z*sd.y,fy=nr.z*sd.x-nr.x*sd.z,fz=nr.x*sd.y-nr.y*sd.x; // forward = n x right
      const vl=v2.x*fx+v2.y*fy+v2.z*fz,vs=v2.dot(sd);
      let mu=GRIP[P.surf]*this.mu*(W.front?.985:1.05)*(1-.07*(N/(this.m*G/4)-1));const cap=mu*N;
      let share=s.drive==='rwd'?(W.front?0:.5):s.drive==='fwd'?(W.front?.5:0):(W.front?.22:.28);
      let fL=drive*share;const bk=brake*this.m*G*this.brk*(W.front?.31:.19);let lockd=0;
      if(bk>0)fL-=Math.sign(vl)*bk*sat(Math.abs(vl)/.6);
      if(this.hand&&!W.front){fL=-Math.sign(vl)*cap*.55;lockd=.62}
      let spinning=0;const lim=cap*(this.abs?.94:1);if(Math.abs(fL)>lim){spinning=(Math.abs(fL)-lim)/cap;if(this.abs&&!lockd&&!(drive>0&&brake<.1&&!W.front&&this.assist<.35)){fL=Math.sign(fL)*lim*.97;spinning*=.3}else{fL=Math.sign(fL)*lim*.88;lockd=Math.max(lockd,.45)}}
      const al=Math.atan2(vs,Math.abs(vl)+.35);const B=W.front?8.4:9.6;let fS=-Math.sin(1.42*Math.atan(B*al))*cap*sat(Math.hypot(vl,vs)/1.2);
      const room=Math.sqrt(Math.max(.12*cap*cap,cap*cap-fL*fL*.86));fS=clamp(fS,-room,room)*(1-lockd);
      const satr=Math.abs(al)/.21;if(W.front)frontSat=Math.max(frontSat,satr);else rearSat=Math.max(rearSat,satr);
      W.slip=clamp((Math.abs(al)*Math.abs(vl)*.13-.35)+spinning*1.2+(lockd?.6:0),0,1.6)*sat(this.speed/3);W.skid=W.slip;worst=Math.max(worst,W.slip);
      v2.set(fx*fL+sd.x*fS+nr.x*N,fy*fL+sd.y*fS+nr.y*N,fz*fL+sd.z*fS+nr.z*N);F.add(v2);
      // contact below the attachment; springs upgrade lowers the roll arm
      const arm=(s.cg*.86)/this.roll;const cx=v1.x,cy=-arm,cz=v1.z;T.x+=cy*v2.z-cz*v2.y;T.y+=cz*v2.x-cx*v2.z;T.z+=cx*v2.y-cy*v2.x;
      W.rot+=(lockd&&brake>.1?0:vl*(1+spinning*1.5))*dt/s.r;
    }
    this.air=ground?0:this.air+dt;this.skid=worst;this.frontSat=frontSat;this.rearSat=rearSat;
    // yaw calm: the assist slider only ever removes spin, it never steers for you
    if(ground>1){const damp=.35+1.5*this.assist*smooth(.9,2.2,rearSat);T.y-=this.w.y*this.I[1]*damp}
    // keep it wheels-down
    if(upy<.94){v2.set(0,1,0);v1.copy(up).cross(v2);T.addScaledVector(v1,this.m*(ground?6:3));this.w.multiplyScalar(1-2*dt)}
    this.v.addScaledVector(F,dt/this.m);
    qi.copy(this.q).invert();T.applyQuaternion(qi);v1.copy(this.w).applyQuaternion(qi);
    v1.x+=T.x/this.I[0]*dt;v1.y+=T.y/this.I[1]*dt;v1.z+=T.z/this.I[2]*dt;v1.x*=1-.6*dt;v1.z*=1-.6*dt;this.w.copy(v1).applyQuaternion(this.q);const wm=this.w.length();if(wm>7)this.w.multiplyScalar(7/wm);
    this.p.addScaledVector(this.v,dt);dq.set(this.w.x*dt/2,this.w.y*dt/2,this.w.z*dt/2,0).multiply(this.q);this.q.x+=dq.x;this.q.y+=dq.y;this.q.z+=dq.z;this.q.w+=dq.w;this.q.normalize();
    if(this.speed<.35&&this.thr<.05&&!rev&&ground>2){this.v.multiplyScalar(.9);this.w.multiplyScalar(.9)}
    // drift: slide over a second with the gas on and you leave with a push
    const sl=Math.abs(this.slipAng);if(sl>.17&&sl<1.1&&this.speed>10&&ground>2){this.drift+=dt;this.driftPts+=sl*this.speed*dt*1.6}else if(this.drift>0){if(this.drift>1&&this.thr>.3&&sl<.3){this.boost=Math.min(1.5,.6+this.drift*.35);this.boosted=1}if(this.drift>.45)this.driftEnd=this.drift;this.drift=0}
    this.walls(dt);
    const o=tr.probe(this.p.x,this.p.z,this.hint,this.pr);this.hint=o.i;const n=tr.n;
    if(this.lastF!=null){let df=o.f2-this.lastF;if(tr.closed){if(df>n/2)df-=n;if(df<-n/2)df+=n}if(Math.abs(df)<40)this.prog+=df}this.lastF=o.f2;
    if(this.p.y<o.y-.2){this.p.y=o.y+.35;this.v.y=Math.max(0,this.v.y)}
    this.stuck=(this.speed<1.2)?(this.stuck||0)+dt:0;
  }
  walls(dt){
    const s=this.spec,tr=this.track,L=s.len*.46,W=s.wid*.48;this.scrape*=.9;this.hit*=.9;
    for(let i=0;i<4;i++){v1.set(i&1?W:-W,0,i&2?-L:L).applyQuaternion(this.q);const x=this.p.x+v1.x,z=this.p.z+v1.z;const o=tr.wall(x,z,this.hint,this.wl);if(o.pen>0)this.push(x,z,o.px,o.pz,o.pen,.22,'wall')}
    for(const c of tr.statics){if(c.off)continue;const dx=this.p.x-c.x,dz=this.p.z-c.z;if(dx*dx+dz*dz>49)continue;
      // nearest point of the car box to the post
      v1.set(-dx,0,-dz).applyQuaternion(qi.copy(this.q).invert());const bx=clamp(v1.x,-W,W),bz=clamp(v1.z,-L,L);const ex=v1.x-bx,ez=v1.z-bz;const d=Math.hypot(ex,ez);if(d<c.r){let nx,nz;if(d<1e-3){nx=0;nz=v1.z>0?-1:1}else{nx=-ex/d;nz=-ez/d}v2.set(nx,0,nz).applyQuaternion(this.q);v1.set(bx,0,bz).applyQuaternion(this.q);this.push(this.p.x+v1.x,this.p.z+v1.z,v2.x,v2.z,c.r-d,.25,c.kind||'rock')}}
  }
  push(x,z,nx,nz,pen,rest,kind){
    this.p.x+=nx*pen*.8;this.p.z+=nz*pen*.8;const rx=x-this.p.x,rz=z-this.p.z;const vx=this.v.x+this.w.y*rz,vz=this.v.z-this.w.y*rx;const vn=vx*nx+vz*nz;if(vn>=0)return;
    const rn=rz*nx-rx*nz;const im=1/(1/this.m+rn*rn/this.I[1]);const j=-(1+rest)*vn*im;const tx=-nz,tz=nx,vt=vx*tx+vz*tz;const jt=clamp(-vt*im*.4,-j*.22,j*.22);
    this.impulse(x,z,nx*j+tx*jt,nz*j+tz*jt);const f=-vn;if(f>1.2){this.hit=Math.max(this.hit,f);this.hits.push({x,z,f,kind});this.care=Math.max(0,this.care-Math.max(0,f-2.5)*.007)}else this.scrape=Math.min(1,Math.abs(vt)/20);
  }
}
export function carContact(a,b){ // two capsules
  const dx=b.p.x-a.p.x,dz=b.p.z-a.p.z;if(dx*dx+dz*dz>40||Math.abs(a.p.y-b.p.y)>2)return 0;let hit=0;
  const ends=c=>{const l=c.spec.len*.5-c.radius;const f=c._f||(c._f=new Vector3());f.set(0,0,1).applyQuaternion(c.q);return l};const la=ends(a),lb=ends(b);
  for(const i of[-1,0,1])for(const j of[-1,0,1]){const ax=a.p.x+a._f.x*la*i,az=a.p.z+a._f.z*la*i,bx=b.p.x+b._f.x*lb*j,bz=b.p.z+b._f.z*lb*j;let nx=bx-ax,nz=bz-az;const d=Math.hypot(nx,nz)||.01,R=a.radius+b.radius;if(d>=R)continue;nx/=d;nz/=d;const pen=R-d,ma=b.fixed?0:0;const wa=b.fixed?1:b.m/(a.m+b.m),wb=1-wa;a.p.x-=nx*pen*wa*.6;a.p.z-=nz*pen*wa*.6;if(!b.fixed){b.p.x+=nx*pen*wb*.6;b.p.z+=nz*pen*wb*.6}
    const cx=ax+nx*a.radius,cz=az+nz*a.radius;const va=[a.v.x+a.w.y*(cz-a.p.z),a.v.z-a.w.y*(cx-a.p.x)],vb=[b.v.x+(b.w?b.w.y*(cz-b.p.z):0),b.v.z-(b.w?b.w.y*(cx-b.p.x):0)];const rel=(vb[0]-va[0])*nx+(vb[1]-va[1])*nz;if(rel>=0)continue;
    const J=-(1.25)*rel/(1/a.m+(b.fixed?0:1/b.m))*.8;a.impulse(a.p.x+(cx-a.p.x)*.5,a.p.z+(cz-a.p.z)*.5,-nx*J,-nz*J);if(!b.fixed)b.impulse(b.p.x+(cx-b.p.x)*.5,b.p.z+(cz-b.p.z)*.5,nx*J,nz*J);const f=-rel;hit=Math.max(hit,f);if(f>1){a.hits.push({x:cx,z:cz,f,kind:'car',other:b});if(b.hits)b.hits.push({x:cx,z:cz,f,kind:'car',other:a});a.care=Math.max(0,a.care-Math.max(0,f-3)*.006)}}
  return hit;
}
