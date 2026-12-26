// Solid outlines for every kind of prop. The renderer builds the matching picture from the same numbers.
const S = {};
const rot = (p, lx, lz) => { const c = Math.cos(p.yaw), s = Math.sin(p.yaw); return [p.x + lx * c + lz * s, p.z - lx * s + lz * c]; };
export const place = rot;
S.house = (p, W) => { const w = p.w ??= 6, d = p.d ??= 5, h = p.h ??= 3.6, r = p.roof ??= 2.6; W.box(p.x, p.y + h / 2 - .5, p.z, w / 2, h / 2 + .5, d / 2, p.yaw); W.box(p.x, p.y + h + r / 2, p.z, w / 2 + .5, r / 2, d / 2 + .5, p.yaw, { gable: r }); };
S.tower = (p, W) => { const r = p.r ??= 3, h = p.h ??= 12; W.cyl(p.x, p.y + h / 2 - 1, p.z, r, h / 2 + 1); if (p.rim !== 0) W.cyl(p.x, p.y + h + .15, p.z, r + (p.rim ??= .7), .25); if (p.stairs) spiral(p, W); };
// Broad steps winding up a round tower
export const spiralSteps = p => { const n = Math.ceil(p.h / .5), out = []; for (let i = 0; i < n; i++) { const a = p.yaw + i * (1.75 / (p.r + 1.1)); out.push([Math.sin(a) * (p.r + 1.05), (i + 1) * p.h / n, Math.cos(a) * (p.r + 1.05), a]); } return out; };
const spiral = (p, W) => { for (const [x, y, z, a] of spiralSteps(p)) W.box(p.x + x, p.y + y - .16, p.z + z, 1.05, .16, 1.15, a); };
S.block = (p, W, L) => { p.hx ??= 2; p.hy ??= .3; p.hz ??= 2; const o = {}; if (p.move) { o.move = { x: p.x, y: p.y, z: p.z, ...p.move }; o.move.w ??= .6; } p.solid = W.box(p.x, p.y - p.hy, p.z, p.hx, p.hy, p.hz, p.yaw, o); if (p.move) o.move.y = p.y - p.hy; };
S.disc = (p, W) => { p.r ??= 3; p.hy ??= .4; W.cyl(p.x, p.y - p.hy, p.z, p.r, p.hy); };
S.stairs = (p, W) => { const n = p.n ??= 8, w = p.w ??= 3, rise = p.rise ??= .4, run = p.run ??= .7; for (let i = 0; i < n; i++) { const [x, z] = rot(p, 0, (i + .5) * run); const h = (i + 1) * rise; W.box(x, p.y + h / 2 - .5, z, w / 2, h / 2 + .5, run / 2 + .02, p.yaw); } };
// Plank bridge between two points with a gentle sag
export const planks = p => { const L = Math.hypot(p.x1 - p.x, p.z1 - p.z), n = Math.max(2, Math.round(L / .62)), a = Math.atan2(p.x1 - p.x, p.z1 - p.z), out = []; for (let i = 0; i <= n; i++) { const t = i / n; out.push([p.x + (p.x1 - p.x) * t, p.y + (p.y1 - p.y) * t - Math.sin(t * Math.PI) * p.sag, p.z + (p.z1 - p.z) * t, a]); } return out; };
S.bridge = (p, W, L) => { p.w ??= 2.6; p.sag ??= 1; p.y1 ??= L.field.y(p.x1, p.z1); for (const [x, y, z, a] of planks(p)) W.box(x, y - .12, z, p.w / 2, .12, .4, a); };
S.pier = (p, W) => { p.w ??= 3.4; p.len ??= 16; const [x, z] = rot(p, 0, p.len / 2); W.box(x, p.y - .15, z, p.w / 2, .15, p.len / 2, p.yaw); };
S.arch = (p, W) => { const w = p.w ??= 6, h = p.h ??= 6, t = p.t ??= 1.3; for (const q of [-1, 1]) { const [x, z] = rot(p, q * w / 2, 0); W.box(x, p.y + h / 2 - 1, z, t / 2, h / 2 + 1, t / 2, p.yaw); } W.box(p.x, p.y + h + t * .35, p.z, w / 2 + t * .7, t * .35, t * .6, p.yaw); };
S.wall = (p, W) => { p.len ??= 8; p.h ??= 1.2; W.box(p.x, p.y + p.h / 2 - .5, p.z, p.len / 2, p.h / 2 + .5, .32, p.yaw, { thin: p.h < 2 }); };
S.fence = (p, W) => { p.len ??= 6; W.box(p.x, p.y + .4, p.z, p.len / 2, .5, .1, p.yaw, { thin: true }); };
S.pillar = (p, W) => { p.h ??= 5; p.r ??= .55; W.cyl(p.x, p.y + p.h / 2 - .5, p.z, p.r * 1.1, p.h / 2 + .5); };
S.lamp = (p, W) => W.cyl(p.x, p.y + 1.5, p.z, .16, 1.6, { thin: true });
S.boulder = (p, W) => { const r = 1.05 * p.s; W.cyl(p.x, p.y + r * .28, p.z, r * .86, r * .62); };
S.crag = (p, W) => { p.h ??= 9 * p.s; p.r ??= 2.6 * p.s; W.cyl(p.x, p.y + p.h / 2 - 1.5, p.z, p.r * .82, p.h / 2 + 1.35); };
S.column = (p, W) => { p.r ??= 1.2; p.h ??= 3; W.cyl(p.x, p.y + p.h / 2 - 2, p.z, p.r, p.h / 2 + 2); };
for (const [k, r, h] of [['oak', .55, 3], ['blossom', .45, 2.4], ['pine', .42, 4], ['palm', .34, 5], ['willow', .6, 3], ['birch', .3, 4]]) S[k] = (p, W) => W.cyl(p.x, p.y + h * p.s / 2 - .3, p.z, r * p.s, h * p.s / 2 + .3, { thin: true });
S.stall = (p, W) => { W.box(p.x, p.y + .5, p.z, 1.5, .55, .7, p.yaw); W.box(p.x, p.y + 2.75, p.z, 1.9, .12, 1.4, p.yaw, { thin: true }); };
S.boat = (p, W) => { p.s ??= 1; W.box(p.x, p.y + .25, p.z, .85 * p.s, .4, 2.1 * p.s, p.yaw); };
S.cap = (p, W) => { p.r ??= 1.5; p.h ??= 1.2; W.cyl(p.x, p.y + p.h / 2, p.z, p.r, p.h / 2, { bounce: p.bounce ??= 19 }); };
S.crate = (p, W, L) => { const n = p.n ??= 3; const s = W.box(p.x, p.y + .55, p.z, .55, .55, .55, p.yaw, { breakable: true, seeds: n, prop: p }); for (let i = 0; i < n; i++) L.seeds.push({ x: p.x, y: p.y + .6, z: p.z, crate: p, k: L.seeds.length, a: i }); return s; };
S.chest = (p, W, L) => { const n = p.n ??= 5; W.box(p.x, p.y + .5, p.z, .7, .5, .5, p.yaw, { breakable: true, tough: true, seeds: n, prop: p }); for (let i = 0; i < n; i++) L.seeds.push({ x: p.x, y: p.y + .6, z: p.z, crate: p, k: L.seeds.length, a: i }); };
S.mill = (p, W) => { p.r ??= 2.6; p.h ??= 9; W.cyl(p.x, p.y + p.h / 2 - 1, p.z, p.r, p.h / 2 + 1); };
S.dome = (p, W) => { p.r ??= 5; const n = 14; for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + p.yaw; if (i === 0) continue; W.box(p.x + Math.sin(a) * p.r, p.y + 1.6, p.z + Math.cos(a) * p.r, p.r * .235, 2, .2, a); } W.cyl(p.x, p.y + p.r * .98, p.z, p.r * .42, .15); };
S.gear = (p, W) => { p.r ??= 4; p.t ??= .8; if (p.flat) W.cyl(p.x, p.y - p.t / 2, p.z, p.r, p.t / 2); };
S.ribs = (p, W) => { p.h ??= 7; for (let i = 0; i < 4; i++) for (const q of [-1, 1]) { const [x, z] = rot(p, q * 3.4, (i - 1.5) * 3.2); W.cyl(x, p.y + 1.6, z, .35, 2.2, { thin: true }); } };
S.goal = (g, W) => { W.cyl(g.x, g.y + .1, g.z, 1.9, .28); W.cyl(g.x, g.y + 1.6, g.z, .55, 1.6, { thin: true }); };
S.exit = (e, W) => { const p = { x: e.x, z: e.z, yaw: e.yaw }; for (const q of [-1, 1]) { const [x, z] = rot(p, q * 2.9, 0); W.cyl(x, e.y + 2.4, z, .6, 2.6); } };
S.train = (p, W) => { for (const [lz, len] of [[-6.6, 2.7], [0, 2.9], [6.4, 2.9]]) { const [x, z] = rot(p, 0, lz); W.box(x, p.y + 1.6, z, 1.35, 1.6, len, p.yaw); } };
export const SOLID = S;
