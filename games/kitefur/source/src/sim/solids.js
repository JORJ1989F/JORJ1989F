// Solid shapes the player can stand on or bump into: turned boxes and upright cylinders in a hash grid.
import { clamp } from '../core/util.js';
const S = 8, key = (i, j) => i * 4096 + j;
export class Solids {
  constructor() { this.list = []; this.grid = new Map(); this.moving = []; this.q = 0; }
  box(x, y, z, hx, hy, hz, yaw = 0, o = {}) { return this.add({ t: 0, x, y, z, hx, hy, hz, c: Math.cos(yaw), s: Math.sin(yaw), r: Math.hypot(hx, hz), ...o }); }
  cyl(x, y, z, r, hy, o = {}) { return this.add({ t: 1, x, y, z, r, hy, ...o }); }
  add(b) {
    b.q = 0;
    if (b.move) { this.moving.push(b); b.vx = b.vy = b.vz = 0; return b; }
    this.list.push(b);
    for (let i = Math.floor((b.x - b.r) / S); i <= Math.floor((b.x + b.r) / S); i++) for (let j = Math.floor((b.z - b.r) / S); j <= Math.floor((b.z + b.r) / S); j++) { const k = key(i + 512, j + 512); let a = this.grid.get(k); if (!a) this.grid.set(k, a = []); a.push(b); }
    return b;
  }
  near(x, z, R, f) {
    const q = ++this.q;
    for (let i = Math.floor((x - R) / S); i <= Math.floor((x + R) / S); i++) for (let j = Math.floor((z - R) / S); j <= Math.floor((z + R) / S); j++) for (const b of this.grid.get(key(i + 512, j + 512)) || []) if (b.q !== q) { b.q = q; if (!b.off) f(b); }
    for (const b of this.moving) if (!b.off && Math.hypot(b.x - x, b.z - z) < b.r + R) f(b);
  }
  // Highest top that sits under (x,z) and no more than `up` above the feet
  floor(x, y, z, up, pad = .18) {
    let top = -1e9, hit = null;
    this.near(x, z, 1, b => {
      if (b.ghost || !this.over(b, x, z, pad)) return;
      const t = this.top(b, x, z); if (t <= y + up && t > top) { top = t; hit = b; }
    });
    return [top, hit];
  }
  top(b, x, z) { // gabled roofs fall away from the ridge
    if (!b.gable) return b.y + b.hy;
    return b.y + b.hy - Math.min(1, Math.abs((x - b.x) * b.c - (z - b.z) * b.s) / b.hx) * b.gable;
  }
  over(b, x, z, pad) {
    const dx = x - b.x, dz = z - b.z;
    if (b.t) return dx * dx + dz * dz < (b.r + pad) ** 2;
    return Math.abs(dx * b.c - dz * b.s) < b.hx + pad && Math.abs(dx * b.s + dz * b.c) < b.hz + pad;
  }
  // Push a standing body (radius r, feet y, height H) out of walls; returns true if it touched one
  push(p, r, H, step) {
    let hit = null;
    for (let it = 0; it < 3; it++) {
      let moved = false;
      this.near(p.x, p.z, r + .5, b => {
        if (p.y + H <= b.y - b.hy || p.y + step >= this.top(b, p.x, p.z)) return;
        const dx = p.x - b.x, dz = p.z - b.z;
        if (b.t) { const d = Math.hypot(dx, dz), m = b.r + r; if (d < m) { const k = d > 1e-4 ? (m - d) / d : 0; p.x += dx * k || m; p.z += dz * k; hit = b; moved = true; } return; }
        const lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c, cx = clamp(lx, -b.hx, b.hx), cz = clamp(lz, -b.hz, b.hz);
        let ox = lx - cx, oz = lz - cz, d = Math.hypot(ox, oz);
        if (d >= r) return;
        if (d > 1e-5) { const k = (r - d) / d; ox *= k; oz *= k; }
        else { const ex = b.hx - Math.abs(lx), ez = b.hz - Math.abs(lz); if (ex < ez) { ox = (ex + r) * Math.sign(lx || 1); oz = 0; } else { oz = (ez + r) * Math.sign(lz || 1); ox = 0; } }
        p.x += ox * b.c + oz * b.s; p.z += -ox * b.s + oz * b.c; hit = b; moved = true;
      });
      if (!moved) break;
    }
    return hit;
  }
  ceil(x, y, z, H) { // lowest underside just above the head
    let c = 1e9;
    this.near(x, z, 1, b => { const u = b.y - b.hy; if (u > y + H * .5 && u < c && this.over(b, x, z, 0)) c = u; });
    return c;
  }
  blocked(x, y, z) { let h = false; this.near(x, z, .3, b => { if (!h && !b.thin && y < b.y + b.hy && y > b.y - b.hy && this.over(b, x, z, .15)) h = true; }); return h; }
}
