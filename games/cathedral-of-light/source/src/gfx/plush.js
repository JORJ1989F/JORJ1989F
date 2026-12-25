// Cathedral of Light - the plush cast. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import idx from '../data/plush.json'; import { setPlushBuffer } from './kit.js';
let BUF = null; const PARTS = ['body','armL','armR','legL','legR'], GEO = {};
export async function loadPlush() { BUF = await (await fetch('./models/plush.bin')).arrayBuffer(); setPlushBuffer(BUF); }
function geo(name) {
  if (GEO[name]) return GEO[name]; const P = idx[name]; let nv = 0, nf = 0; for (const p of PARTS) { nv += P[p].nv; nf += P[p].nf; }
  const pos = new Float32Array(nv*3), nor = new Int8Array(nv*4), col = new Uint8Array(nv*4), ex = new Float32Array(nv*2), ind = new Uint32Array(nf*3); let v = 0, f = 0; const piv = [];
  const al = x => x + (-x & 3);
  PARTS.forEach((pn, i) => { const p = P[pn]; let o = p.o; const q = new Int16Array(BUF, o, p.nv*3); o = o + al(p.nv*6); nor.set(new Int8Array(BUF, o, p.nv*4), v*4); o += p.nv*4; col.set(new Uint8Array(BUF, o, p.nv*4), v*4); o += p.nv*4; const m = new Uint8Array(BUF, o, p.nv); o += al(p.nv); const t = new Uint16Array(BUF, o, p.nf*3); for (let j = 0; j < p.nv*3; j++) pos[v*3 + j] = q[j] / 16000; for (let j = 0; j < p.nv; j++) { ex[(v+j)*2] = i; ex[(v+j)*2+1] = m[j] / 40; } for (let j = 0; j < p.nf*3; j++) ind[f + j] = t[j] + v; v += p.nv; f += p.nf*3; piv.push(p.p); });
  return GEO[name] = { pos, nor, col, ex, ind, piv };
}
const VERT = `attribute vec4 color4; attribute vec2 ex; attribute float shell; uniform mat4 pm[5]; uniform float furL,nsh; varying vec4 vC; varying vec3 vO; varying float vS,vM;`;
const MOVE = `mat4 PM=pm[int(ex.x+.5)]; float fL=color4.a*2.; vC=color4; vO=position+ex.x*3.7; vS=shell; vM=ex.y; float ln=furL*fL;`;
export class Plush {
  constructor(name, shells = 10, o = {}) {
    this.name = name; const G = geo(name + (o.lo ? '_lo' : '')), g = new THREE.InstancedBufferGeometry(); g.setIndex(new THREE.BufferAttribute(G.ind, 1)); g.setAttribute('position', new THREE.BufferAttribute(G.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(G.nor, 4, true)); g.setAttribute('color4', new THREE.BufferAttribute(G.col, 4, true)); g.setAttribute('ex', new THREE.BufferAttribute(G.ex, 2));
    const n = shells + 1, s = new Float32Array(n); for (let i = 0; i < n; i++) s[i] = i / shells; g.setAttribute('shell', new THREE.InstancedBufferAttribute(s, 1)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .6, 0), 1.3);
    this.piv = G.piv.map(p => new THREE.Vector3(...p)); this.U = { pm:{ value:PARTS.map(() => new THREE.Matrix4()) }, furL:{ value:o.fur || .034 }, nsh:{ value:shells }, dens:{ value:o.dens || 130 }, droop:{ value:new THREE.Vector3(0, -.55, 0) }, tintA:{ value:new THREE.Color(o.tint || '#ffffff') }, rimC:{ value:new THREE.Color('#ffffff') }, lift:{ value:o.lift || 0 } };
    const m = new THREE.MeshStandardMaterial({ roughness:.95, metalness:0, envMapIntensity:1 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, this.U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT + 'uniform vec3 droop;').replace('#include <beginnormal_vertex>', MOVE + 'vec3 objectNormal=normalize(mat3(PM)*normal);').replace('#include <begin_vertex>', `vec3 transformed=(PM*vec4(position,1.)).xyz; if(shell>0.){ if(ex.y>1.5) ln=0.; { vec3 dd=objectNormal+droop*shell*.8; transformed+=normalize(dd)*ln*shell; } }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec4 vC; varying vec3 vO; varying float vS,vM; uniform float dens,lift; uniform vec3 tintA,rimC;
        float hh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`)
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec3 cc=pow(clamp(vC.rgb,0.,1.),vec3(2.2))*tintA; float fr=1.; if(vS>0.){ if(vM>1.4||vC.a<.03) discard; vec3 q=vO*dens; vec3 c=floor(q); vec3 f=fract(q)-.5; float r=hh(c), r2=hh(c+9.1); vec3 of=(vec3(r,r2,hh(c+4.7))-.5)*.5; float d=length(f-of*.6); float len=.5+.5*r2; if(vS>len||d>.74*(1.-vS/len*.6)) discard; fr=.70+.46*vS; fr*=.93+.14*r; } else if(vM<.9||(vM<1.4)) fr=.74;
        vec4 diffuseColor=vec4(cc*fr,1.);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM>1.5&&vM<2.5?.08:vM>2.5&&vM<3.5?.25:vM>3.5&&vM<4.5?.32:.96;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM>2.5&&vM<3.5?1.:0.;')
      .replace('#include <opaque_fragment>', `{ float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6); if(vM<1.6) outgoingLight+=(cc*.5+.06)*rimC*rim*(.35+.9*vS)*(ambientLightColor+.12); outgoingLight+=cc*lift; if(vM>4.5) outgoingLight=vec3(1.6); }\n#include <opaque_fragment>`); };
    m.customProgramCacheKey = () => 'plush';
    const dm = new THREE.MeshDepthMaterial({ depthPacking:THREE.RGBADepthPacking }); dm.onBeforeCompile = s => { Object.assign(s.uniforms, this.U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT).replace('#include <begin_vertex>', MOVE + 'vec3 transformed=(PM*vec4(position,1.)).xyz; if(shell>0.) transformed=vec3(0.);'); }; dm.customProgramCacheKey = () => 'plushD';
    this.mesh = new THREE.Mesh(g, m); this.mesh.customDepthMaterial = dm; this.mesh.castShadow = this.mesh.receiveShadow = true; this.g = new THREE.Group(); this.g.add(this.mesh); this.r = PARTS.map(() => new THREE.Euler()); this.body = { x:0, y:0, rx:0, ry:0, rz:0, sy:1, hx:0 }; this.seed = Math.random() * 9;
  }
  // arms and legs turn about their own seams; the body squashes like stuffing
  apply() { const M = new THREE.Matrix4(), B = this.body, q = new THREE.Quaternion(); const w = 1 / Math.sqrt(B.sy); const base = new THREE.Matrix4().compose(new THREE.Vector3(B.x, B.y, 0), q.setFromEuler(new THREE.Euler(B.rx, B.ry, B.rz)), new THREE.Vector3(w, B.sy, w)); this.U.pm.value.forEach((m, i) => { if (!i) { m.copy(base); return; } M.makeRotationFromEuler(this.r[i]); M.setPosition(this.piv[i]); m.copy(i > 2 ? new THREE.Matrix4().makeRotationY(B.ry).setPosition(B.x, B.y*.3, 0) : base).multiply(M); }); }
  arms(l, r) { this.r[1].set(...l); this.r[2].set(...r); } legs(a, b) { this.r[3].set(a, 0, 0); this.r[4].set(b, 0, 0); }
  // moods: idle carry run cheer sad talk point shy sit wave
  act(mood, t, k = 1) {
    t += this.seed; const B = this.body, S = Math.sin, br = S(t*2.1)*.012; B.x = B.y = B.rx = B.ry = B.rz = 0; B.sy = 1 + br; let a = [0, 0, -.12 - br], b = [0, 0, .12 + br], l = 0, m = 0; const bird = this.name === 'wren', bat = this.name === 'grumble';
    if (mood === 'carry') { const s = Math.min(1, Math.abs(k)); a = [bird ? -.1 : -.2, 0, -2.75]; b = [bird ? -.1 : -.2, 0, 2.75]; l = S(t*16)*.7*s; m = -l; B.y = Math.abs(S(t*16))*.035*s; B.rz = -k*.16; B.ry = k*.55; }
    else if (mood === 'cheer') { const j = Math.abs(S(t*6)); B.y = j*.16; B.sy = .92 + j*.13; a = [0, 0, -2.3 - S(t*12)*.35]; b = [0, 0, 2.3 + S(t*12)*.35]; l = m = j*.3; }
    else if (mood === 'sad') { B.rx = .2; B.sy = .93 + br; a = [.25, 0, .02]; b = [.25, 0, -.02]; B.rz = S(t*.9)*.03; }
    else if (mood === 'talk') { B.rx = S(t*7)*.035; B.rz = S(t*3.3)*.04; B.sy = 1 + S(t*9)*.018; a = [-.5 + S(t*4)*.3, 0, -.3]; b = [-.35 + S(t*3.1 + 1)*.35, 0, .3]; }
    else if (mood === 'point') { b = [-1.45 + S(t*2)*.05, 0, .35]; a = [0, 0, -.2]; B.ry = .2; }
    else if (mood === 'shy') { a = [-1.7, .4, .35]; b = [-1.7, -.4, -.35]; B.rx = .14; B.sy = .95 + br; }
    else if (mood === 'wave') { b = [0, 0, 2.3 + S(t*9)*.4]; B.rz = S(t*4.5)*.05; }
    else if (mood === 'sit') { l = m = -1.35; B.y = -.1; }
    else if (mood === 'sleep') { B.rx = .5; B.sy = .84 + S(t*1.3)*.03; a = [.3, 0, .1]; b = [.3, 0, -.1]; }
    else if (mood === 'hug') { a = [-1.3, .5, .2]; b = [-1.3, -.5, -.2]; B.rz = S(t*1.5)*.06; }
    if (bat && mood !== 'carry') { const f = mood === 'cheer' ? S(t*20)*.5 : S(t*2)*.08; a = [0, 0, -f - .1]; b = [0, 0, f + .1]; }
    this.arms(a, b); this.legs(l, m); this.apply();
  }
  shells(n) { this.mesh.geometry.instanceCount = Math.min(this.mesh.geometry.attributes.shell.count, n + 1); }
  dispose() { this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
