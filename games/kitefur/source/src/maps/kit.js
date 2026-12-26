// Helpers that the nine maps are written with
import { noise, fbm, ridged, worley, smooth, lerp, clamp, TAU } from '../core/util.js';
export { noise, fbm, ridged, worley, smooth, lerp, clamp, TAU };
export const N = Math.PI, E = Math.PI / 2, W = -Math.PI / 2; // compass turns: 0 faces south (+z)
export const rise = (x, z, cx, cz, r, soft, h) => h * (1 - smooth(r, r + soft, Math.hypot(x - cx, z - cz)));
export const wob = (x, z, a, f, s) => fbm(x * f, z * f, 3, s) * a;
export const terr = (h, step, sharp = .78) => { const q = h / step, f = Math.floor(q), t = q - f; return (f + smooth(sharp, 1, t)) * step + t * step * .06; }; // cut a slope into steps

export function village(b, cx, cz, n, r, o = {}) { // houses facing a square, leaving the lanes open
  for (let i = 0; i < n; i++) {
    const a = (o.a ?? 0) + i / n * TAU, rr = r + b.R.range(-1, 2), x = cx + Math.sin(a) * rr, z = cz + Math.cos(a) * rr;
    if ((o.skip || []).includes(i) || b.f.sample(b.f.path, x, z) > .35 && !o.force) continue;
    const k = b.R.range(.88, 1.15);
    b.prop('house', x, z, { yaw: a + N + b.R.range(-.12, .12), w: (o.w || 6.4) * k, d: (o.d || 5.4) * k, h: (o.h || 3.7) * b.R.range(.9, 1.25), roof: (o.roof || 3) * k, style: o.style || 'cottage', clear: 5 });
  }
}
export function lampRow(b, r, n, side = 3, o = {}) { // lamps along a path, swapping sides
  const q = b.f.routes[r];
  for (let i = 0; i < n; i++) { const k = clamp(Math.round((i + .5) / n * (q.length - 1)), 1, q.length - 1), u = q[k], v = q[k - 1], l = Math.hypot(u[0] - v[0], u[2] - v[2]) || 1, s = side * (i % 2 ? 1 : -1); b.prop('lamp', u[0] + (u[2] - v[2]) / l * s, u[2] - (u[0] - v[0]) / l * s, { style: o.style, yaw: Math.atan2(u[0] - v[0], u[2] - v[2]), clear: 1 }); }
}
export function fenceRow(b, x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 4)), a = Math.atan2(-(z1 - z0), x1 - x0); for (let i = 0; i < n; i++) { const t = (i + .5) / n; b.prop('fence', lerp(x0, x1, t), lerp(z0, z1, t), { yaw: a, len: L / n, clear: 1 }); } }
export function crates(b, list, n = 3) { for (const [x, z, y] of list) b.prop('crate', x, z, { y, n, yaw: b.R() * TAU, clear: 1 }); }
export function hopsUp(b, pts, o = {}) { // stepping blocks, each with a seed on top
  pts.forEach(([x, z, y, hx = 1.5, hz = 1.5], i) => { b.prop('block', x, z, { y, hx, hz, hy: o.hy || .35, style: o.style || 'stone', yaw: o.yaw || 0, move: o.move?.[i], clear: 1 }); if (o.seeds !== false && !o.move?.[i]) b.seed(x, z, y + .8); });
}
