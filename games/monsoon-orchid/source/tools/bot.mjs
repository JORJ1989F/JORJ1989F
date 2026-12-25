// Robot player: best-first search over the real simulation.
import { World } from '../src/game/world.js';
const A = [ // x, y, jump, grab
  [1,0,0,0],[1,0,1,0],[0,0,0,0],[1,0,1,1],[-1,0,0,0],[-1,0,1,0],[0,0,1,0],[1,-1,0,0],[0,1,0,0],[0,-1,0,0],[1,0,0,1],[-1,0,0,1]
];
class Heap { constructor(){this.a=[]} push(o){const a=this.a;a.push(o);let i=a.length-1;while(i){const p=(i-1)>>1;if(a[p].f>=a[i].f)break;[a[p],a[i]]=[a[i],a[p]];i=p}} pop(){const a=this.a,r=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let m=i,c=2*i+1;if(c<a.length&&a[c].f>a[m].f)m=c;c++;if(c<a.length&&a[c].f>a[m].f)m=c;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return r} get n(){return this.a.length} }
export function solve(L, o = {}) { if (o.w !== undefined) return solve1(L, o); let r; for (const w of [5.2, 2, 0.7]) { r = solve1(L, { ...o, w }); if (r.ok) return r; } return r; }
export function solve1(L, o = {}) {
  const W = new World(L, { diff: o.diff || 'normal', noFlood: o.noFlood, at: o.at, limit: o.limit }); const steps = o.steps || 12, max = o.max || 60000, w = o.w ?? 5.2;
  if (o.from) W.restore(o.from);
  const h = o.h || ((W) => W.p.x), done = o.done || ((W) => W.state === 'clear'); const t0 = W.t, hits0 = W.hits;
  const q = new Heap(), seen = new Map(); let best = null, n = 0, far = -1e9, farAt = null; const why = {};
  q.push({ f: h(W), s: W.snap(), par: null, a: 0 });
  while (q.n && n < max) {
    const N = q.pop(); 
    for (let ai = 0; ai < A.length; ai++) {
      const vine = N.s.p.st === 'vine'; if (!vine && (ai === 8 || ai === 9)) continue; if (vine && ai === 7) continue;
      if (N.s.p.on && !vine && (ai === 10 || ai === 11)) continue;
      W.restore(N.s); const a = A[ai], inp = { x: a[0], y: a[1], jump: !!a[2], grab: !!a[3] }; let bad = false; const len = ai === 2 && N.s.p.on ? steps * 4 : steps; let did = 0;
      for (let i = 0; i < len; i++) { did++; W.step(inp); if (W.hits > hits0 || W.p.down > 0) { bad = true; if (h(W) > far - 4) why[W.why] = (why[W.why] || 0) + 1; break; } if (done(W)) break; }
      n++; if (bad) continue; const p = W.p;
      const node = { par: N, a: [ai, did] };
      if (done(W)) { const path = []; let c = node; while (c.par) { path.push(c.a); c = c.par; } path.reverse(); return { ok: true, n, path, time: W.t - t0, snap: W.snap(), W }; }
      const key = `${Math.round(p.x * (p.duck ? 5 : 2.4))},${Math.round(p.y * 2)},${Math.round(p.vx / 3)},${Math.round(p.vy / 6)},${p.st === 'vine' ? 'v' + Math.round(W.vines[p.vine].om * 2) : p.on ? 'g' : 'a'},${W.prev.jump ? 1 : 0},${Math.floor(W.t / (o.tb || 0.35))}`;
      const v = h(W) - w * (W.t - t0); if (seen.has(key) && seen.get(key) >= v - (p.duck ? 0 : 0.3)) continue; seen.set(key, v);
      if (h(W) > far) { far = h(W); farAt = [p.x.toFixed(1), p.y.toFixed(1), W.t.toFixed(1)]; }
      node.s = W.snap(); node.f = v; q.push(node);
    }
    N.s = null;
  }
  return { ok: false, n, far, farAt, why: JSON.stringify(why) };
}
export const inputs = (path, steps = 12) => path.map(([a, n]) => ({ x: A[a][0], y: A[a][1], jump: !!A[a][2], grab: !!A[a][3], n }));
export function solveChunks(L, o = {}) { // screen by screen, for long levels
  const xs = []; for (let i = 1; i < L.screens; i++) xs.push(i * 18 + 2); xs.push(null); let snap = o.from || null, time = 0, path = [], W, n = 0; const t0 = 0;
  const hist = [];
  for (let k = 0; k < xs.length; k++) {
    let r; for (const w of [5.2, 2.5, 1]) { r = solve1(L, { ...o, w, max: 50000, from: snap, at: snap ? undefined : o.at, done: xs[k] === null ? (W) => W.state === 'clear' : (W) => W.p.x > xs[k] && (W.p.on && !(W.p.g && W.p.g.t)) }); n += r.n; if (r.ok) break; }
    if (!r.ok) return { ok: false, n, far: r.far, farAt: r.farAt, why: r.why, path };
    snap = r.snap; time += r.time; path = path.concat(r.path); W = r.W;
  }
  return { ok: true, n, time, path, snap, W };
}
