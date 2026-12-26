// Four Islands Flying Club. Produced by Jack Orville Rose Jr. Geometry helpers: every shape in the game is made here from maths.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// ---- gradient noise
const perm = new Uint8Array(512); { let s = 1337; const r = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296, p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
const gr = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }, fd = t => t * t * t * (t * (t * 6 - 15) + 10), lp = (a, b, t) => a + (b - a) * t;
export function noise(x, y, z) { const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z); const u = fd(x), v = fd(y), w = fd(z), A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z, B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z; return lp(lp(lp(gr(perm[AA], x, y, z), gr(perm[BA], x - 1, y, z), u), lp(gr(perm[AB], x, y - 1, z), gr(perm[BB], x - 1, y - 1, z), u), v), lp(lp(gr(perm[AA + 1], x, y, z - 1), gr(perm[BA + 1], x - 1, y, z - 1), u), lp(gr(perm[AB + 1], x, y - 1, z - 1), gr(perm[BB + 1], x - 1, y - 1, z - 1), u), v), w); }
export const fbm = (x, y, z, o = 4) => { let a = 0.5, s = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); x *= 2.03; y *= 2.01; z *= 2.02; a *= 0.5; } return s; };
export const seeded = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function finish(g, col, mat) { // gives any geometry the two attributes the shader needs
  const n = g.attributes.position.count; g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1'); const c = new THREE.Color(col ?? 0xffffff), a = new Float32Array(n * 3), m = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; m.set(mat || [0, 1, 0, 0], i * 4); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(m, 4)); return g;
}
// ---- rocks: a ball, chopped by random planes, then weathered
export function rockGeo(seed, detail, o = {}) {
  let g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4); const R = seeded(seed * 977 + 13), p = g.attributes.position, n = p.count, sx = 0.86 + R() * 0.3, sy = 0.86 + R() * 0.3, sz = 0.8 + R() * 0.3, off = R() * 90, cuts = [];
  for (let i = 0; i < (o.cuts ?? 11); i++) cuts.push([V(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1).normalize(), 0.74 + R() * 0.2]);
  const cav = new Float32Array(n), fresh = new Float32Array(n), rough = o.rough ?? 1, v = V();
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).normalize(); const d = v.clone(); let r = 1 + 0.22 * fbm(d.x * 1.3 + off, d.y * 1.3, d.z * 1.3, 2);
    for (const [c, h] of cuts) { const k = d.dot(c); if (k > 0.05) { const q = h / k; if (q < r) r = r * 0.12 + q * 0.88; } }
    const ridge = 1 - Math.abs(fbm(d.x * 2.6 + off, d.y * 2.6 + 9, d.z * 2.6, 4)) * 2.4, fine = fbm(d.x * 8 + off, d.y * 8, d.z * 8, 3), dsp = (ridge - 0.55) * 0.075 * rough + fine * 0.05 * rough; r += dsp; cav[i] = Math.max(0.35, Math.min(1.12, 0.92 + dsp * 6));
    v.multiplyScalar(r); v.x *= sx; v.y *= sy; v.z *= sz;
    if (o.half) { const lim = -0.16 + 0.05 * fbm(v.x * 4 + off, 3, v.z * 4, 3); if (v.y < lim) { v.y = lim; fresh[i] = 1; cav[i] = 1.1; } v.y -= 0.2; v.multiplyScalar(1.12); }
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); finish(g, 0xffffff, [0, 1, 0, 0]); const c = g.attributes.color, m = g.attributes.aMat; for (let i = 0; i < n; i++) { const k = cav[i]; c.setXYZ(i, k, k, k); m.setXYZW(i, 0, fresh[i] ? 0.35 : 1, 0, fresh[i]); } return g;
}
// ---- kit: build a machine from bevelled parts, each with its own colour and surface
export class Kit {
  constructor() { this.g = []; }
  add(geo, o = {}) {
    if (geo.index) geo = geo.toNonIndexed(); for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
    const m = new THREE.Matrix4().compose(V(...(o.p || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r || [0, 0, 0]))), V(...(Array.isArray(o.s) ? o.s : [o.s || 1, o.s || 1, o.s || 1]))); geo.applyMatrix4(m);
    finish(geo, o.c ?? 0xffffff, [o.metal ?? 0.35, o.rough ?? 1, o.glow || 0, 0]); this.g.push(geo); if (o.mirror) { const q = geo.clone(); q.applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1)); const p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i += 3) for (const a of [p, n]) { const x = a.getX(i + 1), y = a.getY(i + 1), z = a.getZ(i + 1); a.setXYZ(i + 1, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, x, y, z); } this.g.push(q); } return this;
  }
  box(w, h, d, o = {}) { return this.add(new RoundedBoxGeometry(w, h, d, 2, Math.min(o.b ?? 0.05, Math.min(w, h, d) * 0.49)), o); }
  cyl(r1, r2, h, o = {}) { return this.add(new THREE.CylinderGeometry(r1, r2, h, o.n || 20, 1, !!o.open), { ...o, r: o.r || [0, 0, Math.PI / 2] }); }
  ball(r, o = {}) { return this.add(new THREE.SphereGeometry(r, o.n || 24, Math.round((o.n || 24) * 0.7)), o); }
  ring(R, r, o = {}) { return this.add(new THREE.TorusGeometry(R, r, 8, o.n || 28, o.arc || Math.PI * 2), o); }
  cap(r, l, o = {}) { return this.add(new THREE.CapsuleGeometry(r, l, 6, o.n || 14), o); }
  lathe(pts, o = {}) { return this.add(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), o.n || 28), o); }
  ext(pts, d, o = {}) { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1]))), g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: o.b ?? 0.04, bevelThickness: o.b ?? 0.04, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return this.add(g, o); }
  tube(pts, r, o = {}) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => V(...q))), o.seg || 18, r, 7), o); }
  greeble(n, seed, box, o = {}) { const R = seeded(seed), [x0, x1, y0, y1, z] = box; for (let i = 0; i < n; i++) { const w = 0.05 + R() * 0.22, h = 0.05 + R() * 0.18, d = 0.03 + R() * 0.1; this.box(w, h, d, { ...o, b: 0.012, p: [x0 + (x1 - x0) * R(), y0 + (y1 - y0) * R(), z + d * 0.3] }); } return this; }
  done() { const g = mergeGeometries(this.g, false); g.computeBoundingSphere(); return g; }
}
export { mergeGeometries, V };
