// Four Islands Flying Club. Produced by Jack Orville Rose Jr. The cast: stitched plush animals with real felt fur (layered shells).
import * as THREE from 'three';
import { Kit, V } from './geo.js';
import { triMat } from './materials.js';
const P = Math.PI, blk = 0x0c0a0a;
const K = {
  rabbit:   { a: 0xd9c3a5, b: 0xf6ecdc, ear: 'long', muz: 'wide', nose: 0xe58a94, scarf: 0xc9412f, goggles: 1 },
  goose:    { a: 0xf1efe8, b: 0xf1efe8, ear: '', muz: 'none', beak: 0xe88a22, scarf: 0x274a7a, goggles: 1, neck: 1 },
  tortoise: { a: 0x8a9a5a, b: 0xc4c48a, ear: '', muz: 'big', shell: 0x6b5232, specs: 1, shawl: 0x7a4a78 },
  frog:     { a: 0x5fa04a, b: 0xd6e2a0, ear: '', muz: 'flat', pop: 1, hatk: 0xd8a024 },
  koala:    { a: 0x9aa0a8, b: 0xe9e9ea, ear: 'fluff', muz: 'none', bignose: 1, phones: 1, scarf: 0x3f8f86 }
};
const F = { metal: 0, rough: 1 }, gloss = { metal: 0, rough: 0.22 };
const nofur = g => { const m = g.attributes.aMat; for (let i = 0; i < m.count; i++) m.setW(i, 1); return g; };
class Plush extends Kit {
  hard(fn) { const n = this.g.length; fn(this); for (let i = n; i < this.g.length; i++) nofur(this.g[i]); return this; }
  seam(pts, n) { return this.hard(k => { const c = new THREE.CatmullRomCurve3(pts.map(q => V(...q))); for (let i = 0; i < n; i++) { const a = c.getPointAt((i + 0.2) / n), b = c.getPointAt((i + 0.75) / n), d = b.clone().sub(a), L = d.length(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); k.cap(0.012, L * 0.8, { c: 0x2a1c14, ...F, p: a.add(b).multiplyScalar(0.5).toArray(), r: [e.x, e.y, e.z], n: 5 }); } }); }
}
function headGeo(o) {
  const k = new Plush(); k.ball(0.74, { c: o.a, ...F, s: [1.06, 0.96, 0.94], n: 36 });
  if (o.wool) for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 0.15 + 0.8 * (i / 26), r = Math.sqrt(1 - y * y); k.ball(0.24, { c: o.a, ...F, p: [Math.cos(a) * r * 0.7, y * 0.68, Math.sin(a) * r * 0.6 - 0.12], n: 12 }); }
  const fz = 0.6; // muzzle
  if (o.wool) k.ball(0.56, { c: o.b, ...F, p: [0, -0.1, 0.3], s: [0.95, 1.05, 0.95], n: 28 });
  if (o.muz === 'wide') k.ball(0.25, { c: o.b, ...F, p: [0.15, -0.2, fz], s: [1, 0.82, 0.8], n: 20 }).ball(0.25, { c: o.b, ...F, p: [-0.15, -0.2, fz], s: [1, 0.82, 0.8], n: 20 }).ball(0.2, { c: o.b, ...F, p: [0, -0.38, 0.53], n: 16 });
  if (o.muz === 'big') k.ball(0.33, { c: o.b, ...F, p: [0.21, -0.2, fz], s: [1, 0.85, 0.85], n: 22 }).ball(0.33, { c: o.b, ...F, p: [-0.21, -0.2, fz], s: [1, 0.85, 0.85], n: 22 });
  if (o.muz === 'point') k.ball(0.32, { c: o.b, ...F, p: [0, -0.16, 0.56], s: [0.95, 0.75, 1.25], n: 22 });
  if (o.muz === 'tiny') k.ball(0.26, { c: o.b, ...F, p: [0, -0.18, 0.58], s: [1.1, 0.75, 0.7], n: 20 });
  if (o.mask) k.ball(0.27, { c: 0x25262c, ...F, p: [0.32, 0.09, 0.47], s: [1.25, 0.85, 0.62], r: [0, 0.45, 0.35], n: 20 }).ball(0.27, { c: 0x25262c, ...F, p: [-0.32, 0.09, 0.47], s: [1.25, 0.85, 0.62], r: [0, -0.45, -0.35], n: 20 }).ball(0.2, { c: o.b, ...F, p: [0.27, 0.36, 0.5], s: [1.4, 0.5, 0.6], n: 14 }).ball(0.2, { c: o.b, ...F, p: [-0.27, 0.36, 0.5], s: [1.4, 0.5, 0.6], n: 14 });
  if (o.stripes) k.ball(0.62, { c: o.b, ...F, p: [0, 0.1, 0.17], s: [0.3, 1, 1], n: 22 }).ball(0.5, { c: 0x232328, ...F, p: [0.3, 0.06, 0.22], s: [0.42, 1.05, 1.02], n: 20 }).ball(0.5, { c: 0x232328, ...F, p: [-0.3, 0.06, 0.22], s: [0.42, 1.05, 1.02], n: 20 });
  if (o.muz === 'flat') k.ball(0.62, { c: o.b, ...F, p: [0, -0.2, 0.2], s: [1.12, 0.62, 0.9], n: 28 });
  if (o.beak) k.hard(q => q.add(new THREE.ConeGeometry(0.24, 0.62, 18), { c: o.beak, ...F, p: [0, -0.12, 0.88], r: [P / 2 + 0.12, 0, 0], s: [1.25, 1, 0.62] }).ball(0.05, { c: 0x7a3a10, ...F, p: [0.09, -0.02, 0.86], n: 8 }).ball(0.05, { c: 0x7a3a10, ...F, p: [-0.09, -0.02, 0.86], n: 8 }));
  if (o.bignose) k.hard(q => q.ball(0.2, { c: 0x2a2426, metal: 0, rough: 0.5, p: [0, -0.08, 0.72], s: [0.85, 1.25, 0.6], n: 20 })), k.ball(0.3, { c: o.b, ...F, p: [0, -0.32, 0.48], s: [1.1, 0.7, 0.7], n: 20 });
  if (o.pop) for (const s of [-1, 1]) k.ball(0.27, { c: o.a, ...F, p: [s * 0.36, 0.58, 0.24], n: 20 });
  if (o.specs) k.hard(q => { for (const s of [-1, 1]) q.ring(0.19, 0.022, { c: 0xc9a24a, metal: 0.9, rough: 0.4, p: [s * 0.29, 0.08, 0.74], n: 28 }); q.tube([[-0.1, 0.11, 0.78], [0, 0.15, 0.8], [0.1, 0.11, 0.78]], 0.018, { c: 0xc9a24a, metal: 0.9, seg: 8 }); });
  if (o.phones) k.hard(q => q.ring(0.78, 0.05, { c: 0x2a2d33, metal: 0.3, rough: 0.6, arc: P, n: 34, p: [0, 0.02, 0] }).cyl(0.2, 0.2, 0.16, { c: 0x2a2d33, metal: 0.3, rough: 0.6, p: [0.8, 0, 0.02] }).cyl(0.2, 0.2, 0.16, { c: 0x2a2d33, metal: 0.3, rough: 0.6, p: [-0.8, 0, 0.02] }).tube([[-0.8, -0.1, 0.1], [-0.6, -0.4, 0.6], [-0.2, -0.42, 0.86]], 0.022, { c: 0x2a2d33, seg: 12 }).ball(0.06, { c: 0x2a2d33, ...F, p: [-0.18, -0.42, 0.88], n: 10 }));
  if (o.hatk) k.ball(0.5, { c: o.hatk, ...F, p: [0, 0.62, -0.18], s: [1, 0.6, 1], n: 24 }).ball(0.12, { c: 0xffffff, ...F, p: [0, 0.95, -0.2], n: 12 });
  for (const s of [-1, 1]) { // ears
    if (o.ear === 'long') k.cap(0.17, 0.8, { c: o.a, ...F, p: [s * 0.3, 1.12, -0.06], r: [-0.12, 0, -s * 0.2], s: [1, 1, 0.55] }).cap(0.1, 0.66, { c: 0xeeb6b0, ...F, p: [s * 0.3, 1.12, 0.04], r: [-0.12, 0, -s * 0.2], s: [1, 1, 0.4] });
    if (o.ear === 'fluff') k.ball(0.36, { c: o.a, ...F, p: [s * 0.72, 0.42, -0.04], s: [1, 1, 0.55], n: 20 }).ball(0.23, { c: o.b, ...F, p: [s * 0.74, 0.42, 0.1], s: [1, 1, 0.4], n: 16 });
    if (o.ear === 'round') k.ball(0.2, { c: o.a, ...F, p: [s * 0.55, 0.55, 0], s: [1, 1, 0.5], n: 16 }).ball(0.12, { c: o.b, ...F, p: [s * 0.55, 0.55, 0.08], s: [1, 1, 0.4], n: 12 });
    if (o.ear === 'tip') k.add(new THREE.ConeGeometry(0.21, 0.42, 14), { c: o.a, ...F, p: [s * 0.47, 0.72, 0.02], r: [0, 0, -s * 0.35], s: [1, 1, 0.55] }).add(new THREE.ConeGeometry(0.12, 0.28, 12), { c: o.b, ...F, p: [s * 0.47, 0.7, 0.1], r: [0, 0, -s * 0.35], s: [1, 1, 0.4] });
    if (o.ear === 'big') k.add(new THREE.ConeGeometry(0.33, 0.85, 16), { c: o.a, ...F, p: [s * 0.5, 0.86, 0], r: [0, 0, -s * 0.32], s: [1, 1, 0.42] }).add(new THREE.ConeGeometry(0.21, 0.6, 14), { c: 0xe6a8c4, ...F, p: [s * 0.5, 0.82, 0.09], r: [0, 0, -s * 0.32], s: [1, 1, 0.3] });
    if (o.ear === 'flop') k.ball(0.2, { c: o.b, ...F, p: [s * 0.78, 0.12, 0.05], s: [1.5, 0.6, 0.55], r: [0, 0, -s * 0.5], n: 14 });
    if (o.horns) k.hard(q => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * 4.9; pts.push([s * (0.62 + 0.33 * Math.sin(t) * (1 - i / 26)), 0.36 + 0.33 * Math.cos(t) * (1 - i / 26), -0.05 + i * 0.026]); } q.tube(pts, 0.115, { c: 0xcf9a4a, ...F, seg: 30 }); });
    if (o.tusk) k.add(new THREE.ConeGeometry(0.075, 0.5, 12), { c: 0xf8f2e4, ...F, p: [s * 0.16, -0.58, 0.72], r: [P + 0.12, 0, 0] });
    // button eyes, stitched on, with a glint
    const ex = o.pop ? 0.36 : 0.29, ey = o.pop ? 0.62 : 0.1, er = o.tiny ? 0.062 : 0.108; k.hard(q => q.ball(er, { c: blk, ...gloss, p: [s * ex, ey, o.pop ? 0.47 : 0.655], s: [1, 1, 0.6], n: 20 }).ball(er * 0.27, { c: 0xffffff, glow: 0.8, ...gloss, p: [s * ex - er * 0.3, ey + er * 0.38, (o.pop ? 0.47 : 0.655) + er * 0.53], n: 8 }));
    if (o.stash) k.hard(q => { for (let i = 0; i < 6; i++) q.tube([[s * 0.05, -0.12, 0.92], [s * (0.24 + i * 0.03), -0.12 - i * 0.05, 0.96 - i * 0.02], [s * (0.44 + i * 0.02), -0.24 - i * 0.075, 0.82]], 0.03, { c: 0xe9dfd0, ...F, seg: 10 }); });
    else if (o.ear === 'long') k.hard(q => { for (let i = -1; i <= 1; i++) q.tube([[s * 0.2, -0.2 + i * 0.035, 0.78], [s * 0.42, -0.19 + i * 0.07, 0.76], [s * 0.6, -0.22 + i * 0.12, 0.64]], 0.006, { c: 0x2b2320, ...F, seg: 8 }); });
    k.ball(0.085, { c: 0xf2917f, ...F, p: [s * 0.46, -0.13, 0.53], s: [1, 0.75, 0.45], r: [0, s * 0.6, 0], n: 12 }); // blush
  }
  const nz = o.muz === 'flat' ? 0.74 : o.muz === 'point' ? 0.95 : o.muz === 'big' ? 0.88 : 0.8; if (!o.beak && !o.bignose) k.hard(q => { if (!o.pop) q.ball(0.085, { c: o.nose || 0x2a1a18, metal: 0, rough: 0.5, p: [0, -0.07, nz], s: [1.3, 0.9, 0.8], n: 16 }); const m = nz - 0.02; q.tube([[-0.17, -0.19, m + 0.1], [-0.09, -0.275, m + 0.125], [0, -0.305, m + 0.12], [0.09, -0.275, m + 0.125], [0.17, -0.19, m + 0.1]], 0.02, { c: 0x2a1a18, ...F, seg: 16 }); });
  k.seam([[0, 0.72, 0.06], [0, 0.6, 0.38], [0, 0.34, 0.62], [0, 0.1, 0.7]], 9);
  if (o.patch) k.hard(q => q.box(0.2, 0.18, 0.03, { c: 0x5b7fa8, ...F, p: [-0.42, 0.4, 0.49], r: [-0.55, -0.6, 0.2], b: 0.012 }));
  if (o.cap) k.ball(0.77, { c: o.cap, ...F, p: [0, 0.16, -0.04], s: [1.06, 0.86, 1], n: 30 }).ring(0.75, 0.11, { c: 0xe6e0d2, ...F, p: [0, 0.32, 0], r: [P / 2 - 0.12, 0, 0], n: 34 }).ball(0.17, { c: 0xe6e0d2, ...F, p: [0, 0.92, -0.05], n: 14 });
  if (o.hat) k.hard(q => q.cyl(0.42, 0.46, 0.3, { c: o.hat, ...F, p: [0, 0.78, 0], r: [-0.1, 0, 0], n: 26 }).cyl(0.44, 0.44, 0.05, { c: 0xe0b040, metal: 0.8, rough: 0.6, p: [0, 0.67, 0.01], r: [-0.1, 0, 0], n: 26 }).box(0.62, 0.04, 0.34, { c: 0x1a1a1e, metal: 0, rough: 0.3, p: [0, 0.64, 0.44], r: [0.25, 0, 0], b: 0.018 }).ball(0.07, { c: 0xe0b040, metal: 0.8, rough: 0.4, p: [0, 0.8, 0.44], n: 10 }));
  if (o.hard) k.hard(q => q.ball(0.6, { c: o.hard, metal: 0, rough: 0.5, p: [0, 0.4, 0], s: [1, 0.8, 1.05], n: 28 }).ring(0.6, 0.05, { c: o.hard, metal: 0, rough: 0.5, p: [0, 0.46, 0], r: [P / 2, 0, 0], n: 30 }).ball(0.13, { c: 0xfff0c0, glow: 2.2, p: [0, 0.68, 0.56], n: 14 }));
  if (o.nightcap) k.add(new THREE.ConeGeometry(0.56, 1.1, 22), { c: o.nightcap, ...F, p: [0.12, 0.92, -0.06], r: [0, 0, -0.3] }).ring(0.52, 0.1, { c: 0xf0ead8, ...F, p: [0, 0.48, 0], r: [P / 2, 0.08, 0], n: 28 }).ball(0.15, { c: 0xf0ead8, ...F, p: [0.32, 1.44, -0.06], n: 14 });
  if (o.bow) k.ball(0.17, { c: o.bow, ...F, p: [0.5, 0.66, 0.24], s: [1.2, 0.75, 0.5], r: [0, 0, 0.6], n: 14 }).ball(0.17, { c: o.bow, ...F, p: [0.22, 0.8, 0.24], s: [1.2, 0.75, 0.5], r: [0, 0, 0.1], n: 14 }).ball(0.08, { c: 0xffffff, ...F, p: [0.37, 0.73, 0.32], n: 10 });
  if (o.goggles) k.hard(q => q.ring(0.72, 0.045, { c: 0x4a3020, ...F, p: [0, 0.45, 0], r: [P / 2 - 0.15, 0, 0], n: 32 }).ring(0.16, 0.045, { c: 0xc9a24a, metal: 0.9, rough: 0.5, p: [0.2, 0.55, 0.6], r: [-0.5, 0.25, 0], n: 20 }).ring(0.16, 0.045, { c: 0xc9a24a, metal: 0.9, rough: 0.5, p: [-0.2, 0.55, 0.6], r: [-0.5, -0.25, 0], n: 20 }).ball(0.14, { c: 0x86c8d8, metal: 0.2, rough: 0.1, p: [0.2, 0.55, 0.58], s: [1, 1, 0.4], r: [-0.5, 0.25, 0], n: 14 }).ball(0.14, { c: 0x86c8d8, metal: 0.2, rough: 0.1, p: [-0.2, 0.55, 0.58], s: [1, 1, 0.4], r: [-0.5, -0.25, 0], n: 14 }));
  if (o.spikes) for (let i = 0; i < 74; i++) { const t = i / 74, z = 0.12 - t * 1.05, a = i * 2.399; const r = Math.sqrt(Math.max(0, 1 - z * z)), d = V(Math.cos(a) * r, Math.sin(a) * r, z); if (d.y < -0.55) continue; const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(d.x, d.y, d.z - 0.35).normalize())); k.add(new THREE.ConeGeometry(0.1, 0.42, 7), { c: i % 3 ? 0x4a3528 : 0xa88660, ...F, p: [d.x * 0.82, d.y * 0.78, d.z * 0.8], r: [e.x, e.y, e.z] }); }
  return k.done();
}
function bodyGeo(o) {
  const k = new Plush(); if (o.shell) k.ball(0.78, { c: o.shell, ...F, p: [0, -0.6, -0.34], s: [1, 1.1, 0.7], n: 30 }).ring(0.72, 0.09, { c: 0x9a7d4c, ...F, p: [0, -0.6, -0.12], s: [1, 1.1, 1], n: 34 }); if (o.shawl) k.ring(0.5, 0.17, { c: o.shawl, ...F, p: [0, -0.12, 0.02], r: [P / 2, 0, 0], n: 30 }); if (o.neck) k.cap(0.36, 0.3, { c: o.a, ...F, p: [0, -0.1, 0] }); k.ball(0.62, { c: o.a, ...F, p: [0, -0.62, 0], s: [1, 1.12, 0.88], n: 30 }).ball(0.5, { c: o.wool ? o.a : o.b, ...F, p: [0, -0.66, 0.2], s: [0.88, 1.08, 0.82], n: 24 });
  if (o.wool) for (let i = 0; i < 30; i++) { const a = i * 2.4, y = 1 - 2 * (i + 0.5) / 30, r = Math.sqrt(1 - y * y); k.ball(0.24, { c: o.a, ...F, p: [Math.cos(a) * r * 0.5, -0.62 + y * 0.55, Math.sin(a) * r * 0.42], n: 10 }); }
  for (const s of [-1, 1]) k.ball(0.25, { c: o.a, ...F, p: [s * 0.36, -1.22, 0.32], s: [0.95, 0.85, 1.35], n: 18 }).ball(0.13, { c: o.b, ...F, p: [s * 0.36, -1.2, 0.62], s: [1, 1, 0.45], n: 12 });
  if (o.tail) k.cap(0.17, 0.8, { c: o.a, ...F, p: [0.42, -1.05, -0.55], r: [0.9, 0, -0.7] });
  if (o.mask) for (let i = 0; i < 6; i++) k.ball(0.23 - i * 0.015, { c: i % 2 ? 0x2a2b31 : o.a, ...F, p: [0.42 + i * 0.13, -1.05 + i * 0.13, -0.5 - i * 0.03], n: 14 });
  if (o.wings) for (const s of [-1, 1]) k.ext([[0, 0], [0.5, 0.45], [1.15, 0.5], [1.05, 0.05], [0.85, -0.12], [0.68, -0.4], [0.45, -0.3], [0.25, -0.55]], 0.05, { c: 0x463a63, ...F, p: [s * 0.35, -0.35, -0.22], s: [s, 1, 1], b: 0.03 });
  if (o.scarf) k.ring(0.46, 0.14, { c: o.scarf, ...F, p: [0, -0.1, 0.02], r: [P / 2, 0, 0], s: [1.05, 1.05, 1.1], n: 30 }).box(0.24, 0.62, 0.1, { c: o.scarf, ...F, p: [0.26, -0.46, 0.5], r: [-0.12, 0, 0.16], b: 0.045 }).box(0.25, 0.07, 0.11, { c: 0xfff0d8, ...F, p: [0.31, -0.7, 0.535], r: [-0.12, 0, 0.16], b: 0.03 });
  if (o.collar) k.hard(q => { for (let i = 0; i < 12; i++) { const a = i / 12 * P * 2; q.ball(0.13, { c: o.collar, ...F, p: [Math.cos(a) * 0.45, -0.12, Math.sin(a) * 0.4], s: [1, 0.5, 1], n: 10 }); } });
  k.seam([[0, -0.2, 0.55], [0, -0.55, 0.64], [0, -0.95, 0.58], [0, -1.2, 0.4]], 9); return k.done();
}
const armGeo = o => new Plush().cap(0.15, 0.42, { c: o.a, ...F, p: [0, -0.26, 0] }).ball(o.hands ? 0.22 : 0.17, { c: o.hands || o.a, ...F, p: [0, -0.55, 0.03], n: 16 }).done();
export function plushStatic(kind) { // one piece, no fur layers: for pilots and floating crew
  const o = K[kind], k = new Kit(); k.g.push(headGeo(o), bodyGeo(o)); for (const s of [-1, 1]) { const a = armGeo(o); a.applyMatrix4(new THREE.Matrix4().makeRotationZ(s * 1.15).setPosition(s * 0.5, -0.3, 0.05)); k.g.push(a); } const g = k.done(), m = g.attributes.aMat; for (let i = 0; i < m.count; i++) m.setW(i, 0); return g;
}
let base, fur;
export function plushMats() { if (!base) { base = triMat({ tex: 'felt', scale: 1.5, bump: 1.3, sheen: 0x6a5a50 }); fur = triMat({ tex: 'felt', scale: 1.5, bump: 0.8, sheen: 0x6a5a50, shells: 1, shell: 0.075 }); } return { base, fur }; }
const cache = {};
export function makePlush(kind, shells = 14) {
  const o = K[kind]; plushMats(); const G = cache[kind] || (cache[kind] = { h: headGeo(o), b: bodyGeo(o), a: armGeo(o) });
  const mesh = g => { const q = g.clone(); q.setAttribute('aSh', new THREE.InstancedBufferAttribute(Float32Array.from({ length: shells }, (_, i) => i / (shells - 1)), 1)); q.setAttribute('iFx', new THREE.InstancedBufferAttribute(new Float32Array(shells * 4), 4)); const m = new THREE.InstancedMesh(q, fur, shells), I = new THREE.Matrix4(); for (let i = 0; i < shells; i++) m.setMatrixAt(i, I); m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; return m; };
  const root = new THREE.Group(), head = new THREE.Group(), body = mesh(G.b), arms = []; head.add(mesh(G.h)); head.position.y = 0.46; root.add(body, head); for (const s of [-1, 1]) { const a = new THREE.Group(); a.add(mesh(G.a)); a.position.set(s * 0.54, -0.24, 0.1); a.rotation.z = s * 0.5; root.add(a); arms.push(a); } if (o.small) root.scale.setScalar(0.82); 
  root.userData = { head, body, arms, kind, phase: Math.random() * 9 }; return root;
}
export function animPlush(p, t, talk, wave = 0) { const u = p.userData, s = u.s0 || (u.s0 = p.scale.x); t += u.phase; const b = Math.sin(t * 1.7) * 0.018 + talk * 0.05; p.scale.set(s * (1 - b * 0.6), s * (1 + b), s * (1 - b * 0.6)); u.head.rotation.z = Math.sin(t * 0.9) * 0.05 + Math.sin(t * 9) * talk * 0.05; u.head.rotation.x = Math.sin(t * 0.7) * 0.04 - talk * 0.1; u.head.rotation.y = Math.sin(t * 0.43) * 0.14; u.head.position.y = 0.46 + talk * 0.05; u.arms[0].rotation.z = -0.5 - Math.sin(t * 7) * talk * 0.18; u.arms[1].rotation.z = 0.5 + Math.sin(t * 7 + 1) * talk * 0.18 + wave * (1.9 + Math.sin(t * 9) * 0.35); }
