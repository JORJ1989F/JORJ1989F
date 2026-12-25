// Icebreaker Drift. Produced by Jack Orville Rose Jr.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrapA = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export class Rng {
  constructor(seed) { this.s = (seed >>> 0) || 1; }
  next() { let t = (this.s += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  range(a, b) { return a + (b - a) * this.next(); }
  int(a, b) { return Math.floor(this.range(a, b + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  sign() { return this.next() < 0.5 ? -1 : 1; }
  chance(p) { return this.next() < p; }
}
let uid = 0;
export class Pool {
  constructor(size, make) { this.items = Array.from({ length: size }, () => { const o = make(); o.dead = true; o.uid = 0; return o; }); this.n = 0; }
  spawn() { if (this.n >= this.items.length) return null; const o = this.items[this.n++]; o.dead = false; o.uid = ++uid; return o; }
  sweep() { for (let i = this.n - 1; i >= 0; i--) { const o = this.items[i]; if (o.dead) { this.n--; this.items[i] = this.items[this.n]; this.items[this.n] = o; } } }
  clear() { for (let i = 0; i < this.n; i++) this.items[i].dead = true; this.n = 0; }
}
export function deepMerge(a, b) {
  for (const k of Object.keys(b)) {
    if (k === '__proto__' || k === 'constructor') continue;
    if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') deepMerge(a[k], b[k]); else a[k] = b[k];
  }
  return a;
}
