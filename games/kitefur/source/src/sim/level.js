// The rules of a map: goals, seeds, creatures, boss, water level and the world's change from asleep to awake.
import { clamp, damp, dampAng, lerp, rng, smooth, TAU, angDiff } from '../core/util.js';
import { Field, HALF } from './field.js';
import { Solids } from './solids.js';
import { Player, P } from './player.js';
import { SOLID } from './shapes.js';

export class Level {
  constructor(map) {
    this.map = map; this.events = []; this.t = 0; this.over = false; this.frozen = false;
    const f = this.field = new Field(map); this.solids = new Solids(); this.floorY = -40;
    this.props = []; this.seeds = []; this.patches = []; this.goals = []; this.foes = []; this.folk = []; this.lifts = []; this.shots = []; this.echoes = []; this.plants = [];
    this.rand = rng(map.seed || 7); this.awake = 0; this.awakeTo = 0; this.water = map.water ? map.water[0] : -20; this.exit = null; this.boss = null;
    this.check = { ...map.start };
    map.build(this.builder());
    for (const s of this.seeds) { if (s.y == null) s.y = this.ground(s.x, 1e3, s.z)[0] + .75; else if (!s.crate) s.y = Math.max(s.y, f.y(s.x, s.z) + .7); }
    this.count = this.seeds.length; this.got = 0; this.gotPatches = 0; this.done = 0;
    this.p = new Player(this);
  }
  emit(e, d) { this.events.push([e, d]); }
  ground(x, y, z, up = .55) {
    let g = this.field.y(x, z), on = null; const [t, b] = this.solids.floor(x, y, z, up);
    if (t > g) { g = t; on = b; }
    if (this.map.ice && this.awake < this.map.ice.until && this.map.water[0] > g && y > this.map.water[0] - 1.2) { g = this.map.water[0]; on = null; }
    return [g, on];
  }
  lift(x, y, z) { for (const l of this.lifts) if (!(l.need > this.done) && Math.hypot(x - l.x, z - l.z) < l.r && y > l.y - 2 && y < l.y + l.h) return l.v * clamp((l.y + l.h - y) / 5); return 0; }

  // What maps are written with
  builder() {
    const L = this, f = this.field, R = this.rand;
    const at = (x, z, y) => y ?? f.y(x, z);
    const b = {
      L, f, R, at,
      prop(kind, x, z, o = {}) {
        const p = { kind, x, z, y: at(x, z, o.y) + (o.dy || 0), yaw: o.yaw || 0, s: o.s || 1, seed: R.int(1, 1e6), ...o }; p.y = at(x, z, o.y) + (o.dy || 0);
        L.props.push(p); SOLID[kind]?.(p, L.solids, L); return p;
      },
      seed(x, z, y) { L.seeds.push({ x, z, y, k: L.seeds.length, a: R() * TAU }); },
      line(x0, z0, x1, z1, n, dy = .75) { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0, x = lerp(x0, x1, t), z = lerp(z0, z1, t); L.seeds.push({ x, z, y: null, dy, k: L.seeds.length, a: R() * TAU }); } },
      ring(x, z, y, r, n) { for (let i = 0; i < n; i++) b.seed(x + Math.cos(i / n * TAU) * r, z + Math.sin(i / n * TAU) * r, y); },
      arc(x0, y0, z0, x1, y1, z1, n, up = 3) { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : .5; b.seed(lerp(x0, x1, t), lerp(z0, z1, t), lerp(y0, y1, t) + Math.sin(t * Math.PI) * up); } },
      trail(r, a, c, n, side = 0) { const q = L.field.routes[r]; for (let i = 0; i < n; i++) { const k = clamp(Math.round(lerp(a, c, i / Math.max(1, n - 1)) * (q.length - 1)), 1, q.length - 1), u = q[k], v = q[k - 1], l = Math.hypot(u[0] - v[0], u[2] - v[2]) || 1; L.seeds.push({ x: u[0] + (u[2] - v[2]) / l * side, z: u[2] - (u[0] - v[0]) / l * side, y: null, k: L.seeds.length, a: R() * TAU }); } },
      patch(x, z, y) { L.patches.push({ x, z, y: at(x, z, y) + (y == null ? 1 : 0), k: L.patches.length }); },
      goal(x, z, o = {}) { const g = { x, z, y: at(x, z, o.y), k: L.goals.length, task: o.task || 'plain', lit: 0, name: o.name, foes: [], pips: [], timer: 0, r: 3.4, ...o }; g.y = at(x, z, o.y); L.goals.push(g); SOLID.goal(g, L.solids, L); (o.pips || []).forEach(q => { const e = { x: q[0], z: q[1], y: at(q[0], q[1], q[2]), on: 0, goal: g }; g.pips = g.pips.filter(v => !Array.isArray(v)); g.pips.push(e); L.echoes.push(e); L.solids.cyl(e.x, e.y + .6, e.z, .35, .6, { thin: true }); }); return g; },
      foe(type, x, z, o = {}) { const y = at(x, z, o.y), e = { type, x, z, y, hx: x, hz: z, hy: y, vx: 0, vy: 0, vz: 0, yaw: R() * TAU, t: R() * 3, st: 'idle', hp: 1, dead: 0, range: o.range || 13, k: L.foes.length, ...o }; e.y = e.hy = y; L.foes.push(e); if (o.guard != null) L.goals[o.guard].foes.push(e); return e; },
      folk(who, x, z, o = {}) { const n = { who, x, z, y: at(x, z, o.y), yaw: o.yaw || 0, say: o.say || [], i: 0, near: 0, ...o }; n.y = at(x, z, o.y); L.folk.push(n); L.solids.cyl(x, n.y + .8, z, .45, .8, { thin: true }); return n; },
      lift(x, z, h, o = {}) { const l = { x, z, y: at(x, z, o.y), h, r: o.r || 3.2, v: o.v || 9, need: o.need || 0 }; L.lifts.push(l); return l; },
      exit(x, z, o = {}) { L.exit = { x, z, y: at(x, z, o.y), yaw: o.yaw || 0, open: 0, r: 2.6, ...o }; L.exit.y = at(x, z, o.y); SOLID.exit(L.exit, L.solids, L); },
      boss(kind, x, z, o = {}) { L.boss = { kind, x, z, y: at(x, z), hx: x, hz: z, yaw: 0, hp: 3, st: 'asleep', t: 0, n: 0, r: o.r || 3, arena: o.arena || 24, rings: [], hit: 0, sq: 0, ...o }; L.boss.y = at(x, z); },
      // Scatter plants or rocks where the ground suits them
      scatter(kind, n, o = {}) {
        let tries = n * 30, made = 0; const gap = o.gap ?? 4, got = [];
        while (made < n && tries--) {
          const a = R() * TAU, d = Math.sqrt(R()) * (o.r || 180), x = (o.x || 0) + Math.cos(a) * d, z = (o.z || 0) + Math.sin(a) * d;
          if (Math.abs(x) > HALF - 6 || Math.abs(z) > HALF - 6) continue;
          const y = f.y(x, z); if (y < (o.min ?? L.map.shore ?? .6) || y > (o.max ?? 1e3)) continue;
          const sl = f.slope(x, z); if (sl > (o.slope ?? .22) || sl < (o.steep ?? 0)) continue;
          if (f.sample(f.cover, x, z) < (o.cover ?? .9)) continue;
          if (o.where && !o.where(x, z, y, sl)) continue;
          if (got.some(q => Math.hypot(q[0] - x, q[1] - z) < gap) || L.props.some(q => q.kind !== kind && !q.soft && Math.hypot(q.x - x, q.z - z) < gap * .5 + (q.clear || 2))) continue;
          got.push([x, z]); b.prop(kind, x, z, { yaw: R() * TAU, s: R.range(o.s?.[0] ?? .8, o.s?.[1] ?? 1.25), dy: o.dy || 0, ...(o.o || {}) }); made++;
        }
        return made;
      }
    };
    return b;
  }

  start(b) { b.st = 'wake'; b.t = 0; this.emit('boss', b); this.check = { x: b.hx - Math.sin(b.face || 0) * (b.arena - 2), z: b.hz - Math.cos(b.face || 0) * (b.arena - 2), yaw: b.face || 0 }; }

  chimeAt(x, y, z, r) {
    for (const f of this.foes) if (!f.dead && Math.hypot(f.x - x, f.y + .6 - y, f.z - z) < r + (f.type === 'float' ? 1 : .3)) { if (f.type === 'armor' && f.st !== 'flip') { f.yaw = Math.atan2(x - f.x, z - f.z); this.emit('clink', f); } else this.defeat(f); }
    for (const s of this.shots) if (!s.back && Math.hypot(s.x - x, s.y - y, s.z - z) < r + 1) { s.back = true; const o = s.from; const d = Math.hypot(o.x - s.x, o.y + 1 - s.y, o.z - s.z) || 1; s.vx = (o.x - s.x) / d * 22; s.vy = (o.y + 1 - s.y) / d * 22; s.vz = (o.z - s.z) / d * 22; s.t = 0; this.emit('reflect', s); }
    for (const e of this.echoes) if (!e.on && !e.goal.lit && Math.hypot(e.x - x, e.z - z) < r && Math.abs(e.y - y) < 3.5) { const g = e.goal; if (!g.timer) g.timer = g.time || 22; e.on = 1; this.emit('pip', e); if (g.pips.every(q => q.on)) this.light(g); }
    for (const g of this.goals) if (!g.lit && Math.hypot(g.x - x, g.z - z) < g.r + r * .5 && Math.abs(g.y - y) < 4) {
      if (g.task === 'guard' && g.foes.some(f => !f.dead)) this.emit('locked', g); else if (g.task === 'echo') this.emit('locked', g); else this.light(g);
    }
    for (const p of this.solids.list) if (p.breakable && !p.off && Math.hypot(p.x - x, p.z - z) < r * .8 && Math.abs(p.y - y) < 2.5 && !p.tough) this.smash(p);
    const B = this.boss; if (B && B.st === 'dizzy' && Math.hypot(B.x - x, B.z - z) < r + B.r + 1) this.hitBoss(B);
    for (const n of this.folk) if (Math.hypot(n.x - x, n.z - z) < r) this.emit('greet', n);
  }
  light(g) {
    g.lit = 1; g.timer = 0; this.done++; this.awakeTo = this.done / this.goals.length; this.check = { x: this.p.x, y: this.p.y + .1, z: this.p.z, yaw: this.p.yaw };
    this.p.hearts = this.p.max; this.emit('goal', g);
    if (this.done === this.goals.length) this.emit('allgoals');
  }
  defeat(f) { f.dead = .001; this.emit('defeat', f); }
  smash(s) { if (s.off) return; s.off = true; if (s.prop) s.prop.gone = this.t || .001; this.emit('smash', s); for (let i = 0; i < (s.seeds || 0); i++) { const q = this.seeds.find(q => q.crate === s.prop && !q.free); if (q) { q.free = true; const a = this.rand() * TAU; q.vx = Math.cos(a) * 3; q.vz = Math.sin(a) * 3; q.vy = 6; } } }
  hitBoss(B) { B.hp--; B.hit = 1; B.t = 0; B.n = 0; B.st = B.hp > 0 ? 'recoil' : 'calm'; this.emit(B.hp > 0 ? 'bosshit' : 'bosscalm', B); if (B.hp <= 0) this.awakeTo = 1; }

  step(dt, inp) {
    this.t += dt; const { p, map } = this;
    for (const b of this.solids.moving) { const m = b.move, a = this.t * m.w + (m.a || 0), ox = b.x, oy = b.y, oz = b.z; b.x = m.x + (m.dx || 0) * Math.sin(a) + (m.r ? Math.cos(a) * m.r : 0); b.y = m.y + (m.dy || 0) * Math.sin(a + (m.b || 0)); b.z = m.z + (m.dz || 0) * Math.sin(a) + (m.r ? Math.sin(a) * m.r : 0); b.vx = (b.x - ox) / dt; b.vy = (b.y - oy) / dt; b.vz = (b.z - oz) / dt; }
    p.step(dt, inp);
    // The world wakes as goals are finished
    this.awake += clamp(this.awakeTo - this.awake, -dt * .12, dt * .12);
    if (map.water) this.water = lerp(map.water[0], map.water[1], smooth(0, 1, this.awake));

    for (const s of this.seeds) if (!s.got) {
      if (s.crate && !s.free) continue;
      if (s.dy != null && !s.set) { s.set = 1; s.y += s.dy - .75; }
      if (s.free && !s.rest) { s.vy -= 16 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; const g = this.ground(s.x, s.y + .5, s.z)[0] + .6; if (s.y < g && s.vy < 0) { s.y = g; s.rest = 1; } }
      const dx = p.x - s.x, dy = p.y + .7 - s.y, dz = p.z - s.z, d = Math.hypot(dx, dy, dz);
      if (d < 3.2 && !p.dead) s.pull = 1;
      if (s.pull) { const v = Math.min(1, dt * (9 + 20 / (d + .3))); s.x += dx * v; s.y += dy * v; s.z += dz * v; if (d < .8) { s.got = this.t; this.got++; this.emit('seed', s); } }
    }
    for (const q of this.patches) if (!q.got && Math.hypot(p.x - q.x, p.y + .7 - q.y, p.z - q.z) < 1.7) { q.got = this.t; this.gotPatches++; this.emit('patch', q); }
    for (const g of this.goals) if (g.timer > 0) { g.timer -= dt; if (g.timer <= 0) { g.timer = 0; for (const e of g.pips) e.on = 0; this.emit('timeout', g); } }
    for (const n of this.folk) { const d = Math.hypot(p.x - n.x, p.z - n.z); const near = d < 4.2 && Math.abs(p.y - n.y) < 2.5; if (near && !n.near) this.emit('talk', n); if (!near && n.near && d > 5) { this.emit('hush', n); n.near = 0; } if (near) n.near = 1; n.look = d < 9 ? Math.atan2(p.x - n.x, p.z - n.z) : null; }
    this.stepFoes(dt); this.stepShots(dt); if (this.boss) this.stepBoss(dt);
    const x = this.exit; if (x) {
      const ready = this.done === this.goals.length && (!this.boss || this.boss.st === 'calm' && this.boss.t > 2.5);
      if (ready && !x.ready) { x.ready = true; this.emit('open', x); } x.open = damp(x.open, x.ready ? 1 : 0, 1.6, dt);
      if (x.open > .8 && !this.over && Math.hypot(p.x - x.x, p.z - x.z) < x.r && Math.abs(p.y - x.y) < 3.5) { this.over = true; this.emit('finish'); }
    }
  }
  stepFoes(dt) {
    const p = this.p;
    for (const f of this.foes) {
      if (f.dead) { f.dead += dt; continue; }
      const dx = p.x - f.x, dz = p.z - f.z, d = Math.hypot(dx, dz); if (d > 70) continue;
      const home = Math.hypot(p.x - f.hx, p.z - f.hz), see = d < f.range && home < f.range + 8 && Math.abs(p.y - f.y) < 6 && !p.dead; f.t += dt;
      const toward = Math.atan2(dx, dz);
      if (f.type === 'hop') { // little sleepers that bounce after you
        if (f.vy === 0 && f.t > (see ? .55 : 1.7)) { f.t = 0; f.vy = see ? 6 : 4; const a = see ? toward : Math.hypot(f.hx - f.x, f.hz - f.z) > 4 ? Math.atan2(f.hx - f.x, f.hz - f.z) : this.rand() * TAU, v = see ? 6.4 : 2; f.yaw2 = a; f.vx = Math.sin(a) * v; f.vz = Math.cos(a) * v; }
        if (f.vy !== 0) { f.vy -= 18 * dt; f.x += f.vx * dt; f.z += f.vz * dt; f.y += f.vy * dt; const g = this.floorFor(f); if (f.y <= g && f.vy < 0) { f.y = g; f.vy = 0; f.sq = 1; } }
        f.yaw = dampAng(f.yaw, f.yaw2 ?? f.yaw, 9, dt); f.sq = damp(f.sq || 0, 0, 9, dt);
      } else if (f.type === 'armor') { // winds up, then charges in a straight line
        if (f.st === 'idle') { if (see && d < 11) { f.st = 'aim'; f.t = 0; } else { const a = Math.hypot(f.hx - f.x, f.hz - f.z) > 5 ? Math.atan2(f.hx - f.x, f.hz - f.z) : f.yaw + Math.sin(this.t * .7 + f.k) * dt; f.yaw = dampAng(f.yaw, a, 3, dt); this.walk(f, 1.2, dt); } }
        else if (f.st === 'aim') { f.yaw = dampAng(f.yaw, toward, 7, dt); if (f.t > .8) { f.st = 'charge'; f.t = 0; } }
        else if (f.st === 'charge') { this.walk(f, 12.5, dt); if (f.t > 1.1) { f.st = 'tired'; f.t = 0; } }
        else if (f.st === 'tired' && f.t > 1.3) { f.st = 'idle'; f.t = 0; }
      } else { // floaters lob slow bubbles that a chime sends back
        const g = Math.max(this.field.y(f.x, f.z), this.water); f.y = damp(f.y, Math.max(g, f.hy) + 1.5 + Math.sin(this.t * 1.7 + f.k) * .35, 3, dt);
        const a = this.t * .5 + f.k; f.x = damp(f.x, f.hx + Math.cos(a) * 3, 1, dt); f.z = damp(f.z, f.hz + Math.sin(a) * 3, 1, dt); f.yaw = dampAng(f.yaw, see ? toward : a, 5, dt);
        if (see && f.t > 2.7) { f.t = 0; const t = Math.max(.6, d / 9); this.shots.push({ x: f.x, y: f.y + .7, z: f.z, vx: dx / t, vy: (p.y + .7 - f.y - .7) / t, vz: dz / t, from: f, t: 0, r: .55 }); this.emit('shoot', f); }
      }
      const reach = f.type === 'armor' ? 1.25 : 1.05, dy = p.y - f.y;
      if (d < reach + (p.rolling ? .5 : 0) && dy < 1.5 && dy > -1.4) {
        if (p.rolling && f.type !== 'float') { this.defeat(f); if (f.type === 'armor') this.emit('crack', f); }
        else if (p.vy < -4 && dy > .5 && f.type === 'hop') { this.defeat(f); p.vy = 9; p.flutter = true; }
        else p.damage(f.x, f.z);
      }
    }
  }
  floorFor(f) { const g = this.ground(f.x, f.y, f.z)[0]; return Math.max(g, f.type === 'hop' && this.water > g + .5 ? this.water - .3 : -99); }
  walk(f, v, dt) { const nx = f.x + Math.sin(f.yaw) * v * dt, nz = f.z + Math.cos(f.yaw) * v * dt, g = this.ground(nx, f.y, nz)[0]; if (g - f.y < v * dt * 1.6 + .1 && g > this.water - .5 && f.y - g < 2) { f.x = nx; f.z = nz; f.y = damp(f.y, g, 16, dt); this.solids.push(f, .7, 1, .4); } else { f.yaw += 2.4 * dt * (f.k % 2 ? 1 : -1); if (f.st === 'charge') { f.st = 'tired'; f.t = 0; } } }
  stepShots(dt) {
    const p = this.p;
    for (const s of this.shots) {
      s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      if (s.back) { const o = s.from; if (o === this.boss) { if (Math.hypot(o.x - s.x, o.z - s.z) < o.r + 1) { s.dead = 1; this.emit('pop', s); if (o.st !== 'dizzy' && o.st !== 'calm') { o.st = 'dizzy'; o.t = 0; this.emit('dizzy', o); } } } else if (!o.dead && Math.hypot(o.x - s.x, o.y + .8 - s.y, o.z - s.z) < 1.5) { s.dead = 1; this.defeat(o); } }
      else if (Math.hypot(p.x - s.x, p.y + .7 - s.y, p.z - s.z) < s.r + .55) { s.dead = 1; p.damage(s.x - s.vx, s.z - s.vz); this.emit('pop', s); }
      if (s.t > 5 || s.y < this.field.y(s.x, s.z) - .2) { if (!s.dead) this.emit('pop', s); s.dead = 1; }
    }
    this.shots = this.shots.filter(s => !s.dead);
  }
  // Bosses share one brain. Their moves differ: sound rings to hop, bubbles to send back, charges to dodge.
  stepBoss(dt) {
    const B = this.boss, p = this.p, dx = p.x - B.x, dz = p.z - B.z, d = Math.hypot(dx, dz), rage = 3 - B.hp; B.t += dt; B.hit = Math.max(0, B.hit - dt * 1.4);
    if (B.st === 'asleep') { if (this.done === this.goals.length && Math.hypot(p.x - B.hx, p.z - B.hz) < B.arena) this.start(B); return; }
    for (const r of B.rings) { r.r += r.v * dt; if (Math.abs(d0(p, r) - r.r) < .55 && p.y - this.field.y(p.x, p.z) < .7 && !p.gliding) p.damage(r.x, r.z); } B.rings = B.rings.filter(r => r.r < B.arena + 6);
    if (B.st === 'calm') return;
    if (p.dead) { B.st = 'rest'; B.t = 0; B.hp = Math.min(3, B.hp); return; }
    const seq = B.moves, face = () => { B.yaw = dampAng(B.yaw, Math.atan2(dx, dz), 3.2, dt); };
    if (B.st === 'wake') { face(); if (B.t > 2.6) { B.st = 'rest'; B.t = 0; } }
    else if (B.st === 'rest' || B.st === 'recoil') { face(); if (B.t > (B.st === 'recoil' ? 1.8 : 1.15 - rage * .2)) { B.st = seq[B.n++ % seq.length]; B.t = 0; B.k = 0; this.emit('bossmove', B); } }
    else if (B.st === 'slam') { const n = 2 + rage; face(); if (B.k < n && B.t > .75 + B.k * (.95 - rage * .1)) { B.k++; B.sq = 1; B.rings.push({ x: B.x, z: B.z, y: B.y, r: B.r, v: 10.5 + rage * 1.5 }); this.emit('slam', B); } if (B.t > .75 + n * .95 + .3) { B.st = 'rest'; B.t = 0; } }
    else if (B.st === 'spit') { const n = 3 + rage; face(); if (B.k < n && B.t > .6 + B.k * .85) { B.k++; const T = Math.max(.7, d / 11), y0 = B.y + B.r * 1.1; this.shots.push({ x: B.x + dx / d * B.r, y: y0, z: B.z + dz / d * B.r, vx: dx / T, vy: (p.y + .7 - y0) / T, vz: dz / T, from: B, t: 0, r: .8, big: 1 }); this.emit('shoot', B); } if (B.t > .6 + n * .85 + .5) { B.st = 'rest'; B.t = 0; } }
    else if (B.st === 'charge') {
      if (B.t < 1.1 - rage * .15) { face(); B.dir = null; } else { B.dir ??= Math.atan2(dx, dz); B.yaw = dampAng(B.yaw, B.dir, 10, dt); const v = 17 + rage * 2; B.x += Math.sin(B.dir) * v * dt; B.z += Math.cos(B.dir) * v * dt;
        if (Math.hypot(B.x - B.hx, B.z - B.hz) > B.arena - B.r - 1) { B.st = 'dizzy'; B.t = 0; B.sq = 1; this.emit('crash', B); } }
    } else if (B.st === 'dizzy') { if (B.t > 5) { B.st = 'rest'; B.t = 0; } }
    if (B.st !== 'charge' && Math.hypot(B.x - B.hx, B.z - B.hz) > 1 && B.st !== 'dizzy') { B.x = damp(B.x, B.hx, 1.2, dt); B.z = damp(B.z, B.hz, 1.2, dt); }
    B.y = damp(B.y, this.field.y(B.x, B.z), 10, dt); B.sq = damp(B.sq, 0, 5, dt);
    if (d < B.r + .5 && p.y - B.y < B.r * 1.6 && B.st !== 'dizzy' && B.st !== 'recoil') p.damage(B.x, B.z); else if (d < B.r + .4) { p.x = B.x + dx / d * (B.r + .4); p.z = B.z + dz / d * (B.r + .4); }
  }
}
const d0 = (p, r) => Math.hypot(p.x - r.x, p.z - r.z);
