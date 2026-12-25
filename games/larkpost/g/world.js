/* Builds every screen: ground, walls, plants, water, houses and furniture. Produced by Jack Orville Rose Jr. */
import { THREE, AIR, TAU, clamp, lerp, sstep, rng, hash, fbm, vnoise } from '../eng/base.js';
import { surf, plain, glow, tex, texReady } from '../eng/mats.js';
import { Build, mtx, inst } from '../eng/kit.js';
import { loadTrees, plant, terrain, grass, strew, PUSH } from '../eng/land.js';
import { Batch, need, loadSheet, ext, make } from '../eng/props3.js';
import { TH } from './themes.js';
import { layout } from './layout.js';
import { SET } from './sets.js';
import { purge } from './actor.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const U = .4;                     // one step of height, in metres
const V = (x, y, z) => new THREE.Vector3(x, y, z), VOID = -99, YAX = V(0, 1, 0);
let sheet = null; export const ready = () => sheet || (sheet = Promise.all([loadSheet(), loadTrees()]));

/* which furniture suits which place: along the walls, and free standing */
const DECO = {
  loft: { wall: ['bookcase', 'trunkbox', 'cratestack', 'shbooks', 'barrel', 'shboxes'], floor: ['rocker', 'table', 'globe'], rug: 'rug' },
  inn: { wall: ['fireplace', 'bookcase', 'barrel', 'shbottles', 'bench', 'clock', 'pic0'], floor: ['table', 'chair', 'armchair'], rug: 'rug' },
  post: { wall: ['shboxes', 'shbooks', 'bench', 'bigclock', 'cratestack', 'shboxes'], floor: ['podium', 'trunkbox'], rug: 'rugblue' },
  tube: { wall: ['pipes', 'barrel', 'pipes', 'cratestack', 'gearset', 'tubebig'], floor: ['crate', 'barrel'] },
  chute: { wall: ['tubebig', 'pipes', 'cratestack', 'crate'], floor: ['crate', 'cratestack'] },
  quilt: { wall: ['fireplace', 'bookcase', 'rugroll', 'armchair', 'shbooks', 'rugroll'], floor: ['rocker', 'table', 'chair'], rug: 'rug' },
  clock: { wall: ['bigclock', 'woodgear', 'armor', 'gearbig', 'bookcase', 'organpipes', 'gearset'], floor: ['candelabra', 'globe', 'armchair'], rug: 'rug' },
  theatre: { wall: ['costumerack', 'stagecurtain', 'screens', 'spot', 'trunkbox', 'stagecurtain'], floor: ['spot', 'drum', 'trunkbox'], rug: 'rug' },
  ship: { wall: ['barrel', 'cratestack', 'fishnet', 'cannonS', 'trunkbox', 'ropecoil', 'barrel'], floor: ['barrel', 'crate', 'ropecoil'] },
  index: { wall: ['stonecol', 'sarcoph', 'stonebroken', 'stonecol', 'shboxes', 'tomb0'], floor: ['stonebroken', 'candelabra'] },
  auction: { wall: ['pic0', 'candelabra', 'bookcase', 'pic1', 'trophy', 'armchair', 'pic2'], floor: ['cardtable', 'armchair', 'easel'], rug: 'rug' },
  office: { wall: ['shbooks', 'clock', 'shboxes', 'bench', 'bookcase', 'shboxes'], floor: ['table', 'chair', 'trunkbox'], rug: 'rugblue' },
  sorting: { wall: ['pipes', 'gearset', 'console', 'conveyor', 'shboxes', 'tubebig'], floor: ['cratestack', 'crate', 'robotarm'] }
};
const NOCOL = new Set(['flowersp', 'flowersy', 'flowersw', 'flowersr', 'reeds', 'lily', 'toadglow', 'rug', 'rugblue', 'shells', 'kelp', 'cloudpuff', 'pic0', 'pic1', 'pic2', 'clock', 'bunting', 'ropecoil', 'porthole', 'walltorch', 'coral0', 'coral1', 'coral3', 'grass']);

export class Room {
  constructor(spec, st) { this.spec = spec; this.st = st; this.th = TH[spec.t]; this.g = new THREE.Group(); this.cols = []; this.boxes = []; this.movers = []; this.ticks = []; this.lamps = []; this.R = rng(spec.seed || 1); this.need = new Set(); this.list = []; }
  /* ---------------------------------------------------------------- heights */
  cell(x, z) { const L = this.L; return x < 0 || z < 0 || x >= L.W || z >= L.D ? null : L.h[x + z * L.W]; }
  edge(x, z) {   // the land outside the playable grid
    const L = this.L, th = this.th, ix = clamp(x, 0, L.W - 1), iz = clamp(z, 0, L.D - 1); const base = L.h[ix + iz * L.W], out = Math.max(ix - x, iz - z, x - ix, z - iz), back = (x < 0 || z < 0) && x < L.W + 1 && z < L.D + 1;
    const e = th.edge || 'hedge'; if (base !== VOID && out <= 3 && L.off(Math.floor(x), Math.floor(z))) return base; if (e === 'drop' || e === 'cloud') return VOID;
    if (e === 'void') return back && out <= 5 ? Math.max(base, 0) + 5 + 5 * hash(x * 1.3, z * 2.1) + out : VOID;
    if (e === 'sea') return Math.max(-6, Math.min(base, 1) - out * .9); if (e === 'wax') return back && out > 1 ? 4 + out * 1.3 + 4 * hash(x, z) : -4;
    if (base === VOID) return VOID; const wet = L.w && L.w[ix + iz * L.W]; if (wet) return base; return back ? Math.max(base, 0) + Math.min(5, out * .55) * (.4 + fbm(x * .2 + 9, z * .2, 3)) * 1.6 : Math.min(base, 0) - out * .12;
  }
  raw(x, z) { const c = this.cell(x, z); const v = c === null ? this.edge(x, z) : c; return v === VOID ? -13 : v * U; }
  H(x, z) {      // the height of the ground at any point, in metres
    const n = this.th.land ? (this.th.soft ? .55 : .42) : 0; let X = x, Z = z; if (n) { X += (vnoise(x * 1.1 + 3, z * 1.1) - .5) * n; Z += (vnoise(x * 1.1, z * 1.1 + 7) - .5) * n; }
    X -= .5; Z -= .5; const i = Math.floor(X), j = Math.floor(Z), b = this.th.land ? (this.th.soft ? .32 : .15) : .02, f = sstep(.5 - b, .5 + b, X - i), g = sstep(.5 - b, .5 + b, Z - j); const a = this.raw(i, j), c = f > 0 ? this.raw(i + 1, j) : a, d = g > 0 ? this.raw(i, j + 1) : a, e = f > 0 && g > 0 ? this.raw(i + 1, j + 1) : f > 0 ? c : d;
    const bump = this.th.land && !this.th.soft ? (fbm(x * .5, z * .5, 2) - .5) * .12 : 0; return lerp(lerp(a, c, f), lerp(d, e, f), g) + bump;
  }
  ground(x, z, y = 99) { let h = this.H(x, z); if (h < -6) h = -99; this.on = null; for (const m of this.movers) { if (Math.abs(x - m.p.x) < m.w / 2 + .1 && Math.abs(z - m.p.z) < m.d / 2 + .1 && m.p.y <= y + .5 && m.p.y > h) { h = m.p.y; this.on = m; } } for (const b of this.boxes) if (b.top !== undefined && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.top <= y + .45 && b.top > h) h = b.top; return h; }
  wet(x, z) { const L = this.L; if (!L.w) return false; const i = Math.floor(x), j = Math.floor(z); return i >= 0 && j >= 0 && i < L.W && j < L.D && !!L.w[i + j * L.W]; }
  /* push a body out of trees, houses and furniture */
  solve(p, r) { for (const c of this.cols) { const dx = p.x - c[0], dz = p.z - c[1], q = r + c[2], d = dx * dx + dz * dz; if (d < q * q && d > 1e-6 && p.y < (c[3] ?? 9)) { const l = Math.sqrt(d); p.x = c[0] + dx / l * q; p.z = c[1] + dz / l * q; } }
    for (const b of this.boxes) { if (b.off || p.y > (b.top ?? 9) - .47) continue; const x = clamp(p.x, b.x0, b.x1), z = clamp(p.z, b.z0, b.z1); let dx = p.x - x, dz = p.z - z; const d = dx * dx + dz * dz; if (d < r * r) { if (d > 1e-8) { const l = Math.sqrt(d); p.x = x + dx / l * r; p.z = z + dz / l * r; } else { const a = [p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z], m = a.indexOf(Math.min(...a)); if (m === 0) p.x = b.x0 - r; else if (m === 1) p.x = b.x1 + r; else if (m === 2) p.z = b.z0 - r; else p.z = b.z1 + r; } } } }
  /* ---------------------------------------------------------------- furniture */
  doorAt(x, z, d) { const e = { side: 'door', x, z, to: d.to, door: 1, lock: d.lock }; this.L.exits.push(e); this.L.keep.push([x, z, 1.2]); this.used.push([x, z, 1.2]); }
  put(k, x, z, ry = 0, s = 1, o = {}) { this.need.add(k); this.list.push([k, x, z, ry, s, o]); return this; }
  spot(tries = 60, clear = .8) { const L = this.L; for (let i = 0; i < tries; i++) { const x = 1 + this.R() * (L.W - 2), z = 1 + this.R() * (L.D - 2), c = Math.floor(x) + Math.floor(z) * L.W; if (L.h[c] === VOID || L.p[c] || L.w && L.w[c]) continue; if (this.used.some(u => (u[0] - x) ** 2 + (u[1] - z) ** 2 < (u[2] + clear) ** 2)) continue; if (L.exits.some(e => (e.x - x) ** 2 + (e.z - z) ** 2 < 6)) continue; const h = L.h[c]; let ok = 1; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = this.cell(Math.floor(x) + a, Math.floor(z) + b); if (q !== null && q !== h) ok = 0; } if (!ok && clear > .5) continue; this.used.push([x, z, clear]); return [x, z]; } return null; }
  async build() {
    const { spec, th, st } = this; await ready(); const L = this.L = layout(spec, th); this.W = L.W; this.D = L.D; this.exits = L.exits; this.used = L.keep.map(k => [k[0], k[1], k[2] || 1]);
    this.B = new Build(); this.batch = new Batch();
    this.sets = () => { for (const d of L.decor) { const f = SET[d[0]]; if (f) f(this, ...d.slice(1)); else console.warn('no set', d[0]); }
    if (th.town && spec.k === 'town') SET.town(this, th.town); if (th.big === 'umbrella' && !spec.arena) SET.umbrellas(this); if (th.big === 'marrow') SET.marrows(this, spec.arena ? 3 : 5); if (th.letters) SET.letters(this); if (th.town === 'air' || th.edge === 'cloud') SET.balloons(this, 3); if (th.deco === 'kites') SET.kites(this); if (th.deco === 'mine' && spec.k !== 'ledge') SET.timbers(this); if (spec.set) for (const d of [].concat(spec.set)) { const [n, ...a] = Array.isArray(d) ? d : [d]; if (SET[n]) SET[n](this, ...a); else console.warn('no set', n); } };
    if (th.land) this.land(); else { this.built(); this.sets(); }
    await need([...this.need]).catch(e => console.warn('model', e.message));
    for (const [k, x, z, ry, s, o] of this.list) { let y; try { y = o.y ?? this.H(x, z); const e = ext(k); const m = new THREE.Matrix4().compose(V(x, y - e.lo[1] * s * (o.sink ? 0 : 1) + (o.up || 0), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, ry, o.rz || 0, 'YXZ')), V(s, s * (o.sy || 1), s)); this.batch.add(k, m, { dye: o.dye, tint: o.tint });
      if (!NOCOL.has(k) && !o.free) { const w = (e.hi[0] - e.lo[0]) / 2 * s, d = (e.hi[2] - e.lo[2]) / 2 * s, c = Math.abs(Math.cos(ry)), q = Math.abs(Math.sin(ry)), X = w * c + d * q, Z = w * q + d * c; if (Math.max(X, Z) / Math.min(X, Z) < 1.4) this.cols.push([x, z, Math.min(X, Z) * .95, y + e.hi[1] * s]); else this.boxes.push({ x0: x - X, x1: x + X, z0: z - Z, z1: z + Z, top: y + e.hi[1] * s }); } } catch (e) { console.warn(k, e.message); } }
    this.g.add(this.batch.build()); this.B.done(this.g);
    if (this.trees && this.trees.length) plant(this.g, this.trees, th.look || {}); st.lens && 0;
    for (const s of this.scans || []) await strew(this.g, s[0], s[1]);
    this.g.traverse(o => { if (o.isMesh) o.matrixAutoUpdate = o.userData.move ? true : o.matrixAutoUpdate; });
    return this;
  }
  /* ---------------------------------------------------------------- out of doors */
  land() {
    const { th, L, spec } = this, { W, D } = L, R = this.R, A = 15, fine = .2, e = th.edge || 'hedge';
    const axis = n => { const a = []; for (let v = -A; v < -2; v += .9) a.push(v); for (let v = -2; v < n + 2; v += fine) a.push(v); for (let v = n + 2; v <= n + A; v += .9) a.push(v); return a; };
    const xs = axis(W), zs = axis(D), rough = th.soft ? 0 : th.side === 's_stonewall' ? .03 : .16;
    const mat = surf(th.side, { sc: th.sideS || .42, tint: th.st || '#fff', top: th.top, sc2: .38, tint2: th.tt || '#fff', gain2: th.top === 'grass' ? 2.6 : th.top === 'moss' ? 1.6 : 1, topr: th.soft ? [.2, .5] : [.62, .86], mask: th.path, sc4: th.sc4 || .4, tint4: th.pt || '#fff', rough: .92, bump: 1.1, mac: .42, grime: .35 });
    const m = terrain((x, z) => this.H(x, z), xs, zs, mat, { cast: true }), P = m.geometry.attributes.position, N = m.geometry.attributes.normal, K = new Float32Array(P.count), pa = (i, j) => i < 0 || j < 0 || i >= W || j >= D ? L.off(i, j) : L.p[i + j * W];
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), X = x - .5 + (vnoise(x * .9, z * .9) - .5) * .9, Z = z - .5 + (vnoise(x * .9 + 5, z * .9) - .5) * .9, a = Math.floor(X), b = Math.floor(Z), f = X - a, g = Z - b; K[i] = lerp(lerp(pa(a, b), pa(a + 1, b), f), lerp(pa(a, b + 1), pa(a + 1, b + 1), f), g); if (rough && N.getY(i) < .75) { const y = P.getY(i), q = rough * 2.2; P.setX(i, x + (vnoise(y * 1.7 + z * .8, x * .7 + 3) - .5) * q); P.setZ(i, z + (vnoise(y * 1.9 + x * .8, z * .7 + 9) - .5) * q); } }
    m.geometry.setAttribute('aMk', new THREE.BufferAttribute(K, 1)); m.geometry.computeVertexNormals(); this.g.add(m); this.groundMesh = m;
    const flat = (x, z) => { const y = this.H(x, z); return y > -5 && Math.abs(this.H(x + .25, z) - y) < .14 && Math.abs(this.H(x, z + .25) - y) < .14 ? y : null; }, inside = (x, z, p = 0) => x > -p && z > -p && x < W + p && z < D + p;
    const pathy = (x, z) => { const a = Math.floor(x), b = Math.floor(z); return pa(a, b) > .5; }, water = (x, z) => this.wet(x, z);
    /* water */
    if (L.w || e === 'sea' || e === 'wax' || e === 'cloud') this.water(xs, zs);
    this.sets();
    /* grass */
    if (th.grass) { const [a, b, k] = th.grass, n = Math.round(7600 * k * (this.st.q ? this.st.q.grass : 1) * (W * D) / 260); const RR = rng(spec.seed + 7); if (n > 40) grass(this.g, n, () => { const x = -5 + RR() * (W + 10), z = -5 + RR() * (D + 10); if (pathy(x, z) || water(x, z) || this.boxes.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1)) return null; const y = flat(x, z); if (y === null) return null; const thick = fbm(x * .35 + 4, z * .35, 2); if (thick < .36 && RR() < .7) return null; return [x, y - .02, z, .30 + .34 * thick + RR() * .12, 1.25]; }, { a, b }); }
    /* trees behind, and a few inside */
    this.trees = []; const tr = th.trees || [], sh = th.shrub || []; const T = (x, z, k, s) => { const y = this.H(x, z); if (y > -5) this.trees.push({ t: k, x, y: y - .1, z, s, r: R() * TAU }); };
    if (e === 'hedge' && tr.length && !spec.bare) { for (let i = 0; i < W + D + 10; i++) { const q = i / (W + D + 10), back = 1.6 + R() * 6, x = q < .5 ? -back : (q - .5) * 2 * (W + 4) - 2, z = q < .5 ? (1 - q * 2) * (D + 4) - 2 : -back; if (L.exits.some(e => Math.hypot(e.x - x, e.z - z) < 3 + back * .35)) continue; if (this.w0 && 0) continue; const far = back > 2.6; if (far && i % 2 === 0) T(x, z, tr[Math.floor(R() * tr.length)] + (R() < .5 && far ? '' : ''), .42 + R() * .2); else if (sh.length) T(x, z, sh[Math.floor(R() * sh.length)], .8 + R() * .8); }
      if (sh.length) for (let i = 0; i < 16; i++) { const s = R() < .5, f = 1.4 + R() * 5, x = s ? W + f : R() * W, z = s ? R() * D : D + f; if (L.exits.some(e => Math.hypot(e.x - x, e.z - z) < 3)) continue; T(x, z, sh[Math.floor(R() * sh.length)], .45 + R() * .3); } }
    if (tr.length && e !== 'hedge' && !spec.bare) for (let i = 0; i < 3; i++) { const p = this.spot(40, 1.2); if (p) { T(p[0], p[1], tr[Math.floor(R() * tr.length)], .3 + R() * .16); this.cols.push([p[0], p[1], .3]); } }
    if (e === 'hedge' && tr.length && !spec.bare && !spec.arena && spec.k !== 'town') for (let i = 0; i < 2; i++) { const p = this.spot(40, 1.3); if (p && p[0] < W * .55 + 2 && p[1] < D * .55 + 2) { T(p[0], p[1], tr[Math.floor(R() * tr.length)], .34 + R() * .14); this.cols.push([p[0], p[1], .3]); } }
    /* small things lying about */
    if (!spec.arena) for (let i = 0; i < 7 && th.bits && th.bits.length; i++) { const p = this.spot(40, .6); if (p) { const k = th.bits[Math.floor(R() * th.bits.length)]; this.put(k, p[0], p[1], R() * TAU, .9 + R() * .5); if (/flower|toad|reeds|shell/.test(k)) for (let j = 0; j < 4; j++) this.put(k, p[0] + (R() - .5) * 1.1, p[1] + (R() - .5) * 1.1, R() * TAU, .7 + R() * .5); } }
    if (th.bits && th.bits.length) for (let i = 0; i < 14; i++) { const x = R() < .5 ? -1 - R() * 3 : R() * W, z = x < 0 ? R() * D : -1 - R() * 3; if (e !== 'hedge') break; const k = th.bits[Math.floor(R() * th.bits.length)]; if (!/crate|barrel|rope/.test(k)) this.put(k, x, z, R() * TAU, .9 + R() * .6, { free: 1 }); }
    this.scans = []; for (const k of th.strew || []) { const l = []; for (let i = 0; i < 4; i++) { const p = i < 2 && !spec.arena ? this.spot(30, .9) : [R() < .5 ? -1.4 - R() * 2 : R() * W, 0]; if (!p) continue; if (i >= 2) { p[1] = p[0] < 0 ? R() * D : -1.4 - R() * 2; if (e !== 'hedge' && e !== 'void') continue; if (L.exits.some(e => Math.hypot(e.x - p[0], e.z - p[1]) < 2.4)) continue; } const s = /tree_trunk/.test(k) ? 2.4 : /fern|weed|moss/.test(k) ? .9 + R() * .5 : .8 + R() * .8; l.push({ x: p[0], y: this.H(p[0], p[1]) - .08, z: p[1], s, r: R() * TAU }); if (i < 2 && !/fern|weed/.test(k)) this.cols.push([p[0], p[1], s * .42, this.H(p[0], p[1]) + s * .5]); } if (l.length) this.scans.push([k, l]); }
    if (e === 'cloud') this.puffs();
  }
  water(xs, zs) {
    const { th, L } = this, kind = th.water === 'wax' ? 'wax' : th.edge === 'cloud' ? 'cloud' : 'water'; if (kind === 'cloud') return; const y0 = this.wy = kind === 'wax' ? -.55 : -.28, nx = xs.length, nz = zs.length;
    const g = new THREE.PlaneGeometry(1, 1, Math.floor(nx / 2), Math.floor(nz / 2)); g.rotateX(-Math.PI / 2); const P = g.attributes.position, d = new Float32Array(P.count), x0 = xs[0], x1 = xs[nx - 1], z0 = zs[0], z1 = zs[nz - 1]; for (let i = 0; i < P.count; i++) { const x = lerp(x0, x1, P.getX(i) + .5), z = lerp(z0, z1, P.getZ(i) + .5); P.setXYZ(i, x, y0, z); d[i] = y0 - this.H(x, z); } g.setAttribute('aD', new THREE.BufferAttribute(d, 1)); g.computeBoundingSphere();
    const wax = kind === 'wax', m = new THREE.MeshPhysicalMaterial(wax ? { color: '#a01408', roughness: .22, clearcoat: 1, clearcoatRoughness: .12, emissive: '#ff3a10', emissiveIntensity: 1 } : { color: typeof th.water === 'string' ? th.water : '#2a7a84', roughness: .06, transparent: true, metalness: 0, envMapIntensity: 1.3 }), N = tex('water_n.jpg');
    m.onBeforeCompile = s => { s.uniforms.tW = { value: N }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aD;varying float vD;varying vec3 vW2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=aD;vW2=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vD;varying vec3 vW2;uniform sampler2D tW;float gF;`)
      .replace('#include <normal_fragment_maps>', `{vec2 u=vW2.xz;vec3 a=texture2D(tW,u*.16+vec2(uT*${wax ? '.008' : '.03'},uT*.012)).xyz*2.-1.,b=texture2D(tW,u*.37-vec2(uT*.02,-uT*${wax ? '.006' : '.026'})).xyz*2.-1.;vec3 n=normalize(vec3((a.xy+b.xy)*${wax ? '.5' : '.34'},1.));normal=normalize((viewMatrix*vec4(n.x,n.z,n.y,0.)).xyz);gF=a.x*.5+b.y*.5;}`)
      .replace('#include <opaque_fragment>', wax ? `float cr=smoothstep(.05,.4,gF+.18);outgoingLight=mix(outgoingLight*.55,outgoingLight+vec3(2.6,.42,.06)*(.35+.65*cr),smoothstep(-.1,.35,gF+.12*sin(uT*.7+vW2.x)));\n#include <opaque_fragment>` : `float foam=smoothstep(.16,.0,vD+gF*.10)*.75;outgoingLight=mix(outgoingLight,vec3(.9,.95,.95),foam*.7);diffuseColor.a=clamp(.35+vD*1.1,.35,.93);diffuseColor.a=max(diffuseColor.a,foam);\n#include <opaque_fragment>`); };
    m.customProgramCacheKey = () => 'water' + kind; const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.renderOrder = 1; this.g.add(q);
  }
  puffs() { const R = rng(this.spec.seed + 3), n = 90, m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1 }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight=outgoingLight*.75+vec3(.30,.34,.42);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'puff'; let g = new THREE.IcosahedronGeometry(1, 9); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-3); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const v = V(P.getX(i), P.getY(i), P.getZ(i)), k = .86 + .3 * fbm(v.x * 2 + 5 + v.z, v.y * 2 + v.z * 1.3, 3); P.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); const I = inst(g, m, n, { cast: false }), M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const a = R() * TAU, W = this.W, D = this.D, x = -14 + R() * (W + 28), z = -14 + R() * (D + 28), s = 1.4 + R() * 3; M.compose(V(x, -7 - R() * 5, z), new THREE.Quaternion().setFromAxisAngle(YAX, a), V(s * 1.5, s * .8, s)); I.setMatrixAt(i, M); } this.g.add(I); }
  /* ---------------------------------------------------------------- indoors: a room inside an opened parcel */
  built() {
    const { th, L, B, spec } = this, { W, D } = L, R = this.R; const FL = surf(th.floor, { sc: th.fs || .55, tint: th.ft, rough: .62, bump: .9, mac: .25 }), WL = surf(th.wall, { sc: .5, tint: th.wt, rough: .82, mac: .3 }), CP = surf(th.cap || 's_walnut', { sc: .8, rough: .5, mac: .2 }), KR = surf('s_kraft', { sc: .5, rough: .95, tint: '#e2c39c' }), TR = th.trim === 'brass' ? plain('#b98a3e', .3, 1) : th.trim === 'gold' ? plain('#d8a848', .25, 1) : surf('s_walnut', { sc: .9, rough: .45 });
    this.mats = { FL, WL, CP, KR, TR };
    /* floors: join cells of one height into long slabs */
    const done = new Uint8Array(W * D), whole = !L.h.includes(VOID); if (whole) { B.use(FL).cbox(W / 2, -.2, D / 2, W, .4, D, .03); for (let i = 0; i < W * D; i++) if (!L.h[i]) done[i] = 1; } for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) { const i = x + z * W, h = L.h[i]; if (done[i] || h === VOID) continue; let w = 1; while (x + w < W && L.h[i + w] === h && !done[i + w]) w++; let d = 1; out: while (z + d < D) { for (let k = 0; k < w; k++) { const j = x + k + (z + d) * W; if (L.h[j] !== h || done[j]) break out; } d++; } for (let a = 0; a < d; a++) for (let b = 0; b < w; b++) done[x + b + (z + a) * W] = 1; const top = h * U, bot = th.void ? top - .5 : Math.min(-.35, top - .4), H = top - bot; B.use(FL).cbox(x + w / 2, bot + H / 2, z + d / 2, w - .012, H, d - .012, .03); if (h > 0) { B.use(CP).cbox(x + w / 2, top - .04, z + d / 2, w + .05, .09, d + .05, .02); B.use(FL).cbox(x + w / 2, top - .02, z + d / 2, w - .12, .08, d - .12, .02); } }
    const wh = this.wallH = spec.wh || (th.void ? 4.4 : 3.4), door = s => L.exits.filter(e => e.side === s && !e.hid).map(e => s === 'A' ? e.z : e.x);
    for (const s of ['A', 'B']) { const n = s === 'A' ? D : W, ds = door(s); if (th.void && spec.k === 'ledge') { B.use(WL).cbox(s === 'A' ? -.3 : W / 2, -2, s === 'A' ? D / 2 : -.3, s === 'A' ? .5 : W + .6, wh + 14, s === 'A' ? D + .6 : .5, .03); }
      /* local frame: u runs along the wall, +n points into the room */
      const put = (u, y, n0, w, h, d, m, c = .02) => { B.use(m); if (s === 'A') B.cbox(n0, y, u, d, h, w, c); else B.cbox(u, y, n0, w, h, d, c); };
      let u = 0; const cuts = ds.map(d => [d - .85, d + .85]).sort((a, b) => a[0] - b[0]); const seg = (a, b) => { if (b - a < .05) return; const m = (a + b) / 2, w = b - a; put(m, wh / 2, -.2, w, wh, .4, WL, .01); if (th.wains) put(m, .55, .02, w, 1.1, .08, surf(th.wains, { sc: .7, rough: .6, mac: .2 }), .015); put(m, .1, .05, w, .2, .12, CP, .02); put(m, 1.16, .05, w, .07, .1, CP, .015); };
      for (const [a, b] of cuts) { seg(u, a); u = b; put((a + b) / 2, (wh + 2.5) / 2, -.2, b - a, wh - 2.5, .4, WL, .01); for (const q of [a, b]) put(q, 1.25, .0, .2, 2.5, .34, CP, .03); put((a + b) / 2, 2.52, .02, b - a + .5, .22, .4, CP, .03); put((a + b) / 2, 1.25, -.75, b - a, 2.6, .1, plain('#080604', 1), .01); put((a + b) / 2, .02, -.35, b - a, .06, .8, FL, .01); const G = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.3), DOORG()); G.position.set(...(s === 'A' ? [-.66, 1.2, (a + b) / 2] : [(a + b) / 2, 1.2, -.66])); if (s === 'A') G.rotation.y = Math.PI / 2; this.g.add(G); } seg(u, n);
      put(n / 2, wh + .06, -.2, n + .2, .16, .56, CP, .03); for (let q = 0; q <= n; q += Math.max(3, n / Math.round(n / 4))) if (!ds.some(d => Math.abs(d - q) < 1.2)) put(q, wh / 2, .04, .22, wh, .16, CP, .03);
      this.wall(s, n, ds, wh, put); }
    if (!th.void) { /* the parcel this room came in */ const F = (x, z, w, d, rx, rz) => B.use(KR).cbox(x, -.55, z, w, .06, d, .01, 0, rx, rz); B.use(KR).cbox(W / 2, -.28, D + .06, W + .24, .62, .1, .01).cbox(W + .06, -.28, D / 2, .1, .62, D + .24, .01); B.at(W / 2, -.56, D + .1, 0, 1, .5); B.cbox(0, 0, 1.1, W + .2, .06, 2.2, .01); B.end(); B.at(W + .1, -.56, D / 2, 0, 1, 0, -.5); B.cbox(1.1, 0, 0, 2.2, .06, D + .2, .01); B.end(); void F; const TP = surf('s_kraft', { sc: 1.4, rough: .35, tint: '#a8743c' }); B.use(TP).cbox(W / 2, -.26, D + .12, .7, .6, .02, .004).cbox(W + .12, -.26, D / 2, .02, .6, .7, .004); }
    /* furniture hugging the walls, then loose pieces */
    const dc = DECO[th.deco]; if (dc && !spec.bare) { for (const s of ['A', 'B']) { const n = s === 'A' ? D : W, ds = door(s); let u = 1 + R() * .8; while (u < n - .8) { const k = dc.wall[Math.floor(R() * dc.wall.length)], big = /fireplace|bigclock|organ|gearset|shboxes|shbooks|conveyor|costume/.test(k), half = big ? 1.25 : .7; if (ds.every(d => Math.abs(d - u) > half + 1.05)) { const c = s === 'A' ? 0 + Math.floor(u) * W : Math.floor(u); if (L.h[c] !== VOID) { const hang = { pic0: 1.5, pic1: 1.6, pic2: 1.5, clock: 1.9, bigclock: 1.05, mask: 1.6, woodgear: 1.0, gearbig: .9, gearset: .9 }[k], pad = hang ? .16 : /bookcase|sh[a-z]+s$/.test(k) ? .3 : .55, x = s === 'A' ? pad : u, z = s === 'A' ? u : pad; if (L.h[c] === 0 || hang) this.put(k, x, z, s === 'A' ? Math.PI / 2 : 0, 1, hang ? { y: L.h[c] * U + hang, sink: 0, free: 1 } : {}); this.used.push([x, z, half]); } } u += half * 2 + .3 + R() * 1.2; } }
      const nf = spec.arena ? 0 : Math.round(W * D / 46); for (let i = 0; i < nf; i++) { const p = this.spot(40, .9); if (p) this.put(dc.floor[Math.floor(R() * dc.floor.length)], p[0], p[1], [0, Math.PI / 2, Math.PI / 4][Math.floor(R() * 3)], 1); } if (dc.rug && !th.void && W * D < 150 && !spec.arena) this.put(R() < .45 ? 'rugblue' : dc.rug, W * .5, D * .52, R() < .5 ? 0 : Math.PI / 2, Math.min(2.2, W / 4.2), { free: 1, up: .012 }); }
  }
  /* windows, lamps and whatever else hangs on this kind of wall */
  wall(s, n, ds, wh, put) {
    const { th, B, R, spec } = this, W2 = (u, y, d) => s === 'A' ? [d, y, u] : [u, y, d]; const step = n > 9 ? 4.2 : 3.2; let k = 0;
    for (let u = step * .55; u < n - 1; u += step, k++) { if (ds.some(d => Math.abs(d - u) < 1.7)) continue; const dk = th.deco;
      if (/loft|inn|post|quilt|clock|theatre|office/.test(dk) && k % 2 === 0) { /* a leaded window with daylight behind it */ const w = 1.15, h = 1.5, y = 2.05; put(u, y, .03, w + .3, h + .3, .12, this.mats.CP, .03); put(u, y - h / 2 - .2, .12, w + .5, .08, .3, this.mats.CP, .02); const g = new THREE.Mesh(new THREE.PlaneGeometry(w, h), WIN(th.light.lamp)); g.position.set(...W2(u, y, .1)); if (s === 'A') g.rotation.y = Math.PI / 2; this.g.add(g); for (let i = 1; i < 3; i++) put(u - w / 2 + w * i / 3, y, .115, .035, h, .03, this.mats.CP, .008); for (let i = 1; i < 4; i++) put(u, y - h / 2 + h * i / 4, .115, w, .03, .03, this.mats.CP, .008); }
      else if (/ship/.test(dk) && k % 2 === 0) this.put('porthole', ...(s === 'A' ? [.06, u] : [u, .06]), s === 'A' ? Math.PI / 2 : 0, 1.1, { y: 1.7, free: 1 });
      else if (/tube|chute|sorting/.test(dk) && k % 2 === 0) { const br = plain('#b98a3e', .28, 1); for (const o of [0, .5]) { put(u + o, wh / 2, .2, .26, wh, .26, br, .12); for (let y = .5; y < wh; y += 1.1) put(u + o, y, .2, .36, .1, .36, br, .04); } }
      else { this.put('walltorch', ...(s === 'A' ? [.12, u] : [u, .12]), s === 'A' ? Math.PI / 2 : 0, 1, { y: 1.7, free: 1 }); this.lamps.push([...W2(u, 2.4, .7), th.light.lamp || '#ffb060', 7, 7]); } }
  }
  tick(dt, t, hero) { for (const f of this.ticks) f(dt, t, hero); if (hero && this.canopy) for (const c of this.canopy) { if (!c.g) continue; const d = (c.h - hero.y - 1) * 1.13, on = Math.hypot(c.x - d - hero.x, c.z - d - hero.z) < c.r + .7; c.k += ((on ? .12 : 1) - c.k) * Math.min(1, dt * 7); c.g.scale.set(c.k, 1, c.k); c.g.updateMatrixWorld(); } if (hero) PUSH.value.set(hero.x, hero.z, hero.y, .8); for (const m of this.movers) { const q = Math.sin(t * m.sp + m.ph) * .5 + .5, e = q * q * (3 - 2 * q); m.o.copy(m.p); m.p.lerpVectors(m.a, m.b, e); m.v.subVectors(m.p, m.o); m.g.position.copy(m.p); } }
  mover(x, y, z, x2, y2, z2, w = 1.8, sp = .8, ph = 0) { const g = new THREE.Group(), b = new Build(), th = this.th; b.use(surf(th.land ? 's_planks' : th.cap, { sc: .8, local: 1 })).cbox(0, -.12, 0, w, .22, w, .04); b.use(plain('#b98a3e', .3, 1)); for (const [a, c] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.cbox(a * (w / 2 - .1), -.12, c * (w / 2 - .1), .22, .26, .22, .03); b.done(g); g.position.set(x, y, z); this.g.add(g); this.movers.push({ a: V(x, y, z), b: V(x2, y2, z2), p: V(x, y, z), o: V(x, y, z), v: V(0, 0, 0), w, d: w, g, sp, ph }); }
  dispose() { purge(this.g); this.g.removeFromParent(); this.g.clear(); this.B = this.batch = null; this.ticks = []; }
}
let dg, wg; const DOORG = () => dg ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;void main(){float a=smoothstep(1.,.0,v.y)*.5;gl_FragColor=vec4(vec3(1.,.72,.4)*.9,a);}' });
const WINS = {}; const WIN = c => WINS[c] ||= new THREE.ShaderMaterial({ fog: false, uniforms: { c: { value: new THREE.Color(c || '#ffd9a0') } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec2 g=v*vec2(3.,4.);float r=h(floor(g));vec3 k=c*(1.1+.9*v.y)*(.8+.4*r)*1.6;k*=.75+.25*smoothstep(0.,.1,min(min(fract(g.x),1.-fract(g.x)),min(fract(g.y),1.-fract(g.y))));gl_FragColor=vec4(k,1.);}' });
export { VOID, V };
