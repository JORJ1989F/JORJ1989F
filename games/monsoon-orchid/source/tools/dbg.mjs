import { compile } from '../src/game/level.js'; import {solve1} from './bot.mjs';
const defs=(await import('../src/data/levels_gorge.js')).default; const L=compile(defs[0],'gorge');
const o=L.items.filter(i=>i.t==='orchid')[2];
const s=solve1(L,{at:3,noFlood:true,max:90000,w:.6,done:W=>W.got.orchids[2]===1,h:W=>-Math.hypot(o.x-W.p.x,o.y-W.p.y-1)-(W.p.y>-2?9:0)}); console.log(s.ok,s.time,s.snap.p.x);
let f=s.snap; for (const x of [88,94,100,106,110,114]) { const q=solve1(L,{noFlood:true,from:f,max:50000,w:3,done:W=>W.p.x>x&&W.p.on,h:W=>W.p.x-(W.p.y>-3?30:0)}); console.log(x,q.ok,q.farAt,q.why,q.n,q.snap?.p.x.toFixed(1),q.snap?.p.y,q.snap?.v.t); if(!q.ok)break; f=q.snap; }
const u=solve1(L,{noFlood:true,from:f,max:50000,w:1,done:W=>W.p.y>-2.6&&W.p.on,h:W=>W.p.y}); console.log(u.ok,u.farAt,u.why,u.n);
