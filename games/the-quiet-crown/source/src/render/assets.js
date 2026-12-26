// The Quiet Crown. Produced by Jack Orville Rose Jr
// Loads everything from the app's own files. Nothing comes from the web.
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
export const BASE = new URL('./', document.baseURI).href;
let ktx, hdr, renderer; const texs = new Map(), props = new Map(), toys = new Map(); let propIndex, toyIndex, texMeta;
export async function initAssets(r) {
  renderer = r; ktx = new KTX2Loader().setTranscoderPath(BASE + 'basis/').setWorkerLimit(3).detectSupport(r); hdr = new HDRLoader();
  [propIndex, toyIndex, texMeta] = await Promise.all(['props/index.json', 'plush/index.json', 'tex/meta.json'].map((f) => fetch(BASE + 'assets/' + f).then((x) => x.json())));
}
export const aniso = () => Math.min(8, renderer.capabilities.getMaxAnisotropy());
export function tex(name) {
  if (texs.has(name)) return texs.get(name);
  const p = ktx.loadAsync(`${BASE}assets/tex/${name}.ktx2`).then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso(); t.colorSpace = name.endsWith('_c') ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; });
  texs.set(name, p); return p;
}
export const pair = (n) => Promise.all([tex(n + '_c'), tex(n + '_n')]);
export const meta = (n) => texMeta[n] || {};
export const loadHDR = (n) => hdr.loadAsync(`${BASE}assets/sky/${n}.hdr`).then((t) => { t.mapping = THREE.EquirectangularReflectionMapping; return t; });
export const loadImg = (n) => new THREE.TextureLoader().loadAsync(`${BASE}assets/${n}`).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso(); return t; });

// scanned props: geometry per variant and distance
export const variants = (n) => propIndex[n].vars.length;
export const sizeOf = (n, v = 0) => propIndex[n].vars[v].size;
export function prop(name) {
  if (props.has(name)) return props.get(name);
  const p = (async () => {
    const I = propIndex[name], buf = await fetch(`${BASE}assets/props/${name}.bin`).then((r) => r.arrayBuffer());
    const geo = (q) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buf, q.p[0], q.p[1]), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, q.n[0], q.n[1]), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(buf, q.u[0], q.u[1]), 2)); g.setIndex(new THREE.BufferAttribute(q.w === 2 ? new Uint16Array(buf, q.i[0], q.i[1]) : new Uint32Array(buf, q.i[0], q.i[1]), 1)); return g; };
    return { name, mats: I.mats, vars: I.vars.map((v) => ({ size: v.size, lods: v.lods.map((l) => l.map((q) => ({ mat: q.mat, geo: geo(q) }))) })) };
  })(); props.set(name, p); return p;
}
export function toyData(name) {
  if (toys.has(name)) return toys.get(name);
  const p = (async () => {
    const I = toyIndex[name]; if (!I) throw new Error('no toy ' + name); const b = await fetch(`${BASE}assets/plush/${name}.bin`).then((r) => r.arrayBuffer()), n = I.v, o = I.ofs, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b, o[0], n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(b, o[1], n * 4), 4, true)); g.setAttribute('paint', new THREE.BufferAttribute(new Uint8Array(b, o[2], n * 4), 4, true)); g.setAttribute('kindA', new THREE.BufferAttribute(new Uint8Array(b, o[3], n * 4), 4, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, o[4], n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, o[5], n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(I.w === 2 ? new Uint16Array(b, o[6], I.t * 3) : new Uint32Array(b, o[6], I.t * 3), 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3((I.box[0] + I.box[3]) / 2, (I.box[1] + I.box[4]) / 2, 0), Math.hypot(I.box[3] - I.box[0], I.box[4] - I.box[1], I.box[5] - I.box[2]) * 0.75); return { g, bones: I.bones, box: I.box };
  })(); toys.set(name, p); return p;
}
// photographed castle materials: colour, normal, and a third picture that packs shade, roughness and height
const surf = new Map(), img = new THREE.TextureLoader();
const loadT = (f, srgb) => img.loadAsync(BASE + 'assets/tex/' + f).then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; });
const TWO = new Set(['medieval_wood', 'old_planks_02', 'snow_02', 'riet_01', 'castle_wall_varriation', 'rooftile']);
export function surface(n) { if (surf.has(n)) return surf.get(n); const two = TWO.has(n), p = Promise.all([loadT(n + '_c.webp', true), loadT(n + (two ? '_n.webp' : '_n.jpg')), two ? null : loadT(n + '_p.jpg')]).then(([c, nn, q]) => ({ c, n: nn, p: q })); surf.set(n, p); return p; }
