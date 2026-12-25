// The rules of the game, with no drawing in it. Produced by Jack Orville Rose Jr
import { T, PERKS, nozzle } from '../data/tuning.js';
import { ZONES } from '../data/waves.js';
import { makeBoss } from './bosses.js';
export const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const turn = (a, b, m) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + clamp(d, -m, m); };
const RING = 2048, STEP = .08;
class Pool { constructor(n, make) { this.all = Array.from({ length: n }, make); this.n = 0; } get() { return this.n < this.all.length ? this.all[this.n++] : null; } kill(i) { const a = this.all, t = a[i]; a[i] = a[--this.n]; a[this.n] = t; } clear() { this.n = 0; } }
export class World {
  constructor(o = {}) {
    this.o = o; this.seed = o.seed ?? (Math.random() * 1e9 | 0); this.r = rng(this.seed); this.diffName = o.diff || 'normal'; this.D = T.diff[this.diffName];
    this.mode = o.mode || 'season'; this.tray = o.tray || null; this.t = 0; this.time = 0; this.ev = []; this.zone = o.zone || 0; this.loop = o.loop || 0; this.stage = -1; this.Z = ZONES[this.zone];
    this.score = 0; this.chain = 0; this.bestChain = 0; this.chainT = 0; this.pressure = 0; this.geyser = 0; this.lives = o.lives ?? this.D.lives; this.credits = o.credits ?? this.D.credits; this.used = 0; this.nextLife = 0;
    this.perks = {}; this.stats = { hits: 0, shots: 0, kills: 0, blooms: 0, cuts: 0, best: 0, lost: 0, deaths: 0, bosses: 0, waves: 0, geysers: 0, freed: 0, by: {}, combo: 0 };
    this.drops = new Pool(260, () => ({ x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, d: 1, pierce: 0, home: 0, s: 1, t: 0, last: null, p: 0 }));
    this.shots = new Pool(420, () => ({ x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, k: 0, r: .2, t: 0, spin: 0, ax: 0, ay: 0 }));
    this.vines = []; this.free = Array.from({ length: 48 }, () => ({ X: new Float32Array(RING), Y: new Float32Array(RING), hx: 0, sx: [], sy: [], hp: [], fl: [] }));
    this.pests = []; this.pods = []; this.picks = []; this.lances = []; this.blots = []; this.fx = {}; this.boss = null; this.over = null; this.flood = null; this.dark = 0; this.mist = 0; this.wind = 0; this.windT = 0; this.gust = 0; this.half = this.Z.half; this.halfWant = this.half;
    this.lens = null; this.fronds = []; this.baskets = []; this.bells = []; this.valve = null; this.big = this.tray?.big || 1; this.ammo = this.tray?.ammo || 0; this.fast = this.tray?.fast || 1;
    this.shrooms = T.shroom.xs.map((x, i) => ({ i, x, y: T.shroom.y, hp: T.shroom.hp, held: null, glow: 0, fl: 0, hx: x, hy: T.shroom.y }));
    this.players = [this.newPlayer(0, o.nozzle || 'plain')]; if (o.two) this.join(o.nozzle2 || 'plain');
    this.dropT = 26; this.freeze = 0; const q = o.resume; if (q) { for (const k of ['zone', 'loop', 'score', 'lives', 'credits', 'used', 'nextLife', 'bestChain', 'time']) this[k] = q[k]; this.perks = { ...q.perks }; Object.assign(this.stats, q.stats); this.stage = q.stage - 1; this.Z = ZONES[this.zone]; this.half = this.Z.half; q.shrooms.forEach((h, i) => { this.shrooms[i].hp = h; }); q.players.forEach((p, i) => { if (!this.players[i]) this.players.push(this.newPlayer(i, p.kind)); Object.assign(this.players[i], p); }); } this.next();
  }
  newPlayer(i, k) { return { i, x: i ? 3 : (this.o.two ? -3 : 0), y: 3, px: 0, py: 3, vx: 0, vy: 0, dead: 0, safe: 2, cool: 0, kind: k, lv: 1, umb: 0, lean: 0, on: true, muzzle: 0, bee: 0 }; }
  join(k = 'plain') { if (this.players.length > 1) return; this.players.push(this.newPlayer(1, k)); this.lives++; this.emit('join', 3, 3); }
  emit(k, x = 0, y = 0, a = 0, b = 0) { if (this.ev.length < 600) this.ev.push({ k, x, y, a, b }); }
  get L() { return T.loop[Math.min(2, this.loop)]; }
  get speed() { return this.D.speed * this.L.speed * this.fast * (1 + Math.max(0, this.loop - 2) * .06); }
  get shotSpeed() { return this.D.shot * this.L.shot * (this.fast > 1 ? 1.15 : 1); }
  get fire() { return this.D.fire * this.L.fire; }
  get warn() { return this.D.warn; }
  has(p) { return this.perks[p] || 0; }
  snapshot() { const o = { v: 1, diff: this.diffName, mode: this.mode }; for (const k of ['zone', 'loop', 'stage', 'score', 'lives', 'credits', 'used', 'nextLife', 'bestChain', 'time']) o[k] = this[k]; o.perks = { ...this.perks }; o.stats = JSON.parse(JSON.stringify(this.stats)); o.shrooms = this.shrooms.map(s => s.hp); o.players = this.players.map(p => ({ kind: p.kind, lv: p.lv, umb: p.umb })); return o; }
  // ---- stages
  get S() { return this.tray ? this.trayStage : this.stages[this.stage]; }
  get stages() { return this.mode === 'rush' ? RUSH : this.mode === 'attack' ? ATTACK : this.Z.waves; }
  next() {
    const prev = this.stage; this.stage++;
    if (this.tray) { if (prev >= 0) return this.finish('win'); if (this.tray.goal === 'boss') this.players[0].lv = 3; this.trayStage = { ...this.tray }; return this.begin(this.trayStage); }
    if (this.mode !== 'season') { const R = this.stages; if (this.stage >= R.length) { if (this.mode === 'rush') return this.finish('win'); this.stage = 0; this.fast *= 1.12; } const z = R[this.stage].zone; if (z !== this.zone || prev < 0) { this.zone = z; this.Z = ZONES[z]; if (prev >= 0) this.emit('zone', 0, 0, z); } return this.begin(R[this.stage]); }
    if (this.stage >= this.Z.waves.length) {
      if (this.o.oneZone) return this.finish('win');
      this.stage = 0; this.zone++; if (this.zone >= 5) { this.zone = 0; this.loop++; if (this.loop === 1) this.emit('season', 0, 0, this.loop); this.emit('loop', 0, 0, this.loop); }
      this.Z = ZONES[this.zone]; this.secretGot = false; this.secretN = 0; this.emit('zone', 0, 0, this.zone); this.shrooms.forEach(s => { if (s.hp <= 0) s.hp = 1; });
    }
    this.begin(this.Z.waves[this.stage]);
  }
  begin(s) {
    this.wt = 0; this.wi = 0; this.wEnd = 0; this.wList = s.s ? [...s.s].sort((a, b) => a[0] - b[0]) : []; this.phase = s.rest ? 'rest' : (s.boss || s.mini) ? 'warn' : 'wave'; this.waveLost = false;
    this.halfWant = s.narrow || this.Z.half; this.dark = s.dark || 0; this.mist = s.mist || 0; this.wind = s.wind || 0;
    if (s.lens) this.lens = { x: -9, y: 12, t: 0, on: 0, path: this.r() * 9 }; else this.lens = null;
    this.fronds = s.frond ? [-7.5, 0, 7.5].map((x, i) => ({ x, len: 0, want: 0, t: 2 + i * 2.6, hp: 6, fl: 0 })) : [];
    this.baskets = Array.from({ length: s.basket || 0 }, (_, i) => ({ x: 0, y: [9.8, 11.8, 7.6][i], ph: i * 2.1, amp: 7.6 - i, sp: .75 + i * .16, px: 0 }));
    this.bells = Array.from({ length: s.bells || 0 }, (_, i) => ({ x: [-5.6, 5.6, 0, -1.8][i], y: [9.2, 10.4, 11.6, 8][i], r: 1.12, ring: 0 }));
    if (s.valve || s.boss === 'rotking') { if (!this.valve) this.valve = { x: 0, y: 12.6, hits: 0, need: 14, cool: 0, turn: 0, fl: 0 }; this.valve.x = s.boss ? -9.6 : 8.6; this.valve.y = s.boss ? 9 : 12.4; } else this.valve = null;
    if (this.phase === 'wave') { this.seedPods(s.pods || 0); this.emit('wave', 0, 0, this.stage); if (this.tray?.guard && this.wt === 0) this.shrooms.forEach((m, i) => { m.hp = i === 2 ? 1 : 0; }); }
    if (this.phase === 'rest') { this.emit('rest'); this.offer(); }
    if (this.phase === 'warn') { this.emit('warn', 0, 0, s.boss ? 1 : 0, s.n || s.boss || s.mini); this.lances.length = 0; }
    if (this.tray?.goal === 'boss' && this.tray.twist === 9) this.pressure = 0;
  }
  seedPods(n) { let tries = 0, add = Math.max(0, n - this.pods.length); while (add > 0 && tries++ < 400) { const x = lerp(-this.half + 1.6, this.half - 1.6, this.r()), y = lerp(4.6, 12.6, this.r()); if (this.spot(x, y, 1.7)) { this.addPod(x, y, this.r() < .25 ? 1 : 0); add--; } } }
  spot(x, y, d) { for (const p of this.pods) if ((p.x - x) ** 2 + (p.y - y) ** 2 < d * d) return false; for (const b of this.bells) if ((b.x - x) ** 2 + (b.y - y) ** 2 < 4) return false; return true; }
  addPod(x, y, g = 0) {
    x = clamp(x, -this.half + .8, this.half - .8); y = clamp(y, 2.6, 14.2);
    for (const p of this.pods) if ((p.x - x) ** 2 + (p.y - y) ** 2 < T.pod.gap ** 2) { p.g = Math.min(3, p.g + 1); p.fl = 1; this.emit('grow', p.x, p.y, p.g); return; }
    if (this.pods.length >= T.pod.max) return; this.pods.push({ x, y, g, fl: 0, b: 0, age: 0, rot: this.r() * TAU, z: this.zone, s: .85 + this.r() * .3 }); this.emit('sprout', x, y);
  }
  offer() { const k = Object.keys(PERKS).filter(p => !(p === 'umbrella' && this.players.every(q => q.umb)) && !(p === 'nozzle' && this.players.every(q => q.lv >= 5)) && !(this.has(p) >= 2 && !['stem', 'mulch', 'umbrella', 'nozzle'].includes(p)) && !(p === 'mulch' && this.shrooms.every(s => s.hp >= 3))); for (let i = 0; i < 3 && k.length; i++) { const p = k.splice(this.r() * k.length | 0, 1)[0]; this.picks.push({ x: (i - 1) * 6, y: 15.5, k: 'gift', p, vy: -4.4, stop: 6.2, t: 0 }); } }
  takePerk(p, pl) { if (p === 'umbrella') pl.umb = 1; else if (p === 'stem') this.lives++; else if (p === 'mulch') this.shrooms.forEach(s => { s.hp = 3; s.glow = 1; }); else if (p === 'nozzle') pl.lv = Math.min(5, pl.lv + 1); else this.perks[p] = this.has(p) + 1; this.emit('perk', pl.x, pl.y, 0, p); }
  finish(why) { if (this.over) return; this.over = why; this.overT = 0; this.emit('over', 0, 0, why === 'win' ? 1 : 0); }
  addScore(n, x, y) { const m = Math.min(T.chain.max, 1 + Math.floor(this.chain / T.chain.step)); n = Math.round(n * m * this.D.mult / 5) * 5; this.score += n; if (x !== undefined) this.emit('score', x, y, n, m); while (this.nextLife < T.extend.length && this.score >= T.extend[this.nextLife]) { this.nextLife++; if (!this.tray) { this.lives++; this.emit('extend'); } } }
  hitChain(kill) { this.chain++; this.chainT = T.chain.hold; if (this.chain > this.bestChain) this.bestChain = this.chain; if (!this.geyser) { this.pressure += (kill ? T.pressure.perKill : T.pressure.perHit); if (this.pressure >= 100) { this.pressure = 100; this.geyser = T.pressure.burst + this.has('tank') * 2; this.stats.geysers++; this.emit('geyser', this.players[0].x, this.players[0].y); } } }
  // ---- things that fly
  shot(x, y, a, sp, k = 0, r = .2) { const s = this.shots.get(); if (!s) return null; sp *= this.shotSpeed; s.x = s.px = x; s.y = s.py = y; s.vx = Math.cos(a) * sp; s.vy = Math.sin(a) * sp; s.k = k; s.r = r; s.t = 0; s.ax = s.ay = 0; s.spin = this.r() * TAU; return s; }
  ring(x, y, n, sp, k, off = 0) { for (let i = 0; i < n; i++) this.shot(x, y, off + i / n * TAU, sp, k); }
  target(x = 0, y = 0) { let b = null, d = 1e9; for (const p of this.players) if (!p.dead && p.on) { const q = (p.x - x) ** 2 + (p.y - y) ** 2; if (q < d) { d = q; b = p; } } return b || this.players[0]; }
  aim(x, y, sp = 7) { const p = this.target(x, y), l = this.D.lead, t = l * Math.hypot(p.x - x, p.y - y) / (sp * this.shotSpeed); return Math.atan2(p.y + p.vy * t * .6 - y, p.x + p.vx * t * .6 - x); }
  fan(x, y, a, n, spread, sp, k) { for (let i = 0; i < n; i++) this.shot(x, y, a + (n > 1 ? (i / (n - 1) - .5) * spread : 0), sp, k); }
  lance(o) { const l = { axis: 'x', x: 0, y: 0, w: .8, warn: .8, live: .45, t: 0, kind: 'tendril', hit: 0, ...o }; l.warn *= this.warn; this.lances.push(l); this.emit('lwarn', l.axis === 'x' ? l.x : 0, l.axis === 'x' ? 8 : l.y); return l; }
  blot(o) { const b = { x: 0, y: 0, r: 1.1, warn: .8, live: .35, t: 0, kind: 'splash', ...o }; if (b.kind !== 'ember') b.warn *= this.warn; this.blots.push(b); return b; }
  // ---- the crawler
  vine(n, o = {}) {
    const v = this.free.pop(); if (!v) return null; const side = o.side || -1, type = o.type || 'creeper'; Object.assign(v, { n: 0, type, dir: -side, down: -1, lane: o.y ?? (this.vines.length % 3 ? 12.2 : 13.6), a: side < 0 ? 0 : Math.PI, turnS: 0, cool: 0, s: this.r() * 6, d: 0, boost: o.slow || 1, mode: 'lane', bite: 0, spit: 2, cx: 0, tape: o.tape || 0, join: 0, big: this.big, id: (this.vid = (this.vid || 0) + 1), open: 0, wob: this.r() * 9, twin: type === 'twin', t: 0 });
    const x = side * (this.half + 1.6), y = v.lane; v.cx = clamp(this.r() * 14 - 7, -this.half + 4, this.half - 4); if (type === 'bramble') { v.lane = 16.4; v.dir = this.r() < .5 ? -1 : 1; v.a = -Math.PI / 2; }
    const x0 = type === 'bramble' ? v.cx : x, y0 = type === 'bramble' ? 16.4 : y; const dx = type === 'bramble' ? 0 : side, dy = type === 'bramble' ? 1 : 0; v.hx = 0; for (let i = 0; i < RING; i++) { v.X[i] = x0 + dx * i * STEP; v.Y[i] = y0 + dy * i * STEP; } v.x = x0; v.y = y0;
    n = Math.min(90, n); v.hp.length = v.sx.length = v.sy.length = v.fl.length = n; const hp = type === 'bramble' ? 2.6 : o.tape ? 2 : 1; for (let i = 0; i < n; i++) { v.hp[i] = hp * (this.big > 1 ? 2 : 1); v.fl[i] = 0; } v.n = n; this.place(v); this.vines.push(v); this.emit('vine', x, y, n, type); return v;
  }
  gapOf(v) { return T.vine.gap * v.big * (v.type === 'runner' ? .9 : 1); }
  place(v) { const g = this.gapOf(v) / STEP; for (let i = 0; i < v.n; i++) { const f = i * g + v.d / STEP, k = f | 0, u = f - k, a = (v.hx + k) % RING, b = (a + 1) % RING; v.sx[i] = i ? v.X[a] + (v.X[b] - v.X[a]) * u : v.x; v.sy[i] = i ? v.Y[a] + (v.Y[b] - v.Y[a]) * u : v.y; } }
  dropVine(i) { const v = this.vines[i]; v.n = 0; this.vines.splice(i, 1); this.free.push(v); }
  stepVine(v, dt) {
    v.t += dt; v.cool -= dt; const slow = v.chill > 0 ? .45 : 1; if (v.chill > 0) v.chill -= dt; let sp = T.vine.speed * { creeper: 1, runner: 1.9, bramble: .78, twin: 1.05 }[v.type] * this.speed * Math.min(1.7, v.boost) * slow; if (v.bite > 0) { v.bite -= dt; sp = 0; }
    v.s += sp * dt; const R = .68 * Math.sqrt(v.big), rate = sp / R * dt, half = this.half - .75; let want;
    if (v.mode === 'raid') {
      let t = v.goal; if (!t || t.hp <= 0 || t.held) { t = null; let d = 1e9; for (const m of this.shrooms) if (m.hp > 0 && !m.held && Math.abs(m.x - v.x) < d) { d = Math.abs(m.x - v.x); t = m; } v.goal = t; }
      if (!t) { v.mode = 'lane'; v.down = 1; v.lane = 2.2; want = v.a; } else { want = Math.atan2(t.y + .55 - v.y, t.x - v.x); if ((t.x - v.x) ** 2 + (t.y + .4 - v.y) ** 2 < .8) { this.bite(t); v.bite = .45; v.mode = 'lane'; v.down = 1; v.lane = 2.4; v.goal = null; v.dir = v.x > 0 ? -1 : 1; } }
    } else {
      const amp = { creeper: .42, runner: .95, bramble: .15, twin: .5 }[v.type], ty = v.lane + Math.sin(v.s * (v.type === 'runner' ? .62 : .95)) * amp; let lo = -half, hi = half; if (v.type === 'bramble') { lo = Math.max(lo, v.cx - 2.6); hi = Math.min(hi, v.cx + 2.6); }
      let flip = (v.dir > 0 && v.x > hi) || (v.dir < 0 && v.x < lo);
      if (!flip && v.cool <= 0 && !v.turnS) { const cx = Math.cos(v.a), cy = Math.sin(v.a); for (const p of this.pods) { const dx = p.x - v.x, dy = p.y - v.y, q = dx * dx + dy * dy; if (q < 1.35 * v.big && dx * cx + dy * cy > .55 * Math.sqrt(q)) { flip = true; v.cool = .5; break; } } for (const b of this.bells) { const dx = b.x - v.x, dy = b.y - v.y, q = dx * dx + dy * dy; if (q < 3.4 && dx * cx + dy * cy > .4 * Math.sqrt(q)) { flip = true; v.cool = .5; break; } } }
      if (flip && !v.turnS) { v.turnS = (v.dir > 0 ? 1 : -1) * v.down; v.dir = -v.dir; v.lane += v.down * T.vine.lane * Math.sqrt(v.big); }
      if (v.down < 0 && v.lane < 1.1) { v.mode = 'raid'; v.turnS = 0; } if (v.down > 0 && v.lane > 7.5) v.down = -1;
      const base = v.dir > 0 ? 0 : Math.PI; want = v.dir > 0 ? Math.atan2(clamp((ty - v.y) * 1.5, -1.6, 1.6), 1) : Math.PI - Math.atan2(clamp((ty - v.y) * 1.5, -1.6, 1.6), 1);
      if (v.turnS) { v.a += v.turnS * rate; const left = Math.abs(Math.atan2(Math.sin(v.a - base), Math.cos(v.a - base))); if (left < .35) v.turnS = 0; want = null; }
    }
    if (want !== null) v.a = turn(v.a, want, rate * 1.1); v.x += Math.cos(v.a) * sp * dt; v.y += Math.sin(v.a) * sp * dt; v.d += sp * dt; while (v.d >= STEP) { v.d -= STEP; v.hx = (v.hx + RING - 1) % RING; v.X[v.hx] = v.x - Math.cos(v.a) * v.d; v.Y[v.hx] = v.y - Math.sin(v.a) * v.d; }
    this.place(v); for (let i = 0; i < v.n; i++) if (v.fl[i] > 0) v.fl[i] -= dt * 6; let near = 9; for (const p of this.players) near = Math.min(near, Math.hypot(p.x - v.x, p.y - v.y)); v.open = lerp(v.open, v.bite > 0 ? 1 : near < 4 ? .8 : .15 + .15 * Math.sin(v.t * 5), dt * 9);
    if (this.D.spit && v.y > 5 && (v.spit -= dt) < 0) { v.spit = 2.6; this.shot(v.x, v.y, this.aim(v.x, v.y), 6.5, 0); this.emit('spit', v.x, v.y); }
    if (v.join > 0 && (v.join -= dt) <= 0) this.graft(v);
  }
  graft(v) { let b = null, d = 1e9; for (const o of this.vines) if (o !== v && o.tape && o.n) { const q = Math.hypot(o.sx[o.n - 1] - v.x, o.sy[o.n - 1] - v.y); if (q < d) { d = q; b = o; } } if (!b) return; const n = Math.min(v.n, 26 - b.n); if (n <= 0) return; for (let i = 0; i < n; i++) { b.hp.push(2); b.fl.push(1); b.sx.push(0); b.sy.push(0); } b.n += n; this.emit('graft', b.sx[b.n - n - 1], b.sy[b.n - n - 1]); this.emit('graft', v.x, v.y); this.dropVine(this.vines.indexOf(v)); }
  hurtSeg(v, i, dmg, src) {
    if (i >= v.n) return; v.hp[i] -= dmg; v.fl[i] = 1; const x = v.sx[i], y = v.sy[i]; if (v.hp[i] > 0) { this.emit('tick', x, y); this.hitChain(false); return; }
    this.stats.cuts++; this.stats.kills++; this.stats.by[v.type] = (this.stats.by[v.type] || 0) + 1; this.hitChain(true); this.addScore(i ? T.score.node : T.score.head, x, y); this.emit(i ? 'cut' : 'behead', x, y, v.type === 'bramble' ? 1 : v.type === 'runner' ? 2 : 0, v.a); if (src !== 'bloom' || this.r() < .3) this.addPod(x, y);
    const g = this.gapOf(v) / STEP, back = v.n - i - 1; v.boost *= T.vine.cutBoost;
    if (back > 0) {
      const w = i === 0 ? null : this.free.pop();
      if (i === 0) { const k = Math.round(g + v.d / STEP); v.hx = (v.hx + k) % RING; v.x = v.sx[1]; v.y = v.sy[1]; v.d = 0; v.a = Math.atan2(v.Y[v.hx] - v.Y[(v.hx + 5) % RING], v.X[v.hx] - v.X[(v.hx + 5) % RING]); v.hp.shift(); v.fl.shift(); v.sx.shift(); v.sy.shift(); v.n--; v.turnS = 0; this.dirFrom(v); this.place(v); }
      else if (w) {
        Object.assign(w, { type: v.type, dir: -v.dir, down: v.down, lane: v.sy[i + 1], a: 0, turnS: 0, cool: .3, s: v.s, d: 0, boost: v.boost, mode: 'lane', bite: 0, spit: 2 + this.r(), cx: v.cx, tape: v.tape, big: v.big, id: ++this.vid, open: 0, wob: this.r() * 9, twin: false, t: 0, chill: v.chill, goal: null, join: v.tape || this.D.regrow ? (v.tape ? 4.5 : 0) : 0 }); w.n = back; w.hp = v.hp.slice(i + 1); w.fl = v.fl.slice(i + 1); w.sx = v.sx.slice(i + 1); w.sy = v.sy.slice(i + 1);
        const k0 = Math.round((i + 1) * g + v.d / STEP); w.hx = 0;
        if (v.twin) { const L = Math.round((back - 1) * g); for (let q = 0; q < RING; q++) { const s = (v.hx + k0 + Math.max(0, L - q)) % RING; w.X[q] = v.X[s]; w.Y[q] = v.Y[s]; } w.hp.reverse(); } else for (let q = 0; q < RING; q++) { const s = (v.hx + Math.min(RING - 2, k0 + q)) % RING; w.X[q] = v.X[s]; w.Y[q] = v.Y[s]; }
        w.x = w.X[0]; w.y = w.Y[0]; w.a = Math.atan2(w.Y[0] - w.Y[5], w.X[0] - w.X[5]); this.dirFrom(w); w.lane = clamp(w.y, 1.6, 13.6); this.place(w); this.vines.push(w); this.emit('split', x, y);
      }
    }
    if (i > 0) { v.n = i; v.hp.length = v.fl.length = v.sx.length = v.sy.length = i; v.twin = false; } else if (back === 0) this.dropVine(this.vines.indexOf(v));
  }
  dirFrom(v) { if (v.type === 'bramble') return; v.dir = Math.cos(v.a) >= 0 ? 1 : -1; if (v.mode !== 'raid') v.lane = clamp(v.y, 1.2, 13.6); }
  bite(m) { if (m.hp <= 0) return; m.hp--; m.fl = 1; this.stats.lost++; this.waveLost = true; this.emit('bite', m.x, m.y, m.hp, m.i); if (this.shrooms.every(s => s.hp <= 0)) { this.emit('allgone'); this.lives--; if (this.tray || this.lives < 0) { this.lives = Math.max(0, this.lives); return this.lose(); } this.shrooms.forEach(s => { s.hp = 2; s.held = null; s.x = T.shroom.xs[s.i]; s.y = T.shroom.y; }); } }
  lose() { if (this.tray) return this.finish('lose'); if (this.credits > 0) { this.wantContinue = true; this.emit('continue'); } else this.finish('lose'); }
  useCredit() { this.wantContinue = false; this.credits--; this.used++; this.lives = this.D.lives; this.shrooms.forEach(s => { if (s.hp < 2) s.hp = 2; }); this.shots.clear(); this.lances.length = 0; this.players.forEach(p => { p.dead = 0; p.on = true; p.safe = 3; p.x = p.i * 3; p.y = 3; }); this.emit('respawn', 0, 3); }
  // ---- pests
  pest(k, x, y, o = {}) { if (this.pests.length > 60) return null; const c = T.pests[k], p = { k, x, y, px: x, py: y, vx: 0, vy: 0, hp: c.hp * (this.big > 1 ? 1.6 : 1), t: 0, fl: 0, a: 0, st: 0, cd: 1 + this.r() * 1.5, ph: this.r() * TAU, lid: k === 'beetle' ? T.lid : 0, tx: 0, ty: 0, big: this.big, in: 0, warn: 0, ...o }; this.pests.push(p); return p; }
  spawnPests(k, o) {
    const n = o.n || 1, h = this.half - 1;
    if (k === 'thistle') for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - .5 : 0; let x = o.x || 0, y = 16; if (o.form === 'arc') { x += u * 7; y += Math.cos(u * 3) * 2.4; } else if (o.form === 'vee') { x += u * 13; y += Math.abs(u) * 7; } else if (o.form === 'snake') { y += i * .95; } else if (o.form === 'line') { x = u * h * 1.8; } else { x = u * h * 1.85; y += 1.2 + Math.sin(u * 9) * 1.4; } this.pest(k, clamp(x, -h, h), y, { ph: o.form === 'snake' ? -i * .5 : i * .25, amp: o.form === 'snake' ? 2.6 : 1.1, bx: clamp(x, -h, h) }); }
    else if (k === 'moth') { const s = this.r() < .5 ? -1 : 1; for (let i = 0; i < n; i++) this.pest(k, s * (h + 3), 12, { delay: i * .55, s, ph: 0, st: 0 }); }
    else if (k === 'snap') for (let i = 0; i < n; i++) this.pest(k, lerp(-h, h, (i + .5) / n), 16, { home: 14 });
    else if (k === 'drill') for (let i = 0; i < n; i++) this.pest(k, lerp(-h, h, (i + .5) / n), 12 + this.r() * 2, { cd: 1 + i * .8 });
    else if (k === 'pitcher') for (let i = 0; i < n; i++) this.pest(k, lerp(-h, h, (i + .5) / n) + this.r() * 2 - 1, 12.4 + (i % 2) * 1.1, { in: 0, cd: 1.6 + i * .7 });
    else for (let i = 0; i < n; i++) { const x = o.x !== undefined ? o.x + (i - (n - 1) / 2) * 3.4 : lerp(-h, h, (i + .5) / n); this.pest(k, clamp(x, -h, h), 16 + (i % 2) * .8, { row: i }); }
  }
  hurtPest(p, dmg, src, fromBelow) {
    if (p.dead || (p.k === 'drill' && p.st !== 2) || p.y > 15.6) return false;
    if (p.lid > 0 && fromBelow && src !== 'bloom') { p.lid -= dmg; p.fl = 1; this.emit('lid', p.x, p.y, p.lid); if (p.lid <= 0) this.emit('lidbreak', p.x, p.y); this.hitChain(false); return true; }
    p.hp -= dmg; p.fl = 1; if (p.hp > 0) { this.emit('tick', p.x, p.y); this.hitChain(false); return true; }
    p.dead = 1; this.stats.kills++; this.stats.by[p.k] = (this.stats.by[p.k] || 0) + 1; this.hitChain(true); this.addScore(T.pests[p.k].s, p.x, p.y); this.emit('pop', p.x, p.y, 0, p.k); if (p.carry) { p.carry.held = null; p.carry.fall = 1; this.stats.freed++; this.emit('freed', p.x, p.y); }
    if (p.k === 'puff' && src !== 'bloom') this.ring(p.x, p.y, 8, 3.4, 1, this.r()); if (p.k === 'burr' && !p.mini) for (const s of [-1, 1]) this.pest('burr', p.x + s * .4, p.y, { mini: 1, hp: 1, vx: s * 3, big: .7 * this.big });
    if (this.dropT <= 0 && !p.mini && !this.tray) { this.dropT = T.drop.every; const c = ['rose', 'lance', 'swirl', 'umb', 'rose', 'lance', 'swirl']; this.picks.push({ x: p.x, y: p.y, k: c[this.r() * c.length | 0], vy: -2.6, stop: -99, t: 0 }); this.emit('gift', p.x, p.y); } return true;
  }
  stepPest(p, dt) {
    const c = T.pests[p.k], S = this.speed * (p.chill > 0 ? .45 : 1), h = this.half - .8; p.t += dt; p.px = p.x; p.py = p.y; if (p.fl > 0) p.fl -= dt * 6; if (p.chill > 0) p.chill -= dt; if (p.delay > 0) { p.delay -= dt; return; } p.in = Math.min(1, p.in + dt * 2.5); p.cd -= dt * S;
    const fly = this.gust * .6;
    switch (p.k) {
      case 'thistle': p.y -= 2.5 * S * dt; p.x = clamp(p.bx + Math.sin(p.t * 1.7 * S + p.ph) * p.amp, -h, h); p.bx = clamp(p.bx + fly * dt, -h, h); p.a = Math.cos(p.t * 1.7 * S + p.ph) * .5; if (p.y < .5) { for (const m of this.shrooms) if (m.hp > 0 && !m.held && Math.abs(m.x - p.x) < .85) { this.bite(m); break; } p.dead = 2; this.emit('land', p.x, p.y); } break;
      case 'burr': { p.vx *= 1 - 2 * dt; let t = p.goal; if (!t || t.gone) { t = null; let d = 1e9; for (const q of this.pods) if (!q.b && q.y < p.y + 2) { const e = Math.hypot(q.x - p.x, q.y - p.y); if (e < d) { d = e; t = q; } } p.goal = t; } const tx = t ? t.x : this.target(p.x, p.y).x, ty = t ? t.y : -2, d = Math.hypot(tx - p.x, ty - p.y) || 1, v = 3 * S; if (t && d < .7) { p.st += dt; if (p.st > 1.6) { t.gone = 1; this.pods.splice(this.pods.indexOf(t), 1); this.emit('munch', t.x, t.y); p.st = 0; p.goal = null; if (!p.mini && this.pests.length < 40) this.pest('burr', t.x + .6, t.y, { mini: 1, hp: 1, big: .7 * this.big, vx: 2 }); } } else { p.x += (tx - p.x) / d * v * dt + (p.vx + fly) * dt; p.y += (ty - p.y) / d * v * dt; } p.a += dt * v * 1.6; if (p.y < -1.2) p.dead = 2; p.x = clamp(p.x, -h, h); break; }
      case 'beetle': { let g = null, d = 1e9; for (const q of this.pests) if ((q.k === 'lantern' || q.k === 'pitcher') && !q.dead) { const e = Math.abs(q.x - p.x) + (q.cover && q.cover !== p ? 6 : 0); if (e < d) { d = e; g = q; } } if (g) { g.cover = p; p.tx = g.x; p.ty = g.y - 1.6; } else { if (!p.dirx) p.dirx = p.row % 2 ? -1 : 1; p.tx = p.x + p.dirx * 3; if (Math.abs(p.x) > h - .4 && Math.sign(p.x) === p.dirx) { p.dirx *= -1; p.ty = p.y - 1.3; } if (!p.ty) p.ty = 12.5; if (p.y < 2.2) p.ty = 11; } const v = (p.lid > 0 ? 2.8 : 5) * S, dx = p.tx - p.x, dy = p.ty - p.y, q = Math.hypot(dx, dy) || 1; if (q > .1) { p.x += dx / q * Math.min(v * dt, q); p.y += dy / q * Math.min(v * dt, q); } p.a = lerp(p.a, clamp(dx, -1, 1) * .5, dt * 5); break; }
      case 'lantern': { p.ty ||= 11.4 + (p.row || 0) % 2 * 1.5; p.tx ||= p.x; p.y = lerp(p.y, p.ty + Math.sin(p.t * 1.6) * .35, Math.min(1, dt * 1.6)); p.x = clamp(p.tx + Math.sin(p.t * .7 + p.ph) * 1.6, -h, h); if (p.cd < .55 && !p.warn) { p.warn = 1; this.emit('charge', p.x, p.y); } if (p.cd <= 0) { p.cd = 2.5 / this.fire; p.warn = 0; this.fan(p.x, p.y - .4, this.aim(p.x, p.y), this.diffName === 'brutal' ? 5 : 3, .5, 6.6, 0); this.emit('shoot', p.x, p.y); } break; }
      case 'moth': { const w = 1.15 * S, u = p.t * w - .9, s = p.s; if (u < 0) { p.x = s * lerp(h + 3, 5.4, 1 + u / .9); p.y = 12; } else { p.x = s * 5.6 * Math.cos(u) * (this.half / 12) + Math.sin(u * .31) * 2; p.y = 9.6 + Math.sin(u * 2) * 3 - Math.sin(u * .2) * 1.2; } if (p.t > 26) { p.y += (p.t - 26) * 6; if (p.y > 17) p.dead = 2; } if (p.cd <= 0 && u > 0) { p.cd = 1.7 / this.fire; const q = this.shot(p.x, p.y - .3, -Math.PI / 2, 2.2, 1, .24); if (q) q.ay = -3.2; this.emit('plop', p.x, p.y); } break; }
      case 'snap': { if (p.st === 0) { p.y = lerp(p.y, p.home, Math.min(1, dt * 3)); const q = this.target(p.x, p.y); p.x += clamp(q.x - p.x, -1, 1) * 4.2 * S * dt; p.x = clamp(p.x, -h, h); if (p.cd <= 0) { p.st = 1; p.warn = .7 * this.warn; this.emit('snapwarn', p.x, p.y); } } else if (p.st === 1) { p.warn -= dt; if (p.warn <= 0) { p.st = 2; p.warn = 0; this.emit('snapgo', p.x, p.y); } } else if (p.st === 2) { p.y -= 21 * S * dt; if (p.y < 1.3) { p.st = 3; this.emit('snapbite', p.x, p.y); for (const m of this.shrooms) if (m.hp > 0 && !m.held && Math.abs(m.x - p.x) < 1) this.bite(m); } } else { p.y += 5 * S * dt; if (p.y >= p.home) { p.st = 0; p.cd = 2.2 / this.fire + this.r(); } } break; }
      case 'weevil': { if (p.carry) { p.y += 2.3 * S * dt; p.x += Math.sin(p.t * 2.4) * 1.4 * dt; p.carry.x = p.x; p.carry.y = p.y - .9; if (p.y > 16) { p.carry.hp = 0; p.carry.held = null; p.carry.x = T.shroom.xs[p.carry.i]; p.carry.y = T.shroom.y; p.dead = 2; this.stats.lost++; this.emit('stolen', p.x, 15); if (this.shrooms.every(s => s.hp <= 0)) { this.shrooms[2].hp = 1; this.bite(this.shrooms[2]); } } } else { let t = p.goal; if (!t || t.hp <= 0 || (t.held && t.held !== p)) { const c2 = this.shrooms.filter(m => m.hp > 0 && !m.held && !m.fall); t = p.goal = c2.length ? c2[this.r() * c2.length | 0] : null; } if (!t) { p.y += 3 * dt; if (p.y > 16) p.dead = 2; break; } const dx = t.x - p.x, dy = t.y + .9 - p.y, d = Math.hypot(dx, dy); p.x += dx / d * 3.1 * S * dt + Math.sin(p.t * 5) * 1.6 * dt; p.y += dy / d * 3.1 * S * dt; if (d < .35) { p.carry = t; t.held = p; this.emit('grab', p.x, p.y); } } p.a = p.carry ? Math.PI : 0; break; }
      case 'drill': { const q = this.target(p.x, p.y); if (p.st === 0) { const d = Math.hypot(q.x - p.x, q.y - p.y) || 1; p.x += (q.x - p.x) / d * 4 * S * dt; p.y += (q.y - p.y) / d * 4 * S * dt; if ((d < .5 || p.t > 7) && p.cd <= 0) { p.st = 1; p.warn = .7 * this.warn; this.emit('rumble', p.x, p.y); } } else if (p.st === 1) { p.warn -= dt; if (p.warn <= 0) { p.st = 2; p.warn = 0; p.up = 0; this.emit('erupt', p.x, p.y); } } else { p.up += dt; if (p.up > .3 && p.up < 1 && p.y < 11) p.y += 7 * dt; if (p.up > 2.1) { p.st = 0; p.cd = 1.6 / this.fire; p.t = 0; } } break; }
      case 'puff': { p.y -= .95 * S * dt; p.x = clamp(p.x + (Math.sin(p.t * .9 + p.ph) * .9 + fly) * dt, -h, h); const f = 6 - p.t * S; p.swell = clamp(1 - f / 3, 0, 1); if (f < .7 && !p.warn) { p.warn = 1; this.emit('hiss', p.x, p.y); } if (f <= 0) { this.ring(p.x, p.y, Math.round(12 * Math.min(1.4, this.fire)), 3.1, 1, this.r()); p.dead = 2; this.emit('puffburst', p.x, p.y); } break; }
      case 'pitcher': if (p.cd < .5 && !p.warn) { p.warn = 1; this.emit('charge', p.x, p.y); } if (p.cd <= 0) { p.cd = 2.8 / this.fire; p.warn = 0; const q = this.target(p.x, p.y); for (let i = 0; i < 2; i++) this.blot({ x: clamp(q.x + (i ? this.r() * 6 - 3 : 0), -h, h), y: clamp(q.y + (i ? this.r() * 4 - 2 : 0), 1, 10), r: 1.15, warn: .95, live: .3, fx: p.x, fy: p.y }); this.emit('lob', p.x, p.y); } break;
    }
  }
  // ---- blooms
  water(p, d) { if (p.b) return; p.g += d; p.fl = 1; this.hitChain(false); this.emit('water', p.x, p.y, p.g); if (p.g >= T.pod.hits - this.has('thumb')) p.b = T.pod.delay; else this.emit('grow', p.x, p.y, p.g); }
  burst(p) {
    p.gone = 1; const R = T.pod.radius * (1 + this.has('burst') * .2) * (this.geyser ? 1.12 : 1), R2 = R * R; this.stats.blooms++; this.combo = (this.comboT > 0 ? this.combo : 0) + 1; this.comboT = .8; this.stats.combo = Math.max(this.stats.combo, this.combo); this.hitChain(true); this.addScore(T.score.bloom * Math.min(6, this.combo), p.x, p.y); this.emit('bloom', p.x, p.y, p.z, R); const near = (x, y, e = 0) => (x - p.x) ** 2 + (y - p.y) ** 2 < (R + e) ** 2;
    for (let i = this.vines.length - 1; i >= 0; i--) { const v = this.vines[i]; if (!v) continue; for (let k = v.n - 1; k >= 0; k--) if (k < v.n && near(v.sx[k], v.sy[k], .2)) { if (p.z === 1) v.chill = 3; this.hurtSeg(v, k, T.pod.dmg, 'bloom'); if (!this.vines.includes(v)) break; } }
    for (const q of this.pests) if (!q.dead && near(q.x, q.y, .3)) { if (p.z === 1) q.chill = 3; this.hurtPest(q, T.pod.dmg, 'bloom'); } if (this.boss) this.boss.area(p.x, p.y, R, 3.5);
    for (let i = this.shots.n - 1; i >= 0; i--) { const s = this.shots.all[i]; if (near(s.x, s.y, p.z === 4 ? 1.6 : .5)) { this.emit('fizz', s.x, s.y); this.shots.kill(i); } } for (const q of this.pods) if (q !== p && !q.b && near(q.x, q.y, .25)) { q.g += 2; q.fl = 1; if (q.g >= T.pod.hits - this.has('thumb')) q.b = T.pod.delay + this.r() * .08; }
    if (p.z === 2) for (let i = 0; i < 6; i++) this.drop(p.x, p.y, i / 6 * TAU + Math.PI / 2, 24, .8, 1, 0, .9, -1); if (p.z === 3) this.blot({ x: p.x, y: p.y, r: R * .7, warn: 0, live: 3, kind: 'ember' }); if (p.z === 4) for (const s of [-.4, 0, .4]) this.drop(p.x + s, p.y, Math.PI / 2, 30, 1, 3, 0, 1.1, -1);
    this.freeze = Math.max(this.freeze, Math.min(.05, .018 * this.combo));
  }
  drop(x, y, a, sp, dmg, pierce, home, s, p) { const d = this.drops.get(); if (!d) return; d.x = d.px = x; d.y = d.py = y; d.vx = Math.cos(a) * sp; d.vy = Math.sin(a) * sp; d.d = dmg; d.pierce = pierce; d.home = home; d.s = s; d.t = 0; d.last = null; d.p = p; }
  spray(p) {
    if (this.ammo !== undefined && this.tray?.ammo) { if (this.ammo <= 0) { this.emit('dry', p.x, p.y); return; } this.ammo--; }
    const g = this.geyser > 0; this.stats.shots++; for (const [ox, a, dmg, pi, ho, s] of nozzle(p.kind, p.lv)) this.drop(p.x + ox, p.y + .95, Math.PI / 2 - a - p.vx * .002, T.water.speed * (p.kind === 'lance' ? 1.15 : 1), dmg * T.water.dmg * (g ? 1.25 : 1), pi + (g ? 2 : 0), ho, s * (g ? 1.25 : 1), p.i);
    if (this.has('bee')) for (let i = 0; i < this.has('bee'); i++) this.drop(p.x + (i ? -1.5 : 1.5), p.y + .2, Math.PI / 2, 34, .5, 0, 1, .6, p.i); p.muzzle = 1; this.emit('spray', p.x, p.y, g ? 1 : 0, p.kind);
  }
  stepPlayer(p, c, dt) {
    p.px = p.x; p.py = p.y; if (!p.on) return; if (p.dead > 0) { p.dead -= dt; if (p.dead <= 0) { p.dead = 0; p.safe = T.player.safe; p.x = clamp(p.x, -this.half + 1, this.half - 1); p.y = 2.6; p.vx = p.vy = 0; this.emit('respawn', p.x, p.y); } return; } if (p.safe > 0) p.safe -= dt;
    const P = T.player, boost = 1 + this.has('boots') * .1, h = this.half - .7, ox = p.x, oy = p.y;
    if (c.point) { const dx = c.px - p.x, dy = c.py - p.y, d = Math.hypot(dx, dy), m = P.mouseMax * dt; if (d > m) { p.x += dx / d * m; p.y += dy / d * m; } else { p.x = c.px; p.y = c.py; } }
    else { let mx = c.x, my = c.y; const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; } if (l > .08) { p.ramp = Math.min(1, (p.ramp || 0) + dt / P.rampUp); const s = P.speed * boost * (P.kick + (1 - P.kick) * p.ramp); p.mvx = mx * s; p.mvy = my * s; } else { p.ramp = 0; const k = Math.max(0, 1 - dt / P.stop); p.mvx = (p.mvx || 0) * k; p.mvy = (p.mvy || 0) * k; } p.x += p.mvx * dt; p.y += p.mvy * dt; }
    if (this.gust && !c.point) p.x += this.gust * dt; if (this.pull) { const dx = this.pull.x - p.x, dy = this.pull.y - p.y, d = Math.hypot(dx, dy) || 1; p.x += dx / d * this.pull.f * dt; p.y += dy / d * this.pull.f * dt; }
    p.x = clamp(p.x, -h, h); p.y = clamp(p.y, P.minY, P.maxY); p.vx = (p.x - ox) / dt; p.vy = (p.y - oy) / dt; p.lean = lerp(p.lean, clamp(p.vx / 16, -1, 1), Math.min(1, dt * 14)); p.muzzle = Math.max(0, p.muzzle - dt * 9); p.cool -= dt;
    if (c.fire && !this.tray?.nofire && p.cool <= 0 && !this.quiet) { const r = T.water.rate * (p.kind === 'lance' ? .72 : 1) * (1 + this.has('rate') * .15) * (this.geyser ? 1.7 : 1); p.cool = Math.max(p.cool + 1 / r, 0); this.spray(p); } else if (!c.fire && p.cool < 0) p.cool = 0;
  }
  hurt(p, why) {
    if (p.safe > 0 || p.dead > 0 || !p.on || this.over || this.o.god) return; this.stats.hits++; if (p.umb) { p.umb = 0; p.safe = 1.4; this.emit('umbrella', p.x, p.y); this.clearShots(p.x, p.y, 4); return; }
    this.stats.deaths++; this.lives--; p.lv = Math.max(1, p.lv - 1); p.dead = T.player.respawn; this.chain = 0; this.pressure *= .5; this.geyser = 0; this.lastHit = why; this.emit('die', p.x, p.y, 0, why); this.clearShots(p.x, p.y, 7); this.freeze = .1;
    if (this.tray?.onehit || this.lives < 0) { this.lives = Math.max(0, this.lives); if (this.tray?.goal === 'survive') { p.dead = .6; return; } p.on = false; if (this.players.some(q => q.on) && !this.tray) return; this.lose(); }
  }
  clearShots(x, y, r) { for (let i = this.shots.n - 1; i >= 0; i--) { const s = this.shots.all[i]; if ((s.x - x) ** 2 + (s.y - y) ** 2 < r * r) { this.emit('fizz', s.x, s.y); this.shots.kill(i); } } }
  // ---- one step of the world. c = [controls for each player]
  step(c, dt = T.dt) {
    if (this.freeze > 0) { this.freeze -= dt; return; } if (this.wantContinue) return; this.t += dt; if (this.over) { this.overT += dt; if (this.over === 'lose') dt *= .35; } else this.time += dt;
    this.half = lerp(this.half, this.halfWant, Math.min(1, dt * 1.6)); if (this.comboT > 0) this.comboT -= dt; if (this.chainT > 0) { this.chainT -= dt; if (this.chainT <= 0 && this.chain) { if (this.chain > 9) this.emit('chainend', 0, 0, this.chain); this.chain = 0; } }
    if (this.geyser > 0) { this.geyser -= dt; this.pressure = 100 * Math.max(0, this.geyser) / (T.pressure.burst + this.has('tank') * 2); if (this.geyser <= 0) { this.geyser = 0; this.pressure = 0; this.emit('geyserend'); } } else if (!this.chainT || this.chainT <= 0) this.pressure = Math.max(0, this.pressure - T.pressure.leak * dt * (this.has('dew') ? .5 : 1));
    if (this.wind) { this.windT -= dt; if (this.windT <= 0) { this.windS = this.r() < .5 ? -1 : 1; this.windT = 9 + this.r() * 4; this.emit('gust', 0, 0, this.windS); } const u = this.windT; const g = u > 5 && u < 8.2 ? Math.sin((u - 5) / 3.2 * Math.PI) : 0; this.gust = (this.windS || 1) * g * 4.4; } else this.gust = 0;
    if (this.mode === 'attack') { this.lives = 9; if (this.time >= this.o.limit) this.finish('win'); }
    this.stage$(dt); for (let i = 0; i < this.players.length; i++) this.stepPlayer(this.players[i], c[i] || NONE, dt);
    for (let i = this.vines.length - 1; i >= 0; i--) if (this.vines[i]) this.stepVine(this.vines[i], dt); for (const p of this.pests) if (!p.dead) this.stepPest(p, dt); if (this.boss) this.boss.step(dt);
    this.hazards(dt); this.stepDrops(dt); this.stepShots(dt); this.touch(); if (this.dropT > 0) this.dropT -= dt;
    for (let i = this.pests.length - 1; i >= 0; i--) if (this.pests[i].dead) this.pests.splice(i, 1);
    for (let i = this.pods.length - 1; i >= 0; i--) { const p = this.pods[i]; if (!p) continue; p.age += dt; if (p.fl > 0) p.fl -= dt * 5; if (p.b > 0 && !p.gone && (p.b -= dt) <= 0) this.burst(p); if (this.D.thorns && !p.b && p.age > 11 && p.g < 1 && this.phase === 'wave') { p.age = 4; this.shot(p.x, p.y, this.aim(p.x, p.y), 4.5, 2); this.emit('spit', p.x, p.y); } } this.pods = this.pods.filter(p => !p.gone);
    for (const m of this.shrooms) { if (m.fl > 0) m.fl -= dt * 2; if (m.glow > 0) m.glow -= dt; if (m.fall) { m.y -= 7 * dt; m.x = lerp(m.x, T.shroom.xs[m.i], dt * 4); if (m.y <= T.shroom.y) { m.y = T.shroom.y; m.x = T.shroom.xs[m.i]; m.fall = 0; this.emit('homed', m.x, m.y); this.addScore(100, m.x, m.y + 1); } } }
    for (let i = this.picks.length - 1; i >= 0; i--) { const q = this.picks[i]; if (!q) continue; q.t += dt; if (q.y > q.stop) q.y += q.vy * dt; if (q.y < -1.5) { this.picks.splice(i, 1); continue; } for (const p of this.players) if (p.on && !p.dead && Math.hypot(p.x - q.x, p.y - q.y) < T.player.grab + .35) { if (q.k === 'gift') { this.takePerk(q.p, p); this.picks = this.picks.filter(z => z.k !== 'gift'); } else { if (q.k === 'umb') { if (p.umb) this.addScore(1000, p.x, p.y); p.umb = 1; } else if (p.kind === q.k) { if (p.lv < 5) p.lv++; else this.addScore(1000, p.x, p.y); } else p.kind = q.k; this.picks.splice(i, 1); this.emit('pick', p.x, p.y, p.lv, q.k); } break; } }
  }
  busy() { return this.vines.length + this.pests.length + (this.boss ? 1 : 0); }
  stage$(dt) {
    if (this.over) return; this.wt += dt; const s = this.S;
    if (this.tray) { const g = this.tray.goal; if (g === 'bloom' && this.stats.blooms >= this.tray.need) return this.finish('win'); if (g === 'survive' && this.time >= this.tray.need) return this.finish('win'); if (this.tray.ammo && this.ammo <= 0 && !this.drops.n && this.busy()) { this.dryT = (this.dryT || 0) + dt; if (this.dryT > 1.5) return this.finish('lose'); } if (g === 'bloom' && this.pods.length < 14 && this.wt % 1 < dt) this.seedPods(18); if (g === 'survive') { this.rainT = (this.rainT || 1.5) - dt; if (this.rainT <= 0) { const k = this.tray.si !== undefined ? this.tray.id % 10 : 0; this.rainT = Math.max(.5, 1.5 - k * .09); const m = (this.time / 6 | 0) % 3; if (m === 0) this.fan((this.r() - .5) * 18, 15.5, -Math.PI / 2 + (this.r() - .5) * .7, 5 + (k >> 1), 1.5, 4.4, 1); else if (m === 1) { const x = (this.r() - .5) * 20; this.shot(x, 15.5, this.aim(x, 15.5), 7.5, 0); this.shot(-x, 15.5, this.aim(-x, 15.5), 7.5, 0); } else { const gap = this.r() * 9 | 0; for (let i = 0; i < 12; i++) if (Math.abs(i - gap) > 1.2) this.shot(-11 + i * 2, 15.6, -Math.PI / 2, 3.6, 2); } } return; } }
    if (this.phase === 'rest') { if (this.wt > 1.5 && !this.picks.some(p => p.k === 'gift') || this.wt > 14) { this.picks = this.picks.filter(p => p.k !== 'gift'); this.next(); } return; }
    if (this.phase === 'warn') { if (this.wt > (this.mode === 'rush' ? 1.6 : 2.6)) { this.phase = 'boss'; this.boss = makeBoss(this, s.boss || s.mini); if (this.tray?.twist !== undefined) twist(this); this.emit('bossin', 0, 13, s.boss ? 1 : 0); } return; }
    if (this.phase === 'boss') { if (!this.boss) { this.wEnd += dt; if (this.wEnd > (this.zone === 4 && s.boss ? 4.5 : 2.4)) { this.next(); } } else if (this.boss.dead) { const b = this.boss; this.boss = null; this.stats.bosses++; this.addScore(b.big ? T.score.boss : T.score.mini, b.x, b.y); this.endWave(); } return; }
    while (this.wi < this.wList.length && this.wList[this.wi][0] * .92 <= this.wt) { const [, k, o] = this.wList[this.wi++]; if (k === 'vine') this.vine(o.n + (this.loop ? 2 : 0), o); else this.spawnPests(k, o); }
    if (this.wi >= this.wList.length) { if (!this.busy()) { this.wEnd += dt; if (this.wEnd > (this.tray ? .5 : .9)) { if (this.tray && this.tray.goal === 'bloom') { this.wi = 0; this.wt = 0; this.wEnd = 0; this.seedPods(18); } else { this.endWave(); this.next(); } } } else if (!this.tray && this.wt > 46) { this.endWave(); this.next(); } } else if (!this.busy() && this.wt > 1) this.wt += dt * 2.5; // nothing left: bring the next group sooner
  }
  endWave() { this.stats.waves++; const ok = this.shrooms.filter(s => s.hp > 0).length; if (!this.tray) this.addScore(ok * 100 + (this.waveLost ? 0 : 500), 0, 1.6); this.emit('wavedone', 0, 0, this.waveLost ? 0 : 1); if (this.S.boss || this.S.mini) this.shrooms.forEach(s => { if (s.hp > 0 && s.hp < 3) s.hp++; }); }
  // ---- places' own dangers
  hazards(dt) {
    const S = this.speed;
    if (this.lens) { const l = this.lens; l.t += dt; l.on = l.t % 13 > 3 && l.t % 13 < 11 ? Math.min(1, l.on + dt * .9) : Math.max(0, l.on - dt * 2); const u = l.t * .34 + l.path; l.x = Math.sin(u * 1.3) * 9; l.y = 7.4 + Math.sin(u * 2.1) * 4.6; if (l.on > .95) { l.tick = (l.tick || 0) - dt; const R = 1.45; if (l.tick <= 0) { l.tick = .22; this.areaHit(l.x, l.y, R, 1, 'lens'); this.emit('sizzle', l.x, l.y); } for (const p of this.players) if (!p.dead && Math.hypot(p.x - l.x, p.y - l.y) < R * .72 + .2) this.hurt(p, 'the burning glass'); } }
    for (const f of this.fronds) { f.t -= dt; if (f.fl > 0) f.fl -= dt * 5; if (f.t <= 0) { f.want = f.want ? 0 : 1; f.t = f.want ? 7 : 5 + this.r() * 3; f.hp = 6; this.emit(f.want ? 'unroll' : 'rollup', f.x, 14); } f.len = lerp(f.len, f.want, dt * 2.2); }
    for (const b of this.baskets) { b.px = b.x; b.ph += dt * b.sp * S * 1.5; b.x = Math.sin(b.ph) * b.amp; b.vx = (b.x - b.px) / dt; for (const p of this.players) if (!p.dead && Math.hypot(p.x - b.x, p.y - b.y) < 1.15) this.hurt(p, 'a hanging basket'); }
    for (const b of this.bells) if (b.ring > 0) b.ring -= dt * 2.5;
    if (this.valve) { const v = this.valve; if (v.fl > 0) v.fl -= dt * 5; if (v.cool > 0) v.cool -= dt; v.turn = lerp(v.turn, v.hits / v.need, dt * 8); }
    if (this.flood) { const f = this.flood; f.x += 15 * dt; this.areaHit(f.x, 7, 0, 0, 'flood', f); if (f.x > this.half + 4) this.flood = null; }
    for (let i = this.lances.length - 1; i >= 0; i--) { const l = this.lances[i]; const was = l.t; l.t += dt; if (was < l.warn && l.t >= l.warn) this.emit('lgo', l.axis === 'x' ? l.x : 0, l.axis === 'x' ? 5 : l.y, 0, l.kind); if (l.t >= l.warn && l.t < l.warn + l.live) { for (const p of this.players) { const d = l.axis === 'x' ? Math.abs(p.x - l.x) : Math.abs(p.y - l.y); if (!p.dead && d < l.w * .8 + .12) this.hurt(p, l.name || 'a whipping tendril'); } if (l.axis === 'x' && l.kind === 'tendril' && !l.hit) { l.hit = 1; for (const q of this.pods) if (Math.abs(q.x - l.x) < l.w) q.gone = 1; } } if (l.t > l.warn + l.live + .35) this.lances.splice(i, 1); }
    for (let i = this.blots.length - 1; i >= 0; i--) { const b = this.blots[i]; const was = b.t; b.t += dt; if (was < b.warn && b.t >= b.warn) this.emit('splash', b.x, b.y, b.r, b.kind); if (b.t >= b.warn) { if (b.kind === 'ember') { b.tick = (b.tick || 0) - dt; if (b.tick <= 0) { b.tick = .3; this.areaHit(b.x, b.y, b.r, .6, 'ember'); } } else for (const p of this.players) if (!p.dead && Math.hypot(p.x - b.x, p.y - b.y) < b.r * .82 + .15) this.hurt(p, b.name || 'a splash of sap'); } if (b.t > b.warn + b.live) this.blots.splice(i, 1); }
  }
  areaHit(x, y, r, d, why, f) {
    const inside = f ? (a, b) => a < f.x && a > f.x - 2.2 && b < 15.5 : (a, b) => (a - x) ** 2 + (b - y) ** 2 < r * r;
    for (let i = this.vines.length - 1; i >= 0; i--) { const v = this.vines[i]; if (!v) continue; for (let k = v.n - 1; k >= 0; k--) if (k < v.n && inside(v.sx[k], v.sy[k])) { this.hurtSeg(v, k, f ? 9 : d, 'bloom'); if (!this.vines.includes(v)) break; } }
    for (const p of this.pests) if (!p.dead && inside(p.x, p.y)) this.hurtPest(p, f ? 9 : d, 'bloom'); if (f) { for (let i = this.shots.n - 1; i >= 0; i--) if (inside(this.shots.all[i].x, this.shots.all[i].y)) this.shots.kill(i); if (this.boss && !f.hitBoss && f.x > this.boss.x - 2) { f.hitBoss = 1; this.boss.area(this.boss.x, this.boss.y, 4, 46); } }
    else if (this.boss && why !== 'lens') this.boss.area(x, y, r, d);
  }
  stepDrops(dt) {
    const D = this.drops;
    for (let i = D.n - 1; i >= 0; i--) {
      const d = D.all[i]; d.px = d.x; d.py = d.y; d.t += dt; if (d.y > 15.8 && !this.secretGot && Math.abs(d.x - this.Z.sx) < .6 && !this.tray) { this.secretN = (this.secretN || 0) + 1; this.emit('glint', this.Z.sx, 16.6); if (this.secretN >= 12) { this.secretGot = true; this.addScore(5000, this.Z.sx, 15); this.emit('secret', this.Z.sx, 16, this.zone); } } if (d.t > T.water.life || d.y > 16.4 || Math.abs(d.x) > this.half + 1.4 || d.y < 0) { D.kill(i); continue; }
      if (d.home) { let b = null, bd = 60; const see = (x, y) => { const q = (x - d.x) ** 2 + (y - d.y) ** 2; if (q < bd) { bd = q; b = [x, y]; } }; for (const p of this.pests) if (!p.dead && p.y < 15 && !(p.k === 'drill' && p.st !== 2)) see(p.x, p.y); for (const v of this.vines) for (let k = 0; k < v.n; k += 2) see(v.sx[k], v.sy[k]); if (this.boss) for (const q of this.boss.parts) if (q.hp > 0 && q.vuln) see(q.x, q.y); if (b) { const a = turn(Math.atan2(d.vy, d.vx), Math.atan2(b[1] - d.y, b[0] - d.x), 9 * dt), s = Math.hypot(d.vx, d.vy); d.vx = Math.cos(a) * s; d.vy = Math.sin(a) * s; } }
      d.x += d.vx * dt; d.y += d.vy * dt; if (this.dropHit(d)) D.kill(i);
    }
  }
  dropHit(d) {
    const r = T.water.r * d.s, x = d.x, y = d.y, spend = o => { if (d.pierce > 0) { d.pierce--; d.last = o; return false; } return true; };
    for (const b of this.bells) { const dx = x - b.x, dy = y - b.y, q = dx * dx + dy * dy; if (q < (b.r + r) ** 2 && d.last !== b) { const l = Math.sqrt(q) || 1, nx = dx / l, ny = dy / l, dot = d.vx * nx + d.vy * ny; if (dot < 0) { d.vx -= 2 * dot * nx; d.vy -= 2 * dot * ny; d.last = b; d.t *= .5; b.ring = 1; this.emit('ding', x, y); } return false; } }
    for (const b of this.baskets) if ((x - b.x) ** 2 + (y - b.y) ** 2 < 1) { this.emit('thud', x, y); return true; }
    for (const f of this.fronds) if (f.len > .12) { const tip = 15.4 - f.len * 7; if (Math.abs(x - f.x) < .85 + r && Math.abs(y - tip) < .7) { f.hp -= d.d; f.fl = 1; this.hitChain(false); this.emit('tick', x, y); if (f.hp <= 0 && f.want) { f.want = 0; f.t = 6; this.addScore(100, x, y); this.emit('rollup', f.x, tip); } return true; } if (Math.abs(x - f.x) < 1.55 && y > tip) { this.emit('leafhit', x, y); return true; } }
    if (this.valve && !this.flood) { const v = this.valve; if ((x - v.x) ** 2 + (y - v.y) ** 2 < 1.1) { if (v.cool <= 0) { v.hits += d.d; v.fl = 1; this.emit('valve', x, y, v.hits / v.need); if (v.hits >= v.need) { v.hits = 0; v.cool = 22; this.flood = { x: -this.half - 3 }; this.emit('flood'); } } else this.emit('thud', x, y); return true; } }
    for (const p of this.pests) { if (p.dead || p === d.last) continue; const h = T.pests[p.k].h * p.big + r; if (p.lid > 0 && d.vy > 0) { if (Math.abs(x - p.x) < 1.0 * p.big + r && y > p.y - .9 && y < p.y) { this.hurtPest(p, d.d, 'water', true); return true; } } if ((x - p.x) ** 2 + (y - p.y) ** 2 < h * h && this.hurtPest(p, d.d, 'water', false)) { this.splashy(d); if (spend(p)) return true; break; } }
    for (let i = this.vines.length - 1; i >= 0; i--) { const v = this.vines[i]; const h = T.vine.r * v.big * (v.type === 'runner' ? .85 : 1) + r; for (let k = 0; k < v.n; k++) { const dx = x - v.sx[k], dy = y - v.sy[k]; if (dx * dx + dy * dy < h * h && y < 15.4) { if (d.last === v && d.pierce >= 0 && d.lk === v.id * 1000 + k) continue; d.lk = v.id * 1000 + k; this.hurtSeg(v, k, d.d, 'water'); this.splashy(d); if (spend(v)) return true; return false; } } }
    if (this.boss) { const q = this.boss.hit(x, y, r, d); if (q) return spend(q === true ? null : q); }
    for (const p of this.pods) if (!p.b && p !== d.last && (x - p.x) ** 2 + (y - p.y) ** 2 < (T.pod.r * p.s + r) ** 2) { this.water(p, 1); return spend(p); } return false;
  }
  splashy(d) { if (!this.has('splash') || d.p < 0) return; this.areaHit(d.x, d.y, .95, .35 * this.has('splash'), 'splash'); }
  stepShots(dt) {
    const S = this.shots; for (let i = S.n - 1; i >= 0; i--) {
      const s = S.all[i]; s.px = s.x; s.py = s.y; s.t += dt; s.vx += s.ax * dt; s.vy += s.ay * dt; s.x += (s.vx + this.gust * .35) * dt; s.y += s.vy * dt; s.spin += dt * 4; if (s.t > 14 || s.y < -1.4 || s.y > 18 || Math.abs(s.x) > this.half + 2.5) { S.kill(i); continue; } let gone = false;
      for (const b of this.bells) { const dx = s.x - b.x, dy = s.y - b.y, q = dx * dx + dy * dy; if (q < (b.r + s.r) ** 2) { const l = Math.sqrt(q) || 1, nx = dx / l, ny = dy / l, dot = s.vx * nx + s.vy * ny; if (dot < 0) { s.vx -= 2 * dot * nx; s.vy -= 2 * dot * ny; b.ring = 1; this.emit('ding', s.x, s.y); } } } for (const b of this.baskets) if ((s.x - b.x) ** 2 + (s.y - b.y) ** 2 < .9) gone = true;
      if (!gone) for (const p of this.players) if (p.on && !p.dead && p.safe <= 0) { const h = T.player.r * (this.big > 1 ? 1.4 : 1) * (1 - this.has('boots') * .12) + s.r * .75; if ((s.x - p.x) ** 2 + (s.y - p.y) ** 2 < h * h) { this.hurt(p, ['a seed shot', 'a spore', 'a thorn', 'a petal'][s.k] || 'a shot'); gone = true; } } if (gone && i < S.n) S.kill(i);
    }
  }
  touch() {
    for (const p of this.players) {
      if (!p.on || p.dead || p.safe > 0) continue; const R = T.player.r * (this.big > 1 ? 1.4 : 1) * (1 - this.has('boots') * .12);
      for (const v of this.vines) for (let k = 0; k < v.n; k++) { const h = R + T.vine.r * v.big * .8; if ((v.sx[k] - p.x) ** 2 + (v.sy[k] - p.y) ** 2 < h * h) { this.hurt(p, 'the vine'); break; } }
      for (const q of this.pests) { if (q.dead || q.delay > 0 || (q.k === 'drill' && q.st !== 2)) continue; const h = R + T.pests[q.k].r * q.big; if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < h * h) { this.hurt(p, { thistle: 'a thistledown', burr: 'a burr', beetle: 'a lid beetle', lantern: 'a lantern', moth: 'a moth', snap: 'a snap trap', weevil: 'a weevil', drill: 'a root drill', puff: 'a puffcap', pitcher: 'a pitcher' }[q.k]); if (q.k !== 'snap' && q.k !== 'drill') q.hp -= 1; } } if (this.boss) this.boss.touch(p, R);
    }
  }
}
const NONE = { x: 0, y: 0, fire: false };
const RUSH = ZONES.flatMap((z, i) => z.waves.filter(w => w.mini || w.boss).map(w => ({ ...w, zone: i })));
const ATTACK = [0, 3, 7].flatMap(q => ZONES.map((z, i) => ({ ...z.waves.filter(w => w.s)[q], zone: i })));
function twist(w) { const b = w.boss, t = w.tray.twist; if (t === 1) { w.vine(12, { side: -1, tape: 1, y: 11 }); } if (t === 2) { b.lid = 0; b.speed = 1.6; } if (t === 4) b.shared = true; if (t === 6 || t === 8) b.haste = 1.35; if (t === 9) b.hp *= .7; }
