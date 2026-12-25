// A simple test pilot used by the automatic playtests (never in a normal game).
// Produced by Jack Orville Rose Jr
import { dxw } from './sim.js';
const sgn = v => v < 0 ? -1 : 1;
export function botInput(sim, p, skill = 1) {
  const inp = { mx: 0, my: 0, fire: true, rev: false, burst: false, autoTurn: false };
  if (!p.alive) return inp;
  let goal = null, gd = 1e9, shootAt = null;
  for (const s of sim.shepherds) if (s.st === 'falling') { const d = Math.abs(dxw(s.x, p.x)) + Math.abs(s.y - p.y); if (d < 40 && d < gd) { gd = d; goal = { x: s.x, y: s.y - 1.5 + 0.6, catch: true }; } }
  let best = null, bd = 1e9;
  for (const e of sim.enemies) { if (e.dead || e.st === 'under' || e.type === 'roller' || e.type === 'mine') continue; let d = Math.abs(dxw(e.x, p.x)) + Math.abs(e.y - p.y) * 1.5; if (e.type === 'gleaner' && (e.st === 'lift' || e.st === 'grab')) d -= 30; if (d < bd) { bd = d; best = e; } }
  if (sim.boss) { const q = sim.boss.pp.find(q => q.weak && !q.shield) || sim.boss.pp[0]; best = q; }
  if (best) {
    shootAt = best; let side = sgn(dxw(p.x, best.x)); if (best.type === 'shieldwing' && best.sface) side = -best.sface;
    const tx = best.x + side * (sim.boss ? 13 : 9), ty = best.y;
    if (!goal) goal = { x: tx, y: ty };
    const want = sgn(dxw(best.x, p.x)); if (want !== p.face && Math.abs(dxw(best.x, p.x)) > 1.5) inp.rev = true;
  }
  if (!goal && p.carry.length) goal = { x: p.x, y: sim.ground(p.x) + 1.5 };
  if (!goal) { const c = sim.crates[0]; if (c) goal = { x: c.x, y: c.y }; }
  if (p.carry.length >= 2 && !sim.shepherds.some(s => s.st === 'falling')) goal = { x: p.x + p.face * 2, y: sim.ground(p.x) + 1.5 };
  if (goal) { const ddx = dxw(goal.x, p.x), ddy = goal.y - p.y; inp.mx = Math.max(-1, Math.min(1, ddx / 3)); inp.my = Math.max(-1, Math.min(1, ddy / 2)); }
  // dodge
  let ax = 0, ay = 0, close = 0;
  for (const s of sim.eshots) { const rx = dxw(s.x, p.x), ry = s.y - p.y; const t = 0.35, fx = rx + (s.vx - p.vx) * t, fy = ry + (s.vy - p.vy) * t; const d = Math.min(Math.hypot(rx, ry), Math.hypot(fx, fy)); if (d < 4.5 * skill) { const w = (4.5 - d) / 4.5; const nx = -s.vy, ny = s.vx, m = Math.hypot(nx, ny) || 1, sd = (rx * nx + ry * ny) > 0 ? -1 : 1; ax += nx / m * sd * w * 3; ay += ny / m * sd * w * 3; if (d < 2.5) close++; } }
  for (const e of sim.enemies) { if (e.dead || e.st === 'under') continue; const rx = dxw(e.x, p.x), ry = e.y - p.y, d = Math.hypot(rx, ry), lim = e.r + 3.5; if (d < lim) { ax -= rx / (d || 1) * 3; ay -= ry / (d || 1) * 3; } if (e.type === 'lancer' && (e.st === 'warn' || e.st === 'dash') && Math.abs(ry) < 2) ay += ry > 0 ? -3 : 3; }
  if (sim.boss) for (const q of sim.boss.pp) { const rx = dxw(q.x, p.x), ry = q.y - p.y, d = Math.hypot(rx, ry); if (d < q.r + 5) { ax -= rx / d * 4; ay -= ry / d * 4; } }
  for (const c of sim.columns) { const rx = dxw(c.x, p.x); if (Math.abs(rx) < c.w / 2 + 1) ax += rx > 0 ? -4 : 4; }
  if (sim.boss && sim.boss.beam) { ay += 0; }
  if (ax || ay) { inp.mx = Math.max(-1, Math.min(1, inp.mx * 0.4 + ax)); inp.my = Math.max(-1, Math.min(1, inp.my * 0.4 + ay)); }
  if (close >= 4 || (sim.boss && sim.boss.beam && p.burst > 0 && Math.random() < 0.01)) inp.burst = true;
  if (!shootAt) inp.fire = sim.enemies.length > 0;
  return inp;
}
