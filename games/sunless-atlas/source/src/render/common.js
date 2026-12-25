// Sunless Atlas. Produced by Jack Orville Rose Jr. Light, water and haze shared by everything that is drawn.
import * as THREE from 'three';
import { COLS, ROWS } from '../data/tuning.js';
export const U = { uTime: { value: 0 }, air0: { value: null }, air1: { value: null }, airD: { value: null }, levelT: { value: null }, caust: { value: null }, uHaze: { value: new THREE.Color(.05, .06, .07) }, uHazeK: { value: .05 }, uFill: { value: new THREE.Vector3() }, uDet: { value: 1 }, uMir: { value: 0 }, uBright: { value: 1 }, uDim: { value: 1 }, uHero: { value: new THREE.Vector3() }, uEcho: { value: new THREE.Vector4(0, 0, -1, 0) }, uWaterC: { value: new THREE.Color(.05, .36, .40) }, uWind: { value: 0 } };
const loader = new THREE.TextureLoader(); export const quality = { tex: 1, aniso: 8 }; const cache = {};
export const base = (typeof document !== 'undefined' ? document.baseURI : '').replace(/[^/]*$/, '');
export function tex(name, srgb, wrap = true) { const k = name + (srgb ? 's' : ''); if (cache[k]) return cache[k]; const t = loader.load(base + 'tex/' + name + (name.includes('.') ? '' : '.webp')); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = quality.aniso; return cache[k] = t; }
export async function loadAir() {
  const b = new Uint8Array(await (await fetch(base + 'cave/air.bin')).arrayBuffer()), w = 256, h = 1080, n = w * h * 4; ['air0', 'air1', 'airD'].forEach((k, i) => { const t = new THREE.DataTexture(b.slice(i * n, i * n + n), w, h); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U[k].value = t; });
  const N = 256, d = new Uint8Array(N * N * 4), P = []; let s = 7; const R = () => (s = s * 48271 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) P.push([R() * N, R() * N]); // light rippling on the bottom of a pool
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 1e9, c = 1e9; for (const p of P) { let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy); const q = dx * dx + dy * dy; if (q < a) { c = a; a = q; } else if (q < c) c = q; } const e = Math.sqrt(c) - Math.sqrt(a), v = Math.pow(Math.max(0, 1 - e / 7), 2.2) * 255; d.set([v, Math.min(255, Math.sqrt(a) * 9), 0, 255], (y * N + x) * 4); }
  const c = new THREE.DataTexture(d, N, N); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.minFilter = THREE.LinearMipmapLinearFilter; c.magFilter = THREE.LinearFilter; c.generateMipmaps = true; c.needsUpdate = true; U.caust.value = c;
}
export function makeLevels(W) { const d = new Float32Array(COLS * ROWS), t = new THREE.DataTexture(d, COLS, ROWS, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; U.levelT.value = t; const near = new Uint8Array(COLS * ROWS); for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { let b = W.wet[r * COLS + c]; if (!b) for (let y = -1; y <= 1 && !b; y++) for (let x = -1; x <= 1 && !b; x++) if (c + x >= 0 && c + x < COLS && r + y >= 0 && r + y < ROWS && [1, 10].includes(W.tile[r * COLS + c])) b = W.wet[(r + y) * COLS + c + x]; near[r * COLS + c] = b; }
  let last = ''; return () => { const k = W.bodies.map(b => b ? (b.now ?? b.hi).toFixed(2) : '').join(); if (k == last) return; last = k; for (let i = 0; i < d.length; i++) { const b = near[i]; d[i] = b ? (W.bodies[b].now ?? W.bodies[b].hi) : -9999; } t.needsUpdate = true; }; }
export const PARS = /* glsl */`
uniform sampler2D air0, air1, airD, levelT, caust; uniform float uDet, uTime, uHazeK, uMir, uBright, uDim; uniform vec3 uFill, uHaze, uWaterC, uHero; uniform vec4 uEcho;
vec2 airUV(vec3 w){ float x = uMir > .5 ? 128. - w.x : w.x; return vec2(x / 128., -w.y / 540.); }
vec3 airAt(vec3 w){ vec2 u = airUV(w); vec3 a = texture2D(air0, u).rgb, b = texture2D(air1, u).rgb; a *= a; b *= b; return mix(a, b, clamp(-w.z / 3.2, 0., 1.)) * 16.; }
vec3 airDir(vec3 w){ vec3 d = texture2D(airD, airUV(w)).rgb * 2. - 1.; if (uMir > .5) d.x = -d.x; return normalize(d + vec3(0., .001, 0.)); }
float waterY(vec3 w){ return texelFetch(levelT, ivec2(clamp(w.x, 0., 127.9), clamp(-w.y, 0., 539.9)), 0).r; }
float ripple(vec3 w){ vec2 p = w.xz * .16 + vec2(w.y * .05, w.y * .03); return texture2D(caust, p + uTime * vec2(.013, .009)).r * texture2D(caust, p * 1.27 - uTime * vec2(.011, .014)).r; }
vec3 echoGlow(vec3 w){ float d = distance(w.xy, uEcho.xy); float r = uEcho.z; if (r < 0.) return vec3(0.); return vec3(.42, .62, 1.) * uEcho.w * (exp(-abs(d - r) * .9) * 1.6 + step(d, r) * .35 * exp(-(r - d) * .12)); }
vec3 seeThrough(vec3 c, vec3 w){ // water first, then the haze of a deep room
  float wy = waterY(w); if (w.y < wy) { float d = wy - w.y; vec3 t = exp(-vec3(.30, .075, .06) * (d * .55 + max(0., -w.z) * .35 + .3)); c = c * t + uWaterC * (1. - t.r) * (.10 + .55 * dot(airAt(vec3(w.x, wy + .6, w.z)), vec3(.33))); }
  float k = 1. - exp(-max(0., -w.z - 1.6) * uHazeK); vec3 h = uHaze * (.25 + 1.1 * airAt(vec3(w.xy, -3.2))); return mix(c, h, k); }
`;
// every ordinary material: light from the baked air, water, haze
export function lit(m, o = {}) {
  const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { old && old.call(m, s, r); Object.assign(s.uniforms, U, o.uniforms || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${o.vPars || ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vert || ''}`).replace('#include <project_vertex>', `#include <project_vertex>\n{ vec4 q = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n q = instanceMatrix * q;\n#endif\n vW = (modelMatrix * q).xyz; }\n${o.vertEnd || ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;\n${PARS}\n${o.pars || ''}`).replace('#include <color_fragment>', `#include <color_fragment>\n${o.color || ''}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.rough || ''}`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.normal || ''}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n{ vec3 aL = ${o.light || 'airAt(vW)'} * uBright + echoGlow(vW); vec3 aD = normalize((viewMatrix * vec4(airDir(vW), 0.)).xyz); float nd = dot(normal, aD); vec3 up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz;
        float w = waterY(vW); if (vW.y < w) aL += aL * ripple(vW) * 5. * exp(-(w - vW.y) * .22);
        reflectedLight.indirectDiffuse += aL * (.42 + .75 * max(nd, 0.) + .16 * dot(normal, up)) * material.diffuseColor * ${o.gain || '1.'};
        vec3 hv = normalize(aD + geometryViewDir); float a2 = max(material.roughness * material.roughness, .02); a2 *= a2; float nh = max(dot(normal, hv), 0.), q = nh * nh * (a2 - 1.) + 1.; reflectedLight.indirectSpecular += aL * material.specularColor * min(a2 / (q * q) * .25, 6.) * step(0., nd + .1);
        ${o.extra || ''} }`)
      .replace('#include <opaque_fragment>', `outgoingLight = seeThrough(outgoingLight, vW);\n${o.end || ''}\n#include <opaque_fragment>`); m.userData.shader = s; }; const k = m.customProgramCacheKey; m.customProgramCacheKey = () => (o.key || 'lit') + JSON.stringify([o.vert, o.color, o.normal, o.rough, o.extra, o.end, o.light, o.gain, o.vertEnd].map(v => v ? v.length : 0)) + (old ? old.toString().length : ''); return m; }
