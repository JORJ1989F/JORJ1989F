// Keys, touch, tilt and pads all become the same few actions.
// Produced by Jack Orville Rose Jr
import {clamp} from './util.js';
export const KEYS={left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],gas:['KeyW','ArrowUp'],brake:['KeyS','ArrowDown'],hand:['Space',''],cam:['KeyC',''],look:['KeyB',''],reset:['KeyR',''],horn:['KeyH',''],pause:['Escape','KeyP']};
export const ACTION={left:'Steer left',right:'Steer right',gas:'Accelerate',brake:'Brake / reverse',hand:'Handbrake',cam:'Change view',look:'Look behind',reset:'Back on the road',horn:'Horn',pause:'Pause'};
const PAD={hand:0,horn:1,cam:3,reset:2,look:4,pause:9};
export class Input{
  constructor(set){this.set=set;this.k={};this.hit={};this.dev='keys';this.st=[0,0];this.pads=[];this.prev=[{},{}];this.touch={steer:0,gas:0,brake:0,hand:0};this.nav=[];this.onDev=()=>{};this.tilt=0;this.phone=matchMedia('(pointer:coarse)').matches;if(this.phone)this.dev='touch';
    addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.target.type==='text')return;if(this.bind){e.preventDefault();const b=this.bind;this.bind=null;b(e.code);return}if(!this.k[e.code]){this.hit[e.code]=performance.now()}this.k[e.code]=1;this.dv('keys');if(/Arrow|Space|Tab|Enter|Escape/.test(e.code))e.preventDefault();const n={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Enter:'ok',Space:'ok',Escape:'back',Backspace:'back',KeyP:'pauseKey'}[e.code];if(n&&(!e.repeat||/up|down|left|right/.test(n)))this.nav.push(n)});
    addEventListener('keyup',e=>{this.k[e.code]=0});addEventListener('blur',()=>{this.k={};this.touch={steer:0,gas:0,brake:0,hand:0}});
    addEventListener('pointerdown',e=>{this.dv(e.pointerType==='touch'?'touch':'keys')},true);
    addEventListener('deviceorientation',e=>{if(e.gamma==null)return;const a=(screen.orientation&&screen.orientation.angle)||window.orientation||0;let v=a===90?e.beta:a===-90||a===270?-e.beta:e.gamma;this.tilt=clamp((v-(this.tilt0||0))/24,-1,1);this.rawTilt=v})}
  dv(d){if(d!==this.dev){this.dev=d;this.onDev(d)}}
  async askTilt(){try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)return await DeviceOrientationEvent.requestPermission()==='granted';return !!window.DeviceOrientationEvent}catch{return false}}
  down(a){const b=this.set.keys[a]||KEYS[a];return this.k[b[0]]||(b[1]&&this.k[b[1]])?1:0}
  once(a){const b=this.set.keys[a]||KEYS[a];for(const c of b)if(c&&this.hit[c]){const f=performance.now()-this.hit[c]<250;delete this.hit[c];if(f)return true}return false}
  poll(){const l=navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected):[];this.pads=l;l.slice(0,2).forEach((p,i)=>{const v=this.prev[i];const B=j=>p.buttons[j]?p.buttons[j].pressed||p.buttons[j].value>.4:false;const now={up:B(12)||p.axes[1]<-.55,down:B(13)||p.axes[1]>.55,left:B(14)||p.axes[0]<-.55,right:B(15)||p.axes[0]>.55,ok:B(0),back:B(1),pauseKey:B(9),x:B(2)};const t=performance.now();for(const k in now){if(now[k]&&(!v[k]||(/up|down|left|right/.test(k)&&t-v[k+'T']>(v[k+'R']?110:380)))){this.nav.push(k);v[k+'R']=!!v[k];v[k+'T']=t;this.dv('pad')}v[k]=now[k]}if(p.axes.some(a=>Math.abs(a)>.5))this.dv('pad');v.b=p.buttons.map(b=>b.pressed);})}
  // player i; two = split screen
  read(i,two,dt,sp,out){const S=this.set;let s=0,g=0,b=0,h=0,digital=true;
    const padFor=two?(this.pads.length>1?this.pads[i]:i===1?this.pads[0]:null):i===0?this.pads[0]:null;
    let L,R,U,D,H;if(two){const K=this.k;const useArrows=i===1;[L,R,U,D,H]=useArrows?[K.ArrowLeft,K.ArrowRight,K.ArrowUp,K.ArrowDown,K.ControlRight||K.Slash]:[K.KeyA,K.KeyD,K.KeyW,K.KeyS,K.Space]}else{L=this.down('left');R=this.down('right');U=this.down('gas');D=this.down('brake');H=this.down('hand')}
    s=(R?1:0)-(L?1:0);g=U?1:0;b=D?1:0;h=H?1:0;
    if(padFor){const p=padFor,dz=S.dead??.1;let a=p.axes[0]||0;a=Math.abs(a)<dz?0:Math.sign(a)*(Math.abs(a)-dz)/(1-dz);if(a){const c=Math.sign(a)*Math.pow(Math.abs(a),1.45);s=c;digital=false;this.st[i]=c}const v=j=>p.buttons[j]?p.buttons[j].value:0;g=Math.max(g,v(7));b=Math.max(b,v(6));h=Math.max(h,v(0)>.5?1:0);this.pad=p}
    if(this.dev==='touch'&&i===0&&!two){const T=this.touch;digital=false;s=S.tilt?this.tilt:T.steer;g=S.autogas||S.autogasT?(T.brake?0:1):T.gas;b=T.brake;h=T.hand;this.st[0]+=(s-this.st[0])*Math.min(1,dt*18)}
    if(S.autogas&&this.dev!=='touch')g=b?0:1;
    // keys ramp like a real wheel: quick, but never a snap
    if(digital){const c=this.st[i];const r=s===0?7.5:(Math.sign(s)!==Math.sign(c)&&c!==0?11:4.6)*(S.sens||1);this.st[i]=c+clamp(s-c,-r*dt,r*dt)}
    out.steer=clamp(this.st[i]*(S.invert?-1:1),-1,1);out.thr=g;out.brk=b;out.hand=h;return out}
  padOnce(a,i=0){const p=this.pads[i],v=this.prev[i];if(!p)return false;const j=PAD[a];const n=p.buttons[j]&&p.buttons[j].pressed;const k='o'+a;const f=n&&!v[k];v[k]=n;return f}
  padHeld(a,i=0){const p=this.pads[i];return p&&p.buttons[PAD[a]]&&p.buttons[PAD[a]].pressed}
  rumble(a,b,ms=80,i=0){if(!this.set.rumble)return;const p=this.pads[i];try{if(p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(a,0,1),weakMagnitude:clamp(b,0,1)}).catch(()=>{})}catch{}if(this.dev==='touch'&&a>.4&&navigator.vibrate)try{navigator.vibrate(Math.min(60,ms*.5))}catch{}}
  take(){const n=this.nav;this.nav=[];return n}
}
export const keyName=c=>c?({ArrowLeft:'Left',ArrowRight:'Right',ArrowUp:'Up',ArrowDown:'Down',Space:'Space',Escape:'Esc',ControlRight:'R Ctrl',ShiftLeft:'L Shift',ShiftRight:'R Shift',ControlLeft:'L Ctrl'}[c]||c.replace(/^Key|^Digit/,'')):'–';
