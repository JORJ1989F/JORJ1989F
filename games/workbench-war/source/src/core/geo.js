// Workbench War. Produced by Jack Orville Rose Jr
// Solid shapes: boxes, round tins, ramps and mounds. Machines can drive on top of, under and against all of them.
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
export const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const hyp = Math.hypot;
export function rng(seed) { let s = seed >>> 0 || 1; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.range = (a, b) => a + (b - a) * f(); f.pick = (l) => l[Math.floor(f() * l.length)]; return f; }
const CELL = 6;
export class Solids {
  constructor(hx, hz) { this.list = []; this.hx = hx + 30; this.hz = hz + 30; this.w = Math.ceil(this.hx * 2 / CELL); this.d = Math.ceil(this.hz * 2 / CELL); this.cells = Array.from({ length: this.w * this.d }, () => []); this.rev = 0; }
  // k: b box, c cylinder, r ramp (top runs h0 to y1 along +z), m mound
  add(s) {
    s = { k: 'b', x: 0, z: 0, rot: 0, hx: 1, hz: 1, r: 1, y0: 0, y1: 1, hp: Infinity, mat: 'wood', alive: true, ...s }; s.c = Math.cos(s.rot); s.s = Math.sin(s.rot); s.id = this.list.length; if (s.k === 'r') { s.slope = (s.y1 - s.h0) / (2 * s.hz); s.thick = s.thick || 0; } s.maxhp = s.hp;
    const R = s.k === 'c' || s.k === 'm' ? s.r : hyp(s.hx, s.hz); s.R = R; this.list.push(s); this.each(s.x - R - .2, s.z - R - .2, s.x + R + .2, s.z + R + .2, (c) => c.push(s)); this.rev++; return s;
  }
  remove(s) { s.alive = false; this.rev++; }
  each(x0, z0, x1, z1, f) { const a = clamp(Math.floor((x0 + this.hx) / CELL), 0, this.w - 1), b = clamp(Math.floor((x1 + this.hx) / CELL), 0, this.w - 1), c = clamp(Math.floor((z0 + this.hz) / CELL), 0, this.d - 1), d = clamp(Math.floor((z1 + this.hz) / CELL), 0, this.d - 1); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) f(this.cells[j * this.w + i]); }
  cell(x, z) { if (!(x < 1e9) || !(z < 1e9)) throw new Error("bad point " + x + "," + z); const i = clamp(Math.floor((x + this.hx) / CELL), 0, this.w - 1), j = clamp(Math.floor((z + this.hz) / CELL), 0, this.d - 1); return this.cells[j * this.w + i]; }
  static top(s, x, z) { // height of the shape's top above a point, or -Infinity outside it
    const dx = x - s.x, dz = z - s.z; if (s.k === 'c') return dx * dx + dz * dz <= s.r * s.r ? s.y1 : -Infinity;
    if (s.k === 'm') { const q = (dx * dx + dz * dz) / (s.r * s.r); return q < 1 ? s.y0 + (s.y1 - s.y0) * (1 - q) * (1 - q) : -Infinity; }
    const lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c; if (Math.abs(lx) > s.hx || Math.abs(lz) > s.hz) return -Infinity;
    return s.k === 'r' ? s.h0 + (lz + s.hz) * s.slope : s.y1;
  }
  static bottom(s, x, z) { if (s.k !== 'r' || !s.thick) return s.y0; return Solids.top(s, x, z) - s.thick; }
  // highest surface at or below y+step; out gets the shape
  ground(x, z, y, step = .6, out) { let best = this.base(x, z), who = null; const L = this.cell(x, z); for (let i = 0; i < L.length; i++) { const s = L[i]; if (!s.alive || s.air) continue; const t = Solids.top(s, x, z); if (t > best && t <= y + step) { best = t; who = s; } } if (out) out.s = who; return best; }
  base(x, z) { return -Infinity; }
  roof(x, z, y) { let b = Infinity; const L = this.cell(x, z); for (const s of L) { if (!s.alive || s.k === 'm') continue; if (Solids.top(s, x, z) > y) { const q = Solids.bottom(s, x, z); if (q > y && q < b) b = q; } } return b; }
  highest(x, z) { let b = Math.max(-20, this.base(x, z)); for (const s of this.cell(x, z)) if (s.alive) b = Math.max(b, Solids.top(s, x, z)); return b; }
  // push a standing circle out of every wall it overlaps; f(shape, nx, nz, depth)
  push(p, r, yb, yt, step, f) {
    let hit = null; this.each(p.x - r, p.z - r, p.x + r, p.z + r, (L) => {
      for (let i = 0; i < L.length; i++) {
        const s = L[i]; if (!s.alive || s.k === 'm' || s.y0 >= yt || s.y1 <= yb + step) continue; const dx = p.x - s.x, dz = p.z - s.z; let nx, nz, dep;
        if (s.k === 'c') { const d = hyp(dx, dz) || 1e-4; dep = r + s.r - d; if (dep <= 0) continue; nx = dx / d; nz = dz / d; }
        else {
          const lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c, qx = clamp(lx, -s.hx, s.hx), qz = clamp(lz, -s.hz, s.hz); let ex = lx - qx, ez = lz - qz; const d = hyp(ex, ez); if (d >= r) continue;
          if (s.k === 'r') { const t = s.h0 + (qz + s.hz) * s.slope; if (t <= yb + step || (s.thick ? t - s.thick : s.y0) >= yt) continue; }
          if (d > 1e-5) { ex /= d; ez /= d; dep = r - d; } else { const px = s.hx - Math.abs(lx), pz = s.hz - Math.abs(lz); if (px < pz) { ex = Math.sign(lx) || 1; ez = 0; dep = r + px; } else { ex = 0; ez = Math.sign(lz) || 1; dep = r + pz; } }
          nx = ex * s.c + ez * s.s; nz = -ex * s.s + ez * s.c;
        }
        p.x += nx * dep; p.z += nz * dep; hit = s; if (f) f(s, nx, nz, dep);
      }
    }); return hit;
  }
  // does a small ball at p (came from q) touch something? returns {s,nx,ny,nz}
  touch(q, p, r) {
    const L = this.cell(p.x, p.z);
    for (let i = 0; i < L.length; i++) {
      const s = L[i]; if (!s.alive || p.y - r > s.y1 || p.y + r < s.y0) continue; const dx = p.x - s.x, dz = p.z - s.z;
      if (s.k === 'm') { const t = Solids.top(s, p.x, p.z); if (p.y - r < t) { const g = -4 * (s.y1 - s.y0) * (1 - (dx * dx + dz * dz) / (s.r * s.r)) / (s.r * s.r); let nx = -g * dx, nz = -g * dz; const l = hyp(nx, 1, nz); return { s, nx: nx / l, ny: 1 / l, nz: nz / l, g: 1 }; } continue; }
      if (s.k === 'c') { const d = hyp(dx, dz); if (d > s.r + r) continue; if (q.y - r >= s.y1 - .06) return { s, nx: 0, ny: 1, nz: 0, g: 1 }; if (q.y + r <= s.y0 + .06) return { s, nx: 0, ny: -1, nz: 0 }; return { s, nx: dx / (d || 1), ny: 0, nz: dz / (d || 1) }; }
      const lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c; if (Math.abs(lx) > s.hx + r || Math.abs(lz) > s.hz + r) continue; const ox = q.x - s.x, oz = q.z - s.z, mx = ox * s.c - oz * s.s, mz = ox * s.s + oz * s.c;
      if (s.k === 'r') { const t = s.h0 + (clamp(lz, -s.hz, s.hz) + s.hz) * s.slope, b = s.thick ? t - s.thick : s.y0; if (p.y - r > t || p.y + r < b) continue; const t0 = s.h0 + (clamp(mz, -s.hz, s.hz) + s.hz) * s.slope; if (q.y - r >= t0 - .12) { const l = hyp(1, s.slope); return { s, nx: -s.slope * s.s / l, ny: 1 / l, nz: -s.slope * s.c / l, g: 1 }; } if (s.thick && q.y + r <= t0 - s.thick + .12) return { s, nx: 0, ny: -1, nz: 0 }; }
      else { if (q.y - r >= s.y1 - .06) return { s, nx: 0, ny: 1, nz: 0, g: 1 }; if (q.y + r <= s.y0 + .06) return { s, nx: 0, ny: -1, nz: 0 }; }
      const px = s.hx + r - Math.abs(mx), pz = s.hz + r - Math.abs(mz); let ex = 0, ez = 0; if (px < pz) ex = Math.sign(mx) || 1; else ez = Math.sign(mz) || 1; return { s, nx: ex * s.c + ez * s.s, ny: 0, nz: -ex * s.s + ez * s.c };
    } return null;
  }
  see(ax, ay, az, bx, by, bz, skip) { // clear line between two points?
    const d = hyp(bx - ax, bz - az), n = Math.ceil(d / .9); for (let i = 1; i < n; i++) { const t = i / n, x = lerp(ax, bx, t), y = lerp(ay, by, t), z = lerp(az, bz, t), L = this.cell(x, z); for (let j = 0; j < L.length; j++) { const s = L[j]; if (!s.alive || s === skip || s.glass || y > s.y1 || y < s.y0) continue; const tp = Solids.top(s, x, z); if (tp > y && Solids.bottom(s, x, z) < y) return false; } } return true;
  }
}
