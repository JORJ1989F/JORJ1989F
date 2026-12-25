// Ridge Runner Nine: the whole game simulation, independent of drawing and sound.
// Produced by Jack Orville Rose Jr
import { T, ENEMY, SHOT } from '../data/tuning.js';
import { ZONES, BOSSES, BOSS_ORDER } from '../data/zones.js';
import { RADIO, BARKS } from '../data/story.js';

const W = T.worldW, TAU = Math.PI * 2;
export const wrap = x => ((x % W) + W) % W;
export const dxw = (a, b) => { let d = (a - b) % W; if (d > W / 2) d -= W; else if (d < -W / 2) d += W; return d; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const sgn = v => v < 0 ? -1 : 1;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function groundAt(zi, x) {
  const g = ZONES[zi].ground; let h = g.base;
  for (let i = 0; i < g.k.length; i++) h += g.amp[i] * Math.sin(TAU * g.k[i] * x / W + i * 1.7 + zi);
  return h;
}

export class Sim {
  constructor(o) {
    this.o = o; this.mode = o.mode || 'campaign';
    this.diffName = o.difficulty || 'normal'; this.diff = T.difficulty[this.diffName];
    this.R = rng(o.seed || 12345); this.time = 0; this.ev = []; this.nextId = 1;
    this.zi = o.zone || 0; this.loop = o.loop || 0; this.state = 'play';
    this.enemies = []; this.pshots = []; this.eshots = []; this.shepherds = []; this.crates = []; this.columns = [];
    this.boss = null; this.ally = null; this.groups = [];
    this.stats = { kills: 0, byType: {}, catches: 0, delivered: 0, lost: 0, bursts: 0, crates: 0, maxChain: 0, bosses: [], deaths: 0, continues: o.continues || 0, cancelled: 0, zonesNoLoss: 0, zonesNoDeath: 0, zonesCleared: 0, time: 0, deflects: 0, secret: 0 };
    this.totalLost = 0; this.zoneLost = 0; this.zoneDeaths = 0;
    this.players = (o.players || [{}]).map((p, i) => this.makePlayer(p, i));
    this.crateT = this.rr(...T.crate.every) / this.diff.crate * 0.5;
    this.rollerT = 6; this.bossIdx = 0; this.timeLeft = this.mode === 'score' ? T.scoreAttackTime : 0;
    this.hitstop = 0; this.slow = 0; this.secretT = 0;
    this.startZone(true);
  }
  rr(a, b) { return a + (b - a) * this.R(); }
  pick(a) { return a[Math.floor(this.R() * a.length)]; }
  emit(t, d) { const e = d || {}; e.t = t; this.ev.push(e); }
  say(lines) { if (lines) for (const [who, line] of lines) this.emit('radio', { who, line }); }
  get zone() { return ZONES[this.zi]; }
  get speedMul() { return 1 + this.loop * T.loop.speedUp; }
  ground(x) { return groundAt(this.zi, x); }
  get ceil() { return this.zone.ceil; }

  makePlayer(p, i) {
    const L = T.loadouts[p.loadout || 'swift'], P = T.player;
    return { i, lo: L, loadout: p.loadout || 'swift', x: 0, y: 12 + i * 3, vx: 0, vy: 0, face: 1, turnT: 0, fireCd: 0, alive: true, out: false,
      lives: Math.max(0, P.lives + L.lives + this.diff.lives), power: 1, weapon: p.weapon || 'bolt', burst: P.burstStart + L.burst, burstProg: 0,
      inv: P.invuln, respawn: 0, shield: this.diff.shield, score: 0, chain: 0, chainT: 0, nextLife: P.extraLifeEvery, carry: [], bufRev: 0, bufBurst: 0, burstT: 0, hitR: P.bodyLen * P.hitFrac * 0.5, joined: true };
  }
  addPlayer(p) { const pl = this.makePlayer(p, this.players.length); const a = this.players[0]; pl.x = a.x; pl.y = clamp(a.y + 3, 6, this.ceil - 1); this.players.push(pl); this.emit('join', { i: pl.i }); return pl; }

  // ---------- zone flow ----------
  startZone(first) {
    this.enemies.length = 0; this.eshots.length = 0; this.crates.length = 0; this.columns.length = 0; this.groups.length = 0; this.boss = null; this.ally = null;
    this.zoneLost = 0; this.zoneDeaths = 0; this.shepherds.length = 0;
    const n = this.mode === 'bossrush' ? 4 : T.shepherd.count;
    for (let i = 0; i < n; i++) { const x = wrap((i + 0.5) * W / n + this.rr(-18, 18)); this.shepherds.push({ id: this.nextId++, x, y: this.ground(x), home: x, st: 'ground', vy: 0, wt: this.rr(0, 6), dir: 1, holder: null, claim: 0, fallFrom: 0 }); }
    for (const p of this.players) { p.carry.length = 0; if (first) { p.x = 0; } }
    this.dir = { phase: 'intro', t: 2.6, wave: 0, queue: [], waveT: 0, saidFirst: false, sweep: 0 };
    if (this.mode === 'bossrush') { this.dir.phase = 'rushGap'; this.dir.t = 2.5; }
    else this.say(RADIO[this.zi].start);
    if (this.loop > 0 && this.zi === 0 && this.mode !== 'bossrush') this.say(BARKS.loop);
    this.emit('zone', { zi: this.zi, loop: this.loop });
  }
  variant() { return this.loop === 0 ? 'day' : (this.loop % 2 ? 'night' : 'storm'); }
  aliveCount() { let n = 0; for (const e of this.enemies) if (e.counts) n++; return n; }
  queueWave(i) {
    const w = this.zone.waves[i % this.zone.waves.length], extra = this.mode === 'score' ? Math.floor(i / 8) : this.loop;
    this.dir.queue = w.map(([t, type, n]) => ({ t, type, n: Math.max(1, Math.round(n * this.diff.count * (this.players.length > 1 ? 1.3 : 1)) + (type === 'warden' ? 0 : extra)) }));
    this.dir.waveT = 0; this.emit('wave', { n: i + 1 });
    if (!this.dir.saidFirst && i === 1) { this.dir.saidFirst = true; this.say(RADIO[this.zi].first); }
  }
  stepDirector(dt) {
    const d = this.dir, z = this.zone; d.t -= dt;
    switch (d.phase) {
      case 'intro': if (d.t <= 0) { d.phase = 'wave'; d.wave = 0; this.queueWave(0); } break;
      case 'wave': {
        d.waveT += dt;
        for (const q of d.queue) if (!q.done && d.waveT >= q.t && this.aliveCount() < T.zone.maxAlive) { q.done = true; this.spawnGroup(q.type, q.n); }
        const allOut = d.queue.every(q => q.done);
        if ((allOut && this.aliveCount() === 0) || d.waveT > T.zone.waveCap) { d.phase = 'gap'; d.t = T.zone.waveGap; this.emit('waveClear', { n: d.wave + 1 }); }
        break;
      }
      case 'gap': if (d.t <= 0) {
        d.wave++;
        if (this.mode === 'score') { d.phase = 'wave'; this.queueWave(d.wave); }
        else if (d.wave === 5 && !d.miniDone) { d.phase = 'rest'; d.t = T.zone.rest; this.say(RADIO[this.zi].rest); this.dropCrate(); }
        else if (d.wave >= 8) { d.phase = 'bossWarn'; d.t = T.zone.bossWarn; this.say(RADIO[this.zi].boss); this.emit('bossWarn', { id: z.boss }); }
        else { d.phase = 'wave'; this.queueWave(d.wave); }
      } break;
      case 'rest': if (d.t <= 0) { d.phase = 'miniWarn'; d.t = 2.0; this.say(RADIO[this.zi].mini); this.emit('bossWarn', { id: z.mini, mini: true }); } break;
      case 'miniWarn': if (d.t <= 0) { d.phase = 'mini'; this.spawnBoss(z.mini); } break;
      case 'mini': if (!this.boss) { d.miniDone = true; d.phase = 'gap'; d.t = 2.5; d.wave = 4; this.dropCrate(); } break;
      case 'bossWarn': if (d.t <= 0) { d.phase = 'boss'; this.spawnBoss(z.boss); } break;
      case 'boss': if (!this.boss) {
        if (BOSSES[z.boss].final && this.mode === 'campaign') { d.phase = 'finale'; d.t = 14; this.releaseCaptives(); }
        else { d.phase = 'clear'; d.t = T.zone.clearHold; this.zoneClear(); }
      } break;
      case 'finale': {
        const falling = this.shepherds.some(s => s.st === 'falling' || s.st === 'carried');
        if (!falling || d.t <= 0) { for (const s of this.shepherds) if (s.st === 'falling' || s.st === 'carried') { s.st = 'ground'; s.y = this.ground(s.x); } for (const p of this.players) p.carry.length = 0; d.phase = 'clear'; d.t = T.zone.clearHold; this.zoneClear(); }
        break;
      }
      case 'clear': if (d.t <= 0) {
        if (this.mode === 'campaign' && this.zi === ZONES.length - 1) { this.state = 'won'; this.emit('won'); }
        else { this.zi++; if (this.zi >= ZONES.length) { this.zi = 0; this.loop++; } this.startZone(false); this.emit('autosave'); }
      } break;
      case 'rushGap': if (d.t <= 0) {
        if (this.bossIdx >= BOSS_ORDER.length) { this.state = 'won'; this.emit('won'); break; }
        const nz = Math.floor(this.bossIdx / 2); if (nz !== this.zi) { this.zi = nz; this.emit('zone', { zi: nz, loop: this.loop }); }
        this.emit('bossWarn', { id: BOSS_ORDER[this.bossIdx], mini: !!BOSSES[BOSS_ORDER[this.bossIdx]].mini }); d.phase = 'rushWarn'; d.t = 2.2;
      } break;
      case 'rushWarn': if (d.t <= 0) { d.phase = 'rush'; this.spawnBoss(BOSS_ORDER[this.bossIdx]); } break;
      case 'rush': if (!this.boss) { this.bossIdx++; d.phase = 'rushGap'; d.t = 3.5; this.dropCrate(); } break;
    }
    if (this.mode === 'score') { this.timeLeft -= dt; if (this.timeLeft <= 0 && this.state === 'play') { this.state = 'won'; this.emit('won'); } }
    // supply crates
    if (d.phase === 'wave' || d.phase === 'boss' || d.phase === 'mini' || d.phase === 'rush') {
      this.crateT -= dt; if (this.crateT <= 0) { this.crateT = this.rr(...T.crate.every) / this.diff.crate; this.dropCrate(); }
    }
    if (z.hazards && z.hazards.rollers && d.phase === 'wave') { this.rollerT -= dt; if (this.rollerT <= 0) { this.rollerT = z.hazards.rollers / this.speedMul; this.spawnRoller(); } }
  }
  zoneClear() {
    const safe = this.shepherds.filter(s => s.st !== 'lost').length;
    for (const p of this.players) if (!p.out) this.addScore(p, safe * T.score.zoneShepherd / this.players.length, false);
    this.stats.zonesCleared++; if (this.zoneLost === 0) this.stats.zonesNoLoss++; if (this.zoneDeaths === 0) this.stats.zonesNoDeath++;
    if (this.mode !== 'bossrush') this.say(RADIO[this.zi].clear);
    this.emit('zoneClear', { zi: this.zi, safe, total: this.shepherds.length, lost: this.zoneLost });
  }
  releaseCaptives() {
    const p = this.target(), n = Math.max(6, this.totalLost);
    for (let i = 0; i < n; i++) { const x = wrap(p.x + this.rr(-20, 20)); this.shepherds.push({ id: this.nextId++, x, y: this.ceil + this.rr(0, 16), home: x, st: 'falling', vy: -2.6, slow: true, wt: 0, dir: 1, holder: null, claim: 0, fallFrom: 0 }); }
    this.emit('captives', { n });
  }
  dropCrate() {
    const p = this.target(); if (!p) return;
    const kinds = T.crate.kinds.slice(); if (this.zone.burstCrates || (this.boss && this.boss.def.giveBurst)) kinds.push('burst', 'burst');
    this.crates.push({ id: this.nextId++, x: wrap(p.x + p.face * this.rr(10, 18)), y: this.ceil + 2, k: Math.floor(this.R() * kinds.length), kinds, t: 0, life: 26 });
    this.emit('crateDrop');
  }
  target(from) {
    let best = null, bd = 1e9;
    for (const p of this.players) if (p.alive && !p.out) { const d = from ? Math.abs(dxw(p.x, from.x)) : this.R(); if (d < bd) { bd = d; best = p; } }
    return best || this.players[0];
  }

  // ---------- spawning ----------
  spawnPos(type) {
    const p = this.target(), side = this.R() < 0.5 ? -1 : 1, x = wrap(p.x + side * this.rr(27, 40));
    let y = this.rr(8, this.ceil - 2);
    if (type === 'lobber') y = this.ceil - 2.5; if (type === 'burrower') y = this.ground(x) - 1.2;
    return { x, y: clamp(y, this.ground(x) + 3, this.ceil - 1) - (type === 'burrower' ? 99 : 0) };
  }
  spawnEnemy(type, x, y, extra) {
    const D = ENEMY[type];
    const e = Object.assign({ id: this.nextId++, type, x: wrap(x), y, vx: 0, vy: 0, hp: Math.max(1, Math.round(D.hp * (type === 'mine' || type === 'roller' ? 1 : this.diff.hp))), r: D.r, t: 0, think: this.R() * 0.12, st: 'seek', fireT: D.fire ? this.rr(0.6, 1.2) * D.fire / this.diff.fireRate : 0, spawnT: 0.6, flash: 0, face: 1, counts: type !== 'mine' && type !== 'roller', ph: this.R() * TAU, warn: 0 }, extra);
    this.enemies.push(e); return e;
  }
  spawnGroup(type, n) {
    this.emit('entry', { type });
    if (type === 'thresher') {
      const s = this.spawnPos(type), g = { cx: s.x, cy: clamp(s.y, 9, this.ceil - 7), ang: 0, n, alive: n, t: 0 }; this.groups.push(g);
      for (let i = 0; i < n; i++) this.spawnEnemy(type, s.x, s.y, { g, gi: i, st: 'ring' });
      return;
    }
    if (type === 'kite') {
      for (let i = 0; i < Math.ceil(n / 2); i++) { const s = this.spawnPos(type), g = { cx: s.x, cy: clamp(s.y, 8, this.ceil - 6), ang: this.rr(0, TAU), a: null, b: null, spin: this.R() < 0.5 ? -1 : 1 }; g.a = this.spawnEnemy(type, s.x, s.y, { g, gi: 0, st: 'pair' }); g.b = this.spawnEnemy(type, s.x, s.y, { g, gi: 1, st: 'pair' }); this.groups.push(g); }
      return;
    }
    for (let i = 0; i < n; i++) { const s = this.spawnPos(type); const e = this.spawnEnemy(type, s.x, type === 'burrower' ? this.ground(s.x) - 1.5 : s.y, { spawnT: 0.6 + i * 0.12 }); if (type === 'burrower') e.st = 'under'; if (type === 'lancer') e.st = 'line'; }
  }
  spawnRoller() { const p = this.target(), side = this.R() < 0.5 ? -1 : 1, x = wrap(p.x + side * 36); this.spawnEnemy('roller', x, this.ground(x) + 1.1, { vx: -side * ENEMY.roller.speed * this.speedMul, spawnT: 0, life: ENEMY.roller.life }); this.emit('roller'); }
  spawnBoss(id) {
    const def = BOSSES[id], p = this.target(), side = p.face;
    const pips = this.zoneLost, hp = def.hp * this.diff.hp * (1 + pips * T.shepherd.bossPip) * (this.players.length > 1 ? 1.5 : 1) * (1 + this.loop * 0.25);
    const x = wrap(p.x + side * 34);
    this.boss = { id, def, x, y: def.move === 'crawl' ? this.ground(x) : 13, vx: 0, vy: 0, hp, hpMax: hp, phase: 0, t: 0, pi: 0, wait: 1.6, warnT: 0, act: null, breakT: 0, side, sideT: 6, ang: 0, shield: 0, shieldT: def.shieldSwap || 0, ringRot: 0, beam: null, link: 0, flash: 0, pips, pp: def.parts.map(q => ({ x: 0, y: 0, r: q.r, weak: !!q.weak, shield: false })), spread: 1, dashT: 0 };
    this.layoutBoss(this.boss); this.emit('bossIn', { id, name: def.name });
  }

  // ---------- shooting ----------
  eshot(x, y, ang, kind, sp) { const S = SHOT[kind], v = S.speed * this.diff.shotSpeed * this.speedMul * (sp || 1); this.eshots.push({ x: wrap(x), y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, g: 0, r: S.r, kind, life: 7 }); }
  aimAng(x, y, p, kind) {
    let tx = dxw(p.x, x), ty = p.y - y;
    if (this.diff.lead) { const v = SHOT[kind].speed * this.diff.shotSpeed * this.speedMul, tt = Math.hypot(tx, ty) / v; tx += p.vx * tt * 0.8; ty += p.vy * tt * 0.8; }
    return Math.atan2(ty, tx);
  }
  lob(x, y, tx, ty, tf) { const g = SHOT.arc.g, ddx = dxw(tx, x); this.eshots.push({ x: wrap(x), y, vx: ddx / tf, vy: (ty - y) / tf + 0.5 * g * tf, g, r: SHOT.arc.r, kind: 'arc', life: tf + 1.5 }); }
  playerFire(p) {
    const Wp = T.weapons[p.weapon], n = Wp.count[p.power - 1], P = T.player;
    for (let i = 0; i < n; i++) {
      let a = 0, oy = 0;
      if (Wp.spread) a = (i - (n - 1) / 2) * Wp.spread; else oy = (i - (n - 1) / 2) * 0.55;
      const v = P.shotSpeed * Wp.speed;
      this.pshots.push({ x: wrap(p.x + p.face * 1.6), y: p.y + oy, vx: Math.cos(a) * v * p.face + p.vx * 0.3, vy: Math.sin(a) * v, dmg: Wp.dmg, pierce: Wp.pierce, life: Wp.life || P.shotLife, owner: p.i, kind: p.weapon, turn: Wp.turn || 0, seekT: 0, tgt: null, last: 0 });
    }
    p.fireCd = 1 / (P.fireRate * p.lo.fire * (Wp.rate || 1));
    this.emit('shot', { x: p.x, y: p.y, k: p.weapon, i: p.i });
  }

  // ---------- scoring ----------
  addScore(p, v, chain = true) {
    if (!p) return;
    const m = chain ? Math.min(T.chain.maxMult, 1 + Math.floor(p.chain / T.chain.perStep)) : 1;
    p.score += Math.round(v * m);
    while (p.score >= p.nextLife) { p.nextLife += T.player.extraLifeEvery; p.lives++; this.emit('extraLife', { i: p.i }); }
  }
  bumpChain(p) { if (!p) return; p.chain++; p.chainT = T.chain.breakAfter; if (p.chain > this.stats.maxChain) this.stats.maxChain = p.chain; }

  // ---------- main step ----------
  step(dt, inputs) {
    if (this.state !== 'play') return;
    this.time += dt; this.stats.time += dt;
    for (const p of this.players) this.stepPlayer(p, inputs[p.i] || {}, dt);
    this.stepDirector(dt);
    for (const g of this.groups) this.stepGroup(g, dt);
    for (const e of this.enemies) this.stepEnemy(e, dt);
    if (this.boss) this.stepBoss(this.boss, dt);
    if (this.ally) this.stepAlly(dt);
    this.stepShots(dt); this.stepShepherds(dt); this.stepCrates(dt); this.stepColumns(dt);
    this.enemies = this.enemies.filter(e => !e.dead); this.groups = this.groups.filter(g => !g.dead);
    if (this.players.every(p => p.out)) { this.state = 'over'; this.emit('over'); }
  }

  stepPlayer(p, inp, dt) {
    const P = T.player;
    if (p.out) return;
    if (!p.alive) { p.respawn -= dt; if (p.respawn <= 0) { if (p.lives < 0) { p.out = true; return; } p.alive = true; p.inv = P.invuln; p.vx = p.vy = 0; p.y = clamp(p.y, this.ground(p.x) + 4, this.ceil - 3); p.shield = this.diff.shield; this.emit('respawn', { i: p.i }); if (p.lives === 0) this.say([this.pick(BARKS.lowLives)]); } return; }
    if (inp.rev) p.bufRev = P.bufferTime; if (inp.burst) p.bufBurst = P.bufferTime;
    let mx = inp.mx || 0, my = inp.my || 0; const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    const sp = P.speed * p.lo.speed * (1 + this.loop * 0.05), tx = mx * sp, ty = my * sp;
    const ax = sp / (Math.abs(mx) > 0.05 ? P.accelTime : P.stopTime) * dt, ay = sp / (Math.abs(my) > 0.05 ? P.accelTime : P.stopTime) * dt;
    p.vx += clamp(tx - p.vx, -ax, ax); p.vy += clamp(ty - p.vy, -ay, ay);
    p.x = wrap(p.x + p.vx * dt); p.y += p.vy * dt;
    const g = this.ground(p.x) + 0.9; if (p.y < g) { p.y = g; if (p.vy < 0) p.vy = 0; } if (p.y > this.ceil) { p.y = this.ceil; if (p.vy > 0) p.vy = 0; }
    if (this.players.length > 1) { const o = this.players[1 - p.i]; if (o && o.alive && !o.out) { const d = dxw(p.x, o.x); if (Math.abs(d) > 34) { p.x = wrap(o.x + sgn(d) * 34); } } }
    // facing
    if (p.turnT > 0) p.turnT -= dt;
    if (p.bufRev > 0) { p.bufRev = 0; p.face = -p.face; p.turnT = P.turnTime; this.emit('turn', { i: p.i }); }
    else if (inp.autoTurn && !inp.fire && Math.abs(mx) > 0.35 && sgn(mx) !== p.face) { p.face = sgn(mx); p.turnT = P.turnTime; }
    // fire
    p.fireCd -= dt; if (inp.fire && p.fireCd <= 0 && p.turnT <= 0) this.playerFire(p);
    // storm burst
    if (p.bufBurst > 0) { p.bufBurst -= dt; if (p.burst > 0 && p.burstT <= 0) { p.bufBurst = 0; p.burst--; p.burstT = P.burstTime; this.stats.bursts++; this.emit('burst', { x: p.x, y: p.y, i: p.i }); this.say([this.pick(BARKS.burst)]); this.doBurst(p); } }
    if (p.burstT > 0) p.burstT -= dt;
    if (p.inv > 0) p.inv -= dt;
    if (p.chainT > 0) { p.chainT -= dt; if (p.chainT <= 0) { if (p.chain >= 5) this.emit('chainBreak', { i: p.i, n: p.chain }); p.chain = 0; } }
    // deliver carried shepherds when low over the ground
    if (p.carry.length && p.y < this.ground(p.x) + 2.4) {
      const s = p.carry.pop(); s.st = 'ground'; s.x = wrap(p.x + this.rr(-1, 1)); s.y = this.ground(s.x); s.home = s.x; this.stats.delivered++;
      this.addScore(p, T.score.deliver); this.emit('deliver', { x: s.x, y: s.y, i: p.i }); if (this.stats.delivered % 4 === 1) this.say([this.pick(BARKS.delivered)]);
      p.burstProg++; if (p.burstProg >= P.rescuePerBurst) { p.burstProg = 0; if (p.burst < P.burstMax) { p.burst++; this.emit('burstGain', { i: p.i }); } }
    }
    // secret: hover over the zone landmark for 5 s
    if (p.i === 0 && Math.abs(dxw(p.x, W * 0.37)) < 3 && p.y < this.ground(p.x) + 4 && this.stats.secret !== this.zi + 1 + this.loop * 10) { this.secretT += dt; if (this.secretT > 5) { this.stats.secret = this.zi + 1 + this.loop * 10; this.addScore(p, 5000, false); this.emit('secret', { zi: this.zi, x: p.x, y: p.y }); } } else if (p.i === 0) this.secretT = 0;
  }
  doBurst(p) {
    const R2 = T.player.burstR ** 2; let n = 0;
    this.eshots = this.eshots.filter(s => { const d = dxw(s.x, p.x); if (d * d + (s.y - p.y) ** 2 < R2) { n++; return false; } return true; });
    this.stats.cancelled += n; this.addScore(p, n * T.score.shotCancel, false);
    for (const e of this.enemies) { const d = dxw(e.x, p.x); if (d * d + (e.y - p.y) ** 2 < R2 && e.spawnT <= 0 && e.st !== 'under') this.hurt(e, T.player.burstDmg, p); }
    if (this.boss) { const b = this.boss, d = dxw(b.x, p.x); if (d * d + (b.y - p.y) ** 2 < R2 * 1.6) this.hurtBoss(b, T.player.burstDmg * 4, p); }
    this.columns.length = 0;
  }
  killPlayer(p, why) {
    if (!p.alive || p.inv > 0 || p.burstT > 0) return;
    if (p.shield > 0) { p.shield--; p.inv = 1.2; this.emit('shieldPop', { x: p.x, y: p.y, i: p.i }); return; }
    p.alive = false; p.lives--; p.respawn = T.player.respawn; p.power = Math.max(1, p.power - 1); p.chain = 0; this.stats.deaths++; this.zoneDeaths++;
    for (const s of p.carry) { s.st = 'falling'; s.vy = 0; s.fallFrom = 0; s.x = p.x; s.y = p.y - 1; } p.carry.length = 0;
    this.emit('playerDie', { x: p.x, y: p.y, i: p.i, why }); this.hitstop = Math.max(this.hitstop, T.hitstop.heavy);
  }

  // ---------- enemies ----------
  steer(e, tx, ty, sp, dt, k = 4) { const ddx = dxw(tx, e.x), ddy = ty - e.y, d = Math.hypot(ddx, ddy) || 1, s = Math.min(sp, d * 3); e.vx += (ddx / d * s - e.vx) * Math.min(1, k * dt); e.vy += (ddy / d * s - e.vy) * Math.min(1, k * dt); }
  move(e, dt, floor = 1.4) { e.x = wrap(e.x + e.vx * dt); e.y += e.vy * dt; const g = this.ground(e.x) + floor; if (e.y < g) e.y = g; if (e.y > this.ceil + 0.5 && e.st !== 'lift') e.y = this.ceil + 0.5; }
  stepGroup(g, dt) {
    const p = this.target({ x: g.cx }); g.t = (g.t || 0) + dt;
    if (g.n) { // thresher ring
      const sp = ENEMY.thresher.speed * this.speedMul, ddx = dxw(p.x, g.cx), ddy = p.y - g.cy, d = Math.hypot(ddx, ddy) || 1;
      g.cx = wrap(g.cx + ddx / d * sp * dt); g.cy = clamp(g.cy + ddy / d * sp * 0.6 * dt, 6, this.ceil - 3); g.ang += 1.5 * dt; g.rad = 4.3 + 1.9 * Math.cos(g.t * 1.5);
      if (g.alive <= 0) g.dead = true;
    } else { // kite pair
      const sp = ENEMY.kite.speed * this.speedMul, ddx = dxw(p.x, g.cx), ddy = p.y - g.cy, d = Math.hypot(ddx, ddy) || 1;
      if (d > 3) { g.cx = wrap(g.cx + ddx / d * sp * dt); g.cy = clamp(g.cy + ddy / d * sp * 0.7 * dt, 6, this.ceil - 3); }
      g.ang += 0.55 * g.spin * dt * (this.diff.behave ? 1.6 : 1);
      if ((!g.a || g.a.dead) && (!g.b || g.b.dead)) g.dead = true;
    }
  }
  stepEnemy(e, dt) {
    const D = ENEMY[e.type], sm = this.speedMul, p = this.target(e);
    e.t += dt; if (e.flash > 0) e.flash -= dt;
    if (e.spawnT > 0) { e.spawnT -= dt; return; }
    const pdx = dxw(p.x, e.x), pdy = p.y - e.y, pd = Math.hypot(pdx, pdy);
    const near = Math.abs(pdx) < 27;
    e.think -= dt; const think = e.think <= 0; if (think) e.think = 0.12;
    switch (e.type) {
      case 'gleaner': this.aiGleaner(e, dt, p, think, near); break;
      case 'skitter': {
        e.face = sgn(pdx); let dir = e.face;
        if (this.diff.behave && Math.sin(e.t * 1.3 + e.ph) > 0.8) dir = -dir;
        e.vx += (dir * D.speed * sm - e.vx) * Math.min(1, 3 * dt); const ty = p.y + Math.sin(e.t * 3 + e.ph) * 4.5; e.vy += ((ty - e.y) * 2.2 - e.vy) * Math.min(1, 4 * dt); this.move(e, dt);
        e.fireT -= dt; if (e.fireT <= 0 && Math.abs(pdy) < 1.6 && Math.abs(pdx) < 22 && Math.abs(pdx) > 5) { e.fireT = D.fire / this.diff.fireRate; this.eshot(e.x, e.y, e.face > 0 ? 0 : Math.PI, 'dart'); this.emit('eshot', { x: e.x, y: e.y, k: 'dart' }); }
        break;
      }
      case 'lobber': {
        const side = pdx > 0 ? -1 : 1; this.steer(e, p.x + side * 14, Math.min(this.ceil - 2.5, this.ground(e.x) + 15) + Math.sin(e.t * 1.4 + e.ph), D.speed * sm, dt, 2); this.move(e, dt);
        e.fireT -= dt; if (e.fireT <= 0 && near) { e.fireT = D.fire / this.diff.fireRate; const n = 2 + (this.loop > 0 || this.diff.behave ? 1 : 0); for (let i = 0; i < n; i++) this.lob(e.x, e.y, p.x + (i - (n - 1) / 2) * 4.5 + (this.diff.lead ? p.vx * 0.9 : 0), p.y, 1.5 + i * 0.12); this.emit('eshot', { x: e.x, y: e.y, k: 'arc' }); }
        break;
      }
      case 'shieldwing': {
        if (think) { let best = null, bd = 40; for (const o of this.enemies) if (o !== e && o.counts && o.type !== 'shieldwing' && !o.dead) { const d = Math.abs(dxw(o.x, e.x)) + Math.abs(o.y - e.y); if (d < bd) { bd = d; best = o; } } e.ward = best; }
        const side = sgn(pdx); if (!e.sface) e.sface = side;
        if (side !== e.sface) { e.flipT = (e.flipT || 0) + dt; if (e.flipT > D.flip * (this.diff.behave ? 0.55 : 1)) { e.sface = side; e.flipT = 0; } } else e.flipT = 0;
        if (e.ward && !e.ward.dead) this.steer(e, e.ward.x + side * 3.6, e.ward.y, D.speed * sm, dt, 5); else this.steer(e, p.x - side * 10, p.y + Math.sin(e.t * 2 + e.ph) * 3, D.speed * 0.7 * sm, dt, 3);
        this.move(e, dt); e.face = e.sface;
        e.fireT -= dt; if (e.fireT <= 0 && near && pd > 7) { e.fireT = D.fire / this.diff.fireRate; const a = this.aimAng(e.x, e.y, p, 'dart'); this.eshot(e.x, e.y, a - 0.12, 'dart'); this.eshot(e.x, e.y, a + 0.12, 'dart'); this.emit('eshot', { x: e.x, y: e.y, k: 'dart' }); }
        break;
      }
      case 'bramble': {
        this.steer(e, p.x, clamp(p.y + Math.sin(e.t * 0.9 + e.ph) * 5, 7, this.ceil - 3), D.speed * sm, dt, 1.5); this.move(e, dt);
        e.fireT -= dt; if (e.fireT <= 0 && near) { e.fireT = D.fire / this.diff.fireRate; let c = 0; for (const o of this.enemies) if (o.type === 'mine' && o.owner === e.id && !o.dead) c++; if (c < D.mines) { this.spawnEnemy('mine', e.x, e.y - 1, { owner: e.id, spawnT: 0.3, life: ENEMY.mine.life }); this.emit('mine', { x: e.x, y: e.y }); } }
        break;
      }
      case 'mine': {
        e.life -= dt; if (e.life <= 0) { e.dead = true; this.emit('fizz', { x: e.x, y: e.y }); break; }
        if (pd < 7.5) this.steer(e, p.x, p.y, D.speed * sm * (this.diff.behave ? 1.7 : 1), dt, 2); else { e.vx *= 1 - dt; e.vy = Math.sin(e.t * 2 + e.ph) * 0.4; }
        this.move(e, dt, 0.8); break;
      }
      case 'roller': { e.life -= dt; if (e.life <= 0) { e.dead = true; this.emit('fizz', { x: e.x, y: e.y }); break; } e.x = wrap(e.x + e.vx * dt); e.y = this.ground(e.x) + 1.1; break; }
      case 'thresher': {
        const g = e.g;
        if (e.st === 'ring' && g.alive > 2) { const a = g.ang + e.gi * TAU / g.n; this.steer(e, g.cx + Math.cos(a) * g.rad, g.cy + Math.sin(a) * g.rad, 22, dt, 9); this.move(e, dt); }
        else { e.st = 'loose'; e.vx += (sgn(pdx) * D.speed * 1.3 * sm - e.vx) * Math.min(1, 3 * dt); e.vy += ((p.y + Math.sin(e.t * 4 + e.ph) * 3 - e.y) * 2.5 - e.vy) * Math.min(1, 4 * dt); this.move(e, dt); }
        break;
      }
      case 'lancer': this.aiLancer(e, dt, p, pdx); break;
      case 'kite': {
        const g = e.g, other = e.gi ? g.a : g.b;
        if (other && !other.dead) { const s = e.gi ? -1 : 1, h = D.span / 2; this.steer(e, g.cx + Math.cos(g.ang) * h * s, g.cy + Math.sin(g.ang) * h * s, 20, dt, 8); this.move(e, dt); }
        else { e.st = 'loose'; this.steer(e, p.x, p.y, D.speed * 1.5 * sm, dt, 1.6); this.move(e, dt); }
        break;
      }
      case 'burrower': this.aiBurrower(e, dt, p, pdx); break;
      case 'warden': {
        const side = pdx > 0 ? -1 : 1; this.steer(e, p.x + side * 13, clamp(p.y * 0.4 + 8 + Math.sin(e.t + e.ph) * 2, 7, this.ceil - 4), D.speed * sm, dt, 1.5); this.move(e, dt);
        if (e.warn > 0) { e.warn -= dt; if (e.warn <= 0) { const n = 14; e.rot = (e.rot || 0) + 0.9; for (let k = 0; k < (this.diff.behave ? 2 : 1); k++) for (let i = 3; i < n; i++) this.eshot(e.x, e.y, e.rot + k * 0.22 + i * TAU / n, 'orb', 1 - k * 0.25); this.emit('eshot', { x: e.x, y: e.y, k: 'ring' }); } }
        else { e.fireT -= dt; if (e.fireT <= 0 && near) { e.fireT = D.fire / this.diff.fireRate; e.warn = T.boss.warn * this.diff.warn; this.emit('warn', { x: e.x, y: e.y }); } }
        break;
      }
    }
    // touching the player
    if (e.dead || e.st === 'under') return;
    for (const q of this.players) if (q.alive && !q.out) {
      const d = dxw(q.x, e.x), rr = e.r * 0.8 + q.hitR;
      if (d * d + (q.y - e.y) ** 2 < rr * rr) { if (q.inv <= 0 && q.burstT <= 0) { this.killPlayer(q, e.type); if (e.type === 'mine') { e.dead = true; this.emit('boom', { x: e.x, y: e.y, s: 1 }); } } }
    }
  }
  aiGleaner(e, dt, p, think, near) {
    const D = ENEMY.gleaner, sm = this.speedMul, S = T.shepherd;
    if (e.st === 'seek') {
      if (think && (!e.tg || e.tg.st !== 'ground' || e.tg.claim !== e.id)) { let best = null, bd = 1e9; for (const s of this.shepherds) if (s.st === 'ground' && (!s.claim || s.claim === e.id)) { const d = Math.abs(dxw(s.x, e.x)); if (d < bd) { bd = d; best = s; } } if (best) { best.claim = e.id; e.tg = best; } else { e.tg = null; e.st = 'prowl'; } }
      if (e.tg) {
        const s = e.tg, ddx = dxw(s.x, e.x), over = Math.abs(ddx) < 3.5;
        this.steer(e, s.x + Math.sin(e.t * 2 + e.ph) * (over ? 0 : 4), over ? s.y + 2.3 : Math.max(s.y + 8, 11) + Math.sin(e.t * 1.7 + e.ph) * 2, D.speed * sm, dt, 3); this.move(e, dt, 2.2);
        if (Math.abs(ddx) < 0.9 && e.y - s.y < 2.8) { e.st = 'grab'; e.gt = 0.65; e.vx = e.vy = 0; this.emit('grab', { x: e.x, y: e.y }); }
      }
    } else if (e.st === 'grab') {
      e.gt -= dt; if (!e.tg || e.tg.st !== 'ground') { e.st = 'seek'; e.tg = null; }
      else if (e.gt <= 0) { e.tg.st = 'held'; e.tg.holder = e; e.st = 'lift'; this.emit('taken', { x: e.x, y: e.y }); if (this.R() < 0.6) this.say([this.pick(BARKS.taken)]); }
    } else if (e.st === 'lift') {
      e.vx = Math.sin(e.t * 2 + e.ph) * 1.2; e.vy = S.liftSpeed * sm; e.x = wrap(e.x + e.vx * dt); e.y += e.vy * dt;
      const s = e.tg; s.x = e.x; s.y = e.y - 2.2;
      if (e.y > this.ceil + 2.5) { s.st = 'lost'; s.holder = null; this.loseShepherd(s); e.dead = true; }
    } else { // prowl: no one left to take
      this.steer(e, p.x + Math.cos(e.t * 0.8 + e.ph) * 12, clamp(p.y + Math.sin(e.t * 1.1 + e.ph) * 6, 6, this.ceil - 2), D.speed * sm, dt, 2); this.move(e, dt);
      if (think && this.shepherds.some(s => s.st === 'ground' && !s.claim)) e.st = 'seek';
    }
    if (e.st !== 'lift' && e.st !== 'grab') { e.fireT -= dt; if (e.fireT <= 0 && near) { e.fireT = D.fire / this.diff.fireRate; this.eshot(e.x, e.y, this.aimAng(e.x, e.y, p, 'orb'), 'orb'); this.emit('eshot', { x: e.x, y: e.y, k: 'orb' }); } }
  }
  loseShepherd(s) { this.zoneLost++; this.totalLost++; this.stats.lost++; this.emit('lost', { x: s.x, y: s.y }); if (this.R() < 0.7) this.say(BARKS.lost); if (this.boss) { this.boss.pips++; } }
  aiLancer(e, dt, p, pdx) {
    const D = ENEMY.lancer, sm = this.speedMul;
    if (e.st === 'line') { const side = pdx > 0 ? -1 : 1; e.face = -side; this.steer(e, p.x + side * 19, p.y, 12 * sm, dt, 4); this.move(e, dt); e.fireT -= dt; if (e.fireT <= 0 && Math.abs(Math.abs(pdx) - 19) < 5) { e.st = 'warn'; e.warn = T.boss.warn * this.diff.warn; e.vx = e.vy = 0; e.chainN = this.diff.behave ? 1 : 0; this.emit('warn', { x: e.x, y: e.y, line: 1 }); } }
    else if (e.st === 'warn') { e.warn -= dt; if (e.warn <= 0) { e.st = 'dash'; e.dt = 1.05; e.vx = e.face * D.speed * sm; this.emit('dash', { x: e.x, y: e.y }); } }
    else if (e.st === 'dash') { e.x = wrap(e.x + e.vx * dt); e.dt -= dt; if (e.dt <= 0) { e.vx = 0; if (e.chainN > 0) { e.chainN--; e.face = sgn(dxw(p.x, e.x)); e.st = 'warn'; e.warn = T.boss.warn * this.diff.warn * 0.8; e.y += clamp(p.y - e.y, -3, 3); this.emit('warn', { x: e.x, y: e.y, line: 1 }); } else { e.st = 'line'; e.fireT = D.fire / this.diff.fireRate; } } }
  }
  aiBurrower(e, dt, p, pdx) {
    const D = ENEMY.burrower, sm = this.speedMul, g = this.ground(e.x);
    if (e.st === 'under') { e.x = wrap(e.x + sgn(pdx) * Math.min(D.speed * sm, Math.abs(pdx) * 3) * dt); e.y = this.ground(e.x) - 1.5; e.ut = (e.ut || 0) + dt; if (Math.abs(pdx) < 2.5 || e.ut > 4.5) { e.st = 'warn'; e.warn = T.boss.warn * this.diff.warn; e.ut = 0; this.emit('warn', { x: e.x, y: g + 0.5, dust: 1 }); } }
    else if (e.st === 'warn') { e.warn -= dt; if (e.warn <= 0) { e.st = 'up'; e.upT = D.up; e.shots = 2; e.fireT = 0.3; this.emit('burst_up', { x: e.x, y: g }); } }
    else if (e.st === 'up') { e.y += (g + 1.7 - e.y) * Math.min(1, 12 * dt); e.upT -= dt; e.fireT -= dt; if (e.fireT <= 0 && e.shots > 0) { e.shots--; e.fireT = 0.8; const n = 5; for (let i = 0; i < n; i++) this.eshot(e.x, e.y + 0.6, Math.PI * (0.22 + 0.56 * (i + (e.shots ? 0 : 0.5)) / n), 'dart', 0.8); this.emit('eshot', { x: e.x, y: e.y, k: 'dart' }); } if (e.upT <= 0) { e.st = 'under'; this.emit('dig', { x: e.x, y: g }); } }
  }
  hurt(e, dmg, p) {
    if (e.dead || e.type === 'roller') return;
    e.hp -= dmg; e.flash = 0.08;
    if (e.hp > 0) { this.emit('hit', { x: e.x, y: e.y }); return; }
    e.dead = true; this.stats.kills++; this.stats.byType[e.type] = (this.stats.byType[e.type] || 0) + 1;
    if (e.g) { if (e.g.n) e.g.alive--; }
    if (e.type === 'gleaner' && e.tg) { const s = e.tg; s.claim = 0; if (s.st === 'held') { s.st = 'falling'; s.vy = 0; s.holder = null; s.fallFrom = s.y - this.ground(s.x); this.emit('dropped', { x: s.x, y: s.y }); } }
    if (p) { this.bumpChain(p); this.addScore(p, ENEMY[e.type].score); }
    if (this.diff.behave && e.counts && this.R() < 0.5) { const q = this.target(e); this.eshot(e.x, e.y, this.aimAng(e.x, e.y, q, 'orb'), 'orb', 1.1); }
    this.emit('kill', { x: e.x, y: e.y, type: e.type, r: e.r }); this.hitstop = Math.max(this.hitstop, e.type === 'warden' ? T.hitstop.heavy : T.hitstop.light);
    if (e.type === 'warden' && this.R() < 0.5) this.dropCrate();
  }

  // ---------- bosses ----------
  layoutBoss(b) {
    const def = b.def, P = def.parts;
    for (let i = 0; i < P.length; i++) {
      let ox = P[i].ox, oy = P[i].oy;
      if (def.move === 'twins' || def.move === 'pair') { const s = i ? 1 : -1, h = (b.link > 0 ? 7.5 : Math.abs(P[i].ox)) * b.spread; ox = Math.cos(b.ang) * h * s; oy = Math.sin(b.ang) * h * s; }
      else if (def.move === 'loom' && i > 0) { const a = b.ang + (i - 1) * TAU / 4; ox = Math.cos(a) * 7; oy = Math.sin(a) * 7; }
      else if (def.move === 'crawl') ox *= b.side >= 0 ? 1 : 1;
      b.pp[i].x = wrap(b.x + ox); b.pp[i].y = b.y + oy; b.pp[i].shield = !!def.shieldSwap && b.shield === i;
    }
  }
  stepBoss(b, dt) {
    const def = b.def, p = this.target(b), sm = this.speedMul; b.t += dt; if (b.flash > 0) b.flash -= dt;
    const pdx = dxw(p.x, b.x);
    // movement
    b.sideT -= dt; if (b.sideT <= 0) { b.sideT = this.rr(5, 8); b.side = -b.side; }
    const far = Math.abs(pdx) > T.boss.reengage; let tx = p.x - b.side * 15, ty = 13 + Math.sin(b.t * 0.7) * 4, sp = far ? T.boss.fastSpeed : 7;
    if (b.dashT > 0) { b.dashT -= dt; b.x = wrap(b.x + b.vx * dt); b.y = clamp(b.y + b.vy * dt, this.ground(b.x) + (def.move === 'crawl' ? 0 : 3), this.ceil - 1); }
    else {
      if (def.move === 'crawl') { tx = p.x - b.side * 11; b.vx += (clamp(dxw(tx, b.x) * 2, -sp, sp) - b.vx) * Math.min(1, 2 * dt); b.x = wrap(b.x + b.vx * dt); b.y = this.ground(b.x); }
      else {
        if (def.move === 'low') ty = this.ground(b.x) + 6 + Math.sin(b.t) * 1.2;
        if (def.move === 'duel') { tx = p.x - b.side * 16; ty = clamp(p.y + Math.sin(b.t * 1.3) * 5, 6, this.ceil - 2); sp = far ? 26 : 13; }
        if (def.move === 'loom') { tx = p.x - b.side * 6; ty = 11.5; sp = far ? T.boss.fastSpeed : 3; }
        ty = clamp(ty, this.ground(b.x) + def.r + 1, this.ceil - 2);
        const ddx = dxw(tx, b.x), ddy = ty - b.y; b.vx += (clamp(ddx * 1.5, -sp, sp) - b.vx) * Math.min(1, 2.5 * dt); b.vy += (clamp(ddy * 1.5, -sp, sp) - b.vy) * Math.min(1, 2.5 * dt); b.x = wrap(b.x + b.vx * dt); b.y += b.vy * dt;
      }
    }
    if (def.move === 'twins' || def.move === 'pair') b.ang += 0.45 * dt; if (def.move === 'loom') b.ang += (b.phase === 2 ? 0.9 : 0.5) * dt;
    if (def.shieldSwap) { b.shieldT -= dt; if (b.shieldT <= 0) { b.shieldT = def.shieldSwap * (this.diff.behave ? 0.7 : 1); b.shield = 1 - b.shield; this.emit('swap', { x: b.x, y: b.y }); } }
    this.layoutBoss(b);
    // phase break
    if (b.breakT > 0) { b.breakT -= dt; return; }
    // patterns
    const ph = def.phases[b.phase];
    if (b.act) this.runPattern(b, dt, p);
    else if (b.warnT > 0) { b.warnT -= dt; if (b.warnT <= 0) this.startPattern(b, p); }
    else { b.wait -= dt; if (b.wait <= 0) { b.next = ph.loop[b.pi % ph.loop.length]; b.pi++; b.warnT = T.boss.warn * this.diff.warn; const pre = b.next[0] === 'beam' ? this.preBeam(b, p, b.next[1]) : null; this.emit('bossTell', { x: b.x, y: b.y, name: b.next[0], pre }); } }
    // beam and link damage
    if (b.beam && b.beam.on) { const o = this.origin(b, 0), a = b.beam.ang; this.segHit(o.x, o.y, o.x + Math.cos(a) * 36, o.y + Math.sin(a) * 36, 0.45, 'beam'); }
    if (b.link > 0) { b.link -= dt; if (b.link < (b.linkLen - 0.5)) this.segHit(b.pp[0].x, b.pp[0].y, b.pp[0].x + dxw(b.pp[1].x, b.pp[0].x), b.pp[1].y, 0.4, 'link'); }
    // touching the boss
    for (const q of this.players) if (q.alive && !q.out) for (const part of b.pp) { const d = dxw(q.x, part.x), rr = part.r * 0.85 + q.hitR; if (d * d + (q.y - part.y) ** 2 < rr * rr) this.killPlayer(q, 'boss'); }
  }
  origin(b, from) { const i = from === undefined ? b.pp.findIndex(q => q.weak) : from; return b.pp[Math.max(0, Math.min(b.pp.length - 1, i < 0 ? 0 : i))]; }
  preBeam(b, p, o) { const org = this.origin(b, 0), a = Math.atan2(p.y - org.y, dxw(p.x, org.x)); b.beamA0 = a - o.sweep * 0.6; return { a0: b.beamA0, sweep: o.sweep }; }
  startPattern(b, p) {
    const [name, o, wait] = b.next; b.wait = wait / (this.diff.fireRate * 0.5 + 0.5); const org = this.origin(b, o.from), aim = this.aimAng(org.x, org.y, p, o.kind || 'orb');
    this.emit('bossFire', { x: org.x, y: org.y, name });
    switch (name) {
      case 'fan': for (let i = 0; i < o.n; i++) this.eshot(org.x, org.y, aim + (i - (o.n - 1) / 2) * o.spread / Math.max(1, o.n - 1) * 2, o.kind); break;
      case 'ring': { b.ringRot += 0.7; const off = (o.turn || 0) * TAU / o.n; const gapAt = Math.floor(this.R() * o.n); for (let i = 0; i < o.n; i++) { const k = (i - gapAt + o.n) % o.n; if (k < o.gap) continue; this.eshot(org.x, org.y, aim + off + i * TAU / o.n + TAU / o.n / 2, o.kind, 0.85); } break; }
      case 'lob': for (let i = 0; i < o.n; i++) this.lob(org.x, org.y + 1, p.x + (i - (o.n - 1) / 2) * 4.2 + this.rr(-1, 1), this.ground(p.x) + this.rr(0, 9), 1.5 + this.R() * 0.6); break;
      case 'spiral': b.act = { name, o, t: o.time, acc: 0, a: aim }; break;
      case 'beam': b.beam = { ang: b.beamA0, a0: b.beamA0, sweep: o.sweep, time: o.time, t: 0, on: true }; b.act = { name, o, t: o.time }; break;
      case 'link': b.link = o.time; b.linkLen = o.time; b.act = { name, o, t: o.time }; break;
      case 'dash': { const d = Math.hypot(dxw(p.x, b.x), p.y - b.y) || 1; b.vx = dxw(p.x, b.x) / d * o.speed; b.vy = b.def.move === 'crawl' ? 0 : (p.y - b.y) / d * o.speed; b.dashT = 0.8; break; }
      case 'summon': if (this.aliveCount() < 12) this.spawnGroup(o.type, o.n); break;
      case 'mines': for (let i = 0; i < o.n; i++) this.spawnEnemy('mine', org.x + this.rr(-3, 3), org.y + this.rr(-3, 3), { owner: -1, spawnT: 0.2, life: ENEMY.mine.life, vx: this.rr(-6, 6), vy: this.rr(-4, 4) }); break;
      case 'rollers': for (let i = 0; i < o.n; i++) { const s = i % 2 ? 1 : -1; this.spawnEnemy('roller', b.x + s * 3, this.ground(b.x) + 1.1, { vx: s * ENEMY.roller.speed * (1 + i * 0.15) * this.speedMul, spawnT: 0, life: 7 }); } this.emit('roller'); break;
      case 'columns': { const base = p.x + this.rr(-3, 3), safe = Math.floor(this.R() * o.n); for (let i = 0; i < o.n; i++) { if (i === safe) continue; this.columns.push({ x: wrap(base + (i - (o.n - 1) / 2) * 4.6), t: 0.95 * this.diff.warn + i * 0.05, on: 0.55, w: 3.0 }); } this.emit('columnsTell'); break; }
    }
  }
  runPattern(b, dt, p) {
    const a = b.act; a.t -= dt;
    if (a.name === 'spiral') { a.acc += dt; while (a.acc > 0.085) { a.acc -= 0.085; a.a += 0.21; const org = this.origin(b, a.o.from); for (let k = 0; k < a.o.arms; k++) this.eshot(org.x, org.y, a.a + k * TAU / a.o.arms, a.o.kind, 0.75); } }
    if (a.name === 'beam' && b.beam) { b.beam.t += dt; b.beam.ang = b.beam.a0 + b.beam.sweep * Math.min(1, b.beam.t / b.beam.time); }
    if (a.t <= 0) { if (a.name === 'beam') b.beam = null; b.act = null; }
  }
  segHit(x1, y1, x2, y2, w, why) {
    for (const q of this.players) if (q.alive && !q.out && q.inv <= 0) {
      const px = dxw(q.x, x1), py = q.y - y1, sx = x2 - x1, sy = y2 - y1, L = sx * sx + sy * sy || 1, u = clamp((px * sx + py * sy) / L, 0, 1), ex = px - sx * u, ey = py - sy * u;
      if (ex * ex + ey * ey < (w + q.hitR) ** 2) this.killPlayer(q, why);
    }
  }
  hurtBoss(b, dmg, p) {
    if (b.breakT > 0 || b.dead) return;
    b.hp -= dmg; b.flash = 0.06; const def = b.def, ph = def.phases[b.phase];
    if (b.hp <= 0) {
      b.dead = true; this.boss = null; this.eshots.length = 0; this.columns.length = 0; this.stats.bosses.push(b.id);
      for (const e of this.enemies) if (e.type === 'mine' || e.type === 'roller') e.dead = true;
      if (p) this.addScore(p, def.score, false);
      if (def.flees) { this.emit('flee', { x: b.x, y: b.y }); this.say(RADIO[this.zi].miniEnd); }
      else this.emit('bossDie', { x: b.x, y: b.y, id: b.id, final: !!def.final, mini: !!def.mini, parts: b.pp.map(q => ({ x: q.x, y: q.y, r: q.r })) });
      this.hitstop = def.mini ? T.hitstop.heavy : T.hitstop.finale; if (!def.mini) this.slow = T.hitstop.slowmo; this.ally = null;
      return;
    }
    if (b.hp / b.hpMax <= ph.until && b.phase < def.phases.length - 1) {
      b.phase++; b.breakT = T.boss.phaseBreak; b.pi = 0; b.wait = 0.6; b.act = null; b.beam = null; b.link = 0; b.warnT = 0;
      const n = this.eshots.length; this.eshots.length = 0; this.columns.length = 0; this.stats.cancelled += n;
      this.emit('phase', { x: b.x, y: b.y, phase: b.phase, id: b.id }); this.hitstop = T.hitstop.heavy;
      if (def.final && b.phase === 2) { this.say(RADIO[this.zi].phase3); const q = this.target(b); this.ally = { x: wrap(q.x - 30), y: q.y + 3, fireT: 0, face: 1 }; }
    }
  }
  stepAlly(dt) {
    const a = this.ally, p = this.target(), b = this.boss; if (!b) { this.ally = null; return; }
    const tx = p.x - p.face * 4, ty = clamp(p.y + 3.5, 6, this.ceil - 1), ddx = dxw(tx, a.x);
    a.x = wrap(a.x + clamp(ddx * 3, -20, 20) * dt); a.y += clamp((ty - a.y) * 3, -12, 12) * dt; a.face = sgn(dxw(b.x, a.x));
    a.fireT -= dt; if (a.fireT <= 0) { a.fireT = 0.22; const ang = Math.atan2(b.y - a.y, dxw(b.x, a.x)); this.pshots.push({ x: a.x, y: a.y, vx: Math.cos(ang) * 55, vy: Math.sin(ang) * 55, dmg: 0.6, pierce: 0, life: 0.8, owner: -1, kind: 'bolt', turn: 0, seekT: 0, tgt: null, last: 0 }); }
  }

  // ---------- shots ----------
  stepShots(dt) {
    const b = this.boss;
    for (const s of this.pshots) {
      s.life -= dt;
      if (s.turn) { s.seekT -= dt; if (s.seekT <= 0) { s.seekT = 0.1; let best = null, bd = 20; for (const e of this.enemies) if (!e.dead && e.spawnT <= 0 && e.st !== 'under' && e.type !== 'roller') { const d = Math.hypot(dxw(e.x, s.x), e.y - s.y); if (d < bd) { bd = d; best = e; } } if (!best && b) { const q = this.origin(b); best = q; } s.tgt = best; }
        if (s.tgt && !s.tgt.dead) { const want = Math.atan2(s.tgt.y - s.y, dxw(s.tgt.x, s.x)), cur = Math.atan2(s.vy, s.vx); let d = want - cur; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; const na = cur + clamp(d, -s.turn * dt, s.turn * dt), v = Math.hypot(s.vx, s.vy); s.vx = Math.cos(na) * v; s.vy = Math.sin(na) * v; } }
      s.x = wrap(s.x + s.vx * dt); s.y += s.vy * dt;
      if (s.y < this.ground(s.x)) { s.life = 0; this.emit('spark', { x: s.x, y: s.y, g: 1 }); continue; }
      const pl = s.owner >= 0 ? this.players[s.owner] : null;
      for (const e of this.enemies) {
        if (e.dead || e.spawnT > 0 || e.st === 'under' || e.id === s.last) continue;
        const d = dxw(e.x, s.x), rr = e.r + 0.25; if (d * d + (e.y - s.y) ** 2 > rr * rr) continue;
        if (e.type === 'roller') { s.life = 0; this.emit('deflect', { x: s.x, y: s.y }); break; }
        if (e.type === 'shieldwing' && s.vx * e.sface < 0) { s.life = 0; this.stats.deflects++; this.emit('deflect', { x: s.x, y: s.y }); break; }
        this.hurt(e, s.dmg, pl); if (pl) pl.chainT = T.chain.breakAfter;
        if (s.pierce > 0) { s.pierce--; s.last = e.id; } else { s.life = 0; break; }
      }
      if (s.life > 0 && b) for (const part of b.pp) {
        const d = dxw(part.x, s.x), rr = part.r + 0.25; if (d * d + (part.y - s.y) ** 2 > rr * rr) continue;
        s.life = 0;
        if (part.shield || b.breakT > 0) { this.emit('deflect', { x: s.x, y: s.y }); break; }
        this.hurtBoss(b, s.dmg * (part.weak ? 2 : 1), pl); if (pl) pl.chainT = T.chain.breakAfter; this.emit(part.weak ? 'hitWeak' : 'hit', { x: s.x, y: s.y }); break;
      }
    }
    this.pshots = this.pshots.filter(s => s.life > 0);
    for (const s of this.eshots) {
      s.life -= dt; s.vy -= s.g * dt; s.x = wrap(s.x + s.vx * dt); s.y += s.vy * dt;
      if (s.y < this.ground(s.x) - 0.2 || s.y > this.ceil + 14) { s.life = 0; if (s.g) this.emit('spark', { x: s.x, y: s.y, g: 1 }); continue; }
      for (const q of this.players) if (q.alive && !q.out) { const d = dxw(q.x, s.x), rr = s.r + q.hitR; if (d * d + (q.y - s.y) ** 2 < rr * rr) { if (q.inv <= 0 && q.burstT <= 0) this.killPlayer(q, 'shot'); s.life = 0; break; } }
    }
    this.eshots = this.eshots.filter(s => s.life > 0);
  }
  stepShepherds(dt) {
    const S = T.shepherd;
    for (const s of this.shepherds) {
      if (s.st === 'ground') { s.wt -= dt; if (s.wt <= 0) { s.wt = this.rr(2, 6); s.dir = this.R() < 0.4 ? 0 : (dxw(s.home, s.x) > 0 ? 1 : -1) * (this.R() < 0.8 ? 1 : -1); } if (!s.claim || true) { s.x = wrap(s.x + s.dir * S.walk * dt); s.y = this.ground(s.x); } }
      else if (s.st === 'falling') {
        s.vy = Math.max(-(s.slow ? 2.8 : S.fall), s.vy - S.gravity * dt); s.y += s.vy * dt;
        for (const p of this.players) if (p.alive && !p.out && p.carry.length < p.lo.carry + 1) { const d = dxw(p.x, s.x); if (d * d + (p.y - 0.6 - s.y) ** 2 < T.player.catchR ** 2) { s.st = 'carried'; s.holder = p; p.carry.push(s); this.stats.catches++; this.bumpChain(p); this.addScore(p, T.score.catch); this.emit('catch', { x: s.x, y: s.y, i: p.i }); if (this.stats.catches % 3 === 1) this.say([this.pick(BARKS.caught)]); break; } }
        if (s.st === 'falling' && s.y <= this.ground(s.x)) { s.y = this.ground(s.x); if (s.slow || s.fallFrom <= S.safeDrop) { s.st = 'ground'; s.home = s.x; this.emit('landed', { x: s.x, y: s.y }); } else { s.st = 'lost'; this.loseShepherd(s); } }
      } else if (s.st === 'carried') { const p = s.holder, k = p.carry.indexOf(s); s.x = p.x; s.y = p.y - 1.5 - k * 0.9; }
    }
  }
  stepCrates(dt) {
    for (const c of this.crates) {
      c.t += dt; c.life -= dt; const floor = this.ground(c.x) + 3; if (c.y > floor) c.y = Math.max(floor, c.y - T.crate.fall * dt * (c.y > this.ceil - 4 ? 4 : 1));
      c.k = Math.floor(c.t / T.crate.cycle) % c.kinds.length;
      for (const p of this.players) if (p.alive && !p.out) { const d = dxw(p.x, c.x); if (d * d + (p.y - c.y) ** 2 < 2.2 * 2.2) { c.life = 0; this.collect(p, c.kinds[c.k], c); break; } }
    }
    this.crates = this.crates.filter(c => c.life > 0);
  }
  collect(p, kind, c) {
    this.stats.crates++; this.addScore(p, T.score.crate, false);
    if (kind === 'burst') { if (p.burst < T.player.burstMax) p.burst++; }
    else if (kind === 'power' || kind === p.weapon) { if (p.power < T.player.maxPower) p.power++; else this.addScore(p, 2000, false); }
    else { p.weapon = kind; }
    this.emit('collect', { x: c.x, y: c.y, kind, i: p.i });
  }
  stepColumns(dt) {
    for (const c of this.columns) {
      c.t -= dt; if (c.t <= 0 && !c.fired) { c.fired = true; this.emit('column', { x: c.x }); }
      if (c.t <= 0) { c.on -= dt; for (const q of this.players) if (q.alive && !q.out && Math.abs(dxw(q.x, c.x)) < c.w / 2 + q.hitR) this.killPlayer(q, 'column'); }
    }
    this.columns = this.columns.filter(c => c.on > 0);
  }
  totalScore() { return this.players.reduce((a, p) => a + p.score, 0); }
}
