// Computer players. They see what you see, a little late, and each wants something different.
import { TUNE as T, LEVELS, CLANS, BALLS } from './data.js';
import { HALF, CORNERS, NOSES, rng, rimNearest, PERIM, DROPS } from './sim.js';
const { W, D } = T, { abs, min, max, cos, sin, atan2, hypot, sign, PI } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// Where will this ball meet my shield circle, or the rim if I am an ember? Straight paths and rim bounces only.
function foresee(s, b, k, tmax) {
  let x = b.x, y = b.y, vx = b.vx, vy = b.vy, t = b.air || 0; const v = s.vel(b), h = 1 / 50, R = T.shieldR + T.shieldT + b.r, m = BALLS[b.kind].m, e = s.ev; let first = true; if (b.hidden) return null;
  for (; t < tmax; t += h) {
    if (s.cur) { const w = e.current.wide ? 1 : max(0, 1 - abs(x) / 4.2); vy += s.cur.dir * e.current.force * w * m / v * h; } if (e.wind) vx += s.windV * e.wind.force * m / v * h; if (e.quake) { vx += s.quake.x * e.quake.force * m / v * h; vy += s.quake.y * e.quake.force * m / v * h; } const l = hypot(vx, vy); vx /= l; vy /= l;
    if (e.stump && hypot(x, y) < 5.2) { const a = e.stump.spin * h, c = cos(a), q = sin(a); [x, y] = [x * c - y * q, x * q + y * c]; [vx, vy] = [vx * c - vy * q, vx * q + vy * c]; }
    x += vx * v * h; y += vy * v * h; if (x < -W + b.r) { x = -W + b.r; vx = abs(vx); } if (x > W - b.r) { x = W - b.r; vx = -abs(vx); } if (y < -D + b.r) { y = -D + b.r; vy = abs(vy); } if (y > D - b.r) { y = D - b.r; vy = -abs(vy); }
    for (const [nx, ny, r] of NOSES) { const dx = x - nx, dy = y - ny, d = hypot(dx, dy); if (d < r + b.r) { const p = vx * dx / d + vy * dy / d; if (p < 0) { vx -= 2 * p * dx / d; vy -= 2 * p * dy / d; } } }
    for (const o of s.bodies) if (o.k !== 'log') { const dx = x - o.x, dy = y - o.y - o.vy * t, d = hypot(dx, dy); if (d < o.r + b.r) { const p = vx * dx / d + vy * dy / d; if (p < 0) { vx -= 2 * p * dx / d; vy -= 2 * p * dy / d; } } }
    const lx = (x - k.x) * k.sx, ly = (y - k.y) * k.sy, d = hypot(lx, ly); if (d <= R && (vx * k.sx * lx + vy * k.sy * ly) < 0) return { t, th: atan2(ly, lx), d }; if (first) first = false;
  } return null;
}
export class AI {
  constructor(sim, i, level, clan) { this.s = sim; this.k = sim.c[i]; this.L = LEVELS[level].ai; this.lv = level; this.style = CLANS[clan].style; this.r = rng((sim.r() * 1e9) | 0); this.seen = new Map(); this.aimT = 0; this.plan = null; this.err = 0; this.throwAt = 0; this.wander = 0; this.k.mode = 'abs'; this.k.kind = clan; }
  foes() { return this.s.c.filter(q => q.alive && this.s.foe(this.k.i, q.i)); }
  target() { // who do I want to hit?
    const f = this.foes(); if (!f.length) return null; const n = q => this.s.count(q), k = this.k; if (this.L.gang) { const h = f.filter(q => q.human); const lead = [...f].sort((a, b) => n(b) - n(a))[0]; if (h.length && this.r() < .45) return h[0]; if (this.r() < .4) return lead; }
    if (k.target >= 0 && this.s.c[k.target].alive && this.r() < (this.style === 'grudge' ? .95 : .55)) return this.s.c[k.target]; if (this.style === 'leader') return f.sort((a, b) => n(b) - n(a))[0]; if (this.style === 'power') return f.sort((a, b) => n(a) - n(b))[0]; return this.r.pick(f);
  }
  dirTo(th, q) { const p = this.s.pos(this.k, th); return atan2((q.hy - p[1]) * this.k.sy, (q.hx - p[0]) * this.k.sx); }
  think() {
    const s = this.s, k = this.k, L = this.L; k.press = false; if (!k.on || s.over) return; const cap = L.speed / T.shieldR / 120;
    if (!k.alive) { this.ember(); return; }
    // calls
    if (k.call >= 1 && this.r() < L.call * .012) { const kd = k.kind; if (kd === 1 ? s.count(k) < 11 : kd === 0 ? !!k.held || this.r() < .1 : s.balls.some(b => hypot(b.x - k.x, b.y - k.y) < 10)) k.useCall = true; }
    if (s.ev.things) { this.catcher(cap); return; }
    if (k.held) { this.hold(cap); return; }
    // pick the ball that will arrive first; notice each bounce a little late
    let best = null; for (const b of s.balls) { if (b.held >= 0 || b.hidden) continue; if (b.kind === 'wool' && this.lv > 0 && b.life > (this.lv > 1 ? .5 : 1.3)) continue; let q = this.seen.get(b.id); if (!q) this.seen.set(b.id, q = { seq: -1, at: 0, p: null, e: 0 }); if (q.seq !== b.seq) { q.seq = b.seq; q.at = s.t + L.react * (.75 + this.r() * .5); q.e = (this.r() + this.r() + this.r() - 1.5) / 1.5 * L.err * (1 + .35 * max(0, s.vel(b) / 14 - 1)); q.fresh = 0; } if (s.t >= q.at && (!q.fresh || s.t > q.next)) { q.p = foresee(s, b, k, 2.4); q.fresh = 1; q.next = s.t + .1; if (q.p) q.p.at = s.t + q.p.t; } const good = s.ev.solid ? 1 : 0; if (q.p && q.p.at > s.t - .05 && (!best || q.p.at < best.p.at)) best = { b, p: q.p, e: q.e }; if (good && !best && b.kind !== 'wool') best = null; }
    if (this.seen.size > 40) for (const id of this.seen.keys()) if (!s.balls.some(b => b.id === id)) this.seen.delete(id);
    let want = HALF / 2 + sin(s.t * .7 + k.i) * .12; if (best) {
      const eta = best.p.at - s.t; if (this.pb !== best.b.id + ':' + best.b.seq) { this.pb = best.b.id + ':' + best.b.seq; const q = this.target(); this.off = 0; if (q && this.r() < L.plan) { const d = clamp(this.dirTo(best.p.th, q), .05, HALF - .05) - best.p.th; this.off = clamp(-d / .82, -.72, .72) * -1; } this.doGrip = s.o.catch && best.b.kind !== 'crown' && best.b.kind !== 'acorn' && this.r() < L.grip * (this.style === 'power' ? 1.3 : this.style === 'quick' ? .55 : 1) && s.balls.length < 4; this.gripLead = .06 + this.r() * (.05 + .12 * (1 - L.plan)); }
      want = best.p.th - this.off * k.hw * (eta > .02 ? 1 : 0) + best.e / T.shieldR; if (this.doGrip && eta < this.gripLead && k.gripRest <= 0) k.press = true; else if (this.doGrip && k.grip > 0) k.press = true;
    }
    k.want = clamp(want, 0, HALF); this.cap(cap);
  }
  cap(c) { const k = this.k, d = k.want - k.th; if (abs(d) > c) k.want = k.th + sign(d) * c; }
  hold(cap) {
    const s = this.s, k = this.k, L = this.L; k.press = true; if (this.heldId !== k.held.id + ':' + k.held.seq) { this.heldId = k.held.id + ':' + k.held.seq; const q = this.boss() || this.target(); let th = HALF / 2; if (q) { let bd = 9; for (let i = 0; i < 24; i++) { const t = k.hw + i / 23 * (HALF - 2 * k.hw), a = this.dirTo(t, q); const e = abs(t - a) + abs(t - k.th) * .12; if (e < bd) { bd = e; th = t; } } if (L.bank && this.r() < .3) th = this.r() < .5 ? k.hw : HALF - k.hw; } this.aim = th + (this.r() - .5) * L.err * .1; this.flick = this.r() < L.fake ? (this.r() < .5 ? -1 : 1) : 0; const busy = s.balls.length > 1; this.at = (this.style === 'power' ? 1.08 : this.style === 'quick' ? .2 : .45) + this.r() * .35; if (busy) this.at *= .6; }
    const danger = s.balls.some(b => { if (b === k.held || b.held >= 0) return false; const p = this.seen.get(b.id)?.p; return hypot(b.x - k.x, b.y - k.y) < 9 && (b.vx * k.sx + b.vy * k.sy) < -.2; }); k.want = this.flick && k.holdT > this.at - .16 ? this.aim + this.flick * .5 : this.aim; this.cap(cap); if (k.holdT > .13 && ((k.holdT > this.at && abs(k.th - this.aim) < .3) || danger && k.holdT > .2 || k.holdT > 1.7)) k.press = false;
  }
  boss() { return this.s.boss ? { hx: 0, hy: 0 } : null; }
  catcher(cap) {
    const s = this.s, k = this.k, L = this.L; let best = null, dodge = null; for (const q of s.things) if (q.c === k.i) { let m = this.seen.get(q.id); if (!m) this.seen.set(q.id, m = { at: s.t + L.react * 1.6, e: (this.r() - .5) * 2 * (L.err * .16) * (this.r() < .3 ? 1.6 : .8) / 1 }); if (s.t < m.at) continue; if (q.kind === 'soot') { if (this.lv > 0 || q.t < .5) dodge = q; continue; } if (!best || q.t < best.q.t) best = { q, m }; }
    k.want = best ? best.q.th + best.m.e : k.th; if (dodge && dodge.t < .5 && abs(k.want - dodge.th) < k.hw + .12 && (!best || best.q.t > dodge.t)) k.want = dodge.th + (dodge.th > HALF / 2 ? -1 : 1) * (k.hw + .2); this.cap(cap * .95);
  }
  ember() { const s = this.s, k = this.k, E = k.ember; if (!E) return; if (s.t > (this.et || 0)) { this.et = s.t + .12 + this.L.react; let g = null; for (const b of s.balls) if (b.held < 0 && b.kind !== 'wool' && !b.hidden) { let x = b.x, y = b.y, t = 0; const v = s.vel(b); while (t < 1.5 && abs(x) < W - .8 && abs(y) < D - .8) { x += b.vx * v * .03; y += b.vy * v * .03; t += .03; } if (!g || t < g.t) g = { t, s: rimNearest(x, y) }; } this.es = g ? g.s + (this.r() - .5) * this.L.err * .9 : E.s; } const c = this.L.speed * .85 / 120; let d = ((this.es - E.s + PERIM / 2) % PERIM + PERIM) % PERIM - PERIM / 2; k.mode = 'abs'; k.wantS = E.s + clamp(d, -c, c); }
}
