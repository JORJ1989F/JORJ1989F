// The ten stations. Each has build() (machines), start() (reset), tick() (play) and spin() (idle motion).
import { THREE, M, Kit, rbox, rev, cylG, tubeG, mergeG, label, hand, workSteel, Sparks, Steam, lerp, clamp, sstep, damp, rnd, rr, camera, paintTex } from './engine.js';
import { forkParams, makeFork, shapeFork, workFork, forkOutline, forkFns, ROOT, slotCentre } from './fork.js';
import * as A from './audio.js';

export const SPACING = 46;
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const ray = new THREE.Raycaster(), hitP = V(), pl = new THREE.Plane();
let ui, G;
export function link(u, g) { ui = u; G = g; }

/* ---------- the workpiece in hand ---------- */
export const heroMat = workSteel({ rough: .52 });
export const hero = new THREE.Group();
let P = forkParams(0); const heroGeo = makeFork(P), heroMesh = new THREE.Mesh(heroGeo, heroMat); heroMesh.castShadow = heroMesh.receiveShadow = true; hero.add(heroMesh);
export const H = {
  set(stage, ex) { P = forkParams(stage, ex); shapeFork(heroGeo, P); return P; },
  mix(p) { P = p; shapeFork(heroGeo, P); return P; }, get P() { return P; },
  work(f) { workFork(heroGeo, f); }, defect(t, a) { heroMat.userData.u.uDef.value = t; if (a) heroMat.userData.u.uA.value.set(...a); },
  finish(r, pol = .09) { heroMat.roughness = r; heroMat.userData.u.uPol.value = pol; },
  to(parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { parent.add(hero); hero.position.set(x, y, z); hero.rotation.set(rx, ry, rz); hero.visible = true; heroMesh.position.set(0, 0, 0); },
  mesh: heroMesh,
};
export const forkGeo = (stage, lo = 0, ex) => makeFork(forkParams(stage, ex), lo ? { nx: 64, nb: 1, k: 2 } : { nx: 88, nb: 2, k: 2 });
const handR = hand(false), handL = hand(true);
function grip(h, parent, x, y, z, rx = 0, ry = 0, rz = 0) { parent.add(h); h.position.set(x, y, z); h.rotation.set(rx, ry, rz); h.visible = true; }
export function putAway() { hero.removeFromParent(); handR.removeFromParent(); handL.removeFromParent(); H.defect(0); H.work(0); H.finish(.52); }

class Pile { // instanced forks with little tossing animations
  constructor(parent, geo, mat, max) { this.m = new THREE.InstancedMesh(geo, mat, max); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; this.m.count = 0; this.fly = []; this.max = max; this.o = new THREE.Object3D(); parent.add(this.m); }
  put(i, p, e, s = 1) { this.o.position.set(...p); this.o.rotation.set(...e); this.o.scale.setScalar(s); this.o.updateMatrix(); this.m.setMatrixAt(i, this.o.matrix); this.m.instanceMatrix.needsUpdate = true; if (i >= this.m.count) this.m.count = i + 1; }
  add(p, e) { if (this.m.count < this.max) this.put(this.m.count, p, e); }
  toss(from, fe, to, te, T = .55, arc = .6) { if (this.m.count >= this.max) return; const i = this.m.count; this.put(i, from, fe); this.fly.push({ i, from, fe, to, te, T, arc, t: 0 }); }
  tick(dt) { this.fly = this.fly.filter(f => { f.t = Math.min(1, f.t + dt / f.T); const k = f.t, L = (a, b) => a.map((v, j) => lerp(v, b[j], k)); const p = L(f.from, f.to), e = L(f.fe, f.te.map((v, j) => v)); p[1] += Math.sin(k * PI) * f.arc; e[2] += Math.sin(k * PI) * .25; this.put(f.i, p, e); if (k >= 1 && f.arc > .05) A.clank(.09, 2300 + Math.random() * 900); return k < 1; }); }
  clear(n = 0) { this.m.count = n; this.fly = []; }
}
const aim = (I, g, n, c) => { ray.setFromCamera(I.ndc, camera); const w = g.localToWorld(V(...c)); pl.setFromNormalAndCoplanarPoint(V(...n), w); return ray.ray.intersectPlane(pl, hitP) ? g.worldToLocal(hitP.clone()) : null; };
const feet = (k, x0, x1, z0, z1) => { for (const x of [x0, x1]) for (const z of [z0, z1]) { k.cyl(M.dark, .45, .35, x, .17, z); k.cyl(M.steel, .16, .8, x, .6, z); } };
const S = []; export const stations = S;
const sum = a => a.reduce((x, y) => x + y, 0), avg = a => a.length ? sum(a) / a.length : 0;

/* ================= 1. slitting line ================= */
function ribbonGeo(n, w) { const g = new THREE.BufferGeometry(), I = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 4), 2)); for (let i = 0; i < n - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I); g.userData.w = w; return g; }
function ribbonSet(g, pts, z = 0) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, w = g.userData.w / 2; let d = 0; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, s = dx < 0 ? -1 : 1; if (i) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); for (let q = 0; q < 2; q++) { const j = i * 2 + q; p.setXYZ(j, pts[i][0], pts[i][1], z + (q ? w : -w)); n.setXYZ(j, -dy / l * s, dx / l * s, 0); u.setXY(j, d * .12, (z + (q ? w : -w)) * .1); } } p.needsUpdate = n.needsUpdate = u.needsUpdate = true; g.computeBoundingSphere(); }
S.push({
  id: 'slitting', name: 'Slitting the coil', verb: 'Run the line', hold: true, cam: [[-10.5, 16.2, 15.5], [-1.2, 10.4, .2], 36],
  how: 'Hold to run the line. Drag up or down to set the brake and keep strip tension in the green.', keys: 'Hold Space to run. Up and Down set the brake.',
  fact: 'A wide stainless coil is cut lengthwise by circular knives into strips just wide enough for one fork blank.', focus: () => V(-3.5, 10.6, 1.2), light: 1,
  build(g) {
    const k = new Kit();
    k.box(M.teal, 7, 1.6, 7.5, 7, .8, 0, .15).box(M.teal, 3, 11, 1.6, 7, 6, -4.4, .2).cyl(M.dark, 1.2, 1.4, 7, 11, -3.2, 'z').box(M.teal, 4.2, 9, 1.2, -8.2, 4.7, -3.9, .15).box(M.teal, 4.2, 9, 1.2, -8.2, 4.7, 3.9, .15).box(M.grey, 6, 1, 9.6, -8.2, .5, 0, .15);
    for (const z of [-3.9, 3.9]) { k.box(M.teal, 3.2, 3.2, 1.1, -8.2, 10.4, z, .14).box(M.dark, 1.5, .9, .35, -8.2, 11.2, z + Math.sign(z) * .7, .06).box(M.dark, 1.5, .9, .35, -8.2, 9.4, z + Math.sign(z) * .7, .06).cyl(M.steel, .2, 1.8, -8.2, 12.6, z).cyl(M.brass, .5, .25, -8.2, 13.2, z); k.bolts([-9.4, -7], [9.2, 11.6], [z + .62 * Math.sign(z)], z > 0 ? 'z' : '-z', .16); }
    k.box(M.dark, 1.2, .5, 7.2, -5.9, 9.75, 0, .08).cyl(M.steel, .32, 7, -5.4, 10.02, 0, 'z').cyl(M.steel, .32, 7, -11.3, 9.95, 0, 'z').box(M.dark, .9, 6, .7, -11.3, 6.9, -3.7).box(M.dark, .9, 6, .7, -11.3, 6.9, 3.7);
    k.box(M.grey, 2.2, 9, 1.6, -19, 4.5, -4, .2).cyl(M.dark, .7, 7, -19, 9.4, -.4, 'z').box(M.yellow, .25, 4.2, .25, -4.5, 2.1, 7.4).box(M.yellow, .25, 4.2, .25, 9, 2.1, 7.4).box(M.yellow, 13.6, .25, .25, 2.2, 4.1, 7.4).box(M.yellow, 13.6, .25, .25, 2.2, 2.2, 7.4);
    k.into(g);
    this.coil = new THREE.Group(); this.coil.position.set(7, 11, 0); g.add(this.coil);
    const side = rev([[2.6, 0], [7, 0]], 96); { const p = side.attributes.position, u = side.attributes.uv, n = side.attributes.normal; for (let i = 0; i < p.count; i++) { u.setXY(i, .5 + p.getX(i) / 14.05, .5 + p.getZ(i) / 14.05); n.setXYZ(i, 0, 1, 0); } }
    const sA = new THREE.Mesh(side, M.coilSide); M.coilSide.side = THREE.DoubleSide; sA.rotation.x = PI / 2; sA.position.z = 2.5; const sB = sA.clone(); sB.position.z = -2.5; sB.rotation.x = -PI / 2;
    const rim = new THREE.Mesh(rev([[7, -2.5], [7, 2.5]], 128), M.strip); rim.rotation.x = PI / 2; for (const m of [sA, sB, rim]) { m.castShadow = m.receiveShadow = true; } this.wind = new THREE.Group(); this.wind.add(sA, sB, rim); this.coil.add(this.wind);
    const mk = new Kit(); mk.cyl(M.dark, 1.5, 6.4, 0, 0, 0, 'z'); for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; mk.box(M.steel, 1.7, 2.6, 5.2, Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0, .2, 0, 0, a); mk.bolt(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 2.62, 'z', .22); } mk.cyl(M.steel, .5, .5, 0, 0, 3.3, 'z'); mk.into(this.coil);
    this.arb = []; for (const s of [1, -1]) { const a = new THREE.Group(), q = new Kit(); q.cyl(M.steel, .38, 7.6, 0, 0, 0, 'z'); for (const z of [-2.5, -.83, .83, 2.5]) q.rev(M.mirror, [[.38, -.12], [.92, -.12], [.97, -.02], [.97, .06], [.92, .12], [.38, .12]], 0, 0, z + s * .07, 'z'); for (const z of [-1.66, 0, 1.66]) q.rev(M.rubberB, [[.38, -.6], [.86, -.6], [.86, .6], [.38, .6]], 0, 0, z, 'z'); q.bolts([.2, -.2], [.2, -.2], [3.8], 'z', .07); q.into(a); a.position.set(-8.2, 10.05 + s * .93, 0); g.add(a); this.arb.push(a); }
    this.web = new THREE.Mesh(ribbonGeo(48, 5), M.strip); this.cut = [-1.68, 0, 1.68].map(() => new THREE.Mesh(ribbonGeo(48, 1.64), M.strip)); for (const m of [this.web, ...this.cut]) { m.castShadow = m.receiveShadow = true; g.add(m); }
    this.rew = [-1.72, 0, 1.72].map(z => { const m = new THREE.Mesh(rev([[.7, -.82], [2.6, -.82], [2.6, .82], [.7, .82]], 72), M.steel); m.rotation.x = PI / 2; m.position.set(-19, 9.4, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; });
    this.T = .55; this.v = 0; this.m = 0; this.brake = .5; this.shape(0);
  },
  shape(t) {
    const R = 7 - this.m / 60 * .9, cx = 7, cy = 11, ex = -5.4, ey = 10.36, d = Math.hypot(cx - ex, cy - ey), a = Math.atan2(ey - cy, ex - cx), b = Math.acos(R / d), th = a - b, tx = cx + R * Math.cos(th), ty = cy + R * Math.sin(th);
    this.wind.scale.set(R / 7, R / 7, 1); const pts = [], sag = (1 - this.T) * 2.0 + .05, fl = Math.max(0, this.T - .72) * .12 + (this.v > .1 ? .012 : 0);
    for (let i = 0; i < 48; i++) { const u = i / 47; if (u < .35) { const q = .9 * (1 - u / .35), an = th - q; pts.push([cx + (R + .02) * Math.cos(an), cy + (R + .02) * Math.sin(an)]); } else { const s = (u - .35) / .65; pts.push([lerp(tx, ex, s), lerp(ty, ey, s) - Math.sin(s * PI) * sag * .55 + Math.sin(s * 9 + t * 60) * fl * Math.sin(s * PI)]); } }
    ribbonSet(this.web.geometry, pts);
    this.cut.forEach((c, j) => { const q = [], z = (j - 1) * 1.72, lo = Math.max(0, .5 - this.T) * 2; for (let i = 0; i < 48; i++) { const s = i / 47, x = lerp(-8.2, -18.3, s); let y = s < .32 ? lerp(10.06, 10.28, s / .32) : lerp(10.28, 11.95, (s - .32) / .68); y -= Math.sin(Math.max(0, (s - .32) / .68) * PI) * (.5 + lo + j * .1); q.push([x, y + Math.sin(t * 47 + j * 2 + s * 7) * .012 * (this.v > .1)]); } ribbonSet(c.geometry, q, z); });
    if (!this.pre) { this.pre = new THREE.Mesh(ribbonGeo(4, 5), M.strip); this.web.parent.add(this.pre); ribbonSet(this.pre.geometry, [[-5.4, 10.36], [-6.3, 10.2], [-7.4, 10.08], [-8.2, 10.06]]); this.pre.receiveShadow = true; }
  },
  start() { this.T = .3; this.v = 0; this.m = 0; this.brake = .35; this.inb = 0; this.tot = 0; this.warn = 0; ui.action('Run the line', true); },
  tick(dt, I, t) {
    const run = I.act || I.down; this.v = damp(this.v, run ? 5.2 : 0, 2.2, dt);
    if (I.down) this.brake -= I.dy * .9; this.brake = clamp(this.brake + (I.up - I.dn) * dt * .5, 0, 1);
    const drift = Math.sin(t * .9) * .10 + Math.sin(t * 2.3 + 1) * .05 + (this.m / 60) * .17; this.T = damp(this.T, clamp(this.brake + (this.v > .5 ? drift : -.08), 0, 1), 3.2, dt);
    const ok = this.T > .5 && this.T < .68, run2 = this.v > 1;
    if (run2) { this.tot += dt; if (ok) this.inb += dt; this.m += this.v * dt; } if (run2 && !ok) { this.warn += dt; if (this.warn > 1.4) { this.warn = -1.5; ui.toast(this.T < .5 ? 'Slack strip: edges will wander. More brake.' : 'Too tight: the strip is stretching. Less brake.', 0); } }
    ui.meter({ label: 'Strip tension', v: this.T * 10, lo: 5, hi: 6.8, max: 10, unit: 'kN', d: 1 }); ui.count(`${Math.min(60, this.m).toFixed(0)} of 60 m slit`);
    A.loop('motor', run2 ? .12 : .02, 40 + this.v * 9); A.loop('grind', this.v * .012); A.loop('roll', this.v * .03);
    if (this.m >= 60) G.finish(clamp(35 + 70 * this.inb / this.tot, 0, 100), `Tension held ${Math.round(100 * this.inb / this.tot)}% of the run`);
  },
  spin(dt, t, on) { const v = on ? this.v : 1.4; this.coil.rotation.z -= -v * dt / 7; this.arb[0].rotation.z += v * dt; this.arb[1].rotation.z -= v * dt; this.rew.forEach(r => r.rotation.y -= v * dt / 2.6); M.strip.roughnessMap.offset.x -= v * dt * .12; if (on) this.shape(t); },
});

/* ================= 2. blanking press ================= */
const flatShape = pad => { const F = forkFns(forkParams(0)), s = [], n = 40; for (let i = 0; i <= n; i++) s.push([i / n * 1.96, F.w(i / n) + pad]); for (let i = n; i >= 0; i--) s.push([i / n * 1.96, -F.w(i / n) - pad]); return s; };
function press(g, o) { // straight-side press shell shared by stations 2, 4 and 5
  const k = new Kit(), { w = 10, d = 6, zb = -4.2, col = M.teal, crown = 17.5, bed = 8.9 } = o;
  k.box(col, w, bed - 1, d, 0, (bed - 1) / 2 + .5, zb / 2 - .2, .2).box(M.dark, w + .6, .5, d + .6, 0, .25, zb / 2 - .2, .1).box(M.tool, w - .8, .7, d - .4, 0, bed - .25, zb / 2, .06);
  for (const s of [-1, 1]) k.box(col, 1.5, crown - bed + 6, d * .5, s * (w / 2 - .75), (crown + bed) / 2 + 2, zb - .6, .18);
  k.box(col, w, crown - bed + 7, 1.2, 0, (crown + bed) / 2 + 2.5, zb - 1.8, .1).box(col, w + .3, 6, d, 0, crown + 3.4, zb / 2 - .8, .25);
  for (const x of [-w / 2 + .6, w / 2 - .6]) k.box(M.tool, .5, 6, 1, x * .86, crown - 2.2, zb * .55, .05);
  k.bolts([-w / 2 + .9, w / 2 - .9], [bed + .12], [-.4, zb + 1], 'y', .2); k.bolts([-w / 2 + .7, 0, w / 2 - .7], [crown + 1, crown + 5.6], [zb / 2 - .8 + d / 2], 'z', .22);
  k.tube(M.greyHose, [[w / 2 - .4, crown + 2, .6], [w / 2 + .9, crown, 1], [w / 2 + .8, 12, .8], [w / 2 + .2, 7, .2]], .16); k.box(M.grey, 1.7, 2.6, .8, w / 2 + 1, 12.6, -1.6, .08).cyl(M.red, .24, .2, w / 2 + 1, 13.3, -1.15, 'z').cyl(M.lampG, .17, .16, w / 2 + .7, 12.3, -1.15, 'z').cyl(M.dark, .17, .16, w / 2 + 1.3, 12.3, -1.15, 'z');
  k.into(g);
  const fly = new THREE.Group(), q = new Kit(); q.rev(M.dark, [[.6, -.5], [2.5, -.5], [2.5, -.7], [3.1, -.7], [3.1, .7], [2.5, .7], [2.5, .5], [.6, .5]], 0, 0, 0, 'x'); for (let i = 0; i < 5; i++) { const a = i * PI * .4; q.box(M.yellow, .1, .5, .18, .72, Math.cos(a) * 2.8, Math.sin(a) * 2.8, .02, -a); } q.cyl(M.steel, .6, 1.8, 0, 0, 0, 'x'); q.into(fly); fly.position.set(w / 2 + 1.4, crown + 3.4, zb / 2); g.add(fly); return fly;
}
S.push({
  id: 'blanking', name: 'Punching the blanks', verb: 'Strike', cam: [[3.9, 15.0, 11.2], [.1, 8.55, 2.1], 35],
  how: 'The strip feeds one pitch at a time. Strike as the pilot mark lines up with zero.', keys: 'Press Space to strike.',
  fact: 'One stroke shears a flat blank from the strip. A long handle, two angled shoulders and a square head: no tines yet.', focus: () => V(0, 9.4, 1.9),
  build(g) {
    this.fly = press(g, { w: 10.5, crown: 16.2 }); const k = new Kit();
    k.box(M.tool, 5.4, .8, 3.7, 0, 9.5, -1.7, .05).box(M.tool, 1.1, .16, 3.5, -2.1, 9.98, -1.7, .02).box(M.tool, 1.1, .16, 3.5, 2.1, 9.98, -1.7, .02); k.bolts([-2.4, 2.4], [10.06], [-3, -.4], 'y', .15);
    for (const x of [-2.3, 2.3]) for (const z of [-3.1, -.35]) k.cyl(M.mirror, .2, 3.6, x, 11.4, z, 'y', .04, 32);
    k.box(M.dark, 3.6, .3, 3.2, -7.2, 9.7, -1.7, .05).cyl(M.steel, .35, 3, -6, 10.0, -1.7, 'z').cyl(M.steel, .35, 3, -6, 10.78, -1.7, 'z').box(M.teal, 1.6, 2.6, .7, -6, 10.4, -3.5, .1).box(M.teal, 1.6, 2.6, .7, -6, 10.4, .1, .1); k.into(g);
    // chute tray like the one in the film
    this.tray = new THREE.Group(); this.tray.position.set(0, 8.45, 3.3); this.tray.rotation.x = .42; g.add(this.tray);
    const q = new Kit(); q.box(M.steel, 4.1, .08, 5.3, 0, -.1, .3, .03).box(M.steel, .08, 1.0, 5.3, -2.05, .35, .3, .03).box(M.steel, .08, 1.0, 5.3, 2.05, .35, .3, .03).box(M.steel, 4.1, .8, .08, 0, .25, 2.95, .03); q.box(M.dark, 3.4, 4.5, .4, 0, -2.7, 1.6, .05); q.into(this.tray);
    const ramG = this.ram = new THREE.Group(), r = new Kit(); r.box(M.teal, 7.4, 3.4, 3.6, 0, 5.2, -1.9, .15).box(M.tool, 5.6, .9, 3.8, 0, 2.95, -1.7, .05).box(M.tool, 3.2, 1.0, 3, 0, 2.0, -1.7, .05); for (const x of [-2.3, 2.3]) for (const z of [-3.1, -.35]) r.rev(M.brass, [[.21, 1.9], [.4, 1.9], [.4, 2.6], [.21, 2.6]], x, 0, z, 'y', 32); r.bolts([-2, 0, 2], [2.95], [.21], 'z', .13);
    const punch = new THREE.ExtrudeGeometry(new THREE.Shape(flatShape(0).map(p => new THREE.Vector2(p[0], p[1]))), { depth: 1.0, bevelEnabled: false }); punch.rotateX(-PI / 2); punch.rotateY(PI / 2); punch.translate(0, .72, -.72); r.add(M.mirror, punch); r.into(ramG); ramG.position.y = 10; g.add(ramG);
    this.p = .46; const W = 2.3, solid = rbox(this.p, .025, W, .004, 1); solid.translate(0, 0, -1.7);
    const sh = new THREE.Shape([[-this.p / 2, -W / 2], [this.p / 2, -W / 2], [this.p / 2, W / 2], [-this.p / 2, W / 2]].map(q => new THREE.Vector2(...q))), ho = new THREE.Path(flatShape(.004).map(q => new THREE.Vector2(q[1], q[0] - .98))); sh.holes.push(ho); const hg = new THREE.ExtrudeGeometry(sh, { depth: .025, bevelEnabled: false }); hg.rotateX(PI / 2); hg.translate(0, .0125, -1.7);
    this.sol = new THREE.InstancedMesh(solid, M.strip, 18); this.hol = new THREE.InstancedMesh(hg, M.strip, 14); for (const m of [this.sol, this.hol]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
    const mark = new Kit(); mark.box(M.red, .02, .015, .22, 0, 10.08, -.33, .004).add(M.brass, rev([[0, -.35], [.07, -.05], [.07, .5], [0, .5]], 20), 0, 10.6, -.25); mark.into(g);
    this.mat = workSteel({ rough: .55 }); this.pile = new Pile(this.tray, forkGeo(0, 1), this.mat, 60); this.o = -.46; this.lay(); this.seed();
  },
  rest(i) { const lay = Math.floor(i / 7); return [[((i * 3) % 7 - 3) * .5 + rr(-.12, .12), .0 + lay * .045 + rr(0, .05), 2.75 - rr(0, .7)], [rr(-.03, .05), PI / 2 + rr(-.22, .22), rr(-.03, .03)]]; },
  seed() { this.pile.clear(); for (let i = 0; i < 24; i++) this.pile.add(...this.rest(i)); },
  lay() { const o = new THREE.Object3D(); for (let i = 0; i < 18; i++) { o.position.set(-i * this.p + this.o, 10.075, 0); o.updateMatrix(); this.sol.setMatrixAt(i, o.matrix); } for (let i = 0; i < 14; i++) { o.position.set((i + 1) * this.p + this.o, 10.075, 0); o.updateMatrix(); this.hol.setMatrixAt(i, o.matrix); } this.sol.instanceMatrix.needsUpdate = this.hol.instanceMatrix.needsUpdate = true; },
  start() { this.o = -.46; this.n = 0; this.pts = []; this.r = -1; this.seed(); ui.action('Strike'); },
  tick(dt, I) {
    if (this.r < 0) {
      const sp = this.o < -.13 ? .85 : .19 + this.n * .008; this.o += sp * dt; A.loop('motor2', this.o < -.13 ? .08 : .03);
      if (I.actDown) { this.r = 0; this.err = this.o * 100; this.hitDone = 0; }
      else if (this.o > .1) { this.o = -.46; this.pts.push(0); ui.toast('Missed the pitch', 0); A.hit(.2, 500); this.n++; }
    } else {
      this.r += dt; if (this.r > .07 && !this.hitDone) {
        this.hitDone = 1; const e = Math.abs(this.err), s = clamp(104 - Math.max(0, e - .8) * 11, 0, 100); this.pts.push(s); this.n++; A.thump(1.1, 62); A.clank(.16, 1500); G.shake(.05);
        ui.toast(e < 1.2 ? 'On the mark' : `${this.err < 0 ? 'Early' : 'Late'} by ${e.toFixed(1)} mm`, s > 70 ? 1 : 0);
        this.pile.toss([this.err * .003, 1.1, -3.2], [0, PI / 2, 0], ...this.rest(this.pile.m.count), .5, .15);
      }
      if (this.r > .42) { this.r = -1; this.o = -.46; }
    }
    const q = this.r < 0 ? 0 : this.r < .08 ? sstep(0, .08, this.r) : 1 - sstep(.13, .4, this.r); this.ram.position.y = 10 - q * .72; this.lay();
    ui.meter({ label: 'Pilot position', v: clamp(this.o * 100, -14, 10), lo: -1.6, hi: 1.6, min: -14, max: 14, unit: 'mm', d: 1 }); ui.count(`${this.n} of 12 strokes`); A.loop('motor', .07, 52);
    if (this.n >= 12 && this.r < 0) G.finish(avg(this.pts), `${this.pts.filter(p => p > 70).length} clean blanks from 12 strokes`);
  },
  spin(dt, t, on) { this.fly.rotation.x += dt * 5; this.pile.tick(dt); if (!on) { const c = t % 1.9; this.ram.position.y = 10 - (c < .5 ? Math.sin(c / .5 * PI) * .72 : 0); } },
});

/* ================= 3. cross rolling ================= */
S.push({
  id: 'rolling', name: 'Cross-rolling the head', verb: 'Feed the rolls', hold: true, cam: [[-3.9, 12.9, 6.4], [.05, 10.15, .1], 34],
  how: 'Hold to push the head between the rolls. Let go when it reaches 1.20 mm.', keys: 'Hold Space to feed, release to pull back.',
  fact: 'Rolling squeezes the 2.5 mm head to about half its thickness, so the bowl spreads wide while the handle stays stiff.', focus: () => V(-.45, 10.1, .3),
  build(g) {
    const k = new Kit();
    k.box(M.green, 9, 7, 8, 1.5, 3.5, -.5, .3).box(M.green, 8, 15, 2.2, 1.5, 10.5, -5.2, .3).box(M.green, 7, 4, 7, 2, 18, -2.4, .4).box(M.green, 2.4, 13, 2.2, 5.6, 11, 2.6, .5).box(M.dark, 9.6, .5, 8.6, 1.5, .25, -.5, .1);
    k.box(M.grey, 3.4, .22, 1.6, -2.7, 9.62, -1.9, .04).box(M.grey, .3, 9.4, 1.4, -4.0, 4.8, -1.9, .06).box(M.steel, .9, .1, .1, -.72, 9.86, .32, .02).box(M.steel, .9, .1, .1, -.72, 9.86, -.32, .02); k.cyl(M.dark, .1, .9, -2.9, 10.1, .6);
    k.bolts([-.8, 1.5, 3.8], [15.5, 13], [-4.05], 'z', .26); k.box(M.steel, 3.4, .12, 1.7, 3.7, 9.4, 1.5, .03, 0, 0, -.2); k.into(g);
    this.rolls = [1, -1].map(s => { const r = new THREE.Group(), q = new Kit(); q.rev(M.mirror, [[1.2, -1.75], [2.28, -1.75], [2.4, -1.63], [2.4, 1.63], [2.28, 1.75], [1.2, 1.75]], 0, 0, -.2, 'z', 96); q.cyl(M.dark, 1.2, 7, 0, 0, -.4, 'z').rev(M.grease, [[1.2, 1.62], [1.42, 1.66], [1.38, 1.86], [1.2, 1.94]], 0, 0, 0, 'z').cyl(M.steel, .95, 1.2, 0, 0, 3.5, 'z').rev(M.dark, [[1.4, -.12], [1.9, -.12], [1.9, 0], [1.4, 0]], 0, 0, 1.6, 'z'); q.bolts([.45, -.45], [.45, -.45], [4.1], 'z', .12); q.box(M.dark, .5, .3, .05, 0, 1.75, 1.56, .02); q.into(r); r.position.set(.35, 10 + s * 2.415, 0); g.add(r); return r; });
    this.mat = workSteel({ rough: .55 }); this.src = new Pile(g, forkGeo(0, 1), this.mat, 12); this.out = new Pile(g, forkGeo(1, 1), this.mat, 12);
  },
  start() { this.n = 0; this.pts = []; this.src.clear(); this.out.clear(); for (let i = 0; i < 9; i++) this.src.add([-3.5 + rr(-.05, .05), 9.76 + i * .027, -1.6 + rr(-.03, .03)], [0, rr(-.05, .05), 0]); this.next(); ui.action('Feed the rolls', true); },
  next() { this.th = 2.5; this.x = -2.6; this.fed = 0; this.done = 0; this.rate = [.55, .72, .62, .9][this.n]; H.to(this.g, this.x, 10, .0); H.work(0); H.finish(.5); H.set(0); grip(handR, hero, .42, 0, 0, .1, .18, .06); },
  tick(dt, I) {
    const hold = (I.act || I.down) && !this.done, xin = -1.55;
    if (hold) this.fed = 1; this.x = damp(this.x, this.done ? -3.9 : hold ? xin : -2.3, this.done ? 5 : 8, dt); const tip = this.x + H.P.L, inside = sstep(.05, .4, tip - .02);
    if (inside > .5 && hold) { this.th = Math.max(.55, this.th - this.rate * dt * (1 + Math.sin(performance.now() / 90) * .15)); H.set(clamp((2.5 - this.th) / 1.3, 0, 1.45) * .999 > .999 ? .999 : clamp((2.5 - this.th) / 1.3, 0, .999)); if (this.th < 1.2) { const k = (1.2 - this.th) * .5, p = H.P; for (let i = 7; i < 11; i++) { p.w[i] *= 1 + k * .3; p.t[i] *= 1 - k * .55; } H.mix(p); } H.finish(lerp(.5, .3, clamp((2.5 - this.th) / 1.3))); }
    hero.position.set(this.x, 10 + (inside > .5 && hold ? (Math.random() - .5) * .008 : 0), .0); hero.rotation.z = damp(hero.rotation.z, hold ? 0 : .03, 6, dt);
    A.loop('roll', hold && inside > .5 ? .5 : .05, 260 + (2.5 - this.th) * 130); A.loop('motor', .1, 44);
    if (!hold && this.fed && !this.done && this.th < 2.3) {
      this.done = .001; const e = this.th - 1.2, s = clamp(104 - Math.max(0, Math.abs(e) - .02) * 230, 0, 100); this.pts.push(s); A.clank(.12, 2400); ui.toast(Math.abs(e) < .05 ? `${this.th.toFixed(2)} mm. On gauge` : e > 0 ? `${this.th.toFixed(2)} mm. Still thick` : `${this.th.toFixed(2)} mm. Rolled too thin`, s > 70);
    } else if (!hold && this.fed && !this.done) this.fed = 0;
    if (this.done) { this.done += dt; if (this.done > .75) { this.n++; this.out.add([-3.3, 9.76 + this.n * .03, -2.2], [0, rr(-.1, .1), 0]); this.src.m.count = Math.max(0, this.src.m.count - 1); if (this.n >= 4) return G.finish(avg(this.pts), `Average ${(avg(this.pts)).toFixed(0)}% on gauge over 4 heads`); this.next(); } }
    ui.meter({ label: 'Head thickness', v: this.th, lo: 1.14, hi: 1.26, min: .6, max: 2.6, unit: 'mm', d: 2, rev: 1 }); ui.count(`Blank ${Math.min(4, this.n + 1)} of 4`);
  },
  spin(dt) { this.rolls[0].rotation.z += dt * 1.9; this.rolls[1].rotation.z -= dt * 1.9; },
});

/* ================= 4. trim and tine die ================= */
S.push({
  id: 'tines', name: 'Trimming and cutting tines', verb: 'Foot pedal', cam: [[-4.9, 13.7, 5.6], [-.35, 9.95, .1], 33],
  how: 'Drag the blank into the lit slot until it seats, then press the pedal. Trim in the left slot, cut the tines in the right.', keys: 'Drag with the mouse, Space for the pedal.',
  fact: 'The first slot trims the outline. The second punches three narrow slugs out of the head and leaves four tines.', focus: () => V(-.25, 10.05, .15),
  build(g) {
    this.fly = press(g, { w: 11, zb: -6, d: 9, crown: 16.4 }); const k = new Kit(), D = 3.4, X = 1.7;
    k.box(M.tool, 7, .5, 6.6, .6, 8.95, 0, .05).box(M.tool, D, .75, 4.6, X, 9.57, 0, .04).box(M.tool, D, 1.5, 4.6, X, 10.83, 0, .04); for (const [z, w] of [[-1.85, .9], [0, .98], [1.85, .9]]) k.box(M.tool, D, .16, w, X, 10.0, z, .01); k.box(M.hole, 2.2, .14, 4.4, X + .5, 10.005, 0, .01);
    k.bolts([.4, 3], [11.58], [-1.9, 0, 1.9], 'y', .17); k.bolts([-2.2, 3.7], [9.2], [-2.8, 2.8], 'y', .17); for (const x of [-1.9, -1.5]) for (let i = 0; i < 6; i++) k.cyl(M.hole, .08, .02, x + (i % 2) * .2, 9.2, -2 + i * .8, 'y', .001, 20);
    for (const z of [-2.75, 2.75]) k.cyl(M.mirror, .24, 4.4, 2.6, 11.2, z, 'y', .04, 32);
    k.box(M.grey, 3.4, .25, 2.6, -4.4, 9.2, -2.9, .05).box(M.grey, .5, 9, 2, -4.6, 4.6, -2.9, .05); k.into(g);
    const tag = label(['SF-1204-T4'], 1.25, .26, { bg: '#6b665c', fg: '#e8e4d8', border: 0, metal: .8, rough: .45, fs: 110 }); tag.rotation.y = -PI / 2; tag.position.set(-.012, 10.62, 0); g.add(tag);
    this.lamps = [-.94, .94].map(z => { const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 12), M.lampG.clone()); m.position.set(-.02, 10.3, z + .42); g.add(m); return m; });
    const a = label(['Trim'], .5, .22, { bg: '#6b665c', fg: '#e8e4d8', border: 0, metal: .8, fs: 150 }), b = label(['Tines'], .5, .22, { bg: '#6b665c', fg: '#e8e4d8', border: 0, metal: .8, fs: 150 }); a.rotation.y = b.rotation.y = -PI / 2; a.position.set(-.012, 10.3, -.98); b.position.set(-.012, 10.3, .9); g.add(a, b);
    this.ram = new THREE.Group(); const r = new Kit(); r.box(M.teal, 6.5, 3, 5.2, 1.4, 4.6, -.4, .15).box(M.tool, 4.2, .8, 6.3, 1.8, 2.8, 0, .05); for (const z of [-.94, .94]) r.box(M.mirror, 1.3, .9, .5, .9, 2.0, z, .02); r.bolts([-.3], [2.8], [-2, 0, 2], '-z', .1); r.into(this.ram); this.ram.position.y = 10.6; g.add(this.ram);
    this.mat = workSteel({ rough: .4 }); this.src = new Pile(g, forkGeo(1, 1), this.mat, 14); this.out = new Pile(g, forkGeo(3, 1), this.mat, 14); this.slug = new Pile(g, rbox(.38, .012, .04, .004, 1), M.steel, 40);
  },
  start() { this.n = 0; this.bad = 0; this.src.clear(); this.out.clear(); this.slug.clear(); for (let i = 0; i < 12; i++) this.src.add([-5.6 + rr(-.03, .03), 9.36 + i * .026, -3.2 + rr(-.03, .03)], [0, rr(-.05, .05), 0]); this.next(); ui.action('Foot pedal'); },
  next() { this.st = 1; this.r = -1; this.tip = V(-1.1, 0, -.1); H.to(this.g); H.set(1); H.work(0); H.finish(.34); grip(handR, hero, .2, 0, 0, .12, .1, .1); this.out2 = 0; },
  tick(dt, I) {
    const T = this.tip, Z = [-.94, .94];
    if (this.r < 0 && !this.out2) {
      const h = aim(I, this.g, [0, 1, 0], [0, 10, 0]); if (I.pressed && h) this.off = [T.x - h.x, T.z - h.z];
      let tx = T.x, tz = T.z; if (I.down && h && this.off) { tx = h.x + this.off[0]; tz = h.z + this.off[1]; } const kv = dt * 1.5 / (1 - Math.exp(-22 * dt) || 1); tx += (I.rt - I.lf) * kv; tz += (I.dn - I.up) * kv; tx = clamp(tx, -2.6, .86); tz = clamp(tz, -2, 2);
      const s = Z.findIndex(z => Math.abs(tz - z) < (T.x > .02 ? 1 : .22)); if (T.x > .02 && this.in != null) tz = Z[this.in]; else if (tx > .004) { if (s >= 0) { this.in = s; tz = Z[s]; } else tx = -.02; }
      T.x = damp(T.x, tx, 22, dt); T.z = damp(T.z, tz, 22, dt); if (T.x < 0) this.in = null; const seat = T.x > .82; if (seat && !this.seat) A.hit(.3, 1400, .05); this.seat = seat;
      if (I.actDown) { this.r = 0; this.hitDone = 0; }
      if (this.st === 3 && T.x < -.35) this.out2 = .001;
    }
    if (this.r >= 0) {
      this.r += dt; const q = this.r < .07 ? this.r / .07 : 1 - sstep(.12, .42, this.r); this.ram.position.y = 10.6 - q * .85;
      if (this.r > .07 && !this.hitDone) { this.hitDone = 1; A.thump(1, 70); A.clank(.14, 1700); G.shake(.045); const need = this.st - 1;
        if (this.seat && this.in === need) { this.st++; H.set(this.st === 2 ? 2 : 3); ui.toast(this.st === 2 ? 'Outline trimmed. Now the tine slot.' : 'Four clean tines. Pull it out.', 1); if (this.st === 3) for (let i = 0; i < 3; i++) this.slug.toss([.6, 9.3, .94], [0, 0, 0], [rr(-1.8, -.6), 9.22, rr(1.3, 2.4)], [0, rr(0, 3), 0], .4, .3); }
        else if (T.x > 0) { this.bad++; ui.toast(this.in !== need ? 'Wrong slot for this step' : 'Not seated: push it to the stop first', 0); A.chime(false); } else { ui.toast('Dry stroke. Seat the blank first.', 0); this.bad += .4; } }
      if (this.r > .45) this.r = -1;
    }
    if (this.out2) { this.out2 += dt; T.x = damp(T.x, -2.4, 6, dt); T.z = damp(T.z, 1.6, 6, dt); if (this.out2 > .6) { this.n++; this.out.add([-3.9, 9.24 + this.n * .03, 1.9 + rr(-.1, .1)], [0, rr(-.1, .1), 0]); this.src.m.count--; if (this.n >= 3) return G.finish(clamp(100 - this.bad * 14, 0, 100), this.bad < 1 ? 'Three forks cut with no misfeeds' : `${Math.ceil(this.bad)} misfeed${this.bad > 1 ? 's' : ''} at the die`); this.next(); } }
    hero.position.set(T.x - H.P.L, 10, T.z); hero.rotation.z = T.x > 0 ? 0 : .02;
    this.lamps.forEach((l, i) => l.material.emissiveIntensity = this.st - 1 === i ? 2.4 + Math.sin(performance.now() / 160) * 1.2 : .05);
    ui.meter({ label: this.seat ? 'Seated on the stop' : 'Depth in the die', v: clamp(T.x, 0, .86) * 100, lo: 82, hi: 88, max: 88, unit: 'mm', d: 0 }); ui.count(`Fork ${Math.min(3, this.n + 1)} of 3`); A.loop('motor', .08, 50);
  },
  spin(dt, t, on) { this.fly.rotation.x += dt * 5; this.slug.tick(dt); if (!on) { const c = t % 2.7; this.ram.position.y = 10.6 - (c < .5 ? Math.sin(c / .5 * PI) * .85 : 0); } },
});

/* ================= 5. forming press ================= */
const yF = forkFns(forkParams(4));
function dieSurf(x0, x1, hz, up, depth) { // block whose working face follows the fork's side profile
  const n = 70, P = [], N = [], T = [], I = [], L = 1.99; const Y = x => yF.y(clamp(x / L)) + (up ? -.012 : .012);
  for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), y = Y(x), d = (Y(x + .01) - Y(x - .01)) / .02, l = Math.hypot(d, 1), s = up ? 1 : -1, yb = y - s * depth; for (const z of [-hz, hz]) { P.push(x, y, z); N.push(-d / l * s, s / l, 0); T.push(z * .4, x * .4); } for (const z of [-hz, hz]) { P.push(x, y, z, x, yb, z); N.push(0, 0, Math.sign(z), 0, 0, Math.sign(z)); T.push(x * .3, y * .3, x * .3, yb * .3); } }
  for (let i = 0; i < n; i++) { const a = i * 6, b = a + 6; up ? I.push(a, a + 1, b, a + 1, b + 1, b) : I.push(a, b, a + 1, a + 1, b, b + 1); const q = (u, v, w, z) => up ? I.push(u, v, w, v, z, w) : I.push(u, w, v, v, w, z); q(a + 2, b + 2, a + 3, b + 3); q(a + 4, a + 5, b + 4, b + 5); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); return g;
}
S.push({
  id: 'forming', name: 'Forming the curve', verb: 'Build pressure', hold: true, cam: [[-1.9, 12.3, 6.4], [.1, 10.3, 0], 30],
  how: 'Hold to build pressure, release inside the green band to strike. Air jets clear the die.', keys: 'Hold and release Space.',
  fact: 'A pair of matched dies bends the flat fork in one blow: arched handle, dipped neck and a shallow bowl.', focus: () => V(.3, 10.1, .3),
  build(g) {
    press(g, { w: 11, crown: 16.8 }); const k = new Kit();
    k.box(M.steel, 7.6, .35, 5, 0, 9.05, 0, .05).box(M.tool, 3.1, .45, 1.15, .0, 9.42, 0, .04).box(M.steel, .3, .5, 1, 1.32, 10.12, 0, .04).box(M.steel, .55, .16, 1.15, 1.42, 10.44, 0, .03); k.bolts([1.42], [10.52], [-.4, .4], 'y', .1); k.bolts([-3.3, 3.3], [9.22], [-1.9, 1.9], 'y', .2); k.add(M.tool, dieSurf(-.15, 2.15, .5, true, .42), -1.0, 10, 0);
    for (let i = 0; i < 9; i++) k.cyl(M.dark, .16, .6, -3.6 + (i % 3) * .36, 9.35, 1.1 + Math.floor(i / 3) * .36, 'x', .03, 16);
    k.box(M.steel, 3.6, .08, 3.2, 4.4, 9.3, -.6, .03, 0, 0, -.28); k.tube(M.hose, [[-3.4, 9.0, -1.4], [-3.5, 10.4, -1.3], [-3.1, 11.4, -1.0], [-2.2, 11.75, -.7]], .13).tube(M.steel, [[-2.2, 11.75, -.7], [-1.4, 11.65, -.65], [-.2, 11.45, -.6]], .11); for (let i = 0; i < 4; i++) { const x = -1.5 + i * .4; k.tube(M.steel, [[x, 11.6 - i * .05, -.65], [x + .1, 11.35, -.52], [x + .22, 11.05, -.4]], .035, 10); } k.box(M.hose, .3, .3, .3, -2.2, 11.75, -.7, .05); k.into(g);
    this.ram = new THREE.Group(); const r = new Kit(); r.box(M.teal, 7, 3.4, 4.2, 0, 4.9, -1.2, .18).box(M.tool, 4, .8, 2, 0, 2.8, -.1, .05).box(M.tool, 2.6, 1.7, .9, 0, 1.75, 0, .03).add(M.tool, dieSurf(-.15, 2.15, .42, false, .9), -1.0, .02, 0); for (const x of [-2.6, -.9, 1.8]) r.rev(M.steel, [[.2, 0], [.42, 0], [.42, .5], [.2, .5]], x, 4.3, .92, 'z').rev(M.dark, [[0, 0], [.2, .0], [.2, .1]], x, 4.3, .92, 'z', 6); r.cyl(M.brass, .3, .7, 2.7, 3.9, 1.1, 'z'); r.into(this.ram); g.add(this.ram);
    this.mat = workSteel({ rough: .34 }); this.out = new Pile(g, forkGeo(4, 1), this.mat, 14);
  },
  start() { this.n = 0; this.pts = []; this.out.clear(); for (let i = 0; i < 4; i++) this.out.add([3.4 + rr(0, .3), 9.62 + i * .06, -1.2 + rr(0, 1.2)], [0, rr(-.5, .5), -.28]); this.next(); ui.action('Hold for pressure', true); },
  next() { this.ph = 'in'; this.t = 0; this.F = 0; H.to(this.g, -3.8, 10.45, 1.2); H.set(3); H.work(0); H.finish(.34); this.ram.position.y = 11.6; grip(handR, hero, .3, .02, 0, .1, .15, .22); this.goal = [62, 55, 70, 62][this.n]; },
  tick(dt, I) {
    this.t += dt; const hold = I.act || I.down, on = [-1.0, 10.09, 0];
    if (this.ph === 'in') { const q = sstep(0, .7, this.t); hero.position.set(lerp(-3.8, on[0], q), lerp(10.5, on[1], q * q), lerp(1.4, 0, q)); if (q >= 1) { handR.position.x -= dt * 7; if (handR.position.x < -2.5) { handR.visible = false; this.ph = 'ready'; } } }
    else if (this.ph === 'ready') { if (hold) { this.ph = 'charge'; this.up = 1; } }
    else if (this.ph === 'charge') { this.F += (this.up ? 58 : -58) * dt; if (this.F > 100) this.up = 0; if (this.F < 0) { this.F = 0; this.up = 1; } A.loop('motor2', .1 + this.F * .0012, 80 + this.F); this.ram.position.y = damp(this.ram.position.y, 11.2, 3, dt); if (!hold) { if (this.F < 12) { this.ph = 'ready'; this.F = 0; } else { this.ph = 'hit'; this.t = 0; this.done = 0; } } }
    else if (this.ph === 'hit') {
      const y = this.t < .06 ? lerp(11.2, 10.0, this.t / .06) : this.t < .2 ? 10.0 : lerp(10.0, 11.6, sstep(.2, .6, this.t)); this.ram.position.y = y + .02;
      if (this.t > .055 && !this.done) { this.done = 1; const e = this.F - this.goal, s = clamp(103 - Math.max(0, Math.abs(e) - 3) * 4.2, 0, 100); this.pts.push(s); const p = forkParams(4), f = forkParams(3), k = clamp(.45 + .55 * this.F / this.goal, .4, 1.3); p.y = p.y.map((v, i) => v * k); p.crown = Math.min(1.1, k); if (e > 14) p.t = p.t.map(v => v * .85); H.mix(p); H.finish(.3); hero.position.y = 10.0; A.thump(1.3, 52); A.clank(.1, 1300); G.shake(.07); ui.toast(Math.abs(e) <= 4 ? 'Perfect form' : e < 0 ? 'Under-pressed: it springs back flat' : 'Over-pressed: the bowl is thinning', s > 70); }
      if (this.t > .62) { this.ph = 'air'; this.t = 0; A.hiss(.4, .45); }
    } else if (this.ph === 'air') { const q = clamp(this.t / .5); hero.position.set(lerp(-1, 2.9, q), 10 + Math.sin(q * PI) * .7 - q * .25, -q * .8); hero.rotation.set(q * 1.2 * (1 - q), q * .5, -q * .28 + Math.sin(q * PI) * .4); if (q >= 1) { A.clank(.12, 2500); this.n++; this.out.add([3.1 + rr(0, .4), 9.66 + this.n * .06, -1 + rr(0, 1)], [0, rr(-.5, .5), -.28]); if (this.n >= 4) return G.finish(avg(this.pts), 'Four forks formed in the matched die'); this.next(); } }
    ui.meter({ label: 'Press force', v: this.F, lo: this.goal - 4, hi: this.goal + 4, max: 100, unit: 't', d: 0 }); ui.count(`Fork ${Math.min(4, this.n + 1)} of 4`); A.loop('motor', .08, 47); if (this.ph !== 'charge') A.loop('motor2', 0);
  },
  spin(dt, t, on) { if (!on) { const c = t % 3.1; this.ram.position.y = 11.6 - (c < .6 ? Math.sin(c / .6 * PI) * 1.58 : 0); } },
});

/* ================= 6. edge grinding ================= */
const OUT = 96;
S.push({
  id: 'edges', name: 'Grinding the edges', verb: 'Press to the wheel', hold: true, cam: [[1.7, 15.2, 6.6], [.1, 10.75, .55], 34],
  how: 'Hold the fork to the wheel and drag sideways to roll it round the whole outline. Keep moving or the steel burns.', keys: 'Hold and drag, or hold Space with Left and Right.',
  fact: 'Every punched edge is sharp. The outline is turned against a wheel until it is round enough to hold.', focus: () => V(0, 11, .7), light: .95,
  build(g) {
    const k = new Kit(); k.box(M.cast, 7, 8.6, 4.4, -4.6, 4.3, -3.2, .3).box(M.cast, 3, 2.6, 2.6, -5.4, 9.8, -1.4, .3).cyl(M.cast, 1.7, 3.6, -7.4, 11, -1.4, 'x', .3).cyl(M.steel, .27, 5.4, -2.2, 11, -1.4, 'x').rev(M.dark, [[.27, -.5], [.9, -.5], [.95, -.4], [.95, .4], [.9, .5], [.27, .5]], -3.7, 11, -1.4, 'x').bolts([-3.15], [11.55, 10.45], [-.9, -1.9], 'x', .1);
    k.box(M.green, 1, 10, 3.4, 3.6, 7.5, -3.6, .4).box(M.green, 7.5, 9, 1.2, 1.5, 6, -5.6, .3).add(M.greyHose, (() => { const l = []; for (let i = 0; i < 34; i++) { const a = i / 33, x = 3.4 + a * 4.2, y = 11.5 + a * 5, r = rev([[.5, -.1], [.62, -.04], [.62, .04], [.5, .1]], 24); r.rotateZ(-.7); r.translate(x, y, -3.1 - a); l.push(r); } return mergeG(l); })()).box(M.cast, 5, .3, 3, .5, 7.6, .4, .06);
    k.box(M.binG, 3, 1.4, 4, -8.3, 4, 3.4, .1).box(M.binO, 3, 1.4, 4, -8.3, 5.5, 3.4, .1).box(M.binG, 3, 1.4, 4, -8.3, 7, 3.4, .1); k.into(g);
    const w = this.w = new THREE.Group(), q = new Kit(); q.rev(M.black, [[.3, -.24], [1.72, -.24], [1.8, -.14], [1.8, .14], [1.72, .24], [.3, .24]], 0, 0, 0, 'x', 96).rev(M.dark, [[0, .24], [.8, .24], [.8, .4], [.4, .44], [.4, .7], [0, .7]], 0, 0, 0, 'x').rev(M.dark, [[.3, -.5], [.75, -.4], [.8, -.24], [.3, -.24]], 0, 0, 0, 'x').bolt(.7, 0, 0, 'x', .2, M.steel); for (let i = 0; i < 4; i++) q.box(M.steel, .03, .1, .3, .405, Math.cos(i * 1.57) * .6, Math.sin(i * 1.57) * .6, .01); q.into(w); w.position.set(0, 11, -1.4); g.add(w); this.sp = new Sparks(); g.add(this.sp.mesh);
  },
  start() { this.u = 4; this.b = new Float32Array(OUT).fill(1); this.heat = new Float32Array(OUT); this.burn = 0; this.push = 0; this.gs = .3; H.to(this.g); H.set(4); H.work(0); H.finish(.34); this.O = forkOutline(H.P, OUT); this.yaw = null; grip(handR, this.g, 0, 0, 0); grip(handL, this.g, 0, 0, 0); ui.action('Press to the wheel', true); ui.mini(c => this.map(c)); this.tm = 0; },
  map(c) { const W = c.canvas.width, H0 = c.canvas.height, s = W / 2.15; c.clearRect(0, 0, W, H0); c.lineCap = 'round'; c.lineWidth = 7; for (let i = 0; i < OUT; i++) { const a = this.O[i], b = this.O[(i + 1) % OUT], d = this.b[i], h = this.heat[i]; c.strokeStyle = h > .8 ? '#ff6a2b' : d < .12 ? '#7ee08a' : `rgba(255,255,255,${.25 + .1 * (1 - d)})`; c.beginPath(); c.moveTo(a.x * s + W * .035, H0 / 2 + a.z * s); c.lineTo(b.x * s + W * .035, H0 / 2 + b.z * s); c.stroke(); } const p = this.O[Math.floor(this.u) % OUT]; c.fillStyle = '#ffc62e'; c.beginPath(); c.arc(p.x * s + W * .035, H0 / 2 + p.z * s, 9, 0, 7); c.fill(); },
  tick(dt, I) {
    const hold = I.act || I.down; let du = (I.down ? I.dx * 30 : 0) + (I.rt - I.lf) * dt * 13; du = clamp(du, -40 * dt, 40 * dt); this.u = (this.u + du + OUT) % OUT; this.push = damp(this.push, hold ? 1 : 0, 12, dt);
    const i0 = Math.floor(this.u), f = this.u - i0, a = this.O[i0], b = this.O[(i0 + 1) % OUT], px = lerp(a.x, b.x, f), pz = lerp(a.z, b.z, f), nx = lerp(a.nx, b.nx, f), nz = lerp(a.nz, b.nz, f);
    let yaw = Math.atan2(nx, -nz) * -1; yaw = -Math.atan2(nx, -nz) ; if (this.yaw == null) this.yaw = -yaw; let dy = (-yaw - this.yaw) % (2 * PI); if (dy > PI) dy -= 2 * PI; if (dy < -PI) dy += 2 * PI; this.yaw += dy * (1 - Math.exp(-18 * dt)) || 0;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), wx = px * c + pz * s, wz = -px * s + pz * c, zc = .405 + (1 - this.push) * .5, yb = yF.y(clamp(px / H.P.L)); hero.rotation.set(0, this.yaw, 0); hero.position.set(-wx, 11 - yb + (hold ? (Math.random() - .5) * .006 : 0), zc - wz);
    const cut = this.push > .85 && hold; if (cut) { this.tm += dt; let live = 0; for (let d = -3; d <= 3; d++) { const j = (i0 + d + OUT) % OUT, k = 1 - Math.abs(d) / 4; live = Math.max(live, this.b[j]); this.b[j] = Math.max(0, this.b[j] - dt * 5.5 * k); this.heat[j] = Math.min(1.4, this.heat[j] + dt * (this.b[j] < .05 ? 1.0 : .35) * k); if (this.heat[j] > 1 && !this['h' + j]) { this['h' + j] = 1; this.burn++; if (!(this.wt > performance.now())) { this.wt = performance.now() + 1600; ui.toast('Burning the edge. Keep it moving.', 0); } } } this.sp.emit(Math.random() < .9 ? 2 + (live > .3 ? 3 : 0) : 0, [rr(-.15, .15), 11, .4], [rr(-.3, .3), -.9, .55], .7, 17); A.loop('grind', .10 + live * .22, 2600 + live * 900); A.loop('grindLow', .16); } else { A.loop('grind', .012); A.loop('grindLow', .03); }
    for (let j = 0; j < OUT; j++) if (!cut || Math.abs(j - i0) > 5) this.heat[j] = Math.max(0, this.heat[j] - dt * .3); this.sp.update(dt);
    if ((this.fr = (this.fr || 0) + 1) % 3 === 0) { const O = this.O, near = (s, sd) => { const x = s * H.P.L; let k = 0, bd = 9; for (let j = 0; j < OUT; j++) if ((O[j].z >= 0) === (sd > 0)) { const d = Math.abs(O[j].x - x); if (d < bd) { bd = d; k = j; } } return k; }; const T = this.tab ||= [1, -1].map(sd => Array.from({ length: 101 }, (_, q) => near(q / 100, sd))); H.work((s, z, e) => { if (Math.abs(z) < .82 && e !== 1 && e !== -1 && e < 20) return .12; const j = T[z >= 0 ? 0 : 1][Math.round(s * 100)]; return (1 - this.b[j]) * .85 + (this.heat[j] > .75 ? .35 + this.heat[j] * .5 : 0); }); }
    // both hands stay on the operator's side and swap grip as the fork turns
    const g1 = i0 < OUT * .12 || i0 > OUT * .88 ? 1.35 : .35; this.gs = damp(this.gs, g1, 5, dt); const gp = s2 => { const x = s2 * 1, z = 0; return [hero.position.x + x * c + z * s, hero.position.z - x * s + z * c]; }; const A1 = gp(this.gs), up = c >= 0 ? 0 : 0; const dir = Math.atan2(A1[0] * .4 - (A1[0] > 0 ? -.6 : .6), 1);
    grip(handR, this.g, A1[0], 11 + yF.y(this.gs / 2) - .0, A1[1] + .12, .15, PI / 2 + .35, .16); const A2 = gp(this.gs > .85 ? .75 : .95); grip(handL, this.g, A2[0], 11 + yF.y(.45), A2[1] + .16, -.15, PI / 2 - .5, .16);
    const done = this.b.reduce((q, v) => q + (v < .12), 0) / OUT; ui.meter({ label: 'Edge finished', v: done * 100, lo: 97, hi: 100, max: 100, unit: '%', d: 0 }); ui.count(this.burn ? `${this.burn} burnt spot${this.burn > 1 ? 's' : ''}` : 'No burnt spots'); A.loop('motor2', .05, 120);
    if (done >= .985) { for (let j = 0; j < OUT; j++) delete this['h' + j]; G.finish(clamp(102 - this.burn * 1.6 - Math.max(0, this.tm - 16) * 1.0, 20, 100), this.burn ? `Edges round, ${this.burn} spots overheated` : 'Edges round with no burning'); }
  },
  spin(dt) { this.w.rotation.x += dt * 41; },
});

/* ================= 7. tine-gap belt ================= */
S.push({
  id: 'gaps', name: 'Belting between the tines', verb: 'Belt', drag: true, cam: [[-1.05, 12.35, 3.0], [.02, 10.1, .28], 30],
  how: 'Line a gap up with the belt, slide the fork in to the root and saw back and forth. Do all three gaps.', keys: 'Drag the fork, or use the arrow keys.',
  fact: 'No wheel fits between tines, so a narrow abrasive belt runs through each gap and polishes the inside walls.', focus: () => V(0, 10.05, .15), light: .85, ap: .75,
  build(g) {
    const k = new Kit(); k.box(M.cream, 2.6, 8, 3.4, -.9, 15.7, -1.3, .5).box(M.cream, 2.2, 14, 3, -2.9, 9, -3.2, .4).box(M.cream, 5, 9, 5, 0, 4.4, -2.4, .3).box(M.dark, 1.2, 9, 1.2, 4, 9, -3.4, .1).box(M.dark, 6, .5, 1.2, 2, 13.5, -4, .08);
    k.box(M.ground, 1.05, .1, 1.9, .62, 9.72, .1, .03, .1).box(M.ground, 1.05, .1, 1.9, -.62, 9.72, .1, .03, .1).box(M.ground, 2.3, .1, .8, 0, 9.62, 1.0, .03, .1).box(M.ground, .22, 1.4, 1.6, 1.4, 9.4, -.2, .05); k.bolts([-.85, .85], [9.72], [.72], 'y', .07); k.bolts([-.85, .85], [9.86], [-.6], 'y', .07); k.cyl(M.steel, .15, 3, 2.6, 10.3, -1.6, 'x'); k.into(g);
    this.tx = paintTex(64, (u, v, c) => { const n = rnd(); c[0] = 190 * (.62 + n * .5); c[1] = 165 * (.62 + n * .5); c[2] = 48 * (.62 + n * .5); }, { srgb: true, rep: [1, 26] }); const bm = new THREE.MeshStandardMaterial({ map: this.tx, roughness: .95 }); const b = this.belt = new THREE.Mesh(new THREE.BoxGeometry(.030, 9, .16), bm); b.position.set(0, 9.6, -.09); b.castShadow = b.receiveShadow = true; g.add(b);
    const pw = new Kit(); pw.rev(M.dark, [[.2, -.2], [1, -.2], [1, .2], [.2, .2]], 0, 0, 0, 'x'); this.pul = new THREE.Group(); pw.into(this.pul); this.pul.position.set(0, 13.3, -1.1); g.add(this.pul); this.sp = new Sparks(120); g.add(this.sp.mesh);
  },
  start() { this.x = .32; this.z = 2.45; this.pr = [0, 1, 2].map(() => new Float32Array(10)); this.nick = 0; this.cd = 0; this.slot = -1; H.to(this.g, 0, 0, 0, 0, PI / 2, 0); H.set(4, { bev: .8 }); H.finish(.30, .1); H.work(.15); grip(handR, hero, .55, .03, 0, .15, .1, .02); ui.action(null); ui.mini(c => this.map(c)); this.dirty = 1; this.tm = 0; },
  map(c) { const W = c.canvas.width, h = c.canvas.height; c.clearRect(0, 0, W, h); const x0 = W * .22, x1 = W * .94; c.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(x0 - 40, h * (.1 + i * .22), x1 - x0 + 40, h * .13, 8); c.fill(); } for (let i = 0; i < 3; i++) for (let j = 0; j < 10; j++) { const v = this.pr[2 - i][j]; c.fillStyle = v > .95 ? '#7ee08a' : `rgba(255,198,46,${.12 + v * .7})`; c.fillRect(x0 + (x1 - x0) * j / 10, h * (.24 + i * .22), (x1 - x0) / 10 - 3, h * .07); } },
  tick(dt, I) {
    const L = H.P.L, h = aim(I, this.g, [0, 1, 0], [0, 10.05, 0]); if (I.pressed && h) this.off = [this.x - h.x, this.z - h.z]; let tx = this.x, tz = this.z; if (I.down && h && this.off) { tx = h.x + this.off[0]; tz = h.z + this.off[1]; } const kv = dt / (1 - Math.exp(-26 * dt) || 1); tx += (I.rt - I.lf) * kv * .13; tz += (I.dn - I.up) * kv * .9; this.cd -= dt; this.tm += dt;
    const D = L * (1 - ROOT) - .03, C = i => slotCentre(H.P, .9, i), d1 = L - tz; // belt depth from the tips
    if (this.slot >= 0) { const cx = -0 + C(this.slot) * -1, off = tx - cx; if (Math.abs(off) > .05 && I.down && this.cd < 0) { this.nick++; this.cd = .7; ui.toast('Rubbing a tine. Keep the belt centred.', 0); A.hit(.4, 3800, .2); } tx = clamp(tx, cx - .006, cx + .006); if (d1 <= 0) this.slot = -1; }
    else if (d1 > 0) { let s = -1; for (let i = 0; i < 3; i++) if (Math.abs(tx + C(i)) < .026) s = i; const half = .15; if (s >= 0) this.slot = s; else if (Math.abs(tx) < half) { if (d1 > .06 && this.cd < 0 && I.down) { this.nick++; this.cd = .8; ui.toast('That is a tine tip. Line up a gap.', 0); A.hit(.35, 3600, .16); } tz = L; } else tz = Math.max(tz, L - .02); }
    tz = clamp(tz, L - D, 2.9); tx = clamp(tx, -.6, .6); const vz = Math.abs(tz - this.z) / dt; this.x = damp(this.x, tx, 26, dt); this.z = damp(this.z, tz, 26, dt); const dep = L - this.z, sl = this.slot;
    if (sl >= 0 && dep > .01) { const j = clamp(Math.floor(dep / D * 10), 0, 9), rate = (1.1 + Math.min(3, vz) * 1.5) * dt * 2; for (let q = 0; q < 10; q++) { const k = Math.max(0, 1 - Math.abs(q - j) / 2.4); if (k) this.pr[sl][q] = Math.min(1, this.pr[sl][q] + rate * k); } this.dirty = 1; A.loop('belt', .2 + Math.min(.2, vz * .1), 1900); this.sp.emit(Math.random() < .5 ? 1 : 0, [0, 10.0, .0], [rr(-.2, .2), -1, .1], .4, 8); } else A.loop('belt', .05, 1500); this.sp.update(dt);
    if (this.dirty && (this.fr = (this.fr || 0) + 1) % 3 === 0) { this.dirty = 0; H.work((s, z, e) => { if (s < ROOT - .012) return .15; const j = clamp(Math.floor((1 - s) / (1 - ROOT) * 10), 0, 9); let v = .15; for (let q = 0; q < 3; q++) if (e === 10 + q || Math.abs(z - (q - 1) * .5) < .16) v = Math.max(v, this.pr[q][j]); return v; }); }
    hero.position.set(this.x, 10.06, this.z); const all = sum(this.pr.map(p => p.reduce((a, b) => a + b, 0))) / 30; ui.meter({ label: 'Gaps polished', v: all * 100, lo: 97, hi: 100, max: 100, unit: '%', d: 0 }); ui.count(this.nick ? `${this.nick} nick${this.nick > 1 ? 's' : ''}` : 'No nicks'); A.loop('motor', .06, 58);
    if (all > .985) G.finish(clamp(100 - this.nick * 8 - Math.max(0, this.tm - 30) * .6, 20, 100), this.nick ? `All gaps smooth, ${this.nick} nicks on the tines` : 'All gaps smooth, no nicks');
  },
  spin(dt) { this.tx.offset.y += dt * 5.3; this.pul.rotation.x += dt * 20; },
});

/* ================= 8. buffing ================= */
S.push({
  id: 'buffing', name: 'Buffing the rack', verb: 'Add compound', drag: true, cam: [[3.6, 14.6, 7.6], [.1, 10.7, .3], 33],
  how: 'Drag up or down to set roller pressure and hold motor load in the green. Add compound when it runs dry.', keys: 'Up and Down for pressure, Space for compound.',
  fact: 'Racked side by side, the forks pass under a wide fibre roller charged with polishing compound until they turn to mirrors.', focus: () => V(.4, 10.4, .9), light: 1, ap: .9,
  build(g) {
    const k = new Kit(); k.box(M.cast, 15, 8.6, 7, 0, 4.3, -.6, .2).box(M.cast, 1.4, 8, 4, -7.6, 12, -1.4, .2).box(M.cast, 1.4, 8, 4, 7.6, 12, -1.4, .2).box(M.cast, 15, 1.6, 2, 0, 16.6, -2.4, .2).box(M.dark, 14, .3, 1, 0, 8.9, 2.8, .06); for (const z of [-1.9, 2.5]) k.cyl(M.mirror, .16, 14, 0, 9.35, z, 'x'); k.bolts([-7.6, 7.6], [15.1, 9], [.62], 'z', .2); k.box(M.wood, .7, .5, 5, 6.1, 9.3, 1.2, .08); k.into(g);
    this.roll = new THREE.Group(); const r = new Kit(), pr = [[.4, -6.4]]; for (let i = 0; i <= 90; i++) pr.push([2.28 + (i % 2) * .09 + rr(-.02, .02), -6.4 + i * .1422]); pr.push([.4, 6.4]); r.rev(M.buff, pr, 0, 0, 0, 'x', 72).cyl(M.steel, .4, 15.4, 0, 0, 0, 'x').rev(M.dark, [[.4, 6.42], [1.3, 6.42], [1.3, 6.7], [.4, 6.7]], 0, 0, 0, 'x'); r.into(this.roll); this.roll.position.set(0, 13.2, -.9); g.add(this.roll);
    this.bar = new THREE.Group(); const b = new Kit(); b.box(M.compound, 1.6, .5, .5, 0, 0, 0, .06).box(M.steel, .3, .3, 1.6, 0, 0, .9, .04).cyl(M.dark, .16, 1, 0, 0, 2, 'z'); b.into(this.bar); g.add(this.bar);
    this.rack = new THREE.Group(); g.add(this.rack); const q = new Kit(); q.box(M.steel, 12, .2, .5, 0, 9.95, 1.35, .04).box(M.steel, 12, .16, .4, 0, 10.42, 1.4, .04).box(M.dark, 12.4, .3, .4, 0, 9.7, -.4, .04).cyl(M.steel, .14, 12.6, 0, 9.55, 1.9, 'x'); for (let i = 0; i < 5; i++) { const x = -5 + i * 2.5; q.box(M.mirror, .22, .22, 1.5, x, 10.0, 2.3, .05, .2).box(M.mirror, .22, .9, .25, x, 10.2, 1.85, .05, .3).box(M.mirror, .16, .2, .9, x + .28, 9.8, 2.6, .05, -.4).bolt(x, 10.5, 1.4, 'y', .11, M.steel); } q.into(this.rack);
    this.mat = workSteel({ rough: .36 }); this.mat.userData.u.uPol.value = .07; this.N = 24; this.f = new Pile(this.rack, forkGeo(4, 0, { bev: .85 }), this.mat, this.N); this.fill(this.N); this.sp = new Sparks(120); g.add(this.sp.mesh);
  },
  slot(i) { return [[-5.55 + i * .4826, 10.16, 1.95], [0, PI / 2, .03]]; }, fill(n) { this.f.clear(); for (let i = 0; i < n; i++) this.f.add(...this.slot(i)); },
  start() { this.f.clear(); this.ld = 0; this.pq = .35; this.c = .55; this.pol = 0; this.inb = 0; this.tot = 0; this.cp = 9; this.bz = 0; this.mat.userData.u.uAdd.value = 0; this.y = 0; ui.action('Add compound'); },
  tick(dt, I, t) {
    if (this.ld < this.N) { this.ld = Math.min(this.N, this.ld + dt * 13); while (this.f.m.count < Math.floor(this.ld)) { this.f.add(...this.slot(this.f.m.count)); A.clank(.05, 2600 + this.f.m.count * 30); } ui.count('Loading the rack'); ui.meter({ label: 'Motor load', v: 6, lo: 18, hi: 23, max: 32, unit: 'A', d: 0 }); return; }
    if (I.down) this.pq = clamp(this.pq - I.dy * .55, 0, 1); this.pq = clamp(this.pq + (I.up - I.dn) * dt * .4, 0, 1); this.y = damp(this.y, this.pq, 6, dt); this.cp += dt;
    if (I.actDown && this.cp > 1.6) { this.cp = 0; A.hit(.25, 1100, .5); } if (this.cp < 1.2) this.c = Math.min(1, this.c + dt * .9); this.c = Math.max(0, this.c - dt * .105);
    const amps = 7 + this.y * 21 + (1 - this.c) * 4 * this.y + Math.sin(t * 1.3) * 1.5 + Math.sin(t * 3.7) * .7 + this.c * 1.2, ok = amps > 18 && amps < 23, wet = this.c > .28; this.tot += dt; if (ok && wet) this.inb += dt; this.pol = Math.min(1, this.pol + dt * (ok ? .078 : amps > 14 ? .035 : .01) * (wet ? 1 : .3)); this.mat.userData.u.uAdd.value = this.pol;
    this.bz += dt; if (this.bz > 2.6 && (!ok || !wet)) { this.bz = 0; ui.toast(!wet ? 'Roller is dry. Add compound.' : amps >= 23 ? 'Overloading. Ease the pressure.' : 'Barely touching. More pressure.', 0); }
    this.sp.emit(amps > 20 && Math.random() < .3 ? 1 : 0, [rr(-5, 5), 10.75, -.4], [0, -.2, -1], .5, 10); this.sp.update(dt);
    ui.meter({ label: 'Motor load', v: amps, lo: 18, hi: 23, max: 32, unit: 'A', d: 0, sub: ['Compound', this.c, .28] }); ui.count(`Polish ${Math.round(this.pol * 100)}%`); A.loop('grindLow', .06 + this.y * .2, 520 + this.y * 200); A.loop('motor', .13, 60 - this.y * 9); A.loop('belt', .05 + this.y * .06, 900);
    if (this.pol >= 1) G.finish(clamp(30 + 76 * this.inb / this.tot, 0, 100), '24 forks brought to a mirror finish');
  },
  spin(dt, t, on) { this.roll.rotation.x += dt * (on ? 13 : 9); this.rack.position.z = Math.sin(t * 1.7) * .75 - .35; this.roll.position.y = 13.32 - (on ? this.y || 0 : .5) * .16; const a = on ? this.cp ?? 9 : 9, k = a < 1.4 ? Math.sin(a / 1.4 * PI) : 0; this.bar.position.set(lerp(-5, 5, clamp(a / 1.4)), 13.1, lerp(4.4, 1.66, Math.min(1, k * 2.2))); this.bar.visible = k > 0; },
});

/* ================= 9. wash line ================= */
S.push({
  id: 'washing', name: 'Washing and drying', verb: 'Load', drag: true, cam: [[-3.4, 15.8, 9.6], [0, 9.7, -.2], 35],
  how: 'Tap every empty cradle to lay a fork on it before it goes into the tunnel.', keys: 'Click or tap the empty cradles.',
  fact: 'Buffing leaves wax and grit. Forks ride through hot spray and a dryer on open pegs, so water never pools on them.', focus: () => V(0, 10.1, .6), light: .8,
  build(g) {
    const k = new Kit(); k.box(M.cream, 11, 5, 14, 0, 14.2, -11, .5).box(M.cream, 2.2, 6, 14, -5, 9.4, -11, .4).box(M.cream, 2.2, 6, 14, 5, 9.4, -11, .4).box(M.cream, 1.1, 8.4, 26, -4.55, 4.3, 3, .2).box(M.cream, 1.1, 8.4, 26, 4.55, 4.3, 3, .2).box(M.dark, 8, .4, 28, 0, 8.6, 2, .05).box(M.hole, 7.8, 4, .1, 0, 10.4, -6, .01); k.box(M.steel, .35, .5, 22, -3.8, 9.7, 5, .05).box(M.steel, .35, .5, 22, 3.8, 9.7, 5, .05); k.bolts([-4.6, 4.6], [8.62], [1, 5, 9], 'y', .16); k.tube(M.greyHose, [[5, 17, -8], [6.4, 18, -7], [7, 14, -6.4], [6.4, 8, -6]], .35); k.into(g);
    const lb = label(['危険 この先に手を入れない', 'Danger: keep hands out'], 2.6, .62, { fs: 44 }); lb.position.set(.9, 12.9, -3.99); g.add(lb);
    this.R = 15; this.dz = 1.32; this.len = this.R * this.dz; const slat = new Kit(); this.sl = new THREE.InstancedMesh(rbox(7.2, .08, 1.305, .02, 1), M.perf, this.R); { const u = this.sl.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 6, u.getY(i) * 6); }
    const pg = []; for (const c of [-1.75, 1.75]) for (const x of [-.55, .62]) for (const s of [-.13, .13]) { const p = rev([[.05, 0], [.05, .46], [.03, .5], [0, .5]], 12); p.rotateX(s * 1.6); p.translate(c + x, .04, s); pg.push(p); } const br = []; for (const c of [-1.75, 1.75]) for (const x of [-.55, .62]) { const b = rbox(.12, .1, 1.1, .02, 1); b.translate(c + x, .08, 0); br.push(b); }
    this.pg = new THREE.InstancedMesh(mergeG(pg), M.peg, this.R); this.br = new THREE.InstancedMesh(mergeG(br), M.dark, this.R); this.mat = workSteel({ rough: .3, dirt: 1 }); this.mat.userData.u.uAdd.value = 1; this.mat.userData.u.uPol.value = .1; this.fk = new THREE.InstancedMesh(forkGeo(4, 0, { bev: .85 }), this.mat, this.R * 2); for (const m of [this.sl, this.pg, this.br, this.fk]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
    this.st = new Steam(16, 4, .11); g.add(this.st.g); this.off = 0; this.cr = Array.from({ length: this.R * 2 }, () => ({ on: rnd() < .8, d: 0 })); this.o = new THREE.Object3D(); this.lay();
  },
  zOf(r) { return ((r * this.dz - this.off) % this.len + this.len) % this.len - 7.2; },
  lay() { const o = this.o; for (let r = 0; r < this.R; r++) { const z = this.zOf(r); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.position.set(0, 9.55, z); o.updateMatrix(); this.sl.setMatrixAt(r, o.matrix); this.pg.setMatrixAt(r, o.matrix); this.br.setMatrixAt(r, o.matrix); for (let l = 0; l < 2; l++) { const c = this.cr[r * 2 + l]; if (c.on) { o.position.set((l ? 1.75 : -1.75) + 1.0, 9.84 + c.d * 1.6, z); o.rotation.set(0, PI + (c.w || 0) + c.d * .5, 0); } else o.scale.setScalar(.0001); o.updateMatrix(); this.fk.setMatrixAt(r * 2 + l, o.matrix); o.scale.setScalar(1); o.rotation.set(0, 0, 0); } } for (const m of [this.sl, this.pg, this.br, this.fk]) m.instanceMatrix.needsUpdate = true; },
  start() { this.off = 0; let e = 0; this.cr.forEach((c, i) => { c.d = 0; const z = this.zOf(i >> 1); c.on = z < -1.5 || ((i * 7 + 3) % 5) > 2; c.w = rr(-.04, .04); c.q = !c.on; if (!c.on) e++; }); this.need = e; this.got = 0; this.miss = 0; this.v = 1.0; ui.action(null); this.tm = 0; },
  tick(dt, I) {
    this.tm += dt; this.v = 1.0 + this.tm * .02;
    if (I.pressed) { let bi = -1, bd = .16; const p = V(); this.cr.forEach((c, i) => { if (c.on || !c.q) return; const z = this.zOf(i >> 1); if (z < -4 || z > 8) return; p.set(i & 1 ? 1.75 : -1.75, 9.9, z); this.g.localToWorld(p); p.project(camera); const d = Math.hypot((p.x - I.ndc.x) * Math.min(1.2, camera.aspect) , p.y - I.ndc.y); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0) { const c = this.cr[bi]; c.on = true; c.d = 1; c.w = rr(-.05, .05); this.got++; } else A.hit(.12, 700, .05); }
    this.cr.forEach((c, i) => { if (c.d > 0) { c.d = Math.max(0, c.d - dt * 5); if (!c.d) A.clank(.13, 2500 + rr(0, 500)); } if (!c.on && c.q && this.zOf(i >> 1) < -4.4) { c.q = false; this.miss++; ui.toast('An empty cradle went through', 0); A.chime(false); } });
    ui.meter({ label: 'Rack loaded', v: this.got, lo: this.need * .95, hi: this.need, max: this.need, unit: 'forks', d: 0 }); ui.count(`${this.need - this.got - this.miss} to load`); A.loop('water', .11); A.loop('motor', .07, 46);
    if (this.got + this.miss >= this.need && this.cr.every(c => !c.d)) { this.end = (this.end || 0) + dt; if (this.end > .8) { this.end = 0; G.finish(100 * this.got / this.need, `${this.got} of ${this.need} cradles loaded in time`); } }
  },
  spin(dt, t, on) { this.off += dt * (on ? this.v : 1); if (!on || this.g.userData.demo) for (let i = 0; i < this.cr.length; i++) if (this.zOf(i >> 1) > 11.5 && !on) this.cr[i].on = true; this.lay(); this.st.update(dt, [0, 11.0, -4.2, 3], [0, .55, .8]); },
});

/* ================= 10. inspection and packing ================= */
S.push({
  id: 'packing', name: 'Inspecting and boxing', verb: 'Pass', drag: true, cam: [[.15, 13.9, 5.3], [.15, 11.35, .3], 27],
  how: 'Drag to turn the fork under the lamp. Reject scratches, pits, dull patches and bent tines. Pass the rest.', keys: 'Drag to turn, P to pass, R to reject.',
  fact: 'White cotton gloves keep fingerprints off. Good forks go into tissue, then sleeves, then the box.', focus: () => this_.ph === 'box' ? V(15, 10.4, 0) : V(0, 11.6, .4), light: .9, ap: 1,
  build(g) {
    this_ = this; const k = new Kit(); k.box(M.binG, 6.2, .3, 7.4, 0, 8.9, -.4, .08).box(M.binG, .3, 2, 7.4, -3.1, 9.8, -.4, .1).box(M.binG, .3, 2, 7.4, 3.1, 9.8, -.4, .1).box(M.binG, 6.2, 2, .3, 0, 9.8, -4, .1).box(M.binG, 6.2, 2, .3, 0, 9.8, 3.2, .1).box(M.grey, 9, .4, 9, 0, 8.5, -.4, .08).box(M.dark, 7, 8.2, 6, 0, 4.1, -.4, .1); k.box(M.grey, .4, 9, .4, -5, 13, -4.6).box(M.grey, 8, .5, 1.1, -1, 17.6, -2.6, .1).box(M.tube, 7, .1, .5, -1, 17.3, -2.6, .02);
    k.box(M.kraft, 13, .3, 8.4, 15, 9.85, -.6, .06).box(M.wood, 13, 1, 8, 15, 9.1, -.6, .1).box(M.dark, .6, 8.6, .6, 9.4, 4.3, 2.6).box(M.dark, .6, 8.6, .6, 20.6, 4.3, 2.6).box(M.dark, .6, 8.6, .6, 9.4, 4.3, -3.8).box(M.dark, .6, 8.6, .6, 20.6, 4.3, -3.8).box(M.kraft, 3.4, 2, 2.2, 19, 11, -3.2, .04, 0, .2).box(M.yellow, 3.4, 1.0, 1.4, 14.6, 10.5, -4, .1).box(M.navy, .5, .8, 1.6, 20, 10.4, 1.4, .1, 0, .4); k.into(g);
    const tg = new THREE.PlaneGeometry(5.8, 7, 90, 90); tg.rotateX(-PI / 2); { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 9.25 + Math.sin(x * 3.1 + Math.sin(z * 2.2)) * .07 + Math.sin(z * 4.7 + x * 1.7) * .05 + Math.sin(x * 9 - z * 6) * .016 + Math.pow(Math.max(Math.abs(x) / 2.9, Math.abs(z) / 3.5), 6) * .9); } tg.computeVertexNormals(); } const ti = new THREE.Mesh(tg, M.tissue); ti.position.z = -.4; ti.receiveShadow = true; g.add(ti);
    this.mat = workSteel({ rough: .3 }); this.mat.userData.u.uAdd.value = 1; const fg = forkGeo(4, 0, { bev: .9 }); this.f = new Pile(g, fg, this.mat, 12); this.bf = [0, 1].map(() => { const p = new Pile(new THREE.Group(), fg, this.mat, 12); for (let i = 0; i < 10; i++) p.add([-1 + rr(-.03, .03), .2 + (i % 5) * .055, (i < 5 ? -.2 : .2) + rr(-.03, .03)], [rr(-.1, .1), rr(-.03, .03), 0]); return p; });
    this.bx = [-1, 1].map((s, i) => { const b = new THREE.Group(), q = new Kit(); q.box(M.card, 2.5, .05, 1.05, 0, .03, 0, .01).box(M.card, 2.5, .62, .04, 0, .33, .52, .01).box(M.card, 2.5, .62, .04, 0, .33, -.52, .01).box(M.card, .04, .62, 1.05, 1.24, .33, 0, .01).box(M.card, .04, .62, 1.05, -1.24, .33, 0, .01); q.into(b); b.position.set(15 + s * .5, 10, .2 + s * .8); b.rotation.y = .28; g.add(b); const sl = new THREE.Group(); sl.add(this.bf[i].m); const pm = new THREE.Mesh(rbox(2.35, .5, .92, .16, 3), M.plastic); pm.position.y = .32; pm.renderOrder = 5; sl.add(pm); b.add(sl); const lid = new THREE.Group(), l = new Kit(); l.box(M.card, 2.6, .05, 1.15, 0, .3, 0, .01).box(M.card, 2.6, .5, .04, 0, .06, .57, .01).box(M.card, 2.6, .5, .04, 0, .06, -.57, .01).box(M.card, .04, .5, 1.15, 1.29, .06, 0, .01).box(M.card, .04, .5, 1.15, -1.29, .06, 0, .01); l.into(lid); const tl = label(['Stainless dinner fork', '10 pieces'], 1.5, .5, { bg: '#efeeea', fg: '#1d2a33', border: 0, fs: 62 }); tl.rotation.x = -PI / 2; tl.position.y = .327; lid.add(tl); b.add(lid); return { sl, lid, a: 0, b: 0 }; });
  },
  start() {
    this.ph = 'look'; this.cam = [[.15, 13.9, 5.3], [.15, 11.35, .3], 27]; this.n = 0; this.ok = 0; this.good = 0; this.f.clear(); const bad = [2, 0, 3, 0, 4, 1]; for (let i = bad.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bad[i], bad[j]] = [bad[j], bad[i]]; } this.kinds = bad; this.bx.forEach(b => { b.a = b.b = 0; b.sl.visible = b.lid.visible = false; }); this.step = 0; this.next(); ui.judge(true); ui.action(null); ui.meter(null);
  },
  next() { const kd = this.kd = this.kinds[this.n], s = rr(.4, .9); this.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(.5, -.35, .1)); this.t = 0; this.v = null; H.to(this.g); H.set(4, { bev: .9, bend: kd === 4 ? { i: Math.floor(rr(0, 3.99)), a: Math.random() < .5 ? .085 : -.08 } : null }); H.finish(.4, .07); H.work(1); H.defect(kd < 4 ? kd : 0, kd === 1 ? [s * .8 + .5, -.05, s * .8 + .78, .07] : kd === 2 ? [rr(.4, 1.55), rr(-.02, .03), 0, 0] : [rr(1.35, 1.5), 0, 0, 0]); hero.scale.setScalar(1); heroMesh.position.set(-1.0, 0, 0); grip(handR, hero, -.72, .03, 0, .1, .1, .05); },
  judge(p) {
    if (this.ph !== 'look' || this.v != null || this.t < .5) return; const bad = this.kd > 0, right = p !== bad; this.v = p; this.t = 0; if (right) this.ok++; const nm = ['', 'scratch', 'pitting', 'dull patch', 'bent tine'][this.kd]; A.chime(right);
    ui.toast(right ? (p ? 'Good fork. Into the tissue.' : `Good catch: ${nm}`) : p ? `Missed a ${nm}` : 'That one was fine', right); if (p) { this.good++; }
  },
  tick(dt, I, t) {
    this.t += dt;
    if (this.ph === 'look') {
      if (I.down && this.v == null) { const a = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), I.dx * 2.4), b = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -I.dy * 2.4); this.q.premultiply(a).premultiply(b); } const kx = (I.rt - I.lf) * dt * 2, ky = (I.dn - I.up) * dt * 2; if (kx || ky) this.q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(ky, kx, 0)));
      const inn = sstep(0, .5, this.t); hero.quaternion.copy(this.q); hero.position.set(this.v == null ? lerp(-4, 0, inn) : 0, 11.75 + Math.sin(t * 1.3) * .02, .5);
      if (this.v != null) { const k = clamp(this.t / .7); if (this.v) { hero.position.y = lerp(11.75, 9.6, k * k); hero.position.z = lerp(.5, -1.6 + this.good * .5, k); hero.quaternion.slerp(new THREE.Quaternion(), k); } else hero.position.x = 6 * k * k; if (k >= 1) { if (this.v) { this.f.add([-1, 9.42, -2.2 + this.good * .55], [0, rr(-.06, .06), 0]); A.hit(.15, 1500, .1); } this.n++; if (this.n >= this.kinds.length) { this.ph = 'box'; hero.visible = false; ui.judge(false); this.cam = [[12.6, 15.4, 7.6], [15, 10.2, .1], 32]; G.recam(); ui.action('Slide in a sleeve'); this.t = 0; } else this.next(); } }
      ui.count(`Fork ${Math.min(6, this.n + 1)} of 6`); A.loop('motor', .03, 50);
    } else {
      ui.count(['Sleeve one', 'Sleeve two', 'First lid', 'Second lid', 'Done'][this.step]); if (I.actDown && this.t > .45 && this.step < 4) { const b = this.bx[this.step % 2]; if (this.step < 2) { b.a = .001; b.sl.visible = true; } else { b.b = .001; b.lid.visible = true; } this.step++; this.t = 0; A.hit(.25, this.step < 3 ? 2600 : 420, .22); ui.action(this.step < 2 ? 'Slide in a sleeve' : this.step < 4 ? 'Close the lid' : null); }
      for (const b of this.bx) { if (b.a) { b.a = Math.min(1, b.a + dt * 2.4); const k = sstep(0, 1, b.a); b.sl.position.set((1 - k) * -2.6, (1 - k) * 1.6, (1 - k) * .4); b.sl.rotation.z = (1 - k) * .4; } if (b.b) { b.b = Math.min(1, b.b + dt * 2.2); const k = sstep(0, 1, b.b); b.lid.position.set((1 - k) * 2.6, .40 + (1 - k) * 1.8, 0); b.lid.rotation.z = (1 - k) * -.35; } }
      if (this.step >= 4 && this.t > 1.5) G.finish(100 * this.ok / this.kinds.length, `${this.ok} of ${this.kinds.length} calls were right`);
    }
  },
  spin() { },
});
let this_;
