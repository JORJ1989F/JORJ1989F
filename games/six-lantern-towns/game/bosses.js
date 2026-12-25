import {T} from '../data/tuning.js'; import {BOSS_NAMES} from '../data/story.js'; import {clamp,dist} from '../core/rng.js';
// Each boss is a set of nodes. A node takes damage only while it is open. Every heavy attack warns for .7 s or more.
const node=(ox,oy,r,hp,kind)=>({ox,oy,r,hp,max:hp,open:false,kind,x:0,y:0,hit:0,dead:false});
export function makeBoss(sim,id){
  const m=sim.D.bossHp*(1+.3*sim.loop)*(sim.players>1?1.25:1), H=v=>Math.max(1,Math.round(v*m));
  const b={id,name:BOSS_NAMES[id],x:0,y:215,t:0,phase:1,nodes:[],atk:2.5,spin:0,intro:2.6,dying:0,open:0,mode:0,modeT:0,hitR:0};
  if(id===0){ b.nodes=[node(0,0,17,H(9),'core')]; b.herd=0; b.homeY=126; }
  if(id===1){ b.nodes=[node(-60,0,12,H(6),'hark'),node(60,0,12,H(6),'hush')]; b.homeY=124; }
  if(id===2){ b.nodes=[node(0,0,15,H(9),'core')]; b.homeY=128; plates(b,6,H(.7)); }
  if(id===3){ b.nodes=[node(0,0,13,H(6),'pupil')]; for(let i=0;i<8;i++)b.nodes.push(Object.assign(node(0,0,7,H(1.4),'jewel'),{a:i/8*6.283})); b.homeY=122; }
  if(id===4){ b.nodes=[node(0,0,19,H(12),'core')]; for(let i=0;i<6;i++)b.nodes.push(Object.assign(node(sim.towns[i].x*1.12,16+(i%2)*9,8,H(1.4),'spindle'),{i,thread:-1-i*.9})); b.homeY=134; }
  b.max=b.nodes.reduce((s,n)=>s+(n.kind==='plate'?0:n.max),0); return b;
}
function plates(b,k,hp){ b.nodes=b.nodes.filter(n=>n.kind!=='plate'); for(let i=0;i<k;i++)b.nodes.push(Object.assign(node(0,0,9,hp,'plate'),{a:i/k*6.283,open:true})); }
export const bossHp=b=>b.nodes.reduce((s,n)=>s+(n.kind==='plate'?0:Math.max(0,n.hp)),0);
export function stepBoss(sim,b,dt){
  b.t+=dt; const D=sim.D, fast=1+.18*(b.phase-1)+(D.smart*.08);
  if(b.dying>0){ b.dying-=dt; if(b.dying<=0) sim.bossDead(); return; }
  if(b.intro>0){ b.intro-=dt; b.y+=(b.homeY-b.y)*Math.min(1,dt*1.6); place(b); return; }
  const f=bossHp(b)/b.max, ph=f>.66?1:f>.33?2:3;
  if(ph>b.phase){ b.phase=ph; b.atk=2.2; b.mode=0; b.modeT=0; sim.emit('phase',{x:b.x,y:b.y,phase:ph}); if(b.id===2)plates(b,ph===2?5:4,Math.max(1,Math.round(.7*D.bossHp)));
    if(b.id===4&&ph===3){ for(const n of b.nodes)if(n.kind==='spindle')n.dead=true; sim.emit('choice',{}); b.homeY=112; } }
  b.x=Math.sin(b.t*.33*fast)*(b.id===4?14:46); b.y+=(b.homeY+Math.sin(b.t*.7)*5-b.y)*dt*1.5; b.spin+=dt*(b.id===3?.42:.5)*fast*(b.phase===2?-1:1);
  b.atk-=dt; b.modeT+=dt; const R=sim.rnd, core=b.nodes[0];
  if(b.id===0){ // herd shields the core; empty herd = open core
    const herd=sim.enemies.filter(e=>e.herd); core.open=herd.length<=2;
    if(b.mode===0){ const n=b.phase===1?6:b.phase===2?8:10; for(let i=0;i<n;i++){const e=sim.spawn('cinder',{x:b.x,y:b.y,orbit:{b,a:i/n*6.283,r:31+(b.phase===3&&i%2?12:0),w:(b.phase===3&&i%2?-1:1)*1.0}});e.herd=true;} b.mode=1; b.atk=2.4; }
    else if(b.mode===1){ if(b.atk<=0){ const k=Math.min(b.phase===1?1:2,herd.length); for(let i=0;i<k;i++)sim.unherd(R.pick(sim.enemies.filter(e=>e.herd))); b.atk=(b.phase===1?2.1:2.3)/fast; }
      if(!herd.length){ b.mode=2; b.modeT=0; sim.emit('bossOpen',{x:b.x,y:b.y}); } }
    else if(b.modeT>5.2-b.phase*.4){ b.mode=0; } }
  if(b.id===1){ const [h,u]=b.nodes; const sep=62+Math.sin(b.t*.5)*26; h.ox=-sep; u.ox=sep; h.oy=Math.sin(b.t*.9)*16; u.oy=-h.oy; const len=(4.4-b.phase*.5);
    if(b.modeT>len){b.modeT=0;b.mode^=1;sim.emit('bossOpen',{x:b.x+(b.mode?u.ox:h.ox),y:b.y});} const alone=h.dead||u.dead;
    h.open=!h.dead&&(alone||b.mode===0); u.open=!u.dead&&(alone||b.mode===1);
    if(b.atk<=0){ const s=h.open?h:u,x=b.x+s.ox,y=b.y+s.oy; if(R()<.5||b.phase===1){const n=1+b.phase;for(let i=0;i<n;i++)sim.spawn('shard',{x:x+(i-(n-1)/2)*16,y,town:sim.liveTown(R)});}else{const id2=sim.nextLink();for(const q of b.nodes)if(!q.dead)sim.spawn('burr',{x:b.x+q.ox,y:b.y+q.oy,link:id2});} b.atk=(alone?1.9:2.5)/fast; } }
  if(b.id===2){ const pl=b.nodes.filter(n=>n.kind==='plate'); for(const n of pl){const a=n.a+b.spin;n.ox=Math.cos(a)*24;n.oy=Math.sin(a)*24;} const left=pl.filter(n=>!n.dead).length; core.open=left<=2;
    if(!left){ if(!b.mode){b.mode=1;b.modeT=0;sim.emit('bossOpen',{x:b.x,y:b.y});} else if(b.modeT>7.5){b.mode=0;plates(b,6-b.phase,1);} }
    if(b.atk<=0){ const k=b.phase+1; if(R()<.55) for(let i=0;i<k;i++)sim.spawn('shard',{x:b.x+(i-(k-1)/2)*34,y:b.y-6}); else for(let i=0;i<k;i++)sim.spawn(b.phase>2?'slip':'cinder',{x:b.x+(i-(k-1)/2)*20,y:b.y-10}); b.atk=2.7/fast; } }
  if(b.id===3){ const rr=b.phase===3?26:36, jew=b.nodes.filter(n=>n.kind==='jewel'), live=jew.filter(n=>!n.dead);
    for(const n of jew){const a=n.a+b.spin;n.ox=Math.cos(a)*rr;n.oy=Math.sin(a)*rr;}
    if(b.modeT>3.1||!live.some(n=>n.open)){ b.modeT=0; for(const n of live)n.open=false; const k=Math.min(live.length,3); const s=R.int(0,Math.max(0,live.length-1)); for(let i=0;i<k;i++)live[(s+i)%live.length].open=true; if(live.length)sim.emit('bossOpen',{x:b.x,y:b.y}); }
    core.open=live.length===0||(b.phase===3&&b.modeT>1);
    if(b.atk<=0){ b.volley=(b.volley||0)+1; if(b.volley%3===0) for(let i=0;i<b.phase;i++)sim.spawn('snuffer',{x:b.x+(i-1)*24,y:b.y-20}); else {const k=3+b.phase; for(let i=0;i<k;i++){const a=b.spin+i/k*6.283; sim.spawn('cinder',{x:b.x+Math.cos(a)*rr,y:b.y+Math.sin(a)*rr,bend:Math.cos(a)*40});}} b.atk=3.1/fast; } }
  if(b.id===4){ const sp=b.nodes.filter(n=>n.kind==='spindle'), live=sp.filter(n=>!n.dead);
    for(const n of live){ const tw=sim.towns[n.i]; n.open=true; if(tw.hp<=0){n.thread=-1;continue;} n.thread+=dt*(b.phase===1?.11:.145)*D.speed; if(n.thread>=1){ n.thread=-1.2; sim.hitTown(n.i,1,'thread'); } }
    core.open=b.phase===3||live.length<=(b.phase===1?3:2);
    if(b.phase<3&&live.length<=1&&(b.regrow=(b.regrow||0)+dt)>9){ b.regrow=0; for(const n of sp)if(n.dead&&sim.towns[n.i].hp>0){n.dead=false;n.hp=1;n.thread=-1-n.i*.4;} }
    if(b.atk<=0){ if(b.phase===3){ const k=3; for(let i=0;i<k;i++)sim.spawn(R.pick(['cinder','slip','shard','burr']),{x:R.range(-150,150),y:T.field.top,base:1}); b.atk=1.7/fast; } else { const k=1+b.phase; for(let i=0;i<k;i++)sim.spawn(R.pick(['cinder','slip','cinder','burr']),{x:R.range(-140,140),y:T.field.top}); b.atk=2.5/fast; } } }
  place(b);
}
function place(b){ for(const n of b.nodes){ n.x=b.x+n.ox; n.y=b.y+n.oy; n.hit=Math.max(0,n.hit-.02); } }
// knot = the point on each Loom thread you can burst
export const threadPoint=(b,n,tw)=>n.thread>0?{x:n.x+(tw.x-n.x)*n.thread,y:n.y+(tw.y+6-n.y)*n.thread}:null;
export function burstBoss(sim,b,u){
  if(b.dying>0||b.intro>0) return; let any=false;
  if(b.id===4&&b.phase<3) for(const n of b.nodes) if(n.kind==='spindle'&&!n.dead&&n.thread>0){ const p=threadPoint(b,n,sim.towns[n.i]); if(dist(p.x,p.y,u.x,u.y)<u.cr+3.5){ n.thread=-.7; sim.emit('cut',p); sim.kill(null,p.x,p.y,80,u); } }
  for(const n of b.nodes){ if(n.dead||u.seen.has(n)||dist(n.x,n.y,u.x,u.y)>u.cr+n.r) continue; u.seen.add(n);
    if(!n.open){ sim.emit('clink',{x:n.x,y:n.y}); continue; }
    n.hp-=u.dmg*(u.pop?.5:1); n.hit=1; any=true; sim.addScore(60); sim.emit('bossHit',{x:n.x,y:n.y,kind:n.kind}); sim.touchChain(n.x,n.y);
    if(n.hp<=0){ n.dead=true; n.open=false; sim.addScore(400); sim.emit('nodeDead',{x:n.x,y:n.y,kind:n.kind}); } }
  if(any&&(bossHp(b)<=0||((b.id===4||b.id===3)&&b.nodes[0].dead))){ b.dying=3.4; for(const e of sim.enemies)sim.popEnemy(e); sim.emit('bossDying',{x:b.x,y:b.y,id:b.id}); }
}
