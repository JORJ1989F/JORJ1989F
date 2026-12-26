// Heron Knights. Produced by Jack Orville Rose Jr. The whole game with no pictures: fixed steps, so it plays the same at any frame rate.
import { P, DIFF, FOES, TOOLS, MOUNTS, LANCES, EXTRA } from '../data/config.js';
import { ZONES, WAVES } from '../data/zones.js';
import { clamp, rng, mod, wd, sgn, ease, TAU, damp } from '../core/util.js';
import { stepFoe, spawnFoe } from './foes.js';
import { makeBoss } from './bosses.js';

export class Sim {
  constructor(o = {}) {
    this.o = o; this.mode = o.mode || 'quest'; this.diff = o.diff || 'normal'; this.d = { ...DIFF[this.diff], ...(o.tune || {}) };
    this.rnd = rng(o.seed ?? 7); this.ev = []; this.t = 0; this.fz = 0; this.lap = o.lap || 0; this.assist = o.assist || {};
    this.found = new Set(o.found || []); this.conts = this.d.cont; this.contUsed = 0; this.stat = { time: 0, clash: 0, catch: 0, beats: 0, flaps: 0, lost: 0, graze: 0, quills: 0, hits: 0, chain: 0, fed: 0, stoop: 0, bosses: 0, waves: 0, bolts: 0, parry: 0 };
    this.shots = Array.from({ length: 640 }, () => ({ on: false })); this.quills = Array.from({ length: 128 }, () => ({ on: false }));
    this.players = []; (o.players || [{}]).forEach((l, i) => this.addPlayer(l, i));
    this.order = o.order || [0, 1, 2, 3, 4]; this.clock = this.mode === 'attack' ? 180 : 0; this.dropT = 16; this.dropped = 0;
    this.loadZone(o.zone || 0, o.wave || 0);
  }
  emit(t, x = 0, y = 0, a) { this.ev.push({ t, x, y, ...a }); }
  get spd() { return this.d.spd * (1 + 0.1 * Math.min(6, this.lap)); }
  get level() { return Math.max(0.12, this.d.level * (this.lap ? 0.9 : 1)); }
  addPlayer(l = {}, i = this.players.length) {
    const m = MOUNTS.find(x => x.id === (l.mount || (i ? 'inkwell' : 'fennel'))) || MOUNTS[0], la = LANCES.find(x => x.id === (l.lance || 'ash')) || LANCES[0];
    const p = { i, m, la, coat: l.coat || 'ember', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: null, tools: { quill: la.quill, wing: 0, lance: la.lance || 0, guard: 0 }, mounts: this.d.mounts, score: 0, chain: 0, ct: 0, since: 9, buf: 0, inv: 0, stun: 0, dead: false, rt: 0, out: false, burst: 0, bt: 0, nextUp: EXTRA, wing: 0, fold: false, duck: false, pepper: 0, pie: 0, beatT: 0, down: 0, rel: 0 };
    this.players.push(p); if (this.solids) this.place(p, this.nestX() + (i ? 3 : 0)); return p;
  }
  // ---- places
  loadZone(z, wave = 0) {
    const Z = ZONES[z]; this.z = z; this.Z = Z; this.W = Z.W; this.H = Z.H; this.L = 0; this.tide = 0; this.tideT = 0; this.foes = []; this.riders = []; this.items = []; this.stones = []; this.bolts = []; this.gusts = []; this.flocks = []; this.boss = null; this.dark = 0; this.zt = 0; this.zlost = 0;
    this.solids = Z.solids.map((s, i) => ({ i, x: s[0], y: s[1], w: s[2], h: s[3], on: true, y0: s[1], kind: 'rock', load: 0 }));
    (Z.rafts || []).forEach((r, k) => this.solids.push({ i: this.solids.length, x: r[0], w: r[1], y: 1, y0: 1, h: 0.9, on: true, kind: 'raft', load: 0, sink: 0, ph: k * 1.7 }));
    this.vents = (Z.vents || []).map((v, i) => ({ i, x: v[0], y: v[1], h: v[2], per: v[3], off: v[4], on: 0, warn: 0, force: 0 })); this.swings = (Z.swings || []).map((s, i) => ({ i, px: s[0], py: s[1], len: s[2], amp: s[3], per: s[4], r: s[5], x: s[0], y: s[1] - s[2], a: 0 }));
    this.drake = { st: 'swim', x: this.W / 2, y: -2, vx: 3, t: 4, dir: 1, calm: 0 };
    for (const s of this.shots) s.on = false; for (const q of this.quills) q.on = false;
    this.secret = this.found.has(Z.id) ? null : { ...Z.secret };
    for (const p of this.players) if (!p.out) { this.place(p, this.nestX() + p.i * 3); p.inv = 1.5; }
    this.wi = wave - 1; this.phase = 'card'; this.pt = this.mode === 'rush' ? 1.2 : 2.2; this.q = []; this.w = null; this.emit('zone', 0, 0, { z, lap: this.lap });
  }
  nestX() { return this.Z.nest; }
  topAt(x, y = 99) { let b = null; for (const s of this.solids) if (s.on && s.y <= y && Math.abs(wd(x, s.x + s.w / 2, this.W)) < s.w / 2 - 0.2 && (!b || s.y > b.y)) b = s; return b; }
  inRock(x, y, pad = 0) { for (const s of this.solids) if (s.on && y < s.y + pad && y > s.y - s.h - pad && Math.abs(wd(x, s.x + s.w / 2, this.W)) < s.w / 2 + pad) return s; return null; }
  place(p, x) { x = mod(x, this.W); const s = this.topAt(x, this.H - 3); p.x = x; p.y = s ? s.y : this.L + 6; p.vx = p.vy = 0; p.ground = s; p.fold = p.duck = false; }
  breakSolid(i) { const s = this.solids[i]; if (s && s.on) { s.on = false; this.emit('break', s.x + s.w / 2, s.y, { i, w: s.w, h: s.h }); } }
  near(x, y) { let b = null, bd = 1e9; for (const p of this.players) if (!p.dead && !p.out) { const d = Math.hypot(wd(p.x, x, this.W), p.y - y); if (d < bd) { bd = d; b = p; } } return b; }
  // ---- the step
  step(dt, inputs) {
    for (const p of this.players) if (inputs[p.i] && inputs[p.i].flap) p.buf = P.buffer;
    if (this.fz > 0) { this.fz -= dt; return; }
    this.t += dt; this.zt += dt; if (this.phase !== 'over') this.stat.time += dt;
    this.stepPlace(dt); for (const p of this.players) this.stepPlayer(p, inputs[p.i] || {}, dt);
    this.stepDrake(dt); for (const f of this.foes) stepFoe(this, f, dt); if (this.boss) this.boss.step(dt);
    this.stepRiders(dt); this.stepItems(dt); this.stepQuills(dt); this.stepShots(dt); this.clashes(dt); this.direct(dt);
    this.foes = this.foes.filter(f => !f.gone); this.riders = this.riders.filter(r => !r.gone); this.items = this.items.filter(r => !r.gone); this.stones = this.stones.filter(r => !r.gone);
  }
  stepPlace(dt) {
    const W = this.W; // tide
    this.tideT = Math.max(0, this.tideT - dt); this.L = damp(this.L, this.tideT > 0 ? this.tide : 0, 0.7, dt);
    for (const s of this.solids) if (s.kind === 'raft') { if (s.away > 0) { s.away -= dt; s.on = s.away <= 0; } s.sink = clamp(s.sink + (s.load ? 0.75 : -0.6) * dt, 0, 2.2); const y = this.L + 1.15 + Math.sin(this.t * 0.9 + s.ph) * 0.12 - s.sink; s.vy = (y - s.y) / dt; s.y = y; s.load = 0; }
    for (const v of this.vents) { const c = mod(this.t + v.off, v.per); if (v.force > 0) v.force -= dt; const on = c < 2.5 || (v.force > 0 && v.force < 3); const warn = !on && (c > v.per - 1 || v.force >= 3); if (on && !v.on) this.emit('vent', v.x, v.y, { i: v.i }); if (warn && !v.warn) this.emit('hiss', v.x, v.y, { i: v.i }); v.on = on ? 1 : 0; v.warn = warn ? 1 : 0; }
    for (const s of this.swings) { if (s.off) continue; const a0 = s.a; s.a = s.amp * Math.sin(TAU * this.t / s.per + s.i * 1.9); s.va = (s.a - a0) / dt; s.x = mod(s.px + Math.sin(s.a) * s.len, W); s.y = s.py - Math.cos(s.a) * s.len; }
    for (const s of this.stones) { s.vy -= 13 * dt; s.x = mod(s.x + s.vx * dt, W); s.y += s.vy * dt; s.a += s.va * dt; if (s.y < this.L - 1) { s.gone = 1; this.emit('splash', s.x, this.L, { big: s.r }); } }
    for (const b of this.bolts) { b.t -= dt; if (!b.hot && b.t <= 0) { b.hot = 1; b.t = 0.26; this.emit('bolt', b.x, b.y, { top: this.H + 6 }); } else if (b.hot && b.t <= 0) b.gone = 1; } this.bolts = this.bolts.filter(b => !b.gone);
    for (const f of this.flocks) { f.x += f.vx * dt; f.t -= dt; } this.flocks = this.flocks.filter(f => f.t > 0);
    for (const g of this.gusts) g.t -= dt; this.gusts = this.gusts.filter(g => g.t > 0);
  }
  // Everything that pushes a flyer around: steam, gulls, gusts, storm wind, swinging stones
  air(a, dt, isP) {
    const W = this.W;
    for (const v of this.vents) if (v.on && Math.abs(wd(a.x, v.x, W)) < 1.7 && a.y > v.y - 0.3 && a.y < v.y + v.h) { a.vy += (10.5 - a.vy) * Math.min(1, 5.5 * dt); a.lift = 0.15; }
    for (const f of this.flocks) if (Math.abs(wd(a.x, f.x, W)) < 6.5 && a.y > 2) { a.vy += (6.4 - a.vy) * Math.min(1, 3 * dt); a.lift = 0.15; }
    for (const g of this.gusts) { const dx = wd(a.x, g.x, W); if (a !== g.by && (isP || !g.by) && dx * g.dir > 0 && dx * g.dir < 10 && Math.abs(a.y + 1 - g.y) < 0.9 + dx * g.dir * 0.2) { a.vx += g.dir * 30 * dt; a.vy -= 17 * dt; } }
    if (this.Z.wind) a.vx += 2.6 * Math.sin(this.t * 0.23 + a.y * 0.17) * dt;
    for (const s of this.swings) if (!s.off && !(a.sk > 0)) { const dx = wd(a.x, s.x, W), dy = a.y + 1 - s.y, d = Math.hypot(dx, dy); if (d < s.r + 0.75) { const k = 9 / (d || 1); a.vx = dx * k + s.va * s.len * 0.6; a.vy = dy * k * 0.7 - 1; a.stun = 0.35; a.sk = 0.5; this.emit('knock', a.x, a.y + 1, { stone: 1 }); } }
    for (const s of this.stones) if (!(a.sk > 0)) { const dx = wd(a.x, s.x, W), dy = a.y + 1 - s.y; if (Math.hypot(dx, dy) < s.r + 0.7) { a.vx = dx * 5; a.vy = -7; a.stun = 0.35; a.sk = 0.5; this.emit('knock', a.x, a.y + 1, { stone: 1 }); } }
    if (a.sk > 0) a.sk -= dt; if (a.lift > 0) a.lift -= dt;
    if (a.y > this.H - 2) a.vy -= (a.y - this.H + 2) * 30 * dt;
  }
  solid(a, dt, hw, hh) { // move with rock in the way; returns the ledge stood on
    const W = this.W; let g = null; a.x = mod(a.x + a.vx * dt, W); a.y += a.vy * dt;
    if (!(a.ghost > 0)) for (const s of this.solids) {
      if (!s.on) continue; const dx = wd(a.x, s.x + s.w / 2, W), ox = s.w / 2 + hw - Math.abs(dx); if (ox <= 0) continue; const top = s.y - a.y, bot = a.y + hh - (s.y - s.h); if (top < -0.02 || bot <= 0) continue;
      const slack = 0.5 + Math.max(0, -(a.vy - (s.vy || 0))) * dt * 2; if (top <= slack && a.vy <= (s.vy || 0) + 0.6) { a.y = s.y; if (a.vy < 0) a.vy = 0; g = s; s.load = 1; } else if (top < 0) continue; else if (bot < 0.7 && bot < ox) { a.y -= bot; if (a.vy > 0) { if (a.vy > 3) this.emit('bump', a.x, a.y + hh); a.vy = -1.5; } } else { a.x = mod(a.x + sgn(dx) * ox, W); if (a.vx * dx < 0) { a.vx *= -0.35; a.side = 0.2; } }
    }
    return g;
  }
  stepPlayer(p, i, dt) {
    if (p.out) return; if (p.dead) { p.rt -= dt; p.y += p.vy * dt; p.vy -= 12 * dt; if (p.rt <= 0) { if (p.mounts > 0) this.respawn(p); else p.out = true; } return; }
    const m = p.m, W = this.W; p.inv = Math.max(0, p.inv - dt); p.stun = Math.max(0, p.stun - dt); p.since += dt; p.buf -= dt; p.beatT -= dt; p.rel += dt; if (p.side > 0) p.side -= dt;
    const ax = clamp(i.x || 0, -1, 1); if (Math.abs(ax) > 0.2) p.dir = sgn(ax); p.duck = !!i.duck && !!p.ground; p.fold = !!i.duck && !p.ground; const wingUp = 1 + 0.06 * p.tools.wing;
    if (p.buf > 0) { // a flap: the lift is instant, and strongest on the beat
      p.buf = 0; const s = p.since, on = s >= P.beatLo && s <= P.beatHi; let k = clamp(s / P.beat, 0.3, 1); if (on) { k = P.beatBonus * (m.beat || 1); this.stat.beats++; p.beatT = 0.18; } if (p.fold || p.wasFold > 0) k *= P.flare;
      if (p.ground) { p.vy = P.takeoff * m.flap * wingUp; p.ground = null; } else p.vy = Math.min(P.up * wingUp * (on ? 1.06 : 1), Math.max(p.vy, -4.5) + P.flap * k * m.flap * wingUp);
      p.since = 0; this.stat.flaps++; this.emit('flap', p.x, p.y + 1, { p: p.i, k, on }); if (p.tools.quill > 0 && !this.assist.noquill) { p.burst = 2; p.bt = 0; }
    }
    p.wasFold = p.fold ? 0.25 : (p.wasFold || 0) - dt;
    if (p.ground) { const v = p.duck ? 0 : ax * P.run * m.run; p.vx += clamp(v - p.vx, -P.run / (v ? 0.06 : P.runStop) * dt, P.run / (v ? 0.06 : P.runStop) * dt); }
    else { const top = P.airV * m.air; if (Math.abs(ax) > 0.05 && p.stun <= 0) { const v = ax * top, a = P.airA * (p.vx * ax < 0 ? 1.45 : 1) * dt; if (Math.abs(p.vx) < top || p.vx * ax < 0) p.vx += clamp(v - p.vx, -a, a); else p.vx = damp(p.vx, v, 3, dt); } else p.vx = damp(p.vx, 0, P.airDrag * 0.25, dt); if (p.fold) p.vy = Math.max(P.foldV * m.fold, p.vy - P.foldG * m.fold * dt); else p.vy = Math.max(P.fall, p.vy - P.G * dt); }
    this.air(p, dt, true); const was = p.ground, vy = p.vy; p.ground = this.solid(p, dt, P.half, p.duck ? 1.2 : P.tall); if (p.ground && !was) { p.since = 9; this.emit('land', p.x, p.y, { v: -vy, p: p.i }); if (vy < -14) this.fz = 0.03; }
    if (this.assist.float && p.y < this.L + 2.2 && p.vy < 2) p.vy += 40 * dt;
    if (p.y < this.L + 0.15) { this.emit('splash', p.x, this.L, { big: 1 }); this.hurt(p, 'lava', true); return; }
    for (const b of this.bolts) if (b.hot && Math.abs(wd(p.x, b.x, W)) < 1.15 && p.y > b.y - 1.5) this.hurt(p, 'bolt');
    if (p.burst > 0) { p.bt -= dt; if (p.bt <= 0) { p.bt = 0.125; p.burst--; this.loose(p); } }
    if (p.chain > 0 && (this.phase === 'wave' || this.boss)) { p.ct -= dt; if (p.ct <= 0) { p.chain = Math.max(0, p.chain - 2); p.ct = this.d.chain * 0.7; if (!p.chain) this.emit('chainend', p.x, p.y, { p: p.i }); } }
    if (this.secret && Math.hypot(wd(p.x, this.secret.x, W), p.y + 1 - this.secret.y) < 1.7) { this.found.add(this.Z.id); this.emit('secret', this.secret.x, this.secret.y, { name: this.secret.name, id: this.Z.id }); this.add(p, 2000, p.x, p.y); this.secret = null; }
  }
  loose(p) {
    const L = p.tools.quill, n = L >= 2 ? 3 : 1, str = L >= 3 ? 2 : 1; for (let k = 0; k < n; k++) { const q = this.quills.find(q => !q.on); if (!q) return; const a = (n > 1 ? (k - 1) * 0.2 : 0) - 0.02; Object.assign(q, { on: true, x: p.x + p.dir * 1.3, y: p.y + 1.25, vx: Math.cos(a) * 23 * p.dir + p.vx * 0.35, vy: Math.sin(a) * 23 + p.vy * 0.12, life: 0.62 * (p.m.range || 1), str, home: L >= 4, p: p.i }); this.stat.quills++; } this.emit('quill', p.x + p.dir * 1.3, p.y + 1.25, { L });
  }
  respawn(p) {
    p.dead = false; let best = null, bs = -1e9; for (const s of this.solids) { if (!s.on || s.kind === 'raft' && this.solids.length > 14 || s.y > this.H - 4) continue; const x = mod(s.x + s.w / 2, this.W), d = Math.abs(wd(x, p.x, this.W)); let dan = 0; for (const f of this.foes) dan += Math.max(0, 9 - Math.hypot(wd(f.x, x, this.W), f.y - s.y)); if (this.boss) dan += Math.max(0, 12 - Math.abs(wd(this.boss.x, x, this.W))) * 0.6; const sc = -d * 0.35 - dan * 1.6 - Math.max(0, 4 - s.w); if (sc > bs) { bs = sc; best = s; } }
    this.place(p, best ? best.x + best.w / 2 : this.nestX()); p.inv = P.inv; p.stun = 0; p.since = 9; this.emit('back', p.x, p.y, { p: p.i });
  }
  // ---- scoring
  add(p, base, x, y, label) { const m = this.mult(p), v = Math.round(base * m * (p.la.pay || 1) / 10) * 10; p.score += v; this.emit('pts', x, y, { v, m, label }); while (p.score >= p.nextUp) { p.nextUp += EXTRA * 2; p.mounts++; this.emit('extra', p.x, p.y + 2, { p: p.i }); } return v; }
  mult(p) { return Math.min(8, 1 + Math.floor(p.chain / 2)); }
  link(p, n = 1) { const a = this.mult(p); p.chain += n; p.ct = this.d.chain; this.stat.chain = Math.max(this.stat.chain, p.chain); if (this.mult(p) > a) this.emit('chain', p.x, p.y + 2.5, { m: this.mult(p), p: p.i }); }
  hurt(p, why, sure) {
    if (p.dead || p.out || (p.inv > 0 && !sure) || this.assist.safe && !sure) return false; if (this.phase === 'clear') { p.inv = 1; if (sure) this.respawn(p); return false; }
    if (sure && (p.inv > 0 || this.assist.safe)) { p.vy = 10; p.y = this.L + 0.3; p.inv = Math.max(p.inv, 0.8); return false; }
    if (p.tools.guard > 0) { p.tools.guard = 0; p.inv = 1.3; p.vy = why === 'lava' ? 11 : 5; if (sure) p.y = this.L + 0.3; this.fz = 0.06; this.emit('guard', p.x, p.y + 1, { p: p.i }); return true; }
    p.mounts--; p.dead = true; p.rt = 0.85; p.vy = 5; p.chain = 0; this.stat.lost++; this.zlost++; this.fz = 0.1; const T = p.tools; if (T.wing + T.lance + T.quill > (p.la.quill || 0)) { const k = T.quill >= Math.max(T.wing, T.lance) && T.quill > Math.min(1, p.la.quill) ? 'quill' : T.wing >= T.lance ? 'wing' : 'lance'; T[k] = Math.max(0, T[k] - 1); }
    if (p.pie) { p.pie = 0; this.item('pie', p.x, Math.max(p.y, this.L + 7)); } this.emit('down', p.x, p.y + 1, { p: p.i, why, left: p.mounts }); return true;
  }
  // ---- riders under their dandelion seeds
  stepRiders(dt) {
    for (const r of this.riders) {
      if (r.st === 'taken') { const f = r.by; if (!f || f.gone) { r.st = 'fall'; r.vy = 0; } else { r.x = f.x; r.y = f.y - 1; } } else if (r.st === 'fall') {
        r.t += dt; r.vy = damp(r.vy, -1.7, 3, dt); r.vx = damp(r.vx, Math.sin(r.t * 1.7 + r.ph) * 1.1, 2, dt); r.x = mod(r.x + r.vx * dt, this.W); r.y += r.vy * dt; const s = this.topAt(r.x, r.y + 0.3); if (s && r.y <= s.y + 0.05 && r.y > s.y - 0.8) { r.y = s.y; r.st = 'sit'; r.t = 0; r.s = s; this.emit('sit', r.x, r.y); } if (r.y < this.L + 0.3) { r.gone = 1; this.emit('hotseat', r.x, this.L); }
      } else if (r.st === 'sit') { r.t += dt; if (r.s && r.s.on) r.y = r.s.y; else r.st = 'fall'; if (r.y < this.L) { r.gone = 1; this.emit('hotseat', r.x, this.L); } const T = this.d.smart > 1 ? 4 : 5.5; if (!r.wh && r.t > T - 1.6) { r.wh = 1; this.emit('whistle', r.x, r.y); } if (r.t > T) { r.gone = 1; const f = spawnFoe(this, r.type, r.x, r.y + 0.2, { angry: 1 }); f.vy = 7; f.sp = 0.5; this.emit('remount', r.x, r.y); } }
      if (r.t > 0.22 || r.st !== 'fall') for (const p of this.players) if (!p.dead && !p.out && !r.gone && Math.hypot(wd(p.x, r.x, this.W), p.y + 1 - r.y - 0.4) < 1.65) { r.gone = 1; this.stat.catch++; this.link(p); this.add(p, r.st === 'fall' ? 250 : 150, r.x, r.y + 1, r.st === 'fall' ? 'Caught' : ''); this.emit('catch', r.x, r.y, { p: p.i, air: r.st === 'fall' }); }
    }
  }
  beat(f, p, dive) { // a rider is unseated
    f.gone = 1; const T = f.T; if (p) { this.stat.clash++; this.link(p); if (dive) this.stat.stoop++; this.add(p, T.pts * (dive ? 1.5 : 1) * (f.angry ? 1.5 : 1), f.x, f.y + 1.6, dive ? 'Stoop' : ''); } this.emit('beat', f.x, f.y + 1, { type: f.type, dir: f.dir, sz: f.sz, id: f.id, dive });
    if (T.rider && !f.last) this.riders.push({ x: f.x, y: f.y + 1.4, vx: f.vx * 0.3, vy: 4, st: 'fall', t: 0, type: f.type, rider: T.rider, ph: this.rnd() * 6, id: f.id }); if (f.type === 'thief' && f.load) f.load.st = 'fall'; if (f.type === 'moth') for (const o of this.foes) if (o.type === 'moth' && !o.gone) o.scare = 0.8;
  }
  // ---- things to collect
  item(kind, x, y, o) { const it = { kind, x: mod(x, this.W), y, vy: 0, t: 0, life: kind === 'pie' ? 1e9 : 15, ph: this.rnd() * 6, ...o }; this.items.push(it); this.emit('item', it.x, it.y, { kind }); return it; }
  freeSpot() { const p = this.players.find(p => !p.out && !p.dead) || this.players[0]; for (let k = 0; k < 30; k++) { const x = mod(p.x + this.rnd.sign() * this.rnd.range(4, 11), this.W), y = this.rnd.range(Math.max(this.L + 5, p.y - 4), Math.min(this.H - 3, p.y + 6)); if (!this.inRock(x, y, 1.2)) return [x, y]; } return [p.x, Math.min(this.H - 3, p.y + 4)]; }
  nextTool() { const p = this.players.find(p => !p.out) || this.players[0], T = p.tools, L = []; if (this.assist.noquill || p.la.id === 'bare') {} else if (T.quill < 4) L.push('quill', 'quill'); if (T.wing < 2) L.push('wing'); if (T.lance < 2) L.push('lance'); if (!T.guard) L.push('guard'); if (this.z >= 2 && !p.pepper) L.push('pepper'); if (this.stat.lost > 2 && this.dropped % 6 === 5) return 'feather'; return L.length ? this.rnd.pick(L) : 'feather'; }
  stepItems(dt) {
    for (const it of this.items) { it.t += dt; it.y += Math.sin(it.t * 1.6 + it.ph) * 0.25 * dt - (it.t < 3 ? 0.5 : 0) * dt; if (it.y < this.L + 2.5) it.y += 2 * dt; if (it.t > it.life) { it.gone = 1; continue; } for (const p of this.players) if (!p.dead && !p.out && !it.gone && Math.hypot(wd(p.x, it.x, this.W), p.y + 1 - it.y) < 1.75) this.take(p, it); }
    if (this.phase === 'wave' || this.boss) { this.dropT -= dt; if (this.dropT <= 0) { this.dropT = this.d.drop; this.dropped++; const [x, y] = this.freeSpot(); this.item(this.nextTool(), x, y); } }
  }
  take(p, it) {
    it.gone = 1; const T = p.tools, k = it.kind; if (k === 'horn') this.horn(p); else if (k === 'pepper') p.pepper = 1; else if (k === 'feather') { p.mounts++; this.emit('extra', p.x, p.y + 2, { p: p.i }); } else if (k === 'pie') p.pie = 1; else if (T[k] < TOOLS[k].max) T[k]++; else this.add(p, 1000, p.x, p.y + 2);
    this.add(p, 200, it.x, it.y); this.emit('take', it.x, it.y, { kind: k, p: p.i, lvl: T[k] });
  }
  horn(p) { let n = 0; for (const s of this.shots) if (s.on) { s.on = false; n++; this.emit('pop', s.x, s.y, { k: s.kind }); } for (const f of this.foes) if (Math.abs(wd(f.x, p.x, this.W)) < 24) { f.vy = -9; f.st = 'stag'; f.t = 1.6; } p.inv = Math.max(p.inv, 1); this.add(p, 20 * n, p.x, p.y + 2); this.fz = 0.1; this.emit('horn', p.x, p.y + 1, { p: p.i }); if (this.boss && this.boss.horn) this.boss.horn(); }
  // ---- quills and storm shots
  stepQuills(dt) {
    for (const q of this.quills) {
      if (!q.on) continue; q.life -= dt; if (q.home) { let b = null, bd = 9; for (const f of this.foes) { const d = Math.hypot(wd(f.x, q.x, this.W), f.y + 1 - q.y); if (d < bd && f.z > -1) { bd = d; b = f; } } if (b) { const a = Math.atan2(q.vy, q.vx), w = Math.atan2(b.y + 1 - q.y, wd(b.x, q.x, this.W)); let e = mod(w - a + Math.PI, TAU) - Math.PI; const n = a + clamp(e, -7 * dt, 7 * dt), v = Math.hypot(q.vx, q.vy); q.vx = Math.cos(n) * v; q.vy = Math.sin(n) * v; } }
      q.x = mod(q.x + q.vx * dt, this.W); q.y += q.vy * dt; if (q.life <= 0 || this.inRock(q.x, q.y)) { q.on = false; if (q.life > 0) this.emit('qhit', q.x, q.y); continue; }
      const p = this.players[q.p];
      for (const f of this.foes) if (!f.gone && f.z > -0.8 && Math.hypot(wd(f.x, q.x, this.W), f.y + 1 * f.sz - q.y) < 1.0 * f.sz) { q.on = false; this.stat.hits++; if (p.chain) p.ct = Math.max(p.ct, this.d.chain * 0.8); if (f.type === 'moth') { this.beat(f, p); } else if (f.type === 'thief') { if (++f.qh >= 3) this.beat(f, p); } else if (f.shield) { if (++f.qh >= 9) { f.shield = 0; this.emit('shield', f.x, f.y + 1); } this.emit('ting', q.x, q.y); } else { f.vy = Math.max(-6, f.vy - 1.9 * q.str); f.dip = 0.3; } p.score += 10; this.emit('qhit', q.x, q.y, { foe: 1 }); break; }
      if (q.on && this.boss && this.boss.quill && this.boss.quill(q)) { q.on = false; this.emit('ting', q.x, q.y); }
      if (q.on && q.str > 1) for (const s of this.shots) if (s.on && Math.hypot(wd(s.x, q.x, this.W), s.y - q.y) < s.r + 0.3) { s.on = false; q.on = false; this.emit('pop', s.x, s.y, { k: s.kind }); break; }
    }
  }
  shot(kind, x, y, vx, vy, o) { const s = this.shots.find(s => !s.on); if (!s) return null; Object.assign(s, { on: true, kind, x: mod(x, this.W), y, vx, vy, w: 0, g: 0, r: kind === 'hail' ? 0.3 : kind === 'ring' ? 0.34 : 0.2, life: 7, t: 0, gz: 0, ph: 0, ...o }); return s; }
  aim(x, y, v) { const p = this.near(x, y); if (!p) return [v, 0]; let dx = wd(p.x, x, this.W), dy = p.y + P.hitY - y; const T = Math.hypot(dx, dy) / v * this.d.lead; dx += p.vx * T * 0.7; dy += p.vy * T * 0.3; const d = Math.hypot(dx, dy) || 1; return [dx / d * v, dy / d * v]; }
  fan(kind, x, y, n, spread, v, o) { const [vx, vy] = this.aim(x, y, v), a = Math.atan2(vy, vx); for (let k = 0; k < n; k++) { const b = a + (n > 1 ? (k / (n - 1) - 0.5) * spread : 0); this.shot(kind, x, y, Math.cos(b) * v, Math.sin(b) * v, o); } this.emit('fire', x, y, { kind, n }); }
  circle(kind, x, y, n, v, off = 0, o) { for (let k = 0; k < n; k++) { const b = off + k / n * TAU; this.shot(kind, x, y, Math.cos(b) * v, Math.sin(b) * v, o); } this.emit('fire', x, y, { kind, n }); }
  stepShots(dt) {
    for (const s of this.shots) {
      if (!s.on) continue; s.t += dt; s.life -= dt; if (s.w) { const c = Math.cos(s.w * dt), n = Math.sin(s.w * dt), v = s.vx; s.vx = v * c - s.vy * n; s.vy = v * n + s.vy * c; } if (s.g) s.vy -= s.g * dt; s.x = mod(s.x + s.vx * dt, this.W); s.y += s.vy * dt;
      if (s.life <= 0 || s.y > this.H + 6) { s.on = false; continue; } if (s.y < this.L) { s.on = false; this.emit('splash', s.x, this.L, { big: 0.2 }); continue; } if (s.t > 0.25 && !s.thru && this.inRock(s.x, s.y)) { s.on = false; this.emit('pop', s.x, s.y, { k: s.kind }); continue; }
      for (const p of this.players) { if (p.dead || p.out) continue; const d = Math.hypot(wd(p.x, s.x, this.W), p.y + (p.duck ? 0.5 : P.hitY) - s.y); if (d < s.r + P.hitR) { if (p.inv > 0) continue; s.on = false; this.hurt(p, 'shot'); break; } else if (d < 1.15 && !s.gz && p.inv <= 0) { s.gz = 1; this.stat.graze++; if (p.chain) p.ct = Math.max(p.ct, this.d.chain * 0.8); p.score += 20; this.emit('graze', s.x, s.y); } }
    }
  }
  // ---- height duels
  lance(p) { return p.y + P.lanceY + 0.17 * p.tools.lance; }
  clashes(dt) {
    for (const p of this.players) if (!p.dead && !p.out) {
      for (const f of this.foes) {
        if (f.gone || f.z < -0.9 || f.sp > 0) continue; f.cd -= dt; if (f.cd > 0) continue; const dx = wd(p.x, f.x, this.W), dy = p.y + P.bodyY - f.y - f.sz; if (dx * dx + dy * dy > (P.bodyR + 0.86 * f.sz) ** 2) continue;
        const h = this.lance(p) - (f.y + P.lanceY * f.sz + (f.tip || 0)), T = f.T, dive = p.vy < -9 || p.wasFold > 0; f.cd = 0.4;
        const lv = this.level * (f.type === 'lancer' || f.boss ? 1.3 : 1), out = (a, b) => { p.vx = sgn(dx || p.dir) * a; p.vy = Math.max(p.vy, b); f.vx = -sgn(dx || p.dir) * a * 0.8; };
        if (!T.rider && f.type === 'thief' || f.type === 'moth' && h > -0.25) { this.fz = 0.03; this.beat(f, p, dive); p.vy = Math.max(p.vy, 3.5); continue; }
        if (h > lv && !f.up) {
          if (f.shield) { f.shield = 0; this.fz = 0.05; out(7, 6); f.vy = -5; this.link(p); this.add(p, 150, f.x, f.y + 2, 'Shield'); this.emit('shield', f.x, f.y + 1.4); f.cd = 0.7; continue; }
          f.hp--; this.fz = f.boss ? 0.1 : dive ? 0.075 : 0.045; p.vy = Math.max(p.vy * -0.25, 6.4); p.since = 0.2; if (f.hp <= 0) this.beat(f, p, dive); else { f.vy = -7; f.st = 'stag'; f.t = 1; f.cd = 1.4; f.hurtT = 1; this.link(p); this.add(p, 400, f.x, f.y + 2); this.emit('wound', f.x, f.y + 1.4, { type: f.type }); if (f.onHit) f.onHit(this, f); }
        } else if (h < -lv && p.inv <= 0 && !f.meek && f.st !== 'stag') { if (this.hurt(p, 'clash')) f.vy = Math.max(f.vy, 3); }
        else { out(9.5, 2.5); f.vy = Math.max(f.vy, 1.5); this.stat.parry++; this.fz = 0.03; if (p.chain) p.ct = this.d.chain; this.emit('clang', p.x - dx / 2, p.y + 1.6, { up: f.up }); }
      }
      if (this.boss && this.boss.clash) this.boss.clash(p, dt);
      const D = this.drake; if (D.st === 'leap' && Math.hypot(wd(p.x, D.x, this.W), p.y + 1 - D.y) < 1.75) { if (p.pepper) { p.pepper = 0; D.calm = 30; D.st = 'fall'; this.stat.fed++; this.link(p); this.add(p, 1500, D.x, D.y + 1, 'Fed the drake'); p.vy = 8; this.emit('fed', D.x, D.y); } else if (this.hurt(p, 'drake')) D.st = 'fall'; }
    }
    if (this.players.length > 1) { const [a, b] = this.players; if (!a.dead && !b.dead && !a.out && !b.out && (this.pp = (this.pp || 0) - dt) <= 0) { const dx = wd(a.x, b.x, this.W); if (Math.hypot(dx, a.y - b.y) < 1.5) { a.vx = sgn(dx) * 7; b.vx = -sgn(dx) * 7; this.pp = 0.5; this.emit('clang', b.x + dx / 2, a.y + 1.5, { soft: 1 }); } } }
  }
  // ---- the hungry drake under the lava
  stepDrake(dt) {
    const D = this.drake, W = this.W; if (this.boss && this.boss.usesDrake) { D.st = 'away'; D.y = -4; return; } if (D.st === 'away') D.st = 'swim'; D.calm -= dt; const late = this.w && this.phase === 'wave' && this.wt > (this.w.par || 30) + 14 ? 1 : 0; D.late = late;
    if (D.st === 'swim') {
      D.y = this.L - 1.6; D.t -= dt; let tgt = null, bd = 1e9; const low = this.L + 3.6 + late * 2.5; for (const a of [...this.players.filter(p => !p.dead && !p.out), ...this.foes.filter(f => f.z > -0.5)]) { if (a.y > low || a.ground) continue; const d = Math.abs(wd(a.x, D.x, W)); if (d < bd) { bd = d; tgt = a; } }
      const v = tgt && D.calm <= 0 ? sgn(wd(tgt.x, D.x, W)) * (7 + 3 * late) : D.dir * 2.4; D.vx = damp(D.vx, v, 2.5, dt); D.x = mod(D.x + D.vx * dt, W); if (this.rnd() < 0.1 * dt) D.dir *= -1;
      if (tgt && D.calm <= 0 && D.t <= 0 && bd < 2.2 && !this.rockLow(D.x)) { D.st = 'warn'; D.t = 0.72 * this.d.warn; D.dir = sgn(tgt.vx || D.vx); this.emit('drakewarn', D.x, this.L); }
    } else if (D.st === 'warn') { D.t -= dt; if (D.t <= 0) { D.st = 'leap'; D.t = 0; D.x0 = D.x; if (this.rockLow(D.x + D.dir * 3)) D.dir *= -1; this.emit('drakeleap', D.x, this.L); } }
    else if (D.st === 'leap' || D.st === 'fall') { D.t += dt; const k = D.t / 1.15; D.x = mod(D.x0 + D.dir * 3.4 * k, W); D.y = this.L - 1.6 + (6.4 + 2.4 * late) * Math.sin(Math.PI * Math.min(1, k)); if (D.st === 'leap') for (const f of this.foes) if (!f.gone && f.z > -0.5 && Math.hypot(wd(f.x, D.x, W), f.y + 1 - D.y) < 1.6) { this.beat(f, null); this.emit('chomp', D.x, D.y); } if (k >= 1) { D.st = 'swim'; D.t = (4.5 / this.Z.drake) * this.d.fire * (late ? 0.4 : 1); this.emit('splash', D.x, this.L, { big: 1.6 }); } }
  }
  rockLow(x) { for (const s of this.solids) if (s.on && s.kind === 'rock' && s.y - s.h < this.L + 1 && Math.abs(wd(x, s.x + s.w / 2, this.W)) < s.w / 2 + 1.2) return true; return false; }
  // ---- what happens when
  list() { return this.mode === 'attack' || this.mode === 'endless' ? null : WAVES[this.z]; }
  begin(w) {
    this.w = w; this.wt = 0; this.wlost = this.stat.lost; this.q = []; this.eq = []; if (w.rest) { this.phase = 'rest'; this.pt = w.t; const nx = this.nestX(), s = this.topAt(nx) || { y: 4 }; this.emit('rest', nx, s.y, { n: w.n }); this.item(this.nextTool(), nx - 3, s.y + 2.4); this.item(this.stat.lost && this.zlost > 1 ? 'feather' : 'guard', nx + 3, s.y + 2.4); return; }
    if (w.boss) { this.phase = 'bosscard'; this.pt = w.big ? 2.6 : 1.6; this.emit('bosswarn', 0, 0, { n: w.n, id: w.boss, big: w.big }); return; }
    this.phase = 'wave'; this.emit('wave', 0, 0, { n: w.n, wi: this.wi }); const more = this.lap + (this.diff === 'brutal' ? 1 : 0); for (const [t, type, n, how] of w.s) { const c = n + (more && type !== 'moth' && type !== 'bulwark' ? (this.rnd() < 0.35 * more ? 1 : 0) : 0); this.q.push({ t, type, n: c, how }); } for (const [t, k] of w.ev || []) this.eq.push({ t, k }); if (this.players.length > 1) this.q.push({ t: 3, type: 'drifter', n: 1 + (this.z > 1), how: 'B' });
    this.dark = 0;
  }
  spawnGroup(q) {
    const p = this.players.find(p => !p.out && !p.dead) || this.players[0], n = q.n, hi = this.w && this.w.hi; const side = q.how === 'L' ? -1 : q.how === 'R' ? 1 : this.rnd.sign();
    for (let k = 0; k < n; k++) { let dx = side * (13 + k * 2.6), y; if (q.how === 'B') dx = (k - (n - 1) / 2) * 6 + side * 7; if (q.how === 'S') { const a = k / n * TAU; dx = Math.cos(a) * 11; } if (q.how === 'T') dx = side * (6 + k * 4.5); y = clamp(p.y + this.rnd.range(-1.5, 3) + (hi ? 4 : 0) + (q.how === 'T' ? 6 : 0) + (q.how === 'S' ? Math.sin(k / n * TAU) * 4 : 0), this.L + 4.5, this.H - 3.2); if (q.type === 'skimmer') y = clamp(this.L + 5 + ((k * 2 + (this.rnd() * 3 | 0)) % 5) * 2.8 + (hi ? 4 : 0), this.L + 4.5, this.H - 3.5); let x = mod(p.x + dx, this.W); for (let i = 0; i < 12 && this.inRock(x, y + 1, 1); i++) { y += 1.4; if (y > this.H - 3) { y = this.L + 5; x = mod(x + side * 2, this.W); } } spawnFoe(this, q.type, x, y, { how: q.how, side, k }); }
    this.emit('enter', mod(p.x + side * 10, this.W), p.y + 3, { type: q.type, n, how: q.how, side });
  }
  event(k) {
    const p = this.players.find(p => !p.out && !p.dead) || this.players[0], r = this.rnd; this.emit('event', 0, 0, { k });
    if (k === 'updrop') { const [x, y] = this.freeSpot(); this.item(this.nextTool(), x, y); this.dropT = Math.max(this.dropT, 30); } if (k === 'horn') { const [x, y] = this.freeSpot(); this.item('horn', x, y); }
    if (k === 'gulls') { const s = r.sign(); this.flocks.push({ x: p.x - s * 24, vx: s * 8.5, t: 7, s }); } if (k === 'vents') for (const v of this.vents) v.force = 4;
    if (k === 'tide') { this.tide = 3.1; this.tideT = 11; } if (k === 'surge') { this.tide = 4.4; this.tideT = 13; for (const s of this.solids) if (s.kind === 'raft') { s.away = 15; s.on = false; } } if (k === 'dark') this.dark = 1;
    if (k === 'archfall') { this.emit('rumble', 44, 13); this.later(1.5, () => { for (const i of [1, 2, 6]) this.breakSolid(i); for (const s of this.swings) if (s.i < 2) s.off = 1; for (let j = 0; j < 16; j++) this.later(j * 0.16, () => this.stones.push({ x: mod(25 + ((j * 7.3) % 38), this.W), y: 15 + r() * 5, vx: r.range(-1, 1), vy: -1, r: r.range(0.6, 1.25), a: r() * 6, va: r.range(-3, 3) })); }); }
    if (k === 'bolts') for (let j = 0; j < 5; j++) this.later(j * 0.45, () => { const q = this.near(p.x, p.y) || p, x = mod(j < 2 && this.Z.rods ? this.Z.rods.reduce((a, b) => Math.abs(wd(b, q.x, this.W)) < Math.abs(wd(a, q.x, this.W)) ? b : a) : q.x + r.range(-9, 9), this.W); this.strike(x); });
  }
  strike(x) { const s = this.topAt(x); this.bolts.push({ x, y: s ? s.y : this.L, t: 1.0 * this.d.warn, hot: 0 }); this.stat.bolts++; this.emit('boltwarn', x, s ? s.y : this.L); }
  later(t, f) { (this.lt || (this.lt = [])).push({ t, f }); }
  alive() { return this.foes.length || this.riders.some(r => r.st !== 'taken'); }
  makeEndless() {
    const n = this.stat.waves, zi = Math.min(4, Math.floor(n / 4) + (this.rnd() < 0.5 ? 0 : this.z)), pool = WAVES[Math.min(4, zi)].filter(w => w.s && !(w.ev || []).some(e => e[1] === 'archfall' && this.z !== 2)); const w = { ...this.rnd.pick(pool) }; if (w.ev) w.ev = w.ev.filter(e => e[1] === 'archfall' ? this.solids[1].on && this.z === 2 : e[1] === 'vents' ? this.vents.length : e[1] === 'surge' ? this.z === 3 : true); if (this.rnd() < 0.25) (w.ev || (w.ev = [])).push([4, this.rnd.pick(['gulls', 'horn', 'tide'])]); return w;
  }
  direct(dt) {
    if (this.lt) for (const l of this.lt) { l.t -= dt; if (l.t <= 0 && !l.done) { l.done = 1; l.f(); } } if (this.lt && this.t * 2 % 1 < 0.01) this.lt = this.lt.filter(l => !l.done);
    if (this.clock > 0 && this.phase !== 'over' && this.phase !== 'card') { this.clock -= dt; if (this.clock <= 0) { this.clock = 0; this.phase = 'over'; this.timeUp = 1; this.emit('over', 0, 0, { time: 1 }); return; } }
    if (this.phase !== 'over' && this.players.every(p => p.out)) { this.phase = 'over'; this.emit('over'); return; }
    if (this.phase === 'card' || this.phase === 'gap') { this.pt -= dt; if (this.pt <= 0) this.advance(); }
    else if (this.phase === 'rest') { this.pt -= dt; if (this.pt <= 0) this.advance(); }
    else if (this.phase === 'bosscard') { this.pt -= dt; if (this.pt <= 0) { this.phase = 'boss'; this.boss = makeBoss(this, this.w.boss); this.emit('boss', this.boss.x, this.boss.y, { id: this.w.boss }); } }
    else if (this.phase === 'wave') { this.wt += dt; for (const q of this.q) if (!q.done && this.wt >= q.t) { q.done = 1; this.spawnGroup(q); } for (const e of this.eq) if (!e.done && this.wt >= e.t) { e.done = 1; this.event(e.k); } const wait = this.q.some(q => !q.done); if (wait && !this.foes.length && this.wt > 1.5) { const n = this.q.filter(q => !q.done).sort((a, b) => a.t - b.t)[0]; if (n.t - this.wt > 1.2) n.t = this.wt + 1.2; } if (!wait && !this.alive()) this.waveDone(); }
    else if (this.phase === 'boss' && this.boss.dead) { const b = this.boss; this.boss = null; this.stat.bosses++; for (const s of this.shots) if (s.on) { s.on = false; this.emit('pop', s.x, s.y, { k: s.kind }); } for (const p of this.players) if (!p.out) { this.link(p, 2); this.add(p, b.pts || 5000, p.x, p.y + 3, this.w.n); } this.emit('bossdown', b.x, b.y, { id: this.w.boss, big: this.w.big, how: b.how }); this.phase = 'gap'; this.pt = this.w.big ? 3.4 : 2.2; }
  }
  waveDone() { this.stat.waves++; const clean = this.stat.lost === this.wlost, fast = this.wt < this.w.par * 0.75; for (const p of this.players) if (!p.out) { p.score += 500 + (clean ? 500 : 0) + (fast ? 500 : 0); } this.emit('wavedone', 0, 0, { clean, fast, wi: this.wi }); this.phase = 'gap'; this.pt = 1.1; }
  advance() {
    this.wi++; if (this.mode === 'attack') return this.begin(this.makeEndless());
    if (this.mode === 'endless') { if (this.wi && this.wi % 5 === 0) { const nz = (this.z + 1) % 5; if (!nz) this.lap++; this.emit('passzone', 0, 0, { z: this.z }); return this.loadZone(nz); } if (this.wi === 4 && this.stat.waves > 8) { const w = WAVES[this.z].filter(w => w.boss && !w.big)[0]; return this.begin(w); } return this.begin(this.makeEndless()); }
    const L = this.list(); if (this.mode === 'rush') { while (this.wi < L.length && !L[this.wi].boss && !L[this.wi].rest) this.wi++; } if (this.wi >= L.length) { this.phase = 'clear'; for (const p of this.players) p.inv = 9; this.emit('zoneclear', 0, 0, { z: this.z, lost: this.zlost, time: this.zt }); return; } this.begin(L[this.wi]);
  }
  nextZone() { let z = this.z + 1; if (z > 4) { z = 0; this.lap++; } const wi = 0; for (const p of this.players) if (p.out && this.players.length > 1) { p.out = false; p.dead = false; p.mounts = 1; } this.loadZone(z, wi); }
  continue() { // carry on from the same wave with fresh mounts
    if (this.conts <= 0 || this.mode === 'attack') return false; this.conts--; this.contUsed++; const wi = this.wi; for (const p of this.players) { p.out = p.dead = false; p.mounts = this.d.mounts; p.score = 0; p.chain = 0; p.nextUp = EXTRA; } const z = this.z, off = this.solids.filter(s => !s.on && s.kind === 'rock').map(s => s.i), boss = this.w && this.w.boss; this.loadZone(z, wi); if (!boss) for (const i of off) this.solids[i].on = false; this.phase = 'gap'; this.pt = 1.2; this.dropT = 6; return true;
  }
  snapshot() { return { mode: this.mode, diff: this.diff, zone: this.z, wave: Math.max(0, this.wi), lap: this.lap, conts: this.conts, contUsed: this.contUsed, stat: { ...this.stat }, found: [...this.found], players: this.players.map(p => ({ mount: p.m.id, lance: p.la.id, coat: p.coat, tools: { ...p.tools }, mounts: Math.max(1, p.mounts), score: p.score, nextUp: p.nextUp })) }; }
  static restore(s, o = {}) { const g = new Sim({ ...o, mode: s.mode, diff: s.diff, zone: s.zone, wave: s.wave, lap: s.lap, players: s.players, found: s.found, seed: Date.now() & 0xffff }); g.conts = s.conts; g.contUsed = s.contUsed; Object.assign(g.stat, s.stat); g.players.forEach((p, i) => { const q = s.players[i]; Object.assign(p.tools, q.tools); p.mounts = q.mounts; p.score = q.score; p.nextUp = q.nextUp; }); return g; }
}
