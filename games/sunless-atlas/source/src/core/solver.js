// Sunless Atlas. Produced by Jack Orville Rose Jr. The robot surveyor: searches the real movement code to prove a chart can be finished.
import { T } from '../data/tuning.js';
import { step, newState } from './player.js';
import { platPos } from './world.js';
const inp = { x: 0, y: 0, jump: false }, o1 = {};
const GROUND = [[1, 0, 0], [-1, 0, 0], [1, 0, 1], [-1, 0, 1], [0, 0, 1], [0, 0, 0], [1, -1, 0], [-1, -1, 0], [0, -1, 1]], AIR = [[1, 0, 1], [-1, 0, 1], [0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 0, 0]], SWIM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 1, 1], [-1, 1, 1], [0, 1, 1]], RING = [[1, 0, 0], [-1, 0, 0], [1, 0, 1], [-1, 0, 1]], SEED = [[1, 0, 0], [-1, 0, 0], [0, 0, 0], [1, 0, 1], [-1, 0, 1], [0, -1, 0]];
export function solve(W, start, { goal = null, inside, targets = [], max = 500000, macro = 12, greedy = false, all = false, danger = null, h = null }) {
  const crumb = !W.gone; if (crumb) W.gone = (c, r, p) => W.at(c, r) == 3 && p.ct > .7 && p.cr == r * 200 + first(W, c, r);
  const done = v => { if (crumb) W.gone = null; return v; };
  const nodes = [{ s: { ...start }, p: -1, a: null }], seen = new Set(), got = new Map(), open = [0]; let head = 0, stuck = 0;
  const heap = [], push = (k, i) => { heap.push([k, i]); let c = heap.length - 1; while (c) { const q = (c - 1) >> 1; if (heap[q][0] <= heap[c][0]) break; [heap[q], heap[c]] = [heap[c], heap[q]]; c = q; } }, pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let c = 0; for (;;) { let m = c; for (const k of [2 * c + 1, 2 * c + 2]) if (k < heap.length && heap[k][0] < heap[m][0]) m = k; if (m == c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return r[1]; };
  const H = h || (goal ? s => Math.hypot(s.x - goal.x, s.y - goal.y) / 7 : () => 0); if (greedy) push(0, 0);
  while (greedy ? heap.length : head < open.length) {
    if (nodes.length > max || all && got.size == targets.length) break; const ni = greedy ? pop() : open[head++], n = nodes[ni], s = n.s;
    const acts = s.mode == 3 ? SWIM : s.mode == 1 ? RING : s.mode == 2 ? SEED : s.ground ? GROUND : AIR;
    for (const a of acts) {
      const q = { ...s }; q.held = a[2] && (s.ground || s.mode || s.quick) ? 0 : s.held; inp.x = a[0]; inp.y = a[1]; let bad = false, win = false; const m = a[1] < 0 && s.ground ? 24 : macro;
      for (let i = 0; i < m; i++) { inp.jump = !!a[2]; step(q, inp, W, null); if (crumb) { if (q.ct) q.ct += T.dt; if (q.ct > 3.5) { q.ct = 0; q.cr = -1; } if (q.ground && q.ref < 0) { const r = Math.floor(-(q.y - .1)); for (const c of [Math.floor(q.x - .24), Math.floor(q.x + .24)]) if (W.at(c, r) == 3) { const id = r * 200 + first(W, c, r); if (q.cr != id) { q.cr = id; q.ct = T.dt; } } } } if (q.hurt || danger && danger(q, i)) { bad = true; break; } const cy = q.y + .65; for (const t of targets) if (!got.has(t) && Math.abs(q.x - t.x) < .8 && Math.abs(cy - t.y - (t.pad || 0)) < 1.15) got.set(t, { node: nodes.length, t: q.t - start.t }); if (goal && Math.abs(q.x - goal.x) < .8 && Math.abs(cy - goal.y - .6) < 1.3) { win = true; break; } }
      if (bad || !inside(q.x, q.y)) continue; const near = W.near(q.x, q.y); let tk = 0; if (near.plats || near.zones?.some(z => z.k == 'geyser')) { let per = 0; for (const o of near.plats || []) if (o.k != 'sink') per = Math.max(per, o.T); for (const z of near.zones || []) if (z.k == 'geyser') per = Math.max(per, z.T); if (per) tk = Math.floor(q.t % per / .7) + 1; }
      const air = !q.ground && q.mode == 0, fine = tk && air ? 1 : 2, key = (Math.floor(q.x * fine) * 1200 + Math.floor(-q.y * fine)) + ':' + q.mode + (q.ground ? 'g' : '') + (Math.abs(q.vx) < 2 ? 0 : q.vx > 0 ? 1 : 2) + (air ? 'v' + Math.floor(q.vy / (tk ? 8 : 5)) : q.mode == 3 ? (q.vy < -2 ? 'd' : q.vy > 2 ? 'u' : '') : q.mode == 1 ? 'a' + Math.floor(q.a * 5) + (q.av > 0 ? 1 : 0) : '') + (q.jump ? 'j' : '') + (q.quick ? 'q' : '') + q.tog + ':' + q.tide + ':' + (q.echo > 0 ? Math.ceil(q.echo / 2) : 0) + q.gate + ':' + tk + (q.ct > 0 && q.ct < .85 ? 'c' + Math.floor(q.ct * 5) : '');
      if (seen.has(key) && !win) continue; seen.add(key); nodes.push({ s: q, p: ni, a }); const id = nodes.length - 1; if (win) { const path = []; let k = id; while (k > 0) { path.push(nodes[k].a); k = nodes[k].p; } return done({ ok: true, time: q.t - start.t, path: path.reverse(), end: q, nodes: nodes.length, got, seen: nodes }); }
      if (greedy) push(q.t - start.t + H(q) * 1.15, id); else open.push(id);
    }
  }
  return done({ ok: false, nodes: nodes.length, got, seen: nodes });
}
const first = (W, c, r) => { while (W.at(c - 1, r) == 3) c--; return c; };
export { newState };
