// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Five bosses, three phases each. A boss is a set of round parts: armour, breakable nodes, and a core.
import { TAU, clamp, wrapA } from './util.js';
import { edge } from './patterns.js';
let pid = 1e8;
const P = (kind, r, hp = 0, extra = {}) => ({ kind, r, hp, max: hp, armor: kind === 'armor' || kind === 'glass', live: true, flash: 0, lx: 0, ly: 0, wx: 0, wy: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, uid: ++pid, dead: false, shave: 0, fire: 0, ...extra });
const aimAt = (s, x, y, sp = 9) => { const p = s.target(x, y), dx = s.dx(p.x - x), dy = s.dy(p.y - y), t = Math.hypot(dx, dy) / sp * s.mod.lead; return Math.atan2(dy + p.vy * t, dx + p.vx * t); };
const ringShot = (s, x, y, n, sp, gaps, width, off = 0, r0 = 0, type = 'bead') => { for (let i = 0; i < n; i++) { const a = off + i / n * TAU; if (gaps.some(g => Math.abs(wrapA(a - g)) < width)) continue; s.shoot(type, x + Math.cos(a) * r0, y + Math.sin(a) * r0, a, sp, 7); } };
const drift = (s, b, want, sp, dt) => { const p = s.focus(), a = Math.atan2(s.dy(b.y - p.y), s.dx(b.x - p.x)) + 0.12, tx = p.x + Math.cos(a) * want, ty = p.y + Math.sin(a) * want * 0.72, dx = s.dx(tx - b.x), dy = s.dy(ty - b.y), d = Math.hypot(dx, dy), k = 1 - Math.exp(-1.6 * dt), v = Math.min(sp, d); b.vx += (dx / (d + 0.01) * v - b.vx) * k; b.vy += (dy / (d + 0.01) * v - b.vy) * k; };
const partBeam = (s, q, a, len, w, warn, life, turn) => { const m = s.beam(q.wx, q.wy, a, len, w, warn * s.mod.warn, life, turn); if (m) { m.own = q; m.ownId = q.uid; } return m; };
const nodesLeft = b => b.parts.filter(q => q.kind === 'node' && q.live).length;

const KINDS = {
  toll: {
    reach: 10,
    init(s, b) { const lamps = [0, 3, 8, 11, 14, 19]; for (let i = 0; i < 22; i++) { if (i === 5 || i === 6 || i === 16 || i === 17) continue; const node = lamps.includes(i); b.parts.push(P(node ? 'node' : 'armor', node ? 1.35 : 1.25, node ? b.hps[0] : 0, { i, half: i < 11 ? -1 : 1 })); } b.core = P('armor', 2.2, 0, { hub: 1 }); b.parts.push(b.core); },
    enter(s, b) { if (b.phase === 2) b.core.kind = 'core', b.core.armor = false; if (b.phase === 3) for (const q of b.parts) if (q !== b.core && q.live && q.i % 2) { q.live = false; s.emit('kill', q.wx, q.wy, 1.6, 'car'); } },
    step(s, b, dt) {
      const cun = s.mod.cunning; b.rot += (b.phase === 1 ? 0.24 : 0.36) * s.spd * dt;
      if (b.phase < 3) drift(s, b, b.phase === 1 ? 15.5 : 13.5, 3.2, dt);
      const open = b.phase === 2 ? 3.4 + 3.2 * Math.sin(b.pt * 0.95) : 0, ca = Math.cos(b.rot), sa = Math.sin(b.rot);
      for (const q of b.parts) { if (q === b.core) { q.lx = q.ly = 0; q.a = -b.rot * 2; continue; }
        if (b.phase < 3) { const th = b.rot + q.i / 22 * TAU; q.lx = Math.cos(th) * 9 + q.half * -sa * open * 1; q.ly = Math.sin(th) * 9 + q.half * ca * open; q.a = th; }
        else { const th = b.rot * (q.i % 2 ? 1.7 : -1.4) + q.i, R = 6 + (q.i % 4) * 2.5; q.lx += (Math.cos(th) * R - q.lx) * dt * 2.5; q.ly += (Math.sin(th) * R - q.ly) * dt * 2.5; q.a += 2 * dt; } }
      b.cd -= dt;
      if (b.phase === 1 && b.cd <= 0) { b.cd = 3 / s.mod.fire; b.n++; const L = b.parts.filter(q => q.kind === 'node' && q.live); L.forEach((q, i) => { if ((i + b.n) % 2 === 0) { partBeam(s, q, q.a, 30, 0.34, 0.85, 0.75, 0.24); if (cun) partBeam(s, q, q.a + Math.PI, 7, 0.3, 0.85, 0.75, 0.24); } else s.later(0.5, () => { if (q.live && s.boss === b) for (let k = -1; k <= 1; k++) s.shoot('bead', q.wx, q.wy, aimAt(s, q.wx, q.wy) + k * 0.24, 7.5 * s.spd, 5); }); }); }
      if (b.phase === 2 && b.cd <= 0) { b.cd = 1.7 / s.mod.fire; b.n++; const a = aimAt(s, b.x, b.y); s.emit('tell', b.x, b.y); s.later(0.35, () => { if (s.boss === b && !b.dying) for (let k = -3; k <= 3; k++) s.shoot('bead', b.x, b.y, a + k * 0.21, 8 * s.spd, 5); }); if (b.n % 3 === 0) for (let k = 0; k < 2; k++) { const c = a + (k ? 0.9 : -0.9), r = s.addRock(b.x + Math.cos(c) * 4, b.y + Math.sin(c) * 4, Math.cos(c) * 8, Math.sin(c) * 8, 2, 'wreck'); if (r) r.grace = 0.3; } }
      if (b.phase === 3) ram(s, b, dt, 20, 12);
    }
  },
  choir: {
    reach: 11,
    init(s, b) { for (let k = 0; k < 5; k++) { [3.6, 5.6, 7.4, 9].forEach((R, j) => b.parts.push(P('glass', [1.4, 1.2, 1, 0.75][j], 0, { k, R, j }))); b.parts.push(P('node', 1.05, b.hps[0], { k, R: 10.4, j: 4 })); } b.core = P('armor', 2.3, 0, { hub: 1 }); b.parts.push(b.core); b.pet = Array.from({ length: 5 }, (_, k) => ({ x: 0, y: 0, a: k / 5 * TAU })); },
    enter(s, b) { b.core.kind = 'core'; b.core.armor = false; },
    step(s, b, dt) {
      const f = s.focus(), spin = b.phase === 3 ? 1.05 : 0.3; b.rot += spin * s.spd * dt; drift(s, b, b.phase === 2 ? 9 : 14, b.phase === 2 ? 4 : 3, dt); b.core.lx = b.core.ly = 0; b.core.a = b.rot;
      if (b.phase === 2) { b.ox = (b.ox ?? 0) + (s.dx(f.x - b.x) - (b.ox ?? 0)) * dt * 0.9; b.oy = (b.oy ?? 0) + (s.dy(f.y - b.y) - (b.oy ?? 0)) * dt * 0.9; }
      for (const q of b.parts) { if (q === b.core) continue; const base = q.k / 5 * TAU; let tx, ty;
        if (b.phase === 2) { const th = base + b.pt * 0.32, cx = b.ox + Math.cos(th) * 15.5, cy = b.oy + Math.sin(th) * 12.5, a = th + b.pt * 0.8, R = q.R - 6; tx = cx + Math.cos(a) * R; ty = cy + Math.sin(a) * R; q.a = a; }
        else { const a = b.rot + base, R = b.phase === 3 ? 2 + q.R * 0.62 : q.R + 0.5 * Math.sin(b.pt * 1.4 + q.k); tx = Math.cos(a) * R; ty = Math.sin(a) * R; q.a = a; }
        const k = Math.min(1, dt * (b.pt < 1.5 ? 2.5 : 14)); q.lx += (tx - q.lx) * k; q.ly += (ty - q.ly) * k; }
      b.cd -= dt;
      if (b.phase === 1 && b.cd <= 0) { b.cd = 0.62 / s.mod.fire; b.n++; const L = b.parts.filter(q => q.kind === 'node' && q.live), step = b.n % 8; if (step < L.length) { const q = L[step]; partBeam(s, q, q.a, 30, 0.3, 0.9, 1, 0.3 * s.spd); s.emit('sing', q.wx, q.wy, step); } else if (step === 6 && L.length) { const q = L[b.n % L.length]; for (let k = -1; k <= 1; k++) s.shoot('needle', q.wx, q.wy, aimAt(s, q.wx, q.wy) + k * 0.2, 13 * s.spd, 4); } }
      if (b.phase === 2 && b.cd <= 0) { b.cd = 0.75 / s.mod.fire; b.n++; const k = b.n % 5, tip = b.parts.find(q => q.k === k && q.j === 3); s.emit('sing', tip.wx, tip.wy, k); const a = aimAt(s, tip.wx, tip.wy); s.warnLine(tip.wx, tip.wy, a, 26, 0.5 * s.mod.warn, null); s.later(0.5 * s.mod.warn, () => { if (s.boss === b && !b.dying) for (let i = 0; i < 3; i++) s.shoot('needle', tip.wx, tip.wy, a, (17 - i * 2.4) * s.spd, 4); }); if (s.mod.cunning && k === 0) ringShot(s, b.x, b.y, 14, 6, [], 0); }
      if (b.phase === 3 && b.cd <= 0) { b.cd = 0.17 / s.mod.fire; b.n++; for (let i = 0; i < 2; i++) s.shoot('bead', b.x, b.y, b.n * 0.29 + i * Math.PI, 7.4 * s.spd, 6); if (b.n % 26 === 0) { const a = s.rng.range(0, TAU); for (const o of [0, Math.PI]) partBeam(s, b.core, a + o, 32, 0.4, 0.95, 1.6, 0.45); s.emit('sing', b.x, b.y, 4); } if (b.n % 40 === 20) for (let i = 0; i < 4; i++) { const a = s.rng.range(0, TAU), r = s.addRock(b.x + Math.cos(a) * 4, b.y + Math.sin(a) * 4, Math.cos(a) * 9, Math.sin(a) * 9, 1, 'crystal'); if (r) r.grace = 0.3; } }
    }
  },
  haul: {
    reach: 4,
    init(s, b) { b.h = Math.atan2(s.dy(s.focus().y - b.y), s.dx(s.focus().x - b.x)); b.head = P('armor', 1.9, 0, { hub: 1, engine: 1 }); b.parts.push(b.head); const K = ['gun', 'crate', 'tank', 'gun', 'crate', 'gun', 'tank', 'crate', 'gun', 'crate', 'gun', 'crate']; K.forEach((k, i) => b.parts.push(P(k === 'gun' ? 'node' : k === 'tank' ? 'tank' : 'armor', 1.55, k === 'gun' ? b.hps[0] : k === 'tank' ? 6 : 0, { car: k, i, fire: 1 + i * 0.27 }))); b.trail = []; for (let i = 0; i < 160; i++) b.trail.push({ x: b.x - Math.cos(b.h) * i * 0.5, y: b.y - Math.sin(b.h) * i * 0.5, a: b.h }); b.ux = b.x; b.uy = b.y; },
    enter(s, b) {
      if (b.phase === 2) { for (const i of [2, 5, 8]) b.parts.push(P('core', 0.95, 0, { pin: 1, i })); for (const q of b.parts) if (q.car) { q.live = true; q.dead = false; q.kind = 'armor'; q.armor = true; q.car = 'crate'; } }
      if (b.phase === 3) { for (const q of b.parts) { if (q.car && q.live) { q.live = false; const a = s.rng.range(0, TAU); if (q.i % 2) s.addRock(q.wx, q.wy, Math.cos(a) * 7, Math.sin(a) * 7, 2, 'wreck'); s.emit('kill', q.wx, q.wy, 2, 'car'); } if (q.pin) q.live = false; } b.parts.push(b.core = P('core', 1.6, 0, { furnace: 1 })); b.st = 0; b.cd = 2; }
    },
    step(s, b, dt) {
      const p = s.target(b.x, b.y); let sp = 9.6 * s.spd, turn = 1.25;
      if (b.phase === 1) { b.t2 = (b.t2 || 0) - dt; if (b.t2 <= 0) { b.t2 = 3.2; b.side = s.rng.sign(); } const a = Math.atan2(s.dy(p.y - b.y), s.dx(p.x - b.x)) + Math.PI / 2 * b.side; steerHead(s, b, p.x + Math.cos(a) * 9, p.y + Math.sin(a) * 9, turn, dt); }
      else if (b.phase === 2) { const u = (b.pt % 9) / 9, R = u < 0.7 ? 15 - u / 0.7 * 6.5 : 8.5 + (u - 0.7) / 0.3 * 6.5; b.cx = (b.cx ?? p.x) + s.dx(p.x - (b.cx ?? p.x)) * dt * 0.55; b.cy = (b.cy ?? p.y) + s.dy(p.y - (b.cy ?? p.y)) * dt * 0.55; const a = Math.atan2(s.dy(b.y - b.cy), s.dx(b.x - b.cx)) + 0.5; sp = 11.5 * s.spd; steerHead(s, b, b.cx + Math.cos(a) * R, b.cy + Math.sin(a) * R, 2.4, dt); }
      else if (b.st === 1) { sp = 0.5; b.cd -= dt; b.h += clamp(wrapA(b.aim - b.h), -5 * dt, 5 * dt); if (b.cd <= 0) { b.st = 2; b.cd = 0.95; s.emit('spring', b.x, b.y); } }
      else if (b.st === 2) { sp = 27 * s.spd; b.cd -= dt; b.gun = (b.gun || 0) - dt; if (b.gun <= 0) { b.gun = 0.1; s.shoot('burn', b.x - Math.cos(b.h) * 3, b.y - Math.sin(b.h) * 3, 0, 0, 2.6); } if (b.cd <= 0) { b.st = 0; b.cd = 2.6; } }
      else { sp = 11 * s.spd; b.cd -= dt; steerHead(s, b, p.x + Math.cos(b.pt) * 9, p.y + Math.sin(b.pt) * 9, 2.1, dt); b.gun = (b.gun || 0) - dt; if (b.gun <= 0) { b.gun = 0.95 / s.mod.fire; const a = aimAt(s, b.x, b.y); for (let k = -2; k <= 2; k++) s.shoot('bead', b.x, b.y, a + k * 0.2, 8.5 * s.spd, 5); } if (b.cd <= 0) { b.st = 1; b.cd = 0.85 * s.mod.warn; b.aim = aimAt(s, b.x, b.y, 24); s.warnLine(b.x, b.y, b.aim, 40, b.cd, null); } }
      b.vx = Math.cos(b.h) * sp; b.vy = Math.sin(b.h) * sp; b.ux += b.vx * dt; b.uy += b.vy * dt;
      const t0 = b.trail[0]; if (Math.hypot(b.ux - t0.x, b.uy - t0.y) >= 0.5) { const l = b.trail.pop(); l.x = b.ux; l.y = b.uy; l.a = b.h; b.trail.unshift(l); }
      for (const q of b.parts) { if (q === b.head) { q.lx = q.ly = 0; q.a = b.h; } else if (q.furnace) { q.lx = -Math.cos(b.h) * 2.7; q.ly = -Math.sin(b.h) * 2.7; q.a = b.h; } else { const t = b.trail[Math.min(159, Math.round((q.pin ? (q.i + 1.5) : (q.i + 1)) * 6.6))]; q.lx = t.x - b.ux; q.ly = t.y - b.uy; q.a = t.a; } }
      if (b.phase < 3) for (const q of b.parts) { if (!q.live || !q.car || (b.phase === 1 && q.car !== 'gun')) continue; q.fire -= dt; if (q.fire <= 0) { q.fire = (b.phase === 1 ? 2 : 4.2) / s.mod.fire * s.rng.range(0.85, 1.15); const c = s.focus(); if (Math.abs(s.dx(q.wx - c.x)) < s.viewW / 2) { if (b.phase === 1) { const a = aimAt(s, q.wx, q.wy); s.shoot('bead', q.wx, q.wy, a, 8.5 * s.spd, 5); if (s.mod.cunning) s.shoot('bead', q.wx, q.wy, a, 6 * s.spd, 5); } else s.shoot('bead', q.wx, q.wy, aimAt(s, q.wx, q.wy), 5.6 * s.spd, 5); } } }
      if (s.wallsOn) for (let i = 0; i < s.fields.n; i++) { const w = s.fields.items[i]; if (w.type === 'wall' && !w.dead && s.segDist(w, b.x, b.y) < w.r + 1.6) { w.dead = true; s.emit('tear', w.x, w.y, w.a, 'wall'); for (let k = 0; k < 3; k++) { const a = s.rng.range(0, TAU); s.addRock(w.x + Math.cos(w.a) * (k - 1) * 3, w.y + Math.sin(w.a) * (k - 1) * 3, Math.cos(a) * 4 + b.vx * 0.3, Math.sin(a) * 4 + b.vy * 0.3, 2, 'wreck'); } } }
    }
  },
  lamp: {
    reach: 8,
    init(s, b) { b.bell = P('armor', 4.7, 0, { hub: 1, bell: 1 }); b.parts.push(b.bell); for (let i = 0; i < 8; i++) b.parts.push(P('armor', 1.15, 0, { rim: i })); b.hp = b.max = b.hps[0]; b.gasT = 0.6; },
    enter(s, b) {
      if (b.phase === 2) { b.bell.live = false; b.parts.push(b.core = P('core', 2.3, 0)); for (let k = 0; k < 4; k++) for (let j = 0; j < 5; j++) b.parts.push(P('armor', 0.85, 0, { pipe: k, j })); }
      if (b.phase === 3) { for (const q of b.parts) if (q !== b.core && q.live) { q.live = false; s.emit('kill', q.wx, q.wy, 1.4, 'car'); } b.ax = b.x; b.ay = b.y; s.emit('dark', b.x, b.y); }
    },
    step(s, b, dt) {
      const p = s.target(b.x, b.y); b.rot += 0.3 * dt; b.gasT -= dt; let gas = 0; for (let i = 0; i < s.fields.n; i++) if (s.fields.items[i].type === 'gas' && !s.fields.items[i].dead) gas++;
      if (b.gasT <= 0 && gas < (b.phase === 1 ? 8 : 5)) { b.gasT = b.phase === 1 ? 1.5 : 2.8; const a = aimAt(s, b.x, b.y) + s.rng.range(-1, 1), g = s.addField('gas', b.x + Math.cos(a) * 6.5, b.y + Math.sin(a) * 6.5, 2.9, 15); if (g) { g.vx = Math.cos(a) * 1.5; g.vy = Math.sin(a) * 1.5; s.emit('vent', b.x + Math.cos(a) * 5, b.y + Math.sin(a) * 5, a); } }
      if (b.phase < 3) drift(s, b, 13, 2.6, dt); else { const c = s.focus(); b.ax += s.dx(c.x - b.ax) * dt * 0.7; b.ay += s.dy(c.y - b.ay) * dt * 0.7; const sw = Math.sin(b.pt * 1.05), nx = b.ax + sw * 16, ny = b.ay + 8.5 - Math.cos(sw * 1.2) * 1.5 - 3 * Math.cos(b.pt * 2.1); b.vx = clamp(s.dx(nx - b.x) / dt, -22, 22) * 0.12 + b.vx * 0.88; b.vy = clamp(s.dy(ny - b.y) / dt, -22, 22) * 0.12 + b.vy * 0.88; }
      for (const q of b.parts) { if (q.bell || q === b.core) { q.lx = q.ly = 0; q.a = b.rot; } else if (q.rim !== undefined) { const th = b.rot + q.rim / 8 * TAU, R = b.phase === 2 ? 6.6 : 5.4; q.lx = Math.cos(th) * R; q.ly = Math.sin(th) * R; q.a = th; } else { const th = q.pipe / 4 * TAU + b.rot * 0.8 + Math.sin(b.pt * 0.85 + q.pipe) * 0.6 + Math.sin(b.pt * 0.85 + q.pipe - 0.5) * 0.1 * q.j, R = 7.6 + q.j * 1.7; q.lx = Math.cos(th) * R; q.ly = Math.sin(th) * R; q.a = th; } }
      b.cd -= dt;
      if (b.phase === 1 && b.cd <= 0) { b.cd = 2.5 / s.mod.fire; const a = aimAt(s, b.x, b.y) + s.rng.range(-0.7, 0.7); ringShot(s, b.x, b.y, 26, 6 * s.spd, [a, a + Math.PI], 0.38, b.n++ * 0.1, 5); s.emit('charge', b.x, b.y); }
      if (b.phase === 2 && b.cd <= 0) { b.cd = 0.24 / s.mod.fire; b.n++; if (b.n % 9 < 4) s.shoot('bead', b.x, b.y, aimAt(s, b.x, b.y) + (b.n % 9 - 1.5) * 0.17, 8.5 * s.spd, 5); if (b.n % 3 === 0) { const q = b.parts.find(o => o.pipe === (b.n / 3) % 4 && o.j === 4); if (q) s.shoot('burn', q.wx, q.wy, 0, 0, 2.2); } }
      if (b.phase === 3 && b.cd <= 0) { b.cd = 0.15 / s.mod.fire; b.n++; if (b.n % 60 < 40) for (let i = 0; i < 3; i++) s.shoot('bead', b.x, b.y, b.n * 0.21 + i * TAU / 3, 7 * s.spd, 5); if (b.n % 60 === 50) { const a = aimAt(s, b.x, b.y) + s.rng.range(-0.5, 0.5); ringShot(s, b.x, b.y, 30, 7.4 * s.spd, [a, a + 2.1, a - 2.1], 0.3); } if (s.mod.cunning && b.n % 45 === 0) s.shoot('bomb', b.x, b.y, aimAt(s, b.x, b.y), 11, 1.2); }
    }
  },
  heart: {
    reach: 9,
    init(s, b) { b.core = P('armor', 3.3, 0, { hub: 1 }); b.parts.push(b.core); for (let i = 0; i < 10; i++) b.parts.push(P('node', 1.75, b.hps[0], { plate: i })); s.pulseT = 0.01; },
    enter(s, b) {
      if (b.phase === 2) { b.core.kind = 'core'; b.core.armor = false; for (let j = 0; j < 3; j++) b.parts.push(P('armor', [1.5, 1.8, 1.3][j], 0, { rig: j })); }
      if (b.phase === 3) { for (const q of b.parts) if (q.rig !== undefined) { q.live = false; s.emit('kill', q.wx, q.wy, 2, 'car'); } b.core.live = false; for (let i = 0; i < 3; i++) b.parts.push(P('core', 2.2, 0, { lobe: i })); }
    },
    step(s, b, dt) {
      b.rot += (b.phase === 3 ? 0.8 : 0.36) * s.spd * dt; drift(s, b, b.phase === 1 ? 14.5 : 12.5, 2.2, dt); const pu = Math.max(0, s.pulse);
      for (const q of b.parts) { if (q === b.core) { q.lx = q.ly = 0; q.a = b.rot * 0.4; } else if (q.plate !== undefined) { const th = b.rot + q.plate / 10 * TAU, R = 8.4 - pu * 1.2; q.lx = Math.cos(th) * R; q.ly = Math.sin(th) * R; q.a = th; } else if (q.rig !== undefined) { const th = -b.rot * 1.2, R = 5.4 + q.rig * 2.3; q.lx = Math.cos(th) * R; q.ly = Math.sin(th) * R; q.a = th; } else { const th = b.rot + q.lobe / 3 * TAU, R = 3.7 - pu * 1.3; q.lx = Math.cos(th) * R; q.ly = Math.sin(th) * R; q.a = th; } }
      if (s.beatNow) { b.n++; const a = aimAt(s, b.x, b.y) + s.rng.range(-0.8, 0.8); ringShot(s, b.x, b.y, b.phase === 1 ? 26 : 30, (b.phase === 3 ? 8 : 6.8) * s.spd, [a, a + TAU / 3, a - TAU / 3], 0.32, 0, 3); if (b.phase === 2 && b.n % 3 === 0) for (let i = 0; i < 2; i++) { const c = s.rng.range(0, TAU); s.addRock(b.x + Math.cos(c) * 16, b.y + Math.sin(c) * 14, 0, 0, 2, 'ember'); s.addFoe('coremite', b.x + Math.cos(c) * 5, b.y + Math.sin(c) * 5); } }
      b.cd -= dt;
      if (b.phase === 1 && b.cd <= 0) { b.cd = 1.5 / s.mod.fire; const L = b.parts.filter(q => q.plate !== undefined && q.live); if (L.length) { const q = s.rng.pick(L); s.emit('tell', q.wx, q.wy); s.later(0.4, () => { if (q.live && s.boss === b) for (let k = 0; k < 3; k++) s.shoot('needle', q.wx, q.wy, aimAt(s, q.wx, q.wy), (14 - k * 2) * s.spd, 4); }); } }
      if (b.phase === 2 && b.cd <= 0) { b.cd = 5.4 / s.mod.fire; const q = b.parts.find(o => o.rig === 2); partBeam(s, q, q.a, 34, 0.55, 1.1, 2.6, -0.43 * s.spd); s.emit('charge', q.wx, q.wy); }
      if (b.phase === 3 && b.cd <= 0) { b.cd = 0.21 / s.mod.fire; b.gun = (b.gun || 0) + 1; if (b.gun % 50 < 30) for (let i = 0; i < 3; i++) { const a = b.rot * 1.6 + i / 3 * TAU; s.shoot('bead', b.x + Math.cos(a) * 4, b.y + Math.sin(a) * 4, a, 7.6 * s.spd, 5); } if (b.gun % 14 === 0) s.comet(); if (b.gun % 60 === 45) { const a = aimAt(s, b.x, b.y); for (const o of [0, Math.PI * 0.66, -Math.PI * 0.66]) partBeam(s, b.parts.find(q => q.lobe === 0), a + o + 0.5, 34, 0.4, 1, 1.4, 0.3); } }
    }
  }
};
function steerHead(s, b, tx, ty, turn, dt) { const w = Math.atan2(s.dy(ty - b.y), s.dx(tx - b.x)); b.h += clamp(wrapA(w - b.h), -turn * dt, turn * dt); }
function ram(s, b, dt, sp, n) { // line up, show it, charge, burst
  b.cd -= dt; const p = s.target(b.x, b.y);
  if (b.st === 0) { drift(s, b, 11, 5, dt); if (b.cd <= 0) { b.st = 1; b.cd = 0.9 * s.mod.warn; b.aim = aimAt(s, b.x, b.y, sp); s.warnLine(b.x, b.y, b.aim, 36, b.cd, null); s.emit('charge', b.x, b.y); } }
  else if (b.st === 1) { b.vx *= 1 - 4 * dt; b.vy *= 1 - 4 * dt; if (b.cd <= 0) { b.st = 2; b.cd = 0.75; b.vx = Math.cos(b.aim) * sp; b.vy = Math.sin(b.aim) * sp; s.emit('spring', b.x, b.y); } }
  else if (b.cd <= 0) { b.st = 0; b.cd = 1.9 / s.mod.fire; ringShot(s, b.x, b.y, n, 7 * s.spd, [], 0); if (s.mod.cunning) ringShot(s, b.x, b.y, n, 5 * s.spd, [], 0, 0.2); }
}
export function makeBoss(s, id, name) {
  const c = s.cfg.bosses[id], k = s.mod.hp * (s.players.length > 1 ? 1.4 : 1) * (1 + 0.12 * s.dir.loop), e = edge(s, s.rng.pick([0, Math.PI, Math.PI / 2, -Math.PI / 2]), KINDS[id].reach + 1);
  const b = { id, name, uid: ++pid, x: s.wx(e.x), y: s.wy(e.y), vx: 0, vy: 0, rot: 0, phase: 1, hps: c.hp.map((h, i) => (id === 'lamp' && i === 0 ? h : h * k)), hp: 0, max: 1, parts: [], t: 0, pt: 0, cd: 2.6, n: 0, st: 0, shield: 2.4, flash: 0, reach: KINDS[id].reach, dying: 0, core: null, frac: 1 };
  s.boss = b; KINDS[id].init(s, b); b.nodes = nodesLeft(b); place(s, b, 0); s.emit('boss', b.x, b.y, 0, id); return b;
}
function place(s, b, dt) { for (const q of b.parts) { if (!q.live) continue; const x = s.wx(b.x + q.lx), y = s.wy(b.y + q.ly); if (dt > 0) { q.vx = clamp(s.dx(x - q.wx) / dt, -40, 40); q.vy = clamp(s.dy(y - q.wy) / dt, -40, 40); } q.wx = q.x = x; q.wy = q.y = y; if (q.flash > 0) q.flash -= dt * 8; } }
function next(s, b) {
  if (b.phase === 3) { b.dying = 3.2; s.wipe(false); for (let i = 0; i < s.foes.n; i++) s.hurtFoe(s.foes.items[i], 999, s.foes.items[i].x, s.foes.items[i].y, null); s.emit('bossdying', b.x, b.y, 0, b.id); s.timers = []; s.stat.bosses++; s.addScore(s.cfg.bosses[b.id].score, b.x, b.y, 'num'); return; }
  b.phase++; b.pt = 0; b.cd = 2.2; b.n = 0; b.shield = 1.5; s.wipe(false); b.hp = b.max = b.hps[b.phase - 1]; KINDS[b.id].enter(s, b); for (const p of s.players) p.safe = Math.max(p.safe, 0.6); s.emit('bossphase', b.x, b.y, b.phase, b.id); s.addPickup(b.x, b.y, b.phase === 2 ? s.nextDrop() : 'cell');
}
export function stepBoss(s, b, dt) {
  b.t += dt; b.pt += dt; if (b.shield > 0) b.shield -= dt; if (b.flash > 0) b.flash -= dt * 8;
  if (b.dying > 0) { const was = b.dying; b.dying -= dt; b.vx *= 1 - dt; b.vy *= 1 - dt; b.x = s.wx(b.x + b.vx * dt); b.y = s.wy(b.y + b.vy * dt); if (Math.floor(was * 7) !== Math.floor(b.dying * 7)) { const L = b.parts.filter(q => q.live); if (L.length) { const q = L[Math.floor(s.rng.next() * L.length)]; s.emit('kill', q.wx, q.wy, q.r * 1.4, 'car'); if (q !== b.core && L.length > 2) q.live = false; } } place(s, b, dt); if (b.dying <= 0) { s.emit('bossdown', b.x, b.y, b.reach, b.id); s.pulseT = s.dir.pulseAlways ? s.pulseT : 0; s.boss = null; s.dir.bossDown(b); } return; }
  KINDS[b.id].step(s, b, dt); b.x = s.wx(b.x + b.vx * dt); b.y = s.wy(b.y + b.vy * dt); s.beatNow = false; place(s, b, dt);
  if (b.phase === 1 && b.id !== 'lamp') { let h = 0, m = 0; for (const q of b.parts) if (q.kind === 'node') { h += Math.max(0, q.live ? q.hp : 0); m += q.max; } b.frac = h / (m || 1); if (!nodesLeft(b)) next(s, b); }
  else { b.frac = Math.max(0, b.hp / b.max); if (b.hp <= 0) next(s, b); }
  for (const p of s.players) if (p.alive) for (const q of b.parts) if (q.live && s.threat(p, q, q.r * 0.86, dt) && p.safe <= 0) { s.hurtPlayer(p, 'boss'); break; }
  for (const q of b.parts) if (q.shave === 2 && b.t % 2 < dt) q.shave = 0;
}
export function hitBoss(s, b, sh, dmg, x, y, kind) {
  if (b.dying) return false;
  if (!sh) { // a blast
    if (b.shield > 0) return false;
    if (b.id === 'lamp' && b.phase === 1) { if (kind === 'gas' && s.t - (b.crackT || -9) > 0.7) { b.crackT = s.t; b.hp -= 1; b.flash = 1; b.bell.flash = 1; s.hitChain(4); s.addScore(1500, b.x, b.y, 'num'); s.emit('crack', b.x, b.y, 3 - b.hp); } return true; }
    let t = null, bd = 1e9; for (const q of b.parts) if (q.live && !q.armor) { const d = Math.hypot(s.dx(q.wx - x), s.dy(q.wy - y)); if (d < bd) { bd = d; t = q; } } if (t && bd < 12) damage(s, b, t, dmg, t.wx, t.wy); return true;
  }
  for (const q of b.parts) {
    if (!q.live || Math.hypot(s.dx(x - q.wx), s.dy(y - q.wy)) > q.r + sh.r) continue;
    if (q.kind === 'glass') { if (sh.hitId === q.uid || sh.bent >= 2) { if (sh.bent >= 2) { s.emit('ping', x, y, 0); return true; } continue; } sh.hitId = q.uid; sh.bent++; const a = Math.atan2(sh.vy, sh.vx), v = Math.hypot(sh.vx, sh.vy); for (const d of [-0.5, 0.5]) { const n = s.shots.spawn(); if (n) Object.assign(n, { x, y, vx: Math.cos(a + d) * v, vy: Math.sin(a + d) * v, life: 0.5, dmg: sh.dmg, r: sh.r, kind: sh.kind, drift: sh.drift, pierce: 0, who: sh.who, seek: 0, hitId: q.uid, bent: sh.bent }); } s.emit('prism', x, y, a); return true; }
    if (q.armor || b.shield > 0) { s.emit('ping', x, y, Math.atan2(sh.vy, sh.vx)); if (q.bell) s.emit('hint', x, y, 0, 'gas'); return true; }
    if (sh.pierce > 0 && sh.hitId === q.uid) continue; sh.hitId = q.uid; damage(s, b, q, dmg, x, y); if (sh.pierce > 0) { sh.pierce--; return false; } return true;
  }
  return false;
}
function damage(s, b, q, dmg, x, y) {
  q.flash = 1; s.hitChain(0.34); s.emit('hit', x, y, 1.5, 'boss');
  if (q.kind === 'core') { b.hp -= dmg; b.flash = 1; s.addScore(10, x, y); return; }
  q.hp -= dmg; if (q.hp > 0) return; q.live = false; q.dead = true; s.hitChain(3); s.addScore(1200, q.wx, q.wy, 'num'); s.emit('kill', q.wx, q.wy, q.r * 1.7, 'car');
  if (q.kind === 'tank') { s.burst(q.wx, q.wy, 6.5, 6, 'gas'); }
}
