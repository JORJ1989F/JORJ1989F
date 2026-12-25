// All 3D models, built in code from simple shapes at real size (1 unit = 1 m). Every design is original.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { pbrSet } from './textures.js';

const PI = Math.PI, H = PI / 2;
export const COL = { chalk: 0xf5f5f0, ember: 0xf0643c, pine: 0x1c4437, coral: 0xf58a72, gun: 0x3a3f45, steel: 0x8a9096, dark: 0x16181b, amber: 0xffb23a, harvest: 0xd9a514, rust: 0x7a3a22, ice: 0xcfe6ff, wood: 0x6b4a2c };
let M = null;
export function materials(texSize = 1024) {
  if (M) return M;
  const metal = pbrSet('metal', Math.min(1024, texSize), 3, 1.6), felt = pbrSet('felt', 512, 5, 1.2);
  M = {
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.85, roughness: 0.55, normalMap: metal.normalMap, roughnessMap: metal.roughnessMap, map: metal.map }),
    paint: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.2, roughness: 0.6, normalMap: metal.normalMap, roughnessMap: metal.roughnessMap, normalScale: new THREE.Vector2(0.5, 0.5) }),
    plush: new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0, roughness: 1, sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color(0xfff2e0), normalMap: felt.normalMap, normalScale: new THREE.Vector2(1.4, 1.4) }),
    glass: new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.1, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.28, depthWrite: false }),
    button: new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.2, roughness: 0.08, clearcoat: 1 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
  for (const k in M) M[k].name = k;
  return M;
}
class Builder {
  constructor() { this.s = {}; }
  add(slot, g, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], gain = 1) {
    if (g.index) g = g.toNonIndexed(); else g = g.clone();
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...(typeof scale === 'number' ? [scale, scale, scale] : scale)));
    g.applyMatrix4(m); const c = new THREE.Color(color).multiplyScalar(gain), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    (this.s[slot] = this.s[slot] || []).push(g); return this;
  }
  mirrorZ(slot, g, color, pos, rot = [0, 0, 0], scale = [1, 1, 1], gain = 1) { this.add(slot, g, color, pos, rot, scale, gain); return this.add(slot, g, color, [pos[0], pos[1], -pos[2]], [-rot[0], -rot[1], rot[2]], scale, gain); }
  build(shadow = true) {
    const grp = new THREE.Group(), mats = materials();
    for (const k in this.s) { const mesh = new THREE.Mesh(mergeGeometries(this.s[k]), mats[k]); mesh.castShadow = shadow && k !== 'glow' && k !== 'glass'; mesh.receiveShadow = false; mesh.userData.slot = k; grp.add(mesh); }
    return grp;
  }
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 16) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
const cone = (r, h, s = 14) => new THREE.ConeGeometry(r, h, s);
const tor = (R, r, a = 8, b = 20, arc = PI * 2) => new THREE.TorusGeometry(R, r, a, b, arc);
const ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
const lathe = (pts, s = 18) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), s);
function wing(pts, th) { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]); const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: th * 0.4, bevelSize: th * 0.4, bevelSegments: 1 }); g.rotateX(H); return g; }

// ---------- the rescue jet ----------
export function jet(scheme = 0) {
  const b = new Builder(), body = [COL.chalk, COL.pine, 0x7a1f1a][scheme], trim = [COL.ember, COL.chalk, 0x111111][scheme], dk = scheme === 2 ? 0x2a2a2a : COL.pine;
  b.add('paint', lathe([[0, -1.5], [0.2, -1.42], [0.31, -0.7], [0.36, 0.15], [0.3, 0.8], [0.14, 1.32], [0.02, 1.56]]), body, [0, 0, 0], [0, 0, -H], [1, 1, 0.92]);
  b.add('paint', cone(0.14, 0.3), trim, [1.43, 0, 0], [0, 0, -H]);
  b.add('paint', tor(0.345, 0.035), trim, [0.02, 0, 0], [0, H, 0], [0.92, 1, 1]);
  b.add('paint', tor(0.32, 0.03), dk, [-0.55, 0, 0], [0, H, 0], [0.92, 1, 1]);
  b.add('glass', sph(0.36, 18, 12), 0x9fc4dc, [0.5, 0.3, 0], [0, 0, 0], [1.45, 1.05, 0.8]);
  // the pilot: a plush snow leopard (or a plush badger for the rival)
  const fur = scheme === 2 ? 0x4a4038 : 0xe8e4dc;
  b.add('plush', sph(0.2, 12, 10), fur, [0.5, 0.42, 0]); b.mirrorZ('plush', sph(0.075, 8, 6), scheme === 2 ? 0xf2f2f2 : 0x9aa0a8, [0.44, 0.6, 0.12]); b.add('plush', sph(0.09, 8, 6), 0xffffff, [0.66, 0.38, 0]); b.add('button', sph(0.03, 6, 5), 0x1a1210, [0.745, 0.4, 0]); b.mirrorZ('button', sph(0.036, 6, 5), 0x0c0c10, [0.62, 0.48, 0.13]);
  b.mirrorZ('paint', wing([[0.35, 0], [-0.75, 0], [-0.95, 1.45], [-0.55, 1.45]], 0.05), body, [0, -0.06, 0.25], [0, 0, 0]);
  b.mirrorZ('paint', box(0.42, 0.065, 0.12), trim, [-0.72, -0.05, 1.72]);
  b.mirrorZ('paint', wing([[0, 0], [-0.5, 0], [-0.62, 0.6], [-0.38, 0.6]], 0.04), dk, [-0.95, 0.12, 0.12], [0.95, 0, 0]);
  b.mirrorZ('metal', cyl(0.13, 0.15, 0.7, 12), COL.steel, [-0.15, -0.12, 0.36], [0, 0, -H]);
  b.add('metal', cyl(0.24, 0.19, 0.34, 14), COL.gun, [-1.55, 0, 0], [0, 0, -H]);
  b.add('metal', tor(0.16, 0.025, 6, 14), COL.steel, [0.1, -0.52, 0], [H, 0, 0]); b.add('metal', cyl(0.02, 0.02, 0.22, 6), COL.steel, [0.1, -0.4, 0]);
  b.add('glow', sph(0.05, 8, 6), 0xff3322, [-0.72, -0.02, 1.8], [0, 0, 0], 1, 3); b.add('glow', sph(0.05, 8, 6), 0x33ff66, [-0.72, -0.02, -1.8], [0, 0, 0], 1, 3);
  const g = b.build();
  const flame = new THREE.Mesh(cone(0.17, 1.3, 12).rotateZ(H).translate(-2.3, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(scheme === 2 ? 0xff5522 : 0x66ccff).multiplyScalar(3), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  g.add(flame); g.userData.flame = flame;
  const core = new THREE.Mesh(sph(1, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(2.5), toneMapped: false, depthTest: false, transparent: true })); core.renderOrder = 20; g.add(core); g.userData.core = core;
  return g;
}

// ---------- plush animals ----------
const PLUSH = { bear: [0xb9803f, 0xe9cfa0], bunny: [0xf1e6d2, 0xf7c9c4], fox: [0xe07a2c, 0xfaf3e6], pup: [0xc9a36b, 0x6b4a2c], cat: [0x8d949c, 0xe8e8e8], leopard: [0xe8e4dc, 0x9aa0a8], owl: [0x8a6a4a, 0xf0e0c0], badger: [0x4a4038, 0xf2f2f2] };
export function plushAnimal(kind = 'bear', scarf = COL.ember) {
  const b = new Builder(), [c, c2] = PLUSH[kind];
  b.add('plush', sph(0.42, 14, 12), c, [0, 0.55, 0], [0, 0, 0], [1, 1.12, 0.9]);            // body
  b.add('plush', sph(0.26, 10, 8), c2, [0.2, 0.52, 0], [0, 0, 0], [0.7, 1, 0.8]);             // tummy patch
  b.add('plush', sph(0.4, 14, 12), c, [0.04, 1.22, 0]);                                       // big head
  b.add('plush', sph(0.19, 10, 8), c2, [0.33, 1.12, 0], [0, 0, 0], [0.9, 0.75, 1]);           // muzzle
  b.add('button', sph(0.055, 8, 6), 0x1a1210, [0.5, 1.15, 0]);                                // nose
  b.mirrorZ('button', sph(0.062, 8, 6), 0x0c0c10, [0.33, 1.33, 0.17]);                        // button eyes
  b.mirrorZ('plush', sph(0.13, 8, 6), c, [0.1, 0.72, 0.42], [0, 0, 0], [1, 1.9, 1]);          // arms
  b.mirrorZ('plush', sph(0.16, 8, 6), c, [0.08, 0.12, 0.2], [0, 0, 0], [1.3, 0.8, 1]);        // feet
  for (let i = 0; i < 5; i++) b.add('paint', box(0.02, 0.05, 0.016), 0x3a2a1a, [0.375 - Math.abs(i - 2) * 0.012, 0.36 + i * 0.085, 0]);  // stitches down the tummy
  if (kind === 'bear' || kind === 'leopard' || kind === 'badger') b.mirrorZ('plush', sph(0.14, 8, 6), c, [0, 1.56, 0.28], [0, 0, 0], [0.6, 1, 1]);
  if (kind === 'bunny') { b.mirrorZ('plush', sph(0.1, 8, 6), c, [-0.02, 1.85, 0.16], [0.15, 0, 0], [0.7, 3.4, 1]); b.add('plush', sph(0.13, 8, 6), 0xffffff, [-0.4, 0.4, 0]); }
  if (kind === 'fox' || kind === 'cat') { b.mirrorZ('plush', cone(0.15, 0.3, 4), c, [0, 1.66, 0.24], [0, 0, 0]); b.add('plush', sph(0.15, 8, 6), kind === 'fox' ? c : c, [-0.5, 0.5, 0], [0, 0, 0.9], [1, 2.6, 1]); b.add('plush', sph(0.12, 8, 6), c2, [-0.72, 0.78, 0]); }
  if (kind === 'pup') { b.mirrorZ('plush', sph(0.13, 8, 6), c2, [0, 1.3, 0.4], [0.5, 0, 0], [0.7, 1.9, 0.5]); b.add('plush', sph(0.16, 8, 6), c2, [0.1, 1.45, -0.2], [0, 0, 0], [1, 0.6, 1]); b.add('plush', sph(0.07, 6, 5), c, [-0.42, 0.6, 0], [0, 0, 0.6], [1, 2.4, 1]); }
  if (kind === 'owl') { b.mirrorZ('plush', cone(0.1, 0.22, 4), c, [0, 1.62, 0.26]); b.mirrorZ('plush', sph(0.13, 8, 6), c2, [0.3, 1.33, 0.17], [0, 0, 0], [0.5, 1, 1]); }
  if (kind === 'badger') b.add('plush', sph(0.2, 8, 6), c2, [0.2, 1.42, 0], [0, 0, 0], [1.6, 0.5, 0.45]);
  b.add('plush', tor(0.3, 0.07, 6, 14), scarf, [0.02, 0.93, 0], [H, 0, 0]); b.add('plush', box(0.1, 0.34, 0.06), scarf, [0.26, 0.78, 0.16], [0, 0, 0.2]);   // scarf
  b.add('paint', cyl(0.025, 0.025, 1.7, 6), COL.wood, [0.2, 0.85, 0.52]); b.add('paint', tor(0.11, 0.025, 6, 10, PI), COL.wood, [0.09, 1.7, 0.52]);            // crook
  return b.build();
}
export function sheepGeometry() {
  const b = new Builder();
  b.add('plush', sph(0.34, 10, 8), 0xf7f4ee, [0, 0.42, 0], [0, 0, 0], [1.25, 1, 1]);
  for (let i = 0; i < 6; i++) b.add('plush', sph(0.16, 7, 5), 0xffffff, [Math.cos(i * 1.05) * 0.3, 0.52 + Math.sin(i * 2.1) * 0.12, Math.sin(i * 1.05) * 0.22]);
  b.add('plush', sph(0.15, 8, 6), 0x3a3230, [0.45, 0.5, 0], [0, 0, 0], [1.1, 1, 0.9]);
  for (const [x, z] of [[0.2, 0.14], [0.2, -0.14], [-0.2, 0.14], [-0.2, -0.14]]) b.add('plush', cyl(0.045, 0.045, 0.26, 6), 0x3a3230, [x, 0.12, z]);
  return mergeGeometries(b.s.plush);
}

// ---------- harvest drones ----------
const E = {
  gleaner(b) {
    b.add('metal', sph(0.7, 16, 12), COL.gun, [0, 0.15, 0], [0, 0, 0], [1.05, 0.8, 1]); b.add('paint', cyl(0.72, 0.6, 0.18, 18), COL.harvest, [0, 0.42, 0]);
    b.add('metal', cyl(0.25, 0.4, 0.3, 12), COL.steel, [0, 0.68, 0]); b.add('glow', sph(0.2, 10, 8), COL.amber, [0.55, 0.12, 0], [0, 0, 0], 1, 3);
    for (let i = 0; i < 4; i++) { const a = i * H + 0.4, x = Math.cos(a) * 0.5, z = Math.sin(a) * 0.5; b.add('metal', cyl(0.05, 0.04, 0.8, 6), COL.steel, [x * 1.2, -0.6, z * 1.2], [z * 0.5, 0, -x * 0.5]); b.add('paint', cone(0.07, 0.3, 5), COL.harvest, [x * 0.95, -1.08, z * 0.95], [PI + z * -0.9, 0, x * 0.9]); }
  },
  skitter(b) {
    b.add('metal', cone(0.3, 1.5, 6), COL.gun, [0.1, 0, 0], [0, 0, -H]); b.add('paint', wing([[0.2, 0], [-0.6, 0], [-0.9, 0.75], [-0.6, 0.75]], 0.04), COL.harvest, [0, 0, 0.08]); b.add('paint', wing([[0.2, 0], [-0.6, 0], [-0.9, 0.75], [-0.6, 0.75]], 0.04), COL.harvest, [0, 0, -0.08], [PI, 0, 0]);
    b.add('paint', wing([[0, 0], [-0.5, 0], [-0.7, 0.5], [-0.5, 0.5]], 0.04), COL.rust, [-0.2, 0.05, 0], [H, 0, 0]); b.add('glow', sph(0.12, 8, 6), COL.coral, [-0.68, 0, 0], [0, 0, 0], 1, 3); b.add('glow', sph(0.07, 8, 6), COL.amber, [0.55, 0.1, 0], [0, 0, 0], 1, 3);
  },
  lobber(b) {
    b.add('metal', cyl(0.85, 0.6, 0.8, 16), COL.gun, [0, -0.1, 0]); b.add('paint', tor(0.95, 0.09, 8, 22), COL.harvest, [0, 0.25, 0], [H, 0, 0]); b.add('metal', cyl(0.32, 0.38, 1.0, 12), COL.steel, [0, 0.6, 0]);
    b.add('glow', cyl(0.24, 0.24, 0.06, 12), COL.coral, [0, 1.11, 0], [0, 0, 0], [1, 1, 1], 3); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.add('metal', cyl(0.3, 0.3, 0.05, 12), COL.steel, [Math.cos(a) * 1.15, 0.3, Math.sin(a) * 1.15]); }
    b.add('glow', sph(0.14, 8, 6), COL.amber, [0.7, -0.2, 0], [0, 0, 0], 1, 3);
  },
  shieldwing(b) {
    b.add('metal', sph(0.55, 14, 10), COL.gun, [-0.25, 0, 0], [0, 0, 0], [1.3, 0.9, 0.9]); b.add('paint', new THREE.CylinderGeometry(1.25, 1.25, 2.3, 20, 1, true, -0.75, 1.5), COL.steel, [-0.55, 0, 0], [H, H, 0]);
    b.add('glow', new THREE.CylinderGeometry(1.29, 1.29, 2.36, 20, 1, true, -0.75, 1.5), 0x66d9ff, [-0.55, 0, 0], [H, H, 0], [1, 1, 1], 0.9);
    b.add('paint', box(0.5, 0.1, 1.5), COL.harvest, [-0.5, 0, 0]); b.add('glow', sph(0.13, 8, 6), COL.coral, [-0.95, 0, 0], [0, 0, 0], 1, 3);
  },
  bramble(b) {
    b.add('metal', ico(0.85, 1), COL.gun); b.add('paint', tor(0.9, 0.08, 6, 18), COL.harvest, [0, 0, 0], [H, 0, 0]);
    const d = new THREE.IcosahedronGeometry(1, 0).attributes.position; for (let i = 0; i < d.count; i += 3) { const v = new THREE.Vector3(d.getX(i), d.getY(i), d.getZ(i)).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v), e = new THREE.Euler().setFromQuaternion(q); b.add('metal', cone(0.12, 0.55, 5), COL.rust, [v.x * 1.02, v.y * 1.02, v.z * 1.02], [e.x, e.y, e.z]); }
    b.add('glow', sph(0.2, 8, 6), COL.amber, [0.72, 0, 0], [0, 0, 0], 1, 3);
  },
  thresher(b) { b.add('metal', cyl(0.3, 0.3, 0.16, 12), COL.gun, [0, 0, 0], [H, 0, 0]); for (let i = 0; i < 4; i++) b.add('paint', box(0.55, 0.14, 0.04), COL.harvest, [Math.cos(i * H) * 0.45, Math.sin(i * H) * 0.45, 0], [0, 0, i * H + 0.4]); b.add('glow', sph(0.13, 8, 6), COL.coral, [0, 0, 0.1], [0, 0, 0], 1, 3); },
  lancer(b) { b.add('metal', cone(0.22, 2.2, 8), COL.steel, [0.6, 0, 0], [0, 0, -H]); b.add('metal', cyl(0.3, 0.36, 0.9, 10), COL.gun, [-0.85, 0, 0], [0, 0, -H]); for (let i = 0; i < 3; i++) b.add('paint', box(0.7, 0.5, 0.04), COL.harvest, [-0.95, 0, 0], [i * 2.094, 0, 0]); b.add('glow', cyl(0.2, 0.2, 0.08, 10), COL.coral, [-1.33, 0, 0], [0, 0, -H], [1, 1, 1], 3); b.add('glow', sph(0.08, 6, 5), COL.amber, [1.72, 0, 0], [0, 0, 0], 1, 4); },
  kite(b) { b.add('paint', wing([[0.9, 0], [0, 0.6], [-0.9, 0], [0, -0.6]], 0.05), COL.harvest, [0, 0, 0], [H, 0, 0]); b.add('metal', box(1.8, 0.06, 0.08), COL.gun); b.add('metal', box(0.06, 1.2, 0.08), COL.gun); b.add('metal', sph(0.3, 10, 8), COL.gun, [0, 0, 0.1]); b.add('glow', sph(0.2, 10, 8), 0xff4466, [0, 0, 0.3], [0, 0, 0], 1, 3.5); },
  burrower(b) { b.add('metal', cone(0.75, 1.5, 12), COL.steel, [0, 0.55, 0]); for (let i = 0; i < 4; i++) b.add('paint', tor(0.62 - i * 0.15, 0.06, 6, 16), COL.harvest, [0, 0.05 + i * 0.32, 0], [H, 0, 0.3]); b.add('metal', cyl(0.85, 0.7, 0.7, 14), COL.gun, [0, -0.5, 0]); b.add('glow', tor(0.82, 0.06, 6, 16), COL.coral, [0, -0.2, 0], [H, 0, 0], [1, 1, 1], 2.5); },
  warden(b) { b.add('metal', tor(1.3, 0.22, 10, 28), COL.gun); b.add('paint', tor(1.3, 0.25, 6, 28, 1.0), COL.harvest); b.add('paint', tor(1.3, 0.25, 6, 28, 1.0), COL.harvest, [0, 0, 0], [0, 0, PI]); b.add('metal', sph(0.6, 14, 10), COL.steel); b.add('glow', sph(0.34, 12, 8), COL.coral, [0, 0, 0.42], [0, 0, 0], 1, 3); for (let i = 0; i < 6; i++) { const a = i * PI / 3; b.add('glow', sph(0.12, 6, 5), COL.amber, [Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0.22], [0, 0, 0], 1, 3); b.add('metal', cyl(0.04, 0.04, 0.75, 5), COL.steel, [Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0], [0, 0, a + H]); } },
  mine(b) { b.add('metal', ico(0.4, 1), COL.dark); for (let i = 0; i < 6; i++) { const v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]][i], r = [[0, 0, -H], [0, 0, H], [0, 0, 0], [PI, 0, 0], [H, 0, 0], [-H, 0, 0]][i]; b.add('metal', cone(0.07, 0.3, 5), COL.rust, [v[0] * 0.5, v[1] * 0.5, v[2] * 0.5], r); } b.add('glow', sph(0.14, 8, 6), 0xff3030, [0, 0, 0.36], [0, 0, 0], 1, 4); },
  roller(b) { b.add('paint', ico(1.0, 1), 0xa8893a); for (let i = 0; i < 5; i++) b.add('metal', tor(1.04, 0.05, 5, 22), COL.gun, [0, 0, 0], [i * 0.63, i * 1.1, 0]); for (let i = 0; i < 8; i++) { const a = i * PI / 4; b.add('metal', cone(0.1, 0.4, 5), COL.rust, [Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0], [0, 0, a - H]); } },
  // ---- bosses ----
  foreman(b) { E.gleaner(b); for (const k in b.s) for (const g of b.s[k]) g.scale(1.9, 1.9, 1.9); b.add('paint', cyl(1.0, 1.45, 0.5, 18), COL.rust, [0, 1.25, 0]); for (let i = 0; i < 5; i++) b.add('metal', cyl(0.03, 0.03, 1.2, 5), COL.steel, [Math.cos(i * 1.256) * 0.7, 2.0, Math.sin(i * 1.256) * 0.7], [0, 0, (i - 2) * 0.12]); b.add('glow', tor(1.25, 0.07, 6, 22), COL.coral, [0, 0.95, 0], [H, 0, 0], [1, 1, 1], 3); },
  saltgrinder(b) {
    b.add('metal', box(9, 2.4, 3.4), COL.gun, [0, 1.9, 0]); b.add('paint', box(9.3, 0.5, 3.6), COL.harvest, [0, 2.9, 0]); b.add('paint', box(4, 1.6, 3), COL.rust, [-1.2, 3.9, 0]);
    b.mirrorZ('metal', box(9.6, 1.3, 0.8), COL.dark, [0, 0.65, 1.6]); for (let i = 0; i < 7; i++) b.mirrorZ('metal', cyl(0.62, 0.62, 0.9, 12), COL.steel, [-4.2 + i * 1.4, 0.62, 1.6], [H, 0, 0]);
    b.add('metal', cyl(1.5, 1.5, 0.7, 14), COL.steel, [0, 4.75, 0]); b.add('glow', cyl(1.2, 1.2, 0.2, 14), COL.coral, [0, 5.15, 0], [0, 0, 0], [1, 1, 1], 3);
    for (let i = 0; i < 3; i++) b.add('metal', cyl(0.22, 0.26, 2.2, 8), COL.dark, [-3.4 + i * 0.7, 4.6, -1], [0, 0, 0.1]);
    b.add('glow', box(0.2, 0.5, 2.2), COL.amber, [4.66, 2.3, 0], [0, 0, 0], [1, 1, 1], 3);
  },
  grinderDrum(b) { b.add('metal', cyl(1.9, 1.9, 3.6, 18), COL.steel, [0, 0, 0], [H, 0, 0]); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) { const a = i * PI / 6 + j * 0.26; b.add('paint', cone(0.22, 0.75, 5), COL.harvest, [Math.cos(a) * 2.2, Math.sin(a) * 2.2, -1.35 + j * 0.9], [0, 0, a - H]); } },
  auger(b) {
    b.add('metal', cone(2.0, 4.2, 14), COL.steel, [2.6, 0, 0], [0, 0, -H]); for (let i = 0; i < 6; i++) b.add('paint', tor(1.75 - i * 0.28, 0.14, 6, 20), COL.harvest, [0.9 + i * 0.6, 0, 0], [0.25, H, 0]);
    b.add('metal', cyl(2.1, 1.7, 3.2, 16), COL.gun, [-1.0, 0, 0], [0, 0, -H]); b.add('paint', tor(2.12, 0.2, 8, 22), COL.rust, [0.4, 0, 0], [0, H, 0]); b.add('metal', cyl(1.2, 1.5, 0.9, 12), COL.dark, [-3.0, 0, 0], [0, 0, -H]);
    b.add('glow', cyl(1.0, 1.0, 0.12, 12), COL.coral, [-3.5, 0, 0], [0, 0, -H], [1, 1, 1], 3); b.add('glow', sph(0.5, 12, 8), COL.amber, [-0.8, 0, 2.0], [0, 0, 0], 1, 3);
  },
  baler(b) {
    b.add('metal', sph(3.4, 22, 16), COL.gun, [0, 0, 0], [0, 0, 0], [1.15, 0.85, 0.8]); b.add('paint', tor(3.2, 0.4, 8, 26), COL.harvest, [0, 0, 0], [H, 0, 0], [1.15, 0.8, 1]);
    b.add('metal', cyl(1.5, 1.2, 0.9, 14), COL.steel, [0, 2.7, 0]); b.add('glow', sph(1.15, 14, 10), COL.coral, [0, 3.1, 0], [0, 0, 0], [1, 0.7, 1], 2.5);
    b.mirrorZ('metal', box(2.4, 0.5, 0.5), COL.steel, [3.4, -0.9, 1.4], [0, 0.3, -0.5]); b.mirrorZ('metal', box(2.4, 0.5, 0.5), COL.steel, [-3.4, -0.9, 1.4], [0, -0.3, 0.5]);
    b.add('metal', sph(1.8, 14, 10), COL.rust, [3.6, -0.8, 0], [0, 0, 0], [0.9, 0.9, 0.6]); b.add('metal', sph(1.8, 14, 10), COL.rust, [-3.6, -0.8, 0], [0, 0, 0], [0.9, 0.9, 0.6]);
    b.add('glow', box(3.2, 0.25, 0.3), COL.amber, [0, -0.5, 2.6], [0, 0, 0], [1, 1, 1], 3);
  },
  whiteout(b) {
    b.add('metal', sph(3.2, 20, 14), COL.gun, [0, 0, 0], [0, 0, 0], [1.25, 0.7, 0.8]);
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 2.6 + (i % 3) * 0.3; b.add('paint', ico(0.9 + (i % 4) * 0.22, 0), COL.ice, [Math.cos(a) * r * 1.2, 0.5 + Math.sin(i * 1.3) * 1.2, Math.sin(a) * r * 0.5 + 0.8], [i, i * 2, i * 3]); }
    b.mirrorZ('metal', cyl(1.6, 1.6, 0.35, 18), COL.steel, [4.4, 0.8, 0], [0.1, 0, 0]); b.add('metal', cyl(1.6, 1.6, 0.35, 18), COL.steel, [-4.4, 0.8, 0]); b.add('metal', box(9, 0.4, 0.6), COL.dark, [0, 0.6, 0]);
    b.add('metal', cyl(1.3, 0.9, 1.0, 14), COL.steel, [0, -2.2, 0]); b.add('glow', sph(1.2, 14, 10), COL.coral, [0, -2.7, 0], [0, 0, 0], [1, 0.8, 1], 2.5); b.add('glow', box(2.6, 0.2, 0.3), 0x9fd8ff, [0, 0.2, 2.5], [0, 0, 0], [1, 1, 1], 3);
  },
  loomCore(b) {
    b.add('metal', sph(2.6, 22, 16), COL.dark); for (let i = 0; i < 3; i++) b.add('paint', tor(3.0, 0.16, 8, 30), COL.harvest, [0, 0, 0], [i * 1.05, i * 0.7, 0]);
    b.add('glow', sph(1.5, 16, 12), COL.amber, [0, 0, 1.6], [0, 0, 0], [1, 1, 0.6], 2.8); b.add('glow', sph(0.7, 12, 8), 0xff5030, [0, 0, 2.3], [0, 0, 0], 1, 3);
    for (let i = 0; i < 18; i++) { const a = i * 0.35; b.add('paint', cyl(0.55, 0.55, 0.3, 6), i % 3 ? 0x5a4520 : COL.amber, [Math.cos(a) * 2.2, Math.sin(a) * 2.2, 1.2 + (i % 2) * 0.3], [H, 0, 0]); }
  },
  loomArm(b) { b.add('metal', sph(1.6, 16, 12), COL.gun, [0, 0, 0], [0, 0, 0], [1, 1, 0.8]); b.add('paint', tor(1.7, 0.18, 8, 22), COL.harvest); b.add('glow', sph(0.7, 12, 8), COL.coral, [0, 0, 1.1], [0, 0, 0], 1, 3); for (let i = 0; i < 6; i++) b.add('metal', cone(0.2, 0.9, 5), COL.rust, [Math.cos(i * 1.047) * 1.9, Math.sin(i * 1.047) * 1.9, 0], [0, 0, i * 1.047 - H]); },
};
const protoCache = new Map();
export function enemyModel(type) {
  if (!protoCache.has(type)) { const b = new Builder(); E[type](b); protoCache.set(type, b.build()); }
  const p = protoCache.get(type), g = new THREE.Group();
  for (const m of p.children) { const c = new THREE.Mesh(m.geometry, m.material); c.castShadow = m.castShadow; c.userData.slot = m.userData.slot; g.add(c); }
  return g;
}
export function crateModel() {
  const b = new Builder();
  b.add('paint', box(1.0, 1.0, 1.0), COL.pine); b.add('paint', box(1.06, 0.16, 1.06), COL.chalk, [0, 0.25, 0]); b.add('paint', box(1.06, 0.16, 1.06), COL.chalk, [0, -0.25, 0]);
  b.add('plush', new THREE.SphereGeometry(1.3, 14, 8, 0, PI * 2, 0, H), COL.ember, [0, 1.5, 0], [0, 0, 0], [1, 0.7, 1]);
  for (let i = 0; i < 4; i++) b.add('paint', cyl(0.012, 0.012, 1.5, 4), COL.chalk, [Math.cos(i * H + 0.78) * 0.85, 1.05, Math.sin(i * H + 0.78) * 0.85], [Math.sin(i * H + 0.78) * 0.45, 0, -Math.cos(i * H + 0.78) * 0.45]);
  return b.build();
}
export function shieldBubble(r) { return new THREE.Mesh(sph(r, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x66d9ff).multiplyScalar(1.2), transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); }
export { Builder, box, cyl, sph, cone, tor, ico, lathe, wing };
