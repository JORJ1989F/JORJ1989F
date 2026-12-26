// Small maths kit shared by the simulation and the renderer. No three.js in here, so tests can run it in Node.
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const dampAng = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export const hyp = Math.hypot;

export function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (a, b) => a + (b - a) * f();
  f.int = (a, b) => Math.floor(f.range(a, b + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  f.sign = () => f() < .5 ? -1 : 1;
  return f;
}

// Gradient noise with a fixed lattice hash; about -1..1
const hash2 = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };
const G = Array.from({ length: 16 }, (_, i) => [Math.cos(i / 16 * TAU), Math.sin(i / 16 * TAU)]);
export function noise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const g = (ix, iy, dx, dy) => { const q = G[hash2(ix, iy, s) & 15]; return q[0] * dx + q[1] * dy; };
  const a = g(xi, yi, xf, yf), b = g(xi + 1, yi, xf - 1, yf), c = g(xi, yi + 1, xf, yf - 1), d = g(xi + 1, yi + 1, xf - 1, yf - 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 1.5;
}
export function fbm(x, y, oct = 4, s = 0, gain = .5, lac = 2.03) {
  let a = 1, f = 1, t = 0, n = 0;
  for (let i = 0; i < oct; i++) { t += noise(x * f, y * f, s + i * 17) * a; n += a; a *= gain; f *= lac; }
  return t / n;
}
export function ridged(x, y, oct = 4, s = 0) {
  let a = 1, f = 1, t = 0, n = 0, p = 1;
  for (let i = 0; i < oct; i++) { let v = 1 - Math.abs(noise(x * f, y * f, s + i * 31)); v *= v; t += v * a * p; p = clamp(v * 1.6); n += a; a *= .5; f *= 2.07; }
  return t / n;
}
export function worley(x, y, s = 0) { // returns [F1, F2, cell id 0..1]
  const xi = Math.floor(x), yi = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const h = hash2(xi + i, yi + j, s), px = xi + i + (h & 1023) / 1023, py = yi + j + ((h >>> 10) & 1023) / 1023;
    const d = Math.hypot(px - x, py - y);
    if (d < a) { b = a; a = d; id = ((h >>> 20) & 1023) / 1023; } else if (d < b) b = d;
  }
  return [a, b, id];
}

export function segDist(px, pz, ax, az, bx, bz) { // distance and 0..1 position along a segment
  const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1e-6, t = clamp(((px - ax) * dx + (pz - az) * dz) / l);
  return [Math.hypot(px - ax - dx * t, pz - az - dz * t), t];
}
export function spline(pts, step = 2) { // Catmull-Rom through 2D points, resampled about every `step` metres
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const n = Math.max(2, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3)));
    }
  }
  out.push(pts[pts.length - 1].slice(0, 2));
  return out;
}
