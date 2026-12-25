// Aurora Hauler. Produced by Jack Orville Rose Jr. Opens the model packs.
import * as THREE from 'three';
export const GEO = {};
export async function pack(url) {
  const [idx, buf] = await Promise.all([fetch(url + '.json').then(r => r.json()), fetch(url + '.bin').then(r => r.arrayBuffer())]);
  for (const n in idx) { const d = idx[n], g = new THREE.BufferGeometry(), v = d.v; let o = d.o; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buf, o, v * 3), 3)); o += v * 12; g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, o, v * 4), 4, true)); o += v * 4; g.setAttribute('tint', new THREE.BufferAttribute(new Uint8Array(buf, o, v * 4), 4, true)); o += v * 4; g.setAttribute('kind', new THREE.BufferAttribute(new Uint8Array(buf, o, v * 4), 4, true)); o += v * 4; g.setIndex(new THREE.BufferAttribute(d.w === 4 ? new Uint32Array(buf, o, d.t) : new Uint16Array(buf, o, d.t), 1)); g.boundingBox = new THREE.Box3(new THREE.Vector3(...d.box.slice(0, 3)), new THREE.Vector3(...d.box.slice(3))); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); GEO[n] = g; }
  return idx;
}
