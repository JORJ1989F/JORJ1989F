// Characters are sculpted from soft blended shapes, turned into one smooth skin, given bones, then covered in fur.
import * as THREE from 'three';
import { U, NOISE, tune, rep } from './shared.js';
import { clamp, lerp, TAU, noise, rng } from '../core/util.js';

// part: [bone, ax,ay,az, bx,by,bz, r1, r2, colour, {fur, k, sx,sy,sz}]
export function sculpt(def) {
  const bones = def.bones, names = Object.keys(bones), at = {}; for (const n of names) { const [par, x, y, z] = bones[n]; at[n] = par ? [at[par][0] + x, at[par][1] + y, at[par][2] + z] : [x, y, z]; }
  const P = def.parts.map(p => { const o = p[10] || {}, c = new THREE.Color(p[9]); return { b: names.indexOf(p[0]), a: [p[1], p[2], p[3]], d: [p[4] - p[1], p[5] - p[2], p[6] - p[3]], r1: p[7], r2: p[8], c, fur: o.fur ?? 1, k: o.k ?? def.k ?? .08, sc: [o.sx || 1, o.sy || 1, o.sz || 1] }; });
  for (const p of P) { p.l = p.d[0] ** 2 + p.d[1] ** 2 + p.d[2] ** 2 || 1e-9; p.m = Math.min(...p.sc); }
  const one = (p, x, y, z) => { x = (x - p.a[0]) / p.sc[0]; y = (y - p.a[1]) / p.sc[1]; z = (z - p.a[2]) / p.sc[2]; const t = clamp((x * p.d[0] + y * p.d[1] + z * p.d[2]) / p.l); return (Math.hypot(x - p.d[0] * t, y - p.d[1] * t, z - p.d[2] * t) - lerp(p.r1, p.r2, t)) * p.m; };
  const sd = (x, y, z) => { let d = 1e9; for (const p of P) { const e = one(p, x, y, z), k = p.k, h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; };
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of P) for (let i = 0; i < 3; i++) { const r = Math.max(p.r1, p.r2) * p.sc[i] + .1, u = p.a[i], v = p.a[i] + p.d[i] * p.sc[i]; lo[i] = Math.min(lo[i], u - r, v - r); hi[i] = Math.max(hi[i], u + r, v + r); }
  const H = Math.max(...hi.map((v, i) => v - lo[i])) / (def.res || 88), n = hi.map((v, i) => Math.ceil((v - lo[i]) / H) + 1), [nx, ny, nz] = n, B = 4, F = new Float32Array(nx * ny * nz).fill(9);
  // coarse blocks first, then only the blocks near the skin
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) { const q = B * H, d = sd(lo[0] + (i + B / 2) * H, lo[1] + (j + B / 2) * H, lo[2] + (k + B / 2) * H), near = Math.abs(d) < q * 1.35 + .05; for (let c = k; c < Math.min(nz, k + B); c++) for (let b = j; b < Math.min(ny, j + B); b++) for (let a = i; a < Math.min(nx, i + B); a++) F[(c * ny + b) * nx + a] = near ? sd(lo[0] + a * H, lo[1] + b * H, lo[2] + c * H) : d; }
  // surface nets
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], ix = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], at3 = (i, j, k) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const v = []; let m = 0; for (let c = 0; c < 8; c++) { v[c] = F[at3(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; } if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, q = 0; for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const t = v[a] / (v[a] - v[b]); x += lerp(a & 1, b & 1, t); y += lerp(a >> 1 & 1, b >> 1 & 1, t); z += lerp(a >> 2, b >> 2, t); q++; } id[at3(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / q) * H, lo[1] + (j + y / q) * H, lo[2] + (k + z / q) * H); }
  const face = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? ix.push(a, b, c, a, c, d) : ix.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = F[at3(i, j, k)] < 0; if (s !== F[at3(i + 1, j, k)] < 0) face(id[at3(i, j - 1, k - 1)], id[at3(i, j, k - 1)], id[at3(i, j, k)], id[at3(i, j - 1, k)], s); if (s !== F[at3(i, j + 1, k)] < 0) face(id[at3(i - 1, j, k - 1)], id[at3(i - 1, j, k)], id[at3(i, j, k)], id[at3(i, j, k - 1)], s); if (s !== F[at3(i, j, k + 1)] < 0) face(id[at3(i - 1, j - 1, k)], id[at3(i, j - 1, k)], id[at3(i, j, k)], id[at3(i - 1, j, k)], s); }
  const N = pos.length / 3, nor = new Float32Array(N * 3), col = new Float32Array(N * 3), fur = new Float32Array(N), si = new Uint16Array(N * 4), sw = new Float32Array(N * 4), e = H * .6;
  for (let v = 0; v < N; v++) { let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]; let gx = sd(x + e, y, z) - sd(x - e, y, z), gy = sd(x, y + e, z) - sd(x, y - e, z), gz = sd(x, y, z + e) - sd(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; const d = sd(x, y, z); x -= gx * d * .8; y -= gy * d * .8; z -= gz * d * .8; pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; nor[v * 3] = gx; nor[v * 3 + 1] = gy; nor[v * 3 + 2] = gz;
    let W = 0, r = 0, g = 0, b = 0, f = 0; const bw = new Map(); for (const p of P) { const q = one(p, x, y, z), w = Math.exp(-Math.max(q, 0) * (def.crisp || 70)), w2 = Math.exp(-Math.max(q, 0) * 24); W += w; r += p.c.r * w; g += p.c.g * w; b += p.c.b * w; f += p.fur * w; bw.set(p.b, Math.max(bw.get(p.b) || 0, w2)); } col[v * 3] = r / W; col[v * 3 + 1] = g / W; col[v * 3 + 2] = b / W; let nf = 1; for (const q of def.bare || []) nf = Math.min(nf, clamp((Math.hypot(Math.abs(x) - q[0], y - q[1], z - q[2]) / q[3] - .92) / .5)); fur[v] = f / W * nf; const t = [...bw].sort((a, c) => c[1] - a[1]).slice(0, 4).map(([i, w]) => [i, w ** 3]), s = t.reduce((a, c) => a + c[1], 0); t.forEach(([i, w], k) => { si[v * 4 + k] = i; sw[v * 4 + k] = w / s; }); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); G.setAttribute('color', new THREE.BufferAttribute(col, 3)); G.setAttribute('aFur', new THREE.BufferAttribute(fur, 1)); G.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); G.setIndex(ix); return { geo: G, names, at, bones };
}

function furMat(shell, len, o = {}) { // one shell of fur; shell 0 is the skin itself
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: o.rough ?? .86, metalness: o.metal || 0 });
  return tune(m, 'fur' + (shell > 0 ? 1 : 0), sh => {
    sh.uniforms.uSh = { value: shell }; sh.uniforms.uLen = { value: len }; sh.uniforms.uDn = { value: o.dens || 95 }; sh.uniforms.uFlash = o.flash;
    let v = sh.vertexShader; v = rep(v, '#include <common>', '#include <common>\nattribute float aFur;varying float vF;varying vec3 vB;varying vec3 vBN;uniform float uSh,uLen;uniform float uTime;'); v = rep(v, '#include <begin_vertex>', 'vF=aFur;vB=position;vBN=normal;vec3 comb=normalize(normal+vec3(0.,-.55,-.25)*uSh);vec3 transformed=position+comb*uSh*uLen*aFur;transformed.x+=sin(uTime*2.+position.y*6.)*.004*uSh;'); sh.vertexShader = v;
    let f = sh.fragmentShader; f = rep(f, '#include <common>', `#include <common>\nvarying float vF;varying vec3 vB;varying vec3 vBN;uniform float uSh,uDn,uFlash;${NOISE}`);
    f = rep(f, '#include <map_fragment>', `float st=vn3(vB*uDn*2.1)*.6+vn3(vB*uDn*.8+5.)*.4;${shell > 0 ? 'if(vF<.12||st<uSh*.6+.2)discard;' : ''}float big=vn3(vB*7.);diffuseColor.rgb*=mix(1.,mix(.62,1.2,uSh)*(.84+.34*st)*(.9+.2*big),smoothstep(.1,.3,vF));${shell > 0 ? '' : 'if(vF<.25){float wv=sin(vB.x*260.)*sin(vB.y*260.);diffuseColor.rgb*=.95+.08*wv+.1*big;}'}`);
    f = rep(f, '#include <emissivemap_fragment>', 'vec3 vd=normalize(vAir-cameraPosition);vec3 wN=normalize((vec4(normal,0.)*viewMatrix).xyz);float rim=pow(1.-max(dot(wN,-vd),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uHor*.35+uSunCol*.22)*rim*(.4+vF*.6);totalEmissiveRadiance+=vec3(1.,.5,.35)*uFlash;'); sh.fragmentShader = f;
  });
}
export let SHELLS = 14; export const setShells = n => { SHELLS = n; };
const cache = new Map();
export class Creature {
  constructor(key, def, o = {}) {
    let s = cache.get(key); if (!s) cache.set(key, s = sculpt(def)); this.root = new THREE.Group(); this.b = {}; const list = []; this.rest = {};
    for (const n of s.names) { const [par, x, y, z] = s.bones[n], b = new THREE.Bone(); b.position.set(x, y, z); this.b[n] = b; this.rest[n] = [x, y, z]; if (par) this.b[par].add(b); else this.root.add(b); list.push(b); }
    this.root.updateMatrixWorld(true); const sk = new THREE.Skeleton(list); this.flash = { value: 0 }; const n = Math.round((o.shells ?? 1) * SHELLS), len = def.fur ?? .05; this.skins = [];
    for (let i = 0; i <= n; i++) { const m = new THREE.SkinnedMesh(s.geo, furMat(i / Math.max(1, n), len, { ...def.mat, flash: this.flash })); m.bind(sk, new THREE.Matrix4()); m.castShadow = i === 0; m.receiveShadow = true; m.frustumCulled = false; if (i) m.renderOrder = .1 + i * .001; this.root.add(m); this.skins.push(m); if (!len) break; }
    for (const e of def.extra || []) e(this); this.def = def;
  }
  add(bone, mesh, x, y, z) { const a = this.b[bone]; mesh.position.set(x, y, z); a.add(mesh); mesh.castShadow = true; return mesh; }
  pose(n, x = 0, y = 0, z = 0) { const b = this.b[n]; if (b) b.rotation.set(x, y, z); }
}
const gloss = (c, r = .12, e = 0) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: r }); if (e) { m.emissive.set(c); m.emissiveIntensity = e; } return tune(m, 'plain'); };
export const glossy = gloss;
export function eye(c, side, o) { // glassy eye with a painted iris, two highlights and a lid that can close
  const g = new THREE.Group(), r = o.r, m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .08, clearcoat: 1, clearcoatRoughness: .04 });
  tune(m, 'eye', sh => { sh.uniforms.uIr = { value: new THREE.Color(o.iris) }; sh.vertexShader = rep(sh.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vQ;'); sh.vertexShader = rep(sh.vertexShader, '#include <begin_vertex>', '#include <begin_vertex>\nvQ=normalize(position);'); let f = sh.fragmentShader; f = rep(f, '#include <common>', `#include <common>\nvarying vec3 vQ;uniform vec3 uIr;${NOISE}`); f = rep(f, '#include <map_fragment>', `vec2 q=vQ.xy;float d=length(q);if(vQ.z<0.)d=2.;float a=atan(q.y,q.x);vec3 c=vec3(.95,.94,.92);float ray=vn(vec2(a*9.,d*7.));vec3 ir=uIr*(.45+.75*ray)*(.6+1.*smoothstep(.62,.25,d))*(1.+.9*smoothstep(.1,-.55,q.y));c=mix(c,ir,1.-smoothstep(${o.size || '.66'},${o.size || '.66'}+.03,d));c=mix(c,vec3(.03),smoothstep(.56,.65,d)*(1.-smoothstep(.65,.7,d))*.75);c=mix(c,vec3(.012,.01,.016),1.-smoothstep(.33,.37,d));c=mix(c,vec3(3.),1.-smoothstep(.1,.13,length(q-vec2(-.22,.27))));c=mix(c,vec3(1.6),1.-smoothstep(.045,.065,length(q-vec2(.2,-.2))));diffuseColor.rgb=c;`); sh.fragmentShader = f; });
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 28), m); g.add(b); const lid = new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 30, 16, 0, TAU, 0, Math.PI / 2), tune(new THREE.MeshStandardMaterial({ color: o.lid, roughness: .9 }), 'plain')); lid.rotation.x = -.9; g.add(lid); g.userData.lid = lid; g.rotation.set(o.rx || 0, side * (o.ry ?? .32), 0); c.add(o.bone || 'head', g, side * o.x, o.y, o.z); (c.eyes ??= []).push(g); return g; }
export function ball(c, bone, r, x, y, z, col, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), gloss(col, o.rough ?? .25, o.glow)); m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1); return c.add(bone, m, x, y, z); }
