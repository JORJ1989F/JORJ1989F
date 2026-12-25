// The ten machines. Produced by Jack Orville Rose Jr.
import { angDiff, turnTo } from '../core/rng.js';
let ID = 1;
export function spawnEnemy(w, type, x, z) {
  const d = w.D.enemies[type]; const e = { id: ID++, type, x, z, px: x, pz: z, hp: d.hp, max: d.hp, r: d.r, score: d.score, spd: d.spd * w.df.spd, face: 0, st: 'move', tm: 0, cd: d.cd * w.rng.r(.5, 1.1), enter: 1.05, stun: 0, flash: 0, glow: 0, seed: w.rng.r(0, 9), think: w.rng.r(0, .12), mx: 0, mz: 0, hop: 0, h: 0, walk: 0, dead: false };
  const p = w.nearest(x, z); e.face = Math.atan2(p.z - z, p.x - x); if (type === 'switchman') e.fix = true; return e;
}
const winding = w => { let n = 0; for (const e of w.enemies) if (e.st === 'wind') n++; return n; };
function aimAt(w, e, p, spd) { let tx = p.x, tz = p.z; if (w.df.lead) { const t = Math.hypot(p.x - e.x, p.z - e.z) / (spd * w.df.shot) * w.df.lead; tx += p.vx * t; tz += p.vz * t; } return Math.atan2(tz - e.z, tx - e.x); }
export function enemyStep(w, e, dt) {
  const d = w.D.enemies[e.type], df = w.df; e.px = e.x; e.pz = e.z; e.flash = Math.max(0, e.flash - dt); e.glow = Math.max(0, e.glow - dt * 3);
  if (e.enter > 0) { e.enter -= dt; return; }
  if (e.stun > 0) { e.stun -= dt; e.st = 'move'; e.h = 0; e.hop = 0; return; }
  const p = w.nearest(e.x, e.z), dx = p.x - e.x, dz = p.z - e.z, dist = Math.hypot(dx, dz) || .01, toP = Math.atan2(dz, dx); e.cd -= dt * (p.down ? .3 : 1); e.tm -= dt;
  e.think -= dt; const think = e.think <= 0; if (think) { e.think = .13; e.see = w.los(e.x, e.z, p.x, p.z); }
  const fast = e.fast ? 1.35 : 1; let sx = 0, sz = 0;
  const go = (v, k = 1) => { sx = v[0] * e.spd * k * fast; sz = v[1] * e.spd * k * fast; };
  const wave = Math.sin(w.t * 1.6 + e.seed * 7) * .75; // walk in curves, not straight lines
  const curve = v => { const c = Math.cos(wave), s = Math.sin(wave); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
  const toward = () => { if (think || !e.dir) { let f = w.flow(e.x, e.z); if (f && df.flank && dist > 4) { const s = e.id % 2 ? .7 : -.7, c = Math.cos(s), n = Math.sin(s); f = [f[0] * c - f[1] * n, f[0] * n + f[1] * c]; } e.dir = f || [Math.cos(toP), Math.sin(toP)]; } return e.dir; };
  const awayDir = () => { if (think || !e.adir) e.adir = w.flow(e.x, e.z, true) || [-Math.cos(toP), -Math.sin(toP)]; return e.adir; };
  const canWind = () => e.cd <= 0 && !p.down && winding(w) < df.tokens; const wind = (k = 1) => { e.st = 'wind'; e.tm = d.wind * df.wind * k; e.tm0 = e.tm; w.ev.push({ k: 'wind', x: e.x, z: e.z, type: e.type }); };
  const rest = () => { e.st = 'move'; e.cd = d.cd * df.cd * w.rng.r(.8, 1.25); };
  // hot floor and presses are avoided by smarter machines only
  if (df.dodge && think && e.type !== 'switchman') for (const s of w.shots) if (s.on) { const rx = e.x - s.x, rz = e.z - s.z, l = Math.hypot(s.vx, s.vz), al = (rx * s.vx + rz * s.vz) / l; if (al > 0 && al < 4 && Math.abs(rx * s.vz - rz * s.vx) / l < .6) { const q = Math.sign(rx * -s.vz + rz * s.vx) || 1; e.side = [-s.vz / l * q, s.vx / l * q]; e.sideT = .22; } }
  switch (e.type) {
    case 'stevedore': case 'riveter': {
      const far = e.type === 'riveter' ? 5 : 3.2;
      if (e.st === 'move') { if (!e.see || dist > d.range * .8) go(curve(toward())); else if (dist < far * .7 && e.type === 'riveter') go(awayDir(), .9); else go([-Math.sin(toP) * Math.sign(wave || 1), Math.cos(toP) * Math.sign(wave || 1)], .55); if (canWind() && e.see && dist < d.range) wind(); e.face = turnTo(e.face, e.see ? toP : Math.atan2(sz, sx), 5 * dt); }
      else if (e.st === 'wind') { e.glow = 1; e.face = turnTo(e.face, toP, 4 * dt); if (e.tm <= 0) { e.st = 'fire'; e.n = e.type === 'riveter' ? 3 : 1; e.tm = 0; e.aim = aimAt(w, e, p, d.shot); } }
      else if (e.st === 'fire') { if (e.tm <= 0) { w.eshot(e.x + Math.cos(e.aim) * .55, e.z + Math.sin(e.aim) * .55, e.aim + (e.type === 'riveter' ? (e.n - 2) * .05 : 0), d.shot, { own: e.id }); w.ev.push({ k: 'eshot', x: e.x, z: e.z }); e.kick = 1; e.tm = .13; if (--e.n <= 0) rest(); } } break;
    }
    case 'skip': {
      if (e.st === 'move') { e.face = turnTo(e.face, toP, 8 * dt); if (e.cd <= 0) { const v = toward(), a = Math.atan2(v[1], v[0]) + w.rng.r(-.75, .75); e.hd = a; e.st = 'wind'; e.tm = d.wind * df.wind; } }
      else if (e.st === 'wind') { e.sq = 1; if (e.tm <= 0) { e.st = 'hop'; e.tm = .55; e.hop = .55; e.sq = 0; w.ev.push({ k: 'hop', x: e.x, z: e.z }); } }
      else { e.hop -= dt; const t = 1 - e.hop / .55; e.h = Math.sin(Math.min(1, t) * Math.PI) * 1.0; e.hd = turnTo(e.hd, toP, 1.3 * dt); go([Math.cos(e.hd), Math.sin(e.hd)]); e.face = e.hd; if (e.hop <= 0) { e.h = 0; e.st = 'move'; e.cd = d.cd * df.cd * w.rng.r(.8, 1.4); w.ev.push({ k: 'hopland', x: e.x, z: e.z }); } }
      break;
    }
    case 'bulwark': {
      if (e.st === 'move') { let t = null; for (const o of w.enemies) if (o !== e && !o.dead && (o.type === 'welder' || o.type === 'fitter' || o.type === 'riveter')) { t = o; break; } if (t && dist > 3) { const gx = t.x + dx / dist * 0 + (p.x - t.x) * .35 - e.x, gz = t.z + (p.z - t.z) * .35 - e.z, l = Math.hypot(gx, gz); if (l > .5 && w.los(e.x, e.z, e.x + gx, e.z + gz)) go([gx / l, gz / l]); else if (l > .5) go(toward()); } else go(curve(toward())); e.face = turnTo(e.face, toP, d.turn * dt); if (canWind() && dist < 3.2 && e.see) wind(); }
      else if (e.st === 'wind') { e.glow = 1; if (e.tm <= 0) { e.st = 'bash'; e.tm = .38; e.hd = e.face; w.ev.push({ k: 'bash', x: e.x, z: e.z }); } }
      else { go([Math.cos(e.hd), Math.sin(e.hd)], 4.6); if (e.tm <= 0) { rest(); e.stun = .9; } } break;
    }
    case 'welder': {
      if (e.st === 'move') { let t = null; for (const o of w.enemies) if (o.type === 'bulwark' && !o.dead) { t = o; break; } if (t) { const a = Math.atan2(t.z - p.z, t.x - p.x), gx = t.x + Math.cos(a) * 1.5 - e.x, gz = t.z + Math.sin(a) * 1.5 - e.z, l = Math.hypot(gx, gz); if (l > .4) go([gx / l, gz / l], 1.2); } else if (dist < 4) go(awayDir()); else go(curve(toward()), dist > 7 ? 1 : .5); e.face = turnTo(e.face, toP, 5 * dt); if (canWind() && dist < d.range) wind(); }
      else if (e.st === 'wind') { e.glow = 1; e.face = turnTo(e.face, toP, 4 * dt); if (e.tm <= 0) { const a = aimAt(w, e, p, d.shot), T = Math.min(1.8, dist / (d.shot * df.shot)); for (const s of [-1, 1]) w.eshot(e.x, e.z, a + s * .85, d.shot * 1.15, { own: e.id, av: -s * 1.7 / T, avT: T, kind: 'arc' }); w.ev.push({ k: 'arcshot', x: e.x, z: e.z }); rest(); } } break;
    }
    case 'slagger': {
      if (e.st === 'move') { if (dist > 8) go(curve(toward())); else if (dist < 3.5) go(awayDir()); else go([-Math.sin(toP) * Math.sign(wave), Math.cos(toP) * Math.sign(wave)], .5); e.face = turnTo(e.face, toP, 4 * dt); if (canWind() && dist < d.range) wind(); }
      else if (e.st === 'wind') { e.glow = 1; if (e.tm <= 0) { w.telegraph({ x: p.x + (df.lead ? p.vx * .5 : 0), z: p.z + (df.lead ? p.vz * .5 : 0), r: 1.05, T: 1.05 * Math.max(.8, df.wind), fall: 'slag', puddle: 2.6, fx: e.x, fz: e.z }); w.ev.push({ k: 'lob', x: e.x, z: e.z }); rest(); } } break;
    }
    case 'bellows': {
      e.h = .55 + Math.sin(w.t * 2.2 + e.seed) * .12; const a = w.t * .8 + e.seed, R = 3.8, gx = p.x + Math.cos(a) * R + Math.sin(a * 2.3) * 1.4 - e.x, gz = p.z + Math.sin(a) * R - e.z, l = Math.hypot(gx, gz) || 1;
      if (e.st === 'move') { go([gx / l, gz / l], Math.min(1.2, l)); e.face = turnTo(e.face, toP, 3 * dt); if (canWind() && dist < 8) wind(); }
      else if (e.st === 'wind') { e.glow = 1; e.sq = 1; if (e.tm <= 0) { e.sq = 0; const o = w.rng.r(0, .78); for (let i = 0; i < 8; i++) w.eshot(e.x, e.z, o + i * .785, d.shot, { own: e.id }); w.ev.push({ k: 'puff', x: e.x, z: e.z }); rest(); } } break;
    }
    case 'switchman': {
      const ally = w.override > 0; e.ally = ally; let tgt = p; if (ally) { let bd = 1e9; tgt = null; for (const o of w.foes()) if (o !== e && !o.dead && o.type !== 'switchman') { const q = Math.hypot(o.x - e.x, o.z - e.z); if (q < bd) { bd = q; tgt = o; } } }
      if (!tgt) break; const ta = Math.atan2(tgt.z - e.z, tgt.x - e.x);
      if (e.st === 'move') { e.face = turnTo(e.face, ta, 2.2 * dt); if ((ally && e.cd < 2.2) || (canWind() && dist < 13)) { e.st = 'wind'; e.tm = d.wind * df.wind + 1.3; const s = w.rng.chance(.5) ? 1 : -1; e.beam = w.laser({ x: e.x, z: e.z, a: ta - s * .5, av: s * .85 * df.spd, warn: d.wind * df.wind, on: 1.3, owner: e, ally }); } }
      else { e.glow = 1; e.face = e.beam.a; if (e.tm <= 0) rest(); } break;
    }
    case 'courier': {
      if (e.st === 'move') { const s = e.id % 2 ? 1 : -1; if (!e.see || dist > 7.5) go(toward()); else { const k = (dist - 4.6) * .5, a = toP + s * 1.571; go([Math.cos(a) + Math.cos(toP) * k, Math.sin(a) + Math.sin(toP) * k], .9); } if (sx || sz) e.face = turnTo(e.face, Math.atan2(sz, sx), 9 * dt); if (canWind() && e.see && dist < d.range) wind(); }
      else if (e.st === 'wind') { e.glow = 1; const s = e.id % 2 ? 1 : -1, a = toP + s * 1.571; go([Math.cos(a), Math.sin(a)], .6); if (e.tm <= 0) { const q = aimAt(w, e, p, d.shot); w.eshot(e.x, e.z, q, d.shot, { own: e.id }); w.ev.push({ k: 'eshot', x: e.x, z: e.z }); rest(); } } break;
    }
    case 'fitter': {
      let t = null, bd = 1e9; for (const o of w.enemies) if (o !== e && !o.dead && o.enter <= 0 && o.hp < o.max) { const q = Math.hypot(o.x - e.x, o.z - e.z); if (q < bd) { bd = q; t = o; } } if (w.boss && !w.boss.dead && !t && w.boss.kind === 'mini') { t = w.boss; bd = Math.hypot(t.x - e.x, t.z - e.z); }
      e.mend = null; if (t && bd < 3.6 && w.los(e.x, e.z, t.x, t.z)) { e.mend = t; if (t.isBoss) t.hp = Math.min(t.max * .9, t.hp + 1.2 * dt); else t.hp = Math.min(t.max, t.hp + 1.8 * dt); e.face = turnTo(e.face, Math.atan2(t.z - e.z, t.x - e.x), 8 * dt); if (dist < 3) go(awayDir()); } else if (t) { const l = bd; go([(t.x - e.x) / l, (t.z - e.z) / l]); e.face = turnTo(e.face, Math.atan2(sz, sx), 8 * dt); } else { go(dist < 7 ? awayDir() : [0, 0]); if (sx || sz) e.face = turnTo(e.face, Math.atan2(sz, sx), 8 * dt); }
      if (w.t % 6 < dt && !t && dist < 6 && e.see) w.eshot(e.x, e.z, toP, 4, { own: e.id }); break;
    }
  }
  if (e.sideT > 0) { e.sideT -= dt; sx += e.side[0] * 3.4; sz += e.side[1] * 3.4; }
  if (!e.fix) {
    const f = w.floorAt(e.x, e.z); if (f >= 1 && f <= 4 && e.type !== 'bellows') { const b = w.B.hazards.belt; sx += [b, 0, -b, 0][f - 1]; sz += [0, b, 0, -b][f - 1]; }
    for (const o of w.enemies) if (o !== e && !o.dead) { const ox = e.x - o.x, oz = e.z - o.z, q = Math.hypot(ox, oz), m = e.r + o.r; if (q < m && q > .01) { sx += ox / q * (m - q) * 9; sz += oz / q * (m - q) * 9; } }
    if (e.type !== 'bellows' && e.type !== 'skip' && (sx || sz) && w.isHot(e.x + Math.sign(sx) * .7, e.z + Math.sign(sz) * .7) && !w.isHot(e.x, e.z)) { sx = sz = 0; }
    e.x += sx * dt; e.z += sz * dt; e.walk += Math.hypot(sx, sz) * dt; e.vx = sx; e.vz = sz; if (w.collide(e, Math.min(e.r, .46), e.type === 'bellows') && e.st === 'bash') { rest(); e.stun = 1.1; w.ev.push({ k: 'tink', x: e.x, z: e.z }); }
  }
  if (!p.down && dist < e.r * .72 + w.B.player.hitRadius && e.h < .75) w.hitPlayer(p, e.type);
}
