// Millrace. Produced by Jack Orville Rose Jr. Puts a machine together from its parts and moves its wheels, sails, props and pistons.
import * as THREE from 'three'; import { V, pack, damp, clamp } from './gfx.js'; import { kitMat } from './kitmat.js';
let P, M, mat; export const K = .82; // plush are a little smaller than the world
export async function loadMachines() { if (!P) { const p = await pack('machines.bin'); P = p.parts; M = p.meta.machines; mat = kitMat({}); } } export const metaOf = i => M[i];
export function partMesh(i, slot, opt) { const g = new THREE.Group(), m = M[i]; const n = slot === m.wslot ? `v${i}_w${opt}` : `v${i}_s${slot}o${opt}`; for (const k of [n, n + 'b']) if (P[k]) { const x = new THREE.Mesh(P[k].geo, mat); x.castShadow = x.receiveShadow = true; g.add(x); } const b = new THREE.Box3().setFromObject(g), c = b.getCenter(V()), s = b.getSize(V()); g.children.forEach(x => x.position.sub(c)); g.userData.size = Math.max(s.x, s.y, s.z); return g; }
export class Machine {
  constructor(i, opts = [0, 0, 0, 0], tint) {
    this.i = i; this.m = M[i]; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); this.mat = tint ? kitMat({ tint }) : mat; this.opts = opts.slice(); this.t = 0; this.spin = 0; this.steer = 0; this.pr = 0; this.build();
  }
  add(n, par = this.body) { const p = P[n]; if (!p) return null; const x = new THREE.Mesh(p.geo, this.mat); x.castShadow = x.receiveShadow = true; if (p.pivot) { const g = new THREE.Group(); g.position.fromArray(p.pivot); if (n[1] !== '2') x.position.set(-p.pivot[0], -p.pivot[1], -p.pivot[2]); g.add(x); par.add(g); return g; } par.add(x); return x; }
  build() {
    this.body.clear(); const { i, m, opts: o } = this; this.wheels = []; this.sail = this.rot = null; this.add(`v${i}_base`); for (let s = 0; s < 4; s++) { if (o[s] == null || o[s] < 0) continue; if (s === m.wslot) continue; const x = this.add(`v${i}_s${s}o${o[s]}`); this.add(`v${i}_s${s}o${o[s]}b`); if (i === 2 && s === 0) this.sail = x; if ((i === 3 && s === 2 && o[s] !== 1) || (i === 4 && s === 2)) this.rot = x; }
    const wo = m.wslot >= 0 ? o[m.wslot] : 0; if (m.wheels.length && wo != null && wo >= 0) m.wheels.forEach(([x, z], k) => { const st = new THREE.Group(), w = new THREE.Mesh(P[`v${i}_w${wo}`].geo, this.mat); w.castShadow = w.receiveShadow = true; const r = m.r[wo]; st.position.set(x, r, z); st.add(w); this.body.add(st); this.wheels.push({ st, w, r, front: m.steer.includes(k), x, z }); });
    // small and large wheels lift the frame
    const base = m.wheels.length ? (m.r[1] || .3) : 0; this.lift = wo != null && wo >= 0 && m.wheels.length ? m.r[wo] - base : 0; if (this.driver) this.sit(this.driver);
  }
  set(slot, opt) { this.opts[slot] = opt; const d = this.driver; this.build(); }
  sit(p) { this.driver = p; const s = this.m.seat; p.root.scale.setScalar(K); p.root.position.set(s[0], s[1] - .50 * K + .10, s[2]); p.root.rotation.set(0, 0, 0); this.body.add(p.root); if (p.pose === 'idle') p.pose = 'drive'; p.base = 'drive'; }
  update(dt, s) { // s: speed, steer, power, wind (angle of the boom), slip
    this.t += dt; this.steer = damp(this.steer, s.steer || 0, 12, dt); for (const w of this.wheels) { w.w.rotation.x += (s.speed || 0) * dt / w.r; if (w.front) w.st.rotation.y = -this.steer * .42 * (this.i === 2 && w.z < 0 ? -1 : 1); }
    if (this.rot) { const v = this.i === 3 && this.opts[2] === 0 ? (s.speed || 0) / .4 : (s.power ?? 0) * 46 + (s.speed || 0) * .4; if (this.i === 3 && this.opts[2] === 0) this.rot.rotation.x += v * dt; else this.rot.rotation.z += Math.min(v, 34) * dt; }
    if (this.sail) { this.sail.rotation.y = damp(this.sail.rotation.y, s.boom || 0, 4, dt); this.sail.children[0].scale.x = damp(this.sail.children[0].scale.x, (s.boom || 0) > 0 ? -1.2 : 1.2, 5, dt) || .01; }
    const j = (s.power ?? 0) * .0035; this.body.position.y = (this.lift || 0) * .0 + Math.sin(this.t * 71) * j; if (this.driver) this.driver.update(dt, { st: -this.steer });
  }
}
