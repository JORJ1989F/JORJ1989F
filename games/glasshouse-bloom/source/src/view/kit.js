// Models as instanced batches, soft tubes for stems, and the fur on the plush cast. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
export const Q = { time: { value: 0 }, fill: { value: 0 } };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const patch = (m, o = {}) => {
  m.onBeforeCompile = s => {
    s.uniforms.gbT = Q.time; s.uniforms.gbFill = Q.fill; s.uniforms.gbRim = { value: new THREE.Color(o.rim || '#000') }; s.uniforms.gbShell = { value: o.shell || 0 }; s.uniforms.gbSway = { value: o.sway || 0 };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aFx; varying vec4 vFx; varying vec2 vGU; varying vec3 vGP; uniform float gbT,gbShell,gbSway;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vFx=aFx; vGP=position; vGU=uv; transformed+=normal*gbShell*.055; if(gbSway>0.){ float h=max(0.,position.y); vec3 w=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]); transformed.x+=sin(gbT*1.7+w.x*.9+w.z*1.3)*h*h*.03*gbSway; transformed.z+=cos(gbT*1.3+w.x*1.7)*h*h*.02*gbSway; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vFx; varying vec2 vGU; varying vec3 vGP; uniform vec3 gbRim; uniform float gbShell,gbT,gbFill;').replace('#include <map_fragment>', `#include <map_fragment>
      ${o.shell ? `vec2 fu=vGU*${o.fine || 260}.+vec2(gbShell*.9,gbShell*.5); float fh=gbHash(floor(fu)); vec2 fc=fract(fu)-.5; bool hat=${o.mask ? 'diffuseColor.r>diffuseColor.b*1.9' : 'false'}; if(hat||fh<gbShell*.92||dot(fc,fc)>.3*(1.05-gbShell)) discard; diffuseColor.rgb*=.62+.62*gbShell;` : ''}
      float gl=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gl)*vec3(.75,.62,.45),clamp(vFx.w,0.,1.)*.8); if(vFx.y>0.){ float n=gbNoise(vGP.xz*7.+vGP.y*5.)*.7+gbNoise(vGP.xy*17.)*.3; if(n<vFx.y) discard; }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float gr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); totalEmissiveRadiance+=gbRim*gr; totalEmissiveRadiance+=vec3(1.,.97,.85)*clamp(vFx.x,0.,1.)*(.25+.9*gr)+diffuseColor.rgb*(max(0.,vFx.z)*1.3+gbFill);`);
  }; m.customProgramCacheKey = () => 'gb' + (o.shell ? 1 : 0) + (o.mask ? 1 : 0) + (o.fine || 0); return m;
};
export class Batch {
  constructor(geo, mat, cap, o = {}) {
    this.geo = geo.clone(); this.cap = cap; this.mats = []; const fx = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); fx.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute('aFx', fx); this.fx = fx; this.group = new THREE.Group(); const shells = o.fur ? [0, ...Array.from({ length: 7 }, (_, i) => (i + 1) / 7)] : [0];
    this.meshes = shells.map((sh, i) => { const m = mat.clone(); if (o.mat) Object.assign(m, o.mat); patch(m, { ...o, shell: sh }); const k = new THREE.InstancedMesh(this.geo, m, cap); k.frustumCulled = false; k.castShadow = !i && o.shadow !== false; k.receiveShadow = !o.noReceive; k.count = 0; if (i) { k.instanceMatrix = this.meshes0.instanceMatrix; k.instanceColor = this.meshes0.instanceColor; } else { k.instanceMatrix.setUsage(THREE.DynamicDrawUsage); k.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); this.meshes0 = k; } k.renderOrder = o.order || 0; this.group.add(k); this.mats.push(m); return k; }); this.n = 0;
  }
  begin() { this.n = 0; }
  // x, y on the field, h above it. yaw turns on the field, pitch leans toward the player, roll leans sideways
  put(x, y, h, yaw = 0, pitch = 0, roll = 0, sx = 1, sy = sx, sz = sx, flash = 0, melt = 0, glow = 0, wilt = 0, r = 1, g = 1, b = 1) {
    if (this.n >= this.cap) return; _e.set(pitch, yaw, roll); _q.setFromEuler(_e); _m.compose(_p.set(x, h, -y), _q, _s.set(sx, sy, sz)); this.raw(_m, flash, melt, glow, wilt, r, g, b);
  }
  raw(m, flash = 0, melt = 0, glow = 0, wilt = 0, r = 1, g = 1, b = 1) { const i = this.n++; if (i >= this.cap) { this.n--; return; } m.toArray(this.meshes0.instanceMatrix.array, i * 16); const f = this.fx.array; f[i * 4] = flash; f[i * 4 + 1] = melt; f[i * 4 + 2] = glow; f[i * 4 + 3] = wilt; const c = this.meshes0.instanceColor.array; c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  end() { const k = this.meshes0; for (const m of this.meshes) { m.count = this.n; m.visible = this.n > 0; } if (this.n) { k.instanceMatrix.needsUpdate = true; k.instanceColor.needsUpdate = true; this.fx.needsUpdate = true; } }
}
export const loader = new GLTFLoader();
export async function loadModel(url) { const g = await loader.loadAsync(url), o = {}; g.scene.traverse(n => { if (n.isMesh) { const nm = (n.parent && n.parent !== g.scene && !n.name.match(/^(body|hull)/) ? n.name : n.name).replace(/[._]?\d*$/, m => /^m\d$/.test(n.name) ? m : ''); for (const t of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) if (n.material[t]) n.material[t].anisotropy = 4; o[/^m\d$/.test(n.name) ? n.name : nm] = { geo: n.geometry, mat: n.material }; } }); return o; }
// many bendy tubes in one mesh
export class Tubes {
  constructor(mat, rings = 1500, seg = 8) {
    this.max = rings; this.seg = seg; const n = rings * (seg + 1); this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3); this.U = new Float32Array(n * 2); this.C = new Float32Array(n * 3).fill(1); const g = this.geo = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', this.P, 3], ['normal', this.N, 3], ['uv', this.U, 2], ['color', this.C, 3]]) { const b = new THREE.BufferAttribute(a, s); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); }
    const I = new Uint32Array((rings - 1) * seg * 6); let q = 0; for (let j = 0; j < rings - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; I[q++] = a; I[q++] = b; I[q++] = a + 1; I[q++] = b; I[q++] = b + 1; I[q++] = a + 1; } g.setIndex(new THREE.BufferAttribute(I, 1)); this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.r = 0;
    this.cs = Float32Array.from({ length: seg + 1 }, (_, i) => Math.cos(i / seg * Math.PI * 2)); this.sn = Float32Array.from({ length: seg + 1 }, (_, i) => Math.sin(i / seg * Math.PI * 2)); this.buf = Array.from({ length: 200 }, () => [0, 0, 0, 0]);
  }
  begin() { this.r = 0; }
  ring(x, y, h, tx, ty, th, rad, v, r, g, b) { // tangent t; side = t x up
    if (this.r >= this.max) return; let sx = ty, sy = -tx, l = Math.hypot(sx, sy); if (l < 1e-4) { sx = 1; sy = 0; l = 1; } sx /= l; sy /= l; const ux = sy * th - 0 * ty, uy = 0 * tx - sx * th, uh = sx * ty - sy * tx; let k = this.r++ * (this.seg + 1); for (let i = 0; i <= this.seg; i++, k++) { const c = this.cs[i], s = this.sn[i], nx = sx * c + ux * s, ny = sy * c + uy * s, nh = uh * s; this.P[k * 3] = x + nx * rad; this.P[k * 3 + 1] = h + nh * rad; this.P[k * 3 + 2] = -(y + ny * rad); this.N[k * 3] = nx; this.N[k * 3 + 1] = nh; this.N[k * 3 + 2] = -ny; this.U[k * 2] = i / this.seg; this.U[k * 2 + 1] = v; this.C[k * 3] = r; this.C[k * 3 + 1] = g; this.C[k * 3 + 2] = b; }
  }
  // pts: array of [x, y, h, radius]
  add(pts, n = pts.length, r = 1, g = 1, b = 1) {
    if (n < 2) return; let v = 0; for (let i = 0; i < n; i++) { const p = pts[i], a = pts[Math.max(0, i - 1)], c = pts[Math.min(n - 1, i + 1)]; let tx = c[0] - a[0], ty = c[1] - a[1], th = c[2] - a[2]; const l = Math.hypot(tx, ty, th) || 1; tx /= l; ty /= l; th /= l; if (i) v += Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]); if (!i) this.ring(p[0], p[1], p[2], tx, ty, th, 0, 0, r, g, b); this.ring(p[0], p[1], p[2], tx, ty, th, p[3], v, r, g, b); if (i === n - 1) this.ring(p[0], p[1], p[2], tx, ty, th, 0, v, r, g, b); }
  }
  // quick curve through 3 points
  arc(a, b, c, ra, rb, n = 14, col = [1, 1, 1]) { const P = this.buf; for (let i = 0; i < n; i++) { const t = i / (n - 1), u = 1 - t, q = P[i]; for (let k = 0; k < 3; k++) q[k] = u * u * a[k] + 2 * u * t * b[k] + t * t * c[k]; q[3] = ra + (rb - ra) * t; } this.add(P, n, ...col); }
  end() { this.geo.setDrawRange(0, Math.max(0, this.r - 1) * this.seg * 6); for (const k of ['position', 'normal', 'uv', 'color']) { const a = this.geo.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.r * (this.seg + 1) * a.itemSize); a.needsUpdate = true; } this.mesh.visible = this.r > 1; }
}
