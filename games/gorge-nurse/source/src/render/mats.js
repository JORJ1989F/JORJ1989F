// Gorge Nurse. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { pair, meta } from './assets.js';
export const G = { time: { value: 0 }, wind: { value: 0.3 }, wet: { value: 0.5 }, hero: { value: new THREE.Vector3() }, trans: { value: new THREE.Color('#5a6a30') }, water: { value: -30 }, res: { value: 1080 }, sub: { value: -99 } };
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
  const u = { mc: { value: a[0] }, mn: { value: a[1] }, sc: { value: b[0] }, sn: { value: b[1] }, rc: { value: c[0] }, rn: { value: c[1] }, mt: { value: new THREE.Color(o.moss || '#ffffff') }, rt: { value: new THREE.Color(o.rock || '#ffffff') }, st: { value: new THREE.Color(o.soil || '#ffffff') }, amount: { value: o.amount ?? 0.6 }, lava: { value: o.lava || 0 }, lipc: { value: new THREE.Color(o.lip || '#e8e0c0') }, sub: G.sub }; m.userData.u = u;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u, G);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aw; varying vec3 vA; varying vec3 vWP; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = aw; vWP = (modelMatrix * vec4(position,1.)).xyz; vWN = normalize(mat3(modelMatrix) * normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vA; varying vec3 vWP; varying vec3 vWN; uniform sampler2D mc, mn, sc, sn, rc, rn; uniform vec3 mt, rt, st; uniform float amount, wet, water, lava, sub, time; uniform vec3 lipc; ${NOISE} float gR; vec3 gN;`)
      .replace('#include <map_fragment>', `
        vec3 N = normalize(vWN); vec2 top = vWP.xz, fr = vWP.xy, sd = vWP.zy; float n1 = fb(vWP.xz*.45+vWP.y*.3), n2 = fb(fr*1.3+vWP.z);
        vec3 bw = pow(abs(N), vec3(4.)); bw /= bw.x+bw.y+bw.z; vec4 r = texture2D(rc, fr*.27)*bw.z + texture2D(rc, sd*.27)*bw.x + texture2D(rc, top*.27)*bw.y; r.rgb *= .75 + .5*texture2D(rc, fr*.071).g*2.;
        vec4 m = texture2D(mc, top*.55)*bw.y + texture2D(mc, fr*.55)*bw.z + texture2D(mc, sd*.55)*bw.x; vec4 g = texture2D(sc, top*.4);
        float up = smoothstep(.35,.72,N.y); float mossy = clamp(vA.x + (n1-.5)*1.5 + (n2-.5)*.7, 0., 1.); float wm = smoothstep(.36,.6,mossy); float ws = up*(1.-wm);
        vec3 col = r.rgb*rt; gR = r.a; { float yy = vWP.y + (fb(vWP.xz*.35)-.5)*1.3; float b1 = smoothstep(.42,.58,vn(vec2(yy*1.15, 3.))), b2 = vn(vec2(yy*5.5+fb(fr*.9)*1.4, 8.)); float cut = 1.-up; col *= mix(1., mix(.62,1.22,b1)*mix(.86,1.12,b2), cut*.85); col = mix(col, col*vec3(1.2,.95,.72), cut*smoothstep(.5,.75,vn(vec2(yy*.7,14.)))*.7); } col = mix(col, g.rgb*st, ws); gR = mix(gR, g.a, ws); col = mix(col, m.rgb*mt, wm); gR = mix(gR, m.a, wm);
        float lum = dot(m.rgb, vec3(.33)); float wt = wet*(1.-wm*.75)*smoothstep(.75,.35,fb(vWP.xz*.8+vWP.yy*.5)); float line = smoothstep(.5,0.,abs(vWP.y-water-.1))*step(vWP.y,-1.); wt = max(wt, line);
        col *= mix(1.,.6,wt); gR = mix(gR, .16, wt*.85); col *= mix(.8, 1.18, smoothstep(.3,.7,fb(fr*.33+vWP.z*.2))); diffuseColor.rgb *= col * vA.y; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*1.35 + lipc*.1, vA.z);
        if (vWP.y < sub) { float dd = sub - vWP.y; diffuseColor.rgb *= mix(vec3(1.), vec3(.55,.72,.42), smoothstep(0.,7.,dd)); }
        vec2 t1 = texture2D(rn, fr*.27).ra*2.-1., t2 = texture2D(rn, sd*.27).ra*2.-1., t3 = texture2D(rn, top*.27).ra*2.-1.; vec3 rN = vec3(t1.x,t1.y,0.)*bw.z + vec3(0.,t2.y,t2.x)*bw.x + vec3(t3.x,0.,-t3.y)*bw.y;
        vec2 q1 = texture2D(mn, top*.55).ra*2.-1., q2 = texture2D(mn, fr*.55).ra*2.-1.; vec3 mN = vec3(q1.x,0.,-q1.y)*bw.y + vec3(q2.x,q2.y,0.)*(1.-bw.y); vec2 q3 = texture2D(sn, top*.4).ra*2.-1.; vec3 sN = vec3(q3.x,0.,-q3.y);
        gN = mix(mix(rN*1.2, sN, ws), mN*1.1, wm) * (1. - wt*.5);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gR, .06, 1.);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + (viewMatrix*vec4(gN,0.)).xyz);')
      .replace('#include <emissivemap_fragment>', `if (lava > 0.) { vec2 p = vWP.xy*.5 + vWP.z*.35; p += (vec2(vn(p*2.3), vn(p*2.3+9.))-.5)*.7; float c = abs(vn(p*1.5)-.5), c2 = abs(vn(p*3.1+4.)-.5), dp = clamp((1.-vA.y)/.62,0.,1.); float gl = smoothstep(.035,0.,c)*.9 + smoothstep(.02,0.,c2)*.4; gl *= smoothstep(.03,.45,dp + .12*vn(p))*(.65+.35*sin(time*1.3+vWP.x*.6+vWP.y)); totalEmissiveRadiance += vec3(1.,.24,.035)*gl*lava*(1.-smoothstep(.5,.9,N.y)) + vec3(.5,.07,.01)*lava*.25*smoothstep(.5,1.,dp)*vn(p*.6+time*.05); }
        if (vWP.y < sub) { vec2 q = vWP.xy*vec2(.9,.55)+vWP.z*.6; float a = vn(q*1.6+time*.45), b = vn(q*1.6*1.3-time*.38+5.); float k = pow(1.-abs(a-b), 9.); totalEmissiveRadiance += diffuseColor.rgb*vec3(.95,1.,.6)*k*1.3*exp(-(sub-vWP.y)*.16)*smoothstep(0.,.5,sub-vWP.y); }`); }; m.customProgramCacheKey = () => 'terrain'; return m;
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

/* ---------- made for the remaster ---------- */
// sunlight broken up by leaves overhead. The amount rides in the light's normalBias (see Gfx.place), so every material picks it up.
if (!THREE.ShaderChunk.shadowmap_pars_fragment.includes('dapple')) {
  THREE.ShaderChunk.shadowmap_pars_fragment += `
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    float dh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float dn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh(i),dh(i+vec2(1,0)),f.x),mix(dh(i+vec2(0,1)),dh(i+vec2(1,1)),f.x),f.y);}
    float dapple(vec3 vp, vec3 ldir, float packed){ float k = fract(packed*1000.+.0001); if (k < .02) return 1.; mat3 R = transpose(mat3(viewMatrix)); vec3 w = cameraPosition + R*vp, l = R*ldir; vec2 q = w.xz - l.xz/max(.2,l.y)*(w.y-6.); float n = dn(q*.55)*.5 + dn(q*1.35+4.)*.32 + dn(q*3.4)*.18; return mix(1., smoothstep(.36,.6,n)*1.5, k*smoothstep(-5.5,-2.5,w.y)); }
  #endif`;
  THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap)/, 'directLight.color *= dapple(-vViewPosition, directLight.direction, directionalLightShadow.shadowNormalBias);\n\t\t$1');
}
// leaves on cards: soft light through them, a slow sway, no push from the hero
export async function sprayMat(tint, amount = 1) {
  const key = 'spray' + tint + amount; if (cache.has(key)) return cache.get(key);
  const p = (async () => { const [c, n] = await pair('spray'), far = amount < 1, col = new THREE.Color(tint).multiplyScalar(1.75), m = far ? new THREE.MeshLambertMaterial({ map: c, alphaTest: 0.4, side: THREE.DoubleSide, color: col }) : new THREE.MeshStandardMaterial({ map: c, normalMap: n, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6, color: col, envMapIntensity: 0.8 }); /* the far forest gets a cheaper leaf */
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, G); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float time, wind; varying float vHue;').replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec3 o = vec3(0.);
        #ifdef USE_INSTANCING
          o = instanceMatrix[3].xyz;
        #endif
        vHue = fract(sin(dot(o.xz, vec2(12.9898,78.233)))*43758.5453); vec3 q = position + o; float a = ${amount.toFixed(2)}*(.035+.05*wind); transformed += vec3(sin(time*1.1+q.x*.8+q.y*.6), sin(time*1.7+q.x*1.9)*.6, cos(time*.9+q.z)) * a + vec3(sin(time*4.3+q.x*5.+q.y*7.), cos(time*3.7+q.z*6.), 0.) * a * .28; }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 trans; uniform float wet; varying float vHue;').replace('#include <map_fragment>', 'vec4 lf = texture2D(map, vMapUv); lf.a *= 1. + max(0., length(fwidth(vMapUv*2048.))*.5 - 1.)*.35; diffuseColor *= vec4(lf.rgb*mix(vec3(.82,.95,.85), vec3(1.2,1.06,.8), vHue), lf.a);')
        .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', '').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (!gl_FrontFacing) normal = -normal; normal = normalize(normal);').replace('#include <normal_fragment_maps>', (far ? '{ if' : '{ vec2 q = texture2D(normalMap, vNormalMapUv).ra*2.-1.; normal = normalize(tbn*vec3(q*.55, 1.)); if')+' (dot(normal, normalize(vViewPosition)) < 0.) normal = normalize(normal + normalize(vViewPosition)*.8); }')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.62, .38, wet);').replace('#include <emissivemap_fragment>', `totalEmissiveRadiance += diffuseColor.rgb * trans * ${far ? '2.2' : '1.5'};`); }; m.customProgramCacheKey = () => 'spray' + amount; return m; })(); cache.set(key, p); return p;
}
export function grassMat(cols) {
  const key = 'grass' + cols; if (cache.has(key)) return cache.get(key); const U = { ga: { value: new THREE.Color(cols[0]) }, gb: { value: new THREE.Color(cols[1]) }, gc: { value: new THREE.Color(cols[2]) } }, m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55, envMapIntensity: 0.7 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, G, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ramp; uniform float time, wind; uniform vec3 hero; varying vec3 vR;').replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec3 o = instanceMatrix[3].xyz; vec3 w = (instanceMatrix*vec4(position,1.)).xyz; float t = ramp.x*ramp.x; vR = vec3(ramp.xy, fract(sin(dot(o.xz, vec2(12.9898,78.233)))*43758.5453)); float g = sin(time*1.5+o.x*.55+o.z*.4)+.45*sin(time*3.1+o.x*1.7); vec3 off = vec3((g*.05+wind*.16)*t, 0., cos(time*1.2+o.x)*.02*t);
          vec3 d = vec3(w.x-hero.x, 0., w.z-hero.z); float r = length(d); if (abs(o.y-hero.y) < 1.3) { float k = max(0., 1.-r/.85); off += (normalize(d+vec3(.001))*.24 - vec3(0.,.1,0.))*k*ramp.x; } transformed += inverse(mat3(instanceMatrix))*off; }`).replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n transformedNormal = normalize(mix(normalize(transformedNormal), (viewMatrix*vec4(0.,1.,.25,0.)).xyz, .65));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 ga, gb, gc; uniform float wet; varying vec3 vR;').replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;').replace('#include <map_fragment>', 'vec3 gcol = mix(ga, gb, smoothstep(0.,.55,vR.x)); gcol = mix(gcol, gc, smoothstep(.45,1.,vR.x)*(.35+.65*vR.y)); gcol *= mix(vec3(.82,.92,.9), vec3(1.16,1.05,.82), vR.z); diffuseColor.rgb = gcol*mix(.5,1.,smoothstep(0.,.4,vR.x));').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.6,.36,wet);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb*vR.x*.16;'); }; m.customProgramCacheKey = () => 'grass'; cache.set(key, m); return m;
}
// bark with moss creeping up from the roots and settling on every upper side
export async function barkMat(bark, moss, tint = '#a59478', amount = 0.8, roots = 1) {
  const key = 'bark' + bark + moss + tint + amount + roots; if (cache.has(key)) return cache.get(key);
  const p = (async () => { const [a, b] = await Promise.all([pair(bark), pair(moss)]), m = new THREE.MeshStandardMaterial({ map: a[0], normalMap: a[1], color: tint }), U = { mc: { value: b[0] }, mn: { value: b[1] }, am: { value: amount }, rt: { value: roots } };
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, G, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; varying float vH;').replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec4 w = vec4(position,1.); vec3 n = normal; vH = position.y;
        #ifdef USE_INSTANCING
          w = instanceMatrix*w; n = mat3(instanceMatrix)*n; vH = w.y - instanceMatrix[3].y;
        #endif
        vWP = (modelMatrix*w).xyz; vWN = normalize(mat3(modelMatrix)*n); }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying vec3 vWN; varying float vH; uniform sampler2D mc, mn; uniform float am, wet, rt; float gM; vec2 bq, mq; ${NOISE}`)
        .replace('#include <map_fragment>', `{ vec3 N = normalize(vWN); vec3 bw = pow(abs(N), vec3(4.)); bw.y *= .4; bw /= bw.x+bw.y+bw.z; vec2 fx = vWP.xy*vec2(.5,.24), sx = vWP.zy*vec2(.5,.24), tx = vWP.xz*.4; vec4 k = texture2D(map,fx)*bw.z + texture2D(map,sx)*bw.x + texture2D(map,tx)*bw.y; bq = texture2D(normalMap,fx).ra*bw.z + texture2D(normalMap,sx).ra*bw.x + texture2D(normalMap,tx).ra*bw.y;
          vec4 q = texture2D(mc, vWP.xy*.7)*bw.z + texture2D(mc, vWP.zy*.7)*bw.x + texture2D(mc, vWP.xz*.7)*bw.y; mq = texture2D(mn, vWP.xy*.7).ra*bw.z + texture2D(mn, vWP.zy*.7).ra*bw.x + texture2D(mn, vWP.xz*.7).ra*bw.y; float n = fb(vWP.xy*1.1+vWP.z); gM = am*smoothstep(.42,.66, n*.7 + N.y*.55 + rt*.5*exp(-max(0.,vH)*.75) + .06); diffuseColor.rgb *= mix(k.rgb*1.15, q.rgb*vec3(1.35,1.5,.95)/max(vec3(.35),diffuseColor.rgb), gM); gM = clamp(gM,0.,1.); }`)
        .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', '').replace('#include <normal_fragment_maps>', '{ vec2 q = mix(bq, mq, gM)*2.-1.; vec3 r = normalize(cross(vec3(0.,1.,0.), normalize(vWN)+vec3(.0001))); normal = normalize(normal + (viewMatrix*vec4(r*q.x + vec3(0.,q.y,0.),0.)).xyz*1.1); }').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(.86,.5,wet), .92, gM);'); }; m.customProgramCacheKey = () => 'bark'; return m; })(); cache.set(key, p); return p;
}

// the cut face of a pit: light sinking into the murk, slow curls, drowned stems and rising beads
export function depthMat(kind) {
  const key = 'depth' + kind; if (cache.has(key)) return cache.get(key); const K = { mud: ['#a8966a', '#5c4e34', '#33291a'], tar: ['#8a6a50', '#4a3a30', '#2c221c'], pool: ['#58c8c4', '#1a5e68', '#0a2c36'] }[kind];
  const m = new THREE.ShaderMaterial({ uniforms: { ...G, a: { value: new THREE.Color(K[0]) }, b: { value: new THREE.Color(K[1]) }, c: { value: new THREE.Color(K[2]) }, h: { value: 1 } }, vertexShader: 'varying vec3 w; varying vec2 u; void main(){ u=uv; w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }',
    fragmentShader: `uniform float time; uniform vec3 a,b,c; varying vec3 w; varying vec2 u; attribute_h ${NOISE} void main(){ float d=(1.-u.y)*vH; vec2 p=w.xy; float n=fb(p*vec2(.9,1.6)+vec2(time*.03,-time*.02)+fb(p*2.1-time*.03)*1.3); float top=d+(vn(vec2(p.x*3.,time*.6))-.5)*.05; vec3 q=mix(a,b,smoothstep(0.,.55,top+n*.35)); q=mix(q,c,smoothstep(.35,2.6,d+n*.7));
      q+=a*.35*smoothstep(.09,.0,abs(top-.045)); float st=smoothstep(.035,.0,abs(fract(p.x*1.3+vn(vec2(p.y*1.4,floor(p.x*1.3)))*.5)-.5))*step(.62,h21(vec2(floor(p.x*1.3+vn(vec2(p.y*1.4,floor(p.x*1.3)))*.5),4.)))*smoothstep(1.6,.1,d); q*=1.-.45*st; vec2 g=vec2(p.x*4.,p.y*2.2-time*.35); vec2 f=fract(g)-.5; float r=h21(floor(g)); q+=a*.5*smoothstep(.16,.1,length(f-vec2((r-.5)*.5,0.))*(1.+r))*step(.82,r)*smoothstep(1.8,.2,d); gl_FragColor=vec4(q*.75,1.); }`.replace('attribute_h', 'varying float vH;') });
  m.vertexShader = m.vertexShader.replace('varying vec2 u;', 'varying vec2 u; varying float vH; attribute float fh;').replace('u=uv;', 'u=uv; vH=fh;'); cache.set(key, m); return m;
}
