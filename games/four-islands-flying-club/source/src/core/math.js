// Four Islands Flying Club. Produced by Jack Orville Rose Jr.
export const TAU = Math.PI * 2, D2R = Math.PI / 180, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrapA = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export class Rng { constructor(s) { this.s = (s >>> 0) || 1; } next() { let t = (this.s += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; } range(a, b) { return a + (b - a) * this.next(); } }
// vectors are plain [x,y,z] arrays; quaternions [x,y,z,w]
export const rot = (q, v, o = [0, 0, 0]) => { const [x, y, z, w] = q, [a, b, c] = v, ix = w * a + y * c - z * b, iy = w * b + z * a - x * c, iz = w * c + x * b - y * a, iw = -x * a - y * b - z * c; o[0] = ix * w - iw * x - iy * z + iz * y; o[1] = iy * w - iw * y - iz * x + ix * z; o[2] = iz * w - iw * z - ix * y + iy * x; return o; };
export const irot = (q, v, o) => rot([-q[0], -q[1], -q[2], q[3]], v, o);
export const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qnorm = q => { const l = Math.hypot(...q) || 1; return q.map(v => v / l); };
export const qaxis = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
export const qhead = (h, pitch = 0, bank = 0) => qmul(qmul(qaxis(0, 1, 0, -h), qaxis(1, 0, 0, pitch)), qaxis(0, 0, 1, -bank)); // heading 0 is north (-z), 90 degrees is east (+x)
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), dist2 = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
