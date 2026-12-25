// Volcano Ring 1974. Produced by Jack Orville Rose Jr. Turns track data into roads: shape, height, walls, surfaces, other routes and racing lines.
import { clamp, lerp, smooth, noise, fbm } from '../core/util.js';
import { island } from './island.js';
export const DS = 4; // metres between road samples
export const SURF = { // grip, rolling drag, bumpiness (m)
  asphalt: [1, 0, .003], kerb: [.96, 0, .018], cobble: [.9, .003, .012], wood: [.88, .002, .012], dirt: [.74, .02, .03], grass: [.56, .06, .035], sand: [.6, .085, .03], gravel: [.6, .07, .03], ash: [.72, .03, .02], snow: [.62, .025, .015], pave: [.95, .004, .004], wet: [.8, .004, 0]
};
const VERGE = { pit: 'pave', lava: 'sand', palm: 'grass', sea: 'pave', crater: 'ash' };
function roundPoly(P, closed) { // corners become arcs, sampled about every 2 m
  const n = P.length, out = [], push = (x, z) => { const l = out[out.length - 1]; if (!l || Math.hypot(l[0] - x, l[1] - z) > .01) out.push([x, z]); };
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / 2)); for (let i = 0; i < k; i++) push(lerp(a[0], b[0], i / k), lerp(a[1], b[1], i / k)); };
  const C = P.map((p, i) => {
    if (!closed && (i === 0 || i === n - 1)) return { a: p, b: p };
    const q = P[(i + n - 1) % n], r = P[(i + 1) % n]; let ux = q[0] - p[0], uz = q[1] - p[1], vx = r[0] - p[0], vz = r[1] - p[1]; const lu = Math.hypot(ux, uz), lv = Math.hypot(vx, vz); ux /= lu; uz /= lu; vx /= lv; vz /= lv;
    const ang = Math.acos(clamp(ux * vx + uz * vz, -1, 1)), half = ang / 2; let t = (p[2] || 60) / Math.tan(half); t = Math.min(t, lu * .49, lv * .49); const R = t * Math.tan(half);
    const a = [p[0] + ux * t, p[1] + uz * t], b = [p[0] + vx * t, p[1] + vz * t], h = R / Math.sin(half), bx = ux + vx, bz = uz + vz, bl = Math.hypot(bx, bz) || 1, c = [p[0] + bx / bl * h, p[1] + bz / bl * h];
    return { a, b, c, R };
  });
  for (let i = 0; i < n; i++) {
    const k = C[i]; if (k.c) { let a0 = Math.atan2(k.a[1] - k.c[1], k.a[0] - k.c[0]), a1 = Math.atan2(k.b[1] - k.c[1], k.b[0] - k.c[0]), d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const m = Math.max(2, Math.round(Math.abs(d) * k.R / 2)); for (let j = 0; j <= m; j++) push(k.c[0] + Math.cos(a0 + d * j / m) * k.R, k.c[1] + Math.sin(a0 + d * j / m) * k.R); } else push(...k.a);
    if (closed || i < n - 1) seg(k.b, C[(i + 1) % n].a);
  }
  return out;
}
function blur(a, sig, closed) { const n = a.length, r = Math.ceil(sig * 2.6), w = []; let t = 0; for (let i = -r; i <= r; i++) { const v = Math.exp(-i * i / (2 * sig * sig)); w.push(v); t += v; } const o = new Float64Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = -r; j <= r; j++) { let k = i + j; k = closed ? (k % n + n) % n : clamp(k, 0, n - 1); s += a[k] * w[j + r]; } o[i] = s / t; } return o; }
function resample(pts, closed, ds) { const P = closed ? [...pts, pts[0]] : pts, acc = [0]; for (let i = 1; i < P.length; i++) acc.push(acc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = acc[acc.length - 1], n = Math.max(3, Math.round(L / ds)), x = new Float64Array(closed ? n : n + 1), z = new Float64Array(x.length); let j = 0; for (let i = 0; i < x.length; i++) { const s = L * i / n; while (j < acc.length - 2 && acc[j + 1] < s) j++; const t = (s - acc[j]) / (acc[j + 1] - acc[j] || 1); x[i] = lerp(P[j][0], P[j + 1][0], t); z[i] = lerp(P[j][1], P[j + 1][1], t); } return { x, z, L, n: x.length, ds: L / n }; }
class Path {
  constructor(o, closed) { Object.assign(this, o); this.closed = closed; }
  wrap(i) { return this.closed ? (i % this.n + this.n) % this.n : clamp(i, 0, this.n - 1); }
  frames() {
    const n = this.n; this.tx = new Float64Array(n); this.tz = new Float64Array(n); this.k = new Float64Array(n);
    for (let i = 0; i < n; i++) { const a = this.wrap(i - 1), b = this.wrap(i + 1), dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a], l = Math.hypot(dx, dz) || 1; this.tx[i] = dx / l; this.tz[i] = dz / l; }
    for (let i = 0; i < n; i++) { const a = this.wrap(i - 1), b = this.wrap(i + 1); this.k[i] = (this.tx[a] * this.tz[b] - this.tz[a] * this.tx[b]) / ((this.closed || (i && i < n - 1) ? 2 : 1) * this.ds); }
    this.k = blur(this.k, 2, this.closed);
  }
  // nearest point: hint is a sample index or -1 for a full search. s along, d to the right.
  near(x, z, hint, out, win = 14) {
    let bi = 0, bd = 1e18; if (hint < 0) { for (let i = 0; i < this.n; i++) { const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2; if (d < bd) { bd = d; bi = i; } } }
    else { for (let k = -win; k <= win; k++) { const i = this.wrap((hint | 0) + k), d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2; if (d < bd) { bd = d; bi = i; } } }
    let f = ((x - this.x[bi]) * this.tx[bi] + (z - this.z[bi]) * this.tz[bi]) / this.ds; f = clamp(f, -.75, .75); let i0 = bi, t = f; if (f < 0) { i0 = this.wrap(bi - 1); t = f + 1; if (!this.closed && bi === 0) { i0 = 0; t = 0; } }
    const i1 = this.wrap(i0 + 1), px = lerp(this.x[i0], this.x[i1], t), pz = lerp(this.z[i0], this.z[i1], t); let tx = lerp(this.tx[i0], this.tx[i1], t), tz = lerp(this.tz[i0], this.tz[i1], t); const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    out.i = i0; out.j = i1; out.t = t; out.s = (i0 + t) * this.ds; out.d = -(x - px) * tz + (z - pz) * tx; out.over = (x - px) * tx + (z - pz) * tz; out.tx = tx; out.tz = tz; return out;
  }
  at(a, o) { return lerp(a[o.i], a[o.j], o.t); }
  pos(s, d, out) { let q = s / this.ds; if (this.closed) q = (q % this.n + this.n) % this.n; else q = clamp(q, 0, this.n - 1.001); const i = Math.floor(q), j = this.wrap(i + 1), t = q - i; const tx = lerp(this.tx[i], this.tx[j], t), tz = lerp(this.tz[i], this.tz[j], t), l = Math.hypot(tx, tz) || 1; out.tx = tx / l; out.tz = tz / l; out.x = lerp(this.x[i], this.x[j], t) - out.tz * d; out.z = lerp(this.z[i], this.z[j], t) + out.tx * d; out.i = i; out.j = j; out.t = t; out.y = lerp(this.y[i], this.y[j], t) + lerp(this.bank[i], this.bank[j], t) * clamp(d, -this.hw, this.hw); return out; }
}
export class Track {
  constructor(def, mirror = false, quick = false) {
    this.def = def; this.mirror = mirror; const m = mirror ? -1 : 1, [cx, cz, rot] = def.at, c = Math.cos(rot), s = Math.sin(rot);
    this.W = p => [m * (cx + p[0] * c - p[1] * s), cz + p[0] * s + p[1] * c, p[2]]; this.isle = (x, z) => island(m * x, z); this.centre = this.W([0, 0]);
    let raw = roundPoly(def.pts.map(this.W), true); const a = resample(raw, true, 2), sx = blur(a.x, 3.6, true), sz = blur(a.z, 3.6, true), r = resample([...sx].map((x, i) => [x, sz[i]]), true, DS);
    // start line: middle of the longest straight
    const p0 = new Path({ ...r }, true); p0.frames(); const ban = new Uint8Array(p0.n); for (const o of def.alts || []) { const A = {}, B = {}, f = this.W(o.from), t = this.W(o.to); p0.near(f[0], f[1], -1, A); p0.near(t[0], t[1], -1, B); let i0 = A.i, i1 = B.i; if (((i1 - i0) % p0.n + p0.n) % p0.n > p0.n / 2) [i0, i1] = [i1, i0]; for (let k = -12; k <= ((i1 - i0) % p0.n + p0.n) % p0.n + 6; k++) ban[p0.wrap(i0 + k)] = 1; }
    let best = 0, bs = 0, run = 0; for (let i = 0; i < p0.n * 2; i++) { const k = i % p0.n; if (Math.abs(p0.k[k]) < .0032 && !ban[k]) { run++; if (run > best && run < p0.n) { best = run; bs = i; } } else run = 0; }
    this.straight = best * r.ds;
    const st = def.start != null ? def.start : bs - Math.round(best * .3), roll = A => Float64Array.from(A, (_, i) => A[p0.wrap(i + st)]);
    this.main = new Path({ x: roll(r.x), z: roll(r.z), n: r.n, ds: r.ds, L: r.L, hw: def.hw, surf: 'asphalt', kind: 'main' }, true); this.main.frames(); this.L = r.L; this.verge = VERGE[def.place];
    this.heights(); this.alts = (def.alts || []).map((o, i) => this.alt(o, i)); this.paths = [this.main, ...this.alts]; if (!quick) this.walls(); this.kerbs(); this.name = def.name; this.id = def.id;
    const pt = this.W(def.part || [0, 0]); this.part = this.alts[0] ? this.alts[0].pos(this.alts[0].L * .5, 0, {}) : { x: pt[0], z: pt[1] };
    this.detour = this.alts.find(a => a.kind === 'detour') || null; this.cut = this.alts.find(a => a.kind === 'cut') || null; this.closed = false; // true once the last-lap detour is open
    this.routes = {};
  }
  heights() {
    const p = this.main, n = p.n, y = new Float64Array(n); for (let i = 0; i < n; i++) y[i] = Math.max(5, this.isle(p.x[i], p.z[i]));
    let h = blur(y, 36, true); const mean = h.reduce((a, b) => a + b, 0) / n; for (let i = 0; i < n; i++) h[i] = Math.max(6, mean + (h[i] - mean) * .8);
    const o = {}; for (const [bx, bz, amp, sig] of this.def.bumps || []) { const w = this.W([bx, bz]); p.near(w[0], w[1], -1, o); const c = o.i; for (let k = -n >> 1; k < n >> 1; k++) { const d = k * p.ds; if (Math.abs(d) < sig * 4) h[p.wrap(c + k)] += amp * Math.exp(-d * d / (2 * sig * sig)); } }
    const lim = .085 * p.ds; for (let it = 0; it < 400; it++) { let ch = 0; for (let i = 0; i < n; i++) { const j = p.wrap(i + 1), d = h[j] - h[i]; if (Math.abs(d) > lim) { const e = (Math.abs(d) - lim) * .5 * Math.sign(d); h[i] += e; h[j] -= e; ch = 1; } } if (!ch) break; }
    h = blur(h, 3, true); for (let i = 0; i < n; i++) h[i] = Math.max(5, h[i]); p.y = h; p.bank = new Float64Array(n); for (let i = 0; i < n; i++) p.bank[i] = clamp(-p.k[i] * 5.2, -.085, .085); p.bank = blur(p.bank, 6, true); // the outside edge is higher
  }
  alt(o, idx) {
    const m = this.main, a = {}, b = {}, W = this.W, f = W(o.from), t = W(o.to); m.near(f[0], f[1], -1, a); m.near(t[0], t[1], -1, b); let s0 = a.s, s1 = b.s; const rev = ((s1 - s0) % m.L + m.L) % m.L > m.L * .5; if (rev) [s0, s1] = [s1, s0]; const mid = o.pts.map(W); if (rev) mid.reverse();
    const P0 = m.pos(s0, 0, {}), P1 = m.pos(s1, 0, {}), q = (P, k) => [P.x + P.tx * k, P.z + P.tz * k, 60];
    const raw = resample(roundPoly([[P0.x, P0.z], q(P0, 30), ...mid.map(v => [v[0], v[1], 48]), q(P1, -30), [P1.x, P1.z]], false), false, 2), bx = blur(raw.x, 5, false), bz = blur(raw.z, 5, false);
    const r = resample([...bx].map((x, i) => [x, bz[i]]), false, DS), p = new Path({ x: r.x, z: r.z, n: r.n, ds: r.ds, L: r.L, hw: o.hw, surf: o.surf, kind: o.kind, name: o.name, s0, s1, idx: idx + 1 }, false); p.frames();
    p.span = ((s1 - s0) % m.L + m.L) % m.L; const n = p.n, y = new Float64Array(n), h = {}; let e0 = 0, e1 = n - 1; // inside the main road the height is the main road's
    const inside = i => { m.near(p.x[i], p.z[i], -1, h); return Math.abs(h.d) < m.hw + 3; }; while (e0 < n && inside(e0)) { y[e0] = m.at(m.y, h) + m.at(m.bank, h) * clamp(h.d, -m.hw, m.hw); e0++; } while (e1 > e0 && inside(e1)) { y[e1] = m.at(m.y, h) + m.at(m.bank, h) * clamp(h.d, -m.hw, m.hw); e1--; }
    const A = y[Math.max(0, e0 - 1)], B = y[Math.min(n - 1, e1 + 1)], N = e1 - e0 + 2, nat = []; for (let i = e0; i <= e1; i++) nat.push(this.isle(p.x[i], p.z[i])); const ns = nat.length > 3 ? blur(nat, 10, false) : nat;
    for (let i = e0; i <= e1; i++) { const u = (i - e0 + 1) / N, base = lerp(A, B, smooth(0, 1, u) * .5 + u * .5), w = Math.sin(Math.PI * u) ** 2; y[i] = Math.max(4, base + w * clamp((ns[i - e0] - base) * .35, -5, 7)); }
    p.y = blur(y, 2.5, false); p.bank = new Float64Array(n); p.e0 = e0; p.e1 = e1; return p;
  }
  walls() { // how far the player may go each side: verge, cut down inside tight corners and where two roads run close
    const cap = (p, base) => { p.wl = new Float64Array(p.n).fill(p.hw + base); p.wr = new Float64Array(p.n).fill(p.hw + base); for (let i = 0; i < p.n; i++) { const R = 1 / Math.max(1e-5, Math.abs(p.k[i])), lim = Math.max(p.hw + .8, R * .82); if (p.k[i] > 0) p.wr[i] = Math.min(p.wr[i], lim); else p.wl[i] = Math.min(p.wl[i], lim); const w = .75 + .5 * noise(i * .05 + p.n, 3.3 + (p.idx || 0)), w2 = .75 + .5 * noise(i * .05, 77.3 + (p.idx || 0)); p.wl[i] = p.hw + (p.wl[i] - p.hw) * Math.min(1, w); p.wr[i] = p.hw + (p.wr[i] - p.hw) * Math.min(1, w2); } };
    const m = this.main; cap(m, this.def.verge); for (const a of this.alts) cap(a, Math.min(2.4, this.def.verge));
    for (let i = 0; i < m.n; i++) for (let j = i + 12; j < m.n; j++) { if (m.n - (j - i) < 12) continue; const dx = m.x[j] - m.x[i], dz = m.z[j] - m.z[i], d = Math.hypot(dx, dz); if (d > 44) continue; const c = Math.max(m.hw + .5, d * .5 - .8), side = -dx * m.tz[i] + dz * m.tx[i], sj = dx * m.tz[j] - dz * m.tx[j]; if (side > 0) m.wr[i] = Math.min(m.wr[i], c); else m.wl[i] = Math.min(m.wl[i], c); if (sj > 0) m.wr[j] = Math.min(m.wr[j], c); else m.wl[j] = Math.min(m.wl[j], c); }
    for (const p of this.paths) for (const k of ['wl', 'wr']) { const a = Float64Array.from(p[k]); for (let i = 0; i < p.n; i++) { let v = 1e9; for (let d = -4; d <= 4; d++) v = Math.min(v, a[p.wrap(i + d)]); p[k][i] = v; } p[k] = blur(p[k], 2.5, p.closed); }
  }
  kerbs() { const m = this.main; m.kl = new Uint8Array(m.n); m.kr = new Uint8Array(m.n); for (let i = 0; i < m.n; i++) { const k = m.k[i]; if (Math.abs(k) > .0065) { const a = k > 0 ? m.kr : m.kl; for (let d = -4; d <= 4; d++) a[m.wrap(i + d)] = 1; } const e = m.k[m.wrap(i - 9)]; if (Math.abs(e) > .008 && Math.abs(k) < Math.abs(e)) (e > 0 ? m.kl : m.kr)[i] = 1; } }
  // surface under a point. st keeps hints between calls: { m, a[], det }. Returns height, slope, surface, wall overlap.
  hint() { return { m: -1, a: this.alts.map(() => -1), det: false, on: 0 }; }
  profile(p, h, e0) { const d = h.d, ad = Math.abs(d), hw = p.hw; let y = p.at(p.y, h) + p.at(p.bank, h) * clamp(d, -hw, hw), surf = p.surf, bump = 0; if (ad > hw) { const e = ad - hw, kb = p.kl && (d < 0 ? p.kl : p.kr)[h.i]; if (kb && e < 1.15) { surf = 'kerb'; y += .05 * Math.min(1, e / .35); bump = .012 * Math.sin(h.s * 4.2); } else { surf = p === this.main ? this.verge : p.surf === 'cobble' || p.surf === 'wood' ? 'pave' : 'dirt'; y += (kb ? .05 : 0) * Math.max(0, 1 - (e - 1.15)) - .012 * e; } } e0.y = y + bump; e0.surf = surf; return e0; }
  ground(x, z, st, out) {
    const m = this.main, H = _H, E = _E; m.near(x, z, st.m, H); if (st.m >= 0 && Math.abs(H.d) > 60) m.near(x, z, -1, H); st.m = H.i; const am = Math.abs(H.d), wm = H.d < 0 ? m.at(m.wl, H) : m.at(m.wr, H); let over = am - wm; this.profile(m, H, E);
    if (st.det && this.detour) { const a = this.detour, q = ((H.s - a.s0) % m.L + m.L) % m.L; if (q > 46 && q < a.span - 46) over = Math.max(over, Math.min(q - 46, a.span - 46 - q)); }
    out.y = E.y; out.surf = E.surf; out.s = H.s; out.d = H.d; out.tx = H.tx; out.tz = H.tz; out.p = 0; out.over = over; out.wall = wm; out.prog = H.s; let best = over;
    for (let k = 0; k < this.alts.length; k++) {
      const a = this.alts[k]; if (a.kind === 'detour' && !st.det) continue; const q = ((H.s - a.s0) % m.L + m.L) % m.L, onA = st.on === k + 1; if (!onA && !(q < a.span + 12 || q > m.L - 12)) { st.a[k] = -1; continue; }
      const h = _A; a.near(x, z, st.a[k], h, 10); if (st.a[k] >= 0 && Math.abs(h.d) > 40) a.near(x, z, -1, h); st.a[k] = h.i; const aw = h.d < 0 ? a.at(a.wl, h) : a.at(a.wr, h), end = Math.max(0, Math.abs(h.over) - 1), ov = Math.max(Math.abs(h.d) - aw, end); this.profile(a, h, _E2);
      const onRoad = Math.abs(h.d) <= a.hw && ov <= 0; let use = false;
      if (over <= 0) { if (ov <= .5 && am > m.hw) { const w = smooth(m.hw + 5, m.hw + .4, am); out.y = lerp(_E2.y, out.y, w); if (onRoad) { out.surf = _E2.surf; use = am > m.hw + 2; } } } else if (ov < best) { use = true; out.y = _E2.y; out.surf = _E2.surf; best = ov; out.over = ov; out.wall = aw; }
      if (use) { out.p = k + 1; out.as = h.s; out.d = h.d; out.tx = h.tx; out.tz = h.tz; out.prog = (a.s0 + a.span * clamp(h.s / a.L, 0, 1)) % m.L; }
    }
    st.on = out.p; return out;
  }
  // a route is one closed way round: the main road, or the main road with one part swapped for another road
  route(kind) {
    if (this.routes[kind]) return this.routes[kind]; const m = this.main, alt = kind === 'cut' ? this.cut : kind === 'detour' ? this.detour : null, R = { x: [], z: [], y: [], tx: [], tz: [], hw: [], g: [], s: [], p: [], d0: [] };
    const add = (p, i, s, id) => { R.x.push(p.x[i]); R.z.push(p.z[i]); R.y.push(p.y[i]); R.tx.push(p.tx[i]); R.tz.push(p.tz[i]); R.hw.push(p.hw); R.g.push(SURF[p.surf][0]); R.s.push(s); R.p.push(id); };
    if (!alt) for (let i = 0; i < m.n; i++) add(m, i, i * m.ds, 0);
    else { const i1 = Math.ceil(alt.s1 / m.ds) + 1, i0 = Math.floor(alt.s0 / m.ds) - 1, cnt = ((i0 - i1) % m.n + m.n) % m.n; for (let k = 0; k <= cnt; k++) { const i = m.wrap(i1 + k); add(m, i, i * m.ds, 0); } for (let i = 1; i < alt.n - 1; i++) { add(alt, i, (alt.s0 + alt.span * i / (alt.n - 1)) % m.L, alt.idx); const t = Math.min(i, alt.n - 1 - i) * alt.ds; if (t < 60) { const w = smooth(20, 60, t); R.hw[R.hw.length - 1] = lerp(Math.min(m.hw, alt.hw) * .8, alt.hw, w); } } }
    R.n = R.x.length; R.ds = DS; for (const k in R) if (Array.isArray(R[k])) R[k] = Float64Array.from(R[k]); this.line(R); return this.routes[kind] = R;
  }
  line(R) { // smoothest way through every corner, worked out coarse to fine
    const n = R.n, a = new Float64Array(n), nx = R.tz.map(v => -v), nz = R.tx, w = i => (i % n + n) % n, lim = i => Math.max(.3, R.hw[i] - 1.25);
    for (const st of [24, 12, 6, 3, 2, 1]) { const it = st > 6 ? 260 : st > 2 ? 160 : 70; for (let q = 0; q < it; q++) for (let o = 0; o < st; o += Math.max(1, st >> 1)) for (let i = o; i < n; i += st) { const f = k => { const j = w(i + k * st); return [R.x[j] + nx[j] * a[j], R.z[j] + nz[j] * a[j]]; }, p1 = f(-1), p2 = f(1), q1 = f(-2), q2 = f(2), tx = (4 * (p1[0] + p2[0]) - q1[0] - q2[0]) / 6, tz = (4 * (p1[1] + p2[1]) - q1[1] - q2[1]) / 6, v = (tx - R.x[i]) * nx[i] + (tz - R.z[i]) * nz[i]; a[i] = clamp(a[i] + 1.15 * (v - a[i]), -lim(i), lim(i)); } if (st > 1) { const b = blur(a, st * .45, true); for (let i = 0; i < n; i++) a[i] = clamp(b[i], -lim(i), lim(i)); } }
    R.off = blur(a, 1.5, true); R.lx = new Float64Array(n); R.lz = new Float64Array(n); for (let i = 0; i < n; i++) { R.lx[i] = R.x[i] + nx[i] * R.off[i]; R.lz[i] = R.z[i] + nz[i] * R.off[i]; }
    const k = new Float64Array(n), L = new Float64Array(n); for (let i = 0; i < n; i++) { const p = w(i - 1), q = w(i + 1), ax = R.lx[i] - R.lx[p], az = R.lz[i] - R.lz[p], bx = R.lx[q] - R.lx[i], bz = R.lz[q] - R.lz[i], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz); L[i] = lb; k[i] = Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / ((la + lb) / 2); } R.k = blur(k, 2, true); R.len = L; R.total = L.reduce((p, v) => p + v, 0);
    R.grade = new Float64Array(n); R.crest = new Float64Array(n); for (let i = 0; i < n; i++) { R.grade[i] = (R.y[w(i + 1)] - R.y[w(i - 1)]) / (2 * DS); R.crest[i] = (R.y[w(i + 3)] - 2 * R.y[i] + R.y[w(i - 3)]) / (9 * DS * DS); }
  }
  speeds(R, c) { // fastest speed at every point for a car: c = { mu, aero, brake, power, mass, top }
    const n = R.n, v = new Float64Array(n), G = 9.81; for (let i = 0; i < n; i++) { const mu = c.mu * R.g[i], kk = Math.abs(R.k[i]), crest = Math.min(0, R.crest[i], R.crest[(i + n - 2) % n] * .8, R.crest[(i + 2) % n] * .8), den = kk / mu - c.aero / c.mass - crest * 1.15; v[i] = den > 1e-4 ? Math.min(c.top, Math.sqrt(G / den)) : c.top; }
    for (let p = 0; p < 2; p++) { for (let i = 2 * n; i-- > 0;) { const a = i % n, b = (a + 1) % n, mu = c.mu * R.g[a], gN = Math.max(2, G + (c.aero / c.mass + Math.min(0, R.crest[a]) * 1.1) * v[a] * v[a]), lat = v[a] * v[a] * Math.abs(R.k[a]), av = Math.sqrt(Math.max(.04, 1 - (lat / (mu * gN)) ** 2)) * mu * gN * c.brake + G * R.grade[a] + .0011 * v[a] * v[a]; v[a] = Math.min(v[a], Math.sqrt(v[b] * v[b] + 2 * Math.max(2, av) * R.len[a])); } for (let i = 0; i < 2 * n; i++) { const a = i % n, b = (a + 1) % n, acc = Math.min(c.mu * R.g[a] * 6.4, c.power / (c.mass * Math.max(8, v[a]))) - .0011 * v[a] * v[a] - G * R.grade[a]; v[b] = Math.min(v[b], Math.sqrt(Math.max(9, v[a] * v[a] + 2 * acc * R.len[a]))); } }
    let t = 0; for (let i = 0; i < n; i++) t += R.len[i] / Math.max(3, v[i]); return { v, t };
  }
}
const _H = {}, _E = {}, _E2 = {}, _A = {};
