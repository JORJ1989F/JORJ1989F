// A robot pilot. It dodges what is coming and leans on what it can reach. Used for tests.
// Produced by Jack Orville Rose Jr
export function robot(w, p, skill = 1, mem = {}) {
  mem.t = (mem.t || 0) - 1; if (mem.t > 0) return mem.last; mem.t = Math.round(6 / skill) + 1; const lim = w.hw - .9; let T = []; for (const m of w.foes) if (m.on && m.st !== 'dig') T.push([m.x, m.y, w.blocked(m, 0, 0), m.vx]); if (w.boss) for (const q of w.boss.parts) if (q.on && q.y > 0) T.push([q.x, q.y, q.shield, 0, q.mult]); if (w.ball?.on) T.push([w.ball.x, w.ball.y, false, w.ball.vx]); let pick = null; for (const q of w.picks) if (q.on && q.y < w.H) pick = q;
  let best = null, bs = -1e9; for (let i = 0; i < 17; i++) for (let j = 0; j < 4; j++) {
    const x = -lim + 2 * lim * i / 16, y = w.yLo + (w.yHi - w.yLo) * j / 3; let s = -Math.hypot(x - p.x, y - p.y) * .3 - Math.abs(j - 1.8) * .3; const ang = Math.max(-w.maxLean, Math.min(w.maxLean, p.ang + (x - p.x) * .3)); if (pick) s -= Math.hypot(x - pick.x, y - pick.y) * 1.4; if (x < -lim + w.walls[0] || x > lim - w.walls[1]) s -= 50;
    let g = 0; for (const [tx, ty, bl] of T) { const a = Math.atan2(tx - x, y - 1.8 - ty), d = Math.abs(a - ang); let v = Math.max(0, .5 - d) * 14; if (bl && Math.abs(ang) < .55) v *= .1; g = Math.max(g, v); } s += g;
    const tt = Math.hypot(x - p.x, y - p.y) / 9; for (const b of w.shots) if (b.on) for (const t of [.12, .3, .55, .85]) { const f = Math.min(1, t / Math.max(.05, tt)), px = p.x + (x - p.x) * f, py = p.y + (y - p.y) * f, d = Math.hypot(b.x + b.vx * t - px, b.y + b.vy * t - .5 * b.g * t * t - py); if (d < .75) s -= (17 - t * 9) * (1 - d / .75) * skill; }
    for (const h of w.haz) if (h.on) { if ((h.kind === 'strike' || h.kind === 'geyser') && Math.abs(h.x - x) < h.w * .5 + .5) s -= 40 * skill; if (h.kind === 'arc' && x > h.x0 - .5 && x < h.x1 + .5) s -= 24 * skill; if (h.kind === 'tumble' && Math.hypot(h.x + h.vx * .4 - x, h.y - y) < 1.7) s -= 24 * skill; if (h.kind === 'beam') { const a = Math.atan2(x - h.x, y - h.y), d = Math.abs(a - h.a - h.va * .3) * Math.hypot(x - h.x, y - h.y); if (d < 1.4) s -= (1.6 - d) * 26 * skill; } }
    for (const [tx, ty] of T) if (Math.hypot(tx - x, ty - y) < 1.9) s -= 14 * skill; if (s > bs) { bs = s; best = [x, y]; }
  }
  const dx = best[0] - p.x, dy = best[1] - p.y, r = { x: Math.abs(dx) < .1 ? 0 : Math.max(-1, Math.min(1, dx * 3)), y: Math.abs(dy) < .1 ? 0 : Math.max(-1, Math.min(1, dy * 3)), slow: false, fire: true, clap: w.meter >= 24 && (w.shots.filter(s => s.on).length > 24 || !!w.boss), tx: null, ty: null }; mem.last = r; return r;
}
