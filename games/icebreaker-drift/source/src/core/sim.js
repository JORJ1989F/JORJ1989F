// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// The whole game world, with no graphics in it, stepped at a fixed 1/120 s.
import { TAU, Rng, Pool, clamp, lerp, wrapA } from './util.js';
import { FOES } from './foes.js';
import { stepPath, edge } from './patterns.js';
import { stepBoss, makeBoss, hitBoss } from './bosses.js';
import { Director } from './director.js';

const newRock = () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 1, size: 1, hp: 1, max: 1, kind: 'ice', a: 0, w: 0, ax: 0, shape: 0, half: 0, path: null, link: null, t: 0, flash: 0, grace: 0, shave: 0, rider: 0, fuse: 0, comet: 0 });
const newShot = () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0, dmg: 1, r: 0.2, kind: 'cut', drift: 0, pierce: 0, who: 0, seek: 0, hitId: 0, bent: 0 });
const newE = () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0, t: 0, r: 0.3, type: 'bead', a: 0, shave: 0, fuse: 0 });
const newFoe = () => ({ x: 0, y: 0, vx: 0, vy: 0, h: 0, a: 0, r: 1, hp: 1, max: 1, type: 'gnat', t: 0, t2: 0, st: 0, fire: 0, n: 0, side: 1, flash: 0, speed: 1, mate: null, mateId: 0, host: null, hostId: 0, init: 0, glow: 0, decoy: 0, shave: 0 });
const newField = () => ({ x: 0, y: 0, vx: 0, vy: 0, a: 0, w: 0, type: 'gas', r: 1, life: 0, t: 0, len: 0, on: 0, ph: 0, heat: 0, shape: 0 });
const newBeam = () => ({ x: 0, y: 0, a: 0, len: 0, w: 0, warn: 0, life: 0, own: null, ox: 0, oa: 0, follow: 0, on: 0, turn: 0 });

export class Sim {
  constructor(data, o) {
    this.data = data; this.cfg = data.CONFIG; this.o = o; this.W = this.cfg.world.w; this.H = this.cfg.world.h;
    this.rng = new Rng(o.seed || 1); this.mod = { ...this.cfg.difficulty[o.difficulty || 'normal'] }; this.base = { ...this.mod };
    this.rocks = new Pool(190, newRock); this.shots = new Pool(160, newShot); this.eshots = new Pool(720, newE); this.foes = new Pool(56, newFoe);
    this.fields = new Pool(48, newField); this.beams = new Pool(36, newBeam); this.picks = new Pool(16, () => ({ x: 0, y: 0, vx: 0, vy: 0, type: '', t: 0, life: 0, g: null }));
    this.groups = []; this.timers = []; this.ev = []; this.evN = 0; this.t = 0; this.pulse = 0; this.pulseT = 0; this.flowOn = 0; this.viewW = 50; this.viewH = 28; this.timeScale = 1; this.brink = 0; this.brinkCool = 0;
    this.score = o.score || 0; this.lives = o.lives ?? this.mod.lives; this.nextShip = (Math.floor(this.score / this.cfg.extraShip) + 1) * this.cfg.extraShip; this.chain = 0; this.chainT = 0; this.bestChain = 0;
    this.continues = o.oneCredit ? 0 : (o.contLeft ?? this.mod.continues); this.usedContinue = !!o.usedContinue; this.over = false; this.won = false; this.waiting = false; this.dropT = this.rng.range(14, 24); this.dropI = this.rng.int(0, 3); this.calm = false;
    this.stat = { rocks: 0, foes: 0, shaves: 0, saves: 0, clean: 0, drift: 0, driftKills: 0, jumps: 0, deaths: 0, bosses: 0, gas: 0, prism: 0, spun: 0, secrets: 0, waves: 0, zones: 0, shots: 0, hits: 0, time: 0, burst: 0 };
    this.players = []; for (let i = 0; i < (o.players || 1); i++) this.players.push(this.newPlayer(i));
    this.boss = null; this.escape = null; this.fc = { x: 0, y: 0 };
    this.dir = new Director(this, o); for (const p of this.players) this.placePlayer(p, true);
  }
  // ---- helpers
  dx(d) { return d - this.W * Math.round(d / this.W); } dy(d) { return d - this.H * Math.round(d / this.H); }
  wx(x) { return x - this.W * Math.floor(x / this.W + 0.5); } wy(y) { return y - this.H * Math.floor(y / this.H + 0.5); }
  get spd() { return this.mod.speed; }
  get mult() { return Math.min(this.cfg.chain.maxMult, 1 + Math.floor(this.chain / this.cfg.chain.perMult)); }
  emit(type, x = 0, y = 0, a = 0, b = 0, c = 0) { let e = this.ev[this.evN]; if (!e) e = this.ev[this.evN] = {}; if (this.evN < 900) this.evN++; e.type = type; e.x = x; e.y = y; e.a = a; e.b = b; e.c = c; }
  later(t, fn) { this.timers.push({ t: this.t + t, fn }); }
  focus() {
    const f = this.fc; let n = 0, sx = 0, sy = 0, bx = 0, by = 0;
    for (const p of this.players) if (p.alive || p.respawn > 0) { if (!n) { bx = p.x; by = p.y; } sx += this.dx(p.x - bx); sy += this.dy(p.y - by); n++; }
    if (n) { f.x = this.wx(bx + sx / n); f.y = this.wy(by + sy / n); } return f;
  }
  target(x, y) { let b = null, bd = 1e9; for (const p of this.players) { if (!p.alive) continue; const d = Math.hypot(this.dx(p.x - x), this.dy(p.y - y)); if (d < bd) { bd = d; b = p; } } return b || this.players[0]; }
  baseKind() { return this.dir.pickKind(); }
  flow(x, y) { return this.flowOn * Math.sin(y / this.H * TAU * 2) * 3.4; }
  // ---- makers
  newPlayer(i) { return { i, x: 0, y: 0, vx: 0, vy: 0, a: Math.PI / 2, alive: false, respawn: 0.01, safe: 0, hold: 0, fire: 0, thrust: 0, turn: 0, weapon: this.o.cutter || 'cut', level: this.o.level || 1, jump: 1, plate: this.mod.plate, drift: 0, latch: 0, spin: 0, latchId: 0, seekCd: 0, buf: 0, still: 0, danger: 9, near: 9 }; }
  placePlayer(p, first) { const n = this.players.length; p.alive = true; p.safe = this.cfg.ship.safe; p.vx = p.vy = 0; p.a = Math.PI / 2; p.hold = 0; p.latch = 0; if (first) { p.x = n > 1 ? (p.i ? 5 : -5) : 0; p.y = 0; } this.emit('spawn', p.x, p.y, p.i); }
  addGroup(x, y, vx, vy, home = 0) { const g = { x, y, vx, vy, x0: x, y0: y, t: 0, sp: Math.hypot(vx, vy), home }; if (home) { const f = this.focus(), a = Math.atan2(this.dy(f.y - y), this.dx(f.x - x)); g.vx = Math.cos(a) * home; g.vy = Math.sin(a) * home; } this.groups.push(g); return g; }
  addRock(x, y, vx, vy, size, kind) {
    const r = this.rocks.spawn(); if (!r) return null; const c = this.cfg.rocks;
    r.x = this.wx(x); r.y = this.wy(y); r.vx = vx; r.vy = vy; r.size = size; r.kind = kind; r.r = c.r[size] * this.rng.range(0.93, 1.07); r.hp = r.max = Math.max(1, c.hp[size] * c.kinds[kind].hp); r.a = this.rng.range(0, TAU); r.w = this.rng.range(-0.9, 0.9) * (4 - Math.min(3, size)) * 0.6; r.ax = this.rng.range(0, TAU);
    r.shape = this.rng.int(0, 7); r.half = 0; r.path = null; r.link = null; r.linkId = 0; r.t = 0; r.flash = 0; r.grace = 0; r.shave = 0; r.rider = 0; r.fuse = 0; r.comet = 0; return r;
  }
  addFoe(type, x, y) {
    const f = this.foes.spawn(); if (!f) return null; const c = this.cfg.foes[type];
    f.x = this.wx(x); f.y = this.wy(y); f.vx = f.vy = 0; f.type = type; f.r = c.r; f.hp = f.max = c.hp * (c.hp > 1 ? this.mod.hp * (this.players.length > 1 ? 1.35 : 1) : 1); f.speed = c.speed; f.t = f.t2 = 0; f.st = 0; f.fire = this.rng.range(1, 2); f.n = 0; f.side = this.rng.sign(); f.flash = 0; f.mate = f.host = null; f.init = 0; f.glow = 0; f.decoy = 0; f.shave = 0; f.trail = 0; f.gun = 0; f.off = 0;
    const p = this.focus(); f.h = f.a = Math.atan2(this.dy(p.y - y), this.dx(p.x - x)); this.emit('enter', x, y, 0, type); return f;
  }
  shoot(type, x, y, a, sp, life) {
    const e = this.eshots.spawn(); if (!e) return null; e.x = this.wx(x); e.y = this.wy(y); e.a = a; e.vx = Math.cos(a) * sp; e.vy = Math.sin(a) * sp; e.life = life; e.t = 0; e.type = type; e.shave = 0; e.fuse = 0;
    e.r = { bead: 0.3, needle: 0.24, bar: 0.75, mine: 0.55, burn: 0.75, bomb: 0.5 }[type] || 0.3; if (type === 'needle' || type === 'bead') this.emit('eshot', x, y, 0, type); else if (type !== 'burn') this.emit('elob', x, y, 0, type); return e;
  }
  addField(type, x, y, r, life) { const f = this.fields.spawn(); if (!f) return null; f.x = this.wx(x); f.y = this.wy(y); f.vx = this.rng.range(-0.8, 0.8); f.vy = this.rng.range(-0.8, 0.8); f.type = type; f.r = r; f.life = life; f.t = 0; f.a = this.rng.range(0, TAU); f.w = this.rng.range(-0.25, 0.25); f.len = type === 'cable' ? r : type === 'wall' ? 5 : 0; f.on = 0; f.ph = 0; f.heat = 0; f.shape = this.rng.int(0, 3); return f; }
  warnLine(x, y, a, len, t, own) { const b = this.beams.spawn(); if (!b) return; b.x = x; b.y = y; b.a = a; b.len = len; b.w = 0; b.warn = t; b.life = 0; b.own = own || null; b.ownId = own ? own.uid : 0; b.follow = 0; b.on = 0; b.turn = 0; this.emit('warn', x, y, t); return b; }
  beam(x, y, a, len, w, warn, life, turn = 0) { const b = this.warnLine(x, y, a, len, warn, null); if (b) { b.w = w; b.life = life; b.turn = turn; } return b; }
  nextDrop() { const L = ['wide', 'strong', 'cell', 'homing', 'cut', 'plate']; return L[this.dropI++ % L.length]; }
  addPickup(x, y, type, g = null) { const p = this.picks.spawn(); if (!p) return; p.x = this.wx(x); p.y = this.wy(y); p.vx = this.rng.range(-1, 1); p.vy = this.rng.range(-1, 1); p.type = type; p.t = 0; p.life = this.cfg.drops.life + (g ? 14 : 0); p.g = g; p.crew = null; if (type !== 'crew') this.emit('drop', x, y); return p; }
  comet() { const a = this.rng.range(0, TAU), f = this.focus(), p = edge(this, a, 6, this.rng.range(-7, 7)), d = Math.atan2(this.dy(f.y - p.y), this.dx(f.x - p.x)) + this.rng.range(-0.12, 0.12), w = 1 * this.mod.warn; const q = { x: p.x, y: p.y }; this.warnLine(q.x, q.y, d, 70, w, null); this.later(w, () => { const r = this.addRock(q.x, q.y, Math.cos(d) * 27 * this.spd, Math.sin(d) * 27 * this.spd, 2, 'ember'); if (r) { r.comet = 3.2; r.w = 4; this.emit('comet', q.x, q.y); } }); }
  // ---- scoring
  hitChain(n = 1) { this.chain += n; this.chainT = this.cfg.chain.hold * (this.o.longChain ? 1.4 : 1); if (this.chain > this.bestChain) this.bestChain = this.chain; }
  addScore(v, x, y, label) {
    const s = Math.round(v * this.mult * (1 + 0.25 * this.dir.loop)); this.score += s; if (label) this.emit('pop', x, y, label, s);
    while (this.score >= this.nextShip) { this.nextShip += this.cfg.extraShip; if (this.lives < this.cfg.maxLives) { this.lives++; this.emit('ship', x, y); } }
  }
  maybeDrop(x, y) { if (this.dropT > 0 || this.calm) return; const [a, b] = this.cfg.drops.every; this.dropT = this.rng.range(a, b) * this.mod.drop * (this.o.mode === 'score' ? 0.5 : 1); this.addPickup(x, y, this.nextDrop()); }
  // ---- rocks
  hurtRock(r, dmg, sx, sy, dirA, s) {
    r.hp -= dmg; r.flash = 1; this.hitChain(0.25); this.emit('chip', sx, sy, r.size, r.kind, dirA);
    if (r.hp > 0) { const k = 0.9 / (r.size * r.size); if (!r.path) { r.vx += Math.cos(dirA) * k; r.vy += Math.sin(dirA) * k; } return; }
    this.cutRock(r, dirA, s, Math.abs(-Math.sin(dirA) * this.dx(sx - r.x) + Math.cos(dirA) * this.dy(sy - r.y)) / r.r < this.cfg.rocks.cleanCut && s && s.kind !== 'homing');
  }
  cutRock(r, a, s, clean) { // the piece splits along the line of the cut
    if (r.dead) return; r.dead = true; const c = this.cfg.rocks; let v = c.score[r.size]; if (clean) { v *= 2; this.stat.clean++; } if (s && s.drift) { v *= this.cfg.ship.driftScore; this.stat.driftKills++; }
    this.stat.rocks++; this.hitChain(1); this.addScore(v, r.x, r.y, clean && r.size > 1 ? 'clean' : ''); this.emit('cut', r.x, r.y, r.size, r.kind, clean ? 1 : 0);
    const px = -Math.sin(a), py = Math.cos(a), vx = clamp(r.vx, -9, 9), vy = clamp(r.vy, -9, 9);
    if (r.kind === 'geode' && r.size >= 2) { this.burst(r.x, r.y, r.size === 3 ? 7.5 : 5, 5, 'geode'); for (let i = 0; i < 6; i++) { const b = a + i / 6 * TAU; const q = this.addRock(r.x + Math.cos(b) * 1.6, r.y + Math.sin(b) * 1.6, vx * 0.4 + Math.cos(b) * 9, vy * 0.4 + Math.sin(b) * 9, 1, 'crystal'); if (q) q.grace = 0.2; } }
    else if (r.size > 1) {
      const n = r.kind === 'slab' ? 3 : r.size === 4 ? 4 : 2, k = c.push[r.size - 1 || 1] * this.spd * (clean ? 0.85 : 1.1), ns = r.size - 1;
      for (let i = 0; i < n; i++) {
        const u = n === 2 ? (i ? 1 : -1) : (i / (n - 1)) * 2 - 1, f = n === 3 && i === 1 ? 0.8 : 0.25, q = this.addRock(r.x + px * u * r.r * 0.55, r.y + py * u * r.r * 0.55, vx * 0.75 + px * u * k + Math.cos(a) * k * f, vy * 0.75 + py * u * k + Math.sin(a) * k * f, ns, r.kind);
        if (q) { q.half = 1; q.a = a + (u < 0 ? Math.PI : 0); q.w = u * this.rng.range(0.5, 1.6); q.grace = 0.12; }
      }
    }
    this.maybeDrop(r.x, r.y);
  }
  burst(x, y, R, dmg, kind) { // a blast that clears fire and hurts things
    this.emit('blast', x, y, R, kind); this.stat.burst++;
    for (let i = 0; i < this.eshots.n; i++) { const e = this.eshots.items[i]; if (!e.dead && Math.hypot(this.dx(e.x - x), this.dy(e.y - y)) < R) { e.dead = true; this.emit('wipe', e.x, e.y); this.score += 5; } }
    for (let i = 0; i < this.foes.n; i++) { const f = this.foes.items[i]; if (!f.dead && Math.hypot(this.dx(f.x - x), this.dy(f.y - y)) < R + f.r) this.hurtFoe(f, dmg, f.x, f.y, null); }
    const n = this.rocks.n; for (let i = 0; i < n; i++) { const r = this.rocks.items[i]; if (r.dead || r.t < 0.05) continue; const dx = this.dx(r.x - x), dy = this.dy(r.y - y), d = Math.hypot(dx, dy); if (d < R + r.r) { r.hp -= dmg; r.flash = 1; if (r.hp <= 0) this.later(0.04 + d * 0.012, () => { if (!r.dead && r.hp <= 0) this.cutRock(r, Math.atan2(dy, dx) + Math.PI / 2, null, false); }); else if (!r.path) { r.vx += dx / (d + 0.1) * 5; r.vy += dy / (d + 0.1) * 5; } } }
    if (this.boss) { const b = this.boss, d = Math.hypot(this.dx(b.x - x), this.dy(b.y - y)); if (d < R + b.reach) hitBoss(this, b, null, dmg * 1.6, x, y, kind); }
    for (const p of this.players) { if (!p.alive) continue; const dx = this.dx(p.x - x), dy = this.dy(p.y - y), d = Math.hypot(dx, dy); if (d < R) { p.vx += dx / (d + 0.5) * 6; p.vy += dy / (d + 0.5) * 6; } }
  }
  ignite(g) { if (g.dead || g.heat < 0) return; g.heat = -1; g.life = Math.min(g.life, 0.1); this.stat.gas++; this.gasChain = this.t - (this.gasAt || -9) < 1.6 ? (this.gasChain || 1) + 1 : 1; this.gasAt = this.t; if (this.gasChain === 4) this.dir.secret('veil', g.x, g.y); const x = g.x, y = g.y, R = 8.2; this.burst(x, y, R, 13, 'gas'); this.later(0.16, () => { for (let i = 0; i < this.fields.n; i++) { const o = this.fields.items[i]; if (o !== g && !o.dead && o.type === 'gas' && Math.hypot(this.dx(o.x - x), this.dy(o.y - y)) < R + o.r) this.ignite(o); } }); }
  hurtFoe(f, dmg, x, y, s) {
    if (f.dead) return; f.hp -= dmg; f.flash = 1; this.hitChain(0.34); this.emit('hit', x, y, f.r, f.type);
    if (f.hp > 0) return; f.dead = true; const c = this.cfg.foes[f.type], big = f.type === 'magpie' || f.type === 'stone'; this.stat.foes++; this.hitChain(big ? 8 : 2); this.addScore((f.decoy ? 60 : c.score) * (s && s.drift ? this.cfg.ship.driftScore : 1), f.x, f.y, c.score >= 300 ? 'num' : ''); if (s && s.drift) this.stat.driftKills++;
    this.emit('kill', f.x, f.y, f.r, f.type); if (big) { this.wipe(false); this.dir.miniDown(f); this.addPickup(f.x, f.y, this.nextDrop()); } else this.maybeDrop(f.x, f.y);
    if (this.data.CREW[f.type] && !f.decoy && s !== undefined && this.picks.n < 12) { const k = this.addPickup(f.x, f.y, 'crew'); if (k) { k.crew = this.data.CREW[f.type]; k.vx = f.vx * 0.2 + this.rng.range(-2, 2); k.vy = f.vy * 0.2 + this.rng.range(-2, 2); k.life = 9; this.stat.freed = (this.stat.freed || 0) + 1; } }
    if (f.host && !f.host.dead) f.host.rider = 0;
  }
  wipe(all) { for (let i = 0; i < this.eshots.n; i++) { const e = this.eshots.items[i]; if (!e.dead) { e.dead = true; this.emit('wipe', e.x, e.y); } } for (let i = 0; i < this.beams.n; i++) this.beams.items[i].dead = true; if (all) for (let i = 0; i < this.foes.n; i++) this.hurtFoe(this.foes.items[i], 999, this.foes.items[i].x, this.foes.items[i].y, null); }
  // ---- player
  hurtPlayer(p, why) {
    if (!p.alive || p.safe > 0 || this.o.god || this.won) return; if (this.escape && this.escape.done) return;
    if (p.plate > 0) { p.plate--; p.safe = 1.5; this.emit('plate', p.x, p.y, p.i); this.burstLite(p, 6); return; }
    p.alive = false; p.respawn = this.cfg.ship.respawn; p.latch = 0; p.level = Math.max(1, p.level - 1); p.jump = 1; this.stat.deaths++; this.chain = 0; this.chainT = 0; this.emit('death', p.x, p.y, p.i, why); this.burstLite(p, 9); this.lives--; this.dir.died();
    if (this.lives < 0) { this.lives = 0; p.respawn = 1e9; if (!this.players.some(q => q.alive || q.respawn < 1e8)) this.later(1.3, () => { this.waiting = true; this.emit('out'); }); }
  }
  burstLite(p, R) { for (let i = 0; i < this.eshots.n; i++) { const e = this.eshots.items[i]; if (!e.dead && Math.hypot(this.dx(e.x - p.x), this.dy(e.y - p.y)) < R) { e.dead = true; this.emit('wipe', e.x, e.y); } } }
  useContinue() { this.waiting = false; this.usedContinue = true; this.continues--; this.lives = this.mod.lives; this.score = Math.floor(this.score / 2); this.nextShip = (Math.floor(this.score / this.cfg.extraShip) + 1) * this.cfg.extraShip; for (const p of this.players) { p.level = Math.max(2, p.level); this.placePlayer(p); } this.wipe(false); }
  giveUp() { this.waiting = false; this.over = true; this.emit('over'); }
  clearSpot(x, y, r) { for (let i = 0; i < this.rocks.n; i++) { const o = this.rocks.items[i]; if (!o.dead && Math.hypot(this.dx(o.x - x), this.dy(o.y - y)) < r + o.r) return false; } for (let i = 0; i < this.foes.n; i++) { const o = this.foes.items[i]; if (!o.dead && Math.hypot(this.dx(o.x - x), this.dy(o.y - y)) < r + o.r) return false; } if (this.boss) for (const q of this.boss.parts) if (q.live && Math.hypot(this.dx(q.wx - x), this.dy(q.wy - y)) < r + q.r) return false; for (let i = 0; i < this.fields.n; i++) { const w = this.fields.items[i]; if (w.type === 'wall' && !w.dead && this.segDist(w, x, y) < r + w.r) return false; } return true; }
  segDist(w, x, y) { const c = Math.cos(w.a), n = Math.sin(w.a), dx = this.dx(x - w.x), dy = this.dy(y - w.y), t = clamp(dx * c + dy * n, -w.len, w.len); this.nx = dx - c * t; this.ny = dy - n * t; return Math.hypot(this.nx, this.ny); }
  doJump(p) {
    const c = this.cfg.jump; if (p.jump < 1) { this.emit('deny', p.x, p.y, p.i); return; }
    const v = Math.hypot(p.vx, p.vy), a = v > 1.5 ? Math.atan2(p.vy, p.vx) : p.a, save = p.near < c.saveWindow && p.safe <= 0, ox = p.x, oy = p.y; let bx = p.x, by = p.y, ok = false;
    for (const da of [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.6, -1.6, 2.4, -2.4, 3.1]) for (const d of [c.dist, c.dist * 1.25, c.dist * 0.75]) { if (ok) break; const x = this.wx(p.x + Math.cos(a + da) * d), y = this.wy(p.y + Math.sin(a + da) * d); if (this.clearSpot(x, y, 1.5)) { bx = x; by = y; ok = true; } }
    p.x = bx; p.y = by; p.safe = Math.max(p.safe, c.safe); p.jump = save ? c.saveRefund : 0; p.latch = 0; this.stat.jumps++; this.burstLite({ x: ox, y: oy }, c.clear); this.burstLite(p, c.clear); this.emit('jump', ox, oy, bx, by, p.i);
    for (let i = 0; i < this.fields.n; i++) { const g = this.fields.items[i]; if (g.type === 'gas' && !g.dead && (Math.hypot(this.dx(g.x - ox), this.dy(g.y - oy)) < g.r + 1 || Math.hypot(this.dx(g.x - bx), this.dy(g.y - by)) < g.r + 1)) this.ignite(g); }
    if (save) { this.stat.saves++; this.hitChain(5); this.addScore(500, bx, by, 'save'); this.brink = 0; this.emit('save', bx, by, p.i); }
  }
  fire(p) {
    const c = this.cfg.ship, L = p.level, drift = p.drift, dm = drift ? c.driftDamage : 1, w = p.weapon, out = (off, da, dmg, pierce, kind, sp = c.shotSpeed, r = 0.22) => {
      const s = this.shots.spawn(); if (!s) return; const a = p.a + da, cx = Math.cos(p.a), cy = Math.sin(p.a); s.x = this.wx(p.x + cx * 1.3 - cy * off); s.y = this.wy(p.y + cy * 1.3 + cx * off); s.vx = Math.cos(a) * sp + p.vx * 0.35; s.vy = Math.sin(a) * sp + p.vy * 0.35; s.life = c.shotLife; s.dmg = dmg * dm; s.r = r; s.kind = kind; s.drift = drift; s.pierce = pierce; s.who = p.i; s.seek = 0; s.hitId = 0; s.bent = 0; this.stat.shots++; return s;
    };
    p.fire = 1 / c.fireRate;
    if (w === 'cut') { if (L < 3) out(0, 0, L === 1 ? 1 : 1.35, 0, 'cut'); else if (L < 5) { out(0.3, 0, L === 3 ? 0.9 : 1.15, 0, 'cut'); out(-0.3, 0, L === 3 ? 0.9 : 1.15, 0, 'cut'); } else { out(0.4, 0.01, 1, 0, 'cut'); out(-0.4, -0.01, 1, 0, 'cut'); out(0, 0, 1.3, 1, 'cut'); } }
    else if (w === 'wide') { const n = 2 + L; for (let i = 0; i < n; i++) out(0, (i - (n - 1) / 2) * 0.15, 0.62 + 0.03 * L, 0, 'wide'); }
    else if (w === 'strong') { p.fire = 1 / 4.6; out(0, 0, 1.7 + 0.45 * L, 1 + L, 'strong', c.shotSpeed * 1.2, 0.42); }
    else { out(0, 0, 0.8 + 0.08 * L, 0, 'cut'); p.seekCd -= p.fire; if (p.seekCd <= 0) { p.seekCd = 0.5; for (let i = 0; i < L; i++) { const s = out((i - (L - 1) / 2) * 0.5, (i - (L - 1) / 2) * 0.5, 0.95, 0, 'homing', 19, 0.26); if (s) { s.seek = 1; s.life = 1.7; } } } }
    p.vx -= Math.cos(p.a) * 0.06; p.vy -= Math.sin(p.a) * 0.06; this.emit('shoot', p.x, p.y, p.a, w, drift ? 1 : 0);
  }
  stepPlayer(p, inp, dt) {
    const c = this.cfg.ship;
    if (!p.alive) { if (p.respawn < 1e8) { p.respawn -= dt; if (p.respawn <= 0 && !this.waiting && !this.over) this.placePlayer(p); } return; }
    let tu = clamp(inp.turn || 0, -1, 1);
    if (inp.aim !== undefined && inp.aim !== null) { const d = wrapA(inp.aim - p.a); tu = clamp(d * 8, -1, 1); p.hold = 1; }
    if (tu) { p.hold += dt; const rate = lerp(c.turnTap, c.turnMax, clamp(p.hold / c.turnRamp, 0, 1)) * Math.PI / 180 * (this.o.turnSpeed || 1); const d = tu * rate * dt; p.a += d; if (p.latch > 0) { p.spin += Math.abs(d); if (p.spin > TAU * 1.25) { p.latch = 0; this.stat.spun++; this.addScore(600, p.x, p.y, 'shaken'); this.emit('shaken', p.x, p.y); } } } else p.hold = 0;
    p.turn = tu; p.thrust = clamp(inp.thrust || 0, 0, 1);
    if (p.thrust > 0) { const k = c.thrust * p.thrust * dt * (p.latch > 0 ? 0.6 : 1); p.vx += Math.cos(p.a) * k; p.vy += Math.sin(p.a) * k; }
    const fl = this.flow(p.x, p.y); if (fl) p.vx += (fl - p.vx) * 0.12 * dt * (p.thrust ? 0.4 : 1);
    let v = Math.hypot(p.vx, p.vy); const drag = (this.o.driftHelp || 0) * 0.8 + c.drag; if (!p.thrust) { const k = Math.exp(-drag * dt); p.vx *= k; p.vy *= k; } if (v > c.cap) { const k = 1 - (v - c.cap) / v * Math.min(1, 4 * dt); p.vx *= k; p.vy *= k; }
    p.x = this.wx(p.x + p.vx * dt); p.y = this.wy(p.y + p.vy * dt); v = Math.hypot(p.vx, p.vy);
    p.drift = v > c.driftSpeed && Math.abs(wrapA(Math.atan2(p.vy, p.vx) - p.a)) > c.driftAngle * Math.PI / 180 ? 1 : 0; if (p.drift) this.stat.drift += dt;
    p.still = p.thrust ? 0 : p.still + dt; if (p.safe > 0) p.safe -= dt; if (p.jump < 1) { p.jump = Math.min(1, p.jump + dt / (this.cfg.jump.recharge * (this.o.fastJump ? 0.75 : 1))); if (p.jump === 1) this.emit('ready', p.x, p.y, p.i); }
    if (p.latch > 0) { p.latch -= dt; if (p.latch <= 0) { p.latch = 0; p.safe = 0; this.hurtPlayer(p, 'clamp'); return; } }
    if (inp.jump) p.buf = 0.12; if (p.buf > 0) { p.buf -= dt; if (p.jump >= 1) { p.buf = 0; this.doJump(p); } else if (inp.jump) this.doJump(p); }
    p.fire -= dt; if (inp.fire && p.fire <= 0 && !(this.escape && this.escape.done)) this.fire(p);
  }
  // how soon will this thing touch the player? used for warnings, shaves and saves
  threat(p, o, r, dt) {
    const dx = this.dx(o.x - p.x), dy = this.dy(o.y - p.y), d = Math.hypot(dx, dy), gap = d - r - this.hitR; if (gap <= 0) return true;
    if (gap < 9) { const vx = o.vx - p.vx, vy = o.vy - p.vy, c = -(dx * vx + dy * vy) / (d || 1); if (c > 0.5) { const t = d / c, mx = dx + vx * t, my = dy + vy * t; if (Math.hypot(mx, my) < r + this.hitR + 0.12) { const tt = gap / c; if (tt < p.danger) p.danger = tt; } }
      if (gap < this.cfg.shave.gap && !o.shave && Math.hypot(vx, vy) > this.cfg.shave.minSpeed) o.shave = 1; else if (o.shave === 1 && gap >= this.cfg.shave.gap) { o.shave = 2; if (p.safe <= 0) { this.stat.shaves++; this.chainT = Math.max(this.chainT, this.cfg.chain.hold); this.hitChain(1); p.jump = Math.min(1, p.jump + this.cfg.shave.charge); this.addScore(this.cfg.shave.score, p.x, p.y, 'shave'); this.emit('shave', o.x, o.y, p.i); } } }
    return false;
  }
  // ---- one step of the world
  step(rdt, inputs) {
    this.evN = 0; if (this.over || this.waiting) return; let dt = rdt;
    if (this.brink > 0) { this.brink -= rdt; dt *= this.cfg.brink.scale; } if (this.brinkCool > 0) this.brinkCool -= rdt; this.timeScale = this.brink > 0 ? this.cfg.brink.scale : 1;
    this.t += dt; this.stat.time += dt; this.hitR = this.cfg.ship.hitR * (this.o.smallHit ? 0.7 : 1); if (!this.calm) this.dropT -= dt;
    for (let i = this.timers.length - 1; i >= 0; i--) { const q = this.timers[i]; if (this.t >= q.t) { this.timers.splice(i, 1); q.fn(); } }
    this.dir.step(dt); if (this.pulseT > 0) this.stepPulse(dt);
    for (let i = 0; i < this.players.length; i++) { this.players[i].near = this.players[i].danger; this.players[i].danger = 9; this.stepPlayer(this.players[i], inputs[i] || {}, dt); }
    if (this.players.length > 1) this.tether();
    this.stepRocks(dt); this.stepShots(dt); this.stepFoes(dt); if (this.boss) stepBoss(this, this.boss, dt); this.stepEshots(dt); this.stepFields(dt); this.stepBeams(dt); this.stepPicks(dt);
    if (this.chain > 0) { this.chainT -= dt; if (this.chainT <= 0) { if (this.chain >= 8) this.emit('chainlost', 0, 0, this.chain); this.chain = 0; } }
    if (this.o.brink !== false && !this.mod.cunning) for (const p of this.players) if (p.alive && p.safe <= 0 && p.jump >= 1 && p.danger < this.cfg.brink.ttc && this.brinkCool <= 0) { this.brink = this.cfg.brink.time; this.brinkCool = this.mod.brinkCool; this.emit('brink', p.x, p.y, p.i); }
    this.rocks.sweep(); this.shots.sweep(); this.foes.sweep(); this.eshots.sweep(); this.fields.sweep(); this.beams.sweep(); this.picks.sweep();
    if (this.groups.length > 60) this.groups = this.groups.filter(g => g.t < 45);
  }
  tether() { const [a, b] = this.players; if (!a.alive || !b.alive) return; const dx = this.dx(b.x - a.x), dy = this.dy(b.y - a.y), ex = Math.abs(dx) / (this.viewW * 0.8), ey = Math.abs(dy) / (this.viewH * 0.8), e = Math.max(ex, ey); if (e > 1) { const k = (e - 1) * 1.1, d = Math.hypot(dx, dy); a.vx += dx / d * k; a.vy += dy / d * k; b.vx -= dx / d * k; b.vy -= dy / d * k; } }
  stepPulse(dt) { // the moon's heartbeat: pull in, then push out
    this.pulseT += dt; const period = 3.4 / this.spd, u = (this.pulseT % period) / period, g = this.boss ? this.boss : this.well; if (!g) return; const was = this.pulse; this.pulse = u < 0.55 ? Math.sin(u / 0.55 * Math.PI) : u < 0.75 ? -Math.sin((u - 0.55) / 0.2 * Math.PI) * 1.4 : 0; if (was >= 0 && this.pulse < 0) this.emit('beat', g.x, g.y);
    const pull = (o, k) => { const dx = this.dx(g.x - o.x), dy = this.dy(g.y - o.y), d = Math.hypot(dx, dy) + 4; o.vx += dx / d * k * this.pulse * dt; o.vy += dy / d * k * this.pulse * dt; };
    for (const p of this.players) if (p.alive) pull(p, 5.2); for (let i = 0; i < this.rocks.n; i++) { const r = this.rocks.items[i]; if (!r.path && !r.comet) pull(r, 4.4); }
  }
  stepRocks(dt) {
    const R = this.rocks, P = this.players, f = this.focus(); for (const g of this.groups) { g.t += dt; g.x += g.vx * dt; g.y += g.vy * dt; }
    let loose = 0;
    for (let i = 0; i < R.n; i++) {
      const r = R.items[i]; if (r.dead) continue; r.t += dt; r.a += r.w * dt; if (r.flash > 0) r.flash -= dt * 7; if (r.grace > 0) r.grace -= dt;
      if (r.link) { if (!r.linkId) r.linkId = r.link.uid; if (r.link.dead || r.link.uid !== r.linkId || !r.link.path) { r.link = null; r.linkId = 0; if (r.path && !r.path.host) r.path = null; } }
      if (r.path) { if (!stepPath(this, r, dt)) { r.path = null; const v = Math.hypot(r.vx, r.vy); if (v > 11) { r.vx *= 11 / v; r.vy *= 11 / v; } } }
      else {
        r.x = this.wx(r.x + r.vx * dt); r.y = this.wy(r.y + r.vy * dt); loose++;
        if (r.comet > 0) { r.comet -= dt; if (r.comet <= 0) r.dead = true; } else { const v2 = r.vx * r.vx + r.vy * r.vy, cap = (r.size === 1 ? 12 : 9.5) * this.spd; if (v2 > cap * cap && !r.grace) { const k = 1 - dt * 0.8; r.vx *= k; r.vy *= k; } if (this.flowOn) r.vx += (this.flow(r.x, r.y) - r.vx) * 0.05 * dt; if (this.gather) { const dx = this.dx(f.x - r.x), dy = this.dy(f.y - r.y), d = Math.hypot(dx, dy); if (d > 12) { r.vx += dx / d * 2.4 * dt; r.vy += dy / d * 2.4 * dt; } } }
      }
      if (r.kind === 'magnet' && r.size >= 2) for (const p of P) if (p.alive) { const dx = this.dx(r.x - p.x), dy = this.dy(r.y - p.y), d = Math.hypot(dx, dy); if (d < 11) { const k = 7 * (1 - d / 11) * dt; p.vx += dx / d * k; p.vy += dy / d * k; } }
      for (const p of P) if (p.alive && r.grace <= 0 && this.threat(p, r, r.r * 0.86, dt)) { if (p.safe > 0) continue; this.hurtPlayer(p, 'rock'); if (r.size < 4) this.cutRock(r, Math.atan2(p.vy, p.vx), null, false); }
      if (r.shave === 2 && r.t % 3 < dt) r.shave = 0;
    }
    // loose rocks bounce off each other
    for (let i = 0; i < R.n; i++) { const a = R.items[i]; if (a.dead || a.path || a.comet > 0) continue; for (let j = i + 1; j < R.n; j++) { const b = R.items[j]; if (b.dead || b.path || b.comet > 0) continue; let dx = b.x - a.x; if (dx > 6 && dx < this.W - 6 || dx < -6 && dx > 6 - this.W) continue; dx = this.dx(dx); const dy = this.dy(b.y - a.y), rr = (a.r + b.r) * 0.92, d2 = dx * dx + dy * dy; if (d2 < rr * rr && d2 > 1e-4) { const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ma = a.r ** 3, mb = b.r ** 3, rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny, ov = (rr - d); a.x -= nx * ov * mb / (ma + mb); a.y -= ny * ov * mb / (ma + mb); b.x += nx * ov * ma / (ma + mb); b.y += ny * ov * ma / (ma + mb); if (rv < 0) { const k = -1.7 * rv / (1 / ma + 1 / mb); a.vx -= nx * k / ma; a.vy -= ny * k / ma; b.vx += nx * k / mb; b.vy += ny * k / mb; if (rv < -4) this.emit('knock', a.x + nx * a.r, a.y + ny * a.r, Math.min(a.size, b.size)); } } } }
    if (loose > 62) for (let i = 0; i < R.n; i++) { const r = R.items[i]; if (!r.dead && !r.path && r.size < 3 && (Math.abs(this.dx(r.x - f.x)) > this.viewW / 2 + 4 || Math.abs(this.dy(r.y - f.y)) > this.viewH / 2 + 4)) { r.dead = true; break; } }
  }
  stepShots(dt) {
    const S = this.shots;
    for (let i = 0; i < S.n; i++) {
      const s = S.items[i]; if (s.dead) continue; s.life -= dt; if (s.life <= 0) { s.dead = true; continue; }
      if (s.seek) { let b = null, bd = 17; const look = o => { const d = Math.hypot(this.dx(o.x - s.x), this.dy(o.y - s.y)); if (d < bd) { bd = d; b = o; } }; for (let j = 0; j < this.foes.n; j++) if (!this.foes.items[j].dead) look(this.foes.items[j]); if (this.boss) for (const q of this.boss.parts) if (q.live && !q.armor) { const d = Math.hypot(this.dx(q.wx - s.x), this.dy(q.wy - s.y)); if (d < bd) { bd = d; b = { x: q.wx, y: q.wy }; } } if (!b) for (let j = 0; j < this.rocks.n; j++) if (!this.rocks.items[j].dead) look(this.rocks.items[j]); if (b) { const v = Math.hypot(s.vx, s.vy), a = Math.atan2(s.vy, s.vx), d = clamp(wrapA(Math.atan2(this.dy(b.y - s.y), this.dx(b.x - s.x)) - a), -5.5 * dt, 5.5 * dt); s.vx = Math.cos(a + d) * v; s.vy = Math.sin(a + d) * v; } }
      s.x = this.wx(s.x + s.vx * dt); s.y = this.wy(s.y + s.vy * dt); const dirA = Math.atan2(s.vy, s.vx);
      const stop = () => { this.stat.hits++; if (s.pierce > 0) s.pierce--; else s.dead = true; };
      for (let j = 0; j < this.foes.n && !s.dead; j++) { const f = this.foes.items[j]; if (f.dead || s.hitId === f.uid) continue; const dx = this.dx(s.x - f.x), dy = this.dy(s.y - f.y), d = Math.hypot(dx, dy); if (f.type === 'warden' && d < 2.6 && d > 1.2 && Math.abs(wrapA(Math.atan2(dy, dx) - f.a)) < 1.05) { this.emit('ping', s.x, s.y, dirA); s.dead = true; break; } if (d < f.r + s.r) { s.hitId = f.uid; stop(); this.hurtFoe(f, s.dmg, s.x, s.y, s); } }
      if (s.dead) continue; if (this.boss && hitBoss(this, this.boss, s, s.dmg, s.x, s.y)) { s.dead = true; continue; }
      const n = this.rocks.n; for (let j = 0; j < n && !s.dead; j++) { const r = this.rocks.items[j]; if (r.dead || s.hitId === r.uid) continue; const dx = this.dx(s.x - r.x); if (dx > r.r + 1 || dx < -r.r - 1) continue; if (Math.hypot(dx, this.dy(s.y - r.y)) < r.r + s.r) { s.hitId = r.uid; stop(); this.hurtRock(r, s.dmg, s.x, s.y, dirA, s); } }
      for (let j = 0; j < this.eshots.n && !s.dead; j++) { const e = this.eshots.items[j]; if (e.dead || (e.type !== 'mine' && e.type !== 'bomb' && e.type !== 'bar')) continue; if (Math.hypot(this.dx(s.x - e.x), this.dy(s.y - e.y)) < e.r + 0.5) { stop(); e.dead = true; this.hitChain(1); this.addScore(90, e.x, e.y); this.emit('kill', e.x, e.y, 0.6, 'mine'); } }
      for (let j = 0; j < this.fields.n && !s.dead; j++) { const g = this.fields.items[j]; if (g.dead) continue; if (g.type === 'gas') { if (Math.hypot(this.dx(s.x - g.x), this.dy(s.y - g.y)) < g.r * 0.8 && s.hitId !== g.uid) { s.hitId = g.uid; g.heat += s.dmg; this.emit('gasheat', s.x, s.y, g.heat); if (g.heat >= 4) { this.ignite(g); s.dead = true; } } } else if (g.type === 'wall') { if (this.segDist(g, s.x, s.y) < g.r) { s.dead = true; this.emit('spark', s.x, s.y, dirA); } } else if (g.type === 'prism') { if (s.bent < 3 && s.hitId !== g.uid && Math.hypot(this.dx(s.x - g.x), this.dy(s.y - g.y)) < g.r) { this.stat.prism++; if (++s.bent === 3) this.dir.secret('shards', g.x, g.y); this.emit('prism', g.x, g.y, dirA); const v = Math.hypot(s.vx, s.vy); for (const da of [-0.42, 0.42]) { const q = S.spawn(); if (!q) break; Object.assign(q, { x: g.x, y: g.y, vx: Math.cos(dirA + da) * v, vy: Math.sin(dirA + da) * v, life: 0.62, dmg: s.dmg, r: s.r, kind: s.kind, drift: s.drift, pierce: s.pierce, who: s.who, seek: 0, hitId: g.uid, bent: s.bent }); } s.hitId = g.uid; s.life = Math.max(s.life, 0.62); s.dmg *= 1.4; } } }
    }
  }
  stepFoes(dt) {
    for (let i = 0; i < this.foes.n; i++) {
      const f = this.foes.items[i]; if (f.dead) continue; f.t += dt; f.fire -= dt * (this.target(f.x, f.y).alive ? 1 : 0); if (f.flash > 0) f.flash -= dt * 8; const p = this.target(f.x, f.y); FOES[f.type](this, f, p, dt); f.x = this.wx(f.x + f.vx * dt); f.y = this.wy(f.y + f.vy * dt);
      for (let j = i + 1; j < this.foes.n; j++) { const o = this.foes.items[j]; if (o.dead || o.host || f.host) continue; const dx = this.dx(o.x - f.x), dy = this.dy(o.y - f.y), d = Math.hypot(dx, dy), m = (f.r + o.r) * 1.25; if (d < m && d > 0.01) { const k = (m - d) * 6 * dt / d; f.vx -= dx * k * 3; f.vy -= dy * k * 3; o.vx += dx * k * 3; o.vy += dy * k * 3; } }
      for (const q of this.players) if (q.alive && this.threat(q, f, f.r * 0.85, dt)) { if (f.type === 'clamp' && f.st === 2 && !q.latch) { if (q.safe > 0) continue; f.dead = true; if (q.plate > 0) { this.hurtPlayer(q, 'clamp'); continue; } q.latch = 3.6; q.spin = 0; this.emit('latched', q.x, q.y, q.i); continue; } if (q.safe > 0) continue; this.hurtPlayer(q, f.type); if (f.type !== 'magpie' && f.type !== 'stone') this.hurtFoe(f, 6, f.x, f.y, null); }
      if (f.shave === 2 && f.t % 2 < dt) f.shave = 0;
    }
  }
  stepEshots(dt) {
    const E = this.eshots, n0 = E.n;
    for (let i = 0; i < n0; i++) {
      const e = E.items[i]; if (e.dead) continue; e.life -= dt; e.t += dt; e.x = this.wx(e.x + e.vx * dt); e.y = this.wy(e.y + e.vy * dt);
      if (e.type === 'bar') e.a += 7 * dt;
      else if (e.type === 'mine') { e.vx *= 1 - 0.6 * dt; e.vy *= 1 - 0.6 * dt; if (e.fuse) { e.fuse -= dt; if (e.fuse <= 0) { e.dead = true; this.emit('kill', e.x, e.y, 1, 'mine'); for (let k = 0; k < 8; k++) this.shoot('bead', e.x, e.y, k / 8 * TAU + 0.2, 6.5 * this.spd, 3); continue; } } else if (e.t > 1) for (const p of this.players) if (p.alive && Math.hypot(this.dx(p.x - e.x), this.dy(p.y - e.y)) < 4.2) { e.fuse = 0.75 * this.mod.warn; this.emit('beep', e.x, e.y); } }
      else if (e.type === 'bomb') { e.vx *= 1 - 0.9 * dt; e.vy *= 1 - 0.9 * dt; if (e.life <= 0) { this.emit('kill', e.x, e.y, 1.4, 'mine'); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; this.shoot('burn', e.x + Math.cos(a) * 1.7, e.y + Math.sin(a) * 1.7, a, 0.8, 3); } for (let j = 0; j < this.fields.n; j++) { const g = this.fields.items[j]; if (g.type === 'gas' && !g.dead && Math.hypot(this.dx(g.x - e.x), this.dy(g.y - e.y)) < g.r + 2) this.ignite(g); } } }
      if (e.life <= 0) { e.dead = true; continue; }
      if (this.wallsOn) for (let j = 0; j < this.fields.n; j++) { const w = this.fields.items[j]; if (w.type === 'wall' && !w.dead && this.segDist(w, e.x, e.y) < w.r) { e.dead = true; this.emit('spark', e.x, e.y, 0); break; } }
      if (e.dead || (e.type === 'burn' && e.life < 0.5)) continue; for (const p of this.players) if (p.alive && this.threat(p, e, e.r, dt)) { if (p.safe > 0) continue; e.dead = true; this.hurtPlayer(p, e.type); break; }
    }
  }
  stepFields(dt) {
    this.wallsOn = false;
    for (let i = 0; i < this.fields.n; i++) {
      const f = this.fields.items[i]; if (f.dead) continue; f.t += dt; f.life -= dt; if (f.life <= 0) { f.dead = true; continue; } f.x = this.wx(f.x + f.vx * dt); f.y = this.wy(f.y + f.vy * dt); f.a += f.w * dt;
      if (f.type === 'cable') { const u = (f.t + f.ph) % 3.4; f.on = u > 1.9 ? 1 : u > 1.1 ? 0.5 : 0; if (u - dt <= 1.1 && u > 1.1) this.emit('cablewarn', f.x, f.y); if (u - dt <= 1.9 && u > 1.9) this.emit('cableon', f.x, f.y); if (f.on === 1) for (const p of this.players) if (p.alive && p.safe <= 0 && this.segDist(f, p.x, p.y) < 0.35 + this.hitR) this.hurtPlayer(p, 'cable'); }
      else if (f.type === 'wall') {
        this.wallsOn = true; for (const p of this.players) if (p.alive && this.segDist(f, p.x, p.y) < f.r + 0.7) this.bounce(p, f, 0.7, 0.75, dt, true);
        for (let j = 0; j < this.rocks.n; j++) { const r = this.rocks.items[j]; if (!r.dead && !r.path && !r.comet && this.segDist(f, r.x, r.y) < f.r + r.r * 0.85) this.bounce(r, f, r.r * 0.85, 0.85, dt); }
        for (let j = 0; j < this.foes.n; j++) { const r = this.foes.items[j]; if (!r.dead && !r.host && r.type !== 'stone' && this.segDist(f, r.x, r.y) < f.r + r.r) this.bounce(r, f, r.r, 0.4, dt); }
      }
    }
  }
  bounce(o, w, r, e, dt, loud) { const d = Math.hypot(this.nx, this.ny) || 0.001, nx = this.nx / d, ny = this.ny / d, cx = this.dx(o.x - w.x), cy = this.dy(o.y - w.y), wvx = w.vx - w.w * cy, wvy = w.vy + w.w * cx, rv = (o.vx - wvx) * nx + (o.vy - wvy) * ny; o.x = this.wx(o.x + nx * (w.r + r - d)); o.y = this.wy(o.y + ny * (w.r + r - d)); if (rv < 0) { o.vx -= nx * rv * (1 + e); o.vy -= ny * rv * (1 + e); if (loud && rv < -2) { this.emit('scrape', o.x - nx * r, o.y - ny * r, -rv); this.stat.bounce = (this.stat.bounce || 0) + 1; } } }
  stepBeams(dt) {
    for (let i = 0; i < this.beams.n; i++) {
      const b = this.beams.items[i]; if (b.dead) continue; if (b.own) { if (b.own.dead || b.own.uid !== b.ownId) { b.dead = true; continue; } b.x = b.own.x; b.y = b.own.y; if (b.own.aim !== undefined && b.w === 0) b.a = b.own.aim; } b.a += b.turn * dt * (b.on ? 1 : 0.3);
      if (b.warn > 0) { b.warn -= dt; if (b.warn <= 0) { if (b.w === 0) b.dead = true; else { b.on = 1; this.emit('beamon', b.x, b.y, b.len); } } continue; }
      b.life -= dt; if (b.life <= 0) { b.dead = true; continue; }
      for (const p of this.players) if (p.alive && p.safe <= 0) { const c = Math.cos(b.a), n = Math.sin(b.a), dx = this.dx(p.x - b.x), dy = this.dy(p.y - b.y), t = dx * c + dy * n; if (t > 0 && t < b.len && Math.abs(-n * dx + c * dy) < b.w + this.hitR) this.hurtPlayer(p, 'beam'); }
    }
  }
  stepPicks(dt) {
    for (let i = 0; i < this.picks.n; i++) {
      const k = this.picks.items[i]; if (k.dead) continue; k.t += dt; k.life -= dt; if (k.life <= 0) { k.dead = true; continue; } if (k.g) { k.x = this.wx(k.g.x); k.y = this.wy(k.g.y); if (k.life < 14) k.g = null; } else { k.x = this.wx(k.x + k.vx * dt); k.y = this.wy(k.y + k.vy * dt); }
      for (const p of this.players) { if (!p.alive) continue; const dx = this.dx(p.x - k.x), dy = this.dy(p.y - k.y), d = Math.hypot(dx, dy); if (d < 5.5 && k.t > 0.3) { k.vx += dx / d * 30 * dt; k.vy += dy / d * 30 * dt; } if (d < 1.5) { k.dead = true; this.take(p, k.type); break; } }
    }
  }
  take(p, t) {
    if (t === 'plate') p.plate = Math.min(2, p.plate + 1); else if (t === 'cell') { p.jump = 1; p.level = Math.min(5, p.level + 1); } else if (t === 'ship') this.lives = Math.min(this.cfg.maxLives, this.lives + 1); else if (t === 'log') { this.dir.gotLog(); } else if (t === 'crew') { this.stat.crew = (this.stat.crew || 0) + 1; this.addScore(300, p.x, p.y, 'crew'); this.hitChain(2); p.jump = Math.min(1, p.jump + 0.15); this.emit('pickup', p.x, p.y, p.i, t); return; } else { p.weapon = t; p.level = Math.min(5, p.level + 1); }
    this.addScore(400, p.x, p.y, 'pick:' + t); this.hitChain(2); this.emit('pickup', p.x, p.y, p.i, t);
  }
}
