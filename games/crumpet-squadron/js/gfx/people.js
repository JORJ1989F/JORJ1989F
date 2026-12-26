// Crumpet Squadron. Produced by Jack Orville Rose Jr. The sculpted cast: loading, faces, eyes that look about, portraits.
import * as THREE from 'three';
const cache = {}, base = new URL('../../models/', import.meta.url).href;
export async function loadBin(name) {
  if (cache[name]) return cache[name];
  return cache[name] = (async () => {
    const r = await fetch(base + name + '.bin'); if (!r.ok) throw new Error('missing model ' + name);
    const buf = await r.arrayBuffer(), hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
    let o = 4 + hl; const n = h.nv, q = new Int16Array(buf, o, n * 4); o += n * 8; const nr = new Int8Array(buf, o, n * 4); o += n * 4; const c = new Uint8Array(buf, o, n * 8); o += n * 8;
    const ix = h.small ? new Uint16Array(buf, o, h.ni) : new Uint32Array(buf, o, h.ni), p = new Float32Array(n * 3), nn = new Float32Array(n * 3), col = new Float32Array(n * 3), s = new Float32Array(n * 3), k = h.e / 32767, t = new THREE.Color();
    for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { p[i * 3 + j] = q[i * 4 + j] * k + h.c[j]; nn[i * 3 + j] = nr[i * 4 + j] / 127; } t.setRGB(c[i * 8] / 255, c[i * 8 + 1] / 255, c[i * 8 + 2] / 255, THREE.SRGBColorSpace); col[i * 3] = t.r; col[i * 3 + 1] = t.g; col[i * 3 + 2] = t.b; s[i * 3] = c[i * 8 + 3] / 255; s[i * 3 + 1] = c[i * 8 + 4] / 255; s[i * 3 + 2] = c[i * 8 + 5] / 255; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('surf', new THREE.BufferAttribute(s, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.userData = h.meta || {}; return g;
  })();
}
// Cloth with a roughness of one is plush: it gets a nap, and up close a coat of real fuzz grown in shells.
const PLUSH = `float ph(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ph(i),ph(i+vec3(1,0,0)),f.x),mix(ph(i+vec3(0,1,0)),ph(i+vec3(1,1,0)),f.x),f.y),mix(mix(ph(i+vec3(0,0,1)),ph(i+vec3(1,0,1)),f.x),mix(ph(i+vec3(0,1,1)),ph(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const clay = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 });
clay.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 surf;varying vec3 vSurf,vOb;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf=surf;vOb=position;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSurf,vOb;' + PLUSH).replace('#include <color_fragment>', '#include <color_fragment>\nfloat plu=smoothstep(.985,.998,vSurf.x);float nap=pn(vOb*26.)*.5+pn(vOb*61.)*.35+pn(vOb*7.)*.3;diffuseColor.rgb*=mix(1.,.62+.62*nap,plu);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 g=vec3(pn(vOb*34.+3.),pn(vOb*34.+17.),pn(vOb*34.+31.))-.5;normal=normalize(normal+g*.7*plu);}').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vSurf.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vSurf.y;').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=vSurf.z;reflectedLight.directDiffuse*=.55+.45*vSurf.z;reflectedLight.indirectSpecular*=vSurf.z*(1.-plu);{float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);reflectedLight.indirectDiffuse+=plu*rm*diffuseColor.rgb*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*1.6;}');
};
clay.customProgramCacheKey = () => 'clay2';
const shellM = {}; function shell(i, n, len) { const k = [i, n, len].join(); if (shellM[k]) return shellM[k]; const h = i / n, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: THREE.FrontSide }); m.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 surf;varying vec3 vSurf,vOb;' + PLUSH).replace('#include <begin_vertex>', `vSurf=surf;vOb=position;float pl=step(.99,surf.x)*smoothstep(.5,.82,surf.z);vec3 cb=vec3(pn(position*3.1),pn(position*3.1+9.),pn(position*3.1+21.))-.5;vec3 transformed=position+normal*${(h * len).toFixed(4)}*pl+cb*${(h * h * len * 1.1).toFixed(4)}*pl;`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSurf,vOb;' + PLUSH).replace('#include <color_fragment>', `#include <color_fragment>\nif(vSurf.x<.99)discard;{vec3 q=vOb*46.;q.y*=.82;vec3 id=floor(q),f=fract(q)-.5;float r=ph(id);float d=dot(f,f);if(r<${(h * .92).toFixed(3)}||d>${(.2 * (1 - h * .72)).toFixed(3)}+.05)discard;float nap=pn(vOb*7.)*.3+pn(vOb*2.3)*.2;diffuseColor.rgb*=${(.62 + h * .62).toFixed(3)}+nap*.5+(r-.5)*.24;}`).replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=vSurf.z;reflectedLight.directDiffuse*=.55+.45*vSurf.z;reflectedLight.indirectSpecular*=0.;reflectedLight.directSpecular*=0.;{float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.2);reflectedLight.indirectDiffuse+=rm*diffuseColor.rgb*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*.9;}'); }; m.customProgramCacheKey = () => 'sh' + k; return shellM[k] = m; }
export function fuzz(geo, n, len = .1) { const g = new THREE.Group(); for (let i = 1; i <= n; i++) { const m = new THREE.Mesh(geo, shell(i, n, len)); m.receiveShadow = true; m.raycast = () => {}; g.add(m); } return g; }
const eyeTex = {};
function eyeMap(iris) { // a toy's glass eye: dark rim, coloured ring, big pupil
  if (eyeTex[iris]) return eyeTex[iris]; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#1a0f0a'; x.fillRect(0, 0, 512, 256); const C = new THREE.Color(iris), hex = q => '#' + q.getHexString(); x.save(); x.translate(256, 128); x.scale(1, 1);
  const disc = (r, f) => { x.fillStyle = f; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); }; disc(82, '#f3ead8'); disc(73, '#120a08'); const g = x.createRadialGradient(0, 14, 20, 0, 0, 70); g.addColorStop(0, hex(C.clone().lerp(new THREE.Color(0xffe8b0), .45))); g.addColorStop(.6, hex(C)); g.addColorStop(1, hex(C.clone().multiplyScalar(.45))); disc(68, g); for (let i = 0; i < 54; i++) { const a = i / 54 * 6.283; x.strokeStyle = i % 2 ? 'rgba(255,240,200,.2)' : 'rgba(30,10,0,.22)'; x.lineWidth = 2; x.beginPath(); x.moveTo(Math.cos(a) * 38, Math.sin(a) * 38); x.lineTo(Math.cos(a) * 66, Math.sin(a) * 66); x.stroke(); } disc(38, '#0a0606'); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return eyeTex[iris] = t;
}
const ball = new THREE.SphereGeometry(1, 40, 28), lidG = new THREE.SphereGeometry(1.07, 32, 12, 0, 6.2832, 0, 1.5);
export async function bust(name, coat = 5) {
  const g = await loadBin(name), m = g.userData, o = new THREE.Group(), b = new THREE.Mesh(g, clay); b.castShadow = b.receiveShadow = true; o.add(b); if (coat) o.add(fuzz(g, coat, coat > 9 ? .072 : .066)); o.userData.eyes = [];
  const em = new THREE.MeshStandardMaterial({ map: eyeMap(m.iris || 0x446688), roughness: .06, metalness: 0 }), lm = new THREE.MeshStandardMaterial({ color: new THREE.Color(m.skin || 0xe0b090).multiplyScalar(.82), roughness: 1 });
  for (const e of m.eyes || []) {
    const h = new THREE.Group(); h.position.set(e[0], e[1], e[2]); const s = Math.sign(e[2]); h.rotation.y = -s * .1; const ey = new THREE.Mesh(ball, em); ey.scale.setScalar(e[3]); ey.rotation.y = 0; const eh = new THREE.Group(); eh.add(ey); h.add(eh);
    const l = new THREE.Mesh(lidG, lm); l.scale.setScalar(e[3]); const open = m.lid ?? .25; l.rotation.set(s * (m.angry || 0) * 1.1, 0, .95 - open * 1.5); h.add(l); const l2 = new THREE.Mesh(lidG, lm); l2.scale.setScalar(e[3]); l2.rotation.z = Math.PI - .62; h.add(l2); l.userData.r = l.rotation.z; o.add(h); o.userData.eyes.push({ eh, l });
  }
  return o;
}
// a photographer's corner: one small renderer shared by every portrait
let R, S, C, spot;
function studio() {
  if (R) return; R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  S = new THREE.Scene(); C = new THREE.PerspectiveCamera(27, 1, .1, 50); S.add(new THREE.HemisphereLight(0xdfeaff, 0x7a5a44, 1.5)); spot = new THREE.DirectionalLight(0xfff0d8, 3.6); spot.position.set(5, 5, 4.5); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.radius = 5; spot.shadow.bias = -.002; spot.shadow.normalBias = .03; Object.assign(spot.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 }); S.add(spot); const r = new THREE.DirectionalLight(0x9cc4ff, 2.4); r.position.set(-5, 3, -4); S.add(r);
}
export async function portrait(name, w, h, o = {}) { // returns a 2D canvas
  studio(); const b = await bust(name, 18); S.add(b); b.rotation.y = -(o.turn ?? .45) - 0; R.setPixelRatio(1); R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); const d = o.dist ?? 9.6; C.position.set(d * .98, .55, o.side ?? 1.2); C.lookAt(-.05, o.y ?? .02, 0);
  b.userData.eyes.forEach(e => { e.eh.rotation.y = (o.look ?? .3); e.eh.rotation.z = o.up ?? 0; }); R.setClearColor(0, 0); R.render(S, C); S.remove(b);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (o.bg) { const g = x.createRadialGradient(w * .5, h * .42, h * .08, w * .5, h * .5, h * .85); g.addColorStop(0, o.bg[0]); g.addColorStop(1, o.bg[1]); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  x.drawImage(R.domElement, 0, 0);
  if (o.sepia) { const im = x.getImageData(0, 0, w, h), a = im.data; for (let i = 0; i < a.length; i += 4) { let l = (a[i] * .34 + a[i + 1] * .5 + a[i + 2] * .16) / 255; const n = (Math.random() - .5) * .05; l = Math.min(1, Math.max(0, (l - .5) * 1.12 + .52 + n)); a[i] = 26 + l * 222; a[i + 1] = 17 + l * 208; a[i + 2] = 10 + l * 178; a[i + 3] = 255; } x.putImageData(im, 0, 0); }
  return c;
}
