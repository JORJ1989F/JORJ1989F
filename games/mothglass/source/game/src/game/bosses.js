// The five great moths and the five who come before them.
// Produced by Jack Orville Rose Jr
import { BOSS_HP, BOSS_NAME } from '../data/tables.js';
import { smooth, groove } from './patterns.js';
const { sin, cos, PI, abs, min, max, floor, hypot, atan2 } = Math; const TAU = PI * 2; const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const S = { bead: 0, needle: 1, ring: 2, petal: 3, icicle: 4, mirror: 5 };

class Boss {
  constructor(id, w) { this.id = id; this.w = w; this.name = BOSS_NAME[id]; this.hp0 = this.hp = BOSS_HP[id] * w.d.hp * (1 + w.loop * .22) * (w.players.length > 1 ? 1.35 : 1); this.phase = 1; this.t = 0; this.x = 0; this.y = w.py(.72); this.z = -60; this.rot = 0; this.flash = 0; this.parts = []; this.dead = false; this.intro = 2.6; this.flap = 0; this.lb = floor(w.beat * 4); this.k = w.k; this.pt = 0; this.k0 = 1; }
  part(o) { const p = Object.assign({ x: 0, y: 0, r: .8, on: true, mult: 1, flash: 0, shield: false, hp: 0, max: 0 }, o); if (p.hp) { p.hp *= this.w.d.hp; p.max = p.hp; } this.parts.push(p); return p; }
  get frac() { return max(0, this.hp / this.hp0); }
  every(n, off = 0) { const b = this.w.beat, q = this.w.stepBeat; return floor((b - off) / n) !== floor((q - off) / n); }
  inP(n, of, a, b) { const q = ((this.w.beat % of) + of) % of; return q >= a && q < b; }
  step(dt) {
    this.t += dt; this.pt += dt; this.flash = max(0, this.flash - dt * 7); for (const p of this.parts) p.flash = max(0, p.flash - dt * 7);
    if (this.intro > 0) { this.intro -= dt; const q = 1 - this.intro / 2.6; this.z = -60 * (1 - smooth(q)) ** 2; this.come(q, dt); if (this.intro <= 0) { this.z = 0; this.w.e('roar', { id: this.id }); } return; }
    this.move(dt); this.act(dt);
  }
  come(q, dt) { this.move(dt * .0001 + dt * q); }
  collide(b) { for (const p of this.parts) if (p.on && !p.ghost && abs(p.x - b.x) < p.r + b.r && hypot(p.x - b.x, p.y - b.y) < p.r + b.r && p !== b.hit) { b.hit = p; if (this.intro > 0) return p; this.strike(p, b.dmg, b.x, b.y, b); return p; } return null; }
  strike(p, d, x, y, b) {
    if (p.shield) { p.flash = .7; this.w.e(p.mirror ? 'ping' : 'clank', { x, y }); if (p.mirror && this.w.r() < .3) this.w.shoot(x, y, this.w.aim(x, y), 4.2, S.mirror); return; }
    d *= p.mult; p.flash = 1; this.flash = max(this.flash, .5); this.w.chainT = max(this.w.chainT, 1.1); this.w.meter = min(22, this.w.meter + d * .018); this.w.e('bossHit', { x, y }); if (this.w.r() < .10) this.w.addScore(100, x, y);
    if (p.max) { p.hp -= d; if (p.hp <= 0) { p.on = false; this.lost(p); } } else { this.hp -= d; this.check(); }
  }
  lost(p) {}
  check() { const n = this.gates || [.66, .33]; let ph = 1; for (const g of n) if (this.frac <= g) ph++; if (this.hp <= 0) { this.die(); return; } if (ph > this.phase) { this.phase = ph; this.pt = 0; this.w.e('phase', { id: this.id, n: ph, x: this.x, y: this.y }); for (const s of this.w.shots) if (s.on) this.w.puff(s); this.shift(ph); } }
  shift(n) {}
  crash() { if (!this.w.broken) { this.w.broken = true; this.w.e('crash', { zone: this.w.zone }); } }
  die() { if (this.dead) return; this.dead = true; for (const p of this.parts) p.on = false; this.w.e('bossDie', { id: this.id, x: this.x, y: this.y }); }
  blast(x, y, R, d) { for (const p of this.parts) if (p.on && !p.shield && hypot(p.x - x, p.y - y) < R + p.r) { this.strike(p, d, p.x, p.y); if (!p.max) break; } }
  burn(x, w, d) { if (this.intro > 0) return; for (const p of this.parts) if (p.on && !p.ghost && abs(p.x - x) < w + p.r) { const s = p.shield; p.shield = false; this.strike(p, d, p.x, p.y); p.shield = s && p.on; if (!p.max) break; } }
  touch(x, y, r) { const w = this.w, cy = w.railY + .93 * w.k; for (const p of w.players) if (p.inv <= 0 && hypot(p.x - x, cy - y) < r + .15) w.hurt(p); }
}

class Foreman extends Boss {
  constructor(w) { super('foreman', w); this.units = []; this.add(0, 0, w.py(.72), 0, 0); this.total = this.hp0 * (1 + 2 * .45 + 4 * .2); }
  add(gen, x, y, side, i) { const hp = BOSS_HP.foreman * [1, .45, .2][gen]; const u = { gen, x, y, side, i, ax: x, ay: y, t: 0, rot: 0, size: [4.2, 3.6, 1.9][gen] * this.k, dive: 0, vx: side * 5 }; u.p = this.part({ r: [1.05, .85, .55][gen] * this.k, hp, u }); this.units.push(u); return u; }
  get frac() { let h = 0; for (const u of this.units) if (u.p.on) h += u.p.hp + (u.gen < 1 ? 2 * .45 * BOSS_HP.foreman * this.w.d.hp : 0) + (u.gen < 2 ? (u.gen ? 2 : 4) * .2 * BOSS_HP.foreman * this.w.d.hp : 0); return h / (BOSS_HP.foreman * this.w.d.hp * 2.7); }
  check() {}
  lost(p) {
    const u = p.u, w = this.w; w.e('split', { x: u.x, y: u.y, type: 'foreman', size: u.size }); w.addScore(1500, u.x, u.y); if (u.gen === 0) { for (const s of [-1, 1]) this.add(1, u.x, u.y, s, s > 0 ? 1 : 0); } else if (u.gen === 1) { for (const s of [-1, 1]) this.add(2, u.x, u.y, 0, u.i * 2 + (s > 0 ? 1 : 0)).vx = s * 6; } else w.e('kill', { x: u.x, y: u.y, vx: 0, type: 'foreman', side: 0, size: u.size, rot: u.rot });
    if (!this.units.some(u => u.p.on)) this.die();
  }
  move(dt) {
    const w = this.w; for (const u of this.units) if (u.p.on) { u.t += dt; u.vx *= Math.exp(-dt * 2); const lb = w.beat * [1, 2, 2][u.gen] + (u.gen ? .5 : 0) + u.i * .5, g = groove(lb) * TAU; u.pulse = (1 - (lb - floor(lb))) ** 3; let tx, ty;
      if (u.gen === 0) { tx = w.px(sin(g / 20) * .55); ty = w.py(.72 + .08 * sin(g / 10)); } else if (u.gen === 1) { tx = w.px(u.side * (.42 + .30 * cos(g / 16))); ty = w.py(.68 + .20 * sin(g / 16) * u.side); } else { const a = g / 14 + u.i * TAU / 4; tx = w.px(cos(a) * .66); ty = w.py(.68 + sin(a) * .20); }
      if (u.dive) { u.dive += dt; const q = u.dive / 2.0; if (q >= 1) u.dive = 0; else { const d = sin(q * PI) ** 1.4; ty = ty * (1 - d) + (w.railY + 2.4 * w.k) * d; tx = tx * (1 - d) + u.tx * d; } } const k = 1 - Math.exp(-dt * 6); const ox = u.x; u.x += (tx - u.x) * k + u.vx * dt; u.y += (ty - u.y) * k; u.rot += (clamp((u.x - ox) / dt * -.04, -.5, .5) - u.rot) * min(1, dt * 6); u.p.x = u.x + u.side * u.size * .16; u.p.y = u.y; if (this.intro <= 0) this.touch(u.x, u.y, u.size * .15); }
    const a = this.units.find(u => u.p.on); if (a) { this.x = a.x; this.y = a.y; }
  }
  act() {
    const w = this.w; for (const u of this.units) if (u.p.on) {
      if (u.gen === 0) { if (this.every(4)) { w.fan(u.x, u.y, 5, 1.1, 4.2, S.bead, w.aim(u.x, u.y, 4.2)); w.e('eshot', { x: u.x, k: 0 }); } if (this.every(12, 6)) { u.dive = .001; u.tx = w.players[0].x; w.e('dive', { x: u.x, y: u.y, type: 'foreman' }); } }
      else if (u.gen === 1) { if (this.every(3, 1.5 + u.i * 1.5)) { w.fan(u.x, u.y, 2, .28, 4.6, S.bead, w.aim(u.x, u.y, 4.6)); w.e('eshot', { x: u.x, k: 0 }); } if (this.every(16, 5 + u.i * 8)) { u.dive = .001; u.tx = w.players[0].x + u.side * 1.2; w.e('dive', { x: u.x, y: u.y, type: 'foreman' }); } }
      else if (this.every(4, u.i + .5)) { w.shoot(u.x, u.y, w.aim(u.x, u.y, 4.8), 4.8, S.petal); w.e('eshot', { x: u.x, k: 0 }); }
    }
  }
}

class Vesper extends Boss {
  constructor(w, n) { super(n ? 'vesper2' : 'vesper1', w); this.n = n; this.gates = [.5]; this.body = this.part({ r: 1.0 * w.k }); this.tail = this.part({ r: .5 * w.k, mult: 1.6 }); this.mode = 'glide'; this.mt = 0; this.dir = 1; this.x = -w.hw - 3; }
  come(q, dt) { const w = this.w; this.x = w.px(-1.6 + 1.6 * smooth(q)); this.y = w.py(.80); this.place(); }
  place() { const c = cos(this.rot), s = sin(this.rot); this.body.x = this.x; this.body.y = this.y; this.tail.x = this.x + s * 1.0 * this.k; this.tail.y = this.y - c * 1.0 * this.k; }
  move(dt) {
    const w = this.w; this.mt += dt; const ox = this.x, oy = this.y; const sp = (this.phase > 1 ? 1.25 : 1) * (this.n ? 1.15 : 1);
    if (this.mode === 'glide') { const a = w.beat * TAU / 24; this.gx = w.px(sin(a) * .8); this.gy = w.py(.76 + .12 * sin(a * 2)); const k = 1 - Math.exp(-dt * 2.2 * sp); this.x += (this.gx - this.x) * k; this.y += (this.gy - this.y) * k; if (this.mt > 6.5 / sp && w.beat % 4 < .1) { this.mode = 'warn'; this.mt = 0; this.dir = this.x > 0 ? -1 : 1; w.e('heavywarn', { x: this.x }); } }
    else if (this.mode === 'warn') { this.x += (w.px(-this.dir * 1.05) - this.x) * min(1, dt * 3); this.y += (w.py(.42) - this.y) * min(1, dt * 3); if (this.mt > .9 * w.d.warn + .3) { this.mode = 'pass'; this.mt = 0; w.e('dive', { x: this.x, y: this.y, type: 'kite' }); } }
    else { const D = 1.9 / sp, q = this.mt / D; this.x = w.px(this.dir * (-1.05 + 2.1 * q)); this.y = w.py(.42 - .16 * sin(q * PI)); if (floor(q * 9) !== this.lq && q < 1) { this.lq = floor(q * 9); w.shoot(this.x, this.y - .4, PI, .8, S.petal, { g: this.n ? 5.5 : 4, wave: 0 }); w.e('eshot', { x: this.x, k: 0 }); } if (q >= 1) { this.mode = 'glide'; this.mt = 0; } }
    const vx = (this.x - ox) / dt; this.rot += (clamp(-vx * .05, -.8, .8) - this.rot) * min(1, dt * 5); this.place();
  }
  act() { const w = this.w; if (this.mode !== 'glide') return; const every = this.phase > 1 ? 2 : 3; if (this.every(every)) { w.fan(this.x, this.y - .5, this.n ? 3 : 2, .3, 5.2, S.needle, w.aim(this.x, this.y, 5.2)); w.e('eshot', { x: this.x, k: 1 }); } if (this.phase > 1 && this.every(8, 3)) { for (let i = 0; i < 10; i++) w.shoot(this.x, this.y, i / 10 * TAU + .3, 3.2, this.n ? S.mirror : S.bead); w.e('eshot', { x: this.x, k: 0 }); } if (this.n && this.every(20, 9)) for (let i = 0; i < 2; i++) w.enter({ type: 'lancet', i, n: 2, pat: 'comb', side: 'both', ph: 0 }); }
}

class OldRime extends Boss {
  constructor(w) { super('oldrime', w); this.gates = [.5]; this.core = this.part({ r: 1.0 * w.k }); this.spikes = []; for (let i = 0; i < 6; i++) this.spikes.push(this.part({ r: .5 * w.k, hp: 5, i, regrow: 0 })); }
  move(dt) { const w = this.w, g = groove(w.beat) * TAU; const tx = w.px(sin(g / 28) * .60), ty = w.py(.70 + .07 * sin(g / 14)); const k = 1 - Math.exp(-dt * 4); this.rot = sin(g / 28 + 1) * -.15; this.x += (tx - this.x) * k; this.y += (ty - this.y) * k; this.core.x = this.x; this.core.y = this.y; this.ang = (this.ang || 0) + dt * (this.phase > 1 ? 1.5 : .9); const R = (1.95 + (this.phase > 1 ? .5 * sin(w.beat * TAU / 8) : 0)) * this.k; for (const p of this.spikes) { const a = this.ang + p.i * TAU / 6; p.x = this.x + cos(a) * R; p.y = this.y + sin(a) * R * .9; p.a = a; if (!p.on) { p.regrow -= dt; if (p.regrow <= 0) { p.on = true; p.hp = p.max; p.grow = 0; } } else p.grow = min(1, (p.grow ?? 1) + dt * 1.5); } }
  lost(p) { p.regrow = 7; this.w.e('icebreak', { x: p.x, y: p.y }); this.w.addScore(200, p.x, p.y); }
  act() { const w = this.w; if (this.every(4)) { w.fan(this.x, this.y - .5, 5, 1.3, 3.6, S.icicle, PI, { g: 1.6 }); w.e('eshot', { x: this.x, k: 1 }); } if (this.every(8, 6)) for (const p of this.spikes) if (p.on && (this.phase > 1 || p.i % 2)) { w.shoot(p.x, p.y, w.aim(p.x, p.y, 4.4), 4.4, S.icicle); } if (this.phase > 1 && this.every(6, 3)) { const x = clamp(w.players[0].x + (w.r() - .5) * 5, -w.hw + 1, w.hw - 1); w.addHaz('icicle', x, w.H - .15, { hp: 2, r: .42 * w.k }); w.e('icewarn', { x }); } }
}

class Sisters extends Boss {
  constructor(w) { super('sisters', w); this.u = []; for (let i = 0; i < 4; i++) this.u.push(this.part({ r: .80 * w.k, hp: BOSS_HP.sisters, i, mirror: true, shield: true, open: 0, rot: 0 })); }
  get frac() { let h = 0, m = 0; for (const p of this.u) { h += max(0, p.on ? p.hp : 0); m += p.max; } return h / m; }
  check() {}
  lost(p) { this.w.e('kill', { x: p.x, y: p.y, vx: 0, type: 'sister', side: 0, size: 2.6 * this.k, rot: 0 }); this.w.addScore(3000, p.x, p.y); if (!this.u.some(q => q.on)) this.die(); }
  move(dt) { const w = this.w, live = this.u.filter(p => p.on), g = groove(w.beat) * TAU / (20 + live.length * 2); const lead = live.length ? live[floor(w.beat / 3) % live.length] : null; for (const p of this.u) { if (!p.on) continue; const a = g + p.i * TAU / 4, ox = p.x; p.x = w.px(cos(a) * .66 + sin(g * .5) * .12); p.y = w.py(.70 + sin(a * 1) * .16 + sin(a * 3) * .03); const o = p === lead && (w.beat % 3) < 2.4 ? 1 : 0; p.open += clamp(o - p.open, -dt * 8, dt * 8); p.shield = p.open < .5; p.rot += (clamp((p.x - ox) / dt * -.05, -.5, .5) - p.rot) * min(1, dt * 6); } if (lead) { this.x = lead.x; this.y = lead.y; this.lead = lead; } }
  act() { const w = this.w, l = this.lead; if (!l || !l.on) return; if (this.every(3, .5)) { w.fan(l.x, l.y, 3, .42, 5, S.mirror, w.aim(l.x, l.y, 5)); w.e('eshot', { x: l.x, k: 0 }); } const n = this.u.filter(p => p.on).length; if (this.every(12, 7)) for (const p of this.u) if (p.on) w.shoot(p.x, p.y, PI, 3.2, S.ring); if (n < 3 && this.every(4, 2)) { const p = this.u.find(p => p.on && p !== l) || l; w.fan(p.x, p.y, 4, 1.0, 4.2, S.bead, PI); } }
}

class Saltwing extends Boss {
  constructor(w) { super('saltwing', w); const k = w.k * (w.W < 14 ? .82 : 1); this.sz = k; this.wheel = this.part({ r: .95 * k }); this.wings = [-1, 1].map(s => this.part({ r: 1.5 * k, mult: .35, s })); this.spin = 0; }
  place() { const c = cos(this.rot), s = sin(this.rot), k = this.sz; this.wheel.x = this.x + s * .4 * k; this.wheel.y = this.y - c * .4 * k; for (const p of this.wings) { p.x = this.x + p.s * 2.7 * k * c; p.y = this.y + .5 * k + p.s * 2.7 * k * s; } }
  move(dt) {
    const w = this.w, g = groove(w.beat) * TAU; let tx = w.px(sin(g / 32) * .46), ty = w.py(.70 + .06 * sin(g / 16)); const ox = this.x;
    if (this.swoop) { this.swoop += dt; const T = 3.4, q = this.swoop / T; if (q < .28) { ty = w.py(.86); tx = w.px(-this.sd * .5); } else if (q < 1) { const v = (q - .28) / .72; tx = w.px(this.sd * (-.5 + 1.0 * v)); ty = w.py(.86) * (1 - sin(v * PI)) + (w.railY + 4.0 * w.k) * sin(v * PI); } else this.swoop = 0; }
    const k = 1 - Math.exp(-dt * (this.swoop ? 5 : 2.4)); this.x += (tx - this.x) * k; this.y += (ty - this.y) * k; this.rot += (clamp((this.x - ox) / dt * -.03, -.3, .3) - this.rot) * min(1, dt * 3); this.spin += dt * (this.phase === 3 ? 1.5 : .5); this.place(); if (this.intro <= 0) this.touch(this.wheel.x, this.wheel.y, .7 * this.sz);
  }
  shift(n) { if (n === 2) { this.crash(); this.hold = this.w.beat + 6; } if (n === 3) this.hold = this.w.beat + 3; }
  act() {
    const w = this.w, W = this.wheel; if (this.hold > w.beat) return;
    if (this.phase === 1) { if (this.every(4)) { w.fan(W.x, W.y, 7, 1.5, 4.0, S.bead, w.aim(W.x, W.y, 4)); w.e('eshot', { x: W.x, k: 0 }); } if (this.every(4, 2)) for (const p of this.wings) w.shoot(p.x, p.y, w.aim(p.x, p.y, 5), 5, S.needle); if (this.every(16, 9)) for (let i = 0; i < 3; i++) w.enter({ type: 'pane', i, n: 3, pat: 'drift', side: 'both', ph: 0 }); }
    if (this.phase === 2) { if (this.every(24, 2)) { const s = w.r() < .5 ? -1 : 1; w.addHaz('swing', 0, 0, { ox: 0, oy: w.H + 1.5, len: w.H + 1.5 - w.railY - .9 * w.k, amp: .62 * min(1, w.hw / 8), rate: 1.55, ph: s > 0 ? -PI / 2 : PI / 2, life: 9.5, r: .55 * w.k, hp: 0 }); w.e('heavywarn', { x: 0 }); } if (this.every(4)) { w.fan(W.x, W.y, 4, .9, 4.4, S.bead, w.aim(W.x, W.y, 4.4)); w.e('eshot', { x: W.x, k: 0 }); } if (this.every(8, 5)) for (const p of this.wings) w.fan(p.x, p.y, 3, .5, 4.2, S.needle, PI); }
    if (this.phase === 3) { if (!this.swoop && this.every(1)) { for (let i = 0; i < 4; i++) w.shoot(W.x, W.y, this.spin + i * TAU / 4, 3.5, S.bead); w.e('eshot', { x: W.x, k: 0 }); } if (this.every(16, 8)) { this.swoop = .001; this.sd = w.players[0].x > 0 ? 1 : -1; w.e('heavywarn', { x: this.x }); } if (this.every(8, 4) && !this.swoop) w.fan(W.x, W.y, 3, .3, 5.6, S.needle, w.aim(W.x, W.y, 5.6)); }
  }
}

class Choir extends Boss {
  constructor(w) { super('choir', w); this.u = [0, 1, 2].map(i => this.part({ r: [.80, .92, 1.08][i] * w.k, i, open: 0, rot: 0, size: [3.6, 4.2, 5.0][i] * w.k * (w.W < 14 ? .8 : 1) })); this.x = 0; }
  move(dt) {
    const w = this.w, P = this.phase, slow = [30, 24, 16][P - 1], g = groove(w.beat) * TAU / slow; const bar = P === 3 ? 2 : 4; const cur = floor(w.beat / bar) % 3; this.cur = cur;
    for (const p of this.u) { const a = g + p.i * TAU / 3, ox = p.x; let tx = cos(a) * .62, ty = .70 + sin(a) * .15; if (P === 2) { tx = (p.i - 1) * .58 + sin(g * 2) * .16; ty = .74 + .05 * sin(g * 3 + p.i * 2); } const k = 1 - Math.exp(-dt * 5); p.x += (w.px(tx) - p.x) * k; p.y += (w.py(ty) - p.y) * k; const o = p.i === cur ? 1 : 0; p.open += clamp(o - p.open, -dt * 6, dt * 6); p.mult = .25 + .95 * p.open; p.rot += (clamp((p.x - ox) / dt * -.05, -.4, .4) - p.rot) * min(1, dt * 5); }
    this.x = this.u[cur].x; this.y = this.u[cur].y;
  }
  shift(n) { if (n === 2) { this.crash(); this.hold = this.w.beat + 5; } else this.hold = this.w.beat + 3; }
  act() {
    const w = this.w; if (this.hold > w.beat) return; const p = this.u[this.cur], P = this.phase, bar = P === 3 ? 2 : 4, q = w.beat % bar;
    if (p.i === 0 && q > .4 && this.every(P === 3 ? .5 : 1, .5)) { w.fan(p.x, p.y, 2, .22, 5.4, S.needle, w.aim(p.x, p.y, 5.4)); w.e('sing', { i: 0, x: p.x }); }
    if (p.i === 1 && q > .4 && this.every(1, .5)) { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) w.shoot(p.x, p.y, PI + s * (.18 + i * .42), 3.3, S.bead, { wave: s * .8 }); w.e('sing', { i: 1, x: p.x }); }
    if (p.i === 2 && this.every(bar === 2 ? 2 : 4, 1)) { const n = 18, gap = floor(w.r() * n); for (let i = 0; i < n; i++) if (abs(((i - gap + n * 1.5) % n) - n / 2) < n / 2 - 1.6) w.shoot(p.x, p.y, i / n * TAU, 2.9, S.ring); w.e('sing', { i: 2, x: p.x }); }
    if (P === 2 && this.every(6, 2)) { const c = w.players[0].x; for (let i = 0; i < 3; i++) { const x = clamp(c + (i - 1) * w.W * .27 + (w.r() - .5) * 2, -w.hw + 1, w.hw - 1); w.addHaz('column', x, 0, { w: 1.25 * w.k, warn: 1.05, hold: .7, hp: 0 }); } w.e('heavywarn', { x: c }); }
    if (P === 3 && this.every(12, 6)) { for (let i = 0; i < 2; i++) w.addHaz('column', w.px(i ? .72 : -.72), 0, { w: 1.6 * w.k, warn: 1.0, hold: 1.2, hp: 0 }); w.e('heavywarn', { x: 0 }); }
  }
}

class Larva extends Boss {
  constructor(w) { super('larva', w); this.N = 12; this.sp = .92 * w.k; this.segs = []; for (let i = 0; i < this.N; i++) this.segs.push(this.part({ r: .55 * w.k, hp: BOSS_HP.larva * (1 + w.loop * .2) * (w.players.length > 1 ? 1.3 : 1), i, x: 0, y: w.H + 3 + i, rot: 0 })); this.chains = [{ s: this.segs.slice(), a: 0, v: 1, tr: [], ph: 0, id: 0 }]; this.cid = 1; }
  get frac() { let h = 0, m = 0; for (const p of this.segs) { h += p.on ? p.hp : 0; m += p.max; } return h / m; }
  check() {}
  come(q, dt) { this.z = 0; this.move(dt); }
  move(dt) {
    const w = this.w, live = this.segs.filter(p => p.on).length; for (const c of this.chains) {
      const h = c.s[0]; if (!h) continue; c.a += dt * (.62 + .10 * (this.N - live) / this.N * 3) * w.speed * (c.id % 2 ? -1 : 1) * (.85 + .15 * w.d.shot); const a = c.a + c.ph; const tx = w.px(sin(a * 1.0 + c.id) * .84), ty = w.py(.66 + .22 * sin(a * 2.0 + c.id * 1.7) - (c.low || 0)); const dx = tx - h.x, dy = ty - h.y, d = hypot(dx, dy) || 1, sp = min(d * 3, 6.4 * w.k * (1 + (this.N - live) * .035)); h.x += dx / d * sp * dt; h.y += dy / d * sp * dt; const want = atan2(-dx, dy); let dr = ((want - h.rot + PI * 5) % TAU) - PI; h.rot += dr * min(1, dt * 6); h.head = true;
      const L = c.tr[0]; if (!L || hypot(h.x - L[0], h.y - L[1]) > .12) { c.tr.unshift([h.x, h.y]); if (c.tr.length > 160) c.tr.pop(); }
      let acc = hypot(h.x - c.tr[0][0], h.y - c.tr[0][1]), j = 0, px = h.x, py = h.y; for (let i = 1; i < c.s.length; i++) { const goal = i * this.sp; while (j < c.tr.length - 1 && acc < goal) { acc += hypot(c.tr[j + 1][0] - c.tr[j][0], c.tr[j + 1][1] - c.tr[j][1]); j++; } const s = c.s[i], T = c.tr[j]; if (acc >= goal * .98) { s.x += (T[0] - s.x) * min(1, dt * 14); s.y += (T[1] - s.y) * min(1, dt * 14); } else { const q = c.s[i - 1], ex = s.x - q.x, ey = s.y - q.y, l = hypot(ex, ey) || 1; if (l > this.sp) { s.x = q.x + ex / l * this.sp; s.y = q.y + ey / l * this.sp; } } s.rot = atan2(-(px - s.x), py - s.y); px = s.x; py = s.y; s.head = false; }
      if (this.intro <= 0) this.touch(h.x, h.y, .42 * w.k);
    } const c = this.chains[0]; if (c && c.s[0]) { this.x = c.s[0].x; this.y = c.s[0].y; }
  }
  lost(p) {
    const w = this.w, c = this.chains.find(c => c.s.includes(p)); w.e('segbreak', { x: p.x, y: p.y, rot: p.rot }); w.addScore(1200, p.x, p.y); if (!c) return; const i = c.s.indexOf(p), a = c.s.slice(0, i), b = c.s.slice(i + 1); c.s = a; const T = c.tr;
    if (b.length) { const n = { s: b, a: c.a + 1.3, v: 1, tr: b.map(q => [q.x, q.y]), ph: this.cid * 1.9, id: this.cid++ }; this.chains.push(n); if (a.length) w.e('split', { x: p.x, y: p.y, type: 'larva', size: 2 }); } this.chains = this.chains.filter(c => c.s.length);
    const live = this.segs.filter(q => q.on).length; if (live <= this.N * .55 && this.phase === 1) { this.phase = 2; w.e('phase', { id: this.id, n: 2, x: this.x, y: this.y }); this.crash(); for (let k = 0; k < 5; k++) w.addHaz('icicle', w.px(-.8 + k * .4), w.H - .15, { hp: 2, r: .42 * w.k }); } if (!live) { this.x = p.x; this.y = p.y; this.die(); }
    if (w.d.habits) w.fan(p.x, p.y, 5, TAU * .8, 3.4, S.icicle, 0);
  }
  act() {
    const w = this.w; this.chains.forEach((c, i) => { const h = c.s[0]; if (!h || h.y > w.H) return; const small = c.s.length < 3; if (this.every(small ? 6 : 3, i * .75)) { w.fan(h.x, h.y, small ? 1 : 3, .5, 4.4, S.bead, w.aim(h.x, h.y, 4.4)); w.e('eshot', { x: h.x, k: 0 }); } if (!small && this.every(8, 5 + i)) c.s.forEach((s, q) => { if (q % 3 === 1) w.shoot(s.x, s.y, PI, 2.2, S.icicle, { g: 3 }); }); });
    if (this.every(this.phase > 1 ? 5 : 9, 4)) { const x = clamp(w.players[0].x + (w.r() - .5) * 6, -w.hw + 1, w.hw - 1); w.addHaz('icicle', x, w.H - .15, { hp: 2, r: .42 * w.k }); w.e('icewarn', { x }); }
  }
}

class Emperor extends Boss {
  constructor(w) { super('emperor', w); const k = w.k * (w.W < 14 ? .78 : 1); this.sz = k; this.head = this.part({ r: 1.05 * k }); this.wings = [-1, 1].map(s => this.part({ r: 1.55 * k, mult: .3, s })); this.y = -6; this.sub = 0; }
  come(q, dt) { const w = this.w; this.x = 0; this.z = -14 * (1 - smooth(q)); this.y = -5 + (w.py(.70) + 5) * smooth(q); this.place(); if (q > .25 && !this.w.broken) this.crash(); }
  place() { const k = this.sz; this.head.x = this.x; this.head.y = this.y; for (const p of this.wings) { p.x = this.x + p.s * 3.0 * k; p.y = this.y + .7 * k; } const g = this.sub > .3 || this.z < -2; for (const p of this.parts) p.ghost = g; }
  move(dt) {
    const w = this.w, g = groove(w.beat) * TAU; let ty = w.py(.70 + .05 * sin(g / 12)), tx = w.px(sin(g / 36) * .40); const ox = this.x;
    if (this.dv) { this.dv += dt; const T = 7.5, q = this.dv / T; if (q < .2) this.sub = smooth(q / .2); else if (q < .72) this.sub = 1; else if (q < 1) this.sub = 1 - smooth((q - .72) / .28); else { this.dv = 0; this.sub = 0; } this.y = ty * (1 - this.sub) + -6 * this.sub; } else this.y += (ty - this.y) * min(1, dt * 2.5); this.x += (tx - this.x) * min(1, dt * 2); this.rot += (clamp((this.x - ox) / dt * -.04, -.25, .25) - this.rot) * min(1, dt * 3); this.place();
  }
  shift(n) { if (n === 2) { this.dv = .001; this.w.e('wave', { big: 1 }); } this.hold = this.w.beat + 3; }
  act() {
    const w = this.w; if (this.hold > w.beat) return; const P = this.phase, H = this.head;
    if (P === 2) { if (this.every(22, 11) && !this.dv) this.dv = .001; if (this.every(this.dv ? 2 : 4)) { const n = this.dv ? 2 : 3; for (let i = 0; i < n; i++) { const x = i === 0 ? w.players[0].x : (w.r() * 2 - 1) * (w.hw - 1); w.addHaz('bolt', x, 0, { w: .9 * w.k, warn: .85, hold: .28, hp: 0 }); } w.e('boltwarn', { x: 0 }); } }
    if (this.sub > .1) return;
    if (P !== 3 || w.beat % 16 < 8) { if (this.every(.5)) { const q = floor(w.beat * 2) % 16; if (q < 9) { const x = this.x + (q / 8 - .5) * 6.4 * this.sz * (floor(w.beat / 8) % 2 ? -1 : 1); w.shoot(x, this.y - .2, PI + (x - this.x) * -.02, 4.4, S.bead); w.shoot(2 * this.x - x, this.y - .2, PI - (x - this.x) * -.02, 3.4, S.petal); w.e('eshot', { x, k: 0 }); } } if (this.every(8, 6)) { w.fan(H.x, H.y, 5, .8, 5, S.needle, w.aim(H.x, H.y, 5)); w.e('eshot', { x: H.x, k: 1 }); } }
    if (P === 3) { if (this.every(4)) { const off = w.r(); for (let i = 0; i < 22; i++) w.shoot(H.x, H.y, (i + off) / 22 * TAU, 3.3, i % 2 ? S.ring : S.bead); w.e('eshot', { x: H.x, k: 0 }); } if (this.every(4, 2)) for (const p of this.wings) w.fan(p.x, p.y, 3, .4, 4.8, S.petal, w.aim(p.x, p.y, 4.8)); if (this.every(12, 9)) { w.addHaz('bolt', w.players[0].x, 0, { w: .9 * w.k, warn: .85, hold: .28, hp: 0 }); w.e('boltwarn', { x: 0 }); } }
    if (P > 1 && this.every(28, 20)) for (let i = 0; i < 4; i++) w.enter({ type: 'cinder', i, n: 4, pat: 'pendulum', side: 'top', ph: 0 });
  }
}

class Rosace extends Boss {
  constructor(w) {
    super('rosace', w); const k = w.k * (w.W < 14 ? .74 : 1); this.R = 4.55 * k; this.sz = k; this.core = this.part({ r: .85 * k, shield: true }); const f = (1 + w.loop * .2) * (w.players.length > 1 ? 1.3 : 1);
    this.outer = Array.from({ length: 16 }, (_, i) => this.part({ r: .62 * k, hp: 6 * f, ring: 0, i })); this.moons = Array.from({ length: 8 }, (_, i) => this.part({ r: .60 * k, hp: 9 * f, ring: 1, i, shield: true })); this.petals = Array.from({ length: 8 }, (_, i) => this.part({ r: .52 * k, hp: 9 * f, ring: 2, i, shield: true })); this.a = 0; this.open = 0; this.b = 0; this.out = 0; this.gates = [];
    this.tot = (16 * 6 + 8 * 9 + 8 * 9) * f * w.d.hp;
  }
  get frac() { let h = 0; for (const q of [this.outer, this.moons, this.petals]) for (const p of q) if (p.on) h += p.hp; return (h + max(0, this.hp)) / (this.tot + this.hp0); }
  check() { if (this.hp <= 0) this.die(); }
  die() { if (this.dead) return; this.dead = true; for (const p of this.parts) p.on = false; this.w.e('bossDie', { id: this.id, x: this.x, y: this.y, home: true }); }
  lost(p) {
    const w = this.w; w.e('panefree', { x: p.x, y: p.y, ring: p.ring, i: p.i }); w.addScore(800, p.x, p.y);
    if (this.phase === 1 && !this.outer.some(q => q.on)) this.go(2); else if (this.phase === 2 && !this.moons.some(q => q.on)) this.go(3); else if (this.phase === 3 && !this.petals.some(q => q.on) && !this.lastSaid) { this.lastSaid = 1; w.say('lantern_last'); }
  }
  go(n) { this.phase = n; this.pt = 0; this.hold = this.w.beat + 5; this.w.e('phase', { id: this.id, n, x: this.x, y: this.y }); for (const s of this.w.shots) if (s.on) this.w.puff(s); if (n === 2) { this.crash(); for (const p of this.moons) p.shield = false; } if (n === 3) { for (const p of this.petals) p.shield = false; this.core.shield = false; } }
  move(dt) {
    const w = this.w, g = groove(w.beat) * TAU, k = this.sz; const tx = w.px(sin(g / 40) * (this.phase === 3 ? .34 : .12)), ty = w.py(.615 + .025 * sin(g / 16)); const q = 1 - Math.exp(-dt * 2.5); this.x += (tx - this.x) * q; this.y += (ty - this.y) * q; this.a += dt * [0, .28, .42, .55][this.phase] * w.speed; this.b -= dt * .5; this.out += ((this.phase === 2 ? 1 : 0) - this.out) * min(1, dt * 1.2);
    this.core.x = this.x; this.core.y = this.y; for (const p of this.outer) { p.a = this.a + (p.i + .5) * TAU / 16; const R = this.R * .81; p.x = this.x + cos(p.a) * R; p.y = this.y + sin(p.a) * R; } for (const p of this.moons) { p.a = -this.a * .8 + p.i * TAU / 8; const R = this.R * (.585 + this.out * (.28 + .14 * sin(w.beat * TAU / 8 + p.i))); p.x = this.x + cos(p.a) * R * (1 + this.out * .25 * min(1, w.W / 16)); p.y = this.y + sin(p.a) * R * (1 - this.out * .12); }
    const o = this.phase === 3 ? ((w.beat % 8) < 4 ? 1 : .12) : 0; this.open += clamp(o - this.open, -dt * 3, dt * 3); this.core.mult = this.phase === 3 ? .35 + .9 * this.open : 1; for (const p of this.petals) { p.a = this.b + p.i * TAU / 8; const R = this.R * (.29 + .20 * this.open); p.x = this.x + cos(p.a) * R; p.y = this.y + sin(p.a) * R; }
  }
  act() {
    const w = this.w; if (this.hold > w.beat) return; const P = this.phase;
    if (P === 1) { if (this.every(.5)) { const i = floor(w.beat * 2) % 16, p = this.outer[i]; if (p.on && p.y < w.H - .2) { w.shoot(p.x, p.y, w.aim(p.x, p.y, 4.2), 4.2, [S.petal, S.bead, S.ring, S.needle][i % 4]); w.e('sing', { i: i % 3, x: p.x }); } } if (this.every(8, 6)) { const n = 18, o = w.r(); for (let i = 0; i < n; i++) w.shoot(this.x, this.y, (i + o) / n * TAU, 2.8, S.bead); w.e('eshot', { x: this.x, k: 0 }); } }
    if (P === 2) { if (this.every(1)) { const live = this.moons.filter(p => p.on); const p = live[floor(w.beat) % max(1, live.length)]; if (p) { w.fan(p.x, p.y, 2, .3, 4.4, S.bead, w.aim(p.x, p.y, 4.4)); w.e('sing', { i: floor(w.beat) % 3, x: p.x }); } } if (this.every(8, 3)) { w.addHaz('column', clamp(w.players[0].x, -w.hw + 1, w.hw - 1), 0, { w: 1.4 * w.k, warn: 1.0, hold: .8, hp: 0 }); w.e('heavywarn', { x: 0 }); } if (this.every(4, 2)) for (let i = 0; i < 6; i++) w.shoot(this.x, this.y, this.a * 2 + i * TAU / 6, 3.2, S.ring, { turn: .25 }); }
    if (P === 3) { if (this.open > .5 && this.every(.5)) { for (let i = 0; i < 3; i++) w.shoot(this.x, this.y, this.a * 3 + i * TAU / 3, 3.5, S.petal, { turn: .2 }); w.e('eshot', { x: this.x, k: 0 }); } if (this.open < .5 && this.every(2)) { w.fan(this.x, this.y, 5, .9, 4.8, S.needle, w.aim(this.x, this.y, 4.8)); w.e('eshot', { x: this.x, k: 1 }); } if (this.every(16, 10)) { for (const s of [-.6, .6]) w.addHaz('column', w.px(s), 0, { w: 1.5 * w.k, warn: 1.0, hold: 1.0, hp: 0 }); w.e('heavywarn', { x: 0 }); } }
  }
}
export function makeBoss(id, w) { return ({ foreman: () => new Foreman(w), vesper1: () => new Vesper(w, 0), vesper2: () => new Vesper(w, 1), oldrime: () => new OldRime(w), sisters: () => new Sisters(w), saltwing: () => new Saltwing(w), choir: () => new Choir(w), larva: () => new Larva(w), emperor: () => new Emperor(w), rosace: () => new Rosace(w) })[id](); }
