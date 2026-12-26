// Every car on the street that is close enough to see. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
import { car as makeCar, loadCars, installCar } from './cars.js';
import { Batch, col as C, M } from './build.js';
import { patch, G } from './core.js';
const KINDS = ['saloon', 'hatch', 'estate', 'saloon', 'van', 'pickup', 'kei', 'saloon', 'hatch', 'estate'], HL = [1, .90, .72], TL = [1, .05, .03];
const decal = (text, bg, ink) => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = ink; g.font = '800 78px "Barlow Condensed", Arial Narrow, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return patch(new THREE.MeshPhysicalMaterial({ map: t, roughness: .35, clearcoat: .6 }), 'plain'); };
export class Traffic {
  /** s: metres in one step of the game's own map */
  constructor(E, spill, s, o = {}) { this.E = E; this.spill = spill; this.s = s; this.proto = new Map(); this.live = new Map(); this.o = { police: ['POLICE', '#e9ecef', '#16305c'], taxi: ['TAXI', '#f0b41c', '#141414'], far: 125, max: 34, ...o }; }
  async load(kinds) { this.kinds = kinds; installCar(); await loadCars(kinds.flatMap(k => [k, k + '_lo'])); }
  body(kind, color, role) {
    const key = kind + color + role; if (this.proto.has(key)) return this.proto.get(key); const g = new THREE.Group(), hi = makeCar(kind, color, { taxi: role === 'taxi' }), lo = makeCar(kind + '_lo', color, { taxi: role === 'taxi' }); hi.name = 'hi'; lo.name = 'lo';
    if (role === 'police' || role === 'tactical') { const b = new Batch(); b.box('paint', -.62, .62, 1.455, 1.50, -.28, .12, [.05, .05, .06]); for (const s of [-1, 1]) b.box('carglass', Math.min(s * .06, s * .60), Math.max(s * .06, s * .60), 1.50, 1.62, -.24, .08, s > 0 ? [.5, .04, .04] : [.04, .1, .6]); const x = b.build(); hi.add(...x.children.slice()); const m = this.dp ||= decal(...this.o.police); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.35, .33), m); p.position.set(s * .915, .82, .12); p.rotation.y = s * Math.PI / 2; p.name = 'decal'; hi.add(p); } }
    if (role === 'taxi') { const m = this.dt ||= decal(...this.o.taxi); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.95, .24), m); p.position.set(s * .915, .84, .12); p.rotation.y = s * Math.PI / 2; hi.add(p); } }
    hi.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); lo.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(hi, lo); g.L = hi.L; g.W = hi.W; this.proto.set(key, g); return g;
  }
  get(c, i) {
    let v = this.live.get(c); const role = c.police ? (c.tactical ? 'tactical' : 'police') : c.taxi ? 'taxi' : '', kind = c.kind ||= c.police || c.taxi || c.rival ? 'saloon' : c.shape || KINDS[Math.abs(Math.round((c.lane || c.x) * 7 + (c.baseSpeed || 3) * 13 + (c.axis === 'x' ? c.y : c.x))) % KINDS.length], color = c.police ? (c.tactical ? '#1c2430' : '#e6e9ec') : c.taxi ? '#f0b41c' : c.color, key = kind + color + role; if (v && v.key !== key) { this.E.scene.remove(v.g); straight(v); v = null; } if (v) return v;
    const P = this.body(kind, color, role), g = P.clone(true); v = { key, g, hi: g.children[0], lo: g.children[1], L: P.L, W: P.W, roll: 0, pitch: 0, spin: 0, v: 0, a: c.angle }; v.wheels = v.hi.children.filter(o => o.isGroup); this.E.scene.add(g); this.live.set(c, v); return v;
  }
  update(dt, state, cam, hideMine, night) {
    const s = this.s, all = this.list ? this.list() : [...state.cars, ...state.police], near = []; for (const c of all) { const d = Math.hypot(c.x * s - cam.x, c.y * s - cam.z); if (d < this.o.far) near.push([d, c]); } near.sort((a, b) => a[0] - b[0]); near.length = Math.min(near.length, this.o.max); const keep = new Set(near.map(n => n[1])); for (const [c, v] of this.live) if (!keep.has(c)) { this.E.scene.remove(v.g); straight(v); this.live.delete(c); }
    let beams = 0; for (const [d, c] of near) {
      const v = this.get(c), bod = c.bod, mine = bod ? c.mine : c === state.player.car && state.player.inCar, sp = (mine && !bod ? state.player.speed : (c.currentSpeed ?? 0)) * s; let a = c.angle; let e = a - v.a; e = Math.atan2(Math.sin(e), Math.cos(e)); const da = e * Math.min(1, dt * (mine ? 30 : 7)); v.a += da; const yr = da / Math.max(dt, .001), acc = (sp - v.v) / Math.max(dt, .001); v.v += (sp - v.v) * Math.min(1, dt * 8); v.roll += (THREE.MathUtils.clamp(yr * sp * .0045, -.07, .07) - v.roll) * Math.min(1, dt * 6); v.pitch += (THREE.MathUtils.clamp(-acc * .0025, -.035, .035) - v.pitch) * Math.min(1, dt * 6); if (bod) { v.a = c.angle; v.roll = c.roll; v.pitch = c.pitch; }
      v.g.position.set(c.x * s, bod ? c.yy : 0, c.y * s); v.g.rotation.set(0, Math.PI / 2 - v.a, 0); v.hi.rotation.set(v.pitch, 0, v.roll); const hi = d < 26; v.hi.visible = hi && !(mine && hideMine); v.lo.visible = !hi; v.spin += sp * dt / .3; if (hi && bod) { const D = c.dent, q = D[0] + D[1] * 1.01 + D[2] * 1.02 + D[3] * 1.03; if (Math.abs(q - (v.ds || 0)) > .015) { v.ds = q; bend(v, D); } } if (hi) v.wheels.forEach((w, i) => { w.rotation.order = 'YXZ'; w.rotation.y = i < 2 ? bod ? -c.steer : THREE.MathUtils.clamp(mine ? -(state.player.steer || 0) * .42 : -yr * .3, -.5, .5) : 0; w.rotation.x = v.spin; });
      const fx = Math.cos(v.a), fz = Math.sin(v.a), X = c.x * s, Z = c.y * s, dead = c.health === 0; if (night && !dead && !c.off && beams < 26) { beams++; this.spill.move.beam(X + fx * v.L * .46, Z + fz * v.L * .46, fx, fz, mine ? 30 : 22, HL, mine ? 5.5 : 3.6); const brake = bod ? c.brake : mine ? (state.keys?.shift && sp > 4) || acc < -4 : sp < 1.5; this.spill.move.add(X - fx * (v.L * .5 + .5), Z - fz * (v.L * .5 + .5), 4, TL, brake ? 2.6 : 1.0, .8); }
      if (c.police && (state.wanted > 0 || bod)) { /* red and blue, swelling slowly from one side to the other: never a strobe */ const w = .5 + .5 * Math.sin(state.frame * 7 + (c.flashOffset || 0)), k = Math.min(1, d / 16) * .75 + .25; this.spill.move.add(X, Z, 13, [.08 + w, .07, 1.08 - w], 2.6, 1.6); if (hi) { v.bar ||= [-1, 1].map(q => { const m = new THREE.Mesh(this.bulb ||= new THREE.BoxGeometry(.5, .11, .30), new THREE.MeshBasicMaterial()); m.position.set(q * .33, 1.565, -.08); m.userData.lamp = 1; v.hi.add(m); return m; }); const lo = 1 - w; v.bar[0].material.color.setRGB(.05 + .3 * lo * k, .1 + 1.0 * lo * k, .3 + 5.5 * lo * k); v.bar[1].material.color.setRGB(.3 + 5.5 * w * k, .05 + .3 * w * k, .05 + .3 * w * k); } }
      if (c.taxi && night) this.spill.move.add(X, Z, 3.5, [1, .8, .35], .7, 1.4);
    }
  }
}
/* ---------- bent metal: the panels keep their paint, the shape goes in where it was hit ---------- */
const P3 = new THREE.Vector3(), I4 = new THREE.Matrix4(), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function straight(v) { for (const o of v.hi.children) if (o.userData.base) { o.geometry.dispose(); o.geometry = o.userData.base; o.userData.base = null; } }
function bend(v, D) {
  const L = v.L, W = v.W / 2, sin = Math.sin, k0 = D[0] * 9 + (v.id ??= Math.random() * 9); for (const o of v.hi.children) {
    if (!o.isMesh || o.userData.lamp) continue; if (!o.userData.base) { o.userData = { ...o.userData, base: o.geometry }; o.geometry = o.geometry.clone(); } const A = o.userData.base.attributes, B = o.geometry.attributes, p = A.position, n = A.normal, c = A.color; o.updateMatrix(); const M = o.matrix, I = I4.copy(M).invert(), far = M.elements[12] || M.elements[13] || M.elements[14] || M.elements[8];
    for (let i = 0; i < p.count; i++) {
      P3.fromBufferAttribute(p, i); if (far) P3.applyMatrix4(M); const { x, y, z } = P3, u = (L / 2 - z) / L, s = x / W, g = Math.exp(-z * z * .55), n1 = sin(x * 4.7 + y * 8.3 + k0) * .5 + .5, n2 = sin(x * 11 + y * 6 + z * 9) * .5 + .5, n3 = sin(x * 27 + z * 23 + y * 31);
      const f = (1 - sst(0, .30, u)) * D[0], r = sst(.72, 1, u) * D[1], l = sst(.45, 1, s) * D[2] * g, w = sst(.45, 1, -s) * D[3] * g, d = f + r + l + w; if (d > .004) { P3.z += -f * (.20 + .34 * n1) + r * (.16 + .28 * n1); P3.y += f * (.16 * n2 - .05) * sst(.4, 1.1, y) - r * .05 * n2; P3.x += -l * (.10 + .18 * n1) + w * (.10 + .18 * n1); const e = n3 * .009 * d; P3.x += e; P3.y += (n2 - .5) * .009 * d; P3.z += e; }
      if (far) P3.applyMatrix4(I); B.position.setXYZ(i, P3.x, P3.y, P3.z); if (n) { const e = Math.min(.5, d * .55), a = n.getX(i) + e * (n1 - .5) * 1.5, b = n.getY(i) + e * (n2 - .5) * 1.5, q = n.getZ(i) + e * n3 * .5, m = Math.hypot(a, b, q) || 1; B.normal.setXYZ(i, a / m, b / m, q / m); } if (c && B.color) { const t = 1 - Math.min(.62, d * (.25 + .5 * n2 * (n3 * .5 + .5))); B.color.setXYZ(i, c.getX(i) * t, c.getY(i) * t, c.getZ(i) * t); }
    }
    B.position.needsUpdate = true; if (n) B.normal.needsUpdate = true; if (c && B.color) B.color.needsUpdate = true;
  }
}
