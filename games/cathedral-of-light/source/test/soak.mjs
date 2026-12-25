import { play } from './run.mjs'; import { windowConfig, bellConfig } from '../src/game/levels.js';
let mt=0,ms=0,esc=0,n=0,play_=0,ph={}; const times=[];
for (const d of ['easy','normal','hard','brutal']) for (let sd=1; sd<4; sd++) for (let p=0;p<5;p++) for (let i=0;i<20;i++) { const r=play(windowConfig(p,i,d),.55+sd*.12,sd*31+i,600); n++; mt=Math.max(mt,r.tail); ms=Math.max(ms,r.stuck); esc+=r.esc; ph[d+r.ph]=(ph[d+r.ph]||0)+1; if(r.ph==='play') console.log('LONG',d,p,i,sd,r.t,r.S.s.left); }
console.log(n,'games; longest last-brick wait',mt,'longest idle',ms,'escapes',esc,ph);
