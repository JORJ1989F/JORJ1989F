// Aurora Hauler. Produced by Jack Orville Rose Jr. Ten kinds of trouble. Flyers live in screen space (rx, ry), crawlers on the road.
import { clamp, lerp, TAU, smooth } from './util.js';
export const FOES = {
  flake:   { hp: 1, r: 0.62, pts: 100, fly: 1, name: 'Flake' },
  dart:    { hp: 1, r: 0.5, pts: 150, fly: 1, name: 'Dart' },
  kettle:  { hp: 4, r: 0.95, pts: 300, fly: 1, name: 'Kettle' },
  parasol: { hp: 5, r: 0.8, pts: 350, fly: 1, name: 'Parasol' },
  spitter: { hp: 3, r: 0.8, pts: 250, name: 'Spitter' },
  roller:  { hp: 3, r: 0.85, pts: 200, name: 'Roller' },
  hopper:  { hp: 2, r: 0.7, pts: 200, name: 'Hopper' },
  tether:  { hp: 4, r: 0.45, pts: 300, fly: 1, name: 'Trip Wire' },
  lancer:  { hp: 5, r: 1.0, pts: 400, fly: 1, name: 'Lancer' },
  moth:    { hp: 1, r: 0.42, pts: 80, fly: 1, name: 'Moth' },
  pod:     { hp: 2, r: 0.8, pts: 200, fly: 1, name: 'Supply pod' },
  cargo:   { hp: 999, r: 1.0, pts: 0, fly: 1, name: 'Cargo' }
};
const GAP = { flake: 0.3, dart: 0.55, kettle: 1.4, parasol: 1.1, spitter: 0.9, roller: 1.25, hopper: 0.75, tether: 1.9, lancer: 1.3, moth: 0.24 };
export function spawn(S, kind, n = 1, o = {}) {
  const v = o.v ?? S.rng.i(0, 3); if (!FOES[kind].big && ['flake', 'dart', 'moth'].includes(kind)) n = Math.max(1, Math.round(n * S.D.count)); const g = { n, left: n };
  for (let i = 0; i < n; i++) { const F = FOES[kind], f = { id: S.uid++, kind, i, n, v, g, k: -i * (GAP[kind] || 0.3) - (o.wait || 0), hp: Math.ceil(F.hp * (F.hp > 2 ? S.D.hp : 1)), r: F.r, rx: 40, ry: 8, x: S.cam + 60, y: 90, cd: S.rng.r(0.7, 1.9) * S.D.fire, st: 0, a: 0, live: 0, flash: 0, ...o }; f.max = f.hp; S.foes.push(f); }
  return g;
}
const fireAt = (S, f, spd, n = 1, sp = 0) => S.aim(f.x, f.y, spd, n, sp);
const PATH = [
  k => [6 + 13.5 * Math.cos(k * 0.56), 7.3 + 1.7 * Math.sin(k * 1.45)],
  k => [4.5 - 14.5 * Math.cos(k * 0.52), 7.6 + 1.3 * Math.sin(k * 2.1)],
  k => [19 - 3.5 * k + 2.3 * Math.cos(k * 2.7), 7.4 + 1.9 * Math.sin(k * 2.7)],
  k => [5.5 + 14 * Math.cos(k * 0.6), 7.2 + 1.8 * Math.sin(k * 1.2)]
];
const UPD = {
  flake(S, f, dt) { const [a, b] = PATH[f.v](f.k); f.rx = a; f.ry = b; if (f.k > (f.v === 2 ? 9 : 11)) f.gone = 1; f.a += dt * 4; f.cd -= dt; if (f.cd < 0 && Math.abs(f.rx) < 15) { f.cd = S.rng.r(2.1, 3.4) * S.D.fire; fireAt(S, f, 7.2); } },
  dart(S, f, dt) { const hi = f.i % 2 === 1; if (f.k < 0.55) { f.rx = lerp(22, 15, f.k / 0.55); f.ry = 8.6; f.a = -0.4; if (!f.st) { f.st = 1; S.ev('dartin', f); } } else { const t = (f.k - 0.55) / 0.85, y1 = hi ? 3.0 : 0.95; if (t < 1) { const u = 1 - t, ox = f.rx, oy = f.ry; f.rx = u * u * u * 15 + 3 * u * u * t * 13.5 + 3 * u * t * t * 11 + t * t * t * 8; f.ry = u * u * u * 8.6 + 3 * u * u * t * 4 + 3 * u * t * t * y1 + t * t * t * y1; f.a = Math.atan2(f.ry - oy, -(f.rx - ox)); } else { f.rx -= 12.5 * dt; f.ry = y1; f.a = 0; if (f.rx < -13) f.gone = 1; } } },
  kettle(S, f, dt) { f.rx = 6.5 + 8 * Math.cos(f.k * 0.55 - 0.3 + f.i) + Math.max(0, 1.5 - f.k) * 9; f.ry = 8 + 0.35 * Math.sin(f.k * 1.7); if (f.k > 15) { f.ry += (f.k - 15) * 5; if (f.k > 17) f.gone = 1; } f.cd -= dt; if (f.cd < 0.4 && f.rx > 9.5 && f.st === 0) { f.st = 1; S.ev('lid', f); } if (f.cd < 0 && f.rx > 9.5 && f.k < 15) { f.cd = 2.1 * S.D.fire; f.st = 0; S.shots.push({ id: S.uid++, k: 'seed', x: f.x, y: f.y - 0.8, vx: 0, vy: 0, g: 16, r: 0.3, world: 1, t: 0 }); } },
  parasol(S, f, dt) { f.rx = 3.5 + 5.5 * Math.cos(f.k * 0.5 + f.i * 1.3) + Math.max(0, 1.4 - f.k) * 12; f.ry = 5.9 + 0.3 * Math.sin(f.k * 1.3 + f.i); if (f.k > 14) { f.ry += (f.k - 14) * 5; if (f.k > 16) f.gone = 1; } const c = (f.k + f.i * 1.6) % 3.4, was = f.open; f.open = c < (S.D.brutal ? 2.5 : 2.1); if (was && !f.open) { S.ev('fold', f); if (Math.abs(f.rx) < 14) fireAt(S, f, 7, S.D.brutal ? 5 : 3, 0.35); } },
  spitter(S, f, dt) { if (!f.st) { f.st = 1; f.wx = S.solid(S.cam + 24 + f.i * 3.5); } f.wx -= 1.1 * dt * (S.road.under(f.wx - 1.6).gap ? 0 : 1); f.cd -= dt; const d = f.wx - S.cam; if (f.cd < 0.45 && !f.pre) { f.pre = 1; S.ev('spitwarn', f); } if (f.cd < 0 && d > 6 && d < 21) { f.cd = 1.7 * S.D.fire; f.pre = 0; S.lob(f.x - 0.5, f.y + 0.9); } if (d < -12) f.gone = 1; },
  roller(S, f, dt) { if (!f.st) { f.st = 1; f.wx = S.cam + (f.back ? -13 : 25); } const w = f.back ? S.vs + 8 : -4.2; f.wx += w * dt; f.a -= w * dt / f.r; const g = S.road.gapAt(f.wx); if (g && f.back) { f.gone = 1; S.ev('kill', { x: f.x, y: f.y, kind: 'roller', r: 0.6, f, pts: 0 }); } f.hop = g ? Math.sin(clamp((f.wx - g.x0) / (g.x1 - g.x0), 0, 1) * Math.PI) * 1.3 : 0; const d = f.wx - S.cam; if (d < -14 || d > 30) f.gone = 1; },
  hopper(S, f, dt) { if (!f.st) { f.st = 1; f.wx = S.cam + 25; } f.wx -= 2.6 * dt; const c = (f.k + f.i * 0.31) % 1.25, u = c / 1.25; f.hop = Math.max(0, Math.sin((u - 0.14) / 0.86 * Math.PI)) * 2.9; if (u < 0.14 && f.lu > 0.5) S.ev('hop', f); f.lu = u; if (f.wx - S.cam < -14) f.gone = 1; },
  tether(S, f, dt) { const low = (f.i + f.v) % 2 === 0; f.low = low; f.rx = 20 - 5.6 * f.k; f.y0 = low ? 0.35 : 1.32; f.y1 = low ? 1.35 : 6.2; f.ry = (f.y0 + f.y1) / 2; if (f.rx < -13) f.gone = 1; },
  lancer(S, f, dt) { const X = 13.5 + (f.i % 2) * 2.4, c = 3.3 * S.D.fire + 0.6; f.rx = X + Math.max(0, 1 - f.k) * 14; f.ry = 1.75 + 0.2 * Math.sin(f.k * 2) + (f.k > 3 * c ? (f.k - 3 * c) * 6 : 0); if (f.k > 3 * c + 1.8) f.gone = 1; if (f.k > 0.9 && f.k < 3 * c) { const m = Math.floor((f.k - 0.9 + f.i * 0.9) / c); if (m !== f.m) { f.m = m; const low = S.rng.f() < 0.55; f.low = low; S.beam({ y: low ? 0.62 : 1.34, warn: 0.95, dur: 0.32, src: f }); } } },
  moth(S, f, dt) { if (!f.st) { f.st = 1; f.rx = 18 + (f.i % 3); f.ry = 6 + (f.i % 4) * 1.2; f.a = Math.PI; } const p = S.near(f.x), dx = p.x - f.x, dy = p.y + 0.9 - f.y; let w = Math.atan2(dy, dx) - f.a; w = Math.atan2(Math.sin(w), Math.cos(w)); f.a += f.k < 6 ? clamp(w, -2.1 * dt, 2.1 * dt) : 0; const sp = 6.6 * Math.min(1.15, S.D.shot); f.rx += Math.cos(f.a) * sp * dt; f.ry = Math.max(0.5, f.ry + Math.sin(f.a) * sp * dt); if (f.k > 6.4) f.ry += 6 * dt; if (f.k > 8.5) f.gone = 1; },
  pod(S, f, dt) { f.rx = 21 - 3.1 * f.k; f.ry = 7.4 + 0.5 * Math.sin(f.k * 1.4); if (f.rx < -14) f.gone = 1; },
  cargo(S, f, dt) { f.rx = 21 - 6.5 * f.k; f.ry = 2.45; if (f.rx < -14) f.gone = 1; }
};
export function stepFoes(S, dt) {
  const L = S.foes; for (let i = L.length - 1; i >= 0; i--) {
    const f = L[i]; f.k += dt; if (f.k < 0) continue; if (!f.live) { f.live = 1; if (f.i === 0) S.ev('enter', f); } if (f.flash > 0) f.flash -= dt;
    if (S.stun > 0 && f.kind !== 'cargo' && f.kind !== 'pod') { f.k -= dt; if (f.wx === undefined) { f.x = S.cam + f.rx; f.y = S.gy + f.ry; continue; } } else UPD[f.kind](S, f, dt);
    if (f.wx !== undefined) { f.x = f.wx; f.y = S.road.base(f.wx) + (f.kind === 'spitter' ? 0.6 : f.r) + (f.hop || 0); } else { f.x = S.cam + f.rx; f.y = S.gy + f.ry; }
    if (f.gone) { L.splice(i, 1); f.g.left--; }
  }
}
// does this foe touch a box?
export function touches(S, f, x0, y0, x1, y1) {
  if (f.kind === 'tether') { const a = S.gy + f.y0, b = S.gy + f.y1; return f.x + 0.16 > x0 && f.x - 0.16 < x1 && b > y0 && a < y1; }
  if (f.kind === 'cargo') return f.x + 1.5 > x0 && f.x - 1.5 < x1 && f.y - 1.2 < y1;
  const r = f.r * 0.78, dx = f.x - clamp(f.x, x0, x1), dy = f.y - clamp(f.y, y0, y1); return dx * dx + dy * dy < r * r;
}
