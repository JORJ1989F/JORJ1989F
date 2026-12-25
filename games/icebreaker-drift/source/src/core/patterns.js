// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Wave patterns. Each one takes the sim and its settings from data/zones.js.
import { TAU, clamp } from './util.js';
const cnt = (s, n) => Math.max(1, Math.round(n * s.mod.count));
const kindOf = (s, o) => o.kind || s.baseKind();
// a point just outside what the player can see, in direction a from the player
export function edge(s, a, m = 3, side = 0) {
  const f = s.focus(), c = Math.cos(a), n = Math.sin(a), vw = s.viewW / 2 + m, vh = s.viewH / 2 + m;
  const k = Math.min(vw / Math.max(1e-3, Math.abs(c)), vh / Math.max(1e-3, Math.abs(n)));
  return { x: f.x + c * k - n * side, y: f.y + n * k + c * side };
}
const row = (s, a, n, gap, holes, o, spd, tilt = 0) => {
  // a row of rocks that sweeps across, with a safe hole
  const m = 4, b = edge(s, a, m), px = -Math.sin(a), py = Math.cos(a);
  const h0 = s.rng.int(2, Math.max(2, n - holes - 2)), g = s.addGroup(b.x, b.y, -Math.cos(a) * spd, -Math.sin(a) * spd);
  for (let i = 0; i < n; i++) {
    if (i >= h0 && i < h0 + holes) continue;
    const d = (i - (n - 1) / 2) * gap, back = Math.abs(d) * tilt;
    const r = s.addRock(b.x + px * d + Math.cos(a) * back, b.y + py * d + Math.sin(a) * back, 0, 0, o.size, kindOf(s, o));
    if (r) r.path = { k: 'rigid', g, dx: px * d + Math.cos(a) * back, dy: py * d + Math.sin(a) * back, life: 90 / spd };
  }
};
export const PATTERNS = {
  lone(s, o) {
    const n = cnt(s, o.n), a0 = s.rng.range(0, TAU);
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * TAU + s.rng.range(-0.4, 0.4), p = edge(s, a, 4), sp = (o.speed || 3) * s.spd * s.rng.range(0.8, 1.2), d = a + Math.PI + s.rng.range(-0.35, 0.35);
      s.addRock(p.x, p.y, Math.cos(d) * sp, Math.sin(d) * sp, o.size, kindOf(s, o));
    }
  },
  stream(s, o) {
    const n = cnt(s, o.n), a = (o.turn !== undefined ? o.turn : s.rng.pick([0, Math.PI])) + s.rng.range(-0.35, 0.35), sp = o.speed * s.spd, b = edge(s, a, 4, s.rng.range(-4, 4));
    const g = s.addGroup(b.x, b.y, -Math.cos(a) * sp, -Math.sin(a) * sp);
    for (let i = 0; i < n; i++) {
      const r = s.addRock(b.x + Math.cos(a) * i * 0.1, b.y + Math.sin(a) * i * 0.1, 0, 0, o.size, kindOf(s, o));
      if (r) r.path = { k: 'wave', g, back: i * o.gap, a, amp: 3.2, wave: 0.28, ph: 0, w: 0, life: (70 + i * o.gap) / sp };
    }
  },
  wall(s, o) {
    const a = (o.flip ? -1 : 1) * Math.PI / 2 * (s.rng.chance(0.3) ? 0 : 1) + (o.flip ? 0.001 : 0);
    row(s, a, o.n, 3.9, o.holes, o, o.speed * s.spd);
  },
  scissor(s, o) {
    const a = s.rng.chance(0.5) ? 0 : Math.PI / 2;
    row(s, a, o.n, 3.8, 3, o, o.speed * s.spd, 0.35); row(s, a + Math.PI, o.n, 3.8, 3, o, o.speed * s.spd, 0.35);
  },
  corridor(s, o) {
    const a = s.rng.pick([0, Math.PI]), sp = o.speed * s.spd, b = edge(s, a, 5), g = s.addGroup(b.x, b.y, -Math.cos(a) * sp, 0), dir = Math.cos(a);
    for (let i = 0; i < o.n; i++) for (const side of [-1, 1]) {
      const mid = Math.sin(i * 0.55) * 4.5, dy = mid + side * o.width / 2, dx = dir * i * 3.6;
      const r = s.addRock(b.x + dx, b.y + dy, 0, 0, o.size, kindOf(s, o));
      if (r) r.path = { k: 'rigid', g, dx, dy, life: (75 + i * 3.6) / sp };
    }
  },
  helix(s, o) {
    const n = cnt(s, o.n), a = s.rng.range(0, TAU), sp = o.speed * s.spd, b = edge(s, a, 4), g = s.addGroup(b.x, b.y, -Math.cos(a) * sp, -Math.sin(a) * sp);
    for (let i = 0; i < n; i++) {
      const j = i >> 1, r = s.addRock(b.x, b.y, 0, 0, o.size, kindOf(s, o));
      if (r) r.path = { k: 'wave', g, back: j * 3.2, a, amp: o.amp, wave: 0.42, ph: (i & 1) * Math.PI, w: 1.4, life: (72 + j * 3.2) / sp };
    }
  },
  shoal(s, o) {
    const n = cnt(s, o.n), a = s.rng.range(0, TAU), sp = 7.5 * s.spd, b = edge(s, a, 6), g = s.addGroup(b.x, b.y, -Math.cos(a) * sp, -Math.sin(a) * sp);
    for (let i = 0; i < n; i++) {
      const r = s.addRock(b.x, b.y, 0, 0, o.size, kindOf(s, o));
      if (r) r.path = { k: 'wave', g, back: s.rng.range(0, 14), a, side: s.rng.range(-5, 5), amp: s.rng.range(2, 5), wave: 0.2, ph: s.rng.range(-0.4, 0.4), w: 1.9, life: 11 };
    }
  },
  pair(s, o) {
    const n = cnt(s, o.n), a0 = s.rng.range(0, TAU);
    for (let i = 0; i < n; i++) {
      const a = a0 + i / n * TAU, p = edge(s, a, 6), sp = o.speed * s.spd, d = a + Math.PI + s.rng.range(-0.3, 0.3), g = s.addGroup(p.x, p.y, Math.cos(d) * sp, Math.sin(d) * sp);
      const R = o.size === 3 ? 4.4 : 3, w = o.spin * s.rng.sign(); let q = null;
      for (let j = 0; j < 2; j++) { const r = s.addRock(p.x, p.y, 0, 0, o.size, kindOf(s, o)); if (r) { r.path = { k: 'spin', g, R, dR: 0, minR: 0, th: j * Math.PI, w, life: 40 }; r.link = q; if (q) q.link = r; q = r; } }
    }
  },
  ring(s, o) {
    const f = s.focus(), g = s.addGroup(f.x, f.y, 0, 0), h = s.rng.int(0, o.n - 1), R = 28;
    for (let i = 0; i < o.n; i++) {
      if ((i - h + o.n) % o.n < o.holes) continue;
      const th = i / o.n * TAU, r = s.addRock(f.x + Math.cos(th) * R, f.y + Math.sin(th) * R, 0, 0, o.size, kindOf(s, o));
      if (r) r.path = { k: 'spin', g, R, dR: -o.close * 1.15 * s.spd, minR: 4.5, th, w: o.spin, life: 22 / (o.close * s.spd) };
    }
    s.emit('enter', f.x, f.y, 0, 'ring');
  },
  spiral(s, o) {
    const f = s.focus(), g = s.addGroup(f.x, f.y, 0, 0), a0 = s.rng.range(0, TAU), w = o.spin * s.rng.sign();
    for (let i = 0; i < o.n; i++) s.later(i * 1.15, () => {
      for (let k = 0; k < o.arms; k++) {
        const th = a0 + k / o.arms * TAU + w * i * 1.15 * 0.5, r = s.addRock(g.x + Math.cos(th) * 28, g.y + Math.sin(th) * 28, 0, 0, o.size, kindOf(s, o));
        if (r) r.path = { k: 'spin', g, R: 28, dR: -o.close * 1.9 * s.spd, minR: 2.5, th, w: w * 0.5, life: 9 / s.spd };
      }
    });
  },
  cluster(s, o) {
    const a = s.rng.range(0, TAU), p = edge(s, a, 9), sp = o.speed * s.spd, g = s.addGroup(p.x, p.y, 0, 0, sp), core = s.addRock(p.x, p.y, 0, 0, 3, o.core);
    if (core) core.path = { k: 'rigid', g, dx: 0, dy: 0, life: 30 };
    for (let i = 0; i < o.n; i++) {
      const th = i / o.n * TAU, r = s.addRock(p.x, p.y, 0, 0, i % 2 ? 1 : o.size, kindOf(s, o));
      if (r) r.path = { k: 'spin', g, R: 5.2, dR: 0, minR: 0, th, w: 0.35, life: 30, host: core };
    }
  },
  orbit(s, o) {
    const a = s.rng.range(0, TAU), p = edge(s, a, o.R + 3), g = s.addGroup(p.x, p.y, 0, 0, 2.6 * s.spd), hub = s.addRock(p.x, p.y, 0, 0, o.hub, o.kind || s.baseKind());
    if (hub) hub.path = { k: 'rigid', g, dx: 0, dy: 0, life: 40 };
    for (let i = 0; i < o.n; i++) { const r = s.addRock(p.x, p.y, 0, 0, o.size, kindOf(s, o)); if (r) r.path = { k: 'spin', g, R: o.R + (i % 2) * 1.6, dR: 0, minR: 0, th: i / o.n * TAU, w: o.spin, life: 40, host: hub }; }
  },
  nest(s, o) {
    const a = s.rng.range(0, TAU), p = edge(s, a, 5 + o.shells * 3.4), g = s.addGroup(p.x, p.y, 0, 0, 3 * s.spd);
    for (let k = 0; k < o.shells; k++) {
      const n = o.n + k * 4, R = 4 + k * 3.6, h = s.rng.int(0, n - 1), miss = 2 + k;
      for (let i = 0; i < n; i++) { if ((i - h + n) % n < miss) continue; const r = s.addRock(p.x, p.y, 0, 0, o.size, kindOf(s, o)); if (r) r.path = { k: 'spin', g, R, dR: 0, minR: 0, th: i / n * TAU, w: (k % 2 ? -1 : 1) * (0.9 - k * 0.2), life: 26 }; }
    }
    s.addPickup(p.x, p.y, s.nextDrop(), g);
  },
  clock(s, o) {
    const a = s.rng.pick([0, Math.PI]), p = edge(s, a, o.n * 3.4 + 4), g = s.addGroup(p.x, p.y, 0, 0, 5 * s.spd), hub = s.addRock(p.x, p.y, 0, 0, 3, 'iron');
    if (hub) hub.path = { k: 'rigid', g, dx: 0, dy: 0, life: o.time + 6 };
    for (let h = 0; h < o.hands; h++) for (let i = 0; i < o.n; i++) { const r = s.addRock(p.x, p.y, 0, 0, o.size, kindOf(s, o)); if (r) r.path = { k: 'spin', g, R: 5.2 + i * 3.5, dR: 0, minR: 0, th: h / o.hands * TAU, w: o.spin * s.spd, life: o.time + 4 }; }
  },
  pendulum(s, o) {
    for (let i = 0; i < o.n; i++) {
      const a = (i % 2 ? 0 : Math.PI) + s.rng.range(-0.5, 0.5), p = edge(s, a, 7), g = s.addGroup(p.x, p.y, -Math.cos(a) * 3.4 * s.spd, s.rng.range(-0.6, 0.6)), hub = s.addRock(p.x, p.y, 0, 0, 2, 'iron');
      if (!hub) return; hub.path = { k: 'rigid', g, dx: 0, dy: 0, life: 26 };
      const bob = s.addRock(p.x, p.y, 0, 0, 3, kindOf(s, o)); if (bob) { bob.path = { k: 'swing', g, R: o.len * 1.7, base: s.rng.range(0, TAU), amp: 2.1, w: 1.5 * s.spd, life: 26, host: hub }; bob.link = hub; }
    }
  },
  rain(s, o) {
    const n = cnt(s, o.n), a = s.rng.range(0, TAU);
    for (let i = 0; i < n; i++) s.later(i / n * o.time, () => {
      const p = edge(s, a, 3, s.rng.range(-26, 26)), sp = o.speed * s.spd * s.rng.range(0.75, 1.2), d = a + Math.PI + s.rng.range(-0.12, 0.12);
      s.addRock(p.x, p.y, Math.cos(d) * sp, Math.sin(d) * sp, s.rng.chance(0.2) ? Math.min(3, o.size + 1) : o.size, kindOf(s, o));
    });
  },
  comets(s, o) {
    for (let i = 0; i < cnt(s, o.n); i++) s.later(i * o.every, () => s.comet());
  },
  curtain(s, o) {
    const a = s.rng.pick([Math.PI / 2, -Math.PI / 2, 0, Math.PI]);
    for (let k = 0; k < o.rows; k++) s.later(k * o.every, () => {
      const span = 62, gap = 2.5, n = Math.floor(span / gap), h = s.rng.int(4, n - 9), b = edge(s, a, 2);
      for (let i = 0; i < n; i++) { if (i >= h && i < h + 4) continue; const d = (i - n / 2) * gap; s.shoot('bead', b.x - Math.sin(a) * d, b.y + Math.cos(a) * d, a + Math.PI, 5.6 * s.spd, 12); }
      s.emit('enter', b.x, b.y, 0, 'curtain');
    });
  },
  foes(s, o) {
    const n = cnt(s, o.n), a = s.rng.range(0, TAU);
    for (let i = 0; i < n; i++) s.later(i * (o.type === 'gnat' ? 0.28 : 0.7), () => {
      const spread = o.type === 'gnat' ? 0.18 : TAU / n, p = edge(s, a + i * spread, 3); s.addFoe(o.type, p.x, p.y);
    });
  },
  guard(s, o) {
    for (let i = 0; i < o.n; i++) {
      const p = edge(s, s.rng.range(0, TAU), 3), w = s.addFoe('warden', p.x, p.y), t = s.addFoe('sting', p.x + 2, p.y + 1);
      if (w && t) { w.mate = t; t.mate = w; w.mateId = t.uid; t.mateId = w.uid; }
    }
  },
  prisms(s, o) { for (let i = 0; i < o.n; i++) { const p = edge(s, s.rng.range(0, TAU), 3); s.addField('prism', p.x, p.y, 1.5, 24); } },
  gas(s, o) { for (let i = 0; i < o.n; i++) { const a = s.rng.range(0, TAU), f = s.focus(), d = s.rng.range(9, 19); s.addField('gas', f.x + Math.cos(a) * d, f.y + Math.sin(a) * d * 0.7, 3.4, 26); } },
  cables(s, o) {
    for (let i = 0; i < o.n; i++) {
      const p = edge(s, s.rng.range(0, TAU), 7), f = s.addField('cable', p.x, p.y, 7, o.time); if (!f) continue;
      const q = s.focus(), d = Math.atan2(q.y - p.y, q.x - p.x) + s.rng.range(-0.3, 0.3); f.vx = Math.cos(d) * 3; f.vy = Math.sin(d) * 3; f.a = s.rng.range(0, TAU); f.w = s.rng.sign() * 0.35; f.ph = i * 1.1;
    }
  }
};
export function stepPath(s, r, dt) {
  const p = r.path, g = p.g; p.life -= dt; let x, y;
  if (p.host) { if (p.hostId === undefined) p.hostId = p.host.uid; if (p.host.dead || p.host.uid !== p.hostId) return false; }
  if (p.k === 'rigid') { x = g.x + p.dx; y = g.y + p.dy; }
  else if (p.k === 'spin') { if (p.R > p.minR) p.R += p.dR * dt; p.th += p.w * dt; x = g.x + Math.cos(p.th) * p.R; y = g.y + Math.sin(p.th) * p.R; }
  else if (p.k === 'swing') { p.t = (p.t || 0) + dt; const th = p.base + Math.sin(p.t * p.w) * p.amp; x = g.x + Math.cos(th) * p.R; y = g.y + Math.sin(th) * p.R; }
  else { // wave: follow the group's line, delayed by how far back it sits
    const c = Math.cos(p.a), n = Math.sin(p.a), d = g.t * g.sp - p.back, o = (p.side || 0) + p.amp * Math.sin(d * p.wave + p.ph + g.t * p.w) * clamp((d + 4) / 10, 0, 1);
    x = g.x0 - c * d - n * o; y = g.y0 - n * d + c * o;
  }
  const dx = s.dx(x - r.x), dy = s.dy(y - r.y); r.vx = dx / dt; r.vy = dy / dt;
  const sp = Math.hypot(r.vx, r.vy); if (sp > 60) { r.vx = r.vy = 0; }
  r.x = s.wx(x); r.y = s.wy(y);
  return p.life > 0 && !(p.k === 'spin' && p.dR < 0 && p.R <= p.minR);
}
