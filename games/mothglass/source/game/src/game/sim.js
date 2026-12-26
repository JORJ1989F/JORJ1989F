// Mothglass rules. No drawing and no sound here, so robots can play it without a screen.
// Produced by Jack Orville Rose Jr
import { ZONES, RULES as R, DIFF, MOTH, WAVES, MINI, BOSS, BOSS_HP } from '../data/tables.js';
import { PATTERN, ENTRY, groove, smooth, bez, rng } from './patterns.js';
import { makeBoss } from './bosses.js';
export const STEP = 1 / 120;
const { sin, cos, PI, abs, min, max, floor, hypot, atan2, sqrt } = Math; const TAU = PI * 2;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const SHOT = { bead: 0, needle: 1, ring: 2, petal: 3, icicle: 4, mirror: 5 };
const LETTER = ['clear', 'wide', 'strong', 'homing'];

export class World {
  constructor(o) {
    this.o = Object.assign({ mode: 'story', zone: 0, diff: 'normal', players: 1, lens: 'clear', charm: 'none', seed: 1, loop: 0, W: 20, H: 14.4, railY: 1.95, scale: 1, bpm: () => 100, flash: true, continues: 3 }, o);
    this.r = rng(this.o.seed); this.d = DIFF[this.o.diff]; this.ev = [];
    this.W = this.o.W; this.H = this.o.H; this.railY = this.o.railY; this.k = this.o.scale; this.hw = this.W / 2;
    this.time = 0; this.beat = 0; this.stepBeat = 0; this.pull = 0; this.score = 0; this.chain = 0; this.chainT = 0; this.mult = 1;
    this.panesMax = this.d.panes + (this.o.charm === 'putty' ? 1 : 0); this.panes = this.panesMax; this.continues = this.o.continues; this.used = 0;
    this.moths = Array.from({ length: 96 }, () => ({ on: false })); this.bolts = Array.from({ length: 200 }, () => ({ on: false })); this.shots = Array.from({ length: 460 }, () => ({ on: false })); this.picks = Array.from({ length: 10 }, () => ({ on: false })); this.haz = Array.from({ length: 24 }, () => ({ on: false }));
    this.players = Array.from({ length: this.o.players }, (_, i) => ({ id: i, x: this.o.players > 1 ? (i ? 3 : -3) : 0, vx: 0, lean: 0, fireT: 0, inv: 1.5, lens: this.o.lens, lvl: 1, recoil: 0, lit: false, in: { x: 0, slow: false, fire: false, tx: null } }));
    this.stat = { kills: 0, clean: 0, bestMult: 1, lenses: 0, beams: 0, thieves: 0, iceKills: 0, sunKills: 0, lensKills: 0, fused: 0, hits: 0, shotsFired: 0, max: {}, secret: {}, boss: {}, perfectZones: 0, noFuse: 0, coopBoss: 0 };
    this.meter = 0; this.beam = null; this.boss = null; this.bosses = []; this.phase = 'none'; this.phaseT = 0; this.zoneI = this.o.zone; this.loop = this.o.loop; this.zoneHits = 0; this.zoneFused = 0; this.sinceDrop = 0; this.over = false; this.won = false; this.said = {}; this.dim = 0; this.broken = false; this.lensAng = 0; this.walls = [0, 0]; this.sway = 0; this.beams = [];
    this.rushT = 0; this.attackT = 180; this.slowmo = 0; this.freeze = 0;
    this.startZone();
  }
  get zone() { return ZONES[this.zoneI]; }
  get speed() { return 1 + this.loop * .07; }
  e(t, d) { this.ev.push([t, d || {}]); }
  say(k, once = true) { if (once && this.said[k]) return; this.said[k] = 1; this.e('say', { k }); }
  px(nx) { return nx * (this.hw - .9 * this.k); }
  py(ny) { return this.railY + ny * (this.H - this.railY - .3); }
  // ---- places, waves and rests ------------------------------------------------
  startZone() {
    this.bpm = this.o.bpm(this.zone) * this.speed; this.waveI = -1; this.zoneHits = 0; this.zoneFused = 0; this.broken = false; this.clearAll(); this.lampHp = 0; this.lamp = null; this.hang = [];
    this.setPhase('intro'); this.e('zone', { zone: this.zone, loop: this.loop });
  }
  clearAll() { for (const a of [this.moths, this.shots, this.haz, this.bolts]) for (const m of a) m.on = false; this.bosses = []; this.boss = null; this.beam = null; }
  setPhase(p) { this.phase = p; this.phaseT = 0; this.phaseB = this.beat; }
  nextWave() {
    const L = WAVES[this.zone]; this.waveI++;
    if (this.o.mode === 'attack') { this.setPhase('wave'); this.spawnWave(L[(this.waveI * 3 + 1) % 8]); return; }
    if (this.waveI === 5 && !this.restDone) { this.restDone = true; this.waveI = 4; this.setPhase('rest'); this.e('rest', {}); this.say(this.zone + '_rest'); this.supply(true); return; }
    if (this.waveI === 5 && !this.miniDone) { this.waveI = 4; this.miniDone = true; this.warnBoss(MINI[this.zone], true); return; }
    if (this.waveI >= L.length) { this.warnBoss(BOSS[this.zone], false); return; }
    this.setPhase('wave'); this.spawnWave(L[this.waveI]); if (this.waveI === 2) this.addLamp();
  }
  warnBoss(id, mini) { this.pending = id; this.mini = mini; this.setPhase('warn'); this.e('warn', { id, mini }); this.say(this.zone + (mini ? '_mini' : '_boss'), false); if (!mini) for (const s of this.shots) if (s.on) this.puff(s); }
  spawnWave(def) {
    this.def = def; this.diveAt = this.beat + def.dive[0] * this.d.dive + 4; this.diveN = 0; this.wild = 0; this.waveB = this.beat; this.queue = [];
    def.g.forEach(([type, n, pat, side, at, ph], gi) => {
      let c = n + (this.loop > 0 ? 1 : 0) + (this.o.players > 1 ? 1 : 0); if (type === 'gleaner') c = n; if (pat === 'pairs' || type === 'diptych') c += c % 2;
      for (let i = 0; i < c; i++) this.queue.push({ b: this.beat + at + i * .5, type, i, n: c, pat, side, ph: (ph || 0) * 16, gi });
    });
    this.queue.sort((a, b) => a.b - b.b); this.e('wave', { i: this.waveI, type: def.g[0][0] });
    if (def.hang) for (let i = 0; i < def.hang; i++) this.addHaz('block', this.px(def.hang > 1 ? (i ? .5 : -.5) : (this.r() < .5 ? -.35 : .35)), this.H + 2, { ty: this.py(.62 + .1 * i), hp: 5 });
    if (def.teach) this.say(def.teach); if (def.drop) this.dropDue = this.beat + 10;
  }
  spawn(type, x, y, o) {
    const m = this.moths.find(m => !m.on); if (!m) return null; const T = MOTH[type];
    Object.assign(m, { on: true, type, x, y, vx: 0, vy: 0, side: 0, hp: Math.ceil(T.hp * (type === 'pane' ? 1 : this.d.hp)), size: T.size * this.k * R.scale, st: 'enter', t: 0, age: 0, rot: 0, flap: this.r() * 6, tempo: 1, off: 0, i: 0, n: 1, pat: 'drift', ph: 0, ext: 0, flash: 0, tele: 0, open: 1, angry: false, mate: null, link: null, hue: 0, last: -1, tint: null, carry: null, z: 0, bank: 0, wob: this.r() * 6, gone: false, bornB: this.beat, scale: 1 }, o || {});
    return m;
  }
  enter(q) {
    const e = ENTRY[q.side](q.i, q.n, this.r); const m = this.spawn(q.type, this.px(e[0][0]), this.py(e[0][1]), { i: q.i, n: q.n, pat: q.pat, ph: q.ph, e }); if (!m) return;
    if (q.type === 'diptych') { if (q.i % 2 && this.lastDip && this.lastDip.on && this.lastDip.type === 'diptych') { m.link = this.lastDip; this.lastDip.link = m; m.tint = 1; } else this.lastDip = m; }
    if (q.type === 'gleaner') { m.carry = true; this.say('thief'); }
    if (q.i % 3 === 0) this.e('entry', { x: m.x, type: q.type });
  }
  slot(m) { const p = PATTERN[m.pat](m.i, m.n, groove(this.beat) + m.ph); return [this.px(p[0]), this.py(p[1])]; }
  addHaz(kind, x, y, o) { const h = this.haz.find(h => !h.on); if (!h) return null; Object.assign(h, { on: true, kind, x, y, vx: 0, vy: 0, t: 0, hp: 3, r: .6 * this.k, st: 0, rot: 0, flash: 0, ty: y, w: 0 }, o || {}); return h; }
  addLamp() { if (this.stat.secret[this.zone] && this.o.mode !== 'story') return; const s = { quay: [-.93, .52], chapel: [.94, .60], icearch: [-.92, .80], blacksea: [.93, .46], lantern: [-.94, .74] }[this.zone]; this.lamp = { x: this.px(s[0]), y: this.py(s[1]), hp: 4, max: 4, flash: 0, t: 0 }; }
  supply(pair) {
    const pool = LETTER.filter(l => l !== 'clear'); const a = floor(this.r() * 3);
    if (pair) { this.addPick('lens', -.4, pool[a], 1); this.addPick('lens', .4, pool[(a + 1 + floor(this.r() * 2)) % 3], 1); }
    else this.addPick('lens', this.r() * 1.2 - .6, pool[a], 0);
    this.say('lens'); this.sinceDrop = 0; this.e('supply', {});
  }
  addPick(kind, nx, lens, pair, y) { const p = this.picks.find(p => !p.on); if (!p) return; Object.assign(p, { on: true, kind, lens, pair, x: this.px(nx), y: y ?? this.H + .8, t: 0, held: null, rest: 0, cyc: !pair && kind === 'lens' }); return p; }
  // ---- firing -----------------------------------------------------------------
  bolt(x, y, a, kind, dmg, r, pl, o) { const b = this.bolts.find(b => !b.on); if (!b) return null; const v = R.boltSpeed * (kind === 'strong' ? .86 : 1); return Object.assign(b, { on: true, x, y, vx: sin(a) * v, vy: cos(a) * v, a, kind, dmg, r: r * this.k, pl, t: 0, pierce: kind === 'strong' ? 3 : 0, hit: null, sun: false, prism: false, hue: 0 }, o || {}); }
  fire(p) {
    const s = R.cartScale * this.k, x = p.x, y = this.railY + 2.05 * s, l = p.lvl, lit = p.lit ? 1.6 : 1; let rate = R.fireRate; const o = { sun: p.lit };
    if (p.lens === 'clear') { const n = [1, 2, 2, 3][l - 1]; rate = [8, 8, 9.5, 10][l - 1]; for (let i = 0; i < n; i++) this.bolt(x + (i - (n - 1) / 2) * .30 * this.k, y, 0, 'clear', 1 * lit, .15, p, o); }
    if (p.lens === 'wide') { const n = [3, 4, 5, 7][l - 1]; rate = [6, 6.5, 7, 7][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, (i - (n - 1) / 2) * [.17, .15, .14, .12][l - 1], 'wide', .62 * lit, .14, p, o); }
    if (p.lens === 'strong') { rate = [3.4, 3.8, 4.2, 4.6][l - 1]; this.bolt(x, y, 0, 'strong', [2.0, 2.6, 3.2, 4.0][l - 1] * lit, [.24, .28, .34, .40][l - 1], p, o); }
    if (p.lens === 'homing') { const n = [2, 2, 3, 4][l - 1]; rate = [5, 6, 6, 6.5][l - 1]; for (let i = 0; i < n; i++) this.bolt(x, y, (i - (n - 1) / 2) * .42, 'homing', .75 * lit, .15, p, o); }
    p.fireT = 1 / rate; p.recoil = 1; this.stat.shotsFired++; this.e('fire', { lens: p.lens, x, y, lit: p.lit, p: p.id });
  }
  shoot(x, y, a, v, kind = 0, o) {
    let live = 0; for (const s of this.shots) if (s.on) live++; if (live > 420) return null; const s = this.shots.find(s => !s.on); if (!s) return null; v *= this.d.shot * (1 + this.loop * .04) * (.55 + .45 * this.H / 14.4);
    return Object.assign(s, { on: true, x, y, vx: sin(a) * v, vy: cos(a) * v, kind, r: [.13, .10, .16, .13, .12, .13][kind] * this.k, t: 0, g: 0, wave: 0, bx: x, by: y, a, v, life: 9, grow: 0, col: 0 }, o || {});
  }
  aim(x, y, v = 6) { // angle to the nearest player, leading it on hard
    let p = this.players[0]; for (const q of this.players) if (abs(q.x - x) < abs(p.x - x)) p = q; const ty = this.railY + .9 * R.cartScale * this.k, T = hypot(p.x - x, ty - y) / max(1, v * this.d.shot); const tx = clamp(p.x + p.vx * T * this.d.lead, -this.hw, this.hw); return atan2(tx - x, ty - y);
  }
  fan(x, y, n, spread, v, kind, a0, o) { for (let i = 0; i < n; i++) this.shoot(x, y, a0 + (n > 1 ? (i / (n - 1) - .5) * spread : 0), v, kind, o); }
  puff(s) { s.on = false; this.e('puff', { x: s.x, y: s.y }); }
  budget() { return this.d.fire * (1 + this.loop * .15) * (1 + .17 * this.zoneI); }
  // ---- moth life ---------------------------------------------------------------
  dive(m, style) {
    if (!m || !m.on || m.st === 'dive' || m.st === 'tele' || m.st === 'enter') return; m.st = 'tele'; m.t = 0; m.style = style; this.e('tele', { x: m.x, y: m.y });
  }
  setDive(m) {
    let p = this.players[floor(this.r() * this.players.length)]; const x0 = m.x, y0 = m.y, tx = clamp(p.x + p.vx * this.d.lead * .5, -this.hw + .5, this.hw - .5), s = m.side || (tx > x0 ? 1 : -1), B = this.railY - 3.2 * this.k, W = this.hw;
    const S = { plunge: [[x0, y0], [x0, y0 + 1.6], [tx, y0 - 1], [tx, B]], swoop: [[x0, y0], [x0 - s * W * .5, y0 + .6], [tx - s * W * .75, this.py(.12)], [tx + s * W * .55, B]], loop: [[x0, y0], [x0 + s * W * .9, this.py(.35)], [tx - s * W * .9, this.py(.55)], [tx, B]], scissor: [[x0, y0], [x0 + s * W * .7, y0 - .5], [tx + s * W * .5, this.py(.2)], [tx - s * W * .35, B]], wire: [[x0, y0], [x0, y0 + 1.2], [tx + (m.tint ? 1 : -1) * 1.5 * this.k, y0 - 2], [tx + (m.tint ? 1 : -1) * 1.5 * this.k, B]], skim: [[x0, y0], [s * -W * 1.1, this.py(.3)], [-s * W * .8, this.py(.02)], [s * W * 1.3, this.py(.10)]] };
    m.path = S[m.style] || S.swoop; m.st = 'dive'; m.t = 0; m.dur = ({ plunge: 1.55, swoop: 2.2, loop: 2.5, scissor: 1.9, wire: 1.9, skim: 2.6 }[m.style] || 2) * (m.type === 'cinder' ? .72 : m.type === 'lancet' ? .85 : 1) / (.85 + .15 * this.d.shot) / this.speed; this.e('dive', { x: m.x, y: m.y, type: m.type });
  }
  split(m, b) {
    this.e('split', { x: m.x, y: m.y, type: m.type, size: m.size }); this.addScore(MOTH[m.type].score * .5, m.x, m.y, false); this.meter = min(R.beaconNeed, this.meter + (this.o.charm === 'match' ? 1.5 : 1));
    if (m.type === 'prism') { m.on = false; for (let i = 0; i < 3; i++) { const q = this.spawn('mote', m.x, m.y, { st: 'half', side: 0, i, ax: m.x, ay: m.y, tempo: [1, 1.5, 2][i], off: [0, .33, .5][i], tint: ['#ff4a4a', '#ffe14d', '#3a8bff'][i], vx: (i - 1) * 6, vy: 3 }); if (q) q.fuse = 1e9; } this.kills(1, m); return; }
    const h = this.spawn(m.type, m.x, m.y, { i: m.i, n: m.n, pat: m.pat, ph: m.ph }); m.hp = MOTH[m.type].half; m.st = 'half'; m.side = -1; m.t = 0; m.fuse = this.beat + R.fuseBeats * this.d.fuse * (this.o.charm === 'tuning' ? 1.5 : 1); m.tempo = 2; m.off = .5; m.ax = m.x; m.ay = m.y; m.vx = -7; m.vy = 2.5; m.flash = 1;
    if (h) { Object.assign(h, { hp: m.hp, st: 'half', side: 1, fuse: m.fuse, tempo: 2, off: .5, ax: m.x, ay: m.y, vx: 7, vy: 2.5, mate: m, flash: 1, size: m.size, angry: m.angry }); m.mate = h; }
    if (this.d.habits) this.shoot(m.x, m.y, PI, 3.2, SHOT.petal); this.say('split');
  }
  fuse(m) {
    const h = m.mate; if (!h || !h.on) return; m.x = (m.x + h.x) / 2; m.y = (m.y + h.y) / 2; h.on = false; Object.assign(m, { side: 0, mate: null, st: 'form', tempo: 1.5, off: 0, angry: true, hp: MOTH[m.type].hp + 2, flash: 1, scale: 1.12 }); this.stat.fused++; this.zoneFused++; this.e('fuse', { x: m.x, y: m.y, type: m.type }); this.say('fuse');
    if (this.d.habits) this.fan(m.x, m.y, 6, TAU * 5 / 6, 3.6, SHOT.bead, 0);
  }
  kills(n, m) { this.stat.kills += n; }
  addScore(v, x, y, chain = true) {
    if (chain) { this.chain++; this.chainT = R.chainTime + (this.o.charm === 'bell' ? 1 : 0); const k = min(R.chainMax, 1 + floor(this.chain / R.chainStep)); if (k > this.mult) this.e('mult', { k }); this.mult = k; this.stat.bestMult = max(this.stat.bestMult, k); }
    const s = Math.round(v * this.mult * this.d.bonus * (1 + this.loop * .25) / 10) * 10; this.score += s; if (chain) this.e('score', { s, x, y });
  }
  kill(m, b, why) {
    if (!m.on) return; const T = MOTH[m.type]; m.on = false; this.kills(1, m); if (b && b.sun) this.stat.sunKills++; if (b && b.prism) this.stat.lensKills++; if (why === 'ice') this.stat.iceKills++;
    let v = T.score * (m.side ? .6 : 1) * (m.angry ? 1.5 : 1); if (m.st === 'dive') v *= 1.5; this.addScore(v, m.x, m.y); this.e('kill', { x: m.x, y: m.y, vx: b ? 0 : m.vx, type: m.type, side: m.side, size: m.size * m.scale, rot: m.rot, tint: m.tint, why });
    if (m.mate && m.mate.on) { m.mate.mate = null; m.mate.alone = this.beat + (this.d.habits ? 1 : 2.5); m.mate.cut = this.beat; m.mate.fuse = 1e9; } else if (m.side && m.cut !== undefined && this.beat - m.cut < R.cleanBeats * this.speed) { this.stat.clean++; this.meter = min(R.beaconNeed, this.meter + 2); this.addScore(T.score * 1.5, m.x, m.y + .5); this.e('clean', { x: m.x, y: m.y }); this.say('clean'); }
    m.cut = undefined;
    if (m.link) { const q = m.link; q.link = null; if (q.on) { q.tempo = 2; q.off = .5; q.wild = this.beat + 1.5; q.flash = 1; } m.link = null; }
    if (m.type === 'rime') for (let i = -1; i <= 1; i++) this.shoot(m.x, m.y, PI + i * .30, 3.6, SHOT.icicle, { g: 3 });
    if (m.type === 'cinder' && why !== 'boom') { this.e('boom', { x: m.x, y: m.y }); for (const q of this.moths) if (q.on && q !== m && hypot(q.x - m.x, q.y - m.y) < 1.9 * this.k) this.kill(q, null, 'boom'); }
    if (m.carry) { this.stat.thieves++; this.addPick('lens', 0, LETTER[1 + floor(this.r() * 3)], 0, m.y).x = m.x; } if (m.stolen) { m.stolen.on = true; m.stolen.x = m.x; m.stolen.y = m.y; m.stolen = null; }
  }
  hitMoth(m, b) {
    if (m.st === 'enter' && m.y > this.H + .2) return false;
    if (m.type === 'shutter' && !m.side && m.open < .5) { m.flash = .6; this.e('clank', { x: b.x, y: b.y }); if (this.waveI < 3) this.say('shutter'); return true; }
    if (m.type === 'mirror' && !m.side && m.open < .5) { m.flash = .8; this.e('ping', { x: b.x, y: b.y }); if (this.r() < .55 / (1 + (b.kind === 'wide'))) this.shoot(b.x, b.y, this.aim(b.x, b.y) + (this.r() - .5) * .5, 4.4, SHOT.mirror); this.say('mirror'); return true; }
    m.hp -= b.dmg; m.flash = 1; this.chainT = max(this.chainT, .9);
    if (m.hp > 0) { this.e('hit', { x: b.x, y: b.y, type: m.type }); return true; }
    if (MOTH[m.type].splits && !m.side && !m.angry) { b.sun && this.stat.sunKills++; b.prism && this.stat.lensKills++; this.split(m, b); } else this.kill(m, b); return true;
  }
  updateMoth(m, dt) {
    m.age += dt; m.flash = max(0, m.flash - dt * 7); const lb = this.beat * m.tempo + m.off, fb = lb - floor(lb), T = MOTH[m.type], tick = floor(lb) !== m.last; m.last = floor(lb); m.pulse = (1 - fb) ** 3; m.t += dt; const ox = m.x, oy = m.y, bt = 60 / this.bpm; let want = 0;
    if (m.type === 'shutter' && !m.side) { const q = ((this.beat + m.i) % 4 + 4) % 4; let o = q < 2 ? 1 : 0; if (this.d.habits) o = q > .5 && q < 1.9 ? 1 : 0; if (this.inSun(m.x)) o = 1; if (m.st === 'dive' || m.st === 'enter') o = m.st === 'enter' ? 1 : o; const was = m.open > .5; m.open += clamp(o - m.open, -dt * 9, dt * 9); if (!was && m.open > .5 && m.st === 'form' && this.r() < .55 * this.budget()) { this.fan(m.x, m.y, 3, .5, 4.4, SHOT.needle, this.aim(m.x, m.y, 4.4)); this.e('eshot', { x: m.x, k: 1 }); } }
    else if (m.type === 'mirror' && !m.side) { const q = ((this.beat + m.i * 1) % 4 + 4) % 4; const o = q < 1.7 ? 1 : 0; m.open += clamp(o - m.open, -dt * 10, dt * 10); } else m.open = 1;
    if (m.st === 'enter') { const D = 3.2 * bt * (m.pat === 'comb' ? 1.15 : 1), t = m.t / D, s = this.slot(m), P = [[this.px(m.e[0][0]), this.py(m.e[0][1])], [this.px(m.e[1][0]), this.py(m.e[1][1])], [this.px(m.e[2][0]), this.py(m.e[2][1])], s]; if (t >= 1) { m.st = 'form'; m.t = 0; } else { const q = smooth(t) * .5 + t * .5; m.x = bez(P, q, 0); m.y = bez(P, q, 1); } }
    else if (m.st === 'form') {
      const s = this.slot(m), k = 1 - Math.exp(-dt * 7); m.x += (s[0] - m.x) * k; m.y += (s[1] - m.y) * k; m.vx *= .9;
      if (tick && T.every && floor(lb + m.i * 3) % T.every === 0 && this.onScreen(m) && this.r() < .85 * this.budget()) this.mothFire(m);
      if (m.type === 'gleaner') { let best = null; for (const p of this.picks) if (p.on && p.kind === 'lens' && p.y > this.railY + 2.2 && !p.held) best = p; if (best && !m.stolen && m.age > 2) { const a = atan2(best.y - m.y, best.x - m.x); m.x += cos(a) * 6 * dt; m.y += sin(a) * 6 * dt; if (hypot(best.x - m.x, best.y - m.y) < .6) { best.on = false; m.stolen = best; this.e('steal', { x: m.x, y: m.y }); this.say('thief'); m.leave = this.beat + 12; } } if (m.leave && this.beat > m.leave) { m.st = 'leave'; } }
      if (m.wild && this.beat > m.wild) { m.wild = 0; this.dive(m, 'loop'); }
    } else if (m.st === 'half') {
      const s = m.side || (m.i - 1) || .3; m.vx *= Math.exp(-dt * 2.2); m.vy *= Math.exp(-dt * 2.2); m.ax += m.vx * dt * .5; m.ay += m.vy * dt * .5; m.ax = clamp(m.ax, -this.hw + 1.2, this.hw - 1.2); m.ay = clamp(m.ay, this.py(.36), this.py(.9)); const g = groove(lb) * TAU / 8, R0 = 1.25 * this.k; let tx = m.ax + s * (.6 + .5 * cos(g)) * R0 * 1.3 + sin(g * 2) * .35 * s, ty = m.ay + sin(g) * R0 * .85 * s; const left = m.fuse - this.beat;
      if (left < 4 && m.mate) { const q = smooth(1 - left / 4); const cx = (m.x + m.mate.x) / 2, cy = (m.y + m.mate.y) / 2; tx += (cx - tx) * q; ty += (cy - ty) * q; m.fusing = q; if (!m.hum) { m.hum = 1; if (m.side < 0) this.e('fusing', { x: m.x, y: m.y }); } } else { m.fusing = 0; m.hum = 0; }
      const k = 1 - Math.exp(-dt * 8); m.x += (tx - m.x) * k; m.y += (ty - m.y) * k; if (left <= 0 && m.side < 0) { this.fuse(m); return; }
      if (tick && floor(lb) % (m.type === 'mote' ? 8 : 10) === (m.side > 0 ? 3 : 8) && m.age > .5 && this.onScreen(m) && this.r() < .8 * this.budget()) { this.shoot(m.x, m.y, this.aim(m.x, m.y, 4.6), 4.6, m.type === 'censer' ? SHOT.petal : m.type === 'shutter' ? SHOT.needle : SHOT.bead); this.e('eshot', { x: m.x, k: 0 }); }
      if (m.alone && this.beat > m.alone) { m.alone = 0; this.dive(m, this.r() < .5 ? 'loop' : 'scissor'); m.back = 'half'; } else if (m.type === 'mote' && tick && this.r() < .035) { this.dive(m, 'loop'); m.back = 'half'; }
    } else if (m.st === 'tele') { m.x += sin(this.time * 46) * .02; m.y += dt * .7; if (m.t > .50 * this.d.warn) this.setDive(m); }
    else if (m.st === 'dive') {
      const t = m.t / m.dur; m.x = bez(m.path, t, 0); m.y = bez(m.path, t, 1);
      if (m.type === 'censer' && tick && m.y > this.railY + 2.5) this.shoot(m.x, m.y, PI + (this.r() - .5) * 1.6, 2.1, SHOT.petal);
      if (m.type === 'cinder' && m.y < this.railY + 1.5 * this.k + .4) { m.on = false; this.e('boom', { x: m.x, y: m.y }); this.e('kill', { x: m.x, y: m.y, vx: 0, type: m.type, side: 0, size: m.size, rot: m.rot, why: 'self' }); this.fan(m.x, m.y, 5, 2.2, 5, SHOT.petal, 0, { g: 7 }); return; }
      if (t >= 1) { m.t = 0; if (m.alone !== undefined && m.back === 'half') { m.st = 'half'; m.ax = this.px(this.r() * 1.4 - .7); m.ay = this.py(.7); m.y = this.H + 1; m.x = m.ax; if (m.side && !m.mate) m.alone = this.beat + 3; } else { m.st = 'enter'; m.e = ENTRY.top(m.i, m.n, this.r); m.x = this.px(m.e[0][0]); m.y = this.py(1.22); } }
    } else if (m.st === 'leave') { m.y += dt * 7; m.x += m.i % 2 ? dt * 2 : -dt * 2; if (m.y > this.H + 2) { if (m.mate) m.mate.mate = null; if (m.link) m.link.link = null; m.on = false; } }
    const vx = (m.x - ox) / dt, vy = (m.y - oy) / dt; m.bank += (clamp(vx * .05, -.7, .7) - m.bank) * min(1, dt * 8); if (m.st === 'dive') want = atan2(-vx, -vy) + PI; else want = -m.bank * .5; if (want > PI) want -= TAU; const dr = ((want - m.rot + PI * 5) % TAU) - PI; m.rot += dr * min(1, dt * 7); if (m.side && m.st === 'half') m.rot = sin(lb * PI) * .5 * m.side - m.bank * .4; m.lvx = vx; m.lvy = vy;
    for (const p of this.players) if (p.inv <= 0 && m.y < this.railY + 2.2 * this.k) { const cy = this.railY + .95 * R.cartScale * this.k; if (hypot(m.x - p.x, m.y - cy) < (R.contactR * m.size / 1.8 * (m.side ? .8 : 1.1) + R.hitR * this.k)) { this.hurt(p); if (this.moths.indexOf(m) >= 0 && m.on) this.kill(m, null, 'ram'); return; } }
    if (m.link && m.link.on && m.st === 'dive' && m.link.st === 'dive' && m.tint) this.wire(m, m.link);
  }
  wire(a, b) { for (const p of this.players) if (p.inv <= 0) { const cy = this.railY + .95 * R.cartScale * this.k, dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy, t = clamp(((p.x - a.x) * dx + (cy - a.y) * dy) / max(L, .01), 0, 1); if (hypot(a.x + dx * t - p.x, a.y + dy * t - cy) < R.hitR * this.k + .04) this.hurt(p); } }
  onScreen(m) { return m.y < this.H - .2 && m.y > this.railY + 2.2 && abs(m.x) < this.hw; }
  mothFire(m) {
    const a = this.aim(m.x, m.y, 4.4); this.e('eshot', { x: m.x, k: 0 });
    const z = this.zoneI + this.loop; if (m.type === 'pane') this.fan(m.x, m.y, z > 2 ? 3 : z > 0 ? 2 : 1, .34, m.angry ? 5.2 : 4.3, SHOT.bead, a); else if (m.type === 'censer') { for (const s of [-1, 1]) this.shoot(m.x, m.y - .3, PI + s * .55, 2.6, SHOT.petal, { wave: 1.1 * s }); } else if (m.type === 'diptych') this.fan(m.x, m.y, 2, .26, 5, SHOT.needle, a);
    else if (m.type === 'rime') { if (abs(m.x - this.players[0].x) < 3.5) this.shoot(m.x, m.y - .3, PI, 1.2, SHOT.icicle, { g: 7 }); else this.shoot(m.x, m.y, a, 4, SHOT.icicle); } else if (m.type === 'prism') this.fan(m.x, m.y, 3, .7, 4, SHOT.bead, a); else if (m.type === 'mirror') this.fan(m.x, m.y, 2, .22, 5.4, SHOT.mirror, a); else if (m.type === 'mote') this.shoot(m.x, m.y, a, 4.2, SHOT.bead);
  }
  inSun(x) { for (const b of this.beams) if (abs(x - b.x) < b.w) return true; return false; }
  // ---- the cart ------------------------------------------------------------------
  hurt(p) {
    if (p.inv > 0 || this.over || this.ending) return; if (this.o.god) { this.stat.hits++; p.inv = R.invuln; return; } p.inv = R.invuln; this.stat.hits++; this.zoneHits++; this.chain = 0; this.mult = 1; if (this.o.mode === 'attack') { this.score = max(0, this.score - 1500); } else this.panes--; p.lvl = max(1, p.lvl - 1); this.freeze = .10;
    this.e('hurt', { x: p.x, y: this.railY + .9, panes: this.panes, p: p.id }); for (const s of this.shots) if (s.on && hypot(s.x - p.x, s.y - this.railY) < 5) this.puff(s);
    if (this.panes === 1) this.say('last', false); else this.say('crack');
    if (this.panes <= 0 && this.o.mode !== 'attack') { this.over = true; this.setPhase('over'); this.e('over', { canContinue: this.continues > 0 && (this.o.mode === 'story' || this.o.mode === 'rush') }); }
  }
  carryOn() { this.continues--; this.used++; this.panes = this.panesMax; this.over = false; this.score = 0; this.chain = 0; this.mult = 1; for (const p of this.players) { p.inv = 3; p.lvl = max(2, p.lvl); } for (const s of this.shots) s.on = false; this.setPhase(this.bosses.length ? 'boss' : 'wave'); if (!this.queue) this.queue = []; this.e('carry', {}); this.supply(false); }
  updatePlayer(p, dt) {
    const i = p.in, lim = this.hw - .75 * this.k; let lo = -lim + this.walls[0], hi = lim - this.walls[1]; const ox = p.x; if (this.players.length > 1) { const q = this.players[1 - p.id]; if (p.x < q.x) hi = min(hi, q.x - .7 * this.k); else lo = max(lo, q.x + .7 * this.k); }
    if (i.tx !== null && i.tx !== undefined) { const d = clamp(i.tx, lo, hi) - p.x, m = R.drag * dt; p.x += clamp(d, -m, m); } else p.x += i.x * R.move * (i.slow ? R.slow : 1) * dt * (this.W < 14 ? .8 : 1);
    p.x = clamp(p.x, lo, hi); p.vx = (p.x - ox) / dt; p.lean += (clamp(p.vx * .02, -.24, .24) - p.lean) * min(1, dt * 14); p.inv = max(0, p.inv - dt); p.recoil = max(0, p.recoil - dt * 9); p.fireT -= dt; p.lit = this.inSun(p.x);
    if (i.fire && p.fireT <= 0 && this.phase !== 'intro' && this.phase !== 'over' && !this.ending) this.fire(p);
  }
  updateBolts(dt) {
    for (const b of this.bolts) if (b.on) {
      b.t += dt; if (b.kind === 'homing' && b.t < 1.1) { let best = null, bd = 60; for (const m of this.moths) if (m.on && m.y < this.H && (m.type !== 'mirror' || m.open > .5 || m.side)) { const dx = m.x - b.x, dy = m.y - b.y, d = dx * dx + dy * dy; if (d < bd && dy > -1) { bd = d; best = m; } } for (const B of this.bosses) for (const q of B.parts) if (q.on && !q.shield) { const dx = q.x - b.x, dy = q.y - b.y, d = dx * dx + dy * dy; if (d < bd * 1.4 && dy > -1) { bd = d; best = q; } } if (best) { const a = atan2(best.x - b.x, best.y - b.y); let d = ((a - b.a + PI * 5) % TAU) - PI; b.a += clamp(d, -dt * 5.2, dt * 5.2); const v = hypot(b.vx, b.vy); b.vx = sin(b.a) * v; b.vy = cos(b.a) * v; } }
      b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > this.H + .6 || abs(b.x) > this.hw + 1.5 || b.y < 0) { b.on = false; continue; }
      if (this.bigLens && !b.prism && b.t > .05) { const L = this.bigLens, d = hypot(b.x - L.x, b.y - L.y); if (d < L.r) { b.prism = true; const n = 3; for (let i = 0; i < n; i++) { const a = b.a + (i - 1) * .30 + sin(L.a) * .22; if (i === 1) { const v = hypot(b.vx, b.vy); b.a = a; b.vx = sin(a) * v; b.vy = cos(a) * v; b.hue = 2; } else this.bolt(b.x, b.y, a, b.kind, b.dmg * .75, b.r / this.k, b.pl, { prism: true, hue: i ? 3 : 1, sun: b.sun }); } this.e('prism', { x: b.x, y: b.y }); } }
      let dead = false;
      if (this.lamp && this.lamp.hp > 0 && hypot(b.x - this.lamp.x, b.y - this.lamp.y) < .55 * this.k) { this.lamp.hp--; this.lamp.flash = 1; dead = true; this.e(this.lamp.hp ? 'bell' : 'secret', { x: this.lamp.x, y: this.lamp.y }); if (!this.lamp.hp) { this.stat.secret[this.zone] = true; this.addScore(5000, this.lamp.x, this.lamp.y); this.addPick('pane', this.lamp.x / this.hw * .8, null, 0, this.lamp.y); this.say('secret', false); } }
      if (!dead) for (const h of this.haz) if (h.on && h.hp > 0 && (h.kind === 'block' || h.kind === 'icicle') && hypot(b.x - h.x, b.y - h.y) < h.r + b.r) { h.hp -= b.dmg; h.flash = 1; dead = true; this.e('hit', { x: b.x, y: b.y, type: 'rime' }); if (h.hp <= 0) this.breakHaz(h); break; }
      if (!dead) for (const m of this.moths) if (m.on && m !== b.hit) { const rr = m.size * (m.side ? .25 : .34) * m.scale + b.r, cx = m.x + m.side * m.size * .20; if (abs(b.y - m.y) < rr && abs(b.x - cx) < rr) { if (this.hitMoth(m, b)) { if (b.pierce > 0 && !(m.on && m.open < .5)) { b.pierce--; b.hit = m; } else dead = true; break; } } }
      if (!dead) for (const B of this.bosses) { const q = B.collide(b); if (q) { dead = !(b.pierce > 0 && B.id === 'larva'); if (!dead) { b.pierce--; } break; } }
      if (dead) b.on = false;
    }
  }
  breakHaz(h) {
    h.on = false; this.e(h.kind === 'block' ? 'blockbreak' : 'icebreak', { x: h.x, y: h.y });
    if (h.kind === 'block') { const R0 = 3.4 * this.k; for (const m of this.moths) if (m.on && hypot(m.x - h.x, m.y - h.y) < R0) { if (MOTH[m.type].splits && !m.side && !m.angry && m.type !== 'prism') { this.stat.iceKills++; this.kill(m, null, 'ice'); } else this.kill(m, null, 'ice'); } for (const B of this.bosses) B.blast(h.x, h.y, R0, 10); for (const s of this.shots) if (s.on && hypot(s.x - h.x, s.y - h.y) < R0) this.puff(s); }
  }
  updateShots(dt) {
    const cy = this.railY + .95 * R.cartScale * this.k;
    for (const s of this.shots) if (s.on) {
      s.t += dt; if (s.g) s.vy -= s.g * dt; if (s.wave) { s.bx += s.vx * dt; s.by += s.vy * dt; const q = sin(s.t * 3.4) * s.wave; s.x = s.bx + q; s.y = s.by; } else { s.x += s.vx * dt; s.y += s.vy * dt; } if (s.turn) { const c = cos(s.turn * dt), n = sin(s.turn * dt), vx = s.vx * c + s.vy * n; s.vy = -s.vx * n + s.vy * c; s.vx = vx; }
      s.a = atan2(s.vx, s.vy); if (s.t > s.life || s.y < .2 || abs(s.x) > this.hw + 2.5 || s.y > this.H + 2.5) { s.on = false; if (s.y < this.railY && s.kind === SHOT.icicle) this.e('tink', { x: s.x, y: s.y }); continue; }
      if (s.y < cy + 1.2) for (const p of this.players) if (p.inv <= 0 && hypot(s.x - p.x, s.y - cy) < s.r * .72 + R.hitR * this.k) { s.on = false; this.hurt(p); break; } else if (!s.near && p.inv <= 0 && hypot(s.x - p.x, s.y - cy) < .62 * this.k) { s.near = 1; this.addScore(20, s.x, s.y, false); this.e('graze', { x: s.x, y: s.y }); }
    }
  }
  updatePicks(dt) {
    for (const p of this.picks) if (p.on) {
      p.t += dt; const floorY = this.railY + 1.0 * R.cartScale * this.k; if (p.y > floorY) { p.y -= R.pickFall * dt * (p.kind === 'beacon' ? 1.6 : 1); p.x += sin(p.t * 1.7) * .5 * dt; } else { p.y = floorY; p.rest += dt; }
      if (p.cyc) p.lens = LETTER[1 + floor(((this.beat) / 4) % 3)];
      if (this.o.charm === 'magnet' && p.kind !== 'beacon') { const q = this.players[0]; p.x += clamp(q.x - p.x, -1, 1) * 1.6 * dt; } p.x = clamp(p.x, -this.hw + 1, this.hw - 1);
      if (p.rest > (p.kind === 'beacon' ? 22 : 5)) { p.on = false; this.e('fade', { x: p.x, y: p.y }); if (p.kind === 'beacon') this.meter = R.beaconNeed * .6; continue; }
      for (const q of this.players) if (abs(q.x - p.x) < .85 * this.k && p.y < this.railY + 2.3 * this.k) { p.on = false; this.take(p, q); if (p.pair) for (const o of this.picks) if (o.on && o.pair) { o.on = false; this.e('fade', { x: o.x, y: o.y }); } break; }
    }
  }
  take(p, q) {
    this.addScore(500, p.x, p.y, false);
    if (p.kind === 'lens') { this.stat.lenses++; if (q.lens === p.lens) q.lvl = min(4, q.lvl + 1); else { q.lens = p.lens; if (q.lvl < 2) q.lvl = min(2, q.lvl + 1); } if (q.lvl === 4) this.stat.max[q.lens] = true; this.e('lens', { x: p.x, y: p.y, lens: q.lens, lvl: q.lvl, p: q.id }); }
    if (p.kind === 'pane') { if (this.panes < this.panesMax + 2) this.panes++; this.e('pane', { x: p.x, y: p.y, panes: this.panes }); }
    if (p.kind === 'beacon') { this.meter = 0; this.beam = { t: 0, x: q.x }; this.stat.beams++; this.e('beam', {}); this.freeze = .08; }
  }
  updateBeam(dt) {
    const B = this.beam; if (!B) return; B.t += dt; const T = R.beaconTime; if (B.t > T) { this.beam = null; return; } B.x = sin(-PI / 2 + B.t / T * PI * 2.5) * this.hw * .9; B.w = 1.9 * this.k * min(1, B.t * 4) * min(1, (T - B.t) * 3);
    for (const s of this.shots) if (s.on && B.t > .15) this.puff(s); for (const m of this.moths) if (m.on && abs(m.x - B.x) < B.w && m.y < this.H) this.kill(m, null, 'beam'); for (const h of this.haz) if (h.on && (h.kind === 'icicle' || h.kind === 'bolt') && abs(h.x - B.x) < B.w) h.kind === 'icicle' ? this.breakHaz(h) : h.on = false; for (const q of this.bosses) q.burn(B.x, B.w, 26 * dt);
  }
  updateHaz(dt) {
    const cy = this.railY + .95 * R.cartScale * this.k;
    for (const h of this.haz) if (h.on) {
      h.t += dt; h.flash = max(0, h.flash - dt * 6);
      if (h.kind === 'block') { if (h.leave) { h.y += dt * 4; if (h.y > this.H + 3) h.on = false; } else { h.y += (h.ty - h.y) * min(1, dt * 1.5); h.rot = sin(h.t * 1.1) * .10; h.x += cos(h.t * 1.1) * .10 * dt * 3; if (h.t > 45) h.leave = 1; } }
      if (h.kind === 'icicle') { if (h.st === 0) { h.x += sin(h.t * 60) * .006; if (h.t > .95 * this.d.warn) { h.st = 1; h.vy = 0; this.e('icefall', { x: h.x }); } } else { h.vy -= 15 * dt; h.y += h.vy * dt; if (h.y < this.railY + .5) { h.on = false; this.e('icebreak', { x: h.x, y: this.railY + .3 }); for (const s of [-1, 1]) this.shoot(h.x, this.railY + .7, s * 1.25, 3.4, SHOT.icicle, { g: 8, life: 1.4 }); } } for (const p of this.players) if (p.inv <= 0 && abs(h.x - p.x) < h.r * .55 + R.hitR && h.y < cy + 1.3 && h.y > cy - 1) { this.hurt(p); h.on = false; this.e('icebreak', { x: h.x, y: h.y }); } }
      if (h.kind === 'column' || h.kind === 'bolt') { const T = h.warn * this.d.warn; if (h.st === 0 && h.t > T) { h.st = 1; h.t = 0; this.e(h.kind === 'bolt' ? 'thunder' : 'column', { x: h.x }); } if (h.st === 1) { if (h.t < h.hold - .08) for (const p of this.players) if (p.inv <= 0 && abs(p.x - h.x) < h.w * .5 + R.hitR * .5) this.hurt(p); if (h.t > h.hold) h.on = false; } }
      if (h.kind === 'swing') { h.ang = h.amp * sin(h.t * h.rate + h.ph); h.x = h.ox + sin(h.ang) * h.len; h.y = h.oy - cos(h.ang) * h.len; h.warnK = h.t < 1.3 ? h.t / 1.3 : 1; if (h.t > 1.3) for (const p of this.players) if (p.inv <= 0 && hypot(h.x - p.x, h.y - cy) < h.r + R.hitR) this.hurt(p); if (h.t > h.life) { h.on = false; } }
    }
  }
  updateZone(dt) {
    const z = this.zone, t = this.time; this.beams = []; this.walls = [this.walls[0] || 0, this.walls[1] || 0]; this.bigLens = null; this.sway = 0; const play = this.phase === 'wave' || this.phase === 'boss' || this.phase === 'warn' || this.phase === 'rest';
    if (z === 'chapel') { const g = [[-.55, .055, 0], [.02, .07, 2.1], [.58, .045, 4.4]]; for (const [c, v, p] of g) this.beams.push({ x: this.px(c + .22 * sin(t * v * 2 + p)), w: .85 * this.k }); }
    let wl = 0, wr = 0; if (z === 'icearch' && play) { const a = this.W * .24, q = this.beat / 32; wl = a * smooth(.5 + .75 * sin(q * TAU)) * smooth(this.phaseT / 3 + (this.waveI > 0 ? 1 : 0)); wr = a * smooth(.5 + .75 * sin(q * TAU + 2.2)) * smooth(this.phaseT / 3 + (this.waveI > 0 ? 1 : 0)); if (this.waveI < 0) wl = wr = 0;
      if (floor(this.beat) !== floor(this.stepBeat) && floor(this.beat) % max(3, 8 - this.loop - (this.d.habits ? 2 : 0)) === 0 && this.phase === 'wave' && this.r() < .85) { const x = clamp(this.players[0].x + (this.r() - .5) * 7, -this.hw + 1, this.hw - 1); this.addHaz('icicle', x, this.H - .15, { hp: 2, r: .42 * this.k }); this.e('icewarn', { x }); } }
    this.walls[0] += clamp(wl - this.walls[0], -dt * 1.1, dt * 1.1); this.walls[1] += clamp(wr - this.walls[1], -dt * 1.1, dt * 1.1);
    if (z === 'blacksea') this.sway = sin(t * .8) * .6 + sin(t * 1.31) * .4;
    if (z === 'lantern') { this.lensAng += dt * .55; this.bigLens = { x: this.px(sin(t * .21) * .5), y: this.py(.36), r: 1.25 * this.k, a: this.lensAng }; }
    if ((this.zoneI >= 3 || this.loop > 0 || this.o.mode === 'rush') && this.meter >= R.beaconNeed && !this.beam && !this.picks.some(p => p.on && p.kind === 'beacon') && play) { const p = this.addPick('beacon', this.players[0].x > 0 ? -.55 : .55, null, 0); this.meter = R.beaconNeed - .01; if (p) { this.e('beaconReady', { x: p.x }); this.say('beacon'); } }
    if (this.lamp) { this.lamp.flash = max(0, this.lamp.flash - dt * 5); this.lamp.t += dt; }
  }
  // ---- one step -------------------------------------------------------------------
  step(dt) {
    if (this.freeze > 0) { this.freeze -= dt; return; } if (this.slowmo > 0) { this.slowmo -= dt; dt *= .35; }
    this.stepBeat = this.beat; this.time += dt; this.beat += dt * this.bpm / 60 * (1 + clamp(this.pull, -.06, .06)); this.phaseT += dt; const pb = this.beat - this.phaseB;
    if (this.phase !== 'over') { this.updateZone(dt); if (this.o.mode === 'rush') this.rushT += dt; this.sinceDrop += dt; }
    for (const p of this.players) this.updatePlayer(p, dt); if (this.phase === 'over') { this.updateShots(dt); return; }
    if (this.phase === 'intro' && pb > 5) { if (this.o.mode === 'rush') { this.miniDone = true; this.warnBoss(MINI[this.zone], true); } else { this.waveI = -1; this.restDone = this.miniDone = false; if (this.o.fromRest) { this.o.fromRest = false; this.waveI = 4; } this.nextWave(); } }
    else if (this.phase === 'rest' && pb > 14 && !this.picks.some(p => p.on && p.pair)) this.nextWave();
    else if (this.phase === 'warn' && this.phaseT > 3.2) { this.setPhase('boss'); const B = makeBoss(this.pending, this); this.bosses = [B]; this.boss = B; this.e('boss', { id: this.pending, mini: this.mini }); }
    else if (this.phase === 'wave') this.runWave(pb); else if (this.phase === 'gap') this.gapStep(); else if (this.phase === 'bossdown' && this.phaseT > (this.mini ? 3.0 : 6.0)) this.afterBoss();
    if (this.phase === 'boss') { for (const b of this.bosses) b.step(dt); if (this.sinceDrop > 42 * this.d.supply && !this.picks.some(p => p.on)) this.supply(false); if (!this.bosses.some(b => !b.dead)) this.bossDown(); }
    if (this.o.mode === 'attack') { this.attackT -= dt; if (this.attackT <= 0) { this.won = true; this.setPhase('over'); this.over = true; this.e('attackEnd', {}); } }
    for (const m of this.moths) if (m.on) this.updateMoth(m, dt); this.updateHaz(dt); this.updateBolts(dt); this.updateShots(dt); this.updatePicks(dt); this.updateBeam(dt);
    if (this.phase === 'wave' || this.phase === 'boss') { this.chainT -= dt; if (this.chainT <= 0 && this.chain) { if (this.mult > 1) this.e('chainBreak', { k: this.mult }); this.chain = 0; this.mult = 1; } }
    let live = 0; for (const s of this.shots) if (s.on) live++; this.live = live; this.dim += (min(1, live / 90) - this.dim) * min(1, dt * 1.5);
  }
  runWave(pb) {
    while (this.queue.length && this.beat >= this.queue[0].b) this.enter(this.queue.shift()); const alive = this.moths.filter(m => m.on);
    if (this.dropDue && this.beat > this.dropDue) { this.dropDue = 0; this.supply(false); }
    if (this.beat > this.diveAt) { const c = alive.filter(m => (m.st === 'form' || (m.st === 'half' && !m.fusing && m.age > 1)) && m.type !== 'gleaner'); const D = this.def.dive; let n = D[1] + (this.d.habits ? 1 : 0); while (n-- > 0 && c.length) { const m = c.splice(floor(this.r() * c.length), 1)[0]; const st = m.type === 'cinder' ? 'plunge' : m.type === 'lancet' ? 'plunge' : m.st === 'half' ? 'scissor' : D[2]; if (m.st === 'half') m.back = 'half', m.alone = m.alone || 0; this.dive(m, st); if (m.link && m.link.on) { this.dive(m.link, 'wire'); m.style = 'wire'; } } this.diveAt = this.beat + D[0] * this.d.dive * (alive.length < 4 ? .6 : 1) / (1 + this.loop * .1); }
    const limit = this.o.mode === 'attack' ? 26 : 44; if (!this.queue.length && pb > 6 && alive.length && alive.length <= 2 && pb < limit && this.waveI !== 4 && this.waveI !== 7) { this.phaseB = this.beat; this.setPhase('gap'); return; }
    if (!this.queue.length && (alive.length === 0 || pb > limit)) { if (alive.length) for (const m of alive) { m.st = 'leave'; } else if (pb < limit) { this.addScore(1000 + 200 * this.waveI, 0, this.H * .6, false); this.e('waveClear', {}); } this.phaseB = this.beat; this.queue = []; this.gap = (this.gap || 0); if (!alive.length || pb > limit) { this.setPhase('gap'); } }
  }
  bossDown() { const id = this.pending; this.stat.boss[id] = (this.stat.boss[id] || 0) + 1; if (this.o.players > 1 && !this.mini) this.stat.coopBoss++; for (const s of this.shots) if (s.on) this.puff(s); for (const m of this.moths) if (m.on) this.kill(m, null, 'end'); for (const h of this.haz) h.on = false; this.addScore(this.mini ? 6000 : 20000, 0, this.H * .6, false); this.setPhase('bossdown'); if (this.mini) { this.say(this.zone + '_miniend', false); } else { this.say(this.zone + '_end', false); if (this.zoneHits === 0) { this.stat.perfectZones++; this.addScore(15000, 0, this.H * .5, false); this.e('perfect', {}); } if (this.zoneFused === 0) this.stat.noFuse++; } this.e('bossDown', { id, mini: this.mini }); }
  afterBoss() {
    this.bosses = []; this.boss = null; const rush = this.o.mode === 'rush';
    if (this.mini) { if (rush) { this.warnBoss(BOSS[this.zone], false); return; } this.addPick('pane', this.r() * .8 - .4, null, 0); this.setPhase('gap'); return; }
    if (this.panes < this.panesMax) { this.panes++; this.e('pane', { x: 0, y: this.railY, panes: this.panes, gift: true }); }
    if (this.zoneI === 4) { if (rush || (this.o.mode === 'story')) { this.won = true; this.over = true; this.setPhase('over'); this.e('win', { rush }); return; } this.zoneI = 0; this.loop++; } else this.zoneI++;
    this.restDone = this.miniDone = false; this.startZone();
  }
  // the pause between waves
  gapStep() { if (this.phase === 'gap' && (this.beat - this.phaseB > 2.5)) this.nextWave(); }
}
