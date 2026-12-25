// Volcano Ring 1974. Produced by Jack Orville Rose Jr. One car: a body on four sprung wheels, an engine and tyres that let go gradually.
import { clamp, lerp, sat } from '../core/util.js';
import { TUNE as T } from '../data/tuning.js';
import { SURF } from './track.js';
const G = 9.81;
export class Car {
  constructor(spec, track) {
    this.s = spec; this.track = track; this.x = this.y = this.z = 0; this.vx = this.vy = this.vz = 0; this.q = [0, 0, 0, 1]; this.wx = this.wy = this.wz = 0; // body turn rates
    this.m = spec.mass; this.Ix = this.m * .22; this.Iy = this.m * 1.28; this.Iz = this.m * 1.22; this.hint = track.hint();
    this.in = { steer: 0, gas: 0, brake: 0, hand: 0 }; this.steer = 0; this.gas = 0; this.brk = 0; this.gear = 1; this.rpm = .3; this.shiftT = 0; this.auto = true; this.wet = 0; this.help = 1; this.draft = 0;
    this.a = T.wheelbase * .56; this.b = T.wheelbase * .44; // front wheels are further from the middle of the weight
    this.w = [0, 1, 2, 3].map(i => ({ f: i < 2, l: i % 2 ? T.track / 2 : -T.track / 2, z: i < 2 ? this.a : -this.b, rad: i < 2 ? T.radF : T.radR, c: 0, load: 0, slip: 0, spin: 0, surf: 'asphalt', y: 0, on: true, hint: track.hint(), g: {}, fy: 0, lock: 0 }));
    this.g = {}; this.drift = 0; this.driftScore = 0; this.boost = 0; this.air = 0; this.hit = 0; this.hitX = 0; this.dirt = 0; this.lastHit = 0; this.speed = 0; this.fwd = 0; this.lat = 0; this.stuck = 0; this.up = 1; this.off = false; this.dent = 0;
  }
  place(s, d, back = false) { const p = this.track.main.pos(s, d, {}); this.x = p.x; this.z = p.z; this.y = p.y + T.rideH + .02; const yaw = Math.atan2(p.tx, p.tz) + (back ? Math.PI : 0); this.q = [0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)]; this.vx = this.vy = this.vz = this.wx = this.wy = this.wz = 0; const det = this.hint.det; this.hint = this.track.hint(); this.hint.det = det; for (const w of this.w) { w.hint = this.track.hint(); w.hint.det = det; w.spin = 0; } this.steer = this.gas = this.brk = 0; this.gear = 1; this.track.ground(this.x, this.z, this.hint, this.g); this.axes(); this.stuck = 0; }
  axes() { const [x, y, z, w] = this.q; this.R = [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]; }
  yaw() { return Math.atan2(this.R[2], this.R[8]); }
  // local axes: x right... kept as x = left of travel in world maths, z = forwards, y = up
  step(dt) {
    const R = this.R, S = this.s, I = this.in, n = this.track, fx = R[2], fy = R[5], fz = R[8], ux = R[1], uy = R[4], uz = R[7], sx = R[0], sy = R[3], sz = R[6];
    const vf = this.vx * fx + this.vy * fy + this.vz * fz, vs = this.vx * sx + this.vy * sy + this.vz * sz, sp = Math.hypot(this.vx, this.vz); this.speed = sp; this.fwd = vf; this.lat = vs; const top = T.top;
    this.gas += clamp(I.gas - this.gas, -dt / .05, dt / T.throttleT); this.brk += clamp(I.brake - this.brk, -dt / .04, dt / T.brakeT);
    // steering: less lock at speed, and the wheels follow the slide a little if help is on
    const beta = Math.abs(vf) > 4 ? Math.atan2(vs, Math.abs(vf)) : 0, k = sat(sp / top), lock = T.maxSteer * lerp(1, T.steerKeep, Math.sqrt(k)) * S.steer, need = sp > 5 ? Math.atan(T.wheelbase * S.grip * G * (1 + S.aero * sp * sp / (this.m * G)) / (sp * sp)) + T.slipPeak * 1.25 : 9;
    const dir = clamp(Math.atan2(vs + this.wy * this.a, Math.max(4, Math.abs(vf))), -.5, .5), bite = T.slipPeak * lerp(1.45, .95, k) * S.steer, h1 = this.help * sat((sp - 5) / 9) * (vf > 0 ? 1 : 0), want = clamp(lerp(I.steer * Math.min(lock, need), dir + I.steer * bite, h1), -T.maxSteer, T.maxSteer); this.steer += clamp(want - this.steer, -dt * 6, dt * 6);
    // gearbox
    const gs = T.gears, vt = top * (S.gearK || 1); let r = Math.abs(this.w[2].spin + this.w[3].spin) * .5 * T.radR / (vt * gs[this.gear - 1]); const rv = Math.abs(vf) / (vt * gs[this.gear - 1]); r = Math.min(r, Math.max(rv, .955)); this.rpm += (clamp(Math.max(r, .22 + this.gas * .12 * (sp < 6 ? 2.6 : 0)), 0, 1.08) - this.rpm) * Math.min(1, dt * 18);
    if (this.shiftT > 0) this.shiftT -= dt; else if (this.auto) { if ((r > .985 || rv > .95) && this.gear < 6 && this.gas > .1) this.shift(1); else if (this.gear > 1 && Math.abs(vf) < vt * gs[this.gear - 2] * (this.brk > .2 ? .88 : .72)) this.shift(-1); }
    const tq = this.rpm < .25 ? .72 : this.rpm < .85 ? .72 + .28 * Math.sin((this.rpm - .25) / .6 * Math.PI / 2) : this.rpm < 1.0 ? 1 - (this.rpm - .85) * .5 : Math.max(0, .92 - (this.rpm - 1) * 14);
    const gearV = vt * gs[this.gear - 1]; let drive = this.shiftT > 0 ? 0 : this.gas * tq * S.power * 1000 / Math.max(gearV * .80, 9) ; if (this.boost > 0) { this.boost -= dt; drive *= T.driftBoost; } let rev = 0;
    if (I.brake > .1 && I.gas < .1 && vf < 1.2) rev = 1; if (rev) drive = vf > -9 ? -4200 * I.brake : 0; const brakeF = rev ? 0 : this.brk * S.brake * 1.62 * this.m * G * S.grip * .72, eb = (this.gas < .05 && !rev ? T.engineBrake * clamp(vf / 10, -1, 1) : 0);
    // forces from air
    const q2 = sp * sp, down = S.aero * q2, dragK = S.drag * (1 - this.draft * T.slip); let Fx = -dragK * sp * this.vx, Fy = -this.m * G, Fz = -dragK * sp * this.vz, Tx = 0, Ty = 0, Tz = 0; Fx -= ux * down; Fy -= uy * down; Fz -= uz * down;
    // wheels
    let ground = 0, sumSlip = 0; const wh = this.w, comp = [0, 0, 0, 0]; let bump = 0;
    for (let i = 0; i < 4; i++) { const w = wh[i], lx = w.l, lz = w.z, px = this.x + sx * lx + fx * lz, py = this.y + sy * lx + fy * lz, pz = this.z + sz * lx + fz * lz, g = n.ground(px, pz, w.hint, w.g), s = SURF[g.surf]; w.surf = g.surf; w.wx = px; w.wz = pz; let gy = g.y; if (s[2] > .004) gy += s[2] / S.ride * Math.sin(px * 1.9 + pz * 1.3 + i) * Math.sin(pz * 2.3 - px * .7) * sat(sp / 9); w.gy = gy; comp[i] = T.rideH - (py - gy); }
    for (let i = 0; i < 4; i++) {
      const w = wh[i], c = comp[i], vc = (c - w.c) / dt; w.c = c; const other = comp[i ^ 1]; let N = c > -.10 ? T.spring * (c + .10) * (w.f ? .92 : 1.12) * .42 + T.damp * clamp(vc, -3, 3) + T.arb * (c - Math.max(other, -.1)) : 0; if (c > .13) N += 260000 * (c - .13); N = clamp(N, 0, 16000); w.on = N > 20; w.load = N; if (!w.on) { w.spin *= .999; w.slip = 0; if (!w.f && this.gas > .1) w.spin = Math.min(w.spin + dt * 200, gearV / T.radR); continue; } ground++;
      const s = SURF[w.g.surf], wetK = w.g.surf === 'asphalt' || w.g.surf === 'kerb' || w.g.surf === 'cobble' || w.g.surf === 'pave' || w.g.surf === 'wood' ? lerp(1, T.wetGrip, this.wet) : lerp(1, .92, this.wet), balK = w.f ? 1 - S.bal * .5 : 1 + S.bal * .5 + .035;
      const mu = S.grip * s[0] * wetK * balK * (1 - .00001 * Math.max(0, N - 2200)); // heavier loads give a little less each
      // speed of the contact patch
      const rx = sx * w.l + fx * w.z, rz = sz * w.l + fz * w.z, wyw = this.wy, vx = this.vx + wyw * rz, vz = this.vz - wyw * rx; const st = w.f ? this.steer : 0, cs = Math.cos(st), sn = Math.sin(st); let hx = fx * cs + sx * sn, hz = fz * cs + sz * sn; const hl = Math.hypot(hx, hz) || 1; hx /= hl; hz /= hl; const ax = hz, az = -hx, vl = vx * hx + vz * hz, va = vx * ax + vz * az;
      let fl = 0; if (!w.f) fl += drive * .5 - eb * .5; const bf = brakeF * (w.f ? T.brakeBias : 1 - T.brakeBias) * .5, hb = !w.f && I.hand ? mu * N * .9 : 0; const slow = Math.min(1, Math.abs(vl) / 1.5); fl -= Math.sign(vl) * (bf + hb) * slow; fl -= (s[1] * N + 12) * clamp(vl / 2, -1, 1) * 1.9;
      const alpha = Math.atan2(va, Math.max(3.2, Math.abs(vl))), max = mu * N, x = alpha / T.slipPeak, ax1 = Math.abs(x); let lat = ax1 < 1 ? x * (1.5 - .5 * x * x) : Math.sign(x) * (1 - (1 - T.slideKeep) * sat((ax1 - 1) / 2.6)); let ft = -lat * max; if (Math.abs(vl) < 3) ft = clamp(-va * this.m * 9 / 4, -max, max) * .9;
      const abs = this.help > .2 && w.f; let cap = max * (abs ? .9 : 1); let over = 0; if (Math.abs(fl) > cap) { over = Math.abs(fl) / cap - 1; fl = Math.sign(fl) * cap; } // combined grip circle
      const u = Math.abs(fl) / max, room = Math.sqrt(Math.max(.08, 1 - u * u * (over ? 1.0 : .92))); ft *= room; w.lock = over > .05 && fl * vl < 0 ? 1 : 0; const spinT = over > .02 && fl * vl > 0 ? vl * (1 + Math.min(.5, over * .6)) + 5 * Math.min(1, over) : w.lock ? vl * .35 : vl; w.spin += (spinT / w.rad - w.spin) * Math.min(1, dt * 26);
      w.slip = Math.max(0, ax1 - .85) * sat(sp / 6) + over * .7; sumSlip += w.slip; w.fy = ft; w.alpha = alpha;
      const gx = -(w.g.tx || 0), FX = hx * fl + ax * ft, FZ = hz * fl + az * ft; Fx += FX; Fz += FZ; Fy += N; // load pushes straight up, plus the slope of the road below
      const slope = w.g.p ? 0 : 0; // turning moments about the centre, in world axes
      const hy = -T.cgh - T.rideH * 0; Tx += hy * FZ - rz * N * 1; Tz += -hy * FX + rx * N; Ty += rz * FX - rx * FZ;
    }
    // slope of the road under the car pulls it downhill
    const gA = (wh[0].gy + wh[1].gy - wh[2].gy - wh[3].gy) / 2 / T.wheelbase, gB = (wh[1].gy + wh[3].gy - wh[0].gy - wh[2].gy) / 2 / T.track; if (ground) { const g = this.m * G * ground / 4 + down * ground / 4; const hf = Math.hypot(fx, fz) || 1; Fx += -(gA * fx / hf + gB * sx) * g; Fz += -(gA * fz / hf + gB * sz) * g; }
    // move
    const im = 1 / this.m; this.vx += Fx * im * dt; this.vy += Fy * im * dt; this.vz += Fz * im * dt; if (sp < .6 && this.gas < .05 && ground > 2) { this.vx *= .9; this.vz *= .9; }
    let tx = Tx * sx + Tz * sz + 0, tz = Tx * fx + Tz * fz, ty = Ty; // to body axes
    if (ground) { ty -= this.wy * T.yawDamp * (1 + sp * .05); } this.wy += ty / this.Iy * dt; this.wx += tx / this.Ix * dt; this.wz += tz / this.Iz * dt; const dm = ground ? Math.exp(-dt * 7) : Math.exp(-dt * .8); this.wx *= dm; this.wz *= dm; if (!ground) { this.wx += uy > 0 ? 0 : 0; this.wy *= Math.exp(-dt * .3); }
    // keep the right way up
    this.up = uy; const lean = ground ? 0 : 1; { const cx = -uz, cz = ux; const kU = uy < .8 ? 26 : lean * 3; this.wx += (cx * sx + cz * sz) * kU * dt; this.wz += (cx * fx + cz * fz) * kU * dt; }
    this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    const ox = this.wx * sx + this.wz * fx, oy = this.wy + this.wx * sy + this.wz * fy, oz = this.wx * sz + this.wz * fz, q = this.q, h = dt / 2; const [a, b, c, d] = q; q[0] += h * (ox * d + oy * c - oz * b); q[1] += h * (oy * d + oz * a - ox * c); q[2] += h * (oz * d + ox * b - oy * a); q[3] += h * (-ox * a - oy * b - oz * c); const l = 1 / Math.hypot(...q); q[0] *= l; q[1] *= l; q[2] *= l; q[3] *= l; this.axes();
    // floor
    const g = n.ground(this.x, this.z, this.hint, this.g); if (this.y < g.y + .16) { this.y = g.y + .16; if (this.vy < 0) this.vy *= -.1; } if (this.y < g.y - 5) this.y = g.y + .5; this.air = ground ? 0 : this.air + dt; this.off = !(g.surf === 'asphalt' || g.surf === 'kerb' || (g.p > 0 && Math.abs(g.d) < n.alts[g.p - 1].hw)); this.walls(dt);
    // drifting: a held slide of over a second warms the tyres and pays a short push
    const ang = Math.abs(beta); if (ground > 1 && sp > 12 && ang > T.driftMin && ang < 1.1 && !this.off) { this.drift += dt; this.driftScore += dt * ang * sp * 4; } else if (this.drift > 0 && ang < T.driftMin * .7) { if (this.drift > 1 && this.hit <= 0) { this.boost = T.driftBoostT; this.drifted = { t: this.drift, score: Math.round(this.driftScore) }; } this.drift = 0; this.driftScore = 0; }
    this.beta = beta; this.slide = sumSlip; if (this.hit > 0) this.hit -= dt; const dirty = SURF[wh[2].surf][1] > .015; this.dirt = clamp(this.dirt + (dirty ? dt * .08 * sat(sp / 20) : -dt * .004), 0, 1);
  }
  shift(d) { const g = clamp(this.gear + d, 1, 6); if (g === this.gear || this.shiftT > 0) return; const v = Math.abs(this.fwd), vt = T.top * (this.s.gearK || 1); if (d < 0 && v > vt * T.gears[g - 1] * 1.05) return; this.gear = g; this.shiftT = d > 0 ? .11 : .07; this.shifted = d; }
  walls(dt) { // four corners of the car against the edge of the course
    const R = this.R, fx = R[2], fz = R[8], sx = R[0], sz = R[6]; let worst = 0, tn = 0, un = 0;
    for (let i = 0; i < 4; i++) { const ex = (i & 1 ? .82 : -.82), ez = i < 2 ? 1.95 : -1.75, px = this.x + sx * ex + fx * ez, pz = this.z + sz * ex + fz * ez, h = this.wallHints || (this.wallHints = [0, 1, 2, 3].map(() => this.track.hint())); h[i].det = this.hint.det; const g = this.track.ground(px, pz, h[i], this._wg || (this._wg = {})); if (g.over <= 0) continue; if (g.over > 30) { this.lost = true; continue; }
      const side = g.d > 0 ? -1 : 1; let nx = -g.tz * side, nz = g.tx * side; if (g.p && g.over > 0 && Math.abs(g.d) < this.track.alts[g.p - 1].hw) { nx = -Math.sign(this.vx) || 0; nz = 0; } tn += nx; un += nz; const pen = Math.min(g.over, .6); this.x += nx * pen * .9; this.z += nz * pen * .9; const rx = px - this.x, rz = pz - this.z, vx = this.vx + this.wy * rz, vz = this.vz - this.wy * rx, vn = vx * nx + vz * nz; if (vn >= 0) continue; const rn = rz * nx - rx * nz, k = 1 / (1 / this.m + rn * rn / this.Iy), j = -(1 + T.wallBounce) * vn * k, tx = -nz, tz = nx, vt = vx * tx + vz * tz, jt = clamp(-vt * this.m * .12, -T.wallRub * j * 1.4, T.wallRub * j * 1.4); this.vx += (nx * j + tx * jt) / this.m; this.vz += (nz * j + tz * jt) / this.m; this.wy += (rn * j * .55 + (rz * tx - rx * tz) * jt * .3) / this.Iy; if (-vn > worst) { worst = -vn; this.hitX = px; this.hitZ = pz; } }
    if ((tn || un) && this.speed < 14 && this.gas > .05) { const l = Math.hypot(tn, un) || 1, a = tn / l, b = un / l, into = fx * a + fz * b; if (into < -.02) this.wy += Math.sign(into > -.9 ? fz * a - fx * b : this.g.tx * fz - this.g.tz * fx) * Math.min(1, .25 - into) * 26 * dt; } // a slow car eases itself round along the wall
    if (worst > .05) { const sp = Math.hypot(this.vx, this.vz), q = Math.max(0, 1 - (Math.max(0, worst - .8) * T.wallLoss * sat((sp - 3) / 14) + T.wallDrag * dt * sat((sp - 6) / 20)) / Math.max(1, sp)); this.vx *= q; this.vz *= q; } // stone takes speed: leaning on a wall is never the quick way round
    if (worst > 1.2) { this.hit = .4; this.lastHit = worst; this.bang = Math.max(this.bang || 0, worst); this.dent = Math.min(1, this.dent + worst * .012); this.drift = 0; this.driftScore = 0; } else if (worst > .05) this.scrape = .12; if (this.scrape > 0) this.scrape -= dt;
  }
}
// two cars touching: three circles each along the body, honest momentum both ways
const Z = [1.45, 0, -1.3], RAD = [.80, .82, .92];
export function collide(a, b) {
  const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 30 || Math.abs(a.y - b.y) > 2) return 0; let hit = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const ax = a.R[2] * Z[i], az = a.R[8] * Z[i], bx = b.R[2] * Z[j], bz = b.R[8] * Z[j]; let nx = b.x + bx - a.x - ax, nz = b.z + bz - a.z - az; const d = Math.hypot(nx, nz), r = RAD[i] + RAD[j]; if (d >= r || d < 1e-4) continue; nx /= d; nz /= d; const pen = r - d, t = a.m + b.m; a.x -= nx * pen * .55 * b.m / t; a.z -= nz * pen * .55 * b.m / t; b.x += nx * pen * .55 * a.m / t; b.z += nz * pen * .55 * a.m / t;
    const vx = b.vx + b.wy * bz - a.vx - a.wy * az, vz = b.vz - b.wy * bx - a.vz + a.wy * ax, vn = vx * nx + vz * nz; if (vn >= 0) continue; const ra = az * nx - ax * nz, rb = bz * nx - bx * nz, J = -(1.12) * vn / (1 / a.m + 1 / b.m + ra * ra / a.Iy + rb * rb / b.Iy); a.vx -= nx * J / a.m; a.vz -= nz * J / a.m; b.vx += nx * J / b.m; b.vz += nz * J / b.m; a.wy -= ra * J / a.Iy * .6; b.wy += rb * J / b.Iy * .6; if (-vn > hit) { hit = -vn; a.hitX = b.hitX = a.x + ax + nx * RAD[i]; a.hitZ = b.hitZ = a.z + az + nz * RAD[i]; } }
  if (hit > 1) { for (const c of [a, b]) { c.hit = .3; c.bump = Math.max(c.bump || 0, hit); c.dent = Math.min(1, c.dent + hit * .008); } } return hit;
}
