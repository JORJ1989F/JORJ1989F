// Volcano Ring 1974. Produced by Jack Orville Rose Jr. Rivals drive the same cars by the same rules. They only choose differently.
import { clamp, lerp, sat, rng } from '../core/util.js';
import { TUNE as T, DIFF } from '../data/tuning.js';
const speedCache = new Map();
export class Driver {
  constructor(car, who, diff, seed) {
    this.c = car; this.who = who; this.d = DIFF[diff]; this.r = rng(seed); const r = this.r; this.pace = this.d.pace + (who.pace || 0) + (r() - .5) * this.d.spread; this.courage = this.d.courage + (who.courage || 0); this.lane = 0; this.laneT = 0; this.kind = 'main'; this.i = -1; this.nerve = 0; this.err = 0; this.errKind = ''; this.next = 4 + r() * 10; this.state = 'line'; this.back = 0; this.target = null; this.cutLove = who.club ? 0 : who.courage > .03 ? .35 : .1; this.wantCut = false; this.set('main');
  }
  set(kind) { const t = this.c.track; if ((kind === 'cut' && !t.cut) || (kind === 'detour' && !t.detour)) kind = 'main'; this.kind = kind; this.R = t.route(kind); this.i = -1; this.speeds(); }
  speeds() { const s = this.c.s, wet = this.c.wet, hill = 1 + (this.who.hill || 0), rain = wet ? 1 + (this.who.rain || 0) : 1, mu = s.grip * (1 - Math.max(0, s.bal) * .55) * this.pace * hill * rain * lerp(1, T.wetGrip, wet) * .985, key = [this.c.track.id, this.c.track.mirror, this.kind, s.name, mu.toFixed(4), s.power | 0, this.courage.toFixed(3)].join(); let v = speedCache.get(key); if (!v) { v = this.c.track.speeds(this.R, { mu, aero: s.aero * .92, brake: clamp(.80 * s.brake * this.courage, .5, .95), power: s.power * 1000 * .84, mass: s.mass, top: 86 }); if (speedCache.size > 300) speedCache.clear(); speedCache.set(key, v); } this.v = v.v; this.lapT = v.t; }
  find() { const R = this.R, c = this.c; let b = 1e18, bi = 0; const n = R.n; if (this.i < 0) { for (let i = 0; i < n; i++) { const d = (R.x[i] - c.x) ** 2 + (R.z[i] - c.z) ** 2; if (d < b) { b = d; bi = i; } } } else for (let k = -4; k < 12; k++) { const i = (this.i + k + n) % n, d = (R.x[i] - c.x) ** 2 + (R.z[i] - c.z) ** 2; if (d < b) { b = d; bi = i; } } if (b > 1600 && this.i >= 0) { this.i = -1; return this.find(); } this.i = bi; }
  think(dt, field, player) {
    const c = this.c, R = this.R, I = c.in, sp = c.speed, n = R.n; this.find(); const i = this.i; const nx = -R.tz[i], nz = R.tx[i], d = (c.x - R.x[i]) * nx + (c.z - R.z[i]) * nz;
    // pressure and mistakes: someone close behind for a while makes nervous drivers err, at braking points only
    let behind = 99, near = null, nd = 99, na = 0; for (const o of field) { if (o === c || Math.abs(o.x - c.x) + Math.abs(o.z - c.z) > 90) continue; const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.R[2] + dz * c.R[8], s = -(dx * c.R[0] + dz * c.R[6]); if (f < 0 && -f < behind && Math.abs(s) < 5) { behind = -f; this.chaser = o; this.chaseS = s; } if (f > -1.5 && f < nd && Math.abs(s) < 3.4) { nd = f; near = o; na = s; } }
    this.nerve = clamp(this.nerve + (behind < 14 ? dt * (1.25 - (this.who.steady || .7)) * .16 : -dt * .12), 0, 1); this.next -= dt * this.d.mistakes * (1 + this.nerve * 4); const ahead = this.v[(i + 12) % n]; if (this.next < 0 && ahead < sp - 9 && sp > 25) { this.err = .5 + this.r() * .5; this.errKind = this.r() < .6 ? 'late' : 'wide'; this.next = 14 + this.r() * 26 * (this.who.steady + .4); } if (this.err > 0) this.err -= dt;
    // which bit of road to use
    this.laneT -= dt; if (this.laneT <= 0) { this.laneT = .25; let want = 0; this.state = 'line'; const line = R.off[i], hw = R.hw[i] - 1.3;
      if (near && near !== c) { const rel = sp - near.speed, gap = nd; if (gap < 9 + rel * 1.6 && rel > -1.5) { const od = d + na, left = od + hw, right = hw - od; const side = (right > left ? 1 : -1) * (Math.min(left, right) > 3 && Math.sign(R.k[(i + 14) % n]) ? 1 : 1); const pass = clamp(od + side * 2.35, -hw, hw); want = pass - line; this.state = 'pass'; this.passing = near; } }
      else if (behind < 12 && this.chaser && this.chaser.isPlayer && this.d.defend * (this.who.defend || 0) > .3 && Math.abs(R.k[i]) < .006) { want = clamp(d + this.chaseS * .5 - line, -1.8, 1.8) * this.d.defend * this.who.defend; this.state = 'defend'; }
      if (this.d.team && this.who.mate && player && !this.who.club) { const p = player; const f = (p.x - c.x) * c.R[2] + (p.z - c.z) * c.R[8]; if (f < 0 && f > -22 && this.leadMate) { this.state = 'block'; const s = -((p.x - c.x) * c.R[0] + (p.z - c.z) * c.R[6]); want = clamp(d + s * .8 - line, -2.6, 2.6); } }
      this.want = want; }
    this.lane += clamp((this.want || 0) - this.lane, -dt * 3.2, dt * 3.2);
    // steer at a point ahead
    const L = clamp(5 + sp * .28, 7, 26), j = (i + Math.round(L / 4)) % n, o = clamp(R.off[j] + this.lane + (this.err > 0 && this.errKind === 'wide' ? Math.sign(R.k[j] || 1) * -2.2 : 0), -R.hw[j] + .9, R.hw[j] - .9), tx = R.x[j] - R.tz[j] * o - c.x, tz = R.z[j] + R.tx[j] * o - c.z, f = tx * c.R[2] + tz * c.R[8], s = tx * c.R[0] + tz * c.R[6], dist2 = tx * tx + tz * tz, curv = 2 * s / Math.max(16, dist2);
    const vlat = sp * sp * curv, ay = c.s.grip * 9.81 * lerp(1, T.wetGrip, c.wet) * (1 + c.s.aero * sp * sp / (c.m * 9.81)) * .97; let st = clamp(vlat / ay, -1.1, 1.1); st = Math.sign(st) * Math.pow(Math.abs(st), 1.35); const yawErr = curv * sp - c.wy; st += clamp(yawErr * .35, -.35, .35); if (sp < 9) st = clamp(Math.atan2(s, f) * 2, -1, 1); if (f < 0 && sp < 12) st = Math.sign(s) || 1; I.steer = clamp(st, -1, 1);
    // speed: look a moment ahead of the car
    const la = i + sp * .10 / 4, a = Math.floor(la) % n, tgt = lerp(this.v[a], this.v[(a + 1) % n], la % 1) * (this.err > 0 && this.errKind === 'late' ? 1.12 : 1) * (Math.abs(this.lane) > 1 ? .975 : 1) * (1 - clamp((Math.abs(d - R.off[i]) - 1.4) * .035, 0, .14)); let want = tgt; if (near && nd < 7 && Math.abs(na) < 1.7) want = Math.min(want, near.speed + (nd - 4.6) * 1.3 + (this.who.push > .8 ? 1.2 : 0)); if (this.hold) want = Math.min(want, this.hold);
    const e = want - sp; I.gas = e > 0 ? clamp(.35 + e * .5, 0, 1) : e > -.6 ? .22 : 0; I.brake = e < -.8 ? clamp((-e - .5) * .30, 0, 1) : 0; const sl = Math.abs(c.beta || 0); if (sl > .14) I.gas *= clamp(1 - (sl - .14) * 4, .15, 1); if (Math.abs(I.steer) > .9 && sp > 20) I.gas *= .8;
    // unstick
    if (sp < 2 && this.moving) { this.back += dt; } else if (sp > 5) { this.back = Math.max(0, this.back - dt * 2); } if (this.back > 1.2) { I.gas = 0; I.brake = 1; I.steer *= -1; if (this.back > 3.2) { this.back = .2; this.resets = (this.resets || 0) + 1; if (this.resets > 2) { this.resets = 0; c.wantReset = true; } } } if (sp > 12) this.resets = 0;
  }
}
