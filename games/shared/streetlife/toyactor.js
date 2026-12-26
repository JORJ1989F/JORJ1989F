/* Streetlife, part 7: a stuffed animal for games that pose their people joint by joint (shared/city/js/actor.js). Same calls, softer body. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
import { Actor, G_t } from '../city/js/actor.js';
import { patch } from '../city/js/core.js';
import * as toys from './toys.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), MAP = ['hips', 'spine', 'spine', 'chest', 'neck', 'head', 'tail', 'earL', 'earR', 'shL', 'upL', 'loL', 'haL', 'shR', 'upR', 'loR', 'haR', 'thL', 'snL', 'ftL', 'ftL', 'thR', 'snR', 'ftR', 'ftR'];
const ORDER = ['hips', 'spine', 'chest', 'neck', 'head', 'shL', 'upL', 'loL', 'haL', 'shR', 'upR', 'loR', 'haR', 'thL', 'snL', 'ftL', 'thR', 'snR', 'ftR'], PAR = { spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck', shL: 'chest', upL: 'shL', loL: 'upL', haL: 'loL', shR: 'chest', upR: 'shR', loR: 'upR', haR: 'loR', thL: 'hips', snL: 'thL', ftL: 'snL', thR: 'hips', snR: 'thR', ftR: 'snR', tail: 'hips', earL: 'head', earR: 'head' };
const box = {}, dyes = new Map(), plain = m => patch(m, 'plain'); const eu = new THREE.Euler();
/** where every joint sits in the sewn body, from the bind matrices */
const joints = b => b.at ||= Object.fromEntries(MAP.map((n, i) => [n, V().setFromMatrixPosition(b.sk.boneInverses[i].clone().invert())]).reverse());
export async function toyActor(name, { dye, own } = {}) {
  const b0 = await (box[name] ||= toys.loadToy(name, plain)); const key = dye || ''; let M = own ? toys.tailor(plain, dye) : dyes.get(key); if (!M) dyes.set(key, M = dye ? toys.tailor(plain, dye) : b0.M); const at = joints(b0), root = new THREE.Group(), B = {};
  for (const n of [...ORDER, 'tail', 'earL', 'earR']) { const o = B[n] = new THREE.Bone(); o.name = n; const p = PAR[n]; o.position.copy(at[n]); if (p) o.position.sub(at[p]); (p ? B[p] : root).add(o); }
  const T = { hips: at.spine, spine: at.chest, chest: at.neck, neck: at.head, head: at.head.clone().add(V(0, .3, 0)) }; for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1; T['sh' + s] = at['up' + s]; T['up' + s] = at['lo' + s]; T['lo' + s] = at['ha' + s]; T['ha' + s] = at['ha' + s].clone().add(V(g * .1, -.03, 0)); T['th' + s] = at['sn' + s]; T['sn' + s] = at['ft' + s]; T['ft' + s] = at['ft' + s].clone().add(V(0, -.04, .12)); }
  const bones = MAP.map(n => B[n]), inv = MAP.map(n => new THREE.Matrix4().makeTranslation(-at[n].x, -at[n].y, -at[n].z)); const sk = new THREE.Skeleton(bones, inv), I = new THREE.Matrix4(), mesh = g => { const m = new THREE.SkinnedMesh(g, M.bare); m.bind(sk, I); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.solid = 1; root.add(m); return m; };
  const holder = new THREE.Object3D(); holder.userData = { H: 1.60, tails: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.toArray()])) }; root.add(holder); return new ToyActor(root, name, { ...b0, M }, sk, mesh, B);
}
class ToyActor extends Actor {
  constructor(root, name, b, sk, mesh, B) { super(root, name); this.toy = 1; this.bt = b; this.near = mesh(b.near.geometry); this.near.userData.partName = 'top'; this.far = mesh(b.far.geometry); this.far.visible = false; this.sk = sk; this.x = B; this.seat = .16; const p = this.p = { near: this.near, far: this.far, sk, in: root, g: root, b, coat_: 0, far_: 99 }; toys.coat(p, b); this.near.onBeforeRender = () => { }; this.wag = Math.random() * 9; }
  /** near body and fur, or the simple one */
  lod(D) { const p = this.p, o = this.near.material.opacity; this.near.visible = D < (toys.furry() < 7 ? 5 : 9.5); this.far.visible = !this.near.visible; p.far_ = o < 1 ? 99 : D; toys.trimCoat(p); const m = this.near.material; if (m.opacity !== o) { m.opacity = o; m.transparent = o < 1; } }
  express() { const e = Math.sin(G_t * 1.7 + this.phase) * .03; this.x.earL.quaternion.setFromEuler(eu.set(e, 0, e)); this.x.earR.quaternion.setFromEuler(eu.set(e, 0, -e)); this.x.tail.quaternion.setFromEuler(eu.set(0, Math.sin(G_t * 4.2 + this.wag) * .16, 0)); }
}
