// Prepares scanned CC0 models: splits variants, thins triangles, makes far versions, packs textures.
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptSimplifier as S, MeshoptEncoder as E } from 'meshoptimizer'; import fs from 'fs'; import path from 'path';
const SRC = '/home/claude/dl/src/ph', OUT = 'public/assets/props'; fs.mkdirSync(OUT, { recursive: true }); await S.ready; await E.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
// name: [triangles per variant, far triangles, scale]
const L = { fern_02:[1600,420], shrub_03:[2200,600], shrub_04:[9000,2200], nettle_plant:[2000,500], weed_plant_02:[1800,450], celandine_01:[1500,400], periwinkle_plant:[2400,600], grass_medium_01:[1000,240], grass_medium_02:[1000,260], moss_01:[40,20], dandelion_01:[2500,600], calathea_orbifolia_01:[2600,700], anthurium_botany_01:[3600,900], shrub_sorrel_01:[320,120], shrub_02:[2800,700], wild_rooibos_bush:[2600,700], pachira_aquatica_01:[3800,1000],
 boulder_01:[4200,600], rock_07:[2800,450], rock_09:[2800,450], rock_face_01:[6000,900], rock_face_02:[6000,900], rock_moss_set_01:[2600,400], rock_moss_set_02:[2400,400], stone_01:[2600,400], namaqualand_boulder_02:[4200,600], namaqualand_boulder_04:[3600,500], namaqualand_cliff_02:[7000,1000], mountainside:[9000,1400], root_cluster_01:[8000,1200], root_cluster_02:[2600,400], single_root:[4000,600], pine_roots:[6000,900], tree_stump_01:[5000,800], tree_stump_02:[4500,700], dead_tree_trunk:[5200,700], dead_tree_trunk_02:[5200,700], dry_branches_medium_01:[2000,400], bark_debris_01:[1400,250],
 Lantern_01:[5000,900], vintage_electric_kettle:[5000,900], vintage_pocket_watch:[3500,700], round_spectacles:[3500,800], seadogs_compass:[3500,700], wooden_bucket_01:[3000,600], vintage_binocular:[4000,700], wooden_crate_01:[2600,500], wooden_crate_02:[2400,500], wooden_barrels_01:[2200,400], wicker_basket_01:[6000,1200], treasure_chest:[6000,900], trowel_01:[2000,400], vintage_microscope:[4000,700], vintage_suitcase:[2600,500], metal_jerrycan_green:[2600,500], old_military_compressor:[12000,2000], industrial_pipe_lamp:[3500,700], brass_blowtorch:[4000,700], barrel_stove:[3000,600], wooden_ladder:[3000,600], hand_truck:[4000,800], watering_can_metal_01:[4000,700], planter_pot_clay:[1500,300], vintage_oil_lamp:[3500,700], old_military_crate:[2000,400] };
const SOLO = new Set(['Lantern_01','vintage_pocket_watch','seadogs_compass','wooden_bucket_01','vintage_binocular','wooden_crate_01','wooden_crate_02','treasure_chest','vintage_microscope','metal_jerrycan_green','industrial_pipe_lamp','wooden_ladder','vintage_oil_lamp','old_military_crate']); // many nodes, one object
const only = process.argv.slice(2), index = fs.existsSync(OUT + '/index.json') ? JSON.parse(fs.readFileSync(OUT + '/index.json')) : {};
function flat(doc, nodes) { // merge primitives of nodes by material
  const by = {};
  for (const n of nodes) { const m = n.getWorldMatrix(); for (const p of n.getMesh().listPrimitives()) {
    const mat = p.getMaterial()?.getName() || 'm', o = (by[mat] ??= { P: [], N: [], U: [], I: [], mat: p.getMaterial() }); const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), U = p.getAttribute('TEXCOORD_0'), base = o.P.length / 3, v = [0,0,0], u = [0,0];
    for (let i = 0; i < P.getCount(); i++) { P.getElement(i, v); o.P.push(m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12], m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13], m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]); N.getElement(i, v); const a = m[0]*v[0]+m[4]*v[1]+m[8]*v[2], b = m[1]*v[0]+m[5]*v[1]+m[9]*v[2], c = m[2]*v[0]+m[6]*v[1]+m[10]*v[2], l = Math.hypot(a,b,c)||1; o.N.push(a/l,b/l,c/l); if (U) U.getElement(i, u); o.U.push(u[0], u[1]); }
    const ix = p.getIndices(); for (let i = 0; i < ix.getCount(); i++) o.I.push(ix.getScalar(i) + base);
  } } return by;
}
function thin(o, target) {
  const P = new Float32Array(o.P), N = new Float32Array(o.N), U = new Float32Array(o.U), I = new Uint32Array(o.I); let idx = I;
  if (I.length / 3 > target) { const at = new Float32Array(P.length / 3 * 5); for (let i = 0; i < P.length / 3; i++) { at.set([N[i*3],N[i*3+1],N[i*3+2],U[i*2],U[i*2+1]], i * 5); }
    [idx] = S.simplifyWithAttributes(I, P, 3, at, 5, [0.3,0.3,0.3,0.6,0.6], null, target * 3, 0.5, []); if (idx.length / 3 > target * 1.6) { const [j] = S.simplify(idx, P, 3, target * 3, 0.9, ['Prune']); if (j.length > 60) idx = j; } if (idx.length / 3 > target * 1.8) { const [j] = S.simplifySloppy(idx, P, 3, null, target * 3, 1); if (j.length > 60) idx = j; } }
  const [remap, n] = E.reorderMesh(new Uint32Array(idx), true, true); const ii = new Uint32Array(idx); for (let i = 0; i < ii.length; i++) ii[i] = remap[ii[i]];
  const p2 = new Float32Array(n * 3), n2 = new Int8Array(n * 4), u2 = new Float32Array(n * 2); for (let i = 0; i < remap.length; i++) { const r = remap[i]; if (r === 0xffffffff) continue; p2.set(P.subarray(i*3,i*3+3), r*3); for (let k = 0; k < 3; k++) n2[r*4+k] = Math.round(N[i*3+k]*127); u2.set(U.subarray(i*2,i*2+2), r*2); }
  return { p: p2, n: n2, u: u2, i: ii, vc: n };
}
for (const [name, [t0, t1]] of Object.entries(L)) {
  if (only.length && !only.includes(name)) continue; const doc = await io.read(`${SRC}/${name}/1k/${name}_1k.gltf`); let nodes = doc.getRoot().listNodes().filter((n) => n.getMesh()); let groups = SOLO.has(name) ? [nodes] : nodes.map((n) => [n]); if (name === 'vintage_suitcase') groups = [nodes.slice(0, 4), nodes.slice(4)];
  const buf = [], vars = []; let off = 0, tr = 0; const push = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); const o = off; buf.push(b); off += b.length; const pad = (4 - off % 4) % 4; if (pad) { buf.push(Buffer.alloc(pad)); off += pad; } return [o, a.length]; };
  for (const g of groups) { const by = flat(doc, g); let lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9]; for (const o of Object.values(by)) for (let i = 0; i < o.P.length; i++) { lo[i%3] = Math.min(lo[i%3], o.P[i]); hi[i%3] = Math.max(hi[i%3], o.P[i]); } const cx = (lo[0]+hi[0])/2, cz = (lo[2]+hi[2])/2;
    const total = Object.values(by).reduce((a, o) => a + o.I.length / 3, 0), lods = [];
    for (const T of [t0, t1]) { const parts = []; for (const [mat, o] of Object.entries(by)) { if (T === t0) for (let i = 0; i < o.P.length; i += 3) { o.P[i] -= cx; o.P[i+1] -= lo[1]; o.P[i+2] -= cz; } const q = thin(o, Math.max(12, Math.round(T * o.I.length / 3 / total))); tr += T === t0 ? q.i.length / 3 : 0; const small = q.vc < 65536; parts.push({ mat, p: push(q.p), n: push(q.n), u: push(q.u), i: push(small ? new Uint16Array(q.i) : q.i), w: small ? 2 : 4 }); } lods.push(parts); }
    vars.push({ size: [hi[0]-lo[0], hi[1]-lo[1], hi[2]-lo[2]].map((v) => +v.toFixed(3)), lods }); }
  const mats = {}; for (const m of doc.getRoot().listMaterials()) { const t = m.getBaseColorTexture(); mats[m.getName() || 'm'] = { tex: t ? path.basename(t.getURI()).replace('_diff_1k.jpg', '') : null, mode: m.getAlphaMode(), metal: m.getMetallicFactor(), color: m.getBaseColorFactor() }; }
  fs.writeFileSync(`${OUT}/${name}.bin`, Buffer.concat(buf)); index[name] = { vars, mats }; console.log(name, vars.length, 'variants', tr, 'tris', (off / 1024).toFixed(0) + 'KB', Object.values(mats).map((m) => m.tex).join());
}
fs.writeFileSync(OUT + '/index.json', JSON.stringify(index));
