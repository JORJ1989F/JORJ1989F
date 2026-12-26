// Four Islands Flying Club. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
export const U = { sunV: { value: new THREE.Vector3(0, 0, 1) }, sunC: { value: new THREE.Color(1, 1, 1) }, time: { value: 0 }, fogC: { value: new THREE.Color(0, 0, 0) }, fogD: { value: 0 }, cam: { value: new THREE.Vector2() } };
const tex = {};
export async function loadTextures(small, onTick) {
  const L = new THREE.TextureLoader(), names = ['rock', 'hull', 'scrap', 'felt', 'turf', 'dirt', 'dope', 'wall'], jobs = [];
  for (const n of names) for (const k of ['a', 'n']) jobs.push(L.loadAsync(`./tex/${n}_${k}.webp`).then(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = k === 'a' ? THREE.SRGBColorSpace : THREE.NoColorSpace; tex[n + k] = t; onTick && onTick(); }));
  await Promise.all(jobs); return tex;
}
// Three-way projected PBR: colour, normal and roughness from the baked maps, plus light that soaks through ice, hit flash and fresh-cut heat.
export function triMat(o) {
  const M = o.coat ? new THREE.MeshPhysicalMaterial({ roughness: 1, metalness: 0, clearcoat: o.coat, clearcoatRoughness: 0.12 }) : o.sheen ? new THREE.MeshPhysicalMaterial({ roughness: 1, metalness: 0, sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color(o.sheen) }) : new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  M.color.set(o.color || 0xffffff); M.vertexColors = true; M.envMapIntensity = o.env ?? 1; if (o.side) M.side = o.side; if (o.transparent) { M.transparent = true; M.opacity = o.opacity ?? 1; }
  const u = { tA: { value: tex[o.tex + 'a'] }, tN: { value: tex[o.tex + 'n'] }, uS: { value: o.scale || 0.25 }, uNs: { value: o.bump ?? 1 }, uSSS: { value: new THREE.Color(o.sss || 0) }, uR: { value: new THREE.Vector2(o.rMul ?? 1, o.rAdd ?? 0) }, uGlow: { value: new THREE.Color(o.glow || 0xff7030) }, uCrack: { value: o.crack || 0 }, uShell: { value: o.shell || 0 }, uHot: { value: o.hot || 0 } };
  M.userData.u = u; M.defines = { ...(M.defines || {}) }; if (o.shells) M.defines.SHELLS = o.shells; if (o.sss) M.defines.SSS = 1; if (o.crack) M.defines.CRACK = 1; if (o.hot) M.defines.HOT = 1; if (o.vfx) M.defines.VFX = 1;
  M.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, { uSunV: U.sunV, uSunC: U.sunC, uTime: U.time });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aMat; varying vec4 vMat; varying vec3 vTP; varying vec3 vTN; varying vec3 vX; varying vec3 vY; varying vec3 vZ; varying vec4 vFx; uniform float uS; uniform float uShell;
      #ifdef USE_INSTANCING
      attribute vec4 iFx;
      #endif
      #ifdef SHELLS
      varying float vSh; attribute float aSh;
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vMat = aMat; mat3 iRot = mat3(1.0); float sc = 1.0; vFx = vec4(0.0);
      #ifdef USE_INSTANCING
      iRot = mat3(instanceMatrix); sc = length(iRot[0]); iRot /= sc; vFx = iFx;
      #else
      sc = length(mat3(modelMatrix)[0]);
      #endif
      vTP = position * sc * uS; vTN = normal; vX = normalize(normalMatrix * (iRot * vec3(1.,0.,0.))); vY = normalize(normalMatrix * (iRot * vec3(0.,1.,0.))); vZ = normalize(normalMatrix * (iRot * vec3(0.,0.,1.)));
      #ifdef USE_INSTANCING
      vTP += vec3(iFx.w * 7.31, iFx.w * 3.17, iFx.w * 5.71);
      #endif
      #ifdef SHELLS
      vSh = aSh; transformed += normal * aSh * uShell + vec3(0.,0.,-1.) * aSh * aSh * uShell * 0.25;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vMat; varying vec3 vTP; varying vec3 vTN; varying vec3 vX; varying vec3 vY; varying vec3 vZ; varying vec4 vFx; uniform sampler2D tA; uniform sampler2D tN; uniform float uNs; uniform vec2 uR; uniform vec3 uSSS; uniform vec3 uSunV; uniform vec3 uSunC; uniform vec3 uGlow; uniform float uTime; uniform float uCrack; uniform float uHot;
      vec3 tN3; float tRough; vec3 tAlb;
      #ifdef SHELLS
      varying float vSh;
      #endif
      float h31(vec3 p);
      float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float h31(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }`)
      .replace('#include <map_fragment>', `
      vec3 bw = pow(abs(normalize(vTN)), vec3(5.0)); bw /= (bw.x + bw.y + bw.z);
      vec3 pX = texture2D(tN, vTP.zy).rgb, pY = texture2D(tN, vTP.xz).rgb, pZ = texture2D(tN, vTP.xy).rgb;
      tAlb = texture2D(tA, vTP.zy).rgb*bw.x + texture2D(tA, vTP.xz).rgb*bw.y + texture2D(tA, vTP.xy).rgb*bw.z;
      tRough = pX.b*bw.x + pY.b*bw.y + pZ.b*bw.z; vec2 a = pX.rg*2.-1., b = pY.rg*2.-1., c = pZ.rg*2.-1.;
      tN3 = normalize(normalize(vTN) + uNs*(bw.x*vec3(0.,a.y,a.x) + bw.y*vec3(b.x,0.,b.y) + bw.z*vec3(c.x,c.y,0.)));
      #ifdef SHELLS
      if (vSh > 0.0 && vMat.w > 0.5) discard; if (vSh > 0.0) { vec3 q = vTP * 34.0; float n = h31(floor(q)); vec3 f = fract(q) - 0.5; if (n < vSh * 0.85 + 0.1 || length(f) > 0.72 * (1.15 - vSh)) discard; tAlb *= 0.72 + 0.45 * vSh; }
      #endif
      diffuseColor.rgb *= tAlb;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(tRough * uR.x * vMat.y + uR.y, 0.05, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMat.x * smoothstep(0.95, 0.4, tRough);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(vX * tN3.x + vY * tN3.y + vZ * tN3.z); if (!gl_FrontFacing) normal = -normal;')
      .replace('#include <emissivemap_fragment>', `
      vec3 Vv = normalize(vViewPosition);
      #ifdef SSS
      { float wrap = clamp(dot(normal, uSunV) * 0.5 + 0.5, 0., 1.); float back = pow(clamp(dot(Vv, -normalize(uSunV + normal * 0.55)), 0., 1.), 2.5); float rim = pow(1. - clamp(dot(normal, Vv), 0., 1.), 3.); totalEmissiveRadiance += uSSS * uSunC * (wrap * wrap * 0.10 + back * 0.55 + rim * wrap * 0.35) * (0.45 + tAlb); }
      #endif
      #ifdef CRACK
      { vec3 cq = vTP * 7.0 + 11.0; float cn = vn(cq) * 0.65 + vn(cq * 2.3 + 5.0) * 0.35 + (tRough - 0.8) * 0.3; float k = (smoothstep(0.045, 0.004, abs(cn - 0.5)) + 0.16 * smoothstep(0.13, 0.0, abs(cn - 0.5))) * uCrack * smoothstep(0.32, 0.6, vn(vTP * 2.1 + 40.0)); totalEmissiveRadiance += uGlow * k * (0.65 + 0.35 * sin(uTime * 1.85 + vTP.x * 3.)); }
      #endif
      #ifdef HOT
      totalEmissiveRadiance += uGlow * vMat.w * uHot * (0.8 + 0.2 * sin(uTime * 1.85)) * (0.5 + tAlb.r * 2.);
      #endif
      totalEmissiveRadiance += vColor.rgb * vMat.z * (1. + vFx.x * 2.);
      totalEmissiveRadiance += vec3(1.0, 0.93, 0.85) * vFx.x * (0.35 + 0.9 * pow(1. - clamp(dot(normal, Vv), 0., 1.), 1.5)) + uGlow * vFx.y * vMat.w * 2.4 + vec3(1.0, 0.72, 0.22) * vFx.z * (0.3 + 1.2 * pow(1. - clamp(dot(normal, Vv), 0., 1.), 2.));`);
  };
  M.customProgramCacheKey = () => JSON.stringify([!!o.sheen, !!o.coat, M.defines]); return M;
}
