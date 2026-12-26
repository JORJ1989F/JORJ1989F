// Crumpet Squadron. Produced by Jack Orville Rose Jr. The shape of the ground, shared by the rules and the picture.
import { MAPS } from './data.js';
export const LEN = 2700, CEIL = 118, shape = { cliffs: true };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export function rng(s) { s = s >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const h2 = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
export function noise(x, y, s = 0) { const i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a = a * a * a * (a * (a * 6 - 15) + 10); b = b * b * b * (b * (b * 6 - 15) + 10); return lerp(lerp(h2(i, j, s), h2(i + 1, j, s), a), lerp(h2(i, j + 1, s), h2(i + 1, j + 1, s), a), b); }
export function fbm(x, y, s, o = 4) { let v = 0, a = .5; for (let i = 0; i < o; i++) { v += a * (noise(x, y, s + i) - .5) * 2; x = x * 2.03 + 3.1; y = y * 2.03 + 1.7; a *= .5; } return v; }
export const ridge = (x, y, s, o = 4) => { let v = 0, a = .55, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x, y, s + i) * 2 - 1); n *= n * w; v += n * a; w = clamp(n * 1.6, 0, 1); x = x * 2.07 + 5.2; y = y * 2.07 + 1.3; a *= .5; } return v; };

const craters = {};
export function craterList(id) { if (craters[id]) return craters[id]; const m = MAPS[id], r = rng(m.seed * 7 + 5), L = []; if (id === 'mudlark') for (let i = 0; i < 420; i++) { const x = 820 + r() * 440, z = -130 + r() * 165; const R = 2.2 + r() * r() * 7; if (Math.abs(z) < R + 3.5 && R > 2.8) continue; L.push([x, z, R, .35 + r() * .3]); } const g = {}; for (const c of L) for (let i = Math.floor((c[0] - 14) / 20); i <= Math.floor((c[0] + 14) / 20); i++) (g[i] ||= []).push(c); return craters[id] = g; }

// height on the flight line itself
export function lineH(id, x) {
  const H = MAPS[id].h; let i = 1; while (i < H.length - 1 && x > H[i][0]) i++; const a = H[i - 1], b = H[i];
  let y = lerp(a[1], b[1], smooth(a[0], b[0], x)); const rough = smooth(430, 520, x) * (1 - smooth(1380, 1440, x)); if (x > 0 && x < LEN) y += fbm(x * .018, 3.3, MAPS[id].seed, 3) * 1.6 * rough * (id === 'mudlark' || id === 'fen' ? .4 : 1); return y;
}
// islands and icebergs out at sea: x, z, half-width, half-depth, height
export const ISLES = [[1005, 0, 62, 26, 4], [1412, 0, 66, 26, 4], [830, -150, 60, 40, 16], [980, -260, 90, 50, 26], [1150, -120, 34, 24, 9], [1560, -210, 80, 46, 20], [1640, -90, 34, 22, 8], [700, -300, 80, 60, 30], [1300, -460, 210, 150, 0], [2050, -560, 160, 90, 40], [300, -420, 160, 90, 30]];
const bergs = []; { const r = rng(4417); for (let i = 0; i < 46; i++) { const x = 700 + r() * 960, z = i < 16 ? -26 - r() * 70 : -90 - r() * 620, w = (i < 16 ? 9 : 16) + r() * r() * 46; bergs.push([x, z, w, w * (.5 + r() * .5), w * (.45 + r() * .75), r() * 6.3]); } }
const shelfs = []; { const r = rng(909); for (let i = 0; i < 40; i++) { const x = -300 + r() * 3300, z = -70 - r() * 620, w = 16 + r() * 60; shelfs.push([x, z, w, w * (.5 + r() * .5), 6 + r() * 46]); } }
const near = (L, k) => { const g = {}; for (const b of L) for (let i = Math.floor((b[0] - b[2] * k) / 60); i <= Math.floor((b[0] + b[2] * k) / 60); i++) (g[i] ||= []).push(b); return g; }, bergG = near(bergs, 1.3), shelfG = near(shelfs, 1.2);
export const VOLCANO = [1300, -460, 176];
export const waterY = 0;
export function groundY(id, x) { const y = lineH(id, x); return MAPS[id].sea || MAPS[id].gorge ? Math.max(y, waterY) : y; }
export const overWater = (id, x) => { const m = MAPS[id]; return (m.sea || m.gorge) && lineH(id, x) < waterY + .15; };

// the whole landscape: z below zero runs away from the camera
export function landH(id, x, z) {
  const m = MAPS[id], s = m.seed, d = -z; let y = lineH(id, clamp(x, -400, LEN + 400)); const far = smooth(14, 120, d), vfar = smooth(120, 620, d), home = smooth(500, 420, x) * smooth(-100, -20, x);
  if (id === 'coast') {
    const w = smooth(680, 800, x) * (1 - smooth(1640, 1700, x)); const isl = Math.exp(-(((x - 1180) / 46) ** 2 + (z / 30) ** 2)); if (w > 0) { const sea = -14 + isl * 19 + fbm(x * .02, z * .02, s) * 2; y = lerp(y, lerp(y, sea, smooth(6, 40, Math.abs(z))), w); }
    y += far * (1 - w) * (fbm(x * .006, z * .008, s, 5) * 20 + 6) * (1 - .8 * home) + vfar * (1 - w) * 26 * ridge(x * .0022, z * .0024, s + 9);
    const bay = Math.exp(-(((x - 860) / 120) ** 2 + ((z + 420) / 90) ** 2)) + Math.exp(-(((x - 1470) / 100) ** 2 + ((z + 520) / 100) ** 2)); y += bay * 46 * (.6 + .5 * noise(x * .02, z * .02, s)) * w;
  } else if (id === 'pass') {
    const g = smooth(980, 1040, x) * (1 - smooth(1225, 1290, x)); y += far * (1 - g * .85) * (fbm(x * .008, z * .01, s, 5) * 16 + 8) * (1 - .7 * home); y += smooth(70, 420, d) * (1 - g * .55 * (1 - smooth(260, 620, d))) * 150 * ridge(x * .0034, z * .0036, s + 4, 6) * (1 - .35 * home); y += smooth(500, 1000, d) * 120 * ridge(x * .0016, z * .0017, s + 40, 5);
  } else if (id === 'dunes') {
    const du = Math.pow(Math.abs(Math.sin(x * .011 + z * .021 + fbm(x * .004, z * .004, s) * 3)), 1.6); y += far * (1 - .9 * home) * (du * 17 + fbm(x * .01, z * .012, s) * 5) + smooth(6, 40, d) * (1 - home) * (1 - smooth(1380, 1440, x)) * du * 3;
    const me = smooth(.56, .66, noise(x * .0028, z * .0042, s + 3)); y = lerp(y, lineH(id, 1655) - 2.6, smooth(1.5, .72, Math.hypot((x - 1655) / 66, (z + 56) / 21))); y += smooth(260, 480, d) * me * (74 + 26 * noise(x * .02, z * .02, s)) + vfar * 14 * fbm(x * .003, z * .003, s);
  } else if (id === 'capital') {
    y += far * (1 - .85 * home) * (fbm(x * .006, z * .008, s, 5) * 14 + 5) * (1 - .75 * smooth(1300, 1420, x) * (1 - smooth(260, 420, d))) + vfar * 60 * ridge(x * .0019, z * .0022, s, 5); const rv = Math.exp(-(((x - 1140 - Math.sin(z * .01) * 30) / 34) ** 2)); y = lerp(y, -5, rv * .98 * smooth(3, 20, Math.abs(z)));
    const hill = Math.exp(-(((x - 1930) / 190) ** 2 + ((z + 330) / 120) ** 2)); y += hill * 62;
  } else if (id === 'mudlark') {
    y += far * (1 - .8 * home) * (fbm(x * .008, z * .01, s, 5) * 7 + 3) + vfar * 26 * ridge(x * .0025, z * .0028, s, 4); const L = craterList(id)[Math.floor(x / 20)]; if (L) for (const c of L) { const q = Math.hypot(x - c[0], z - c[1]) / c[2]; if (q < 1.7) y += q < 1 ? (q * q - 1) * c[2] * c[3] + .28 * c[2] * c[3] * q * q : .28 * c[2] * c[3] * (1 - (q - 1) / .7) ** 2; }
    for (const t of [m.ours, m.theirs]) { const c = t + Math.sin(z * .09) * 4 + Math.sign(Math.sin(z * .23)) * 1.2, q = Math.abs(x - c); if (Math.abs(z) > 3.2 && z > -190) { y -= 2.6 * (1 - smooth(1.3, 2, q)); y += .9 * smooth(1.8, 2.6, q) * (1 - smooth(3, 5.5, q)); } }
  } else if (id === 'fen') {
    y += far * (fbm(x * .006, z * .008, s, 4) * 2.2 + .4) + vfar * 20 * ridge(x * .0016, z * .002, s, 4); const mere = smooth(.6, .68, noise(x * .0062, z * .0085, s + 7)) * smooth(16, 30, d) * (1 - smooth(300, 420, d)) * (1 - home); y = lerp(y, -2.4, mere); let can = 1e9; for (const c of [-30, -66, -112, -172, -250]) can = Math.min(can, Math.abs(z - c - Math.sin(x * .004 + c) * 3)); y = lerp(-1.6, y, Math.max(smooth(1.5, 3.4, can), home)); if (d > 40) { const u = Math.abs(((x + d * .12) % 190 + 190) % 190 - 95); y = lerp(-1.6, y, Math.max(smooth(1.5, 3.4, u), home)); }
  } else if (id === 'isles') {
    const w = smooth(650, 720, x) * (1 - smooth(1660, 1740, x)), sea = -12 + fbm(x * .02, z * .02, s) * 2; let v = -99; for (const q of ISLES) { if (!q[4]) continue; const a = (x - q[0]) / q[2], b = (z - q[1]) / q[3], e = a * a + b * b; if (e < 3) v = Math.max(v, lerp(q[4] * (1 + .5 * fbm(x * .03, z * .03, s + 5)), -9, smooth(.35, 1.9, e))); }
    if (w > 0) { const line = y; y = lerp(y, lerp(line, sea, smooth(9, 30, Math.abs(z))), w); } y += far * (1 - w) * (fbm(x * .007, z * .009, s, 5) * 18 + 7) * (1 - .8 * home) + vfar * (1 - w) * 60 * ridge(x * .0024, z * .0026, s + 9) * (1 - .4 * home); if (d > 12) y = Math.max(y, v);
    const r = Math.hypot((x - VOLCANO[0]) * .86, z - VOLCANO[1]); if (r < 330) { const c = VOLCANO[2] * Math.pow(clamp(1 - r / 300, 0, 1), 1.55) * 1.35 - 9 + fbm(x * .02, z * .02, s + 3) * 9 * clamp(1 - r / 300, 0, 1) - 20 * smooth(30, 10, r); y = Math.max(y, c); }
  } else if (id === 'canyon') {
    const g = 1111 + Math.sin(z * .011) * 46 * smooth(10, 60, d), cw = Math.abs(x - g), cut = smooth(92, 52, cw + fbm(x * .03, z * .03, s) * 14); let m1 = noise(x * .0052, z * .0062, s + 3) + .16 * fbm(x * .02, z * .02, s + 8); const step = smooth(.55, .575, m1) * 34 + smooth(.63, .65, m1) * 30 + smooth(.71, .73, m1) * 26; const mask = smooth(58, 120, d) * (1 - .92 * home);
    y += far * (1 - .85 * home) * (fbm(x * .008, z * .01, s, 5) * 8 + 2) + mask * step + vfar * 26 * ridge(x * .002, z * .0024, s); y = lerp(y, -4 + 3 * noise(x * .06, z * .06, s), cut * smooth(2, 26, d)); if (d > 20) { const t = smooth(120, 84, cw) * (1 - cut); y -= t * Math.max(0, y - 8) * .55; }
  } else if (id === 'berg') {
    const w = smooth(655, 720, x) * (1 - smooth(1590, 1650, x)); if (w > 0) { let v = -14; const L = bergG[Math.floor(x / 60)]; if (L) for (const b of L) { const c = Math.cos(b[5]), n = Math.sin(b[5]), dx = x - b[0], dz = z - b[1], a = (dx * c + dz * n) / b[2], e = (-dx * n + dz * c) / b[3], q = Math.max(Math.abs(a), Math.abs(e), Math.abs(a + e) * .74, Math.abs(a - e) * .74); if (q < 1.25) v = Math.max(v, lerp(b[4] * (.5 + .5 * noise(x * .05, z * .05, s)) + b[4] * .4 * a, -12, smooth(.78, 1.12, q))); } y = lerp(y, lerp(y, v, smooth(8, 26, Math.abs(z))), w); }
    y += far * (1 - w) * (fbm(x * .007, z * .009, s, 5) * 12 + 6) * (1 - .8 * home) + vfar * (1 - w) * 110 * ridge(x * .0026, z * .003, s + 9, 6) + smooth(620, 1000, d) * 150 * ridge(x * .0018, z * .002, s + 30, 5);
  } else if (id === 'works') {
    const heap = Math.max(0, 1 - Math.hypot(((x + 150) % 640 - 320) / 74, (z + 190) / 52)) * smooth(470, 600, x); y += far * (1 - .85 * home) * (fbm(x * .006, z * .008, s, 4) * 5 + 2) + heap * 46 + vfar * 30 * ridge(x * .0019, z * .0022, s, 5); const rv = Math.exp(-(((x - 1093) / 38) ** 4)); y = lerp(y, -5, rv * .98 * smooth(3, 14, Math.abs(z)));
  } else if (id === 'sky') {
    const w = smooth(505, 560, x) * (1 - smooth(1660, 1712, x)); if (w > 0) y = lerp(y, lerp(y, -34, smooth(7, 20, Math.abs(z))), w); y = lerp(y, -34, smooth(36, 62, d + fbm(x * .02, z * .02, s) * 20) * (1 - .0 * home)); y = lerp(y, -34, smooth(20, 40, z)); const L = shelfG[Math.floor(x / 60)]; if (L && d > 56) for (const b of L) { const a = (x - b[0]) / b[2], e = (z - b[1]) / b[3], q = a * a + e * e + fbm(x * .04, z * .04, s) * .35; if (q < 1.3) y = Math.max(y, lerp(b[4] + 5 * fbm(x * .03, z * .03, s + 2) + 9 * ridge(x * .03, z * .03, s, 3), -34, smooth(.72, 1.02, q))); } y += smooth(700, 1100, d) * 190 * ridge(x * .0019, z * .0021, s + 30, 6);
  } else y += far * (1 - .85 * home) * (fbm(x * .0065, z * .009, s, 5) * 17 + 7) + vfar * 58 * ridge(x * .0016, z * .002, s, 5) * (.5 + noise(x * .001, z * .001, s));
  if (z > 10) y -= smooth(10, 62, z) * 7;
  if (shape.cliffs && (x < 14 || x > LEN - 14)) { const q = x < 14 ? 14 - x : x - LEN + 14, ed = q + (noise(z * .07, x * .05, s) - .5) * 26; y += smooth(2, 34, ed) * (96 + 46 * noise(x * .02, z * .03, s + 2)) * smooth(34, 6, z) * (1 - .5 * smooth(160, 420, d)); } return y; // the cliffs at both ends
}
// what covers the ground: runway, road, rail and lines
export const TRACK_Z = -4.5, ROAD_Z = 5;
export function cover(id, x, z) { // returns [bare earth 0-1, stone or rail bed 0-1]
  const m = MAPS[id], n = noise(x * .3, z * .3, 5) - .5, n2 = noise(x * .05, z * .08, 8) - .5; let e = 0, r = 0;
  e = Math.max(e, smooth(1.5, -1.5, Math.abs(z) - 11 + n * 2 + n2 * 5) * smooth(58, 74, x + n * 6) * (1 - smooth(372, 392, x + n * 6)) * .92);
  const rx = smooth(m.rear[0] - 40, m.rear[0] - 20, x); if (rx) { e = Math.max(e, rx * smooth(1, -.8, Math.abs(z - ROAD_Z) - 2.6 + n * 1.2)); r = Math.max(r, rx * smooth(.7, -.5, Math.abs(z - TRACK_Z) - 2.1 + n * .7)); }
  const path = Math.abs(z + 24 + Math.sin(x * .02) * 5) - 1.8 + n * 1.4; if (x < 470 && !(m.cloud && z < -30)) e = Math.max(e, smooth(.9, -.6, path) * .9);
  return [e, r];
}
