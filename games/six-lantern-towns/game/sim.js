// The whole game with no graphics: runs the same in the app, the browser and the robot tests.
import {T} from '../data/tuning.js'; import {ENEMIES,MINIS} from '../data/enemies.js'; import {ZONES} from '../data/zones.js'; import {UPGRADES} from '../data/upgrades.js'; import {TOWNS} from '../data/towns.js';
import {rng,clamp,dist} from '../core/rng.js'; import {expand,endlessWave} from './formations.js'; import {makeBoss,stepBoss,burstBoss} from './bosses.js';
const BX=(p0,p1,p2,u)=>(1-u)*(1-u)*p0+2*u*(1-u)*p1+u*u*p2;
export class Sim{
  constructor(o={}){
    Object.assign(this,{mode:'story',diff:'normal',tool:'star',players:1,zone:0,wave:0,loop:0,seed:(Math.random()*1e9)|0,autoBase:true},o); delete this.snap;
    this.D={...T.difficulty[this.diff]}; this.toolD=T.tools[this.tool]; this.rnd=rng(this.seed); this.events=[]; this.time=0; this.score=0; this.up={}; this.link=0; this.links={}; this.mercy=0;
    this.stats={kills:{},total:0,shots:0,hits:0,ferries:0,pairs:0,lampKills:0,bergSaves:0,bestChain:0,bestMulti:0,perfectWaves:0,peace:0,secrets:[],bosses:[0,0,0,0,0],sixBoss:0,waves:0,continues:0,darkened:0};
    this.enemies=[];this.shells=[];this.bursts=[];this.bergs=[];this.queue=[];this.ferry=null;this.balloon=null;this.boss=null;this.mini=null;this.secret=null;
    this.pl=[0,1].map(i=>({x:i?40:-10,y:80,base:i?2:1})); this.chain={n:0,t:0}; this.lamp={charge:0,on:0,x:0,y:80}; this.supplyT=T.supplyEvery*.5; this.endlessN=0; this.attackT=180; this.state='idle'; this.stateT=0; this.pickReason='';
    this.enterZone(this.zone,true);
    if(o.snap) this.restore(o.snap);
  }
  emit(type,d={}){ this.events.push({type,...d}); }
  get Z(){ return ZONES[this.zone]; }
  get speedMul(){ return (1-.05*this.mercy)*this.D.speed*this.Z.speed*(1+.16*this.loop)*(this.mode==='endless'?1+this.endlessN*.016:1)*(this.mode==='attack'?1+(180-this.attackT)/300:1); }
  get countMul(){ return (1-.08*this.mercy)*this.D.count*(1+.15*this.loop)*(this.players>1?1.3:1); }
  lit(i){ return this.towns[i].hp>0; }
  get litCount(){ return this.towns.reduce((s,t)=>s+(t.hp>0),0); }
  nextLink(){ return ++this.link; }
  lv(id){ return this.up[id]||0; }
  get maxAmmo(){ return Math.max(4,T.base.ammo+this.toolD.ammo+2*this.lv('stock')+(this.players>1?3:0)); }
  get burstR(){ return T.burst.r*this.toolD.r*(1+.09*this.lv('wide'))*(this.lit(4)?T.perks.oil:1); }
  get chainWindow(){ return T.chain.window+(this.lit(3)?T.perks.nets:0); }
  get mult(){ return Math.min(T.chain.max,1+Math.floor(this.chain.n/T.chain.perStep)); }
  enterZone(z,first){
    this.zone=z; const Z=ZONES[z], old=this.towns;
    this.towns=Z.towns.map((x,i)=>({i,x,y:z===4?9:5,hp:old?old[i].hp:this.D.townHp,max:this.D.townHp,shield:old?old[i].shield:0,drain:0}));
    this.bases=Z.bases.map((x,i)=>({i,x,y:i===1?21:13,ammo:0,acc:0,cool:0,stun:0})); this.fillAmmo();
    this.enemies.length=this.shells.length=this.bursts.length=this.bergs.length=this.queue.length=0; this.boss=this.mini=this.ferry=this.balloon=this.secret=null; this.secretAt=this.rnd.int(3,6);
    if(Z.lamp&&first&&z>=3) this.lamp.charge=60; this.emit('zone',{zone:z,first:!!first});
  }
  fillAmmo(){ for(const b of this.bases){b.ammo=this.maxAmmo;b.acc=0;} }
  begin(){ if(this.mode==='rush'){ this.startStage('boss'); return; } if(this.mode==='endless'||this.mode==='attack'){ this.startWave(); return; } this.startWave(); }
  startWave(){
    const free=this.mode==='endless'||this.mode==='attack'; let W;
    if(free){ this.endlessN++; W=endlessWave(this.mode==='attack'?this.endlessN+4:this.endlessN+this.loop*3,this.rnd); } else W=this.Z.waves[this.wave];
    this.W=W; this.waveT=0; this.waveShots=0; this.waveWaste=0; this.waveDark=0; this.fillAmmo();
    this.queue=[]; for(const g of W.groups) this.queue.push(...expand(g,this.rnd,this)); this.queue.sort((a,b)=>a.t-b.t);
    if(W.ferry) this.ferry={x:-178,y:3,v:13,hp:1}; if(W.lampFull) this.lamp.charge=100;
    if(this.Z.bergs) while(this.bergs.length<(W.bergs??2)) this.addBerg();
    this.setState('banner'); this.emit('wave',{zone:this.zone,wave:this.wave,n:free?this.endlessN:this.wave+1,name:W.name});
  }
  addBerg(){ const s=this.rnd()<.5?-1:1; this.bergs.push({x:s*this.rnd.range(20,150),w:this.rnd.range(17,25),h:this.rnd.range(34,58),v:-s*this.rnd.range(3,6.5),hp:6,max:6,seed:this.rnd()*100,hit:0}); }
  startStage(kind){ this.fillAmmo(); this.waveShots=this.waveWaste=0; this.setState(kind==='boss'?'bossWarn':'miniWarn'); this.emit(kind+'Warn',{zone:this.zone}); }
  setState(s){ this.state=s; this.stateT=0; }
  liveTown(R=this.rnd){ const l=this.towns.filter(t=>t.hp>0); if(!l.length) return 0;
    if(this.D.smart===2&&R()<.4) return l.reduce((a,b)=>b.hp+b.shield<a.hp+a.shield?b:a).i; return R.pick(l).i; }
  // ---------- enemies
  spawn(type,o={}){
    const E=ENEMIES[type],R=this.rnd; const e={id:++this.link+1e6,type,E,r:E.r,hp:E.hp,x:o.x??0,y:o.y??T.field.top,t:0,u:0,slow:0,seen:null,rot:R()*6.28,spin:R.range(-2,2),scale:1,link:o.link,herd:false,orbit:o.orbit,warn:0,dodge:(E.dodge||0)+(this.D.smart===2&&E.dodge?1:0),pace:o.pace||1,dead:false,bubble:0};
    if(o.scale){e.scale=o.scale;e.r*=o.scale;} if(o.low){ e.y=95; }
    if(E.warn){ const w=E.warn*this.D.warn+(this.lit(1)?T.perks.bell:0); e.warn=w; e.warnMax=w; }
    if(E.sweep){ e.dir=e.x>0?-1:1; e.x=-e.dir*178; e.y0=R.range(95,140); e.dropT=1.4; }
    if(E.hang) e.hangT=1.6;
    e.ferry=o.ferry; e.base=o.base??(!o.town&&o.town!==0&&this.D.smart>0&&R()<.14?R.int(0,2):undefined);
    e.town=o.town!==undefined&&this.towns[o.town].hp>0&&!e.link?o.town:(o.town!==undefined&&this.towns[o.town].hp>0?o.town:this.liveTown()); this.aimPath(e,o.bend);
    this.enemies.push(e); this.emit('spawn',{e}); if(e.link){(this.links[e.link]??={n:0,first:0}).n++;} return e;
  }
  target(e){ if(e.ferry&&this.ferry) return [this.ferry.x+this.ferry.v*2.2,4]; if(e.base!==undefined) return [this.bases[e.base].x,this.bases[e.base].y]; const t=this.towns[e.town]; return [t.x+((e.id*7)%11-5),t.y]; }
  aimPath(e,bend){ let [tx,ty]=this.target(e); if(e.E.hover){ty=e.E.hover;} if(e.E.hang&&e.hangT>0){tx=clamp(e.x,-120,120);ty=e.E.hang;}
    if(e.type==='skipper'){ const d=Math.sign(tx-e.x)||1; e.hops=2; tx=e.x+(tx-e.x)*.42; ty=2; }
    e.p0=[e.x,e.y]; e.p2=[tx,ty]; const b=bend??this.rnd.range(-1,1)*e.E.bend; const mx=(e.x+tx)/2,my=(e.y+ty)/2; e.p1=[clamp(mx+b,-165,165),my+(e.E.hover?20:8)];
    let L=0,px=e.x,py=e.y; for(let i=1;i<=10;i++){const u=i/10,x=BX(e.p0[0],e.p1[0],tx,u),y=BX(e.p0[1],e.p1[1],ty,u);L+=Math.hypot(x-px,y-py);px=x;py=y;} e.L=Math.max(8,L); e.u=0; }
  posAt(e,u){ let x=BX(e.p0[0],e.p1[0],e.p2[0],u),y=BX(e.p0[1],e.p1[1],e.p2[1],u); if(e.E.weave){x+=Math.sin(u*e.L*.09+e.id)*e.E.weave*Math.min(1,u*5)*Math.min(1,(1-u)*5);} if(e.jink)x+=e.jink; return [x,y]; }
  unherd(e){ if(!e)return; e.herd=false; e.orbit=null; e.town=this.liveTown(); this.aimPath(e); this.emit('fling',{x:e.x,y:e.y}); }
  stepEnemy(e,dt){
    e.t+=dt; e.rot+=e.spin*dt; if(e.slow>0){e.slow-=dt;dt*=.5;}
    if(e.orbit){ const o=e.orbit; o.a+=o.w*dt; e.x=o.b.x+Math.cos(o.a)*o.r; e.y=o.b.y+Math.sin(o.a)*o.r; if(o.b.dying) e.orbit=null,this.aimPath(e); return; }
    const sp=e.E.speed*this.speedMul*e.pace*(e.mini?1/Math.max(1,this.speedMul*.85):1);
    if(e.warn>0){ e.warn-=dt; return; }
    if(e.E.sweep){ const s=e.scale; e.x+=e.dir*sp*dt; e.y=e.y0+Math.sin(e.t*2.1)*20; e.dropT-=dt; if(e.dropT<=0&&Math.abs(e.x)<140){ e.dropT=1.5; this.spawn('cinder',{x:e.x,y:e.y,bend:e.dir*20}); } if(Math.abs(e.x)>184) e.dead=true; return; }
    if(e.stage==='hover'){ const t=this.towns[e.town]; e.x+=(t.x+Math.sin(e.t*1.7)*5-e.x)*dt*3; e.y+=(e.E.hover+Math.sin(e.t*2.3)*2-e.y)*dt*3; if(t.hp<=0){e.stage=null;e.town=this.liveTown();this.aimPath(e,20);return;} t.drain+=dt; t.drainOn=.2; e.drainT=(e.drainT||0)+dt; if(e.drainT>=e.E.drain*(this.D.smart===2?.75:1)){ e.drainT=0; this.hitTown(e.town,1,'snuffer'); e.stage=null; e.town=this.liveTown(); this.aimPath(e,20);} return; }
    if(e.stage==='hang'){ e.x+=Math.sin(e.t*.8)*6*dt; e.hatch=(e.hatch??1.4)-dt; if(e.hatch<=0){ e.hatch=e.E.every; e.hatched=(e.hatched||0)+1; for(const s of[-1,1])this.spawn('cinder',{x:e.x+s*3,y:e.y-3,bend:s*30}); this.emit('hatch',{x:e.x,y:e.y}); if(e.hatched>=4&&!e.mini){e.stage=null;e.hangT=0;this.aimPath(e);} } return; }
    e.u+=sp*dt/e.L; if(e.ferry&&this.ferry) e.p2[0]=this.ferry.x+this.ferry.v*Math.max(0,(1-e.u)*e.L/sp)*.9;
    if(e.mini){ e.shedT=(e.shedT??2)-dt; if(e.shedT<=0){ e.shedT=e.mini.every/(1+.1*this.D.smart); const k=e.mini.sheds; this.spawn(k,{x:k==='skipper'?this.rnd.pick([-155,155]):e.x+this.rnd.range(-12,12),y:e.y-4,low:k==='skipper'}); } }
    if(e.E.split&&!e.mini&&e.u>.45&&!e.child){ const n=e.E.split; this.emit('split',{x:e.x,y:e.y}); for(let i=0;i<n;i++){const c=this.spawn(this.D.smart===2&&i===1?'burr':'cinder',{x:e.x,y:e.y,town:clamp(e.town+i-1,0,5),bend:(i-1)*26});c.child=true;} e.dead=true; if(e.link)this.links[e.link]=null; return; }
    const [x,y]=this.posAt(e,Math.min(1,e.u)); e.vx=(x-e.x)/dt; e.vy=(y-e.y)/dt; e.x=x; e.y=y;
    for(const b of this.bergs) if(b.hp>0&&inBerg(b,e.x,e.y,e.r*.5)){ b.hp-=e.mini?3:1; b.hit=1; this.stats.bergSaves++; if(e.mini){b.hp=0;}else e.dead=true; this.emit('bergHit',{x:e.x,y:e.y}); if(b.hp<=0)this.emit('bergBreak',{x:b.x,h:b.h}); if(e.dead)return; }
    if(e.u>=1) this.arrive(e);
  }
  arrive(e){
    if(e.hops>0){ e.hops--; this.emit('skip',{x:e.x,y:1}); const [tx]=this.target(e), last=e.hops===0; e.p0=[e.x,2]; const nx=last?tx:e.x+(tx-e.x)*.55; e.p2=[nx,last?this.towns[e.town].y:2]; e.p1=[(e.x+nx)/2,last?58:72]; e.L=Math.abs(nx-e.x)+(last?46:62); e.u=0; return; }
    if(e.E.hover){ e.stage='hover'; return; } if(e.E.hang&&e.hangT>0){ e.stage='hang'; return; }
    e.dead=true;
    if(e.ferry&&this.ferry&&Math.abs(this.ferry.x-e.x)<9){ this.emit('ferryLost',{x:this.ferry.x}); this.ferry=null; return; }
    if(e.ferry){ this.emit('splash',{x:e.x}); return; }
    if(e.base!==undefined){ const b=this.bases[e.base]; b.stun=T.base.stun; b.ammo=Math.max(0,b.ammo-3); this.emit('baseHit',{x:b.x,y:b.y,i:b.i}); return; }
    this.hitTown(e.town,e.mini?3:(e.E.damage||1),'impact',e.x);
  }
  hitTown(i,d,why,x){
    const t=this.towns[i]; if(t.hp<=0){ this.emit('ruin',{x:x??t.x,y:t.y}); return; }
    if(t.shield>0){ t.shield--; this.emit('shield',{x:t.x,i}); return; }
    t.hp=Math.max(0,t.hp-d); t.drain=0; this.emit('townHit',{i,x:x??t.x,y:t.y,dark:t.hp<=0,why});
    if(t.hp<=0){ this.waveDark++; this.stats.darkened++; const ups=Object.keys(this.up).filter(k=>this.up[k]>0&&k!=='umbrella'); if(!this.D.keepPower&&ups.length){ const k=ups.reduce((a,b)=>this.up[b]>this.up[a]?b:a); this.up[k]--; this.emit('powerLost',{id:k}); }
      if(this.litCount===1) this.emit('lastTown',{}); if(this.litCount===0){ this.setState('over'); this.emit('over',{}); } }
  }
  addScore(v){ this.score+=Math.round(v*this.mult*this.D.score); }
  touchChain(x,y){ this.chain.n++; this.chain.t=this.chainWindow; if(this.chain.n>this.stats.bestChain)this.stats.bestChain=this.chain.n; if(this.chain.n%T.chain.perStep===0&&this.chain.n<=28) this.emit('chainUp',{n:this.chain.n,m:this.mult,x,y}); }
  kill(e,x,y,score,u){ this.touchChain(x,y); this.addScore(score); this.stats.total++; if(e) this.stats.kills[e.type]=(this.stats.kills[e.type]||0)+1;
    if(this.Z.lamp||this.loop) this.lamp.charge=Math.min(100,this.lamp.charge+T.lamp.perKill*(1+.35*this.lv('lampoil'))/(this.mode==='endless'?1.4:1));
    const root=u?.root||u; if(root&&!root.isLamp){ root.kills=(root.kills||0)+1; if(root.kills>this.stats.bestMulti)this.stats.bestMulti=root.kills; if(root.kills>=3)this.emit('multi',{n:root.kills,x,y}); } }
  popEnemy(e,u){ if(e.dead) return; e.dead=true; this.kill(e,e.x,e.y,e.mini?1500:e.E.score,u); this.emit('kill',{e,x:e.x,y:e.y,scale:e.scale});
    if(e.mini){ this.mini=null; for(const o of this.enemies)if(!o.dead)this.popEnemy(o,null); }
    if(u&&!u.isLamp) this.bursts.push(this.mkBurst(e.x,e.y,T.pop.r*(1+.2*this.lv('echo'))*Math.min(1.6,e.scale),true,u.root||u));
    if(e.link&&this.links[e.link]){ const l=this.links[e.link]; if(l.first&&this.time-l.first<1.6){ this.stats.pairs++; this.addScore(400); for(const b of this.bases)b.ammo=Math.min(this.maxAmmo,b.ammo+1); this.emit('pair',{x:e.x,y:e.y}); } else l.first=this.time; } }
  mkBurst(x,y,r,pop,root){ const c=pop?T.pop:T.burst; return {x,y,r,t:0,grow:c.grow,hold:c.hold*(pop?1:1+.28*this.lv('linger')),fade:c.fade,cr:0,pop,root,dmg:(pop?1:this.toolD.dmg+this.lv('heavy')),seen:new Set(),kills:0}; }
  // ---------- player
  setAim(p,x,y){ const q=this.pl[p]; q.x=clamp(x,-168,168); q.y=clamp(y,14,176); }
  switchBase(p,i){ const q=this.pl[p]; q.base=i===undefined?(q.base+1)%3:i; this.emit('switch',{p,i:q.base}); }
  bestBase(x,y){ let b=null,bd=1e9; for(const c of this.bases) if(c.ammo>=1&&c.stun<=0){const d=dist(c.x,c.y,x,y)+(this.blocked(c,x,y)?300:0);if(d<bd){bd=d;b=c;}} return b; }
  blocked(c,x,y){ if(!this.bergs.length)return false; for(let i=1;i<14;i++){const u=i/14;for(const b of this.bergs)if(b.hp>0&&inBerg(b,c.x+(x-c.x)*u,c.y+(y-c.y)*u,0))return true;} return false; }
  fire(p){
    if(!['wave','boss','mini','banner'].includes(this.state)) return false; const q=this.pl[p]; let b=this.bases[q.base];
    if(b.cool>0) return false;
    if(b.stun>0||b.ammo<1){ const alt=this.autoBase?this.bestBase(q.x,q.y):null; if(!alt||alt.cool>0){ this.emit('empty',{p,i:b.i,x:b.x,y:b.y}); return false; } q.base=alt.i; b=alt; this.emit('switch',{p,i:b.i,auto:true}); }
    b.ammo-=1; b.cool=T.base.cooldown*this.toolD.cool; this.stats.shots++; this.waveShots++; let x=q.x,y=q.y;
    const sk=this.lv('seek'); if(sk){ let n=null,nd=5+sk*5; for(const e of this.enemies){const f=this.predict(e,dist(b.x,b.y,e.x,e.y)/this.shellSpeed+.15),d=dist(f[0],f[1],x,y);if(d<nd){nd=d;n=f;}} if(n){x+=(n[0]-x)*.6;y+=(n[1]-y)*.6;} }
    for(const e of this.enemies) if(e.type==='lodestone'){ const pull=e.E.pull*e.scale**.5,d=dist(e.x,e.y,x,y); if(d<pull&&d>e.r+4){ const k=.55*(1-d/pull)+.12; x+=(e.x-x)*k*-.0+(e.x-x)*k; y+=(e.y-y)*k; } }
    for(const e of this.enemies) if(e.dodge>0&&e.warn<=0&&dist(e.x,e.y,x,y)<this.burstR+7&&!e.jinkTo){ e.dodge--; e.jinkTo=(e.x>=x?1:-1)*(this.burstR+7); this.emit('dodge',{x:e.x,y:e.y}); }
    const s={x:b.x,y:b.y+4,x0:b.x,y0:b.y+4,tx:x,ty:y,t:0,p,base:b.i,d:Math.max(1,dist(b.x,b.y+4,x,y))}; this.shells.push(s); this.emit('fire',{x:b.x,y:b.y+4,p,i:b.i,tx:x,ty:y}); return true;
  }
  get shellSpeed(){ return T.shell.speed*this.toolD.speed*(1+.18*this.lv('quick'))*(this.lit(5)?T.perks.star:1); }
  predict(e,t){ if(e.orbit){const a=e.orbit.a+e.orbit.w*t;return[e.orbit.b.x+Math.cos(a)*e.orbit.r,e.orbit.b.y+Math.sin(a)*e.orbit.r];} if(e.E.sweep)return[e.x+e.dir*e.E.speed*this.speedMul*t,e.y0+Math.sin((e.t+t)*2.1)*20]; if(e.stage)return[e.x,e.y]; const tt=Math.max(0,t-Math.max(0,e.warn)); return this.posAt(e,Math.min(1,e.u+e.E.speed*this.speedMul*e.pace*tt*(e.slow>0?.5:1)/e.L)); }
  lampOn(p=0){ if(this.lamp.charge<100||this.lamp.on>0||!['wave','boss','mini'].includes(this.state)) return false; this.lamp.on=T.lamp.time*(1+.12*this.lv('lampoil')); this.lamp.charge=0; this.lamp.p=p; this.emit('lamp',{}); return true; }
  detonate(s,x,y){ const mk=(yy,rr)=>{const u=this.mkBurst(x,yy,this.burstR*rr,false);this.bursts.push(u);return u;}; const u=mk(y,1); u.shell=true; const tw=this.lv('twin'); if(tw){const v=mk(y+this.burstR*1.25,.55+.15*tw);v.root=u;} this.emit('burst',{x,y,r:u.r,p:s.p}); }
  // ---------- one fixed step
  step(dt=T.step){
    this.time+=dt; this.stateT+=dt; const st=this.state; if(st==='idle'||st==='pick'||st==='over'||st==='win'||st==='zoneEnd') { this.stepBursts(dt); return; }
    if(this.mode==='attack'&&st!=='banner'){ this.attackT-=dt; if(this.attackT<=0){ this.setState('win'); this.emit('attackEnd',{}); return; } }
    if(this.chain.t>0){ this.chain.t-=dt; if(this.chain.t<=0){ if(this.chain.n>=8)this.emit('chainEnd',{n:this.chain.n}); this.chain.n=0; } }
    const rate=(1/T.base.trickle)*(this.lit(0)?T.perks.forge:1)*(1+.14*this.lv('reload'))*(st==='boss'?1.5:1)*(this.players>1?1.25:1);
    for(const b of this.bases){ if(b.cool>0)b.cool-=dt; if(b.stun>0){b.stun-=dt;continue;} if(b.ammo<this.maxAmmo){ b.acc+=dt*rate; if(b.acc>=1){b.acc=0;b.ammo++;this.emit('tick',{i:b.i});} } }
    if(st==='banner'&&this.stateT>(this.Z.pattern?1.9:1.35)) this.setState('wave');
    if(st==='wave'||st==='boss'||st==='mini') this.waveT+=dt;
    if(st==='wave') while(this.queue.length&&this.queue[0].t<=this.waveT){ const q=this.queue.shift(); this.spawn(q.type,{...q,x:q.x*T.field.half}); }
    if(st==='miniWarn'&&this.stateT>1.8){ const M=MINIS[this.zone]; this.setState('mini'); this.waveT=0; const e=this.spawn(M.type,{x:this.rnd.range(-50,50),scale:M.scale,town:this.liveTown(),bend:40}); e.hp=Math.round(M.hp*this.D.bossHp*(1+.25*this.loop)); e.maxHp=e.hp; e.mini=M; e.hangT=0; e.pace=M.speed/e.E.speed; this.aimPath(e,60); this.mini=e; }
    if(st==='bossWarn'&&this.stateT>2.2){ this.setState('boss'); this.waveT=0; this.boss=makeBoss(this,this.zone); if(this.bossKeep){ const k=this.bossKeep; k.intro=2; k.y=205; k.mode=0; k.modeT=0; k.atk=3; k.herd=0; for(const n of k.nodes)if(n.kind==='spindle')n.thread=-1-n.i*.9; this.boss=k; this.bossKeep=null; } this.emit('boss',{id:this.zone}); }
    if(this.boss) stepBoss(this,this.boss,dt);
    for(let i=0;i<this.enemies.length;i++){ const e=this.enemies[i]; if(!e.dead){ if(e.jinkTo){const k=Math.min(1,dt*7);e.jink=(e.jink||0)+(e.jinkTo-(e.jink||0))*k; if(Math.abs(e.jinkTo-e.jink)<1)e.jinkTo=0;} else if(e.jink&&e.u>.6)e.jink*=1-dt*1.5; this.stepEnemy(e,dt);} if(this.state==='over')return; }
    for(const t of this.towns){ if(t.drainOn>0)t.drainOn-=dt; else if(t.drain>0)t.drain=Math.max(0,t.drain-dt*2); }
    for(const b of this.bergs){ b.x+=b.v*dt; b.hit=Math.max(0,b.hit-dt*3); if(b.hp<=0)b.gone=(b.gone||0)+dt; if(Math.abs(b.x)>168&&Math.sign(b.x)===Math.sign(b.v))b.v*=-1; }
    if(this.bergs.some(b=>b.gone>1.6)) this.bergs=this.bergs.filter(b=>!(b.gone>1.6));
    if(this.ferry){ const f=this.ferry; f.x+=f.v*dt; if(f.x>176){ this.ferry=null; this.stats.ferries++; this.addScore(800); this.fillAmmo(); this.grant('The ferry is home'); this.emit('ferryHome',{}); } }
    this.supply(dt); this.lampStep(dt);
    const sp=this.shellSpeed; for(const s of this.shells){ s.t+=dt*sp/s.d; const u=Math.min(1,s.t); s.x=s.x0+(s.tx-s.x0)*u; s.y=s.y0+(s.ty-s.y0)*u; if(u>=1){s.dead=true;this.detonate(s,s.tx,s.ty);continue;} for(const b of this.bergs)if(b.hp>0&&inBerg(b,s.x,s.y,0)){s.dead=true;b.hp-=.5;b.hit=1;this.emit('bergHit',{x:s.x,y:s.y});if(b.hp<=0)this.emit('bergBreak',{x:b.x,h:b.h});break;} }
    this.stepBursts(dt);
    if(this.enemies.some(e=>e.dead))this.enemies=this.enemies.filter(e=>!e.dead); if(this.shells.some(s=>s.dead))this.shells=this.shells.filter(s=>!s.dead);
    if(st==='wave'&&!this.queue.length&&!this.enemies.length&&!this.ferry) this.endWave();
    if(st==='mini'&&this.waveT>.5&&!this.mini&&!this.enemies.length) this.endStage('mini'); if(st==='mini'&&this.mini&&this.mini.dead) this.mini=null;
  }
  stepBursts(dt){
    for(let i=0;i<this.bursts.length;i++){ const u=this.bursts[i]; u.t+=dt; const g=u.grow,h=g+u.hold,f=h+u.fade; u.cr=u.r*(u.t<g?1-(1-u.t/g)**2:u.t<h?1:Math.max(0,1-(u.t-h)/u.fade)); if(u.t>=f){u.dead=true; if(u.shell&&!u.kills)this.waveWaste++; continue;} if(this.state==='over')continue;
      for(const e of this.enemies){ if(e.dead||u.seen.has(e)||e.warn>0&&e.warn>.35) continue; const dx=e.x-u.x,dy=e.y-u.y,rr=u.cr+e.r; if(dx*dx+dy*dy>rr*rr) continue;
        if(e.type!=='warden'&&!u.pop){ const w=this.enemies.find(w=>w.type==='warden'&&!w.dead&&dist(w.x,w.y,e.x,e.y)<w.E.dome*w.scale**.6&&dist(w.x,w.y,u.x,u.y)>w.E.dome*w.scale**.6); if(w){u.seen.add(e);w.bubble=1;this.emit('clink',{x:e.x,y:e.y});continue;} }
        u.seen.add(e); (u.root||u).kills=(u.root||u).kills||0; e.hp-=u.dmg; if(this.lv('frost'))e.slow=1.2+this.lv('frost'); if(e.hp<=0){this.stats.hits++;this.popEnemy(e,u);} else {u.kills=(u.kills||0)+.01;this.addScore(20);this.touchChain(e.x,e.y);this.emit('hurt',{x:e.x,y:e.y,e});} }
      if(this.boss&&!this.boss.dying) burstBoss(this,this.boss,u);
      if(this.balloon&&!this.balloon.got&&dist(this.balloon.x,this.balloon.y,u.x,u.y)<u.cr+6){ this.balloon.got=true; u.kills=(u.kills||0)+1; this.emit('balloon',{x:this.balloon.x,y:this.balloon.y}); this.grant('Supplies'); this.balloon=null; }
      if(this.secret&&dist(this.secret.x,this.secret.y,u.x,u.y)<u.cr+5){ this.stats.secrets.includes(this.zone)||this.stats.secrets.push(this.zone); this.addScore(2000); this.emit('secret',{x:this.secret.x,y:this.secret.y}); this.secret=null; u.kills=1; } }
    if(this.bursts.some(b=>b.dead)) this.bursts=this.bursts.filter(b=>!b.dead);
  }
  supply(dt){ if(this.lit(2)&&!this.balloon&&this.mode!=='rush'){ this.supplyT-=dt*this.D.supply; if(this.supplyT<=0&&this.state==='wave'){ this.supplyT=T.supplyEvery; const s=this.rnd()<.5?-1:1; this.balloon={x:-s*172,y:this.rnd.range(70,115),v:s*15,t:0}; this.emit('balloonIn',{x:this.balloon.x}); } }
    if(this.balloon){ const b=this.balloon; b.t+=dt; b.x+=b.v*dt; b.y+=Math.sin(b.t*1.3)*4*dt; if(Math.abs(b.x)>178) this.balloon=null; }
    if(this.mode==='story'&&this.wave===this.secretAt&&!this.secretDone&&this.state==='wave'&&this.waveT>3){ this.secretDone=true; this.secret={x:this.rnd.pick([-120,120]),y:148,t:0}; this.emit('secretIn',{}); }
    if(this.secret){ const s=this.secret; s.t+=dt; s.x+=Math.cos(s.t*1.9)*16*dt; s.y+=Math.sin(s.t*2.7)*12*dt; if(s.t>8)this.secret=null; } }
  lampStep(dt){ const L=this.lamp; if(L.on<=0) return; L.on-=dt; const q=this.pl[L.p||0]; L.x+=(q.x-L.x)*Math.min(1,dt*9); L.y+=(q.y-L.y)*Math.min(1,dt*9); const o=this.bases[1], ox=o.x,oy=o.y+8,dx=L.x-ox,dy=L.y-oy,m=Math.hypot(dx,dy)||1,nx=dx/m,ny=dy/m; L.nx=nx;L.ny=ny;
    L.tick=(L.tick||0)-dt; const hit=L.tick<=0; if(hit)L.tick=.1; const on=(x,y,r)=>{const ax=x-ox,ay=y-oy,al=ax*nx+ay*ny;return al>0&&Math.abs(ax*ny-ay*nx)<T.lamp.width+r;}; if(!hit)return;
    for(const e of this.enemies)if(!e.dead&&on(e.x,e.y,e.r)){ e.hp-=T.lamp.dps*.1*(e.mini?1:3); if(e.hp<=0){this.stats.lampKills++;this.popEnemy(e,{isLamp:true});} else this.emit('sear',{x:e.x,y:e.y}); }
    if(this.boss&&!this.boss.dying&&this.boss.intro<=0) for(const n of this.boss.nodes)if(!n.dead&&n.open&&on(n.x,n.y,n.r)){ burstBoss(this,this.boss,{x:n.x,y:n.y,cr:.5,dmg:.22,seen:new Set(),isLamp:true}); break; } }
  // ---------- rewards and flow
  options(){ const R=this.rnd, need=this.towns.some(t=>t.hp<=0), pool=Object.keys(UPGRADES).filter(k=>k!=='rekindle'&&this.lv(k)<UPGRADES[k].max&&(UPGRADES[k].from??0)<=this.zone+this.loop*5); const out=[]; if(need||(this.towns.some(t=>t.hp<t.max)&&R()<.5))out.push('rekindle'); while(out.length<3&&pool.length){const k=pool.splice(Math.floor(R()*pool.length),1)[0];out.push(k);} return out; }
  apply(id){ if(id==='rekindle'){ const d=this.towns.filter(t=>t.hp<=0); if(d.length){const t=this.rnd.pick(d);t.hp=Math.max(1,t.max-1);this.emit('relit',{i:t.i,x:t.x});} else for(const t of this.towns)if(t.hp<t.max){t.hp=t.max;this.emit('relit',{i:t.i,x:t.x});} } else if(id==='umbrella'){ for(const t of this.towns)if(t.hp>0)t.shield=Math.min(3,t.shield+1); } else this.up[id]=this.lv(id)+1; }
  grant(why){ const o=this.options().filter(k=>k!=='rekindle'||this.towns.some(t=>t.hp<=0)); const id=o[0]; if(!id)return; this.apply(id); this.emit('grant',{id,why}); }
  offer(reason){ this.pick=this.options(); this.pickReason=reason; this.setState('pick'); this.emit('pick',{options:this.pick,reason}); }
  choose(i){ if(this.state!=='pick')return; const id=this.pick[i]; this.apply(id); this.emit('chosen',{id}); this.after(); }
  endWave(){ this.stats.waves++; if(this.mercy)this.mercy=Math.max(0,this.mercy-.5); const lit=this.litCount, shells=this.bases.reduce((s,b)=>s+b.ammo,0), bonus=Math.round((lit*T.waveScore.town+shells*T.waveScore.shell)*this.D.score*(1+.1*this.zone)); this.score+=bonus; if(this.waveShots&&!this.waveWaste)this.stats.perfectWaves++; if(!this.waveShots)this.stats.peace++;
    this.emit('waveEnd',{lit,shells,bonus,dark:this.waveDark,clean:this.waveShots>0&&!this.waveWaste}); this.setState('clear'); this.next='wave'; if(this.mode==='endless'&&this.endlessN%5===0||this.mode!=='endless'&&this.mode!=='attack'&&this.wave===4) this.offer('rest'); else this.after(); }
  endStage(k){ this.emit(k+'End',{}); this.stats.waves++; this.wave=5; this.startWave(); }
  bossDead(){ const z=this.zone; this.stats.bosses[z]++; if(this.litCount===6)this.stats.sixBoss++; if(this.players>1)this.stats.coopBoss=1; this.addScore(3000); this.boss=null; this.enemies.length=0; this.emit('bossDead',{id:z,lit:this.litCount}); this.next='zone';
    if(this.mode==='story'&&z===4){ this.stats.won=1; this.wonLit=this.litCount; for(const t of this.towns)if(t.hp<=0){t.hp=t.max;this.emit('relit',{i:t.i,x:t.x});} this.setState('win'); this.emit('win',{}); return; } if(this.mode==='rush'&&z===4){ this.stats.rush=1; this.setState('win'); this.emit('win',{}); return; } this.setState('zoneEnd'); this.emit('zoneEnd',{zone:z}); }
  zoneReward(){ const d=this.towns.find(t=>t.hp<=0); if(d){d.hp=1;this.emit('relit',{i:d.i,x:d.x});} this.next='zone'; this.offer('boss'); }
  after(){
    if(this.next==='zone'){ const n=(this.zone+1)%5; if(n===0)this.loop++; this.secretDone=false; this.wave=0; this.enterZone(n); this.next='wave'; if(this.mode==='rush')this.startStage('boss'); else this.startWave(); return; }
    if(this.mode==='endless'){ if(this.endlessN%10===0){ this.next='zone'; this.startStage('boss'); return; } this.startWave(); return; }
    if(this.mode==='attack'){ this.startWave(); return; }
    if(this.wave===4){ this.wave=5; this.startStage('mini'); return; }
    if(this.wave===7){ this.wave=8; this.startStage('boss'); return; }
    this.wave++; this.startWave();
  }
  // New loop after the ending: same places, faster, at night or in a storm.
  goLoop(){ this.next='zone'; this.after(); }
  relight(){ this.mercy=Math.min(4,this.mercy+1); this.stats.continues++; this.score=0; this.chain.n=0; for(const t of this.towns)t.hp=t.i%2?this.D.townHp:Math.max(1,this.D.townHp-1); this.enemies.length=this.shells.length=this.queue.length=0; this.mini=null; this.ferry=null; const boss=this.boss; this.boss=null; if(boss){this.bossKeep=boss;this.startStage('boss');} else if(this.lastStage()==='mini')this.startStage('mini'); else { if(this.mode==='endless')this.endlessN--; this.startWave(); } }
  lastStage(){ return this.miniActive?'mini':'wave'; }
  snap(){ return {mode:this.mode,diff:this.diff,tool:this.tool,players:this.players,zone:this.zone,wave:this.wave,loop:this.loop,score:this.score,up:{...this.up},hp:this.towns.map(t=>t.hp),sh:this.towns.map(t=>t.shield),lamp:this.lamp.charge,endlessN:this.endlessN,stats:JSON.parse(JSON.stringify(this.stats)),stage:this.state==='bossWarn'||this.state==='boss'?'boss':'wave'}; }
  restore(s){ Object.assign(this,{score:s.score,up:{...s.up},wave:s.wave,loop:s.loop}); s.hp.forEach((h,i)=>{this.towns[i].hp=h;this.towns[i].shield=s.sh[i];}); this.lamp.charge=s.lamp; this.endlessN=Math.max(0,s.endlessN-1); Object.assign(this.stats,s.stats); this.resumeStage=s.stage; this.fillAmmo(); }
  resume(){ if(this.resumeStage==='boss'||this.wave>=8){this.wave=8;this.startStage('boss');} else this.startWave(); }
}
export function inBerg(b,x,y,pad){ if(y>b.h+pad||y<0)return false; const u=y/b.h, w=b.w*(.5-.32*u*u)+Math.sin(b.seed+y*.21)*1.6; return Math.abs(x-b.x)<w+pad; }
