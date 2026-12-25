// Rules of a night: start, laps, places, traffic, surprises, results.
// Produced by Jack Orville Rose Jr
import {Vector3} from 'three';
import {clamp,lerp,sat,smooth,rng} from '../core/util.js';
import {Track,STEP} from './track.js';
import {Car,carContact} from './car.js';
import {Driver} from './driver.js';
import {CARS} from '../data/cars.js';
import {CAST,LEVELS} from '../data/cast.js';
import {LAPS,PLACES} from '../data/places.js';
export class Race{
  constructor(o){ // {def,road,mode,level,players:[{car,up,paint}],rivals:[ids],mirror,seed}
    this.o=o;this.def=o.def;this.track=o.track||new Track(o.def,o.road,{mirror:o.mirror});const t=this.track;this.mode=o.mode;this.level=LEVELS[o.level||'normal'];
    this.laps=t.closed?(o.laps||LAPS):1;this.cars=[];this.drivers=[];this.time=0;this.count=o.noCount?0:3.6;this.state='count';this.ev=[];this.R=rng((o.seed||1)*13+7);
    const riv=o.rivals||[],total=riv.length+o.players.length;let slot=0;
    const grid=(k)=>{const row=Math.floor(k/2);const d=(k%2?1:-1)*1.9;return[t.closed?t.n-6-row*4.6-(k%2)*1.8:40-row*4.6-(k%2)*1.8,d]};
    // rivals line up in front, champions first
    const order=[...riv].sort((a,b)=>CAST[b].skill-CAST[a].skill);
    for(const id of order){const who=CAST[id];const c=new Car(CARS[who.car],o.rivalUp||{},t);c.id=id;c.who=who;const g=grid(slot++);c.place(...g);c.prog=g[0]-(t.closed?t.n:0);this.cars.push(c);const d=new Driver(c,who,this.level,(o.seed||1)*7+slot);this.drivers.push(d);c.assist=.55}
    this.players=o.players.map((p,i)=>{const c=new Car(CARS[p.car],p.up||{},t);c.id='player'+(i||'');c.player=i+1;c.paint=p.paint;const g=grid(slot++);if(total===1)g[1]=0;c.place(...g);c.prog=g[0]-(t.closed?t.n:0);c.assist=p.assist??this.level.assist;this.cars.push(c);return c});
    if(o.autopilot)this.players.forEach((c,i)=>{this.drivers.push(new Driver(c,{...CAST[o.autopilot]||{skill:.93,brake:.92,line:0,miss:0,agg:0,voice:9},cut:0},o.autoLevel||LEVELS.hard,5+i));c.assist=.55});
    this.cars.forEach(c=>{c.lap=0;c.lapT=[];c.lapStart=0;c.done=0;c.best=null;c.pos=1;c.cuts=0;c.falls=0});
    this.traffic=[];if(o.def.traffic&&o.mode!=='trial'&&o.mode!=='shift')for(let i=0;i<o.def.traffic;i++){const f=(t.n*(i+.45)/o.def.traffic+this.R()*40)|0;this.traffic.push(this.makeLorry(f))}
    this.obst=[];this.event=null;if(o.def.event&&o.mode!=='trial')this.setupEvent(o.def.event);
    this.clock=o.clock||0; // countdown modes
    this.finished=false;this.rank();
  }
  makeLorry(f){const t=this.track;const l={p:new Vector3(),v:new Vector3(),q:null,f,d:2.1,speed:11,spec:{len:7.4,wid:2.2},radius:1.12,fixed:true,m:9000,h:0,b:{f,d0:.9,d1:3.4,v:11}};this.moveLorry(l,0);return l}
  moveLorry(l,dt){const t=this.track;l.f=(l.f+l.speed*dt/STEP)%t.n;l.d=Math.min(2.3,t.at(t.w,l.f)-1.5);const o=t.point(l.f,l.d,l._o||(l._o={}));const vx=dt?(o.x-l.p.x)/dt:0,vz=dt?(o.z-l.p.z)/dt:0;l.p.set(o.x,o.y+.6,o.z);l.v.set(vx,0,vz);l.h=o.h;l.pitch=t.at(t.g,l.f);l.b.f=l.f+.0;l.b.d0=l.d-1.15;l.b.d1=l.d+1.15}
  setupEvent(kind){const t=this.track,n=t.n;const E=this.event={kind,on:false,t:0};
    const spot=(i0,sideWant)=>{ // a straightish place
      let best=i0,b=9;for(let i=i0-60;i<i0+60;i++){const q=t.I(i);if(t.tunnel[q]&&kind!=='rockfall')continue;let m=0;for(let j=-12;j<=12;j++)m=Math.max(m,Math.abs(t.k[t.I(q+j)]));if(t.cut&&q>t.cut.a-20&&q<t.cut.b+20)m+=1;if(m<b){b=m;best=q}}return best};
    if(kind==='treefall'||kind==='rockfall'||kind==='snowslide'){const i=E.i=spot((n*.80)|0);E.side=this.R()<.5?-1:1;const w=t.w[i],L=t.wl[i];E.parts=[];
      const a=-L-.5,b=kind==='treefall'?.4:kind==='rockfall'?.2:.9; // blocked from the wall to just past the middle
      const step=kind==='treefall'?.75:1.25;for(let d=a;d<=b;d+=step){const o=t.point(i+(kind==='treefall'?(d-a)*.10:(this.R()-.5)*1.6),d*E.side,{});E.parts.push({x:o.x,z:o.z,y:o.y,r:kind==='treefall'?.42:.75+this.R()*.35,d:d*E.side,off:true,kind:kind==='treefall'?'wood':kind==='rockfall'?'rock':'snow'})}
      t.statics.push(...E.parts);const lo=Math.min(a*E.side,(b+.7)*E.side),hi=Math.max(a*E.side,(b+.7)*E.side);E.ob={f:i,d0:lo,d1:hi,v:0}}
  }
  trigger(){const E=this.event;if(!E||E.on)return;E.on=true;E.t=0;this.ev.push({t:'event',kind:E.kind})}
  progress01(c){return c.prog/(this.track.n*this.laps)}
  rank(){const s=[...this.cars].sort((a,b)=>(a.done&&b.done)?a.done-b.done:a.done?-1:b.done?1:b.prog-a.prog);s.forEach((c,i)=>c.pos=i+1);this.order=s}
  reset(c){const t=this.track;let f=c.pr.f2??c.pr.f;const i=t.I(f|0);const o={};c.place(i,clamp(t.line.o[i]*.3,-2,2),5);c.falls++;c.lastF=i;c.resetT=1.2;this.ev.push({t:'reset',c})}
  step(dt){
    const t=this.track;
    if(this.state==='count'){const a=Math.ceil(this.count);this.count-=dt;const b=Math.ceil(this.count);if(b!==a&&b>=0&&b<=3)this.ev.push({t:'count',n:b});if(this.count<=0){this.state='go';this.ev.push({t:'go'})}}
    const go=this.state!=='count';if(go&&!this.finished)this.time+=dt;
    for(const l of this.traffic)if(go)this.moveLorry(l,dt);
    const obs=this.obst.length||this.traffic.length?this.obst.concat(this.traffic.map(l=>l.b)):this.obst;
    if(go)for(const d of this.drivers){const c=d.c;if(c.done&&this.o.autopilot!==undefined&&c.player){}d.step(dt,this.cars,obs,this.time);if(c.done){c.in.thr=Math.min(c.in.thr,.35)}}
    for(const c of this.cars){if(!go){c.in.brk=1;const th=c.in.thr;c.in.thr=0;c.revving=th;c.in.steer=c.player?c.in.steer:0}
      // slipstream
      let dr=0;if(c.speed>15)for(const q of this.cars){if(q===c)continue;const dx=q.p.x-c.p.x,dz=q.p.z-c.p.z,d=dx*dx+dz*dz;if(d<300&&d>9){const a=(dx*c.v.x+dz*c.v.z)/(Math.sqrt(d)*c.speed);if(a>.965)dr=Math.max(dr,1-Math.sqrt(d)/17.5)}}c.draft+=(dr-c.draft)*2*dt;
      c.step(dt);
      if(c.resetT>0)c.resetT-=dt;
      if(!c.player&&c.stuck>5.5)this.reset(c);
      if(!t.closed&&c.prog<0&&c.p){}
    }
    for(let i=0;i<this.cars.length;i++){const a=this.cars[i];for(let j=i+1;j<this.cars.length;j++){if(a.resetT>0||this.cars[j].resetT>0)continue;carContact(a,this.cars[j])}
      for(const l of this.traffic){if(a.resetT>0)continue;lorryHit(a,l)}}
    // laps
    for(const c of this.cars){const L=Math.floor(c.prog/t.n);if(go&&!c.done&&L>c.lap){c.lap=L;const lt=this.time-c.lapStart;c.lapStart=this.time;c.lapT.push(lt);if(!c.best||lt<c.best)c.best=lt;this.ev.push({t:'lap',c,n:L,lt});
        if(L>=this.laps){c.done=this.time;this.ev.push({t:'finish',c})}}
      if(!t.closed&&go&&!c.done&&c.pr.f>=t.n-22){c.done=this.time;this.ev.push({t:'finish',c})}}
    this.rank();
    // last-lap surprise fires when the leader of the pack reaches the last lap's middle
    const E=this.event;if(E){if(!E.on){const lead=Math.max(...this.cars.map(c=>c.prog));const at=E.kind==='finale'?.735:E.kind==='daybreak'?.52:t.closed?(this.laps-1+(E.i?Math.max(.08,E.i/t.n-.28):.12))/this.laps:.5;if(lead/(t.n*this.laps)>=at)this.trigger()}
      else{E.t+=dt;if(E.parts&&!E.down&&E.t>1.25){E.down=true;for(const p of E.parts)p.off=false;this.obst.push(E.ob);this.ev.push({t:'eventDown',kind:E.kind,i:E.i});
          for(const c of this.cars)for(const p of E.parts)if(Math.hypot(c.p.x-p.x,c.p.z-p.z)<4.5){this.reset(c);break}}}}
    if(!this.finished&&this.players.length&&this.players.every(c=>c.done))this.finished=true;
  }
  // finishing order when the player stops: project the rest from their pace so nobody waits
  results(){const t=this.track;return[...this.cars].map(c=>({id:c.id,player:c.player||0,time:c.done||(this.time+Math.max(0,(t.n*this.laps-c.prog))*STEP/Math.max(12,c.prog*STEP/Math.max(1,this.time))),done:!!c.done,best:c.best,care:c.care,drift:Math.round(c.driftPts),falls:c.falls})).sort((a,b)=>a.time-b.time)}
}
function lorryHit(a,l){const dx=a.p.x-l.p.x,dz=a.p.z-l.p.z;if(dx*dx+dz*dz>64)return;const s=Math.sin(l.h),c=Math.cos(l.h);for(const e of[-2.6,-1.3,0,1.3,2.6]){const x=l.p.x+s*e,z=l.p.z+c*e;const f=a._f||(a._f=new Vector3());f.set(0,0,1).applyQuaternion(a.q);const la=a.spec.len*.5-a.radius;for(const i of[-1,0,1]){const ax=a.p.x+f.x*la*i,az=a.p.z+f.z*la*i;let nx=ax-x,nz=az-z;const d=Math.hypot(nx,nz)||.01,R=a.radius+l.radius;if(d>=R)continue;nx/=d;nz/=d;const v0x=a.v.x,v0z=a.v.z;a.v.x-=l.v.x;a.v.z-=l.v.z;a.push(ax-nx*a.radius,az-nz*a.radius,nx,nz,R-d,.2,'car');a.v.x+=l.v.x;a.v.z+=l.v.z}}}
