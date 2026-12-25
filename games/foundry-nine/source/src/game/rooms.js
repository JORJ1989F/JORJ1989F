// Room builder: every room is made from a seed. Produced by Jack Orville Rose Jr.
import { Rng, hash } from '../core/rng.js';
// grid: 0 floor, 1 wall, 2 breakable crate, 3 pit, 4 machine or pillar, 5 cracked wall (secret), 6 rack
// floor: 1..4 belt (E,S,W,N), 5/6 slag channel A/B, 7 grating
export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const OPP = { N: 'S', S: 'N', E: 'W', W: 'E' };
export const blocksShot = g => g !== 0 && g !== 3;

export function makeRoom({ seed, zone, zi, kind = 'wave', entry = 'S', hz, tier = 0, secret = false, only = null }) {
  const rng = new Rng(seed);
  let best = null;
  for (let tryN = 0; tryN < 12; tryN++) { const r = attempt(rng, zone, zi, kind, entry, hz || zone.hz, tier, secret, only); if (r) { best = r; break; } }
  best ||= attempt(new Rng(seed ^ 77), zone, zi, 'plain', entry, [], tier, secret, only);
  best.seed = seed; best.kind = kind; best.entry = entry;
  best.hash = hash(best.W, best.H, best.grid.join(''), best.floor.join(''));
  return best;
}

function attempt(rng, zone, zi, kind, entry, hz, tier, secret, only) {
  const big = kind === 'boss' || kind === 'mini', rest = kind === 'rest';
  const W = big ? 27 : rest ? 17 : rng.i(22, 28), H = big ? 18 : rest ? 13 : rng.i(15, 19);
  const R = { W, H, grid: new Uint8Array(W * H), floor: new Uint8Array(W * H), exits: [], presses: [], gates: [], consoles: [], arche: '', spots: [], secretCell: -1, dark: hz.includes('dark'), rocks: hz.includes('rock') && kind !== 'rest' };
  const at = (x, y) => y * W + x, inb = (x, y) => x > 0 && y > 0 && x < W - 1 && y < H - 1;
  const put = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (inb(i, j)) R.grid[at(i, j)] = c; };
  const pave = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (inb(i, j) && !R.grid[at(i, j)]) R.floor[at(i, j)] = c; };
  for (let x = 0; x < W; x++) R.grid[at(x, 0)] = R.grid[at(x, H - 1)] = 1;
  for (let y = 0; y < H; y++) R.grid[at(0, y)] = R.grid[at(W - 1, y)] = 1;
  // doors
  const mk = side => { const h = side === 'N' || side === 'S'; const c = h ? (W >> 1) + (rest || big ? 0 : rng.i(-4, 4)) : (H >> 1) + (rest || big ? 0 : rng.i(-2, 2)); return { side, x: h ? c + .5 : side === 'E' ? W - .5 : .5, z: h ? (side === 'S' ? H - .5 : .5) : c + .5, nx: side === 'E' ? 1 : side === 'W' ? -1 : 0, nz: side === 'S' ? 1 : side === 'N' ? -1 : 0, mod: '', open: true }; };
  const sides = rest || big ? [entry, OPP[entry]] : ['N', 'E', 'S', 'W'];
  for (const s of sides) R.exits.push(mk(s));
  const clearDoors = () => { for (const e of R.exits) { const cx = Math.floor(e.x), cz = Math.floor(e.z); for (let a = -1; a <= 1; a++) for (let d = 0; d <= 3; d++) { const x = cx + (e.nz ? a : -e.nx * d), y = cz + (e.nx ? a : -e.nz * d); if (x >= 0 && y >= 0 && x < W && y < H) { R.grid[at(x, y)] = 0; if (R.floor[at(x, y)] > 4 && R.floor[at(x, y)] < 7) R.floor[at(x, y)] = 0; } } } };
  const solidWall = zi === 0 ? 6 : 1;
  const A = {
    aisles() { const v = rng.chance(.5), gap = rng.i(4, 5), off = rng.i(3, 4); if (v) for (let x = off; x < W - 3; x += gap) { const a = rng.i(2, 4), b = rng.i(3, 5); put(x, a, 1, H - a - b, solidWall); const g = rng.i(a + 1, H - b - 3); put(x, g, 1, 2, 0); if (H > 16) put(x, rng.i(a + 1, H - b - 3), 1, 2, 0); } else for (let y = off; y < H - 3; y += gap - 1) { const a = rng.i(2, 5), b = rng.i(3, 6); put(a, y, W - a - b, 1, solidWall); for (let k = 0; k < 3; k++) put(rng.i(a + 1, W - b - 3), y, 2, 1, 0); } },
    sorter() { const ix = rng.i(5, 7), iy = rng.i(4, 5); put(ix, iy, W - 2 * ix, H - 2 * iy, rng.pick([6, 6, 2])); if (rng.chance(.6)) put(ix + 1, iy + 1, W - 2 * ix - 2, H - 2 * iy - 2, 6); put((W >> 1) - 1, iy, 3, H, 0); if (rng.chance(.6)) put(ix, (H >> 1) - 1, W - 2 * ix, 2, 0); if (hz.includes('belt')) { pave(ix - 2, iy - 2, W - 2 * ix + 4, 2, 1); pave(W - ix, iy - 2, 2, H - 2 * iy + 4, 2); pave(ix - 2, H - iy, W - 2 * ix + 4, 2, 3); pave(ix - 2, iy - 2, 2, H - 2 * iy + 4, 4); } R.ring = 1; },
    dock() { for (let k = rng.i(9, 13); k--;) { const w = rng.i(1, 3), h = rng.i(1, 2); put(rng.i(3, W - 5), rng.i(3, H - 5), w, h, rng.chance(.55) ? 2 : 6); } },
    presslines() { const rows = H > 16 ? 3 : 2; for (let r = 0; r < rows; r++) { const y = Math.round((r + 1) * H / (rows + 1)); for (let x = rng.i(2, 4); x < W - 4; x += 5) { put(x, y, 2, 1, 4); if (rng.chance(.3)) put(x, y - 1, 1, 3, 1); } } },
    gallery() { const s = rng.i(3, 4), o = rng.i(3, 4); for (let y = o; y < H - 3; y += s) for (let x = o + ((y / s | 0) % 2) * 2; x < W - 3; x += s + 1) if (rng.chance(.82)) put(x, y, 1, 1, 4); for (let k = 0; k < 2; k++) put(rng.i(4, W - 9), rng.i(3, H - 5), rng.i(3, 5), 1, 1); },
    bays() { const cx = rng.i(3, 4), cy = 2, cw = W / cx, ch = H / cy; for (let i = 1; i < cx; i++) { const x = Math.round(i * cw); put(x, 1, 1, H - 2, 1); for (let j = 0; j < cy; j++) put(x, Math.round((j + rng.r(.25, .6)) * ch), 1, 3, 0); } const y = Math.round(ch); put(1, y, W - 2, 1, 1); for (let i = 0; i < cx; i++) put(Math.round((i + rng.r(.2, .5)) * cw), y, 3, 1, 0); for (let k = 0; k < 4; k++) put(rng.i(3, W - 4), rng.i(3, H - 4), 1, 1, rng.pick([2, 4])); },
    channels() { const v = rng.chance(.5); const n = v ? 3 : 2; for (let i = 0; i < n; i++) { const p = Math.round((i + 1) * (v ? W : H) / (n + 1)) - 1, code = 5 + i % 2; if (v) { pave(p, 1, 2, H - 2, code); const b = rng.i(3, H - 6); pave(p, b, 2, 2, 7); } else { pave(1, p, W - 2, 2, code); for (let q = 0; q < 2; q++) pave(rng.i(3, W - 6), p, 2, 2, 7); } } for (let k = 0; k < 7; k++) { const x = rng.i(3, W - 5), y = rng.i(3, H - 4); if (R.floor[at(x, y)] === 0 && R.floor[at(x + 1, y)] === 0) put(x, y, 2, 1, rng.pick([4, 1])); } },
    narrows() { const n = rng.i(3, 4); for (let i = 1; i <= n; i++) { const x = Math.round(i * W / (n + 1)), top = i % 2; put(x, top ? 1 : 5, 2, H - 6, zi === 4 ? 3 : 1); if (rng.chance(.7)) put(x, rng.i(4, H - 7), 2, 2, 0); } for (let k = 0; k < 5; k++) put(rng.i(3, W - 4), rng.i(3, H - 4), 1, 1, 4); },
    maze() { const c = 4, nx = Math.floor((W - 1) / c), ny = Math.floor((H - 1) / c); for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) { put(i * c, j * c, 1, 1, 1); const d = rng.pick(DIRS), L = rng.i(2, 4); for (let k = 1; k <= L; k++) put(i * c + d[0] * k, j * c + d[1] * k, 1, 1, 1); } },
    gates() { const y = (H >> 1); for (const x of [Math.round(W / 3), Math.round(2 * W / 3)]) { put(x, 1, 1, H - 2, 1); for (const g of [3, H - 6]) { put(x, g, 1, 3, 0); if (hz.includes('gate') && rng.chance(.75)) R.gates.push({ x1: x + .5, z1: g, x2: x + .5, z2: g + 3 }); } } put(Math.round(W / 3) + 3, y, 3, 1, 1); },
    ledges() { for (let k = 0; k < 7; k++) { const x = rng.i(3, W - 7), y = rng.i(3, H - 6), w = rng.i(2, 4), h = rng.i(1, 3); put(x, y, w, h, 3); if (rng.chance(.5)) put(x + w - 1, y + h - 1, 2, 1, 3); } for (let k = 0; k < 6; k++) put(rng.i(3, W - 4), rng.i(3, H - 4), 1, 1, 4); },
    rubble() { for (let k = 0; k < 9; k++) { let x = rng.i(3, W - 4), y = rng.i(3, H - 4); for (let s = rng.i(2, 5); s--;) { put(x, y, 1, 1, 4); const d = rng.pick(DIRS); x += d[0]; y += d[1]; } } for (let k = 0; k < 2; k++) put(rng.i(4, W - 7), rng.i(4, H - 6), 3, 2, 3); },
    arena() { for (const [x, y] of [[6, 5], [W - 7, 5], [6, H - 6], [W - 7, H - 6]]) put(x, y, 1, 1, zi === 0 ? 2 : 4); if (kind === 'mini') { put(3, H >> 1, 2, 1, 2); put(W - 5, H >> 1, 2, 1, 2); } },
    rest() { put(2, 2, 2, 1, 4); put(W - 4, 2, 2, 1, 4); }, plain() { for (let k = 0; k < 5; k++) put(rng.i(4, W - 5), rng.i(4, H - 5), 1, 1, 4); }
  };
  R.arche = big ? 'arena' : rest ? 'rest' : kind === 'plain' ? 'plain' : rng.pick(zone.archetypes); A[R.arche]();
  clearDoors();
  // validate with two-cell clearance (about three player widths)
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && R.grid[at(x, y)] === 0;
  const wide = (x, y) => free(x, y) && free(x + 1, y) && free(x, y + 1) && free(x + 1, y + 1);
  const flood = ok => { const e = R.exits.find(q => q.side === entry), seen = new Uint8Array(W * H); let sx = Math.floor(e.x) - (e.nx > 0 ? 1 : 0), sy = Math.floor(e.z) - (e.nz > 0 ? 1 : 0); sx = Math.max(0, sx); sy = Math.max(0, sy); const q = [[sx, sy]]; seen[at(sx, sy)] = 1; while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of DIRS) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < W && b < H && !seen[at(a, b)] && ok(a, b)) { seen[at(a, b)] = 1; q.push([a, b]); } } } return seen; };
  let seen;
  for (let k = 0; ; k++) {
    seen = flood(wide);
    const reach = R.exits.every(e => { const cx = Math.floor(e.x) - (e.nx > 0 ? 1 : 0), cy = Math.floor(e.z) - (e.nz > 0 ? 1 : 0); return seen[at(Math.max(0, cx), Math.max(0, cy))] || seen[at(Math.max(0, cx - (e.nz ? 1 : 0)), Math.max(0, cy - (e.nx ? 1 : 0)))]; });
    let cov = new Uint8Array(W * H), c = 0, f = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (seen[at(x, y)]) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) cov[at(x + a, y + b)] = 1; } for (let i = 0; i < W * H; i++) { if (!R.grid[i]) f++; if (cov[i] && !R.grid[i]) c++; }
    if (reach && c / f > .8) { R.cover = cov; break; }
    if (k > 26) return null;
    for (let n = 0; n < 3; n++) { const x = rng.i(2, W - 5), y = rng.i(2, H - 5); put(x, y, 3, 3, 0); } clearDoors();
  }
  const one = flood(free); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (!R.grid[at(x, y)] && !one[at(x, y)]) { R.grid[at(x, y)] = 4; }
  // hazards
  if (hz.includes('belt') && !R.ring && !rest) for (let k = big ? 2 : rng.i(2, 3); k--;) { const v = rng.chance(.5), d = v ? rng.pick([2, 4]) : rng.pick([1, 3]); if (v) pave(big ? (k ? 9 : W - 11) : rng.i(3, W - 6), 2, 2, H - 4, d); else pave(2, big ? 8 : rng.i(3, H - 6), W - 4, 2, d); }
  if (hz.includes('press') && !rest) for (let k = big ? 3 : rng.i(3, 5), g = 0; k > 0 && g < 60; g++) { const x = rng.i(3, W - 6), y = rng.i(3, H - 6); if (nearDoor(R, x + 1, y + 1, 4) || R.presses.some(p => Math.hypot(p.x - x - 1, p.z - y - 1) < 5)) continue; let ok = 1; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) if (R.grid[at(x + a, y + b)]) ok = 0; if (!ok) continue; R.presses.push({ x: x + 1, z: y + 1, period: rng.pick([3.2, 3.8, 4.4]), t: rng.r(0, 3), h: 1, down: 0 }); k--; }
  if (hz.includes('slag') && !rest && !R.floor.some(f => f === 5 || f === 6)) { if (big) pave(12, 2, 2, H - 4, 5); else { const x = rng.i(5, W - 8); pave(x, 2, 2, H - 4, 5); pave(x, rng.i(4, H - 7), 2, 2, 7); } }
  if (hz.includes('gate') && !R.gates.length && !rest && !big) for (let k = 0, g = 0; k < 2 && g < 50; g++) { const x = rng.i(4, W - 5), y = rng.i(3, H - 6); if (free(x, y) && free(x, y + 1) && free(x, y + 2) && R.grid[at(x, y - 1)] && R.grid[at(x, y + 3)] && !nearDoor(R, x, y + 1, 4)) { R.gates.push({ x1: x + .5, z1: y, x2: x + .5, z2: y + 3 }); k++; } }
  for (const g of R.gates) { g.t = rng.r(0, 4); }
  const spot = (minD, r = 0) => { for (let g = 0; g < 80; g++) { const x = rng.i(2, W - 3), y = rng.i(2, H - 3); if (free(x, y) && one[at(x, y)] && R.floor[at(x, y)] < 5 && !nearDoor(R, x + .5, y + .5, minD) && !R.consoles.some(c => Math.hypot(c.x - x, c.z - y) < 5) && !R.presses.some(p => Math.hypot(p.x - x, p.z - y) < 2)) return { x: x + .5, z: y + .5 }; } return null; };
  if (hz.includes('console') && !rest && kind !== 'mini') for (let k = 0; k < (kind === 'boss' ? 0 : 2); k++) { const s = spot(3); if (s) R.consoles.push({ ...s, cd: 0 }); }
  if (kind === 'boss' && zi === 3) R.consoles.push({ x: 4.5, z: H - 4.5, cd: 0 }, { x: W - 4.5, z: H - 4.5, cd: 0 }, { x: W / 2, z: H - 5.5, cd: 0 });
  if (!rest && !big && zi !== 0 && rng.chance(.5)) for (let k = 0; k < 3; k++) { const s = spot(3); if (s) R.grid[at(Math.floor(s.x), Math.floor(s.z))] = 2; }
  if (secret) { const c = []; for (let x = 3; x < W - 3; x++) if (!R.grid[at(x, 1)] && !nearDoor(R, x, 1, 4)) c.push(x); if (c.length) { const x = rng.pick(c); R.grid[at(x, 0)] = 5; R.secretCell = at(x, 0); } }
  // only closed doors on special floors
  if (big) for (const e of R.exits) e.open = false;
  if (kind === 'wave' || kind === 'plain') { const mods = rng.shuffle(['rich', 'crib', 'quiet', '']); let i = 0; for (const e of R.exits) if (e.side !== entry) e.mod = only === 'plain' ? '' : mods[i++]; }
  R.light = [rng.r(-.5, .5), rng.r(0, 1), rng.next()];
  return R;
}
export function nearDoor(R, x, z, d) { return R.exits.some(e => Math.hypot(e.x - x, e.z - z) < d); }
