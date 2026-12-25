// The operator for watch mode: runs any station by moving the same controls a player would.
import { THREE, camera, damp } from './engine.js';
const V = THREE.Vector3, v = new V(); let n = 0, t = 0, bb = null, a0 = 0, wait = 0, tgt = null;
const tri = x => Math.abs((x % 2 + 2) % 2 - 1);
const FORK = [
  (s, I) => { I.act = true; if (s.v > 1) { I.up = s.T < .57 ? 1 : 0; I.dn = s.T > .62 ? 1 : 0; } },
  (s, I) => { I.actDown = s.r < 0 && Math.abs(s.o) < .012; }, (s, I) => { I.act = !s.done && s.th > 1.2; },
  (s, I) => { if (s.r < 0 && !s.out2) { const Z = [-.94, .94]; if (s.st === 3) I.lf = 1; else { const z = Z[s.st - 1]; if (s.tip.x > 0 && s.in !== s.st - 1) I.lf = 1; else if (Math.abs(s.tip.z - z) > .05 && s.tip.x < 0) { I.up = s.tip.z > z ? 1 : 0; I.dn = s.tip.z < z ? 1 : 0; } else { I.rt = 1; I.actDown = !!s.seat; } } } },
  (s, I) => { I.act = (s.ph === 'ready' || s.ph === 'charge') && s.F < s.goal - 1; }, (s, I) => { I.act = true; I.rt = 1; },
  (s, I) => { s._k ||= 0; const pr = s.pr[s._k], L = 1.99; if (pr && Math.min(...pr) > .99) { I.dn = 1; if (s.z > L + .05) s._k++; } else if (s._k < 3) { const tx = -(s._k - 1) * .0665; if (s.slot < 0 && Math.abs(s.x - tx) > .01 && s.z >= L) { I.rt = s.x < tx ? .6 : 0; I.lf = s.x > tx ? .6 : 0; } else { s._d ||= 1; if (s.z < L - .36) s._d = -1; if (s.z > L - .03) s._d = 1; I.up = s._d > 0 ? 1 : 0; I.dn = s._d < 0 ? 1 : 0; } } },
  (s, I) => { const a = 7 + s.y * 21; I.up = a < 18.5 ? 1 : 0; I.dn = a > 20.5 ? 1 : 0; I.actDown = s.c < .45 && s.cp > 1.7; },
  (s, I) => { let b = -1, z0 = 9; s.cr.forEach((c, i) => { const z = s.zOf(i >> 1); if (!c.on && c.q && z > -3.8 && z < 6 && z < z0) { z0 = z; b = i; } }); if (b >= 0 && n % 8 === 0) { at(s, I, [b & 1 ? 1.75 : -1.75, 9.9, z0]); I.pressed = true; } },
  (s, I) => { if (s.ph === 'look') { if (s.t > 1.8 && s.v == null) s.judge(s.kd === 0); } else I.actDown = s.t > .8; },
];
const at = (s, I, p) => { v.set(...p); s.g.localToWorld(v); v.project(camera); I.ndc.set(v.x, v.y); };
const glide = (s, I, p, dt) => { v.set(...p); s.g.localToWorld(v); v.project(camera); I.ndc.x = damp(I.ndc.x, v.x, 5, dt); I.ndc.y = damp(I.ndc.y, v.y, 5, dt); return Math.hypot(I.ndc.x - v.x, I.ndc.y - v.y) < .012; };
export const rest = s => { n = 0; t = 0; bb = null; a0 = 0; wait = 0; tgt = null; if (s) s._k = s._d = 0; };
export function look(s) { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); s.g.updateMatrixWorld(true); }
export function pilot(s, i, I, dt) {
  I.up = I.dn = I.lf = I.rt = 0; I.act = I.down = I.pressed = I.actDown = false; n++; t += dt; const g = x => typeof x === 'function' ? x.call(s, s.kind === 'band' ? s.p : s.i) : x, cam = camera;
  switch (s.kind) {
    case undefined: FORK[i]?.(s, I); break;
    case 'fill': I.act = s.ph === 'wait' ? s.t > .35 : s.ph === 'go' && s.v < (s.lo + s.hi) / 2 - .06 * (s.hi - s.lo); break;
    case 'band': { const a = g(s.band[0]), b = g(s.band[1]), m = (a + b) / 2, w = (b - a) * .12; if (s.v < m - w) I.up = 1; if (s.v > m + w) I.dn = 1; if (s.sub && s.s2 < s.sub.low + .15 && !s.press) I.actDown = true; break; }
    case 'strike': I.actDown = s.r < 0 && s.o > -.9 && s.o * s.scale > -s.win * .45 && s.o * s.scale < s.win * .6; break;
    case 'trace': {
      const T = t; if (s.path3) { at(s, I, s.path3(T)); I.down = true; break; }
      if (!bb || n % 90 === 0) { const p = s.hit.geometry.attributes.position; bb = [9, -9, 9, -9]; for (let q = 0; q < p.count; q += p.count < 60 ? 1 : 3) { v.fromBufferAttribute(p, q); s.hit.localToWorld(v); v.project(cam); bb[0] = Math.min(bb[0], v.x); bb[1] = Math.max(bb[1], v.x); bb[2] = Math.min(bb[2], v.y); bb[3] = Math.max(bb[3], v.y); } }
      const k = s.ny > 3; I.ndc.set(bb[0] + (bb[1] - bb[0]) * tri(T * (k ? 1.13 : .42)), bb[2] + (bb[3] - bb[2]) * tri(T * (k ? .19 : 5.3))); I.down = true;
      if (s.id === 'wash' || s.id === 'sandback' || s.id === 'sand' && s.wrap) at(s, I, [.3 + tri(T * .17) * 2.3, 10.15, 0]); else if (s.id === 'silver') at(s, I, [0, 12.15 + tri(T * .17) * 2.4, 0]); else if (s.id === 'deposit') at(s, I, [-4 + 8 * tri(T * .27), 11.6, .7]);
      else if (s.id === 'braze' || s.id === 'bevel') { const p = s.hit.geometry.attributes.position, u = s.hit.geometry.attributes.uv, w = tri(T * .3); let b = 0, bd = 9; for (let q = 0; q < p.count; q++) { const d = Math.abs(u.getX(q) - w) + Math.abs(u.getY(q) - .5) * .02; if (d < bd) { bd = d; b = q; } } v.fromBufferAttribute(p, b); s.hit.localToWorld(v); v.project(cam); I.ndc.set(v.x, v.y); }
      break;
    }
    case 'aim': { const m = s.done.findIndex(d => !d); if (m >= 0) { const ok = glide(s, I, s.marks[m], dt); wait = ok && s.r < 0 ? wait + dt : 0; if (wait > .5) { I.pressed = true; wait = 0; } } break; }
    case 'pins': { const m = s.sel >= 0 ? s.sel : s.want ?? 0; if (m >= 0) { at(s, I, s.points[m]); if (s.sel < 0) { wait += dt; if (wait > .5) { I.pressed = I.down = true; wait = 0; } } else I.down = s.v < (s.band[0] + s.band[1]) / 2; } break; }
    case 'align': if (!s.lock) { const e = .012; if (s.a[0] > e) I.lf = 1; if (s.a[0] < -e) I.rt = 1; if (s.a[1] > e) I.dn = 1; if (s.a[1] < -e) I.up = 1; if (Math.hypot(...s.a) < .025 && s.t > .8) I.actDown = true; } break;
    case 'order': if (s.fly.every(f => f < 0 || f >= 1)) wait += dt; if (wait > .75 && s.n0 < s.parts.length) { at(s, I, s.parts[s.n0].at); I.pressed = true; wait = 0; } break;
    case 'lathe': { const x = tri(t * .16), L = Math.abs(s.a1 - s.a0), c = x * (s.K - 1); let r = 0; for (let q = 0; q < s.K; q++) if (Math.abs(q - c) / (s.K - 1) * L < s.wid) r = Math.max(r, s.tgt[q] - Math.pow((q - c) / (s.K - 1) * L, 2) * 2); r += .008; const al = s.a0 + (s.a1 - s.a0) * x; at(s, I, s.axis === 'x' ? [al, s.ax[1] + r, 0] : [s.ax[0] + r, al, 0]); I.down = true; break; }
    case 'steady': { const [a, b] = s.band; I.rt = s.v < (a + b) / 2 ? 1 : 0; if (s.v < a) I.up = 1; break; }
    case 'pick': if (n % 12 === 0) { let b = null; s.q.forEach(q => { if (q.bad && !q.out && q.x < 4.6 && q.x > -2 && (!b || q.x > b.x)) b = q; }); if (b) { at(s, I, [b.x, 10.02, b.z]); I.pressed = true; } } break;
    case 'picker': if (n % 10 === 0) { let b = null; s.items.forEach(q => { if (q.bad && !q.out && q.x < s.x1 - .2 && q.x > s.x0 + 1 && (!b || q.x > b.x)) b = q; }); if (b) { at(s, I, [b.x, s.top, b.z]); I.pressed = true; } } break;
    case 'follow': { const q = s.P[Math.min(240, Math.round(s.p * 240) + 8)]; at(s, I, [q.x, q.y, q.z]); I.down = true; break; }
    case 'crank': { const [a, b] = s.band; a0 -= (a + b) / 2 / 9.55 * dt; v.set(...s.ctr); s.g.localToWorld(v); v.project(cam); I.ndc.set(v.x + Math.cos(a0) * .3 / cam.aspect, v.y + Math.sin(a0) * .3); I.down = true; I.pressed = n < 2; break; }
    case 'inspect': if (s.t > .6 && s.t < 2.1) { I.down = true; I.dx = Math.sin((s.t - .6) * 4.2) * dt * .5; I.dy = Math.cos((s.t - .6) * 4.2) * dt * .18; } if (s.t > 2.3 && s.verdict == null) s.judge(s.kd === 0); break;
    case 'crane': { const old = s.sw == null, sw = old ? s.a : s.sw, top = old ? 19 : s.top, lx = s.x + Math.sin(sw) * (top - s.h); if (Math.abs(s.tx) > .03) s.tx > 0 ? I.lf = 1 : I.rt = 1; if (Math.abs(lx) < .12 && Math.abs(s.av) < .05 || s.h < (old ? 12 : s.h1 + s.clear)) I.act = !old || Math.abs(lx) < .2 || s.h > 12.2; }
  }
}
// some jobs are over in a blink; slow those down enough to follow
export const PACE = { follow: .5, crank: .85, aim: .8, order: .85 };
