// Plays every map with the real controller: walks the routes, opens each goal, beats the boss and leaves by the gate.
import { MAPS } from '../src/maps/index.js';
import { Level } from '../src/sim/level.js';
import { angDiff } from '../src/core/util.js';
const only = process.argv[2]; let bad = 0;
for (const map of MAPS) {
  if (only && map.id !== only) continue;
  const t0 = performance.now(), L = new Level(map), p = L.p, dt = 1 / 60, built = performance.now() - t0; let fell = 0, ev = {}, steps = 0;
  const pump = () => { for (const [e] of L.events) ev[e] = (ev[e] || 0) + 1; L.events.length = 0; };
  const step = (i = {}) => { L.step(dt, { x: 0, z: 0, ...i }); steps++; pump(); };
  // graph over route points
  const nodes = [], link = []; L.field.routes.forEach(r => r.forEach((q, i) => { nodes.push(q); link.push([]); const k = nodes.length - 1; if (i) { link[k].push(k - 1); link[k - 1].push(k); } }));
  for (const q of L.props) if (q.kind === 'bridge') { const k = nodes.length; nodes.push([q.x, q.y, q.z], [q.x1, q.y1, q.z1]); link.push([k + 1], [k]); }
  for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) if (Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][2] - nodes[b][2]) < 4) { link[a].push(b); link[b].push(a); }
  const near = (x, z) => nodes.reduce((m, q, i) => { const d = Math.hypot(q[0] - x, q[2] - z); return d < m[1] ? [i, d] : m; }, [0, 1e9])[0];
  const route = (x, z) => { const s = near(p.x, p.z), e = near(x, z), dist = new Map([[s, 0]]), prev = new Map(), open = [s]; while (open.length) { open.sort((a, b) => dist.get(a) - dist.get(b)); const a = open.shift(); if (a === e) break; for (const b of link[a]) { const d = dist.get(a) + Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][2] - nodes[b][2]) + .01; if (d < (dist.get(b) ?? 1e9)) { dist.set(b, d); prev.set(b, a); if (!open.includes(b)) open.push(b); } } } const out = []; let k = e; if (!prev.has(e) && e !== s) return null; while (k != null) { out.unshift(nodes[k]); k = prev.get(k); } return out; };
  const go = (x, z, tol = 1.2, lim = 30) => { let t = 0, last = 1e9, stuck = 0, side = 0; while (Math.hypot(p.x - x, p.z - z) > tol) { p.hearts = 5; const a = Math.atan2(x - p.x, z - p.z) + side; const foe = L.foes.find(f => !f.dead && Math.hypot(f.x - p.x, f.z - p.z) < 4); step({ x: Math.sin(a), z: Math.cos(a), chime: !!foe && steps % 40 === 0, jump: stuck > 20 && steps % 50 === 0, jumpHeld: stuck > 20 }); const d = Math.hypot(p.x - x, p.z - z); if (d > last - .02) stuck++; else stuck = Math.max(0, stuck - 2); side = stuck > 70 ? Math.sin(steps * .02) * 1.4 : 0; last = d; if ((t += dt) > lim) return false; } return true; };
  const follow = (x, z) => { const r = route(x, z); if (!r) return 'no route'; for (const q of r) if (!go(q[0], q[2], 1.6, 14)) return `stuck near ${p.x.toFixed(0)},${p.z.toFixed(0)} heading ${q[0].toFixed(0)},${q[2].toFixed(0)} y ${p.y.toFixed(1)}`; return null; };
  const say = m => { bad++; console.log(`  FAIL ${map.id}: ${m}`); };
  for (let i = 0; i < 30; i++) step();
  if (!p.grounded) say('start is not on the ground');
  // reachability of goals: nearest first
  const left = [...L.goals];
  while (left.length) {
    const g = left.shift(); const err = follow(g.x, g.z); if (err) { say(`goal ${g.name}: ${err}`); p.x = g.x + 2.4; p.z = g.z; p.y = g.y + 1; }
    const n = near(g.x, g.z); if (Math.hypot(nodes[n][0] - g.x, nodes[n][2] - g.z) > 12) { p.x = g.x + 2.6; p.z = g.z; p.y = g.y + 1; ev.offpath = (ev.offpath || 0) + 1; } else go(g.x + 2.4, g.z + .4, 1.5, 12);
    for (const f of g.foes) L.defeat(f);
    if (g.task === 'echo') for (const e of g.pips) if (!go(e.x + 1, e.z, 2.6, 9)) say(`echo stone of ${g.name} not reached in time`); else for (let i = 0; i < 40; i++) step({ chime: i === 0 });
    for (let i = 0; i < 90 && !g.lit; i++) step({ chime: i % 45 === 0 });
    if (!g.lit) say(`goal ${g.name} would not open (${g.task})`);
  }
  for (let i = 0; i < 700; i++) step();
  if (L.boss) {
    const err = follow(L.boss.hx, L.boss.hz + L.boss.arena - 3); if (err) { say('boss: ' + err); p.x = L.boss.hx; p.z = L.boss.hz + 18; p.y = L.field.y(p.x, p.z) + 1; }
    let t = 0; const B = L.boss; while (B.st !== 'calm' && t < 240) { p.hearts = 5; const dx = B.x - p.x, dz = B.z - p.z, d = Math.hypot(dx, dz); let i = {}; if (B.st === 'dizzy') { const k = d > B.r + 2.5 ? 1 : 0; i = { x: dx / d * k, z: dz / d * k, chime: d < B.r + 4 && steps % 40 === 0 }; } else { const s = L.shots.find(s => !s.back && Math.hypot(s.x - p.x, s.y - p.y - .7, s.z - p.z) < 4.6); const r = B.rings.find(r => Math.abs(Math.hypot(p.x - r.x, p.z - r.z) - r.r) < 2.4); const want = d < 13 ? -1 : d > 18 ? 1 : 0; i = { x: dx / d * want, z: dz / d * want, chime: !!s && p.chime <= 0, jump: !!r && p.grounded, jumpHeld: !!r }; if (B.st === 'charge' && B.t > .8) { i.x = dz / d; i.z = -dx / d; i.roll = true; i.rollHeld = true; } } step(i); t += dt; }
    ev.bossTime = Math.round(t); if (B.st !== 'calm') say(`boss still ${B.st} at hp ${B.hp}`); for (let i = 0; i < 260; i++) step();
  }
  const x = L.exit, er = follow(x.x, x.z); if (er && !L.boss) say('exit: ' + er); for (let i = 0; i < 200 && !L.over; i++) step(); go(x.x, x.z, .6, 20); for (let i = 0; i < 30; i++) step();
  if (!L.over) say(`gate did not finish the map (ready ${x.ready}, at ${p.x.toFixed(0)},${p.z.toFixed(0)}, gate ${x.x},${x.z})`);
  // every seed and patch should be somewhere sensible
  const under = L.seeds.filter(s => s.y != null && !s.crate && s.y < L.field.y(s.x, s.z)).length, wet = L.seeds.filter(s => !s.crate && !s.got && s.y + 1.6 < L.water).length, out = [...L.seeds, ...L.patches].filter(s => Math.hypot(s.x, s.z) > 187).length, pw = L.patches.filter(q => q.y + .3 < L.water).length;
  if (under) say(`${under} seeds underground`); if (wet) say(`${wet} seeds still under water at the end`); if (pw) say(`${pw} patches under water at the end`); if (out) say(`${out} pickups out of bounds`); if (L.patches.length !== 3) say(`${L.patches.length} patches`);
  console.log(`${map.id}: ${L.done}/${L.goals.length} goals, seeds ${L.got}/${L.count}, props ${L.props.length}, foes ${L.foes.length}, build ${built.toFixed(0)}ms, sim ${(steps / 60).toFixed(0)}s, ${JSON.stringify(ev)}`);
}
console.log(bad ? `${bad} problems` : 'all maps finish'); process.exitCode = bad ? 1 : 0;
