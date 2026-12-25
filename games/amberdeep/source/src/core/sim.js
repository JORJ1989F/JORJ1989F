// Amberdeep. Produced by Jack Orville Rose Jr.
// The whole game as plain numbers: no pictures, no sound, no browser. main.js draws it, the robots in tools/ play it.
import { W, SOILS, S, RULES as R, DIFFS, MOLES } from '../data/rules.js';
import { build } from './board.js';
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], near = (a, b) => Math.abs(a - b) < 1e-6, hyp = Math.hypot;
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export class Sim {
  // o: { diff, tier (how many mazes deep, for speed), lives, score, night, storm, seed }
  constructor(level, o = {}) {
    this.level = level; this.D = DIFFS[o.diff || 'normal']; this.o = o; this.rand = rng(o.seed ?? 7); this.ev = []; this.t = 0;
    const b = build(level); this.H = b.H; this.soil = b.soil; this.under = b.under; this.prop = b.prop; this.wrap = b.wrap; this.nook = b.nook;
    this.N = W * this.H; this.beads = b.beads; this.beadsAll = b.beads.size + b.vein2.length; this.vein2 = b.vein2; this.suns = b.suns; this.relic = b.relic;
    this.mul = Math.min(R.speedCap, 1 + R.speedUp * (o.tier || 0) * .5) ; this.moleMul = Math.min(R.speedCap, this.mul * (.78 + .22 * Math.min(1, (o.tier || 0) / 14))); this.power = 0; this.powerLen = Math.max(R.powerMin, (R.power - .11 * (o.tier || 0)) * this.D.power);
    this.lives = o.lives ?? this.D.lives; this.score = o.score || 0; this.state = 'ready'; this.st = R.ready; this.chainN = 0; this.beadChain = 0; this.beadT = 0;
    this.phase = 'chase'; this.phaseT = R.chase; this.nookT = new Map([...this.nook].map(c => [c, R.nook])); this.squeeze = new Map(); this.sap = new Map(); this.lava = new Map(); this.pourT = 0; this.lavaT = 0; this.noiseSeen = [];
    this.pools = this.findPools(); this.gates = (level.gates || []).map(g => ({ ...g, a: g.a.map(p => p[0] + p[1] * W), b: g.b.map(p => p[0] + p[1] * W), side: 0, t: g.first ?? g.every, warned: 0 })); for (const g of this.gates) { for (const c of g.b) this.open(c, S.bone); for (const c of g.a) this.fill(c, S.bone); }
    this.vents = (level.vents || []).map(v => ({ ...v, t: v.off || 0, on: 0, cells: [] }));
    this.rocks = b.rocks.map((r, i) => ({ id: i, kind: r[0], x: r[1], y: r[2], cx: r[1], cy: r[2], st: 'rest', t: 0, vy: 0, hit: 0, from: r[2], held: 0 }));
    const [sx, sy] = level.start; this.P = { x: sx, y: sy, cx: sx, cy: sy, tx: sx, ty: sy, dx: 0, dy: 0, face: 1, fx: 1, fy: 0, want: null, wantT: 0, dig: 0, slide: 0, pumping: 0, pumpT: 0, thumpT: 0, inv: 1.5, digSoil: 0, just: -1, moving: 0 };
    this.moles = (level.moles || []).map((m, i) => this.mkMole(m, i)); this.trail = []; this.trailT = 0; this.need = this.D.need; this.stats = { dug: 0, thumps: 0, crush: 0, best: 0, pops: 0, hits: 0, t: 0, near: 0, chain: 0 }; this.extra = R.extraLife.findIndex(v => v > this.score); if (this.extra < 0) this.extra = 99;
    this.keep = null; this.friend = level.friend ? { x: level.friend[0], y: level.friend[1], cx: level.friend[0], cy: level.friend[1], tx: level.friend[0], ty: level.friend[1], dx: 0, dy: 0, fx: 1, fy: 0, got: 0 } : null; this.clock = level.time || 0; this.payT = 0; this.version = 0;
  }
  mkMole([kind, x, y], i) { const k = MOLES[kind]; return { id: i, kind, k, x, y, hx: x, hy: y, cx: x, cy: y, tx: x, ty: y, dx: 0, dy: 0, fx: 1, fy: 0, st: 'wait', t: .4 + i * .9, heard: null, heardT: 0, sniffT: this.D.sniff * (.4 + .15 * i), think: i * .04, puff: 0, puffT: 0, stuck: 0, wander: null, lure: null, wary: 0, goal: null, digSoil: 0, sprint: 0, tag: 0, line: -1, back: 0, friend: !!this.level.lap }; }
  emit(type, o) { this.ev.push({ type, ...o }); }
  drain() { const e = this.ev; this.ev = []; return e; }
  // ---------- the board
  idx(x, y) { if (this.wrap.has(y)) x = (x + W) % W; return x < 0 || x >= W || y < 0 || y >= this.H ? -1 : x + y * W; }
  at(x, y) { const c = this.idx(x, y); return c < 0 ? S.stone : this.soil[c]; }
  isOpen(c) { return c >= 0 && this.soil[c] === 0; }
  open(c, was) { if (was) this.under[c] = was; this.soil[c] = 0; this.version++; }
  fill(c, s) { this.soil[c] = s; this.version++; }
  rockAt(c, rest = 1) { for (const r of this.rocks) if (r.st !== 'gone' && r.cx + r.cy * W === c && (!rest || r.st === 'rest' || r.st === 'wobble' || r.st === 'held')) return r; return null; }
  occupied(c) { const near = a => a && Math.abs(a.x - c % W) < .8 && Math.abs(a.y - (c / W | 0)) < .8; return near(this.P) || near(this.friend) || this.moles.some(m => m.st !== 'gone' && m.st !== 'away' && m.st !== 'float' && near(m)); }
  findPools() { const seen = new Set(), out = []; for (let c = 0; c < this.N; c++) if (this.soil[c] === S.magma && !seen.has(c)) { const p = { cells: [], vol: 0, on: 0 }, q = [c]; seen.add(c); while (q.length) { const a = q.pop(); p.cells.push(a); for (const [dx, dy] of DIRS) { const b = this.idx(a % W + dx, (a / W | 0) + dy); if (b >= 0 && this.soil[b] === S.magma && !seen.has(b)) { seen.add(b); q.push(b); } } } p.vol = 4 + p.cells.length * 2; out.push(p); } return out; }
  noise(x, y, r, loud = 0) {
    if (!r) return; if (loud) this.emit('ring', { x, y, r, loud }); for (const m of this.moles) { if (m.st === 'gone' || m.st === 'away' || m.st === 'float') continue; const d = hyp(m.x - x, m.y - y); if (d <= r) { m.heard = [Math.round(x), Math.round(y)]; m.heardT = this.t; if (loud && r >= 6 && m.kind === 'pip') m.sprint = 2.6; } }
  }
  thump() {
    const P = this.P; if (P.thumpT > 0) return; P.thumpT = R.thumpEvery; this.stats.thumps++; this.emit('thump', { x: P.x, y: P.y }); this.noise(P.x, P.y, R.thump, 1); const c = [P.cx, P.cy]; let n = 0;
    for (const m of this.moles) if (this.awake(m) && hyp(m.x - P.x, m.y - P.y) <= R.thump) { if (this.D.wary && m.wary > 0) { this.emit('wary', { m }); continue; } m.lure = { c, t: R.lure }; m.wary = 9; m.think = 0; n++; } if (n) this.emit('lured', { n });
  }
  awake(m) { return m.st === 'hunt' || m.st === 'flee' || m.st === 'wait'; }
  add(n, x, y, kind) { this.score += n; if (n >= 50) this.emit('points', { n, x, y, kind }); while (this.extra < R.extraLife.length && this.score >= R.extraLife[this.extra]) { this.extra++; this.lives++; this.emit('life', { x, y }); } }
  // ---------- one fixed step. inp: { x, y } wanted direction (0,0 = none), hit = pump just pressed, hold = pump held
  step(dt, inp) {
    this.t += dt; const P = this.P;
    if (this.state === 'ready') { this.st -= dt; this.setWant(inp, dt); if (this.st <= 0 || inp.x || inp.y) { this.state = 'play'; this.emit('go'); } return; }
    if (this.state === 'caught') { this.st -= dt; this.rocksStep(dt); if (this.st <= 0) this.respawn(); return; }
    if (this.state === 'done') return;
    this.stats.t += dt; if (P.inv > 0) P.inv -= dt; if (P.thumpT > 0) P.thumpT -= dt;
    if (this.beadT > 0 && (this.beadT -= dt) <= 0) this.beadChain = 0;
    this.playerStep(dt, inp); this.trailStep(dt);
    if (!this.level.friend && this.state === 'play') this.phaseStep(dt); this.friendStep(dt);
    for (const m of this.moles) this.moleStep(m, dt);
    this.rocksStep(dt); this.groundStep(dt); if (this.state === 'play' || this.state === 'payout') this.checks(dt);
  }
  setWant(inp, dt) { const P = this.P; if (inp.x || inp.y) { P.want = [inp.x, inp.y]; P.wantT = R.buffer; } else if (P.wantT > 0) { P.wantT -= dt; if (P.wantT <= 0) P.want = null; } }
  canDig(c) { return c >= 0 && (this.soil[c] === 0 || SOILS[this.soil[c]].dig > 0) && !this.rockAt(c) && !(this.lava.has(c)); }
  speedInto(c, dy) { const P = this.P, s = this.soil[c]; let v = R.walk; if (s) { const k = SOILS[s]; v = k.dig; if (k.grain) v = dy ? 2.2 : 4.9; } else if (P.slide) v = R.slide; if (this.sap.has(P.cx + P.cy * W) || this.sap.has(c)) v *= .45; return v * this.mul; }
  playerStep(dt, inp) {
    const P = this.P; this.setWant(inp, dt); if (P.pumpT > 0) P.pumpT -= dt;
    const m = this.pumpTarget(), held = inp.hold && m && P.pumping; P.pumpOn = null;
    if ((inp.hit || held) && !P.slide) { if (m) { const ax = m.x - P.x, ay = m.y - P.y; if (Math.abs(ax) > Math.abs(ay)) { P.fx = Math.sign(ax); P.fy = 0; P.face = P.fx; } else { P.fx = 0; P.fy = Math.sign(ay); } P.pumping = .32; P.pumpOn = m; if (P.pumpT <= 0) { P.pumpT = R.pumpEvery; this.pump(m); } } else if (inp.hit) this.thump(); }
    if (P.pumping > 0) { P.pumping -= dt; P.pumpOn = m; if (inp.x || inp.y) { if (!inp.hold && P.pumping < .2) P.pumping = 0; } if (P.pumping > 0 && m) { P.moving = 0; return; } }
    let left = 1, guard = 0; P.moving = 0; P.digSoil = 0;
    while (left > 1e-4 && guard++ < 6) {
      const here = P.cx + P.cy * W, w = P.want, moving = P.tx !== P.cx || P.ty !== P.cy;
      if (!moving) {
        let d = null; const slick = this.isSlick(here) && P.just !== here && (P.dx || P.dy);
        if (slick) { const n = this.idx(P.cx + P.dx, P.cy + P.dy); if (n >= 0 && this.soil[n] === 0 && !this.rockAt(n) && !this.lava.has(n)) { d = [P.dx, P.dy]; if (!P.slide) this.emit('slide', { x: P.x, y: P.y }); P.slide = 1; } }
        if (!d) { P.slide = 0; if (w) d = w; }
        if (!d) { P.dx = P.dy = 0; break; } P.fx = d[0]; P.fy = d[1]; if (d[0]) P.face = d[0];
        const n = this.idx(P.cx + d[0], P.cy + d[1]); if (!this.canDig(n)) { if (!P.bumped) this.emit('bump', { x: P.x, y: P.y, c: n }); P.bumped = 1; if (P.dx || P.dy) { P.dx = P.dy = 0; } break; }
        P.bumped = 0; P.dx = d[0]; P.dy = d[1]; P.tx = P.cx + d[0]; P.ty = P.cy + d[1];
      } else if (w && !P.slide) {
        const prog = Math.abs(P.x - P.cx) + Math.abs(P.y - P.cy);
        if (w[0] === -P.dx && w[1] === -P.dy) { [P.cx, P.tx] = [P.tx, P.cx]; [P.cy, P.ty] = [P.ty, P.cy]; if (!this.isOpen(this.idx(P.cx, P.cy))) { P.back = 1; } P.dx = -P.dx; P.dy = -P.dy; P.fx = P.dx; P.fy = P.dy; if (P.dx) P.face = P.dx; }
        else if (prog < R.late && !P.back && (w[0] !== P.dx || w[1] !== P.dy) && this.isOpen(this.idx(P.cx + w[0], P.cy + w[1])) && !this.rockAt(this.idx(P.cx + w[0], P.cy + w[1]))) { const ox = P.cx, oy = P.cy; P.cx = P.tx; P.cy = P.ty; P.tx = ox; P.ty = oy; P.dx = -P.dx; P.dy = -P.dy; P.back = 1; }
      }
      const c = this.idx(P.tx, P.ty), solid = this.soil[c]; if (this.rockAt(c) && !P.back) { P.tx = P.cx; P.ty = P.cy; P.x = P.cx; P.y = P.cy; break; }
      const v = this.speedInto(c, P.dy), dist = Math.abs(P.tx - P.x) + Math.abs(P.ty - P.y), go = Math.min(dist, v * dt * left); P.x += Math.sign(P.tx - P.x) * (P.dx ? go : 0); P.y += Math.sign(P.ty - P.y) * (P.dy ? go : 0); P.moving = 1; left -= v ? go / (v * dt) : 1;
      if (solid) { P.digSoil = solid; if (dist - go < .72) { this.dug(c, solid, P); P.just = c; } }
      if (dist - go < 1e-6) { P.back = 0; P.x = P.tx; P.y = P.ty; if (P.x < 0) P.x += W; if (P.x >= W) P.x -= W; P.cx = P.tx = P.x; P.cy = P.ty = P.y; this.arrive(P); }
    }
  }
  isSlick(c) { return this.soil[c] === 0 && this.under[c] === S.amber && !this.prop[c]; }
  dug(c, s, who) {
    this.open(c, s); const k = SOILS[s], x = c % W, y = c / W | 0; if (k.squeezes) this.squeeze.set(c, R.squeeze * this.D.squeeze);
    this.emit('dig', { c, x, y, soil: s, who }); if (who === this.P) { this.stats.dug++; this.add(k.pts, x, y); this.noise(x, y, k.noise, k.noise >= 6 ? 1 : 0); }
  }
  arrive(P) {
    const c = P.cx + P.cy * W; this.emit('step', { x: P.x, y: P.y, soil: this.under[c] }); if (P.just !== c && !this.inNook(c)) this.noise(P.x, P.y, 3.4);
    if (P.just !== c) P.just = -1; this.take(P, c, 1);
  }
  inNook(c) { return this.nook.has(c) && this.nookT.get(c) > 0; }
  take(P, c, mine) {
    if (this.beads.has(c)) { this.beads.delete(c); this.beadChain++; this.beadT = R.beadWindow; const n = R.bead + Math.min(20, this.beadChain - 1) * 10; if (mine) this.add(n, P.x, P.y, 'bead'); else { this.score += n; this.friend.got++; } this.emit('bead', { c, x: P.x, y: P.y, n: this.beadChain, left: this.beads.size, mine }); if (this.vein2.length && this.beads.size <= Math.max(3, this.vein2.length * .5 | 0)) this.showVein(); }
    if (!mine) return;
    if (this.suns.has(c)) { this.suns.delete(c); this.power = this.powerLen; this.chainN = 0; this.add(100, P.x, P.y); this.emit('power', { x: P.x, y: P.y, t: this.powerLen }); for (const m of this.moles) if (this.awake(m)) { m.st = 'flee'; m.lure = null; m.think = 0; this.turnBack(m); } }
    if (this.keep && this.keep.c === c) { this.add(R.keepsake + 500 * (this.level.place || 0), P.x, P.y, 'keep'); this.emit('keep', { x: P.x, y: P.y }); this.keep = null; }
    if (this.relic === c) { this.relic = -1; this.add(3000, P.x, P.y, 'relic'); this.emit('relic', { x: P.x, y: P.y, place: this.level.place }); this.gotRelic = 1; }
  }
  // half way through, a second vein lights up somewhere else
  showVein() { const L = this.vein2.filter(c => this.soil[c] !== S.bone && !this.rockAt(c) && !this.beads.has(c)); this.vein2 = []; for (const c of L) this.beads.add(c); this.emit('vein', { cells: L }); }
  turnBack(m) { if (m.tx !== m.cx || m.ty !== m.cy) { if (!this.isOpen(this.idx(m.cx, m.cy))) return; [m.cx, m.tx] = [m.tx, m.cx]; [m.cy, m.ty] = [m.ty, m.cy]; m.dx = -m.dx; m.dy = -m.dy; } }
  // ---------- the bellows
  // the mole straight ahead; if there is none, the nearest one in another open direction, so one button is enough (not on Brutal)
  pumpTarget() { const P = this.P, a = this.aim(P.fx, P.fy); if (a || this.D.strict) return a; let b = null, bd = 1e9; for (const [x, y] of DIRS) { const m = this.aim(x, y); if (m) { const d = hyp(m.x - P.x, m.y - P.y); if (d < bd) { bd = d; b = m; } } } return b; }
  aim(fx, fy) {
    const P = { ...this.P, fx, fy }; let best = null, bd = 1e9; for (const m of this.moles) { if (m.st === 'gone' || m.st === 'away' || m.st === 'float' || m.st === 'flat' || m.friend) continue; const ax = (m.x - P.x) * P.fx + (m.y - P.y) * P.fy, off = Math.abs((m.x - P.x) * P.fy) + Math.abs((m.y - P.y) * P.fx); if (ax < -.25 || ax > R.pumpRange || off > .55 || ax >= bd) continue; let ok = 1; for (let i = 1; i < ax - .4; i++) { const c = this.idx(P.cx + P.fx * i, P.cy + P.fy * i); if (!this.isOpen(c) || this.rockAt(c)) { ok = 0; break; } } if (ok) { best = m; bd = ax; } } return best;
  }
  pump(m) { m.puff++; m.puffT = R.deflate; if (m.st !== 'puff') { m.prev = m.st; m.st = 'puff'; } this.emit('puff', { m, n: m.puff, need: this.need }); if (m.puff >= (this.power > 0 ? 1 : this.need)) { const n = this.power > 0 ? R.chain[Math.min(5, this.chainN++)] : R.pop[Math.min(4, m.y / this.H * 5 | 0)] * (this.P.fy ? 1 : 1.5); this.stats.pops++; this.send(m, 'float'); this.add(Math.round(n / 50) * 50, m.x, m.y, 'pop'); } }
  send(m, how) { m.st = how; m.t = how === 'float' ? 1.6 : 1.4; m.lure = null; this.emit(how, { m }); }
  // ---------- moles
  cost(m, c) { const s = this.soil[c]; if (this.inNook(c) || this.lava.has(c)) return 1e9; const r = this.rockAt(c); if (r) return 1e9; if (s === 0) return this.sap.has(c) ? 5 : 1; const k = SOILS[s]; if (!k.mole) return 1e9; let v = m.k.speed / (k.mole * (m.k.dig || 1)) * m.k.soil; const up = c - W; if (up >= 0 && this.rockAt(up)) v += 14; return v; }
  flow(m, target) {
    const N = this.N, D = m.dist && m.dist.length === N ? m.dist : (m.dist = new Float32Array(N)); D.fill(1e9); const heap = [], push = (c, v) => { let i = heap.length; heap.push([v, c]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const a = heap[0], b = heap.pop(); if (heap.length) { heap[0] = b; let i = 0; for (;;) { let l = i * 2 + 1; if (l >= heap.length) break; if (l + 1 < heap.length && heap[l + 1][0] < heap[l][0]) l++; if (heap[i][0] <= heap[l][0]) break; [heap[l], heap[i]] = [heap[i], heap[l]]; i = l; } } return a; };
    D[target] = 0; push(target, 0); const me = m.cx + m.cy * W; let extra = 40; while (heap.length) { const [v, c] = pop(); if (v > D[c]) continue; if (D[me] < 1e8 && extra-- < 0) break; const cc = c === target ? 1 : this.cost(m, c), x = c % W, y = c / W | 0; if (cc >= 1e8) continue; for (const [dx, dy] of DIRS) { const n = this.idx(x + dx, y + dy); if (n < 0) continue; const nv = v + cc; if (nv < D[n] && (this.cost(m, n) < 1e8 || n === me)) { D[n] = nv; push(n, nv); } } } return D;
  }
  clampCell(x, y) { return Math.max(0, Math.min(W - 1, Math.round(x))) + Math.max(0, Math.min(this.H - 1, Math.round(y))) * W; }
  goalOf(m) {
    const P = this.P; if (m.lure) return m.lure.c[0] + m.lure.c[1] * W; const h = m.heard; if (this.phase === 'rest' && !this.level.frantic) return m.hx + m.hy * W;
    const wander = () => { if (!m.wander || (m.cx + m.cy * W === m.wander) || this.rand() < .01) { for (let i = 0; i < 30; i++) { const c = this.rand() * this.N | 0; if (this.soil[c] === 0 && !this.nook.has(c) && hyp(c % W - m.x, (c / W | 0) - m.y) > 5) { m.wander = c; break; } } m.wander ??= m.hx + m.hy * W; } return m.wander; };
    const stale = !h || this.t - m.heardT > 7 || (m.cx === h[0] && m.cy === h[1] && this.t - m.heardT > .8);
    if (m.kind === 'truffle') { if (h && !stale && hyp(h[0] - m.hx, h[1] - m.hy) < 7.5) return h[0] + h[1] * W; if (m.cx === m.hx && m.cy === m.hy || !m.wander) { m.wander = null; for (let i = 0; i < 20; i++) { const c = this.clampCell(m.hx + (this.rand() - .5) * 9, m.hy + (this.rand() - .5) * 9); if (this.soil[c] === 0) { m.wander = c; break; } } } if (m.wander && m.cx + m.cy * W === m.wander) { m.wander = null; return m.hx + m.hy * W; } return m.wander ?? m.hx + m.hy * W; }
    if (m.kind === 'pip' && m.sprint <= 0) return wander(); if (stale) return wander(); m.wander = null;
    if (m.kind === 'bramble' || (this.D.flank && m.id % 2)) { const k = m.kind === 'bramble' ? 4 : 3; for (let i = k; i > 0; i--) { const c = this.idx(h[0] + P.fx * i, h[1] + P.fy * i); if (c >= 0 && this.cost(m, c) < 1e8) { if (c === m.cx + m.cy * W) break; return c; } } }
    if (m.kind === 'cinder') { const T = this.trail; if (T.length) { let at = T[0]; for (const q of T) if (this.t - q[2] >= 5) at = q; else break; const c = this.clampCell(at[0], at[1]); if (c !== m.cx + m.cy * W) return c; } }
    return h[0] + h[1] * W;
  }
  phaseStep(dt) { if (this.power > 0) { this.power -= dt; if (this.power <= 1.6 && !this.warned) { this.warned = 1; this.emit('powerlow'); } if (this.power <= 0) { this.power = 0; this.warned = 0; this.emit('powerend'); for (const m of this.moles) if (m.st === 'flee') { m.st = 'hunt'; m.think = 0; } } return; }
    this.phaseT -= dt; if (this.phaseT <= 0) { this.phase = this.phase === 'chase' ? 'rest' : 'chase'; this.phaseT = this.phase === 'chase' ? R.chase : R.rest; this.emit('flip', { phase: this.phase }); for (const m of this.moles) if (m.st === 'hunt' && !m.lure) { m.think = 0; this.turnBack(m); } } }
  moleStep(m, dt) {
    if (m.st === 'gone') return; const P = this.P;
    if (m.friend) return this.conga(m, dt);
    if (m.st === 'float' || m.st === 'flat') { m.t -= dt; if (m.st === 'float') m.y -= dt * 1.2 * (1.6 - m.t); if (m.t <= 0) { const again = m.st === 'float' && m.back < this.D.back && this.state === 'play'; m.st = again ? 'away' : 'gone'; m.t = R.backAfter; this.emit(m.st, { m }); } return; }
    if (m.st === 'away') { m.t -= dt; if (m.t <= 0 && this.state === 'play') { const x = Math.abs(P.x - 4) > Math.abs(P.x - 23) ? 4 : 23; m.back++; Object.assign(m, { x, y: 0, cx: x, cy: 0, tx: x, ty: 0, dx: 0, dy: 0, st: 'wait', t: .8, puff: 0, stuck: 0, lure: null, heard: [P.cx, P.cy], heardT: this.t }); this.emit('back', { m }); } return; }
    if (m.sprint > 0) m.sprint -= dt; if (m.wary > 0) m.wary -= dt; if (m.lure && (m.lure.t -= dt) <= 0) m.lure = null;
    if (m.st === 'puff') { m.puffT -= dt; if (m.puffT <= 0) { m.puff--; m.puffT = R.deflate * .8; this.emit('hiss', { m }); if (m.puff <= 0) { m.st = this.power > 0 ? 'flee' : 'hunt'; m.puff = 0; m.think = 0; } } return; }
    if (m.st === 'daze') { m.t -= dt; if (m.t <= 0) m.st = 'hunt'; return; }
    if (m.st === 'wait') { m.t -= dt; if (m.t <= 0) { m.st = 'hunt'; this.emit('wake', { m }); m.heard = [Math.round(P.x), Math.round(P.y)]; m.heardT = this.t; } return; }
    if (m.stuck > 0) { m.stuck -= dt; if (m.stuck <= 0) m.free = 1.5; return; } if (m.free > 0) m.free -= dt;
    m.sniffT -= dt; if (m.sniffT <= 0) { m.sniffT = this.D.sniff; const c = P.cx + P.cy * W; if (!this.inNook(c)) { m.heard = [P.cx, P.cy]; m.heardT = this.t; this.emit('sniff', { m }); } }
    m.think -= dt; const flee = m.st === 'flee', frantic = this.alive === 1 && !this.away && !flee; if (m.think <= 0 || !m.dist) { m.think = R.think; const g = flee ? P.cx + P.cy * W : this.goalOf(m); m.goal = g; this.flow(m, g); }
    let left = 1, guard = 0; m.digSoil = 0;
    while (left > 1e-4 && guard++ < 5) {
      const moving = m.tx !== m.cx || m.ty !== m.cy, here = m.cx + m.cy * W;
      if (!moving) {
        if (this.sap.has(here) && !(m.free > 0)) { m.stuck = R.sapStick; this.emit('stuck', { m }); return; }
        let bv = 1e9, bd = null; const slick = this.isSlick(here) && (m.dx || m.dy), D = m.dist; if (slick) { const n = this.idx(m.cx + m.dx, m.cy + m.dy); if (n >= 0 && this.soil[n] === 0 && this.cost(m, n) < 1e8) bd = [m.dx, m.dy]; }
        if (!bd) for (const d of DIRS) { const n = this.idx(m.cx + d[0], m.cy + d[1]); if (n < 0) continue; const cc = this.cost(m, n); if (cc >= 1e8) continue; let v; if (flee) { if (this.soil[n]) continue; v = -Math.min(60, D[n] > 1e8 ? 60 : D[n]) + this.rand() * .5; } else v = cc + D[n]; if (d[0] === -m.dx && d[1] === -m.dy) v += flee ? 2 : .8; if (this.D.dodge && !flee) { const r = this.rocks.find(r => (r.st === 'wobble' || r.st === 'fall' || r.st === 'held') && r.cx === n % W && (n / W | 0) > r.cy && (n / W | 0) - r.cy < 7); if (r && this.rand() < .8) v += 30; } if (v < bv) { bv = v; bd = d; } }
        if (!bd || (!flee && m.goal === here && !slick)) { m.dx = m.dy = 0; m.think = Math.min(m.think, .05); break; }
        m.dx = bd[0]; m.dy = bd[1]; m.fx = bd[0]; m.fy = bd[1]; m.tx = m.cx + bd[0]; m.ty = m.cy + bd[1];
      }
      const c = this.idx(m.tx, m.ty), s = this.soil[c]; if (this.rockAt(c) || (s && !SOILS[s].mole) || (this.inNook(c) && !this.inNook(here))) { m.tx = m.cx; m.ty = m.cy; m.x = m.cx; m.y = m.cy; m.dx = m.dy = 0; m.think = 0; break; }
      let v = s ? SOILS[s].mole * (m.k.dig || 1) : m.k.speed; v *= this.D.mole * this.moleMul; if (flee) v *= .62; else { if (m.sprint > 0) v *= 1.32; if (frantic) v *= 1.1; if (this.phase === 'rest' && !m.lure) v *= .82; if (this.moles.some(o => o.id < m.id && o.st === 'hunt' && Math.abs(o.x - m.x) + Math.abs(o.y - m.y) < .7)) v *= .84; }
      const dist = Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y), go = Math.min(dist, v * dt * left); m.x += Math.sign(m.tx - m.x) * (m.dx ? go : 0); m.y += Math.sign(m.ty - m.y) * (m.dy ? go : 0); left -= go / (v * dt);
      if (s) { m.digSoil = s; if (dist - go < .5) this.dug(c, s, m); }
      if (dist - go < 1e-6) { m.x = (m.tx + W) % W; m.y = m.ty; m.cx = m.tx = m.x; m.cy = m.ty = m.y; }
    }
  }
  // victory lap: a mole that Hob touches falls in line behind him
  conga(m, dt) { if (m.line < 0) { const d = hyp(m.x - this.P.x, m.y - this.P.y); if (d < .9) { m.line = this.moles.filter(q => q.line >= 0).length; this.add(R.chain[Math.min(5, m.line)], m.x, m.y, 'pop'); this.emit('join', { m, n: m.line }); } return; } const back = this.t - .28 * (m.line + 1); let q = this.trail[0]; for (const p of this.trail) if (p[2] <= back) q = p; else break; if (q) { const dx = q[0] - m.x, dy = q[1] - m.y; if (Math.abs(dx) > 4) m.x = q[0]; else m.x += dx * Math.min(1, dt * 14); m.y += dy * Math.min(1, dt * 14); if (Math.abs(dx) + Math.abs(dy) > .02) { m.fx = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0; m.fy = m.fx ? 0 : Math.sign(dy); m.dx = m.fx; m.dy = m.fy; } else m.dx = m.dy = 0; } }
  trailStep(dt) { this.trailT -= dt; if (this.trailT <= 0) { this.trailT = .05; this.trail.push([this.P.x, this.P.y, this.t]); if (this.trail.length > 170) this.trail.shift(); } }
  friendStep(dt) {
    const F = this.friend; if (!F) return; if (F.x === F.tx && F.y === F.ty) { const me = F.cx + F.cy * W; if (!this.fq || this.fq.v !== this.version + '/' + this.beads.size) { const D = new Int16Array(this.N).fill(-1), q = [...this.beads]; for (const c of q) D[c] = 0; for (let i = 0; i < q.length; i++) { const c = q[i]; for (const [dx, dy] of DIRS) { const n = this.idx(c % W + dx, (c / W | 0) + dy); if (n >= 0 && D[n] < 0 && this.canDig(n)) { D[n] = D[c] + 1; q.push(n); } } } this.fq = { v: this.version + '/' + this.beads.size, D }; } let b = 1e9, bd = null; for (const d of DIRS) { const n = this.idx(F.cx + d[0], F.cy + d[1]); if (n >= 0 && this.fq.D[n] >= 0 && this.fq.D[n] < b && this.canDig(n)) { b = this.fq.D[n]; bd = d; } } if (bd && this.beads.size) { F.dx = F.fx = bd[0]; F.dy = F.fy = bd[1]; F.tx = F.cx + bd[0]; F.ty = F.cy + bd[1]; } else F.dx = F.dy = 0; }
    const c = this.idx(F.tx, F.ty), s = this.soil[c]; if (this.rockAt(c)) { F.tx = F.cx; F.ty = F.cy; F.x = F.cx; F.y = F.cy; return; } const v = s ? 3.2 : 5, d = Math.abs(F.tx - F.x) + Math.abs(F.ty - F.y), go = Math.min(d, v * dt); if (d > 0) { F.x += Math.sign(F.tx - F.x) * go * Math.abs(F.dx); F.y += Math.sign(F.ty - F.y) * go * Math.abs(F.dy); if (s && d - go < .6) this.dug(c, s, F); if (d - go < 1e-6) { F.x = (F.tx + W) % W; F.y = F.ty; F.cx = F.tx = F.x; F.cy = F.ty = F.y; this.take(F, F.cx + F.cy * W, 0); } }
  }
  // ---------- rocks
  rocksStep(dt) {
    const P = this.P; for (const r of this.rocks) {
      if (r.st === 'gone') continue; const below = this.idx(r.cx, r.cy + 1), clear = below >= 0 && this.soil[below] === 0 && !this.rockAt(below);
      if (r.st === 'rest') { if (clear) { r.st = 'wobble'; r.t = r.kind === 'pot' ? R.potWobble : R.wobble; r.vy = 0; this.emit('wobble', { r }); } }
      else if (r.st === 'wobble' || r.st === 'held') {
        if (!clear) { r.st = 'rest'; r.held = 0; continue; } const under = Math.abs(P.x - r.cx) < .55 && Math.abs(P.y - r.cy - 1) < .55 && this.state !== 'caught';
        if (under && r.held < this.D.hold) { if (r.st !== 'held') { r.st = 'held'; this.emit('held', { r }); } r.held += dt; r.t = R.letGo; if (this.D.hold - r.held < 1 && !r.warn) { r.warn = 1; this.emit('strain', { r }); } }
        else { if (r.st === 'held') { r.st = 'wobble'; } r.t -= dt; if (r.t <= 0) { r.st = 'fall'; r.from = r.cy; this.emit('fall', { r }); } }
      } else if (r.st === 'fall') {
        r.vy = Math.min(R.fallMax, r.vy + R.gravity * dt); r.y += r.vy * dt; this.squash(r, .68, .8);
        while (r.y >= r.cy + 1) { r.cy++; } const b = this.idx(r.cx, r.cy + 1), stop = b < 0 || this.soil[b] !== 0 || this.rockAt(b); if (stop && r.y >= r.cy) { r.y = r.cy; const o = b >= 0 && this.rockAt(b); this.land(r); if (o && o.st === 'rest') this.emit('knock', { r: o }); }
      } else if (r.st === 'roll') {
        r.x += r.dir * R.roll * dt; this.squash(r, .75, .7); const c = Math.round(r.x); if (c !== r.cx || (r.x - r.cx) * r.dir > .0) { r.cx = c; const b = this.idx(c, r.cy + 1); if (Math.abs(r.x - c) < .2 && b >= 0 && this.soil[b] === 0 && !this.rockAt(b)) { r.x = c; r.st = 'fall'; r.vy = 2; continue; } const n = this.idx(c + r.dir, r.cy); if ((r.x - c) * r.dir >= 0 && (n < 0 || this.soil[n] !== 0 || this.rockAt(n))) { r.x = c; if (r.bounced) this.burst(r); else { r.bounced = 1; r.dir = -r.dir; this.emit('clack', { r }); const k = this.idx(c + r.dir, r.cy); if (k < 0 || this.soil[k]) this.burst(r); } } } r.t += dt; if (r.t > 6) this.burst(r);
      } else if (r.st === 'sit') { r.t -= dt; if (r.t <= 0) this.burst(r); }
    }
  }
  squash(r, wx, wy) {
    const P = this.P; for (const m of this.moles) if (!m.friend && m.st !== 'gone' && m.st !== 'away' && m.st !== 'float' && m.st !== 'flat' && Math.abs(m.x - r.x) < wx && Math.abs(m.y - r.y) < wy) { r.hit++; m.puff = 0; this.send(m, 'flat'); this.stats.crush++; }
    if (this.state === 'play' && P.inv <= 0 && !this.level.friend && Math.abs(P.x - r.x) < wx - .16 && P.y - r.y < wy && P.y - r.y > .1) this.caught('rock');
  }
  land(r) {
    this.emit('land', { r, n: r.cy - r.from }); this.noise(r.x, r.y, 8, 1); const x = r.cx, y = r.cy;
    if (r.kind === 'ammonite') { const run = d => { let n = 0; for (let i = 1; i < W; i++) { const c = this.idx(x + d * i, y); if (c < 0 || this.soil[c]) break; n++; } return n; }, a = run(1), b = run(-1); if (a || b) { r.st = 'roll'; r.t = 0; r.dir = a === b ? (this.P.x > x ? -1 : 1) : a > b ? 1 : -1; this.emit('roll', { r }); return; } }
    if (r.kind === 'sap') { for (let dy = -1; dy <= 1; dy++) for (let dx = -2; dx <= 2; dx++) { const c = this.idx(x + dx, y + dy); if (this.isOpen(c)) this.sap.set(c, R.sap); } this.emit('splat', { x, y }); }
    if (r.kind === 'ember') { this.emit('boom', { x, y }); for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy < 6) { const c = this.idx(x + dx, y + dy); if (c >= 0 && this.soil[c] && SOILS[this.soil[c]].dig) this.dug(c, this.soil[c], r); } const q = { ...r }; for (const m of this.moles) if (this.awake(m) && hyp(m.x - x, m.y - y) < 2.6) { r.hit++; this.send(m, 'flat'); this.stats.crush++; } if (this.P.inv <= 0 && this.state === 'play' && hyp(this.P.x - x, this.P.y - y) < 2.1) this.caught('boom'); }
    r.st = 'sit'; r.t = r.kind === 'ember' ? .05 : .5;
  }
  burst(r) {
    r.st = 'gone'; this.emit('burst', { r }); const n = r.hit; if (n) { this.add(R.crush[Math.min(6, n)], r.x, r.y, 'crush' + n); this.stats.best = Math.max(this.stats.best, n); this.emit('crush', { n, x: r.x, y: r.y }); if (n >= 2 && !this.keep) { this.keep = { c: this.freeNear(r.cx, r.cy), t: 11 }; this.emit('keepsake', { c: this.keep.c }); } }
    if (r.kind === 'geode') { let k = 0; for (let d = 1; d < 5 && k < 5; d++) for (let dx = -d; dx <= d && k < 5; dx++) for (let dy = -d; dy <= d && k < 5; dy++) { const c = this.idx(r.cx + dx, r.cy + dy); if (this.isOpen(c) && !this.beads.has(c) && Math.max(Math.abs(dx), Math.abs(dy)) === d) { this.beads.add(c); this.beadsAll++; k++; this.emit('spill', { c }); } } }
  }
  freeNear(x, y) { for (let d = 0; d < 6; d++) for (let dx = -d; dx <= d; dx++) for (let dy = -d; dy <= d; dy++) { const c = this.idx(x + dx, y + dy); if (this.isOpen(c) && !this.rockAt(c)) return c; } return x + y * W; }
  // ---------- soil that behaves: clay closes, gravel pours, bones shift, vents hiss, magma runs, sap dries
  groundStep(dt) {
    for (const [c, t] of this.squeeze) { if (this.occupied(c) || this.rocks.some(r => r.st === 'fall' && r.cx === c % W)) { this.squeeze.set(c, Math.max(t, 2.2)); continue; } const n = t - dt; if (n <= 0) { this.squeeze.delete(c); if (this.soil[c] === 0) { this.fill(c, S.clay); this.emit('squeeze', { c }); } } else { this.squeeze.set(c, n); if (t > 1.8 && n <= 1.8) this.emit('creak', { c }); } }
    this.pourT -= dt; if (this.pourT <= 0) { this.pourT = R.pour; for (let c = this.N - W - 1; c >= 0; c--) if (this.soil[c] === S.gravel) { const b = c + W; if (this.soil[b] === 0 && !this.prop[b] && !this.nook.has(b) && !this.occupied(b) && !this.occupied(c) && !this.rockAt(b, 0) && !this.beads.has(b) && !this.suns.has(b)) { this.fill(b, S.gravel); this.open(c, S.gravel); if (this.beads.has(c)) { this.beads.delete(c); this.beads.add(b); } this.emit('pour', { from: c, to: b }); } } }
    for (const g of this.gates) { g.t -= dt; if (g.t < 1.1 && !g.warned) { g.warned = 1; this.emit('gatewarn', { g }); } if (g.t <= 0) { const shut = g.side ? g.a : g.b, open = g.side ? g.b : g.a; if (shut.some(c => this.occupied(c) || this.rockAt(c, 0))) { g.t = .25; continue; } g.side ^= 1; g.t = g.every; g.warned = 0; for (const c of open) this.open(c, S.bone); for (const c of shut) this.fill(c, S.bone); this.emit('gate', { g, open, shut }); } }
    for (const v of this.vents) { v.t += dt; const k = v.t % v.every, was = v.on; v.on = k > v.every - 1 ? 2 : k > v.every - 1.9 ? 1 : 0; if (v.on !== was) this.emit(v.on === 2 ? 'steam' : v.on === 1 ? 'steamwarn' : 'steamend', { v }); if (v.on) { v.cells = []; for (let i = 1; i <= v.len; i++) { const c = this.idx(v.x + v.dx * i, v.y + v.dy * i); if (!this.isOpen(c) || this.rockAt(c)) break; v.cells.push(c); } if (v.on === 2) { const hit = a => v.cells.some(c => Math.abs(a.x - c % W) < .5 && Math.abs(a.y - (c / W | 0)) < .5); if (this.P.inv <= 0 && this.state === 'play' && hit(this.P)) this.caught('steam'); for (const m of this.moles) if (this.awake(m) && hit(m)) { m.st = 'daze'; m.t = 2.4; this.emit('daze', { m }); } } } }
    for (const [c, t] of this.sap) { if (t - dt <= 0) this.sap.delete(c); else this.sap.set(c, t - dt); }
    this.lavaT -= dt; if (this.lavaT <= 0 && this.pools.length) { this.lavaT = R.lavaStep; for (const p of this.pools) { if (p.vol <= 0) continue; const src = [...p.cells, ...(p.run || [])]; let moved = 0; for (const c of src) { if (p.vol <= 0) break; for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0]]) { const n = this.idx(c % W + dx, (c / W | 0) + dy); if (n >= 0 && this.soil[n] === 0 && !this.lava.has(n) && !this.prop[n] && !this.rockAt(n, 0) && p.vol > 0) { if (!p.on) { p.on = 1; this.emit('breach', { c: n }); } this.lava.set(n, R.lavaLife); (p.run ||= []).push(n); p.vol--; moved = 1; this.beads.delete(n) && this.emit('melt', { c: n }); this.emit('lava', { c: n }); if (dy) break; } } if (moved) break; } } }
    for (const [c, t] of this.lava) { const n = t - dt; if (n <= 0) { this.lava.delete(c); if (!this.occupied(c)) this.fill(c, S.basalt); this.emit('cool', { c }); for (const p of this.pools) if (p.run) p.run = p.run.filter(q => q !== c); } else { this.lava.set(c, n); const x = c % W, y = c / W | 0; for (const m of this.moles) if (this.awake(m) && Math.abs(m.x - x) < .6 && Math.abs(m.y - y) < .6) { this.send(m, 'float'); this.add(700, m.x, m.y, 'pop'); } if (this.P.inv <= 0 && this.state === 'play' && Math.abs(this.P.x - x) < .55 && Math.abs(this.P.y - y) < .55) this.caught('lava'); } }
    const pc = this.P.cx + this.P.cy * W; if (this.nook.has(pc) && this.state === 'play') { const t = this.nookT.get(pc); if (t > 0) { this.nookT.set(pc, t - dt); if (t - dt <= 0) this.emit('nookout', { c: pc }); } }
    if (this.keep && (this.keep.t -= dt) <= 0) { this.keep = null; this.emit('keepgone'); }
  }
  checks(dt) {
    const P = this.P; let alive = 0, away = 0; for (const m of this.moles) { if (m.st === 'away' || (m.st === 'float' && m.back < this.D.back)) away++; if (m.st !== 'gone' && m.st !== 'away' && m.st !== 'float' && m.st !== 'flat' && !m.friend) alive++; else continue; const d = hyp(m.x - P.x, m.y - P.y);
      if (this.state !== 'play' || P.inv > 0) continue; if (d < R.touch && !this.inNook(P.cx + P.cy * W)) { if (m.st === 'flee') { this.add(R.chain[Math.min(5, this.chainN++)], m.x, m.y, 'pop'); this.stats.chain = Math.max(this.stats.chain, this.chainN); this.stats.pops++; this.send(m, 'float'); } else if (m.st === 'hunt') { this.caught('mole', m); return; } }
      if (m.st === 'hunt') { if (d < 1.15) m.tag = .5; else if (m.tag > 0) { m.tag -= dt; if (d > 1.7) { m.tag = 0; if (!(this.nearT > this.t)) { this.nearT = this.t + 2.5; this.stats.near++; this.add(R.near, P.x, P.y, 'near'); this.emit('near', { m }); } } } } }
    if (this.alive !== alive) { if (alive === 1 && !away && this.alive > 1) this.emit('last'); this.alive = alive; } this.away = away;
    if (this.level.friend || this.level.lap) { this.clock -= dt; if (this.clock <= 0 || !this.beads.size) this.finish(this.beads.size ? 'time' : 'perfect'); return; }
    if (this.state === 'play') { if (!this.beads.size) this.finish('beads'); else if (!alive && !away && !this.moles.some(m => m.st !== 'gone')) { this.state = 'payout'; this.payT = R.payout; this.power = 0; this.emit('payout'); } }
    else { this.payT -= dt; if (this.payT <= 0 || !this.beads.size) this.finish('moles'); }
  }
  caught(by, m) { this.state = 'caught'; this.st = 1.7; this.stats.hits++; this.lives--; this.power = 0; this.emit('caught', { by, m, x: this.P.x, y: this.P.y, lives: this.lives }); }
  respawn() {
    if (this.lives <= 0) { this.state = 'done'; this.result = 'lost'; this.emit('over'); return; } const P = this.P, [x, y] = this.level.start; Object.assign(P, { x, y, cx: x, cy: y, tx: x, ty: y, dx: 0, dy: 0, want: null, wantT: 0, inv: 2, slide: 0, pumping: 0, back: 0 }); this.trail = [];
    let i = 0; for (const m of this.moles) if (m.st !== 'gone' && m.st !== 'away') { Object.assign(m, { x: m.hx, y: m.hy, cx: m.hx, cy: m.hy, tx: m.hx, ty: m.hy, dx: 0, dy: 0, st: 'wait', t: 1 + i++ * .8, puff: 0, lure: null, stuck: 0, heard: null }); const c = m.hx + m.hy * W; if (this.soil[c]) this.open(c, this.soil[c]); } this.lava.clear(); for (const p of this.pools) p.run = null; this.phase = 'chase'; this.phaseT = R.chase; this.state = 'ready'; this.st = R.ready; this.emit('respawn');
  }
  finish(how) { this.state = 'done'; this.result = 'won'; this.how = how; const t = Math.max(0, Math.round((this.level.par || 60) - this.stats.t)) * 20; this.timeBonus = this.level.friend || this.level.lap ? 0 : t; this.beadBonus = this.beads.size ? 0 : this.level.friend ? 10000 : 2000; this.score += this.timeBonus + this.beadBonus; this.emit('clear', { how }); }
  get stars() { return { clear: 1, beads: this.beads.size ? 0 : 1, double: this.stats.best >= 2 ? 1 : 0, clean: this.stats.hits === 0 && this.stats.t <= (this.level.par || 60) ? 1 : 0 }; }
}
