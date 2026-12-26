// A robot keeper. It dodges what is coming and shoots what it can reach. Used for tests and the title demo.
// Produced by Jack Orville Rose Jr
export function robot(w, p, skill = 1, mem = {}) {
  const cy = w.railY + .93 * w.k, lim = w.hw - .8; const N = 25; let best = p.x, bs = -1e9; mem.t = (mem.t || 0) - 1; if (mem.t > 0) return mem.last; mem.t = Math.round(6 / skill) + 1;
  let target = null, td = 1e9; for (const m of w.moths) if (m.on && m.y < w.H && !(m.open < .5 && !m.side && (m.type === 'mirror' || m.type === 'shutter'))) { const d = Math.abs(m.x - p.x) + (m.side ? -2 : 0) + (m.st === 'dive' ? 2 : 0); if (d < td) { td = d; target = m.x + (m.lvx || 0) * .25 * skill; } }
  for (const B of w.bosses) for (const q of B.parts) if (q.on && !q.shield && !q.ghost) { const d = Math.abs(q.x - p.x) * .8 + (q.mult < .5 ? 6 : 0); if (d < td) { td = d; target = q.x; } }
  let pick = null; for (const q of w.picks) if (q.on && q.y < w.H * .6) pick = q.x;
  for (let i = 0; i < N; i++) {
    const x = -lim + 2 * lim * i / (N - 1); let s = -Math.abs(x - p.x) * .25; if (target !== null) s -= Math.abs(x - target) * 1.0; if (pick !== null) s -= Math.abs(x - pick) * 1.6; if (x < -lim + w.walls[0] || x > lim - w.walls[1]) s -= 50;
    const tt = Math.abs(x - p.x) / 9; for (const b of w.shots) if (b.on && b.vy < 0) { const t = (cy - b.y) / b.vy; if (t > -.05 && t < 1.3) { const bx = b.x + b.vx * t, d = Math.abs(bx - x); if (d < .75) s -= (22 - t * 11) * (1 - d / .75) * skill; if (t < tt + .25 && (bx - p.x) * (bx - x) < 0) s -= 7 * skill; } }
    for (const m of w.moths) if (m.on && m.st === 'dive') { const d = Math.abs(m.x - x); if (m.y < w.railY + 5 && d < 1.5) s -= (1.5 - d) * 16 * skill; } for (const h of w.haz) if (h.on) { if (h.kind === 'icicle' && Math.abs(h.x - x) < 1.1) s -= 24 * skill; if ((h.kind === 'column' || h.kind === 'bolt') && Math.abs(h.x - x) < h.w * .5 + .5) s -= 40 * skill; if (h.kind === 'swing') { const d = Math.abs(h.x - x); if (d < 2) s -= (2 - d) * 14 * skill; } }
    if (s > bs) { bs = s; best = x; }
  }
  const d = best - p.x; const r = { x: Math.abs(d) < .10 ? 0 : Math.max(-1, Math.min(1, d * 3)), slow: false, fire: true, tx: null }; mem.last = r; return r;
}
