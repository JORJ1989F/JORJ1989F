// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Runs the order of things: waves, rests, mini bosses, bosses, zones, loops and the other modes.
import { TAU, wrapA } from './util.js';
import { PATTERNS, edge } from './patterns.js';
import { makeBoss } from './bosses.js';
const SCRIPT = ['intro', 0, 1, 2, 3, 4, 'rest', 'mini', 5, 6, 7, 'warn', 'boss', 'clear'];
export class Director {
  constructor(s, o) {
    s.dir = this; this.s = s; this.mode = o.mode || 'campaign'; this.loop = o.loop || 0; this.zone = o.zone || 0; this.i = o.step || 0; this.k = o.wave || 0; this.t = 0; this.wait = 0; this.queue = []; this.stage = ''; this.found = {}; this.waveName = ''; this.elapsed = o.elapsed || 0; this.pulseAlways = false; this.deathsAt = 0; this.maintain = 0;
    const L = s.data.CONFIG.loop; s.mod.speed = s.base.speed * (1 + L.speed * this.loop); s.mod.fire = s.base.fire * (1 + L.fire * this.loop); s.mod.count = s.base.count * (1 + L.count * this.loop);
    if (this.mode === 'score') this.left = 180; this.enterZone(this.zone, true); this.begin();
  }
  get z() { return this.s.data.ZONES[this.zone]; }
  pickKind() { const r = this.s.rng, m = this.mode === 'campaign' ? [['ice', 'ice', 'ice', 'slab', 'ice', 'geode'], ['crystal', 'ice', 'crystal', 'slab'], ['wreck', 'wreck', 'iron', 'wreck', 'slab'], ['ice', 'slab', 'ice', 'ember'], ['ember', 'ember', 'iron', 'ember', 'geode']][this.zone] : this.s.data.ENDLESS.kinds[this.zone]; return r.pick(m); }
  enterZone(z, first) {
    const s = this.s; this.zone = z; const e = this.z.env; s.flowOn = e.flow || 0; this.pulseAlways = !!e.pulse; s.pulseT = e.pulse ? 0.01 : 0; s.pulse = 0; if (e.pulse) { const f = s.focus(); s.well = { x: s.wx(f.x + 20), y: s.wy(f.y + 10) }; }
    for (let i = 0; i < s.fields.n; i++) s.fields.items[i].dead = true; s.fields.sweep();
    if (e.walls) this.addWalls(e.walls); if (e.prisms) for (let i = 0; i < e.prisms; i++) { const a = i / e.prisms * TAU; s.addField('prism', s.fc.x + Math.cos(a) * 22, s.fc.y + Math.sin(a) * 17, 1.5, 1e9); }
    if (e.gas) for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.6; s.addField('gas', s.fc.x + Math.cos(a) * 18, s.fc.y + Math.sin(a) * 12, 3.2, 30 + i * 5); }
    s.emit('zone', 0, 0, z, first ? 1 : 0, this.loop);
  }
  addWalls(n) { const s = this.s, f = s.focus(); let made = 0; for (let k = 0; k < 80 && made < n; k++) { const x = s.rng.range(-46, 46), y = s.rng.range(-28, 28); if (Math.hypot(x, y) < 12) continue; let ok = true; for (let i = 0; i < s.fields.n; i++) { const w = s.fields.items[i]; if (Math.hypot(s.dx(w.x - f.x - x), s.dy(w.y - f.y - y)) < 15) ok = false; } if (!ok) continue; const w = s.addField('wall', f.x + x, f.y + y, 1.15, 1e9); if (w) { w.vx *= 0.9; w.vy *= 0.9; w.w = s.rng.range(0.05, 0.16) * s.rng.sign(); w.len = s.rng.range(4, 6); made++; } } s.wallsOn = true; }
  threats() { const s = this.s; let n = 0; for (let i = 0; i < s.rocks.n; i++) { const r = s.rocks.items[i]; if (!r.dead && !r.comet) n += r.size > 2 ? 2 : r.size > 1 ? 1 : 0.5; } for (let i = 0; i < s.foes.n; i++) if (!s.foes.items[i].dead) n += 3; return n; }
  say(k) { this.s.emit('say', 0, 0, 0, k); }
  begin() {
    const s = this.s, m = this.mode; this.t = 0; s.gather = false; s.calm = false;
    if (m === 'campaign') {
      const st = SCRIPT[this.i]; this.stage = typeof st === 'number' ? 'wave' : st; s.emit('checkpoint');
      if (st === 'intro') { this.say(this.z.id + '.intro'); this.dur = 3.4; s.emit('title', 0, 0, 0, this.z.name, this.z.tag); }
      else if (typeof st === 'number') { this.startWave(this.z.waves[st]); this.say(this.z.id + '.w' + st); s.emit('wave', 0, 0, st, this.waveName); }
      else if (st === 'rest') { this.dur = s.cfg.zone.rest; s.calm = true; s.emit('rest'); this.say(this.z.id + '.rest'); if (this.z.id === 'outer') this.goldRock(); }
      else if (st === 'mini') { this.startMini(); }
      else if (st === 'warn') { for (let i = 0; i < s.foes.n; i++) s.hurtFoe(s.foes.items[i], 999, s.foes.items[i].x, s.foes.items[i].y); this.dur = s.cfg.zone.warn; s.calm = true; s.emit('bosswarn', 0, 0, 0, this.z.bossName, this.z.boss); this.say(this.z.id + '.warn'); }
      else if (st === 'boss') { this.trim(8); makeBoss(s, this.z.boss, this.z.bossName); this.say(this.z.id + '.boss'); }
      else if (st === 'clear') { this.dur = s.cfg.zone.clear; s.calm = true; s.stat.zones++; if (s.lives < s.cfg.maxLives) { s.lives++; s.emit('ship'); } s.emit('zoneclear', 0, 0, this.zone); this.say(this.z.id + '.clear'); }
    } else if (m === 'rush') {
      const n = this.i % 10; this.zone = Math.floor(n / 2); if (n % 2 === 0) { if (this.i > 0) this.enterZone(this.zone); this.stage = 'mini'; this.startMini(); } else { this.stage = 'boss'; s.emit('bosswarn', 0, 0, 0, this.z.bossName, this.z.boss); this.trim(4); s.later(2.4, () => makeBoss(s, this.z.boss, this.z.bossName)); } s.emit('checkpoint');
    } else { this.stage = 'wave'; this.startMix(); s.emit('checkpoint'); }
  }
  goldRock() { const s = this.s, p = edge(s, s.rng.range(0, TAU), 1), f = s.focus(), a = Math.atan2(s.dy(f.y - p.y), s.dx(f.x - p.x)) + 0.5, r = s.addRock(p.x, p.y, Math.cos(a) * 5, Math.sin(a) * 5, 1, 'iron'); if (r) { r.gold = 1; r.hp = 3; this.gold = r; this.goldId = r.uid; } }
  startWave(w) { this.queue = w.spawns.map(q => ({ t: q[0], p: q[1], o: q[2] })); this.waveT = w.t; this.waveName = w.name; }
  startMini() { const s = this.s, z = this.z, p = edge(s, s.rng.range(0, TAU), 3); this.trim(10); this.miniLive = true; const f = s.addFoe(z.mini, p.x, p.y); if (f) f.gadget = z.gadget; this.say(z.id + '.mini'); s.emit('mini', 0, 0, 0, z.mini); if (z.mini === 'stone') { for (let i = 0; i < 2; i++) s.addFoe('coremite', p.x + i * 3, p.y + 4); } }
  miniDown() { this.miniLive = false; this.say(this.z.id + '.minidown'); this.t = 0; }
  startMix() {
    const s = this.s, E = s.data.ENDLESS, k = this.k; let budget = 4 + k * 0.85 + (this.mode === 'score' ? 3 : 0); budget = Math.min(17, budget); this.queue = []; let t = 0, used = {};
    const x = E.extra[this.zone]; if (x && s.rng.chance(0.7)) this.queue.push({ t: 0, p: x[0], o: x[1] });
    let turn = s.rng.int(0, 1); while (budget > 1) { const L = (turn++ % 2 ? E.foes : E.rocks).filter(q => q[2] <= budget && !used[q[0] + (q[1].type || '')]); if (!L.length) break; const q = s.rng.pick(L); used[q[0] + (q[1].type || '')] = 1; budget -= q[2]; const o = { ...q[1] }; if (o.speed) o.speed *= 1 + Math.min(0.35, k * 0.012); if (s.rng.chance(0.2) && o.size === 2) o.size = 1; this.queue.push({ t, p: q[0], o }); t += s.rng.range(1.5, 3.4); }
    this.waveT = Math.max(11, t + 6); this.waveName = 'Wave ' + (k + 1); s.emit('wave', 0, 0, k, this.waveName);
  }
  trim(keep) { const s = this.s, f = s.focus(); let n = 0; for (let i = 0; i < s.rocks.n; i++) { const r = s.rocks.items[i]; if (r.dead) continue; const off = Math.abs(s.dx(r.x - f.x)) > s.viewW / 2 + 3 || Math.abs(s.dy(r.y - f.y)) > s.viewH / 2 + 3; if (off && n >= keep) r.dead = true; else n++; } }
  died() { this.deathsAt++; }
  secret(id, x, y) { const s = this.s; if (this.found[id] || this.z.id !== id) return; this.found[id] = 1; const f = s.focus(), a = s.rng.range(0, TAU); s.addPickup(f.x + Math.cos(a) * 6, f.y + Math.sin(a) * 6, 'log'); s.emit('secret', x, y); }
  gotLog() { this.s.stat.secrets++; this.s.emit('log', 0, 0, this.zone); }
  bossDown(b) { const s = this.s; for (const g of [this.z]) this.say(g.id + '.bossdown'); if (this.mode === 'campaign' && b.id === 'heart') { this.startEscape(); return; } this.t = 0; this.stage = 'after'; this.dur = 2.6; }
  startEscape() { const s = this.s, c = s.cfg.escape, f = s.focus(); s.pulseT = 0; s.pulse = 0; for (let i = 0; i < s.rocks.n; i++) s.rocks.items[i].dead = true; for (let i = 0; i < s.fields.n; i++) s.fields.items[i].dead = true; this.stage = 'escape'; this.t = 0; s.escape = { x: 0, len: c.length, front: c.start, last: f.x, next: 14, mid: 0, towed: 0, fx: f.x, krell: { p: 118, y: 0, on: 1 } }; for (const p of s.players) p.safe = Math.max(p.safe, 2.5); s.emit('escape'); this.say('escape.start'); }
  stepEscape(dt) { // outrun the collapse: the wall comes from behind, the lane opens ahead (+x)
    const s = this.s, e = s.escape, c = s.cfg.escape, f = s.focus(); e.x += s.dx(f.x - e.last); e.last = f.x; if (e.done) { e.after += dt; if (e.after > 3.4) { s.won = true; s.over = true; s.emit('won', 0, 0, e.towed); } return; }
    const v = Math.min(c.frontMax, c.front + this.t * 0.1) * Math.sqrt(s.spd) * (e.towed ? 0.94 : 1); e.front = Math.max(e.front + v * dt, e.x - 30); e.gap = e.x - e.front;
    for (const p of s.players) if (p.alive && p.safe <= 0 && s.dx(p.x - f.x) + e.gap < 0.5) { s.hurtPlayer(p, 'collapse'); e.front -= 16; }
    if (e.gap < 1) e.front = e.x - 18;
    while (e.next < e.x + 40 && e.next < e.len - 6) { e.mid += s.rng.range(-2.6, 2.6); e.mid = Math.max(-9, Math.min(9, e.mid)); const w = 5.6, X = f.x + (e.next - e.x); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const r = s.addRock(X + s.rng.range(-1, 1), e.mid + (e.y0 ?? (e.y0 = f.y)) + sd * (w + k * 4.4 + s.rng.range(0, 1.4)), s.rng.range(-0.6, 0.6), -sd * s.rng.range(0, 0.5), k ? 3 : 2, 'ember'); if (r) r.grace = 0; } if (s.rng.chance(0.35)) s.addRock(X, e.y0 + e.mid + s.rng.range(-3, 3), s.rng.range(-3, -1), 0, 2, s.rng.chance(0.3) ? 'geode' : 'ember'); e.next += 7.4; }
    for (let i = 0; i < s.rocks.n; i++) { const r = s.rocks.items[i]; if (!r.dead && r.t > 2 && s.dx(r.x - f.x) < -Math.min(26, e.gap + 2)) { r.dead = true; if (s.rng.chance(0.4)) s.emit('kill', r.x, r.y, 1.4, 'rock'); } }
    const k = e.krell; if (k.on) { k.wx = s.wx(f.x + k.p - e.x); k.wy = s.wy((e.y0 ?? f.y) + e.mid * 0 + k.y); if (Math.abs(k.p - e.x) < 34) { if (!k.seen) { k.seen = 1; k.y = e.mid + 1; this.say('escape.krell'); } for (const p of s.players) if (p.alive && Math.hypot(s.dx(p.x - k.wx), s.dy(p.y - k.wy)) < 3) { k.on = 0; e.towed = 1; s.addScore(25000, p.x, p.y, 'tow'); s.emit('towed', p.x, p.y, p.i); this.say('escape.tow'); } } if (e.x > k.p + 16) { k.on = 0; if (!e.towed) this.say('escape.left'); } }
    if (e.x > e.len) { e.done = true; e.after = 0; for (let i = 0; i < s.rocks.n; i++) { const r = s.rocks.items[i]; if (s.dx(r.x - f.x) > 4) r.dead = true; } for (const p of s.players) p.safe = 99; s.addScore(20000, f.x, f.y, 'num'); s.emit('lane'); }
  }
  step(dt) {
    const s = this.s; this.t += dt; this.elapsed += dt;
    if (this.mode === 'score') { this.left -= dt; if (this.left <= 0 && !s.over) { s.over = true; s.emit('over', 0, 0, 1); return; } }
    if (this.gold && (this.gold.uid !== this.goldId || this.gold.dead)) { if (this.gold.hp <= 0 || this.gold.uid !== this.goldId) this.secret('outer', this.gold.x, this.gold.y); this.gold.gold = 0; this.gold = null; }
    if (this.z.id === 'wreck') { const b = s.stat.bounce || 0; if (b !== this.bN) { this.bN = b; this.bT = (this.bT || []).filter(t => s.t - t < 5); this.bT.push(s.t); if (this.bT.length >= 3) this.secret('wreck', 0, 0); } }
    if (this.z.id === 'core' && this.stage === 'rest') for (const p of s.players) if (p.alive && p.still > 5) this.secret('core', p.x, p.y);
    this.maintain -= dt; if (this.maintain <= 0 && this.stage !== 'escape') { this.maintain = 1.2; const e = this.z.env; let g = 0, pr = 0, wl = 0; for (let i = 0; i < s.fields.n; i++) { const f = s.fields.items[i]; if (f.dead) continue; if (f.type === 'gas') g++; if (f.type === 'prism') pr++; if (f.type === 'wall') wl++; } if (e.gas && g < e.gas && !(s.boss && s.boss.id === 'lamp')) { const p = edge(s, s.rng.range(0, TAU), -3), q = s.focus(), a = Math.atan2(s.dy(q.y - p.y), s.dx(q.x - p.x)); const f = s.addField('gas', p.x, p.y, s.rng.range(2.6, 3.8), 24); if (f) { f.vx = Math.cos(a) * 1.3; f.vy = Math.sin(a) * 1.3; } } if (e.prisms && pr < 3) { const p = edge(s, s.rng.range(0, TAU), 4); s.addField('prism', p.x, p.y, 1.5, 1e9); } if (e.walls && wl < 4 && !s.boss) this.addWalls(1); }
    if (this.stage === 'escape') { this.stepEscape(dt); return; }
    if (this.stage === 'boss' || (this.stage === 'mini' && this.miniLive)) return;
    if (this.stage === 'mini') { if (this.t > 1.8) this.advance(); return; }
    if (this.stage === 'wave') {
      for (const q of this.queue) if (!q.done && this.t >= q.t) { q.done = 1; PATTERNS[q.p](s, q.o); }
      const all = this.queue.every(q => q.done), n = this.threats(); if (this.t > this.waveT) s.gather = true;
      if (all && ((this.t > this.waveT * 0.5 && n <= 2) || (this.t > this.waveT * 0.85 && n <= 12) || this.t > this.waveT * 1.2)) { s.stat.waves++; this.advance(); }
      return;
    }
    if (this.t > this.dur) this.advance();
  }
  advance() {
    const s = this.s;
    if (this.mode === 'campaign') { this.i++; if (this.i >= SCRIPT.length) { this.i = 0; if (this.zone < 4) this.enterZone(this.zone + 1); else { this.loop++; this.enterZone(0); } } }
    else if (this.mode === 'rush') { this.i++; if (this.i >= 10) { s.won = true; s.over = true; s.emit('over', 0, 0, 2); return; } }
    else if (this.stage === 'after' || this.stage === 'boss') { this.nextMixZone(); }
    else { this.k++; const E = s.data.ENDLESS; if (this.k % E.wavesPerZone === 0) { if (this.mode === 'endless' && (this.k / E.wavesPerZone) % E.bossEvery === 0) { this.stage = 'boss'; this.t = 0; s.emit('bosswarn', 0, 0, 0, this.z.bossName, this.z.boss); s.later(2.8, () => makeBoss(s, this.z.boss, this.z.bossName)); return; } this.nextMixZone(); } }
    this.begin();
  }
  nextMixZone() { const s = this.s; let z = this.zone; while (z === this.zone) z = s.rng.int(0, 4); if (this.mode === 'endless') { s.mod.speed = Math.min(s.base.speed * 1.5, s.mod.speed * 1.03); s.mod.fire = Math.min(s.base.fire * 1.8, s.mod.fire * 1.04); } this.enterZone(z); }
  snapshot() { const s = this.s, p = s.players; return { mode: this.mode, zone: this.zone, step: this.i, wave: this.k, loop: this.loop, score: s.score, lives: s.lives, difficulty: s.o.difficulty, players: p.length, cutter: p[0].weapon, level: p[0].level, contLeft: s.continues, usedContinue: s.usedContinue, elapsed: this.elapsed, seed: s.o.seed, oneCredit: s.o.oneCredit }; }
}
