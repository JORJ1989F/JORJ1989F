// Heron Knights. Produced by Jack Orville Rose Jr.
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sgn = v => v < 0 ? -1 : 1;
export const ease = t => t * t * (3 - 2 * t), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), TAU = Math.PI * 2;
export function rng(seed) { let a = seed >>> 0 || 1; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.range = (a, b) => a + f() * (b - a); f.pick = l => l[f() * l.length | 0]; f.sign = () => f() < 0.5 ? -1 : 1; return f; }
export const mod = (x, W) => ((x % W) + W) % W;
export const wd = (a, b, W) => { let d = (a - b) % W; if (d > W / 2) d -= W; else if (d < -W / 2) d += W; return d; }; // signed shortest way round the ring, from b to a
