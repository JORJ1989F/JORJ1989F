// Headless playtest of the simulation: node tools/simtest.mjs [mode] [difficulty] [god]
import { Sim } from '../src/game/sim.js';
import { botInput } from '../src/game/bot.js';
import { T } from '../src/data/tuning.js';
const mode = process.argv[2] || 'campaign', diff = process.argv[3] || 'normal', god = process.argv[4] === 'god', two = process.argv[5] === '2p';
let continues = 0, zone = 0, total = 0, log = [];
function run(zone0) {
  const sim = new Sim({ mode, difficulty: diff, zone: zone0, seed: 7 + continues, players: two ? [{}, { loadout: 'packhorse' }] : [{}], continues });
  const counts = {}; let lastZone = zone0, zoneStart = 0, maxShots = 0, maxEn = 0;
  while (sim.state === 'play' && sim.time < 3600) {
    const inputs = sim.players.map(p => botInput(sim, p));
    if (god) for (const p of sim.players) p.inv = 1;
    sim.step(T.dt, inputs);
    maxShots = Math.max(maxShots, sim.eshots.length); maxEn = Math.max(maxEn, sim.enemies.length);
    for (const e of sim.ev) { counts[e.t] = (counts[e.t] || 0) + 1; if (e.t === 'zoneClear') { log.push(`zone ${e.zi} clear at ${sim.time.toFixed(0)}s (zone took ${(sim.time - zoneStart).toFixed(0)}s) safe ${e.safe}/${e.total} score ${sim.totalScore()} lives ${sim.players.map(p => p.lives)} pow ${sim.players.map(p => p.power + p.weapon)}`); zoneStart = sim.time; } if (e.t === 'bossIn') log.push(`  boss ${e.id} in at ${sim.time.toFixed(0)}s`); if (e.t === 'bossDie' || e.t === 'flee') log.push(`  boss down at ${sim.time.toFixed(0)}s`); }
    sim.ev.length = 0; lastZone = sim.zi;
    for (const p of sim.players) if (!Number.isFinite(p.x + p.y + p.vx + p.vy)) throw new Error('NaN player');
    for (const e of sim.enemies) if (!Number.isFinite(e.x + e.y)) throw new Error('NaN enemy ' + e.type + ' ' + e.st);
  }
  total += sim.time;
  log.push(`run end: state ${sim.state} zone ${sim.zi} phase ${sim.dir.phase} t ${sim.time.toFixed(0)} deaths ${sim.stats.deaths} kills ${sim.stats.kills} catches ${sim.stats.catches} lost ${sim.stats.lost} maxShots ${maxShots} maxEnemies ${maxEn}`);
  log.push('  events: ' + Object.entries(counts).map(([k, v]) => k + ':' + v).join(' '));
  return sim;
}
let sim = run(0);
while (sim.state === 'over' && continues < 30 && mode === 'campaign') { continues++; sim = run(sim.zi); }
console.log(log.join('\n')); console.log('final state', sim.state, 'continues', continues, 'total time', total.toFixed(0));
