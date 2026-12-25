// Aurora Hauler. Produced by Jack Orville Rose Jr. A robot driver: tries a few moves in its head and picks the safest. Used for tests and the title screen.
import { CFG } from '../data/config.js';
import { clamp, boxHit } from './util.js';
const R = CFG.rover, GU = 2 * R.jumpH / (R.jumpT * R.jumpT), H = 1 / 30;
const PLANS = []; for (const mv of [0, 1, -1]) { PLANS.push({ mv, j: -1, d: 0 }, { mv, j: 0, d: 0 }, { mv, j: 0, d: 0, tap: 0.1 }, { mv, j: 0.12, d: 0 }, { mv, j: 0.25, d: 0 }, { mv, j: 0.42, d: 0 }, { mv, j: -1, d: 1 }, { mv, j: 0.6, d: 1 }); }
export class Bot {
  constructor(o = {}) { this.o = { skill: 1, fire: 1, ...o }; this.t = 0; this.plan = PLANS[0]; this.pt = 0; this.out = { mv: 0, jump: false, duck: false, fire: true }; }
  input(S, p, dt) {
    this.t -= dt; this.pt += dt; if (this.t <= 0) { this.t = 1 / 20; let b = null, bc = 1e9; for (const q of PLANS) { const c = this.cost(S, p, q); if (c < bc - 1e-6) { bc = c; b = q; } } this.plan = b; this.pt = 0; this.c = bc; }
    const q = this.plan, o = this.out; o.mv = q.mv; const want = q.j >= 0 && this.pt >= q.j; if (p.ground) { o.jump = want && !p.wasJump; if (want) this.holdT = q.tap || 9; } else o.jump = p.jumped && p.vy > 0 && (q.keep !== 0) && p.air < (this.holdT || 9) ; o.duck = !!q.d && p.ground; o.fire = !!this.o.fire; return o;
  }
  cost(S, p, q) {
    let x = p.x, y = p.y, vy = p.vy, vx = p.vx, gr = p.ground, t = 0, c = Math.abs(q.mv) * 0.4 + (q.j >= 0 ? 0.6 : 0) + (q.d ? 0.3 : 0), jumped = false, steam = p.steam, off = p.off, cam = S.cam; const w = S.wind() * CFG.wind, road = S.road, T0 = road.t, st = S.stun > 0 ? 0 : 1, V = p.V, hold = q.tap || 9; let ja = 0, inv = p.inv;
    for (let n = 0; n < 40; n++) {
      t += H; inv -= H; const tgt = q.mv > 0 ? R.fast * V.fast : q.mv < 0 ? R.slow * V.slow : R.cruise; vx += clamp(tgt - vx, -R.accel * H, R.accel * H); const v = vx + (gr ? 0 : (steam ? 4 : w)); x += v * H; const wo = q.mv > 0 ? CFG.view.offFast : q.mv < 0 ? CFG.view.offSlow : 0; off += clamp(wo - off, -CFG.view.offRate * H, CFG.view.offRate * H); cam = x - off;
      road.t = T0 + t; const u = road.under(x, R.grace + 0.06); let duck = q.d && gr;
      if (gr) { if (u.y > -50 && u.y - y < 0.7) y = u.y; else { gr = 0; vy = 0; } }
      if (gr && !jumped && q.j >= 0 && t >= q.j) { vy = GU * R.jumpT * Math.sqrt(V.jump); gr = 0; jumped = true; ja = 0; }
      if (!gr) { ja += H; if (jumped && !steam && ja > hold && vy > 6) vy *= R.cut; vy -= GU * (vy < 0 ? R.fall : 1) * H; y += vy * H; if (vy <= 0 && u.y > -50 && y <= u.y) { if (y > u.y - 1.1) { y = u.y; gr = 1; steam = 0; if (u.slab && u.slab.crumble) c += 0; } else { road.t = T0; return c + 1000 - n * 5; } } else if (u.gap && y < u.gap.y - 0.3) { road.t = T0; return c + 1000 - n * 5; } }
      for (const g of road.props) if (g.kind === 'geyser' && !g.dead && Math.abs(g.x - x) < 0.92 && y < g.y + 3.6 && vy < 17.9 && g.cd <= 0 && !steam) { vy = CFG.geyser; gr = 0; steam = 1; jumped = true; ja = 0; }
      if (inv > 0) continue; const x0 = x - R.half - 0.12, x1 = x + R.half + 0.12, y0 = y + R.foot - 0.1, y1 = y + (duck ? R.duckTop : R.top) + 0.12; let hit = 0; const W = 300 * (1 - n / 60);
      for (const g of road.props) { if (g.dead || g.x < x - 3 || g.x > x + 3) continue; if (g.kind === 'bar') { const h = g.y + (g.mv ? 1.18 + Math.max(0, Math.sin(road.t * Math.PI * 2 / g.per + g.ph)) * 1.9 : 1.18); if (Math.abs(g.x - x) < R.half + 0.2 && y1 > h && y0 < h + 1.7) hit = 1; } else if (g.kind === 'vent') { const k = (road.t + g.ph) % g.per; if (k < g.per * 0.6 && Math.abs(g.x - x) < R.half + 0.35 && y0 < g.y + 1.45) hit = 1; } else if (g.kind === 'icicle') { if (g.st === 3 ? Math.abs(g.x - x) < R.half + 0.45 && y0 < g.y + 0.8 : g.st > 0 && Math.abs(g.x - x) < R.half + 0.45 && g.y + g.vy * t - 17 * t * t < y1 + 1 && g.y + g.vy * t - 17 * t * t > y0 - 0.5) hit = 1; else if (g.st === 2 && Math.abs(g.x - x) < R.half + 0.45 && y0 < road.base(g.x) + 0.9 && t > 0.6) hit = 1; } else if (g.r && g.kind !== 'icicle' && boxHit(g.x, g.y + g.h * 0.42, g.h * 0.42 + 0.05, x0, y0, x1, y1)) hit = g.hp > 0 && t * 8 > g.hp * 1.3 && this.o.fire && g.x > p.x + 2.5 ? 0.3 : 1; }
      for (const s of S.shots) { const sx = s.x + (s.vx + (s.world ? 0 : S.vs)) * t + (cam - S.cam - S.vs * t) * (s.world ? 0 : 1), sy = s.y + s.vy * t - s.g * t * t / 2; if (boxHit(sx, sy, s.r + 0.12, x - R.shot, y0, x + R.shot, y1)) hit = 1; }
      for (const f of S.foes) { if (f.k + t <= 0 || f.kind === 'pod' || S.stun > t) continue; const gv = f.pvx || 0, hv = f.pvy || 0, fx = (f.wx !== undefined ? f.x + gv * t : f.x + gv * t + (cam - S.cam - S.vs * t)), fy = f.y + hv * t; if (f.kind === 'tether') { if (Math.abs(fx - x) < R.half + 0.35 && S.gy + f.y1 > y0 && S.gy + f.y0 < y1) hit = 1; } else if (f.kind === 'cargo') { if (Math.abs(fx - x) < 2.6 && fy - 1.2 < y1) hit = 1; } else if (f.kind === 'hopper' || f.kind === 'roller') { let hy = f.y; if (f.kind === 'hopper') { const cc = (f.k + t + f.i * 0.31) % 1.25, uu = cc / 1.25; hy = road.base(fx) + f.r + Math.max(0, Math.sin((uu - 0.14) / 0.86 * Math.PI)) * 2.9; } if (boxHit(fx, hy, f.r * 0.85, x0, y0, x1, y1)) hit = 1; } else if (boxHit(fx, fy, f.r * 0.85, x0, y0, x1, y1)) hit = 1; }
      for (const b of S.beams) if (t + b.t > b.warn - 0.04 && t + b.t < b.warn + b.dur + 0.04 && (b.col ? Math.abs(x - b.x) < R.half + 0.5 : y0 < S.gy + b.y + 0.18 && y1 > S.gy + b.y - 0.18)) hit = 1;
      for (const m of S.marks) if (m.k === 'quake' && t + m.t > m.dur && Math.abs(x - m.x) < m.w / 2 && y < S.gy + 0.4) hit = 1; else if (m.k === 'drop' && t + m.t > m.dur - 0.1 && Math.abs(x - m.x) < 1.8 && y < S.gy + 1.4) hit = 1;
      if (S.boss && !S.boss.dead) for (const b of S.boss.parts) if (b.on && b.hurt) { const bx = b.x + (b.pvx || 0) * t + (cam - S.cam - S.vs * t), by = b.y + (b.pvy || 0) * t; if (boxHit(bx, by, b.r * 0.85, x0, y0, x1, y1)) hit = 1; }
      if (hit) { c += W * hit * H * 12; if (hit === 1) { road.t = T0; return c + W; } }
      for (const k of S.picks) if (Math.hypot(k.x + (S.vs - 2.6) * t - x, 0) < 1.3 && Math.abs(y + 0.8 - k.y) < 1.4) c -= 3 * H * 10;
    }
    road.t = T0; if (!gr) c += 0.5; const b = S.boss; if (b && !b.dead) { const k = b.parts.find(e => e.on && e.weak); if (k && k.ry > 4) c += Math.min(6, Math.abs(k.rx - off)) * 0.25; else if (k && k.ry > 1.8 && q.j >= 0) c -= 0.7; } else { let best = 9; for (const f of S.foes) if (f.k > 0 && f.kind !== 'cargo' && f.ry > 3) best = Math.min(best, Math.abs(f.rx - off)); if (best < 9) c += best * 0.12; }
    return c;
  }
  // remember how things moved so the robot can guess ahead
  static track(S, dt) { for (const f of S.foes) { const rel = f.wx === undefined; if (f.px !== undefined) { f.pvx = (f.x - f.px) / dt; f.pvy = (f.y - f.py) / dt; } f.px = f.x; f.py = f.y; } if (S.boss) for (const p of S.boss.parts) { if (p.px !== undefined) { p.pvx = (p.x - p.px) / dt; p.pvy = (p.y - p.py) / dt; } p.px = p.x; p.py = p.y; } }
}
