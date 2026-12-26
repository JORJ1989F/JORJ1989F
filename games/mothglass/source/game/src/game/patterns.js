// Flight patterns. Each returns a spot: x -1..1 across the field, y 0..1 from the rail to the top.
// Produced by Jack Orville Rose Jr
const { sin, cos, PI, abs, floor } = Math; const TAU = PI * 2;
export const PATTERN = {
  drift: (i, n, b) => { const r = i % 2, k = (i + .5) / n * 2 - 1; return [k * .78 + sin(b * TAU / 16 + r * PI) * .20, .80 - r * .13 + sin(b * TAU / 8 + i) * .03]; },
  wheel: (i, n, b) => { const a = i / n * TAU + b * TAU / 24, c = sin(b * TAU / 32) * .34; return [c + cos(a) * .46, .71 + sin(a) * .19]; },
  comb: (i, n, b) => { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0; return [k * .84 + (floor(b / 2) % 2 ? .06 : -.06), .90 - (((i + floor(b / 2)) % 2) ? .055 : 0)]; },
  eight: (i, n, b) => { const a = i / n * TAU + b * TAU / 20; return [sin(a) * .80, .72 + sin(a * 2) * .16]; },
  comet: (i, n, b) => { const a = b * TAU / 22 - i * .27; return [sin(a) * .84, .74 + sin(a * 3 + .6) * .15]; },
  cross: (i, n, b) => { const s = i % 2 ? 1 : -1, k = floor(i / 2) / Math.max(1, (n / 2)); const a = b * TAU / 18 + k * 1.9; return [s * cos(a) * .82, .60 + k * .30 + s * sin(a) * .06]; },
  pendulum: (i, n, b) => { const c = ((i + .5) / n * 2 - 1) * .66, a = sin(b * TAU / 8 + (i % 2) * PI) * .75; return [c + sin(a) * .24, .96 - cos(a) * .27 - (i % 2) * .05]; },
  helix: (i, n, b) => { const s = i % 2 ? 1 : -1, k = floor(i / 2) / Math.max(1, n / 2 - .5) * 2 - 1; const a = b * TAU / 14 + k * 2.4; return [k * .82, .72 + s * sin(a) * .16]; },
  spiral: (i, n, b) => { const a = i / n * TAU + b * TAU / 18, r = .30 + .22 * sin(b * TAU / 24 + i * .2); return [cos(a) * r * 1.6, .72 + sin(a) * r * .55]; },
  accordion: (i, n, b) => { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, w = .46 + .38 * sin(b * TAU / 16); return [k * w, .78 + (i % 2 ? .07 : -.05) * cos(b * TAU / 16)]; },
  cover: (i, n, b) => { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0; return [k * .72 + sin(b * TAU / 12) * .16, .60 + sin(b * TAU / 24 + i) * .03]; },
  waterfall: (i, n, b) => { const t = ((b / 14 + i / n) % 1), c = ((i % 4) - 1.5) / 1.5; return [c * .74 + sin(t * TAU + i) * .10, 1.06 - t * .56 + (t > .86 ? (t - .86) * 4 : 0)]; },
  bloom: (i, n, b) => { const a = i / n * TAU + b * TAU / 48, q = (b / 8) % 1, r = .16 + .40 * sin(q * PI) ** .7; return [cos(a) * r * 1.35, .73 + sin(a) * r * .48]; },
  pairs: (i, n, b) => { const p = floor(i / 2), s = i % 2 ? 1 : -1, m = Math.max(1, n / 2), c = m > 1 ? (p / (m - 1) * 2 - 1) * .58 : 0; const a = b * TAU / 16 + p * 1.3; return [c + s * (.13 + .05 * sin(a)) + sin(b * TAU / 20) * .12, .76 + (p % 2) * .10 + s * cos(a) * .05]; },
  roam: (i, n, b) => [sin(b * TAU / 19 + i * 2.4) * .82, .84 + sin(b * TAU / 11 + i) * .09],
};
// entry curves: start and two pull points, in the same units
export const ENTRY = {
  top: (i, n, r) => { const x = (r() * 2 - 1) * .8; return [[x, 1.22], [x * -.6, .95], [x * .4, .50]]; },
  left: (i) => [[-1.35, .62 - i * .015], [-.55, .28], [.55, .62]],
  right: (i) => [[1.35, .62 - i * .015], [.55, .28], [-.55, .62]],
  both: (i) => { const s = i % 2 ? 1 : -1; return [[s * 1.35, .80], [s * .5, .34], [-s * .35, .56]]; },
};
export const groove = b => { const f = b - floor(b); return floor(b) + .40 * f + .60 * (1 - (1 - f) ** 3); };
export const smooth = t => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
export const bez = (p, t, k) => { const u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; };
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
