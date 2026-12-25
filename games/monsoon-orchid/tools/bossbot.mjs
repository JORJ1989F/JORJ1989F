// Robot for boss arenas: looks 1.3 s ahead at many small plans and takes the first step of the best.
import { compile } from '../src/game/level.js'; import { World } from '../src/game/world.js'; import { bossBox } from '../src/game/bosses.js';
const PL = []; for (const x of [-1, 0, 1]) for (const j of [-1, 0, 12, 30, 54]) for (const hold of j < 0 ? [0] : [8, 44]) for (const x2 of j < 0 ? [x] : [-1, 0, 1]) PL.push({ x, j, hold, x2, y: 0 }); PL.push({ x: 0, j: -1, hold: 0, x2: 0, y: -1 });
const act = (P, i) => ({ x: P.j >= 0 && i > P.j + 14 ? P.x2 : P.x, y: P.y, jump: P.j >= 0 && i >= P.j && i < P.j + P.hold, grab: false });
export function fight(def, place, diff, max = 200) {
  const L = compile(def, place), W = new World(L, { diff }); let hits = 0, rec = [];
  while (W.state !== 'clear' && W.t < max) {
    if (W.boss.st === 'dead') { W.step(); rec.push([0, 0, 0]); continue; }
    const S = W.snap(); let best = -1e9, bp = PL[0]; const hp = W.boss.hp, h0 = W.hits;
    for (const P of PL) { W.restore(S); let sc = 0; for (let i = 0; i < 156; i++) { W.step(act(P, i)); if (W.boss.hp < hp) { sc += 900 - i; break; } if (W.hits > h0) { sc -= 2000 - i * 3; break; } }
      const b = W.boss, q = bossBox(b); if (b.weak && q) sc -= Math.abs(W.p.x - (q.x0 + q.x1) / 2) * 12; else if (q) sc += Math.min(6, Math.abs(W.p.x - (q.x0 + q.x1) / 2)) * 4; sc -= Math.abs(W.p.x - 9) * 1.2; if (P.j >= 0) sc -= 1; if (P.x) sc -= 0.5; if (sc > best) { best = sc; bp = P; } }
    W.restore(S); for (let i = 0; i < 12; i++) { const a = act(bp, i); W.step(a); rec.push(a); if (W.state === 'clear') break; }
  }
  return { ok: W.state === 'clear', t: W.t, hits: W.hits, hp: W.boss.hp, W, rec };
}
if (process.argv[1].endsWith('bossbot.mjs')) for (const p of ['fern', 'tar', 'gorge', 'caves', 'ridge']) { const d = (await import(`../src/data/levels_${p}.js`)).default.at(-1); for (const df of (process.argv[2] || 'normal').split(',')) { const T = Date.now(), r = fight(d, p, df, 120); console.log(d.name, df, r.ok ? 'BEATEN' : 'not beaten, hp ' + r.hp, 'time', r.t.toFixed(1), 'hits taken', r.hits, ((Date.now() - T) / 1000).toFixed(1) + 's'); } }
