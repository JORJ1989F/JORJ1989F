import { compile } from '../src/game/level.js'; import { solve, solveChunks } from './bot.mjs'; import { JUMP } from '../src/data/tuning.js';
const place = process.argv[2], only = process.argv[3], quick = process.argv.includes('-q');
const defs = (await import(`../src/data/levels_${place}.js`)).default; const names = { fern:'fern', tar:'tar', gorge:'gorge', caves:'caves', ridge:'ridge' };
const log = (...a) => process.stdout.write(a.join(' ') + '\n');
for (const d of defs) {
  if (only && only !== '-q' && d.id !== only) continue; const L = compile(d, names[place]); if (L.errors.length) log(d.id, 'ERR', L.errors.join(' | ')); if (d.boss) { log(d.id, 'boss, screens', L.screens); continue; }
  const T0 = Date.now(), r = solveChunks(L, { noFlood: true }).ok ? solveChunks(L, { noFlood: true }) : solve(L, { noFlood: true }); log(d.id, d.name, r.ok ? `OK ${r.time.toFixed(1)}s par ${d.par}` : `STUCK far ${r.farAt} (screen ${1 + Math.floor((r.farAt||[0])[0] / 18)}) ${r.why}`, 'nodes', r.n, ((Date.now() - T0) / 1000).toFixed(1) + 's', 'dew', L.items.filter(i => i.t === 'dew').length, 'foes', L.foes.length);
  if (quick) continue;
  for (const o of L.items.filter(i => i.t === 'orchid')) {
    const scr = Math.floor(o.x / 18); const at = o.y < -4 ? Math.floor(Math.max(...L.wells.filter((w) => w.x < o.x + 1).map((w) => w.x)) / 18) : Math.max(0, scr - 1);
    const pen = (W) => (o.y < -4 && W.p.y > -2 ? 9 : 0), hs = [[0.6, (W) => -Math.hypot(o.x - W.p.x, (o.y - W.p.y - 1) * 1.3) - pen(W)], [3.5, (W) => -Math.abs(o.x - W.p.x) - 0.3 * Math.abs(o.y - W.p.y - 1) - pen(W)], [1, (W) => -Math.abs(o.x - W.p.x) - pen(W)]];
    let s; for (const [w, h] of hs) { s = solve(L, { at, noFlood: true, max: 70000, w, h, done: (W) => W.got.orchids[o.n] === 1 }); if (s.ok) break; }
    if (!s.ok) { log(`   orchid ${o.n + 1} screen ${scr + 1} at ${(o.x - scr * 18).toFixed(1)},${o.y.toFixed(1)} NOT REACHED near ${s.farAt} d=${s.far.toFixed(1)} ${s.why} n${s.n}`); continue; }
    if (o.y < -4) { let up; for (const w of [1.2, 4]) { up = solve(L, { from: s.snap, noFlood: true, max: 60000, w, done: (W) => W.p.y > -2.6 && W.p.on, h: (W) => { let b = -99; for (const w of L.wells) b = Math.max(b, -Math.abs(w.x - W.p.x)); return b + Math.min(W.p.y, 0.6) * 1.4; } }); if (up.ok) break; } if (!up.ok) { log(`   orchid ${o.n + 1} under road: no way out near ${up.farAt}`); continue; } s.snap = up.snap; }
    const c = solve(L, { from: s.snap, noFlood: true, max: 60000, done: (W) => W.p.x > (scr + 2 < L.screens ? (scr + 2) * 18 : L.w - 3) && W.p.on || W.state === 'clear' }); if (!c.ok) log(`   orchid ${o.n + 1} reached but stuck after, near ${c.farAt} ${c.why} n${c.n} from ${s.snap.p.x.toFixed(1)},${s.snap.p.y.toFixed(1)} t${s.snap.v.t.toFixed(1)}`);
  }
}
