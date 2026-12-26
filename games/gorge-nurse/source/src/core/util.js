// Gorge Nurse. Produced by Jack Orville Rose Jr
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sgn = (v) => v < 0 ? -1 : v > 0 ? 1 : 0;
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const toward = (v, t, d) => v < t ? Math.min(t, v + d) : Math.max(t, v - d);
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export { hash };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (hash(i, j) * (1 - f) + hash(i + 1, j) * f) * (1 - g) + (hash(i, j + 1) * (1 - f) + hash(i + 1, j + 1) * f) * g; };
export const fbm = (x, y) => vn(x, y) * 0.55 + vn(x * 2.1 + 7, y * 2.1) * 0.28 + vn(x * 4.3, y * 4.3 + 3) * 0.17;
// low, rise, high, fall: the shape of a tide. Returns 0 to 1
export function wave(t, per, hold = 0.3) { const p = ((t / per) % 1 + 1) % 1, r = 0.5 - hold; return p < hold ? 0 : p < 0.5 ? ss(0, 1, (p - hold) / r) : p < 0.5 + hold ? 1 : 1 - ss(0, 1, (p - 0.5 - hold) / r); }
