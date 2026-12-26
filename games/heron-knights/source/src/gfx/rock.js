// Heron Knights. Produced by Jack Orville Rose Jr. Builds columnar basalt: real leaning hexagons that share their corners, so there are no gaps.
import * as THREE from 'three';
const h2 = (a, b) => { let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export class Rock {
  constructor() { this.p = []; this.n = []; this.k = []; this.i = []; }
  v(x, y, z, nx, ny, nz, r, e, d, ao) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.k.push(r, e, d, ao); return this.p.length / 3 - 1; }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  // f(x, z) -> [top, bottom] or null. s: size of a column
  field(x0, x1, z0, z1, s, f, seed = 0, o = {}) {
    const dx = s * Math.sqrt(3), dz = s * 1.5, C = new Map(), j0 = Math.floor(z0 / dz) - 1, j1 = Math.ceil(z1 / dz) + 1, i0 = Math.floor(x0 / dx) - 1, i1 = Math.ceil(x1 / dx) + 1, key = (i, j) => i * 4096 + j; const cen = (i, j) => [dx * (i + (j & 1 ? 0.5 : 0)), dz * j];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const [x, z] = cen(i, j); if (x < x0 - s * 0.4 || x > x1 + s * 0.4 || z < z0 || z > z1) continue; const r = h2(i * 7 + seed, j * 13 + seed * 3), t = f(x, z, r); if (t && t[0] > t[1]) C.set(key(i, j), { t: t[0], b: t[1], r, x, z }); }
    const jt = (x, z) => { const a = Math.round(x / s * 8), b = Math.round(z / s * 8), q = s * (o.jit ?? 0.26); return [x + (h2(a + seed, b) - 0.5) * 2 * q, z + (h2(b, a + seed + 5) - 0.5) * 2 * q]; };
    for (const [k, c] of C) { const i = Math.round(k / 4096), j = k - i * 4096 > 2048 ? k - i * 4096 - 4096 : k - i * 4096; this.col(c, i, j, s, jt, C, key); }
    return this;
  }
  col(c, i, j, s, jt, C, key) {
    const P = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; P.push(jt(c.x + s * Math.cos(a), c.z + s * Math.sin(a))); } const odd = j & 1; const nb = [[i + (odd ? 1 : 0), j + 1], [i + (odd ? 0 : -1), j + 1], [i - 1, j], [i + (odd ? 0 : -1), j - 1], [i + (odd ? 1 : 0), j - 1], [i + 1, j]]; // across side k..k+1
    const r = c.r, tx = (h2(i * 31, j * 17) - 0.5) * 0.10, tz = (h2(i * 13, j * 37) - 0.5) * 0.10, bv = Math.min(0.055, s * 0.12), top = (x, z) => c.t + (x - c.x) * tx + (z - c.z) * tz, mx = P.reduce((a, p) => a + p[0], 0) / 6, mz = P.reduce((a, p) => a + p[1], 0) / 6, nn = nb.map(([a, b]) => C.get(key(a, b)));
    const In = P.map(p => { const q = 1 - bv / s * 1.1; return [mx + (p[0] - mx) * q, mz + (p[1] - mz) * q]; });
    for (let k = 0; k < 6; k++) {
      const a = P[k], b = P[(k + 1) % 6], N = nn[k], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let nx = dz / L, nz = -dx / L; if (nx * ((a[0] + b[0]) / 2 - mx) + nz * ((a[1] + b[1]) / 2 - mz) < 0) { nx = -nx; nz = -nz; }
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], seg = (y1f, y0, ao1, ao0, d1, d0) => { const q = []; for (const [p, e] of [[a, 1], [m, 0], [b, 1]]) { const y1 = typeof y1f === 'number' ? y1f : y1f(p[0], p[1]); q.push(this.v(p[0], y0, p[1], nx, 0, nz, r, e, d0, ao0), this.v(p[0], y1, p[1], nx, 0, nz, r, e, d1, ao1)); } for (const w of [0, 2]) this.quad(q[w], q[w + 2], q[w + 3], q[w + 1]); };
      const yt = (x, z) => top(x, z) - bv; const nt = N ? Math.max(N.t, c.b) : c.b; if (!N || N.t < c.t - 0.015) { const lo = N ? Math.max(N.t - 0.1, c.b) : c.b, H = c.t - lo; if (H > 1.4) { const md = c.t - 1.1; seg(yt, md, 1, N ? 0.8 : 0.95, 1, 0); seg(md, lo, N ? 0.8 : 0.95, N ? 0.3 : 0.85, 0, 0); } else seg(yt, lo, 1, N ? 0.36 + 0.3 * Math.min(1, H) : 0.9, 1, 1 - H / 1.1); }
      if (N && N.b > c.b + 0.02 && N.b < c.t) seg(Math.min(N.b + 0.05, c.t - bv), c.b, 0.4, 0.85, 0, 0);
      const up = N && N.t > c.t + 0.03, ao = up ? 0.45 : 1; const q0 = this.v(a[0], yt(...a), a[1], nx * 0.75, 0.66, nz * 0.75, r, 1, 1, ao), q1 = this.v(b[0], yt(...b), b[1], nx * 0.75, 0.66, nz * 0.75, r, 1, 1, ao), q2 = this.v(In[(k + 1) % 6][0], top(...In[(k + 1) % 6]), In[(k + 1) % 6][1], nx * 0.2, 0.98, nz * 0.2, r, 0.8, 1, ao), q3 = this.v(In[k][0], top(...In[k]), In[k][1], nx * 0.2, 0.98, nz * 0.2, r, 0.8, 1, ao); this.quad(q0, q1, q2, q3);
      const c0 = this.v(mx, top(mx, mz), mz, -tx, 1, -tz, r, 0, 1, 1); this.i.push(q3, q2, c0); if (c.b > -2.5) { const d0 = this.v(a[0], c.b, a[1], 0, -1, 0, r, 1, 0, 0.8), d1 = this.v(b[0], c.b, b[1], 0, -1, 0, r, 1, 0, 0.8), d2 = this.v(mx, c.b - 0.08 * r, mz, 0, -1, 0, r, 0, 0, 0.8); this.i.push(d0, d1, d2); }
    }
  }
  geo() {
    const g = new THREE.BufferGeometry(), P = new Float32Array(this.p), N = new Float32Array(this.n), I = this.i, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); for (let t = 0; t < I.length; t += 3) { const i = I[t] * 3, j = I[t + 1] * 3, k = I[t + 2] * 3; a.set(P[j] - P[i], P[j + 1] - P[i + 1], P[j + 2] - P[i + 2]); b.set(P[k] - P[i], P[k + 1] - P[i + 1], P[k + 2] - P[i + 2]); c.crossVectors(a, b); if (c.x * N[i] + c.y * N[i + 1] + c.z * N[i + 2] < 0) { const s = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = s; } }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('aRk', new THREE.BufferAttribute(new Float32Array(this.k), 4)); g.setIndex(I.length > 65535 * 3 || P.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(I), 1) : new THREE.BufferAttribute(new Uint16Array(I), 1)); g.computeBoundingSphere(); return g;
  }
}
export function chunkGeo(seed) { // a weathered boulder, broken along flat faces
  const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new THREE.Vector3(), C = []; for (let k = 0; k < 11; k++) { const y = 1 - 2 * (k + 0.5) / 11, a = k * 2.4 + seed, r = Math.sqrt(1 - y * y); C.push([new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), 0.70 + 0.24 * h2(k, seed)]); }
  const nz = (x, y, z) => { const q = (a, b, c) => { const i = Math.floor(a), j = Math.floor(b), k = Math.floor(c), f = a - i, g = b - j, e = c - k, h = (x, y, z) => h2(x * 57 + z * 113 + seed, y * 31 + z); const m = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t); return m(m(m(h(i, j, k), h(i + 1, j, k), f), m(h(i, j + 1, k), h(i + 1, j + 1, k), f), g), m(m(h(i, j, k + 1), h(i + 1, j, k + 1), f), m(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), f), g), e); }; return q(x * 2.3 + 9, y * 2.3 + 9, z * 2.3 + 9) * 0.6 + q(x * 5.7 + 9, y * 5.7 + 9, z * 5.7 + 9) * 0.28 + q(x * 13 + 20, y * 13 + 20, z * 13 + 20) * 0.12; };
  const k4 = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let r = 1.06, e = 9; for (const [n, d] of C) { const c = v.dot(n); if (c > 0.05) { const q = d / c; if (q < r) { e = r - q; r = q; } else e = Math.min(e, q - r); } } const n = nz(v.x, v.y, v.z); r *= 0.90 + 0.20 * n; v.multiplyScalar(r); p.setXYZ(i, v.x, v.y, v.z); k4[i * 4] = h2(seed, 7); k4[i * 4 + 1] = Math.max(0, 1 - e * 14) * 0.9; k4[i * 4 + 3] = 0.55 + 0.6 * n; }
  g.deleteAttribute('uv'); g.deleteAttribute('normal'); const M = new Map(), ix = [], P = []; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(q => Math.round(q * 1e4)).join(); if (!M.has(k)) { M.set(k, P.length); P.push(i); } ix.push(M.get(k)); } const o = new THREE.BufferGeometry(), a = new Float32Array(P.length * 3), b = new Float32Array(P.length * 4); P.forEach((i, n) => { for (let c = 0; c < 3; c++) a[n * 3 + c] = p.array[i * 3 + c]; for (let c = 0; c < 4; c++) b[n * 4 + c] = k4[i * 4 + c]; }); o.setAttribute('position', new THREE.BufferAttribute(a, 3)); o.setAttribute('aRk', new THREE.BufferAttribute(b, 4)); o.setIndex(ix); o.computeVertexNormals(); return o;
}
export { h2 };
