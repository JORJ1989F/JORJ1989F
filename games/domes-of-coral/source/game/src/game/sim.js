// The rules of Domes of Coral: three fixed guns, seven domes, boats that come back lower. No drawing in here.
// Produced by Jack Orville Rose Jr
import { RULES as R, GUNS, DOMES, ZONES, SHELL, DIFF, FOE, WAVES, BOSS, RAMP } from '../data/tables.js';
import { makeBoss } from './bosses.js';
const { sin, cos, PI, min, max, abs, floor, hypot, atan2, sign, exp } = Math, TAU = PI * 2, clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const H = 14.4, GROUND = 1.35;
const pool = (n, f) => Array.from({ length: n }, f);
export const segD = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hypot(px - ax - dx * t, py - ay - dy * t); };
// one crossing of the water, s runs 0 to 1. Every path is a curve
export function path(move, s, dir, L, y, ph) {
  let x = -L + 2 * L * s, dy = 0;
  switch (move) {
    case 'arc': dy = 1.7 * sin(PI * s) - .7; break; case 'weave': dy = .95 * sin(s * 15 + ph); break; case 'dip': dy = .4 - 1.9 * exp(-(((s - .5) / .14) ** 2)); break;
    case 'loop': { const u = clamp((s - .36) / .28, 0, 1); x += sin(TAU * u) * 1.7; dy = 1.45 * (1 - cos(TAU * u)) - .5 + .3 * sin(s * 7 + ph) * (u > 0 && u < 1 ? 0 : 1) * min(1, abs(s - (s < .5 ? .36 : .64)) * 12); break; }
    case 'step': dy = 1.1 - 2.0 * (sm((s - .2) / .1) + sm((s - .47) / .1) + sm((s - .74) / .1)) / 3; break;
    default: dy = .5 * sin(s * 9 + ph);
  }
  return [x * dir, clamp(y + dy, 4.95, 13.3)];
}
export class World {
  constructor(o = {}) {
    this.o = { mode: 'story', diff: 'normal', shell: 'pearl', charm: 'none', players: 1, zone: 'kelp', loop: 0, seed: 1, hw: 12.8, ...o }; this.D = DIFF[this.o.diff]; this.seed = (this.o.seed * 7919 + 13) >>> 0; this.t = 0; this.ev = []; this.state = 'play'; this.score = 0; this.chain = 0; this.chainT = 0; this.mult = 1; this.glass = this.o.charm === 'jar' ? 6 : 0; this.call = 0; this.whale = null; this.lvl = 1; this.shell = this.o.shell; this.upT = 26; this.cont = 0; this.loop = this.o.loop; this.nid = 1; this.time = 0; this.p1 = [0, 0];
    this.st = { kills: 0, high: 0, cross: 0, bestMult: 1, shotDown: 0, relit: 0, ropes: 0, barges: 0, mines: 0, lens: 0, pulse: 0, shelf: 0, bolt: 0, whales: 0, whole: 0, last: 0, by: {}, secret: {}, boss: {}, fired: 0, hits: 0, lost: 0 };
    this.shells = pool(180, () => ({ on: false })); this.shots = pool(420, () => ({ on: false })); this.foes = []; this.mines = []; this.barges = []; this.ropes = []; this.picks = []; this.crew = []; this.si = 0; this.ei = 0;
    this.guns = GUNS.map((g, i) => ({ ...g, i, ang: g.a, jam: 0, cool: [0, 0], kick: [0, 0], look: g.a })); this.domes = DOMES.map((d, i) => ({ ...d, i, hp: R.domeHP, on: true, flash: 0, bx: d.x, rope: null, heal: 0 })); this.resize(this.o.hw); this.lean = [0, 0]; this.sight = [null, null]; this.autoT = [0, 0]; this.last5 = this.o.charm === 'candle' ? 1 : 0;
    this.rush = 0; this.limit = this.o.mode === 'attack' ? 180 : 0; this.setZone(this.o.zone); if (this.o.mode === 'rush') { this.stage = -1; this.nextStage(); }
  }
  rnd() { this.seed = (this.seed + 0x6D2B79F5) >>> 0; let t = this.seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  rn(a, b) { return a + (b - a) * this.rnd(); } pickOne(a) { return a[floor(this.rnd() * a.length)]; }
  emit(k, x, y, o) { if (this.ev.length < 400) this.ev.push({ k, x, y, ...o }); }
  resize(hw) { this.hw = clamp(hw, 12.6, 27); const k = min(this.hw, 15.4) / 12.8; for (const d of this.domes) d.x = d.bx * k; for (const g of this.guns) g.x = GUNS[g.i].x * k; this.L = this.hw + 1.7; }
  get lit() { return this.domes.filter(d => d.on); } has(id) { return this.domes.some(d => d.id === id && d.on); }
  get whaleOn() { return this.o.mode === 'endless' || this.o.mode === 'attack' || this.o.mode === 'rush' || this.loop > 0 || this.zi >= 3; } get whaleNeed() { return R.whaleNeed * (this.has('belfry') ? .75 : 1); }
  get spd() { return this.D.sp * (1 + this.loop * .16) * (this.o.mode === 'attack' ? 1.05 : 1) * RAMP.sp[this.zi]; }
  // ---- places and the order of things -------------------------------------
  setZone(z) {
    this.zone = z; this.zi = ZONES.indexOf(z); this.stage = -1; this.gate = 0; this.lens = []; this.arms = []; this.shelves = []; this.bolt = null; this.boltT = 7; this.pulseT = 0; this.tide = 0; this.zt = 0; this.wasHit = false;
    if (z === 'garden') this.lens = [[-4.6, 7.4, 0], [4.4, 8.6, 2], [0, 10.6, 4]].map(([x, y, p]) => ({ x, y, bx: x, by: y, r: 1.02, p, fl: 0 }));
    if (z === 'reactor') this.arms = [[-5.2, 8.6, 1], [5.2, 8.6, -1]].map(([x, y, d]) => ({ x, y, d, a: 0, r: 1.55, fl: 0 }));
    if (z === 'trench') this.shelves = [-1, 1].flatMap(s => [[s * (this.hw - 1.9), 11.4], [s * (this.hw - 5.6), 12.5]].map(([x, y]) => ({ x, y, by: y, hp: 3, max: 3, st: 0, t: 0, vy: 0, w: 1.25 })));
    const sp = { kelp: [.4, 12.5], garden: [-7.4, 6.3], reactor: [7.9, 7.2], trench: [-7.6, 9.4], storm: [2.6, 6.2] }[z]; this.secret = this.st.secret[z] ? null : { x: sp[0], y: sp[1], hp: 3, r: .5, fl: 0 };
    if (this.o.charm === 'shell') this.call = max(this.call, this.whaleNeed / 2); this.emit('zone', 0, 0, { z }); if (this.o.mode !== 'rush') this.nextStage(2.4);
  }
  // waves 1-5, a rest, a small boss, waves 6-8, the big boss
  nextStage(delay = 1.7) {
    this.stage++; this.q = []; this.wt = -delay; this.kind = null; const m = this.o.mode;
    if (m === 'rush') { const all = ZONES.flatMap(z => BOSS[z].map(b => [z, b])); if (this.stage >= all.length) return this.finish('win'); const [z, b] = all[this.stage]; if (z !== this.zone) { const s = this.stage; this.setZone(z); this.stage = s; } for (const d of this.lit) this.fix(d, 2); this.kind = 'boss'; this.bossId = b; this.wt = -2.2; return; }
    const S = ['w0', 'w1', 'w2', 'rest', 'w3', 'w4', 'rest', 'mini', 'rest', 'w5', 'w6', 'w7', 'rest', 'boss', 'rest', 'end'][this.stage]; this.sname = S;
    if (S === 'rest') { this.kind = 'rest'; this.wt = -1.3; } else if (S === 'mini' || S === 'boss') { this.kind = 'boss'; this.bossId = BOSS[this.zone][S === 'boss' ? 1 : 0]; this.wt = -2.6; }
    else if (S === 'end') this.endZone(); else { this.kind = 'wave'; this.wave = +S[1]; this.load(WAVES[this.zone][this.wave]); this.wt = -delay; this.emit('wave', 0, 0, { n: this.wave + 1 }); this.mend(); }
  }
  load(W) { let turn = this.rnd() < .5 ? 1 : -1; this.q = []; for (const [t, k, n, gap, mv, side] of W) for (let i = 0; i < n + (this.loop > 1 && n > 2 ? 1 : 0); i++) { const d = side || (turn = -turn); this.q.push({ t: t + i * gap, k, mv: this.loop && this.rnd() < .5 ? this.pickOne(['sway', 'arc', 'weave', 'loop', 'dip', 'step']) : mv, d }); } this.q.sort((a, b) => a.t - b.t); this.qi = 0; }
  endZone() {
    const lit = this.lit.length; if (!this.wasHit && lit === 7) { this.st.whole++; this.add(5000); } if (lit === 1) this.st.last++; this.add(500 * lit * (1 + this.zi)); this.emit('zoneClear', 0, 0, { z: this.zone, lit });
    if (this.o.mode === 'practice') return this.finish('win'); const n = ZONES[this.zi + 1]; if (n) this.setZone(n); else if (this.o.mode === 'story') this.finish('win'); else { this.loop++; this.st.loop = this.loop; this.setZone(ZONES[0]); }
  }
  finish(s) { if (this.state === 'over' || this.state === 'win') return; this.state = s; this.emit(s, 0, 0); }
  // glass: seals cracks by itself, relights a dark dome when you choose one
  mend() { const dark = this.domes.some(d => !d.on), keep = dark ? R.relight : 0; if (this.has('garden')) { const c = this.domes.filter(d => d.on && d.hp < R.domeHP).sort((a, b) => a.hp - b.hp)[0]; if (c) this.fix(c, 3); } for (let i = 0; i < 14 && this.glass > keep; i++) { const c = this.domes.filter(d => d.on && d.hp <= R.domeHP - 1).sort((a, b) => a.hp - b.hp)[0]; if (!c) break; this.glass -= R.mendCost; this.fix(c, 3); } }
  fix(d, n) { if (!d.on || d.hp >= R.domeHP) return; d.hp = min(R.domeHP, d.hp + n); d.heal = 1; this.emit('mend', d.x, d.y); }
  rest() { const dark = this.domes.filter(d => !d.on); if (!dark.length || this.glass < R.relight) { this.mend(); return this.nextStage(.6); } this.state = 'rest'; this.emit('rest', 0, 0); }
  choose(i) { if (this.state !== 'rest') return; const d = this.domes[i]; if (d && !d.on && this.glass >= R.relight) { this.glass -= R.relight; this.relight(d); if (this.glass >= R.relight && this.domes.some(q => !q.on)) return; } this.mend(); this.state = 'play'; this.nextStage(.8); }
  relight(d) { d.on = true; d.hp = R.domeHP; d.heal = 1.4; this.st.relit++; this.emit('relight', d.x, d.y, { i: d.i }); }
  continueRun() { this.cont++; this.state = 'play'; for (const s of this.shots) s.on = false; this.foes = []; this.mines = []; this.barges = []; this.ropes = []; this.domes.forEach((d, i) => { if ([0, 2, 3, 4, 6].includes(i)) this.relight(d); }); this.st.relit -= 5; this.lvl = max(1, this.lvl); this.score = floor(this.score * .5); if (this.boss) { const id = this.bossId; this.boss = null; this.kind = 'boss'; this.bossId = id; this.wt = -2; } else { this.stage--; this.nextStage(2); } this.guns.forEach(g => g.jam = 0); }
  // ---- points -------------------------------------------------------------
  add(n) { const v = Math.round(n * this.D.score); this.score += v; return v; }
  touch(c = 1) { this.chainT = R.chainT + (this.has('nursery') ? .6 : 0); this.chain += c; const m = min(R.maxMult, 1 + floor(this.chain / R.chainStep)); if (m > this.mult) this.emit('chain', 0, 0, { m }); this.mult = m; this.st.bestMult = max(this.st.bestMult, m); }
  charge(n) { if (!this.whaleOn || this.whale) return; const a = this.call; this.call = min(this.whaleNeed, a + n); if (a < this.whaleNeed && this.call >= this.whaleNeed) this.emit('callReady', 0, 0); }
  // ---- the guns -----------------------------------------------------------
  // in.fire[g]: that gun. in.auto: whichever gun is ready and best placed. in.aim: a spot in the water, or none for the set lines
  shoot(p, g, ang, o = {}) {
    const S = SHELL[this.shell], G = this.guns[g], lv = this.lvl, heavy = this.zone === 'reactor' && this.pulseOn; G.cool[p] = R.gunCool * S.cool * (this.has('bakery') ? .86 : 1); G.kick[p] = 1; G.ang = ang; const go = (a, dmg, off = 0) => { const s = this.shells[this.si = (this.si + 1) % this.shells.length], r = a * PI / 180, v = R.shellSpeed * S.speed; Object.assign(s, { on: true, x: G.x + sin(r) * 1.05 + cos(r) * off, y: G.y + cos(r) * 1.05 - sin(r) * off, vx: sin(r) * v, vy: cos(r) * v, k: this.shell, dmg: dmg * (heavy ? 2 : 1), p, g, life: 1.6, pierce: this.shell === 'anvil' ? lv : 0, split: false, heavy, last: 0, born: this.t }); };
    if (this.shell === 'pearl') { if (lv === 1) go(ang, 1); else if (lv === 2) { go(ang, .8, -.16); go(ang, .8, .16); } else { go(ang, 1, 0); go(ang, .8, -.3); go(ang, .8, .3); } } else if (this.shell === 'spray') { const n = 1 + lv; for (let i = -n / 2; i <= n / 2; i++) go(ang + i * 6.5, S.dmg); } else if (this.shell === 'anvil') go(ang, S.dmg * (1 + .3 * (lv - 1))); else { go(ang, S.dmg * (lv > 1 ? .9 : 1), lv > 1 ? -.2 : 0); if (lv > 1) go(ang, S.dmg * .9, .2); if (lv > 2) go(ang, S.dmg * .9, 0); }
    this.st.fired++; if (heavy) this.st.pulse++; this.emit('fire', G.x, G.y, { g, p, ang, s: this.shell, heavy });
  }
  aimAt(g, a) { const G = this.guns[g]; return clamp(atan2(a.x - G.x, max(.15, a.y - G.y)) * 180 / PI, -84, 84); }
  control(p, I, dt) {
    if (!I) return; const G = this.guns; this.lean[p] += clamp((I.lean || 0) - this.lean[p], -R.leanRate * dt, R.leanRate * dt); this.sight[p] = I.aim || null; const ang = g => I.aim ? this.aimAt(g, I.aim) : G[g].a + this.lean[p] * R.lean; if (p === 0 || I.aim || abs(this.lean[p]) > .02) for (const g of G) g.look = ang(g.i);
    for (let g = 0; g < 3; g++) { const f = I.fire?.[g]; if (!f) continue; if (G[g].jam > 0) { if (f === 1) this.emit('jammed', G[g].x, G[g].y, { g }); continue; } if (G[g].cool[p] <= 0) this.shoot(p, g, typeof f === 'object' ? G[g].a + f.lean * R.lean : ang(g)); }
    this.autoT[p] -= dt; if (I.auto && this.autoT[p] <= 0) { const a = I.aim || { x: 0, y: 10 }; let b = -1, bd = 1e9; for (const g of G) if (g.jam <= 0 && g.cool[p] <= 0) { const d = hypot(a.x - g.x, a.y - g.y) + (g.cool[p] > 0 ? 50 : 0); if (d < bd) { bd = d; b = g.i; } } if (b >= 0) { this.shoot(p, b, ang(b)); this.autoT[p] = R.autoCool * SHELL[this.shell].cool; } }
    if (I.call && this.whaleOn && this.call >= this.whaleNeed && !this.whale) { this.call = 0; this.whale = { t: 0, x: -this.L - 6, d: this.rnd() < .5 ? 1 : -1 }; this.st.whales++; this.emit('whale', 0, 8); }
  }
  // ---- things in the water ------------------------------------------------
  shot(k, x, y, vx, vy, o = {}) { let s = null; for (let i = 0; i < this.shots.length; i++) { const q = this.shots[this.ei = (this.ei + 1) % this.shots.length]; if (!q.on) { s = q; break; } } if (!s) return null; const B = [{ r: .20, hp: .5, dmg: 1 }, { r: .40, hp: 1.6, dmg: 4 }, { r: .22, hp: 1, dmg: 2 }, { r: .30, hp: 1, dmg: 2 }, { r: .55, hp: 3, dmg: 4 }][k]; Object.assign(s, { on: true, k, x, y, vx, vy, t: 0, id: this.nid++, acc: 0, turn: 0, tx: null, wob: this.rnd() * 6, ...B, ...o }); return s; }
  target() { const L = this.lit; if (!L.length) return this.domes[3]; if (this.D.lead) { const c = L.filter(d => d.hp <= R.crackAt); if (c.length && this.rnd() < .5) return this.pickOne(c); } return this.pickOne(L); }
  aimed(x, y, v, o = {}) { const g = !o.dome && this.rnd() < .16 ? this.pickOne(this.guns) : null, d = g || o.dome || this.target(), a = atan2(d.y - y, d.x + this.rn(-.4, .4) - x) + (o.off || 0); const s = this.shot(o.k || 0, x, y, cos(a) * v, sin(a) * v, o.o); this.emit('eshot', x, y, { k: o.k || 0 }); return s; }
  foe(k, mv, d, o = {}) { const F = FOE[k], f = { id: this.nid++, k, mv, d, F, hp: F.hp * this.D.hp * (1 + .12 * this.loop), pass: 0, s: 0, wait: 0, ph: this.rnd() * 6, cool: this.rn(.6, 1.4) * F.fire, x: -d * this.L, y: 10, vx: 0, vy: 0, fl: 0, hitG: -1, hitT: 0, stay: 0, t: 0, act: 0, dy: 0, tgt: null, ...o }; f.max = f.hp; if (k === 'tug') { f.barge = { id: this.nid++, x: f.x - d * 2.3, y: 9, vx: 0, vy: 0, hp: 5, fall: false, tug: f, fl: 0, a: 0 }; this.barges.push(f.barge); } if (k === 'drill') f.pass = min(1, this.D.passes - 1); this.begin(f); this.foes.push(f); return f; }
  lane(f) { return R.lanes[min(3, f.pass + (4 - this.D.passes))] * H; }
  begin(f) { f.s = 0; f.done = false; f.tgt = this.target(); f.last = f.pass >= this.D.passes - 1; const [x, y] = path(f.mv, 0, f.d, this.L, this.lane(f), f.ph); f.x = x; f.y = y; this.emit('entry', x, y, { d: f.d, pass: f.pass, last: f.last, f: f.k }); }
  stepFoe(f, dt) {
    const w = this, sp = f.F.sp * w.spd * (f.slow > 0 ? .5 : 1), ox = f.x, oy = f.y; f.t += dt; f.fl = max(0, f.fl - dt * 6); f.hitT -= dt; f.slow = max(0, (f.slow || 0) - dt);
    if (f.wait > 0) { f.wait -= dt; if (f.wait <= 0) w.begin(f); return; }
    if (f.k === 'drill' && f.act) { f.at -= dt; if (f.act === 1) { f.x += (f.tgt.x - f.x) * min(1, dt * 4); f.y += (f.hy + sin(f.t * 26) * .10 - f.y) * min(1, dt * 8); if (f.at <= 0) { if (w.D.sly && !f.feint) { f.feint = 1; f.tgt = w.target(); f.at = .55; } else { f.act = 2; f.vy2 = 2; w.emit('dive', f.x, f.y); } } } else { f.vy2 += 26 * dt; f.y -= min(13, f.vy2) * dt; f.x += (f.tgt.x - f.x) * dt * 3; if (f.y < f.tgt.y + .7 || f.y < GROUND + .4) { if (f.tgt.on && f.y > GROUND + .4) w.hurt(f.tgt, 4, f.x, f.y); w.boom(f.x, f.y, .9, 0); f.dead = true; } } f.vx = (f.x - ox) / dt; f.vy = (f.y - oy) / dt; return; }
    if (f.stop > 0) { f.stop -= dt; f.vx *= .9; f.vy = 0; if (f.stop <= 0 && f.k === 'harpoon' && f.tgt.on) { const a = atan2(f.tgt.y + .3 - f.y, f.tgt.x - f.x); w.shot(2, f.x, f.y - .3, cos(a) * 11, sin(a) * 11, { from: f, dome: f.tgt, a }); w.emit('harpoon', f.x, f.y); } return; }
    if (f.hold) { f.vx = 0; return; } // tied to a dome by its own rope
    f.s += sp * dt / (2 * w.L); if (w.D.sly && f.k !== 'drill') { let dg = 0; for (const s of w.shells) if (s.on && s.k !== 'seeker' && s.vy > 0) { const dx = f.x - s.x, dy = f.y - s.y; if (dy > .4 && dy < 3 && abs(dx - s.vx / s.vy * dy) < .8) { dg = sign(dx - s.vx / s.vy * dy || 1); break; } } f.dodge = lerp(f.dodge || 0, dg * 1.0, min(1, dt * 5)); }
    let [x, y] = path(f.mv, f.s, f.d, w.L, w.lane(f), f.ph); if (w.zone === 'storm') y += .8 * sin(w.zt * 1.1 + x * .22); x += f.dodge || 0; f.x = x; f.y = clamp(y, 4.7, 13.4); f.vx = clamp((f.x - ox) / dt, -14, 14); f.vy = clamp((f.y - oy) / dt, -9, 9);
    if (f.k === 'netter' && w.D.sly) { const o = w.foes.find(q => q !== f && q.wait <= 0 && q.d === f.d && q.max >= 2 && abs(q.s - f.s) < .2); if (o) { f.s = lerp(f.s, o.s + .01, dt); } }
    const inside = abs(f.x) < w.hw - .6; f.cool -= dt * w.D.fire * RAMP.fire[w.zi] * (1 + .22 * w.loop) * (f.last ? 1.25 : 1);
    if (inside && f.cool <= 0) {
      const v = 3.3 * (1 + .12 * w.zi * .5) * (w.D.lead ? 1.12 : 1);
      if (f.k === 'strewer') { if (w.mines.length < 14) { w.mines.push({ id: w.nid++, x: f.x, y: f.y - .6, vy: -.62, p: w.rnd() * 6, r: .34, t: 0 }); w.emit('mine', f.x, f.y); } f.cool = f.F.fire * w.rn(.8, 1.2); }
      else if (f.k === 'harpoon' && f.pass > 0 && abs(f.x) < w.hw - 2) { f.tgt = w.target(); f.stop = .95 * w.D.warn; f.cool = f.F.fire * w.rn(.9, 1.3); w.emit('aimwarn', f.x, f.y, { id: f.id }); }
      else if (f.pass > 0 && f.k !== 'drill') { if (f.k === 'lamper') { const d = w.target(); for (const o of [-.16, 0, .16]) w.aimed(f.x, f.y - .3, v, { off: o, dome: d }); } else w.aimed(f.x, f.y - .4, v); f.cool = f.F.fire * w.rn(.8, 1.3); } else f.cool = .5;
    }
    if (f.k === 'drill' && inside && !f.done && f.s > .2 && f.d * (f.x - f.tgt.x) > -.4) { if (!f.tgt.on) f.tgt = w.target(); f.act = 1; f.at = .85 * w.D.warn * RAMP.warn[w.zi]; f.hy = f.y; f.done = true; w.emit('divewarn', f.x, f.y, { i: f.tgt.i }); return; }
    if (f.last && !f.done && inside && f.k !== 'drill') { if (!f.tgt.on) f.tgt = w.target(); if (f.d * (f.x - f.tgt.x) > -.25) { f.done = true; w.drop(f); } }
    if (f.s >= 1) { if (f.last) { if (++f.stay >= R.stay) { f.dead = true; f.gone = true; if (f.barge && !f.barge.fall) f.barge.dead = true; w.emit('escape', f.x, f.y); return; } } else f.pass++; if (w.rnd() < .7) f.d = -f.d; f.wait = R.passGap; if (f.barge) f.barge.x = -f.d * (w.L + 2); }
  }
  drop(f) { const n = f.k === 'shellback' ? 2 : 1; if (f.k === 'netter') { const g = this.guns.slice().sort((a, b) => abs(a.x - f.x) - abs(b.x - f.x))[0]; this.shot(1, f.x, f.y - .7, (g.x - f.x) * .55, -3.2, { net: true, dmg: 1, r: .55, gun: g }); } else if (f.k === 'tug' && f.barge && !f.barge.fall) { f.barge.fall = true; f.barge.tug = null; f.barge = null; } else for (let i = 0; i < n; i++) this.shot(1, f.x + (i - (n - 1) / 2) * .9, f.y - .6, f.vx * .10, -2.6, { acc: -1.1, tx: f.tgt.x + (i - (n - 1) / 2) * .5 }); this.emit('drop', f.x, f.y); }
  boom(x, y, r, dmg, why) { this.emit('boom', x, y, { r }); if (!dmg) return; for (const f of this.foes) if (!f.dead && f.wait <= 0 && hypot(f.x - x, f.y - y) < r + f.F.r) this.hitFoe(f, dmg, null, why); for (const s of this.shots) if (s.on && hypot(s.x - x, s.y - y) < r) { s.on = false; this.emit('fizz', s.x, s.y); } if (this.boss) this.boss.blast(x, y, r, dmg); for (const m of this.mines) if (!m.dead && hypot(m.x - x, m.y - y) < r) m.fuse ??= .09; }
  // ---- the city -----------------------------------------------------------
  hurt(d, n, x, y) {
    if (!d.on || this.state !== 'play') return; n *= this.D.dmg; if (this.o.mode === 'practice' && this.lit.length === 1) n = 0; const was = d.hp; d.hp -= n; d.flash = 1; this.wasHit = true;
    if (d.hp <= 0 && this.lit.length === 1 && this.last5) { if (this.last5 === 1) { this.last5 = 2; this.candleT = 5; this.emit('candle', d.x, d.y); } if (this.candleT > 0) { d.hp = .5; return; } }
    if (d.hp <= 0) { d.hp = 0; d.on = false; this.st.lost++; if (this.lvl > 1) this.lvl--; this.chain = floor(this.chain / 2); this.mult = min(this.mult, 1 + floor(this.chain / R.chainStep)); for (const r of this.ropes) if (r.d === d) r.dead = true; this.emit('dark', d.x, d.y, { i: d.i, left: this.lit.length }); if (!this.lit.length) { this.finish('over'); } } else this.emit(was > R.crackAt && d.hp <= R.crackAt ? 'crack' : 'scratch', x ?? d.x, y ?? d.y, { i: d.i, n });
  }
  jam(g, t = R.jam) { if (g.jam > 0) return; g.jam = t * (this.o.charm === 'spring' ? .5 : 1); this.emit('jam', g.x, g.y, { g: g.i }); }
  hitFoe(f, dmg, s, why) {
    if (f.dead) return; let x2 = false; if (s) { if (f.hitT > 0 && f.hitG !== s.g) { x2 = true; dmg += 1; this.st.cross++; this.emit('cross', f.x, f.y); } f.hitG = s.g; f.hitT = R.crossT; this.st.hits++; } f.hp -= dmg; f.fl = 1; if (f.hp > 0) { this.touch(.34); this.emit('hit', s ? s.x : f.x, s ? s.y : f.y, { f }); return; }
    f.dead = true; this.touch(1); const high = f.pass === 0 ? 2 : f.pass === 1 ? 1.5 : 1, pts = this.add(f.F.s * this.mult * high * (x2 ? (this.o.charm === 'mirror' ? 3 : 2) : 1)); this.st.kills++; if (s) this.p1[s.p]++; if (f.pass === 0) this.st.high++; this.st.by[f.k] = (this.st.by[f.k] || 0) + 1; if (why) this.st[why]++; this.glassGain(f.F.g, f.x, f.y); this.charge(1); if (f.barge && !f.barge.fall) { f.barge.fall = true; f.barge.tug = null; } for (const r of this.ropes) if (r.f === f) { r.dead = true; this.emit('ropecut', r.f.x, r.f.y); }
    this.emit('kill', f.x, f.y, { f, pts, high: f.pass === 0, x2, vx: f.vx, vy: f.vy });
  }
  glassGain(n, x, y) { this.gfrac = (this.gfrac || 0) + n * .40 * this.D.glass; const g = floor(this.gfrac); if (g) { this.gfrac -= g; this.glass = min(30, this.glass + g); this.emit('glass', x, y, { n: g }); } }
  // ---- one step -----------------------------------------------------------
  step(dt, inp) {
    if (this.state !== 'play') return; this.t += dt; this.zt += dt; this.time += dt; const w = this, z = this.zone; if (this.candleT > 0) this.candleT -= dt; if (this.limit && this.time >= this.limit) return this.finish('win');
    for (const g of this.guns) { for (const p of [0, 1]) { g.cool[p] -= dt; g.kick[p] = max(0, g.kick[p] - dt * 7); } if (g.jam > 0) { g.jam -= dt; if (g.jam <= 0) this.emit('unjam', g.x, g.y); } } this.pulseT += dt; const pp = 6; this.pulseOn = z === 'reactor' && (this.pulseT % pp) < .5; if (z === 'reactor' && floor(this.pulseT / pp) !== floor((this.pulseT - dt) / pp)) this.emit('pulse', 0, 7);
    this.control(0, inp[0], dt); if (this.o.players > 1) this.control(1, inp[1], dt); this.tide = z === 'kelp' ? sin(this.zt * TAU / 16) * 5.5 : z === 'storm' ? sin(this.zt * TAU / 11) * 3 : 0; if (z === 'kelp' && sign(this.tide) !== sign(this.ltide || 0)) this.emit('tide', 0, 0, { d: sign(this.tide) }); this.ltide = this.tide;
    if (this.foes.some(f => f.wait <= 0) || this.boss) this.chainT -= dt; if (this.chainT <= 0 && this.chain > 0) { if (this.mult > 1) this.emit('chainBreak', 0, 0); this.chain = 0; this.mult = 1; }
    this.gimmicks(dt); this.director(dt); for (const f of this.foes) this.stepFoe(f, dt); this.foes = this.foes.filter(f => !f.dead); if (this.boss) { this.boss.step(dt); if (this.boss?.dead) this.bossDown(); }
    this.stepShells(dt); this.stepShots(dt); this.stepRest(dt); for (const d of this.domes) { d.flash = max(0, d.flash - dt * 4); d.heal = max(0, d.heal - dt); }
  }
  bossDown() { const b = this.boss; this.boss = null; this.st.boss[b.id] = (this.st.boss[b.id] || 0) + 1; const v = this.add((b.big ? 6000 : 2500) * (1 + this.zi * .3) * max(1, this.mult / 2)); this.glassGain(b.big ? 10 : 8, b.x, b.y); for (const s of this.shots) if (s.on) { s.on = false; this.emit('fizz', s.x, s.y); } for (const f of this.foes) { f.hp = 0; this.hitFoe(f, 9); } this.mines.forEach(m => m.dead = true); this.ropes.forEach(r => r.dead = true); this.guns.forEach(g => g.jam = min(g.jam, .01)); this.emit('bossDie', b.x, b.y, { id: b.id, big: b.big, pts: v }); this.nextStage(b.big ? 4.2 : 3); if (this.kind === 'rest') this.wt = b.big ? -4.4 : -3; }
  director(dt) {
    this.wt += dt; if (this.state !== 'play') return; if (this.kind === 'wave') { while (this.qi < this.q.length && this.q[this.qi].t <= this.wt) { const e = this.q[this.qi++]; this.foe(e.k, e.mv, e.d); } if (this.qi >= this.q.length && (!this.foes.length || this.wt > this.q.at(-1).t + 46) && !this.barges.length) { if (this.domes.some(d => !d.on) && this.glass >= R.relight && !/rest/.test(this.sname)) { this.kind = 'rest'; this.wt = -.9; } else this.nextStage(); } }
    else if (this.kind === 'boss') { if (!this.boss && this.wt - dt < -1.9 && this.wt >= -1.9) this.emit('bossWarn', 0, 0, { id: this.bossId }); if (!this.boss && this.wt >= 0) { this.boss = makeBoss(this, this.bossId); this.emit('boss', this.boss.x, this.boss.y, { id: this.bossId }); this.kind = 'fight'; } } else if (this.kind === 'rest' && this.wt >= 0) this.rest();
    this.upT -= dt * (this.has('workshop') ? 1.22 : 1); if (this.upT <= 0 && this.wt > 0) { this.upT = this.rn(R.upMin, R.upMax); const d = this.rnd() < .5 ? 1 : -1; const other = this.pickOne(Object.keys(SHELL).filter(k => k !== this.shell)); this.picks.push({ x: -d * this.L, y: this.rn(8, 10.5), d, t: 0, ks: [this.shell, other, this.whaleOn && this.rnd() < .5 ? 'call' : 'glass'], r: .62 }); this.emit('jelly', -d * this.hw, 9); }
  }
  gimmicks(dt) {
    for (const l of this.lens) { l.x = l.bx + sin(this.zt * .33 + l.p) * 1.6; l.y = l.by + cos(this.zt * .41 + l.p) * .5; l.fl = max(0, l.fl - dt * 3); }
    for (const a of this.arms) { a.a += a.d * dt * (.75 + .1 * this.loop); a.fl = max(0, a.fl - dt * 4); }
    for (const s of this.shelves) { if (s.st === 1) { s.vy -= 11 * dt; s.y += s.vy * dt; for (const f of this.foes) if (!f.dead && f.wait <= 0 && abs(f.x - s.x) < s.w + f.F.r && abs(f.y - s.y) < 1) this.hitFoe(f, 9, null, 'shelf'); if (this.boss && !s.bh) { if (this.boss.blast(s.x, s.y, 1.1, 8)) s.bh = 1; } if (s.y < GROUND + .5) { this.emit('shelfland', s.x, GROUND + .5); s.st = 2; s.t = 14; } } else if (s.st === 2) { s.t -= dt; if (s.t <= 0) { s.st = 0; s.hp = 3; s.y = s.by; s.vy = 0; s.bh = 0; s.t = 0; this.emit('shelfback', s.x, s.y); } } }
    if (this.zone === 'storm') { this.boltT -= dt; if (this.bolt) { this.bolt.t -= dt; const b = this.bolt; if (b.f && !b.f.dead) { b.x = b.f.x; b.y = b.f.y; } if (b.t <= 0) { this.emit('bolt', b.x, b.y); if (b.f && !b.f.dead) { const f = b.f; this.hitFoe(f, 6, null, 'bolt'); for (const q of this.foes) if (q !== f && !q.dead && hypot(q.x - b.x, q.y - b.y) < 3.4) { this.emit('arc', b.x, b.y, { x2: q.x, y2: q.y }); this.hitFoe(q, 2, null, 'bolt'); } } else if (this.boss) this.boss.blast(b.x, b.y, 1.2, 4); this.bolt = null; } } else if (this.boltT <= 0) { const up = this.foes.filter(f => f.wait <= 0 && abs(f.x) < this.hw).sort((a, b) => b.y - a.y)[0]; if (up || this.boss) { this.bolt = { f: up || null, x: up ? up.x : this.boss.x + this.rn(-1, 1), y: up ? up.y : this.boss.y, t: 1.1 }; this.emit('boltwarn', this.bolt.x, this.bolt.y); } this.boltT = this.rn(6.5, 9); } }
    if (this.whale) { const q = this.whale; q.t += dt; q.x = lerp(-this.L - 6, this.L + 6, q.t / 3.2) * q.d; for (const s of this.shots) if (s.on && abs(s.x - q.x) < 2.4) { s.on = false; this.st.shotDown++; this.emit('fizz', s.x, s.y); } for (const m of this.mines) if (abs(m.x - q.x) < 2) m.dead = true; for (const f of this.foes) if (!f.dead && f.wait <= 0 && abs(f.x - q.x) < 1.6 && f.wh !== q) { f.wh = q; this.hitFoe(f, R.whaleDmg); } for (const b of this.barges) if (abs(b.x - q.x) < 1.6) b.hp = 0; if (this.boss && !q.b && abs(this.boss.x - q.x) < 1.5) { q.b = 1; this.boss.hurtCore(R.whaleDmg); } if (q.t >= 3.2) this.whale = null; }
    if (this.secret) this.secret.fl = max(0, this.secret.fl - dt * 4);
  }
  near(s, R0) { let b = null, bd = R0; const chk = (x, y, r, o) => { const d = hypot(x - s.x, y - s.y) - r * .5, dot = (x - s.x) * s.vx + (y - s.y) * s.vy; if (d < bd && dot > 0) { bd = d; b = o; } }; for (const f of this.foes) if (!f.dead && f.wait <= 0) chk(f.x, f.y, f.F.r, f); if (this.boss) for (const p of this.boss.parts) if (p.hp > 0 && p.open) chk(p.x, p.y, p.r, p); return b; }
  stepShells(dt) {
    const w = this, help = this.has('lantern') && this.helpOn !== false;
    for (const s of this.shells) if (s.on) {
      const px = s.x, py = s.y; s.vx += w.tide * dt; const v = hypot(s.vx, s.vy); if (s.k === 'seeker' || help) { const n = w.near(s, s.k === 'seeker' ? 6.5 : 1.5); if (n) { const a = atan2(n.y - s.y, n.x - s.x), c = atan2(s.vy, s.vx); let d = a - c; while (d > PI) d -= TAU; while (d < -PI) d += TAU; const t = clamp(d, -1, 1) * (s.k === 'seeker' ? min(1, dt * 5.5) : min(1, dt * R.help * 25)); s.vx = cos(c + t) * v; s.vy = sin(c + t) * v; } }
      for (const f of w.foes) if (f.wait <= 0 && !f.dead) { if (f.k === 'magnet') { const dx = f.x - s.x, dy = f.y - s.y, d = hypot(dx, dy); if (d < 3.6 && s.k !== 'anvil') { const q = 95 * (1 - d / 3.6) * dt; s.vx += dx / d * q; s.vy += dy / d * q; } } else if (f.k === 'bellows' && abs(s.x - f.x) < 1.6 && s.y < f.y - .7 && s.k !== 'anvil') s.vx += (s.x >= f.x ? 1 : -1) * 46 * dt; }
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; if (s.life <= 0 || abs(s.x) > w.hw + 1 || s.y > H + .8 || s.y < .5) { s.on = false; continue; }
      const kill = (k = 'spark') => { if (s.pierce > 0) { s.pierce--; return; } s.on = false; w.emit(k, s.x, s.y); };
      for (const e of w.shots) if (e.on && s.on) { const dx = e.x - s.x, dy = e.y - s.y, r = e.r + .20; if (dx * dx + dy * dy < r * r && !(e.k !== 0 && s.last === e.id)) { s.last = e.id; e.hp -= s.dmg; if (e.hp <= 0) { e.on = false; w.st.shotDown++; w.add((e.k ? 40 : 10) * w.mult); w.touch(e.k ? .5 : .15); w.emit('fizz', e.x, e.y, { big: e.k > 0 }); if (e.k) for (const q of w.shots) if (q.on && q.k === 0 && hypot(q.x - e.x, q.y - e.y) < 1.1) { q.on = false; w.emit('fizz', q.x, q.y); } } else { w.emit('hit', s.x, s.y); if (e.push) { e.push(s); } } if (e.k !== 0 || s.k !== 'anvil') { kill(); } break; } } if (!s.on) continue;
      if (w.secret && hypot(w.secret.x - s.x, w.secret.y - s.y) < w.secret.r + .15 && !s.sec) { s.sec = 1; w.secret.hp--; w.secret.fl = 1; w.emit('bell', w.secret.x, w.secret.y); s.on = false; if (w.secret.hp <= 0) { w.st.secret[w.zone] = 1; w.add(3000); w.glass = min(30, w.glass + 4); w.emit('secret', w.secret.x, w.secret.y); w.secret = null; } continue; }
      for (const l of w.lens) if (!s.split && hypot(l.x - s.x, l.y - s.y) < l.r) { s.split = true; l.fl = 1; w.st.lens++; w.emit('lens', s.x, s.y); const a = atan2(s.vx, s.vy); for (const o of [-.21, .21]) { const q = w.shells[w.si = (w.si + 1) % w.shells.length]; if (q === s) continue; Object.assign(q, s, { vx: sin(a + o) * v, vy: cos(a + o) * v, split: true, dmg: s.dmg * .8 }); } }
      for (const a of w.arms) { const cx = cos(a.a) * a.r, cy = sin(a.a) * a.r; if (segD(s.x, s.y, a.x - cx, a.y - cy, a.x + cx, a.y + cy) < .24) { a.fl = 1; w.emit('ping', s.x, s.y); s.on = false; break; } } if (!s.on) continue;
      for (const h of w.shelves) if (h.st === 0 && abs(h.x - s.x) < h.w && abs(h.y - s.y) < .5) { h.hp -= s.dmg; s.on = false; w.emit('rockhit', s.x, s.y); if (h.hp <= 0) { h.st = 1; h.vy = 0; w.emit('shelf', h.x, h.y); } break; } if (!s.on) continue;
      for (const m of w.mines) if (!m.dead && hypot(m.x - s.x, m.y - s.y) < m.r + .2) { m.fuse = 0; m.by = 1; kill(); break; } if (!s.on) continue;
      for (const p of w.picks) if (!p.dead && hypot(p.x - s.x, p.y - s.y) < p.r + .15) { p.dead = true; w.take(p); s.on = false; break; } if (!s.on) continue;
      for (const r of w.ropes) if (!r.dead && segD(s.x, s.y, r.f.x, r.f.y - .3, r.d.x, r.d.y + r.d.r * .8) < .26) { r.dead = true; r.f.hold = false; w.st.ropes++; w.add(150 * w.mult); w.touch(1); w.emit('ropecut', s.x, s.y); kill(); break; } if (!s.on) continue;
      for (const b of w.barges) if (b.hp > 0 && abs(b.x - s.x) < .95 && abs(b.y - s.y) < .55) { if (b.fall) { b.hp -= s.dmg; b.fl = 1; w.emit('hit', s.x, s.y); if (b.hp > 0) w.touch(.34); } else w.emit('ping', s.x, s.y); kill(); break; } if (!s.on) continue;
      for (const f of w.foes) if (s.on && !f.dead && f.wait <= 0) {
        if (f.k === 'netter' && s.k !== 'anvil') { const bx = f.x - f.d * 1.55; if (abs(s.x - bx) < 1.0 && s.y < f.y + .1 && s.y > f.y - 1.75) { s.on = false; w.emit('net', s.x, s.y); break; } }
        if (s.last !== f.id && segD(f.x, f.y, px, py, s.x, s.y) < f.F.r + .10) { s.last = f.id; if (f.k === 'shellback' && s.vx * -f.d > 2 && s.k !== 'anvil') { w.emit('ping', s.x, s.y, { f }); s.on = false; s.f = 1; w.touch(0); break; } w.hitFoe(f, s.dmg, s); kill(); if (!s.on) break; } }
      if (s.on && w.boss) { const r = w.boss.collide(s, px, py); if (r) { if (r === 'hit') { w.st.hits++; kill(); } else { s.on = false; w.emit(r, s.x, s.y); } } }
    }
  }
  take(p) { const k = p.ks[floor(p.t / 1.3) % p.ks.length]; if (k === 'glass') { this.glass = min(30, this.glass + 5); } else if (k === 'call') this.charge(this.whaleNeed * .6); else if (k === this.shell) this.lvl = min(3, this.lvl + 1); else this.shell = k; this.add(250); this.touch(1); this.emit('take', p.x, p.y, { t: k, lvl: this.lvl }); }
  stepShots(dt) {
    const w = this; for (const e of this.shots) if (e.on) {
      e.t += dt; e.vy += e.acc * dt; if (e.tx !== null && e.tx !== undefined) e.vx += clamp((e.tx - e.x) * 2.2 - e.vx, -3, 3) * dt * 2; if (e.upd) e.upd(e, dt); e.x += e.vx * dt; e.y += e.vy * dt; if (e.t > 16 || abs(e.x) > w.hw + 3 || e.y > H + 3) { e.on = false; continue; }
      if (e.y < 4.6) { for (const d of w.domes) if (d.on && hypot(d.x - e.x, d.y - e.y) < d.r * .92 + e.r * .5) { e.on = false; if (e.k === 2 && e.from && !e.from.dead) { w.hurt(d, 1, e.x, e.y); if (d.on) { w.ropes.push({ f: e.from, d, t: 0, tick: .8 }); e.from.hold = true; w.emit('rope', e.x, e.y, { i: d.i }); } } else { w.hurt(d, e.dmg, e.x, e.y); w.emit(e.k ? 'boom' : 'splash', e.x, e.y, { r: e.k ? .7 : .2 }); } break; } if (!e.on) continue;
        for (const g of w.guns) if (hypot(g.x - e.x, g.y - .3 - e.y) < .55 + e.r * .5) { e.on = false; if (e.net || e.k) w.jam(g, e.net ? R.jam * 1.2 : R.jam); else if (g.jam <= 0) { g.dirt = (g.dirt || 0) + 1; if (g.dirt >= 3) { g.dirt = 0; w.jam(g, R.jam * .7); } } w.emit(e.k ? 'boom' : 'splash', e.x, e.y, { r: .4 }); break; } if (!e.on) continue; }
      for (const a of w.arms) { const cx = cos(a.a) * a.r, cy = sin(a.a) * a.r; if (segD(e.x, e.y, a.x - cx, a.y - cy, a.x + cx, a.y + cy) < .2 + e.r) { e.on = false; w.emit('fizz', e.x, e.y); break; } } if (e.on && e.y < GROUND) { e.on = false; w.emit(e.k ? 'boom' : 'ground', e.x, GROUND, { r: .5 }); }
    }
  }
  stepRest(dt) {
    const w = this; for (const m of this.mines) { m.t += dt; m.y += m.vy * dt; m.x += sin(m.t * 1.1 + m.p) * .3 * dt + w.tide * .06 * dt; if (m.fuse !== undefined && m.fuse !== null) { m.fuse -= dt; if (m.fuse <= 0) { m.dead = true; w.boom(m.x, m.y, 1.75, 3, 'mines'); w.add(30); } } else for (const d of w.domes) if (d.on && hypot(d.x - m.x, d.y - m.y) < d.r + .3) { m.dead = true; w.boom(m.x, m.y, 1.2, 0); w.hurt(d, 2, m.x, m.y); } if (m.y < GROUND + .2 && !m.dead) { m.dead = true; w.boom(m.x, m.y, 1, 0); } } this.mines = this.mines.filter(m => !m.dead);
    for (const b of this.barges) { b.fl = max(0, b.fl - dt * 6); if (b.tug && !b.fall) { const f = b.tug; if (f.wait > 0) { b.x = -f.d * (w.L + 2); b.y = w.lane(f); } else { const tx = f.x - f.d * 2.3, ty = f.y - .5; b.x += (tx - b.x) * min(1, dt * 5); b.y += (ty - b.y) * min(1, dt * 4); } } else { b.fall = true; b.vy -= 3.4 * dt; b.vy = max(b.vy, -4.6); b.y += b.vy * dt; b.a += dt * .4; if (abs(b.x) > w.hw + .5) b.dead = true; if (b.hp > 0) for (const f of w.foes) if (!f.dead && f.wait <= 0 && abs(f.x - b.x) < 1.1 && abs(f.y - b.y) < .7) { w.hitFoe(f, 5); } for (const d of w.domes) if (d.on && b.hp > 0 && hypot(d.x - b.x, d.y - b.y) < d.r + .5) { b.dead = true; w.hurt(d, 5, b.x, b.y); w.boom(b.x, b.y, 1.2, 0); } if (b.y < GROUND + .3) { b.dead = true; w.boom(b.x, b.y, 1, 0); } } if (b.hp <= 0 && !b.dead) { b.dead = true; w.st.barges++; w.add(300 * w.mult); w.touch(1); w.glassGain(1, b.x, b.y); w.boom(b.x, b.y, 1.5, 2); } } this.barges = this.barges.filter(b => !b.dead);
    for (const r of this.ropes) { r.t += dt; r.tick -= dt; if (r.f.dead || !r.d.on || r.t > 5.2) r.dead = true; else if (r.tick <= 0) { r.tick = .8; w.hurt(r.d, 1); w.emit('pull', r.d.x, r.d.y); } if (r.dead) r.f.hold = false; } this.ropes = this.ropes.filter(r => !r.dead);
    for (const p of this.picks) { p.t += dt; p.x += p.d * 1.7 * dt; p.yy ??= p.y; p.y = p.yy + sin(p.t * 1.4) * .7; if (abs(p.x) > w.L + .2) p.dead = true; } this.picks = this.picks.filter(p => !p.dead);
  }
  drain() { const e = this.ev; this.ev = []; return e; }
}
