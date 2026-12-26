// Heron Knights. Produced by Jack Orville Rose Jr. A robot that plays with the same three controls you have. It tests every build and flies behind the title.
import { P } from '../data/config.js';
import { wd, sgn, clamp } from '../core/util.js';
export class Bot {
  constructor(skill = 1, i = 0) { this.s = skill; this.i = i; this.think = 0; this.out = { x: 0, duck: false, flap: false }; this.since = 0; this.ay = 8; this.wx = 0; }
  step(g, dt) {
    const o = this.out, p = g.players[this.i], W = g.W; o.flap = false; if (!p || p.dead || p.out) return o; this.think -= dt; this.since += dt; if (this.think <= 0) { this.think = 0.24 - 0.17 * this.s; this.plan(g, p); }
    o.x = this.wx; const rise = p.y + p.vy * 0.16 < this.ay, beat = this.s > 0.4 ? 0.3 : 0.2; if (rise && this.since > beat) { o.flap = true; this.since = 0; } o.duck = this.dive && !rise && p.y > this.ay + 1.5; return o;
  }
  plan(g, p) {
    const W = g.W, L = g.L; let tx = null, ty = null, best = 1e9; this.dive = false; const hy = p.y + 1; let want = null; const B = g.boss;
    for (const it of g.items) { const d = Math.hypot(wd(it.x, p.x, W), it.y - hy); const v = d - (it.kind === 'pie' ? 60 : 4); if (v < best && d < 30) { best = v; tx = it.x; ty = it.y - 1; } }
    for (const r of g.riders) if (r.st !== 'taken') { const d = Math.hypot(wd(r.x, p.x, W), r.y - hy); if (d - 5 < best) { best = d - 5; tx = r.x; ty = r.y - 0.6; } }
    let foe = null, fd = 1e9; for (const f of g.foes) if (f.z > -4) { const d = Math.hypot(wd(f.x, p.x, W), f.y - p.y); if (d < fd) { fd = d; foe = f; } }
    if (foe && fd - 3 < best) { const f = foe, dx = wd(f.x, p.x, W), over = f.y + 0.95 * f.sz + (f.vy > 0 ? 0.7 : 0.15); if (p.y > over || f.type === 'thief') { tx = f.x + f.vx * 0.15; ty = Math.max(over, f.y + 0.5); this.dive = p.y > over + 4 && Math.abs(dx) < 3; } else { ty = over + 1.6; tx = Math.abs(dx) < 4.5 ? p.x - sgn(dx || 1) * 5 : f.x; } if (f.up) ty += 3; best = 0; }
    if (B && !B.dead && B.weak && !g.items.some(i => i.kind === 'pie')) { let w = null; if (B.id === 'ironbeak') { const h = B.how(); w = [h.x, h.top]; } else if (B.id === 'kettle') { const t = B.tw.filter(t => t.hp > 0).sort((a, b) => a.y - b.y)[0]; if (t) w = [t.x, t.y + 2.7]; } else if (B.id === 'scissor') w = B.st === 'line' ? null : [B.x, B.y + 2.7]; else if (B.id === 'barge') { if (B.ph < 3) { const c = B.g6.filter(c => c.on).map(c => B.gull(c)).sort((a, b) => Math.abs(wd(a.x, p.x, W)) - Math.abs(wd(b.x, p.x, W)))[0]; if (c) w = [c.x, c.y + 1.75]; } else if (B.st === 'admiral') w = [B.ax, B.ay + 1.6]; } else if (B.id === 'rises') w = B.st === 'rest' ? [B.hx, B.hy + 1.6] : null; else if (B.id === 'hail') { if (!B.drake) w = [B.mx, B.my + 2]; else if (B.ph === 1) w = [B.hx - B.dir * 0.8, B.hy + 3.3]; else if (p.pie) { w = B.open > 0.5 ? [B.hx + B.dir * 1.6, B.hy - 0.4] : null; if (w) { this.go(g, p, w[0], w[1] - 0.6); return; } } else w = [B.hx, B.hy + 2.4]; }
      if (w) { const dx = wd(w[0], p.x, W), over = w[1] - P.lanceY + 0.35; if (p.y > over) { tx = w[0]; ty = over + 0.2; } else { tx = Math.abs(dx) < 5 ? p.x - sgn(dx || 1) * 6 : w[0]; ty = over + 2.2; } best = 0; } else { tx = B.id === 'rises' ? p.x + 3 : p.x + (g.t % 4 < 2 ? 3 : -3); ty = B.id === 'rises' ? L + 13.5 : B.st === 'line' ? (B.ly > L + 9 ? B.ly - 5 : B.ly + 5) : g.L + 11; }
    }
    if (tx === null) { tx = p.x + 2; ty = Math.max(L + 7, 8); }
    this.go(g, p, tx, ty);
  }
  go(g, p, tx, ty) {
    const W = g.W, L = g.L; let wx = clamp(wd(tx, p.x, W) * 0.9 - p.vx * 0.12, -1, 1), ay = Math.max(ty, L + 4.4); if (g.d.smart !== undefined && g.drake.st === 'warn' && Math.abs(wd(g.drake.x, p.x, W)) < 5) ay = L + 8;
    if (this.s > 0.3) for (const s of g.shots) if (s.on) { const dx = wd(s.x, p.x, W), dy = s.y - p.y - 1.15, rx = s.vx - p.vx * 0.8, ry = s.vy - p.vy * 0.5 - s.g * 0.3, v2 = rx * rx + ry * ry || 1, t = clamp(-(dx * rx + dy * ry) / v2, 0, 0.8 * this.s), mx = dx + rx * t, my = dy + ry * t; if (Math.hypot(mx, my) < 1.05 && t > 0) { ay += my > 0 ? -2.5 : 2.5; wx = clamp(wx - sgn(mx) * 0.7, -1, 1); break; } }
    for (const b of g.bolts) if (Math.abs(wd(b.x, p.x, W)) < 2.4 && b.t < 0.9) wx = -sgn(wd(b.x, p.x, W)) || 1;
    for (const q of g.stones.concat(g.swings.filter(s => !s.off))) if (Math.hypot(wd(q.x, p.x, W), q.y - p.y - 1) < 3.4) wx = -sgn(wd(q.x, p.x, W)) || 1;
    // go round rock
    const s = sgn(wx || p.vx), r = g.inRock(p.x + s * 2, p.y + 1, 0.8) || g.inRock(p.x + s * 3.6, p.y + 1, 0.8); if (r && Math.abs(wx) > 0.15) { const o = r.y + 0.8, u = r.y - r.h - 2.4; ay = u > L + 3 && Math.abs(u - p.y) + Math.abs(ay - u) * 0.5 < Math.abs(o - p.y) + Math.abs(ay - o) * 0.5 || o > g.H - 2 ? u : o; }
    const lid = g.inRock(p.x, p.y + 3.4, 0.3); if (lid && ay > p.y + 1.5) { const c = wd(p.x, lid.x + lid.w / 2, W); wx = c >= 0 ? 1 : -1; } const fl = g.inRock(p.x, p.y - 1, 0.3); if (fl && ay < p.y - 1.5) { const c = wd(p.x, fl.x + fl.w / 2, W); wx = c >= 0 ? 1 : -1; }
    this.wx = wx; this.ay = Math.min(ay, g.H - 3);
  }
}
