// Sunless Atlas. Produced by Jack Orville Rose Jr. Twelve cave creatures. Each one wants a simple thing and shows it early.
import { levelOf } from './world.js';
export const KIND = {
  pillbug: { w: .5, h: .62, stomp: 1, name: 'Dozer' }, cricket: { w: .42, h: .75, stomp: 1, name: 'Sprig' }, crab: { w: .62, h: .7, stomp: 1, name: 'Glint' }, packrat: { w: .4, h: .95, stomp: 1, name: 'Flinger' },
  fish: { w: .6, h: .5, name: 'Pale Gar' }, puffer: { w: .45, h: .8, name: 'Huff' }, bat: { w: .5, h: .55, stomp: 1, name: 'Flit' }, owl: { w: .5, h: 1, stomp: 1, name: 'Hoo' },
  moth: { w: .42, h: .6, stomp: 1, name: 'Wick' }, scorpion: { w: .62, h: .72, stomp: 1, name: 'Snip' }, viper: { w: .34, h: 1.25, stomp: 1, name: 'Dune' }, thorn: { w: .62, h: .72, name: 'Prickle' } };
const wall = (W, x, y) => { const t = W.at(Math.floor(x), Math.floor(-y)); return t == 1 || t == 10 || t == 3 || t == 14 || t == 8 || t == 9; }, floor = (W, x, y) => { const t = W.at(Math.floor(x), Math.floor(-y)); return t == 1 || t == 2 || t == 3 || t == 10; };
export function makeFoe(e, i) { return { i, kind: e.kind, x: e.x, y: e.y, hx: e.x, hy: e.y, chart: e.chart, vx: 0, vy: 0, dir: i % 2 ? 1 : -1, st: 'idle', t: (i * .37) % 1.5, a: 0, size: 1, open: 0, asleep: 0, face: 1 }; }
export function stepFoe(f, S, dt) {
  const W = S.W, p = S.p, k = S.diff.foe, mean = S.diff.mean, warn = .4 * S.diff.warn, dx = p.x - f.x, dy = p.y - f.y, ad = Math.abs(dx); f.t += dt;
  if (f.asleep) { f.asleep += dt; if (!['bat', 'owl', 'moth'].includes(f.kind) || !floorY(W, f)) { f.vy -= 30 * dt; } f.y += f.vy * dt; const fy = groundUnder(W, f.x, f.y + .5, 1.2); if (fy !== null && f.y < fy) { f.y = fy; f.vy = 0; } return; }
  const go = (st) => { f.st = st; f.t = 0; }, walk = v => { const nx = f.x + f.dir * v * dt, a = nx + f.dir * KIND[f.kind].w; if (wall(W, a, f.y + .3) || !floor(W, a, f.y - .3)) { f.dir *= -1; return false; } f.x = nx; f.face = f.dir; return true; };
  switch (f.kind) {
    case 'pillbug': // wants to patrol its patch. Brutal: curls up and rolls at you
      if (mean && f.st == 'roll') { if (!walk(5.4 * k) || f.t > 2) go('idle'); f.a += 12 * dt; } else { walk(1.5 * k); if (mean && ad < 6 && Math.abs(dy) < 1 && f.t > 1.5) { f.dir = Math.sign(dx); go('roll'); } } break;
    case 'cricket': // wants to be somewhere else, in one hop
      if (f.st == 'idle') { f.face = f.dir; if (f.t > 1.25 / k) go('warn'); } else if (f.st == 'warn') { if (f.t > warn) { if (mean && ad < 9) f.dir = Math.sign(dx) || 1; go('hop'); f.vy = 11.5; f.vx = f.dir * 3.4 * k; f.n = (f.n || 0) + 1; } }
      else { const nx = f.x + f.vx * dt; if (wall(W, nx + f.dir * .4, f.y + .3)) f.vx = 0, f.dir *= -1; else f.x = nx; f.vy -= 30 * dt; f.y += f.vy * dt; const g = f.vy < 0 ? groundUnder(W, f.x, f.y + .3, .5) : null; if (g !== null && f.y <= g) { f.y = g; go('idle'); if (!floor(W, f.x + f.dir * 3, f.y - .3) || f.n % 2 == 0) f.dir *= -1; } if (f.y < f.hy - 12) { f.x = f.hx; f.y = f.hy; go('idle'); } } break;
    case 'crab': // wants to be left alone: glass shell shut while it walks, open while it rests
      if (f.st == 'idle') { f.open = Math.min(1, f.open + dt * 4); if (f.t > 1.7 / k) go('shut'); } else { f.open = Math.max(0, f.open - dt * 5); if (f.t > .4) walk(2.1 * k); if (f.t > 2.4) go('idle'); } break;
    case 'packrat': // wants its pebbles back in the air
      f.face = dx > 0 ? 1 : -1; if (f.st == 'idle') { if (f.t > 1.7 / k && ad < 11 && Math.abs(dy) < 6) go('warn'); } else if (f.st == 'warn') { if (f.t > warn + .1) { const n = mean ? 3 : 1, T = .75; for (let i = 0; i < n; i++) S.shoot({ kind: 'pebble', x: f.x + f.face * .4, y: f.y + 1, vx: Math.max(-9, Math.min(9, dx / T + (i - (n - 1) / 2) * 2.4)), vy: 9.5 + Math.max(-2, Math.min(4, dy)), g: 24, r: .2, life: 3 }); S.ev('throw', f); go('done'); } } else if (f.t > .4) go('idle'); break;
    case 'fish': { const lv = levelOf(W, W.charts[f.chart].body, p.tide); if (mean && p.wet && ad < 5 && Math.abs(dy) < 3) { f.dir = Math.sign(dx) || 1; f.y += Math.sign(dy) * 1.3 * dt; } const nx = f.x + f.dir * 2.5 * k * dt; if (wall(W, nx + f.dir * .7, f.y + .25) || Math.abs(nx - f.hx) > 7) f.dir *= -1; else f.x = nx; f.face = f.dir; const y = Math.min(f.hy + Math.sin(f.t * 1.4) * .35, lv - .9); f.y += (y - f.y) * Math.min(1, dt * 2); f.dry = lv < f.hy - 3; break; }
    case 'puffer': { const c = f.t % (3.4 / k); f.size = 1 + .95 * smooth(1.4, 1.8, c) * (1 - smooth(2.9, 3.3, c)); f.puff = c > 1.1 && c < 1.5 ? 1 : 0; const lv = levelOf(W, W.charts[f.chart].body, p.tide); f.y = Math.min(f.hy + Math.sin(f.t * .9) * .4, lv - 1); if (mean) f.x = f.hx + Math.sin(f.t * .6) * 2; break; }
    case 'bat': f.x = f.hx + Math.sin(f.t * 1.15 * k) * 3.2; f.y = f.hy + Math.sin(f.t * 2.3 * k) * 1.1 + (mean ? Math.max(-1.6, Math.min(1.6, dy)) * .6 : 0); f.face = Math.cos(f.t * 1.15 * k) > 0 ? 1 : -1; break;
    case 'owl': // wants the shiny lamp: perches, stares, swoops
      if (f.st == 'idle') { f.face = dx > 0 ? 1 : -1; f.x += (f.hx - f.x) * dt * 1.6; f.y += (f.hy - f.y) * dt * 1.6; if (f.t > 1.6 / k && ad < 8.5 && dy < 2 && dy > -8) { go('warn'); } } else if (f.st == 'warn') { if (f.t > warn + .15) { go('swoop'); f.sx = f.x; f.sy = f.y; f.tx = dx * 1.9; f.ty = dy + .5; } } else { const q = f.t / (1.25 / k); f.x = f.sx + f.tx * q; f.y = f.sy + f.ty * Math.sin(Math.min(1, q) * Math.PI); f.face = Math.sign(f.tx) || 1; if (q >= 1) go('idle'); } break;
    case 'moth': { const d = Math.hypot(dx, dy) || 1, v = (d < 9 ? 1.75 : .5) * k * (mean ? 1.4 : 1); f.vx += (dx / d * v - f.vx) * dt * 1.8; f.vy += ((dy + .7) / d * v + Math.sin(f.t * 5) * 1.3 - f.vy) * dt * 1.8; if (d > 14) { f.vx = (f.hx - f.x) * .5; f.vy = (f.hy - f.y) * .5; } f.x += f.vx * dt; f.y += f.vy * dt; f.face = f.vx > 0 ? 1 : -1; break; }
    case 'scorpion': if (f.st == 'idle') { walk(1.4 * k); if (ad < 2.6 && Math.abs(dy) < 1.6 && f.t > .8) { f.face = f.dir = Math.sign(dx) || 1; go('warn'); } } else if (f.st == 'warn') { if (f.t > warn + .1) { go('sting'); S.ev('sting', f); } } else { f.reach = Math.sin(Math.min(1, f.t / .35) * Math.PI) * 1.35; if (f.t > .35) { f.reach = 0; if (mean && !f.twice) { f.twice = 1; go('warn'); } else { f.twice = 0; go('idle'); } } } break;
    case 'viper': // wants the sand quiet
      if (f.st == 'idle') { f.up = Math.max(0, (f.up || 0) - dt * 3); if (mean) f.x += Math.max(-1, Math.min(1, dx)) * (ad < 7 && floor(W, f.x + Math.sign(dx) * .8, f.y - .3) && !wall(W, f.x + Math.sign(dx) * .8, f.y + .3) ? 1.2 : 0) * dt; if (f.t > 1 / k && ad < 3.6 && Math.abs(dy) < 3) { go('warn'); S.ev('rustle', f); } } else if (f.st == 'warn') { if (f.t > warn + .15) go('up'); } else { f.face = dx > 0 ? 1 : -1; f.up = Math.min(1, f.up + dt * 9); if (f.t > 1.3) go('idle'); } break;
    case 'thorn': walk(1.15 * k); if (mean && ad < 4 && Math.abs(dy) < 1) f.dir = Math.sign(dx) || 1; break;
  }
}
const smooth = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const floorY = (W, f) => groundUnder(W, f.x, f.y + .5, 1) !== null;
export function groundUnder(W, x, y, d) { for (let r = Math.floor(-y), n = Math.ceil(d) + 1; n-- > 0; r++) { const t = W.at(Math.floor(x), r); if ((t == 1 || t == 2 || t == 3 || t == 10 || t == 13) && -r <= y + .01) return -r; } return null; }
// 0 nothing, 1 it hurts, 2 you bopped it
export function touch(f, p, h) {
  if (f.asleep || f.dry) return 0; const K = KIND[f.kind]; let w = K.w * f.size, hh = K.h * f.size, y = f.y; if (f.kind == 'viper') { if ((f.up || 0) < .25) return 0; hh = 1.25 * f.up; } if (f.kind == 'fish' || f.kind == 'puffer') y = f.y - (f.size - 1) * .3;
  if (f.reach > .3 && Math.abs(p.x - (f.x + f.face * (.6 + f.reach * .5))) < .3 + f.reach * .5 && p.y < f.y + .95 && p.y + h > f.y + .15) return 1;
  if (Math.abs(p.x - f.x) > w + .24 || p.y > y + hh || p.y + h < y + .08) return 0;
  const over = p.vy < 1 && p.y > y + hh * .45 && p.mode != 3; if (K.stomp && over && !(f.kind == 'crab' && f.open < .5)) return 2; return 1;
}
