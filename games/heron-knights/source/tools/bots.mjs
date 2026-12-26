// Heron Knights. Produced by Jack Orville Rose Jr. Robots play whole runs with no pictures and report. node tools/bots.mjs [mode] [diff] [skill] [runs] [zone]
import { Sim } from '../src/game/sim.js'; import { Bot } from '../src/game/bot.js'; import { STEP } from '../src/data/config.js'; import { ZONES, WAVES } from '../src/data/zones.js';
const [mode = 'quest', diff = 'normal', skill = '1', runs = '3', zone = '0', maxT = '3000'] = process.argv.slice(2); const deep = process.argv.includes('-v');
for (let r = 0; r < +runs; r++) {
  const g = new Sim({ mode, diff, tune: process.argv.includes('-x') ? { cont: 99 } : {}, seed: 100 + r * 17, zone: +zone, players: [{}] }), b = new Bot(+skill), log = []; let done = false, t0 = 0, lastPhase = 0, why = {}, waveT = 0, stuck = '', zt = 0, zl = 0, cont = 0; const slow = [];
  while (g.t < +maxT && !done) {
    g.step(STEP, [b.step(g, STEP)]); if (!Number.isFinite(g.players[0].x + g.players[0].y)) throw Error('NaN at ' + g.t + ' ' + g.w?.n);
    for (const e of g.ev) { if (e.t === 'wave' || e.t === 'bosswarn') { t0 = g.t; } if (e.t === 'wavedone' || e.t === 'bossdown') { slow.push([g.w.n, Math.round(g.t - t0), g.stat.lost - (g.L0 || 0)]); g.L0 = g.stat.lost; } if (e.t === 'down') why[e.why] = (why[e.why] || 0) + 1; if (e.t === 'zoneclear') { log.push(`${ZONES[e.z].name} ${Math.round(e.time)}s -${e.lost}`); if (e.z === 4 || mode === 'one') done = true; else g.nextZone(); } if (e.t === 'over') { if (g.timeUp || !g.continue()) done = 'OVER'; else cont++; } } g.ev.length = 0;
    if (g.t - t0 > 150 && g.phase !== 'gap') { stuck = `STUCK ${g.w?.n} foes ${g.foes.map(f => f.type + '@' + f.x.toFixed(0) + ',' + f.y.toFixed(0) + ' ' + f.st)} riders ${g.riders.length} boss ${g.boss?.st} hp ${g.boss?.hp} p ${g.players[0].x.toFixed(0)},${g.players[0].y.toFixed(0)}`; break; }
  }
  const p = g.players[0]; console.log(`run ${r}: ${done === true ? 'FINISHED' : done || stuck || 'TIME'} ${Math.round(g.stat.time)}s score ${p.score} lost ${g.stat.lost} conts ${cont} clash ${g.stat.clash} catch ${g.stat.catch} chain ${g.stat.chain} beats ${g.stat.beats}/${g.stat.flaps} tools ${JSON.stringify(p.tools)}`); console.log('  ', log.join(' | '), JSON.stringify(why)); if (deep) console.log('   ' + slow.map(s => `${s[0]}:${s[1]}s${s[2] ? '-' + s[2] : ''}`).join('  '));
}
