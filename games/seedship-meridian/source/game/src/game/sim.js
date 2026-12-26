// Seedship Meridian rules. No drawing and no sound here, so robots can play it without a screen.
// Produced by Jack Orville Rose Jr
import { ZONES, RULES as R, DIFF, FOE, WAVES, MINI, BOSS, BOSS_HP } from '../data/tables.js';
import { makeBoss } from './bosses.js'; import { Rescue } from './rescue.js';
export const STEP = 1 / 120;
const { sin, cos, PI, abs, min, max, floor, hypot, atan2, sqrt, sign } = Math; const TAU = PI * 2; const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const SHOT = { spore: 0, needle: 1, ring: 2, petal: 3, hail: 4, spark: 5 }; const LET = ['scatter', 'acorn', 'tendril'];
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pool = n => Array.from({ length: n }, () => ({ on: false }));
export class World {
  constructor(o) {
    this.o = Object.assign({ mode: 'story', zone: 0, diff: 'normal', players: 1, seed0: 'pip', charm: 'none', seed: 1, loop: 0, W: 20, H: 14.4, scale: 1, bpm: () => 100, continues: 3 }, o);
    this.r = rng(this.o.seed); this.d = DIFF[this.o.diff]; this.ev = []; this.W = this.o.W; this.H = this.o.H; this.k = this.o.scale; this.hw = this.W / 2; this.time = 0; this.beat = 0; this.pull = 0; this.score = 0; this.chain = 0; this.chainT = 0; this.mult = 1;
    this.oilMax = 100 * (this.o.charm === 'flask' ? 1.2 : 1); this.oil = this.oilMax; this.continues = this.o.continues; this.used = 0; this.foes = pool(64); this.bolts = pool(180); this.shots = pool(480); this.picks = pool(24); this.haz = pool(40); this.cam = 0;
    this.players = Array.from({ length: this.o.players }, (_, i) => ({ id: i, x: this.o.players > 1 ? (i ? 3 : -3) : 0, y: 5.2 * this.k, vx: 0, vy: 0, roll: 0, fireT: 0, inv: 1.5, arm: this.o.seed0, lvl: 1, recoil: 0, L: 0, bx: 0, by: 0, riders: [], in: { x: 0, y: 0, slow: false, fire: false, lower: false, bloom: false, tx: null, ty: null } }));
    this.stat = { kills: 0, bestMult: 1, pods: 0, blooms: 0, oil: 0, pluck: 0, graze: 0, hits: 0, arkHits: 0, pairs: 0, twofer: 0, pairRow: 0, clean: 0, cut: 0, shotsFired: 0, seen: {}, count: {}, boss: {}, neat: 0, dryZones: 0 }; this.row = 0;
    this.meter = this.o.charm === 'petal' ? R.bloomNeed / 2 : 0; this.boss = null; this.zoneI = this.o.zone; this.loop = this.o.loop; this.over = false; this.won = false; this.said = {}; this.rushT = 0; this.attackT = 180; this.slowmo = 0; this.freeze = 0; this.gust = 0; this.torn = 0; this.homeK = []; this.scene = 'orbit'; this.res = null; this.startZone();
  }
  get zone() { return ZONES[this.zoneI]; } get speed() { return 1 + this.loop * .07; } get arkY() { return 2.15 * this.k; } get arkW() { return 6.0 * this.k * (this.W < 14 ? .92 : 1); } get arkTop() { return this.arkY + .55 * this.k; }
  e(t, d) { this.ev.push([t, d || {}]); } say(k, once = true) { if (once && this.said[k]) return; this.said[k] = 1; this.e('say', { k }); }
  px(n) { return n * (this.hw - .9 * this.k); }
  startZone() {
    this.bpm = this.o.bpm(this.zone) * this.speed; this.waveI = -1; this.torn = 0; this.landed = 0; this.miniDone = false; this.arkHit0 = this.stat.arkHits; this.clearAll(); this.scene = 'orbit'; this.res = null; this.lastDrop = this.beat; this.set('intro');
    const f = this.o.from || 0; if (f && !this.startedAt) { this.startedAt = true; if (f === 1) { this.waveI = 4; this.landed = 1; } if (f === 2) { this.waveI = 7; this.landed = 2; this.miniDone = true; } }
    this.e('zone', { zone: this.zone, loop: this.loop, first: this.time < .1 }); if (this.o.mode === 'pasture') { this.set('gap'); this.landed = this.pastN ? this.pastN % 2 : 0; this.toGround(); }
  }
  clearAll() { for (const a of [this.foes, this.shots, this.haz, this.bolts, this.picks]) for (const m of a) m.on = false; this.boss = null; this.queue = []; }
  set(p) { this.phase = p; this.phaseT = 0; this.phaseB = this.beat; }
  // the shape of a place: 5 waves, a landing, a mini boss, 3 waves, a deeper landing, the boss
  nextWave() {
    const L = WAVES[this.zone]; if (this.o.mode === 'attack') { this.waveI++; this.set('wave'); this.spawnWave(L[(this.waveI * 3 + 2) % 8]); return; }
    if (this.waveI === 4 && this.landed === 0) { this.toGround(); return; } if (this.waveI === 4 && !this.miniDone) { this.miniDone = true; this.warn(MINI[this.zone], true); return; } if (this.waveI === 7 && this.landed === 1) { this.toGround(); return; }
    if (this.waveI >= 7) { this.warn(BOSS[this.zone], false); return; } this.waveI++; this.set('wave'); this.spawnWave(L[this.waveI]);
  }
  toGround() { this.set('toGround'); this.clearAll(); for (const p of this.players) p.L = 0; this.e('land', { zone: this.zone, part: this.landed }); if (this.o.auto) this.beginRescue(); }
  beginRescue() { this.scene = 'ground'; this.res = new Rescue(this, this.zone, this.landed); this.set('rescue'); this.e('ground', { part: this.landed }); }
  endRescue(why) { const r = this.res; if (this.phase !== 'rescue') return; const all = r.saved >= r.total; this.set('toOrbit'); if (all) { this.stat.clean++; this.addScore(5000, this.cam, 8, false); } if (this.o.charm !== 'petal') this.meter = min(R.bloomNeed, this.meter + 4); this.e('lift', { saved: r.saved, total: r.total, why, all, kinds: r.got, left: r.leftKinds() }); if (this.o.auto) this.backUp(); }
  backUp() {
    this.landed++; this.scene = 'orbit'; this.res = null; this.clearAll(); this.cam = 0; this.players.forEach((p, i) => { p.x = this.players.length > 1 ? (i ? 3 : -3) : 0; p.y = 5.2 * this.k; p.L = 0; p.riders = []; p.inv = 1.5; });
    if (this.o.mode === 'pasture') { this.pastN = (this.pastN || 0) + 1; this.zoneI = floor(this.pastN / 2) % 5; this.loop = floor(this.pastN / 10); this.startZone(); return; } this.set('gap'); this.e('orbit', {});
  }
  warn(id, mini) { this.pending = id; this.mini = mini; this.set('warn'); this.e('warn', { id, mini }); this.say(this.zone + (mini ? '_mini' : '_boss'), false); for (const s of this.shots) if (s.on) this.puff(s); }
  spawnWave(def) {
    this.def = def; this.queue = []; def.g.forEach(([type, n, path, at], gi) => { let c = n + (this.loop && type !== 'prism' ? 1 : 0) + (this.o.players > 1 ? 1 : 0); if (this.W < 14 && c > 3 && type !== 'ribbon') c = Math.ceil(c * .8); const gap = { fall: .8, arc: .55, ess: .5, esr: .5, loop: .5, gap: .5, weave: .28, weaver: .28, latch: .8 }[path] ?? .25; for (let i = 0; i < c; i++) this.queue.push({ b: this.beat + at + i * gap, type, path, i, n: c, gi }); });
    this.queue.sort((a, b) => a.b - b.b); this.e('wave', { i: this.waveI }); if (def.teach) this.say(def.teach); if (def.drop) this.podAt = this.beat + 5; if (def.oil) for (let i = 0; i < def.oil; i++) this.oilDrop(this.px(-.5 + i * .5), this.H + 1 + i * 1.6);
  }
  spawn(type, x, y, o) {
    const m = this.foes.find(m => !m.on); if (!m) return null; const T = FOE[type]; Object.assign(m, { on: true, type, x, y, vx: 0, vy: 0, r: T.r * this.k, hp: Math.max(1, Math.round(T.hp * this.d.hp)), st: '', t: 0, age: 0, i: 0, n: 1, path: 'hang', cx: x, cy: y, ph: this.r() * 6, flash: 0, tele: 0, open: 1, face: 1, last: -1, ang: 0, off: floor(this.r() * 8), spin: (this.r() - .5) * 4, x0: x, y0: y, mate: null, aim: 0, sc: 1, late: false, gone: false }, o || {}); return m;
  }
  enter(q) {
    const { type, path, i, n } = q, H = this.H, s = (q.gi + this.waveI) % 2 ? 1 : -1, slot = this.px(n > 1 ? (i + .5) / n * 1.8 - .9 : 0), o = { path, i, n, s }; let m;
    if (path === 'fall') { const x0 = this.px(this.r() * 1.9 - .95); m = this.spawn(type, x0, H + 1, { ...o, x0, tx: clamp((this.r() * 1.7 - .85) * this.arkW, -this.arkW + .4, this.arkW - .4), bow: (this.r() - .5) * 5, dur: (4.3 + this.r() * 1.3) / this.speed, sc: .8 + this.r() * .5 }); if (m) m.r *= m.sc; }
    else if (path === 'latch') { const side = i % 2 ? 1 : -1; m = this.spawn(type, side * (this.hw + 1), H * .7, { ...o, tx: ((i + .5) / n * 1.7 - .85) * this.arkW, dur: 2.8 / this.speed }); }
    else if (path === 'hang' || path === 'post') m = this.spawn(type, slot, H + 1.5, { ...o, cx: slot, cy: H - (path === 'post' ? 1.7 : 2.6 + 1.5 * (i % 2)) * this.k });
    else if (path === 'pair') { const c = this.px((i + .5) / n * 1.7 - .85), back = type === 'prism' ? 0 : 1; m = this.spawn(type, s * (this.hw + 1.4), H * .8, { ...o, cx: c, cy: H - (type === 'prism' ? 4.6 : 2.6) * this.k, back }); }
    else if (path === 'wheel') m = this.spawn(type, 0, H + 2, { ...o, wh: q.gi });
    else m = this.spawn(type, s * (this.hw + 1.2), H * .8, o);
    if (m && i % 3 === 0) this.e('entry', { x: m.x, type }); return m;
  }
  haze(kind, o) { const h = this.haz.find(h => !h.on); if (!h) return null; return Object.assign(h, { on: true, kind, x: 0, y: 0, vx: 0, vy: 0, t: 0, w: 1, r: .5, a: 0, va: 0, dur: 1, life: 9, hot: false, src: null, ph: this.r() * 6, warn: R.warn * this.d.warn, hp: 1 }, o); }
  pick(o) { const p = this.picks.find(p => !p.on); return p && Object.assign(p, { on: true, kind: 'oil', x: 0, y: 0, vx: 0, vy: -1.5, t: 0, hang: false, amt: R.oilDrop }, o); }
  oilDrop(x, y, amt) { return this.pick({ kind: 'oil', x, y, vy: -1.7, amt: amt || R.oilDrop }); }
  drop(x, y, arm) { this.lastDrop = this.beat; const cur = this.players[0].arm; const l = arm || (this.r() < .45 && cur !== 'pip' ? cur : LET[floor(this.r() * 3)]); this.say('pod'); this.e('supply', { x }); return this.pick({ kind: 'pod', arm: l, x, y, vy: -1.25, cyc: !arm }); }
  // ---- firing ---------------------------------------------------------------------
  bolt(x, y, a, kind, dmg, r, pl) { const b = this.bolts.find(b => !b.on); if (!b) return null; const v = R.boltSpeed * (kind === 'acorn' ? .85 : 1); return Object.assign(b, { on: true, x, y, vx: sin(a) * v, vy: cos(a) * v, a, kind, dmg, r: r * this.k, pl, t: 0, pierce: kind === 'acorn' ? 3 : 0, hit: null }); }
  fire(p) {
    const down = this.scene === 'ground', y = p.y + (down ? -.55 : .75) * this.k, x = p.x, l = p.lvl, base = down ? PI : 0; let a = base, rate = R.move; let best = null, bd = R.assist * this.d.assist; const see = q => { let da = atan2(q.x - x, q.y - y) - base; da = abs(((da + PI * 5) % TAU) - PI); if (da < bd) { bd = da; best = q; } }; for (const m of this.foes) if (m.on) see(m); if (this.boss) for (const q of this.boss.parts) if (q.on && !q.shield) see(q); if (best) a = atan2(best.x - x, best.y - y);
    if (p.arm === 'pip') { const n = [1, 2, 2, 3][l - 1]; rate = [8, 8, 10, 11][l - 1]; for (let i = 0; i < n; i++) this.bolt(x + (i - (n - 1) / 2) * .26, y, a, 'pip', 1, .15, p); }
    if (p.arm === 'scatter') { const n = [3, 4, 5, 7][l - 1]; rate = [6, 6.5, 7, 7][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, a + (i - (n - 1) / 2) * [.17, .15, .13, .11][l - 1], 'scatter', .6, .13, p); }
    if (p.arm === 'acorn') { rate = [3.4, 3.8, 4.2, 4.6][l - 1]; this.bolt(x, y, a, 'acorn', [2.2, 2.9, 3.6, 4.4][l - 1], [.24, .28, .33, .38][l - 1], p); }
    if (p.arm === 'tendril') { const n = [2, 2, 3, 4][l - 1]; rate = [5, 6, 6, 6.5][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, a + (i - (n - 1) / 2) * .30, 'tendril', .75, .14, p); }
    p.fireT = 1 / rate; p.recoil = 1; this.stat.shotsFired++; this.fired = this.time; this.e('fire', { arm: p.arm, x, y, a, p: p.id });
  }
  shoot(x, y, a, v, kind = 0, o) { let live = 0; for (const s of this.shots) if (s.on) live++; if (live > 440) return null; const s = this.shots.find(s => !s.on); if (!s) return null; v *= this.d.shot * (1 + this.loop * .04); return Object.assign(s, { on: true, x, y, vx: sin(a) * v, vy: cos(a) * v, kind, r: [.13, .10, .17, .13, .13, .12][kind] * this.k, t: 0, g: 0, wave: 0, bx: x, by: y, a, v, life: 9, grazed: false, turn: 0, acc: 0 }, o || {}); }
  near(x) { let p = this.players[0]; for (const q of this.players) if (abs(q.x - x) < abs(p.x - x)) p = q; return p; }
  aim(x, y, v = 5) { const p = this.near(x), T = hypot(p.x - x, p.y - y) / max(1, v * this.d.shot) * this.d.lead; return atan2(p.x + p.vx * T - x, p.y + p.vy * T * .5 - y); }
  fan(x, y, n, spread, v, kind, a0, o) { for (let i = 0; i < n; i++) this.shoot(x, y, a0 + (n > 1 ? (i / (n - 1) - .5) * spread : 0), v, kind, o); }
  ringOf(x, y, n, v, kind, a0 = 0, o) { for (let i = 0; i < n; i++) this.shoot(x, y, a0 + i / n * TAU, v, kind, o); }
  puff(s) { s.on = false; this.e('puff', { x: s.x, y: s.y }); } get fireK() { return this.d.fire * (1 + this.loop * .15) * (.95 + .07 * this.zoneI); }
  // ---- hazards in orbit --------------------------------------------------------------
  covered(m, b) { if (m.type === 'prism') return false; if (m.type === 'bloom') return m.open < .5; return false; }
  hitFoe(m, b) {
    if (this.covered(m, b)) { m.flash = .5; this.e('clank', { x: b.x, y: b.y }); if (this.d.habits && this.r() < .2) this.shoot(b.x, b.y, this.aim(b.x, b.y), 5, SHOT.needle); return; }
    if (m.type === 'prism') this.e('ping', { x: b.x, y: b.y }); m.hp -= b.dmg; m.flash = 1; this.chainT = max(this.chainT, 1); if (m.hp > 0) { if (m.type !== 'prism') this.e('hit', { x: b.x, y: b.y }); } else this.kill(m, b);
  }
  kill(m, b, why) {
    if (!m.on) return; const T = FOE[m.type]; m.on = false; this.stat.kills++; if (why === 'pluck') this.stat.pluck++; this.meter = min(R.bloomNeed, this.meter + (this.o.charm === 'petal' ? 1.5 : 1) * (m.type === 'ribbon' || m.type === 'thorn' ? .34 : 1)); this.addScore(T.score * (why === 'pluck' ? 3 : 1), m.x, m.y); this.e('kill', { x: m.x, y: m.y, type: m.type, r: m.r, why, vx: b ? b.vx * .1 : m.vx, vy: b ? b.vy * .1 : m.vy });
    if (m.type === 'burr' && this.scene === 'orbit') for (const s of [-1, 1]) this.spawn('thorn', m.x, m.y, { path: 'bit', vx: s * 2.6, vy: 1.2, spin: s * 6 }); if (this.scene === 'orbit') { this.oilN = (this.oilN || 0) + ({ ribbon: .3, thorn: .2 }[m.type] ?? 1); if (this.oilN >= 7) { this.oilN = 0; this.oilDrop(clamp(m.x, -this.hw + 1, this.hw - 1), m.y); } }
    if (this.d.habits && why !== 'end' && this.r() < .3) this.shoot(m.x, m.y, this.aim(m.x, m.y), 4, SHOT.petal);
  }
  addScore(v, x, y, chain = true) { if (chain) { this.chain++; this.chainT = R.chainTime; const k = min(R.chainMax, 1 + floor(this.chain / R.chainStep)); if (k > this.mult) this.e('mult', { k }); this.mult = max(this.mult, k); this.stat.bestMult = max(this.stat.bestMult, this.mult); } const s = Math.round(v * this.mult * this.d.bonus * (1 + this.loop * .25) / 10) * 10; this.score += s; this.e('score', { s, x, y, big: !chain }); }
  seen(m) { return abs(m.x - this.cam) < this.hw - .2 && m.y < this.H - .4; }
  updateFoe(m, dt) {
    const T = FOE[m.type], ox = m.x, oy = m.y, sp = this.speed * (this.d.habits ? 1.12 : 1), H = this.H, k = this.k; m.t += dt; m.age += dt; m.flash = max(0, m.flash - dt * 7); const bi = floor(this.beat) + m.off, tick = bi !== m.last; m.last = bi; let shot = tick && T.every && bi % T.every === 0 && this.seen(m) && this.r() < .92 * this.fireK; const u = m.t * sp;
    if (m.gone) { m.y += 3.5 * dt; m.x += m.s * 2 * dt; if (m.y > H + 2) m.on = false; }
    else switch (m.path) {
      case 'fall': { const q = m.t / m.dur; m.x = m.x0 + (m.tx - m.x0) * q + m.bow * sin(q * PI) * k; m.y = H + 1 + (this.arkTop - H - 1) * (q * .65 + q * q * .35); break; }
      case 'bit': m.vy -= 3.4 * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 1 - dt * .4; break;
      case 'arc': { const q = u / 5.2; m.x = m.s * (this.hw + 1.2) * (1 - 2 * q); m.y = H * .55 + H * .36 * sin(q * PI) - q * q * H * .42; break; }
      case 'ess': case 'esr': { const q = u / 5.6, s = m.path === 'ess' ? -m.s : m.s; m.x = s * -(this.hw + 1.2) * cos(q * TAU * .75) * (1 - q * .12); m.y = H + .8 - q * H * .82 + sin(q * TAU) * .8; break; }
      case 'loop': { const q = u / 6.2, a = q * TAU * 1.5 - PI / 2; const w = min(1, q * 5); m.x = m.s * ((1 - w) * (this.hw + 1.5) + w * (this.hw * .62 - q * this.hw * .9) + cos(a) * 2.3 * w); m.y = H * .66 + sin(a) * 2.2 * k - q * q * H * .40; break; }
      case 'gap': { const q = u / 5.0, lane = [-.55, .1, .6][floor(m.i / 3) % 3]; m.x = this.px(lane + .16 * sin(u * 2.2 + m.i)) + sin(u * 1.3) * 1.2; m.y = H + 1 - q * (H - 1); break; }
      case 'weave': case 'weaver': { const s = m.path === 'weave' ? 1 : -1, q = u / 9.5, a = q * TAU * 2.1; m.x = s * m.s * (-(this.hw + 1.4) + min(1, q * 3) * (this.hw + 1.4) + sin(a) * (this.hw - 1.4) * min(1, q * 3)); m.y = H * .86 - q * H * .72 + sin(a * 2 + 1) * 1.1 * k; m.head = m.i === 0; break; }
      case 'sweep': { const a = u * .72 + m.i / m.n * TAU, w = min(1, u / 2); m.x = m.s * ((1 - w) * (this.hw + 2) + w * sin(a) * (this.hw - 1.2)); m.y = H * .73 + sin(a * 2) * 1.7 * k + (m.i % 2) * .6; if (tick && bi % T.every === 0 && this.seen(m) && this.r() < this.fireK) { this.haze('mine', { x: m.x, y: m.y - .4, vy: -1.25 * this.d.shot, warn: 2.3, life: 5, r: .3 * k }); this.e('mine', { x: m.x, y: m.y }); } shot = false; break; }
      case 'gnat': m.x = m.x0 - u * 3.6; m.y = m.cy + sin(u * 2.1 + m.i * .6) * 1.1; if (shot) { this.shoot(m.x, m.y, this.aim(m.x, m.y), 4, SHOT.needle); shot = false; } break;
      case 'latch': this.latch(m, dt, sp); shot = false; break;
      case 'hang': case 'post': { const w = 1 - Math.exp(-u * 1.7); m.x = m.cx + sin(u * .8 + m.i * 1.7) * min(1.6, this.hw / m.n * .5) * w; m.y = H + 1.5 + (m.cy - H - 1.5) * w + sin(u * 1.3 + m.i) * .28; break; }
      case 'pair': { const w = 1 - Math.exp(-u * 1.5); const sl = sin(u * .55 + m.i * 2.1) * min(1.7, this.hw / m.n * .55), peek = m.back ? sl + sin(u * 1.1 + m.i) * 1.5 : sl; m.x = m.x0 + (m.cx + peek - m.x0) * w; m.y = m.y0 + (m.cy - m.y0) * w + (m.back ? .25 : -.1) * sin(u * 1.7); break; }
      case 'wheel': { const w = min(1, u / 2.2), a = u * .62 * (m.wh % 2 ? -1 : 1) + m.i / m.n * TAU, r = (m.type === 'prism' || m.wh === 0 ? min(4.6, this.hw * .5) : min(2.4, this.hw * .3)); m.x = cos(a) * r * w + sin(u * .3) * this.hw * .25; m.y = H + 2 + (H * .70 - H - 2) * w + sin(a) * r * .55 * w; break; } }
    m.vx = (m.x - ox) / dt; m.vy = (m.y - oy) / dt; m.ang += m.spin * dt; if (abs(m.vx) > .3) m.face = sign(m.vx);
    if (m.type === 'bloom') { const q = ((this.beat + m.off) % 8 + 8) % 8; const o = q < (this.d.habits ? 3.5 : 4.5) ? 1 : 0; m.open += clamp(o - m.open, -dt * 6, dt * 6); if (tick && o && this.seen(m) && this.r() < this.fireK * 1.05) { this.ringOf(m.x, m.y, this.zoneI > 3 ? 7 : 6, 3.0, SHOT.hail, this.beat * .52 + m.i); this.e('eshot', { x: m.x }); } shot = false; }
    if (m.type === 'sconce' && tick && bi % 8 === 0 && this.seen(m) && m.age > 1.6) { this.haze('beam', { src: m, x: m.x, y: m.y, a: 0, w: .7 * k, dur: .9, life: 3, warn: 1.0 * this.d.warn }); this.e('beamwarn', { x: m.x }); }
    if (shot) this.foeFire(m);
    for (const p of this.players) if (p.inv <= 0 && hypot(m.x - p.x, m.y - p.y) < m.r * .75 + R.hitR * k) { this.hurt(p); if (T.hp < 3) this.kill(m, null, 'end'); }
    if (this.scene === 'ground') { if (m.x < this.cam - this.hw - 3) m.on = false; return; }
    if (m.on && m.y < this.arkTop + m.r * .4 && abs(m.x) < this.arkW && m.path !== 'latch') { m.on = false; this.hurtArk(T.ark, m.x, m.y); this.e('kill', { x: m.x, y: m.y, type: m.type, r: m.r, why: 'ark', vx: 0, vy: 0 }); }
    if (m.y < -1.5 || abs(m.x) > this.hw + 3 && m.age > 2) m.on = false; if (this.phase === 'wave' && m.age * this.bpm / 60 > 34 && ['hang', 'post', 'pair', 'wheel', 'sweep'].includes(m.path)) { if (this.d.habits) { m.path = 'fall'; m.t = 0; m.x0 = m.x; m.bow = 0; m.tx = clamp(m.x, -this.arkW, this.arkW) * .8; m.dur = 3; } else m.gone = true; }
  }
  latch(m, dt, sp) { if (m.st !== 'on') { const q = min(1, m.t / m.dur); const e = q * q * (3 - 2 * q); m.x = m.x0 + (m.tx - m.x0) * e; m.y = m.y0 + (this.arkTop + .1 - m.y0) * e + sin(q * PI) * 2.2; if (q >= 1) { m.st = 'on'; m.t = 0; this.e('latch', { x: m.x, y: m.y }); this.say('limpet2'); } } else { m.x = m.tx; m.y = this.arkTop + .12 + .05 * sin(m.t * 9); if (this.o.mode !== 'attack') this.burn(R.leech * dt * this.d.ark); if (floor(m.t * 1.6) !== floor((m.t - dt) * 1.6)) this.e('suck', { x: m.x, y: m.y }); } }
  foeFire(m) {
    const a = this.aim(m.x, m.y), z = this.zoneI + this.loop; if (m.type === 'dart') { if (m.i % 2 === 0) this.shoot(m.x, m.y, a, 4.8, SHOT.needle); else return; }
    else if (m.type === 'jelly') this.ringOf(m.x, m.y - .2, z > 2 ? 10 : 8, 2.6, SHOT.ring, m.ph);
    else if (m.type === 'lancer') { if (this.scene === 'orbit') this.fan(m.x, m.y - .4, z > 2 ? 4 : 3, .34, 5.4, SHOT.needle, this.aim(m.x, m.y, 5.4)); }
    else if (m.type === 'ribbon') { if (!m.head && m.i % 3) return; this.shoot(m.x, m.y, a, 3.6, SHOT.petal, { wave: .5 }); } else return; this.e('eshot', { x: m.x, k: m.type === 'lancer' ? 1 : 0 });
  }
  // ---- oil, the only life there is -------------------------------------------------------
  burn(n) { if (this.over || this.ending || this.o.god) return; this.oil = max(0, this.oil - n); if (this.oil < this.oilMax * .25 && !this.lowSaid) { this.lowSaid = true; this.say('low', false); this.e('low'); } if (this.oil > this.oilMax * .4) this.lowSaid = false; if (this.oil <= 0) { if (this.o.mode === 'attack') { this.oil = this.oilMax * .5; this.score = max(0, this.score - 3000); this.e('refill'); return; } this.over = true; this.set('over'); this.e('over', {}); } }
  gain(n, x, y) { this.oil = min(this.oilMax, this.oil + n); this.e('oil', { n, x, y }); }
  hurtArk(n, x, y) { if (this.over || this.ending || !n) return; this.stat.arkHits++; this.e('arkhit', { x, y }); this.say('ark'); this.burn(n * this.d.ark); }
  hurt(p) { if (p.inv > 0 || this.over || this.ending) return; this.stat.hits++; p.inv = R.invuln; this.bossHurt = true; this.chain = 0; this.mult = 1; p.lvl = max(1, p.lvl - 1); this.freeze = .1; this.e('hurt', { x: p.x, y: p.y, p: p.id }); for (const s of this.shots) if (s.on && hypot(s.x - p.x, s.y - p.y) < 4) this.puff(s); this.burn(this.d.hit); this.say('hurt'); }
  carryOn() { this.continues--; this.used++; this.oil = this.oilMax; this.over = false; this.score = 0; this.chain = 0; this.mult = 1; for (const p of this.players) { p.inv = 3; p.lvl = max(2, p.lvl); } for (const s of this.shots) s.on = false; for (const m of this.foes) if (m.on && m.st === 'on') m.on = false; this.set(this.res ? 'rescue' : this.boss ? 'boss' : 'wave'); if (this.res) this.res.front = min(this.res.front, this.players[0].x - 14); this.e('carry'); this.drop(this.cam, this.H + .8); }
  // ---- the skiff ------------------------------------------------------------------
  get yLo() { return this.scene === 'ground' ? this.res.lowAt(this.cam) : this.arkTop + .95 * this.k; } get yHi() { return this.scene === 'ground' ? this.H - 1.35 * this.k : this.H * .72; }
  updatePlayer(p, dt) {
    const i = p.in, g = this.scene === 'ground', lim = this.hw - .8 * this.k; let lo = this.cam - lim, hi = this.cam + lim; if (g) { lo = max(this.res.x0, lo); hi = min(this.res.w, hi); } const ox = p.x, oy = p.y; if (this.players.length > 1) { const q = this.players[1 - p.id]; if (p.x < q.x) hi = min(hi, q.x - 1.1 * this.k); else lo = max(lo, q.x + 1.1 * this.k); }
    const slow = i.slow ? R.slow : 1; let mx = 0, my = 0; if (i.tx !== null && i.tx !== undefined) { const M = R.drag * (g ? .5 : 1) * dt; mx = clamp(clamp(i.tx, lo, hi) - p.x, -M, M); if (i.ty !== null && i.ty !== undefined) my = clamp(i.ty - p.y, -M, M); } else { let x = i.x, y = i.y || 0; const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } const v = R.move * (g ? 1.15 : 1); mx = x * v * slow * dt; my = y * v * slow * dt; }
    p.x = clamp(p.x + mx + this.gust * dt, lo, max(lo, hi)); const yl = g ? this.res.lowAt(p.x) : this.yLo, yh = g ? min(this.yHi, this.res.roofAt(p.x) - .75 * this.k) : this.yHi; p.y = clamp(p.y + my, yl, max(yl, yh)); p.vx = (p.x - ox) / dt; p.vy = (p.y - oy) / dt; p.roll += (clamp(-p.vx * .024, -.22, .22) - p.roll) * min(1, dt * 14); p.inv = max(0, p.inv - dt); p.recoil = max(0, p.recoil - dt * 9); p.fireT -= dt;
    const can = !['intro', 'over', 'toGround', 'toOrbit'].includes(this.phase) && !this.ending; const fl = g ? this.res.floorAt(p.x) + .34 : max(this.arkTop - .2, p.y - R.reach * this.k), want = i.lower && can ? max(0, p.y - .55 * this.k - fl) : 0; const L0 = p.L; p.L = want > p.L ? min(want, p.L + R.drop * dt) : max(want, p.L - (g ? R.lift : 16) * dt); if (g && p.L > max(0, p.y - .55 * this.k - fl)) p.L = max(0, p.y - .55 * this.k - fl); p.bx = p.x; p.by = p.y - .55 * this.k - p.L; if (L0 < .01 && p.L > 0) this.e('lower', { x: p.x }); if (L0 > .3 && p.L <= .3 && !i.lower) this.e('dock', { x: p.x });
    if (i.fire && p.fireT <= 0 && can) this.fire(p); if (i.bloom && !p.bloomed && can) this.bloom(p); p.bloomed = i.bloom;
  }
  get bloomOn() { return this.zoneI >= 3 || this.loop > 0 || this.o.charm === 'petal'; }
  bloom(p) { if (!this.bloomOn || this.meter < R.bloomNeed) return; this.meter = 0; this.stat.blooms++; this.slowmo = .5; let n = 0; for (const s of this.shots) if (s.on) { n++; s.on = false; this.e('petal', { x: s.x, y: s.y }); } this.e('bloom', { x: p.x, y: p.y }); this.gain(min(16, 4 + n * .25), p.x, p.y); for (const h of this.haz) if (h.on && h.kind !== 'pillar') h.on = false; for (const m of this.foes) if (m.on) { m.hp -= 5; m.flash = 1; if (m.hp <= 0) this.kill(m, null, 'bloom'); } this.boss?.blast(24); this.res?.calmAll(6); for (const q of this.players) q.inv = max(q.inv, 1.2); }
  updateBolts(dt) {
    const up = this.scene === 'orbit'; for (const b of this.bolts) if (b.on) {
      b.t += dt; if (b.kind === 'tendril' && b.t < .9) { let best = null, bd = 42; const see = m => { const dx = m.x - b.x, dy = m.y - b.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = m; } }; for (const m of this.foes) if (m.on) see(m); if (this.boss) for (const q of this.boss.parts) if (q.on && !q.shield) see(q); if (best) { const a = atan2(best.x - b.x, best.y - b.y); let d = ((a - b.a + PI * 5) % TAU) - PI; b.a += clamp(d, -dt * 5, dt * 5); const v = hypot(b.vx, b.vy); b.vx = sin(b.a) * v; b.vy = cos(b.a) * v; } }
      b.x += b.vx * dt; b.y += b.vy * dt; if (abs(b.x - this.cam) > this.hw + 2 || b.y > this.H + 1 || b.y < -1) { b.on = false; continue; } let dead = false;
      if (!up) { const g = this.res.floorAt(b.x); if (b.y < g) { b.on = false; if (g > -1) this.e('dirt', { x: b.x, y: g }); continue; } if (this.res.hitBy(b)) { b.on = false; continue; } }
      for (const m of this.foes) if (m.on && m !== b.hit && hypot(b.x - m.x, b.y - m.y) < m.r + b.r) { this.hitFoe(m, b); if (b.pierce > 0 && !m.on) { b.pierce--; b.hit = m; } else dead = true; break; }
      if (!dead) for (const h of this.haz) if (h.on && (h.kind === 'mine' || h.kind === 'rock' || h.kind === 'crate') && hypot(b.x - h.x, b.y - h.y) < h.r + b.r) { dead = true; h.hp -= b.dmg; if (h.hp <= 0) { h.on = false; this.e('crumble', { x: h.x, y: h.y }); this.addScore(60, h.x, h.y); if (h.gift) this.oilDrop(h.x, h.y); } else this.e('hit', { x: b.x, y: b.y }); break; }
      if (!dead && this.boss && this.boss.collide(b)) dead = true; if (dead) b.on = false;
    }
  }
  updateShots(dt) {
    const g = this.scene === 'ground'; for (const s of this.shots) if (s.on) {
      s.t += dt; if (s.g) s.vy -= s.g * dt; if (s.acc) { const q = 1 + s.acc * dt; s.vx *= q; s.vy *= q; } if (s.turn) { const c = cos(s.turn * dt), n = sin(s.turn * dt), vx = s.vx * c + s.vy * n; s.vy = -s.vx * n + s.vy * c; s.vx = vx; } if (s.wave) { s.bx += s.vx * dt; s.by += s.vy * dt; s.x = s.bx + sin(s.t * 3.4) * s.wave; s.y = s.by; } else { s.x += s.vx * dt; s.y += s.vy * dt; } s.a = atan2(s.vx, s.vy);
      if (s.t > s.life || abs(s.x - this.cam) > this.hw + 2 || s.y > this.H + 2 || s.y < -.6) { s.on = false; continue; } if (g ? s.vy < 0 && s.y < this.res.floorAt(s.x) : abs(s.x) < this.arkW && s.y < this.arkTop) { s.on = false; this.e('fizz', { x: s.x, y: s.y }); continue; } // the hull shrugs off shots; only rocks and leeches hurt it
      for (const p of this.players) { const d = hypot(s.x - p.x, s.y - p.y); if (d < s.r + R.hitR * this.k) { if (p.inv <= 0) { s.on = false; this.hurt(p); } } else if (!s.grazed && d < .75 * this.k && p.inv <= 0) { s.grazed = true; this.stat.graze++; this.chainT = max(this.chainT, .8); this.score += 10 * this.mult; this.e('graze', { x: s.x, y: s.y }); } }
    }
  }
  updateHaz(dt) {
    const k = this.k; for (const h of this.haz) if (h.on) {
      h.t += dt; if (h.kind === 'mine') { h.x += h.vx * dt; h.y += h.vy * dt; h.vy *= 1 - dt * .5; if (h.t > h.warn) { h.on = false; this.ringOf(h.x, h.y, 6, 3.1, SHOT.petal, h.ph); this.e('minepop', { x: h.x, y: h.y }); } for (const p of this.players) if (hypot(p.x - h.x, p.y - h.y) < h.r + R.hitR * k) { this.hurt(p); h.on = false; } }
      else if (h.kind === 'rock' || h.kind === 'crate') { h.vy -= (h.g || 0) * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.a += (h.va || 1) * dt; const fl = this.scene === 'ground' ? this.res.floorAt(h.x) : -9; if (h.y < fl + h.r * .4) { h.on = false; this.e('burst', { x: h.x, y: fl }); if (this.scene === 'ground') this.res.scare(h.x); } else if (this.scene === 'orbit' && h.kind === 'rock' && h.y < this.arkTop && abs(h.x) < this.arkW) { h.on = false; this.hurtArk(4, h.x, h.y); } else if (abs(h.x - this.cam) > this.hw + 4 && h.t > 1) h.on = false; for (const p of this.players) if (hypot(p.x - h.x, p.y - h.y) < h.r * .8 + R.hitR * k) { this.hurt(p); h.on = false; } }
      else if (h.kind === 'pillar') { h.x += h.vx * dt; const on = h.t > h.warn && h.t < h.warn + h.dur; if (on && !h.hot) { h.hot = true; this.e(h.ev || 'geyser', { x: h.x, y: h.y }); } if (on) { const top = h.h !== undefined ? h.y + h.h * min(1, (h.t - h.warn) * 5) : 99; for (const p of this.players) { if (abs(p.x - h.x) < h.w * .5 + .1 && p.y - .3 < top) this.hurt(p); if (p.L > .6 && abs(p.bx - h.x) < h.w * .5 + .2 && p.by < top) this.res?.shake(p); } } if (h.t > h.warn + h.dur) h.on = false; }
      else if (h.kind === 'beam') { if (h.src) { if (h.src.on === false) { h.on = false; continue; } h.x = h.src.x; h.y = h.src.y; } if (h.t > h.warn) h.a += h.va * dt; const on = h.t > h.warn && h.t < h.warn + h.dur; if (on && !h.hot) { h.hot = true; this.e('beam', { x: h.x }); } const A = h.a + PI; if (on) for (const p of this.players) { const dx = p.x - h.x, dy = p.y - h.y, al = dx * sin(A) + dy * cos(A), pe = abs(dx * cos(A) - dy * sin(A)); if (al > 0 && pe < h.w * .5 + R.hitR * .6) this.hurt(p); } if (h.t > h.warn + h.dur) h.on = false; }
      else if (h.kind === 'bar') { h.x += h.vx * dt; h.y += h.vy * dt; h.a += h.va * dt; if (h.t > h.life) h.on = false; }
      if (h.t > h.life + 8) h.on = false;
    }
  }
  updatePicks(dt) {
    const g = this.scene === 'ground', wide = this.o.charm === 'basket' ? 1.35 : 1; for (const p of this.picks) if (p.on) {
      p.t += dt; if (p.kind === 'pod' && p.cyc && floor(p.t / 1.3) !== floor((p.t - dt) / 1.3)) p.arm = LET[(LET.indexOf(p.arm) + 1) % 3]; if (!p.hang) { p.y += p.vy * dt; p.x += sin(p.t * 1.7) * .5 * dt; if (g) p.y = max(p.y, this.res.floorAt(p.x) + .5); }
      const m = this.near(p.x); if (this.o.charm === 'magnet' && !p.hang) { p.x += clamp(m.x - p.x, -2.4 * dt, 2.4 * dt); if (abs(p.y - m.y) < 5) p.y += clamp(m.y - p.y, -2 * dt, 2 * dt); }
      for (const q of this.players) if (p.on && (hypot(p.x - q.x, p.y - q.y) < .95 * this.k || q.L > .2 && abs(p.x - q.bx) < .95 * this.k * wide && p.y > q.by - .6 && p.y < q.y)) { p.on = false; if (p.kind === 'oil') { this.stat.oil++; this.gain(p.amt, p.x, p.y); this.addScore(50, p.x, p.y, false); this.meter = min(R.bloomNeed, this.meter + .5); } else { if (q.arm === p.arm) q.lvl = min(4, q.lvl + 1); else { q.arm = p.arm; q.lvl = max(2, q.lvl); } this.stat.pods++; this.e('pod', { x: q.x, y: q.y, arm: p.arm, lvl: q.lvl }); } }
      if (p.y < (g ? -9 : -1)) { p.on = false; if (p.kind === 'oil') this.e('spill', { x: p.x }); }
    }
    if (!g) for (const q of this.players) if (q.L > .4) for (const m of this.foes) if (m.on && m.type === 'limpet' && m.st === 'on' && hypot(m.x - q.bx, m.y - q.by) < 1.0 * this.k * wide) { this.e('pluck', { x: m.x, y: m.y }); this.kill(m, null, 'pluck'); }
  }
  // ---- one step -------------------------------------------------------------------------
  step(dt) {
    if (this.freeze > 0) { this.freeze -= dt; return; } if (this.slowmo > 0) { this.slowmo -= dt; dt *= .35; } if (this.over && this.phase === 'over') return; this.time += dt; this.phaseT += dt; this.beat += dt * this.bpm / 60 + (this.pull || 0) * dt; if (this.o.mode === 'rush' && this.phase === 'boss') this.rushT += dt;
    if (this.chainT > 0) { this.chainT -= dt * (this.phase === 'rescue' ? .5 : 1); if (this.chainT <= 0 && this.phase !== 'gap' && this.phase !== 'warn') { if (this.mult > 1) this.e('chainBreak'); this.chain = 0; this.mult = 1; } }
    for (const p of this.players) this.updatePlayer(p, dt); for (const m of this.foes) if (m.on) this.updateFoe(m, dt); if (this.res) { this.res.step(dt); if (!this.res) return; } this.updateBolts(dt); this.updateShots(dt); this.updateHaz(dt); this.updatePicks(dt); this.gust *= 1 - min(1, dt * 3);
    const live = () => { let n = 0; for (const m of this.foes) if (m.on) n++; return n; };
    if (this.o.mode === 'attack') { this.attackT -= dt; if (this.attackT <= 0 && !this.ending) { this.ending = true; this.e('attackEnd'); return; } }
    switch (this.phase) {
      case 'intro': if (this.phaseT > (this.o.mode === 'rush' ? 1 : 1.9)) { if (this.o.mode === 'rush') { this.waveI = 7; this.landed = 2; this.miniDone = true; this.warn(MINI[this.zone], true); } else this.nextWave(); } break;
      case 'wave': while (this.queue.length && this.queue[0].b <= this.beat) this.enter(this.queue.shift()); if (this.podAt && this.beat > this.podAt) { this.podAt = 0; this.drop(this.px(this.r() * 1.2 - .6), this.H + .8); } if (!this.queue.length && !live()) { this.set('gap'); if (this.phaseT < 99) this.e('waveClear', { x: 0 }); } else if (this.o.mode === 'attack' && !this.queue.length && live() < 3) this.nextWave(); break;
      case 'gap': if (this.phaseT > .9) this.nextWave(); break;
      case 'warn': if (this.phaseT > 2.5) { this.bossHurt = false; this.boss = makeBoss(this, this.pending, BOSS_HP[this.pending] * this.d.hp * (1 + this.loop * .2) * (this.o.players > 1 ? 1.5 : 1)); this.set('boss'); this.e('boss', { id: this.pending, mini: this.mini }); this.drop(this.px(.4), this.H + 1); } break;
      case 'boss': { const b = this.boss; b.step(dt); if (this.beat - this.lastDrop > R.supplyBeats * .6) this.drop(this.px(this.r() * 1.4 - .7), this.H + .8); if (floor(this.beat / 22) !== floor((this.beat - dt * this.bpm / 60) / 22)) this.oilDrop(this.px(this.r() * 1.5 - .75), this.H + .5); if (b.dead && b.deadT > (this.mini ? 1.6 : 2.6)) this.bossDown(); break; }
      case 'after': if (this.phaseT > 2.2) this.nextZone(); break;
    }
    if (this.phase === 'wave' && this.beat - this.lastDrop > R.supplyBeats * this.d.supply) this.drop(this.px(this.r() * 1.4 - .7), this.H + .8);
  }
  bossDown() {
    const id = this.boss.id; this.stat.boss[id] = (this.stat.boss[id] || 0) + 1; if (!this.bossHurt) { this.stat.neat++; this.addScore(8000, 0, 8, false); this.e('perfect'); } this.boss = null; for (const m of this.foes) if (m.on) this.kill(m, null, 'end'); for (const s of this.shots) if (s.on) this.puff(s); for (const h of this.haz) h.on = false; this.gain(this.mini ? 10 : 25, 0, 6); this.e('bossDown', { id, mini: this.mini });
    if (this.o.mode === 'rush') { if (this.mini) { this.warn(BOSS[this.zone], false); return; } if (this.zoneI === 4) { this.finish(true); return; } this.set('after'); return; } if (this.mini) { this.set('gap'); return; } if (this.stat.arkHits === this.arkHit0) this.stat.dryZones++; this.set('after'); this.say(this.zone + '_done', false);
  }
  nextZone() { if (this.zoneI === 4) { if (this.o.mode === 'story') { this.finish(false); return; } this.zoneI = 0; this.loop++; } else { if (this.o.practice) { this.finish(false); return; } this.zoneI++; } this.startZone(); }
  finish(rush) { if (this.ending) return; this.ending = true; this.won = true; this.set('won'); this.e('win', { rush }); }
}
