// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Five bosses. Three patterns each, one added at a time, and a weak spot after every attack.
import { T, POINTS } from '../data/tuning.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, u) => a + (b - a) * u;
export const BOSS = {
  hornfather: { name: 'Horn-Father', hp: 4, moves: ['charge', 'toss', 'slam'], w: 3.4, h: 1.9 },
  seepmother: { name: 'The Seep Mother', hp: 4, moves: ['lunge', 'spit', 'wave'], w: 2.6, h: 1.5 },
  gale: { name: 'The Gale Hornbill', hp: 4, moves: ['dive', 'darts', 'gale'], w: 2.6, h: 1.9 },
  listener: { name: 'The Pale Listener', hp: 4, moves: ['swoop', 'scream', 'quake'], w: 3.0, h: 1.7 },
  harvester: { name: "Vash's Harvester", hp: 5, moves: ['claw', 'nets', 'saw'], w: 4.2, h: 2.7 }
};
export function bossInit(W, again) {
  const t = W.L.boss, B = BOSS[t];
  W.boss = { t, hp: B.hp - (W.diffName === 'easy' ? 1 : 0), max: B.hp - (W.diffName === 'easy' ? 1 : 0), st: 'enter', tm: 0, i: 0, f: -1, x: t === 'listener' ? 9 : 14, y: t === 'gale' || t === 'listener' ? 6.5 : 0, weak: 0, inv: 0, mark: [], sub: 0, hx: 14, hy: -4, n: 0, tries: again ? 1 : 0 };
  if (t === 'seepmother') { W.boss.x = 12.75; W.boss.hy = -3; } W.pushWind = 0; W.bossSafe = { x: 2, y: 0 };
}
const set = (b, st) => { b.st = st; b.tm = 0; b.sub = 0; };
const shot = (W, x, y, vx, vy, k, r, o) => W.shots.push(Object.assign({ x, y, vx, vy, k, r, life: 5 }, o));
export function bossBox(b) { // where it can be touched; the last value says if a stomp counts
  const B = BOSS[b.t];
  if (b.t === 'seepmother') return b.hy < -1.4 ? null : { x0: b.hx - 1.25, x1: b.hx + 1.25, y0: b.hy - 0.2, y1: b.hy + 1.25 };
  if (b.t === 'harvester' && (b.st === 'claw' || (b.st === 'open' && b.arm))) return { x0: b.cx - 0.9, x1: b.cx + 0.9, y0: b.cy, y1: b.cy + 1.5, more: { x0: b.x - 2, x1: b.x + 2, y0: 0, y1: 2.7 } };
  return { x0: b.x - B.w / 2, x1: b.x + B.w / 2, y0: b.y, y1: b.y + (b.weak ? B.h * 0.8 : B.h) };
}
export function bossStep(W, dt, live) {
  const b = W.boss, p = W.p; if (!b) return; const D = W.D, B = BOSS[b.t], tell = D.tell; b.tm += dt; b.inv = Math.max(0, b.inv - dt); b.any = (b.any || 0) + dt;
  if (b.st === 'dead') { W.pushWind = 0; b.y -= b.t === 'gale' || b.t === 'listener' ? Math.min(b.y, dt * 6) : 0; if (live && b.tm > 2.0) W.finish(); return; }
  if (!live) return;
  const phase = Math.min(3, b.max - b.hp + 1), fast = D.speed * (1 + (phase - 1) * 0.08), rest = (s) => s / (W.D.ai === 2 ? 1.35 : 1);
  if (b.st === 'enter') { if (b.tm > 1.3) set(b, 'think'); }
  else if (b.st === 'think') {
    b.weak = 0; b.arm = 0; W.pushWind = 0; b.mark = [];
    if (b.t === 'hornfather' || b.t === 'harvester') { b.f = Math.sign(p.x - b.x) || b.f; if (b.y > 0) b.y = Math.max(0, b.y - dt * 12); }
    if (b.t === 'gale') { b.y += (6.2 - b.y) * dt * 3; b.x += ((p.x < 9 ? 14.5 : 3.5) - b.x) * dt * 2; b.f = Math.sign(p.x - b.x) || 1; }
    if (b.t === 'listener') { b.y += (6.3 - b.y) * dt * 3; b.x += (9 - b.x) * dt * 1.5; b.f = Math.sign(p.x - b.x) || 1; }
    if (b.t === 'seepmother') b.hy += (-3.4 - b.hy) * dt * 4;
    if (b.tm > 0.75 * tell) { const m = B.moves.slice(0, phase); let k = b.i++ % m.length; if (phase > 1 && b.i === 1) k = phase - 1; if (b.fresh) { k = phase - 1; b.fresh = 0; } set(b, m[k]); b.f0 = b.f; W.ev('bossTell', { x: b.x, y: b.y, k: m[k] }); }
  }
  else if (b.st === 'open') { b.weak = 1; if (b.tm > b.rest) { b.weak = 0; set(b, 'think'); } if ((b.t === 'gale' || b.t === 'listener') && b.y > 0.05) b.y = Math.max(0, b.y - dt * 9); }
  else if (b.st === 'ouch') { b.weak = 0; W.pushWind = 0; if (b.t === 'seepmother') b.hy -= dt * 3; if (b.tm > 1.0) { b.fresh = 1; set(b, 'think'); } }
  else MOVES[b.st](b, W, dt, { tell, fast, rest, phase });
  // contact
  const q = bossBox(b); if (!q || p.down > 0) return; const h = p.duck ? T.duckH : T.h;
  const hit = (r) => r && p.x + 0.3 > r.x0 && p.x - 0.3 < r.x1 && p.y < r.y1 && p.y + h > r.y0;
  if (hit(q)) {
    const above = p.vy <= 0.5 && !p.on && p.y > q.y0 + (q.y1 - q.y0) * 0.4 && p.st === 'move';
    if (above && b.weak) { b.hp--; b.weak = 0; p.vy = W.prev.jump ? T.stompHold + 1 : T.stomp + 2; p.vx = Math.sign(p.x - b.x || 1) * 6; p.inv = Math.max(p.inv, 0.7); W.ev('bossHit', { x: p.x, y: p.y, left: b.hp }); W.score += 500; if (b.hp <= 0) { set(b, 'dead'); W.shots.length = 0; W.score += POINTS.boss; W.ev('bossDead', { x: b.x, y: b.y }); } else set(b, 'ouch'); }
    else if (above && b.st !== 'saw' && b.st !== 'charge') { p.vy = T.stomp; p.vx = Math.sign(p.x - b.x || 1) * 7; W.ev('clang', { x: p.x, y: p.y, k: 'boss' }); }
    else if (b.st !== 'ouch' && b.st !== 'open' && b.st !== 'enter') W.hurt('boss');
    else if (p.on) p.x += Math.sign(p.x - b.x || 1) * dt * 5;
  }
}
const open = (b, s) => { b.rest = s; set(b, 'open'); };
const MOVES = {
  charge(b, W, dt, o) { const t0 = 0.7 * o.tell; if (b.tm < t0) { b.x -= b.f * dt * 0.6; return; } if (!b.sub) { b.sub = 1; W.ev('dash', { x: b.x, y: 0, big: 1 }); } b.x += b.f * 10.5 * o.fast * dt; if (b.x < 2 || b.x > 16) { b.x = clamp(b.x, 2, 16); W.ev('slam', { x: b.x + b.f * 1.6, y: 1 }); open(b, o.rest(2.1)); } },
  toss(b, W, dt, o) { const t0 = 0.55 * o.tell; if (b.tm > t0 + b.sub * 0.28 && b.sub < 3) { const T = 0.9 + b.sub * 0.15; shot(W, b.x + b.f * 1.5, 1.8, (W.p.x - b.x - b.f * 1.5) / T + (b.sub - 1) * 1.2, 9 * T - 1.4 / T, 'clod', 0.36); b.sub++; W.ev('spit', { x: b.x, y: 1, k: 'clod' }); } if (b.tm > t0 + 1.0) open(b, o.rest(1.3)); },
  slam(b, W, dt, o) { const t0 = 0.55 * o.tell, d = 0.85; if (b.tm < t0) return; if (!b.sub) { b.sub = 1; b.sx = b.x; b.tx = clamp(W.p.x, 2.5, 15.5); b.mark = [b.tx]; } const u = Math.min(1, (b.tm - t0) / d); b.x = lerp(b.sx, b.tx, u); b.y = 4.6 * 4 * u * (1 - u); if (u >= 1) { b.y = 0; b.mark = []; for (const s of [-1, 1]) shot(W, b.x + s * 1.8, 0.4, s * 8 * o.fast, 0, 'quake', 0.4, { g: 0, ghost: 1, life: 1.6 }); W.ev('slam', { x: b.x, y: 0 }); open(b, o.rest(1.5)); } },
  lunge(b, W, dt, o) { const t0 = 0.85 * o.tell; if (!b.sub) { b.sub = 1; b.hx = W.p.x < 9 ? 5.25 : 12.75; b.px = b.hx; b.mark = [b.hx]; W.ev('bubble', { x: b.hx, y: -1 }); } if (b.tm < t0) { b.hy = lerp(-3.4, -1.6, b.tm / t0); return; } if (b.sub === 1) { b.sub = 2; b.tx = clamp(W.p.x, b.px - 3.9, b.px + 3.9); if (Math.abs(b.tx - b.px) < 2.4) b.tx = b.px + (Math.sign(W.p.x - b.px) || 1) * 2.4; b.f = Math.sign(b.tx - b.px); W.ev('dash', { x: b.hx, y: 0, big: 1 }); } const u = Math.min(1, (b.tm - t0) / (0.42 / o.fast)); b.hx = lerp(b.px, b.tx, u); b.hy = -1.6 + 1.6 * u + 3.0 * 4 * u * (1 - u) * 0.5; if (u >= 1) { b.hy = 0; b.mark = []; W.ev('slam', { x: b.hx, y: 0 }); open(b, o.rest(1.8)); } },
  spit(b, W, dt, o) { const t0 = 0.7 * o.tell; if (!b.sub) { b.sub = 1; b.hx = b.px = W.p.x < 9 ? 12.75 : 5.25; b.f = Math.sign(W.p.x - b.hx); } b.hy = Math.min(0.2, b.hy + dt * 7); if (b.tm > t0 + (b.sub - 1) * 0.26 && b.sub < 6) { const T = 0.85 + (b.sub % 3) * 0.12; shot(W, b.hx + b.f, 1.2, (W.p.x - b.hx) / T + (b.sub - 3) * 0.9, 9 * T - 0.7, 'tar', 0.32); b.sub++; W.ev('spit', { x: b.hx, y: 1, k: 'tar' }); } if (b.tm > t0 + 1.7) { b.hx += b.f * 1.2 * 0; b.hy = 0.05; open(b, o.rest(1.7)); } },
  wave(b, W, dt, o) { const t0 = 0.8 * o.tell; if (!b.sub) { b.sub = 1; b.hx = b.px = W.p.x < 9 ? 12.75 : 5.25; b.f = Math.sign(W.p.x - b.hx); } b.hy = b.tm < t0 ? Math.min(1.6, b.hy + dt * 7) : Math.max(0.05, b.hy - dt * 12); if (b.tm > t0 && b.sub < 2) { b.sub = 2; for (const s of [-1, 1]) shot(W, b.hx + s * 1.4, 0.45, s * 7 * o.fast, 0, 'wave', 0.5, { g: 0, ghost: 1, life: 2.4 }); W.ev('slam', { x: b.hx, y: 0 }); } if (b.tm > t0 + 0.9) open(b, o.rest(1.7)); },
  dive(b, W, dt, o) { const t0 = 0.65 * o.tell; if (b.tm < t0) { b.y += dt * 1.5; b.f = Math.sign(W.p.x - b.x) || 1; return; } if (!b.sub) { b.sub = 1; b.sx = b.x; b.sy = b.y; b.tx = clamp(W.p.x, 1.6, 16.4); if (b.tx > 5 && b.tx < 13) b.tx = b.tx < 9 ? 3.4 : 14.6; b.mark = [b.tx]; W.ev('screech', { x: b.x, y: b.y, big: 1 }); } const u = Math.min(1, (b.tm - t0) / (0.62 / o.fast)); b.x = lerp(b.sx, b.tx, u); b.y = lerp(b.sy, 0, u * u); if (u >= 1) { b.mark = []; W.ev('slam', { x: b.x, y: 0 }); open(b, o.rest(1.7)); } },
  darts(b, W, dt, o) { const t0 = 0.6 * o.tell; if (!b.sub) { b.sub = 1; const px = W.p.x; b.mark = [px, px - 3, px + 3, px - 6, px + 6].map((x) => clamp(x, 0.8, 17.2)); } b.y += (6.8 - b.y) * dt * 4; if (b.tm > t0 + 0.35 && b.sub < 2) { b.sub = 2; b.mark.forEach((x) => shot(W, x, 8.5, 0, -9 * o.fast, 'dart', 0.3, { g: 10 })); W.ev('fan', { x: b.x, y: b.y }); b.keep = b.mark; b.mark = []; } if (b.tm > t0 + 1.2) { b.x = b.x < 9 ? 3.4 : 14.6; open(b, o.rest(1.6) + 0.6); } },
  gale(b, W, dt, o) { const t0 = 0.6 * o.tell, d = 1.9; b.y += (3.4 - b.y) * dt * 3; b.x += ((b.x < 9 ? 1.4 : 16.6) - b.x) * dt * 3; b.f = b.x < 9 ? 1 : -1; if (b.tm > t0 && b.tm < t0 + d) { W.pushWind = b.f * 26; if (b.tm > t0 + 0.35 + b.sub * 0.5 && b.sub < 3) { b.sub++; shot(W, b.x + b.f, 0.9 + (b.sub % 2) * 0.8, b.f * 9 * o.fast, 0, 'leafblade', 0.32, { g: 0, ghost: 1, life: 2 }); W.ev('fan', { x: b.x, y: b.y }); } } if (b.tm > t0 + d) { W.pushWind = 0; b.x = b.x < 9 ? 3 : 15; open(b, o.rest(1.7) + 0.4); } },
  swoop(b, W, dt, o) { const t0 = 0.75 * o.tell; const p = W.p; if (p.run > 3 || !p.on) b.nx = p.x; if (b.nx === undefined) b.nx = 9; b.mark = b.sub ? b.mark : [b.nx]; if (b.tm < t0) { b.y += dt * 0.8; return; } if (!b.sub) { b.sub = 1; b.sx = b.x; b.sy = b.y; b.tx = clamp(b.nx, 2, 16); b.mark = [b.tx]; W.ev('screech', { x: b.x, y: b.y, big: 1 }); } const u = Math.min(1, (b.tm - t0) / (0.6 / o.fast)); b.x = lerp(b.sx, b.tx, u); b.y = lerp(b.sy, 0, u * u); if (u >= 1) { b.mark = []; W.ev('slam', { x: b.x, y: 0 }); open(b, o.rest(1.8)); } },
  scream(b, W, dt, o) { const t0 = 0.7 * o.tell; b.y += (4.2 - b.y) * dt * 4; if (b.tm > t0 + b.sub * 0.62 && b.sub < 3) { const low = (b.sub + b.i) % 2; const s = b.f || 1; shot(W, b.x + s, low ? 0.35 : 1.55, s * 7.5 * o.fast, 0, low ? 'ringLow' : 'ringHigh', 0.34, { g: 0, ghost: 1, life: 2.2 }); shot(W, b.x - s, low ? 0.35 : 1.55, -s * 7.5 * o.fast, 0, low ? 'ringLow' : 'ringHigh', 0.34, { g: 0, ghost: 1, life: 2.2 }); b.sub++; W.ev('scream', { x: b.x, y: b.y }); } if (b.tm > t0 + 2.4) open(b, o.rest(1.7) + 0.4); },
  quake(b, W, dt, o) { const t0 = 0.6 * o.tell; if (!b.sub) { b.sub = 1; const px = W.p.x; b.mark = [px, px + 3.2, px - 3.2, px + 6.4, px - 6.4].map((x) => clamp(x, 0.6, 17.4)); W.ev('creak', { x: b.x, y: 7 }); } if (b.tm > t0 + 0.35 && b.sub < 2) { b.sub = 2; b.mark.forEach((x, i) => shot(W, x, 8.6 + i * 0.35, 0, -2, 'spike', 0.34, { g: 30 })); b.mark = []; } if (b.tm > t0 + 1.4) open(b, o.rest(1.7) + 0.6); },
  claw(b, W, dt, o) { const t0 = 0.85 * o.tell; if (!b.sub) { b.sub = 1; b.cx = b.x; b.cy = 5; } if (b.tm < t0) { b.cx += (W.p.x - b.cx) * Math.min(1, dt * (b.tm < t0 * 0.7 ? 7 : 1)); b.cy += (5.4 - b.cy) * dt * 6; b.mark = [b.cx]; return; } b.cy -= dt * 24 * o.fast; if (b.cy <= 0) { b.cy = 0; b.mark = []; b.arm = 1; W.ev('slam', { x: b.cx, y: 0, metal: 1 }); open(b, o.rest(1.9)); b.arm = 1; } },
  nets(b, W, dt, o) { const t0 = 0.6 * o.tell; if (b.tm > t0 + b.sub * 0.42 && b.sub < 3) { const T = 0.75; shot(W, b.x + b.f * 1.6, 2.4, (W.p.x + W.p.vx * 0.3 - b.x - b.f * 1.6) / T, 9 * T - 2 / T, 'net', 0.45); b.sub++; W.ev('throw', { x: b.x, y: 2 }); } if (b.tm > t0 + 1.8) { b.arm = 0; open(b, o.rest(1.8)); } },
  saw(b, W, dt, o) { const t0 = 0.9 * o.tell; if (b.tm < t0) { b.spin = b.tm / t0; return; } if (!b.sub) { b.sub = 1; b.f = b.x > 9 ? -1 : 1; W.ev('saw', { x: b.x, y: 0 }); } b.x += b.f * 8.2 * o.fast * dt; if ((b.f < 0 && b.x < 3) || (b.f > 0 && b.x > 15)) { b.x = clamp(b.x, 3, 15); b.spin = 0; b.arm = 0; W.ev('steam', { x: b.x, y: 2 }); open(b, o.rest(2.1)); } }
};
