// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Opponents. Each one is a few clear states with a reason to change.
import { TAU, clamp, wrapA } from './util.js';
import { edge } from './patterns.js';
const steer = (s, f, tx, ty, sp, turn, dt) => { // curved flight: the heading can only turn so fast
  const want = Math.atan2(s.dy(ty - f.y), s.dx(tx - f.x)); f.h += clamp(wrapA(want - f.h), -turn * dt, turn * dt);
  const k = 1 - Math.exp(-4 * dt); f.vx += (Math.cos(f.h) * sp - f.vx) * k; f.vy += (Math.sin(f.h) * sp - f.vy) * k;
};
const aim = (s, f, p, speed) => { // aims at where you are; harder modes lead the shot
  const dx = s.dx(p.x - f.x), dy = s.dy(p.y - f.y), t = Math.hypot(dx, dy) / speed * s.mod.lead; return Math.atan2(dy + p.vy * t, dx + p.vx * t);
};
const dist = (s, a, b) => Math.hypot(s.dx(a.x - b.x), s.dy(a.y - b.y));
const seen = (s, f) => { const c = s.focus(); return Math.abs(s.dx(f.x - c.x)) < s.viewW / 2 && Math.abs(s.dy(f.y - c.y)) < s.viewH / 2; };
export const FOES = {
  gnat(s, f, p, dt) {
    if (!f.init) { f.init = 1; f.side = s.rng.sign(); f.goal = 0; }
    f.t2 -= dt; if (f.t2 <= 0) { f.t2 = s.rng.range(1.6, 2.4); f.side *= -1; const a = Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)) + f.side * 0.5; f.tx = p.x + Math.cos(a) * 9; f.ty = p.y + Math.sin(a) * 9; }
    steer(s, f, f.tx + Math.cos(f.t * 3) * 3, f.ty + Math.sin(f.t * 3) * 3, f.speed, 2.6, dt);
    if (s.mod.cunning && f.fire <= 0 && dist(s, f, p) < 11 && seen(s, f)) { f.fire = 2.6; s.shoot('bead', f.x, f.y, aim(s, f, p, 9), 9, 4); }
    f.a = f.h;
  },
  hauler(s, f, p, dt) {
    f.t2 -= dt; if (f.t2 <= 0) { f.t2 = 5; const a = s.rng.range(0, TAU); f.tx = p.x + Math.cos(a) * 12; f.ty = p.y + Math.sin(a) * 9; }
    steer(s, f, f.tx, f.ty, f.speed, 0.7, dt); f.a = f.h;
    if (f.fire <= 0 && seen(s, f)) { f.fire = 2.6 / s.mod.fire; const m = s.shoot('mine', f.x - Math.cos(f.h) * 2, f.y - Math.sin(f.h) * 2, f.h + Math.PI, 1.4, 9); if (m) s.emit('drop', f.x, f.y); }
  },
  lancer(s, f, p, dt) {
    const d = dist(s, f, p);
    if (f.st === 0) { // circle at a distance
      const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + f.side * 0.6; steer(s, f, p.x + Math.cos(a) * 12, p.y + Math.sin(a) * 10, f.speed * s.spd, 3, dt);
      f.a += wrapA(Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)) - f.a) * (1 - Math.exp(-6 * dt));
      if (f.fire <= 0 && d < 20 && seen(s, f)) { f.st = 1; f.t2 = 0.75 * s.mod.warn; f.aim = aim(s, f, p, 26); s.warnLine(f.x, f.y, f.aim, 40, f.t2, f); }
    } else { // hold still, show the line, then three needles
      f.vx *= 1 - 3 * dt; f.vy *= 1 - 3 * dt; f.a += wrapA(f.aim - f.a) * (1 - Math.exp(-14 * dt)); f.t2 -= dt;
      if (f.t2 <= 0) { for (let i = -1; i <= 1; i++) s.shoot('needle', f.x + Math.cos(f.aim) * 1.4, f.y + Math.sin(f.aim) * 1.4, f.aim + i * 0.035, 25 + i, 2.4); f.st = 0; f.side *= s.rng.sign(); f.fire = 3 / s.mod.fire; f.vx -= Math.cos(f.aim) * 5; f.vy -= Math.sin(f.aim) * 5; }
    }
  },
  warden(s, f, p, dt) { // stands between you and its partner
    const m = f.mate && !f.mate.dead && f.mate.uid === f.mateId ? f.mate : null; let tx, ty;
    if (m) { const a = Math.atan2(s.dy(p.y - m.y), s.dx(p.x - m.x)); tx = m.x + Math.cos(a) * 3.6; ty = m.y + Math.sin(a) * 3.6; } else { const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + 0.3; tx = p.x + Math.cos(a) * 9; ty = p.y + Math.sin(a) * 8; }
    steer(s, f, tx, ty, f.speed * (m ? 1.2 : 1), 5, dt); f.a += wrapA(Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)) - f.a) * (1 - Math.exp(-(m ? 5 : 2.6) * dt));
    if (f.fire <= 0 && seen(s, f)) { f.fire = 2.8 / s.mod.fire; s.emit('tell', f.x, f.y); for (let i = -1; i <= 1; i++) s.shoot('bead', f.x + Math.cos(f.a) * 1.6, f.y + Math.sin(f.a) * 1.6, f.a + i * 0.3, 7.5 * s.spd, 5); }
  },
  sting(s, f, p, dt) { // hides behind a warden and snipes
    const m = f.mate && !f.mate.dead && f.mate.uid === f.mateId ? f.mate : null, a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + f.side * (m ? 0.05 : 0.35);
    steer(s, f, p.x + Math.cos(a) * (m ? 14 : 13), p.y + Math.sin(a) * 11, f.speed, 3.2, dt); f.a = Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x));
    if (f.st === 0 && f.fire <= 0 && seen(s, f)) { f.st = 1; f.t2 = 0.6 * s.mod.warn; f.n = 0; s.emit('tell', f.x, f.y); f.glow = 1; }
    if (f.st === 1) { f.t2 -= dt; if (f.t2 <= 0) { s.shoot('needle', f.x, f.y, aim(s, f, p, 17), 17 * s.spd, 3.2); f.t2 = 0.16; if (++f.n >= 4) { f.st = 0; f.glow = 0; f.fire = 3 / s.mod.fire; if (s.mod.cunning) f.side *= -1; } } }
  },
  clamp(s, f, p, dt) { // plays dead, rattles, then springs
    const d = dist(s, f, p);
    if (f.st === 0) { if (!f.init) { f.init = 1; const a = Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)) + s.rng.range(-0.4, 0.4); f.vx = Math.cos(a) * 3.4; f.vy = Math.sin(a) * 3.4; f.w = s.rng.range(-1, 1); } f.a += f.w * dt; if (d < 11 && f.t > 1.4) { f.st = 1; f.t2 = 0.62 * s.mod.warn; s.emit('rattle', f.x, f.y); } }
    else if (f.st === 1) { f.vx *= 1 - 4 * dt; f.vy *= 1 - 4 * dt; f.a = Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)); f.aim = aim(s, f, p, f.speed); f.t2 -= dt; if (f.t2 <= 0) { f.st = 2; f.t2 = 0.75; f.vx = Math.cos(f.aim) * f.speed; f.vy = Math.sin(f.aim) * f.speed; f.a = f.aim; s.emit('spring', f.x, f.y); } }
    else if (f.st === 2) { f.t2 -= dt; if (f.t2 <= 0) { f.st = 3; f.t2 = 1.7; } }
    else { f.vx *= 1 - 1.5 * dt; f.vy *= 1 - 1.5 * dt; f.a += 5 * dt; f.t2 -= dt; if (f.t2 <= 0) { f.st = 0; f.w = 0.6; f.t = 0.6; } }
  },
  welder(s, f, p, dt) { // repairs others, throws spinning bar
    f.t2 -= dt; if (f.t2 <= 0) { f.t2 = 0.3; f.heal = null; let bd = 11; for (let i = 0; i < s.foes.n; i++) { const o = s.foes.items[i]; if (o === f || o.dead || o.hp >= o.max || o.type === 'welder') continue; const d = dist(s, f, o); if (d < bd) { bd = d; f.heal = o; } } }
    if (f.heal && !f.heal.dead) { steer(s, f, f.heal.x, f.heal.y, f.speed, 3, dt); if (dist(s, f, f.heal) < 7) f.heal.hp = Math.min(f.heal.max, f.heal.hp + 2.2 * dt); }
    else { const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + f.side * 0.5; steer(s, f, p.x + Math.cos(a) * 11, p.y + Math.sin(a) * 9, f.speed, 2, dt); }
    f.a += wrapA(Math.atan2(s.dy(p.y - f.y), s.dx(p.x - f.x)) - f.a) * (1 - Math.exp(-4 * dt));
    if (f.fire <= 0 && seen(s, f)) { f.fire = 2.4 / s.mod.fire; s.emit('tell', f.x, f.y); s.shoot('bar', f.x, f.y, aim(s, f, p, 9), 9 * s.spd, 5); }
  },
  siphon(s, f, p, dt) { // wide sweeps that leave a burning trail
    f.t2 -= dt; if (f.t2 <= 0) { f.t2 = 2.6; f.side *= -1; }
    const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + f.side * 1.1; steer(s, f, p.x + Math.cos(a) * 7.5, p.y + Math.sin(a) * 7.5, f.speed * s.spd, 1.9, dt); f.a = f.h;
    f.trail = (f.trail || 0) - dt; if (f.trail <= 0 && seen(s, f)) { f.trail = 0.17; s.shoot('burn', f.x - Math.cos(f.h) * 1.6, f.y - Math.sin(f.h) * 1.6, 0, 0, s.mod.cunning ? 4.2 : 2.8); }
  },
  howler(s, f, p, dt) { // slow gun platform: spiral, then a breather
    const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)); steer(s, f, p.x + Math.cos(a) * 11, p.y + Math.sin(a) * 8.5, f.speed, 1.2, dt); f.a += 0.7 * dt; f.t2 -= dt;
    if (f.st === 0) { if (f.t2 <= 0 && seen(s, f)) { f.st = 1; f.t2 = 0.8 * s.mod.warn; s.emit('charge', f.x, f.y); f.glow = 1; f.dir = s.rng.sign(); f.sp = s.rng.range(0, TAU); } }
    else if (f.st === 1) { if (f.t2 <= 0) { f.st = 2; f.t2 = 3.2; } }
    else { f.gun = (f.gun || 0) - dt; if (f.gun <= 0) { f.gun = 0.13 / s.mod.fire; f.sp += f.dir * 0.33; const n = s.mod.cunning ? 4 : 3; for (let i = 0; i < n; i++) s.shoot('bead', f.x, f.y, f.sp + i / n * TAU, 7 * s.spd, 5); } if (f.t2 <= 0) { f.st = 0; f.t2 = 2.2; f.glow = 0; } }
  },
  coremite(s, f, p, dt) { // rides a rock and drives it at you
    if (f.host && (f.host.dead || f.host.uid !== f.hostId)) { f.host = null; f.t2 = 1.1; f.vx = s.rng.range(-6, 6); f.vy = s.rng.range(-6, 6); }
    if (f.host) {
      const r = f.host, a = Math.atan2(s.dy(p.y - r.y), s.dx(p.x - r.x)), k = 7 * s.spd * dt; r.path = null; r.vx += Math.cos(a) * k; r.vy += Math.sin(a) * k; const v = Math.hypot(r.vx, r.vy), cap = 7.5 * s.spd; if (v > cap) { r.vx *= cap / v; r.vy *= cap / v; }
      f.off = (f.off || 0) + 0.9 * dt; f.x = s.wx(r.x + Math.cos(f.off) * r.r); f.y = s.wy(r.y + Math.sin(f.off) * r.r); f.vx = r.vx; f.vy = r.vy; f.a = f.off; return;
    }
    f.t2 -= dt; let best = null, bd = 30; if (f.t2 <= 0) for (let i = 0; i < s.rocks.n; i++) { const r = s.rocks.items[i]; if (r.dead || r.size < 2 || r.rider) continue; const d = dist(s, f, r); if (d < bd) { bd = d; best = r; } }
    if (best) { steer(s, f, best.x, best.y, f.speed * 1.5, 6, dt); if (bd < best.r + 1.2) { f.host = best; f.hostId = best.uid; best.rider = f.uid; f.off = Math.atan2(s.dy(f.y - best.y), s.dx(f.x - best.x)); s.emit('latch', f.x, f.y); } }
    else { steer(s, f, p.x + Math.cos(f.t) * 8, p.y + Math.sin(f.t) * 8, f.speed, 3, dt); if (f.fire <= 0 && seen(s, f)) { f.fire = 2.6; s.shoot('bead', f.x, f.y, aim(s, f, p, 9), 9, 4); } }
    f.a = f.h;
  },
  magpie(s, f, p, dt) { // Krell: a duel, with a new tool in each zone
    const low = f.hp < f.max * 0.45; f.t2 -= dt;
    if (f.st === 0) { // weave
      const a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + f.side * 0.8; steer(s, f, p.x + Math.cos(a) * 11, p.y + Math.sin(a) * 9, f.speed * (low ? 1.15 : 0.95), 3.4, dt);
      f.a += wrapA(aim(s, f, p, 20) - f.a) * (1 - Math.exp(-7 * dt));
      if (f.fire <= 0) { f.fire = (low ? 0.75 : 1) / s.mod.fire; for (const i of [-1, 1]) s.shoot('needle', f.x + Math.cos(f.a + i) * 0.8, f.y + Math.sin(f.a + i) * 0.8, f.a, 16 * s.spd, 3); }
      if (f.t2 <= 0) { f.side *= s.rng.sign(); f.st = f.n++ % 2 ? 1 : 2; f.t2 = 0.75 * s.mod.warn; f.aim = aim(s, f, p, 20); if (f.st === 1) s.warnLine(f.x, f.y, f.aim, 32, f.t2, f); else s.emit('charge', f.x, f.y); }
    } else if (f.st === 1) { f.vx *= 1 - 4 * dt; f.vy *= 1 - 4 * dt; f.a = f.aim; if (f.t2 <= 0) { f.st = 3; f.t2 = 0.62; s.emit('spring', f.x, f.y); f.vx = Math.cos(f.aim) * 30; f.vy = Math.sin(f.aim) * 30; f.h = f.aim; } }
    else if (f.st === 3) { if (f.t2 <= 0) { f.st = 0; f.t2 = low ? 1.7 : 2.4; for (let i = 0; i < 10; i++) s.shoot('bead', f.x, f.y, i / 10 * TAU, 7 * s.spd, 4); } }
    else { f.vx *= 1 - 3 * dt; f.vy *= 1 - 3 * dt; if (f.t2 <= 0) { f.st = 0; f.t2 = low ? 1.7 : 2.4; const g = f.gadget;
      if (g === 'volley') for (let i = -4; i <= 4; i++) s.shoot('bead', f.x, f.y, f.aim + i * 0.17, (9 - Math.abs(i) * 0.4) * s.spd, 4);
      if (g === 'decoys') { for (let i = 0; i < 2; i++) { const d = s.addFoe('gnat', f.x, f.y); if (d) { d.type = 'gnat'; d.decoy = 1; d.r = 1.3; d.hp = 2; d.h = f.aim + (i ? 1 : -1); } } for (let i = 0; i < 8; i++) s.shoot('needle', f.x, f.y, i / 8 * TAU, 10 * s.spd, 4); }
      if (g === 'grapple') for (let i = -1; i <= 1; i++) { const a = f.aim + i * 0.35, r = s.addRock(f.x + Math.cos(a) * 3, f.y + Math.sin(a) * 3, Math.cos(a) * 14, Math.sin(a) * 14, 2, 'wreck'); if (r) r.grace = 0.25; }
      if (g === 'firebombs') for (let i = -1; i <= 1; i++) s.shoot('bomb', f.x, f.y, f.aim + i * 0.5, 10, 1.3);
    } }
  },
  stone(s, f, p, dt) { // the Walking Stone: one hill with a crew inside
    steer(s, f, p.x, p.y, f.speed * (f.hp < f.max * 0.5 ? 1.5 : 1), 0.9, dt); f.a += 0.25 * dt; f.t2 -= dt;
    if (f.t2 <= 0) { f.n++; f.t2 = 3; s.emit('charge', f.x, f.y);
      if (f.n % 3 === 0) { for (let i = 0; i < 2; i++) s.addFoe('coremite', f.x + Math.cos(i * 3) * 6, f.y + Math.sin(i * 3) * 6); }
      else if (f.n % 3 === 1) { const a = aim(s, f, p, 12); for (let i = -1; i <= 1; i++) { const b = a + i * 0.5, r = s.addRock(f.x + Math.cos(b) * 6.5, f.y + Math.sin(b) * 6.5, Math.cos(b) * 9, Math.sin(b) * 9, 2, 'ember'); if (r) r.grace = 0.3; } }
      else { const g = s.rng.range(0, TAU); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; if (Math.abs(wrapA(a - g)) < 0.42) continue; s.shoot('bead', f.x + Math.cos(a) * 5, f.y + Math.sin(a) * 5, a, 6.4 * s.spd, 5); } } }
  }
};
export { steer, aim, dist, seen, edge };
