// Reusable hands-on mechanics. Each returns a station object; the station adds its own machine and visuals through hooks.
// Hooks (all called with this = station): build(g), reset(), begin(i), anim(dt, t, on)
import { THREE, lerp, clamp, sstep, damp, camera } from './engine.js';
import * as A from './audio.js';
let ui, G; export function linkMech(u, g) { ui = u; G = g; }
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ray = new THREE.Raycaster(), hp = V(), pl = new THREE.Plane(), pv = V();
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, val = (v, i, s) => typeof v === 'function' ? v.call(s, i) : v;
export const onPlane = (I, g, n, c) => { ray.setFromCamera(I.ndc, camera); pl.setFromNormalAndCoplanarPoint(pv.set(...n), g.localToWorld(V(...c))); return ray.ray.intersectPlane(pl, hp) ? g.worldToLocal(hp.clone()) : null; };
const sound = (s, on, x = 1) => { for (const k in s.snd || {}) { const [a, b, f, df] = s.snd[k]; A.loop(k, on ? b : a, f && f + (df || 0) * x); } };
const KEYS = { fill: 'Hold Space.', band: 'Up and Down.', strike: 'Press Space.', trace: 'Arrow keys move, hold Space.', aim: 'Arrow keys move, Space places.', pins: 'Hold Space for the next one.', align: 'Arrow keys nudge, Space locks.', order: 'Left and Right choose, Space picks.', lathe: 'Arrow keys move the tool, hold Space.', steady: 'Hold Right. Up and Down trim the speed.', follow: 'Arrow keys steer, hold Space.', crank: 'Hold Right to turn. Up and Down trim the speed.', inspect: 'P passes, R rejects.', picker: 'Click or tap.', crane: 'Left and Right steer, hold Space to lower.' };
const base = (kind, o, m) => { const s = { kind, light: 1, keys: KEYS[kind], cam: [[-.8, 14.4, 9.4], [0, 11, 0], 33], v: 0, p: 0, flow: 0, ph: 'wait', t: 0, i: 0, ang: 0, k: 0, r: -1, o: -1, n0: 0, a: [0, 0], pv: [], done: [], pts: [], s2: 1, f: 0, ok: true, focus() { return V(...(this.fc || [0, 10, 0])); }, ...m, ...o }; s.spin = function (dt, t, on) { this.anim?.(dt, t, on); }; return s; };
const say = (s, k, d) => (s.say && s.say[k]) || d;
const near = (g, I, P, ok) => { let bi = -1, bd = .3; P.forEach((p, i) => { if (!ok(i)) return; pv.set(...p); g.localToWorld(pv); pv.project(camera); const d = Math.hypot((pv.x - I.ndc.x) * camera.aspect, pv.y - I.ndc.y); if (d < bd) { bd = d; bi = i; } }); return bi; };

// hold to raise a value, release inside the band. n items.
export const fill = o => base('fill', o, {
  hold: true,
  start() { this.i = 0; this.pts = []; this.reset?.(); this.next(); ui.action(this.verb, true); },
  next() { this.ph = 'in'; this.t = 0; this.v = this.min || 0; this.flow = 0; this.lo = val(this.band[0], this.i, this); this.hi = val(this.band[1], this.i, this); this.begin?.(this.i); },
  tick(dt, I) {
    this.t += dt; const hold = I.act || I.down, mn = this.min || 0, R = this.max - mn;
    if (this.ph === 'in') { if (this.t > (this.tin ?? .7)) this.ph = 'wait'; }
    else if (this.ph === 'wait') { if (hold) { this.ph = 'go'; this.t = 0; } }
    else if (this.ph === 'go') { this.flow = damp(this.flow, hold ? 1 : 0, 14, dt); if (hold) this.v = Math.min(this.max, this.v + R * val(this.rate, this.i, this) * dt * (.55 + .45 * Math.min(1, this.t * 2))); if (this.v >= this.max || !hold && this.v > mn + R * .08) this.judge(); else if (!hold) this.ph = 'wait'; }
    else if (this.ph === 'out') { this.flow = damp(this.flow, 0, 10, dt); if (this.t > (this.tout ?? 1.1)) { this.i++; if (this.i >= this.n) return G.finish(avg(this.pts), this.sum?.(this.pts) ?? `${this.pts.filter(p => p > 70).length} of ${this.n} on target`); this.next(); } }
    sound(this, this.flow > .3, (this.v - mn) / R); { const j = Math.min(this.i, this.n - 1); ui.meter({ label: val(this.label, j, this), v: this.v, lo: this.lo, hi: this.hi, min: mn, max: this.max, unit: val(this.unit, j, this), d: val(this.d, j, this) ?? 0 }); } ui.count(`${this.item} ${Math.min(this.n, this.i + 1)} of ${this.n}`);
  },
  judge() { this.ph = 'out'; this.t = 0; const m = (this.lo + this.hi) / 2, tol = (this.hi - this.lo) / 2, e = this.v - m, s = clamp(103 - Math.max(0, Math.abs(e) - tol * .8) / tol * 17, 0, 100); this.pts.push(s); this.err = e / tol; ui.toast(Math.abs(e) <= tol ? say(this, 0, 'On target') : e < 0 ? say(this, 1, 'Too little') : say(this, 2, 'Too much'), Math.abs(e) <= tol); this.onDone?.(this.i, s, e / tol); },
});

// keep a drifting value inside the band until the job completes
export const band = o => base('band', o, {
  drag: true,
  start() { this.u = this.u0 ?? .25; this.v = this.v0 ?? this.min ?? 0; this.p = 0; this.inb = this.tot = 0; this.w = 0; this.s2 = this.sub ? this.sub.start ?? 1 : 1; this.T = 0; this.reset?.(); ui.action(this.btn || null); },
  tick(dt, I) {
    this.T += dt; const mn = this.min || 0, R = this.max - mn; if (I.down) this.u = clamp(this.u - I.dy * .5, 0, 1); this.u = clamp(this.u + (I.up - I.dn) * dt * .42, 0, 1);
    const p = this.p, d = (this.drift ? this.drift(this.T, p) : Math.sin(this.T * .8) * .06 + Math.sin(this.T * 2.1) * .03), lo = val(this.band[0], p, this), hi = val(this.band[1], p, this); this.v = damp(this.v, mn + R * clamp(this.u + d, 0, 1), this.inert ?? 2.2, dt);
    if (this.sub) { this.s2 = Math.max(0, this.s2 - dt * this.sub.use); if (I.actDown) { this.s2 = Math.min(1, this.s2 + this.sub.add); this.press = .0001; A.hit(.2, 900, .3); } } if (this.press) this.press = this.press > 1 ? 0 : this.press + dt;
    const ok = this.v >= lo && this.v <= hi && (!this.sub || this.s2 > this.sub.low); this.ok = ok; if (this.T > 1.6) { this.tot += dt; if (ok) this.inb += dt; } this.p = Math.min(1, p + dt / this.dur * (ok ? 1 : .35));
    this.w += dt; if (!ok && this.w > 2.4 && this.T > 2) { this.w = 0; ui.toast(this.sub && this.s2 <= this.sub.low ? this.sub.warn : this.v < lo ? this.warn[0] : this.warn[1], 0); }
    sound(this, true, this.v / this.max); ui.meter({ label: this.label, v: this.v, lo, hi, min: mn, max: this.max, unit: this.unit, d: this.d ?? 0, sub: this.sub && [this.sub.label, this.s2, this.sub.low] }); ui.count(this.prog(this.p));
    if (this.p >= 1) G.finish(clamp(28 + 77 * this.inb / this.tot, 0, 100), this.sum?.() ?? `In the green ${Math.round(100 * this.inb / this.tot)}% of the time`);
  },
});

// something travels to a mark; strike on time
export const strike = o => base('strike', o, {
  start() { this.n0 = 0; this.pts = []; this.o = -1; this.r = -1; this.k = 0; this.reset?.(); this.begin?.(0); ui.action(this.verb); },
  tick(dt, I) {
    const sc = this.scale; if (this.r < 0) { this.o += dt * (this.o < -.3 ? this.fast ?? 1.5 : this.slow ?? .36) * (1 + this.n0 * .02); if (I.actDown && this.o > -.8) { this.r = 0; this.hitDone = 0; this.e = this.o * sc; } else if (this.o > .3) { this.pts.push(0); this.n0++; this.o = -1; ui.toast(say(this, 3, 'Missed it'), 0); this.miss?.(this.n0 - 1); this.begin?.(this.n0); } }
    else { this.r += dt; if (this.r > .08 && !this.hitDone) { this.hitDone = 1; const e = Math.abs(this.e), w = this.win, s = clamp(103 - Math.max(0, e - w * .6) / w * 26, 0, 100); this.pts.push(s); ui.toast(e <= w ? say(this, 0, 'On the mark') : this.e < 0 ? say(this, 1, 'Early') + ` by ${e.toFixed(this.d ?? 0)} ${this.unit}` : say(this, 2, 'Late') + ` by ${e.toFixed(this.d ?? 0)} ${this.unit}`, s > 70); (this.bang || (() => A.thump(1, 64))).call(this); if (this.shake) G.shake(this.shake); this.hit?.(this.n0, s, this.e); } if (this.r > (this.cycle ?? .7)) { this.r = -1; this.o = -1; this.n0++; this.begin?.(this.n0); } }
    this.k = this.r < 0 ? 0 : this.r < .08 ? sstep(0, .08, this.r) : 1 - sstep(.18, (this.cycle ?? .7) - .05, this.r); sound(this, this.r < 0);
    ui.meter({ label: this.label, v: clamp(this.o * sc, -sc * .6, sc * .4), lo: -this.win, hi: this.win, min: -sc * .6, max: sc * .6, unit: this.unit, d: this.d ?? 0 }); ui.count(`${this.item} ${Math.min(this.n, this.n0 + 1)} of ${this.n}`);
    if (this.n0 >= this.n) G.finish(avg(this.pts), this.sum?.(this.pts) ?? `${this.pts.filter(p => p > 70).length} of ${this.n} well timed`);
  },
});

// cover a surface by moving a tool over it. this.hit = mesh with 0..1 uvs, this.cov = coverage texture
export const covTex = (nx, ny) => { const t = new THREE.DataTexture(new Uint8Array(nx * ny * 4), nx, ny); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
export const trace = o => base('trace', o, {
  drag: true, cursor: true, need: .94, rad: 1.6, rate: 5,
  start() { this.cell = new Float32Array(this.nx * this.ny); this.burn = 0; this.bad = {}; this.T = 0; this.live = 0; this.tp = null; this.w = 0; this.reset?.(); this.c0 = this.cell.filter(v => v >= .9).length; this.paint(); ui.action(null); },
  paint() { if (!this.cov) return; const d = this.cov.image.data; for (let i = 0; i < this.cell.length; i++) { const v = Math.min(255, this.cell[i] * 255); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = d[i * 4 + 3] = v; } this.cov.needsUpdate = true; },
  tick(dt, I) {
    this.T += dt; this.w += dt; const hold = I.down || I.act; ray.setFromCamera(I.ndc, camera); const h = ray.intersectObject(this.hit)[0]; this.on = !!h && hold;
    if (h) { this.tp = this.g.worldToLocal(h.point.clone()); this.tn = h.face.normal.clone().transformDirection(this.hit.matrixWorld); this.tuv = h.uv.clone(); }
    let live = 0; if (this.on) { const a = h.uv.x * this.nx - .5, b = h.uv.y * this.ny - .5, r = this.rad, ry = this.rady ?? r; for (let y = Math.max(0, Math.floor(b - ry)); y <= Math.min(this.ny - 1, Math.ceil(b + ry)); y++) for (let x0 = Math.floor(a - r); x0 <= Math.ceil(a + r); x0++) { let x = x0; if (this.wrap) x = (x + this.nx) % this.nx; else if (x < 0 || x >= this.nx) continue; const q = Math.hypot((x0 - a) / r, (y - b) / ry); if (q > 1) continue; const c = y * this.nx + x, v = this.cell[c]; if (v < 1) live = 1; this.cell[c] = Math.min(3, v + dt * this.rate * (1 - q * .7)); if (this.over && this.cell[c] > this.over && !this.bad[c]) { this.bad[c] = 1; this.burn++; if (this.w > 1.8) { this.w = 0; ui.toast(this.warn, 0); } } } this.paint(); }
    this.live = live; let n = 0; for (const v of this.cell) if (v >= .9) n++; const f = (n - this.c0) / (this.cell.length - this.c0); this.f = f; sound(this, this.on, live); ui.meter({ label: this.label, v: f * 100, lo: this.need * 100, hi: 100, max: 100, unit: '%', d: 0 }); ui.count(this.over ? (this.burn ? `${this.burn} ${this.fault}` : `No ${this.fault}`) : `${Math.round(this.T)} s`);
    if (f >= this.need) { this.cell.fill(1); this.paint(); G.finish(clamp(101 - this.burn / this.cell.length * 190 - Math.max(0, this.T - this.par) * .8, 15, 100), this.burn ? `Covered, with ${this.burn} ${this.fault}` : this.good); }
  },
});

// carry a part or tool over a plane and set it down on marks
export const aim = o => base('aim', o, {
  drag: true, cursor: true, reach: .8,
  start() { this.done = this.marks.map(() => 0); this.pts = []; this.cur = V(...this.marks[0]).add(V(0, 0, 1)); this.k = 0; this.r = -1; this.T = 0; this.reset?.(); ui.action(null); },
  tick(dt, I) {
    this.T += dt; const h = onPlane(I, this.g, this.pn || [0, 1, 0], this.marks[0]); if (h && this.r < 0) this.cur.lerp(h, 1 - Math.exp(-22 * dt));
    if ((I.pressed || I.actDown) && this.r < 0 && h) { this.cur.copy(h); let bi = -1, bd = this.reach; this.marks.forEach((m, i) => { if (this.done[i]) return; const d = this.cur.distanceTo(pv.set(...m)); if (d < bd) { bd = d; bi = i; } }); if (bi < 0) { ui.toast(this.off || 'Nothing to line up with there', 0); A.hit(.1, 600, .05); } else { this.r = 0; this.b = bi; this.d0 = bd; this.fired = 0; } }
    if (this.r >= 0) { this.r += dt; if (this.r > .08 && !this.fired) { this.fired = 1; const mm = this.d0 * (this.mm ?? 100), s = clamp(104 - Math.max(0, mm - this.tol * .5) / this.tol * 22, 0, 100); this.done[this.b] = 1; this.pts.push(s); ui.toast(mm <= this.tol ? say(this, 0, 'Dead on') : `Off by ${mm.toFixed(0)} mm`, s > 70); this.put?.(this.b, this.cur.clone(), s); } if (this.r > (this.cycle ?? .35)) this.r = -1; }
    this.k = this.r < 0 ? 0 : Math.sin(clamp(this.r / (this.cycle ?? .35)) * Math.PI); sound(this, true); const n = this.pts.length, N = this.marks.length; ui.meter({ label: this.label, v: n, lo: N * .97, hi: N, max: N, unit: `of ${N}`, d: 0 }); ui.count(n ? `Accuracy ${avg(this.pts).toFixed(0)}%` : 'Pick a mark');
    if (n >= N && this.r < 0) G.finish(avg(this.pts) - Math.max(0, this.T - this.par) * .7, `${N} placed, ${this.pts.filter(p => p > 80).length} spot on`);
  },
});

// go to each point and hold to a target value; optional required order
export const pins = o => base('pins', o, {
  drag: true, cursor: true,
  start() { this.done = this.points.map(() => 0); this.pv = this.points.map(() => 0); this.pts = []; this.sel = -1; this.v = 0; this.n0 = 0; this.pen = 0; this.reset?.(); ui.action(this.verb, true); },
  tick(dt, I) {
    const next = this.seq ? this.seq[this.n0] : this.done.findIndex(d => !d); this.want = next;
    if (this.sel < 0 && (I.pressed || I.actDown)) { let b = I.actDown && !I.pressed ? next : near(this.g, I, this.points, i => !this.done[i]); if (b >= 0 && this.seq && b !== next) { ui.toast(this.orderMsg || 'Follow the lit order', 0); A.chime(false); this.pen += 4; b = -1; } if (b >= 0) { this.sel = b; this.v = this.min || 0; } }
    const hold = I.act || I.down, i = this.sel, mn = this.min || 0, R = this.max - mn, [lo, hi] = this.band; this.flow = 0;
    if (i >= 0) { if (hold && this.v < this.max) { this.flow = 1; this.v = Math.min(this.max, this.v + R * val(this.rate, i, this) * dt); this.pv[i] = (this.v - mn) / R; } else if (this.v < mn + R * .1) { this.sel = -1; } else { const m = (lo + hi) / 2, tol = (hi - lo) / 2, e = this.v - m, s = clamp(103 - Math.max(0, Math.abs(e) - tol * .8) / tol * 17, 0, 100); this.done[i] = 1; this.pts.push(s); this.n0++; this.sel = -1; ui.toast(Math.abs(e) <= tol ? say(this, 0, 'Just right') : e < 0 ? say(this, 1, 'Too loose') : say(this, 2, 'Too tight'), s > 72); this.set?.(i, s, e / tol); } }
    sound(this, this.flow > 0, (this.v - mn) / R); ui.meter({ label: this.label, v: this.v, lo, hi, min: mn, max: this.max, unit: this.unit, d: this.d ?? 0 }); ui.count(`${this.item} ${Math.min(this.points.length, this.n0 + 1)} of ${this.points.length}`);
    if (this.n0 >= this.points.length) { this.te = (this.te || 0) + dt; if (this.te > .9) { this.te = 0; G.finish(avg(this.pts) - this.pen, this.sum?.(this.pts) ?? `${this.pts.filter(p => p > 72).length} of ${this.points.length} right first time`); } }
  },
});

// two-axis alignment; lock when it looks right
export const align = o => base('align', o, {
  drag: true,
  start() { this.i = 0; this.pts = []; this.reset?.(); this.next(); ui.action(this.verb || 'Lock it'); },
  next() { const a = Math.random() * 6.28, r = this.off0 ?? .8; this.a = [Math.cos(a) * r, (this.one ? (a > 3.14 ? 1 : -1) : Math.sin(a)) * r]; if (this.one) this.a[0] = 0; this.t = 0; this.lock = 0; this.begin?.(this.i); },
  tick(dt, I) {
    this.t += dt; if (!this.lock) { const g = this.gain ?? .55; if (!this.one) this.a[0] += (I.down ? I.dx * g : 0) + (I.rt - I.lf) * dt * .28; this.a[1] += (I.down ? -I.dy * g : 0) + (I.up - I.dn) * dt * .28; this.a[0] = clamp(this.a[0], -1.3, 1.3); this.a[1] = clamp(this.a[1], -1.3, 1.3); }
    const e = Math.hypot(...this.a), mm = e * this.span; if (I.actDown && !this.lock && this.t > .4) { this.lock = .001; const s = clamp(104 - Math.max(0, mm - this.tol * .5) / this.tol * 20, 0, 100); this.pts.push(s); ui.toast(mm <= this.tol ? say(this, 0, 'Perfectly aligned') : `Out by ${mm.toFixed(this.d ?? 1)} ${this.unit}`, s > 70); A.clank(.12, 1800); this.onDone?.(this.i, s); }
    if (this.lock) { this.lock += dt; if (this.lock > 1.1) { this.i++; if (this.i >= this.n) return G.finish(avg(this.pts), this.sum?.(this.pts) ?? `${this.pts.filter(p => p > 80).length} of ${this.n} locked true`); this.next(); } }
    sound(this, true); if (this.blind) ui.meter(null); else ui.meter({ label: this.label, v: mm, lo: 0, hi: this.tol, max: this.span * 1.3, unit: this.unit, d: this.d ?? 1 }); ui.count(`${this.item} ${Math.min(this.n, this.i + 1)} of ${this.n}`);
  },
});

// pick the right part next. parts: [{name, at, to, rot, rot2}] with this.obj[i] objects
export const order = o => base('order', o, {
  drag: true,
  start() { this.n0 = 0; this.pen = 0; this.T = 0; this.kb = 0; this.fly = this.parts.map(() => -1); this.reset?.(); this.parts.forEach((p, i) => this.pose(i, 0)); ui.action(null); ui.mini(null); },
  pose(i, k) { const p = this.parts[i], q = this.obj[i], e = k * k * (3 - 2 * k), r0 = p.rot || [0, 0, 0], r1 = p.rot2 || r0; q.position.set(...p.at.map((v, j) => lerp(v, p.to[j], e))); q.position.y += Math.sin(k * Math.PI) * (p.arc ?? 1); q.rotation.set(...r0.map((v, j) => lerp(v, r1[j], e))); },
  tick(dt, I) {
    this.T += dt; const N = this.parts.length, left = this.parts.map((p, i) => i).filter(i => this.fly[i] < 0); if ((I.rt || I.lf) && !(this.kt > this.T)) { this.kt = this.T + .22; this.kb = (this.kb + (I.rt ? 1 : left.length - 1)) % Math.max(1, left.length); this.kon = 1; }
    let b = -1; if (I.pressed) b = near(this.g, I, this.parts.map(p => p.at), i => this.fly[i] < 0); else if (I.actDown && this.kon) b = left[this.kb % left.length];
    if (b >= 0) { const want = this.parts[this.n0], same = this.parts[b].name === want.name; if (same) { if (b !== this.n0) { const t = this.parts[b], tmp = { at: t.at, rot: t.rot }; t.at = want.at; t.rot = want.rot; want.at = tmp.at; want.rot = tmp.rot; this.pose(b, 0); } this.fly[this.n0] = 0; this.n0++; A.hit(.25, 1700, .08); } else { this.pen++; ui.toast(`That is the ${this.parts[b].name}. Next is the ${want.name}.`, 0); A.chime(false); } }
    this.fly.forEach((f, i) => { if (f >= 0 && f < 1) { this.fly[i] = Math.min(1, f + dt * 2.1); this.pose(i, this.fly[i]); if (this.fly[i] >= 1) { A.clank(.1, 1500); this.placed?.(i); } } }); left.forEach((i, j) => { if (this.kon && j === this.kb % left.length) this.obj[i].position.y = this.parts[i].at[1] + .15 + Math.sin(this.T * 8) * .04; else if (this.fly[i] < 0) this.obj[i].position.y = this.parts[i].at[1]; });
    ui.meter({ label: this.n0 < N ? `Next: ${this.parts[this.n0].name}` : 'All fitted', v: this.n0, lo: N * .97, hi: N, max: N, unit: `of ${N}`, d: 0 }); ui.count(this.pen ? `${this.pen} wrong pick${this.pen > 1 ? 's' : ''}` : 'No wrong picks'); sound(this, true);
    if (this.n0 >= N && this.fly.every(f => f >= 1)) { this.te = (this.te || 0) + dt; if (this.te > (this.hang ?? 1)) { this.te = 0; G.finish(clamp(100 - this.pen * 9 - Math.max(0, this.T - this.par) * 1.2, 0, 100), this.pen ? `Assembled with ${this.pen} wrong picks` : 'Assembled with no wrong picks'); } }
  },
});

// turn a rotating blank to a target profile. axis: 'y' or 'x'; this.r radii from a0 to a1
export const lathe = o => base('lathe', o, {
  drag: true, cursor: true, K: 90, wid: .10, cut: 2.2,
  start() { this.r = new Float32Array(this.K).fill(this.R0); this.tgt = Array.from({ length: this.K }, (_, i) => this.want(i / (this.K - 1))); this.tx = .5; this.tr = this.R0 + .5; this.T = 0; this.w = 0; this.live = 0; this.reset?.(); this.shape?.(); ui.action('Finished'); ui.mini(c => this.map(c)); },
  map(c) { const W = c.canvas.width, H = c.canvas.height, m = Math.max(this.R0, ...this.tgt) * 1.1, X = i => 20 + (W - 40) * i / (this.K - 1), Y = r => H - 8 - (H - 20) * r / m; c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(X(0), H - 8); this.r.forEach((r, i) => c.lineTo(X(i), Y(r))); c.lineTo(X(this.K - 1), H - 8); c.fill(); c.strokeStyle = '#7ee08a'; c.lineWidth = 5; c.beginPath(); this.tgt.forEach((r, i) => i ? c.lineTo(X(i), Y(r)) : c.moveTo(X(0), Y(r))); c.stroke(); c.fillStyle = '#ffc62e'; c.beginPath(); c.arc(X(this.tx * (this.K - 1)), clamp(Y(this.tr), 8, H), 9, 0, 7); c.fill(); },
  tick(dt, I) {
    this.T += dt; this.w += dt; const h = onPlane(I, this.g, [0, 0, 1], [this.ax[0], this.ax[1], 0]); if (h) { const along = this.axis === 'x' ? (h.x - this.a0) / (this.a1 - this.a0) : (h.y - this.a0) / (this.a1 - this.a0), rad = this.axis === 'x' ? (this.below ? this.ax[1] - h.y : h.y - this.ax[1]) : (this.left ? this.ax[0] - h.x : h.x - this.ax[0]); this.tx = damp(this.tx, clamp(along, -.05, 1.05), 16, dt); this.tr = damp(this.tr, I.down || I.act ? Math.max(.05, rad) : Math.max(rad, this.R0 + .25), 9, dt); }
    let live = 0, un = 0, n = 0, e = 0; const L = Math.abs(this.a1 - this.a0); for (let i = 0; i < this.K; i++) { const d = Math.abs(i / (this.K - 1) - this.tx) * L; if (d < this.wid) { const lim = this.tr + d * d * 2; if (this.r[i] > lim) { live = 1; this.r[i] = Math.max(lim, this.r[i] - this.cut * dt); } } const q = this.r[i] - this.tgt[i]; e += Math.abs(q); if (Math.abs(q) < this.tol) n++; if (q < -this.tol * 1.5) un++; }
    if (live) this.shape(); this.live = live; this.fit = n / this.K; if (un > (this.un0 || 0) + 2 && this.w > 1.6) { this.w = 0; this.un0 = un; ui.toast('Too deep: that cut went under the line', 0); } sound(this, live > 0);
    ui.meter({ label: 'Matches the outline', v: this.fit * 100, lo: 92, hi: 100, max: 100, unit: '%', d: 0 }); ui.count(un ? 'Undercut in places' : 'No undercuts'); if (this.fit > (this.full ?? .97) || I.actDown && this.fit > .4) { this.un0 = 0; G.finish(clamp(this.fit * 104 - Math.max(0, this.T - this.par) * .4, 0, 100), `${Math.round(this.fit * 100)}% of the profile is within tolerance`); } else if (I.actDown) ui.toast('There is still a lot to remove', 0);
  },
});

// move along a line at an even speed
export const steady = o => base('steady', o, {
  drag: true, need: 1,
  start() { this.p = 0; this.v = 0; this.q = []; this.i = 0; this.w = 0; this.idle = 0; this.T = 0; this.reset?.(); ui.action(null); },
  tick(dt, I) {
    this.T += dt; this.w += dt; const hold = I.down || I.rt || I.act; const want = I.down ? Math.max(0, I.dx) / dt * (this.gain ?? 1) / Math.min(1, camera.aspect / 1.2) * this.max * .9 : I.rt ? (this.v + (I.up ? 1 : I.dn ? -1 : .25) * this.max * .3) : 0; this.v = damp(this.v, hold ? Math.min(this.max, want) : 0, I.down ? 3.2 : 4, dt); const [lo, hi] = this.band; this.on = hold && this.v > this.max * .04; const ok = this.v >= lo && this.v <= hi;
    if (this.on) { const p0 = this.p; this.p = Math.min(1, this.p + this.v / this.len * dt); const a = Math.floor(p0 * 100), b = Math.floor(this.p * 100); for (let i = a; i < b; i++) this.q[i] = ok ? 1 : this.v < lo ? .4 : .5, this.cell?.(i, ok, this.v); if (!ok && this.w > 1.7 && this.p > .04) { this.w = 0; ui.toast(this.v < lo ? this.warn[0] : this.warn[1], 0); } }
    sound(this, this.on, this.v / this.max); ui.meter({ label: this.label, v: this.v, lo, hi, max: this.max, unit: this.unit, d: this.d ?? 0 }); ui.count(`${this.item} ${this.i + 1} of ${this.n}, ${Math.round(this.p * 100)}%`);
    if (this.p >= 1) { this.all = (this.all || []).concat(this.q); this.q = []; this.i++; if (this.i >= this.n) { const s = avg(this.all) * 104; this.all = []; return G.finish(clamp(s - 2, 0, 100), this.sum); } this.p = 0; this.begin?.(this.i); A.chime(true); }
  },
});
export { ui as mui, G as mG, near, base, sound, say, avg, val };
