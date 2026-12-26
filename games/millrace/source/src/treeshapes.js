// Millrace. Produced by Jack Orville Rose Jr. Spruce, pine and birch, grown the same way as in Lodgepole.
import * as THREE from 'three'; import { V, lerp, ss, rng } from './gfx.js';
class Geo { // tiny mesh builder: position, normal, uv, color, extra scalar
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.s = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, v, c = 1, s = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); if (c.length) this.c.push(...c); else this.c.push(c, c, c); this.s.push(s); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); } quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  build(sway) { const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('color', F(this.c, 3)); if (sway) g.setAttribute('aS', F(this.s, 1)); g.setIndex(this.i); return g; }
}
function tube(G, pts, rad, seg, uvs = [1, 1], col = () => 1, sway = () => 0, cap = false) { // pts: Vector3[]; rad: number[]
  let N = new THREE.Vector3(1, 0, 0), B = new THREE.Vector3(), T = new THREE.Vector3(), d = new THREE.Vector3(); const rows = []; let L = 0;
  for (let i = 0; i < pts.length; i++) {
    T.copy(pts[Math.min(i + 1, pts.length - 1)]).sub(pts[Math.max(i - 1, 0)]).normalize(); if (i === 0 && Math.abs(T.x) > .9) N.set(0, 0, 1); N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N); if (i) L += pts[i].distanceTo(pts[i - 1]); const row = [];
    for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); d.set(0, 0, 0).addScaledVector(N, c).addScaledVector(B, s); const t = i / (pts.length - 1), r = rad[i] * (typeof rad.f === 'function' ? rad.f(t, a) : 1); row.push(G.v(pts[i].x + d.x * r, pts[i].y + d.y * r, pts[i].z + d.z * r, d.x, d.y, d.z, j / seg * uvs[0], L * uvs[1], col(t, a), sway(t))); }
    rows.push(row);
  }
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < seg; j++) G.quad(rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]);
  if (cap) { const e = pts.length - 1; T.copy(pts[e]).sub(pts[e - 1]).normalize(); const c0 = G.v(pts[e].x, pts[e].y, pts[e].z, T.x, T.y, T.z, .5, .5, col(1, 0), sway(1)); const r = rows[e].map((k, j) => G.v(G.p[k * 3], G.p[k * 3 + 1], G.p[k * 3 + 2], T.x, T.y, T.z, .5 + .5 * Math.cos(j / seg * 6.283), .5 + .5 * Math.sin(j / seg * 6.283), col(1, 0), sway(1))); for (let j = 0; j < seg; j++) G.tri(c0, r[j], r[j + 1]); }
}
function bough(G, b, d, up, L, W, u0, u1, droop, fold, segs, ao, sw, nr) { // folded needle spray
  const s = V().crossVectors(d, up).normalize(), n = V().crossVectors(s, d).normalize(), P = V(), rows = [], cx = b.x, cz = b.z;
  for (let i = 0; i <= segs; i++) { const t = i / segs; const row = []; for (let k = -1; k <= 1; k++) { P.copy(b).addScaledVector(d, L * t).addScaledVector(s, k * W * .5).addScaledVector(n, -Math.abs(k) * fold * W * .5); P.y -= droop * L * t * t; const N = V(P.x * .9, 0, P.z * .9).normalize().multiplyScalar(.55).addScaledVector(n, .75).add(V(0, .25, 0)).addScaledVector(s, k * .25).normalize(); const a = ao * lerp(.42, 1.08, Math.pow(t, .7)); row.push(G.v(P.x, P.y, P.z, N.x, N.y, N.z, lerp(u0, u1, (k + 1) / 2), .008 + t * .985, a, sw * (.25 + t))); } rows.push(row); }
  for (let i = 0; i < segs; i++) for (let k = 0; k < 2; k++) G.quad(rows[i][k], rows[i][k + 1], rows[i + 1][k + 1], rows[i + 1][k]);
}
function spruce(seed, lod, H = 15) {
  const r = rng(seed), T = new Geo(), F = new Geo(), tp = [], tr = []; const lean = V((r() - .5) * .35, 0, (r() - .5) * .35), n = lod ? 5 : 13; for (let i = 0; i <= n; i++) { const t = i / n; tp.push(V(lean.x * Math.sin(t * 3), t * H - (i ? 0 : .5), lean.z * Math.sin(t * 2.4))); tr.push((.205 * Math.pow(1 - t, .85) + .012) * (t < .02 ? 1.35 : 1)); }
  tr.f = (t, a) => 1 + (t < .06 ? .10 * Math.sin(a * 5) : 0); tube(T, tp, tr, lod ? 6 : 12, [2, .55], t => .60 - .44 * ss(.02, .16, t), t => 0);
  const W = lod ? 24 : 44; for (let w = 0; w < W; w++) {
    const t = .055 + .935 * Math.pow(w / W, .88), y = t * H, prof = Math.pow(1 - t, .78) * (t < .16 ? lerp(.62, 1, t / .16) : 1), L0 = 3.05 * prof + .22, nb = lod ? 5 : (t > .9 ? 4 : 6), a0 = r() * 6.28;
    for (let k = 0; k < nb; k++) { if (t < .22 && r() < .28) continue; const a = a0 + k / nb * 6.283 + (r() - .5) * .5, el = lerp(-.24, .62, Math.pow(t, 1.5)) + (r() - .5) * .2, L = L0 * (.74 + r() * .42) * (lod ? 1.04 : 1), d = V(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)), b = V(lean.x * Math.sin(t * 3), y + (r() - .5) * .52, lean.z * Math.sin(t * 2.4)), roll = (r() - .5) * .5, up = V(-Math.sin(a) * roll, 1, Math.cos(a) * roll); const ao = (.74 + .30 * t) * (.88 + r() * .24), sw = .6 + L * .5, dr = lerp(.10, -.02, t) + .09;
      if (lod || L < .8) { const h = r() < .5; bough(F, b, d, up, L, L * .50 + .12 + (lod ? .22 * L : 0), h ? .02 : .52, h ? .48 : .98, dr, .42, lod ? 1 : 2, ao, sw); }
      else { const m = L > 1.9 ? 7 : L > 1.3 ? 5 : 3, sd = V(-d.z, 0, d.x).normalize(); for (let q = 0; q < m; q++) { const tip = q === m - 1, s = tip ? .52 : .14 + .56 * (q >> 1) / Math.max(1, (m - 1) / 2), g = (q & 1 ? 1 : -1), p = b.clone().addScaledVector(d, L * s); p.y -= dr * L * s * s; const dd = d.clone(); if (!tip) dd.addScaledVector(sd, g * (.75 + r() * .3)); dd.y += (r() - .5) * .34 + (tip ? .10 : -.12); dd.normalize(); const l = (tip ? L * .52 : L * (.50 - s * .28)) * (.85 + r() * .3) + .14, h = r() < .5, u2 = V((r() - .5) * .7, 1, (r() - .5) * .7); bough(F, p, dd, u2, l, l * .56 + .06, h ? .02 : .52, h ? .48 : .98, dr + .05, .40, 2, ao * lerp(.62, 1.06, s + (tip ? .4 : .12)), sw); } for (let q = 0; q < (L > 1.5 ? 4 : 2); q++) { const s = .30 + .60 * (q + r() * .7) / (L > 1.5 ? 4 : 2), g = q & 1 ? 1 : -1, p = b.clone().addScaledVector(d, L * s); p.y -= dr * L * s * s; const dd = d.clone().multiplyScalar(.45 + r() * .3).addScaledVector(sd, g * (.25 + r() * .5)); dd.y -= .55 + r() * .55; dd.normalize(); const l = L * (.17 + r() * .11) + .16, h = r() < .5; bough(F, p, dd, V(d.x + (r() - .5), .5, d.z + (r() - .5)), l, l * .62 + .05, h ? .02 : .52, h ? .48 : .98, .02, .34, 1, ao * lerp(.50, .92, s), sw * 1.5); } }
    }
  }
  bough(F, V(0, H * .955, 0), V(0, 1, .02), V(1, 0, 0), H * .062, .5, .02, .48, 0, .2, 1, 1, .5); bough(F, V(0, H * .955, 0), V(0, 1, .02), V(0, 0, 1), H * .062, .5, .02, .48, 0, .2, 1, 1, .5);
  return { trunk: T, leaf: F, H, R: 3.4 };
}
function pine(seed, lod, H = 19) {
  const r = rng(seed), T = new Geo(), F = new Geo(), tp = [], tr = [], lx = (r() - .5) * .9, lz = (r() - .5) * .9, n = lod ? 5 : 12, at = t => V(lx * t * t, t * H, lz * t * t * (1 - t * .3)); for (let i = 0; i <= n; i++) { const t = i / n; const p = at(t); if (!i) p.y -= .5; tp.push(p); tr.push((.27 * Math.pow(1 - t, .72) + .02) * (i ? 1 : 1.25)); } tr.f = (t, a) => 1 + (t < .06 ? .07 * Math.sin(a * 4 + 1) : 0); tube(T, tp, tr, lod ? 7 : 14, [2, .5], t => .95 - .30 * ss(.36, .60, t));
  const B = lod ? 30 : 46; for (let i = 0; i < B; i++) {
    const q = i / B, t = .40 + .585 * q, prof = Math.sin(Math.min(1, q * 1.9 + .28) * 1.5708) * Math.pow(1 - q, .62), L = (3.1 * prof + .45) * (.72 + r() * .5), a = i * 2.399 + r() * .6, el = lerp(-.05, .75, q) + (r() - .5) * .3, b = at(t), d = V(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el));
    const pt = s => V(b.x + d.x * L * s, b.y + d.y * L * s + .22 * L * s * s, b.z + d.z * L * s); if (!lod) { const ps = [0, .35, .7, 1].map(pt), rr = [.045, .034, .022, .008].map(x => x * (.6 + L * .22)); tube(T, ps, rr, 5, [.4, .6], () => .6, s => s * .5); }
    const m = lod ? 3 : 7; for (let k = 0; k < m; k++) { const s = lod ? .45 + .5 * k / 2 : .38 + .62 * k / (m - 1), p = pt(s), sd = (k % 2 ? 1 : -1) * (k === m - 1 ? .1 : .55 + r() * .5), ca = Math.cos(sd), sa = Math.sin(sd), dd = V(d.x * ca - d.z * sa, d.y + .35 + r() * .4, d.x * sa + d.z * ca).normalize(), sz = (lod ? 2.2 : 1.35) * (.75 + r() * .5) * (.72 + .28 * prof), up = V((r() - .5) * 1.4, 1, (r() - .5) * 1.4); const g0 = F.p.length / 3; bough(F, p.addScaledVector(dd, -sz * .22), dd, up, sz, sz * .98, .04, .98, 0, .30, lod ? 1 : 2, (.66 + .4 * q) * (.55 + .5 * s), .7); for (let v = g0; v < F.p.length / 3; v++) { const x = F.p[v * 3] - b.x * .8, y = F.p[v * 3 + 1] - H * .66, z = F.p[v * 3 + 2] - b.z * .8, l = Math.hypot(x, y * .45, z) || 1; F.n[v * 3] = lerp(F.n[v * 3], x / l, .6); F.n[v * 3 + 1] = lerp(F.n[v * 3 + 1], y * .45 / l + .35, .6); F.n[v * 3 + 2] = lerp(F.n[v * 3 + 2], z / l, .6); } }
  }
  if (!lod) for (let i = 0; i < 9; i++) { const t = .14 + r() * .28, a = r() * 6.28, b = at(t), L = .3 + r() * .9; tube(T, [b, V(b.x + Math.cos(a) * L, b.y + (r() - .4) * .25, b.z + Math.sin(a) * L)], [.026, .008], 4, [.3, .6], () => .5); }
  return { trunk: T, leaf: F, H: H + .9, R: 3.6 };
}
function aspen(seed, lod, H = 12.5) {
  const r = rng(seed), T = new Geo(), F = new Geo(), lx = (r() - .5) * 1.3, lz = (r() - .5) * 1.3, at = t => V(lx * t * t + .14 * Math.sin(t * 7 + seed), t * H, lz * t * t + .12 * Math.sin(t * 6)), tp = [], tr = [], n = lod ? 6 : 14; for (let i = 0; i <= n; i++) { const t = i / n, p = at(t); if (!i) p.y -= .4; tp.push(p); tr.push(.135 * Math.pow(1 - t, .7) + .012); } tube(T, tp, tr, lod ? 6 : 10, [1, .42], () => 1);
  const B = lod ? 20 : 30; for (let i = 0; i < B; i++) {
    const q = i / B, t = .30 + .68 * q, L = (2.1 * Math.pow(1 - q, .55) + .45) * (.7 + r() * .55), a = i * 2.399 + r(), el = lerp(.35, .95, q) + (r() - .5) * .25, b = at(t), d = V(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)), pt = s => V(b.x + d.x * L * s, b.y + d.y * L * s, b.z + d.z * L * s);
    if (!lod) { tube(T, [0, .4, 1].map(pt), [.028, .017, .005].map(x => x * (.6 + L * .3)), 4, [.3, .5], () => .85, s => s * .4); for (let k = 0; k < 3; k++) { const s = .35 + .2 * k, p = pt(s), a2 = a + (k % 2 ? 1 : -1) * .8; tube(T, [p, V(p.x + Math.cos(a2) * L * .35, p.y + L * .22, p.z + Math.sin(a2) * L * .35)], [.008, .003], 3, [.2, .5], () => .7, () => .4); } }
    const m = lod ? 3 : 7; for (let k = 0; k < m; k++) { const s = .25 + .78 * (k + .5) / m, p = pt(s), dd = V(d.x + (r() - .5) * 1.7, (r() - .35) * 1.1, d.z + (r() - .5) * 1.7).normalize(), sz = (lod ? 1.55 : 1.02) * (.8 + r() * .4), g0 = F.p.length / 3; bough(F, p.addScaledVector(dd, -sz * .3), dd, V((r() - .5) * 2, 1, (r() - .5) * 2), sz, sz * .92, .08, .92, .06, .25, lod ? 1 : 2, .72 + .35 * s, 1.5); for (let v = g0; v < F.p.length / 3; v++) { const x = F.p[v * 3], y = (F.p[v * 3 + 1] - H * .62) * .5, z = F.p[v * 3 + 2], l = Math.hypot(x, y, z) || 1; F.n[v * 3] = x / l; F.n[v * 3 + 1] = y / l + .4; F.n[v * 3 + 2] = z / l; F.c[v * 3 + 2] = (i * 7 + k * 3) % 17 / 17; } }
  }
  return { trunk: T, leaf: F, H: H + .8, R: 2.9 };
}
export { bough, spruce, pine, aspen, Geo, tube };
