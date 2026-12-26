// Heron Knights. Produced by Jack Orville Rose Jr. Loads the sewn cast and moves it: wings with weight, necks that lag, feet that find the ground.
import * as THREE from 'three';
import { toyMat } from './materials.js';
import { clamp, damp, lerp, ease, TAU } from '../core/util.js';
const cache = {}, Q = new THREE.Quaternion(), E = new THREE.Euler();
export function loadToy(name) {
  return cache[name] || (cache[name] = fetch(`./toys/${name}.bin`).then(r => { if (!r.ok) throw Error('toy ' + name); return r.arrayBuffer(); }).then(b => {
    const hl = new DataView(b).getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, hl))), n = H.v; let o = 8 + hl; const g = new THREE.BufferGeometry(), at = (A, c, norm) => { const a = new THREE.BufferAttribute(new A(b, o, n * c), c, norm); o += n * c * A.BYTES_PER_ELEMENT; return a; };
    const q = at(Int16Array, 4, true), pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = q.array[i * 4 + k] / 32767 * H.s; g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const nr = at(Int8Array, 4, true), nn = new Int8Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) nn[i * 3 + k] = nr.array[i * 4 + k]; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3, true)); g.setAttribute('aCol', at(Uint8Array, 4, true)); g.setAttribute('aMat', at(Uint8Array, 4, true)); g.setAttribute('skinIndex', at(Uint8Array, 4)); g.setAttribute('skinWeight', at(Uint8Array, 4, true)); g.setIndex(new THREE.BufferAttribute(H.u === 2 ? new Uint16Array(b, o, H.i) : new Uint32Array(b.slice(o, o + H.i * 4)), 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.5; return { name, g, bones: H.bones, meta: H.meta };
  }));
}
function shellGeo(g, n) { // fur: copies of the skin, each a little further out
  if (g.userData.sh) return g.userData.sh; const out = new THREE.BufferGeometry(), c = g.attributes.position.count, ix = g.index.array, mt = g.attributes.aMat.array, keep = []; for (let i = 0; i < ix.length; i += 3) if (mt[ix[i] * 4] > 100) keep.push(ix[i], ix[i + 1], ix[i + 2]);
  for (const k in g.attributes) { const a = g.attributes[k], A = new a.array.constructor(a.array.length * n); for (let i = 0; i < n; i++) A.set(a.array, i * a.array.length); out.setAttribute(k, new THREE.BufferAttribute(A, a.itemSize, a.normalized)); }
  const sh = new Float32Array(c * n); for (let i = 0; i < n; i++) sh.fill((i + 1) / n, i * c, (i + 1) * c); out.setAttribute('aSh', new THREE.BufferAttribute(sh, 1)); const I = new Uint32Array(keep.length * n); for (let i = 0; i < n; i++) for (let j = 0; j < keep.length; j++) I[i * keep.length + j] = keep[j] + i * c; out.setIndex(new THREE.BufferAttribute(I, 1)); out.boundingSphere = g.boundingSphere.clone(); g.userData.sh = out; return out;
}
export class Toy {
  constructor(d, o = {}) {
    this.d = d; this.mat = toyMat(o); this.u = this.mat.userData.u; this.root = new THREE.Group(); this.b = {}; const L = d.bones.map(b => { const k = new THREE.Bone(); k.name = b.n; this.b[b.n] = k; return k; });
    d.bones.forEach((b, i) => { const p = b.p >= 0 ? d.bones[b.p].o : [0, 0, 0]; L[i].position.set(b.o[0] - p[0], b.o[1] - p[1], b.o[2] - p[2]); L[i].userData.p0 = L[i].position.clone(); if (b.p >= 0) L[b.p].add(L[i]); });
    this.mesh = new THREE.SkinnedMesh(d.g, this.mat); this.mesh.castShadow = o.shadow ?? true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; const roots = L.filter((_, i) => d.bones[i].p < 0); this.mesh.add(...roots); this.root.add(this.mesh); this.skel = new THREE.Skeleton(L, d.bones.map(b => new THREE.Matrix4().makeTranslation(-b.o[0], -b.o[1], -b.o[2]))); this.mesh.bind(this.skel, new THREE.Matrix4());
    if (o.fur) { const M = toyMat({ ...o, shells: 1, shell: o.fur }); this.fur = new THREE.SkinnedMesh(shellGeo(d.g, o.furN || 12), M); this.fur.bind(this.skel, new THREE.Matrix4()); this.fur.frustumCulled = false; this.fur.castShadow = false; this.fur.receiveShadow = true; this.root.add(this.fur); }
  }
  r(n, x = 0, y = 0, z = 0) { const b = this.b[n]; if (b) b.rotation.set(x, y, z); }
  dispose() { this.skel.dispose(); this.mat.dispose(); if (this.fur) this.fur.material.dispose(); this.root.removeFromParent(); }
}
const SEAT = new THREE.Vector3();
// A bird with a rider. pose: fly 0..1, wing -1 down..1 up, fold 0..1, plus lean, look and leg angles
export class Flyer {
  constructor(bird, rider, o = {}) {
    this.bird = new Toy(bird, o); this.rider = rider ? new Toy(rider, o) : null; this.root = new THREE.Group(); this.yaw = new THREE.Group(); this.tilt = new THREE.Group(); this.root.add(this.yaw); this.yaw.add(this.tilt); this.tilt.add(this.bird.root); this.kind = bird.meta.kind;
    if (this.rider) { this.seat = new THREE.Group(); const s = bird.meta.seat || [0, 1.3, 0]; this.seatP = new THREE.Vector3(...s); (this.bird.b.body || this.bird.b.root).add(this.seat); const bo = bird.bones.find(b => b.n === 'body').o; this.seat.position.set(s[0] - bo[0], s[1] - bo[1], 0); this.tilt.add(this.rider.root); this.rs = o.riderScale || 1; }
    this.s = { wing: 0.2, wv: 0, flapT: 9, k: 1, fold: 0, ground: 0, run: 0, turn: 1, pitch: 0, roll: 0, neck: 0, nv: 0, look: 0, t: Math.random() * 9, vy: 0, duck: 0, legs: 0, sway: 0, hit: 0 };
  }
  flap(k = 1) { this.s.flapT = 0; this.s.k = clamp(k, 0.45, 1.25); this.s.nv -= 1.4 * k; }
  // a: {vx, vy, dir, ground, fold, duck, aim, z}
  update(a, dt) {
    const s = this.s, B = this.bird, b = B.b; s.t += dt; s.flapT += dt; const big = a.slow || 1, T = s.flapT / big;
    // wings: a fast heavy downstroke, a slower recovery, then a glide that breathes
    let w; if (T < 0.13) w = lerp(0.75, -0.95 * s.k, ease(T / 0.13)); else if (T < 0.36) w = lerp(-0.95 * s.k, 0.62, ease((T - 0.13) / 0.23)); else w = lerp(0.62, 0.3 + Math.sin(s.t * 1.7) * 0.05, clamp((T - 0.36) / 0.3, 0, 1));
    const g = a.ground ? 1 : 0; s.ground = damp(s.ground, g, 14, dt); s.fold = damp(s.fold, a.fold ? 0.82 : g && T > 0.4 ? 1 : 0, a.fold ? 18 : g ? 9 : 22, dt); s.wing = damp(s.wing, w, 45, dt); s.duck = damp(s.duck, a.duck ? 1 : 0, 20, dt); const f = s.fold, W = s.wing;
    const tw = T < 0.13 ? 0.35 : T < 0.36 ? -0.3 : 0; s.tw = damp(s.tw || 0, tw, 30, dt); const bend = T > 0.13 && T < 0.36 ? Math.sin((T - 0.13) / 0.23 * Math.PI) * 0.75 : 0; s.bend = damp(s.bend || 0, bend, 40, dt);
    for (const [n, q] of [['R', 1], ['L', -1]]) { const up = lerp(W * 0.95 + 0.12, -0.5, f); E.set(-up * q, -q * lerp(0.30 + 0.22 * Math.max(0, W), 1.18, f), s.tw * 0.5 * (1 - f), 'YXZ'); b['wa' + n]?.quaternion.setFromEuler(E); E.set(-q * (W * 0.32 + s.bend * 0.5) * (1 - f), q * lerp(s.bend * 0.5, 2.35, f), 0, 'YXZ'); b['wb' + n]?.quaternion.setFromEuler(E); E.set(-q * (W * 0.3 - s.bend * 0.6) * (1 - f), -q * lerp(0.1 + s.bend * 1.1, 2.5, f), 0, 'YXZ'); b['wc' + n]?.quaternion.setFromEuler(E); }
    // body: noses down to dive, up to climb, leans into turns
    const vx = a.vx || 0, vy = a.vy || 0, fwd = vx * (a.dir || 1); const pt = g ? 0 : a.fold ? -0.95 : clamp(vy * 0.035 + (T < 0.2 ? 0.08 : 0) - fwd * 0.008, -0.45, 0.42); s.pitch = damp(s.pitch, pt, 10, dt); s.turn = damp(s.turn, a.dir || 1, a.quick ? 40 : 13, dt); const tn = s.turn; this.yaw.rotation.y = lerp(-0.34, -Math.PI + 0.34, (1 - tn) / 2) + (a.yaw || 0); s.roll = damp(s.roll, clamp((s.lvx ?? vx) - vx, -3, 3) * 0.05 * (a.dir || 1), 8, dt); s.lvx = damp(s.lvx ?? vx, vx, 6, dt); this.tilt.rotation.set(s.roll + (a.roll || 0), 0, s.pitch); this.tilt.position.y = 0;
    // neck: a spring, so the head stays steady while the body heaves
    const lift = T < 0.13 ? 0.09 : T < 0.36 ? -0.05 : 0; s.nv += ((lift - (a.duck ? 0.5 : 0) + s.pitch * -0.45 - s.neck) * 130 - s.nv * 13) * dt; s.neck = clamp(s.neck + s.nv * dt, -0.9, 0.7); const nk = s.neck, idle = Math.sin(s.t * 1.1) * 0.03; const reach = a.fold ? 1 : 0; s.reach = damp(s.reach || 0, reach, 14, dt); this.nb = this.nb || Object.keys(b).filter(k => k.startsWith('neck')); const nn = this.nb.length || 1; this.nb.forEach((n, i) => { const u = i / nn; b[n].rotation.set(0, Math.sin(s.t * 0.7 + i) * 0.02, nk * (0.5 - 0.15 * i) + idle * (i ? 1 : -1) + (i === 0 ? s.reach * 0.1 : i === 1 ? -s.reach * 0.5 : 0) + g * (i === 0 ? 0.15 : 0) - s.duck * (i === 0 ? 1.0 : i === 1 ? -0.4 : -0.1)); });
    if (b.head) b.head.rotation.set(0, (a.look || 0) * 0.5 + Math.sin(s.t * 0.53) * 0.08, -nk * 0.9 - s.pitch * 0.45 + s.reach * 0.35 + s.duck * 0.5); if (b.jaw) b.jaw.rotation.z = -(a.jaw || 0) * 0.5 - (T < 0.1 ? 0.1 : 0);
    // legs: run on the ground, trail in the air, reach before landing
    s.run += Math.abs(vx) * dt * 2.9; const rs = clamp(Math.abs(vx) / 4, 0, 1) * s.ground, reachL = !g && a.near > 0 ? a.near : 0; for (const [n, o] of [['R', 0], ['L', Math.PI]]) { const c = Math.sin(s.run + o), d = Math.cos(s.run + o); const air = lerp(-1.18, 0.25, reachL) + (T < 0.13 ? 0.15 : 0) + Math.sin(s.t * 2 + o) * 0.05; const hip = lerp(air, c * 0.75 * rs - s.duck * 0.5, s.ground), shin = lerp(lerp(-0.25, 0.1, reachL), -Math.max(0, d) * 1.1 * rs + s.duck * 1.2, s.ground), ft = lerp(-0.9 * (1 - reachL), -hip - shin, s.ground); B.r('hip' + n, 0, 0, hip); B.r('shin' + n, 0, 0, shin); B.r('foot' + n, 0, 0, ft); }
    const bob = s.ground * Math.abs(Math.sin(s.run)) * 0.07 * rs - s.duck * 0.28 + (1 - s.ground) * (T < 0.36 ? Math.sin(T / 0.36 * Math.PI) * 0.09 * s.k : 0); if (b.body) { b.body.position.y = b.body.userData.p0.y + bob; b.body.rotation.z = s.ground * 0.05; } if (b.tail) b.tail.rotation.set(0, 0, clamp(-vy * 0.03, -0.3, 0.35) + (T < 0.2 ? -0.18 : 0) + Math.sin(s.t * 1.9) * 0.03);
    if (b.waR && !b.wbR) { const m = Math.sin(s.t * 16) * 0.95; b.waR.rotation.set(-m, 0, 0); b.waL.rotation.set(m, 0, 0); }
    if (this.rider) this.ride(a, dt, T);
    const hit = a.hit || 0; B.u.uHit.value = hit; if (this.rider) this.rider.u.uHit.value = hit;
  }
  ride(a, dt, T) {
    const s = this.s, R = this.rider, r = R.b; this.tilt.updateMatrixWorld(true); this.seat.getWorldPosition(SEAT); this.tilt.worldToLocal(SEAT); R.root.position.copy(SEAT); R.root.scale.setScalar(this.rs); const vy = a.vy || 0, vx = a.vx || 0; s.rs = damp(s.rs || 0, clamp(-vy * 0.03, -0.3, 0.3), 9, dt); const kick = T < 0.13 ? 0.12 : T < 0.36 ? -0.05 : 0; s.kk = damp(s.kk || 0, kick, 25, dt); const low = s.reach || 0;
    R.root.rotation.z = -s.pitch * 0.45; R.r('chest', 0, 0, -s.kk + s.rs * 0.4 - low * 0.35 - s.duck * 0.5); R.r('head', Math.sin(s.t * 0.9) * 0.05, (a.look || 0) + Math.sin(s.t * 0.61) * 0.12, s.kk * 0.8 + s.rs * 0.2 + low * 0.3 + s.duck * 0.3 - s.pitch * 0.2); const ear = clamp(vy * 0.02, -0.25, 0.35) + Math.sin(s.t * 3) * 0.04; R.r('earR', 0, 0, ear + low * 0.4); R.r('earL', 0, 0, ear + low * 0.4);
    const aim = a.aim || 0; s.aim = damp(s.aim || 0, aim, 14, dt); R.r('armR', 0, 0, s.kk * 0.6 + s.aim * 0.2); R.r('foreR', 0, 0, -s.kk * 0.5); R.r('lance', 0, 0, -(s.kk * 0.35 - s.kk + s.rs * 0.4 - low * 0.35) * 0.9 + s.aim * 0.12 + Math.sin(s.t * 2.2) * 0.012 - (R.root.rotation.z + s.pitch) * 0.8); R.r('armL', 0, 0, s.kk * 1.2 + (a.wave || 0) * (1.8 + Math.sin(s.t * 9) * 0.35)); R.r('foreL', 0, 0, 0); R.r('legR', 0, 0, -s.kk * 0.5); R.r('legL', 0, 0, -s.kk * 0.5);
    const drag = clamp(-vx * (a.dir || 1) * 0.02, -0.25, 0.1), vv = clamp(-vy * 0.045, -0.45, 0.45); s.tl = damp(s.tl || 0, vv, 7, dt); s.tl2 = damp(s.tl2 || 0, vv, 4, dt); for (let i = 1; i < 6; i++) if (r['tail' + i]) r['tail' + i].rotation.set(0, Math.sin(s.t * 2.4 - i * 0.8) * 0.07, (i < 3 ? s.tl : s.tl2) * 0.55 + drag * 0.5 + Math.sin(s.t * 3.1 - i) * 0.05); if (r.cape1) { r.cape1.rotation.set(0, 0, -clamp(Math.abs(vx) * 0.05, 0, 0.5) + s.tl * 0.8 - 0.1); r.cape2.rotation.set(0, 0, -clamp(Math.abs(vx) * 0.045, 0, 0.45) + s.tl2 + Math.sin(s.t * 7) * 0.09); }
  }
  tint(c) { this.bird.u.uTint.value.set(c); } ghost(v) { this.bird.u.uGhost.value = v; if (this.rider) this.rider.u.uGhost.value = v; }
  hot(v) { this.bird.u.uHot.value = v; if (this.rider) this.rider.u.uHot.value = v; }
  dispose() { this.bird.dispose(); this.rider?.dispose(); this.root.removeFromParent(); }
}
