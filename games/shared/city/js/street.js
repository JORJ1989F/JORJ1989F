// Light that spills on the street, and the mirrored street in wet ground. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
import { G } from './core.js';

const VS = `attribute vec4 a; attribute vec4 c; attribute vec4 d; varying vec2 q; varying vec4 vC, vD; varying float vR; uniform vec4 uBox;
 void main(){ q = position.xy * 2.; vC = c; vD = d; vR = a.z; vec2 w = a.xy + q * a.z; vec2 n = ( w - uBox.xy ) / uBox.zw * 2. - 1.; gl_Position = vec4( n, 0., 1. ); }`;
const FS = `varying vec2 q; varying vec4 vC, vD; varying float vR; void main(){ float d = length( q ); if ( d > 1. ) discard; float win = pow( 1. - d * d, 2. ), k;
  if ( vD.z > .5 ) { vec2 p = q * vR; float f = dot( p, vD.xy ), s = abs( dot( p, vec2( - vD.y, vD.x ) ) ); s = abs( s - .55 ); float w = .55 + f * .17; k = smoothstep( .2, 2.2, f ) * exp( - s * s / ( w * w ) ) / ( 1. + f * f * .012 ); }
  else { float h = vC.a, m = d * vR; k = pow( h * h / ( h * h + m * m ), 1.5 ); }
  gl_FragColor = vec4( vC.rgb * k * win, 1. ); }`;
class Spray {
  constructor(max) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const k of ['a', 'c', 'd']) { const t = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, t); this[k] = t; } this.max = max; this.n = 0;
    this.u = { uBox: { value: new THREE.Vector4(0, 0, 1, 1) } }; const m = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, side: 2, transparent: true });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(o); this.cam = new THREE.Camera();
  }
  clear() { this.n = 0; }
  /** the lamp nearest to a point goes out */
  out(x, z, r = 3) { let b = -1, d = r; for (let i = 0; i < this.n; i++) { const e = Math.hypot(this.a.array[i * 4] - x, this.a.array[i * 4 + 1] - z); if (e < d && this.c.array[i * 4]) { d = e; b = i; } } if (b >= 0) this.c.array.set([0, 0, 0], b * 4); return b >= 0; }
  /** a pool of light: metres, radius, linear colour, height of the lamp */
  add(x, z, r, c, i = 1, h = 4) { if (this.n >= this.max) return; const k = this.n++ * 4; this.a.array.set([x, z, r, 0], k); this.c.array.set([c[0] * i, c[1] * i, c[2] * i, h], k); this.d.array.set([0, 0, 0, 0], k); }
  /** a pair of headlamps shining along (dx, dz) */
  beam(x, z, dx, dz, r, c, i = 1) { if (this.n >= this.max) return; const k = this.n++ * 4; this.a.array.set([x, z, r, 0], k); this.c.array.set([c[0] * i, c[1] * i, c[2] * i, 1], k); this.d.array.set([dx, dz, 1, 0], k); }
  draw(renderer, rt, box) { this.g.instanceCount = this.n; this.a.needsUpdate = this.c.needsUpdate = this.d.needsUpdate = true; this.u.uBox.value.copy(box); const p = renderer.getRenderTarget(), ac = renderer.autoClear, cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setClearColor(0, 1); renderer.setRenderTarget(rt); renderer.clear(); renderer.autoClear = false; renderer.render(this.s, this.cam); renderer.autoClear = ac; renderer.setRenderTarget(p); renderer.setClearColor(cc, ca); }
}
const target = n => new THREE.WebGLRenderTarget(n, n, { type: THREE.HalfFloatType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
export class Spill {
  constructor(renderer, box, res = 1536) { this.r = renderer; this.box = box; this.still = new Spray(4000); this.move = new Spray(320); this.a = target(res); this.b = target(320); this.span = 150; G.uLF.value = this.a.texture; G.uLFr.value.copy(box); G.uLD.value = this.b.texture; }
  bake() { this.still.draw(this.r, this.a, this.box); }
  frame(x, z) { const s = this.span, t = s / 320; const b = G.uLDr.value.set(Math.round((x - s / 2) / t) * t, Math.round((z - s / 2) / t) * t, s, s); this.move.draw(this.r, this.b, b); this.move.clear(); }
}
/** Renders the street upside down for puddles. Layer 1 objects are left out of the mirror. */
export class Mirror {
  constructor(E) { this.E = E; this.cam = new THREE.PerspectiveCamera(); this.scale = .5; this.skip = []; }
  size(w, h) { const W = Math.max(2, Math.round(w * this.scale)), H = Math.max(2, Math.round(h * this.scale)); if (this.rt && this.rt.width === W && this.rt.height === H) return; this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); G.uRef.value = this.rt.texture; }
  render(scene, cam) {
    const r = this.E.renderer, c = this.cam, p = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld), R = new THREE.Matrix4().extractRotation(cam.matrixWorld), f = new THREE.Vector3(0, 0, -1).applyMatrix4(R), up = new THREE.Vector3(0, 1, 0).applyMatrix4(R); const look = p.clone().add(f);
    c.position.set(p.x, -p.y, p.z); c.up.set(up.x, -up.y, up.z); c.lookAt(look.x, -look.y, look.z); c.far = cam.far; c.near = cam.near; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix); c.layers.set(0);
    const M = G.uRefM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); M.multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // clip everything below the road
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), .02).applyMatrix4(c.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = c.projectionMatrix, e = P.elements, q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; c.projectionMatrixInverse.copy(P).invert();
    const on = G.uRefOn.value, su = r.shadowMap.autoUpdate, rt = r.getRenderTarget(), hid = this.skip.filter(o => o.visible); hid.forEach(o => o.visible = false); G.uRefOn.value = 0; const tx = G.uRef.value; G.uRef.value = this.blank ||= new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.blank.needsUpdate = true; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.setRenderTarget(rt); r.shadowMap.autoUpdate = su; G.uRefOn.value = on; G.uRef.value = tx; hid.forEach(o => o.visible = true);
  }
}
