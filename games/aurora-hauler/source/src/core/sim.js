// Aurora Hauler. Produced by Jack Orville Rose Jr. The rules. Runs in fixed steps and never draws anything, so robots can play it too.
import { CFG, DIFF, ROVERS, zoneOf, zoneStart, zoneEnd } from '../data/config.js';
import { HAUL, BLACK, BOSSROAD } from '../data/course.js';
import { clamp, lerp, Rng, boxHit, smooth } from './util.js';
import { Road } from './road.js';
import { spawn, stepFoes, touches, FOES } from './foes.js';
import { makeBoss, stepBoss, BOSS } from './bosses.js';
const R = CFG.rover, G = CFG.gun, GU = 2 * R.jumpH / (R.jumpT * R.jumpT);
const KINDS = ['wide', 'lance', 'seek'];
export class Sim {
  constructor(o = {}) {
    this.o = { mode: 'haul', diff: 'normal', seed: 1, players: 1, start: 0, rover: 'six', tool: 'twin', assist: {}, ...o };
    this.D = { ...DIFF[this.o.diff] }; this.rng = new Rng(this.o.seed); this.uid = 1; this.events = []; this.time = 0;
    this.black = this.o.mode === 'black'; this.segs = this.black ? BLACK : HAUL; this.endless = this.o.mode === 'endless'; this.rush = this.o.mode === 'rush';
    this.lives = this.D.lives; this.conts = this.D.conts; this.score = 0; this.nextLife = CFG.score.life; this.chain = 0; this.chainT = 0; this.best = 0; this.kills = 0; this.deaths = 0; this.used = 0; this.mittens = new Set(this.o.mittens || []); this.found = []; this.secrets = [];
    this.segStat = { t: 0, hit: 0, best: 0 }; this.zoneT = 0; this.powerT = CFG.power.every * 0.42; this.tries = 0; this.over = 0; this.done = 0; this.state = 'play'; this.stateT = 0; this.seg = this.o.start; this.level = 0; this.tally = { shots: 0, hits: 0, gold: 0, craters: 0 };
    this.players = []; for (let i = 0; i < this.o.players; i++) this.players.push(this.mkPlayer(i)); this.begin(this.o.start, true, true);
  }
  mkPlayer(i) { const V = ROVERS[i ? 'nine' : this.o.rover] || ROVERS.six, hull = Math.max(1, this.D.hull + (i ? 0 : V.hull) + (this.o.assist.hull || 0)); return { i, V, x: 0, y: 0, vx: R.cruise, vy: 0, off: 0, ground: 1, slab: null, coyote: 0, buf: 0, cut: 0, duck: 0, hull, hullMax: hull, shield: 0, inv: 0, dead: 0, tool: i ? 'twin' : this.o.tool, lvl: this.o.tool === 'twin' || i ? 0 : 1, cd: 0, air: 0, fall: 0, airKills: 0, jumped: 0, tilt: 0, wasJump: 0, flash: 0, overGap: null, steam: 0 }; }
  ev(e, d) { this.events.push({ e, x: d?.x, y: d?.y, d }); if (this.events.length > 400) this.events.shift(); }
  powerAvg() { return this.players.reduce((a, p) => a + p.lvl, 0) / this.players.length; }
  near(x) { let b = null; for (const p of this.players) if (!p.dead && (!b || Math.abs(p.x - x) < Math.abs(b.x - x))) b = p; return b || this.players[0]; }
  // ---------------- the plan for the road ahead
  begin(seg, first, fresh, at = 'start', phase = 0) {
    this.road = new Road(); this.foes = []; this.shots = []; this.fire = []; this.beams = []; this.marks = []; this.picks = []; this.trig = []; this.boss = null; this.stun = 0; this.pull = 0; this.windO = null; this.cam = 0; this.vs = R.cruise; this.gy = 0; this.queue = []; this.hold = 0; this.items = null;
    this.seg = seg; this.zone = this.endless ? this.zone ?? 0 : zoneOf(seg); this.at = at; this.bphase = phase; this.road.flat(60 + (fresh ? 24 : 12)); this.first = first; if (this.endless || this.rush) this.queue.push({ q: 'next' }); else this.plan(seg, at); this.segStat = { t: 0, hit: 0, best: 0 };
    for (const p of this.players) { Object.assign(p, { x: this.cam - p.i * 3.4, y: 0, vx: R.cruise, vy: 0, off: 0, ground: 1, slab: null, dead: 0, fall: 0, inv: fresh ? 0 : 1.2, cd: 0, buf: 0, hull: p.hullMax, overGap: null, steam: 0 }); }
    this.ev('begin', { seg, first, at });
  }
  plan(seg, at = 'start') {
    const s = this.segs[seg]; if (at === 'start') { s.waves.forEach((w, i) => this.queue.push({ q: 'wave', w, seg, i })); if (s.rest) this.queue.push({ q: 'rest', seg }); }
    if (s.mini && at !== 'boss') this.queue.push({ q: 'boss', type: s.mini, seg, mini: 1 }); if (s.boss) this.queue.push({ q: 'boss', type: s.boss, seg });
    this.queue.push({ q: 'cp', seg });
  }
  feed() {
    while (this.queue.length && this.road.end - this.cam < 95 && !this.hold) {
      const q = this.queue.shift(), x0 = this.road.end;
      if (q.q === 'wave') { this.lay(q.w, q.seg); this.trig.push({ x: x0 + 4, f: () => { this.wave = q.w.n; this.ev('wave', { n: q.w.n, i: q.i, seg: q.seg }); if (q.w.say && this.first) this.ev('say', { key: (this.black ? 'x' : '') + q.w.say }); } }); }
      else if (q.q === 'rest') { this.road.flat(30); for (let i = 0; i < 9; i++) this.road.add('spark', x0 + 4 + i * 2.6, { y: this.road.y + 1 + Math.sin(i * 0.9) * 0.8 + 0.4 }); this.road.flat(16); this.trig.push({ x: x0, f: () => { this.ev('rest', {}); this.ev('say', { key: 'rest.' + this.zone }); this.pod('shield'); } }); }
      else if (q.q === 'boss') { this.hold = 1; this.road.flat(34); this.trig.push({ x: x0 - 2, f: () => { this.ev('warning', { type: q.type, name: BOSS[q.type].name, mini: q.mini }); this.ev('say', { key: 'warn.' + q.type }); } }); this.trig.push({ x: x0 + 22, f: () => { this.boss = makeBoss(this, q.type, q.mini ? 0 : Math.min(this.bphase, BOSS[q.type].hp.length - 1)); this.at = q.mini ? 'mini' : 'boss'; this.first = this.first && !this.tries; this.bossSeen = { type: q.type, mini: q.mini }; this.ev('boss', this.boss); this.ev('say', { key: 'boss.' + q.type }); } }); }
      else if (q.q === 'cp') { this.road.flat(14); const x = this.road.end - 4; this.road.add('arch', x, { seg: q.seg }); this.trig.push({ x, f: () => this.checkpoint(q.seg) }); this.hold = 2; }
      else if (q.q === 'next') this.nextEndless(x0);
      else if (q.q === 'flat') this.road.flat(q.n);
    }
    if (this.hold === 1) while (this.road.end - this.cam < 95) { const b = this.boss, t = b ? BOSSROAD[b.type][b.phase] || BOSSROAD[b.type][0] : '20'; if (b && b.dead) { this.road.flat(20); break; } this.road.lay(t, this.rng, false, { whole: 1, noMitten: 1 }); }
    if (this.hold === 2) while (this.road.end - this.cam < 95) this.road.flat(20);
  }
  lay(w, seg) {
    const x0 = this.road.end; this.road.lay(w.road, this.rng, this.first, { seg, noMitten: this.mittens.has(this.mkey(seg)) || this.endless }); const len = this.road.end - x0;
    let far = 0; const F = w.foes.split(' ').map(t => { const m = t.match(/^(\d+):(\w+)\*(\d+)$/); far = Math.max(far, +m[1]); return m; }), k = Math.min(1.25, Math.max(0.6, (len - 20) / Math.max(far, 1)));
    for (const m of F) { let n = +m[3]; if (this.endless && this.level > 3) n += Math.floor(this.level / 5); this.trig.push({ x: x0 - 14 + m[1] * k, f: () => spawn(this, m[2], n, this.first ? { v: (+m[1]) % 4 } : {}) }); }
  }
  mkey(seg) { return (this.black ? 'x' : '') + seg; }
  nextEndless(x0) {
    if (this.rush) { const L = ['nine', 'gantry', 'crab', 'auger', 'hook', 'shear', 'twins', 'rookery', 'four', 'warden']; if (this.level >= L.length) { this.trig.push({ x: x0, f: () => { this.state = 'finish'; this.stateT = 0; } }); this.hold = 2; return; } const z = Math.floor(this.level / 2); this.trig.push({ x: x0 - 30, f: () => { if (z !== this.zone) { this.zone = z; this.ev('zone', { z }); } for (const p of this.players) p.hull = p.hullMax; if (this.level % 2 === 1 || !this.level) this.pod(); } }); this.road.flat(26); this.queue.push({ q: 'boss', type: L[this.level], mini: this.level % 2 === 0, seg: 0 }, { q: 'next' }); this.level++; return; }
    const n = this.level++, pool = []; const z = Math.floor(n / 5) % 5; const src = n > 24 ? BLACK : HAUL; for (let i = zoneStart[z]; i <= zoneEnd[z]; i++) pool.push(...src[i].waves.map(w => [w, i])); const [w, s] = this.rng.pick(pool.filter(p => p[0] !== this.lastW)); this.lastW = w;
    this.trig.push({ x: x0 - 20, f: () => { this.D.fire = DIFF[this.o.diff].fire * Math.max(0.6, 1 - n * 0.012); this.D.shot = DIFF[this.o.diff].shot * Math.min(1.35, 1 + n * 0.008); if (n % 5 === 0) { this.zone = z; this.ev('zone', { z }); } this.ev('stage', { n: n + 1 }); for (const p of this.players) p.hull = Math.min(p.hullMax, p.hull + 1); } });
    this.first = false; this.lay(w, s); if (n % 5 === 4) this.queue.push({ q: 'boss', type: n % 10 === 9 ? ['gantry', 'auger', 'shear', 'rookery', 'warden'][z] : ['nine', 'crab', 'hook', 'twins', 'four'][z], mini: n % 10 !== 9, seg: 0 }); this.queue.push({ q: 'next' });
  }
  checkpoint(seg) {
    const s = this.segStat, end = zoneEnd.includes(seg) && zoneOf(seg) !== zoneOf(seg + 1) || seg === 25; let bonus = CFG.score.checkpoint; if (!s.hit) bonus += CFG.score.noHit; this.add(bonus); for (const p of this.players) { p.hull = p.hullMax; if (p.dead) this.revive(p); }
    this.ev('checkpoint', { seg, noHit: !s.hit, t: s.t, best: s.best, bonus, end }); this.segStat = { t: 0, hit: 0, best: 0 }; this.at = 'start'; this.bphase = 0; this.tries = 0; this.first = true;
    if (seg === 25) { this.state = 'choice'; this.stateT = 0; this.ev('choice', {}); return; }
    if (end) { const par = this.black ? 215 : 205, left = Math.max(0, Math.round(par - this.zoneT)), tb = CFG.score.zone + left * CFG.score.parSec; this.add(tb); this.ev('zoneclear', { z: this.zone, t: this.zoneT, par, bonus: tb }); this.state = 'zone'; this.stateT = 0; }
    this.seg = seg + 1; this.hold = 0; if (!end) { this.zone = zoneOf(seg + 1); this.plan(seg + 1); this.ev('segment', { seg: seg + 1 }); }
  }
  // the screen calls this after a zone card or scene
  enterZone() { this.zone = zoneOf(this.seg); this.zoneT = 0; const pw = this.players.map(p => [p.tool, p.lvl, p.shield]); this.state = 'play'; this.first = true; this.begin(this.seg, true, true); this.players.forEach((p, i) => { [p.tool, p.lvl, p.shield] = pw[i]; }); this.ev('zone', { z: this.zone }); }
  pod(kind) { spawn(this, 'pod', 1, { gift: kind || this.gift() }); }
  gift() { const p = this.players[0]; if (this.rng.f() < 0.22 && !p.shield) return 'shield'; if (p.tool !== 'twin' && p.lvl < 3 && this.rng.f() < 0.55) return p.tool; return this.rng.pick(KINDS); }
  // ---------------- tools the enemies use
  solid(x) { for (let i = 0; i < 12; i++) { let ok = true; for (let d = -2.5; d <= 2.5; d += 1.25) if (this.road.under(x + d).gap || this.road.under(x + d).slab) ok = false; if (ok) return x; x += 1.5; } return x; }
  aim(x, y, sp, n = 1, spread = 0) { const p = this.near(x), s = sp * this.D.shot; let tx = p.x, ty = p.y + 1.05; if (this.D.lead) { const t = Math.hypot(tx - x, ty - y) / s; tx += clamp((p.vx - this.vs), -5, 5) * t * 0.8; } const a = Math.atan2(ty - y, tx - x); for (let i = 0; i < n; i++) this.pearl(x, y, a + (i - (n - 1) / 2) * spread, s); this.ev('efire', { x, y }); }
  fan(x, y, sp, n, mid, arc) { const s = sp * this.D.shot, j = this.rng.r(-0.08, 0.08); for (let i = 0; i < n; i++) this.pearl(x, y, mid + (n > 1 ? (i / (n - 1) - 0.5) * arc : 0) + j, s); this.ev('efire', { x, y }); }
  shotsFrom(p, sp, n) { if (p.on) this.aim(p.x, p.y, sp, n, 0.6); }
  pearl(x, y, a, s) { if (this.shots.length < 300) this.shots.push({ id: this.uid++, k: 'pearl', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 0, r: 0.15, t: 0 }); }
  lob(x, y, more = 0) { const p = this.near(x), t = 1.15 / Math.sqrt(this.D.shot), dx = p.x + more - x; this.shots.push({ id: this.uid++, k: 'lob', x, y, vx: dx / t, vy: (this.gy + 0.4 - y) / t + 0.5 * 15 * t, g: 15, r: 0.24, t: 0 }); this.ev('lob', { x, y }); }
  beam(o) { this.beams.push({ id: this.uid++, t: 0, warn: 0.9 * this.D.warn, dur: 0.32, hit: 0, ...o, ...(o.warn ? { warn: o.warn * this.D.warn } : {}) }); this.ev('beamwarn', { x: this.cam + 8, y: this.gy + (o.y || 4), low: o.y < 1 }); }
  column(rx, warn, dur, src) { this.beams.push({ id: this.uid++, t: 0, warn: warn * this.D.warn, dur, col: 1, x: this.cam + rx, src, hit: 0 }); this.ev('beamwarn', { x: this.cam + rx, y: 4 }); }
  warnLine(y, t) { this.marks.push({ id: this.uid++, k: 'line', y, t: 0, dur: t }); }
  clearAhead(x, w = 5.5) { for (const g of this.road.gaps) if (g.x1 > x - w && g.x0 < x + w) return false; for (const p of this.road.props) if (!p.dead && p.kind !== 'spark' && Math.abs(p.x - x) < w) return false; return true; }
  // something heavy lands on the road at screen distance rx
  drop(rx, kind) { let x = this.cam + rx + this.vs * 0.9; for (let i = 0; i < 8 && !this.clearAhead(x); i++) x += 1.2; this.marks.push({ id: this.uid++, k: 'drop', kind, x, t: 0, dur: 0.95 * this.D.warn, ok: this.clearAhead(x) }); this.ev('dropwarn', { x, y: this.gy }); }
  quake(rx) { let x = this.cam + rx + this.vs * 0.5; for (let i = 0; i < 10 && !this.clearAhead(x, 7); i++) x += 1.5; if (!this.clearAhead(x, 7)) return; this.marks.push({ id: this.uid++, k: 'quake', x, w: 4, t: 0, dur: 0.75 * this.D.warn }); this.ev('quakewarn', { x, y: this.gy }); }
  setWind(w) { if (this.windO !== w) { this.windO = w; if (w) this.ev('gust', { w }); } }
  wind() { return this.windO !== null ? this.windO : this.road.wind(this.near(this.cam).x); }
  // ---------------- points
  add(n) { this.score += Math.round(n * this.D.score); if (this.score >= this.nextLife) { this.lifeStep = (this.lifeStep || CFG.score.life) * 1.7; this.nextLife += this.lifeStep; this.lives++; this.ev('life', {}); } }
  mult() { return Math.min(CFG.chain.max, 1 + Math.floor(this.chain / CFG.chain.per)); }
  link(n = 1) { const m = this.mult(); this.chain += n; this.chainT = CFG.chain.hold; this.best = Math.max(this.best, this.chain); this.segStat.best = Math.max(this.segStat.best, this.chain); if (this.mult() > m) this.ev('chain', { m: this.mult() }); }
  // ---------------- one step
  step(dt, inp) {
    if (this.over) return; if (this.state === 'choice') { this.stateT += dt; const I = inp[0] || {}; for (const p of this.players) this.drive(p, inp[p.i] || {}, dt, true); this.scroll(dt); if (this.stateT > 1.2 && I.jump && !this.pickd) { this.pickd = 'give'; } if (this.stateT > 1.2 && I.fire && !this.pickd) this.pickd = 'drive'; if (this.stateT > 9 && !this.pickd) this.pickd = 'drive'; if (this.pickd) { this.done = 1; this.over = 1; this.add(CFG.score.finish + this.lives * 5000); this.ev('finish', { choice: this.pickd }); } return; }
    if (this.state === 'finish') { this.done = 1; this.over = 1; this.add(CFG.score.finish); this.ev('finish', {}); return; }
    if (this.state === 'zone') { this.stateT += dt; for (const p of this.players) if (!p.dead) { this.drive(p, {}, dt, true); p.inv = 1; } this.scroll(dt); this.road.step(dt); return; }
    this.time += dt; this.zoneT += dt; this.segStat.t += dt; this.stateT += dt; if (this.stun > 0) this.stun -= dt;
    if (this.state === 'dead') { this.vs *= Math.exp(-3 * dt); this.cam += this.vs * dt; this.stepShots(dt); stepFoes(this, dt); if (this.stateT > 0.85) this.retry(); return; }
    this.feed(); for (let i = 0; i < this.trig.length; i++) if (this.trig[i].x <= this.cam + 8 - 8) { const t = this.trig.splice(i--, 1)[0]; t.f(); if (this.state !== 'play') return; }
    this.road.step(dt); if ((this.frame = (this.frame | 0) + 1) % 60 === 0) this.road.prune(this.cam);
    for (const p of this.players) if (!p.dead) this.drive(p, inp[p.i] || {}, dt); else { p.dead += dt; if (p.dead > 2.6 && this.lives > 0) { this.lives--; this.revive(p); } }
    this.scroll(dt); stepFoes(this, dt); if (this.boss) { stepBoss(this, this.boss, dt); if (this.boss.dead > 3.2) { const b = this.boss; this.boss = null; this.hold = 0; this.at = b.mini ? 'start' : 'done'; if (b.mini) { this.at = 'aftermini'; } this.ev('bossgone', b); } }
    this.props(dt); this.stepFire(dt); this.stepShots(dt); this.hits(dt);
    if (this.chainT > 0 && (this.chainT -= dt) <= 0) { if (this.chain >= 5) this.ev('chainend', { n: this.chain }); this.chain = 0; }
    this.powerT -= dt * this.D.power; if (this.powerT <= 0) { this.powerT = CFG.power.every; this.pod(); }
  }
  scroll(dt) { const L = this.players.filter(p => !p.dead); if (!L.length) return; const lead = L.length > 1 ? L.reduce((a, p) => a + p.x, 0) / L.length + 0.5 : null, c0 = this.cam; if (lead === null) { this.cam = L[0].x - L[0].off; } else { this.cam += R.cruise * dt; this.cam += (lead - 0.5 - this.cam) * Math.min(1, dt * 2.4); for (const p of L) { const d = p.x - this.cam; if (d > 9) p.x = this.cam + 9; if (d < -5) p.x = this.cam - 5; } } this.vs = clamp((this.cam - c0) / dt, 0, 24); this.gy += (this.road.base(this.cam + 2) - this.gy) * Math.min(1, dt * 5); }
  drive(p, I, dt, auto) {
    const V = p.V, mv = auto ? 0 : I.mv || 0, tgt = mv > 0 ? lerp(R.cruise, R.fast * V.fast, Math.min(1, mv)) : lerp(R.cruise, R.slow * V.slow, Math.min(1, -mv)), dv = clamp(tgt - p.vx, -R.accel * dt, R.accel * dt); p.vx += dv; p.tilt += ((dv / dt / R.accel) * 0.06 - p.tilt) * Math.min(1, dt * 8);
    const want = mv > 0 ? CFG.view.offFast * mv : mv < 0 ? -CFG.view.offSlow * mv : 0; p.off += clamp(want - p.off, -CFG.view.offRate * dt, CFG.view.offRate * dt);
    let vx = p.vx + (p.steam ? 4 : 0); const w = this.wind(); if (!p.ground && !p.steam) vx += w * CFG.wind; if (this.pull) vx += p.ground ? 0.8 : 1.6; p.x += Math.max(2, vx) * dt; if (p.inv > 0) p.inv -= dt; if (p.flash > 0) p.flash -= dt;
    const press = I.jump && !p.wasJump; p.wasJump = I.jump; if (press) p.buf = R.buffer; else p.buf -= dt; p.duck = !auto && I.duck && p.ground ? 1 : 0;
    const u = this.road.under(p.x, p.fall ? 0 : R.grace); if (p.ground) { if (u.y > -50 && u.y - p.y < 0.7) { p.y = u.y; p.coyote = R.coyote; if (u.slab) { if (u.slab.crumble && !u.slab.on) { u.slab.on = 0.001; this.ev('crumble', { x: p.x, y: p.y }); } } p.slab = u.slab; } else { p.ground = 0; p.vy = 0; p.air = 0; } } else p.coyote -= dt;
    if (p.buf > 0 && (p.ground || p.coyote > 0) && !p.steam && !p.fall) { p.vy = GU * R.jumpT * Math.sqrt(V.jump); p.ground = 0; p.coyote = 0; p.buf = 0; p.cut = 0; p.air = 0; p.jumped = 1; p.jx = p.x; this.ev('jump', p); }
    if (!p.ground) {
      p.air += dt; if (p.jumped && !p.steam && !I.jump && p.vy > 0 && !p.cut) { p.vy *= R.cut; p.cut = 1; } let g = GU * (p.vy < 0 ? R.fall : 1); if (!auto && I.duck && p.vy < 6 && !p.fall) g += R.slam * 1.6; p.vy = Math.max(-26, p.vy - g * dt); p.y += p.vy * dt;
      const gp = this.road.gapAt(p.x); if (gp && !p.fall) p.overGap = gp;
      if (p.fall) { if (p.y < this.road.base(p.x) - 2.4) { if (this.D.rescue && p.hull > 1 && !this.o.assist.never) { this.damage(p, 1); p.vy = 21; p.fall = 0; p.steam = 1; p.jumped = 0; this.ev('rescue', p); } else if (this.o.assist.never) { p.vy = 21; p.fall = 0; p.steam = 1; p.jumped = 0; this.ev('rescue', p); } else this.crash(p, 'fall'); } }
      else if (p.vy <= 0 && u.y > -50 && p.y <= u.y) { if (p.y > u.y - 1.0) { p.y = u.y; p.ground = 1; p.jumped = 0; p.steam = 0; this.ev('land', { x: p.x, y: p.y, v: p.vy, air: p.air }); p.vy = 0; if (p.overGap && p.x > p.overGap.x0) { if (!p.overGap.scored) { p.overGap.scored = 1; this.tally.craters++; this.add(CFG.score.crater * this.mult()); this.link(); this.ev('clear', { x: p.x, y: p.y }); } p.overGap = null; } } else p.fall = 1; }
      else if (u.gap && p.y < u.gap.y - 0.35) p.fall = 1;
    }
    // guns
    p.cd -= dt; if (!auto && (I.fire || this.o.assist.auto) && p.cd <= 0 && !p.fall) this.shoot(p);
  }
  shoot(p) {
    const L = p.lvl, gold = !p.ground ? 1 : 0, k = p.tool, fx = p.x + G.muzzleX, fy = p.y + (p.duck ? 0.65 : G.muzzleY), ux = p.x + G.turretX, uy = p.y + (p.duck ? 1.2 : G.turretY); p.cd = 1 / (k === 'lance' ? 4.6 : G.rate); this.tally.shots += 2;
    const add = (x, y, a, sp, o = {}) => { if (this.fire.length < 160) this.fire.push({ id: this.uid++, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, d: 1, r: 0.2, gold, k, life: G.range / sp + (a > 0.6 ? 0.1 : 0), p: p.i, ...o }); }, tilt = gold ? clamp(p.vy * 0.004, -0.09, 0.07) : 0, up = Math.PI / 2;
    if (k === 'twin') { add(fx, fy, tilt, G.speed); add(ux, uy, up, G.up); }
    else if (k === 'wide') { const n = L, s = 0.13; for (let i = -Math.ceil(n / 2); i <= Math.ceil(n / 2); i++) { if (n === 1 && i < 0) continue; add(fx, fy, tilt + Math.max(-0.02, i * s), G.speed, { d: 0.8 }); } for (let i = 0; i <= n; i++) add(ux + (i - n / 2) * 0.35, uy, up - (i - n / 2) * 0.17, G.up, { d: 0.75 }); }
    else if (k === 'lance') { const d = 1.9 + L * 0.55; add(fx, fy, tilt, G.speed * 1.25, { d, r: 0.24 + L * 0.05, pierce: 1 }); add(ux, uy, up, G.up * 1.25, { d, r: 0.24 + L * 0.05, pierce: 1 }); }
    else { add(fx, fy, tilt, G.speed); for (let i = 0; i < L + 1; i++) add(ux + (i - L / 2) * 0.4, uy, up + (i - L / 2) * -0.35, G.up * 0.72, { d: 0.62, seek: 1, life: 1.15 }); }
    this.ev('shot', { x: fx, y: fy, ux, uy, gold, k, p: p.i, duck: p.duck });
  }
  stepFire(dt) {
    const F = this.fire; for (let i = F.length - 1; i >= 0; i--) {
      const s = F[i]; s.life -= dt; if (s.seek) { let b = null, bd = 90; for (const f of this.foes) if (f.k > 0 && f.kind !== 'cargo' && f.y > this.gy + 0.4) { const d = (f.x - s.x) ** 2 + (f.y - s.y) ** 2; if (d < bd) { bd = d; b = f; } } if (this.boss && !this.boss.dead) for (const q of this.boss.parts) if (q.on && q.weak) { const d = (q.x - s.x) ** 2 + (q.y - s.y) ** 2; if (d < Math.max(bd, 160)) { bd = d; b = q; } } if (b) { const a = Math.atan2(s.vy, s.vx); let w = Math.atan2(b.y - s.y, b.x - s.x) - a; w = Math.atan2(Math.sin(w), Math.cos(w)); const n = a + clamp(w, -7 * dt, 7 * dt), v = Math.hypot(s.vx, s.vy); s.vx = Math.cos(n) * v; s.vy = Math.sin(n) * v; } }
      s.x += (s.vx + this.vs) * dt; s.y += s.vy * dt; if (s.life <= 0 || s.y > this.gy + 14) { F.splice(i, 1); continue; } if (Math.abs(s.vy) < 14 && s.y < this.road.base(s.x) + 0.05 && !this.road.gapAt(s.x)) { this.ev('snow', s); F.splice(i, 1); }
    }
  }
  stepShots(dt) {
    const L = this.shots; for (let i = L.length - 1; i >= 0; i--) {
      const s = L[i]; s.t += dt; s.vy -= s.g * dt; const sl = this.stun > 0 ? 0.25 : 1; s.x += (s.vx * sl + (s.world ? 0 : this.vs)) * dt; s.y += s.vy * sl * dt; const gr = this.road.base(s.x), rx = s.x - this.cam;
      if (rx < -14 || rx > 26 || s.y > this.gy + 16 || s.t > 9) { L.splice(i, 1); continue; }
      if (s.y < gr + 0.1) { const gap = this.road.gapAt(s.x); if (gap) { if (s.y < gr - 4) L.splice(i, 1); continue; } this.ev(s.k === 'pearl' ? 'plop' : 'splat', s); if (s.k === 'seed' && rx > 7.5 && this.clearAhead(s.x, 4.5)) this.road.add('spike', s.x, { r: 0.6, h: 1.0, hp: 2, grow: 0 }); L.splice(i, 1); }
    }
    const B = this.beams; for (let i = B.length - 1; i >= 0; i--) { const b = B[i]; b.t += dt; if (b.src && b.src.kind && !this.foes.includes(b.src)) { B.splice(i, 1); continue; } if (b.t >= b.warn && !b.on) { b.on = 1; this.ev('beam', { x: this.cam + 8, y: this.gy + (b.y || 4) }); } if (b.t > b.warn + b.dur) B.splice(i, 1); }
    const M = this.marks; for (let i = M.length - 1; i >= 0; i--) { const m = M[i]; m.t += dt; if (m.t < m.dur) continue; M.splice(i, 1); if (m.k === 'drop') { if (m.ok) this.road.add('crate', m.x, { r: 0.8, h: 1.45, hp: 3, skin: m.kind, y: this.road.base(m.x) }); this.ev('thud', { x: m.x, y: this.road.base(m.x), kind: m.kind }); } else if (m.k === 'quake' && this.clearAhead(m.x, 6)) { const g = { id: this.uid++ + 1e6, x0: m.x - m.w / 2, x1: m.x + m.w / 2, kind: 'crack', seed: this.rng.i(1, 999), y: this.road.base(m.x) }; this.road.gaps.push(g); this.road.gaps.sort((a, b) => a.x0 - b.x0); this.ev('quake', g); } }
  }
  props(dt) {
    const T = this.road.t; for (const q of this.road.props) {
      if (q.dead) { q.dead += dt; continue; } q.t += dt; if (q.flash > 0) q.flash -= dt; if (q.slab) q.y = this.road.slabY(q.slab) + 1.2; const d = q.x - this.cam; if (d > 24 || d < -14) continue;
      if (q.kind === 'spike' && q.grow < 1) q.grow = Math.min(1, q.grow + dt * 2); else if (q.kind === 'bar') q.h0 = q.mv ? 1.18 + Math.max(0, Math.sin(T * Math.PI * 2 / q.per + q.ph)) * 1.9 : 1.18; else if (q.kind === 'vent') { const c = (T + q.ph) % q.per; const on = c < q.per * 0.55; if (on && !q.on && d < 18) this.ev('vent', q); q.on = on; q.c = c; }
      else if (q.kind === 'icicle') { if (q.st === 0 && d < 10.5 && d > 0) { q.st = 1; q.ft = 0; this.ev('creak', q); } else if (q.st === 1) { q.ft += dt; if (q.ft > 0.42 * this.D.warn) q.st = 2; } else if (q.st === 2) { q.vy -= 34 * dt; q.y += q.vy * dt; const b = this.road.base(q.x); if (q.y < b + 0.5) { if (this.road.gapAt(q.x)) { q.dead = 0.01; } else { q.y = b; q.st = 3; q.h = 0.9; this.ev('shatter', q); } } } }
      else if (q.kind === 'geyser' && q.cd > 0) q.cd -= dt;
    }
  }
  power(p, k) { if (k === 'shield') { p.shield = 1; } else if (p.tool === k) p.lvl = Math.min(CFG.power.max, p.lvl + 1); else { p.tool = k; p.lvl = Math.max(1, p.lvl); } this.add(500); this.link(); this.ev('power', { x: p.x, y: p.y, k, p: p.i, lvl: p.lvl }); }
  hits(dt) {
    // our shots
    const F = this.fire; for (let i = F.length - 1; i >= 0; i--) {
      const s = F[i], dmg = s.d * (s.gold ? G.air : 1); let gone = false; const seen = s.seen || (s.pierce ? (s.seen = new Set()) : null);
      for (const f of this.foes) { if (f.k <= 0 || f.kind === 'cargo' || seen?.has(f.id)) continue; let hit = false;
        if (f.kind === 'tether') { for (const yy of [f.y0, f.y1]) if (Math.hypot(s.x - f.x, s.y - this.gy - yy) < 0.62 + s.r) hit = true; } else if (f.kind === 'parasol' && f.open && s.vy > Math.abs(s.vx) && Math.abs(s.x - f.x) < 1.75 && s.y > f.y - 0.9 && s.y < f.y + 0.6 && !s.gold) { this.ev('ping', s); gone = true; break; } else { const rr = f.r + s.r + 0.08; hit = (s.x - f.x) ** 2 + (s.y - f.y) ** 2 < rr * rr; }
        if (hit) { this.tally.hits++; if (s.gold) this.tally.gold++; f.hp -= dmg; f.flash = 0.08; this.chainT = Math.max(this.chainT, this.chain ? CFG.chain.hold : 0); if (seen) seen.add(f.id); else gone = true; if (f.hp <= 0) this.kill(f, s); else this.ev('hit', s); if (gone) break; } }
      if (!gone && this.boss && !this.boss.dead && !(this.boss.trans > 0)) { const b = this.boss; for (const q of b.parts) { if (!q.on || seen?.has(b.id + q.id)) continue; if ((s.x - q.x) ** 2 + (s.y - q.y) ** 2 < (q.r + s.r) ** 2) { if (q.weak) { b.hp -= dmg; b.flash = 0.06; q.flash = 0.08; this.tally.hits++; this.chainT = CFG.chain.hold; this.add(5); this.ev('bosshit', s); b.nl = (b.nl || 0) + dmg; if (b.nl > 9) { b.nl = 0; this.link(); } if (seen) seen.add(b.id + q.id); else gone = true; if (b.hp <= 0) { this.bossDown(b); gone = true; } } else { this.ev('ping', s); gone = true; } break; } } }
      if (!gone) for (const q of this.road.props) { if (q.dead || q.hp === undefined || q.x < s.x - 3 || q.x > s.x + 3 || seen?.has(q.id)) continue; let hit = false; if (q.kind === 'pylon') hit = Math.abs(s.x - q.x) < 0.75 && s.y < q.y + q.h + 0.5; else if (q.kind === 'icicle') hit = q.st < 3 ? Math.abs(s.x - q.x) < 0.6 && s.y > q.y - 1.2 && s.y < q.y + 1.2 : Math.abs(s.x - q.x) < 0.6 && s.y < q.y + 0.95; else hit = Math.abs(s.x - q.x) < (q.r || 0.6) + s.r && s.y < q.y + (q.h || 1) + 0.15; if (!hit) continue; q.hp -= dmg; q.flash = 0.08; if (seen) seen.add(q.id); else gone = true; this.chainT = Math.max(this.chainT, this.chain ? CFG.chain.hold : 0); if (q.hp <= 0) this.smash(q, s); else this.ev('chip', { x: s.x, y: s.y, d: q }); if (gone) break; }
      if (gone) F.splice(i, 1);
    }
    // everything that can touch a rover
    for (const p of this.players) { if (p.dead) continue; const x0 = p.x - R.half, x1 = p.x + R.half, y0 = p.y + R.foot, y1 = p.y + (p.duck ? R.duckTop : R.top);
      for (const q of this.road.props) { if (q.dead || Math.abs(q.x - p.x) > 3) continue; const cy = p.y + 0.8;
        if (q.kind === 'spark') { if (Math.hypot(q.x - p.x, q.y - cy) < 1.15) { q.dead = 0.01; this.add(CFG.score.spark * this.mult()); if (this.chain) this.chainT = Math.max(this.chainT, 1.2); this.ev('spark', q); } continue; }
        if (q.kind === 'mitten') { if (Math.hypot(q.x - p.x, q.y - cy) < 1.3) { q.dead = 0.01; const k = this.mkey(q.seg); this.mittens.add(k); this.found.push(k); this.add(CFG.score.mitten); this.link(2); this.ev('mitten', { x: q.x, y: q.y, k }); } continue; }
        if (q.kind === 'geyser') { if (q.cd <= 0 && Math.abs(q.x - p.x) < 0.9 && p.y < q.y + 3.6 && p.vy < 17.9) { p.vy = CFG.geyser; p.ground = 0; p.jumped = 0; p.steam = 1; p.air = 0; p.buf = 0; q.cd = 0.8; this.ev('geyser', q); } continue; }
        if (p.inv > 0) continue; let hit = false;
        if (q.kind === 'bar') hit = Math.abs(q.x - p.x) < R.half + 0.12 && y1 > q.y + (q.h0 ?? 1.18) && y0 < q.y + (q.h0 ?? 1.18) + 1.7; else if (q.kind === 'vent') hit = q.on && boxHit(q.x, clamp(cy, q.y, q.y + 1.15), 0.28, x0, y0, x1, y1); else if (q.kind === 'icicle') hit = q.st < 3 ? q.st === 2 && boxHit(q.x, q.y - 0.4, 0.35, x0, y0, x1, y1) : boxHit(q.x, q.y + 0.35, 0.36, x0, y0, x1, y1); else if (q.kind === 'pylon' || q.kind === 'arch') hit = false; else if (q.r) hit = boxHit(q.x, q.y + q.h * 0.42, q.h * 0.42, x0, y0, x1, y1) && !(q.grow < 0.6);
        if (hit) { if (q.hp !== undefined) this.smash(q, null); this.damage(p, 1, q.kind); } }
      for (const c of this.picks) if (!c.dead && Math.hypot(c.x - p.x, c.y - p.y - 0.8) < 1.5) { c.dead = 1; this.power(p, c.k); }
      if (p.inv > 0 || p.dead) continue;
      for (const f of this.foes) if (f.k > 0 && f.kind !== 'pod' && !(this.stun > 0) && touches(this, f, x0, y0, x1, y1)) { this.damage(p, 1, f.kind); if (f.kind !== 'cargo') this.kill(f, null); break; } if (p.inv > 0 || p.dead) continue;
      for (let i = this.shots.length - 1; i >= 0; i--) { const s = this.shots[i]; if (boxHit(s.x, s.y, s.r, p.x - R.shot, y0, p.x + R.shot, y1 - 0.1)) { this.shots.splice(i, 1); this.damage(p, 1, 'shot'); break; } } if (p.inv > 0 || p.dead) continue;
      for (const b of this.beams) if (b.on) { const h = b.col ? Math.abs(p.x - b.x) < R.half + 0.25 : y0 < this.gy + b.y + 0.12 && y1 > this.gy + b.y - 0.12; if (h) { this.damage(p, 1, 'beam'); break; } } if (p.inv > 0 || p.dead) continue;
      if (this.boss && !this.boss.dead) for (const q of this.boss.parts) if (q.on && q.hurt && boxHit(q.x, q.y, q.r * 0.8, x0, y0, x1, y1)) { this.damage(p, 1, 'boss'); break; }
    }
    for (const c of this.picks) { c.t += dt; c.x += (this.vs - 2.6) * dt; const gy = this.road.base(c.x) + 1.0; c.y += (gy - c.y) * Math.min(1, dt * 2.6); if (c.x < this.cam - 13) c.dead = 1; } if (this.picks.some(c => c.dead)) this.picks = this.picks.filter(c => !c.dead);
    if (this.foes.some(f => f.dead)) this.foes = this.foes.filter(f => !f.dead);
  }
  smash(q, s) {
    if (q.dead) return; q.dead = 0.01; const pts = { rock: 40, boulder: 120, big: 300, spike: 60, mine: 80, icicle: 90, crate: 120, secret: 500, pylon: 1000 }[q.kind] || 50; if (s) { this.add(pts * this.mult() * (s.gold ? 2 : 1)); this.link(); } this.ev('smash', q);
    if (q.kind === 'secret' && s) { this.secrets.push(this.zone); this.add(CFG.score.secret); this.picks.push({ id: this.uid++, k: 'shield', x: q.x, y: q.y + 2, t: 0 }); this.ev('secret', q); }
    if (q.kind === 'pylon' && s) { let n = 0; for (const e of this.shots) { n++; this.ev('gem', e); } this.shots.length = 0; this.beams.length = 0; this.stun = 3; this.add(n * 100 * this.mult()); this.link(Math.min(10, n)); for (const f of this.foes) if (f.k > 0 && f.kind !== 'pod') { f.hp -= 2; f.flash = 0.2; if (f.hp <= 0) this.kill(f, s); } this.ev('flare', { x: q.x, y: q.y + 4, n }); }
  }
  kill(f, s) {
    if (f.dead) return; f.dead = 1; f.k = -999; f.hp = 0; const F = FOES[f.kind]; if (s) { this.kills++; this.add(F.pts * this.mult() * (s.gold ? 2 : 1)); this.link(); } this.ev('kill', { x: f.x, y: f.y, kind: f.kind, gold: s?.gold, r: f.r, f, pts: F.pts * this.mult() * (s?.gold ? 2 : 1) });
    if (f.kind === 'pod') { if (s) this.picks.push({ id: this.uid++, k: f.gift, x: f.x, y: f.y, t: 0 }); return; } if (--f.g.left <= 0 && f.g.n > 2 && s) { this.add(500 * this.mult()); this.ev('squad', { x: f.x, y: f.y, n: f.g.n }); }
    if (this.D.brutal && s && f.id % 3 === 0 && f.y > this.gy + 1.5 && f.rx > 1 && this.stun <= 0) this.aim(f.x, f.y, 6.4, 1);
  }
  bossDown(b) {
    if (b.phase + 1 < b.phases) { b.phase++; b.hp = b.max[b.phase]; b.trans = 1.6; this.bphase = b.phase; this.at = 'boss'; this.shots.length = 0; this.beams.length = 0; this.marks.length = 0; this.pull = 0; b.bl = [null, null]; this.ev('phase', b); this.ev('say', { key: 'phase.' + b.type }); this.pod(); }
    else { b.dead = 0.001; this.bphase = 0; this.shots.length = 0; this.beams.length = 0; this.marks.length = 0; this.foes = this.foes.filter(f => f.kind === 'pod'); this.pull = 0; this.setWind(0); this.windO = null; this.add(b.mini ? 5000 : 15000); this.link(5); for (const p of this.players) p.inv = Math.max(p.inv, 3); this.ev('bossdead', b); this.ev('say', { key: 'down.' + b.type }); }
  }
  damage(p, n, why) {
    if (p.inv > 0 || p.dead || this.o.assist.never) { return; } this.segStat.hit++; this.hitsTaken = (this.hitsTaken || 0) + 1; if (p.shield) { p.shield = 0; p.inv = 1.2; this.ev('shieldbreak', p); return; }
    p.hull -= n; if (p.hull <= 0) return this.crash(p, why); p.inv = R.invuln; p.flash = 0.2; this.ev('hurt', { x: p.x, y: p.y, why, p: p.i });
  }
  crash(p, why) {
    if (p.dead) return; p.dead = 0.001; p.lvl = Math.max(0, p.lvl - 1); if (!p.lvl) p.tool = 'twin'; p.shield = 0; this.deaths++; this.why = why; this.chain = 0; this.ev('crash', { x: p.x, y: p.y, why, p: p.i });
    if (this.players.every(q => q.dead)) { this.state = 'dead'; this.stateT = 0; } }
  revive(p) { const o = this.players.find(q => q !== p && !q.dead); p.dead = 0; p.x = o ? o.x - 1 : this.cam; p.y = this.gy + 6; p.vy = 0; p.ground = 0; p.jumped = 0; p.steam = 1; p.fall = 0; p.inv = 2.4; p.hull = p.hullMax; p.off = 0; this.ev('revive', p); }
  retry() { if (this.lives <= 0) { this.state = 'broke'; this.over = 1; this.ev('broke', { conts: this.conts }); return; } this.lives--; this.again(); }
  again() { this.tries++; this.state = 'play'; this.stateT = 0; this.first = false; if (this.endless || this.rush) { this.level = Math.max(0, this.level - (this.level > 0 ? 1 : 0)); this.begin(this.seg, false, false, 'start', this.bphase || 0); return; } const at = this.at === 'boss' ? 'boss' : this.at === 'mini' || this.at === 'aftermini' ? 'mini' : 'start'; this.begin(this.seg, false, false, at === 'start' ? 'start' : at, this.bphase); }
  cont() { if (this.conts <= 0) return false; this.conts--; this.used++; this.over = 0; this.lives = this.D.lives - 1; this.score = 0; this.nextLife = CFG.score.life; this.lifeStep = 0; this.again(); return true; }
}
