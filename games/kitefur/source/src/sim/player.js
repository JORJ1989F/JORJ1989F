import { clamp, damp, dampAng, smooth } from '../core/util.js';
export const P = { r: .42, H: 1.35, run: 8.6, roll: 15.5, jump: 10.2, g: 25, step: .55, glideFall: 1.7, glideRun: 11, chimeR: 4.4 };

export class Player {
  constructor(w) { this.w = w; this.hearts = this.max = 5; this.reset(w.map.start); }
  reset(s) {
    Object.assign(this, { x: s.x, z: s.z, y: s.y ?? this.w.ground(s.x, 1e3, s.z)[0], vx: 0, vy: 0, vz: 0, yaw: s.yaw || 0, speed: 0, grounded: true, air: 0, flutter: true, glide: 0, gliding: false, rolling: false, rollT: 0, rollCd: 0, chime: 0, chimeHit: false, swim: false, hurt: 0, stun: 0, jumpBuf: 0, bank: 0, land: 0, on: null, lean: 0, safeT: 0, dead: 0 });
    this.safe = { x: this.x, y: this.y, z: this.z };
  }
  damage(fx, fz) {
    if (this.hurt > 0 || this.dead || this.w.over) return;
    this.hearts--; this.hurt = 1.6; this.stun = .32; this.rolling = false; this.gliding = false;
    const dx = this.x - fx, dz = this.z - fz, d = Math.hypot(dx, dz) || 1; this.vx = dx / d * 9; this.vz = dz / d * 9; this.vy = 6; this.grounded = false;
    this.w.emit('hurt', this); if (this.hearts <= 0) { this.dead = 1.6; this.w.emit('faint', this); }
  }
  step(dt, inp) {
    const w = this.w;
    if (this.dead) { this.dead -= dt; this.vx *= .9; this.vz *= .9; if (this.dead <= 0) { this.dead = 0; this.hearts = this.max; this.reset(w.check); w.emit('respawn', this); } }
    this.hurt = Math.max(0, this.hurt - dt); this.stun = Math.max(0, this.stun - dt); this.rollCd = Math.max(0, this.rollCd - dt); this.land = Math.max(0, this.land - dt);
    this.jumpBuf = inp.jump ? .14 : Math.max(0, this.jumpBuf - dt);
    const free = !this.stun && !this.dead && !w.frozen;
    let mx = free ? inp.x : 0, mz = free ? inp.z : 0, m = Math.hypot(mx, mz); if (m > 1) { mx /= m; mz /= m; m = 1; }

    // Chime: a ring of sound from the tail bulb
    if (this.chime > 0) { this.chime -= dt; if (!this.chimeHit && this.chime < .42) { this.chimeHit = true; w.chimeAt(this.x, this.y + .7, this.z, P.chimeR); } }
    else if (free && inp.chime) { this.chime = .52; this.chimeHit = false; this.rolling = false; w.emit('chime', this); }

    // Tumble
    if (free && inp.roll && !this.rolling && !this.rollCd && !this.gliding && (this.grounded || this.swim) && this.chime <= 0) { this.rolling = true; this.rollT = 0; w.emit('roll', this); if (m > .2) this.yaw = Math.atan2(mx, mz); }
    if (this.rolling) { this.rollT += dt; if (this.rollT > .45 && !inp.rollHeld || !free) { this.rolling = false; this.rollCd = .18; } }

    // Horizontal motion
    const top = this.rolling ? P.roll : this.gliding ? P.glideRun : this.swim ? 5.4 : P.run;
    if (this.rolling) {
      if (m > .1) this.yaw = dampAng(this.yaw, Math.atan2(mx, mz), 4.2, dt);
      this.speed = damp(this.speed, P.roll, 9, dt); this.vx = Math.sin(this.yaw) * this.speed; this.vz = Math.cos(this.yaw) * this.speed;
    } else if (!this.stun) {
      const k = this.grounded ? 13 : this.gliding ? 2.6 : 5;
      if (this.gliding) {
        if (m > .1) { const a = Math.atan2(mx, mz), before = this.yaw; this.yaw = dampAng(this.yaw, a, 3, dt); this.bank = damp(this.bank, clamp((this.yaw - before) / dt * -.32, -.75, .75), 6, dt); } else this.bank = damp(this.bank, 0, 5, dt);
        const sp = damp(Math.hypot(this.vx, this.vz), m > .1 ? Math.max(top, Math.min(this.speed, 14)) : 7.5, 1.6, dt); this.vx = Math.sin(this.yaw) * sp; this.vz = Math.cos(this.yaw) * sp;
      } else {
        this.vx = damp(this.vx, mx * top, k, dt); this.vz = damp(this.vz, mz * top, k, dt); this.bank = damp(this.bank, 0, 9, dt);
        if (m > .12) this.yaw = dampAng(this.yaw, Math.atan2(mx, mz), 13, dt);
      }
      this.speed = Math.hypot(this.vx, this.vz);
    }

    // Jump, flutter, glide
    if (this.jumpBuf > 0 && free) {
      if (this.grounded || this.air < .12 || this.swim) { this.vy = P.jump * (this.rolling ? .95 : 1); this.grounded = false; this.air = 1; this.jumpBuf = 0; this.flutter = true; this.rolling = false; this.swim = false; this.on = null; w.emit('jump', this); }
      else if (this.flutter && inp.jump) { this.vy = Math.max(this.vy, 7.2); this.flutter = false; this.jumpBuf = 0; w.emit('flutter', this); }
    }
    this.gliding = !this.grounded && !this.swim && free && inp.jumpHeld && this.vy < 1.5 && this.air > .1 && this.chime <= 0;
    this.glide = damp(this.glide, this.gliding ? 1 : 0, this.gliding ? 9 : 12, dt);
    const lift = w.lift(this.x, this.y, this.z);
    if (!this.grounded) {
      this.vy -= P.g * dt * (this.vy > 0 && !inp.jumpHeld ? 1.5 : 1);
      if (this.gliding) this.vy = Math.max(this.vy, -P.glideFall);
      if (this.gliding && lift > 0) this.vy = Math.min(this.vy + (P.g + 16) * dt, lift);
      this.vy = Math.max(this.vy, -28);
    }

    // Ride moving platforms
    if (this.on && this.on.move && !this.on.off) { this.x += this.on.vx * dt; this.z += this.on.vz * dt; this.y += this.on.vy * dt; }

    // Move, with walls and steep ground pushing back
    const n = Math.max(1, Math.ceil(Math.hypot(this.vx, this.vz) * dt / .25));
    for (let i = 0; i < n; i++) {
      const ox = this.x, oz = this.z; this.x += this.vx * dt / n; this.z += this.vz * dt / n;
      const hit = w.solids.push(this, P.r, P.H, this.grounded ? P.step : .25);
      if (hit && hit.breakable && this.rolling) w.smash(hit);
      const d = Math.hypot(this.x - ox, this.z - oz), gy = w.field.y(this.x, this.z), rise = gy - Math.max(this.y, w.field.y(ox, oz) - .05);
      if (rise > d * 1.35 + .02 && gy > this.y) { // too steep: slide along the contour instead
        const nn = w.field.normal(this.x, this.z), l = Math.hypot(nn[0], nn[2]) || 1, nx = nn[0] / l, nz = nn[2] / l, into = (this.x - ox) * nx + (this.z - oz) * nz;
        this.x -= nx * into * 1.02; this.z -= nz * into * 1.02;
        if (w.field.y(this.x, this.z) - this.y > d * 1.35 + .06) { this.x = ox; this.z = oz; }
      }
    }
    const R = Math.hypot(this.x, this.z), lim = w.map.edge ?? 188; if (R > lim) { this.x *= lim / R; this.z *= lim / R; w.emit('edge', this); }

    // Vertical
    this.y += this.vy * dt;
    if (this.vy > 0) { const c = w.solids.ceil(this.x, this.y, this.z, P.H); if (this.y + P.H > c) { this.y = c - P.H; this.vy = 0; } }
    const [gy, on] = w.ground(this.x, this.y, this.z, this.grounded ? P.step : .35), water = w.water, wasAir = !this.grounded, vy = this.vy;
    if (this.vy <= 0 && (this.y <= gy || (this.grounded && this.y - gy < .5 && !this.swim))) {
      if (on && on.bounce && wasAir && vy < -3) { this.y = gy; this.vy = on.bounce; this.grounded = false; this.flutter = true; this.air = 1; w.emit('bounce', on); }
      else {
        this.y = gy; this.vy = 0; this.grounded = true; this.on = on; this.flutter = true;
        if (wasAir) { this.air = 0; if (vy < -5) { this.land = .22; w.emit('land', this); } }
        if (!on) { const nn = w.field.normal(this.x, this.z); if (nn[1] < .66) { this.x += nn[0] * 7 * dt; this.z += nn[2] * 7 * dt; } }
      }
    } else { this.grounded = false; this.on = null; this.air += dt; }
    // Swim: float with shoulders out
    const deep = water - gy, float = water - .78;
    if (deep > .85 && this.y < float + .05 && (!on || this.y < float)) {
      if (!this.swim) w.emit('splash', this);
      this.swim = true; this.grounded = false; this.gliding = false; this.rolling = false; this.flutter = true; this.air = 0; this.on = null;
      this.y = damp(this.y, float, 9, dt); this.vy = 0;
    } else this.swim = false;
    if (this.y < w.floorY) { this.x = this.safe.x; this.y = this.safe.y + .5; this.z = this.safe.z; this.vy = 0; this.damage(this.x + 1, this.z); }
    if (this.grounded && !this.on?.move) { this.safeT += dt; if (this.safeT > .4) { this.safeT = 0; this.safe = { x: this.x, y: this.y, z: this.z }; } }
  }
}
