// Aurora Hauler. Produced by Jack Orville Rose Jr.
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export class Rng { constructor(s = 1) { this.s = (s >>> 0) || 1; } f() { let t = (this.s += 0x6d2b79f5) | 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; } r(a, b) { return a + (b - a) * this.f(); } i(a, b) { return Math.floor(this.r(a, b + 1)); } pick(a) { return a[Math.floor(this.f() * a.length)]; } mix(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } }
// distance from a point to a segment
export const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1e-9), 0, 1); return Math.hypot(px - ax - dx * t, py - ay - dy * t); };
// circle against box
export const boxHit = (cx, cy, r, x0, y0, x1, y1) => { const dx = cx - clamp(cx, x0, x1), dy = cy - clamp(cy, y0, y1); return dx * dx + dy * dy < r * r; };
