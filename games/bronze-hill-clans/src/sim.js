// Bronze Hill Clans: the rules. No drawing in here. Fixed steps of 1/120 s, same result on every machine.
import { TUNE as T, EVENTS, BALLS, LEVELS, LADDER } from './data.js';
export const DT = 1 / 120, HALF = Math.PI / 2;
const { W, D } = T, { abs, min, max, cos, sin, atan2, hypot, sign, PI } = Math;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const CORNERS = [[-W, D, 1, -1], [W, D, -1, -1], [-W, -D, 1, 1], [W, -D, -1, 1]]; // x, y, inward signs. y grows toward the viewer.
export const PERIM = 4 * (W + D);
export function rimPoint(s) { s = ((s % PERIM) + PERIM) % PERIM; const w = 2 * W, d = 2 * D; if (s < w) return [-W + s, D, 1, 0]; s -= w; if (s < d) return [W, D - s, 0, -1]; s -= d; if (s < w) return [W - s, -D, -1, 0]; s -= w; return [-W, -D + s, 0, 1]; }
export function rimNearest(x, y) { const a = [[D - y, clamp(x + W, 0, 2 * W)], [W - x, 2 * W + clamp(D - y, 0, 2 * D)], [y + D, 2 * W + 2 * D + clamp(W - x, 0, 2 * W)], [x + W, 4 * W + 2 * D + clamp(y + D, 0, 2 * D)]]; a.sort((p, q) => p[0] - q[0]); return a[0][1]; }
export function rng(seed) { let a = seed >>> 0 || 1; const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.pick = l => l[f() * l.length | 0]; f.range = (a, b) => a + (b - a) * f(); return f; }
export const NOSES = [[0, D + 1.7, 2.5], [0, -D - 1.7, 2.5], [W + 1.7, 0, 2.3], [-W - 1.7, 0, 2.3]];
export const SECRETS = [[8.0, -D], [-W, .0], [-3.6, D], [W, 1.9], [-3.4, -D]]; // the odd stone, one in each place
export const DROPS = [[-4.4, -2.6, -D], [2.6, 4.4, -D], [-4.4, -2.6, D], [2.6, 4.4, D]]; // holes in the rim: x0, x1, y
const VENTS = [[0, 0], [-4.6, -5.6], [4.6, 5.6], [4.6, -5.6], [-4.6, 5.6]];
export const GEYSERS = [[-3.4, 0], [3.4, 0], [0, -4.2], [0, 4.2]];

export class Sim {
  // seats: [{human, level, on}], opts: custom rules
  constructor(ev, seats, opts = {}) {
    this.ev = typeof ev === 'string' ? EVENTS.find(e => e.id === ev) : ev; this.o = { grudges: 1, embers: 1, catch: 1, calls: 1, blocks: 12, speed: 1, late: 1, teams: null, level: 1, round: 1, ladder: 0, ...opts };
    this.r = rng(opts.seed || (Math.random() * 1e9)); this.t = 0; this.out = []; this.over = false; this.winner = -1; this.balls = []; this.things = []; this.bodies = []; this.id = 1; this.serveQ = []; this.fx = {}; this.secret = 0; this.flags = {};
    const L = LEVELS[this.o.level], e = this.ev; this.L = L; this.speed = (e.speed || 10) * L.ball * this.o.speed * (this.o.ladder ? 1 : 1); this.anger = 0;
    this.c = CORNERS.map(([x, y, sx, sy], i) => { const s = seats[i] || { on: 1 }; const k = { i, x, y, sx, sy, on: s.on !== 0, human: !!s.human, th: HALF / 2, pth: HALF / 2, v: 0, want: HALF / 2, mode: 'abs', axis: 0, press: false, wasPress: false, grip: 0, gripRest: 0, held: null, holdT: 0, alive: s.on !== 0, ember: null, relit: false, blocks: [], owe: [0, 0, 0, 0], target: -1, call: 0, callT: 0, callKind: null, stun: 0, score: 0, lastScore: 0, lost: 0, broke: 0, outs: 0, clean: 0, whites: 0, wools: 0, touches: 0, moved: 0, golds: 0, soot: 0, pay: 0, hx: x + sx * T.hearthD, hy: y + sy * T.hearthD, team: this.o.teams ? this.o.teams[i] : i };
      k.hw = T.hw * (s.human ? L.hw : 1); k.gripMul = s.human ? L.grip : 1; this.build(k); return k; });
    if (e.solid) for (const k of this.c) for (const b of k.blocks) b.solid = 1;
    if (e.stones) for (const [x, y] of e.stones) this.bodies.push({ k: 'stone', x, y, r: .78, px: x, py: y, vx: 0, vy: 0, boost: 1.22, hit: 0 });
    if (e.logs) for (let i = 0; i < e.logs.n; i++) this.bodies.push({ k: 'log', x: (i - 1) * 1.35, y: -D + 3 + i * 5.2, len: 1.5, r: .5, a: .25 - i * .25, vx: 0, vy: e.logs.speed * (1 + i * .13), px: 0, py: 0, hit: 0 });
    if (e.bells) for (let i = 0; i < e.bells.n; i++) this.bodies.push({ k: 'bell', x: [-1.3, 1.3, -1.3, 1.3][i], y: -D + 2 + i * 4.6, r: .72, vx: 0, vy: e.bells.speed * (i % 2 ? -1 : 1), gold: i === 3, px: 0, py: 0, hit: 0 });
    if (e.gates) { this.gate = 0; this.gateT = 0; } if (e.boss) this.boss = { hp: e.boss.hp, max: e.boss.hp, a: 0, w: .5, plates: Array.from({ length: e.boss.plates }, (_, i) => ({ a: i / e.boss.plates * PI * 2, on: true })), r0: 2.35, r1: 2.95, core: 1.35, hurt: 0, throwT: 2, phase: 0 };
    this.cur = e.current ? { dir: 1, t: 0 } : null; this.windV = 0; this.windT = 0; this.windWant = 0; this.windWarn = 0; this.quake = { to: -1, t: 2, x: 0, y: 0 }; this.gey = GEYSERS.map((_, i) => 2 + i * 1.3); this.vent = { t: 5, open: 0 }; this.bolt = { t: e.lightning ? e.lightning.every * .6 : 0 }; this.walkT = e.walk ? e.walk.every : 0; this.thingT = 1; this.acT = .6; this.lateN = 0; this.extraT = e.extra ? e.extra.every : 0;
    if (this.o.ladder) { this.lad = { speed: 0, hits: 0, lives: LADDER.lives, score: 0, extras: 0, combo: 0 }; this.speed = LADDER.speeds[0]; this.c.forEach((k, i) => { if (!k.human) { k.on = k.alive = false; k.blocks = []; } }); }
    let n = 0; for (const b of e.balls || []) this.queue(b, .7 + n++ * 1.5); if (this.boss) this.serveQ = [];
  }
  emit(t, o = {}) { o.t = t; this.out.push(o); }
  build(k) {
    let id = 0; const want = this.ev.startBlocks ?? this.o.blocks; k.blocks = [];
    T.rings.forEach(([r0, r1, n], ring) => { const g = .05 / r0; for (let j = 0; j < n; j++) k.blocks.push({ id: id++, ring, slot: j, n, r0, r1, a0: j / n * HALF + g, a1: (j + 1) / n * HALF - g, on: true }); });
    if (want < 12) { const ord = [...k.blocks].sort((a, b) => a.ring - b.ring || abs(a.slot - a.n / 2 + .5) - abs(b.slot - b.n / 2 + .5)); ord.forEach((b, i) => { b.on = i < want; }); }
  }
  pos(k, th, r = T.shieldR) { return [k.x + k.sx * r * cos(th), k.y + k.sy * r * sin(th)]; }
  count(k) { let n = 0; for (const b of k.blocks) if (b.on) n++; return n; }
  alive() { return this.c.filter(k => k.alive); }
  foe(a, b) { return a !== b && this.c[a].team !== this.c[b].team; }

  // ---------- throws ----------
  queue(kind, wait, o = {}) { const fakes = this.ev.fakes || this.o.round > 3; this.serveQ.push({ kind, wait, wind: 0, fake: !o.sure && fakes && this.r() < .3, ...o }); }
  serve(q) {
    const e = this.ev, al = this.alive(); let side = e.serve === 'sides' ? (this.flags.side = -(this.flags.side || 1)) : 0; const from = q.from || (side ? [side * (W - .5), 0] : [0, -D + .2]);
    // never throw at somebody who is already busy with a ball landing at the same time
    const busy = al.map(k => this.balls.reduce((m, b) => m + (hypot(b.x - k.x, b.y - k.y) < 9 ? 1 : 0), 0) + (k.human ? .15 : 0) + this.r() * .8 + (this.flags.lastAt === k.i ? .9 : 0)); let k = al[busy.indexOf(min(...busy))] || this.c[0]; this.flags.lastAt = k.i;
    const th = this.r.range(.3, HALF - .3), [tx, ty] = this.pos(k, th), a = atan2(ty - from[1], tx - from[0]); const land = this.boss ? .55 : min(.55, .4);
    const b = this.ball(q.kind, from[0] + cos(a) * .8, from[1] + sin(a) * .8, a); b.air = land; b.airT = land; b.heat = e.hot ? 1 : q.heat || 0; this.emit('serve', { b: b.id, kind: q.kind, x: b.x, y: b.y, to: k.i }); return b;
  }
  ball(kind, x, y, a, o = {}) {
    const q = BALLS[kind]; const b = { id: this.id++, kind, x, y, px: x, py: y, r: q.r, vx: cos(a), vy: sin(a), sp: 1, heat: 0, last: -1, prev: -1, held: -1, off: 0, seq: 0, touch: 0, idle: 0, air: 0, airT: 0, h: 0, plough: 0, spin: 0, fuse: kind === 'fuse' ? this.ev.fuse || 9 : 0, ghost: 0, life: 0, max: 0, ...o }; if (kind === 'wool') b.max = 11; this.balls.push(b); return b;
  }
  vel(b) { const q = BALLS[b.kind]; return this.speed * q.v * (1 + b.heat * T.heatSpeed * (this.o.ladder ? .15 : .62)) * b.sp * (b.slow || 1) * (this.ev.win === 'last' && !this.o.ladder ? 1 + max(0, this.t - T.wakeAt) * .017 : 1); }

  // ---------- one step ----------
  step() {
    if (this.over) { this.t += DT; for (const b of this.balls) { b.px = b.x; b.py = b.y; } for (const k of this.c) k.pth = k.th; return; }
    const e = this.ev; this.t += DT; for (const k of this.c) this.clan(k); this.world(); this.pump(); for (const b of [...this.balls]) this.move(b); if (e.things) this.rain(); if (e.acorns) this.acorn(); if (this.boss) this.bossStep(); this.judge();
  }
  clan(k) {
    k.pth = k.th; k.psh = k.sh2; if (k.ember) k.ember.ps = k.ember.s; if (!k.on) return; const slowed = k.stun > 0 ? .35 : 1; k.stun = max(0, k.stun - DT); const lim = T.shieldSpeed / T.shieldR * slowed; const e = k.ember;
    if (!k.alive) { if (e) { let v = 0; const cap = T.shieldSpeed; if (k.mode === 'abs') { let d = k.wantS - e.s; d = ((d + PERIM / 2) % PERIM + PERIM) % PERIM - PERIM / 2; v = clamp(d / DT, -cap * 1.3, cap * 1.3); } else { const p = rimPoint(e.s); v = clamp(k.axis * (p[2]) + k.axisY * (p[3]), -1, 1) * cap; } e.s = (e.s + v * DT + PERIM) % PERIM; const p = rimPoint(e.s); e.x = p[0] - (p[3] ? sign(p[0]) * .45 : 0); e.y = p[1] - (p[2] ? sign(p[1]) * .45 : 0); e.cool = max(0, e.cool - DT); } k.wasPress = k.press; return; }
    let nt; const m = k.hw * .82; if (k.mode === 'abs') { const cap = lim * (k.human ? 2.4 : 1); nt = k.th + clamp(k.want - k.th, -cap * DT, cap * DT); } else nt = k.th + clamp(k.axis, -1, 1) * lim * DT; nt = clamp(nt, m, HALF - m); const nv = (nt - k.th) / DT; k.v += (nv - k.v) * .25; k.moved += abs(nt - k.th); k.th = nt; k.sh2 = k.callKind === 'double' ? HALF - k.th : null;
    k.gripRest = max(0, k.gripRest - DT); const down = k.press && !k.wasPress, up = !k.press && k.wasPress; k.wasPress = k.press;
    if (k.held) { k.holdT += DT; const b = k.held; if (k.holdT > .12 && ((k.latched && up) || (!k.latched && down))) this.release(k); else if (k.holdT > T.holdMax) { this.burn(k); this.release(k, true); } else if (k.holdT > T.stoke && !b.stoked) { b.stoked = true; b.heat = max(b.heat, 1); this.emit('stoked', { b: b.id, c: k.i }); } }
    else { if (down && k.gripRest <= 0 && this.o.catch) { k.grip = T.grip * k.gripMul; k.gripT = 0; k.gripRest = k.grip + T.gripRest; this.emit('grip', { c: k.i }); } if (k.grip > 0) { k.grip -= DT; k.gripT += DT; } }
    if (k.callT > 0) { k.callT -= DT; if (k.callT <= 0) { k.callKind = null; this.emit('callend', { c: k.i }); } }
    if (k.useCall) { k.useCall = false; if (k.call >= 1 && this.o.calls) this.clanCall(k); }
  }
  gain(k, n) { if (!k || !k.on || !this.o.calls || k.callT > 0) return; const was = k.call; k.call = min(1, k.call + n * (k.kind === 1 ? .7 : 1)); if (was < 1 && k.call >= 1) this.emit('ready', { c: k.i }); }
  clanCall(k) {
    k.call = 0; k.calls = (k.calls || 0) + 1; const kind = ['stampede', 'dig', 'double', 'hush'][k.kind ?? k.i]; this.emit('call', { c: k.i, kind });
    if (kind === 'stampede') { k.callKind = kind; k.callT = 12; if (k.held) { k.held.plough = 3; } }
    if (kind === 'dig') this.repair(k, 2); if (kind === 'double') { k.callKind = kind; k.callT = 6; } if (kind === 'hush') { k.callKind = kind; k.callT = 5; }
  }
  repair(k, n) { const dead = k.blocks.filter(b => !b.on).sort((a, b) => a.ring - b.ring || abs(a.slot - a.n / 2 + .5) - abs(b.slot - b.n / 2 + .5)); let c = 0; for (const b of dead) { if (c >= n) break; b.on = true; c++; this.emit('build', { c: k.i, id: b.id }); } return c; }
  burn(k) { const bs = k.blocks.filter(b => b.on); if (!bs.length || this.ev.solid) return; bs.sort((a, b) => b.ring - a.ring || abs((a.a0 + a.a1) / 2 - k.th) - abs((b.a0 + b.a1) / 2 - k.th)); bs[0].on = false; k.lost++; this.emit('burn', { c: k.i, id: bs[0].id }); }
  release(k, wild) {
    const b = k.held; k.held = null; b.held = -1; k.gripRest = .25; const f = clamp(k.v / (T.shieldSpeed / T.shieldR), -1, 1); const th = k.th + b.off * .5; let a = th + (wild ? this.r.range(-.7, .7) : f * T.flick); a = clamp(a, .04, HALF - .04);
    b.vx = k.sx * cos(a); b.vy = k.sy * sin(a); b.sp = b.stoked ? 1.28 : 1.08; b.stoked = false; b.boost = 1.2; b.seq++; b.last = k.i; b.idle = 0; if (k.callKind === 'stampede') { b.plough = 3; k.callT = 0; k.callKind = null; } this.emit('throw', { c: k.i, b: b.id, heat: b.heat, wild: !!wild });
  }
  world() {
    const e = this.ev, r = this.r;
    for (const o of this.bodies) { o.px = o.x; o.py = o.y; o.hit = max(0, o.hit - DT); if (o.vy) { o.y += o.vy * DT; if (o.k === 'log') { o.a += .12 * DT; if (o.y > D + 2.4) { o.y = -D - 2.4; o.py = o.y; o.x = r.range(-1.6, 1.6); o.px = o.x; } } else if (abs(o.y) > D - 1.1 && sign(o.vy) === sign(o.y)) o.vy *= -1; } }
    if (this.cur) { const c = e.current; if (c.flip) { this.cur.t += DT; if (this.cur.t > c.flip - 1 && !this.cur.warn) { this.cur.warn = 1; this.emit('horn', { dir: -this.cur.dir }); } if (this.cur.t > c.flip) { this.cur.t = 0; this.cur.warn = 0; this.cur.dir *= -1; this.emit('flip', { dir: this.cur.dir }); } } }
    if (e.wind) { this.windT -= DT; if (this.windT < 1 && !this.windWarn) { this.windWarn = this.windWant <= 0 ? 1 : -1; this.emit('gust', { dir: this.windWarn }); } if (this.windT <= 0) { this.windT = e.wind.every; this.windWant = this.windWarn; this.windWarn = 0; } this.windV += (this.windWant * (.55 + .45 * sin(this.t * 1.7)) - this.windV) * DT * 2; }
    if (e.quake) { const q = this.quake; q.t -= DT; if (q.t < 1.1 && !q.warn) { const al = this.alive().filter(k => k.i !== q.to); q.next = al.length ? r.pick(al).i : -1; q.warn = 1; this.emit('lean', { c: q.next }); } if (q.t <= 0) { q.t = e.quake.every; q.to = q.next; q.warn = 0; } const c = q.to >= 0 ? this.c[q.to] : null; q.x += ((c ? -c.sx : 0) - q.x) * DT * 1.6; q.y += ((c ? -c.sy : 0) - q.y) * DT * 1.6; }
    if (e.geysers) this.gey.forEach((g, i) => { this.gey[i] -= DT; if (g > .8 && this.gey[i] <= .8) this.emit('geywarn', { i }); if (this.gey[i] <= -.7) this.gey[i] = r.range(3.5, 6.5); });
    if (e.vents) { const v = this.vent; v.t -= DT; if (v.t <= 0) { v.open = v.open ? 0 : 1; v.t = v.open ? 4.5 : 3.5; this.emit('vent', { open: v.open }); } }
    if (e.gates) { this.gateT += DT; const p = e.gates.period, was = this.gate; const u = this.gateT % p; this.gate = u > p * .5 ? 1 : 0; if (u > p * .5 - .9 && u < p * .5 - .9 + DT * 1.5) this.emit('gatewarn', { up: 1 }); if (this.gate !== was) this.emit('gate', { up: this.gate }); }
    if (e.lightning) { this.bolt.t -= DT; if (this.bolt.t <= 1 && !this.bolt.on) { const c = this.balls.filter(b => b.held < 0 && !b.shard && b.air <= 0); if (c.length) { this.bolt.on = r.pick(c).id; this.emit('charge', { b: this.bolt.on }); } } if (this.bolt.t <= 0) { const b = this.balls.find(q => q.id === this.bolt.on); this.bolt.on = 0; this.bolt.t = e.lightning.every; if (b && b.held < 0) { const a = atan2(b.vy, b.vx); for (const d of [-.5, .5]) this.ball('cinder', b.x, b.y, a + d, { shard: 1, max: 6, last: b.last, heat: .3 }); b.seq++; this.emit('bolt', { x: b.x, y: b.y }); } } }
    if (e.walk) { this.walkT -= DT; if (this.walkT <= 0) { this.walkT = e.walk.every; for (const k of this.c) for (const b of k.blocks) { const g = .05 / b.r0; b.slot = (b.slot + (b.ring % 2 ? -1 : 1) + b.n) % b.n; b.a0 = b.slot / b.n * HALF + g; b.a1 = (b.slot + 1) / b.n * HALF - g; } this.emit('walk'); } }
    if (this.o.ladder) return; const lateOn = this.o.late && e.win === 'last'; if (lateOn && e.late && this.balls.length + this.serveQ.length < 6 && this.t > T.wakeAt + this.lateN * T.wakeStep) { this.queue(e.late[this.lateN % e.late.length], .1, { sure: 1 }); this.lateN++; this.emit('late', { n: this.lateN }); }
    if (e.extra) { this.extraT -= DT; if (this.extraT <= 0) { this.extraT = e.extra.every; if (this.balls.length + this.serveQ.length < e.extra.max) { this.queue(e.extra.kinds[this.flags.ex = ((this.flags.ex || 0) + 1) % e.extra.kinds.length], .1, { sure: 1 }); this.emit('late', { n: 0 }); } } }
  }
  pump() { // the rival's throwing arm: wind up, sometimes fake, throw
    const q = this.serveQ[0]; if (!q) return; if (q.wait > 0) { for (const s of this.serveQ) s.wait -= DT; return; } if (!q.started) { q.started = 1; q.wind = q.fake ? .75 : .62; this.emit('windup', { kind: q.kind, fake: q.fake }); } q.wind -= DT; if (q.wind <= 0) { if (q.fake) { q.fake = false; q.started = 0; q.wait = .75; this.emit('fake', {}); } else { this.serveQ.shift(); this.serve(q); } }
  }
  move(b) {
    b.px = b.x; b.py = b.y; b.ph = b.h; const e = this.ev; b.life += DT;
    if (b.max && b.life > b.max && b.held < 0) return this.kill(b, b.kind === 'wool' ? 'fluff' : 'fade');
    if (b.kind === 'fuse') { b.fuse -= DT; if (b.fuse <= 0) return this.bang(b); }
    if (b.hidden) { b.hidden -= DT; if (b.hidden <= 0) { b.hidden = 0; const o = 1 + (this.r() * 4 | 0), v = VENTS[o]; b.x = b.px = v[0]; b.y = b.py = v[1]; const a = atan2(-v[1], -v[0]) + this.r.range(-.9, .9); b.vx = cos(a); b.vy = sin(a); b.seq++; b.heat = min(1, b.heat + .12); this.emit('spit', { x: b.x, y: b.y, i: o }); } return; }
    if (b.held >= 0) { const k = this.c[b.held]; if (k.held !== b) { b.held = -1; return; } const p = this.pos(k, clamp(k.th + b.off, .02, HALF - .02), T.shieldR + T.shieldT + b.r); b.x = p[0]; b.y = p[1]; return; }
    if (b.air > 0) { b.air -= DT; const u = 1 - b.air / b.airT; b.h = sin(u * PI) * (b.jump || 1.6) + (b.jump ? 0 : (1 - u) * 1.8); const v = this.vel(b) * (b.jump ? .6 : 1); b.x = clamp(b.x + b.vx * v * DT, -W + .6, W - .6); b.y = clamp(b.y + b.vy * v * DT, -D + .6, D - .6); if (b.air <= 0) { b.air = 0; b.h = 0; b.jump = 0; b.seq++; this.emit('land', { b: b.id, x: b.x, y: b.y }); } return; }
    b.boost = max(1, (b.boost || 1) - DT * .25); b.sp += (1 - b.sp) * DT * .35; b.heat = min(1, b.heat + T.heatTime * DT + (this.t > T.wakeAt && e.win === 'last' ? T.lateHeat * DT : 0)); if (e.hot) b.heat = max(b.heat, .92);
    // pushes: river, wind, leaning floor, turning stump, hush
    const m = BALLS[b.kind].m; let ax = 0, ay = 0; if (this.cur) { const w = e.current.wide ? 1 : max(0, 1 - abs(b.x) / 4.2); ay += this.cur.dir * e.current.force * w * m; } if (e.wind) ax += this.windV * e.wind.force * m; if (e.quake) { ax += this.quake.x * e.quake.force * m; ay += this.quake.y * e.quake.force * m; }
    b.slow = 1; for (const k of this.c) if (k.callKind === 'hush' && b.last !== k.i && hypot(b.x - k.x, b.y - k.y) < 9.6) b.slow = .52;
    let v = this.vel(b); if (ax || ay) { b.vx += ax / v * DT; b.vy += ay / v * DT; const l = hypot(b.vx, b.vy) || 1; b.vx /= l; b.vy /= l; }
    if (e.stump) { const R = 5.2, d = hypot(b.x, b.y); if (d < R) { const w = e.stump.spin * DT, c = cos(w), s = sin(w); const nx = b.x * c - b.y * s, ny = b.x * s + b.y * c; b.x = nx; b.y = ny; const vx = b.vx * c - b.vy * s; b.vy = b.vx * s + b.vy * c; b.vx = vx; } }
    b.idle += DT; if (b.idle > T.stall) { b.idle = 2; const al = this.alive(); if (al.length) { const k = this.r.pick(al), a = atan2(k.hy - b.y, k.hx - b.x) + this.r.range(-.25, .25); b.vx = cos(a); b.vy = sin(a); b.seq++; this.emit('nudge', { b: b.id, x: b.x, y: b.y }); } }
    const n = v * DT > .16 ? 2 : 1; for (let i = 0; i < n; i++) { b.x += b.vx * v * DT / n; b.y += b.vy * v * DT / n; if (this.collide(b)) break; }
  }
  bounce(b, nx, ny) { const d = b.vx * nx + b.vy * ny; if (d < 0) { b.vx -= 2 * d * nx; b.vy -= 2 * d * ny; const l = hypot(b.vx, b.vy) || 1; b.vx /= l; b.vy /= l; b.seq++; return true; } return false; }
  kill(b, how) { this.balls = this.balls.filter(q => q !== b); for (const k of this.c) if (k.held === b) k.held = null; this.emit('gone', { b: b.id, x: b.x, y: b.y, how, kind: b.kind }); }
  again(b, wait = 1) { if (!b.shard && b.kind !== 'wool' && b.kind !== 'acorn' && !this.boss) this.queue(b.kind, wait); if (b.kind === 'wool' && this.ev.keep) this.queue('wool', wait + 2, { sure: 1 }); }
  collide(b) {
    const e = this.ev;
    // rim
    if (e.drops && b.kind !== 'acorn') for (const [x0, x1, y] of DROPS) if (b.x > x0 && b.x < x1 && (y > 0 ? b.y > D - b.r * .4 : b.y < -D + b.r * .4)) { this.fall(b); return true; }
    const hole = e.drops && DROPS.some(([x0, x1, y]) => b.x > x0 && b.x < x1 && sign(y) === sign(b.y));
    let wall = false; if (b.x < -W + b.r) { b.x = -W + b.r; wall = this.bounce(b, 1, 0) || wall; } else if (b.x > W - b.r) { b.x = W - b.r; wall = this.bounce(b, -1, 0) || wall; } if (!hole) { if (b.y < -D + b.r) { b.y = -D + b.r; wall = this.bounce(b, 0, 1) || wall; } else if (b.y > D - b.r) { b.y = D - b.r; wall = this.bounce(b, 0, -1) || wall; } }
    for (const [nx, ny, r] of NOSES) { const dx = b.x - nx, dy = b.y - ny, d = hypot(dx, dy); if (d < r + b.r) { b.x = nx + dx / d * (r + b.r); b.y = ny + dy / d * (r + b.r); wall = this.bounce(b, dx / d, dy / d) || wall; } }
    if (wall) { this.emit('rim', { b: b.id, x: b.x, y: b.y }); const s = SECRETS[e.place]; if (!this.flags.found && s && hypot(b.x - s[0], b.y - s[1]) < 1.1 && b.last >= 0) { this.secret++; this.emit('secret', { n: this.secret, x: s[0], y: s[1], c: b.last }); if (this.secret >= 3) this.flags.found = b.last; } }
    // gates down the middle
    if (this.gate && abs(b.x) < b.r + .22 && abs(b.y) > 1.7 && abs(b.y) < 6.4) { const s = b.px < 0 ? -1 : 1; b.x = s * (b.r + .22); if (this.bounce(b, s, 0)) this.emit('gatehit', { x: 0, y: b.y }); }
    if (e.vents && this.vent.open && b.idle > .3 && hypot(b.x, b.y) < 1.0) { b.hidden = .9; b.x = b.px = 0; b.y = b.py = 0; this.emit('gulp', { b: b.id }); return true; }
    if (e.geysers) for (let i = 0; i < 4; i++) if (this.gey[i] < 0 && hypot(b.x - GEYSERS[i][0], b.y - GEYSERS[i][1]) < 1.05) { b.air = b.airT = .95; b.jump = 3.2; const a = this.r() * PI * 2; b.vx = cos(a); b.vy = sin(a); b.seq++; this.emit('launch', { b: b.id, i }); return true; }
    for (const o of this.bodies) { let nx, ny, d, R = o.r + b.r; if (o.k === 'log') { const ca = cos(o.a), sa = sin(o.a), dx = b.x - o.x, dy = b.y - o.y, u = clamp(dx * ca + dy * sa, -o.len, o.len); nx = dx - ca * u; ny = dy - sa * u; } else { nx = b.x - o.x; ny = b.y - o.y; } d = hypot(nx, ny) || .01; if (d < R) { nx /= d; ny /= d; b.x += nx * (R - d); b.y += ny * (R - d); if (this.bounce(b, nx, ny)) { if (o.boost) { b.sp = min(1.5, b.sp * o.boost); b.heat = min(1, b.heat + .05); } o.hit = .4; this.emit(o.k, { x: b.x, y: b.y, c: b.last, gold: o.gold }); if (o.k === 'bell' && b.last >= 0) this.point(this.c[b.last], o.gold ? 3 : 1, o.x, o.y); } } }
    if (this.boss && this.bossHit(b)) return true;
    for (const k of this.c) { if (!k.on && !this.o.ladder) { if (this.ruin(b, k)) return true; continue; } if (!k.alive) { if (k.ember && k.ember.cool <= 0 && b.kind !== 'wool') { const E = k.ember, dx = b.x - E.x, dy = b.y - E.y, d = hypot(dx, dy); if (d < T.emberR + b.r) { E.cool = .5; const a = atan2(-E.y * .8, -E.x * .8) + clamp((abs(E.x) > W - 1 ? dy : dx) * .5 * (abs(E.x) > W - 1 ? -sign(E.x) * -1 : 1), -.8, .8) * .8; b.vx = cos(a); b.vy = sin(a); b.seq++; b.last = k.i; b.idle = 0; b.sp = 1.12; b.heat = min(1, b.heat + .1); E.sparks++; this.emit('ember', { c: k.i, n: E.sparks, x: E.x, y: E.y }); if (E.sparks >= T.relight && !k.relit && this.o.embers) this.relight(k); } } if (this.ruin(b, k)) return true; continue; } if (this.castle(b, k)) return true; }
    return false;
  }
  ruin(b, k) { const dx = (b.x - k.x), dy = (b.y - k.y), d = hypot(dx, dy); if (d < T.ruinR + b.r) { b.x = k.x + dx / d * (T.ruinR + b.r); b.y = k.y + dy / d * (T.ruinR + b.r); if (this.bounce(b, dx / d, dy / d)) this.emit('rim', { b: b.id, x: b.x, y: b.y }); return true; } return false; }
  castle(b, k) {
    const lx = (b.x - k.x) * k.sx, ly = (b.y - k.y) * k.sy, d = hypot(lx, ly); if (d > T.shieldR + 1.4) return false; const th = atan2(ly, lx);
    // shield, from the front only
    const rad = (b.vx * k.sx * lx + b.vy * k.sy * ly) / (d || 1); const edge = b.r * .55 / T.shieldR;
    if (rad < 0 && d < T.shieldR + T.shieldT + b.r && d > T.shieldR - .28) for (const s of k.sh2 != null ? [k.th, k.sh2] : [k.th]) { const off = th - s; const pd = hypot((b.px - k.x), (b.py - k.y)); if (pd < T.shieldR - .1) continue; if (abs(off) < k.hw + edge) return this.shield(b, k, off, d, lx, ly, th, s === k.th); }
    if (d > 5.2 + b.r) return false; if (b.kind === 'wool') { if (d < 5.1) { this.kill(b, 'fluff'); this.again(b, 2); return true; } return false; } if (b.kind === 'acorn' || b.kind === 'crown') { if (d < 5.05 + b.r) { b.x = k.x + k.sx * lx / d * (5.05 + b.r); b.y = k.y + k.sy * ly / d * (5.05 + b.r); if (this.bounce(b, k.sx * lx / d, k.sy * ly / d)) this.emit('rim', { b: b.id, x: b.x, y: b.y }); return true; } return false; }
    // hearth
    const hd = hypot(b.x - k.hx, b.y - k.hy); if (hd < T.hearthR + b.r && !this.ev.solid) { this.hitHearth(b, k); return true; }
    // blocks: nearest point on a curved brick
    let best = null, bd = b.r, bx = 0, by = 0; for (const q of k.blocks) { if (!q.on || d < q.r0 - b.r || d > q.r1 + b.r) continue; let cx, cy; if (th > q.a0 && th < q.a1) { const rr = clamp(d, q.r0, q.r1); cx = cos(th) * rr; cy = sin(th) * rr; } else { const a = abs(th - q.a0) < abs(th - q.a1) ? q.a0 : q.a1, ex = cos(a), ey = sin(a), rr = clamp(lx * ex + ly * ey, q.r0, q.r1); cx = ex * rr; cy = ey * rr; } const dd = hypot(lx - cx, ly - cy); if (dd < bd) { bd = dd; best = q; bx = cx; by = cy; } }
    if (!best) return false; let nx = lx - bx, ny = ly - by, l = hypot(nx, ny); if (l < 1e-4) { nx = lx / d; ny = ly / d; l = 1; } nx /= l; ny /= l; b.x += k.sx * nx * (b.r - bd); b.y += k.sy * ny * (b.r - bd);
    const plough = b.plough > 0 && !best.solid; if (plough) b.plough--; else if (!this.bounce(b, k.sx * nx, k.sy * ny)) { b.vx = k.sx * nx; b.vy = k.sy * ny; } if (best.solid) { this.emit('rim', { b: b.id, x: b.x, y: b.y }); return true; } this.breakBlock(b, k, best); return true;
  }
  shield(b, k, off, d, lx, ly, th, main) {
    k.touches++; b.touch++; b.idle = 0; const wasWhite = b.heat >= T.white; if (b.kind === 'wool') { k.stun = .7; k.wools++; k.grip = 0; this.emit('wool', { c: k.i, x: b.x, y: b.y }); this.kill(b, 'fluff'); this.again(b, 2); return true; }
    if (b.kind === 'acorn') { this.emit('acorn', { c: k.i, x: b.x, y: b.y }); this.kill(b, 'taken'); this.point(k, 1, b.x, b.y); return true; }
    if (b.last !== k.i) { b.prev = b.last; } b.last = k.i; b.plough = 0; if (b.kind === 'crown') this.emit('crown', { c: k.i }); if (wasWhite) k.whites++; b.heat = min(1, b.heat + T.heatHit * (this.ev.speed > 11 ? 1.2 : 1)); this.gain(k, .035); b.seq++; if (b.touch >= 20) this.flags.rally = 1; const R = T.shieldR + T.shieldT + b.r;
    if (this.o.ladder) this.ladderHit(k);
    if (k.grip > 0 && main && !k.held) { const clean = k.gripT <= T.clean * k.gripMul; k.held = b; b.held = k.i; b.off = clamp(off, -k.hw * .8, k.hw * .8); k.holdT = 0; k.latched = k.press; k.grip = 0; b.touch += 0; if (clean) { k.clean++; this.gain(k, .05); } if (k.callKind === 'stampede') b.plough = 3; this.emit('catch', { c: k.i, b: b.id, clean, heat: b.heat, n: b.touch, x: b.x, y: b.y }); return true; }
    const inA = atan2(b.vy * k.sy, b.vx * k.sx); let refl = th + PI - inA; refl = -(((inA + PI - th + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI); const o = clamp(off / k.hw, -1, 1); let out = clamp(refl * .38 + o * .82 + clamp(k.v * .05, -.18, .18), -T.maxOut, T.maxOut); const a = clamp(th + out, .03, HALF - .03) ; b.x = k.x + k.sx * cos(th) * R; b.y = k.y + k.sy * sin(th) * R; b.vx = k.sx * cos(a); b.vy = k.sy * sin(a); if (this.o.ladder) { /* straight speeds only */ } this.emit('shield', { c: k.i, b: b.id, heat: b.heat, n: b.touch, x: b.x, y: b.y, edge: abs(o) > .8, kind: b.kind }); return true;
  }
  breakBlock(b, k, q) {
    const by = b.last, foe = by >= 0 && by !== k.i; let n = BALLS[b.kind].dmg, white = b.heat >= T.white; if (white) n++; let pay = false; if (foe && this.o.grudges) { const a = this.c[by]; if (a.owe[k.i] >= 3 && a.target === k.i) { pay = true; n++; a.owe[k.i] = 0; a.pay++; this.retarget(a); this.gain(a, .2); this.emit('payback', { a: by, b: k.i, x: b.x, y: b.y }); } }
    if (foe && !this.foe(by, k.i)) { this.emit('rim', { b: b.id, x: b.x, y: b.y }); return; }
    const mid = (q.a0 + q.a1) / 2, near = k.blocks.filter(z => z.on && z !== q).sort((x, y) => (abs((x.a0 + x.a1) / 2 - mid) + abs(x.ring - q.ring) * .22) - (abs((y.a0 + y.a1) / 2 - mid) + abs(y.ring - q.ring) * .22)); const hit = [q, ...near.slice(0, max(0, n - 1))]; for (const z of hit) { z.on = false; k.lost++; this.emit('break', { c: k.i, id: z.id, by, x: b.x, y: b.y, white, first: z === q }); }
    b.idle = 0; if (white && !this.ev.hot) b.heat = .4; else b.heat = max(0, b.heat - .05); this.gain(k, .05 * hit.length); if (foe) { const a = this.c[by]; a.broke += hit.length; if (this.o.grudges) { k.owe[by] += hit.length; this.retarget(k); } } if (this.o.ladder) this.ladderMiss(b, k);
  }
  retarget(k) { let m = 2.5, t = -1; for (let i = 0; i < 4; i++) if (k.owe[i] > m && this.c[i].alive) { m = k.owe[i]; t = i; } if (t !== k.target) { k.target = t; this.emit('grudge', { c: k.i, at: t }); } }
  hitHearth(b, k) {
    const by = b.last; if (by >= 0 && by !== k.i && !this.foe(by, k.i)) { this.bounce(b, k.sx * .7, k.sy * .7); return; } if (this.o.ladder) { this.bounce(b, k.sx * .7071, k.sy * .7071); this.ladderMiss(b, k); return; }
    const a = atan2(k.sy, k.sx) + this.r.range(-.4, .4); b.vx = cos(a); b.vy = sin(a); b.x = k.x + k.sx * 3.4; b.y = k.y + k.sy * 3.4; b.seq++; b.heat = min(b.heat, .35); this.knock(k, by);
  }
  knock(k, by) {
    if (!k.alive) return; k.alive = false; k.target = -1; k.grip = 0; k.callKind = null; k.callT = 0; k.outAt = this.t; if (k.held) { const b = k.held; k.held = null; b.held = -1; b.vx = k.sx * .7071; b.vy = k.sy * .7071; b.seq++; } for (const q of k.blocks) q.on = false; if (by >= 0 && by !== k.i) this.c[by].outs++; if (by === k.i) k.own = true; for (const c of this.c) if (c.target === k.i) { c.owe[k.i] = 0; this.retarget(c); }
    this.emit('out', { c: k.i, by }); if (this.o.embers) { k.ember = { s: rimNearest(k.x + k.sx * 3, k.y + k.sy * .1), ps: 0, x: 0, y: 0, sparks: 0, cool: .6 }; const p = rimPoint(k.ember.s); k.ember.x = p[0]; k.ember.y = p[1]; k.wantS = k.ember.ps = k.ember.s; }
  }
  relight(k) { k.alive = true; k.relit = true; k.ember = null; k.held = null; k.grip = 0; k.th = k.pth = HALF / 2; k.want = k.th; let n = T.relightBlocks; for (const q of k.blocks) { q.on = q.ring === 0 && n-- > 0; } this.emit('relight', { c: k.i }); }
  fall(b) { const by = b.last; this.kill(b, 'fall'); this.again(b, .6); if (by >= 0 && this.c[by].alive && !this.ev.solid) { const k = this.c[by], bs = k.blocks.filter(q => q.on); if (bs.length) { bs.sort((x, y) => y.ring - x.ring || this.r() - .5); bs[0].on = false; k.lost++; this.emit('burn', { c: by, id: bs[0].id }); } } }
  bang(b) {
    let best = null, bd = 99; for (const k of this.c) if (k.alive) { const d = hypot(b.x - k.x, b.y - k.y); if (d < bd) { bd = d; best = k; } } this.emit('bang', { x: b.x, y: b.y, c: bd < 10.5 && best ? best.i : -1, by: b.last }); const by = b.last; this.kill(b, 'bang'); this.again(b, 1.2);
    if (best && bd < 10.5) { const th = atan2((b.y - best.y) * best.sy, (b.x - best.x) * best.sx); const n = bd < 7.4 ? 4 : 2; const bs = best.blocks.filter(q => q.on).sort((x, y) => y.ring - x.ring || abs((x.a0 + x.a1) / 2 - th) - abs((y.a0 + y.a1) / 2 - th)).slice(0, n); if (!bs.length && bd < 7.4) { this.knock(best, by); return; } for (const q of bs) { q.on = false; best.lost++; this.emit('break', { c: best.i, id: q.id, by, x: b.x, y: b.y, first: q === bs[0] }); if (by >= 0 && by !== best.i) { best.owe[by]++; this.c[by].broke++; } } if (by >= 0 && by !== best.i) this.flags.bang = by; this.retarget(best); }
  }
  point(k, n, x, y) { k.score += n; k.lastScore = this.t; this.gain(k, .05); this.emit('point', { c: k.i, n, x, y, total: k.score }); }

  // ---------- falling things: everybody gets the same bricks, mirrored ----------
  rain() {
    const g = this.ev.things, u = clamp(this.t / this.ev.time, 0, 1), r = this.r; this.thingT -= DT; if (this.thingT <= 0 && this.t < this.ev.time - 1.6) {
      this.thingT = g.every[0] + (g.every[1] - g.every[0]) * u; const kind = r.pick(g.kinds), last = this.flags.th ?? .8, reach = this.thingT * T.shieldSpeed / T.shieldR * .5; let th = clamp(last + r.range(-reach, reach) * (r() < .25 ? .4 : 1), .22, HALF - .22); this.flags.th = th; const fall = g.fall[0] + (g.fall[1] - g.fall[0]) * u; if (kind === 'gold') this.flags.golds = (this.flags.golds || 0) + 1; this.emit('toss', { kind });
      for (const k of this.c) if (k.on) { const p = this.pos(k, th, T.shieldR + .2); this.things.push({ id: this.id++, kind, c: k.i, th, x: p[0], y: p[1], t: fall, T: fall, h: 9, ph: 9, sway: g.sway ? r.range(-1, 1) : 0 }); }
    }
    for (const q of [...this.things]) { q.ph = q.h; q.t -= DT; const v = 1 - q.t / q.T; q.h = g.sway ? 9 * (1 - v) : 9 * (1 - v * v); if (q.t > 0) continue; this.things = this.things.filter(z => z !== q); const k = this.c[q.c], good = abs(k.th - q.th) < k.hw + .05; if (good && q.kind !== 'soot') { this.flags['cat' + k.i] = (this.flags['cat' + k.i] || 0) + 1; const n = q.kind === 'gold' ? 3 : 1; if (n > 1) k.golds++; if (this.ev.win === 'build') { this.repair(k, n); this.point(k, n, q.x, q.y); } else this.point(k, 1, q.x, q.y); this.emit('got', { c: k.i, kind: q.kind, x: q.x, y: q.y, n: this.flags['cat' + k.i] }); } else if (good) { k.soot++; k.stun = .9; k.score = max(0, k.score - 2); this.flags['cat' + k.i] = 0; this.emit('sooted', { c: k.i, x: q.x, y: q.y }); } else { if (q.kind !== 'soot') this.flags['cat' + k.i] = 0; this.emit('splat', { c: k.i, kind: q.kind, x: q.x, y: q.y }); } }
  }
  acorn() { this.acT -= DT; if (this.acT <= 0 && this.balls.length < this.ev.acorns.max && this.t < this.ev.time - 1) { this.acT = this.ev.acorns.every; const a = this.r() * PI * 2, b = this.ball('acorn', cos(a) * .6, sin(a) * .6, a, { max: 14 }); b.air = b.airT = .5; b.jump = 2; this.emit('acornup', { x: b.x, y: b.y }); } }

  // ---------- Bellows ----------
  bossStep() {
    const B = this.boss; B.a += B.w * DT * (B.phase % 2 ? -1 : 1); B.hurt = max(0, B.hurt - DT); B.mend = (B.mend ?? 5) - DT; if (B.mend <= 0) { B.mend = 4.2 - B.phase; const d = B.plates.findIndex(p => !p.on); if (d >= 0) { B.plates[d].on = true; this.emit('mend', { i: d }); } } B.throwT -= DT; if (B.throwT <= 0 && this.balls.length < 2 + min(2, B.phase + 1) && B.hurt <= 0) { if (!B.wind) { B.wind = .6; B.fake = B.phase > 0 && this.r() < .25; this.emit('windup', { kind: 'iron', fake: B.fake }); } B.wind -= DT; if (B.wind <= 0) { B.wind = 0; if (B.fake) { B.throwT = .5; this.emit('fake', {}); } else { B.throwT = [2.6, 2.1, 1.6][B.phase] || 1.6; const al = this.alive(); if (al.length) { const k = al[(this.flags.bt = ((this.flags.bt || 0) + 1)) % al.length], th = this.r.range(.25, HALF - .25), p = this.pos(k, th), a = atan2(p[1], p[0]); const b = this.ball(this.r.pick(this.ev.balls), cos(a) * 3.6, sin(a) * 3.6, a, { max: 26 }); b.air = b.airT = .25; b.heat = B.phase * .2; this.emit('serve', { b: b.id, kind: b.kind, x: b.x, y: b.y, to: k.i }); } } } }
  }
  bossHit(b) {
    const B = this.boss, d = hypot(b.x, b.y); if (d > B.r1 + b.r) return false; const nx = b.x / (d || 1), ny = b.y / (d || 1); if (d < B.core + b.r) { b.x = nx * (B.core + b.r); b.y = ny * (B.core + b.r); this.bounce(b, nx, ny); if (B.hurt <= 0 && b.last >= 0) { const n = b.plough > 0 || b.heat >= T.white ? 2 : 1; B.hp = max(0, B.hp - n); B.hurt = 1.1; b.vx = nx; b.vy = ny; this.anger = 1 - B.hp / B.max; this.point(this.c[b.last], n * 3, 0, 0); this.emit('boss', { hp: B.hp, by: b.last }); const ph = min(2, floor3(1 - B.hp / B.max)); if (ph > B.phase && B.hp > 0) { B.phase = ph; B.w = .5 + ph * .45; for (const p of B.plates) p.on = true; this.emit('phase', { n: ph }); } } return true; }
    if (d > B.r0 - b.r) { const a = atan2(b.y, b.x), n = B.plates.length; for (const p of B.plates) if (p.on) { let q = a - p.a - B.a; q = ((q + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; if (abs(q) < PI / n * .96) { const out = hypot(b.px, b.py) > (B.r0 + B.r1) / 2; const s = out ? 1 : -1; b.x = nx * (out ? B.r1 + b.r : B.r0 - b.r); b.y = ny * (out ? B.r1 + b.r : B.r0 - b.r); if (b.plough > 0) b.plough--; else this.bounce(b, nx * s, ny * s); if (b.last >= 0) { p.on = false; this.point(this.c[b.last], 1, b.x, b.y); this.emit('plate', { i: B.plates.indexOf(p), x: b.x, y: b.y, by: b.last }); } else this.emit('rim', { b: b.id, x: b.x, y: b.y }); return true; } } }
    return false;
  }

  // ---------- speed ladder, one player ----------
  ladderHit(k) { const l = this.lad; l.combo++; l.hits++; const n = 10 * (l.speed + 1) + min(50, l.combo); l.score += n; if (l.hits % LADDER.perSpeed === 0) { l.speed++; this.speed = LADDER.speeds[min(l.speed, LADDER.speeds.length - 1)] * (l.speed >= LADDER.speeds.length ? 1 + (l.speed - 7) * .05 : 1); this.emit('faster', { n: l.speed + 1 }); if (l.speed === 2 || l.speed === 5) this.queue('iron', .5, { sure: 1 }); } if (floorDiv(l.score, LADDER.extra) > l.extras) { l.extras = floorDiv(l.score, LADDER.extra); l.lives++; this.emit('extra', { lives: l.lives }); } this.emit('ladder', { n }); }
  ladderMiss(b, k) { const l = this.lad; if (this.flags.mercy > this.t) return; this.flags.mercy = this.t + 1.2; l.lives--; l.combo = 0; if (l.speed > 0) { l.speed--; this.speed = LADDER.speeds[min(l.speed, LADDER.speeds.length - 1)]; } const n = this.balls.length; for (const q of [...this.balls]) this.kill(q, 'fade'); if (l.lives > 0) { for (let i = 0; i < n; i++) this.queue('iron', 1.2 + i * 1.2, { sure: 1 }); this.repair(k, 12); } this.emit('miss', { lives: l.lives }); if (l.lives <= 0) this.finish(k.i); }

  // ---------- who won ----------
  judge() {
    const e = this.ev; if (this.o.ladder) return; const live = this.alive();
    if (e.win === 'last') { const teams = new Set(live.map(k => k.team)); if (teams.size <= 1) this.finish(live.length ? live[0].i : this.c.filter(k => k.on).sort((a, b) => b.outAt - a.outAt)[0].i); return; }
    if (e.win === 'boss') { if (this.boss.hp <= 0) this.finish(this.best(), 'boss'); else if (!live.some(k => k.human) && this.c.some(k => k.human) && this.t - max(...this.c.filter(k => k.human).map(k => k.outAt || 0)) > 14 || !live.length) this.finish(-1, 'lost'); return; }
    if (e.crown) for (const b of this.balls) if (b.last >= 0) { const k = this.c[b.last]; k.crownT = (k.crownT || 0) + DT; if (k.crownT >= 1) { k.crownT -= 1; this.point(k, 1, b.x, b.y); } }
    if (this.t >= e.time) { const s = this.c.filter(k => k.on).map(k => k.score).sort((a, b) => b - a); if (s[0] === s[1] && this.t < e.time + 12 && e.win !== 'build' && !e.things) { if (!this.flags.sudden) { this.flags.sudden = 1; this.emit('sudden'); } return; } this.finish(this.best()); }
  }
  best() { const v = k => k.score; return this.c.filter(k => k.on).sort((a, b) => v(b) - v(a) || a.lastScore - b.lastScore)[0].i; }
  left() { return this.ev.time ? max(0, this.ev.time - this.t) : 0; }
  finish(i, how) { if (this.over) return; this.over = true; this.winner = i; this.how = how || ''; this.emit('win', { c: i, how: this.how }); }
}
const floor3 = u => Math.floor(u * 3 + 1e-6), floorDiv = (a, b) => Math.floor(a / b);
