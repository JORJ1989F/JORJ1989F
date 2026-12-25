// Ironbeam Rescue - Produced by Jack Orville Rose Jr
// Five bosses. Each has three patterns, learns one more after every hit, and opens a red valve after every attack.
import { T, DT, SCORE } from '../data/tuning.js';
import { emit, hurt, R_ITEM } from './sim.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const BOSS = {
  gobbler: { name: 'The Gobbler', hp: 3, pats: ['swipe', 'slam', 'dump'] },
  thumper: { name: 'Thumper', hp: 3, pats: ['triple', 'march', 'quake'] },
  twins: { name: 'The Twins', hp: 3, pats: ['swing', 'scissor', 'crates'] },
  organ: { name: 'The Organ', hp: 3, pats: ['chords', 'volley', 'bellows'] },
  hobnail: { name: 'Hobnail', hp: 6, pats: ['ball', 'claw', 'spools'] },
};
export function bossInit(w, dhp) {
  const B = w.L.boss, d = BOSS[B.k], c = (B.x0 + B.x1) / 2;
  const b = { k: B.k, hp: Math.max(2, d.hp + dhp * (d.hp > 3 ? 2 : 1)), max: 0, st: 'wait', t: 0, pat: '', n: 0, sub: 0, tx: c, calm: 0, took: 0, weak: 0, wx: c, wy: B.y + 1.5, wind: 0, parts: [], phase: 0, cols: 0, side: 1, flash: 0 };
  b.max = b.hp; const P = (n, x, y, hw, hh) => b.parts.push({ n, x, y, hw, hh, hot: 0, a: 0, vx: 0 });
  if (B.k === 'gobbler') P('bucket', B.x1 - 2, B.y + 6, 1.05, 0.8);
  if (B.k === 'thumper') P('hammer', c, B.y + 6, 1.0, 1.0);
  if (B.k === 'twins') { P('hookA', B.x0 + 2, B.y + 6, 0.7, 0.75); P('hookB', B.x1 - 2, B.y + 6, 0.7, 0.75); }
  if (B.k === 'organ') P('chest', c, B.y + 0.7, 1.3, 0.7);
  if (B.k === 'hobnail') { P('ball', B.x1 + 3, B.y + 8, 1.15, 1.15); P('claw', c, B.y + 9, 1.1, 0.9); }
  w.boss = b;
}
export function bossPlatforms() {}
const to = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = Math.hypot(dx, dy); if (d < v * dt || d < 1e-6) { q.x = x; q.y = y; return true; } q.x += (dx / d) * v * dt; q.y += (dy / d) * v * dt; return false; };
const drop = (w, it, x, y) => { w.H.push({ k: 'fall', it, x, y, vx: 0, vy: 0, r: R_ITEM[it], life: 0 }); emit(w, 'spawn', x, y, it); };
const waves = (w, x, B, v = 7, one = 0) => { for (const d of one ? [one] : [-1, 1]) w.H.push({ k: 'wave', it: 'wave', x: x + d * 0.8, y: B.y + 0.25, d, v: v * w.spd, r: 0.3, life: 0, max: 2.2, a: B.x0, b: B.x1 }); emit(w, 'slam', x, B.y); };
const roll = (w, it, x, y, d, v) => { w.H.push({ k: 'roll', it, x, y, vx: 0, vy: 0, r: R_ITEM[it], d, v: v * w.spd, g: -1, lad: -1, mode: 'keep', pl: 0, life: 0, hop: 0, skip: -1 }); emit(w, 'spawn', x, y, it); };

export function bossStep(w, dt) {
  const b = w.boss, B = w.L.boss, p = w.p, c = (B.x0 + B.x1) / 2, fl = B.y, S = w.spd, tl = w.tell; if (!dt) return;
  b.flash = Math.max(0, b.flash - dt);
  if (b.hp <= 0) { b.t += dt; b.weak = 0; for (const q of b.parts) { q.hot = 0; if (b.k !== 'organ') { q.vx -= 20 * dt; q.y = Math.max(fl + q.hh * 0.6, q.y + q.vx * dt); } } return; }
  if (b.st === 'wait') { if (p.x > B.x0 && p.x < B.x1 && p.y > fl - 0.5 && p.y < fl + 12) { b.st = 'intro'; b.t = 0; emit(w, 'bossIn', c, fl + 4, b.k); } return; }
  if (b.calm > 0) { b.calm -= dt; for (const q of b.parts) q.hot = 0; if (b.st !== 'intro') { b.st = 'idle'; b.t = 0; b.weak = 0; } home(w, b, B, dt); w.wind = 0; return; }
  b.t += dt; const A = b.parts[0], A2 = b.parts[1];
  if (b.st === 'intro') { home(w, b, B, dt); if (b.t > 1.4) next(w, b); return; }
  if (b.st === 'idle') { home(w, b, B, dt); if (b.t > 0.7) next(w, b); return; }
  if (b.st === 'open') {
    b.weak = 1; for (const q of b.parts) q.hot = 0;
    const hx = b.wx, hy = b.wy; if (p.vy < 0.5 && !p.dead && Math.abs(p.x - hx) < 1.25 && p.y < hy + 0.45 && p.y > hy - 0.75) {
      b.hp--; b.took++; b.weak = 0; b.flash = 0.5; p.vy = 17; p.cut = 1; p.g = p.pl = p.lad = -1; p.tuck = 0.3; w.score += 500; emit(w, 'bossHit', hx, hy, b.hp); b.st = 'idle'; b.t = -0.9; p.inv = Math.max(p.inv, 0.9);
      if (b.hp <= 0) { w.score += SCORE.boss; b.t = 0; w.H.length = 0; emit(w, 'bossDown', hx, hy, b.k); }
      else if (b.k === 'hobnail' && (b.hp === Math.round(b.max * 2 / 3) || b.hp === Math.round(b.max / 3))) { b.phase++; const G = w.s.G; G.forEach((g, i) => { if (g.st === 'shaky' && w.gone[i] < 0 && ((b.phase === 1 && g.x0 < c) || (b.phase === 2 && g.x0 > c))) { w.gone[i] = w.t; emit(w, 'collapse', (g.x0 + g.x1) / 2, g.y0, i); } }); }
    } else if (b.t > (b.k === 'hobnail' ? 2.6 : 3.0) * (w.brutal ? 0.75 : 1)) { b.st = 'idle'; b.t = 0; b.weak = 0; }
    return;
  }
  b.weak = 0; const open = (x, y) => { b.st = 'open'; b.t = 0; b.wx = x; b.wy = y; emit(w, 'bossOpen', x, y); };
  switch (b.pat) {
    case 'swipe': { // sweep along the floor, jump it
      const from = b.side > 0 ? B.x1 - 1.4 : B.x0 + 1.4, end = b.side > 0 ? B.x0 + 1.4 : B.x1 - 1.4;
      if (b.sub === 0) { A.hot = 0; if (to(A, from, fl + 1.0, 13, dt) && b.t > 0.9 * tl) { b.sub = 1; b.t = 0; emit(w, 'swipe', A.x, A.y); } } else if (b.sub === 1) { A.hot = 1; if (to(A, end, fl + 0.85, 9.2 * S, dt)) { b.sub = 2; b.t = 0; b.side *= -1; } } else { A.hot = 0; if (to(A, clamp(end, B.x0 + 4, B.x1 - 4), fl + 0.8, 8, dt)) open(A.x, A.y + 0.8); } break;
    }
    case 'slam': { if (b.sub < 100) { if (b.sub === 0) { A.hot = 0; to(A, clamp(p.x, B.x0 + 1.3, B.x1 - 1.3), fl + 5.6, 9 * S, dt); if (b.t > 1.1) { b.sub = 1; b.t = 0; emit(w, 'tell', A.x, A.y, 'slam'); } } else if (b.sub === 1) { if (b.t > 0.42 * tl) b.sub = 2; } else if (b.sub === 2) { A.hot = 1; if (to(A, A.x, fl + 0.8, 21, dt)) { waves(w, A.x, B); b.sub = 3; b.t = 0; } } else { A.hot = 0; if (b.t > 0.35) open(A.x, A.y + 0.8); } } break; }
    case 'dump': { if (b.sub === 0) { if (to(A, B.x1 - 1.5, fl + 7, 13, dt)) { b.sub = 1; b.t = 0; b.cols = 0; emit(w, 'tell', A.x, A.y, 'dump'); } } else if (b.sub === 1) { to(A, B.x0 + 1.5, fl + 7, 5.4 * S, dt); const n = Math.floor((B.x1 - 1.5 - A.x) / 1.55); if (n > b.cols) { b.cols = n; if (n % 4 !== 0) drop(w, 'coal', A.x, A.y - 0.6); } if (A.x <= B.x0 + 1.6) { b.sub = 2; b.t = 0; } } else { A.hot = 0; if (to(A, c, fl + 0.8, 10, dt)) open(A.x, A.y + 0.8); } break; }
    case 'triple': { if (b.sub % 3 === 0) { A.hot = 0; to(A, clamp(p.x + (w.brutal ? p.vx * 0.3 : 0), B.x0 + 1.2, B.x1 - 1.2), fl + 5.4, 8.5 * S, dt); if (b.t > (b.sub ? 0.75 : 1.1)) { b.sub++; b.t = 0; emit(w, 'tell', A.x, A.y, 'slam'); } } else if (b.sub % 3 === 1) { if (b.t > 0.4 * tl) { b.sub++; } } else { A.hot = 1; if (to(A, A.x, fl + 1.0, 22, dt)) { waves(w, A.x, B, 6.5); A.hot = 0; b.t = 0; b.sub++; if (b.sub >= 9) open(A.x, A.y + 1.0); } } break; }
    case 'march': { const d = b.side; if (b.sub === 0) { if (to(A, d > 0 ? B.x0 + 1.4 : B.x1 - 1.4, fl + 5, 14, dt) && b.t > 0.8 * tl) { b.sub = 1; b.t = 0; b.tx = A.x; } } else { const k = b.sub - 1, cyc = 0.78 / S; const u = b.t / cyc; if (u < 0.55) { A.hot = 0; to(A, b.tx, fl + 4.4, 16, dt); } else if (u < 1) { A.hot = 1; to(A, b.tx, fl + 1.0, 20, dt); } else { emit(w, 'slam', A.x, fl); b.t = 0; b.sub++; b.tx += d * 2.7; if (b.tx < B.x0 + 1 || b.tx > B.x1 - 1) { A.hot = 0; b.side *= -1; open(A.x, A.y + 1.0); } } } break; }
    case 'quake': { if (b.sub === 0) { A.hot = 0; if (to(A, c, fl + 7.5, 12, dt) && b.t > 0.7) { b.sub = 1; b.t = 0; } } else if (b.sub <= 3) { if (b.t > 0.95 / Math.min(1.15, S)) { b.t = 0; const n = Math.floor((B.x1 - B.x0) / 1.9), safe = (b.n * 3 + b.sub * 4) % (n - 1); for (let i = 0; i < n; i++) if (i !== safe && i !== safe + 1) drop(w, 'brick', B.x0 + 1 + i * 1.9, fl + 9 + (i % 2) * 0.4); emit(w, 'slam', c, fl + 8); b.sub++; } } else if (b.t > 0.9) { A.hot = 1; if (to(A, c, fl + 1, 20, dt)) { waves(w, A.x, B, 6.5); A.hot = 0; open(A.x, A.y + 1); } } break; }
    case 'swing': { // pendulums from both sides
      if (b.sub === 0) { A.hot = A2.hot = 0; to(A, B.x0 + 1, fl + 4.2, 12, dt); to(A2, B.x1 - 1, fl + 4.2, 12, dt); if (b.t > 1.1 * tl) { b.sub = 1; b.t = 0; emit(w, 'swipe', c, fl + 3); } }
      else if (b.sub === 1) { const W = (B.x1 - B.x0) / 2 - 1, Tt = 2.5 / S, u = b.t / Tt; const f = (q, a) => { q.x = c + W * Math.cos(a) * -1; q.y = fl + 0.9 + 3.3 * Math.cos(a) * Math.cos(a); }; f(A, Math.min(u, 2) * Math.PI); f(A2, Math.PI + Math.max(0, Math.min(u - 0.5, 2)) * Math.PI); A.hot = A2.hot = 1; if (u > 2.5) { A.hot = A2.hot = 0; b.sub = 2; } }
      else { const q = b.n % 2 ? A2 : A; if (to(q, clamp(q.x, B.x0 + 4, B.x1 - 4), fl + 0.75, 10, dt)) open(q.x, q.y + 0.75); } break;
    }
    case 'scissor': { if (b.sub === 0) { A.hot = A2.hot = 0; to(A, B.x0 + 0.9, fl + 0.85, 12, dt); to(A2, B.x1 - 0.9, fl + 0.85, 12, dt); if (b.t > 1.2 * tl) { b.sub = 1; b.t = 0; emit(w, 'swipe', c, fl + 1); } } else if (b.sub === 1) { A.hot = A2.hot = 1; const a = to(A, c - 0.75, fl + 0.85, 6.4 * S, dt), d = to(A2, c + 0.75, fl + 0.85, 6.4 * S, dt); if (a && d) { b.sub = 2; b.t = 0; emit(w, 'slam', c, fl + 0.8); } } else { A.hot = A2.hot = 0; if (b.t > 0.3) open(c, fl + 1.6); } break; }
    case 'crates': { if (b.sub < 8) { const q = b.sub % 4 < 2 ? A : A2, o = q === A ? A2 : A; to(o, o === A ? B.x0 + 1.5 : B.x1 - 1.5, fl + 7, 9, dt); q.hot = o.hot = 0; if (b.sub % 2 === 0) { to(q, clamp(p.x + p.vx * (w.brutal ? 0.4 : 0.15), B.x0 + 1, B.x1 - 1), fl + 6.6, 12 * S, dt); if (b.t > 0.85) { b.sub++; b.t = 0; emit(w, 'tell', q.x, q.y, 'crate'); } } else if (b.t > 0.35 * tl) { drop(w, 'crate', q.x, q.y - 0.8); b.sub++; b.t = 0; } } else { const q = A; if (to(q, c, fl + 0.75, 10, dt)) open(q.x, q.y + 0.75); } break; }
    case 'chords': { const n = 8, cw = (B.x1 - B.x0) / n; if (b.sub >= 4) { if (b.t > 0.5) { b.cols = 0; open(A.x, A.y + 0.75); } break; } const u = b.t; if (u === dt || !b.cols) { const pick = [0b10110101, 0b01011010, 0b11001101, 0b00110110, 0b10011011, 0b01101001][(b.n + b.sub * 2) % 6]; b.cols = pick; emit(w, 'tell', c, fl, 'pipes'); } b.fire = u > 0.85 * tl ? 1 : 0; if (b.fire) { for (let i = 0; i < n; i++) if ((b.cols >> i) & 1) { const x = B.x0 + (i + 0.5) * cw; if (Math.abs(p.x - x) < cw / 2 - 0.1 && p.y < fl + 5 && p.y > fl - 0.5) hurt(w, 'steam', x - p.face); } if (!b.blew) { b.blew = 1; emit(w, 'chord', c, fl, b.sub); } } if (u > 0.85 * tl + 0.55) { b.sub++; b.t = 0; b.cols = 0; b.fire = 0; b.blew = 0; } break; }
    case 'volley': { if (b.sub >= 7) { if (b.t > 1.1) open(A.x, A.y + 0.75); break; } if (b.t > 0.62 / S) { b.t = 0; const s = b.sub % 2 ? 1 : -1, hi = (b.sub * 5 + b.n) % 3 === 0; w.H.push({ k: 'shot', it: 'rivet', x: s > 0 ? B.x0 + 0.3 : B.x1 - 0.3, y: fl + (hi ? 1.3 : 0.45), vx: s * 8.4 * S, vy: 0, gr: 0, r: 0.16, life: 0, max: (B.x1 - B.x0) / (8.4 * S) }); emit(w, 'shot', s > 0 ? B.x0 : B.x1, fl + 1); b.sub++; } break; }
    case 'bellows': { if (b.sub === 0) { if (b.t > 0.8 * tl) { b.sub = 1; b.t = 0; emit(w, 'gust', c, fl + 2, 1); } } else { w.wind = clamp(c - p.x, -1, 1) * 2.6; A.hot = 1; const k = Math.floor(b.t / 1.05); if (k >= b.sub && k < 4) { b.sub++; const s = k % 2 ? 1 : -1; waves(w, s > 0 ? B.x0 + 0.5 : B.x1 - 0.5, B, 6.2, s); } if (b.t > 4.8) { A.hot = 0; w.wind = 0; open(A.x, A.y + 0.75); } } break; }
    case 'ball': { A2.hot = 0; const W = (B.x1 - B.x0) / 2 + 1; if (b.sub < 2) to(A2, c, fl + 9, 8, dt); if (b.sub === 0) { A.hot = 0; if (to(A, c + b.side * W, fl + 6.5, 13, dt) && b.t > 0.8 * tl) { b.sub = 1; b.t = 0; emit(w, 'swipe', A.x, A.y); } } else if (b.sub === 1) { A.hot = 1; const Tt = 1.75 / S, u = Math.min(b.t / Tt, 2), a = u * Math.PI; A.x = c + b.side * W * Math.cos(a); A.y = fl + 1.15 + 5.35 * Math.cos(a) * Math.cos(a); if (b.t >= Tt * 2) { A.hot = 0; b.sub = 2; } } else { const x = c + ((b.n % 3) - 1) * 2.2; if (to(A2, x, fl + 0.8, 13, dt)) { b.side *= -1; open(A2.x, A2.y + 0.8); } } break; }
    case 'claw': { to(A, B.x1 + 3, fl + 8, 10, dt); A.hot = 0; const a = B.x0 + 1.4, z = B.x1 - 1.4; if (b.sub % 3 === 0) { A2.hot = 0; to(A2, clamp(p.x, a, z), fl + 5.6, 9.5 * S, dt); if (b.t > (b.sub ? 0.7 : 1)) { b.sub++; b.t = 0; emit(w, 'tell', A2.x, A2.y, 'slam'); } } else if (b.sub % 3 === 1) { if (b.t > 0.4 * tl) b.sub++; } else { A2.hot = 1; if (to(A2, A2.x, fl + 0.8, 22, dt)) { waves(w, A2.x, B, 6.8); A2.hot = 0; b.sub++; b.t = 0; if (b.sub >= 6) open(A2.x, A2.y + 0.8); } } break; }
    case 'spools': { A.hot = A2.hot = 0; to(A, B.x1 + 3, fl + 8, 10, dt); if (b.sub < 5) { to(A2, b.sub % 2 ? B.x0 + 1.2 : B.x1 - 1.2, fl + 6.5, 17, dt); if (b.t > 0.95 / S) { b.t = 0; roll(w, 'spool', A2.x, A2.y - 0.8, b.sub % 2 ? 1 : -1, 5.2); b.sub++; } } else if (b.t > 1.4) { if (to(A2, c, fl + 0.8, 11, dt)) open(A2.x, A2.y + 0.8); } break; }
  }
}
function home(w, b, B, dt) {
  const c = (B.x0 + B.x1) / 2, fl = B.y, A = b.parts[0], A2 = b.parts[1]; for (const q of b.parts) q.hot = 0;
  if (b.k === 'gobbler') to(A, b.side > 0 ? B.x1 - 2.5 : B.x0 + 2.5, fl + 5.5, 7, dt); if (b.k === 'thumper') to(A, A.x, fl + 5.4, 6, dt);
  if (b.k === 'twins') { to(A, B.x0 + 3, fl + 5.5, 7, dt); to(A2, B.x1 - 3, fl + 5.5, 7, dt); } if (b.k === 'hobnail') { to(A, B.x1 + 2, fl + 7.5, 8, dt); to(A2, c, fl + 8, 9, dt); }
}
function next(w, b) { const P = BOSS[b.k].pats, n = Math.min(P.length, 1 + b.took); b.pat = b.n < 1 ? P[0] : b.took > 0 && b.justHit !== b.took ? P[Math.min(P.length - 1, b.took)] : P[(b.n * 2 + b.took) % n]; b.justHit = b.took; b.n++; b.sub = 0; b.t = 0; b.cols = 0; b.blew = 0; b.st = 'act'; emit(w, 'bossAct', b.parts[0].x, b.parts[0].y, b.pat); }
export function bossHits(w) { const b = w.boss, p = w.p; if (!b || b.hp <= 0) return; for (const q of b.parts) if (q.hot && p.x + T.halfW * 0.7 > q.x - q.hw * 0.88 && p.x - T.halfW * 0.7 < q.x + q.hw * 0.88 && p.y + 0.12 < q.y + q.hh * 0.85 && p.y + (p.duck ? T.duckTall : T.tall) - 0.1 > q.y - q.hh * 0.9) hurt(w, q.n, q.x); }
