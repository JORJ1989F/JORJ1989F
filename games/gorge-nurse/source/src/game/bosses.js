// Gorge Nurse. Produced by Jack Orville Rose Jr
// Five giants. They are patients, not monsters: dodge what they do in fright, then treat the sore spot three times.
import { clamp, lerp, sgn } from '../core/util.js'; import { T } from '../data/tuning.js';
const { sin, cos, PI, abs, max, min, hypot } = Math;
const PLAN = { // what each one does before it tires. A new habit joins after every treatment
  tangle: [['drop', 'lunge'], ['drop', 'sweep', 'lunge'], ['drop', 'drop', 'sweep', 'lunge2', 'lunge']],
  silt: [['charge'], ['bubbles', 'charge'], ['gulp', 'bubbles', 'charge2', 'charge']],
  roll: [['roll', 'dizzy'], ['bounce', 'roll', 'dizzy'], ['quake', 'bounce', 'roll', 'bounce', 'dizzy']],
  soot: [['sparks', 'dive'], ['gust', 'dive'], ['sparks', 'gust', 'dive2', 'dive']],
  flood: [['wave', 'bump'], ['wave', 'bump2', 'bump'], ['wave2', 'bump2', 'wave', 'bump']] };
export const NAMES = { tangle: 'Old Tangle', silt: 'Lady Silt', roll: 'Grandfather Roll', soot: 'Madame Soot', flood: 'Mother Flood' };
export function makeBoss(B, W, old) { // a fall gives you a breath, but the treatment you have given still counts
  const n = old?.n || 0; return { t: B.t, x0: B.x0, x1: B.x1, y: B.y, bx: B.x0 - 6, by: B.y + 4, f: 1, n, st: old?.cured ? 'well' : 'rest', tm: 0, sub: 0, k: 0, sore: null, cured: !!old?.cured, on: false, side: 1, tx: 0, ty: 0, ang: 0, wake: !!old, need: 3 };
}
const go = (b, st) => { b.st = st; b.tm = 0; b.sub = 0; };
export function hitBoss(W, b, x0, x1, y0, y1) {
  if (!b.sore || b.cured || b.st !== 'open') return; const s = b.sore; if (s.x + s.r < x0 || s.x - s.r > x1 || s.y + s.r < y0 || s.y - s.r > y1) return;
  b.n++; b.sore = null; W.add(1000 * b.n, s.x, s.y); W.h.inv = max(W.h.inv, 1.2); W.say('treat', s.x, s.y, b.n); if (b.n >= b.need) { b.cured = true; go(b, 'well'); W.hold = true; W.shots.length = 0; W.pull = null; W.say('cured', b.bx, b.by); } else go(b, 'ouch');
}
const body = (W, b, w, h, ox = 0, oy = 0) => { const H = W.h; if (H.inv <= 0 && abs(H.x - b.bx - ox) < w + T.w && H.y < b.by + oy + h && H.y + (H.duck ? T.hd : T.h) > b.by + oy - h) W.hurt(H.x < b.bx + ox ? -1 : 1, 1, b.t); };
export function stepBoss(W, b, dt) {
  const h = W.h, D = W.D, R = D.rate, tell = D.tell; b.tm += dt; W.pull = null; const X = (b.x0 + b.x1) / 2, HW = (b.x1 - b.x0) / 2;
  if (!b.on) { if (h.x > b.x0 + 2.5) { b.on = true; go(b, b.wake ? 'pick' : 'intro'); W.say('boss', b.bx, b.by); } else return; }
  if (b.cured) { calm(W, b, dt); if (!W.L.after && b.tm > 3.4) W.win(); return; }
  if (b.st === 'intro') { if (b.tm > 1.8) go(b, 'pick'); hover(W, b, dt); return; }
  if (b.st === 'ouch') { if (b.tm > 1.3) go(b, 'pick'); hover(W, b, dt); return; }
  if (b.st === 'pick') { const p = PLAN[b.t][min(2, b.n)]; if (b.tm > (D.smart ? 0.35 : 0.7)) { go(b, p[b.k % p.length]); b.k++; b.side = h.x < X ? 1 : -1; if (D.smart && b.k % 2) b.side *= -1; b.tx = h.x; b.ty = h.y; } hover(W, b, dt); return; }
  if (b.st === 'open') { rest(W, b); if (b.tm > (b.n > 1 ? 2.5 : 2.9) * (0.7 + 0.3 * tell)) { b.sore = null; go(b, 'pick'); } return; }
  ({ tangle, silt, roll, soot, flood })[b.t](W, b, dt, { h, D, R, tell, X, HW });
}
const open = (W, b) => { go(b, 'open'); W.say('open', b.bx, b.by); };
function hover(W, b, dt) { const X = (b.x0 + b.x1) / 2, k = 1 - Math.exp(-dt * 3); let x = b.bx, y = b.by; if (b.t === 'tangle') { x = X + sin(W.t * 0.6) * 5; y = b.y + 9.5 + sin(W.t) * 0.5; } if (b.t === 'silt') { x = b.bx < X ? b.x0 + 2.5 : b.x1 - 2.5; y = b.y - 5 + sin(W.t * 1.3); b.f = b.bx < X ? 1 : -1; } if (b.t === 'soot') { x = X + sin(W.t * 0.9) * 7; y = b.y + 8 + sin(W.t * 1.7) * 0.6; b.f = sgn(W.h.x - b.bx) || 1; } if (b.t === 'roll') { y = W.L.top(b.bx, b.y + 9) + 1.15; b.ang *= 0.94; b.f = sgn(W.h.x - b.bx) || 1; } if (b.t === 'flood') { x = X; y = b.y - 5.2; } b.bx += (x - b.bx) * k; b.by += (y - b.by) * (b.t === 'roll' ? 1 : k); }
function rest(W, b) { const s = sin(W.t * 6) * 0.05; if (b.t === 'tangle') b.sore = { x: b.bx - b.f * 0.2, y: b.by + 0.3, r: 1.15 }; if (b.t === 'silt') b.sore = { x: b.bx + b.f * 1.3, y: b.by + s, r: 1.35 }; if (b.t === 'roll') b.sore = { x: b.bx, y: b.by, r: 1.5 }; if (b.t === 'soot') b.sore = { x: b.bx - b.f * 0.3, y: b.by + 0.4, r: 1.35 }; if (b.t === 'flood') b.sore = { x: b.bx, y: b.y + 0.9, r: 1.6 }; }
function calm(W, b, dt) { const X = (b.x0 + b.x1) / 2, k = 1 - Math.exp(-dt * 1.6); if (b.t === 'tangle') { b.bx += (X - b.bx) * k; b.by += (b.y + 3.4 - b.by) * k; } if (b.t === 'silt') { b.by += (b.y - 3 + sin(W.t) * 0.3 - b.by) * k; } if (b.t === 'soot') { b.by += (W.L.top(b.bx, b.y + 4) + 1.6 - b.by) * k; } if (b.t === 'flood') { b.by += (b.y - 1.2 - b.by) * k; b.bx += (X - b.bx) * k; } if (b.t === 'roll') b.ang *= 0.94; }
// ---------- the python in the branches
function tangle(W, b, dt, { h, R, tell }) {
  const row = b.y + 0.75; if (b.st === 'drop') { if (!b.sub) { b.sub = 1; b.tx = clamp(h.x + h.vx * (W.D.smart ? 0.35 : 0), b.x0 + 1, b.x1 - 1); W.say('rustle', b.tx, b.y + 7); } if (b.sub === 1) { b.bx = b.tx; b.by = b.y + 9.5 - min(1, b.tm * 2) * 1.2; b.f = 0; if (b.tm > 0.95 * tell) { b.sub = 2; b.tm = 0; W.say('hiss', b.bx, b.by); } } else if (b.sub === 2) { b.by = max(b.y + 0.7, b.by - 24 * R * dt); body(W, b, 0.75, 0.8); if (b.by <= b.y + 0.71) { b.sub = 3; b.tm = 0; W.say('slam', b.bx, b.y); } } else { if (b.tm < 0.35) body(W, b, 0.75, 0.8); else b.by += 14 * dt; if (b.tm > 1) go(b, 'pick'); } }
  else if (b.st === 'sweep') { const s = b.side; if (!b.sub) { b.sub = 1; W.say('rustle', X0(b, s), b.y + 3); } b.by = b.y + 2.55; b.f = 2; if (b.sub === 1) { b.bx = s > 0 ? b.x0 - 1.5 : b.x1 + 1.5; if (b.tm > 1 * tell) { b.sub = 2; W.say('swoop', b.bx, b.by); } } else { b.bx += s * 15 * R * dt; body(W, b, 1, 0.75); if (s > 0 ? b.bx > b.x1 + 4 : b.bx < b.x0 - 4) go(b, 'pick'); } }
  else { const s = b.side; b.by = row; b.f = s; if (!b.sub) { b.sub = 1; W.say('hiss', X0(b, s), row); } if (b.sub === 1) { b.bx = (s > 0 ? b.x0 - 2.4 : b.x1 + 2.4) + s * min(1, b.tm * 3) * 1.6; if (b.tm > 0.95 * tell) { b.sub = 2; W.say('swoop', b.bx, row); } } else { b.bx += s * 16.5 * R * dt; body(W, b, 1.1, 0.7); const end = s > 0 ? b.x1 - 2.6 : b.x0 + 2.6; if ((b.bx - end) * s > 0) { b.bx = end; W.say('slam', b.bx, b.y); if (b.st === 'lunge2') go(b, 'pick'); else open(W, b); } } }
}
const X0 = (b, s) => s > 0 ? b.x0 : b.x1;
// ---------- the catfish on the river bed
function silt(W, b, dt, { h, R, tell }) {
  if (b.st === 'bubbles') { hover(W, b, dt); if (b.tm > 0.7 * tell + b.sub * 0.34 && b.sub < 6) { const a = Math.atan2(h.y + 0.6 - b.by, h.x - b.bx) + (b.sub % 3 - 1) * 0.32; W.shots.push({ x: b.bx + b.f * 2, y: b.by, vx: cos(a) * 5.4 * R, vy: sin(a) * 5.4 * R, r: 0.42, life: 5, k: 'bubble', solid: false }); b.sub++; W.say('blub', b.bx, b.by); } if (b.tm > 3.4) go(b, 'pick'); }
  else if (b.st === 'gulp') { hover(W, b, dt); if (b.tm > 0.8 * tell) { if (!b.sub) { b.sub = 1; W.say('gulp', b.bx, b.by); } const dx = b.bx + b.f * 1.6 - h.x, dy = b.by - h.y - 0.6, d = max(1, hypot(dx, dy)); W.pull = [dx / d * 5.6, dy / d * 4.4]; body(W, b, 2.1, 1); } if (b.tm > 3) { go(b, 'pick'); W.pull = null; } }
  else { const s = b.bx < (b.x0 + b.x1) / 2 ? 1 : -1; if (!b.sub) { b.sub = 1; b.side = s; W.say('tell', b.bx, b.by); } b.f = b.side; if (b.sub === 1) { const k = 1 - Math.exp(-dt * 5); b.bx += ((b.side > 0 ? b.x0 + 1.6 : b.x1 - 1.6) - b.bx) * k; if (b.tm < 0.85 * tell) b.by += (clamp(h.y + 0.6, b.y - 11, b.y - 0.8) - b.by) * k; if (b.tm > 1.15 * tell) { b.sub = 2; W.say('charge', b.bx, b.by); } } else { b.bx += b.side * 15.5 * R * dt; body(W, b, 2, 0.95); const end = b.side > 0 ? b.x1 - 1.8 : b.x0 + 1.8; if ((b.bx - end) * b.side > 0) { b.bx = end; W.say('slam', b.bx, b.by); if (b.st === 'charge2') go(b, 'pick'); else { b.f = -b.side; open(W, b); } } } }
}
// ---------- the pangolin in the valley
function roll(W, b, dt, { h, R, tell, X }) {
  const top = (x) => W.L.top(x, b.y + 12); const r = 1.15; if (b.st === 'dizzy') { b.bx += (clamp(b.bx, b.x0 + 5, b.x1 - 5) - b.bx) * 3 * dt; b.by = top(b.bx) + r; b.ang *= 0.93; if (b.tm > 0.5) open(W, b); return; }
  if (b.st === 'quake') { b.by = top(b.bx) + r + (b.sub < 3 ? abs(sin(b.tm * 5)) * 1.2 : 0); if (b.tm > 0.63 * (b.sub + 1) && b.sub < 6) { b.sub++; const x = b.sub % 2 ? h.x : b.x0 + 3 + ((b.sub * 7.3 + W.t * 3) % (b.x1 - b.x0 - 6)); W.shots.push({ x, y: b.y + 12, vx: 0, vy: 0, g: 16, r: 0.5, life: 4, k: 'rock' }); W.say('rumble', x, b.y); } if (b.tm > 4.4) go(b, 'pick'); return; }
  if (!b.sub) { b.sub = 1; b.side = b.bx < X ? 1 : -1; W.say('curl', b.bx, b.by); } const s = b.side; b.f = s; if (b.sub === 1) { b.by = top(b.bx) + r; b.ang -= s * min(18, b.tm * 24) * dt; if (b.tm > 0.95 * tell) { b.sub = 2; b.tm = 0; b.ox = b.bx; W.say('charge', b.bx, b.by); } return; }
  const v = (b.st === 'bounce' ? 8.4 : 10.2) * R; b.bx += s * v * dt; b.ang -= s * v / r * dt; const g = top(b.bx) + r; if (b.st === 'bounce') { const u = abs(b.bx - b.ox) / 8.5, p = abs(sin(PI * u)); if (p < (b.lp ?? 1) === false && b.fallng) { b.fallng = false; W.say('slam', b.bx, g - r); } else if (p < (b.lp ?? 0)) b.fallng = true; b.lp = p; b.by = g + p * 4.4; } else b.by = g; body(W, b, 0.9, 0.95); const end = s > 0 ? b.x1 - 2 : b.x0 + 2; if ((b.bx - end) * s > 0) { b.bx = end; W.say('thud', b.bx, b.by); go(b, 'pick'); }
}
// ---------- the stork over the embers
function soot(W, b, dt, { h, R, tell, X }) {
  if (b.st === 'sparks') { if (!b.sub) { b.sub = 1; b.side = b.bx < X ? 1 : -1; } const tx = b.side > 0 ? b.x0 : b.x1; b.f = b.side; if (b.tm < 0.8) { b.bx += (tx - b.bx) * 5 * dt; b.by += (b.y + 8.2 - b.by) * 4 * dt; } else { b.bx += b.side * 8.5 * R * dt; if (b.tm > 0.8 + b.sub * 0.36 / R) { b.sub++; W.shots.push({ x: b.bx, y: b.by - 1, vx: 0, vy: -1, g: 9, r: 0.32, life: 4, k: 'spark' }); W.say('spit', b.bx, b.by); } if (b.side > 0 ? b.bx > b.x1 : b.bx < b.x0) go(b, 'pick'); } }
  else if (b.st === 'gust') { if (!b.sub) { b.sub = 1; b.side = h.x < X ? -1 : 1; W.say('tell', b.bx, b.by); } const tx = b.side > 0 ? b.x0 - 0.5 : b.x1 + 0.5; b.f = b.side; const k = 1 - Math.exp(-dt * 4); b.bx += (tx - b.bx) * k; b.by += (b.y + 3.2 - b.by) * k; if (b.tm > 1.1 * tell) { if (b.sub === 1) W.say('gust', b.bx, b.by); if (h.st === 'run') h.vx += b.side * (h.on ? 17 : 24) * dt * (h.duck ? 0.25 : 1); if (b.tm > 1.1 * tell + (b.sub - 1) * 0.62) { b.sub++; W.shots.push({ x: b.bx + b.side, y: b.y + (b.sub % 2 ? 0.45 : 1.3), vx: b.side * 9 * R, vy: 0, r: 0.26, life: 3.4, k: 'spark', solid: false }); } } if (b.tm > 4.4) go(b, 'pick'); }
  else { if (!b.sub) { b.sub = 1; } if (b.sub === 1) { const k = 1 - Math.exp(-dt * 7); if (b.tm < 0.9 * tell) { b.tx = clamp(h.x + h.vx * (W.D.smart ? 0.25 : 0), b.x0 + 1, b.x1 - 1); b.bx += (b.tx - b.f * 1 - b.bx) * k; } b.f = sgn(h.x - b.bx) || b.f; b.by += (b.y + 7 - b.by) * k; if (b.tm > 1.15 * tell) { b.sub = 2; W.say('dive', b.bx, b.by); } } else { b.by -= 23 * R * dt; body(W, b, 0.85, 1.1, 0, -0.4); const g = max(b.y, W.L.top(b.bx, b.y + 5)) + 1.5; if (b.by <= g) { b.by = g; W.say('slam', b.bx, g - 1.5); if (b.st === 'dive2') go(b, 'pick'); else open(W, b); } } }
}
// ---------- the hippo under the village
function flood(W, b, dt, { h, R, tell }) {
  if (b.st === 'wave' || b.st === 'wave2') { if (!b.sub) { b.sub = 1; b.side = h.x < (b.x0 + b.x1) / 2 ? -1 : 1; W.say('roar', X0(b, b.side), b.y); } const x = b.side > 0 ? b.x0 - 1.5 : b.x1 + 1.5, k = 1 - Math.exp(-dt * 4); b.f = b.side; b.bx += (x - b.bx) * k; b.by += (b.y + 0.2 - b.by) * k; const n = b.st === 'wave2' ? 4 : 2 + b.n; if (b.tm > 1.1 * tell + (b.sub - 1) * 0.95 && b.sub <= n) { const hi = b.n > 0 && b.sub % 3 === 0; W.shots.push({ x: b.bx + b.side * 1.6, y: b.y + (hi ? 1.55 : 0.42), vx: b.side * 8 * R, vy: 0, r: hi ? 0.5 : 0.55, life: 4, k: hi ? 'high' : 'wave', solid: false, cut: false }); b.sub++; W.say('wave', b.bx, b.y); } if (b.tm > 1.4 * tell + n * 0.95 + 0.6) go(b, 'pick'); }
  else { const k = 1 - Math.exp(-dt * 6); if (!b.sub) { b.sub = 1; W.say('bubble', h.x, b.y - 0.3); } if (b.sub === 1) { if (b.tm < 0.8 * tell) b.tx = clamp(h.x + h.vx * (W.D.smart ? 0.4 : 0), b.x0 + 1.5, b.x1 - 1.5); b.bx += (b.tx - b.bx) * k; b.by += (b.y - 3.4 - b.by) * k; b.f = sgn(h.x - b.bx) || 1; if (b.tm > 1.2 * tell) { b.sub = 2; b.tm = 0; W.say('burst', b.bx, b.y); } } else { b.by = min(b.y + 0.5, b.by + 26 * R * dt); if (b.tm < 0.5) body(W, b, 1.15, 1.3); if (b.tm > 0.75) { if (b.st === 'bump2') go(b, 'pick'); else open(W, b); } } }
}
