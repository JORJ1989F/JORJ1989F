// Procedural, tileable PBR texture sets (colour, normal, roughness). Nothing is downloaded.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';

function lattice(seed, n) { const a = new Float32Array(n * n); let s = seed >>> 0; for (let i = 0; i < a.length; i++) { s = (s * 1664525 + 1013904223) >>> 0; a[i] = s / 4294967296; } return a; }
// periodic value noise, period n cells
function vnoise(L, n, x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const x0 = ((xi % n) + n) % n, x1 = (x0 + 1) % n, y0 = ((yi % n) + n) % n, y1 = (y0 + 1) % n;
  const a = L[y0 * n + x0], b = L[y0 * n + x1], c = L[y1 * n + x0], d = L[y1 * n + x1];
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function makeNoise(seed) {
  const sets = [4, 8, 16, 32, 64, 128].map((n, i) => ({ n, L: lattice(seed + i * 977, n) }));
  // u,v in 0..1, tileable fbm starting at octave o0
  return (u, v, o0 = 0, oct = 5) => { let s = 0, a = 0.5, t = 0; for (let i = o0; i < Math.min(sets.length, o0 + oct); i++) { const S = sets[i]; s += a * vnoise(S.L, S.n, u * S.n, v * S.n); t += a; a *= 0.5; } return s / t; };
}
function worley(seed, cells) { // tileable cell distance field: returns [d1, d2-d1]
  const pts = lattice(seed, cells * 2);
  return (u, v) => {
    const x = u * cells, y = v * cells, xi = Math.floor(x), yi = Math.floor(y); let d1 = 9, d2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = ((xi + i) % cells + cells) % cells, cy = ((yi + j) % cells + cells) % cells; const px = xi + i + pts[(cy * cells + cx) * 2 % pts.length], py = yi + j + pts[((cy * cells + cx) * 2 + 1) % pts.length]; const d = Math.hypot(px - x, py - y); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    return [d1, d2 - d1];
  };
}
const KINDS = {
  // each returns [height 0..1, colour multiplier 0..1.2, roughness 0..1]
  salt(n, w) { return (u, v) => { const [, e] = w(u, v), f = n(u, v, 2, 4), crack = Math.min(1, e * 9); const h = 0.55 * crack + 0.45 * f; return [h, 0.86 + 0.14 * crack * (0.7 + 0.3 * f), 0.75 - 0.25 * f * crack]; }; },
  rock(n) { return (u, v) => { const f = n(u, v, 0, 6), strata = 0.5 + 0.5 * Math.sin((v * 22 + f * 5) * Math.PI), g = n(u * 1, v * 1, 3, 3); const h = f * 0.6 + strata * 0.25 + g * 0.15; return [h, 0.7 + 0.3 * strata * f + 0.15 * g, 0.92 - 0.2 * strata]; }; },
  soil(n) { return (u, v) => { const f = n(u, v, 1, 5), g = n(u, v, 4, 2); const h = f * 0.7 + g * 0.3; return [h, 0.72 + 0.4 * f, 0.9 - 0.15 * g]; }; },
  snow(n) { return (u, v) => { const f = n(u, v, 0, 3), rip = 0.5 + 0.5 * Math.sin((u * 26 + f * 6) * Math.PI * 2), g = n(u, v, 4, 2); const h = f * 0.6 + rip * 0.15 + g * 0.25; return [h, 0.93 + 0.07 * f, 0.5 + 0.45 * g * g]; }; },
  cave(n, w) { return (u, v) => { const f = n(u, v, 1, 5), [d] = w(u, v); const h = f * 0.7 + (1 - d) * 0.3; return [h, 0.6 + 0.5 * f, 0.18 + 0.6 * f * f]; }; },
  metal(n) { return (u, v) => { const px = (u * 4) % 1, py = (v * 4) % 1, line = Math.min(px, 1 - px, py, 1 - py) < 0.012 ? 0 : 1, brush = n(u * 1, v * 0.05, 4, 2), f = n(u, v, 2, 3); const rv = (Math.hypot(px - 0.08, py - 0.08) < 0.018 || Math.hypot(px - 0.92, py - 0.92) < 0.018) ? 1 : 0; return [line * 0.7 + rv * 0.3 + brush * 0.05, 0.82 + 0.18 * f - (1 - line) * 0.4, 0.3 + 0.3 * brush + 0.25 * f * f]; }; },
  felt(n) { return (u, v) => { const f = n(u, v, 3, 3), wv = 0.5 + 0.5 * Math.sin(u * 180) * Math.sin(v * 180); return [f * 0.6 + wv * 0.4, 0.8 + 0.2 * f, 0.95]; }; },
  bark(n) { return (u, v) => { const f = n(u * 1, v * 0.2, 2, 4), r = 0.5 + 0.5 * Math.sin((u * 30 + f * 6) * Math.PI); return [r * 0.7 + f * 0.3, 0.65 + 0.4 * r, 0.95]; }; },
};
const cache = new Map();
export function pbrSet(kind, size = 1024, seed = 1, strength = 2.2) {
  const key = kind + size + '_' + seed; if (cache.has(key)) return cache.get(key);
  const n = makeNoise(seed * 7919 + 13), w = worley(seed * 31 + 5, 9), fn = KINDS[kind](n, w);
  const H = new Float32Array(size * size), col = new Uint8ClampedArray(size * size * 4), nor = new Uint8ClampedArray(size * size * 4), rgh = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const r = fn(x / size, y / size), i = y * size + x; H[i] = r[0]; const c = Math.min(255, r[1] * 235); col[i * 4] = col[i * 4 + 1] = col[i * 4 + 2] = c; col[i * 4 + 3] = 255; const q = r[2] * 255; rgh[i * 4] = 255; rgh[i * 4 + 1] = q; rgh[i * 4 + 2] = 0; rgh[i * 4 + 3] = 255; }
  const k = strength * size / 512;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, l = H[y * size + (x + size - 1) % size], r = H[y * size + (x + 1) % size], u = H[((y + size - 1) % size) * size + x], d = H[((y + 1) % size) * size + x]; let nx = (l - r) * k, ny = (u - d) * k, nz = 1; const m = Math.hypot(nx, ny, nz); nor[i * 4] = (nx / m * 0.5 + 0.5) * 255; nor[i * 4 + 1] = (ny / m * 0.5 + 0.5) * 255; nor[i * 4 + 2] = (nz / m * 0.5 + 0.5) * 255; nor[i * 4 + 3] = 255; }
  const mk = (data, srgb) => { const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  const set = { map: mk(col, true), normalMap: mk(nor, false), roughnessMap: mk(rgh, false) };
  cache.set(key, set); return set;
}
export function disposeTextures() { for (const s of cache.values()) { s.map.dispose(); s.normalMap.dispose(); s.roughnessMap.dispose(); } cache.clear(); }
