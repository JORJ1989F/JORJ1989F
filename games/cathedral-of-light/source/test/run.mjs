import { Sim, Bot } from '../src/game/sim.js';
import { windowConfig, bellConfig, endlessConfig, dailyConfig, duelConfig, windsConfig } from '../src/game/levels.js';
import { PLACES, TUNE } from '../src/data/places.js';
export function play(cfg, skill = .85, seed = 7, max = 900, watch) {
  const S = new Sim(cfg), n = S.s.paddles.length, bots = []; for (let i = 0; i < n; i++) if (!S.s.paddles[i].mirror) bots.push(new Bot(S, i, skill, seed + i));
  const c = {}; let k = 0, lastT = 0, tail = 0, stuck = 0, esc = 0; const dt = TUNE.STEP;
  while (S.s.t < max && S.s.phase !== 'over' && S.s.phase !== 'won') {
    if (k++ % 8 === 0) for (const b of bots) b.think(dt * 8); if (cfg.duel && S.s.phase === 'serve' && S.s.phaseT > 1) S.press();
    S.step(dt); for (const e of S.ev) { c[e.k] = (c[e.k] || 0) + 1; watch && watch(e, S); if (e.k === 'lastlight') lastT = S.s.t; if (e.k === 'clear' && lastT) { tail = Math.max(tail, S.s.t - lastT); lastT = 0; } } S.ev.length = 0;
    for (const b of S.s.balls) if (b.m === 'free') { stuck = Math.max(stuck, S.s.t - b.use); if (!(b.x > -.6 && b.x < 12.6 && b.y < S.F.H + .6) || Number.isNaN(b.x)) esc++; }
  }
  return { ph:S.s.phase, t:Math.round(S.s.t), sc:S.s.pl.map(p => p.score), lv:S.s.pl.map(p => p.lives), tail:+tail.toFixed(1), stuck:+stuck.toFixed(1), esc, c, S };
}
if (process.argv[2] === 'all') {
  const diff = process.argv[3] || 'normal', sk = +(process.argv[4] || .9); let bad = 0, T = 0;
  for (let p = 0; p < 5; p++) for (let i = 0; i < 20; i++) { const cfg = windowConfig(p, i, diff), r = play(cfg, sk); T += r.t; const b = r.S.s.total; if (r.esc || r.tail > 14 || r.stuck > 22) bad++; console.log(p, String(i+1).padStart(2), cfg.name.padEnd(20), 'panes', String(b).padStart(3), r.ph.padEnd(5), String(r.t).padStart(4)+'s', String(r.sc[0]).padStart(6), 'lives', r.lv[0], 'tail', r.tail, 'idle', r.stuck, 'esc', r.esc, 'beh', r.c.behind||0, 'day', r.c.day||0, 'g', r.c.goal||0, 'rg', r.c.regrow||0, 'ramp', r.c.ramp||0); }
  console.log('bad', bad, 'total min', (T/60).toFixed(0));
}
if (process.argv[2] === 'modes') {
  for (let i = 0; i < 12; i++) { const r = play(bellConfig(i, 'normal'), .92); console.log(r.S.cfg.walls.map(w => w.bricks.length), r.ph, r.t, r.sc, r.lv, 'tail', r.tail, 'idle', r.stuck, 'esc', r.esc, 'beh', r.c.behind||0, 'day', r.c.day||0); }
  for (const c of [endlessConfig('normal', 5), dailyConfig(new Date(2026,11,25)), duelConfig('normal'), windsConfig('normal', 4)]) { const r = play(c, .92); console.log(c.mode, r.ph, r.t, r.sc, r.lv, 'walls', r.S.s.wall, 'tail', r.tail, 'idle', r.stuck, 'esc', r.esc); }
}
