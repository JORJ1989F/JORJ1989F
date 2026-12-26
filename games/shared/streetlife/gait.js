/* Streetlife, part 5: the recorded human walks for bodies that have their own skeleton (shared/city/js/actor.js). Every joint of the walker is measured
   and handed to the other body in its own proportions, feet planted where they belong. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
import { Person, moves } from './folk.js';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, N = 25, HERE = new URL('./people/', import.meta.url).href, ARM = { L: [9, 10, 11, 12], R: [13, 14, 15, 16] }, LEG = { L: [17, 18, 19], R: [21, 22, 23] };
let bank = null, rest = null, busy = null;
/** load once; nobody walks the new way until this has come in */
export const loadGait = () => busy ||= Promise.all([moves(), fetch(HERE + 'rest.json').then(r => r.json())]).then(([b, r]) => { for (const s of ['m', 'f']) { const e = r[s], rq = Float32Array.from(e.rq), rp = Array.from({ length: N }, (_, i) => new V3(...e.rp.slice(i * 3, i * 3 + 3))), W = [], X = []; for (let n = 0; n < N; n++) { const p = e.P[n], q = new Q4().fromArray(rq, n * 4), x = rp[n].clone(); if (p >= 0) { x.applyQuaternion(W[p]).add(X[p]); q.premultiply(W[p]); } W.push(q); X.push(x); }
    r[s] = { P: Int8Array.from(e.P), rq, rp, back: W.map(q => q.clone().invert()), X, leg: X[17].distanceTo(X[18]) + X[18].distanceTo(X[19]), palm: ['L', 'R'].map(k => { const [, , l, h] = ARM[k]; return X[h].clone().sub(X[l]).normalize(); }) }; } rest = r; bank = b; });
export const gaitReady = () => !!bank;
const W = Array.from({ length: N }, () => new Q4()), X = Array.from({ length: N }, () => new V3()), D = new Q4(), a1 = new V3(), a2 = new V3(), a3 = new V3(), t1 = new V3(), q1 = new Q4(), UPY = new V3(0, 1, 0);
export class Gait {
  constructor(sex, seed = Math.random()) { const r = this.r = rest[sex], v = Math.floor(seed * 977); this.p = Object.assign(Object.create(Person.prototype), { b: r, k: 1, c: bank[sex], walk: bank[sex]['walk' + v % 5], idle: bank[sex]['idle' + v % 2], seed, ph: seed, t: seed * 9, sp: 0, wg: 0, pose: new Float32Array(N * 4), hp: new Float32Array(3), act: null, old: [], lean: [0, 0, 0, 0], lk: [0, 0], look: null, talk: 0, mode: 'up', hr: r.rp[0].y, kh: r.rp[0].y / (sex === 'm' ? .9 : .925), limp: 0, vis: 1, near: { visible: false }, put() { } }); this.next = 4 + seed * 14; }
  /** v: metres a second in the size of body a; look: where the head turns, left and right */
  drive(a, dt, v, look = 0, spread = 0) {
    const p = this.p, r = this.r, k = a.legs / r.leg; if (v > .15) { if (p.act) p.stop(.2); this.next = Math.max(this.next, 3); } else if (!p.act && (this.next -= dt) < 0) { this.next = 9 + Math.random() * 16; p.play(Math.random() < .5 ? 'look' : 'fidget', { fade: .5 }); }
    p.update(dt, v / k, 0); const Q = p.pose, kh = p.kh; for (let n = 0; n < N; n++) { const m = r.P[n]; W[n].fromArray(Q, n * 4); if (m < 0) X[n].set(p.hp[0] * kh, p.hp[1] * kh, p.hp[2] * kh); else { X[n].copy(r.rp[n]).applyQuaternion(W[m]).add(X[m]); W[n].premultiply(W[m]); } }
    const turn = n => D.copy(W[n]).multiply(r.back[n]), R = r.X, H = a.head;
    a.start(t1.set(X[0].x * k, a.hipY + (X[0].y - R[0].y) * k, (X[0].z - R[0].z) * k), turn(0)); for (const [n, b] of [['spine', 2], ['chest', 3], ['neck', 4], ['head', 5]]) { a.joint(n); a.Q[n].copy(turn(b)); if (look && b > 3) a.Q[n].premultiply(q1.setFromAxisAngle(UPY, look * (b > 4 ? 1 : .4))); }
    for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1, [c, u, l, h] = ARM[s], [th, , ft] = LEG[s];
      /* the ankle goes where the recorded one went */ const f = H['ft' + s]; a1.set(f.x + (X[ft].x - R[ft].x) * k, a.ankle + (X[ft].y - R[ft].y) * k, f.z - H.hips.z + (X[ft].z - R[ft].z) * k); a2.set(0, 0, 1).applyQuaternion(turn(th)); a.reach('th' + s, 'sn' + s, a1, a2); a.joint('ft' + s); a.Q['ft' + s].copy(turn(ft));
      a.joint('sh' + s); a.Q['sh' + s].copy(turn(c)); const out = g * (.075 + spread); a1.subVectors(X[l], X[u]).normalize(); a1.x += out; a1.normalize(); a2.set(0, 0, -1).applyQuaternion(turn(u)); a.aim('up' + s, a1, a2); a1.subVectors(X[h], X[l]).normalize(); a1.x += out * .5; a1.normalize(); a2.set(0, 0, -1).applyQuaternion(turn(l)); a.aim('lo' + s, a1, a2);
      turn(h); a3.copy(r.palm[g > 0 ? 0 : 1]).applyQuaternion(D); a3.x += out * .4; a2.set(0, -1, 0).applyQuaternion(D); a.hand(s, a3.normalize(), a2); }
    a.apply();
  }
}
