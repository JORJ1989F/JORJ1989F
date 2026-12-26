// Surfaces and light for Time Served: photographed concrete, block and steel, and light that was worked out in advance for every
// room (light.webp: how much lamp light and how much daylight reaches each point from each side). Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
const A = new URL('../shared/city/assets/', import.meta.url).href, TL = new THREE.TextureLoader();
export const LV = { x0: -24, y0: 0, z0: -14, nx: 152, ny: 14, nz: 56, step: .5, courtX: 289.5, courtAt: 110, courtZ: -10.5 };
const tex = (u, srgb) => { const t = TL.load(A + u); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
const blank = () => { const t = new THREE.Data3DTexture(new Uint8Array([60, 60, 60, 60]), 1, 1, 1); t.needsUpdate = true; return t; };
/** shared by every lit material: the light volume, how bright the lamps and the sky are now */
export const U = { uV0: { value: blank() }, uV1: { value: blank() }, uV2: { value: blank() }, uLamp: { value: new THREE.Color(1, .95, .86) }, uDay: { value: new THREE.Color(.8, .9, 1) }, uVolOn: { value: 1 }, uYard: { value: new THREE.Color(0, 0, 0) }, uGrime: { value: tex('noise.jpg') } };
export async function loadLight(url) {
  const r = await fetch(url); if (!r.ok) return; const b = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(b, 0, 0); const D = g.getImageData(0, 0, c.width, c.height).data, { nx, ny, nz } = LV;
  // twelve pictures (six sides, lamps then sky), each with the floors of the building one above the other; four to a volume
  const out = [0, 1, 2].map(() => new Uint8Array(nx * ny * nz * 4)); for (let k = 0; k < 12; k++) { const cx = Math.floor(k / 3), ch = k % 3; for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) out[k >> 2][(x + nx * (y + ny * z)) * 4 + k % 4] = D[((y * nz + z) * c.width + cx * nx + x) * 4 + ch]; }
  out.forEach((d, i) => { const t = new THREE.Data3DTexture(d, nx, ny, nz); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U['uV' + i].value = t; });
}
// every lit material reads the volume, including the ones made elsewhere for people
{ const P = THREE.Material.prototype; Object.defineProperty(P, 'onBeforeCompile', { configurable: true, get() { const own = this._obc; return (s, r) => { if (s.uniforms?.ambientLightColor) Object.assign(s.uniforms, U); if (own) own.call(this, s, r); }; }, set(f) { this._obc = f; } }); P.customProgramCacheKey = function () { return this._obc ? this._obc.toString() : ''; }; }
const C = THREE.ShaderChunk;
C.lights_pars_begin += `
uniform highp sampler3D uV0; uniform highp sampler3D uV1; uniform highp sampler3D uV2; uniform vec3 uLamp, uDay, uYard; uniform float uVolOn; float gVol; vec3 gVolE;
vec3 yardLight( vec3 vpos, vec3 n ) { if ( uYard.r <= 0. ) return vec3( 0. ); vec3 w = cameraPosition + ( vec4( - vpos, 0. ) * viewMatrix ).xyz, wn = normalize( ( vec4( n, 0. ) * viewMatrix ).xyz ); float s = 0.; vec4 P[8]; P[0] = vec4( -10.8, 9.2, 8., 60. ); P[1] = vec4( 10.8, 9.2, 8., 60. ); P[2] = vec4( -10.8, 9.2, 24., 60. ); P[3] = vec4( 10.8, 9.2, 24., 60. ); P[4] = vec4( -4.6, 4., 6.5, 7. ); P[5] = vec4( 4.6, 4., 6.5, 7. ); P[6] = vec4( -10., 8.9, -17.4, 60. ); P[7] = vec4( 6., 8.9, -17.4, 60. );
  for ( int i = 0; i < 8; i ++ ) { vec3 d = P[ i ].xyz - w; float r2 = dot( d, d ); d *= inversesqrt( r2 ); s += P[ i ].w * max( dot( wn, d ) * .85 + .15, 0. ) * smoothstep( -.05, .55, d.y ) / ( r2 + 2. ); } return uYard * s * ( .8 + 1.9 * max( wn.y, 0. ) ); }
vec3 roomLight( vec3 vpos, vec3 n ) {
  vec3 w = cameraPosition + ( vec4( - vpos, 0. ) * viewMatrix ).xyz, wn = normalize( ( vec4( n, 0. ) * viewMatrix ).xyz ); bool ct = w.x > 200.; vec3 q = w + wn * ( ct ? .52 : .26 ); vec3 lo = ct ? vec3( ${LV.courtX}, 0., ${LV.courtZ} ) : vec3( ${LV.x0}., 0., ${LV.z0}. );
  vec3 a = ct ? step( vec3( 289.6, -.3, -10.4 ), w ) * step( w, vec3( 310.4, 6.6, 14.4 ) ) : step( vec3( -24.13, -.3, -14.13 ), w ) * step( w, vec3( 30.13, 7.2, 6.05 ) ); gVol = a.x * a.y * a.z * uVolOn;
  if ( ! ct && w.x < -11.95 && w.z > 5.9 && w.z < 14.13 && w.x > -24.13 && w.y < 3.9 ) gVol = uVolOn; if ( ! ct && w.y > 3.78 && ( w.x < -12.13 || w.x > 12.13 || w.z < -9.63 ) ) gVol = 0.; if ( ! ct && w.y < 3.7 && w.z < -9.63 && w.x > -11.87 ) gVol = 0.; if ( ! ct && w.x > 30. && wn.x > .5 ) gVol = 0.; if ( ! ct && wn.z > .5 && w.z > 6.05 && w.x > -12. ) gVol = 0.;
  if ( gVol < .5 ) return vec3( 0. );
  vec3 c = ( q - lo ) / ${LV.step.toFixed(2)}; c.y = clamp( c.y, .5, ${LV.ny - .5} ); if ( ct ) { c.x = clamp( c.x, .5, 41.5 ) + ${LV.courtAt}.; } else c.x = clamp( c.x, .5, 107.5 ); c.z = clamp( c.z, .5, ${LV.nz - .5} ); c /= vec3( ${LV.nx}., ${LV.ny}., ${LV.nz}. );
  vec4 a0 = texture( uV0, c ), a1 = texture( uV1, c ), a2 = texture( uV2, c ); vec3 n2 = wn * wn;
  float L = n2.x * ( wn.x > 0. ? a0.x : a0.y ) + n2.y * ( wn.y > 0. ? a0.z : a0.w ) + n2.z * ( wn.z > 0. ? a1.x : a1.y ), S = n2.x * ( wn.x > 0. ? a1.z : a1.w ) + n2.y * ( wn.y > 0. ? a2.x : a2.y ) + n2.z * ( wn.z > 0. ? a2.z : a2.w );
  return gVolE = ( uLamp * L * L + uDay * S * S ) * 25.1327;
}`;
C.lights_fragment_begin = C.lights_fragment_begin.replace('vec3 radiance = vec3( 0.0 );', 'vec3 radiance = vec3( 0.0 );\n { vec3 vol_ = roomLight( vViewPosition, geometryNormal ); if ( gVol > .5 ) irradiance = vol_; else irradiance += yardLight( vViewPosition, geometryNormal ); }');
C.lights_fragment_maps = C.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', 'if ( gVol < .5 ) iblIrradiance += getIBLIrradiance( geometryNormal );') + '\n#if defined( RE_IndirectSpecular )\n if ( gVol > .5 ) radiance *= clamp( dot( gVolE, vec3( .33 ) ) * .55, .03, 1.6 );\n#endif';
// ---------------------------------------------------------------- photographed surfaces laid out in metres
const MEAN = {}, sets = {}; const set = n => sets[n] ||= { c: tex(n + '_c.webp', true), n: tex(n + '_n.webp') };
/** o: name, size in metres, tint strength, normal strength, roughness lo/hi, kind (wall | floor | plain) */
export function pbr(m, o) {
  const s = set(o.name), mean = o.mean || [.5, .5, .5]; m.map = s.c; m.normalMap = s.n; m.normalScale = new THREE.Vector2(o.ns ?? 1, o.ns ?? 1); m.bumpMap = null; m.userData.tile = null; const kind = o.kind || 'plain', D = { pbr: 1, [kind]: 1 };
  const X = { uSize: { value: Array.isArray(o.size) ? new THREE.Vector2(1 / o.size[0], 1 / o.size[1]) : new THREE.Vector2(1 / o.size, 1 / o.size) }, uMean: { value: new THREE.Vector3(...mean) }, uTint: { value: o.tint ?? .7 }, uRough: { value: new THREE.Vector2(...(o.rough || [.5, .9])) }, uLow: { value: new THREE.Color(o.low ?? 0x667066) }, uBand: { value: o.band ?? 1.3 }, uJoint: { value: o.joint || 0 }, uDirt: { value: o.dirt ?? 1 }, uAlt: { value: new THREE.Color(o.alt ?? 0xffffff) }, uExt: { value: new THREE.Color(o.ext ?? 0xb7ab98) } }; m.userData.x = X; void D;
  m.onBeforeCompile = q => {
    Object.assign(q.uniforms, X);
    q.vertexShader = 'varying vec3 vWP; varying vec3 vWN;\n' + q.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n { vec4 wq = vec4( transformed, 1. ); vec3 wn = objectNormal;\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq; wn = mat3( instanceMatrix ) * wn;\n#endif\n vWP = ( modelMatrix * wq ).xyz; vWN = mat3( modelMatrix ) * wn; }');
    let f = 'varying vec3 vWP; varying vec3 vWN; uniform vec2 uSize; uniform float uTint, uBand, uJoint, uDirt; uniform vec3 uMean, uLow, uAlt, uExt; uniform vec2 uRough; uniform sampler2D uGrime; float gRg; vec2 gUv;\n' + q.fragmentShader;
    f = f.replace('#include <map_fragment>', `
      vec3 an_ = abs( normalize( vWN ) ); gUv = an_.y > .62 ? vWP.xz : ( an_.x > an_.z ? vWP.zy : vWP.xy ); vec2 mu = gUv; gUv *= uSize; vec4 tx = texture2D( map, gUv ); ${kind === 'floor' ? 'if ( uJoint == 0. ) { float far_ = smoothstep( 8., 45., length( vViewPosition ) ); vec3 t2 = texture2D( map, mat2( .82, .57, -.57, .82 ) * gUv * .21 ).rgb; tx.rgb = mix( tx.rgb, sqrt( tx.rgb * t2 ), .35 + .5 * far_ ); tx.rgb = mix( tx.rgb, t2, far_ * .6 ); }' : ''} float hi = an_.y; gRg = texture2D( normalMap, gUv ).b;
      vec3 g1 = texture2D( uGrime, mu * .13 ).rgb, g2 = texture2D( uGrime, mu * .9 + .37 ).rgb;
      ${kind === 'wall' ? `vec3 wn_ = normalize( vWN ); float ext = max( max( step( 6.1, vWP.z ) * step( .5, wn_.z ) * step( -12.2, vWP.x ), step( vWP.z, -9.6 ) * step( wn_.z, -.5 ) ), max( step( 14.1, vWP.z ) * step( .5, wn_.z ), max( step( vWP.x, -24.1 ) * step( wn_.x, -.5 ), step( 30.1, vWP.x ) * step( .5, wn_.x ) ) ) ); ext = max( ext, step( 6.05, vWP.z ) * step( abs( vWP.x + 11.87 ), .02 ) * step( .5, wn_.x ) ); ext = max( ext, step( 3.76, vWP.y ) * step( 12.1, abs( vWP.x ) ) ); ext *= step( vWP.x, 200. ); float bnd = smoothstep( uBand + .006, uBand - .006, vWP.y ) * step( hi, .5 ) * ( 1. - ext ); diffuseColor.rgb = mix( diffuseColor.rgb, uLow, bnd ); diffuseColor.rgb = mix( diffuseColor.rgb, uExt, ext ); float ln = smoothstep( .03, .024, abs( vWP.y - uBand - .024 ) ) * step( hi, .5 ) * ( 1. - ext ); diffuseColor.rgb = mix( diffuseColor.rgb, uLow * .35, ln );
      float low = exp( - max( vWP.y, 0. ) * 5. ), chip = smoothstep( .86, .90, g2.r * .6 + g1.g * .5 + low * .12 ) * step( vWP.y, 2.2 ); float st = smoothstep( .52, .9, texture2D( uGrime, vec2( mu.x * .55, mu.y * .035 ) ).g ); diffuseColor.rgb *= 1. - uDirt * ( low * ( .35 + .5 * g2.r ) + st * .13 + .16 * ( 1. - g1.r ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .40, .37 ), chip * .4 * uDirt );` : ''}
      ${kind === 'floor' ? `float jt = 0.; if ( uJoint > 0. ) { vec2 jq = abs( fract( vWP.xz / uJoint + .5 ) - .5 ) * uJoint; jt = 1. - smoothstep( .004, .010, min( jq.x, jq.y ) ); vec2 cell = floor( vWP.xz / uJoint + .0 ); float rn = fract( sin( dot( cell, vec2( 41.7, 289.1 ) ) ) * 4375.5 ); diffuseColor.rgb = mix( diffuseColor.rgb, uAlt * diffuseColor.rgb, mod( cell.x + cell.y, 2. ) ); diffuseColor.rgb *= .95 + .10 * rn; }
      float sp = smoothstep( .45, .85, g1.g ), wear = smoothstep( .35, .7, texture2D( uGrime, mu * .045 ).r ); diffuseColor.rgb *= 1. - uDirt * ( .22 * sp + .10 * g2.r ); diffuseColor.rgb *= 1. - jt * .6; gRg = clamp( gRg + ( sp - .4 ) * .5 * uDirt - wear * .18, 0., 1. ); gRg = max( gRg, jt );` : ''}
      ${kind === 'plain' ? 'diffuseColor.rgb *= 1. - uDirt * .22 * smoothstep( .4, .9, g1.g );  gRg = clamp( gRg + ( g2.r - .5 ) * .35, 0., 1. );' : ''}
      diffuseColor.rgb *= mix( vec3( 1. ), tx.rgb / uMean, uTint );`);
    f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( uRough.x, uRough.y, gRg );');
    f = f.replace('#include <normal_fragment_begin>', C.normal_fragment_begin.replaceAll('vNormalMapUv', 'gUv')).replace('#include <normal_fragment_maps>', `vec3 mapN = texture2D( normalMap, gUv ).xyz; mapN.xy = ( mapN.xy * 2. - 1. ) * normalScale; mapN.z = sqrt( max( 1. - dot( mapN.xy, mapN.xy ), .04 ) ); normal = normalize( tbn * mapN );`);
    q.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'pbr' + kind; m.needsUpdate = true; return m;
}
// ---------------------------------------------------------------- the workshop: everything that stands still is welded into a few meshes
const geos = new Map(); /** a box with softened edges */
export function soft(w, h, d, r) {
  const key = [w, h, d, r].map(v => v.toFixed(4)).join(); if (geos.has(key)) return geos.get(key); const P = [], N = [], I = [], X = [w / 2, h / 2, d / 2], id = {}; const v = (sx, sy, sz, ax) => { const k = [sx, sy, sz, ax].join(); if (id[k] !== undefined) return id[k]; const p = [sx * (X[0] - r), sy * (X[1] - r), sz * (X[2] - r)], n = [0, 0, 0]; p[ax] = [sx, sy, sz][ax] * X[ax]; n[ax] = [sx, sy, sz][ax]; P.push(...p); N.push(...n); return id[k] = P.length / 3 - 1; };
  const tri = (a, b, c) => { const g = i => new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), A = g(a), n = g(b).sub(A).cross(g(c).sub(A)); const m = g(a).add(g(b)).add(g(c)); I.push(...(n.dot(m) >= 0 ? [a, b, c] : [a, c, b])); };
  for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const e = [0, 0, 0]; e[ax] = s; e[(ax + 1) % 3] = a; e[(ax + 2) % 3] = b; return v(...e, ax); }); tri(q[0], q[1], q[2]); tri(q[0], q[2], q[3]); }
  for (let ax = 0; ax < 3; ax++) for (const a of [-1, 1]) for (const b of [-1, 1]) { const u = (ax + 1) % 3, w2 = (ax + 2) % 3, e = t => { const q = [0, 0, 0]; q[ax] = t; q[u] = a; q[w2] = b; return q; }; const p1 = v(...e(-1), u), p2 = v(...e(1), u), p3 = v(...e(1), w2), p4 = v(...e(-1), w2); tri(p1, p2, p3); tri(p1, p3, p4); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) tri(v(a, b, c, 0), v(a, b, c, 1), v(a, b, c, 2));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); geos.set(key, g); return g;
}
const cy = new Map(); export function cyl(r1, r2, h, n = 14, open = false) { const k = [r1, r2, h, n, open].join(); if (!cy.has(k)) cy.set(k, new THREE.CylinderGeometry(r1, r2, h, n, 1, open)); return cy.get(k); }
const Q = new THREE.Quaternion(), S1 = new THREE.Vector3(1, 1, 1), tc = new THREE.Color();
export class Shop {
  constructor() { this.bins = new Map(); this.T = new THREE.Matrix4(); this.stack = []; }
  at(x, z, ry = 0, y = 0) { this.T.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(new THREE.Euler(0, ry, 0)), S1); return this; }
  push(x, y, z, rx = 0, ry = 0, rz = 0) { this.stack.push(this.T.clone()); this.T.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q.setFromEuler(new THREE.Euler(rx, ry, rz)), S1)); return this; }
  pop() { this.T.copy(this.stack.pop()); return this; }
  geo(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, color = 0xffffff, s = S1) {
    const M = this.T.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q.setFromEuler(new THREE.Euler(rx, ry, rz)), s)), up = M.elements[13] > 3.35, k = mat.uuid + up; let b = this.bins.get(k); if (!b) this.bins.set(k, b = { mat, up, P: [], N: [], U: [], C: [], I: [] });
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, base = b.P.length / 3, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(M); tc.set(color); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); b.P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); b.N.push(v.x, v.y, v.z); b.U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); b.C.push(tc.r, tc.g, tc.b); } const ix = g.index; if (ix) for (let i = 0; i < ix.count; i++) b.I.push(ix.getX(i) + base); else for (let i = 0; i < p.count; i++) b.I.push(i + base); return this;
  }
  box(mat, w, h, d, x, y, z, c, r = Math.min(.012, w * .2, h * .2, d * .2), rx = 0, ry = 0, rz = 0) { return this.geo(mat, soft(w, h, d, r), x, y, z, rx, ry, rz, c); }
  cyl(mat, r1, r2, h, x, y, z, c, n = 14, rx = 0, rz = 0) { return this.geo(mat, cyl(r1, r2, h, n), x, y, z, rx, 0, rz, c); }
  tube(mat, pts, r, c, seg = 24, n = 8) { return this.geo(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, n), 0, 0, 0, 0, 0, 0, c); }
  rod(mat, a, b, r, c, n = 8) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), L = D.length(); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.divideScalar(L))); return this.geo(mat, cyl(r, r, L, n), (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, e.x, e.y, e.z, c); }
  /** a flat picture facing +z before turning */
  pic(mat, w, h, x, y, z, ry = 0, rx = 0) { return this.geo(mat, new THREE.PlaneGeometry(w, h), x, y, z, rx, ry, 0); }
  build(parent) { const out = []; for (const b of this.bins.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.U, 2)); if (b.mat.vertexColors) g.setAttribute('color', new THREE.Float32BufferAttribute(b.C, 3)); g.setIndex(b.P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.I, 1) : new THREE.Uint16BufferAttribute(b.I, 1)); const m = new THREE.Mesh(g, b.mat); m.castShadow = !b.mat.transparent && !b.mat.userData.noShadow; m.receiveShadow = true; m.userData.upper = b.up; parent.add(m); out.push(m); } this.bins.clear(); return out; }
}
/** weld loose still meshes that share a material */
export function weld(parent, list) { const s = new Shop(); let n = 0; for (const m of list) { m.updateMatrix(); s.T.copy(m.matrix); s.geo(m.material, m.geometry); parent.remove(m); n++; } return s.build(parent); }
