// Workbench War. Produced by Jack Orville Rose Jr
// Route finding for computer drivers over a level with ramps, bridges and roofs.
import { clamp, hyp } from './geo.js';
const S = 1.7;
export class Nav {
  constructor(w) { this.w = w; this.rev = -1; this.t = -9; this.build(); }
  fresh() { if (this.rev !== this.w.solids.rev && this.w.t - this.t > 2.2) this.build(); }
  build() {
    const w = this.w, so = w.solids; this.rev = so.rev; this.t = w.t; this.nx = Math.ceil(w.hx * 2 / S); this.nz = Math.ceil(w.hz * 2 / S); this.col = Array.from({ length: this.nx * this.nz }, () => []); this.n = [];
    const p = { x: 0, z: 0 };
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const x = -w.hx + (i + .5) * S, z = -w.hz + (j + .5) * S, tops = new Set(); const b = so.base(x, z); if (b > -5) tops.add(b); for (const s of so.cell(x, z)) if (s.alive && !s.air && !s.noNav) { const t = so.constructor.top(s, x, z); if (t > -5) tops.add(t); }
      const L = [...tops].sort((a, c) => a - c); for (const y of L) { if (so.roof(x, z, y + .15) - y < 2.4) continue; if (so.ground(x, z, y, .05) > y + .06) continue; p.x = x; p.z = z; so.push(p, 1.4, y, y + 1.8, .75, null); if (hyp(p.x - x, p.z - z) > .25) continue; let edge = 0; if (w.open) for (const [a, c] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) if (so.ground(x + a, z + c, y, .7) < -4) edge = 1; let dyn = null; for (const s of so.cell(x, z)) if (s.alive && s.piston && hyp(s.x - x, s.z - z) < s.r + 1.2) dyn = s; const nd = { dyn, id: this.n.length, i, j, x, z, y, edge, l: [], g: 0, f: 0, p: null, m: 0 }; this.n.push(nd); this.col[j * this.nx + i].push(nd); }
    }
    for (const a of this.n) for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]]) { const i = a.i + di, j = a.j + dj; if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue; for (const b of this.col[j * this.nx + i]) { const d = b.y - a.y; if (d < 1.15 && d > -3.2) { if (d > .5 || d < -.5) { const m = so.ground((a.x + b.x) / 2, (a.z + b.z) / 2, Math.max(a.y, b.y), .3); if (d > .5 && Math.abs(m - (a.y + b.y) / 2) > .42) continue; } a.l.push(b, c * S + Math.abs(d) * 1.5 + b.edge * 6); } } }
    this.mark = 0;
  }
  near(x, z, y = 0) { const ci = Math.floor((x + this.w.hx) / S), cj = Math.floor((z + this.w.hz) / S); let best = null, bd = 1e9; for (let r = 0; r < 7; r++) { for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) { if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue; for (const n of this.col[j * this.nx + i]) { const d = hyp(n.x - x, n.z - z) + Math.abs(n.y - y) * 2; if (d < bd) { bd = d; best = n; } } } if (best && r > 0) break; } return best; }
  path(ax, az, ay, bx, bz, by = 0, avoid) {
    this.fresh(); const a = this.near(ax, az, ay), b = this.near(bx, bz, by); if (!a || !b) return null; if (a === b) return [b]; const mk = ++this.mark, H = [], push = (n) => { H.push(n); let i = H.length - 1; while (i) { const q = (i - 1) >> 1; if (H[q].f <= H[i].f) break;[H[q], H[i]] = [H[i], H[q]]; i = q; } }, pop = () => { const t = H[0], e = H.pop(); if (H.length) { H[0] = e; let i = 0; for (; ;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1].f < H[k].f) k++; if (H[i].f <= H[k].f) break;[H[k], H[i]] = [H[i], H[k]]; i = k; } } return t; };
    a.g = 0; a.m = mk; a.p = null; a.f = 0; a.c = 0; push(a); let n = 0;
    while (H.length && n++ < 6000) { const c = pop(); if (c === b) break; if (c.c === mk) continue; c.c = mk; for (let i = 0; i < c.l.length; i += 2) { const q = c.l[i]; let g = c.g + c.l[i + 1]; if (avoid) g += avoid(q); if (q.dyn && q.dyn.y1 - q.y > .55) g += 45; if (q.m !== mk || g < q.g) { q.m = mk; q.g = g; q.p = c; q.f = g + hyp(q.x - b.x, q.z - b.z); push(q); } } }
    if (b.m !== mk) return null; const P = []; for (let c = b; c; c = c.p) { P.push(c); if (c === a) break; } P.reverse(); return this.smooth(P);
  }
  clear(a, b) { const d = hyp(b.x - a.x, b.z - a.z), k = Math.ceil(d / .8); let y = a.y; for (let i = 1; i <= k; i++) { const t = i / k, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, ci = Math.floor((x + this.w.hx) / S), cj = Math.floor((z + this.w.hz) / S); if (ci < 0 || cj < 0 || ci >= this.nx || cj >= this.nz) return false; let o = null; for (const n of this.col[cj * this.nx + ci]) if (Math.abs(n.y - y) < .75 && !n.edge) o = n; if (!o) return false; y = o.y; } return Math.abs(y - b.y) < .8; }
  smooth(P) { const R = [P[0]]; let i = 0; while (i < P.length - 1) { let j = Math.min(P.length - 1, i + 14); while (j > i + 1 && !this.clear(P[i], P[j])) j--; R.push(P[j]); i = j; } return R; }
  random(r, f) { for (let i = 0; i < 60; i++) { const n = this.n[Math.floor(r() * this.n.length)]; if (n && !n.edge && n.l.length > 6 && (!f || f(n))) return n; } return this.n[0]; }
}
