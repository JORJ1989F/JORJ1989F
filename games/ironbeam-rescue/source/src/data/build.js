// Ironbeam Rescue - Produced by Jack Orville Rose Jr
// Small helper that turns short level notes into plain level data (numbers only, saved as JSON for the game and for mods).
const S = (g, x) => g[1] + ((g[3] - g[1]) * (Math.min(Math.max(x, g[0]), g[2]) - g[0])) / (g[2] - g[0] || 1);
const R2 = (v) => Math.round(v * 100) / 100;
export function build(id, name, kind, o, fn) {
  const L = { id, name, kind, ...o, yr: o.h, g: [], s: [], l: [], m: [], h: [], e: [], r: [], c: [], x: [], p: [], j: [], t: [] }; const def = o.st || 'beam';
  const Y = (a, x) => (typeof a === 'number' ? a : R2(S(a, x)));
  const b = {
    L, g: (x0, x1, y, q = {}) => { const a = [x0, y, x1, q.y1 ?? y, q.st || (q.v ? 'belt' : def), q.v || 0]; L.g.push(a); return a; },
    s: (x0, x1, y0, y1, st = 'crate') => { const a = [x0, y0, x1, y1, st]; L.s.push(a); return [x0, y1, x1, y1]; },
    l: (x, lo, hi) => { L.l.push([x, Y(lo, x), Y(hi, x)]); },
    m: (k, q) => { L.m.push({ k, ...q }); }, lift: (x, y, dx, dy, T, q = {}) => L.m.push({ k: 'lift', x, y, dx, dy, T, w: 2.2, ...q }), loop: (x, y0, y1, n, v, q = {}) => L.m.push({ k: 'loop', x, y0, y1, n, v, w: 2, ...q }),
    hook: (x, y, R, A, T, p = 0) => L.m.push({ k: 'hook', x, y, R, A, T, p, w: 1.7 }), pair: (x1, x2, y, d, q = {}) => L.m.push({ k: 'pair', x1, x2, y, d, w: 2.2, ...q }), beat: (x0, x1, y, p = 0, T = 4, on = 2.4) => L.m.push({ k: 'beat', x0, x1, y, p, T, on }), drop: (x0, x1, y) => L.m.push({ k: 'drop', x0, x1, y }), awn: (x0, x1, y, v = 22.5) => L.m.push({ k: 'awn', x0, x1, y, v }),
    roll: (it, x, y, d, T, q = {}) => L.h.push({ k: 'roll', it, x, y, d, T, ...q }), fall: (it, x, y, T, q = {}) => L.h.push({ k: 'fall', it, x, y, T, ...q }), jet: (x, y, d, R, on, off, p = 0) => L.h.push({ k: 'jet', x, y, d, R, on, off, p }), wire: (a, x0, x1, on, off, p = 0) => L.h.push({ k: 'wire', x0, x1, y: Y(a, x0), on, off, p }), ball: (x, y, R, A, T, r = 0.9, p = 0) => L.h.push({ k: 'ball', x, y, R, A, T, r, p }), bolt: (xs, y0, y1, T, q = {}) => L.h.push({ k: 'bolt', xs, y0, y1, T, ...q }),
    e: (k, a, x, q = {}) => L.e.push([k, x, Y(a, x), q]), r: (a, x0, x1, n) => L.r.push([x0, Y(a, x0), x1, Y(a, x1), n]), ra: (x0, y0, x1, y1, n, arc = 1.5) => L.r.push([x0, y0, x1, y1, n, arc]),
    c: (a, x, f = 1) => L.c.push([x, Y(a, x), f]), x: (x, a) => L.x.push([x, Y(a, x)]), f: (x, a) => { L.f = [x, Y(a, x)]; }, p: (k, x, a) => L.p.push([k, x, Y(a, x)]), j: (a, x) => L.j.push([x, Y(a, x)]),
    start: (a, x) => { L.start = [x, Y(a, x)]; }, goal: (a, x) => { L.goal = [x, Y(a, x)]; }, say: (x, y, k) => L.t.push([x, y, k]), chase: (q) => { L.chase = q; }, boss: (k, x0, x1, y) => { L.boss = { k, x0, x1, y }; },
  };
  fn(b, L); for (const k of Object.keys(L)) if (Array.isArray(L[k]) && !L[k].length) delete L[k]; return L;
}
