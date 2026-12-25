// Plays whole runs without drawing. node tools/sim.mjs [skill] [diff] [runs]. Produced by Jack Orville Rose Jr
import { World } from '../src/sim/world.js'; import { Bot } from '../src/sim/bot.js'; import { ZONES } from '../src/data/waves.js';
const [sk = 1, diff = 'normal', runs = 3, god = 0] = process.argv.slice(2);
for (let r = 0; r < +runs; r++) {
  const w = new World({ seed: 10 + r, diff, god: +god }), b = new Bot(+sk); let last = -1, t0 = 0, log = [], maxS = 0, hits = {}; const T0 = Date.now(); let n = 0;
  while (!w.over && w.time < 60 * 40 && w.loop < 1) { b.think(w); w.step([b.c]); n++; maxS = Math.max(maxS, w.shots.n); for (const e of w.ev) { if (e.k === 'die') hits[e.b] = (hits[e.b] || 0) + 1; } w.ev.length = 0; if (w.wantContinue) w.useCredit(); if (w.stage !== last) { if (last >= 0) { log.push((ZONES[lz].waves[last].n || 'rest') + ' ' + (w.time - t0).toFixed(0)); } last = w.stage; var lz = w.zone; t0 = w.time; } }
  console.log(`run ${r}: ${w.over || 'loop'} zone ${w.zone} stage ${w.stage} time ${(w.time / 60).toFixed(1)}min score ${w.score} credits used ${w.used} deaths ${w.stats.deaths} blooms ${w.stats.blooms} chain ${w.bestChain} maxshots ${maxS} geysers ${w.stats.geysers} | ${(n / (Date.now() - T0) * 1000 / 120).toFixed(0)}x realtime`); if (r === 0) console.log(log.join(', ')); console.log(JSON.stringify(hits));
}
