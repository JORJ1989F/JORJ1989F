// A rival at the wheel. Same car, same pedals, same rules as the player. No catch-up help.
// Produced by Jack Orville Rose Jr
import {clamp,lerp,sat,wrapAng,rng} from '../core/util.js';
import {STEP,G,GRIP} from './track.js';
export class Driver{
  constructor(car,who,level,seed){this.c=car;this.who=who;this.R=rng(seed+who.voice);this.level=level;this.off=0;this.state='line';this.brave=1;this.missT=6+this.R()*10;this.useCut=false;this.cutLap=-1;this.plan();this.lane=(this.R()-.5)*2*(who.line||0);this.rev=0;this.want='hold the line'}
  plan(){const t=this.c.track,w=this.who;const s=(w.skill||.9)*this.level.skill;this.mu=this.c.mu*(.40+.575*s*s);this.foot=this.level.foot||1;this.v=t.speedPlan(this.mu,this.c.vmax*(.3+.7*this.foot),3,(w.brake||.9)*.70);if(t.cut){const C=t.cut;this.cv=new Float32Array(C.n);const g=GRIP.gravel*this.mu*G*.88;for(let i=0;i<C.n;i++)this.cv[i]=Math.min(26,Math.sqrt(g/Math.max(.004,Math.abs(C.k[i]))));for(let i=C.n-2;i>=0;i--)this.cv[i]=Math.min(this.cv[i],Math.sqrt(this.cv[i+1]**2+2*3*C.ds))}}
  step(dt,cars,obst,time){
    const c=this.c,t=c.track,n=t.n,o=c.pr,I=c.in;const v=Math.max(0,c.fwdSpeed);let f=o.f;
    // mistakes: brakes late or drifts wide for a moment; twice as likely with someone on the bumper
    this.missT-=dt*(this.pressed?2:1);if(this.missT<0){this.missT=(5+this.R()*9)/Math.max(.02,(this.who.miss||.1)*4);this.brave=1.10+this.R()*.10;this.braveT=1.6;this.wob=(this.R()-.5)*2.4;this.state='mistake'}
    if(this.braveT>0){this.braveT-=dt;if(this.braveT<=0){this.brave=1;this.wob=0;this.state='line'}}
    const C=t.cut,onCut=this.useCut&&C&&f>C.a-24&&f<C.b-4||o.onCut;
    if(C&&!this.useCut&&f>C.a-60&&f<C.a-40&&this.cutLap!==Math.floor(c.prog/n)){this.cutLap=Math.floor(c.prog/n);const p=(this.who.cut?.75:0)+(this.level.brutal?.25:0);if(!t.def.event||c.prog<n)this.useCut=this.R()<p}
    if(C&&this.useCut&&(f>C.b+4||f<C.a-70))this.useCut=false;
    let tx,tz,vt=99;const Ld=2.6+v*.22;
    if(onCut){this.state='shortcut';let ci;if(o.onCut&&o.cf!=null)ci=o.cf+Ld/C.ds;else ci=(f*STEP+Ld-C.a*STEP)/C.ds;if(ci<0){const p=t.point(f+Ld/STEP,t.at(t.line.o,f+Ld/STEP),this._p||(this._p={}));tx=p.x;tz=p.z}else if(ci>=C.n-1){const e=C.b+(ci-(C.n-1))*C.ds/STEP;const p=t.point(e,t.at(t.line.o,e)*.4,this._p||(this._p={}));tx=p.x;tz=p.z}else{const a=ci|0,u=ci-a;tx=lerp(C.x[a],C.x[a+1],u);tz=lerp(C.z[a],C.z[a+1],u)}
      const cc=clamp((o.onCut?o.cf:(f-C.a)*STEP/C.ds)+v*.25/C.ds,0,C.n-1)|0;if(f<C.a){const d=(C.a-f)*STEP;vt=Math.sqrt(this.cv[0]**2+2*4*Math.max(0,d))}else vt=this.cv[cc]}
    else{
      const fl=f+Ld/STEP;let off=t.at(t.line.o,fl);const hw=t.at(t.w,fl)-1.15;off+=this.lane*(1-sat(Math.abs(t.at(t.line.k,fl))*30))+(this.wob||0);
      vt=t.at(this.v,f+v*.16/STEP)*this.brave;
      // look for someone or something in the way
      const myd=o.d;let block=0;this.pressed=false;let best=null;
      for(const q of cars){if(q===c||q.done&&q.speed<1)continue;let ds=(q.prog-c.prog);ds-=Math.round(ds/n)*n*(t.closed?1:0);ds*=STEP;const qd=q.pr.d;
        if(ds>-13&&ds<-2&&Math.abs(qd-myd)<3)this.pressed=true;
        const cl=c.speed-q.speed;if(ds>1.5&&ds<8+Math.max(0,cl)*2.2+v*.35&&Math.abs(qd-(off*.5+myd*.5))<2.2){if(!best||ds<best.ds)best={ds,d:qd,v:q.speed,cl}}
        // side by side: leave room
        if(Math.abs(ds)<4.5&&Math.abs(qd-myd)<3.0){const s=Math.sign(myd-qd)||1;off=s>0?Math.max(off,qd+2.35):Math.min(off,qd-2.35);block=1}
        // defenders move over once to cover the inside
        const ag=this.who.agg*(this.level.brutal?1.4:1);if(ds<-3&&ds>-16&&q.speed>c.speed-.5&&ag>.8&&Math.abs(t.at(t.line.k,f+20))<.012){off=lerp(off,clamp(qd,-hw,hw),.6);this.state='defend'}}
      for(const b of obst){let ds=b.f-f;if(t.closed)ds-=Math.round(ds/n)*n;ds*=STEP;if(ds>-2&&ds<22+v*1.5){const mid=(b.d0+b.d1)/2;const roomL=b.d0+hw+1.15,roomR=hw+1.15-b.d1;const go=roomR>roomL?Math.min(hw,b.d1+1.55):Math.max(-hw,b.d0-1.55);if(b.v){best=!best||ds<best.ds?{ds,d:mid,v:b.v,go,cl:v-b.v}:best}else{off=lerp(off,go,sat(1.7-ds/(8+v*1.1)));if(ds<50)vt=Math.min(vt,Math.max(9,10+ds*.32))}}}
      if(best){this.state='pass';const side=best.go!=null?best.go:(best.d>(t.at(t.line.o,fl)*.3)?best.d-2.5:best.d+2.5);let go=clamp(side,-hw,hw);if(Math.abs(go-best.d)<2.1)go=clamp(best.d+(best.d>0?-2.5:2.5),-hw,hw);const near=sat(1.5-best.ds/(10+v*.5));off=lerp(off,go,near);if(best.ds<7+v*.18&&Math.abs(myd-best.d)<2)vt=Math.min(vt,Math.max(3,best.v+(best.ds-6)*.6))}
      else if(this.state!=='mistake'&&this.state!=='defend')this.state='line';
      this.off+=clamp(off-this.off,-(5+v*.1)*dt,(5+v*.1)*dt);const od=clamp(this.off,-hw,hw);const p=t.point(fl,od,this._p||(this._p={}));tx=p.x;tz=p.z;
    }
    const hd=Math.atan2(2*(c.q.x*c.q.z+c.q.w*c.q.y),1-2*(c.q.x*c.q.x+c.q.y*c.q.y));const a=wrapAng(Math.atan2(tx-c.p.x,tz-c.p.z)-hd);const dist=Math.max(3,Math.hypot(tx-c.p.x,tz-c.p.z));
    const kap=2*Math.sin(a)/dist;let st=-Math.atan(c.spec.wb*kap)*1.22;const lock=(33-20*sat(v/(c.vmax*.92)))*Math.PI/180;I.steer=clamp(st/lock,-1,1);
    // pedals
    const e=vt-v;let thr=e>0?clamp(e*.55+.25,0,1):0,brk=e<-.7?clamp(-e*.34,0,1):0;
    if(v>8){thr*=clamp(1.75-c.rearSat,.12,1);if(c.frontSat>1.5)thr*=.6;if(c.rearSat>1.3)brk*=.5}const kk=Math.abs(I.steer);if(kk>.75&&v>12)thr*=.7;I.thr=thr*this.foot;I.brk=brk;I.hand=0;I.rev=false;
    if(c.stuck>1.6)this.rev=1.5;if(this.rev>0){this.rev-=dt;I.rev=true;I.brk=1;I.thr=0;I.steer=-I.steer;if(this.rev<=0)c.stuck=0;}
    // turned round: come back gently
    if(Math.abs(wrapAng(hd-o.h))>1.9&&v<9&&this.rev<=0){I.thr=.5;I.steer=a>0?-1:1}
  }
}
