// Ironbeam Rescue - Produced by Jack Orville Rose Jr
// The whole game world as plain data and one step function. No drawing, no clock, no randomness outside the seed.
import { DT, T, DIFF, SHIFTS, SCORE } from '../data/tuning.js';
import { bossInit, bossStep, bossPlatforms, bossHits } from './bosses.js';

export const IN = { L: 1, R: 2, U: 4, D: 8, J: 16 };
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const rnd = (w) => hash(w.seed, ++w.rc);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const mod = (a, n) => ((a % n) + n) % n;

// ---------- level preparation (static, shared by every clone) ----------
export function prep(L) {
  if (L._p) return L._p;
  const G = (L.g || []).map((a) => {
    const [x0, y0, x1, y1, st = 'beam', v = 0] = a;
    return { x0, y0, x1, y1, st, v, k: (y1 - y0) / (x1 - x0 || 1), solid: -1 };
  });
  const S = (L.s || []).map(([x0, y0, x1, y1, st = 'crate']) => ({ x0, y0, x1, y1, st }));
  S.forEach((s, i) => G.push({ x0: s.x0, y0: s.y1, x1: s.x1, y1: s.y1, st: s.st, v: 0, k: 0, solid: i }));
  const M = [], A = [];
  for (const m of L.m || []) {
    if (m.k === 'loop') for (let i = 0; i < m.n; i++) { M.push({ ...m, i, w: m.w || 2 }); }
    else if (m.k === 'pair') { M.push({ ...m, side: 0 }, { ...m, side: 1 }); }
    else if (m.k === 'awn') A.push(m);
    else M.push(m);
  }
  const lad = (L.l || []).map(([x, y0, y1]) => ({ x, y0, y1 }));
  const R = [];
  for (const r of L.r || []) {
    const [x0, y0, x1, y1, n, arc = 0] = r;
    for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) : 0; R.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * arc]); }
  }
  const p = { L, G, S, M, A, lad, R, haz: L.h || [], timed: (L.m || []).some((m) => m.k !== 'awn' && m.k !== 'drop') || !!L.wind };
  Object.defineProperty(L, '_p', { value: p, enumerable: false });
  return p;
}
export const surf = (g, x) => (g.k ? g.y0 + (clamp(x, g.x0, g.x1) - g.x0) * g.k : g.y0);

const DEFAULTS = { diff: 'normal', shift: 0, seed: 1, assist: {}, empty: false, lives: null, rivets: 0 };
export function makeWorld(L, o = {}) {
  o = { ...DEFAULTS, ...o };
  const s = prep(L), D = DIFF[o.diff], sh = SHIFTS[o.shift] || SHIFTS[0];
  const w = {
    s, L, t: 0, seed: o.seed, rc: 0, diff: o.diff, shift: o.shift, spd: D.spd * sh.spd, tell: D.tell, gap: D.gap * sh.gap, brutal: D.brutal, assist: o.assist, empty: o.empty,
    p: { x: L.start[0], y: L.start[1], vx: 0, vy: 0, face: 1, g: -1, pl: -1, coy: 0, buf: 0, lad: -1, lock: 0, duck: 0, held: 0, cut: 0, dead: 0, inv: 0.5, hat: o.assist.hat ? 1 : 0, glide: 0, mag: 0, air: 0, drop: 0, jumps: 0, tuck: 0 },
    lives: o.lives ?? D.lives, rivets: o.rivets, score: 0, bonus: L.time || 90, whistle: 0, freeze: 0,
    got: new Uint8Array(s.R.length), sec: [0, 0, 0], fav: 0, joints: new Uint8Array((L.j || []).length), pw: new Uint8Array((L.p || []).length),
    cp: -1, state: 'play', deaths: 0, hits: 0, P: [], H: [], E: [], gone: new Float32Array(s.G.length).fill(-1), dropT: new Float32Array(s.M.length), pair: new Float32Array(s.M.length),
    sp: new Float32Array(s.haz.length), chase: null, wind: 0, boss: null, ev: [], quiet: false, bolt: null, clearT: 0,
  };
  s.M.forEach((m) => w.P.push({ x0: 0, x1: 0, y: 0, dx: 0, dy: 0, on: 1, warn: 0 }));
  platforms(w, 0); w.P.forEach((q) => { q.dx = q.dy = 0; });
  (L.e || []).forEach(([k, x, y, q = {}], i) => { if (!o.empty || k === 'trolley') w.E.push(spawnEnemy(w, k, x, y, q, i)); });
  if (!o.empty) {
    if (L.boss) bossInit(w, D.bossHp);
  }
  s.haz.forEach((h, i) => { w.sp[i] = h.p || 0; });
  return w;
}
export function clone(w) {
  const c = { ...w, p: { ...w.p }, got: w.got.slice(), sec: w.sec.slice(), joints: w.joints.slice(), pw: w.pw.slice(), gone: w.gone.slice(), dropT: w.dropT.slice(), pair: w.pair.slice(), sp: w.sp.slice(), ev: [], quiet: true };
  c.P = w.P.map((o) => ({ ...o })); c.H = w.H.map((o) => ({ ...o })); c.E = w.E.map((o) => ({ ...o }));
  if (w.chase) c.chase = { ...w.chase }; if (w.boss) c.boss = { ...w.boss, parts: w.boss.parts.map((o) => ({ ...o })) }; if (w.bolt) c.bolt = { ...w.bolt };
  return c;
}
export const emit = (w, k, x, y, a) => { if (!w.quiet) w.ev.push([k, x, y, a]); };

// ---------- moving platforms: mostly pure functions of time ----------
function platforms(w, dt) {
  const { M } = w.s, t = w.t;
  for (let i = 0; i < M.length; i++) {
    const m = M[i], q = w.P[i]; let x, y, wd = m.w || 2; q.warn = 0;
    const ox = q.x0, oy = q.y, on0 = q.on;
    switch (m.k) {
      case 'lift': { const f = 0.5 - 0.5 * Math.cos((2 * Math.PI * (t + (m.p || 0))) / m.T); x = m.x + (m.dx || 0) * f; y = m.y + (m.dy || 0) * f; break; }
      case 'loop': { const H = Math.abs(m.y1 - m.y0), u = mod(t * m.v + (m.i * H) / m.n + (m.p || 0), H); x = m.x; y = m.y1 > m.y0 ? m.y0 + u : m.y0 - u; q.on = u > 0.25 && u < H - 0.25 ? 1 : 0; break; }
      case 'hook': { const a = m.A * Math.sin((2 * Math.PI * (t + (m.p || 0))) / m.T); x = m.x + m.R * Math.sin(a) - wd / 2; y = m.y - m.R * Math.cos(a); q.a = a; break; }
      case 'pair': { x = m.side ? m.x2 : m.x1; y = m.y + (m.side ? w.pair[i - 1] : -w.pair[i]); break; }
      case 'beat': { const u = mod(t + (m.p || 0), m.T); x = m.x0; wd = m.x1 - m.x0; y = m.y; q.on = u < m.on ? 1 : 0; q.warn = q.on && u > m.on - 0.5 ? 1 : 0; q.u = u; if (q.on !== on0) emit(w, q.on ? 'beatOn' : 'beatOff', x + wd / 2, y); break; }
      case 'drop': {
        x = m.x0; wd = m.x1 - m.x0; y = m.y; const s = w.dropT[i];
        if (s > 0) { const u = s + dt; w.dropT[i] = u; if (s < 0.5 && u >= 0.5) emit(w, 'dropFall', x + wd / 2, y); q.on = u < 0.5 ? 1 : 0; q.warn = q.on; if (u > 3.2) { w.dropT[i] = 0; q.on = 1; } q.u = u; } else { q.on = 1; q.u = 0; }
        break;
      }
      default: x = m.x0; y = m.y;
    }
    q.x0 = x; q.x1 = x + wd; q.y = y;
    if (m.k === 'loop' && Math.abs(y - oy) > 1) { q.dx = 0; q.dy = 0; } else { q.dx = x - ox; q.dy = y - oy; }
  }
  for (let i = 0; i < M.length; i += 1) {
    const m = M[i]; if (m.k !== 'pair' || m.side) continue;
    const on = w.p.pl === i ? 1 : w.p.pl === i + 1 ? -1 : 0, v = (m.v || 2.4) * dt;
    if (on) w.pair[i] = clamp(w.pair[i] + on * v, -m.d, m.d); else w.pair[i] -= clamp(w.pair[i], -v * 0.12, v * 0.12);
  }
  if (w.boss) bossPlatforms(w);
}

export function setTime(w, t) { for (const e of w.E) e.t += t - w.t; w.t = t; platforms(w, 0); platforms(w, 0); w.P.forEach((q) => { q.dx = q.dy = 0; }); }
// ---------- player ----------
export function playerBox(p) { return [p.x - T.halfW, p.y, p.x + T.halfW, p.y + (p.duck ? T.duckTall : T.tall)]; }
function stepPlayer(w, inp, dt) {
  const p = w.p, { G, S, lad, A } = w.s;
  let dir = (inp & IN.R ? 1 : 0) - (inp & IN.L ? 1 : 0); const up = inp & IN.U, dn = inp & IN.D, J = inp & IN.J;
  if (J && !p.held) p.buf = T.buffer; else p.buf = Math.max(0, p.buf - dt);
  const rel = !J && p.held; p.held = J ? 1 : 0;
  p.inv = Math.max(0, p.inv - dt); p.lock = Math.max(0, p.lock - dt); p.drop = Math.max(0, p.drop - dt); p.glide = Math.max(0, p.glide - dt); p.mag = Math.max(0, p.mag - dt); p.tuck = Math.max(0, p.tuck - dt);
  // ride what we stand on
  if (p.pl >= 0) { const q = w.P[p.pl]; if (!q || !q.on) { p.pl = -1; p.coy = T.coyote; } else { p.x += q.dx; p.y = q.y; } }
  // ladders
  if (p.lad >= 0) {
    const l = lad[p.lad]; p.vx = 0; p.x += clamp(l.x - p.x, -5 * dt, 5 * dt); p.duck = 0;
    if (p.buf > 0) {
      p.buf = 0; p.lad = -1; p.lock = 0.22; p.vy = dir ? T.ladderHop : 9; p.vx = dir * T.run; if (dir) p.face = dir; p.cut = 0; p.coy = 0; emit(w, 'jump', p.x, p.y); return;
    }
    const v = up ? T.climbUp : dn ? -T.climbDown : 0; p.y += v * dt; p.vy = v;
    if (p.y >= l.y1) { p.y = l.y1; p.lad = -1; p.vy = 0; p.lock = 0.1; land(w, p, true); } else if (p.y <= l.y0) { p.y = l.y0; if (dn) { p.lad = -1; p.vy = 0; land(w, p, true); } }
    return;
  }
  const grounded = p.g >= 0 || p.pl >= 0;
  if (!p.lock && up) {
    for (let i = 0; i < lad.length; i++) { const l = lad[i]; if (Math.abs(p.x - l.x) < T.ladderReach && p.y >= l.y0 - 0.4 && p.y < l.y1 - 0.12) { p.lad = i; p.g = p.pl = -1; p.vx = p.vy = 0; p.y = Math.max(p.y, l.y0); emit(w, 'grab', p.x, p.y); return; } }
  }
  if (!p.lock && dn && grounded) {
    for (let i = 0; i < lad.length; i++) { const l = lad[i]; if (Math.abs(p.x - l.x) < T.ladderReach && Math.abs(p.y - l.y1) < 0.25) { p.lad = i; p.g = p.pl = -1; p.vx = p.vy = 0; p.y = l.y1 - 0.1; emit(w, 'grab', p.x, p.y); return; } }
  }
  p.duck = grounded && dn ? 1 : 0; if (p.duck) dir = 0;
  if (dir) p.face = dir;
  // run
  const belt = p.g >= 0 ? G[p.g].v : 0, wd = w.wind * (grounded ? 0.25 : 1);
  const want = dir * T.run * (w.assist.slowRun ? 0.85 : 1) + wd, a = (grounded ? (dir ? T.accel : T.brake) : (dir ? T.airAccel : T.airBrake)) * dt;
  const keep = !grounded && dir && p.vx * dir > Math.abs(want); p.vx += clamp(want - p.vx, keep ? -5 * dt : -a, keep ? 5 * dt : a);
  // jump
  if (grounded) { p.coy = T.coyote; p.jumps = 0; } else p.coy = Math.max(0, p.coy - dt);
  if (p.buf > 0 && (p.coy > 0 || (w.assist.airJump && p.jumps < 1))) {
    if (p.coy <= 0) p.jumps++;
    if (dn && p.g >= 0 && G[p.g].solid < 0 && G[p.g].st !== 'ground' && G[p.g].st !== 'slab') { p.drop = 0.22; p.buf = 0; p.g = -1; p.coy = 0; p.y -= 0.05; }
    else { const q = p.pl >= 0 ? w.P[p.pl] : null; p.vy = T.v0 + (q && q.dy > 0 ? Math.min(6, q.dy / dt) : 0); if (belt) p.vx += belt * 0.6; if (q) p.vx += clamp(q.dx / dt, -4, 4) * 0.6; p.buf = 0; p.coy = 0; p.g = p.pl = -1; p.cut = 0; emit(w, 'jump', p.x, p.y); }
  }
  if (rel && p.vy > 0 && !p.cut && p.tuck <= 0) { p.vy *= T.cut; p.cut = 1; }
  // move x
  const px = p.x; p.x += (p.vx + (p.g >= 0 ? belt : 0)) * dt;
  const hgt = p.duck ? T.duckTall : T.tall;
  for (const s of S) if (p.x + T.halfW > s.x0 && p.x - T.halfW < s.x1 && p.y + T.stepUp < s.y1 && p.y + hgt > s.y0) {
    if (px <= s.x0) { p.x = s.x0 - T.halfW - 1e-4; if (p.vx > 0) p.vx = 0; } else if (px >= s.x1) { p.x = s.x1 + T.halfW + 1e-4; if (p.vx < 0) p.vx = 0; } else if (px < (s.x0 + s.x1) / 2) p.x = s.x0 - T.halfW - 1e-4; else p.x = s.x1 + T.halfW + 1e-4;
  }
  const [bx0, bx1] = w.L.w; if (p.x < bx0 + 0.4) { p.x = bx0 + 0.4; p.vx = Math.max(0, p.vx); } if (p.x > bx1 - 0.4) { p.x = bx1 - 0.4; p.vx = Math.min(0, p.vx); }
  // stay on the ground or fall
  if (p.g >= 0 || p.pl >= 0) {
    let best = -1, by = -1e9;
    for (let i = 0; i < G.length; i++) { const g = G[i]; if (w.gone[i] >= 0 || p.x < g.x0 - 0.2 || p.x > g.x1 + 0.2) continue; const y = surf(g, p.x); if (Math.abs(y - p.y) <= T.stepUp && y > by) { by = y; best = i; } }
    let bp = -1; for (let i = 0; i < w.P.length; i++) { const q = w.P[i]; if (!q.on || p.x < q.x0 - 0.2 || p.x > q.x1 + 0.2) continue; if (Math.abs(q.y - p.y) <= T.stepUp && q.y > by) { by = q.y; bp = i; best = -1; } }
    if (best >= 0) { p.g = best; p.pl = -1; p.y = by; p.vy = 0; } else if (bp >= 0) { p.pl = bp; p.g = -1; p.y = by; p.vy = 0; touchPlat(w, bp); } else { p.g = p.pl = -1; p.vy = 0; p.vx += belt * 0.6; }
    if (p.g >= 0 || p.pl >= 0) { p.air = 0; return; }
  }
  // air
  p.air += dt; const oy = p.y; p.vy = Math.max(p.vy - T.g * dt, -T.maxFall); if (p.glide > 0 && J && p.vy < T.glideFall) p.vy = T.glideFall;
  p.y += p.vy * dt;
  if (p.vy > 0) { for (const s of S) if (p.x + T.halfW > s.x0 && p.x - T.halfW < s.x1 && p.y + T.tall > s.y0 && oy + T.tall <= s.y0 + 0.05) { p.y = s.y0 - T.tall; p.vy = 0; } return; }
  for (const a of A) if (p.x > a.x0 - 0.3 && p.x < a.x1 + 0.3 && oy >= a.y - 0.1 && p.y <= a.y) { p.y = a.y; p.vy = (a.v || 23) + (J ? 1.5 : 0); p.cut = 1; p.coy = 0; p.tuck = 0.3; emit(w, 'bounce', p.x, p.y); return; }
  let best = -1, by = -1e9;
  for (let i = 0; i < G.length; i++) { const g = G[i]; if (w.gone[i] >= 0 || p.x < g.x0 - 0.24 || p.x > g.x1 + 0.24) continue; if (p.drop > 0 && g.solid < 0 && g.st !== 'ground' && g.st !== 'slab') continue; const y = surf(g, p.x); if (oy >= y - T.ledgeHelp && p.y <= y && y > by) { by = y; best = i; } }
  let bp = -1; for (let i = 0; i < w.P.length; i++) { const q = w.P[i]; if (!q.on || p.x < q.x0 - 0.24 || p.x > q.x1 + 0.24) continue; if (oy >= q.y - q.dy - T.ledgeHelp && p.y <= q.y && q.y > by) { by = q.y; bp = i; } }
  if (bp >= 0) { p.pl = bp; p.g = -1; p.y = by; touchPlat(w, bp); landed(w, p); } else if (best >= 0) { p.g = best; p.pl = -1; p.y = by; landed(w, p); }
}
function touchPlat(w, i) { const m = w.s.M[i]; if (m && m.k === 'drop' && w.dropT[i] === 0) { w.dropT[i] = DT; emit(w, 'dropShake', w.p.x, w.p.y); } }
function landed(w, p) { const v = -p.vy; p.vy = 0; p.air = 0; p.jumps = 0; emit(w, 'land', p.x, p.y, [v, p.pl >= 0 ? w.s.M[p.pl]?.st || w.s.M[p.pl]?.k || 'boss' : w.s.G[p.g].st]); }
function land(w, p) { for (let i = 0; i < w.s.G.length; i++) { const g = w.s.G[i]; if (w.gone[i] < 0 && p.x > g.x0 - 0.3 && p.x < g.x1 + 0.3 && Math.abs(surf(g, p.x) - p.y) < 0.3) { p.g = i; p.pl = -1; p.y = surf(g, p.x); return; } } for (let i = 0; i < w.P.length; i++) { const q = w.P[i]; if (q.on && p.x > q.x0 - 0.3 && p.x < q.x1 + 0.3 && Math.abs(q.y - p.y) < 0.5) { p.pl = i; p.g = -1; return; } } }

export function hurt(w, why, x) {
  const p = w.p; if (p.inv > 0 || p.dead || w.state !== 'play' || w.assist.shield && why !== 'fall') { return false; }
  w.hits++;
  if (p.hat && why !== 'fall' && why !== 'chase') { p.hat = 0; p.inv = T.safe; p.vy = 11; p.vx = (p.x < x ? -1 : 1) * 5; p.g = p.pl = p.lad = -1; p.cut = 1; emit(w, 'hatOff', p.x, p.y); return true; }
  p.dead = 1e-6; w.deaths++; p.g = p.pl = p.lad = -1; p.vx = why === 'fall' ? 0 : (p.x < x ? -1 : 1) * 4; p.vy = why === 'fall' ? 0 : 10; emit(w, 'die', p.x, p.y, why); return true;
}
function respawn(w) {
  const p = w.p; if (!w.assist.lives) w.lives--; if (w.lives < 0) { w.state = 'over'; emit(w, 'over', p.x, p.y); return; }
  const c = w.cp >= 0 ? w.L.c[w.cp] : w.L.start;
  Object.assign(p, { x: c[0], y: c[1] + 0.02, vx: 0, vy: 0, g: -1, pl: -1, lad: -1, dead: 0, inv: T.safe, duck: 0, buf: 0, glide: 0, drop: 0, hat: w.assist.hat ? 1 : 0, face: c[2] || 1 });
  w.H = w.H.filter((h) => Math.abs(h.x - p.x) > 9 || Math.abs(h.y - p.y) > 6);
  for (const e of w.E) if (!e.dead && Math.abs(e.x - p.x) < 3 && Math.abs(e.y - p.y) < 2.5 && e.hx !== undefined) { e.x = e.hx; e.y = e.hy; e.st = 0; e.t = 0; }
  if (w.chase) { const C = w.L.chase; const at = C.ax === 'x' ? p.x : p.y; const back = at - C.dir * 11; if (C.dir * (w.chase.pos - back) > 0) w.chase.pos = back; w.chase.wait = 1.2; if (C.dir * (at - C.at) < 0) w.chase = null; w.s.G.forEach((g, i) => { const e = C.ax === 'x' ? (C.dir > 0 ? g.x1 : g.x0) : Math.max(g.y0, g.y1); if (!w.chase || C.dir * (e - w.chase.pos) > 0) w.gone[i] = -1; }); }
  if (w.boss) w.boss.calm = 1.5;
  emit(w, 'respawn', p.x, p.y);
}

// ---------- hazards ----------
const boxHit = (p, x, y, hx, hy) => p.x + T.halfW * 0.8 > x - hx && p.x - T.halfW * 0.8 < x + hx && p.y + 0.12 < y + hy && p.y + (p.duck ? T.duckTall : T.tall) - 0.1 > y - hy;
export const R_ITEM = { spool: 0.5, pipe: 0.42, drum: 0.45, brick: 0.22, bolt: 0.2, rivet: 0.13, bucket: 0.42, slop: 0.3, crate: 0.55, coal: 0.26, hail: 0.18 };
function hazards(w, dt) {
  const p = w.p, H = w.s.haz, t = w.t, frozen = w.freeze > 0;
  if (!w.empty && !frozen) for (let i = 0; i < H.length; i++) {
    const h = H[i];
    if (h.k === 'roll' || h.k === 'fall') {
      if (h.ya !== undefined && (p.y < h.ya || p.y > h.yb)) continue; if (h.xa !== undefined && (p.x < h.xa || p.x > h.xb)) continue;
      const Tt = h.T * w.gap; w.sp[i] += dt; const tell = h.k === 'fall' ? 0.75 * w.tell : 0.7 * w.tell;
      if (w.sp[i] >= Tt - tell && w.sp[i] - dt < Tt - tell) { if (h.aim) { h.k === 'fall' && (w['a' + i] = clamp(p.x + (w.brutal ? p.vx * 0.55 : 0), h.x, h.x1)); } emit(w, 'tell', w['a' + i] ?? h.x, h.y, h.it); }
      if (w.sp[i] >= Tt) { w.sp[i] -= Tt; const x = h.aim ? w['a' + i] ?? h.x : h.x; w.H.push({ k: h.k, it: h.it, x, y: h.y, vx: 0, vy: 0, r: R_ITEM[h.it], d: h.d || 1, v: (h.v || 4.6) * w.spd, g: -1, lad: -1, mode: h.mode || 'alt', pl: h.lad || 0, life: 0, hop: 0, skip: -1, src: i }); emit(w, 'spawn', x, h.y, h.it); }
    } else if (h.k === 'jet') { const u = mod(t + (h.p || 0), h.on + h.off); if (u < h.on && u > 0.05) { const [dx, dy] = h.d, l = h.R; const cx = h.x + (dx * l) / 2, cy = h.y + (dy * l) / 2; if (boxHit(p, cx, cy, dx ? l / 2 : 0.3, dy ? l / 2 : 0.3)) hurt(w, 'steam', h.x); } if (u < dt) emit(w, 'jet', h.x, h.y); }
    else if (h.k === 'wire') { const u = mod(t + (h.p || 0), h.on + h.off); if (u < h.on && u > 0.05 && p.lad < 0 && boxHit(p, (h.x0 + h.x1) / 2, h.y + 0.15, (h.x1 - h.x0) / 2, 0.2)) hurt(w, 'spark', p.x - p.face); if (u < dt) emit(w, 'zap', (h.x0 + h.x1) / 2, h.y); }
    else if (h.k === 'ball') { const a = h.A * Math.sin((2 * Math.PI * (t + (h.p || 0))) / h.T); const x = h.x + h.R * Math.sin(a), y = h.y - h.R * Math.cos(a); if (boxHit(p, x, y, h.r * 0.8, h.r * 0.8)) hurt(w, 'ball', x); }
    else if (h.k === 'bolt') { const Tt = h.T, u = mod(t + (h.p || 0), Tt), n = Math.floor((t + (h.p || 0)) / Tt); const x = h.xs[mod(n * (h.step || 1), h.xs.length)]; const tell = 1.1 * w.tell; w.bolt = { x, u: u - (Tt - tell - 0.3), tell, y0: h.y0, y1: h.y1 }; const z = u - (Tt - 0.3); if (z >= 0 && z < dt) emit(w, 'strike', x, h.y0); if (z >= 0 && z < 0.22 && p.y >= h.y0 - 0.5 && p.y < h.y1 && Math.abs(p.x - x) < 1.0) hurt(w, 'strike', x); }
  }
  const { G } = w.s;
  for (let i = w.H.length - 1; i >= 0; i--) {
    const h = w.H[i]; if (frozen) continue; h.life += dt; const oy = h.y;
    if (h.k === 'roll') {
      if (h.lad >= 0) { const l = w.s.lad[h.lad]; h.y -= 5.2 * w.spd * dt; h.x += clamp(l.x - h.x, -3 * dt, 3 * dt); if (h.y - h.r <= l.y0) { h.y = l.y0 + h.r; h.lad = -1; h.vy = 0; h.d = p.x > h.x ? 1 : -1; } }
      else if (h.g >= 0) {
        const g = G[h.g]; if (g.k) h.d = g.k > 0 ? -1 : 1; const v = h.v * (g.k ? 1.12 : 1) + g.v * h.d * 0.8; h.x += h.d * Math.max(1.5, v) * dt;
        if (h.x < g.x0 - 0.1 || h.x > g.x1 + 0.1 || w.gone[h.g] >= 0) { h.g = -1; h.vx = h.d * h.v * 0.45; h.vy = 0; } else {
          h.y = surf(g, h.x) + h.r;
          if (h.pl) for (let j = 0; j < w.s.lad.length; j++) { const l = w.s.lad[j]; if (j !== h.skip && Math.abs(l.y1 - (h.y - h.r)) < 0.3 && Math.abs(l.x - h.x) < 0.12) { h.skip = j; if (w.brutal ? p.y < h.y - 1.5 && p.y > l.y0 - 5 : rnd(w) < h.pl && p.y < h.y - 1) { h.lad = j; h.g = -1; emit(w, 'clank', h.x, h.y); } break; } }
        }
        for (const s of w.s.S) if (h.x + h.r > s.x0 && h.x - h.r < s.x1 && h.y - h.r + 0.3 < s.y1 && h.y + h.r > s.y0) { h.d = h.x < (s.x0 + s.x1) / 2 ? -1 : 1; h.x += h.d * 0.1; emit(w, 'clank', h.x, h.y); }
        const [a, b] = w.L.w; if (h.x < a + 0.5) h.d = 1; if (h.x > b - 0.5) h.d = -1;
      } else fallItem(w, h, dt, (g, i) => { h.g = i; emit(w, 'thud', h.x, h.y, h.it); if (h.mode === 'alt') h.d = -h.d; else if (h.mode === 'home') h.d = p.x > h.x ? 1 : -1; if (h.life < 0.9 && h.mode === 'alt') h.d = -h.d; h.vy = 0; });
      if (h.life > 0.3 && !h.hop && p.g < 0 && p.lad < 0 && !p.dead && Math.abs(p.x - h.x) < 0.35 && p.y > h.y && p.y < h.y + 3.4 && p.vy < 4) { h.hop = 1; w.score += SCORE.hop; emit(w, 'hop', h.x, h.y + 1.5); }
    } else if (h.k === 'fall') { h.vy = Math.max(h.vy - 26 * dt, -15); h.y += h.vy * dt; let hit = false; for (let j = 0; j < G.length; j++) { const g = G[j]; if (w.gone[j] < 0 && h.x > g.x0 && h.x < g.x1) { const y = surf(g, h.x); if (oy - h.r >= y - 0.05 && h.y - h.r <= y && !(h.pass > 0 && g.st === 'plank')) { hit = true; h.y = y + 0.1; } } } if (hit) { emit(w, 'smash', h.x, h.y, h.it); w.H.splice(i, 1); continue; } }
    else if (h.k === 'shot') { h.x += h.vx * dt; h.vy -= (h.gr || 0) * dt; h.y += h.vy * dt; let hit = h.life > (h.max || 3); if (h.gr && h.vy < 0) for (let j = 0; j < G.length; j++) { const g = G[j]; if (w.gone[j] < 0 && h.x > g.x0 && h.x < g.x1 && oy >= surf(g, h.x) && h.y < surf(g, h.x)) hit = true; } for (const s of w.s.S) if (h.x > s.x0 && h.x < s.x1 && h.y > s.y0 && h.y < s.y1) hit = true; if (hit) { emit(w, 'pop', h.x, h.y, h.it); w.H.splice(i, 1); continue; } }
    else if (h.k === 'wave') { h.x += h.d * h.v * dt; if (h.life > (h.max || 1.6) || h.x < h.a || h.x > h.b) { w.H.splice(i, 1); continue; } }
    if (h.y < w.L.yr[0] - 2 || h.life > 26) { w.H.splice(i, 1); continue; }
    const hr = h.r * 0.78; if (!p.dead && boxHit(p, h.x, h.y, hr, hr)) { if (h.it === 'bolt' || h.soft) { hurt(w, h.it, h.x); } else hurt(w, h.it, h.x); }
    if (h.k === 'roll') for (const e of w.E) if (!e.dead && e.k !== 'gull' && Math.abs(e.x - h.x) < h.r + 0.4 && Math.abs(e.y + 0.5 - h.y) < 0.8) { kill(w, e, 1); }
  }
}
function fallItem(w, h, dt, land) { const { G } = w.s, oy = h.y; h.vy = Math.max(h.vy - 30 * dt, -14); h.y += h.vy * dt; h.x += h.vx * dt; let b = -1, by = -1e9; for (let j = 0; j < G.length; j++) { const g = G[j]; if (w.gone[j] >= 0 || h.x < g.x0 || h.x > g.x1) continue; const y = surf(g, h.x); if (oy - h.r >= y - 0.15 && h.y - h.r <= y && y > by) { by = y; b = j; } } if (b >= 0) { h.y = by + h.r; land(G[b], b); } }

// ---------- enemies ----------
export const FOE = { // half width, height, top can be stomped
  buggy: [0.6, 0.95, 1], hotpot: [0.45, 1.15, 0], tamper: [0.4, 1.15, 1], jackjaw: [0.42, 1.3, 1], gull: [0.5, 0.45, 1], trolley: [0.5, 0.85, 1],
  spitter: [0.5, 1.2, 1], slopper: [0.65, 1.2, 1], plate: [0.6, 1.25, 1], welder: [0.5, 1.2, 1], wire: [0.75, 0.35, 1], kettle: [0.45, 0.9, 1],
};
function spawnEnemy(w, k, x, y, o, i) {
  const e = { k, x, y, hx: x, hy: y, vx: 0, vy: 0, d: o.d || (i % 2 ? 1 : -1), st: 0, t: (o.p || 0) + i * 0.37, a: o.a ?? null, b: o.b ?? null, dead: 0, open: 1, g: -1, n: 0, v: o.v || 1, r: o.r || 0, hot: 0 };
  if (e.a === null && k !== 'gull' && k !== 'trolley') { const G = w.s.G; let best = -1, bd = 1; for (let j = 0; j < G.length; j++) { const g = G[j]; if (x >= g.x0 && x <= g.x1) { const dd = Math.abs(surf(g, x) - y); if (dd < bd) { bd = dd; best = j; } } } if (best >= 0) { const g = G[best]; e.g = best; e.a = g.x0 + 0.6; e.b = g.x1 - 0.6; for (const s of w.s.S) if (s.y1 > y + 0.3 && s.y0 < y + 1) { if (s.x0 >= x) e.b = Math.min(e.b, s.x0 - 0.7); else if (s.x1 <= x) e.a = Math.max(e.a, s.x1 + 0.7); } } }
  else if (e.a === null) { e.a = x - (o.r || 3); e.b = x + (o.r || 3); }
  return e;
}
function kill(w, e, crushed) { e.dead = 1e-6; w.score += SCORE.stomp; emit(w, 'foeDown', e.x, e.y, [e.k, crushed]); }
function shot(w, it, x, y, vx, vy, gr = 0, max = 3) { w.H.push({ k: 'shot', it, x, y, vx, vy, gr, r: R_ITEM[it], life: 0, max }); }
function enemies(w, dt) {
  const p = w.p, G = w.s.G; if (w.freeze > 0) dt = 0;
  for (const e of w.E) {
    if (e.dead) { e.dead += dt; continue; }
    const dx = p.x - e.x, dy = p.y - e.y, ad = Math.abs(dx); if (ad > 24 || Math.abs(dy) > 16) continue;
    if (e.g >= 0 && w.gone[e.g] >= 0) { kill(w, e, 1); continue; }
    e.t += dt; const S = w.spd * e.v, tell = 0.4 * w.tell, near = Math.abs(dy) < 2.6; let hurtTop = false; const belt = e.g >= 0 ? G[e.g].v : 0;
    const walk = (v) => { e.x += (e.d * v + belt * 0.0) * dt; if (e.x < e.a) { e.x = e.a; e.d = 1; } if (e.x > e.b) { e.x = e.b; e.d = -1; } };
    switch (e.k) {
      case 'buggy': if (w.brutal && near && ad < 7 && e.st === 0) e.d = dx > 0 ? 1 : -1; walk(2.3 * S); break;
      case 'hotpot': { const u = mod(e.t, 3); e.hot = u > 1.8 ? 1 : 0; if (u > 1.8 - tell && u < 1.8) e.hot = 0.5; if (w.brutal && near && ad < 8) e.d = dx > 0 ? 1 : -1; walk(1.5 * S); hurtTop = true; break; }
      case 'tamper': case 'jackjaw': {
        const jj = e.k === 'jackjaw', fl = e.g >= 0 ? surf(G[e.g], e.x) : e.hy;
        if (e.st === 0) { e.y = fl; if (e.t > (jj ? 1.1 : 0.8) / S) { e.st = 1; e.t = 0; if (near && (ad < 9 || w.brutal)) e.d = dx > 0 ? 1 : -1; } }
        else if (e.st === 1) { e.open = 1; if (e.t > tell) { e.st = 2; e.t = 0; e.vy = jj ? 9.5 : 11; e.vx = e.d * (jj ? (near ? clamp(ad, 3, 6.5) / 0.75 : 4.5) : 2.2) * Math.sqrt(S); emit(w, 'foeHop', e.x, e.y, e.k); } }
        else { e.vy -= 26 * dt; e.y += e.vy * dt; e.x = clamp(e.x + e.vx * dt, e.a, e.b); const f2 = e.g >= 0 ? surf(G[e.g], e.x) : e.hy; if (e.vy < 0 && e.y <= f2) { e.y = f2; e.st = 0; e.t = 0; if (e.x <= e.a) e.d = 1; if (e.x >= e.b) e.d = -1; emit(w, 'foeLand', e.x, e.y, e.k); if (jj && w.brutal) w.H.push({ k: 'wave', it: 'wave', x: e.x, y: e.y + 0.2, d: e.d, v: 6, r: 0.22, life: 0, max: 0.7, a: e.a, b: e.b }); } }
        break;
      }
      case 'gull': {
        if (e.st === 0) { walk(3 * S); e.y = e.hy + Math.sin(e.t * 2.4) * 0.3; if (e.t > 1.4 && ad < 5 && dy < -0.5 && dy > -7) { e.st = 1; e.t = 0; e.d = dx > 0 ? 1 : -1; emit(w, 'gull', e.x, e.y); } }
        else if (e.st === 1) { e.y += 0.8 * dt; if (e.t > tell + 0.1) { e.st = 2; e.t = 0; const d = Math.hypot(dx, dy + 0.9) || 1; e.vx = (dx / d) * 9 * S; e.vy = ((dy + 0.9) / d) * 9 * S; } }
        else if (e.st === 2) { e.x += e.vx * dt; e.y += e.vy * dt; e.vy += 11 * dt; if (e.t > 1.15) { e.st = e.n++ % 2 === 0 && w.brutal ? 1 : 3; e.t = 0; } }
        else { e.y += clamp(e.hy - e.y, -3.5 * dt, 3.5 * dt); e.x += clamp(clamp(e.x, e.a, e.b) - e.x, -4 * dt, 4 * dt); if (Math.abs(e.y - e.hy) < 0.1) { e.st = 0; e.t = 0; } }
        break;
      }
      case 'trolley': { const c = (e.a + e.b) / 2, r = (e.b - e.a) / 2, om = (2.6 * S) / Math.max(1, r); e.x = c + r * Math.sin(e.t * om); e.d = Math.cos(e.t * om) > 0 ? 1 : -1; if (w.brutal) e.y = e.hy - Math.max(0, Math.sin(e.t * 1.7)) * 1.2; break; }
      case 'spitter': { e.d = near || w.brutal ? (dx > 0 ? 1 : -1) : e.d; const c = 2.3 / S; if (e.st === 0 && e.t > c - tell && ad < 15 && Math.abs(dy) < 3.5) { e.st = 1; emit(w, 'tellShot', e.x, e.y + 0.8); } if (e.st === 0 && e.t > c) e.t = c - tell; if (e.st === 1 && e.t > c) { e.st = 0; e.t = 0; shot(w, 'rivet', e.x + e.d * 0.7, e.y + (w.brutal && ++e.n % 2 ? 0.45 : 1.15), e.d * 8.5 * S, 0, 0, 1.9); emit(w, 'shot', e.x, e.y + 0.9); } break; }
      case 'slopper': { e.d = dx > 0 ? 1 : -1; const c = 2.8 / S; if (e.st === 0 && e.t > c - tell && ad < 13 && dy < 7) { e.st = 1; emit(w, 'tellShot', e.x, e.y + 1); } if (e.st === 0 && e.t > c) e.t = c - tell; if (e.st === 1 && e.t > c) { e.st = 0; e.t = 0; const lead = w.brutal ? p.vx * 0.5 : 0, tt = 1.05; for (const o of w.brutal ? [0, 2] : [0]) shot(w, 'slop', e.x, e.y + 1.3, clamp((dx + lead + o * e.d) / tt, -9, 9), clamp((dy - 0.8 + 11 * tt * tt) / tt, 6, 17), 22, 4); emit(w, 'lob', e.x, e.y + 1.2); } break; }
      case 'plate': {
        if (e.st === 0) { e.open = 0; walk(1.7 * S); if (near && ad < 6.5 && e.t > 1.2) { e.st = 1; e.t = 0; e.d = dx > 0 ? 1 : -1; emit(w, 'tellShot', e.x, e.y + 1); } }
        else if (e.st === 1) { e.open = 0; if (e.t > tell) { e.st = 2; e.t = 0; emit(w, 'charge', e.x, e.y); } }
        else if (e.st === 2) { e.open = 0; const ox = e.x, od = e.d; walk(6.4 * S); if (e.t > 0.95 || e.d !== od) { e.st = 3; e.t = 0; e.d = od; } }
        else { e.open = 1; if (e.t > (w.brutal ? 0.9 : 1.5)) { e.st = 0; e.t = 0; e.d = -e.d; } } hurtTop = !e.open; break;
      }
      case 'welder': { const c = 3.4, u = mod(e.t * S, c); e.open = u < 1.5 ? 1 : 0; e.hot = u > 1.9 ? 1 : u > 1.5 ? 0.5 : 0; hurtTop = !e.open; if (e.hot === 1 && Math.abs(dx) < 1.9 && dy > -0.8 && dy < 1.5) hurt(w, 'spark', e.x); if (w.brutal && e.open) { e.d = dx > 0 ? 1 : -1; walk(1.2); } break; }
      case 'wire': { const u = mod(e.t, 2.6); e.hot = u > 1.3 ? 1 : u > 1.3 - tell ? 0.5 : 0; if (w.brutal && near) e.d = dx > 0 ? 1 : -1; walk((e.hot === 1 ? 3.4 : 1.4) * S); hurtTop = e.hot === 1; break; }
      case 'kettle': {
        if (e.st === 0) { if (near && ad < 8) e.d = dx > 0 ? 1 : -1; walk((near && ad < 8 ? 2.7 : 1.2) * S); if (near && ad < 1.9 && e.t > 1) { e.st = 1; e.t = 0; emit(w, 'kettle', e.x, e.y); } }
        else if (e.st === 1) { if (w.brutal) walk(2); if (e.t > 0.85 * w.tell) { e.st = 2; e.t = 0; emit(w, 'boom', e.x, e.y + 0.5); if (Math.hypot(dx, dy + 0.4) < 1.9) hurt(w, 'boom', e.x); kill(w, e, 1); w.score -= SCORE.stomp; continue; } } break;
      }
    }
    if (e.g >= 0 && !['tamper', 'jackjaw'].includes(e.k)) e.y = surf(G[e.g], e.x);
    if (p.dead || dt === 0 && p.vy >= 0) continue;
    const [hw, hh] = FOE[e.k];
    if (Math.abs(p.x - e.x) < hw + T.halfW * 0.85 && p.y < e.y + hh && p.y + (p.duck ? T.duckTall : T.tall) > e.y + 0.05) {
      if (p.vy < 0.5 && p.y > e.y + hh * 0.45 && p.g < 0 && p.pl < 0 && p.lad < 0) {
        if (hurtTop) { if (e.k === 'plate') { p.vy = 14; p.cut = 1; p.tuck = 0.2; emit(w, 'clank', e.x, e.y + 1); } else hurt(w, 'hot', e.x); }
        else { p.vy = p.held ? T.stompHigh : T.stomp; p.cut = 1; p.tuck = 0.2; p.jumps = 0; if (e.k === 'trolley') { e.n++; emit(w, 'springHook', e.x, e.y + 0.8); p.vy = 20; } else kill(w, e, 0); }
      } else if (dt > 0) hurt(w, e.k, e.x);
    }
  }
}

// ---------- pickups, goals, chase ----------
function pickups(w) {
  const p = w.p, L = w.L, cx = p.x, cy = p.y + 0.85, { R } = w.s;
  const rr = p.mag > 0 ? 3.2 : 0.85;
  for (let i = 0; i < R.length; i++) if (!w.got[i]) { const a = R[i][0] - cx, b = R[i][1] + 0.5 - cy; if (a < rr && a > -rr && b < rr + 0.3 && b > -rr - 0.3) { w.got[i] = 1; w.rivets++; w.score += SCORE.rivet; emit(w, 'rivet', R[i][0], R[i][1] + 0.5, w.rivets); if (w.rivets >= T.lifeRivets) { w.rivets -= T.lifeRivets; w.lives++; emit(w, 'life', cx, cy); } } }
  const near = (q, r = 1) => Math.abs(q[0] - cx) < r && Math.abs(q[1] + 0.8 - cy) < r + 0.4;
  (L.x || []).forEach((q, i) => { if (!w.sec[i] && near(q)) { w.sec[i] = 1; w.score += SCORE.secret; emit(w, 'secret', q[0], q[1] + 0.8, i); } });
  if (L.f && !w.fav && near(L.f)) { w.fav = 1; w.score += SCORE.favour; emit(w, 'favour', L.f[0], L.f[1] + 0.8); }
  (L.c || []).forEach((q, i) => { if (i > w.cp && Math.abs(q[0] - cx) < 1.1 && Math.abs(q[1] + 0.8 - cy) < 1.6) { w.cp = i; emit(w, 'check', q[0], q[1], i); } });
  (L.p || []).forEach((q, i) => { if (!w.pw[i] && near([q[1], q[2]])) { w.pw[i] = 1; const k = q[0]; emit(w, 'power', q[1], q[2] + 0.8, k); if (k === 'hat') p.hat = 1; if (k === 'whistle') w.freeze = 4.5; if (k === 'canvas') p.glide = 9; if (k === 'magnet') p.mag = 14; if (k === 'life') { w.lives++; emit(w, 'life', cx, cy); } } });
  let left = 0; (L.j || []).forEach((q, i) => { if (!w.joints[i]) { if (Math.abs(q[0] - cx) < 0.75 && Math.abs(q[1] + 0.8 - cy) < 1.1) { w.joints[i] = 1; w.score += SCORE.joint; let n = 0; w.joints.forEach((v) => (n += v)); emit(w, 'joint', q[0], q[1], n); if (n === L.j.length) emit(w, 'allJoints', q[0], q[1]); } else left++; } });
  w.left = left; const open = left === 0 && (!w.boss || w.boss.hp <= 0);
  if (open && L.goal && Math.abs(L.goal[0] - cx) < 0.9 && Math.abs(L.goal[1] + 0.8 - cy) < 1.5) { w.state = 'clear'; w.score += Math.ceil(w.bonus) * SCORE.bonus; emit(w, 'clear', L.goal[0], L.goal[1]); }
  if (w.boss && w.boss.hp <= 0 && !L.goal) { w.clearT += DT; if (w.clearT > 2.2) { w.state = 'clear'; w.score += Math.ceil(w.bonus) * SCORE.bonus; emit(w, 'clear', cx, cy); } }
}
export const BEAT = 0.5; // the chase music runs at 120 beats a minute, so floors fall on the beat
function chase(w, dt) {
  const C = w.L.chase, p = w.p; if (!C || w.empty) return; const at = C.ax === 'x' ? p.x : p.y;
  if (!w.chase) { if (C.dir * (at - C.at) > 0 && (C.gate === undefined || w.cp >= C.gate)) { w.chase = { pos: C.s, t: 0, wait: 0, k: 0 }; emit(w, 'chase', p.x, p.y); } return; }
  const c = w.chase; if (c.done) return; if (c.wait > 0) { c.wait -= dt; return; } c.t += dt;
  if (Math.floor(c.t / BEAT) > c.k) {
    c.k++; c.pos += C.dir * C.v * w.spd * BEAT; const lag = C.dir * (at - c.pos); if (lag > (C.lag || 13)) c.pos += C.dir * (lag - (C.lag || 13)) * 0.5;
    if (C.dir * (c.pos - C.e) >= 0) { c.pos = C.e; c.done = 1; emit(w, 'chaseEnd', p.x, p.y); }
    let any = 0; w.s.G.forEach((g, i) => { if (w.gone[i] >= 0) return; const e = C.ax === 'x' ? (C.dir > 0 ? g.x1 : g.x0) : Math.max(g.y0, g.y1); if (C.dir * (c.pos - e) > 0) { w.gone[i] = w.t; any = 1; emit(w, 'collapse', (g.x0 + g.x1) / 2, e, i); } }); emit(w, 'beat', p.x, c.pos, any);
  }
  if (!p.dead && C.dir * (c.pos - at) > 0.6 && !c.done) hurt(w, 'chase', p.x);
}

// ---------- one fixed step ----------
export function step(w, inp) {
  if (w.state !== 'play') return; const dt = DT, p = w.p; w.t += dt;
  const W = w.L.wind; if (W) { const u = mod(w.t + (W.p || 0), W.T), on = W.on; w.windTell = u > W.T - 0.9 ? 1 : 0; const n = Math.floor((w.t + (W.p || 0)) / W.T), s = W.alt && n % 2 ? -1 : 1; w.wind = u < on ? W.v * s * Math.min(1, u / 0.35, (on - u) / 0.35) : 0; if (u < dt) emit(w, 'gust', p.x, p.y, s); }
  if (w.freeze > 0) { w.freeze -= dt; if (w.freeze <= 0) emit(w, 'thaw', p.x, p.y); }
  platforms(w, dt);
  if (p.dead) { p.dead += dt; p.vy -= 30 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.dead > T.respawn) respawn(w); } else { stepPlayer(w, inp, dt); if (p.y < w.L.yr[0]) hurt(w, 'fall', p.x); }
  hazards(w, dt); enemies(w, dt); if (w.boss) { bossStep(w, w.freeze > 0 ? 0 : dt); if (!p.dead && !(w.freeze > 0)) bossHits(w); } chase(w, dt); if (!p.dead) pickups(w);
  if (!w.assist.noClock && w.bonus > 0) { const b = w.bonus; w.bonus = Math.max(0, b - dt); if (b > 10 && w.bonus <= 10) emit(w, 'hurry', p.x, p.y); if (w.bonus === 0) { emit(w, 'whistleOut', p.x, p.y); if (w.brutal) w.spd *= 1.2; } }
}
