// Six more mechanics: recipe, follow, crank, inspect, picker, crane
import { THREE, lerp, clamp, sstep, damp, camera } from './engine.js';
import { fill, base, sound, say, avg, val, near, onPlane, V, mui, mG } from './mech.js';
import * as A from './audio.js';
const pv = V();

// pour several ingredients in turn, each to its own mark
export const recipe = o => fill({ verb: 'Pour', item: 'Ingredient', n: o.mix.length, min: 0, max: 1, tin: .5, tout: .8, say: ['Measured right', 'Short on that one', 'Too much of that one'], ...o, label: i => o.mix[i].name, unit: i => o.mix[i].unit, d: i => 0, rate: i => o.mix[i].rate ?? .42,
  begin(i) { const m = o.mix[i]; this.max = m.max; this.lo = m.at - m.tol; this.hi = m.at + m.tol; this.v = 0; o.begin?.call(this, i); }, band: [i => o.mix[i].at - o.mix[i].tol, i => o.mix[i].at + o.mix[i].tol], reset() { this.max = o.mix[0].max; o.reset?.call(this); } });

// steer a tool along a line on the work
export const follow = o => base('follow', o, {
  drag: true, cursor: true, grab: .75, speed: 1.6, tol: 6,
  off(h, P) { const n = this.pn || [0, 1, 0], x = h.x - P.x, y = h.y - P.y, z = h.z - P.z, k = x * n[0] + y * n[1] + z * n[2]; return Math.hypot(x - k * n[0], y - k * n[1], z - k * n[2]); },
  curve() { this.cv = new THREE.CatmullRomCurve3(this.path.map(p => V(...p)), !!this.closed, 'catmullrom', this.tens ?? .5); this.P = this.cv.getSpacedPoints(240); this.len = this.cv.getLength(); this.mid = this.P.reduce((a, b) => a.add(b), V()).multiplyScalar(1 / this.P.length); return this.cv; },
  start() { this.P || this.curve(); this.p = 0; this.q = []; this.T = 0; this.w = 0; this.tp = this.P[0].clone(); this.e = 0; this.reset?.(); mui.action(null); },
  tick(dt, I) {
    this.T += dt; this.w += dt; const h = onPlane(I, this.g, this.pn || [0, 1, 0], [this.mid.x, this.mid.y, this.mid.z]), hold = I.down || I.act; this.on = false; if (h) { const q = this.P[Math.round(this.p * 240)], n = this.pn || [0, 1, 0]; if (n[1] === 1) h.y = q.y; else if (n[2] === 1) h.z = q.z; else if (n[0] === 1) h.x = q.x; this.hp = h; }
    if (h && hold) { const i0 = Math.round(this.p * 240); let bi = i0, bd = 9; for (let i = Math.max(0, i0 - 6); i <= Math.min(240, i0 + 26); i++) { const d = this.off(h, this.P[i]); if (d < bd) { bd = d; bi = i; } } if (bd < this.grab) { this.on = true; const np = Math.min(bi / 240, this.p + this.speed / this.len * dt); const a = Math.floor(this.p * 100), b = Math.floor(Math.max(this.p, np) * 100); this.e = bd * 100; for (let i = a; i < b; i++) this.q[i] = bd * 100; this.p = Math.max(this.p, np); this.tp = h.clone(); if (bd * 100 > this.tol * 2 && this.w > 1.6) { this.w = 0; mui.toast(this.warn || 'Drifting off the line', 0); } } else if (this.w > 1.6) { this.w = 0; mui.toast('Start at the glowing dot', 0); } }
    sound(this, this.on); mui.meter({ label: this.label || 'Off the line', v: Math.min(this.tol * 4, this.on ? this.e : 0), lo: 0, hi: this.tol, max: this.tol * 4, unit: 'mm', d: 0 }); mui.count(`${Math.round(this.p * 100)}% ${this.doing || 'cut'}`);
    if (this.p >= .995) { const s = avg(Array.from(this.q, e => clamp(105 - Math.max(0, (e || 0) - this.tol * .6) / this.tol * 24, 0, 100))); mG.finish(s - Math.max(0, this.T - (this.par ?? 40)) * .5, this.sum || `Average ${avg(Array.from(this.q, e => e || 0)).toFixed(1)} mm off the line`); }
  },
});

// turn round and round at an even speed
export const crank = o => base('crank', o, {
  drag: true, ctr: [0, 11, 0], n: 1, dir: 1,
  start() { this.p = 0; this.v = 0; this.ang = 0; this.q = []; this.i = 0; this.w = 0; this.la = null; this.all = []; this.reset?.(); this.begin?.(0); mui.action(null); },
  tick(dt, I) {
    this.w += dt; pv.set(...this.ctr); this.g.localToWorld(pv); pv.project(camera); const a = Math.atan2(I.ndc.y - pv.y, (I.ndc.x - pv.x) * camera.aspect); let d = 0; if (I.down) { if (this.la != null && !I.pressed) { d = this.la - a; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; } this.la = a; } else this.la = null;
    const want = I.down ? Math.abs(d) / dt * 9.55 : I.rt || I.act ? this.v + (I.up ? 1 : I.dn ? -1 : .25) * this.max * .3 : 0; this.v = damp(this.v, Math.min(this.max, want), I.down ? 4 : 3.5, dt); const [lo, hi] = this.band, ok = this.v >= lo && this.v <= hi; this.on = this.v > this.max * .06; this.ok = ok;
    if (this.on) { this.ang += this.v / 9.55 * dt; const p0 = this.p; this.p = Math.min(1, this.p + this.v / 60 / this.turns * dt); for (let i = Math.floor(p0 * 100); i < Math.floor(this.p * 100); i++) this.q[i] = ok ? 1 : .45; if (!ok && this.w > 1.8 && this.p > .05) { this.w = 0; mui.toast(this.v < lo ? this.warn[0] : this.warn[1], 0); } }
    sound(this, this.on, this.v / this.max); mui.meter({ label: this.label || 'Turning speed', v: this.v, lo, hi, max: this.max, unit: 'rpm', d: 0 }); mui.count(`${this.item} ${this.i + 1} of ${this.n}, ${Math.round(this.p * 100)}%`);
    if (this.p >= 1) { this.all.push(...this.q); this.q = []; this.i++; if (this.i >= this.n) return mG.finish(avg(this.all) * 104 - 2, this.sum); this.p = 0; A.chime(true); this.begin?.(this.i); }
  },
});

// turn each piece over and decide. kinds: 0 = good, else index into faults
export const inspect = o => base('inspect', o, {
  drag: true,
  start() { this.i = 0; this.right = 0; this.K = [...this.kinds]; for (let i = this.K.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.K[i], this.K[j]] = [this.K[j], this.K[i]]; } this.next(); mui.judge(true); mui.action(null); mui.meter(null); },
  next() { this.kd = this.K[this.i]; this.t = 0; this.verdict = null; this.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(this.rot0 || [.4, -.3, 0]))); this.show(this.kd, this.i); },
  judge(p) { if (this.verdict != null || this.t < .5) return; const good = this.kd === 0, ok = p === good; this.verdict = p; this.t = 0; if (ok) this.right++; A.chime(ok); mui.toast(ok ? (p ? 'Good one' : `Good catch: ${this.faults[this.kd]}`) : p ? `Missed: ${this.faults[this.kd]}` : 'That one was fine', ok); },
  tick(dt, I) {
    this.t += dt; if (I.down && this.verdict == null) { this.q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), I.dx * 2.4)); this.q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -I.dy * 2.4)); } const kx = (I.rt - I.lf) * dt * 2, ky = (I.dn - I.up) * dt * 2; if (kx || ky) this.q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(ky, kx, 0)));
    const c = this.at || [0, 11.6, .4]; let x = lerp(-6, 0, sstep(0, .5, this.t)); if (this.verdict != null) { const k = clamp(this.t / .6); x = this.verdict ? 0 : 7 * k * k; this.piece.position.set(c[0] + x, c[1] - (this.verdict ? k * k * 3 : 0), c[2] - (this.verdict ? k * 1.5 : 0)); if (k >= 1) { this.i++; if (this.i >= this.K.length) { mui.judge(false); return mG.finish(100 * this.right / this.K.length, `${this.right} of ${this.K.length} calls were right`); } this.next(); } } else this.piece.position.set(c[0] + x, c[1], c[2]);
    this.piece.quaternion.copy(this.q); mui.count(`${this.item} ${Math.min(this.K.length, this.i + 1)} of ${this.K.length}`); sound(this, true);
  },
});

// things ride past on a belt; tap the wrong ones out. inst(i, item) draws, station gives seed(i)
export const picker = o => base('picker', o, {
  drag: true, N: 90, gap: .3, speed: 1.6, x0: -2.6, x1: 5, wide: 1.8, top: 10.02,
  fillBelt(run) { this.items = Array.from({ length: this.N }, (_, i) => ({ x: (run ? this.x0 : this.x1 + 2) - i * this.gap, z: this.lanes ? this.lanes[i % this.lanes.length] : (Math.random() * 2 - 1) * this.wide, a: Math.random() * 6.28, bad: i % this.every === (this.every >> 1), s: Math.random(), out: 0 })); this.skin?.(); },
  start() { this.fillBelt(true); this.got = this.miss = this.wrong = 0; this.tb = this.items.filter(q => q.bad).length; this.reset?.(); mui.action(null); },
  tick(dt, I) {
    let left = 0; const Z = q => [q.x, this.top, q.z]; this.items.forEach(q => { q.x += this.speed * dt; if (q.out) q.out += dt; else { if (q.x < this.x1) left++; else if (q.bad && !q.cnt) { q.cnt = 1; this.miss++; mui.toast(this.missed || 'One got through', 0); A.chime(false); } } });
    if (I.pressed) { const live = q => !q.out && q.x > this.x0 - 5 && q.x < this.x1, L = this.items.map(Z); const b = near(this.g, I, L, i => live(this.items[i])), b2 = near(this.g, I, L, i => this.items[i].bad && live(this.items[i])); const k = b2 >= 0 && b >= 0 && Math.hypot(this.items[b2].x - this.items[b].x, this.items[b2].z - this.items[b].z) < (this.soft ?? .5) ? b2 : b; if (k >= 0) { const q = this.items[k]; q.out = .001; A.hit(.25, 1500, .08); if (q.bad) this.got++; else { this.wrong++; mui.toast(this.fine || 'That one was good', 0); } } }
    mui.meter({ label: this.label, v: this.got, lo: this.tb * .96, hi: this.tb, max: this.tb, unit: `of ${this.tb}`, d: 0 }); mui.count(`${left} to come`); sound(this, true); if (!left) mG.finish(clamp(100 * this.got / this.tb - this.wrong * 5, 0, 100), `${this.got} of ${this.tb} caught${this.wrong ? `, ${this.wrong} good ones lost` : ''}`);
  },
  ride(dt, on) { if (!on) this.items.forEach(q => { q.x += dt * this.speed; if (q.x > this.x1 + 2) q.x -= this.N * this.gap; }); this.items.forEach((q, i) => { const k = q.out, hid = q.x < this.x0 - 6 || q.x > this.x1 + 2.6 || k > 1; this.draw(i, q, q.x, this.top + (k ? k * 5 - k * k * 14 : 0), q.z - k * 6, k * 7, hid ? .0001 : 1); }); },
});

// steer a swinging load and lower it onto a mark
export const crane = o => base('crane', o, {
  hold: true, n: 2, top: 19, h0: 15.2, h1: 10.1, clear: 1.9, tol: 8, xs: [3.2, -3.4, 2.6, -2.8], rate: 1.5,
  start() { this.i = 0; this.pts = []; this.reset?.(); this.nx(); mui.action('Hold to lower', true); },
  nx() { this.h = this.h0; this.x = this.xs[this.i % 4]; this.tx = this.x; this.sw = .22; this.av = 0; this.pvx = 0; this.t = 0; this.dn = 0; this.w = 0; this.begin?.(this.i); },
  tick(dt, I) {
    this.t += dt; if (!this.dn) { if (I.down) this.tx += I.dx * 5; this.tx = clamp(this.tx + (I.rt - I.lf) * dt * 3, -4.8, 4.8); const px = this.x; this.x = damp(this.x, this.tx, 3, dt); const v = (this.x - px) / dt, acc = v - this.pvx; this.pvx = v; this.av += (-this.sw * 3.2 - this.av * .6) * dt - acc * .11; this.sw += this.av * dt; if (I.act) this.h -= dt * this.rate; const lx = this.x + Math.sin(this.sw) * (this.top - this.h), gate = this.h1 + this.clear; if (this.h < gate && Math.abs(lx) > .32) { this.h = gate; if (I.act && this.t > this.w) { this.w = this.t + 1.6; mui.toast(this.offMsg || 'Not lined up yet', 0); A.clank(.1, 900); } } if (this.h <= this.h1 + .05) { this.dn = .001; const mm = Math.abs(lx) * 100, s = clamp(104 - Math.max(0, mm - this.tol * .6) * 2.2 - Math.max(0, this.t - 15) * 1.2, 0, 100); this.pts.push(s); A.thump(.8, 58); mG.shake(.03); mui.toast(mm < this.tol ? say(this, 0, 'Set down square') : `Set down ${mm.toFixed(0)} mm off`, s > 70); } }
    else { this.dn += dt; this.h = this.h1; this.sw = damp(this.sw, 0, 6, dt); this.x = damp(this.x, 0, 6, dt); if (this.dn > 1.2) { this.i++; if (this.i >= this.n) return mG.finish(avg(this.pts), this.sum); this.nx(); } }
    mui.meter({ label: 'Distance from the mark', v: Math.min(400, Math.abs(this.x + Math.sin(this.sw) * (this.top - this.h)) * 100), lo: 0, hi: 26, max: 400, unit: 'mm', d: 0 }); mui.count(`${this.item} ${Math.min(this.n, this.i + 1)} of ${this.n}`); A.loop('motor2', I.act ? .10 : .02, 80);
  },
  pose(ld, cb, tr, on, t, hook = 2) { const x = on ? this.x : 0, h = on ? this.h : this.h1 + 2.4, a = on ? this.sw : Math.sin(t) * .05, L = this.top - h; tr.position.x = x; ld.position.set(x + Math.sin(a) * L, h, ld.position.z); ld.rotation.z = a; const y = h + hook; cb.position.set(x + Math.sin(a) * L * .45, (this.top + y) / 2, ld.position.z); cb.scale.y = Math.max(.1, this.top - y + .2); cb.rotation.z = a; },
});
