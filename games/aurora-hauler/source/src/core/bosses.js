// Aurora Hauler. Produced by Jack Orville Rose Jr. Five bosses and five mini bosses. Each phase is a small script; heavy fire always warns first.
import { clamp, lerp, TAU } from './util.js';
import { spawn } from './foes.js';
export const BOSS = {
  gantry:  { name: 'The Gantry', who: 'burl', hp: [75, 95, 300] }, auger: { name: 'The Auger', who: 'madge', hp: [85, 95, 260] },
  shear:   { name: 'The Shear', who: 'lune', hp: [95, 150, 220] }, rookery: { name: 'The Rookery', who: 'quill', hp: [85, 110, 300] },
  warden:  { name: 'The Cold Warden', who: 'osk', hp: [90, 260, 380] },
  nine:    { name: 'Rover Nine', who: 'cass', mini: 1, hp: [150] }, crab: { name: 'Steam Crab', who: 'madge', mini: 1, hp: [85] }, hook: { name: 'Loose Hook', who: 'lune', mini: 1, hp: [60] },
  twins:   { name: 'Paired Lancers', who: 'quill', mini: 1, hp: [190] }, four: { name: 'Rover Four', who: 'osk', mini: 1, hp: [190] }
};
const part = (id, r, o = {}) => ({ id, x: 0, y: 0, rx: 0, ry: 0, r, weak: 1, on: 1, flash: 0, ...o });
export function makeBoss(S, type, phase = 0) {
  const T = BOSS[type], k = S.D.hp * (S.players.length > 1 ? 1.5 : 1) * (1 + 0.16 * Math.max(0, S.powerAvg() - 1));
  const b = { id: S.uid++, type, mini: !!T.mini, name: T.name, who: T.who, phase, phases: T.hp.length, max: T.hp.map(h => h * k), k: 0, t: 0, w: 0, tx: 12, ty: 8, rx: 30, ry: type === 'gantry' ? 8.6 : 8, sp: 7, parts: [], pose: {}, dead: 0, trans: 0, shield: 0, flash: 0 };
  b.hp = b.max[phase]; DEF[type].init(S, b); b.gen = DEF[type].run(S, b); return b;
}
const go = (b, x, y, sp) => { b.tx = x; b.ty = y; if (sp) b.sp = sp; };
export function stepBoss(S, b, dt) {
  b.k += dt; if (b.flash > 0) b.flash -= dt; for (const p of b.parts) if (p.flash > 0) p.flash -= dt;
  if (b.dead) { b.dead += dt; DEF[b.type].move(S, b, dt); place(S, b); return; }
  if (b.trans > 0) { b.trans -= dt; if (b.trans <= 0) { DEF[b.type].init(S, b); b.gen = DEF[b.type].run(S, b); b.w = 0.5; } }
  else if (S.stun <= 0 || b.type === 'rookery') { b.w -= dt; let n = 0; while (b.w <= 0 && n++ < 8) { const r = b.gen.next(); if (r.done) { b.gen = DEF[b.type].run(S, b); b.w += 0.1; } else b.w += r.value; } }
  const e = 1 - Math.exp(-b.sp * dt * 0.42); b.rx += (b.tx - b.rx) * e; b.ry += (b.ty - b.ry) * e; DEF[b.type].move(S, b, dt); place(S, b);
}
const place = (S, b) => { b.x = S.cam + b.rx; b.y = S.gy + b.ry; for (const p of b.parts) { p.x = S.cam + p.rx; p.y = S.gy + p.ry; } };
const W = (S, t) => t * S.D.fire;
const pick = (S, ...a) => S.rng.pick(a);
const DEF = {
  gantry: {
    init(S, b) { b.parts = b.phase < 2 ? [part('cab', 1.25)] : [part('cab', 1.3), part('leg', 0.9, { weak: 0 })]; },
    *run(S, b) {
      const w = S.D.warn; for (;;) {
        if (b.phase === 0) { go(b, pick(S, 11, 12.5, 14), 8.6, 9); yield 0.7; S.drop(b.tx, 'crate'); yield 0.75 * w; go(b, pick(S, 0, 2, 4), 8.6, 6); yield 0.9; S.aim(b.x, b.y - 1, 7.0, 3, 0.46); yield W(S, 1.0); S.aim(b.x, b.y - 1, 7.2, 1); yield W(S, 0.9); }
        else if (b.phase === 1) { S.ev('bosswarn', b); yield 0.5 * w; spawn(S, 'cargo', 1); yield 0.9; go(b, pick(S, -1, 2, 5), 8.6, 7); yield 0.8; S.aim(b.x, b.y - 1, 7.2, 3, 0.46); yield W(S, 1.2); go(b, pick(S, 11, 13), 8.6, 9); yield 0.6; S.drop(b.tx, 'crate'); yield 0.7; if (S.rng.f() < 0.5) spawn(S, 'flake', 4); go(b, pick(S, 0, 3), 8.6, 7); yield W(S, 1.4); }
        else { go(b, 11.5, 2.2, 6); yield 0.8; S.fan(b.x - 1, b.y, 7, 4, Math.PI, 0.9); yield W(S, 1.1); S.quake(15); yield 0.9 * w; go(b, 11.5, 3.9, 6); yield 0.4; S.aim(b.x - 1, b.y, 8, 1); yield W(S, 0.8); S.aim(b.x - 1, b.y, 8, 1); yield W(S, 0.8); go(b, 12, 1.5, 6); S.drop(9, 'crate'); yield W(S, 1.5); }
      }
    },
    move(S, b, dt) { const p = b.parts[0]; p.rx = b.rx; p.ry = b.ry - (b.phase < 2 ? 0.4 : 0); if (b.parts[1]) { b.parts[1].rx = b.rx + 3; b.parts[1].ry = 1; } b.pose.walk = (b.pose.walk || 0) + dt; }
  },
  auger: {
    init(S, b) { const n = 11; b.n = n; b.parts = []; for (let i = 0; i < n; i++) b.parts.push(part(i ? 's' + i : 'head', i ? 0.85 : 1.15, { weak: i === 0 || i % 3 === 0 ? 1 : 0, hurt: 1 })); b.mode = 'hide'; b.u = 0; },
    *run(S, b) {
      const w = S.D.warn; for (;;) {
        if (b.phase === 0 || (b.phase === 1 && S.rng.f() < 0.5)) { b.mode = 'warn'; S.ev('rumble', { x: S.cam + 15, y: S.gy }); yield 0.8 * w; b.mode = 'arc'; b.u = 0; b.top = b.phase ? 7.2 : 8.4; S.ev('burst', { x: S.cam + 15, y: S.gy }); for (let i = 0; i < 4; i++) { yield 0.75; S.shotsFrom(b.parts[Math.min(3 + i, 9)], 6.5, b.phase ? 2 : 1); } yield 1.1; b.mode = 'hide'; if (b.phase) { spawn(S, 'roller', 2); } yield W(S, 0.9); }
        else if (b.phase === 1) { b.mode = 'warn'; S.ev('rumble', { x: S.cam + 12, y: S.gy }); yield 0.8 * w; b.mode = 'peek'; b.u = 0; S.ev('burst', { x: S.cam + 12, y: S.gy }); yield 0.7; for (let i = 0; i < 3; i++) { S.fan(b.parts[0].x - 1, b.parts[0].y, 7.2, 4, Math.PI, 0.85); yield W(S, 0.95); } b.mode = 'down'; yield 0.7; b.mode = 'hide'; yield 0.3; }
        else { b.mode = 'peek'; if (!b.up) { b.up = 1; b.u = 0; } S.pull = 1; S.ev('suck', b); spawn(S, 'roller', S.D.brutal ? 3 : 2, { back: 1, r: 0.6 }); yield 2.6; S.pull = 0; yield 0.3; S.fan(b.parts[0].x - 1, b.parts[0].y, 7.4, 5, Math.PI, 1.0); yield W(S, 0.9); S.fan(b.parts[0].x - 1, b.parts[0].y, 7.4, 4, Math.PI, 0.8); yield W(S, 0.9); S.quake(16); yield W(S, 1.2); }
      }
    },
    move(S, b, dt) {
      b.u += dt; const P = b.parts, n = P.length;
      for (let i = 0; i < n; i++) { const p = P[i]; if (b.mode === 'arc') { const u = (b.u - i * 0.13) / 2.9; p.rx = 15 - u * 21; p.ry = -3.5 + Math.sin(clamp(u, 0, 1) * Math.PI) * (b.top + 3.5) + (u < 0 || u > 1 ? -4 : 0); p.on = u > 0.04 && u < 0.96 ? 1 : 0; }
        else if (b.mode === 'peek') { const e = clamp(b.u / 0.5, 0, 1), s = i * 0.95; p.rx = 11.8 + s * 0.55 + Math.sin(b.k * 1.6 - i * 0.5) * 0.3 * (1 - i / n) - (i === 0 ? 0.5 : 0); p.ry = (2.0 + Math.sin(b.k * 1.9) * 0.9 + Math.sin(Math.min(1, s / 5) * Math.PI) * 1.8 - Math.max(0, s - 4) * 1.6) * e - 4 * (1 - e); p.on = p.ry > -0.5 ? 1 : 0; }
        else { p.ry += (-7 - p.ry) * Math.min(1, dt * 5); p.on = 0; } }
      b.rx = P[0].rx; b.ry = P[0].ry;
    }
  },
  shear: {
    init(S, b) { b.parts = [part('core', 1.25), part('blade', 1.35, { weak: 0, hurt: 1, on: 0 }), part('blade2', 1.35, { weak: 0, hurt: 1, on: 0 })]; b.bl = [null, null]; },
    *run(S, b) {
      const w = S.D.warn, cut = (i, y, from = 19, v = -11) => { b.bl[i] = { x: from, y, v, t: -0.75 * w }; S.warnLine(y, 0.75 * w); S.ev('sawwarn', { x: S.cam + 14, y: S.gy + y }); }; for (;;) {
        if (b.phase === 0) { go(b, pick(S, 1, 4, 6), 7.6, 5); cut(0, pick(S, 0.55, 2.45)); yield 1.9; S.aim(b.x, b.y, 7.0, 3, 0.48); yield W(S, 1.2); }
        else if (b.phase === 1) { go(b, 1.5, 7.8, 5); b.bl[0] = { x: -12, y: 0.9, v: 0, chase: 1, t: 0 }; S.ev('sawwarn', { x: S.cam - 8, y: S.gy + 1 }); yield 1.2; for (let i = 0; i < 4; i++) { S.aim(b.x, b.y, 7.4, 2, 0.5); yield W(S, 1.0); if (i === 1) spawn(S, 'tether', 1); } b.bl[0].back = 1; yield 1.2; b.bl[0] = null; }
        else { go(b, 11.5, pick(S, 1.4, 2.8), 5); const lo = S.rng.f() < 0.5; cut(0, lo ? 0.55 : 2.45); yield 1.15; cut(1, lo ? 2.45 : 0.55); yield 1.9; S.fan(b.x - 1, b.y, 7.6, 5, Math.PI, 1.0); yield W(S, 1.1); S.aim(b.x - 1, b.y, 8, 1); yield W(S, 0.9); }
      }
    },
    move(S, b, dt) { b.parts[0].rx = b.rx; b.parts[0].ry = b.ry; for (let i = 0; i < 2; i++) { const p = b.parts[i + 1], q = b.bl && b.bl[i]; if (!q || b.dead) { p.on = 0; p.rx = lerp(p.rx, b.rx, 0.1); p.ry = lerp(p.ry, b.ry + 1.5, 0.1); continue; } q.t += dt; if (q.chase) { q.x += ((q.back ? -14 : -4.9 + Math.sin(b.k * 1.7) * 0.8) - q.x) * dt * 1.6; p.on = q.x > -11 ? 1 : 0; } else if (q.t > 0) { q.x += q.v * dt; p.on = q.x > -13 && q.x < 19 ? 1 : 0; if (q.x < -14) b.bl[i] = null; } else p.on = 0; p.rx = q.x; p.ry = q.y; } }
  },
  rookery: {
    init(S, b) { b.parts = [part('bay', 1.5), part('bay2', 1.1)]; b.shield = b.phase < 2 ? 1 : 0; b.sh = 0; },
    *run(S, b) {
      const w = S.D.warn; for (;;) {
        if (b.phase === 0) { go(b, pick(S, 3, 6, 8), 8.2, 3); spawn(S, 'moth', 3); yield W(S, 1.8); S.fan(b.x, b.y - 1, 6.2, 5, -Math.PI / 2 - 0.35, 1.8); yield W(S, 1.6); spawn(S, 'dart', 2); yield W(S, 1.9); S.aim(b.x, b.y - 1, 7.0, 3, 0.46); yield W(S, 1.2); }
        else if (b.phase === 1) { go(b, pick(S, 2, 5, 7), 8, 3); S.beam({ y: pick(S, 0.62, 1.34), warn: 0.9, dur: 0.32 }); yield 1.6; S.fan(b.x, b.y - 1, 6.4, 6, -Math.PI / 2 - 0.4, 2.2); yield W(S, 1.5); spawn(S, 'flake', 5); yield W(S, 1.4); S.beam({ y: pick(S, 0.62, 1.34), warn: 0.9, dur: 0.32 }); yield W(S, 1.8); }
        else { go(b, 11.5, 2.3, 4); b.shield = 0; S.fan(b.x - 1.5, b.y, 7, 6, Math.PI, 1.3); yield W(S, 1.1); S.beam({ y: pick(S, 0.62, 1.34), warn: 0.85, dur: 0.35 }); yield 1.5; S.fan(b.x - 1.5, b.y, 7, 5, Math.PI, 1.1); yield W(S, 0.9); spawn(S, 'moth', 5); yield W(S, 1.6); }
      }
    },
    move(S, b, dt) { if (b.phase < 2) { if (S.stun > 0) { b.sh = 6.5; } b.sh -= dt; if (b.sh < -13) b.sh = 3.2; const on = b.sh > 0 ? 0 : 1; if (on !== b.shield) { b.shield = on; S.ev(on ? 'shieldup' : 'shielddown', b); } } b.parts[0].rx = b.rx; b.parts[0].ry = b.ry; b.parts[1].rx = b.rx - 3; b.parts[1].ry = b.ry - 0.2; for (const p of b.parts) p.weak = b.shield ? 0 : 1; }
  },
  warden: {
    init(S, b) { b.parts = [part('lamp', 1.4), part('heart', 1.2, { on: b.phase === 2 ? 1 : 0 })]; b.fist = null; },
    *run(S, b) {
      const w = S.D.warn; let n = 0; for (;;) { n++;
        if (b.phase === 0) { go(b, pick(S, 3, 6, 8), 8.4, 3.5); S.setWind(n % 2 ? 0.7 : 0); S.quake(15); yield 0.9; S.ev('stomp', { x: S.cam + 15, y: S.gy }); yield 0.5; for (let i = 0; i < 3; i++) { S.drop(pick(S, 5, 8, 11) + i, 'ice'); yield 0.45; } yield 0.8 * w; S.aim(b.x, b.y - 1, 7.0, 5, 0.44); yield W(S, 1.4); }
        else if (b.phase === 1) { go(b, 11.8, 3.2, 4); S.setWind(0); S.beam({ y: pick(S, 0.62, 1.34), warn: 0.9, dur: 0.4, src: b.parts[0] }); yield 1.6; S.beam({ y: pick(S, 0.62, 1.34), warn: 0.8, dur: 0.4, src: b.parts[0] }); yield 1.6; S.fan(b.x - 1.5, b.y, 7.2, 6, Math.PI, 1.3); yield W(S, 1.1); spawn(S, pick(S, 'moth', 'dart', 'flake'), 4); yield W(S, 1.3); S.quake(16); yield W(S, 1.1); }
        else { go(b, 11.8, 6.8, 4); S.setWind(n % 3 === 0 ? -0.75 : n % 3 === 1 ? 0.75 : 0); S.fan(b.x - 1.5, S.gy + 2.4, 7.4, 6, Math.PI, 1.3); yield W(S, 1.0); S.beam({ y: pick(S, 0.62, 1.34), warn: 0.85, dur: 0.4, src: b.parts[1] }); yield 1.4; for (let i = 0; i < 3; i++) { S.drop(pick(S, 4, 7, 10) + i, 'ice'); yield 0.4; } yield 0.6; S.quake(16); S.fan(b.x - 1.5, S.gy + 2, 7.4, 5, Math.PI, 1.1); yield W(S, 1.2); spawn(S, pick(S, 'moth', 'dart'), S.D.brutal ? 6 : 4); yield W(S, 1.3); }
      }
    },
    move(S, b, dt) { b.parts[0].rx = b.rx; b.parts[0].ry = b.ry; const h = b.parts[1]; h.rx = 12.2; h.ry = 1.9 + 0.8 * Math.sin(b.k * 1.3); }
  },
  nine: {
    init(S, b) { b.parts = [part('hull', 1.15)]; b.vy = 0; b.gy = 0; b.ry = 0.95; },
    *run(S, b) { for (;;) { go(b, pick(S, 9.5, 11, 13), 1, 3); yield W(S, 0.9); S.aim(b.x - 1.2, b.y + 0.5, 7.6, 2, 0.3); yield W(S, 0.9); if (b.type === 'four') { S.beam({ y: pick(S, 0.62, 1.34), warn: 0.95, dur: 0.32, src: b.parts[0] }); yield 1.7; } S.ev('barrel', b); spawn(S, 'roller', 1, { at: b.rx }); const f = S.foes[S.foes.length - 1]; f.st = 1; f.wx = b.x - 1.6; yield W(S, 1.3); S.fan(b.x - 1.2, b.y + 0.5, 7.2, 4, Math.PI, 0.8); yield W(S, 1.0); if (b.type === 'four' && S.rng.f() < 0.5) spawn(S, 'hopper', 2); } },
    move(S, b, dt) { const x = S.cam + b.rx, g = S.road.gapAt(x + 1.2) || S.road.props.find(p => !p.dead && ['rock', 'boulder', 'spike', 'crate'].includes(p.kind) && p.x > x && p.x < x + 2.2), h = b.h || 0; if (g && h <= 0 && b.dead === 0) { b.vy = 15.5; } b.vy -= 42 * dt; b.h = Math.max(0, h + b.vy * dt); if (b.h === 0 && b.vy < 0) b.vy = 0; b.ry = 0.95 + b.h + S.road.base(x) - S.gy; b.parts[0].rx = b.rx; b.parts[0].ry = b.ry; }
  },
  crab: {
    init(S, b) { b.parts = [part('eye', 1.0), part('claw', 1.2, { weak: 0 })]; b.open = 0; b.ry = 1.5; },
    *run(S, b) { const w = S.D.warn; for (;;) { b.open = 0; go(b, pick(S, 10, 12), 1.5, 3); yield W(S, 0.9); S.lob(b.x - 1, b.y + 1.5); yield 0.35; S.lob(b.x - 1, b.y + 1.5, 2.5); yield W(S, 0.9); b.open = 1; S.ev('open', b); yield 0.5; S.fan(b.x - 1, b.y + 0.4, 7, 4, Math.PI, 0.8); yield W(S, 1.2); S.fan(b.x - 1, b.y + 0.4, 7, 3, Math.PI, 0.6); yield W(S, 1.3); b.open = 0; S.ev('bosswarn', b); yield 0.6 * w; S.quake(15); yield W(S, 1.0); } },
    move(S, b, dt) { const e = b.parts[0], c = b.parts[1]; e.rx = b.rx; e.ry = 1.7; c.rx = b.rx - 1.5; c.ry = b.open ? 3.9 : 1.3; e.weak = 1; b.ry = 1.5; }
  },
  hook: {
    init(S, b) { b.parts = [part('pod', 1.05, { hurt: 1 })]; b.a = 1.1; b.k0 = b.k; b.tx = 4.5; b.ty = 14; },
    *run(S, b) { for (;;) { yield W(S, 1.9); S.aim(b.parts[0].x, b.parts[0].y, 6.8, 2, 0.5); yield W(S, 1.6); if (S.rng.f() < 0.5) spawn(S, 'flake', 3); else S.drop(12, 'ice'); } },
    move(S, b, dt) { const p = b.parts[0], t = b.k * 1.15, A = b.dead ? 0.3 : 0.98, a = Math.cos(t) * A, L = 11.9 + (b.dead ? b.dead * 6 : 0); b.ang = a; p.rx = 3.2 + Math.sin(a) * L; p.ry = 14.2 - Math.cos(a) * L; b.rx = p.rx; b.ry = p.ry; }
  },
  twins: {
    init(S, b) { b.parts = [part('low', 1.05), part('high', 1.05)]; },
    *run(S, b) { for (;;) { S.beam({ y: pick(S, 0.62, 1.34), warn: 0.9, dur: 0.32, src: b.parts[0] }); yield 1.5; S.column(S.near(S.cam).x - S.cam, 0.9, 0.35, b.parts[1]); yield W(S, 1.5); S.aim(b.parts[1].x, b.parts[1].y, 7.0, 3, 0.46); yield W(S, 1.0); if (S.rng.f() < 0.4) spawn(S, 'moth', 3); } },
    move(S, b, dt) { const a = b.parts[0], c = b.parts[1], e = Math.max(0, 1.4 - b.k) * 10; a.rx = 13 + e; a.ry = 1.8 + Math.sin(b.k * 1.7) * 0.5; c.rx = 3 + 4.5 * Math.sin(b.k * 0.7) + e; c.ry = 7.6 + Math.sin(b.k * 1.2) * 0.4; b.rx = a.rx; b.ry = a.ry; }
  }
};
DEF.four = DEF.nine;
