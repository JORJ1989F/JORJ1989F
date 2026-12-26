// Volcano Resort. Produced by Jack Orville Rose Jr
// The solid world: turned boxes and round discs, each with a flat or sloping top. Moving ones work out their place from the clock alone.
const { sin, cos, abs, min, max, floor, hypot, PI } = Math, TAU = PI * 2; const ss = (t) => (t = min(1, max(0, t)), t * t * (3 - 2 * t));
export const wave = (t, per, ph = 0, hold = 0.14) => { let u = (((t / per + ph) % 1) + 1) % 1; const a = 0.5 - hold; return u < hold ? 0 : u < 0.5 ? ss((u - hold) / a) : u < 0.5 + hold ? 1 : 1 - ss((u - 0.5 - hold) / a); }; // there, wait, back, wait
export function placeAt(s, t, o = {}) { // where a mover is at any moment; the robot player reads the future with it
  const m = s.m; o.x = s.bx; o.y = s.by; o.z = s.bz; o.h = s.bh; o.on = true; if (!m) return o;
  if (m.type === 'lin') { const u = wave(t, m.per, m.ph, m.hold); o.x += m.dx * u; o.y += m.dy * u; o.z += m.dz * u; }
  else if (m.type === 'orbit') { const a = (t / m.per + m.ph) * TAU; if (m.flat) { o.x = m.cx + cos(a) * m.r; o.z = m.cz + sin(a) * m.r; } else { o.x = m.cx + cos(a) * m.r * m.ux; o.z = m.cz + cos(a) * m.r * m.uz; o.y = m.cy + sin(a) * m.r; } }
  else if (m.type === 'spin') o.h += (t / m.per + m.ph) * TAU;
  else if (m.type === 'pend') { const a = sin((t / m.per + m.ph) * TAU) * m.amp; o.x += m.ux * sin(a) * m.L; o.z += m.uz * sin(a) * m.L; o.y += (1 - cos(a)) * m.L; }
  else if (m.type === 'path') { const n = m.pts.length, u = ((((t / m.per + m.ph) % 1) + 1) % 1) * n, i = floor(u) % n, f = u - floor(u), P = (k) => m.pts[(i + k + n) % n], a = P(-1), b = P(0), c = P(1), d = P(2), q = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f); o.x = q(0); o.y = q(1); o.z = q(2); const g = (k) => 0.5 * ((c[k] - a[k]) + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f); if (m.face) o.h = Math.atan2(g(2), g(0)); }
  else if (m.type === 'beat') { const u = (((t / m.per + m.ph) % 1) + 1) % 1; o.on = u < m.duty; o.soon = u > m.duty - 0.14 && u < m.duty; }
  else if (m.type === 'geyser') { const u = (((t / m.per + m.ph) % 1) + 1) % 1; o.y += m.up * (u < 0.3 ? 0 : u < 0.45 ? ss((u - 0.3) / 0.15) : u < 0.85 ? 1 : 1 - ss((u - 0.85) / 0.15)); }
  return o;
}
const PURE = new Set(['lin', 'orbit', 'spin', 'pend', 'path', 'beat', 'geyser']);
export class Solids {
  constructor(list) { this.all = list; this.grid = new Map(); this.dyn = []; this.t = 0; list.forEach((s, i) => { s.id = i; s.on = true; s.x = s.bx; s.y = s.by; s.z = s.bz; s.h = s.bh; s.c = cos(s.h); s.s = sin(s.h); s.px = s.x; s.py = s.y; s.pz = s.z; s.ph = s.h; s.vy = 0; if (s.m) this.dyn.push(s); else this.add(s); }); this.seen = 0; }
  add(s) { const r = s.r || hypot(s.hx, s.hz); for (let i = floor((s.x - r) / 8); i <= floor((s.x + r) / 8); i++) for (let j = floor((s.z - r) / 8); j <= floor((s.z + r) / 8); j++) { const k = i * 4096 + j; let a = this.grid.get(k); if (!a) this.grid.set(k, a = []); a.push(s); } }
  near(x, z, y, f) { const a = this.grid.get(floor(x / 8) * 4096 + floor(z / 8)); if (a) for (const s of a) if (s.on) f(s); for (const s of this.dyn) if (s.on && abs(s.x - x) < s.R + 1.5 && abs(s.z - z) < s.R + 1.5) f(s); }
  step(dt, W) { this.t += dt; const o = this.o ||= {}; for (const s of this.dyn) { s.px = s.x; s.py = s.y; s.pz = s.z; s.ph = s.h; const m = s.m;
      if (PURE.has(m.type)) { placeAt(s, this.t, o); s.x = o.x; s.y = o.y; s.z = o.z; s.h = o.h; s.on = o.on; s.soon = o.soon; }
      else if (m.type === 'crumble') { const rides = s === W.p.g; if (s.st === undefined) { s.st = 0; s.tm = 0; } if (s.st === 0 && rides) { s.st = 1; s.tm = 0; W.ev('crack', s); } if (s.st) s.tm += dt; if (s.st === 1) { s.y = s.by + sin(s.tm * 60) * 0.02; if (s.tm > m.wait) { s.st = 2; s.vy = 0; W.ev('fall', s); } } if (s.st === 2) { s.vy -= 20 * dt; s.y += s.vy * dt; if (s.tm > m.wait + 1.2) s.on = false; if (s.tm > m.wait + m.back) { s.st = 0; s.on = true; s.y = s.by; W.ev('back', s); } } }
      else if (m.type === 'sink') { const rides = s === W.p.g; s.y = max(s.by - m.down, min(s.by, s.y + (rides ? -m.v : m.v * 0.8) * dt)); }
      else if (m.type === 'pair') { const o2 = this.all[s.pair]; const a = s === W.p.g, b = o2 === W.p.g; s.off ??= 0; const want = a ? -m.d : b ? m.d : 0; s.off += max(-m.v * dt, min(m.v * dt, want - s.off)); s.y = s.by + s.off; }
      else if (m.type === 'drop') { if (s.st === 1) { s.tm += dt; if (s.tm > 0) { s.vy -= 22 * dt; s.y += s.vy * dt; s.h += dt * m.tw; if (s.y < s.by - 40) { s.on = false; s.st = 3; } } else s.y = s.by + sin(s.tm * 70) * 0.025; } }
      else if (m.type === 'gate') { const w = s.open ? m.up : 0; s.y += max(-6 * dt, min(6 * dt, s.by + w - s.y)); }
      s.c = cos(s.h); s.s = sin(s.h); } }
  reset() { for (const s of this.dyn) { s.st = undefined; s.tm = 0; s.vy = 0; s.off = 0; if (s.m.type === 'crumble' || s.m.type === 'drop') { s.on = true; s.x = s.bx; s.y = s.by; s.z = s.bz; s.h = s.bh; } } }
}
export const local = (s, x, z) => { const dx = x - s.x, dz = z - s.z; return [dx * s.c + dz * s.s, -dx * s.s + dz * s.c]; };
export const topAt = (s, x, z) => { if (!s.sl) return s.y; const l = (x - s.x) * s.c + (z - s.z) * s.s; return s.y + s.sl * max(-s.hx, min(s.hx, l)); };
export function inside(s, x, z, pad = 0) { const dx = x - s.x, dz = z - s.z; if (s.r) return dx * dx + dz * dz < (s.r + pad) ** 2; return abs(dx * s.c + dz * s.s) < s.hx + pad && abs(-dx * s.s + dz * s.c) < s.hz + pad; }
// pushes a round body out of a solid's side; returns the wall's outward direction
export function pushOut(s, p, r) { if (s.r) { const dx = p.x - s.x, dz = p.z - s.z, d = hypot(dx, dz) || 1e-4; if (d >= s.r + r) return null; const n = [dx / d, dz / d]; p.x = s.x + n[0] * (s.r + r); p.z = s.z + n[1] * (s.r + r); return n; }
  const [lx, lz] = local(s, p.x, p.z), cx = max(-s.hx, min(s.hx, lx)), cz = max(-s.hz, min(s.hz, lz)); let nx = lx - cx, nz = lz - cz, d = hypot(nx, nz); if (d >= r) return null; let ox, oz; if (d > 1e-5) { nx /= d; nz /= d; ox = cx + nx * r; oz = cz + nz * r; } else { const ex = s.hx - abs(lx), ez = s.hz - abs(lz); if (ex < ez) { nx = lx < 0 ? -1 : 1; nz = 0; ox = nx * (s.hx + r); oz = lz; } else { nx = 0; nz = lz < 0 ? -1 : 1; ox = lx; oz = nz * (s.hz + r); } }
  p.x = s.x + ox * s.c - oz * s.s; p.z = s.z + ox * s.s + oz * s.c; return [nx * s.c - nz * s.s, nx * s.s + nz * s.c]; }
