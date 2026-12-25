// Aurora Hauler. Produced by Jack Orville Rose Jr. One material for every machine, stone and building. Each vertex says which surface it is made of.
import * as THREE from 'three';
export const U = { tc: { value: null }, tn: { value: null }, time: { value: 0 }, snowC: { value: new THREE.Color(0.86, 0.9, 1) }, heat: { value: 0 }, lampOn: { value: 1 }, fogA: { value: new THREE.Color() }, fogB: { value: new THREE.Color() }, fogH: { value: new THREE.Vector4(0.01, 0, 0.08, 0) }, sunD: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Color() } };
export const N = 12;
// surface numbers: tile size in metres, metal, base roughness shift
const SIZE = [1.6, 1.4, 1.1, 1.9, 1.3, 3.2, 3.0, 3.4, 3.2, 0.9, 5.0, 4.6];
const METAL = [0, 0.9, 0.85, 0.55, 0.25, 0, 0, 0, 0, 0, 0, 0.35];
export async function loadSurfaces(path, small, prog) {
  const sz = small ? 512 : 1024, s = small ? '_s' : '', mk = async (kind) => {
    const data = new Uint8Array(sz * sz * 4 * N), cv = new OffscreenCanvas(sz, sz), cx = cv.getContext('2d', { willReadFrequently: true }), get = async f => { const b = await createImageBitmap(await (await fetch(`${path}${f}${s}.webp`)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); cx.drawImage(b, 0, 0, sz, sz); b.close(); return cx.getImageData(0, 0, sz, sz).data; };
    for (let i = 0; i < N; i++) { const k = String(i).padStart(2, '0'), a = await get(k + kind); const o = i * sz * sz * 4; data.set(a, o); if (kind === 'c') { const r = await get(k + 'r'); for (let j = 0; j < sz * sz; j++) data[o + j * 4 + 3] = r[j * 4]; } prog?.(); }
    const t = new THREE.DataArrayTexture(data, sz, sz, N); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = small ? 4 : 8; t.needsUpdate = true; return t; };
  U.tc.value = await mk('c'); U.tn.value = await mk('n');
}
export const FOG_PARS = `uniform vec3 fogA; uniform vec3 fogB; uniform vec4 fogH; uniform vec3 sunD; uniform vec3 sunC;
vec3 airMix(vec3 c, vec3 wp){ vec3 v = wp - cameraPosition; float L = length(v); vec3 d = v/L; float h0 = cameraPosition.y - fogH.y, dy = d.y; float k = fogH.z; float od = fogH.x * exp(-k*h0) * (abs(dy) > 1e-3 ? (1. - exp(-k*dy*L))/(k*dy) : L); od = min(od, 14.) + fogH.w*L; float a = 1. - exp(-od); float m = pow(max(0., dot(d, sunD)), 6.); vec3 f = mix(fogA, fogB, smoothstep(-.12,.35,d.y)) + sunC*m*.35; return mix(c, f, a); }`;
export function uber(o = {}) {
  const m = new THREE.MeshStandardMaterial({ metalness: 0, roughness: 1, side: o.side ?? THREE.FrontSide }); m.userData.u = { paint: { value: new THREE.Color(o.paint || '#e8572a') }, snow: { value: o.snow ?? 0.6 }, flash: { value: 0 }, glowK: { value: o.glow ?? 1 }, frost: { value: 0 }, dis: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 tint; attribute vec4 kind; varying vec4 vTint; varying vec3 vKind; flat varying float vLay; varying vec3 vLP; varying vec3 vWP; varying vec3 vWN; flat varying float vAx; uniform vec3 paint;
      #ifdef USE_INSTANCING
        attribute vec4 inst; varying float vInst;
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 tc0 = tint.r > .98 && tint.g < .02 && tint.b > .98 ? paint : pow(tint.rgb, vec3(2.2)); vTint = vec4(tc0, tint.a); vLay = floor(kind.x*25.5+.5); vKind = vec3(kind.y, kind.z*5., 0.); vAx = floor(kind.w*2.55+.5); vLP = position;
      { vec4 wp = vec4(transformed,1.); vec3 wn = normal;
      #ifdef USE_INSTANCING
        wp = instanceMatrix*wp; wn = mat3(instanceMatrix)*wn; vLP += inst.xyz; vInst = inst.w;
      #endif
        wp = modelMatrix*wp; vWP = wp.xyz; vWN = normalize(mat3(modelMatrix)*wn); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vTint; varying vec3 vKind; flat varying float vLay; varying vec3 vLP; varying vec3 vWP; varying vec3 vWN; flat varying float vAx; uniform highp sampler2DArray tc; uniform highp sampler2DArray tn; uniform float snow, flash, glowK, frost, time, dis; uniform vec3 snowC; ${FOG_PARS}
      const float SZ[12] = float[12](${SIZE.map(v => v.toFixed(2))}); const float MT[12] = float[12](${METAL.map(v => v.toFixed(2))}); vec4 gC; vec3 gN; float gSn; float gWear; vec2 gUV;`)
      .replace('#include <map_fragment>', `
      int L = int(vLay + .5); float sz = SZ[L]; vec3 q = vLP/sz; gUV = vAx < .5 ? q.zy : vAx < 1.5 ? q.xz : q.xy; vec4 c = texture(tc, vec3(gUV, vLay)); gN = texture(tn, vec3(gUV, vLay)).xyz; vec3 base = pow(c.rgb, vec3(2.2)); float rough = c.a; float met = MT[L];
      vec3 col = base*vTint.rgb; float chip = texture(tn, vec3(gUV*1.3 + .37, 0.)).z; gWear = 0.;
      if (L == 0 || L == 11 || L == 3 || L == 2 || L == 9) { gWear = smoothstep(.42, .62, vKind.x*.55 + (chip-.42)*1.1*step(.05, vKind.x)) + smoothstep(.70,.80,chip)*.55*float(L != 9); gWear = clamp(gWear*(L == 9 ? .25 : 1.), 0., 1.); vec3 bare = vec3(.42,.44,.46)*(.7+.5*c.r); col = mix(col, bare, gWear*.85); rough = mix(rough, .38, gWear); met = mix(met, .85, gWear); }
      if (L == 7) { float fr = pow(max(0.,1.-abs(dot(normalize(vWN), normalize(cameraPosition - vWP)))), 2.); col = mix(col, vec3(.70,.86,.95), fr*.5); }
      float ao = vTint.a; col *= mix(.30, 1., ao); 
      float grime = (1.-ao)*.5; col = mix(col, vec3(.035,.035,.04), grime*float(L < 6 || L > 8)*.6);
      float nz = texture(tn, vec3(vWP.xz*.16 + vWP.y*.05, 8.)).z; gSn = snow*smoothstep(.50, .80, vWN.y + (nz-.5)*.9 + (gN.y-.5)*.25)*smoothstep(.12,.5,ao+.2); gSn = max(gSn, frost*smoothstep(.35,.75,nz+vKind.x*.3)); 
      vec3 sc = pow(texture(tc, vec3(vWP.xz*.33, 8.)).rgb, vec3(2.2))*snowC*1.18; col = mix(col, sc*mix(.55,1.,ao), gSn); rough = mix(rough, .72, gSn); met *= 1.-gSn;
      diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rough, .04, 1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = met;')
      .replace('#include <normal_fragment_maps>', `{ vec2 nn = (gN.xy*2.-1.)*mix(1., .35, gSn)*(L == 0 ? .5 : 1.); vec3 wn = normalize(vWN); vec3 T = vAx < .5 ? vec3(0.,0.,1.) : vec3(1.,0.,0.); vec3 vt = normalize(mat3(viewMatrix)*normalize(T - wn*dot(T,wn))); vec3 dp1 = dFdx(vViewPosition), dp2 = dFdy(vViewPosition); vec2 d1 = dFdx(gUV), d2 = dFdy(gUV); vec3 a = cross(dp2, normal), b = cross(normal, dp1); vec3 tt = a*d1.x + b*d2.x, bb = a*d1.y + b*d2.y; float iv = inversesqrt(max(max(dot(tt,tt), dot(bb,bb)), 1e-12)); vec3 pn = normal + (tt*nn.x + bb*nn.y)*iv*-1.*.9; normal = normalize(pn); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float hot = vKind.y*glowK; totalEmissiveRadiance += vTint.rgb*hot*hot*.95 + vTint.rgb*hot*.6; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.), min(1.,hot)*.7); totalEmissiveRadiance += flash*vec3(1.,.93,.85)*(.35+.65*vWN.y*.5+.3); if (L == 7) totalEmissiveRadiance += sunC*col*pow(max(0., dot(normalize(vWP-cameraPosition), sunD)*.5+.5), 3.)*.35;`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= mix(.35,1.,vTint.a); reflectedLight.indirectSpecular *= mix(.2,1.,vTint.a);')
      .replace('#include <opaque_fragment>', `outgoingLight = airMix(outgoingLight, vWP);
      #include <opaque_fragment>`).replace('#include <fog_fragment>', '');
  }; m.customProgramCacheKey = () => 'uber'; return m;
}
export function glass(tint = '#9fd0e8', op = 0.22) { const m = new THREE.MeshPhysicalMaterial({ color: tint, metalness: 0, roughness: 0.06, transparent: true, opacity: op, envMapIntensity: 1.6, depthWrite: false, side: THREE.FrontSide }); return m; }
