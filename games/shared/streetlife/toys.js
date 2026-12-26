/* Streetlife, part 6: everybody is a stuffed animal. Real fur in thin layers, button eyes, felt, knitting, and the same recorded walks on shorter legs.
   The toys come from the workshop of Seamrippers and Plush Bedlam '99 (plushsculpt.js), baked onto this skeleton. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
/* the Beta versions open with stuffed animals, the others with people; both have the switch, and each remembers its own */
const HERE = new URL('./toys/', import.meta.url).href, BETA = /-beta\//.test(location.pathname), KEY = 'jack-people' + (BETA ? '-beta' : '');
/** plush or real: ?people=real or ?people=plush, or the switch in the settings */
export const who = () => { let v = new URLSearchParams(location.search).get('people'); try { v ||= localStorage.getItem(KEY); } catch (e) { /* private window */ } return v === 'real' || v === 'plush' ? v : BETA ? 'plush' : 'real'; };
export const setWho = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* private window */ } };
export const CROWD = ['juniper', 'domino', 'clover', 'moss', 'lion', 'pickle', 'zip', 'cow', 'waffles', 'mouse', 'tuba', 'sheep', 'polar', 'elsie', 'tiger', 'nap', 'hippo', 'raccoon', 'wolf', 'duck', 'pig', 'squirrel', 'monkey', 'deer', 'owl', 'badger', 'thread'];
export const ALIAS = { vin: 'biscuit', cop: 'patrol', m03: 'rook', f08: 'elsie', g01: 'duck', b05: 'sheep' }; // the parts people played, and who plays them now
let index = null; const read = () => index ||= fetch(HERE + 'toys.json').then(r => r.json());
const change = v => { if (v === who()) return; setWho(v); const u = new URL(location.href); u.searchParams.delete('people'); location.replace(u); };
/** the switch: any <fieldset data-who> in a pause menu, or a row of cards in the picture settings */
export function wire(root = document) { for (const f of root.querySelectorAll('[data-who]')) for (const b of f.querySelectorAll('button')) { b.setAttribute('aria-pressed', String(b.value === who())); b.addEventListener('click', e => { e.stopPropagation(); change(b.value); }); } }
export const group = () => ({ title: 'Who lives here (starts the city again)', items: [['plush', 'Plush animals', 'Everyone is a stuffed toy'], ['real', 'People', 'Realistic people']].map(([k, name, note]) => ({ name, note, on: () => who() === k, set: v => { if (v !== true) change(k); }, draw: (c, w, h) => { const i = new Image(); i.onload = () => c.drawImage(i, 0, 0, w, h); i.src = HERE + k + '.webp'; } })) });
/* ---------- fur, felt, wool, glass and tin in one cloth ---------- */
const VHEAD = `
attribute vec4 fluff; uniform float uN, uLenK; varying vec3 vRest; varying float vS, vHair; varying vec3 vStuff;`, VBODY = `
 { float sh = uN < .5 ? 0. : pow( ( float( gl_InstanceID ) + 1. ) / uN, .85 ), fl = fluff.x * .14 * uLenK; vS = sh; vHair = fluff.x; vRest = position; vStuff = fluff.yzw;
 vec3 nn = normalize( objectNormal ); transformed += nn * sh * fl + vec3( 0., -1., 0. ) * sh * sh * fl * .35; }`;
const FHEAD = `
uniform float uN, uUnder; uniform vec3 uDye; varying vec3 vRest; varying float vS, vHair; varying vec3 vStuff;
vec3 h33( vec3 p ) { p = fract( p * vec3( .1031, .1030, .0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.xxy + p.yxx ) * p.zyx ); }`;
const FCOL = `
 if ( vHair > .02 ) { vec3 dq = vRest * 118., q = dq + vec3( sin( dq.y * .55 + vS * 4. ), sin( dq.z * .5 + vS * 3.6 ), sin( dq.x * .6 + vS * 4.2 ) ) * vS * .3; float far = smoothstep( .55, 1.7, length( fwidth( dq ) ) * .62 );
  vec3 ce = floor( q ), rn = mix( h33( ce ), vec3( .5 ), far * .75 ), f = fract( q ) - .5 - ( rn - .5 ) * .45; float d = length( f ) * ( 1. - far * .6 ), L = .45 + .55 * rn.x, tuft = h33( floor( dq * .16 ) + 7. ).x; L *= .78 + .3 * tuft;
  if ( vS > .001 && ( vS > L || d > .60 * ( 1. - pow( vS / L, 1.3 ) * .74 ) ) ) discard;
  float occ = uN > .5 ? mix( .5, 1.16, pow( clamp( vS * 1.05, 0., 1. ), .75 ) ) : mix( .94, .5, uUnder ); diffuseColor.rgb *= occ * ( .80 + .36 * rn.y ) * ( .88 + .22 * tuft ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.10, 1.02, .90 ), rn.z * .6 ); }
 else { if ( vS > .001 ) discard;
  if ( vStuff.z > .55 && vStuff.z < .65 ) diffuseColor.rgb *= uDye * ( .90 + .14 * h33( floor( vRest * 420. ) ).x );
  else if ( vStuff.z > .7 && vStuff.z < .95 ) { float r = sin( ( atan( vRest.x, vRest.z ) + vRest.y * .15 ) * 78. ), s = sin( vRest.y * 228. + r * 1.2 ); diffuseColor.rgb *= .78 + .22 * smoothstep( -.8, .7, r ) * ( .75 + .25 * s ); } else if ( vStuff.z > .2 && vStuff.z < .95 ) diffuseColor.rgb *= .86 + .20 * h33( floor( vRest * 250. ) ).x; }`;
const FEND = `{ float ndv = 1. - abs( dot( normalize( vViewPosition ), normal ) ), ff = step( .02, vHair ); outgoingLight += diffuseColor.rgb * ( pow( ndv, 2.6 ) * ( .35 + .65 * vS ) ) * ( reflectedLight.indirectDiffuse * 1.2 + reflectedLight.directDiffuse * .7 ) * ff; }
#include <opaque_fragment>`;
function cloth(patch, n, under, dye = '#ffffff') {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 }); m.name = 'toy' + n + (under ? 'u' : ''); const mat = patch(m) || m, was = mat.onBeforeCompile, key = mat.customProgramCacheKey?.bind(mat); let k0 = ''; try { k0 = key?.() || ''; } catch (e) { /* none */ }
  const U = { uN: { value: n }, uUnder: { value: under ? 1 : 0 }, uLenK: { value: { 4: .34, 7: .6, 12: .85 }[n] || 1 }, /* fewer layers, shorter fur, or the layers come apart */ uDye: { value: new THREE.Color(dye) } };
  mat.onBeforeCompile = function (s, r) { was?.call(this, s, r); Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VHEAD).replace('#include <skinning_vertex>', '#include <skinning_vertex>' + VBODY);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + FHEAD).replace('#include <color_fragment>', '#include <color_fragment>' + FCOL).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vStuff.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vStuff.y;').replace('#include <opaque_fragment>', FEND); };
  mat.customProgramCacheKey = () => k0 + '|toy' + (n ? 'n' : ''); mat._obc = mat.onBeforeCompile; mat.alphaTest = .004; /* so pop.js draws no dark line round loose fur */ return mat;
}
let kit = null; export const STEPS = [[3.2, 18], [6, 12], [10, 7], [17, 4]];
/** a set of materials: bare skin, skin under fur, and the fur itself; the uniform can be dyed */
export const tailor = (patch, dye) => ({ bare: cloth(patch, 0, 0, dye), under: cloth(patch, 0, 1, dye), fur: Object.fromEntries(STEPS.map(([, n]) => [n, cloth(patch, n, 0, dye)])) });
const mats = patch => kit ||= tailor(patch);
/* ---------- one animal ---------- */
function geo(n, t, vb, ib) {
  const S = 28, a = new Uint8Array(n * S), i = new Uint32Array(t * 3); MeshoptDecoder.decodeVertexBuffer(a, n, S, vb); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(i.buffer), t * 3, 4, ib);
  const D = new DataView(a.buffer), P = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), F = new Uint8Array(n * 4), I = new Uint8Array(n * 4), W = new Uint8Array(n * 4); for (let k = 0; k < n; k++) { const o = k * S; for (let j = 0; j < 3; j++) { P[k * 3 + j] = D.getInt16(o + j * 2, true) / 32767 * 2.5; N[k * 4 + j] = D.getInt8(o + 8 + j); const c = a[o + 12 + j]; C[k * 4 + j] = Math.round(c * c / 255); } for (let j = 0; j < 4; j++) { F[k * 4 + j] = a[o + 16 + j]; I[k * 4 + j] = a[o + 20 + j]; W[k * 4 + j] = a[o + 24 + j]; } }
  const Cf = new Float32Array(n * 3); for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) { const c = a[k * S + 12 + j] / 255; Cf[k * 3 + j] = c * c; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(Cf, 3)); g.setAttribute('fluff', new THREE.BufferAttribute(F, 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true)); g.setIndex(new THREE.BufferAttribute(n < 65536 ? Uint16Array.from(i) : i, 1)); return g;
}
export async function loadToy(name, patch) {
  const D = await read(), T = D.toys[name] || D.toys.biscuit, S = D[T.s], b = new Uint8Array(await (await fetch(HERE + (D.toys[name] ? name : 'biscuit') + '.bin')).arrayBuffer()); await MeshoptDecoder.ready; const [n, t, a, c, n2, t2, a2, c2] = T.h; let o = 0; const cut = l => b.subarray(o, o += l), near = geo(n, t, cut(a), cut(c)), far = geo(n2, t2, cut(a2), cut(c2)), M = mats(patch);
  const ig = new THREE.InstancedBufferGeometry(); ig.index = near.index; for (const k in near.attributes) ig.setAttribute(k, near.attributes[k]); const P = Int8Array.from(S.P), rq = Float32Array.from(S.rq), rp = Array.from({ length: 25 }, (_, i) => new THREE.Vector3().fromArray(S.rp, i * 3)), q = a => new THREE.Quaternion().fromArray(a);
  const bones = rp.map((p, i) => { const x = new THREE.Bone(); x.name = 'b' + i; x.position.copy(p); x.quaternion.fromArray(rq, i * 4); return x; }), inv = rp.map((_, i) => new THREE.Matrix4().fromArray(S.inv, i * 16)); const blank = g => ({ geometry: g, bindMode: 'attached', bindMatrix: new THREE.Matrix4(), position: new THREE.Vector3(), quaternion: new THREE.Quaternion(), scale: new THREE.Vector3(1, 1, 1) });
  return { toy: 1, name, near: blank(near), far: blank(far), shell: ig, sk: { bones, boneInverses: inv }, mat: M.bare, M, sex: T.s, P, rq, rp, out: S.out.map(q), back: S.back.map(q), sole: .0634 * D.K, curl: T.curl };
}
/* ---------- what a toy does that a person does not ---------- */
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), v = new THREE.Vector3(), w = new THREE.Vector3(), E = new THREE.Euler(), LEGS = [[17, 18, 19], [21, 22, 23]];
/** fur layers: more of them the nearer you are */
export function coat(p, b) { const f = p.fur = new THREE.SkinnedMesh(b.shell.clone ? shell(b.shell) : b.shell, b.M.fur[18]); f.bind(p.sk, new THREE.Matrix4()); f.frustumCulled = false; f.castShadow = false; f.receiveShadow = true; f.userData.noAO = 1; f.userData.fur = 1; f.renderOrder = 1; f.visible = false; p.in.add(f); p.far_ = 99; p.near.onBeforeRender = (r, s, c) => { if (c.isPerspectiveCamera) p.far_ = v.setFromMatrixPosition(c.matrixWorld).distanceTo(w.setFromMatrixPosition(p.g.matrixWorld)); }; }
const shell = g => { const n = new THREE.InstancedBufferGeometry(); n.index = g.index; for (const k in g.attributes) n.setAttribute(k, g.attributes[k]); n.instanceCount = 18; return n; };
let most = 18; export const setFur = n => { most = n; }, furry = () => most;
export function trimCoat(p) { let n = 0; if (p.near.visible && most) for (const [d, k] of STEPS) if (p.far_ < d) { n = k; break; } n = Math.min(n, most); if (n && !p.b.M.fur[n]) n = STEPS.map(s => s[1]).find(k => k <= n) || 0; if (n === p.coat_) return; p.coat_ = n; p.fur.visible = n > 0; p.near.material = n ? p.b.M.under : p.b.M.bare; if (n) { p.fur.material = p.b.M.fur[n]; p.fur.geometry.instanceCount = n; } }
/** ears, tail, a waddle, arms held clear of a round belly, and feet on the ground */
export function pose(p, dt) {
  const B = p.bones, b = p.b, s = p.sp, t = p.t, up = p.mode === 'up', free = up ? p.from ? Math.min(1, p.from.t / p.from.T) : 1 : 0; const run = Math.min(1, s / 1.2), ph = p.ph * Math.PI * 4, talk = p.talk > 0 ? 1 : 0;
  if (up) { const k = p.wob = (p.wob || 0) + (run - (p.wob || 0)) * Math.min(1, dt * 6), e = Math.sin(ph + .9) * .16 * k - Math.min(.5, s * .09), l = Math.sin(t * 9) * .05 * talk; B[7].quaternion.setFromEuler(E.set(-e * 1.2, 0, Math.sin(ph) * .07 * k + l)).premultiply(q1.fromArray(b.rq, 28)); B[8].quaternion.setFromEuler(E.set(-e * 1.2, 0, -Math.sin(ph) * .07 * k - l)).premultiply(q1.fromArray(b.rq, 32)); B[6].quaternion.fromArray(b.rq, 24).multiply(q1.setFromEuler(E.set(Math.sin(ph + 2) * .1 * k, Math.sin(t * (5 + talk * 5) + p.seed * 9) * (.1 + .16 * k + .2 * talk), 0))); }
  if (free > .001) for (let i = 0; i < 2; i++) { const n = i ? 14 : 10; q1.identity().slerp(b.out[i], free); B[n].quaternion.premultiply(q1); q1.identity().slerp(b.back[i], free); B[n + 1].quaternion.premultiply(q1); }
  if (up && !p.from && p.act?.n !== 'rise') { /* roll from foot to foot, then stand on whichever is lower */ const roll = Math.sin(p.ph * Math.PI * 2) * .055 * (p.wob || 0); q1.setFromAxisAngle(v.set(0, 0, 1), roll); B[0].quaternion.premultiply(q1); let lo = 1e9; for (const L of LEGS) { q2.copy(B[0].quaternion); v.copy(b.rp[L[0]]).applyQuaternion(q2); w.copy(v); q2.multiply(B[L[0]].quaternion); w.add(v.copy(b.rp[L[1]]).applyQuaternion(q2)); q2.multiply(B[L[1]].quaternion); w.add(v.copy(b.rp[L[2]]).applyQuaternion(q2)); lo = Math.min(lo, w.y); } const air = Math.max(0, Math.min(1, (s - 2.6) / 2)) * .6, y = b.sole - lo; B[0].position.y += (y - B[0].position.y) * (1 - air); }
}
