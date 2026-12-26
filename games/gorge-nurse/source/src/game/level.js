// Gorge Nurse. Produced by Jack Orville Rose Jr
// Turns a level written as short steps into solids, vines, water and everything else the game needs.
import { T, LONG } from '../data/tuning.js';
export class Builder {
  constructor(def) {
    this.x = 0; this.y = 0; this.thick = def.thick || 0; this.L = { ...def, solids: [], movers: [], vines: [], zips: [], waters: [], flows: [], drafts: [], jets: [], thorns: [], rolls: [], foes: [], gold: [], bottles: [], checks: [], springs: [], cuts: [], hints: [], hearts: [], quest: null, route: [], bubbles: [], darks: [], decor: [], sweeps: [] }; this.last = null; this.L.route.push([0, 0]);
  }
  at() { this.L.route.push([this.x, this.y]); return this; }
  way(dx, y) { this.L.route.push([this.x + dx, y]); return this; } // tells the robot where the path bends
  // ground, moving the cursor along
  g(w, dy = 0, o = {}) { this.y += dy; const s = { k: 'ground', x0: this.x, x1: this.x + w, yl: this.y, yr: this.y, b: this.thick ? this.y - this.thick : -99, ...o }; this.L.solids.push(s); this.x += w; this.last = s; this.at(); return this; }
  G(w, y, o) { return this.g(w, y - this.y, o); }
  s(w, dh, o = {}) { const s = { k: 'ground', x0: this.x, x1: this.x + w, yl: this.y, yr: this.y + dh, b: this.thick ? Math.min(this.y, this.y + dh) - this.thick : -99, ...o }; this.L.solids.push(s); this.x += w; this.y += dh; this.last = s; this.at(); return this; }
  st(n, w, dh, o) { for (let i = 0; i < n; i++) this.g(w, dh, o); return this; }
  gap(w, dy = 0) { this.lastGap = [this.x, this.x + w, this.y]; this.x += w; this.y += dy; return this; }
  // a floating piece: planks, a branch or a slab. Its top is stood on, and it can be jumped through from below
  d(w, dy = 0, o = {}) { this.y += dy; const s = { k: 'deck', one: true, x0: this.x, x1: this.x + w, yl: this.y, yr: this.y, b: this.y - 0.3, ...o }; this.L.solids.push(s); this.x += w; this.last = s; this.at(); return this; }
  // a deck beside the path, the cursor stays
  D(dx, dy, w, o = {}) { const x = this.x + dx, y = this.y + dy, s = { k: 'deck', one: true, x0: x, x1: x + w, yl: y, yr: y, b: y - 0.3, ...o }; this.L.solids.push(s); this.side = s; return this; }
  // a block of rock or wood, solid all round. dy is its bottom
  R(dx, dy, w, h, o = {}) { const x = this.x + dx, y = this.y + dy; this.L.solids.push({ k: 'rock', x0: x, x1: x + w, yl: y + h, yr: y + h, b: y, ...o }); return this; }
  // vine: hangs so that its end is `low` above the cursor height
  v(dx, len = 6, o = {}) { const low = o.low ?? 1.5; this.L.vines.push({ x: this.x + dx, y: this.y + low + len, len, amp: 0, per: 3, ph: 0, ...o }); return this; }
  lad(dx, up = 0) { const top = this.y + up + 2.4, lo = this.L.tide.lo - 0.4; this.L.vines.push({ x: this.x + dx, y: top, len: top - lo, amp: 0, per: 3, ph: 0, stiff: true }); return this; } // a rope ladder down to the water
  vs(n, sp, len = 6, o = {}) { for (let i = 0; i < n; i++) this.v(sp * (i + 0.5), len, { ...o, ph: (o.ph || 0) + i * (o.dph ?? 0.5), low: (o.low ?? 1.5) + (o.rise || 0) * i }); this.gap(n * sp, (o.rise || 0) * (n - 1)); return this; }
  zip(w, dh, o = {}) { const y = this.y + (o.up ?? 2.6); this.L.zips.push({ x0: this.x + (o.dx ?? 0.4), y0: y, x1: this.x + w, y1: y + dh, ...o }); this.L.route.push([this.x + w, this.y + dh]); if (!o.stay) { this.x += w; this.y += dh; } return this; }
  mv(t, w, o = {}) { const y = this.y + (o.dy || 0), x = this.x + (o.dx || 0); const m = { t, one: true, x0: x, x1: x + w, yl: y, yr: y, b: y - 0.35, ox: x, oy: y, w, per: 4, ph: 0, ax: 0, ay: 0, st: 0, tm: 0, dx: 0, dy: 0, live: true, ...o }; m.dx = m.dy = 0; this.L.movers.push(m); this.last = m; return this; }
  lift(w, ax, ay, o = {}) { this.mv('lift', w, { ax, ay, ...o }); this.x += w; return this; }
  cr(n, w, gap, dy = 0) { for (let i = 0; i < n; i++) { this.y += i ? dy : 0; this.mv('crumb', w); this.x += w; this.at(); if (i < n - 1) this.x += gap; } return this; }
  log(w, o = {}) { this.mv('log', w, o); this.x += w; this.at(); return this; }
  raft(w, dist, v = 4, o = {}) { this.mv('raft', w, { dist, v, ...o }); this.x += dist + w; this.at(); return this; }
  // a deck held up by a rope: cut it and it falls into place
  drop(w, up, o = {}) { const y = this.y; this.mv('drop', w, { dy: up, ty: y, ...o }); const m = this.last; this.L.cuts.push({ k: 'rope', x: this.x + (o.rx ?? -1.1), y: y + 1.0, r: 0.8, m: this.L.movers.length - 1, done: false }); m.cut = this.L.cuts.length - 1; this.x += w; this.at(); return this; }
  curtain(dx, h = 3.2, o = {}) { this.L.cuts.push({ k: 'curtain', gate: o.gate, net: o.net, x: this.x + dx, y: this.y + (o.dy || 0), h, r: 0.6, hp: o.hp || 1, done: false }); return this; }
  bag(dx, dy, has = 'gold') { this.L.cuts.push({ k: 'bag', x: this.x + dx, y: this.y + dy, r: 0.55, has, done: false }); return this; }
  // water from here for w metres, top at an absolute height
  water(x0, w, top, bot = -30) { this.L.waters.push({ x0: this.x + x0, x1: this.x + x0 + w, top, bot }); return this; }
  flow(dx, dy, w, h, fx, fy = 0) { this.L.flows.push({ x0: this.x + dx, x1: this.x + dx + w, y0: this.y + dy, y1: this.y + dy + h, fx, fy }); return this; }
  air(dx, dy) { this.L.bubbles.push({ x: this.x + dx, y: this.y + dy }); return this; }
  draft(dx, w, h, o = {}) { this.L.drafts.push({ x0: this.x + dx, x1: this.x + dx + w, y0: this.y + (o.dy ?? -4), y1: this.y + h, v: o.v || T.draft, on: o.on || 0, off: o.off || 0, ph: o.ph || 0 }); return this; }
  jet(dx, h, o = {}) { this.L.jets.push({ x: this.x + dx, y: this.y + (o.dy || 0), h, dir: o.dir || 'up', on: o.on ?? 1.1, off: o.off ?? 1.5, ph: o.ph || 0, w: o.w || 0.55 }); return this; }
  thorn(dx, w, dy = 0, o = {}) { this.L.thorns.push({ x0: this.x + dx, x1: this.x + dx + w, y: this.y + dy, h: o.h || 0.7, up: o.up ?? true }); return this; }
  // stones that roll or bounce along the ground. They come from x+from and run left until x+to
  roll(from, to, o = {}) { this.L.rolls.push({ x0: this.x + from, x1: this.x + to, v: o.v || 6.5, r: o.r || 0.62, per: o.per || 3, ph: o.ph || 0, hop: o.hop || 0, lam: o.lam || 6, n: o.n || 1, gapN: o.gapN || 0.5 }); return this; }
  sweep(x0, x1, o = {}) { this.L.sweeps.push({ x0: this.x + x0, x1: this.x + x1, per: o.per || 7, len: o.len || 1.9, ph: o.ph || 0 }); return this; }
  f(t, dx, dy = 0, o = {}) { this.L.foes.push({ t, x: this.x + dx, y: this.y + dy, a: this.x + (o.a ?? dx - 2.5), b: this.x + (o.b ?? dx + 2.5), ...(o.o || {}) }); return this; }
  m(n, dx, dy = 1, o = {}) { const w = o.w ?? (n - 1) * 0.9; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0.5; this.L.gold.push({ x: this.x + dx + u * w, y: this.y + dy + (o.arc || 0) * 4 * u * (1 - u) + (o.dh || 0) * u }); } return this; }
  b(dx, dy) { this.L.bottles.push({ x: this.x + dx, y: this.y + dy }); return this; }
  heart(dx, dy = 1) { this.L.hearts.push({ x: this.x + dx, y: this.y + dy }); return this; }
  q(dx, dy, item) { this.L.quest = { x: this.x + dx, y: this.y + dy, item }; return this; }
  ck(dx = -1.5) { this.L.checks.push({ x: this.x + dx, y: this.y, sw: false }); return this; }
  cks(dx, y) { this.L.checks.push({ x: this.x + dx, y, sw: true }); return this; }
  spring(dx, o = {}) { this.L.springs.push({ x: this.x + dx, y: this.y + (o.dy || 0), v: o.v || T.spring }); return this; }
  hint(dx, id, w = 7) { this.L.hints.push({ x0: this.x + dx, x1: this.x + dx + w, id }); return this; }
  dark(w) { this.L.darks.push({ x0: this.x, x1: this.x + w }); return this; }
  chase(o) { this.L.chase = { dir: 'right', v: 6.2, lead: 13, ...o, from: this.x + (o.dx || 0) }; return this; }
  deco(k, dx, dy = 0, o = {}) { this.L.decor.push({ k, x: this.x + dx, y: this.y + dy, ...o }); return this; }
  // a longer piece written with its own ruler: x counts from where it starts, heights are absolute
  run(beds, fn) { const X = this.x, B = this, quiet = this.L.swim; for (const [w, y, o] of beds) { const r = this.L.route.length; if (typeof w === 'number') { if (y === null) this.gap(w); else if (Array.isArray(y)) { this.y = y[0]; this.s(w, y[1] - y[0], o); } else this.G(w, y, o); } if (fn && fn.length) this.L.route.length = r; } const ex = this.x, ey = this.y, at = (x, y, f) => { B.x = X + x; B.y = y; f(); B.x = ex; B.y = ey; };
    if (fn) { const c = { roof: (x, w, y0, y1, o) => at(x, 0, () => B.R(0, y0, w, y1 - y0, o)), deck: (x, w, y, o) => at(x, y, () => B.D(0, 0, w, o)), f: (t, x, y, o = {}) => at(x, y, () => B.f(t, 0, 0, o)), m: (n, x, y, o) => at(x, y, () => B.m(n, 0, 0, o)), b: (x, y) => at(x, y, () => B.b(0, 0)), heart: (x, y) => at(x, y, () => B.heart(0, 0)), air: (x, y) => at(x, y, () => B.air(0, 0)), flow: (x, y, w, h, fx, fy) => at(x, y, () => B.flow(0, 0, w, h, fx, fy)), way: (...p) => { for (const [x, y] of p) B.L.route.push([X + x, y]); }, mv: (t, x, y, w, o) => at(x, y, () => { const l = B.last; B.mv(t, w, o); if (t !== 'drop') B.last = l; }), cur: (x, y, h, o) => at(x, y, () => B.curtain(0, h, o)), bag: (x, y, k) => at(x, y, () => B.bag(0, 0, k)), ck: (x, y) => at(x, y, () => B.ck(0)), cks: (x, y) => B.cks(X + x - ex, y), thorn: (x, y, w, o) => at(x, y, () => B.thorn(0, w, 0, o)), v: (x, y, len, o) => at(x, y, () => B.v(0, len, o)), hint: (x, id, w) => at(x, 0, () => B.hint(0, id, w)), q: (x, y, it) => at(x, y, () => B.q(0, 0, it)), draft: (x, y0, y1, w, o) => at(x, y0, () => B.draft(0, w, y1 - y0, { dy: 0, ...o })), jet: (x, y, h, o) => at(x, y, () => B.jet(0, h, o)), roll: (a, b, o) => B.roll(X + a - ex, X + b - ex, o), sweep: (a, b, o) => B.sweep(X + a - ex, X + b - ex, o), spring: (x, y, o) => at(x, y, () => B.spring(0, o)), zip: (x, y, w, dh, o) => at(x, y, () => { const r = B.L.route.length; B.zip(w, dh, { up: 0, dx: 0, stay: true, ...o }); B.L.route.length = r; }), deco: (k, x, y, o) => at(x, y, () => B.deco(k, 0, 0, o)), dark: (x, w) => at(x, 0, () => B.dark(w)) }; fn(c); } return this; }
  goal(dx = -2) { this.L.goal = { x: this.x + dx, y: this.y }; return this; }
}
export function compile(def) {
  const B = new Builder(def); def.make(B); const L = B.L; delete L.make; if (L.place === 'river') for (const s of L.solids) if (s.k === 'rock' && s.b < 1 && s.yl > 1.5 && s.yl < 7) s.yl = s.yr = 9 + (s.x0 % 3); L.w = B.x; L.goal ||= { x: B.x - 2, y: B.y };
  L.spawn = { x: 1.6, y: L.solids[0] ? L.solids[0].yl : 0, ...(def.spawn || {}) }; let lo = 1e9, hi = -1e9; for (const s of [...L.solids, ...L.movers]) { lo = Math.min(lo, s.yl, s.yr); hi = Math.max(hi, s.yl, s.yr); } L.lo = lo; L.hi = hi; L.kill = def.kill ?? lo - 9;
  if (def.tide) { L.tide = { per: 14, hold: 0.28, ph: 0, ...def.tide }; L.waters.push({ x0: -40, x1: L.w + 40, top: L.tide.lo, bot: -40, tide: true }); }
  L.solids.push({ k: 'edge', x0: -3, x1: -0.6, yl: 60, yr: 60, b: -99 }, { k: 'edge', x0: L.w + 0.6, x1: L.w + 3, yl: 60, yr: 60, b: -99 });
  const N = Math.ceil((L.w + 6) / 8) + 1; L.bk = Array.from({ length: N }, () => []); for (const s of L.solids) for (let i = Math.max(0, Math.floor((s.x0 + 2) / 8)); i <= Math.min(N - 1, Math.floor((s.x1 + 4) / 8)); i++) L.bk[i].push(s);
  L.near = (x) => L.bk[Math.max(0, Math.min(N - 1, Math.floor((x + 3) / 8)))];
  L.top = (x, y = 99) => { let t = -99; for (const s of L.near(x)) if (s.k !== 'edge' && x >= s.x0 && x <= s.x1) { const q = s.yl + (s.yr - s.yl) * (x - s.x0) / (s.x1 - s.x0); if (q <= y + 0.01 && q > t) t = q; } return t; };
  for (const g of L.gold) for (const s of L.solids) if (s.k !== 'edge' && g.x > s.x0 - 0.2 && g.x < s.x1 + 0.2 && g.y < Math.max(s.yl, s.yr) + 0.75 && g.y > s.b - 0.6) g.y = Math.max(s.yl, s.yr) + 0.8;
  L.gold = L.gold.filter((g) => !L.solids.some((s) => !s.one && s.k !== 'edge' && g.x > s.x0 && g.x < s.x1 && g.y < Math.min(s.yl, s.yr) && g.y > s.b)); // nothing is left inside a wall
  // a mark on the ground where each bouncing stone lands
  for (const r of L.rolls) { r.sx = r.x0 > r.x1 ? -1 : 1; r.life = Math.abs(r.x0 - r.x1) / r.v; r.marks = []; if (r.hop) for (let d = 0; d < Math.abs(r.x0 - r.x1); d += r.lam) { const x = r.x0 + r.sx * d, y = L.top(x, rollY(L, x) + 0.1); if (y > -90) r.marks.push({ x, y }); } }
  L.route.push([L.goal.x, L.goal.y]); L.len = 0; L.cum = [0]; for (let i = 1; i < L.route.length; i++) { L.len += Math.hypot(L.route[i][0] - L.route[i - 1][0], (L.route[i][1] - L.route[i - 1][1])); L.cum.push(L.len); }
  L.time = def.time || Math.round(L.len / 2.6 + 25); return L;
}
const rollY = (L, x) => { let t = -99; for (const s of L.near(x)) if (s.k === 'ground' && x >= s.x0 && x <= s.x1) t = Math.max(t, s.yl + (s.yr - s.yl) * (x - s.x0) / (s.x1 - s.x0)); return t; };
export const groundAt = rollY;
export { LONG };
