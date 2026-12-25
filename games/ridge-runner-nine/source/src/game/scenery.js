// Scenery kits: one terrain and one set of reusable pieces for each of the five places.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { T } from '../data/tuning.js';
import { ZONES, LOOKS } from '../data/zones.js';
import { groundAt, rng } from './sim.js';
import { makeNoise, pbrSet } from './textures.js';
import { Builder, box, cyl, sph, cone, tor, ico, lathe, COL, materials, sheepGeometry } from './models.js';

const W = T.worldW, PI = Math.PI, H = PI / 2;
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const LANDMARK_X = W * 0.37;

export function terrainFn(zi) {
  const n = makeNoise(4100 + zi * 17), id = ZONES[zi].id, base = ZONES[zi].ground.base;
  return (x, z) => {
    const lane = groundAt(zi, x), u = (((x / W) % 1) + 1) % 1;
    if (z > 3) return lane - (z - 3) * 0.32 + (n(u, z / 50, 3, 3) - 0.5) * 0.5;
    const d = -z - 3; if (d <= 0) return lane;
    const t = Math.min(1, d / 230), near = lane + (base - lane) * ss(0, 40, d);
    switch (id) {
      case 'salt': return near + (n(u, d / 90, 3, 3) - 0.5) * 0.6 * ss(0, 20, d) + ss(0.5, 1.0, t) * (10 + 85 * Math.pow(n(u, d / 400, 0, 6), 1.5));
      case 'canyon': { const h = n(u, d / 260, 0, 5), terr = (Math.floor(h * 7) + ss(0.75, 1, (h * 7) % 1)) / 7; return near + ss(0.01, 0.16, t) * (terr * (26 + 60 * t) - 4) + (n(u, d / 40, 3, 3) - 0.5) * 1.5 * ss(0, 15, d); }
      case 'valley': return near + ss(0, 0.25, t) * 15 * (n(u, d / 200, 0, 4) - 0.25) + ss(0.3, 1, t) * 95 * Math.pow(n(u, d / 520, 0, 5), 1.3);
      case 'snow': return near + ss(0.05, 0.75, t) * 125 * Math.pow(n(u, d / 300, 0, 6), 1.35) + (n(u, d / 30, 3, 3) - 0.5) * 2 * ss(0, 10, d);
      default: return near + Math.pow(d / 9, 2) * 1.2 + (n(u, d / 30, 2, 4) - 0.5) * 3 * ss(0, 6, d);
    }
  };
}
function zRows(far) { const r = [30, 21, 14, 9.5, 6.5, 4.5, 3, 1.5, 0, -1.5, -3]; let d = 1.6, z = -3; while (z > -far) { z -= d; d *= 1.085; r.push(z); } return r; }

function terrainMesh(zi, hf, texSize) {
  const id = ZONES[zi].id, look = LOOKS[id], rows = zRows(id === 'hive' ? 26 : 270), nx = 360, nr = rows.length;
  const pos = new Float32Array((nx + 1) * nr * 3), uv = new Float32Array((nx + 1) * nr * 2), col = new Float32Array((nx + 1) * nr * 3);
  const c0 = new THREE.Color(look.ground[0]), c1 = new THREE.Color(look.ground[1]), c2 = new THREE.Color(look.ground[2]), tmp = new THREE.Color(), n = makeNoise(77 + zi);
  for (let j = 0; j < nr; j++) for (let i = 0; i <= nx; i++) {
    const x = i * W / nx, z = rows[j], y = hf(x, z), k = j * (nx + 1) + i;
    pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; const us = id === 'valley' ? 9 : 4; uv[k * 2] = x / us; uv[k * 2 + 1] = z / us;
    const slope = Math.abs(hf(x + 1.5, z) - hf(x - 1.5, z)) / 3 + Math.abs(hf(x, z - 1.5) - hf(x, z + 1.5)) / 3, v = n(i / nx, (z + 300) / 200, 1, 4);
    tmp.copy(c0).lerp(c1, ss(0.3, 0.75, v));
    if (id === 'canyon') { const band = 0.5 + 0.5 * Math.sin(y * 0.9 + v * 3); tmp.lerp(c2, band * 0.6); }
    else if (id === 'snow') tmp.lerp(c2, ss(0.55, 1.1, slope));
    else if (id === 'valley') { tmp.lerp(c2, ss(0.6, 1.2, slope)); if (y > 55) tmp.lerp(new THREE.Color(0x8d99a2), ss(55, 80, y)); }
    else if (id === 'salt') { if (y > 12) tmp.lerp(new THREE.Color(0x8a7f8f), ss(12, 40, y)); }
    else tmp.lerp(c2, ss(0.5, 1, v) * 0.5);
    col[k * 3] = tmp.r; col[k * 3 + 1] = tmp.g; col[k * 3 + 2] = tmp.b;
  }
  const idx = []; for (let j = 0; j < nr - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const nrm = g.attributes.normal; for (let j = 0; j < nr; j++) { const a = j * (nx + 1), b = a + nx; for (const f of ['X', 'Y', 'Z']) { const m = (nrm['get' + f](a) + nrm['get' + f](b)) / 2; nrm['set' + f](a, m); nrm['set' + f](b, m); } }
  const kind = { salt: 'salt', canyon: 'rock', valley: 'soil', snow: 'snow', hive: 'cave' }[id], tex = pbrSet(kind, texSize, zi + 1, kind === 'snow' ? 1.2 : 2.4);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: tex.map, normalMap: tex.normalMap, roughnessMap: tex.roughnessMap, roughness: 1, metalness: 0, envMapIntensity: id === 'hive' ? 2.5 : 1 });
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = id === 'canyon' || id === 'snow'; return m;
}

function scatter(group, geom, mat, n, place, R, opts = {}) {
  const im = new THREE.InstancedMesh(geom, mat, n), d = new THREE.Object3D(); let c = 0;
  for (let i = 0; i < n; i++) { const p = place(i, R); if (!p) continue; d.position.set(p.x, p.y, p.z); d.rotation.set(p.rx || 0, p.ry === undefined ? R() * PI * 2 : p.ry, p.rz || 0); const s = p.s || 1; d.scale.set(p.sx || s, p.sy || s, p.sz || s); d.updateMatrix(); im.setMatrixAt(c, d.matrix); if (p.c) im.setColorAt(c, p.c); c++; }
  im.count = c; im.castShadow = opts.shadow !== false; im.receiveShadow = !!opts.receive; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; group.add(im); return im;
}
function scatterModel(group, b, mats, n, place, R, opts) { const seed = Math.floor(R() * 1e9); const P = []; for (let i = 0; i < n; i++) { const p = place(i, R); if (p && p.ry === undefined) p.ry = R() * PI * 2; P.push(p); } for (const k in b.s) scatter(group, mergeGeometries(b.s[k]), mats[k], n, i => P[i], rng(seed), opts); }
const rockGeo = (r, seed) => {
  let g = ico(r, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g); const p = g.attributes.position, R = rng(seed), n = makeNoise(seed + 3), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, a = Math.atan2(z, x) / (PI * 2) + 0.5, b = Math.acos(Math.max(-1, Math.min(1, y))) / PI, s = 0.7 + 0.6 * n(a, b, 0, 3); p.setXYZ(i, x * r * s, y * r * s * 0.82, z * r * s); uv[i * 2] = a * 2; uv[i * 2 + 1] = b; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g.toNonIndexed();
};

export function buildScenery(zi, quality) {
  const id = ZONES[zi].id, look = LOOKS[id], hf = terrainFn(zi), R = rng(900 + zi * 31), g = new THREE.Group(), M = materials(), texSize = quality.tex, dens = quality.props;
  g.add(terrainMesh(zi, hf, texSize));
  const rockT = pbrSet('rock', Math.min(1024, texSize), 9), barkT = pbrSet('bark', 512, 4), feltT = pbrSet('felt', 512, 5);
  const rock = (c, r = 0.95) => new THREE.MeshStandardMaterial({ color: c, map: rockT.map, normalMap: rockT.normalMap, roughnessMap: rockT.roughnessMap, roughness: r });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a48, map: barkT.map, normalMap: barkT.normalMap, roughness: 0.95 });
  const felt = new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: feltT.normalMap, roughness: 1 }); const mats = Object.assign({}, M, { paint: felt, plush: felt });
  const on = (x, z, dy = 0) => ({ x, y: hf(x, z) + dy, z });
  const rx = () => R() * W, anim = [];
  const homes = []; for (let i = 0; i < 10; i++) homes.push((i + 0.5) * W / 10);
  // shepherd homes (felt yurts) appear in every outdoor place
  if (id !== 'hive') {
    const b = new Builder(); const wall = { salt: 0xf2ece0, canyon: 0xe8d2b0, valley: 0xf0ead8, snow: 0xd8dce4 }[id];
    b.add('paint', cyl(2.2, 2.2, 1.7, 18), wall, [0, 0.85, 0]); b.add('paint', cone(2.5, 1.3, 18), wall, [0, 2.3, 0]); b.add('paint', tor(2.22, 0.09, 6, 24), COL.ember, [0, 1.55, 0], [H, 0, 0]); b.add('paint', tor(2.22, 0.07, 6, 24), COL.pine, [0, 0.5, 0], [H, 0, 0]);
    b.add('paint', box(0.9, 1.3, 0.12), 0x6b4a2c, [0, 0.65, 2.18]); b.add('paint', cyl(0.3, 0.3, 0.3, 8), 0x3a3230, [0, 3.0, 0]);
    scatterModel(g, b, mats, homes.length, i => Object.assign(on(homes[i] + 4, -7.5), { ry: 0.3 * Math.sin(i * 3) }), R, { receive: true });
    const post = cyl(0.07, 0.09, 1.2, 6); scatter(g, post, wood, Math.floor(260 * dens), i => { const x = (i * 2.77) % W; if (Math.sin(x * 0.035) < -0.2) return null; return Object.assign(on(x, -3.6), { s: 1, sy: 0.8 + R() * 0.3, rz: (R() - 0.5) * 0.15 }); }, R);
  }
  if (id === 'salt') {
    const salt = pbrSet('salt', texSize, 1), mound = new THREE.MeshStandardMaterial({ color: 0xffffff, map: salt.map, normalMap: salt.normalMap, roughness: 0.85 });
    scatter(g, cone(1.6, 1.5, 12), mound, Math.floor(110 * dens), i => { const row = i % 5, x = (Math.floor(i / 5) * 37 + row * 3.4 + 20) % W; return Object.assign(on(x, -9 - row * 0.6 - (Math.floor(i / 5) % 3) * 9, 0.6), { s: 0.7 + R() * 0.6 }); }, R, { receive: true });
    const pool = new THREE.MeshStandardMaterial({ color: 0x8fc2d6, roughness: 0.03, metalness: 0.0, envMapIntensity: 1.6 });
    scatter(g, cyl(1, 1, 0.04, 28), pool, 16, i => { const x = (i * 47 + 13) % W, z = -14 - R() * 46; return { x, y: hf(x, z) + 0.05, z, sx: 6 + R() * 10, sz: 3 + R() * 5, sy: 1, ry: 0 }; }, R, { shadow: false, receive: true });
    scatter(g, rockGeo(0.5, 3), rock(0x6f7a52), Math.floor(160 * dens), () => { const x = rx(), z = R() < 0.25 ? 1.5 + R() * 3 : -4 - R() * 40; return Object.assign(on(x, z, 0.15), { s: 0.4 + R() * 0.8 }); }, R);
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(rockGeo(0.55 - i * 0.08, 20 + i), rock(0xb8b0a2)); m.position.copy(on(LANDMARK_X, -2.6, 0.3 + i * 0.5)); m.castShadow = true; g.add(m); }
  } else if (id === 'canyon') {
    const red = rock(0xc86a40), hood = lathe([[1.0, 0], [0.8, 0.25], [0.95, 0.45], [0.6, 0.62], [0.85, 0.78], [1.2, 0.86], [1.1, 1.0], [0, 1.0]], 10);
    scatter(g, hood, red, Math.floor(90 * dens), () => { const x = rx(), z = -8 - R() * R() * 110; return Object.assign(on(x, z, -0.5), { sx: 1.5 + R() * 2.5, sz: 1.5 + R() * 2.5, sy: 6 + R() * 20 }); }, R, { receive: true });
    scatter(g, rockGeo(1, 5), red, Math.floor(260 * dens), () => { const x = rx(), front = R() < 0.2, z = front ? 1.5 + R() * 3.5 : -4 - R() * 60; return Object.assign(on(x, z, 0.1), { s: front ? 0.25 + R() * 0.4 : 0.5 + R() * 2.2 }); }, R, { receive: true });
    const b = new Builder(); b.add('paint', cyl(0.12, 0.2, 2.6, 6), 0x5a4636, [0, 1.3, 0]); b.add('paint', cyl(0.05, 0.1, 1.5, 5), 0x5a4636, [0.4, 2.3, 0], [0, 0, -0.8]); b.add('paint', cyl(0.04, 0.08, 1.2, 5), 0x5a4636, [-0.35, 2.0, 0.1], [0.2, 0, 0.9]);
    scatterModel(g, b, mats, Math.floor(50 * dens), () => Object.assign(on(rx(), -4.5 - R() * 30), { s: 0.8 + R() * 0.7 }), R);
    scatter(g, ico(0.35, 0), new THREE.MeshStandardMaterial({ color: 0x8c8a4a, roughness: 1 }), Math.floor(200 * dens), () => { const x = rx(), z = R() < 0.3 ? 1.5 + R() * 3 : -4 - R() * 30; return Object.assign(on(x, z, 0.2), { s: 0.6 + R() * 1.2, sy: 0.5 }); }, R);
    const arch = new THREE.Mesh(tor(5, 1.2, 8, 18, PI), red); arch.position.copy(on(LANDMARK_X, -3.2, -0.6)); arch.castShadow = true; g.add(arch);
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(ico(0.6, 1), new THREE.MeshStandardMaterial({ color: 0xa08a5a, roughness: 1, wireframe: true })); m.userData.anim = { type: 'tumble', x: R() * W, z: -2.5 - R() * 6, sp: 2 + R() * 3 }; g.add(m); }
  } else if (id === 'valley') {
    const blade = new THREE.BufferGeometry(), bp = [], bc = [], bn = []; for (let k = 0; k < 4; k++) { const a = k * 0.8, c = Math.cos(a), s = Math.sin(a), w = 0.07, lean = 0.12; bp.push(-w * c, 0, -w * s, w * c, 0, w * s, lean * s, 0.55, lean * c); bc.push(0.16, 0.3, 0.08, 0.16, 0.3, 0.08, 0.55, 0.78, 0.25); for (let q = 0; q < 3; q++) bn.push(0, 1, 0); }
    blade.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); blade.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3)); blade.setAttribute('normal', new THREE.Float32BufferAttribute(bn, 3));
    const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }); gm.userData.time = { value: 0 };
    gm.onBeforeCompile = sh => { sh.uniforms.uTime = gm.userData.time; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wp = instanceMatrix * vec4(position,1.0); float sw = sin(uTime*1.8 + wp.x*0.35 + wp.z*0.5) * 0.18 + sin(uTime*3.1 + wp.x*1.3)*0.05; transformed.x += sw * position.y * 1.6;'); };
    anim.push({ type: 'time', u: gm.userData.time });
    scatter(g, blade, gm, Math.floor(14000 * dens), () => { const x = rx(), z = R() < 0.3 ? 0.8 + R() * 5 : -1 - R() * R() * 42; return Object.assign(on(x, z), { s: 0.7 + R() * 1.1, sy: 0.6 + R() * 1.4, c: new THREE.Color().setHSL(0.24 + R() * 0.08, 0.5, 0.45 + R() * 0.2) }); }, R, { shadow: false, receive: true });
    const tb = new Builder(); tb.add('paint', cyl(0.25, 0.42, 3.4, 8), 0x5c4630, [0, 1.7, 0]); const leaf = [[0, 4.4, 0, 2.0], [1.2, 3.7, 0.4, 1.5], [-1.1, 3.9, -0.3, 1.6], [0.2, 3.5, -1.0, 1.4], [-0.3, 5.3, 0.3, 1.3]]; for (const [x, y, z, r] of leaf) tb.add('plush', rockGeo(r, x * 10 + 50), 0x3f7a2a, [x, y, z]);
    scatterModel(g, tb, Object.assign({}, mats, { plush: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }) }), Math.floor(90 * dens), () => { const x = rx(), z = -6 - R() * R() * 90; return Object.assign(on(x, z, -0.1), { s: 0.8 + R() * 0.9 }); }, R, { receive: true });
    scatter(g, box(1.6, 0.8, 0.5), rock(0x9a968c), Math.floor(160 * dens), i => { const x = (i * 1.55 + (Math.floor(i / 40) * 90)) % W; return Object.assign(on(x, -4.4, 0.3), { ry: (R() - 0.5) * 0.2, sy: 0.8 + R() * 0.5 }); }, R, { receive: true });
    scatter(g, ico(0.09, 0), new THREE.MeshStandardMaterial({ roughness: 0.6 }), Math.floor(500 * dens), () => { const x = rx(), z = R() < 0.4 ? 1 + R() * 4 : -1 - R() * 14; return Object.assign(on(x, z, 0.35), { c: new THREE.Color([0xfff2a0, 0xf58a72, 0xffffff, 0xc9a0ff][Math.floor(R() * 4)]) }); }, R, { shadow: false });
    for (let i = 0; i < 6; i++) { const b = new Builder(); for (let k = 0; k < 4; k++) b.add('paint', cyl(0.07, 0.1, 7.2, 5), 0x6b5a48, [Math.cos(k * H + 0.78) * 0.7, 3.5, Math.sin(k * H + 0.78) * 0.7], [Math.sin(k * H + 0.78) * 0.12, 0, -Math.cos(k * H + 0.78) * 0.12]); const tw = b.build(); tw.children.forEach(c => c.material = wood); tw.position.copy(on((i + 0.3) * W / 6, -9)); g.add(tw);
      const rb = new Builder(); for (let k = 0; k < 10; k++) rb.add('metal', box(0.35, 1.5, 0.03), 0xb8bcc0, [Math.cos(k * 0.628 + H) * 0.95, Math.sin(k * 0.628 + H) * 0.95, 0], [0.3, 0, k * 0.628]); const rot = rb.build(); rot.position.copy(tw.position).add(new THREE.Vector3(0, 7.2, 0.9)); rot.userData.anim = { type: 'spin', sp: 1.4 + i * 0.2 }; g.add(rot); }
    const bell = new Builder(); bell.add('paint', cyl(0.4, 0.6, 5, 8), 0x4a3828, [0, 2.5, 0]); bell.add('paint', cyl(0.15, 0.25, 3, 6), 0x4a3828, [1.2, 4.6, 0], [0, 0, -1.1]); bell.add('metal', lathe([[0, 0.5], [0.2, 0.45], [0.3, 0.1], [0.42, 0]], 12), 0xd9a514, [2.3, 4.3, 0]); const bt = bell.build(); bt.position.copy(on(LANDMARK_X, -2.8)); g.add(bt);
    // the drone net strung over the valley
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d'); cx.strokeStyle = '#ffb23a'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(128, 128); cx.moveTo(128, 0); cx.lineTo(0, 128); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(64, 64, 7, 0, 7); cx.fill();
    const nt = new THREE.CanvasTexture(cv); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(W / 2.5, 6);
    const net = new THREE.Mesh(new THREE.PlaneGeometry(W, 15).rotateX(H).translate(W / 2, ZONES[zi].ceil + 0.9, -1), new THREE.MeshBasicMaterial({ map: nt, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, color: new THREE.Color(1.6, 1.3, 0.9) })); g.add(net);
  } else if (id === 'snow') {
    const pb = new Builder(); pb.add('paint', cyl(0.18, 0.3, 2.2, 7), 0x4a3828, [0, 1.1, 0]); for (let k = 0; k < 4; k++) { pb.add('plush', cone(1.7 - k * 0.36, 1.9, 9), 0x24452e, [0, 2.2 + k * 1.15, 0]); pb.add('plush', cone(1.2 - k * 0.26, 0.9, 9), 0xf4f8fc, [0, 2.95 + k * 1.15, 0]); }
    scatterModel(g, pb, Object.assign({}, mats, { plush: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }) }), Math.floor(220 * dens), () => { const x = rx(), z = -5.5 - R() * R() * 110; const y = hf(x, z); if (y > 70) return null; return { x, y: y - 0.2, z, s: 0.7 + R() * 0.9 }; }, R, { receive: true });
    scatter(g, rockGeo(1, 8), rock(0x5b6068, 0.8), Math.floor(180 * dens), () => { const x = rx(), front = R() < 0.2, z = front ? 1.5 + R() * 3 : -4 - R() * 70; return Object.assign(on(x, z, 0.1), { s: front ? 0.2 + R() * 0.4 : 0.5 + R() * 2.4 }); }, R, { receive: true });
    const fl = [0xf0643c, 0xf5f5f0, 0x2a7de1, 0xffc93a, 0x2e9e5b];
    for (let i = 0; i < 7; i++) { const x0 = LANDMARK_X - 30 + i * 10; for (const dx of [0, 9]) { const p = new THREE.Mesh(cyl(0.06, 0.08, 4.2, 6), wood); p.position.copy(on(x0 + dx, -3.2, 2.1)); p.castShadow = true; g.add(p); }
      for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.65).translate(0, -0.33, 0), new THREE.MeshStandardMaterial({ color: fl[k % 5], side: THREE.DoubleSide, roughness: 0.9 })); const u = (k + 0.5) / 8; f.position.set(x0 + u * 9, hf(x0 + u * 9, -3.2) + 4.1 - Math.sin(u * PI) * 0.8, -3.2); f.userData.anim = { type: 'flag', ph: k + i }; g.add(f); } }
  } else {
    const wet = rock(0x3a3836, 0.3), cells = Math.floor(W / 2.6);
    scatter(g, cyl(1, 1.4, 1, 10), wet, Math.floor(70 * dens), () => { const x = rx(), z = -7 - R() * 12; return { x, y: hf(x, z) + 14, z, sx: 1.4 + R() * 2.2, sz: 1.4 + R() * 2.2, sy: 30 }; }, R, { receive: true });
    scatter(g, cone(0.7, 4, 7), wet, Math.floor(260 * dens), () => { const x = rx(), z = 3 - R() * 20; return { x, y: ZONES[zi].ceil + 3.2 + R() * 1.5, z, rx: PI, s: 0.5 + R() * 1.4, sy: 0.6 + R() * 1.8 }; }, R, { shadow: false });
    scatter(g, cone(0.7, 3, 7), wet, Math.floor(160 * dens), () => { const x = rx(), front = R() < 0.25, z = front ? 2 + R() * 3 : -4 - R() * 14; return Object.assign(on(x, z, 0.6), { s: front ? 0.3 + R() * 0.4 : 0.5 + R() * 1.3, ry: 0 }); }, R, { receive: true });
    const hex = cyl(1.35, 1.35, 1.2, 6).rotateX(H), cellM = new THREE.MeshStandardMaterial({ color: 0x4a3c22, roughness: 0.35, metalness: 0.6 }), glowM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb23a).multiplyScalar(2.2), toneMapped: false });
    const cellAt = (i, lit) => { const cxi = i % cells, row = Math.floor(i / cells), isLit = ((cxi * 7 + row * 13) % 11) === 0; if (isLit !== lit) return null; if (Math.abs(cxi * 2.6 - LANDMARK_X) < 3 && row === 4) return lit ? null : { x: cxi * 2.6, y: 2 + row * 2.3, z: -21.5, ry: 0, s: 2.2 }; return { x: cxi * 2.6 + (row % 2) * 1.3, y: 2 + row * 2.3, z: -22 + ((cxi * 3 + row) % 5) * 0.3, ry: 0, rz: H / 3 * 0 }; };
    scatter(g, hex, cellM, cells * 11, i => cellAt(i, false), R, { shadow: false }); scatter(g, hex, glowM, cells * 11, i => cellAt(i, true), R, { shadow: false });
    const lamp = sph(0.35, 10, 8); scatter(g, lamp, glowM, 24, i => ({ x: i * 30 + 15, y: ZONES[zi].ceil - 2.5 - (i % 3), z: -4, ry: 0 }), R, { shadow: false }); scatter(g, cyl(0.03, 0.03, 8, 4), cellM, 24, i => ({ x: i * 30 + 15, y: ZONES[zi].ceil + 1.5 - (i % 3), z: -4, ry: 0 }), R, { shadow: false });
    // cave ceiling
    const cg = new THREE.PlaneGeometry(W, 40, 180, 12).rotateX(H), cp = cg.attributes.position, n = makeNoise(555); for (let i = 0; i < cp.count; i++) { const x = cp.getX(i) + W / 2, z = cp.getZ(i) - 6; cp.setXYZ(i, x, ZONES[zi].ceil + 3.4 + (n(x / W, (z + 40) / 80, 2, 4) - 0.5) * 4 - Math.pow(Math.max(0, -z - 6) / 9, 2) * 1.5, z); } cg.computeVertexNormals();
    const cm = new THREE.Mesh(cg, wet); g.add(cm);
  }
  // the wool flock near each home
  const sheepHomes = id === 'hive' ? [] : homes;
  const sheep = new THREE.InstancedMesh(sheepGeometry(), M.plush, sheepHomes.length * 3); sheep.castShadow = true; sheep.frustumCulled = false; sheep.userData.anim = { type: 'sheep', homes: sheepHomes, hf }; g.add(sheep);
  return { group: g, hf, anim, look };
}
