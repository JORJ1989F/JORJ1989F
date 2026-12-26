// Four Islands Flying Club. Produced by Jack Orville Rose Jr. The ground, the same numbers for wheels and for pictures.
import { D2R } from './math.js';
export const N = 2048, SIZE = 61440, PX = SIZE / N;
export async function inflate(buf) { const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); }
export class Land {
  constructor(meta, bytes) { this.meta = meta; const n = N * N, H = (this.H = new Float32Array(n)), k = (meta.hi - meta.lo) / 65535; for (let j = 0; j < N; j++) { let v = 0; for (let i = 0; i < N; i++) { const q = j * N + i; v = (v + (bytes[q] | (bytes[n + q] << 8))) & 65535; H[q] = v * k + meta.lo; } }
    this.fields = Object.fromEntries(meta.fields.map(f => [f.id, { ...f, X: f.x * 1000, Z: f.z * 1000, a: f.hdg * D2R, dx: Math.sin(f.hdg * D2R), dz: -Math.cos(f.hdg * D2R) }])); this.marks = Object.fromEntries(meta.marks.map(m => [m.id, { ...m, X: m.x * 1000, Z: m.z * 1000 }])); for (const f of Object.values(this.fields)) f.y = this.h(f.X, f.Z); for (const m of Object.values(this.marks)) m.y = m.sea ? 0 : this.h(m.X, m.Z); }
  raw(x, z) { // smooth cubic height; the sea floor counts as below zero
    const u = (x + SIZE / 2) / PX - 0.5, v = (z + SIZE / 2) / PX - 0.5, i = Math.floor(u), j = Math.floor(v); if (i < 1 || j < 1 || i > N - 3 || j > N - 3) return -90; const f = u - i, g = v - j, f2 = f * f, f3 = f2 * f, g2 = g * g, g3 = g2 * g, a0 = (1 - 3 * f + 3 * f2 - f3) / 6, a1 = (4 - 6 * f2 + 3 * f3) / 6, a2 = (1 + 3 * f + 3 * f2 - 3 * f3) / 6, a3 = f3 / 6, b = [(1 - 3 * g + 3 * g2 - g3) / 6, (4 - 6 * g2 + 3 * g3) / 6, (1 + 3 * g + 3 * g2 - 3 * g3) / 6, g3 / 6], H = this.H; let s = 0; for (let k = 0; k < 4; k++) { const o = (j + k - 1) * N + i; s += b[k] * (a0 * H[o - 1] + a1 * H[o] + a2 * H[o + 1] + a3 * H[o + 2]); } return s;
  }
  h(x, z) { return Math.max(0, this.raw(x, z)); }
  water(x, z) { return this.raw(x, z) <= 0.05; }
  grad(x, z) { const e = 45; return [(this.h(x + e, z) - this.h(x - e, z)) / (2 * e), (this.h(x, z + e) - this.h(x, z - e)) / (2 * e)]; }
  onField(x, z) { for (const f of Object.values(this.fields)) { const dx = x - f.X, dz = z - f.Z, u = dx * f.dx + dz * f.dz, v = -dx * f.dz + dz * f.dx; if (Math.abs(u) < f.len / 2 + 20 && Math.abs(v) < f.w / 2 + 3) return { f, u, v }; } return null; }
}
