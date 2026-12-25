// Development viewer used by the automatic screenshot tests.
import { Sim } from '../game/sim.js';
import { View } from '../game/view.js';
import { botInput } from '../game/bot.js';
import { T } from '../data/tuning.js';
const view = new View(document.getElementById('c'), { quality: new URLSearchParams(location.search).get('q') || '1080p', shake: true, showHit: true, dynamic: false });
let sim = null;
window.dev = {
  view,
  start(o) { sim = new Sim(Object.assign({ mode: 'campaign', difficulty: 'normal', seed: 5 }, o)); view.clearPools(); view.loadZone(sim.zi, sim.variant()); view.camU = 0; return true; },
  run(sec, god = true, render = false) { const n = Math.round(sec / T.dt); let evs = []; for (let i = 0; i < n; i++) { if (god) for (const p of sim.players) p.inv = 1; sim.step(T.dt, sim.players.map(p => botInput(sim, p))); if (i % 2 === 1) { view.sync(sim, T.dt * 2, sim.ev); sim.ev.length = 0; } } return { t: sim.time, zi: sim.zi, phase: sim.dir.phase, boss: sim.boss && sim.boss.id, en: sim.enemies.length, shots: sim.eshots.length }; },
  until(fn, max = 600, god = true) { const f = new Function('sim', 'return ' + fn); let t = 0; while (!f(sim) && t < max) { this.run(0.25, god); t += 0.25; } return { t: sim.time, ok: !!f(sim), phase: sim.dir.phase }; },
  frame() { view.sync(sim, 1 / 60, sim.ev); sim.ev.length = 0; view.render(); return view.renderer.info.render; },
  sim: () => sim,
};
window.devReady = true;
