// Foundry Nine: the simulation. No drawing in here, so it can run headless for tests.
// Produced by Jack Orville Rose Jr.
import { Rng, hash, clamp, angDiff, turnTo } from '../core/rng.js';
import { makeRoom, blocksShot, nearDoor } from './rooms.js';
import { enemyStep, spawnEnemy } from './enemies.js';
import { makeBoss, bossStep } from './bosses.js';

const mkShots = n => Array.from({ length: n }, () => ({ on: false, x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, av: 0, life: 0, dmg: 1, pierce: 0, home: 0, own: 0, r: .1, ally: false, last: null, kind: '' }));

export class World {
  constructor(D, run, spec) {
    this.D = D; this.B = D.balance; this.run = run; this.df = this.B.difficulty[run.diff]; this.spec = spec;
    this.zone = D.zones[spec.zi]; this.zi = spec.zi; this.kind = spec.kind || 'wave'; this.tier = spec.tier || 0;
    this.room = spec.room || makeRoom({ ...spec, zone: this.zone });
    this.rng = new Rng(hash(spec.seed, 'sim')); this.ev = []; this.t = 0; this.phase = 'play';
    this.shots = mkShots(200); this.eshots = mkShots(520); this.enemies = []; this.tele = []; this.lasers = []; this.puddles = []; this.pickups = []; this.lobs = [];
    this.sphere = null; this.boss = null; this.needle = 0; this.cleared = false; this.clearT = 0; this.pot = 0; this.potRate = 0; this.hits = 0; this.kills = 0; this.chain = run.chain || 0; this.chainT = 2;
    this.override = 0; this.rockT = 2; this.waveI = 0; this.waveT = .6; this.exit = null; this.thinkI = 0; this.secretHp = 6; this.potMul = 1; this.fieldT = 0;
    const R = this.room, e = R.exits.find(q => q.side === R.entry); this.entry = e; this.closeDoor(e); if (this.kind === 'boss' || this.kind === 'mini') for (const q of R.exits) this.closeDoor(q);
    this.crateHp = new Map(); this.dist = new Int16Array(R.W * R.H); this.fdist = new Int16Array(R.W * R.H); this.queue = new Int32Array(R.W * R.H);
    this.players = run.players.map((p, i) => ({ i, save: p, x: e.x - e.nx * 1.6 + (run.players.length > 1 ? (i - .5) * .9 * (e.nz ? 1 : 0) : 0), z: e.z - e.nz * 1.6 + (run.players.length > 1 ? (i - .5) * .9 * (e.nx ? 1 : 0) : 0), px: 0, pz: 0, vx: 0, vz: 0, face: Math.atan2(-e.nz, -e.nx), cd: 0, dodge: 0, dodgeCd: 0, dx: 0, dz: 0, inv: 1.2, down: 0, moving: 0, seams: p.seams ?? this.df.seams, fired: 0, shotT: 9, hitT: 9, wantDodge: 0 }));
    for (const p of this.players) { p.px = p.x; p.pz = p.z; }
    this.waves = this.buildWaves(); this.totalFoes = this.waves.flat().reduce((a, b) => a + b[1], 0);
    this.bellTime = Math.max(this.B.bell.min, (this.B.bell.base + this.totalFoes * this.B.bell.perEnemy - Math.min(8, this.tier * .5))) * this.df.bell * (run.early ? .7 : 1); run.early = false;
    if (this.kind === 'rest') { this.cleared = true; this.setupRest(); }
    if (spec.boss) { this.boss = makeBoss(this, spec.boss); this.say('boss'); }
    if (run.mode === 'rush' && this.kind === 'wave') this.bellTime *= .8;
    this.field();
  }
  // ---------- set up
  buildWaves() {
    if (this.kind !== 'wave' && this.kind !== 'plain') return [];
    const w = JSON.parse(JSON.stringify(this.spec.waves || [])); const mod = this.spec.mod; const n = this.run.players.length;
    const add = k => { for (let i = 0; i < k; i++) { const g = this.rng.pick(w), e = this.rng.pick(g); if (e[0] !== 'fitter' && e[0] !== 'switchman') e[1]++; else g[0][1]++; } };
    if (mod === 'rich') { add(2); this.potMul = 1.6; } if (mod === 'crib') add(1); if (mod === 'quiet') { for (const g of w) for (const e of g) e[1] = Math.max(1, Math.round(e[1] * .6)); this.potMul = .4; }
    add(Math.floor(this.tier * .8) + (n > 1 ? 2 : 0)); return w;
  }
  setupRest() {
    const R = this.room, pool = this.rng.shuffle(['rivet', 'fan', 'slug', 'seeker']).slice(0, 2).concat(this.rng.pick(['boots', 'seam', 'life']));
    pool.forEach((k, i) => this.pickups.push({ k, x: R.W / 2 + (i - 1) * 3, z: R.H / 2 - .5, life: 1e9, choice: true, t: 0 }));
  }
  closeDoor(e) { e.open = false; this.doorCells(e, 8); }
  openDoor(e) { if (e.open) return; e.open = true; this.doorCells(e, 0); this.ev.push({ k: 'door', x: e.x, z: e.z }); }
  doorCells(e, c) { const R = this.room, x = Math.floor(e.x), z = Math.floor(e.z); for (let a = -1; a <= 1; a++) R.grid[(z + (e.nx ? a : 0)) * R.W + x + (e.nz ? a : 0)] = c; }
  // ---------- map queries
  cell(x, z) { const R = this.room, a = Math.floor(x), b = Math.floor(z); return a < 0 || b < 0 || a >= R.W || b >= R.H ? -1 : R.grid[b * R.W + a]; }
  floorAt(x, z) { const R = this.room, a = Math.floor(x), b = Math.floor(z); return a < 0 || b < 0 || a >= R.W || b >= R.H ? 0 : R.floor[b * R.W + a]; }
  slagState(code) { const s = this.B.hazards.slag, T = s.hot + s.warn + s.cool, t = (this.t + (code === 6 ? T / 2 : 0) + s.hot * .5) % T; return t < s.hot ? 'hot' : t < s.hot + s.cool ? 'cool' : 'warn'; }
  isHot(x, z) { const f = this.floorAt(x, z); return (f === 5 || f === 6) && this.slagState(f) === 'hot'; }
  los(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / .3); for (let i = 1; i < n; i++) { const g = this.cell(ax + (bx - ax) * i / n, az + (bz - az) * i / n); if (g < 0 || blocksShot(g)) return false; } return true; }
  ray(x, z, a, max = 40, thru = false) { const dx = Math.cos(a) * .1, dz = Math.sin(a) * .1; let l = 0; while (l < max) { x += dx; z += dz; l += .1; const g = this.cell(x, z); if (g < 0 || (!thru && blocksShot(g))) break; } return l; }
  collide(o, r, fly = false) {
    const R = this.room; let hit = false;
    for (let pass = 0; pass < 2; pass++) {
      const x0 = Math.floor(o.x - r), x1 = Math.floor(o.x + r), z0 = Math.floor(o.z - r), z1 = Math.floor(o.z + r);
      for (let b = z0; b <= z1; b++) for (let a = x0; a <= x1; a++) {
        let g = a < 0 || b < 0 || a >= R.W || b >= R.H ? (this.outOK(a, b, o) ? 0 : 1) : R.grid[b * R.W + a];
        if (!g || (fly && g === 3)) continue;
        const nx = clamp(o.x, a, a + 1), nz = clamp(o.z, b, b + 1), dx = o.x - nx, dz = o.z - nz, d = dx * dx + dz * dz;
        if (d >= r * r) continue; hit = true;
        if (d > 1e-9) { const l = Math.sqrt(d), k = (r - l) / l; o.x += dx * k; o.z += dz * k; }
        else { const l = o.x - a, rr = a + 1 - o.x, u = o.z - b, dn = b + 1 - o.z, m = Math.min(l, rr, u, dn); if (m === l) o.x = a - r; else if (m === rr) o.x = a + 1 + r; else if (m === u) o.z = b - r; else o.z = b + 1 + r; }
      }
    } return hit;
  }
  outOK(a, b, o) { if (o.i === undefined) return false; for (const e of this.room.exits) if (e.open && (e.nx ? Math.abs(b + .5 - e.z) < 1.6 && Math.sign(a - this.room.W / 2) === e.nx : Math.abs(a + .5 - e.x) < 1.6 && Math.sign(b - this.room.H / 2) === e.nz)) return true; return false; }
  bfs(out, seeds) {
    const R = this.room, q = this.queue; out.fill(9999); let h = 0, t = 0;
    for (const s of seeds) { const i = clamp(Math.floor(s.z), 0, R.H - 1) * R.W + clamp(Math.floor(s.x), 0, R.W - 1); if (out[i] === 9999) { out[i] = 0; q[t++] = i; } }
    while (h < t) { const i = q[h++], d = out[i] + 1, x = i % R.W; for (const [n, ok] of [[i + 1, x < R.W - 1], [i - 1, x > 0], [i + R.W, true], [i - R.W, true]]) if (ok && n >= 0 && n < R.grid.length && out[n] === 9999 && R.grid[n] === 0) { const f = R.floor[n]; if ((f === 5 || f === 6) && this.slagState(f) !== 'cool') continue; out[n] = d; q[t++] = n; } }
  }
  field() { const live = this.players.filter(p => !p.down); this.bfs(this.dist, live.length ? live : this.players); }
  flow(x, z, away = false) { // direction toward the nearest player, by walking distance
    const R = this.room, a = Math.floor(x), b = Math.floor(z); if (a < 0 || b < 0 || a >= R.W || b >= R.H) return null; const D = this.dist; let bd = away ? -1 : D[b * R.W + a], bx = 0, bz = 0, found = false;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz) continue; const c = a + dx, d = b + dz; if (c < 0 || d < 0 || c >= R.W || d >= R.H) continue; const i = d * R.W + c; if (R.grid[i] || D[i] === 9999) continue; if (dx && dz && (R.grid[b * R.W + c] || R.grid[d * R.W + a])) continue; const v = D[i] + (dx && dz ? .4 : 0); if (away ? v > bd : v < bd) { bd = v; bx = c + .5 - x; bz = d + .5 - z; found = true; } }
    if (!found) return null; const l = Math.hypot(bx, bz) || 1; return [bx / l, bz / l];
  }
  nearest(x, z) { let b = null, bd = 1e9; for (const p of this.players) if (!p.down) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; b = p; } } return b || this.players[0]; }
  foes() { return this.boss && !this.boss.dead ? (this.boss.parts ? this.enemies.concat(this.boss.parts.filter(p => p.hp > 0)) : this.enemies.concat(this.boss)) : this.enemies; }
  say(kind) { this.ev.push({ k: 'say', kind, n: this.rng.i(0, 9) }); }
  // ---------- shots
  eshot(x, z, a, spd, o = {}) { const s = this.eshots.find(q => !q.on); if (!s) return null; Object.assign(s, { on: true, x, z, px: x, pz: z, av: 0, life: 9, r: .13, ally: false, kind: '', own: o.own || 0, dmg: 1, ...o }); const v = spd * this.df.shot; s.vx = Math.cos(a) * v; s.vz = Math.sin(a) * v; return s; }
  fire(p) {
    const T = this.B.tools[p.save.tool], L = T.levels[p.save.lvl]; p.cd = 1 / L.rate; let a = p.face;
    const as = this.run.assist ?? this.B.player.aimAssist; if (as) { let bs = as, ba = null; for (const e of this.foes()) { if (e.enter > 0) continue; const d = Math.hypot(e.x - p.x, e.z - p.z); if (d > T.range) continue; const w = Math.atan2(e.z - p.z, e.x - p.x), df = Math.abs(angDiff(a, w)); if (df < Math.max(bs, 0) && this.los(p.x, p.z, e.x, e.z)) { bs = df; ba = w; } } if (ba !== null) a = ba; }
    const ox = p.x + Math.cos(p.face) * .42, oz = p.z + Math.sin(p.face) * .42;
    for (let i = 0; i < L.n; i++) { const s = this.shots.find(q => !q.on); if (!s) break; const b = a + (L.n > 1 ? (i / (L.n - 1) - .5) * L.arc : 0); Object.assign(s, { on: true, x: ox, z: oz, px: ox, pz: oz, vx: Math.cos(b) * T.spd, vz: Math.sin(b) * T.spd, av: 0, life: T.range / T.spd, dmg: L.dmg, pierce: L.pierce || 0, home: L.home || 0, own: p.i, r: p.save.tool === 'slug' ? .2 : .13, ally: true, last: null, kind: p.save.tool }); }
    p.shotT = 0; this.run.stats.shots = (this.run.stats.shots || 0) + 1; this.ev.push({ k: 'shot', x: ox, z: oz, a: p.face, tool: p.save.tool });
  }
  telegraph(o) { this.tele.push({ t: 0, r: 1, T: .8, kind: 'circle', ...o }); if (!o.quiet) this.ev.push({ k: 'warn', x: o.x, z: o.z }); }
  laser(o) { const l = { t: 0, warn: .8, on: 1.2, av: 0, w: .16, len: 0, ally: false, ...o }; l.len = this.ray(l.x, l.z, l.a, 40, l.thru); this.lasers.push(l); this.ev.push({ k: 'laserwarn', x: l.x, z: l.z }); return l; }
  puddle(x, z, r, life) { if (this.cell(x, z) === 0) this.puddles.push({ x, z, r, life, t: 0 }); }
  // ---------- damage
  hurt(e, dmg, by, a = 0) {
    if (e.dead || e.enter > 0) return false;
    if (e.shieldOn) { this.ev.push({ k: 'tink', x: e.x - Math.cos(a) * e.r, z: e.z - Math.sin(a) * e.r }); return false; }
    e.hp -= dmg; e.flash = .09; this.chainT = this.B.chain.hold; this.ev.push({ k: 'hit', x: e.x, z: e.z, a, big: !!e.isBoss });
    if (e.hp <= 0 && !e.isBoss) this.kill(e, by); return true;
  }
  kill(e, by) {
    if (e.dead) return; e.dead = true; const st = this.run.stats; this.kills++; st.kills = (st.kills || 0) + 1; st['k_' + e.type] = (st['k_' + e.type] || 0) + 1; if (by === 'press') st.pressKill = (st.pressKill || 0) + 1; if (by === 'sphere') st.sphereCrush = (st.sphereCrush || 0) + 1;
    this.run.chainN = (this.run.chainN || 0) + 1; this.chainT = this.B.chain.hold; const m = this.chainMul(); if (m > (st.bestChain || 0)) st.bestChain = m;
    const pts = Math.round(e.score * m * (by === 'sphere' ? this.B.sphere.crushMul : 1)); this.score(pts); this.ev.push({ k: 'boom', x: e.x, z: e.z, type: e.type, pts, m, by });
    for (let i = this.rng.i(1, 3); i--;) this.pickups.push({ k: 'washer', x: clamp(e.x + this.rng.r(-.5, .5), 1.3, this.room.W - 1.3), z: clamp(e.z + this.rng.r(-.5, .5), 1.3, this.room.H - 1.3), life: 16, t: 0 });
    if (this.run.dropT >= this.B.drops.every && this.cell(e.x, e.z) === 0) { this.run.dropT = 0; this.drop(e.x, e.z); }
    if (this.df.revenge && by !== 'press' && by !== 'sphere') { const p = this.nearest(e.x, e.z); this.eshot(e.x, e.z, Math.atan2(p.z - e.z, p.x - e.x), 4); }
    if (e.type === 'bellows') for (let i = 0; i < 6; i++) this.eshot(e.x, e.z, i * 1.047, 2.6);
  }
  drop(x, z, k) { if (!k) { const w = this.B.drops.pool, l = []; for (const q in w) for (let i = 0; i < w[q]; i++) l.push(q); k = this.rng.pick(l); const p = this.players[0].save; if (k === 'boots' && p.boots >= this.B.player.bootMax) k = 'snooze'; if (k === 'seam' && this.players.every(q => q.seams >= this.df.seams)) k = p.tool; } this.pickups.push({ k, x, z, life: 22, t: 0 }); this.ev.push({ k: 'drop', x, z }); }
  chainMul() { return Math.min(this.B.chain.max, 1 + Math.floor((this.run.chainN || 0) / this.B.chain.step)); }
  score(n) { const r = this.run; n = Math.round(n * this.df.score); r.score += n; const x = this.B.extraLife; r.nextLife ||= x.first; if (r.score >= r.nextLife) { r.nextLife += x.every; r.lives++; this.ev.push({ k: 'life' }); } return n; }
  hitPlayer(p, src) {
    if (p.down || p.inv > 0 || p.dodge > this.B.player.dodgeTime - this.B.player.dodgeInv || this.phase !== 'play' || this.run.god) return false;
    this.hits++; this.run.zoneHits = (this.run.zoneHits || 0) + 1; p.seams--; p.hitT = 0; this.run.chainN = 0; const lost = this.pot; this.pot = p.seams > 0 ? this.pot * .5 : 0; if (lost > 60) this.ev.push({ k: 'potlost' });
    if (p.seams > 0) { p.inv = this.B.player.invAfterHit; this.ev.push({ k: 'phit', x: p.x, z: p.z, i: p.i }); this.say('hit'); }
    else { p.down = this.B.player.downTime; p.save.lvl = Math.max(0, p.save.lvl - 1); if (!this.choice) this.run.lives--; this.run.stats.deaths = (this.run.stats.deaths || 0) + 1; this.ev.push({ k: 'pdown', x: p.x, z: p.z, i: p.i, src }); this.say('down'); }
    return true;
  }
  // ---------- main step
  step(dt, inp) {
    this.t += dt; if (this.phase === 'done') return; const run = this.run; run.time += dt;
    if (this.kind !== 'rest') run.dropT += dt / this.df.drop;
    this.chainT -= dt; if (this.chainT <= 0 && run.chainN) run.chainN = 0;
    this.fieldT -= dt; if (this.fieldT <= 0) { this.fieldT = .16; this.field(); }
    this.override = Math.max(0, this.override - dt);
    for (const p of this.players) this.stepPlayer(p, dt, inp[p.i] || {});
    if (this.phase === 'done') return;
    this.stepSpawns(dt); this.thinkI++;
    for (const e of this.enemies) if (!e.dead) enemyStep(this, e, dt);
    if (this.boss && !this.boss.dead) bossStep(this, this.boss, dt);
    if (this.choice) this.stepChoice(dt);
    this.stepHazards(dt); this.stepShots(dt); this.stepSphere(dt); this.stepPickups(dt); this.stepBell(dt);
    for (let i = this.enemies.length - 1; i >= 0; i--) if (this.enemies[i].dead) this.enemies.splice(i, 1);
  }
  stepPlayer(p, dt, c) {
    const P = this.B.player; p.px = p.x; p.pz = p.z; p.cd -= dt; p.dodgeCd -= dt * (1 + p.save.boots * .06); p.inv = Math.max(0, p.inv - dt); p.shotT += dt; p.hitT += dt; p.wantDodge -= dt;
    if (p.down > 0) {
      p.down -= dt; if (p.down <= 0) {
        if (this.run.lives < 0) { p.gone = true; p.down = 1e9; if (this.players.every(q => q.gone)) { this.phase = 'done'; this.ev.push({ k: 'gameover' }); } return; }
        p.down = 0; p.x = p.px = this.entry.x - this.entry.nx * 1.6; p.z = p.pz = this.entry.z - this.entry.nz * 1.6; p.inv = P.invAfterDeath; p.seams = this.df.seams; for (const s of this.eshots) if (s.on && Math.hypot(s.x - p.x, s.z - p.z) < 5) s.on = false; if (this.sphere) { this.sphere = null; } this.needle = Math.min(this.needle, .35); this.ev.push({ k: 'respawn', x: p.x, z: p.z });
      } return;
    }
    let mx = c.mx || 0, mz = c.mz || 0; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
    if (c.aim != null) p.face = c.aim; else if (l > .2 && !(c.fire && c.lock)) p.face = Math.atan2(mz, mx);
    if (c.dodge) p.wantDodge = .12;
    if (p.wantDodge > 0 && p.dodgeCd <= 0 && p.dodge <= 0) { p.dodge = P.dodgeTime; p.dodgeCd = P.dodgeCd; p.wantDodge = 0; const a = l > .2 ? Math.atan2(mz, mx) : p.face; p.dx = Math.cos(a); p.dz = Math.sin(a); this.ev.push({ k: 'dodge', x: p.x, z: p.z, i: p.i }); }
    const spd = P.speed * (1 + p.save.boots * P.bootStep); let tx = mx * spd, tz = mz * spd;
    if (p.dodge > 0) { const v = P.dodgeDist / P.dodgeTime; p.dodge -= dt; p.vx = p.dx * v; p.vz = p.dz * v; if (p.dodge <= 0) { p.vx = tx; p.vz = tz; } }
    else { const k = P.accel * dt, dx = tx - p.vx, dz = tz - p.vz, d = Math.hypot(dx, dz); if (d <= k) { p.vx = tx; p.vz = tz; } else { p.vx += dx / d * k; p.vz += dz / d * k; } }
    let bx = 0, bz = 0; const f = this.floorAt(p.x, p.z); if (f >= 1 && f <= 4) { const b = this.B.hazards.belt; bx = [b, 0, -b, 0][f - 1]; bz = [0, b, 0, -b][f - 1]; }
    p.x += (p.vx + bx) * dt; p.z += (p.vz + bz) * dt; this.collide(p, P.radius);
    if (this.boss && !this.boss.dead && this.boss.solid) for (const b of (this.boss.parts || [this.boss])) if (b.hp > 0 && !b.high) { const dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz), m = b.r * .8 + P.radius; if (d < m && d > .01) { p.x += dx / d * (m - d); p.z += dz / d * (m - d); this.collide(p, P.radius); } }
    if (this.cell(p.x, p.z) < 0 && !this.outOK(Math.floor(p.x), Math.floor(p.z), p)) { p.x = this.entry.x - this.entry.nx * 1.6; p.z = this.entry.z - this.entry.nz * 1.6; }
    p.moving = l > .15 ? l : 0;
    if (p.dodge <= 0 && this.isHot(p.x, p.z)) this.hitPlayer(p, 'slag');
    if (c.fire && p.cd <= 0) this.fire(p);
    for (const e of this.room.exits) if (e.open && (e.nx ? Math.abs(p.z - e.z) < 1.6 && (p.x - e.x) * e.nx > .25 : Math.abs(p.x - e.x) < 1.6 && (p.z - e.z) * e.nz > .25)) return this.leave(e);
  }
  leave(e) {
    if (this.phase !== 'play') return; this.phase = 'done'; this.exit = e; const r = this.run; let paid = 0;
    if (this.cleared && this.kind !== 'rest') { paid = Math.round(this.pot); if (paid) this.score(paid); if (paid > (r.stats.bestPot || 0)) r.stats.bestPot = paid; } else if (!this.cleared) { r.early = true; this.say('leave'); }
    for (const p of this.players) p.save.seams = p.down ? this.df.seams : p.seams;
    this.ev.push({ k: 'exit', paid, cleared: this.cleared, mod: e.mod, side: e.side });
  }
  stepSpawns(dt) {
    if (this.kind === 'rest' || this.boss || this.cleared) return; const live = this.enemies.length;
    if (this.waveI < this.waves.length) { this.waveT -= dt; if (this.waveT <= 0 || (this.waveI > 0 && live === 0 && this.waveT > .5)) { if (this.waveT > .5) { this.waveT = .5; return; } for (const [type, n] of this.waves[this.waveI]) for (let i = 0; i < n; i++) this.spawn(type); this.waveI++; this.waveT = 9; if (this.waveI === 1 && this.rng.chance(.6)) this.say('spot'); } }
    else if (!live) this.clear();
  }
  spot(minD = 6) { const R = this.room; let best = null; for (let g = 0; g < 60; g++) { const x = this.rng.i(1, R.W - 2), z = this.rng.i(1, R.H - 2), i = z * R.W + x; if (R.grid[i] || R.floor[i] > 4 || this.dist[i] === 9999 || nearDoor(R, x + .5, z + .5, 2.5)) continue; let d = 99; for (const p of this.players) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); if (this.enemies.some(e => Math.hypot(e.x - x - .5, e.z - z - .5) < 1.5) || R.presses.some(p => Math.hypot(p.x - x, p.z - z) < 1.8)) continue; if (d >= minD) return { x: x + .5, z: z + .5 }; if (!best || d > best.d) best = { x: x + .5, z: z + .5, d }; } return best || { x: R.W / 2, z: R.H / 2 }; }
  spawn(type, pos) { const s = pos || this.spot(); const e = spawnEnemy(this, type, s.x, s.z); this.enemies.push(e); this.ev.push({ k: 'enter', x: s.x, z: s.z, type }); return e; }
  clear() {
    if (this.cleared) return; this.cleared = true; this.clearT = 0; const r = this.run; r.stats.rooms = (r.stats.rooms || 0) + 1; this.pot += this.B.pot.clearBase * (1 + this.zi) * this.potMul; for (const e of this.room.exits) if (e !== this.entry) this.openDoor(e);
    for (const s of this.eshots) s.on = false; this.lasers.length = 0; this.tele.length = 0; if (this.spec.mod === 'crib') this.drop(this.room.W / 2, this.room.H / 2 + .1, this.rng.pick(['rivet', 'fan', 'slug', 'seeker']));
    this.ev.push({ k: 'clear' }); this.say('clear');
  }
  stepBell(dt) {
    if (this.kind === 'rest') this.clearT += dt; if (this.kind === 'rest' || this.phase !== 'play') return; const boss = this.kind === 'boss' || this.kind === 'mini';
    if (this.cleared) this.clearT += dt;
    if (!(boss && !this.cleared)) { if (!this.sphere) { const was = this.needle; this.needle = Math.min(1, this.needle + dt / this.bellTime * (this.cleared ? Math.max(this.B.bell.afterClear, 1) : 1)); if (was < .75 && this.needle >= .75) this.ev.push({ k: 'bellsoon' }); if (this.needle >= 1) this.callSphere(); } }
    if (this.cleared) { const o = this.B.pot; let near = false; if (this.sphere && this.sphere.warn <= 0) for (const p of this.players) if (!p.down && Math.hypot(p.x - this.sphere.x, p.z - this.sphere.z) < o.nearDist) near = true; if (near) this.run.stats.nearSec = (this.run.stats.nearSec || 0) + dt; this.near = near; this.potRate = o.perSec * (1 + this.zi * .5) * Math.pow(1 + this.clearT / 6, o.power) * (this.sphere ? o.sphereMul : 1) * (near ? o.nearMul : 1) * this.potMul; this.pot += this.potRate * dt; }
  }
  stepChoice(dt) { // the last decision: ride the lift, or hold the breaker down one second longer
    const c = this.choice, R = this.room; c.t += dt; c.holding = c.lifting = false; if (c.t < 2) return;
    for (const p of this.players) if (!p.down) { if (Math.hypot(p.x - c.bx, p.z - c.z) < 1.15) c.holding = true; if (Math.hypot(p.x - c.lx, p.z - c.z) < 1.0) c.lifting = true; }
    c.hold = c.holding ? c.hold + dt / 9 : Math.max(0, c.hold - dt / 14); c.lift = c.lifting ? c.lift + dt / 1.4 : 0; this.needle = Math.min(1, c.hold); c.shot -= dt;
    if (c.shot <= 0) { c.shot = (c.hold > .5 ? 1.15 : 1.7) * this.df.cd; const p = this.nearest(c.bx, c.z), n = c.hold > .5 ? 14 : 10, o = this.rng.r(0, 1); for (let i = 0; i < n; i++) this.eshot(this.boss.x, this.boss.z, o + i / n * 6.283, 3.1, { boss: true, own: 'boss', r: .15 }); this.ev.push({ k: 'bshot', x: this.boss.x, z: this.boss.z }); if (c.hold > .25 && this.rng.chance(.6)) this.telegraph({ x: clamp(p.x + this.rng.r(-2.4, 2.4), 1.5, R.W - 1.5), z: clamp(p.z + this.rng.r(-2.4, 2.4), 1.5, R.H - 1.5), r: .95, T: 1.05, fall: 'plate', foes: false }); }
    if (c.lift >= 1) { c.lift = 0; c.t = 0; this.run.stats.lift = 1; this.ev.push({ k: 'lift' }); }
    if (c.hold >= 1) { this.phase = 'choice'; for (const s of this.eshots) s.on = false; this.tele.length = 0; this.ev.push({ k: 'ending' }); }
  }
  callSphere() { const R = this.room, p = this.nearest(R.W / 2, R.H / 2); const c = [[.8, R.H / 2], [R.W - .8, R.H / 2], [R.W / 2, .8], [R.W / 2, R.H - .8]].sort((a, b) => Math.hypot(b[0] - p.x, b[1] - p.z) - Math.hypot(a[0] - p.x, a[1] - p.z))[0]; this.sphere = { x: c[0], z: c[1], px: c[0], pz: c[1], vx: 0, vz: 0, warn: this.B.sphere.warn, t: 0, r: this.B.sphere.radius, a: Math.atan2(p.z - c[1], p.x - c[0]) }; this.ev.push({ k: 'bell', x: c[0], z: c[1] }); this.say(this.cleared ? 'pot' : 'sphere'); }
  stepSphere(dt) {
    const s = this.sphere, S = this.B.sphere; if (!s) return; s.px = s.x; s.pz = s.z; if (s.warn > 0) { s.warn -= dt; if (s.warn <= 0) this.ev.push({ k: 'sphere', x: s.x, z: s.z }); return; }
    s.t += dt; const p = this.nearest(s.x, s.z), v = Math.min(S.maxSpeed, S.speed + S.accelPerSec * s.t) * this.df.sphere; s.a = turnTo(s.a, Math.atan2(p.z - s.z, p.x - s.x), S.turn * dt); s.vx = Math.cos(s.a) * v; s.vz = Math.sin(s.a) * v; s.x += s.vx * dt; s.z += s.vz * dt;
    for (const q of this.players) if (!q.down && Math.hypot(q.x - s.x, q.z - s.z) < s.r + this.B.player.hitRadius) this.hitPlayer(q, 'sphere');
    for (const e of this.enemies) if (!e.dead && e.enter <= 0 && Math.hypot(e.x - s.x, e.z - s.z) < s.r + e.r * .8) { e.shieldOn = false; this.kill(e, 'sphere'); }
    const g = this.cell(s.x, s.z); if (g === 2) this.breakCrate(Math.floor(s.x), Math.floor(s.z), 99);
    s.step = (s.step || 0) + v * dt; if (s.step > 1.6) { s.step = 0; this.ev.push({ k: 'sphstep', x: s.x, z: s.z, wall: g > 0 && g !== 3 }); }
  }
  breakCrate(a, b, dmg) { const R = this.room, i = b * R.W + a; const h = (this.crateHp.get(i) ?? 5) - dmg; this.crateHp.set(i, h); if (h <= 0 && R.grid[i] === 2) { R.grid[i] = 0; this.ev.push({ k: 'crate', x: a + .5, z: b + .5, i }); } else this.ev.push({ k: 'cratehit', x: a + .5, z: b + .5 }); }
  wallHit(s, g) {
    const a = Math.floor(s.x), b = Math.floor(s.z); if (g === 2) this.breakCrate(a, b, s.dmg || 1);
    else if (g === 5 && s.ally) { this.secretHp -= 1; this.ev.push({ k: 'secrethit', x: s.x, z: s.z }); if (this.secretHp <= 0) { this.room.grid[b * this.room.W + a] = 4; this.pickups.push({ k: 'keep', x: a + .5, z: b + 1.5, life: 1e9, t: 0 }); this.ev.push({ k: 'secret', x: a + .5, z: b + .5 }); } }
    this.ev.push({ k: 'spark', x: s.px, z: s.pz, ally: s.ally });
  }
  stepShots(dt) {
    const foes = this.foes();
    for (const s of this.shots) { if (!s.on) continue; s.px = s.x; s.pz = s.z; s.life -= dt;
      if (s.home) { let b = null, bd = 60; for (const e of foes) { if (e.dead || e.enter > 0) continue; const d = (e.x - s.x) ** 2 + (e.z - s.z) ** 2; if (d < bd) { const w = Math.atan2(e.z - s.z, e.x - s.x); if (Math.abs(angDiff(Math.atan2(s.vz, s.vx), w)) < 1.7) { bd = d; b = w; } } } if (b !== null) { const v = Math.hypot(s.vx, s.vz), a = turnTo(Math.atan2(s.vz, s.vx), b, s.home * dt); s.vx = Math.cos(a) * v; s.vz = Math.sin(a) * v; } }
      s.x += s.vx * dt; s.z += s.vz * dt; if (s.life <= 0) { s.on = false; continue; } const g = this.cell(s.x, s.z); if (g < 0 || blocksShot(g)) { s.on = false; if (g >= 0) this.wallHit(s, g); continue; }
      for (const e of foes) { if (e.dead || e.enter > 0 || e === s.last || e.high) continue; const dx = e.x - s.x, dz = e.z - s.z, rr = e.r + s.r; if (dx * dx + dz * dz < rr * rr) { const a = Math.atan2(s.vz, s.vx); if (e.type === 'bulwark' || e.front) { const inc = Math.abs(angDiff(e.face, a + Math.PI)); if (inc < 1.05 && !e.stun) { this.ev.push({ k: 'tink', x: s.x, z: s.z }); this.hurt(e, s.dmg * (s.kind === 'slug' ? .35 : .16), s.own, a); s.on = false; break; } } this.hurt(e, s.dmg, s.own, a); s.last = e; if (s.pierce-- <= 0) { s.on = false; break; } } }
      if (s.on && this.sphere && this.sphere.warn <= 0 && Math.hypot(s.x - this.sphere.x, s.z - this.sphere.z) < this.sphere.r + .1) { s.on = false; this.ev.push({ k: 'tink', x: s.x, z: s.z }); }
    }
    const hr = this.B.player.hitRadius;
    for (const s of this.eshots) { if (!s.on) continue; s.px = s.x; s.pz = s.z; s.life -= dt; if (s.av) { const c = Math.cos(s.av * dt), n = Math.sin(s.av * dt), vx = s.vx; s.vx = vx * c - s.vz * n; s.vz = vx * n + s.vz * c; if (s.avT !== undefined && (s.avT -= dt) <= 0) { s.av = 0; s.avT = undefined; } }
      const f = this.floorAt(s.x, s.z); let bx = 0, bz = 0; if (f >= 1 && f <= 4) { const b = this.B.hazards.belt * .45; bx = [b, 0, -b, 0][f - 1]; bz = [0, b, 0, -b][f - 1]; }
      s.x += (s.vx + bx) * dt; s.z += (s.vz + bz) * dt; if (s.life <= 0) { s.on = false; continue; } const g = this.cell(s.x, s.z); if (g < 0 || (blocksShot(g) && !(s.thru > 0))) { s.on = false; if (g >= 0) this.wallHit(s, g); continue; } if (s.thru > 0) s.thru -= dt;
      if (s.ally) { for (const e of foes) if (!e.dead && e.enter <= 0 && !e.high && Math.hypot(e.x - s.x, e.z - s.z) < e.r + .15) { this.hurt(e, 1.5, 'ally', Math.atan2(s.vz, s.vx)); s.on = false; break; } continue; }
      for (const p of this.players) if (!p.down && Math.hypot(p.x - s.x, p.z - s.z) < hr + s.r) { if (this.hitPlayer(p, 'shot')) s.on = false; }
      if (s.on && s.life < 8.6 && !s.boss) for (const e of this.enemies) if (!e.dead && e.enter <= 0 && e.id !== s.own && Math.hypot(e.x - s.x, e.z - s.z) < e.r + .05) { this.hurt(e, 2, 'friend', Math.atan2(s.vz, s.vx)); s.on = false; break; }
    }
  }
  stepHazards(dt) {
    const H = this.B.hazards, R = this.room;
    for (const p of R.presses) { p.t += dt; const c = p.t % p.period, wt = p.period - H.press.hold - H.press.warn; p.warn = c > wt && c < wt + H.press.warn ? (c - wt) / H.press.warn : 0; if (p.warn && !p.w0) { p.w0 = 1; this.ev.push({ k: 'presswarn', x: p.x, z: p.z }); } const down = c >= wt + H.press.warn; if (down && !p.down) { p.down = 1; p.w0 = 0; this.ev.push({ k: 'press', x: p.x, z: p.z }); this.area(p.x, p.z, 1.05, 'press', true); } if (!down) p.down = 0; p.h = down ? 0 : p.warn ? 1 - p.warn * .12 : Math.min(1, c / .8); if (down) this.area(p.x, p.z, .95, 'press', true); }
    const gp = H.gate, GT = gp.on + gp.off; for (const g of R.gates) { g.t += dt; const c = g.t % GT; g.state = this.cleared ? 0 : c < gp.off - gp.warn ? 0 : c < gp.off ? 1 : 2; if (g.state === 2) { if (!g.was) this.ev.push({ k: 'gate', x: g.x1, z: (g.z1 + g.z2) / 2 }); g.was = 1; for (const p of this.players) if (!p.down && segDist(p.x, p.z, g.x1, g.z1, g.x2, g.z2) < this.B.player.hitRadius + .08) this.hitPlayer(p, 'gate'); } else g.was = 0; }
    for (const c of R.consoles) { c.cd = Math.max(0, c.cd - dt); if (c.cd <= 0 && this.kind !== 'rest' && !this.cleared) for (const p of this.players) if (!p.down && Math.hypot(p.x - c.x, p.z - c.z) < .85) { c.cd = H.override.cool; this.doOverride(c); } }
    if (R.rocks && !this.cleared) { this.rockT -= dt; if (this.rockT <= 0) { this.rockT = H.rock.every * this.df.cd * this.rng.r(.7, 1.3); const p = this.rng.pick(this.players); this.telegraph({ x: clamp(p.x + this.rng.r(-3, 3), 1.5, R.W - 1.5), z: clamp(p.z + this.rng.r(-3, 3), 1.5, R.H - 1.5), r: H.rock.r, T: H.rock.warn, fall: 'rock' }); } }
    for (let i = this.tele.length - 1; i >= 0; i--) { const t = this.tele[i]; t.t += dt; if (t.t >= t.T) { this.tele.splice(i, 1); if (t.kind === 'circle') { this.area(t.x, t.z, t.r, t.fall || 'slam', t.foes !== false); this.ev.push({ k: 'land', x: t.x, z: t.z, r: t.r, fall: t.fall }); if (t.puddle) this.puddle(t.x, t.z, t.r * .95, t.puddle); if (t.crate) { const a = Math.floor(t.x), b = Math.floor(t.z); if (this.cell(t.x, t.z) === 0 && !this.players.some(p => Math.hypot(p.x - a - .5, p.z - b - .5) < 1) && !nearDoor(R, t.x, t.z, 2.5)) { R.grid[b * R.W + a] = 2; this.crateHp.delete(b * R.W + a); this.ev.push({ k: 'cratenew', x: a + .5, z: b + .5, i: b * R.W + a }); } } if (t.ring) for (let q = 0; q < t.ring; q++) this.eshot(t.x, t.z, q / t.ring * 6.283 + (t.off || 0), t.spd || 3.6, { boss: true }); } else if (t.kind === 'line') { for (const p of this.players) if (!p.down && segDist(p.x, p.z, t.x, t.z, t.x2, t.z2) < t.w + this.B.player.hitRadius) this.hitPlayer(p, 'line'); if (t.puddle) { const L = Math.hypot(t.x2 - t.x, t.z2 - t.z), n = Math.ceil(L / (t.w * 1.4)); for (let q = 0; q <= n; q++) this.puddle(t.x + (t.x2 - t.x) * q / n, t.z + (t.z2 - t.z) * q / n, t.w, t.puddle); } this.ev.push({ k: 'landline', ...t }); } } }
    for (let i = this.lasers.length - 1; i >= 0; i--) { const l = this.lasers[i]; l.t += dt; if (l.owner) { if (l.owner.dead || l.owner.hp <= 0 || l.owner.stun > 0) { this.lasers.splice(i, 1); continue; } l.x = l.owner.x; l.z = l.owner.z; } if (l.t > l.warn + l.on) { this.lasers.splice(i, 1); continue; } if (l.t > l.warn) { if (!l.live) { l.live = true; this.ev.push({ k: 'laser', x: l.x, z: l.z }); } l.a += l.av * dt; } if (this.thinkI % 3 === 0 || !l.len) l.len = this.ray(l.x, l.z, l.a, 40, l.thru); if (l.live) { const x2 = l.x + Math.cos(l.a) * l.len, z2 = l.z + Math.sin(l.a) * l.len; if (!l.ally) for (const p of this.players) if (!p.down && segDist(p.x, p.z, l.x, l.z, x2, z2) < this.B.player.hitRadius + l.w * .6) this.hitPlayer(p, 'laser'); if (l.ally) for (const e of this.foes()) if (!e.dead && e !== l.owner && e.enter <= 0 && segDist(e.x, e.z, l.x, l.z, x2, z2) < e.r) this.hurt(e, 14 * dt, 'ally', l.a); } }
    for (let i = this.puddles.length - 1; i >= 0; i--) { const q = this.puddles[i]; q.t += dt; if (q.t > q.life) { this.puddles.splice(i, 1); continue; } if (q.t < q.life - .6) for (const p of this.players) if (!p.down && p.dodge <= 0 && Math.hypot(p.x - q.x, p.z - q.z) < q.r * .85) this.hitPlayer(p, 'slag'); }
  }
  doOverride(c) {
    this.override = this.B.hazards.override.time; this.run.stats.override = (this.run.stats.override || 0) + 1; this.ev.push({ k: 'override', x: c.x, z: c.z }); for (const e of this.enemies) { if (e.type !== 'switchman') e.stun = this.B.hazards.override.stun; } for (const l of this.lasers) l.ally = true;
    for (const s of this.eshots) if (s.on) { s.ally = true; s.av = 0; const f = this.foes().filter(q => !q.dead); if (f.length) { const e = this.rng.pick(f), v = Math.hypot(s.vx, s.vz) * 1.6, a = Math.atan2(e.z - s.z, e.x - s.x); s.vx = Math.cos(a) * v; s.vz = Math.sin(a) * v; s.life = 4; } }
    if (this.boss && this.boss.shield) { this.boss.shieldOn = false; this.boss.open = 7.5; }
  }
  area(x, z, r, src, foes) { for (const p of this.players) if (!p.down && Math.hypot(p.x - x, p.z - z) < r + this.B.player.hitRadius * .5) this.hitPlayer(p, src); if (foes) for (const e of this.enemies) if (!e.dead && e.enter <= 0 && Math.hypot(e.x - x, e.z - z) < r + e.r * .3) { e.shieldOn = false; this.kill(e, src === 'press' ? 'press' : 'slam'); } }
  stepPickups(dt) {
    const B = this.B, st = this.run.stats;
    for (let i = this.pickups.length - 1; i >= 0; i--) { const q = this.pickups[i]; q.t += dt; q.life -= dt; if (q.life <= 0) { this.pickups.splice(i, 1); continue; }
      for (const p of this.players) { if (p.down) continue; const dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz); if (!q.choice && d < (q.k === 'washer' ? B.player.magnet : .9) && d > .05 && q.t > .25) { const v = 7 * dt / d; q.x += dx * v; q.z += dz * v; } if (d < (q.choice ? .75 : .5) && q.t > .15) { this.take(p, q); this.pickups.splice(i, 1); if (q.choice) this.pickups = this.pickups.filter(o => !o.choice); return; } } }
  }
  take(p, q) {
    const s = p.save, k = q.k; let text = '';
    if (k === 'washer') { this.pot += this.B.pot.washer * (1 + this.zi * .5) * this.potMul; this.run.stats.washers = (this.run.stats.washers || 0) + 1; this.ev.push({ k: 'washer', x: q.x, z: q.z }); return; }
    if (this.B.tools[k]) { if (s.tool === k) s.lvl = Math.min(4, s.lvl + 1); else { s.tool = k; s.lvl = Math.min(4, Math.max(s.lvl, 0) + (q.choice ? 1 : 0)); } if (s.lvl === 4) this.run.stats['max_' + k] = 1; }
    else if (k === 'boots') s.boots = Math.min(this.B.player.bootMax, s.boots + 1); else if (k === 'snooze') { this.needle = Math.max(0, this.needle - .5); if (this.sphere && this.sphere.warn <= 0) { this.sphere = null; this.needle = .5; } } else if (k === 'seam') { for (const o of this.players) o.seams = Math.min(this.df.seams + (this.df.seams < 2 ? 1 : 0), o.seams + 1); } else if (k === 'life') this.run.lives++;
    else if (k === 'keep') { this.run.stats.keep ||= []; const id = this.D.story.keepsakes[this.zi].id; if (!this.run.stats.keep.includes(id)) this.run.stats.keep.push(id); this.score(2500); }
    this.score(100); this.ev.push({ k: 'take', what: k, x: q.x, z: q.z, i: p.i, lvl: s.lvl });
  }
}
export function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l, 0, 1) : 0; return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
