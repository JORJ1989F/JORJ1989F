// Builds a map's ground: a height grid, plus a control grid (path, ambient shade, moisture, plant cover).
import { clamp, lerp, smooth, spline, noise, fbm } from '../core/util.js';
export const HALF = 200, N = 513, CELL = HALF * 2 / (N - 1);

export class Field {
  constructor(map) {
    const h = this.h = new Float32Array(N * N), path = this.path = new Float32Array(N * N), cover = this.cover = new Float32Array(N * N);
    this.map = map;
    for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) h[k] = map.height(i * CELL - HALF, j * CELL - HALF);
    cover.fill(1);
    // Flat pads go in first so the paths can run up to them
    for (const p of map.pads || []) this.pad(p);
    this.routes = (map.paths || []).map(p => this.carve(p));
    for (const p of map.pads || []) this.pad(p, true);
    this.streams = (map.streams || []).map(p => this.stream(p));
    // two light smoothing passes keep slopes free of single-cell spikes
    const t = h.slice();
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i; h[k] = t[k] * .6 + (t[k - 1] + t[k + 1] + t[k - N] + t[k + N]) * .1; }
    this.shade();
  }
  pad(p, again) {
    const y = p.y ?? (p.y = this.raw(p.x, p.z)), R = p.r + (p.soft ?? 10);
    this.each(p.x, p.z, R, (k, x, z) => {
      const d = Math.hypot(x - p.x, z - p.z), w = 1 - smooth(p.r, R, d);
      this.h[k] = lerp(this.h[k], y, again ? smooth(0, .5, w) * w : w);
      if (p.bare) this.path[k] = Math.max(this.path[k], (1 - smooth(p.r * .82, p.r * 1.08, d + noise(x * .5, z * .5, 3) * 1.2)) * p.bare);
      if (p.clear !== 0) this.cover[k] = Math.min(this.cover[k], smooth(p.r * .8, p.r * 1.25, d));
    });
  }
  carve(p) {
    const pts = spline(p.pts, 1.5), w = p.w ?? 3, soft = p.soft ?? 9, maxSlope = p.slope ?? .42;
    let y = pts.map(q => this.raw(q[0], q[1]));
    if (p.min != null) y = y.map(v => Math.max(v, p.min));
    for (let pass = 0; pass < 14; pass++) y = y.map((v, i) => (i === 0 || i === y.length - 1) ? v : (y[i - 1] + v * 2 + y[i + 1]) / 4);
    for (let pass = 0; pass < 60; pass++) for (let i = 1; i < y.length; i++) { // keep every stretch gentle enough to walk
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * maxSlope, e = y[i] - y[i - 1];
      if (Math.abs(e) > d) { const c = (Math.abs(e) - d) * Math.sign(e) / 2; if (i - 1 > 0) y[i - 1] += c; if (i < y.length - 1) y[i] -= c; }
    }
    const best = new Map();
    pts.forEach((q, i) => this.each(q[0], q[1], w + soft + 1, (k, x, z) => {
      const d = Math.hypot(x - q[0], z - q[1]); let b = best.get(k);
      if (!b) best.set(k, b = [1e9, 0, 0]);
      if (d < b[0]) b[0] = d;
      const g = Math.exp(-d * d / 6) + 1e-9; b[1] += y[i] * g; b[2] += g;
    }));
    for (const [k, [d, sy, sw]] of best) {
      const x = (k % N) * CELL - HALF, z = Math.floor(k / N) * CELL - HALF;
      this.h[k] = lerp(this.h[k], sy / sw, 1 - smooth(w, w + soft, d));
      const dd = d + noise(x * .35, z * .35, 9) * 1.1;
      this.path[k] = Math.max(this.path[k], (1 - smooth(w * .55, w * 1.0, dd)) * (p.bare ?? 1));
      this.cover[k] = Math.min(this.cover[k], smooth(w * .7, w * 1.35, d));
    }
    return pts.map((q, i) => [q[0], y[i], q[1]]);
  }
  stream(p) { // a bed that only ever runs downhill
    const pts = spline(p.pts, 1.2), y = []; let low = 1e9;
    for (const q of pts) { low = Math.min(low, this.raw(q[0], q[1])); y.push(low); }
    for (let pass = 0; pass < 3; pass++) for (let i = 1; i < y.length - 1; i++) y[i] = (y[i - 1] + y[i] * 2 + y[i + 1]) / 4;
    const best = new Map(); pts.forEach((q, i) => this.each(q[0], q[1], p.w + p.soft, (k, x, z) => { const d = Math.hypot(x - q[0], z - q[1]), b = best.get(k); if (!b || d < b[0]) best.set(k, [d, y[i]]); }));
    for (const [k, [d, v]] of best) { const t = 1 - smooth(p.w * .5, p.w + p.soft, d); this.h[k] = Math.min(this.h[k], lerp(this.h[k], v - p.deep, t)); this.cover[k] = Math.min(this.cover[k], smooth(p.w, p.w + 2.5, d)); if (d < p.w + 1) this.path[k] *= .2; }
    return { w: p.w, pts: pts.map((q, i) => [q[0], y[i] - p.deep + .75, q[1]]) };
  }
  each(cx, cz, R, f) {
    const a = Math.max(0, Math.ceil((cx - R + HALF) / CELL)), b = Math.min(N - 1, Math.floor((cx + R + HALF) / CELL)), c = Math.max(0, Math.ceil((cz - R + HALF) / CELL)), d = Math.min(N - 1, Math.floor((cz + R + HALF) / CELL));
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) f(j * N + i, i * CELL - HALF, j * CELL - HALF);
  }
  raw(x, z) { return this.sample(this.h, x, z); }
  sample(g, x, z) {
    const u = clamp((x + HALF) / CELL, 0, N - 1.001), v = clamp((z + HALF) / CELL, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i;
    return (g[k] * (1 - a) + g[k + 1] * a) * (1 - b) + (g[k + N] * (1 - a) + g[k + N + 1] * a) * b;
  }
  y(x, z) { return this.sample(this.h, x, z); }
  normal(x, z, e = .8) {
    const nx = this.y(x - e, z) - this.y(x + e, z), nz = this.y(x, z - e) - this.y(x, z + e), l = Math.hypot(nx, 2 * e, nz);
    return [nx / l, 2 * e / l, nz / l];
  }
  slope(x, z) { return 1 - this.normal(x, z)[1]; }
  shade() { // how much open sky each point sees, from the height grid: valleys and cliff feet go darker
    const { h } = this, ao = this.ao = new Float32Array(N * N), dirs = 12, S = [1.5, 3, 6, 11, 19, 32];
    for (let j = 0; j < N; j += 2) for (let i = 0; i < N; i += 2) {
      const k = j * N + i; let o = 0;
      for (let d = 0; d < dirs; d++) {
        const cx = Math.cos(d / dirs * 6.2832), cz = Math.sin(d / dirs * 6.2832); let m = 0;
        for (const s of S) { const a = i + cx * s | 0, b = j + cz * s | 0; if (a < 0 || b < 0 || a >= N || b >= N) break; m = Math.max(m, (h[b * N + a] - h[k]) / (s * CELL)); }
        o += 1 - m / Math.sqrt(1 + m * m);
      }
      ao[k] = o / dirs;
    }
    for (let j = 0; j < N; j += 2) for (let i = 1; i < N; i += 2) ao[j * N + i] = (ao[j * N + i - 1] + ao[j * N + i + 1]) / 2;
    for (let j = 1; j < N; j += 2) for (let i = 0; i < N; i++) ao[j * N + i] = (ao[(j - 1) * N + i] + ao[(j + 1) * N + i]) / 2;
  }
}
