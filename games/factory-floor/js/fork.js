// The workpiece. One parametric fork whose shape runs from flat blank to finished form.
// Units: 1 = 100 mm. Length runs along +x (handle end at 0, tine tips at L), width along z, up is +y.
import * as THREE from 'three';

const S = [0, .03, .12, .35, .56, .64, .70, .77, .87, .955, 1];
// w = half width, t = half thickness, y = centre line height, cut = tines open (0..1), crown = cross curve
export const STAGES = [
  { L: 1.96, w: [.082, .084, .085, .085, .084, .084, .112, .163, .165, .165, .165], t: [.0125, .0125, .0125, .0125, .0125, .0125, .0125, .0125, .0125, .0125, .0125], y: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], cut: 0, crown: 0 },
  { L: 2.08, w: [.082, .084, .085, .085, .083, .083, .118, .194, .202, .202, .200], t: [.0125, .0125, .0125, .0125, .0125, .0122, .0100, .0070, .0062, .0060, .0060], y: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], cut: 0, crown: 0 },
  { L: 2.03, w: [.066, .084, .086, .074, .058, .055, .078, .138, .152, .144, .130], t: [.0125, .0125, .0125, .0125, .0125, .0122, .0105, .0078, .0068, .0064, .0062], y: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], cut: 0, crown: 0 },
  { L: 2.03, w: [.066, .084, .086, .074, .058, .055, .078, .138, .152, .144, .130], t: [.0125, .0125, .0125, .0125, .0125, .0122, .0105, .0078, .0068, .0064, .0062], y: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], cut: 1, crown: 0 },
  { L: 1.99, w: [.066, .084, .086, .073, .055, .052, .074, .134, .148, .139, .124], t: [.0118, .0125, .0125, .0125, .0140, .0145, .0118, .0082, .0072, .0066, .0058], y: [-.022, -.008, .026, .072, .050, .016, -.024, -.066, -.078, -.028, .018], cut: 1, crown: 1 },
];
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const sstep = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

export function forkParams(stage, extra = {}) {
  const i = clamp(Math.floor(stage), 0, STAGES.length - 2), k = stage - i, A = STAGES[i], B = STAGES[i + 1];
  const mix = n => A[n].map((v, j) => lerp(v, B[n][j], k));
  return Object.assign({ L: lerp(A.L, B.L, k), w: mix('w'), t: mix('t'), y: mix('y'), cut: k > .5 || i > 2 ? B.cut : A.cut, crown: lerp(A.crown, B.crown, k), bev: .16, bend: null }, extra);
}
// monotone cubic through the key points
function curve(vals) {
  const n = S.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (vals[i + 1] - vals[i]) / (S[i + 1] - S[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return s => {
    s = clamp(s, 0, 1); let i = 0; while (i < n - 2 && s > S[i + 1]) i++;
    const h = S[i + 1] - S[i], t = (s - S[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * vals[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * vals[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
export const ROOT = .79, GAP = .0205;
export function forkFns(P) { return { w: curve(P.w), t: curve(P.t), y: curve(P.y) }; }
export function slotCentre(P, s, i) { return curve(P.w)(s) * (i - 1) * .5; } // i = 0,1,2

function layout(res) {
  const nx = res.nx, sx = [];
  for (let i = 0; i < nx; i++) { const u = i / (nx - 1); sx.push(u < .42 ? u / .42 * .62 : u < .97 ? .62 + (u - .42) / .55 * .37 : .99 + (u - .97) / .03 * .01); }
  if (nx >= 80) { for (let i = 0; i <= 9; i++) sx.push(ROOT + .0103 * (1 - Math.cos(i / 9 * Math.PI / 2))); sx.sort((a, b) => a - b); } // round the slot roots
  return sx;
}
export function makeFork(P, res = { nx: 150, nb: 3, k: 6 }) {
  const g = new THREE.BufferGeometry(), sx = layout(res), ring = 4 * (res.nb + 1) + 2 * res.k;
  const per = sx.length * ring, capV = ring + 1, total = 4 * (per + 2 * capV);
  for (const [n, c] of [['position', 3], ['normal', 3], ['uv', 2], ['aWork', 1]]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(total * c), c));
  const idx = [];
  for (let q = 0; q < 4; q++) {
    const o = q * (per + 2 * capV);
    for (let i = 0; i < sx.length - 1; i++) for (let j = 0; j < ring; j++) {
      const a = o + i * ring + j, b = o + i * ring + (j + 1) % ring, c = a + ring, d = b + ring;
      idx.push(a, b, c, b, d, c);
    }
    for (let e = 0; e < 2; e++) { const c = o + per + e * capV; for (let j = 0; j < ring; j++) { const a = c + 1 + j, b = c + 1 + (j + 1) % ring; e ? idx.push(c, a, b) : idx.push(c, b, a); } }
  }
  g.setIndex(idx);
  g.userData = { sx, ring, res, per, capV, info: new Float32Array(total * 3) }; // info: s, side(-1..1), edge flag
  shapeFork(g, P);
  return g;
}
export function shapeFork(g, P) {
  const { sx, ring, res, per, capV, info } = g.userData, { nb, k } = res, F = forkFns(P), L = P.L;
  const pos = g.attributes.position.array, nor = g.attributes.normal.array, uv = g.attributes.uv.array;
  const e = .002, root = ROOT * L, rad = GAP;
  for (let q = 0; q < 4; q++) {
    const o = q * (per + 2 * capV);
    for (let i = 0; i < sx.length; i++) {
      const s = sx[i], x = s * L, w = F.w(s), t = Math.max(.0012, F.t(s) * (1 - .55 * P.cut * sstep(.95, 1, s)));
      const dw = (F.w(s + e) - F.w(s - e)) / (2 * e * L), dy = (F.y(s + e) - F.y(s - e)) / (2 * e * L);
      let gap = 0; if (P.cut && x > root) { const u = clamp((x - root) / rad, 0, 1); gap = rad * Math.sqrt(1 - (1 - u) * (1 - u)) * P.cut; }
      let zl = -w + q * w / 2, zr = zl + w / 2; const zc = (zl + zr) / 2;
      const innerL = q > 0, innerR = q < 3;
      if (innerL) zl += gap; if (innerR) zr -= gap;
      const tipK = P.cut * sstep(.945, 1, s), sh = 1 - .62 * tipK * tipK; zl = zc + (zl - zc) * sh; zr = zc + (zr - zc) * sh;
      const gf = clamp(gap / rad * 1.5, 0, 1), b0 = Math.min(t, t * P.bev + .0006);
      const bl = innerL ? b0 * gf : b0, br = innerR ? b0 * gf : b0;
      const cr = P.crown * .034 * sstep(.68, .84, s) * (1 - .55 * sstep(.88, 1, s)), hc = P.crown * .10 * (1 - sstep(.45, .66, s));
      const lift = P.bend && P.bend.i === q ? P.bend.a * Math.pow(clamp((s - ROOT) / (1 - ROOT), 0, 1), 1.6) : 0;
      const yc = F.y(s) + lift, nl = Math.hypot(dy, 1);
      let p = o + i * ring;
      const put = (z, top, phi, sgn) => { // phi: 0 = face, PI/2 = side
        const u = z / w, crownY = cr * u * u, slope = 2 * cr * u / w, th = t * (1 + (top > 0 ? hc * 3 * (1 - u * u) : 0));
        const b = sgn < 0 ? bl : br, bt = Math.min(th, b), zz = sgn ? z + sgn * b * Math.sin(phi) : z, yy = yc + crownY + top * (sgn ? th - bt + bt * Math.cos(phi) : th);
        const domeSl = top > 0 ? -t * hc * 6 * u / w : 0;
        let nx = -dy * top, ny = top, nz = -(slope + domeSl) * top, l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
        if (sgn) { const c = Math.cos(phi), si = Math.sin(phi), sxn = -(sgn > 0 && !innerR || sgn < 0 && !innerL ? dw : 0); nx = nx * c + sxn * si; ny = ny * c; nz = nz * c + sgn * si; l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
        pos[p * 3] = x - dy / nl * 0; pos[p * 3 + 1] = yy; pos[p * 3 + 2] = zz; nor[p * 3] = nx; nor[p * 3 + 1] = ny; nor[p * 3 + 2] = nz;
        uv[p * 2] = x * .5; uv[p * 2 + 1] = zz * .8 + top * .13;
        info[p * 3] = s; info[p * 3 + 1] = zz / w; info[p * 3 + 2] = sgn ? (sgn < 0 ? (innerL ? 10 + q - 1 : -1) : (innerR ? 10 + q : 1)) : 0; p++;
      };
      const zi0 = zl + bl, zi1 = zr - br, H = Math.PI / 2;
      for (let a = 0; a <= nb; a++) put(zi0, 1, H * (1 - a / nb), -1);
      for (let a = 1; a <= k; a++) put(lerp(zi0, zi1, a / (k + 1)), 1, 0, 0);
      for (let a = 0; a <= nb; a++) put(zi1, 1, H * a / nb, 1);
      for (let a = 0; a <= nb; a++) put(zi1, -1, H * (1 - a / nb), 1);
      for (let a = 1; a <= k; a++) put(lerp(zi1, zi0, a / (k + 1)), -1, 0, 0);
      for (let a = 0; a <= nb; a++) put(zi0, -1, H * a / nb, -1);
    }
    for (let en = 0; en < 2; en++) {
      const src = o + (en ? (sx.length - 1) * ring : 0), c = o + per + en * capV; let cx = 0, cy = 0, cz = 0;
      for (let j = 0; j < ring; j++) { const a = (src + j) * 3, d = (c + 1 + j) * 3; for (let m = 0; m < 3; m++) pos[d + m] = pos[a + m]; cx += pos[a]; cy += pos[a + 1]; cz += pos[a + 2]; nor[d] = en ? 1 : -1; nor[d + 1] = nor[d + 2] = 0; info[d] = en; info[d + 1] = 0; info[d + 2] = 20 + en; }
      pos[c * 3] = cx / ring; pos[c * 3 + 1] = cy / ring; pos[c * 3 + 2] = cz / ring; nor[c * 3] = en ? 1 : -1; nor[c * 3 + 1] = nor[c * 3 + 2] = 0; info[c * 3 + 2] = 20 + en;
    }
  }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true;
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(L / 2, 0, 0), L * .6);
}
// paint polish onto the steel. fn(s, side, edge) -> 0 raw .. 1 polished, above 1 = heat tint
export function workFork(g, fn) {
  const a = g.attributes.aWork.array, I = g.userData.info;
  if (typeof fn === 'number') a.fill(fn); else for (let i = 0; i < a.length; i++) a[i] = fn(I[i * 3], I[i * 3 + 1], I[i * 3 + 2]);
  g.attributes.aWork.needsUpdate = true;
}
// outer outline as n points with outward normals, starting at the handle end, +z side first
export function forkOutline(P, n) {
  const F = forkFns(P), raw = [], m = 220;
  for (let i = 0; i <= m; i++) { const s = i / m; raw.push([s * P.L, F.w(s) * (1 - .1 * sstep(.95, 1, s))]); }
  for (let i = m; i >= 0; i--) { const s = i / m; raw.push([s * P.L, -F.w(s) * (1 - .1 * sstep(.95, 1, s))]); }
  raw.push(raw[0]);
  const len = [0]; for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const T = len[len.length - 1], at = d => { d = ((d % T) + T) % T; let a = 0, b = len.length - 1; while (b - a > 1) { const c = (a + b) >> 1; len[c] <= d ? a = c : b = c; } const k = (d - len[a]) / (len[b] - len[a] || 1); return [lerp(raw[a][0], raw[b][0], k), lerp(raw[a][1], raw[b][1], k)]; };
  const out = [];
  for (let i = 0; i < n; i++) { const d = i / n * T, p = at(d), a = at(d - .07), b = at(d + .07), tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1; out.push({ x: p[0], z: p[1], nx: -tz / l * 1, nz: tx / l * 1 }); }
  for (const p of out) { p.nx *= 1; } // orientation fixed below
  const mid = out[Math.floor(n * .25)]; if (mid.nz < 0) for (const p of out) { p.nx *= -1; p.nz *= -1; }
  return out;
}
