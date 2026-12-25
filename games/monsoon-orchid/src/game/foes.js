// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Twelve creatures. Each has a few plain states and shows its move before it makes it.
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const go = (f, st) => { f.st = st; f.tm = 0; };
const dirTo = (f, W) => Math.sign(W.p.x - f.x) || 1;
const tell = (W, s) => s * W.D.tell;
function edge(f, W, d) { const x = f.x + d * 0.75; if (x < f.lo + 0.3 || x > f.hi - 0.3) return true; if (W.groundAt(x, f.y + 0.3, 1) < f.y - 0.5) return true; return W.wallAt(x, f.y + 0.2, 0.4); }
function walk(f, W, dt, v) { if (edge(f, W, f.f)) { f.f = -f.f; f.turn = 0.25; } f.x += f.f * v * dt; f.vx = f.f * v; f.gait = (f.gait || 0) + Math.abs(v) * dt; const g = W.groundAt(f.x, f.y + 0.4, 1.2); if (g > -50) f.y += (g - f.y) * Math.min(1, dt * 14); }
function hop(f, W, dt) { f.vy -= 40 * dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.x < f.lo + 0.4 || f.x > f.hi - 0.4) { f.x = clamp(f.x, f.lo + 0.4, f.hi - 0.4); f.vx = 0; } const g = W.groundAt(f.x, f.y + 0.6, 3); if (f.vy < 0 && f.y <= g) { f.y = g; f.vy = 0; return true; } return false; }
const near = (f, W, x, y = 5) => Math.abs(W.p.x - f.x) < x && Math.abs(W.p.y - f.y) < y;
const shoot = (W, x, y, vx, vy, k, r, o) => W.shots.push(Object.assign({ x, y, vx, vy, k, r, life: 4 }, o));
const yes = () => true;

export const FOES = {
  leafback: { w: 1.15, h: 0.72, name: 'Leafback', wants: 'walks its leaf path', stomp: () => 'kill', harm: yes,
    step(f, W, dt) { f.tm += dt; if (W.D.ai === 2 && near(f, W, 7, 1.5) && !f.turn) f.f = dirTo(f, W); f.turn = Math.max(0, (f.turn || 0) - dt); walk(f, W, dt, W.D.ai && near(f, W, 6, 1.5) ? 2.7 : 1.5); } },
  mantis: { w: 0.9, h: 1.15, name: 'Fern Mantis', wants: 'pounces when you come close', stomp: () => 'kill', harm: yes,
    step(f, W, dt) { f.tm += dt;
      if (f.st === 'idle') { f.f = dirTo(f, W); if (near(f, W, 6.5) && f.tm > 0.7) go(f, 'tell'); }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.42)) { go(f, 'leap'); f.vy = 13; f.vx = clamp((W.p.x - f.x) * 1.5, -6, 6); W.ev('hop', { x: f.x, y: f.y }); } }
      else if (hop(f, W, dt)) { if (W.D.ai === 2 && !f.twice) { f.twice = 1; go(f, 'tell'); f.tm = tell(W, 0.42) * 0.5; } else { f.twice = 0; go(f, 'idle'); } } } },
  puffcap: { w: 1.0, h: 1.0, name: 'Puffcap', wants: 'lobs spores at noise', stomp: () => 'kill', harm: () => false,
    step(f, W, dt) { f.tm += dt; f.f = dirTo(f, W);
      if (f.st === 'idle') { if (near(f, W, 11, 6) && Math.abs(W.p.x - f.x) > 1.6 && f.tm > 1.5 * W.D.tell) go(f, 'tell'); }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.5)) { const n = W.D.ai === 2 ? 3 : 1; for (let i = 0; i < n; i++) { const T = 0.95 + i * 0.16, lead = W.D.ai ? W.p.vx * T * 0.6 : 0; shoot(W, f.x, f.y + 1.1, clamp((W.p.x + lead - f.x) / T, -11, 11), 9 * T + 0.3 / T, 'spore', 0.28); } W.ev('spit', { x: f.x, y: f.y, k: 'spore' }); go(f, 'idle'); } } } },
  newt: { w: 1.5, h: 0.6, name: 'Tar Newt', wants: 'charges in a straight line', stomp: () => 'kill', harm: yes,
    step(f, W, dt) { f.tm += dt;
      if (f.st === 'idle') { walk(f, W, dt, 1.1); if (near(f, W, 7, 1.2) && f.tm > 0.9 && (W.D.ai || Math.sign(W.p.x - f.x) === f.f)) { f.f = dirTo(f, W); go(f, 'tell'); } }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.45)) { go(f, 'dash'); W.ev('dash', { x: f.x, y: f.y }); } }
      else { if (edge(f, W, f.f)) go(f, 'idle'); else walk(f, W, dt, 6.2); if (f.tm > 0.9) { go(f, 'idle'); if (W.D.ai) W.puddle = { x: f.x, t: W.t }; } } } },
  wasp: { w: 0.95, h: 0.7, name: 'Needle Wasp', wants: 'hovers, then stabs down', stomp: () => 'kill', harm: yes, fly: 1,
    step(f, W, dt) { f.tm += dt; const hx = f.hx, hy = f.hy;
      if (f.st === 'idle') { f.f = dirTo(f, W); f.x += (hx + Math.sin(W.t * 1.3 + f.ph) * 1.1 - f.x) * dt * 3; f.y += (hy + Math.sin(W.t * 2.6 + f.ph) * 0.25 - f.y) * dt * 4; if (near(f, W, 5.5, 6) && W.p.y < f.y && f.tm > 1.4 * W.D.tell) go(f, 'tell'); }
      else if (f.st === 'tell') { f.y += dt * 0.7; if (f.tm > tell(W, 0.45)) { go(f, 'dive'); const px = W.p.x + (W.D.ai ? W.p.vx * 0.35 : 0), d = Math.hypot(px - f.x, W.p.y + 0.8 - f.y) || 1; f.vx = (px - f.x) / d * 9.5; f.vy = (W.p.y + 0.8 - f.y) / d * 9.5; W.ev('buzz', { x: f.x, y: f.y }); } }
      else if (f.st === 'dive') { f.x += f.vx * dt; f.y += f.vy * dt; if (f.y < W.groundAt(f.x, f.y + 1) + 0.25 || f.tm > 0.75) go(f, 'rise'); }
      else { f.x += (hx - f.x) * dt * 2; f.y += (hy - f.y) * dt * 2.2; if (f.tm > 1) go(f, 'idle'); } } },
  crab: { w: 1.25, h: 0.8, name: 'Moss Crab', wants: 'hides under its shell', harm: (f) => f.st !== 'flip',
    stomp(f, W) { if (f.st === 'open' || f.st === 'flip') return 'kill'; if (W.D.ai < 2) go(f, 'flip'); return 'bounce'; },
    step(f, W, dt) { f.tm += dt;
      if (f.st === 'flip') { if (f.tm > 2.2 * W.D.tell) go(f, 'shut'); return; }
      const over = near(f, W, 2.6, 6) && W.p.y > f.y + 0.6;
      if (over && f.st !== 'shut') go(f, 'shut'); else if (!over && f.st === 'shut' && f.tm > 0.7) go(f, 'open');
      if (f.st !== 'shut') { f.st = 'open'; walk(f, W, dt, 1.2); } } },
  hornbill: { w: 1.3, h: 0.7, name: 'Gorge Hornbill', wants: 'drops stones on its rounds', stomp: () => 'kill', harm: yes, fly: 1,
    step(f, W, dt) { f.tm += dt; f.drop = Math.max(0, (f.drop ?? 1) - dt); const span = 5.5; if (Math.abs(f.x - f.hx) > span) f.f = -Math.sign(f.x - f.hx); f.x += f.f * 3.6 * dt; f.y = f.hy + Math.sin(W.t * 2 + f.ph) * 0.3;
      if (!f.drop && Math.abs(W.p.x + (W.D.ai ? W.p.vx * 0.4 : 0) - f.x) < 1.6 && W.p.y < f.y - 1.5) { f.drop = 1.9 * W.D.tell; shoot(W, f.x, f.y - 0.3, f.f * 1.5, 0, 'stone', 0.26, { g: 24 }); W.ev('spit', { x: f.x, y: f.y, k: 'stone' }); } } },
  scaleback: { w: 1.1, h: 0.8, name: 'Scaleback', wants: 'rolls at whatever moves', harm: (f) => f.st !== 'dazed',
    stomp(f) { if (f.st === 'dazed' || f.st === 'idle' || f.st === 'tell') return 'kill'; return 'bounce'; },
    step(f, W, dt) { f.tm += dt;
      if (f.st === 'idle') { walk(f, W, dt, 0.8); if (near(f, W, 8, 1.6) && f.tm > 0.6) { f.f = dirTo(f, W); go(f, 'tell'); } }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.5)) { go(f, 'roll'); W.ev('roll', { x: f.x, y: f.y }); } }
      else if (f.st === 'roll') { if (edge(f, W, f.f) || f.tm > 2.2) { if (W.D.ai === 2 && !f.twice) { f.twice = 1; f.f = -f.f; f.tm = 0; } else { f.twice = 0; go(f, 'dazed'); W.ev('thud', { x: f.x, y: f.y }); } } else walk(f, W, dt, 6.6); }
      else if (f.tm > 1.5 * W.D.tell) go(f, 'idle'); } },
  ragbat: { w: 1.1, h: 0.6, name: 'Rag Bat', wants: 'sleeps until someone runs by', stomp: () => 'kill', harm: (f) => f.st !== 'idle', fly: 1,
    step(f, W, dt) { f.tm += dt; const p = W.p;
      if (f.st === 'idle') { const loud = p.run > 3.5 || !p.on; if (near(f, W, W.D.ai === 2 ? 7 : 4.6, 9) && (loud || W.D.ai === 2)) go(f, 'tell'); }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.45)) { go(f, 'fly'); f.f = dirTo(f, W); f.vx = f.f * 5.2; W.ev('screech', { x: f.x, y: f.y }); } }
      else { const g = Math.max(W.groundAt(f.x, f.y + 0.5, 12), f.hy - 7); const want = f.tm < 0.5 ? p.y + 0.9 : g + 1.5 + Math.sin(f.tm * 4.2) * 1.0; f.y += (want - f.y) * dt * 4.5; f.x += f.vx * dt; if (f.x < f.lo - 5 || f.x > f.hi + 5 || f.tm > 4.5) { f.x = f.hx; f.y = f.hy; go(f, 'idle'); } } } },
  cricket: { w: 1.0, h: 0.8, name: 'Cave Cricket', wants: 'springs to a steady beat', stomp: () => 'kill', harm: yes,
    step(f, W, dt) { f.tm += dt; const beat = 1.5;
      if (f.st === 'idle' || f.st === 'tell') { const u = (W.t + f.ph) % beat; if (u > beat - tell(W, 0.42)) f.st = 'tell'; if (f.last !== undefined && u < f.last && near(f, W, 16, 9)) { go(f, 'leap'); f.vy = 15.5; if (W.D.ai) f.f = dirTo(f, W); else if (f.x + f.f * 3.4 > f.hi - 0.5 || f.x + f.f * 3.4 < f.lo + 0.5) f.f = -f.f; f.vx = f.f * 4.6; W.ev('hop', { x: f.x, y: f.y }); } f.last = u; }
      else if (hop(f, W, dt)) go(f, 'idle'); } },
  moth: { w: 1.1, h: 0.7, name: 'Ridge Moth', wants: 'fans you off its ledge', stomp: () => 'kill', harm: () => false, fly: 1,
    step(f, W, dt) { f.tm += dt; f.x += (f.hx + Math.sin(W.t * 0.9 + f.ph) * 0.8 - f.x) * dt * 2; f.y = f.hy + Math.sin(W.t * 1.7 + f.ph) * 0.35; f.f = dirTo(f, W);
      if (f.st === 'idle') { if (near(f, W, 7, 5) && f.tm > 1.3 * W.D.tell) go(f, 'tell'); }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.5)) { go(f, 'fan'); W.ev('fan', { x: f.x, y: f.y }); } }
      else { if (near(f, W, 7, 4)) W.p.vx += f.f * 26 * dt * (W.D.ai === 2 ? 1.5 : 1) * (W.p.on ? 0.55 : 1); if (f.tm > 0.8) go(f, 'idle'); } } },
  netman: { w: 0.8, h: 1.75, name: 'Netman', wants: 'his pay, and you in a net', stomp: () => 'kill', harm: () => false,
    step(f, W, dt) { f.tm += dt; f.f = dirTo(f, W);
      if (f.st === 'idle') { if (near(f, W, 9, 5) && f.tm > 1.7 * W.D.tell) go(f, 'tell'); }
      else if (f.st === 'tell') { if (f.tm > tell(W, 0.55)) { const T = 0.7, lead = W.D.ai ? W.p.vx * T * 0.7 : 0; shoot(W, f.x + f.f * 0.5, f.y + 1.6, clamp((W.p.x + lead - f.x) / T, -13, 13), 9 * T + (W.p.y - f.y) / T, 'net', 0.45); W.ev('throw', { x: f.x, y: f.y }); go(f, W.D.ai === 2 ? 'run' : 'idle'); } }
      else { if (!edge(f, W, f.f)) walk(f, W, dt, 4); if (f.tm > 0.6) go(f, 'idle'); } } }
};
export function foeInit(d, W) {
  const F = FOES[d.t], fly = F.fly; let y = d.y; if (!fly) { const g = W.groundAt ? groundOf(W, d.x, d.y) : d.y; y = g > -50 ? g : d.y; } else if (d.t === 'ragbat') y = d.road === 'under' ? -4.3 : d.y + 4.6; else y = d.y + (d.t === 'hornbill' ? 4.6 : d.t === 'moth' ? 1.7 : 2.5);
  return { t: d.t, x: d.x, y, hx: d.x, hy: y, lo: d.lo, hi: d.hi, f: -1, st: d.t === 'crab' ? 'open' : 'idle', tm: 0, vx: 0, vy: 0, on: 1, dead: 0, ph: (d.x * 1.37) % 6, road: d.road, gait: 0, turn: 0, drop: 1, twice: 0, last: undefined };
}
function groundOf(W, x, y) { return W.bin ? W.groundAt(x, y + 0.6, 4) : y; }
