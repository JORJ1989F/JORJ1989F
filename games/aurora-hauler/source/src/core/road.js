// Aurora Hauler. Produced by Jack Orville Rose Jr. Turns a line of road words into ground, holes and hazards.
import { CFG } from '../data/config.js';
import { smooth, TAU } from './util.js';
let UID = 1;
export class Road {
  constructor() { this.elev = [{ x: -400, y: 0 }]; this.gaps = []; this.slabs = []; this.props = []; this.winds = []; this.end = -60; this.y = 0; this.t = 0; this.v = 0; }
  // height of the ice itself, ignoring holes
  base(x) { const e = this.elev; let i = e.length - 1; while (i > 0 && e[i].x > x) i--; const a = e[i], b = e[i + 1]; return b ? a.y + (b.y - a.y) * smooth(a.x, b.x, x) : a.y; }
  gapAt(x) { for (const g of this.gaps) if (x > g.x0 && x < g.x1) return g; return null; }
  slabY(s, t = this.t) { return s.y0 + (s.mv ? Math.sin(t * TAU / s.per + s.ph) * s.amp : 0) - s.fall; }
  // what a wheel would rest on: {y, slab, gap}
  under(x, pad = 0) { const g = this.gapAt(x); if (!g || x < g.x0 + pad || x > g.x1 - pad) return { y: this.base(x), slab: null, gap: null }; for (const s of this.slabs) if (x > s.x0 - pad && x < s.x1 + pad && s.fall < 3) return { y: this.slabY(s), slab: s, gap: null }; return { y: -99, slab: null, gap: g }; }
  add(kind, x, o = {}) { const p = { id: UID++, kind, x, y: this.base(x), t: 0, dead: 0, ...o }; this.props.push(p); return p; }
  parts(text, rng, first) { const g = text.split('|').map(s => s.trim().split(/\s+/)); if (first) return g; const head = g.shift(); return [head, ...rng.mix(g)]; }
  // lay a wave; returns where it ends. first = the version that teaches, otherwise the ice has shifted
  lay(text, rng, first = true, opt = {}) {
    const x0 = this.end; let x = x0, open = null, lastGap = null;
    if (opt.whole) { const g = rng.pick(text.split('|')); text = g; first = true; }
    const groups = this.parts(text, rng, first), jit = first ? 0 : 0.16;
    for (const g of groups) for (let w of g) {
      if (w.includes('/')) w = rng.pick(w.split('/'));
      const c = w[0], n = parseFloat(w.slice(1)) || 0;
      if (/\d/.test(c)) { const d = parseFloat(w); x += open ? d : d * (1 + rng.r(-jit, jit)) + (first ? 0 : 0.6); continue; }
      switch (c) {
        case 'c': case 'k': { const gp = { id: UID++, x0: x, x1: x + n, kind: c === 'c' ? 'crater' : 'crack', seed: rng.i(1, 9999), y: this.y }; this.gaps.push(gp); lastGap = gp; if (rng.f() < 0.6) this.arc(gp, opt); x += n; break; }
        case '[': open = { id: UID++, x0: x, x1: x, kind: 'void', seed: rng.i(1, 9999), y: this.y }; this.gaps.push(open); break;
        case ']': open.x1 = x; lastGap = open; open = null; break;
        case 'p': { const mv = w.includes('u'), cr = w.includes('c'), s = { id: UID++, x0: x, x1: x + n, y0: this.y + (mv ? 0.15 : 0), mv, amp: mv ? 0.95 : 0, per: mv ? 3.1 : 1, ph: rng.f() * TAU, crumble: cr, on: 0, fall: 0, fv: 0, seed: rng.i(1, 9999) }; this.slabs.push(s); if (rng.f() < 0.7) for (let i = 0; i < 3; i++) this.add('spark', x + n * (0.25 + i * 0.25), { y: this.y + 1.2, slab: s }); x += n; break; }
        case 'u': case 'd': { this.elev.push({ x, y: this.y }); this.y += c === 'u' ? n : -n; x += n * 4.5; this.elev.push({ x, y: this.y }); break; }
        case 'r': this.add('rock', x, { r: 0.55, h: 0.95, hp: 1, seed: rng.i(1, 999) }); break;
        case 'R': this.add('boulder', x, { r: 0.8, h: 1.45, hp: 3, seed: rng.i(1, 999) }); break;
        case 'B': this.add('big', x, { r: 1.15, h: 2.2, hp: 7, seed: rng.i(1, 999) }); break;
        case 'X': this.add('secret', x, { r: 0.8, h: 1.45, hp: 3, seed: rng.i(1, 999) }); break;
        case 'g': this.add('bar', x, { y0: 1.18 }); break;
        case 'G': this.add('bar', x, { y0: 1.18, mv: 1, per: 2.6, ph: rng.f() * TAU }); break;
        case 's': this.add('spike', x, { r: 0.6, h: 1.0, hp: 2, grow: 1 }); break;
        case 'y': this.add('geyser', x, { cd: 0 }); { const v = CFG.geyser, g = 49.4; for (let i = 1; i <= 7; i++) { const t = i * 0.135; this.add('spark', x + t * 10, { y: this.y + v * t - g * t * t * 0.5 + 0.8 }); } } break;
        case 'f': this.add('vent', x, { per: 1.9, ph: rng.f() * 1.9, h: 1.25, r: 0.42 }); break;
        case 'm': this.add('mine', x, { r: 0.5, h: 0.8, hp: 1 }); break;
        case 'i': this.add('icicle', x, { y: this.y + 9.2, r: 0.55, hp: 2, vy: 0, st: 0 }); break;
        case 'P': this.add('pylon', x, { hp: 6, h: 4.6, z: 0 }); break;
        case 'w': this.winds.push({ x, w: w[1] === '+' ? 1 : w[1] === '-' ? -1 : 0 }); break;
        case 'M': if (!opt.noMitten) this.add('mitten', x - (lastGap && x - lastGap.x1 < 0.1 && lastGap.kind !== 'void' ? (lastGap.x1 - lastGap.x0) / 2 : 0), { y: this.y + n, seg: opt.seg }); break;
      }
    }
    this.elev.push({ x, y: this.y }); this.end = x; return x;
  }
  arc(g) { const m = (g.x0 + g.x1) / 2, n = 5; for (let i = 0; i < n; i++) { const u = (i / (n - 1) - 0.5) * 2; this.add('spark', m + u * (g.x1 - g.x0) * 0.55, { y: g.y + 1.0 + 2.5 * (1 - u * u) }); } }
  flat(d) { this.end += d; this.elev.push({ x: this.end, y: this.y }); return this.end; }
  wind(x) { let w = 0; for (const a of this.winds) if (a.x <= x) w = a.w; return w; }
  step(dt) { this.t += dt; for (const s of this.slabs) if (s.on > 0) { s.on += dt; if (s.on > 0.55) { s.fv += 30 * dt; s.fall += s.fv * dt; } } }
  prune(x) { const k = x - 60; if (this.gaps.length && this.gaps[0].x1 < k) this.gaps.shift(); if (this.slabs.length && this.slabs[0].x1 < k) this.slabs.shift(); if (this.props.length > 40) this.props = this.props.filter(p => p.x > k && !(p.dead > 1)); while (this.elev.length > 3 && this.elev[1].x < k) this.elev.shift(); }
}
