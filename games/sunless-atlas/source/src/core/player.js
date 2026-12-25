// Sunless Atlas. Produced by Jack Orville Rose Jr. How Rhea moves. One flat state in, one step forward: the robot tester uses exactly this code too.
import { T } from '../data/tuning.js';
import { platPos, levelOf, geyserOn } from './world.js';
export const newState = (x, y) => ({ x, y, vx: 0, vy: 0, face: 1, ground: 1, mode: 0, duck: 0, coy: 0, buf: 0, held: 0, tog: 0, echo: 0, tide: 0, gate: 0, ref: -1, ring: -1, seed: -1, L: 0, a: 0, av: 0, cool: 0, last: -1, cr: -1, ct: 0, slope: 0, sunk: 0, wait: 0, wet: 0, bell: 0, life: 0, hurt: 0, drop: 0, t: 0 });
const o1 = {}, o2 = {}, app = (v, to, d) => v < to ? Math.min(to, v + d) : Math.max(to, v - d);
// is this tile solid right now?
function solid(W, c, r, p) {
  switch (W.at(c, r)) { case 1: case 10: return true; case 3: return !(W.gone && W.gone(c, r, p)); case 4: return !p.tog; case 5: return !!p.tog; case 11: return p.echo > 0; case 13: return !(W.gone && W.gone(c, r, p)); case 14: return !(W.open ? W.open(c, r) : p.gate); default: return false; }
}
export function box(W, p, x, y, h) { for (let r = Math.floor(-(y + h - .02)); r <= Math.floor(-(y + .02)); r++) for (let c = Math.floor(x - T.hw + .02); c <= Math.floor(x + T.hw - .02); c++) if (solid(W, c, r, p)) return true; return false; }
function moveX(W, p, dx, h) {
  if (!dx) return false; const s = Math.sign(dx), e0 = p.x + s * T.hw, e1 = e0 + dx, c0 = Math.floor(e0 - s * .001), c1 = Math.floor(e1);
  if (c0 != c1) for (let r = Math.floor(-(p.y + h - .02)), rb = Math.floor(-(p.y + .02)); r <= rb; r++) if (solid(W, c1, r, p)) {
    if (r == rb && p.ground && p.slope > 0 && -r - p.y < .62) continue; // walking off the top of a slope
    p.x = s > 0 ? c1 - T.hw - .001 : c1 + 1 + T.hw + .001; p.vx = 0; return true;
  }
  p.x += dx; return false;
}
export function step(p, inp, W, ev) {
  const dt = T.dt, N = W.near(p.x, p.y); p.t += dt; let ix = inp.x, iy = inp.y || 0; const press = inp.jump && !p.held; if (press) p.buf = T.buffer; p.held = inp.jump ? 1 : 0;
  p.buf -= dt; p.coy -= dt; p.cool -= dt; p.wait -= dt; p.bell -= dt; if (p.drop > 0) p.drop -= dt; if (p.echo > 0) p.echo = Math.max(0, p.echo - dt); if (ix) p.face = ix > 0 ? 1 : -1;
  const was = p.ground, y0 = p.y, lvl = W.wet[Math.floor(-(p.y + .1)) * W.cols + Math.floor(p.x)] | 0, L = lvl ? levelOf(W, lvl, p.tide) : -1e9;
  const inWater = lvl && p.y + .62 < L; p.wet = inWater ? 1 : 0;
  // zones: wind, currents, falling sand, geysers
  let zx = 0, zy = 0, lift = 0, sandy = 0;
  if (N.zones) for (const z of N.zones) if (p.x > z.x0 && p.x < z.x1 && p.y + .6 > z.y0 && p.y + .4 < z.y1) { if (z.k == 'wind') lift = z.v || 7; else if (z.k == 'geyser') { if (geyserOn(z, p.t)) lift = z.v || 15; } else if (z.k == 'sand') sandy = 1; else if (z.k == 'flow' && inWater) { zx += z.vx; zy += z.vy || 0; } else if (z.k == 'gust') zx += z.vx; }
  let foot = 0;
  if (p.mode == 1) { // swinging on the line
    const o = W.rings[p.ring], k = T.ring; p.av += (-(k.g / p.L) * Math.sin(p.a) + ix * k.push * Math.cos(p.a)) * dt; p.av *= 1 - .12 * dt; if (Math.abs(p.a) > k.amp && p.a * p.av > 0) p.av *= .9; const a1 = p.a + p.av * dt, nx = o.x + Math.sin(a1) * p.L, ny = o.y - Math.cos(a1) * p.L - .65;
    if (box(W, p, nx, ny, T.hDuck)) p.av *= -.45; else { p.vx = (nx - p.x) / dt; p.vy = (ny - p.y) / dt; p.a = a1; p.x = nx; p.y = ny; }
    if (press) { p.mode = 0; p.vx = p.av * p.L * Math.cos(p.a) * k.boost; p.vy = Math.max(p.av * p.L * Math.sin(p.a) * .5, 0) + k.up; p.last = p.ring; p.ring = -1; p.cool = k.cool; p.buf = 0; ev && ev('letgo'); }
    p.ground = 0; return after(p, W, N, ev, y0);
  }
  if (p.mode == 2) { // hanging from a floating seed
    const k = T.seed; p.life -= dt; p.vx = app(p.vx, ix * k.side + zx, 22 * dt); p.vy = app(p.vy, (lift ? lift * .8 : k.up) + iy * 1.2, 14 * dt); if (sandy) p.vy = app(p.vy, -4, 60 * dt); moveX(W, p, p.vx * dt, T.h); moveY(W, p, p.vy * dt, T.h, N, ev, true);
    if (press || p.life < 0) { p.mode = 0; if (press) p.vy = k.hop; p.buf = 0; p.cool = .3; p.last = -1; ev && ev('seedgo', p.seed); p.seed = -1; }
    p.ground = 0; return after(p, W, N, ev, y0);
  }
  if (inWater) { // swimming
    const k = T.swim; p.mode = 3; p.duck = 0; p.ref = -1; p.vx = app(p.vx, ix * k.x + zx, k.acc * dt); p.vy = app(p.vy, (iy ? iy * k.y : k.sink) + zy, k.acc * dt); if (lift) p.vy = app(p.vy, lift, 60 * dt); const top = L - (p.y + .62);
    if (p.buf > 0 && p.wait <= 0) { p.buf = 0; p.wait = k.wait; if (top < .75) { p.vy = k.out; p.coy = 0; ev && ev('splash'); } else { p.vy = Math.max(p.vy, k.kick); ev && ev('stroke'); } }
    moveX(W, p, p.vx * dt, T.hDuck); p.ground = 0; moveY(W, p, p.vy * dt, T.hDuck, N, ev, true); if (p.y + .62 > L && p.vy > 0 && p.vy < 9) p.vy = Math.min(p.vy, 1.2); return after(p, W, N, ev, y0);
  }
  if (p.mode == 3) { p.mode = 0; if (p.vy > 0 && p.vy < 9) p.vy = 0; }
  if (lvl && p.y + .62 < L + .1 && p.vy < 3 && p.vy > -2.5) { p.coy = Math.max(p.coy, .02); } // bobbing at the surface: a jump always works
  // on a moving thing: go with it
  let plat = null; if (p.ref >= 0) { plat = W.plats[p.ref]; platPos(W, plat, p.t - dt, p.tide, o1, p.sunk); if (plat.k == 'sink') p.sunk = Math.min(plat.dy || 5, p.sunk + (plat.v || 1.6) * dt); platPos(W, plat, p.t, p.tide, o2, p.sunk); const dx = o2.x - o1.x; if (dx) { const v = p.vx; moveX(W, p, dx, p.duck ? T.hDuck : T.h); p.vx = v; } p.y = o2.y; p.vy = 0; if (Math.abs(p.x - o2.x) > plat.w / 2 + T.hw - .05) { p.ref = -1; p.ground = 0; p.coy = T.coyote; p.vy = Math.max(0, (o2.y - o1.y) / dt); } }
  // duck and crawl
  const wantDuck = iy < -.5 && (p.ground || p.duck); if (wantDuck) p.duck = 1; else if (p.duck && !box(W, p, p.x, p.y, T.h)) p.duck = 0; const h = p.duck ? T.hDuck : T.h;
  const fr = Math.floor(-(p.y + .3)), quick = W.at(Math.floor(p.x), fr) == 12 || W.at(Math.floor(p.x), Math.floor(-(p.y + .02))) == 12;
  p.quick = quick ? 1 : 0; let top = p.duck && p.ground ? T.crawl : T.run; if (quick) top = T.quick.x; if (sandy) top *= T.sand.slow;
  p.vx = p.ground ? app(p.vx, ix * top + zx, (ix && p.vx * ix >= 0 ? T.acc : T.stop) * dt) : app(p.vx, ix * top + zx, (ix ? (p.vx * ix > top ? T.airKeep : T.airAcc) : T.airStop) * dt);
  // jump
  if (quick) { p.vy = app(Math.max(p.vy, -2.4), T.quick.sink, 60 * dt); p.ground = 0; if (p.buf > 0) { p.buf = 0; p.vy = T.quick.hop; p.y += .35; ev && ev('jump'); } if (W.at(Math.floor(p.x), Math.floor(-(p.y + 1.05))) == 12) p.hurt = 1; }
  else if (p.buf > 0 && (p.ground || p.coy > 0)) {
    const pr = p.ref >= 0 ? W.plats[p.ref] : null, below = W.at(Math.floor(p.x), Math.floor(-(p.y - .1)));
    if (iy < -.5 && p.ground && !pr && below == 2 && !solid(W, Math.floor(p.x - .28), Math.floor(-(p.y - .1)), p) && !solid(W, Math.floor(p.x + .28), Math.floor(-(p.y - .1)), p)) { p.drop = .16; p.ground = 0; p.y -= .03; p.buf = 0; p.coy = 0; }
    else if (!p.duck || !box(W, p, p.x, p.y, T.h)) { p.vy = T.v0 + (pr ? Math.max(0, (o2.y - o1.y) / dt) * .6 : 0); if (pr && p.ref >= 0) p.vx += (o2.x - o1.x) / dt * .5; p.ground = 0; p.coy = 0; p.buf = 0; p.ref = -1; p.duck = 0; p.tog ^= 1; p.jump = 1; ev && ev('jump'); }
  } else if (!p.ground && !quick) {
    if (lift && iy > -.5) p.vy = app(p.vy, lift, (p.vy < lift ? 78 : 30) * dt); else if (sandy) p.vy = app(p.vy, T.sand.fall, 90 * dt); else { p.vy -= T.g * (p.vy < 0 ? T.fallMul : 1) * dt; if (p.jump && !inp.jump && p.vy > 3) { p.vy *= T.cut; p.jump = 0; } if (p.vy < -T.maxFall) p.vy = -T.maxFall; }
  } else if (lift > 9 && p.ground) { p.ground = 0; p.ref = -1; p.vy = 6; }
  if (p.vy <= 0) p.jump = 0;
  const wasG = p.ground, sl0 = p.slope; moveX(W, p, p.vx * dt, h);
  if (p.ref < 0) {
    p.slope = 0; const fall = p.vy; p.ground = 0;
    if (wasG && fall <= 0) { // stay on the floor, up and down slopes
      if (slopeSnap(W, p, .4)) p.ground = 1; else { const c = Math.floor(p.x), r = Math.floor(-(p.y + .02)); if (sl0 && solid(W, c, r, p) && -r - p.y < .7) { p.y = -r; p.ground = 1; } else moveY(W, p, -.06, h, N, ev, false); }
      if (p.ground) p.vy = 0; else { p.coy = T.coyote; if (p.vy < 0) p.vy = 0; }
    } else moveY(W, p, p.vy * dt, h, N, ev, false);
    if (p.ground && !was) { ev && ev('land', fall); }
  }
  return after(p, W, N, ev, y0);
}
function slopeAt(W, p, y) { const c = Math.floor(p.x), r = Math.floor(-y), t = W.at(c, r); if (t != 8 && t != 9) return null; const f = p.x - c; return -(r + 1) + (t == 8 ? f : 1 - f); }
function slopeSnap(W, p, d) { for (const q of [p.y + .3, p.y + .001, p.y - d]) { const s = slopeAt(W, p, q); if (s !== null && s >= p.y - d && s <= p.y + .75) { p.y = s; p.slope = 1; return true; } } return false; }
function moveY(W, p, dy, h, N, ev, soft) {
  const y0 = p.y, y1 = y0 + dy, xa = Math.floor(p.x - T.hw + .04), xb = Math.floor(p.x + T.hw - .04);
  if (dy > 0) {
    const r0 = Math.floor(-(y0 + h - .001)), r1 = Math.floor(-(y1 + h)); if (r0 != r1) { let hit = 0, open = 0; for (let c = xa; c <= xb; c++) if (solid(W, c, r1, p)) hit = c + 1; else open = c + 1;
      if (hit && open && xa != xb) { const nx = hit > open ? hit - 1 - T.hw - .001 : hit + T.hw + .001; if (Math.abs(nx - p.x) < .26 && !box(W, p, nx, y1, h)) { p.x = nx; hit = 0; } } // a clipped corner slides past
      if (hit) { p.y = -(r1 + 1) - h - .001; if (p.vy > 0) p.vy = 0; p.jump = 0; return; } }
    p.y = y1; return;
  }
  // moving things first
  if (N.plats && p.drop <= 0) for (const o of N.plats) { platPos(W, o, p.t - T.dt, p.tide, o1, 0); platPos(W, o, p.t, p.tide, o2, 0); if (Math.abs(p.x - o2.x) < o.w / 2 + T.hw - .06 && y0 >= o1.y - .06 && y1 <= o2.y + .001) { p.y = o2.y; if (!soft) { p.ref = o.i; p.ground = 1; p.sunk = 0; } p.vy = 0; return; } }
  const r0 = Math.floor(-(y0 + .001)), r1 = Math.floor(-(y1 - .0001));
  if (r0 != r1) { let hit = false, milk = false; for (let c = xa; c <= xb; c++) { const t = W.at(c, r1); if (solid(W, c, r1, p)) { hit = true; if (t == 10) milk = true; } else if (t == 2 && p.drop <= 0 && !(W.out && W.out(c, r1))) hit = true; }
    if (hit) { const s = slopeAt(W, p, y0 + .001); if (s !== null) { p.y = Math.max(s, -r1); p.slope = 1; } else p.y = -r1; if (milk && !soft) { p.vy = p.held ? T.milkHigh : T.milk; p.ground = 0; p.jump = 0; p.coy = 0; ev && ev('milk'); } else { p.ground = 1; p.vy = 0; } return; } }
  p.y = y1; if (!soft || dy < 0) { const s = slopeAt(W, p, p.y + .001); if (s !== null && p.y <= s) { p.y = s; p.ground = 1; p.vy = 0; p.slope = 1; } }
}
// touching things
function after(p, W, N, ev, y0) {
  const cy = p.y + .65;
  if (N.rings && p.mode == 0 && !p.ground && p.vy < 9) for (const o of N.rings) { if (p.cool > 0 && p.last == o.id) continue; const dx = p.x - o.x, dy = cy - o.y, d = Math.hypot(dx, dy); if (d < T.ring.reach && dy < -.35 && d > .5) { p.mode = 1; p.ring = o.id; p.L = Math.min(T.ring.max, Math.max(T.ring.min, d)); p.a = Math.atan2(dx, -dy); p.av = (p.vx * Math.cos(p.a) + p.vy * Math.sin(p.a) * .4) / p.L; p.jump = 0; p.duck = 0; p.ref = -1; ev && ev('ring', o); break; } }
  if (N.seeds && p.mode == 0 && p.cool <= 0) for (const o of N.seeds) if (Math.abs(p.x - o.x) < .85 && Math.abs(cy + .5 - o.y) < 1.05 && (!W.seedFree || W.seedFree(o.id, p))) { p.mode = 2; p.seed = o.id; p.life = T.seed.life; p.ground = 0; p.ref = -1; p.duck = 0; p.jump = 0; p.vy = Math.max(p.vy * .2, 0); ev && ev('seed', o); break; }
  if (p.bell <= 0) { if (N.tides) for (const o of N.tides) if (Math.abs(p.x - o.x) < .75 && Math.abs(cy - o.y - .6) < 1.1) { const b = W.charts[o.chart].body; p.tide ^= 1 << (b - 1); p.bell = 1.6; ev && ev('tide', o); }
    if (N.bells) for (const o of N.bells) if (Math.abs(p.x - o.x) < .75 && Math.abs(cy - o.y - .6) < 1.1) { p.echo = W.charts[o.chart].def.echo || T.echo; p.bell = .5; ev && ev('echo', o); }
    if (N.levers) for (const o of N.levers) if (Math.abs(p.x - o.x) < .7 && Math.abs(cy - o.y - .6) < 1) { p.gate = 1; p.bell = .5; ev && ev('lever', o); } }
  // thorns
  const h = p.duck || p.mode == 3 ? T.hDuck : T.h; for (let r = Math.floor(-(p.y + h - .12)); r <= Math.floor(-(p.y + .1)); r++) for (let c = Math.floor(p.x - .2); c <= Math.floor(p.x + .2); c++) { const t = W.at(c, r); if (t == 6 && p.y < -(r + 1) + .62 || t == 7 && p.y + h > -r - .6) p.hurt = 1; }
  return p;
}
