// Volcano Ring 1974. Produced by Jack Orville Rose Jr. Brasa: one island that every track sits on.
import { smooth, noise, fbm, lerp, clamp } from '../core/util.js';
export const RIM = 1180, FLOOR = 900, RIMH = 720, FLOORH = 560;
export const coast = th => 4250 + 330 * Math.sin(th * 2 + .7) + 210 * Math.sin(th * 3 + 2.1) + 120 * Math.sin(th * 7 + 1.3) + 60 * Math.sin(th * 13);
export const CONE = { x: 180, z: -140, r: 330, h: 150 };
export function island(x, z) {
  const r = Math.hypot(x, z), th = Math.atan2(z, x), R = coast(th);
  if (r > R + 500) return -40;
  let h;
  if (r > RIM) {
    const t = clamp(1 - (r - RIM) / (R - RIM), -.3, 1);
    h = t > 0 ? RIMH * Math.pow(t, 2.1) + 5 * smooth(0, .03, t) : t * 160;
    const rough = smooth(.12, .6, t); // ridges and gullies that run downhill
    const ridge = Math.abs(noise(th * 9 + 40, r * .0011) - .5) * 2, r2 = Math.abs(noise(th * 23 + 9, r * .002) - .5) * 2;
    h += rough * (70 * (ridge - .5) + 28 * (r2 - .5)) + smooth(.02, .15, t) * 22 * (fbm(x * .0022, z * .0022, 4) - .5) * 2;
  } else {
    const u = smooth(FLOOR, RIM, r); h = lerp(FLOORH, RIMH, u * u * .6 + u * .4);
    h += u * 40 * (fbm(x * .004, z * .004, 3) - .5) * 2 + (1 - u) * 5 * (fbm(x * .006, z * .006, 3) - .5);
    const d = Math.hypot(x - CONE.x, z - CONE.z); if (d < CONE.r) { const q = 1 - d / CONE.r; h += CONE.h * Math.pow(q, 1.25) - (d < 70 ? 60 * smooth(70, 25, d) : 0); }
  }
  return h;
}
