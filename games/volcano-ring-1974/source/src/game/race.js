// Volcano Ring 1974. Produced by Jack Orville Rose Jr. A session: practice, one qualifying lap, or a race with rivals, traffic, laps and a last-lap surprise.
import { clamp, rng } from '../core/util.js';
import { Track } from './track.js'; import { Car, collide } from './car.js'; import { Driver } from './ai.js';
import { trackById } from '../data/tracks.js'; import { specOf } from '../data/cars.js'; import { DRIVERS, RIVALS, CLUB } from '../data/drivers.js'; import { TUNE as T } from '../data/tuning.js';
const WET = { rain: 1, drizzle: .55, snow: .35, wind: .12, dust: 0, ash: 0 };
const tracks = new Map();
export function getTrack(id, mirror) { const k = id + (mirror ? 'm' : ''); if (!tracks.has(k)) { if (tracks.size > 3) tracks.delete(tracks.keys().next().value); tracks.set(k, new Track(trackById(id), mirror)); } const t = tracks.get(k); return t; }
export class Session {
  // o: { track, mirror, mode: 'race'|'qualify'|'trial', laps, diff, players: [{ car, parts, help, auto }], grid, traffic, seed }
  constructor(o) {
    this.o = o; const t = this.track = getTrack(o.track, o.mirror); this.wet = WET[t.def.weather] || 0; this.t = 0; this.time = 0; this.phase = 'grid'; this.lights = 0; this.cars = []; this.ev = []; this.rand = rng(o.seed || 1); this.detour = false; this.laps = o.mode === 'race' ? o.laps || 4 : 99; this.done = []; const rivals = [];
    if (o.mode === 'race') { let order = (o.rivals || RIVALS).slice(); const n = o.players.length, pos = clamp(o.grid ?? order.length, 0, order.length); const club = CLUB.slice(0, o.traffic ?? 4); const grid = [...order]; o.players.forEach((p, i) => grid.splice(Math.min(grid.length, pos + i), 0, i)); [...grid, ...club.map(c => c.id)].forEach((g, i) => { if (typeof g === 'number') this.add(o.players[g], null, i, g); else { const w = g.startsWith('club') ? CLUB[+g.slice(4)] : { id: g, ...DRIVERS[g] }; rivals.push(this.add({ car: w.car }, w, i)); } }); }
    else { o.players.forEach((p, i) => this.add(p, null, i, i)); if (o.traffic) CLUB.slice(0, o.traffic).forEach((w, i) => { const c = this.add({ car: w.car }, w, i); c.car.place(t.L * (i + 1) / (o.traffic + 1), 0); this.sync(c); }); }
    for (const e of this.cars) if (e.ai && !e.who.club) { const m = this.cars.find(q => q !== e && q.ai && q.who.team === e.who.team); e.who = { ...e.who, mate: m ? m.id : null }; e.ai.who = e.who; e.mate = m; }
    if (o.mode !== 'race') { this.phase = 'run'; for (const e of this.cars) if (e.p != null) { e.car.place(t.L - (o.mode === 'trial' ? 160 : 160), 0); const v = 26, R = e.car.R; e.car.vx = R[2] * v; e.car.vz = R[8] * v; e.car.gear = 2; e.car.gas = 1; this.sync(e); e.lap = 0; e.prog = -160; } else { e.ai.moving = true; } }
    this.rank();
  }
  add(p, who, slot, pi) { const t = this.track, c = new Car(specOf(p.car, p.parts), t); c.wet = this.wet; c.help = p.help ?? 1; c.auto = p.auto ?? true; const d = (slot % 2 ? 1 : -1) * Math.min(2.6, t.main.hw * .42); c.place(t.L - 14 - slot * 8.2, d); const e = { car: c, who, id: who ? who.id : 'p' + pi, p: who ? null : pi, slot, lap: 0, prog: 0, last: 0, best: null, lapT: 0, times: [], splits: [], cp: 0, fin: null, wrong: 0, pos: slot + 1, off: 0, carId: p.car }; if (who) e.ai = new Driver(c, who, this.o.diff || 'normal', (this.o.seed || 1) * 31 + slot * 7 + 3); else c.isPlayer = true; this.cars.push(e); this.sync(e); e.prog = e.last - t.L; return e; }
  sync(e) { e.last = e.car.g.prog; }
  emit(k, o) { this.ev.push({ k, ...o }); }
  events() { const e = this.ev; this.ev = []; return e; }
  go() { if (this.phase === 'grid') { this.phase = 'count'; this.lights = 0; this.wait = 3.2; } }
  step(dt) {
    this.t += dt; const t = this.track, field = this.fieldArr || (this.fieldArr = this.cars.map(e => e.car));
    if (this.phase === 'count') { this.wait -= dt; const n = 3 - Math.floor(Math.max(0, this.wait)); if (n !== this.lights && this.wait > 0) { this.lights = n; this.emit('count', { n }); } if (this.wait <= 0) { this.phase = 'run'; this.emit('go'); for (const e of this.cars) if (e.ai) e.ai.moving = true; } }
    const run = this.phase === 'run' || this.phase === 'over'; if (run) this.time += dt; const pl = this.cars.find(e => e.p === 0)?.car;
    for (const e of this.cars) { const c = e.car; if (!run) { const g = c.in.gas; c.in.gas = 0; c.in.brake = 1; c.rpm += ((e.ai ? .5 + .3 * Math.sin(this.t * 5 + e.slot) : .22 + g * .75) - c.rpm) * dt * 6; const r = c.rpm; c.vx *= .8; c.vz *= .8; c.step(dt); c.rpm = r; c.in.gas = g; continue; }
      if (e.ai) { if (this.o.mode === 'race' && !e.who.club) { const m = e.mate; e.ai.leadMate = m && m.prog > e.prog; } e.ai.think(dt, field, pl); } if (e.fin != null && !e.ai) { const a = e.auto || (e.auto = new Driver(c, { pace: -.12, steady: 1, courage: 0, hill: 0, rain: 0, push: 0, defend: 0 }, 'normal', 5)); if (a.kind !== (c.hint.det ? 'detour' : 'main')) a.set(c.hint.det ? 'detour' : 'main'); a.moving = true; a.think(dt, field, null); } c.step(dt); }
    // slipstream and contact
    for (const a of this.cars) { let best = 0; const A = a.car; if (A.speed > 28) for (const b of this.cars) { if (a === b) continue; const B = b.car, dx = B.x - A.x, dz = B.z - A.z, f = dx * A.R[2] + dz * A.R[8]; if (f < 3 || f > 42) continue; const s = Math.abs(dx * A.R[0] + dz * A.R[6]); if (s < 1.6 + f * .03) best = Math.max(best, (1 - f / 42) * (1 - s / 3)); } A.draft += (best - A.draft) * Math.min(1, dt * 3); }
    for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) collide(field[i], field[j]);
    if (run) for (const e of this.cars) this.follow(e, dt); this.rankT = (this.rankT || 0) - dt; if (this.rankT <= 0) { this.rankT = .1; this.rank(); }
  }
  follow(e, dt) {
    const c = e.car, t = this.track, g = c.g; let d = g.prog - e.last; if (d > t.L / 2) d -= t.L; if (d < -t.L / 2) d += t.L; if (Math.abs(d) > 60 && !e.jump) d = clamp(d, -60, 60); e.last = g.prog; e.prog += d; e.jump = false; const dir = c.vx * g.tx + c.vz * g.tz; e.wrong = dir < -5 ? e.wrong + dt : Math.max(0, e.wrong - dt * 3); if (e.fin == null) e.lapT += dt;
    // the last-lap road change: each car switches just before the closed part, so nobody is trapped behind it
    if (t.detour) { const q = ((g.prog - t.detour.s0) % t.L + t.L) % t.L, want = this.detour && this.o.mode === 'race'; if (c.hint.det !== want && !(q < t.detour.span + 20 || q > t.L - (want ? 8 : 0))) { this.det(e, want); } }
    if (e.ai && t.cut && !c.hint.det && !e.who.club) { const q = ((t.cut.s0 - g.prog) % t.L + t.L) % t.L; if (q < 140 && q > 100 && !e.cutAsk) { e.cutAsk = 1; if (e.ai.r() < e.ai.cutLove * (this.o.mode === 'race' && e.lap > 1 ? 1 : 0)) e.ai.set('cut'); } else if (q > 400) { if (e.cutAsk && e.ai.kind === 'cut' && q < t.L - t.cut.span - 30) e.ai.set('main'); if (q < t.L - t.cut.span - 30) e.cutAsk = 0; } }
    const lap = Math.floor(e.prog / t.L) + 1; if (lap > e.lap) { e.lap = lap; if (lap > 1 || this.o.mode !== 'race') { if (lap > 1 && e.fin == null) { const frac = (e.prog % t.L) / Math.max(5, c.speed), T2 = e.lapT - frac; e.times.push(T2); const nb = e.best == null || T2 < e.best; if (nb) e.best = T2; e.lapT = frac; this.emit('lap', { e, t: T2, best: nb, n: lap }); } else { e.lapT = 0; this.emit('start', { e }); } }
      if (this.o.mode === 'race') { if (lap === this.laps && !this.detour) { this.detour = true; if (t.detour) this.emit('detour', { e }); this.emit('last', { e }); } if (lap > this.laps && e.fin == null) { e.fin = this.time; this.done.push(e); this.emit('finish', { e, pos: this.done.length }); } } }
    c.off ? e.off += dt : e.off = 0; if (c.up < .25 || (c.lost && !(c.lost = false))) c.stuck += dt * 2; else if (c.speed < 1.2 && c.in.gas > .4) c.stuck += dt; else c.stuck = Math.max(0, c.stuck - dt * 2); if ((e.ai ? c.stuck > 5 : c.stuck > 3.4) || c.up < 0 && c.stuck > 1.6 || c.wantReset) this.reset(e);
  }
  det(e, on) { const c = e.car; c.hint.det = on; for (const w of c.w) w.hint.det = on; if (e.ai) e.ai.set(on ? 'detour' : 'main'); if (e.auto) e.auto.set(on ? 'detour' : 'main'); }
  reset(e) { const c = e.car, s = c.g.prog; c.wantReset = false; c.stuck = 0; if (c.hint.det) { const t = this.track, q = ((s - t.detour.s0) % t.L + t.L) % t.L; if (q < t.detour.span) { c.place(t.detour.s0 - 12, 0); e.last = c.g.prog; e.prog -= q + 12; if (e.ai) e.ai.i = -1; return; } } let d = 0; for (const o of this.cars) if (o !== e && Math.abs(o.car.x - c.x) + Math.abs(o.car.z - c.z) < 12) d = 2.4; c.place(s, d); if (e.ai) { e.ai.i = -1; e.ai.back = 0; } this.sync(e); this.emit('reset', { e }); }
  rank() { const L = [...this.cars].sort((a, b) => (a.fin ?? 1e9) - (b.fin ?? 1e9) || b.prog - a.prog); L.forEach((e, i) => { e.pos = i + 1; }); this.order = L; const main = L.filter(e => !(e.who && e.who.club)); main.forEach((e, i) => { e.rank = i + 1; }); this.main = main; }
}
