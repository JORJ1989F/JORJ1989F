// Lightning Rod rules. No drawing and no sound here, so robots can play it without a screen.
// Produced by Jack Orville Rose Jr
import { ZONES, RULES as R, DIFF, FOE, WAVES, MINI, BOSS, BOSS_HP } from '../data/tables.js';
import { makeBoss } from './bosses.js';
export const STEP = 1 / 120;
const { sin, cos, PI, abs, min, max, floor, hypot, atan2, sqrt, sign } = Math; const TAU = PI * 2; const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const SHOT = { bead: 0, needle: 1, ring: 2, petal: 3, hail: 4, glint: 5 }; const LET = ['wide', 'strong', 'homing'];
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pool = n => Array.from({ length: n }, () => ({ on: false }));
export class World {
  constructor(o) {
    this.o = Object.assign({ mode: 'story', zone: 0, diff: 'normal', players: 1, tip: 'clear', charm: 'none', seed: 1, loop: 0, W: 20, H: 14.4, railY: 1.45, scale: 1, bpm: () => 100, continues: 3 }, o);
    this.r = rng(this.o.seed); this.d = DIFF[this.o.diff]; this.ev = []; this.W = this.o.W; this.H = this.o.H; this.G = this.railY = this.o.railY; this.k = this.o.scale; this.hw = this.W / 2; this.time = 0; this.beat = 0; this.pull = 0; this.score = 0; this.chain = 0; this.chainT = 0; this.mult = 1;
    this.livesMax = this.d.lives + (this.o.charm === 'patch' ? 1 : 0); this.lives = this.livesMax; this.continues = this.o.continues; this.used = 0; this.foes = pool(48); this.bolts = pool(160); this.shots = pool(460); this.picks = pool(8); this.haz = pool(40);
    this.maxLean = R.maxLean + (this.o.charm === 'gimbal' ? .14 : 0);
    this.players = Array.from({ length: this.o.players }, (_, i) => ({ id: i, x: this.o.players > 1 ? (i ? 3 : -3) : 0, y: this.H * .72, vx: 0, vy: 0, ang: i ? -.25 : .25, roll: 0, fireT: 0, inv: 1.5, tip: this.o.tip, lvl: 1, recoil: 0, in: { x: 0, y: 0, slow: false, fire: false, clap: false, tx: null, ty: null } }));
    this.stat = { kills: 0, steep: 0, long: 0, bestMult: 1, tips: 0, claps: 0, skipKills: 0, wireKills: 0, stormKills: 0, graze: 0, hits: 0, shotsFired: 0, max: {}, secret: {}, boss: {}, perfectZones: 0, coopBoss: 0 };
    this.meter = 0; this.boss = null; this.zoneI = this.o.zone; this.loop = this.o.loop; this.zoneHits = 0; this.over = false; this.won = false; this.said = {}; this.rushT = 0; this.attackT = 180; this.slowmo = 0; this.freeze = 0; this.walls = [0, 0]; this.gust = 0; this.wind = 0; this.torn = 0; this.startZone();
  }
  get zone() { return ZONES[this.zoneI]; } get speed() { return 1 + this.loop * .07; }
  e(t, d) { this.ev.push([t, d || {}]); } say(k, once = true) { if (once && this.said[k]) return; this.said[k] = 1; this.e('say', { k }); }
  px(n) { return n * (this.hw - .9 * this.k); }
  startZone() {
    this.bpm = this.o.bpm(this.zone) * this.speed; this.waveI = -1; this.zoneHits = 0; this.torn = 0; this.restDone = this.miniDone = false; this.clearAll(); this.basket = null; this.lastDrop = this.beat; const z = this.zone;
    this.pools = z === 'lake' || z === 'heart' ? [[-.78, -.34], [.30, .80]].map(p => p.map(q => q * this.hw)) : []; this.wires = z === 'rows' || (z === 'heart' && this.loop) ? [[-.92, -.06, 3.7], [.06, .92, 4.5]].map(([a, b, y]) => ({ x0: a * this.hw, x1: b * this.hw, y: this.G + y * this.k, cd: 0, hot: 0 })) : [];
    this.set('intro'); if (this.o.fromRest && !this.startedRest) { this.startedRest = true; this.waveI = 4; this.restDone = true; } this.e('zone', { zone: z, loop: this.loop });
  }
  clearAll() { for (const a of [this.foes, this.shots, this.haz, this.bolts]) for (const m of a) m.on = false; this.boss = null; this.queue = []; }
  set(p) { this.phase = p; this.phaseT = 0; this.phaseB = this.beat; }
  nextWave() {
    const L = WAVES[this.zone]; this.waveI++; if (this.o.mode === 'attack') { this.set('wave'); this.spawnWave(L[(this.waveI * 3 + 1) % 8]); return; }
    if (this.waveI === 5 && !this.restDone) { this.restDone = true; this.waveI = 4; this.set('rest'); this.e('rest'); this.say(this.zone + '_rest', false); this.drop(0, this.H + .8); return; }
    if (this.waveI === 5 && !this.miniDone) { this.waveI = 4; this.miniDone = true; this.warn(MINI[this.zone], true); return; }
    if (this.waveI >= L.length) { this.warn(BOSS[this.zone], false); return; } this.set('wave'); this.spawnWave(L[this.waveI]); if (this.waveI === 2) this.addBasket();
  }
  warn(id, mini) { this.pending = id; this.mini = mini; this.set('warn'); this.e('warn', { id, mini }); this.say(this.zone + (mini ? '_mini' : '_boss'), false); for (const s of this.shots) if (s.on) this.puff(s); }
  spawnWave(def) {
    this.def = def; this.queue = []; def.g.forEach(([type, n, path, at], gi) => { let c = n + (this.loop ? 1 : 0) + (this.o.players > 1 ? 1 : 0); if (this.W < 14 && c > 4) c = Math.ceil(c * .8); if (type === 'coil') c += c % 2; for (let i = 0; i < c; i++) this.queue.push({ b: this.beat + at + i * (path === 'march' ? 1.2 : .6), type, path, i, n: c, gi }); });
    this.queue.sort((a, b) => a.b - b.b); this.e('wave', { i: this.waveI }); if (def.teach) this.say(def.teach); if (def.drop) this.balloonAt = this.beat + 6;
  }
  spawn(type, x, o) {
    const m = this.foes.find(m => !m.on); if (!m) return null; const T = FOE[type]; Object.assign(m, { on: true, type, x, y: this.G + T.cy * this.k, base: 0, vx: 0, vy: 0, r: T.r * this.k, hp: Math.ceil(T.hp * this.d.hp), st: 'walk', t: 0, age: 0, i: 0, n: 1, path: 'patrol', cx: x, amp: 1.6, sp: 1, ph: this.r() * 6, flash: 0, tele: 0, open: 1, face: 1, mate: null, last: -1, wild: 0, up: 0, ang: 0, off: floor(this.r() * 8), walk: 0, from: x }, o || {}); return m;
  }
  enter(q) {
    const s = q.i % 2 ? 1 : -1, slot = this.px(q.n > 1 ? (q.i + .5) / q.n * 1.8 - .9 : 0), out = this.hw + 1.4; let m;
    if (q.type === 'kite') m = this.spawn('kite', s * out, { path: 'eight', i: q.i, n: q.n, y: this.G + 4, anc: slot });
    else if (q.type === 'auger') m = this.spawn('auger', slot, { path: 'dig', st: 'dig', t: -q.i * .5, i: q.i, n: q.n });
    else if (q.path === 'pairs') { const p = floor(q.i / 2), c = this.px(((p + .5) / (q.n / 2)) * 1.9 - .95), w = min(1.75, this.hw / q.n * 1.2); m = this.spawn('coil', s * out, { path: 'to', cx: c + (q.i % 2 ? w : -w), i: q.i, n: q.n }); if (m) { if (q.i % 2 && this.lastCoil?.on) { m.mate = this.lastCoil; this.lastCoil.mate = m; } this.lastCoil = m; } }
    else m = this.spawn(q.type, q.path === 'march' ? (floor(this.waveI) % 2 ? 1 : -1) * out : (slot > 0 ? 1 : -1) * out, { path: q.path, cx: slot, i: q.i, n: q.n, dir: floor(this.waveI) % 2 ? -1 : 1 });
    if (m && q.i % 3 === 0) this.e('entry', { x: m.x, type: q.type });
  }
  haze(kind, o) { const h = this.haz.find(h => !h.on); if (!h) return null; return Object.assign(h, { on: true, kind, x: 0, y: 0, vx: 0, vy: 0, t: 0, w: 1, r: .5, a: 0, life: 9, hot: false, ph: this.r() * 6, warn: R.warn * this.d.warn, x0: 0, x1: 0 }, o); }
  addBasket() { if (this.stat.secret[this.zone] && this.o.mode !== 'story') return; const s = { lake: .93, rows: -.94, dust: .9, night: -.92, heart: .95 }[this.zone]; this.basket = { x: s * this.hw, y: this.G + .35, hp: 3, flash: 0 }; }
  drop(x, y, tip) { const p = this.picks.find(p => !p.on); if (!p) return; this.lastDrop = this.beat; const cur = this.players[0].tip; const l = tip || (this.r() < .42 && cur !== 'clear' ? cur : LET[floor(this.r() * 3)]); Object.assign(p, { on: true, tip: l, x, y, vy: -1.3, t: 0, cyc: !tip }); this.say('tip'); this.e('supply', { x }); return p; }
  // ---- firing ---------------------------------------------------------------------
  tipAt(p) { const L = R.rodLen * this.k; return [p.x + sin(p.ang) * L, p.y - .62 * this.k - cos(p.ang) * L]; }
  bolt(x, y, a, kind, dmg, r, pl, o) { const b = this.bolts.find(b => !b.on); if (!b) return null; const v = R.boltSpeed * (kind === 'strong' ? .85 : 1); return Object.assign(b, { on: true, x, y, vx: sin(a) * v, vy: -cos(a) * v, a, kind, dmg, r: r * this.k, pl, t: 0, pierce: kind === 'strong' ? 3 : 0, hit: null, n: 0, x0: x, y0: y, steep: abs(a) > R.steep, sx: x, sy: y }, o || {}); }
  fire(p) {
    const [x, y] = this.tipAt(p), l = p.lvl; let a = p.ang, rate = R.fireRate; // a very small nudge toward what you are nearly aiming at
    let best = null, bd = R.assist * this.d.assist; const see = q => { const da = abs(atan2(q.x - x, y - q.y) - a); if (da < bd && q.y < y) { bd = da; best = q; } }; for (const m of this.foes) if (m.on && m.st !== 'dig' && !this.blocked(m, a, 0)) see(m); if (this.boss) for (const q of this.boss.parts) if (q.on && !q.shield) see(q); if (best) a = atan2(best.x - x, y - best.y);
    if (p.tip === 'clear') { const n = [1, 1, 2, 2][l - 1]; rate = [8, 10, 9, 11][l - 1]; for (let i = 0; i < n; i++) this.bolt(x + (i - (n - 1) / 2) * .26 * cos(a), y + (i - (n - 1) / 2) * .26 * sin(a), a, 'clear', 1, .15, p); }
    if (p.tip === 'wide') { const n = [3, 4, 5, 7][l - 1]; rate = [6, 6.5, 7, 7][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, a + (i - (n - 1) / 2) * [.17, .15, .13, .11][l - 1], 'wide', .6, .13, p); }
    if (p.tip === 'strong') { rate = [3.4, 3.8, 4.2, 4.6][l - 1]; this.bolt(x, y, a, 'strong', [2.1, 2.7, 3.3, 4.1][l - 1], [.24, .28, .33, .38][l - 1], p); }
    if (p.tip === 'homing') { const n = [2, 2, 3, 4][l - 1]; rate = [5, 6, 6, 6.5][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, a + (i - (n - 1) / 2) * .30, 'homing', .75, .14, p); }
    p.fireT = 1 / rate; p.recoil = 1; this.stat.shotsFired++; this.e('fire', { tip: p.tip, x, y, a, p: p.id });
  }
  // up is angle 0 for them, down is 0 for us
  shoot(x, y, a, v, kind = 0, o) { let live = 0; for (const s of this.shots) if (s.on) live++; if (live > 420) return null; const s = this.shots.find(s => !s.on); if (!s) return null; v *= this.d.shot * (1 + this.loop * .04); return Object.assign(s, { on: true, x, y, vx: sin(a) * v, vy: cos(a) * v, kind, r: [.13, .10, .17, .13, .13, .12][kind] * this.k, t: 0, g: 0, wave: 0, bx: x, by: y, a, v, life: 8, grazed: false, turn: 0 }, o || {}); }
  near(x) { let p = this.players[0]; for (const q of this.players) if (abs(q.x - x) < abs(p.x - x)) p = q; return p; }
  aim(x, y, v = 5) { const p = this.near(x), T = hypot(p.x - x, p.y - y) / max(1, v * this.d.shot) * this.d.lead; return atan2(clamp(p.x + p.vx * T, -this.hw, this.hw) - x, p.y + p.vy * T * .5 - y); }
  fan(x, y, n, spread, v, kind, a0, o) { for (let i = 0; i < n; i++) this.shoot(x, y, a0 + (n > 1 ? (i / (n - 1) - .5) * spread : 0), v, kind, o); }
  puff(s) { s.on = false; this.e('puff', { x: s.x, y: s.y }); } get fireK() { return this.d.fire * (1 + this.loop * .15) * (.95 + .07 * this.zoneI); }
  // ---- towers ---------------------------------------------------------------------
  blocked(m, a, n) { if (n > 0) return false; if (m.type === 'brolly') return m.open < .5 && abs(a) < R.steep; if (m.type === 'mirror') return m.open < .5 && abs(a) < .74; if (m.type === 'spinner') return m.open < .5; return false; }
  hitFoe(m, b) {
    if (m.st === 'dig') return false; if (this.blocked(m, b.a, b.n)) { m.flash = .5; this.e(m.type === 'mirror' ? 'ping' : 'clank', { x: b.x, y: b.y }); if (m.type === 'mirror' && this.r() < .45) this.shoot(b.x, b.y, -b.a + (this.r() - .5) * .3, 5, SHOT.glint); if (this.d.habits && m.type === 'brolly' && this.r() < .2) this.shoot(b.x, b.y, this.aim(b.x, b.y), 5, SHOT.needle); return true; }
    this.credit(b); m.hp -= b.dmg; m.flash = 1; this.chainT = max(this.chainT, 1); if (m.hp > 0) this.e('hit', { x: b.x, y: b.y }); else this.kill(m, b); return true;
  }
  credit(b) { if (b.done) return; b.done = true; const d = hypot(b.x - b.x0, b.y - b.y0); if (b.steep) { this.stat.steep++; if (d > 9 * this.k) { this.stat.long++; this.e('long', { x: b.x, y: b.y }); if (this.stat.long === 3) this.say('long'); } } }
  kill(m, b, why) {
    if (!m.on) return; const T = FOE[m.type]; m.on = false; this.stat.kills++; if (b?.n) this.stat.skipKills++; if (why === 'wire') this.stat.wireKills++; if (why === 'storm') this.stat.stormKills++; const far = b ? hypot(b.x - b.x0, b.y - b.y0) : 0; const bonus = (b?.steep ? 1.5 : 1) * (b?.n ? 2 : 1) * (far > 9 * this.k && b.steep ? 1.4 : 1) * (why === 'wire' || why === 'storm' ? 1.5 : 1);
    this.meter = min(R.clapNeed, this.meter + (this.o.charm === 'jar' ? 1.5 : 1)); this.addScore(T.score * bonus, m.x, m.y); this.e('kill', { x: m.x, y: m.y, type: m.type, r: m.r, why, vx: b ? b.vx * .1 : m.vx, skip: b?.n }); if (m.mate?.on) { m.mate.wild = 1; m.mate.mate = null; }
    if (this.d.habits && why !== 'end' && this.r() < .35) this.shoot(m.x, m.y, this.aim(m.x, m.y), 4, SHOT.petal);
  }
  addScore(v, x, y, chain = true) { if (chain) { this.chain++; this.chainT = R.chainTime + (this.o.charm === 'bell' ? 1 : 0); const k = min(R.chainMax, 1 + floor(this.chain / R.chainStep)); if (k > this.mult) this.e('mult', { k }); this.mult = k; this.stat.bestMult = max(this.stat.bestMult, k); } const s = Math.round(v * this.mult * this.d.bonus * (1 + this.loop * .25) / 10) * 10; this.score += s; if (chain) this.e('score', { s, x, y }); }
  updateFoe(m, dt) {
    const T = FOE[m.type], g = this.G + T.cy * this.k, ox = m.x, oy = m.y, sp = this.speed * (this.d.habits ? 1.15 : 1); m.t += dt; m.age += dt; m.flash = max(0, m.flash - dt * 7); const bi = floor(this.beat) + m.off, tick = bi !== m.last; m.last = bi; const every = m.wild ? 3 : T.every; let shot = tick && T.every && this.seen(m) && bi % every === 0 && this.r() < .92 * this.fireK;
    if (m.path === 'march') { m.x += m.dir * 2.1 * sp * dt * (.6 + .4 * abs(sin(m.t * 2.2))); if (m.x * m.dir > this.hw - .7 && m.age > 2) m.dir *= -1; }
    else if (m.path === 'patrol') { const a = min(2.4, this.hw * .3); const tx = clamp(m.cx + sin(m.t * .75 * sp + m.ph) * a, -this.hw + .7, this.hw - .7); m.x += clamp(tx - m.x, -3.6 * dt * sp, 3.6 * dt * sp); }
    else if (m.path === 'spread' || m.path === 'to') m.x += clamp(m.cx + (m.path === 'to' ? 0 : sin(m.t * .5 + m.ph) * .5) - m.x, -4 * dt, 4 * dt);
    else if (m.path === 'hop') { // springs from spot to spot in arcs
      if (m.up <= 0) { m.wait = (m.wait ?? .3) - dt; m.y = g; if (m.wait <= 0) { m.up = 1; m.from = m.x; const far = abs(m.x) > this.hw; m.to = far ? this.px(sign(m.x) * (.3 + .55 * this.r())) : clamp(m.x + (this.r() < .5 ? -1 : 1) * (1.6 + 2.4 * this.r()), -this.hw + .8, this.hw - .8); m.dur = .85 / sp; m.hh = (1.6 + 1.5 * this.r()) * this.k; m.fired = false; this.e('hop', { x: m.x }); } }
      else { m.up -= dt / m.dur; const q = 1 - max(0, m.up); m.x = m.from + (m.to - m.from) * q; m.y = g + 4 * m.hh * q * (1 - q); if (!m.fired && q > .5) { m.fired = true; if (this.seen(m) && this.r() < .8 * this.fireK) { this.fan(m.x, m.y, 2, .5, 4, SHOT.petal, this.aim(m.x, m.y, 4)); this.e('eshot', { x: m.x }); } } if (m.up <= 0) { m.wait = .45 + this.r() * .6; m.y = g; this.e('land', { x: m.x }); } } shot = false;
    } else if (m.path === 'eight') { const a = m.t * 1.0 * sp + m.i / m.n * TAU, k = min(1, m.age / 2.4), cy = this.G + (3.3 + .5 * sin(m.i * 2)) * this.k, tx = sin(a) * (this.hw - 1.2) * .9, ty = cy + sin(a * 2) * 1.35 * this.k; m.x += (tx - m.x) * min(1, dt * (1 + 5 * k)); m.y += (ty - m.y) * min(1, dt * (1 + 5 * k)); m.ang = clamp((m.x - ox) / dt * .06, -.7, .7); m.anc += (m.x * .6 - m.anc) * dt * .5; }
    else if (m.path === 'dig') this.dig(m, dt, sp);
    if (m.type === 'brolly') { const q = ((this.beat + m.off) % 6 + 6) % 6; const o = q < (this.d.habits ? .7 : 1.3) ? 1 : 0; m.open += clamp(o - m.open, -dt * 7, dt * 7); if (shot) { this.fan(m.x, m.y + .5, 3, .55, 4.6, SHOT.needle, this.aim(m.x, m.y, 4.6)); this.e('eshot', { x: m.x, k: 1 }); } shot = false; }
    if (m.type === 'mirror') { const q = ((this.beat + m.off) % 4 + 4) % 4; m.open += clamp((q < 1.8 ? 1 : 0) - m.open, -dt * 9, dt * 9); if (shot) { this.fan(m.x, m.y + .4, 2, .2, 5.6, SHOT.glint, this.aim(m.x, m.y, 5.6)); this.e('eshot', { x: m.x, k: 1 }); } shot = false; }
    if (m.type === 'spinner') { const q = ((this.beat + m.off) % 8 + 8) % 8; const o = q < 4.5 ? 1 : 0; m.open += clamp(o - m.open, -dt * 6, dt * 6); m.ang += dt * (o ? 4 : 13); if (tick && !o && this.seen(m) && this.r() < this.fireK) { const a = sin(this.beat * .9 + m.i) * 1.1; for (const s of [-1, 1]) this.shoot(m.x, m.y + .3, a * s, 3.2, SHOT.petal); this.e('eshot', { x: m.x }); } shot = false; }
    if (m.type === 'coil') { if (m.mate?.on && m.i % 2 && tick && bi % 8 === 0 && this.seen(m) && abs(m.x - m.cx) < .3 && abs(m.mate.x - m.mate.cx) < .3) { this.haze('arc', { x0: min(m.x, m.mate.x), x1: max(m.x, m.mate.x), y: m.y + .6, vy: 3.4 * this.d.shot * sp, life: 6, warn: .7 * this.d.warn }); this.e('arcwarn', { x: m.x }); } if (shot && m.wild) { this.fan(m.x, m.y + .7, 3, .8, 5, SHOT.needle, this.aim(m.x, m.y, 5)); this.e('eshot', { x: m.x, k: 1 }); } shot = false; }
    if (shot) this.foeFire(m); m.vx = (m.x - ox) / dt; m.vy = (m.y - oy) / dt; if (abs(m.vx) > .2) m.face = sign(m.vx); m.walk += abs(m.vx) * dt;
    for (const p of this.players) if (p.inv <= 0 && hypot(m.x - p.x, m.y - p.y) < m.r * .75 + R.hitR * this.k) this.hurt(p);
    if (m.age > 60 / this.bpm * 40 && this.phase === 'wave' && this.o.mode !== 'attack') { m.path = 'march'; m.type !== 'kite' && (m.y = g); m.dir = m.x > 0 ? 1 : -1; if (m.type === 'auger') m.st = 'walk'; m.x += m.dir * dt * 3; if (abs(m.x) > this.hw + 1.5) m.on = false; }
  }
  seen(m) { return abs(m.x) < this.hw - .2 && this.phase === 'wave'; }
  foeFire(m) {
    const a = this.aim(m.x, m.y), z = this.zoneI + this.loop; if (m.type === 'vane') this.fan(m.x, m.y + .6, z > 2 ? 3 : z > 0 ? 2 : 1, .3, 4.4, SHOT.bead, a);
    else if (m.type === 'bellows') { const n = 7 + (z > 2 ? 2 : 0); for (let i = 0; i < n; i++) this.shoot(m.x, m.y + .4, (i / (n - 1) - .5) * 2.5, 2.7, SHOT.ring); }
    else if (m.type === 'kite') { for (const s of [-1, 1]) this.shoot(m.x, m.y, s * .5, 3.0, SHOT.petal, { wave: s * .8 }); }
    else if (m.type === 'mortar') { const p = this.near(m.x), h = min(this.H + .4, p.y + 2.2) - m.y, g = 9, v0 = sqrt(2 * g * h); for (let i = -1; i <= 1; i++) { const T = v0 / g + sqrt(2 * max(.2, h - (p.y - m.y)) / g), vx = (p.x + i * 1.7 - m.x) / T; const s = this.shoot(m.x, m.y + .7, 0, 1, SHOT.hail, { g: g * this.d.shot ** 2, life: 6 }); if (s) { s.vx = vx * this.d.shot; s.vy = v0 * this.d.shot; } } this.e('mortar', { x: m.x, y: m.y }); return; } this.e('eshot', { x: m.x });
  }
  dig(m, dt, sp) {
    const g = this.G + FOE.auger.cy * this.k; if (m.st === 'dig') { const p = this.near(m.x); m.y = this.G - .9; if (m.t < 0) return; m.x += clamp(p.x + sin(m.i * 2.4 + m.age) * 1.8 - m.x, -4.2 * dt * sp, 4.2 * dt * sp); m.x = clamp(m.x, -this.hw + .8, this.hw - .8); if (m.t > 2.2 / sp) { m.st = 'tele'; m.t = 0; this.e('digwarn', { x: m.x }); } }
    else if (m.st === 'tele') { m.y = this.G - .9 + m.t * .8; if (m.t > R.warn * this.d.warn) { m.st = 'leap'; m.t = 0; m.from = m.x; m.to = clamp(m.x + (this.r() < .5 ? -1 : 1) * 3.4, -this.hw + .8, this.hw - .8); m.fired = false; this.e('burst', { x: m.x }); } }
    else if (m.st === 'leap') { const q = m.t / 1.5 * sp; m.x = m.from + (m.to - m.from) * q; m.y = this.G - .6 + 4 * 4.3 * this.k * q * (1 - q); m.ang = atan2(m.to - m.from, 4 * 4.3 * (1 - 2 * q)); if (!m.fired && q > .42) { m.fired = true; this.fan(m.x, m.y, 5, 1.5, 4, SHOT.bead, this.aim(m.x, m.y, 4)); this.e('eshot', { x: m.x }); } if (q >= 1) { m.st = 'dig'; m.t = 0; this.e('burst', { x: m.x }); } }
  }
  // ---- the airship ------------------------------------------------------------------
  hurt(p) { if (p.inv > 0 || this.over || this.ending) return; this.stat.hits++; p.inv = R.invuln; if (this.o.god) return; this.zoneHits++; this.chain = 0; this.mult = 1; if (this.o.mode === 'attack') this.score = max(0, this.score - 1500); else this.lives--; p.lvl = max(1, p.lvl - 1); this.freeze = .1; this.e('hurt', { x: p.x, y: p.y, lives: this.lives, p: p.id }); for (const s of this.shots) if (s.on && hypot(s.x - p.x, s.y - p.y) < 4) this.puff(s); if (this.lives === 1) this.say('last', false); else this.say('hurt'); if (this.lives <= 0 && this.o.mode !== 'attack') { this.over = true; this.set('over'); this.e('over', {}); } }
  carryOn() { this.continues--; this.used++; this.lives = this.livesMax; this.over = false; this.score = 0; this.chain = 0; this.mult = 1; for (const p of this.players) { p.inv = 3; p.lvl = max(2, p.lvl); } for (const s of this.shots) s.on = false; this.set(this.boss ? 'boss' : 'wave'); this.e('carry'); this.drop(0, this.H + .8); }
  get yLo() { return this.G + (this.H - this.G) * .40; } get yHi() { return this.H - 2.15 * this.k; }
  updatePlayer(p, dt) {
    const i = p.in, lim = this.hw - .8 * this.k; let lo = -lim + this.walls[0], hi = lim - this.walls[1]; const ox = p.x, oy = p.y; if (this.players.length > 1) { const q = this.players[1 - p.id]; if (p.x < q.x) hi = min(hi, q.x - .9 * this.k); else lo = max(lo, q.x + .9 * this.k); }
    const slow = i.slow ? R.slow : 1; let mx = 0, my = 0; if (i.tx !== null && i.tx !== undefined) { const M = R.drag * dt; mx = clamp(clamp(i.tx, lo, hi) - p.x, -M, M); if (i.ty !== null && i.ty !== undefined) my = clamp(clamp(i.ty, this.yLo, this.yHi) - p.y, -M, M); } else { let x = i.x, y = i.y || 0; const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } mx = x * R.move * slow * dt; my = y * R.move * slow * dt; }
    p.x = clamp(p.x + mx + this.gust * dt, lo, hi); p.y = clamp(p.y + my, this.yLo, this.yHi); p.ang = clamp(p.ang + mx * R.swing / this.k * (this.W < 14 ? 1.25 : 1), -this.maxLean, this.maxLean); p.vx = (p.x - ox) / dt; p.vy = (p.y - oy) / dt; p.roll += (clamp(p.vx * .022, -.26, .26) - p.roll) * min(1, dt * 14); p.inv = max(0, p.inv - dt); p.recoil = max(0, p.recoil - dt * 9); p.fireT -= dt;
    const can = this.phase !== 'intro' && this.phase !== 'over' && !this.ending; if (i.fire && p.fireT <= 0 && can) this.fire(p); if (i.clap && !p.clapped && can) this.clap(p); p.clapped = i.clap;
  }
  get clapOn() { return this.zoneI >= 3 || this.loop > 0 || this.o.charm === 'jar'; }
  clap(p) { if (!this.clapOn || this.meter < R.clapNeed) return; this.meter = 0; this.stat.claps++; this.slowmo = .5; this.e('clap', { x: p.x, y: p.y }); for (const s of this.shots) if (s.on) this.puff(s); for (const h of this.haz) if (h.kind === 'arc') h.on = false; for (const m of this.foes) if (m.on && m.st !== 'dig') { m.hp -= 4; m.flash = 1; if (m.hp <= 0) this.kill(m, null, 'clap'); } this.boss?.blast(22); for (const q of this.players) q.inv = max(q.inv, 1.2); }
  updateBolts(dt) {
    for (const b of this.bolts) if (b.on) {
      b.t += dt; if (b.kind === 'homing' && b.t < .9) { let best = null, bd = 50; const see = m => { const dx = m.x - b.x, dy = m.y - b.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = m; } }; for (const m of this.foes) if (m.on && m.st !== 'dig') see(m); if (this.boss) for (const q of this.boss.parts) if (q.on && !q.shield) see(q); if (best) { const a = atan2(best.x - b.x, b.y - best.y); let d = ((a - b.a + PI * 5) % TAU) - PI; b.a += clamp(d, -dt * 5, dt * 5); const v = hypot(b.vx, b.vy); b.vx = sin(b.a) * v; b.vy = -cos(b.a) * v; } }
      const py = b.y; b.x += b.vx * dt; b.y += b.vy * dt; if (abs(b.x) > this.hw + 2 || b.y > this.H + 1) { b.on = false; continue; }
      for (const w of this.wires) if (w.cd <= 0 && b.n === 0 && py > w.y && b.y <= w.y && b.x > w.x0 && b.x < w.x1) { w.cd = .45; w.hot = 1; b.on = false; for (const s of [-1, 1]) this.haze('surge', { x: b.x, y: w.y, vx: s * 15, wire: w, life: 2, dmg: b.dmg + 1, seen: [] }); this.e('surge', { x: b.x, y: w.y }); break; } if (!b.on) continue;
      if (b.y < this.G) { if (b.vy < 0 && b.n < 1 && this.pools.some(q => b.x > q[0] && b.x < q[1])) { b.n = 1; b.vy = -b.vy; b.y = this.G + .01; b.dmg *= 1.5; b.hit = null; b.sx = b.x; b.sy = b.y; this.e('skip', { x: b.x, y: b.y }); } else { this.e('ground', { x: b.x, y: this.G }); b.on = false; continue; } }
      let dead = false; if (this.basket?.hp > 0 && hypot(b.x - this.basket.x, b.y - this.basket.y) < .7 * this.k) { const q = this.basket; q.hp--; q.flash = 1; dead = true; this.e(q.hp ? 'bell' : 'secret', { x: q.x, y: q.y }); if (!q.hp) { this.stat.secret[this.zone] = true; this.addScore(5000, q.x, q.y); this.life(q.x, q.y); this.say('secret', false); } }
      if (!dead && this.ball?.on && hypot(b.x - this.ball.x, b.y - this.ball.y) < .8 * this.k) { dead = true; this.ball.hp -= b.dmg; this.ball.flash = 1; if (this.ball.hp <= 0) { this.ball.on = false; this.e('pop', { x: this.ball.x, y: this.ball.y }); this.drop(clamp(this.ball.x, -this.hw + 1, this.hw - 1), this.ball.y + .4, this.ball.tip); } else this.e('hit', { x: b.x, y: b.y }); }
      if (!dead) for (const m of this.foes) if (m.on && m !== b.hit && hypot(b.x - m.x, b.y - m.y) < m.r + b.r) { if (this.hitFoe(m, b)) { if (b.pierce > 0 && !m.on) { b.pierce--; b.hit = m; } else dead = true; break; } }
      if (!dead && this.boss) { if (this.boss.collide(b)) { dead = true; } } if (dead) b.on = false;
    }
  }
  life(x, y) { if (this.lives < this.livesMax + 1) { this.lives++; this.livesMax = max(this.livesMax, this.lives); } this.e('life', { x, y, lives: this.lives }); }
  updateShots(dt) {
    for (const s of this.shots) if (s.on) {
      s.t += dt; if (s.g) s.vy -= s.g * dt; if (s.turn) { const c = cos(s.turn * dt), n = sin(s.turn * dt), vx = s.vx * c + s.vy * n; s.vy = -s.vx * n + s.vy * c; s.vx = vx; } if (s.wave) { s.bx += s.vx * dt; s.by += s.vy * dt; s.x = s.bx + sin(s.t * 3.4) * s.wave; s.y = s.by; } else { s.x += s.vx * dt; s.y += s.vy * dt; } s.a = atan2(s.vx, s.vy);
      if (s.t > s.life || abs(s.x) > this.hw + 2 || s.y > this.H + 2 || s.y < this.G - .3) { s.on = false; continue; }
      for (const p of this.players) { const d = hypot(s.x - p.x, s.y - p.y); if (d < s.r + R.hitR * this.k) { if (p.inv <= 0) { s.on = false; this.hurt(p); } } else if (!s.grazed && d < .75 * this.k && p.inv <= 0) { s.grazed = true; this.stat.graze++; this.chainT = max(this.chainT, .8); this.score += 10 * this.mult; this.e('graze', { x: s.x, y: s.y }); } }
    }
  }
  updateHaz(dt) {
    for (const h of this.haz) if (h.on) {
      h.t += dt; if (h.kind === 'arc') { if (h.t > h.warn) { if (!h.hot) { h.hot = true; this.e('arc', { x: (h.x0 + h.x1) / 2 }); } h.y += h.vy * dt; if (h.y > this.H + 1) h.on = false; for (const p of this.players) if (p.x > h.x0 - .1 && p.x < h.x1 + .1 && abs(p.y - h.y) < .24 * this.k) this.hurt(p); } }
      else if (h.kind === 'surge') { h.x += h.vx * dt; const w = h.wire; if (h.x < w.x0 || h.x > w.x1) h.on = false; for (const m of this.foes) if (m.on && m.st !== 'dig' && m.y < w.y && abs(m.x - h.x) < .45 && !h.seen.includes(m)) { h.seen.push(m); m.hp -= h.dmg; m.flash = 1; this.e('zap', { x: h.x, y: w.y, x1: m.x, y1: m.y }); if (m.hp <= 0) this.kill(m, null, 'wire'); } if (this.boss) for (const q of this.boss.parts) if (q.on && abs(q.x - h.x) < .5 && q.y < w.y + 1.6 && !h.seen.includes(q)) { h.seen.push(q); this.boss.damage(q, h.dmg * 1.5); this.e('zap', { x: h.x, y: w.y, x1: q.x, y1: q.y }); } }
      else if (h.kind === 'strike' || h.kind === 'geyser') { const on = h.t > h.warn && h.t < h.warn + h.dur; if (on && !h.hot) { h.hot = true; this.e(h.kind, { x: h.x }); if (h.kind === 'strike') { for (const m of this.foes) if (m.on && m.st !== 'dig' && abs(m.x - h.x) < h.w * .5 + m.r) { m.hp -= 5; m.flash = 1; if (m.hp <= 0) this.kill(m, null, 'storm'); } if (this.boss) for (const q of this.boss.parts) if (q.on && abs(q.x - h.x) < h.w * .5 + q.r) this.boss.damage(q, 7); } } if (on) for (const p of this.players) if (abs(p.x - h.x) < h.w * .5) this.hurt(p); if (h.t > h.warn + h.dur) h.on = false; }
      else if (h.kind === 'beam') { if (h.src) { h.x = h.src.x; h.y = h.src.y; } h.a += (h.t > h.warn ? h.va : 0) * dt; const on = h.t > h.warn && h.t < h.warn + h.dur; if (on && !h.hot) { h.hot = true; this.e('beam', { x: h.x }); } if (on) for (const p of this.players) { const dx = p.x - h.x, dy = p.y - h.y, al = dx * sin(h.a) + dy * cos(h.a), pe = abs(dx * cos(h.a) - dy * sin(h.a)); if (al > 0 && pe < h.w * .5 + R.hitR * .6) this.hurt(p); } if (h.t > h.warn + h.dur) h.on = false; }
      else if (h.kind === 'tumble') { h.x += h.vx * dt; h.y = h.by + sin(h.t * 1.7 + h.ph) * 1.5; h.a += h.vx * dt * 1.2; if (abs(h.x) > this.hw + 3) h.on = false; for (const p of this.players) if (hypot(p.x - h.x, p.y - h.y) < h.r * .8 + R.hitR) this.hurt(p); for (const b of this.bolts) if (b.on && hypot(b.x - h.x, b.y - h.y) < h.r + b.r) { b.on = false; h.hp -= b.dmg; this.e('hit', { x: b.x, y: b.y }); if (h.hp <= 0) { h.on = false; this.e('crumble', { x: h.x, y: h.y }); this.addScore(80, h.x, h.y); break; } } }
      if (h.t > h.life + 6) h.on = false;
    }
  }
  // ---- what each place does to you ---------------------------------------------------
  placeStep(dt) {
    const z = this.zone, live = this.phase === 'wave' || this.phase === 'boss', b = floor(this.beat), tick = b !== this.pb; this.pb = b; for (const w of this.wires) { w.cd -= dt; w.hot = max(0, w.hot - dt * 2.5); }
    let tw = 0; if (z === 'dust') { tw = live ? (.5 + .5 * sin(this.beat * TAU / 48)) * min(3.2, this.hw * .32) : 0; const g = this.beat % 32, on = live && g > 22 && g < 28; this.wind = live && g > 19 && g < 28 ? (floor(this.beat / 32) % 2 ? 1 : -1) : 0; if (tick && live && b % 32 === 19) this.e('gustwarn', { d: this.wind }); this.gust += ((on ? this.wind * 3.6 * this.d.shot : 0) - this.gust) * min(1, dt * 4); if (tick && live && b % 16 === 5) { const s = this.r() < .5 ? -1 : 1; this.haze('tumble', { x: -s * (this.hw + 1.5), by: this.G + (this.H - this.G) * (.42 + .32 * this.r()), vx: s * 4.6 * this.d.shot, r: .62 * this.k, hp: 3, life: 14 }); } } else this.gust *= 1 - min(1, dt * 4);
    for (const i of [0, 1]) this.walls[i] += ((i ? tw * .8 : tw) - this.walls[i]) * min(1, dt * .8);
    if ((z === 'heart' || this.loop % 3 === 2) && live && tick && b % (z === 'heart' ? 10 : 14) === 6) { const p = this.players[floor(this.r() * this.players.length)]; this.haze('strike', { x: p.x, w: 1.5 * this.k, warn: 1.05 * this.d.warn, dur: .30 }); this.e('strikewarn', { x: p.x }); }
    if (live && this.balloonAt && this.beat > this.balloonAt || (live && !this.ball?.on && this.beat - this.lastDrop > R.supplyBeats * this.d.supply)) { this.balloonAt = 0; this.lastDrop = this.beat; const s = this.r() < .5 ? -1 : 1; this.ball = { on: true, x: -s * (this.hw + 1), y: this.G + 3, vx: s * 1.7, hp: 2, t: 0, flash: 0 }; }
    if (this.ball?.on) { const q = this.ball; q.t += dt; q.x += q.vx * dt; q.y = this.G + (this.H - this.G) * .33 + sin(q.t * 1.3) * .8; q.flash = max(0, q.flash - dt * 6); if (abs(q.x) > this.hw + 2) q.on = false; } if (this.basket) this.basket.flash = max(0, this.basket.flash - dt * 4);
  }
  updatePicks(dt) { for (const p of this.picks) if (p.on) { p.t += dt; const q = this.near(p.x); if (p.cyc) p.tip = LET[floor(p.t / 1.6) % 3]; p.vy = p.y < this.yLo + .3 ? 0 : -1.3; p.y += p.vy * dt; p.x += sin(p.t * 2) * .4 * dt; if (this.o.charm === 'magnet') { p.x += clamp(q.x - p.x, -1, 1) * 1.6 * dt; } if (p.t > 16) { p.on = false; this.e('fade', { x: p.x, y: p.y }); } for (const s of this.players) if (hypot(s.x - p.x, s.y - p.y) < 1.15 * this.k) { p.on = false; if (s.tip === p.tip) s.lvl = min(4, s.lvl + 1); else { s.tip = p.tip; s.lvl = max(2, s.lvl); } this.stat.tips++; if (s.lvl === 4) this.stat.max[s.tip] = true; this.addScore(500, p.x, p.y, false); this.e('tip', { x: p.x, y: p.y, tip: p.tip, lvl: s.lvl }); break; } } }
  bossDown() { const id = this.pending; this.stat.boss[id] = (this.stat.boss[id] || 0) + 1; if (this.o.players > 1 && !this.mini) this.stat.coopBoss++; for (const s of this.shots) if (s.on) this.puff(s); for (const m of this.foes) if (m.on) this.kill(m, null, 'end'); for (const h of this.haz) h.on = false; this.addScore(this.mini ? 6000 : 20000, 0, this.H * .6, false); this.set('bossdown'); this.say(this.zone + (this.mini ? '_miniend' : '_end'), false); if (!this.mini && !this.zoneHits) { this.stat.perfectZones++; this.addScore(15000, 0, this.H * .5, false); this.e('perfect'); } this.e('bossDown', { id, mini: this.mini }); }
  afterBoss() {
    this.boss = null; const rush = this.o.mode === 'rush'; if (this.mini) { if (rush) { this.warn(BOSS[this.zone], false); return; } this.drop(0, this.H + .8); if (this.lives < this.livesMax) this.life(0, this.H * .6); this.set('gap'); return; } if (this.lives < this.livesMax) this.life(0, this.H * .6);
    if (this.zoneI === 4) { if (rush || this.o.mode === 'story') { this.won = true; this.over = true; this.set('over'); this.e('win', { rush }); return; } this.zoneI = 0; this.loop++; } else this.zoneI++; this.startZone();
  }
  step(dt) {
    if (this.freeze > 0) { this.freeze -= dt; return; } if (this.slowmo > 0) { this.slowmo -= dt; dt *= .4; } this.time += dt; this.beat += dt * this.bpm / 60 * (1 + clamp(this.pull, -.08, .08)); this.phaseT += dt; if (this.over && !this.won) return;
    for (const p of this.players) this.updatePlayer(p, dt); const pb = this.beat - this.phaseB, ph = this.phase; if (this.o.mode === 'rush' && (ph === 'boss' || ph === 'warn')) this.rushT += dt; if (this.o.mode === 'attack' && ph === 'wave') { this.attackT -= dt; if (this.attackT <= 0) { this.over = true; this.e('attackEnd'); return; } }
    if (this.chainT > 0) { this.chainT -= dt; if (this.chainT <= 0 && this.chain) { if (this.mult > 1) this.e('chainBreak'); this.chain = 0; this.mult = 1; } }
    if (ph === 'intro' && this.phaseT > 1.6) { if (this.o.mode === 'rush') this.warn(MINI[this.zone], true); else this.nextWave(); }
    if (ph === 'wave') { while (this.queue.length && this.queue[0].b <= this.beat) this.enter(this.queue.shift()); let n = 0; for (const m of this.foes) if (m.on) n++; if (!this.queue.length && (n === 0 || (n <= 1 && pb > 22 && this.waveI !== 4 && this.waveI !== 7) || pb > 64)) { if (!n) { this.addScore(1000 + 200 * this.waveI, 0, this.H * .6, false); this.e('waveClear'); } this.set('gap'); } }
    if (ph === 'gap' && pb > 2.5) this.nextWave(); if (ph === 'rest' && this.phaseT > 6.5) this.nextWave(); if (ph === 'warn' && this.phaseT > 2.7) { this.boss = makeBoss(this, this.pending, BOSS_HP[this.pending]); this.set('boss'); this.e('boss', { id: this.pending }); this.e('roar', { id: this.pending }); }
    if (this.boss) { this.boss.step(dt); if (this.boss.dead && ph === 'boss') this.bossDown(); } if (ph === 'bossdown' && this.phaseT > (this.mini ? 2.4 : 4.4)) this.afterBoss();
    this.placeStep(dt); for (const m of this.foes) if (m.on) this.updateFoe(m, dt); this.updateBolts(dt); this.updateShots(dt); this.updateHaz(dt); this.updatePicks(dt); if (this.clapOn) { if (this.meter >= R.clapNeed && !this.rdy) { this.rdy = true; this.e('clapReady'); this.say('clap'); } if (this.meter < R.clapNeed) this.rdy = false; }
  }
}
