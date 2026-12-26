// Goose Gate. Produced by Jack Orville Rose Jr. Where every car, cart and raft is at any moment. A lane is a plain function of its own clock, so it can be read ahead, checked for fairness and replayed.
import { CARS, RAFTS } from '../data/tuning.js'; import { mod, smooth, sat } from './util.js';
export const WIDE = 23; // how far each side traffic runs, in cells
// a lane is written as 'tractor 6 wagon 9': a vehicle, then the gap behind it
export function makeLane(row, d) {
  const L = { row, dir: 1, speed: 2, habit: 'steady', off: 0, water: false, ...d, items: [] }, S = L.water ? RAFTS : CARS; L.z0 = L.z1 = row; L.hd = .5;
  if (L.habit === 'giant') { const s = CARS[L.what]; L.h = s.h; L.z1 = row + s.h - 1; L.hd = s.h / 2; L.every ??= 16; L.warn ??= 2.8; L.len = s.len; return L; }
  if (L.habit === 'diver') { L.wait ??= 2.2; L.T = L.wait + 3.5; L.k = L.what || L.cars.split(' ')[0]; L.len = S[L.k].len; return L; }
  const q = L.cars.trim().split(/\s+/), one = []; let p = 0; for (let i = 0; i < q.length; i += 2) { const s = S[q[i]]; if (!s) throw new Error('no vehicle ' + q[i]); one.push([q[i], p + s.len / 2, s.len]); p += s.len + parseFloat(q[i + 1] ?? 6); }
  if (L.habit === 'booth') { L.k1 ??= .5; L.k2 ??= 1.75; L.w ??= 9; } const need = L.habit === 'booth' ? 2 * WIDE / L.k1 + 6 : 2 * WIDE + 2, n = Math.max(1, Math.ceil(need / p)); L.unit = p; for (let i = 0; i < n; i++) for (const [k, o, len] of one) L.items.push({ k, o: o + i * p, len }); L.P = n * p;
  if (L.habit === 'stopgo') { L.go ??= 3; L.stop ??= 2; } if (L.habit === 'flip') { L.go ??= 9; L.stop ??= 1.8; } if (L.habit === 'shuttle') { L.go ??= 3; L.stop ??= .7; }
  if (L.habit === 'swerve') { L.a ??= -2.5; L.b ??= 2.5; L.to ??= 1; L.z0 = Math.min(row, row + L.to); L.z1 = Math.max(row, row + L.to); } return L;
}
const RAMP = .55, trap = (t, go) => t < RAMP ? t * t / (2 * RAMP) : t < go - RAMP ? RAMP / 2 + t - RAMP : t < go ? go - RAMP - (go - t) ** 2 / (2 * RAMP) : go - RAMP;
export function travel(L, c) { // how far the lane has moved
  c += L.off; if (L.habit === 'stopgo') { const T = L.go + L.stop, k = Math.floor(c / T); return L.speed * (k * (L.go - RAMP) + trap(c - k * T, L.go)); }
  if (L.habit === 'flip' || L.habit === 'shuttle') { const H = L.go + L.stop, t = mod(c, 2 * H), D = L.go - RAMP; return L.speed * (t < H ? trap(t, L.go) : D - trap(t - H, L.go)); } return L.speed * c;
}
export function turned(L, c) { // 0 facing the usual way, 1 turned round, for lanes that flip
  if (L.habit !== 'flip') return 0; const H = L.go + L.stop, t = mod(c + L.off, 2 * H), a = smooth(L.go + .1, H - .15, t), b = smooth(H + L.go + .1, 2 * H - .15, t); return t < H ? a : 1 - b;
}
export const warnFlip = (L, c) => { if (L.habit !== 'flip') return 0; const H = L.go + L.stop, t = mod(c + L.off, H); return t > L.go - 1.6 ? 1 : 0; };
const booth = (L, q) => q <= 0 ? q * L.k1 : q < L.w ? q * L.k1 + (L.k2 - L.k1) * q * q / (2 * L.w) : L.w * (L.k1 + L.k2) / 2 + (q - L.w) * L.k2;
// calls f(x, z, item, id, flags) for each vehicle near the crossing
export function each(L, c, f, reach = WIDE + 4) {
  if (L.habit === 'giant') { const T = L.every, t0 = c + L.off, k = Math.floor(t0 / T), t = t0 - k * T, d = L.alt && k & 1 ? -L.dir : L.dir, x = d * (-WIDE - 5 + L.speed * (t - L.warn)); if (Math.abs(x) < reach + 6 && t > L.warn - .1) f(x, L.row + (L.h - 1) / 2, { k: L.what, len: L.len }, k, { giant: 1, d }); return; }
  if (L.habit === 'diver') { const T = L.T, t0 = c + L.off, k = Math.floor(t0 / T), t = t0 - k * T, x0 = -L.dir * 6.8, g = { k: L.k, len: L.len }; let q = t - L.wait - .9, x = x0; if (q > 0) { const v = L.speed, a = 20, tv = v / a; x += L.dir * (q < tv ? a * q * q / 2 : v * tv / 2 + v * (q - tv)); } if (Math.abs(x) < reach) f(x, L.row, g, k, { park: q < -.9 ? 1 : 0, rev: q > -.9 && q <= 0 ? 1 : 0, dash: q > 0 ? 1 : 0 }); if (q > .4) { const p = sat((q - .4) / 1.9), e = 1 - (1 - p) * (1 - p); f(-L.dir * (WIDE + 3) + (x0 + L.dir * (WIDE + 3)) * e, L.row, g, k + 1, { roll: 1 }); } return; }
  const s = travel(L, c), P = L.P, h = P / 2; for (let i = 0; i < L.items.length; i++) { const it = L.items[i]; let u = mod(it.o + s, P) - h; if (L.habit === 'booth') u = booth(L, u); if (u < -reach || u > reach) continue; const x = L.dir * u; f(x, L.habit === 'swerve' ? L.row + L.to * smooth(L.a, L.b, u) : L.row, it, i, L.habit === 'swerve' ? { blink: u > L.a - 7 && u < L.b ? L.to : 0 } : NOF); }
}
const NOF = {};
export const lap = (L, c, id) => L.habit === 'giant' || L.habit === 'diver' ? id : Math.floor((L.items[id].o + travel(L, c)) / L.P); // changes when a vehicle leaves one side and comes back on the other
export function where(L, c, id) { const u = mod(L.items[id].o + travel(L, c), L.P) - L.P / 2; return L.dir * u; }
export function hit(L, c, x, z, w, hd = L.hd) { // the vehicle that covers this spot, if any
  if (z < L.z0 - hd || z > L.z1 + hd) return null; let r = null; each(L, c, (vx, vz, it, id, fl) => { if (Math.abs(z - vz) < hd && Math.abs(x - vx) < it.len / 2 + w && (!L.bumped || !L.bumped.has(id))) r = { L, x: vx, z: vz, it, id, fl }; }, 12); return r;
}
export function raft(L, c, x, tol) { let r = null, b = 9; each(L, c, (vx, vz, it, id) => { const o = Math.abs(x - vx) - it.len / 2; if (o < tol && o < b && !(L.sunk && L.sunk.get(id) > 0)) { b = o; r = { L, id, x: vx, it }; } }, 12); return r; }
export function giantSoon(L, c) { if (L.habit !== 'giant') return null; const T = L.every, t0 = c + L.off, k = Math.floor(t0 / T), t = t0 - k * T, d = L.alt && k & 1 ? -L.dir : L.dir; return { warn: t < L.warn + .9 ? 1 - t / (L.warn + .9) : 0, dir: d, t }; }
