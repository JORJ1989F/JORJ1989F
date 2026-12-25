// Monsoon Orchid. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { pair, meta } from './assets.js';
export const G = { time: { value: 0 }, wind: { value: 0.3 }, wet: { value: 0.5 }, hero: { value: new THREE.Vector3() }, trans: { value: new THREE.Color('#5a6a30') }, water: { value: -30 } };
const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return vn(p)*.55+vn(p*2.1)*.28+vn(p*4.3)*.17;}`;
export { NOISE };
const cache = new Map();
// scanned material: colour + roughness in one texture, normal in the other
export async function propMat(texName, o = {}) {
  const key = texName + JSON.stringify(o); if (cache.has(key)) return cache.get(key);
  const p = (async () => {
    const [c, n] = await pair(texName), mt = meta(texName), cut = mt.cut, leaf = o.leaf ?? cut; const m = new THREE.MeshStandardMaterial({ map: c, normalMap: n, roughness: 1, metalness: mt.metal > 0.35 ? 0.85 : 0, color: o.color || '#fff', side: leaf ? THREE.DoubleSide : THREE.FrontSide, alphaTest: cut ? 0.42 : 0 });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, G);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float time, wind; uniform vec3 hero; varying float vUp;').replace('#include <begin_vertex>', `#include <begin_vertex>
        vUp = 0.;
        #ifdef USE_INSTANCING
          vec4 wp0 = instanceMatrix * vec4(position, 1.); vec3 org = instanceMatrix[3].xyz; float hgt = max(0., wp0.y - org.y); vUp = hgt;
          ${leaf ? `float sw = hgt * hgt * .06 + hgt * .02; vec3 off = vec3(sin(time*1.7+org.x*.7+wp0.y*1.3)+wind*1.8, 0., cos(time*1.3+org.x*.9)) * min(sw * (.6+wind), hgt * .3 + .01);
          vec3 dh = wp0.xyz - vec3(hero.x, wp0.y, hero.z); float dd = length(dh); if (abs(org.y - hero.y) < 1.5) off += normalize(dh+vec3(.001)) * max(0., 1. - dd/1.1) * hgt * .5;
          transformed += (inverse(mat3(instanceMatrix)) * off);` : ''}
        #endif`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float wet; uniform vec3 trans; varying float vUp;')
        .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', '')
        .replace('#include <normal_fragment_maps>', `{ vec2 q = texture2D(normalMap, vNormalMapUv).ra * 2. - 1.; vec3 mapN = vec3(q * ${leaf ? '.7' : '1.'}, sqrt(max(.05, 1. - dot(q, q)))); normal = normalize(tbn * mapN); }`)
        .replace('#include <map_fragment>', `vec4 sampledDiffuseColor = texture2D(map, vMapUv); diffuseColor *= vec4(sampledDiffuseColor.rgb, ${cut ? 'sampledDiffuseColor.a' : '1.'}); ${o.moss ? 'diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.55,.85,.35)*1.25, smoothstep(.2,.8,normalize(vNormal).y)*.7);' : ''} ${leaf ? 'diffuseColor.rgb *= mix(.42, 1.12, smoothstep(0., .7, vUp));' : ''}`)
        .replace('#include <roughnessmap_fragment>', `float roughnessFactor = ${cut ? (mt.rough || 0.6).toFixed(2) : 'sampledDiffuseColor.a'}; roughnessFactor *= mix(1., .62, wet);`)
        .replace('#include <emissivemap_fragment>', leaf ? 'totalEmissiveRadiance += diffuseColor.rgb * trans;' : ''); };
    m.customProgramCacheKey = () => 'prop' + (cut ? 'c' : '') + (leaf ? 'l' : '') + (o.moss ? 'm' : '') + (cut ? (mt.rough || 0.6).toFixed(2) : ''); return m;
  })(); cache.set(key, p); return p;
}
export async function terrainMat(moss, soil, rock, o = {}) {
  const [a, b, c] = await Promise.all([pair(moss), pair(soil), pair(rock)]); const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  const u = { mc: { value: a[0] }, mn: { value: a[1] }, sc: { value: b[0] }, sn: { value: b[1] }, rc: { value: c[0] }, rn: { value: c[1] }, mt: { value: new THREE.Color(o.moss || '#ffffff') }, rt: { value: new THREE.Color(o.rock || '#ffffff') }, st: { value: new THREE.Color(o.soil || '#ffffff') }, amount: { value: o.amount ?? 0.6 } }; m.userData.u = u;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u, G);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aw; varying vec3 vA; varying vec3 vWP; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = aw; vWP = (modelMatrix * vec4(position,1.)).xyz; vWN = normalize(mat3(modelMatrix) * normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vA; varying vec3 vWP; varying vec3 vWN; uniform sampler2D mc, mn, sc, sn, rc, rn; uniform vec3 mt, rt, st; uniform float amount, wet, water; ${NOISE} float gR; vec3 gN;`)
      .replace('#include <map_fragment>', `
        vec3 N = normalize(vWN); vec2 top = vWP.xz, fr = vWP.xy, sd = vWP.zy; float n1 = fb(vWP.xz*.45+vWP.y*.3), n2 = fb(fr*1.3+vWP.z);
        vec3 bw = pow(abs(N), vec3(4.)); bw /= bw.x+bw.y+bw.z; vec4 r = texture2D(rc, fr*.27)*bw.z + texture2D(rc, sd*.27)*bw.x + texture2D(rc, top*.27)*bw.y; r.rgb *= .75 + .5*texture2D(rc, fr*.071).g*2.;
        vec4 m = texture2D(mc, top*.55)*bw.y + texture2D(mc, fr*.55)*bw.z + texture2D(mc, sd*.55)*bw.x; vec4 g = texture2D(sc, top*.4);
        float up = smoothstep(.35,.72,N.y); float mossy = clamp(vA.x + (n1-.5)*1.5 + (n2-.5)*.7, 0., 1.); float wm = smoothstep(.36,.6,mossy); float ws = up*(1.-wm);
        vec3 col = r.rgb*rt; gR = r.a; col = mix(col, g.rgb*st, ws); gR = mix(gR, g.a, ws); col = mix(col, m.rgb*mt, wm); gR = mix(gR, m.a, wm);
        float lum = dot(m.rgb, vec3(.33)); float wt = wet*(1.-wm*.75)*smoothstep(.75,.35,fb(vWP.xz*.8+vWP.yy*.5)); float line = smoothstep(.5,0.,abs(vWP.y-water-.1))*step(vWP.y,-1.); wt = max(wt, line);
        col *= mix(1.,.6,wt); gR = mix(gR, .16, wt*.85); diffuseColor.rgb *= col * vA.y;
        vec2 t1 = texture2D(rn, fr*.27).ra*2.-1., t2 = texture2D(rn, sd*.27).ra*2.-1., t3 = texture2D(rn, top*.27).ra*2.-1.; vec3 rN = vec3(t1.x,t1.y,0.)*bw.z + vec3(0.,t2.y,t2.x)*bw.x + vec3(t3.x,0.,-t3.y)*bw.y;
        vec2 q1 = texture2D(mn, top*.55).ra*2.-1., q2 = texture2D(mn, fr*.55).ra*2.-1.; vec3 mN = vec3(q1.x,0.,-q1.y)*bw.y + vec3(q2.x,q2.y,0.)*(1.-bw.y); vec2 q3 = texture2D(sn, top*.4).ra*2.-1.; vec3 sN = vec3(q3.x,0.,-q3.y);
        gN = mix(mix(rN*1.2, sN, ws), mN*1.1, wm) * (1. - wt*.5);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gR, .06, 1.);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + (viewMatrix*vec4(gN,0.)).xyz);'); }; m.customProgramCacheKey = () => 'terrain'; return m;
}
// tar, mud and black water: glossy, slow and thick
export function fluidMat(kind) {
  const K = { mud: ['#3a2a17', 0.2, 0.5], tar: ['#0b090a', 0.07, 0.35], pool: ['#0d2a2c', 0.05, 1.3], flood: ['#4a3b26', 0.08, 1.6] }[kind]; const m = new THREE.MeshPhysicalMaterial({ color: K[0], roughness: K[1], metalness: 0, specularIntensity: kind === 'tar' ? 0.35 : kind === 'mud' ? 0.4 : 0.8, transparent: kind === 'flood' || kind === 'pool', opacity: kind === 'flood' ? 0.86 : kind === 'pool' ? 0.9 : 1 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, G); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float time, water; ${NOISE}`).replace('#include <map_fragment>', kind === 'flood' ? 'if (vWP.y > water + .03) discard; float foam = smoothstep(.12,.0,water-vWP.y)*step(.5,fract(vWP.z*.001+.4)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.56,.42), foam*.7);' : '')
      .replace('#include <normal_fragment_maps>', `{ float S=${K[2].toFixed(2)}; vec2 p=vWP.xz*.8; float e=.06; float a=fb(p+time*S*.22)+fb(p*2.3-time*S*.17)*.5, bx=fb(p+vec2(e,0)+time*S*.22)+fb((p+vec2(e,0))*2.3-time*S*.17)*.5, by=fb(p+vec2(0,e)+time*S*.22)+fb((p+vec2(0,e))*2.3-time*S*.17)*.5; normal=normalize(normal+(viewMatrix*vec4(vec3(a-bx,0.,a-by)*${kind === 'tar' ? '.5' : '.55'},0.)).xyz); }`); }; m.customProgramCacheKey = () => 'fluid' + kind; return m;
}
export async function plainMat(texName, scale, o = {}) { // world-size texture on boxes, ropes and logs
  const [c, n] = await pair(texName), k = c.clone(), kn = n.clone(); for (const t of [k, kn]) { t.repeat.set(scale[0], scale[1]); t.needsUpdate = true; } const m = new THREE.MeshStandardMaterial({ map: k, normalMap: kn, color: o.color || '#fff', metalness: o.metal || 0 });
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '{ vec2 q = texture2D(normalMap, vNormalMapUv).ra*2.-1.; normal = normalize(tbn*vec3(q, sqrt(max(.05,1.-dot(q,q))))); }').replace('#include <map_fragment>', 'vec4 sampledDiffuseColor = texture2D(map, vMapUv); diffuseColor.rgb *= sampledDiffuseColor.rgb;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = sampledDiffuseColor.a*.85;'); }; m.customProgramCacheKey = () => 'plain'; return m;
}
