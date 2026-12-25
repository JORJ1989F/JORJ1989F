// Cathedral of Light - turns the window plans into panes. Produced by Jack Orville Rose Jr
import { STAGES, GRID, CENTER, BELLS, FINALS } from '../data/stages.js';
import { PLACES } from '../data/places.js';
const CH = { o:'glass', O:'lead', K:'key', c:'chime', p:'prism', e:'ember', '#':'iron' };
export const rng = seed => { let a = seed | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const color = (sc, r, q, cols, rows) => {
  const cx = (cols - 1) / 2, cy = (rows - 1) / 2;
  switch (sc) { case 'row': return r % 6; case 'col': return Math.round(Math.abs(q - cx)) % 6; case 'dia': return (r + Math.round(Math.abs(q - cx))) % 6; case 'chk': return ((r + q) % 2 ? 1 : 0) + (r % 3) * 2; default: return Math.round(Math.hypot((q - cx) * .8, (r - cy) * 1.1)) % 6; }
};
function gridWall(map, grid, sc, opt = {}) {
  const [cols, w, h, top] = grid, out = []; let y0 = opt.top ?? top, base = 0;
  const parts = map.split('|');
  parts.forEach((part, pi) => {
    const rows = part.split('/').filter((x, i, a) => x !== '' || i < a.length - 1); if (pi) y0 = opt.lower || 6.35;
    rows.forEach((row, ri) => {
      let full = row; if (row[0] === '=') full = row.slice(1); else full = row + [...row].reverse().join('');
      const r = base + ri;
      for (let q = 0; q < Math.min(cols, full.length); q++) {
        const t = CH[full[q]]; if (!t) continue;
        const b = { x:(q + .5) * w, y:y0 - (ri + .5) * h, w:w - .07, h:h - .07, r, q, t, c:color(sc, r, q, cols, rows.length) };
        const m = opt.mv; if (m && m.rows.includes(r)) b.mv = { k:m.k, a:m.a, p:m.p, f:m.alt && m.rows.indexOf(r) % 2 ? Math.PI : 0 };
        out.push(b);
      }
    }); base += rows.length + 2;
  });
  // a sliding row must never push a pane out of the frame
  for (const b of out) if (b.mv && b.mv.k === 'slide') { const row = out.filter(o => o.r === b.r), lo = Math.min(...row.map(o => o.x - o.w/2)), hi = Math.max(...row.map(o => o.x + o.w/2)), a = Math.min(b.mv.a, Math.max(0, Math.min(lo, 12 - hi) + .02)); if (a < .15) { const sh = .9; b.mv.a = b.mv.a; b.drop = Math.abs(b.x - 6) > 6 - b.mv.a - b.w/2; } else b.mv.a = a; }
  return out.filter(b => !b.drop);
}
function ringWall(rings, [cx, cy], base = 0, half = false, thick = .5) {
  const out = [];
  rings.forEach(([r, n, w, pat], ri) => {
    const a0 = half ? .1 : 0, span = half ? Math.PI - .2 : Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const t = CH[pat[i % pat.length]]; if (!t) continue;
      const an = a0 + (i + .5) / n * span, wd = 2 * (r - thick * .32) * Math.tan(span / n / 2) - .06;
      const mv = w ? (half ? { k:'sway', x:cx, y:cy, r, a:an, w:Math.min(Math.abs(w), .3), p:7 + ri, f:w < 0 ? Math.PI : 0 } : { k:'spin', x:cx, y:cy, r, a:an, w }) : null;
      out.push({ x:cx + Math.cos(an) * r, y:cy + Math.sin(an) * r, a:an - Math.PI/2, w:wd, h:thick, t, c:(base + ri + (t === 'glass' && i % 3 === 0 ? 3 : 0)) % 6, mv, r:-1, q:-1 });
    }
  }); return out;
}
export function buildStage(pi, si) {
  const place = PLACES[pi], st = STAGES[pi][si], [name, kind, data] = st, opt = st[3] || {}, g = GRID[place.id];
  const w = { name, bricks:[], top:10.1 }; let heart = null;
  if (kind === 'ring') { w.bricks = ringWall(data, CENTER.ring); const R = Math.min(...data.map(d => d[0])), R2 = Math.max(...data.map(d => d[0])); w.inner = { x:6, y:7.05, r:R - .3 }; w.inner.r = Math.max(1, R2 - .38); w.outerR = R2; if (R >= 1.3) heart = { x:6, y:7.05, r:.42 }; if (opt.map) w.bricks.push(...gridWall(opt.map, GRID.rose, 'dia')); }
  else if (kind === 'twin') { CENTER.twin.forEach((c, i) => w.bricks.push(...ringWall(data.map(d => [d[0], d[1], i ? -d[2] : d[2], d[3]]), c, i * 2))); w.top = 9.7; heart = { x:6, y:7.05, r:.4 }; }
  else if (kind === 'dome') { w.bricks = ringWall(data, CENTER.dome, 0, true, .52); const R2 = Math.max(...data.map(d => d[0])); w.outer = { x:6, y:5.25, r:R2 + .45 }; }
  else if (kind === 'ringpair') { w.bricks = gridWall(data, g, 'col', opt); CENTER.pair.forEach((c, i) => w.bricks.push(...ringWall(opt.pair.map(d => [d[0], d[1], i ? -d[2] : d[2], d[3]]), [c[0], 4.75], i, false, .42))); w.top = 10.0; }
  else { w.bricks = gridWall(data, g, kind === 'map' ? 'rad' : kind, opt); w.top = g[3]; }
  // one lost button is hidden in every window, always in the same pane
  const rnd = rng(pi * 100 + si + 5), glass = w.bricks.filter(b => b.t === 'glass' || b.t === 'lead'); const hi = glass.sort((a, b) => b.y - a.y).slice(0, Math.max(4, glass.length >> 1)); hi[Math.floor(rnd() * hi.length)].btn = 1;
  const more = si === 19 ? FINALS[pi].map((d, k) => { const x = { bricks:[], top:g[3] };
    if (d[0] === 'ring') { x.bricks = ringWall(d[1], CENTER.ring, k + 1); x.inner = { x:6, y:7.05, r:Math.max(...d[1].map(q => q[0])) - .38 }; }
    else if (d[0] === 'dome') { x.bricks = ringWall(d[1], CENTER.dome, k + 1, true, .52); x.outer = { x:6, y:5.25, r:Math.max(...d[1].map(q => q[0])) + .45 }; }
    else x.bricks = gridWall(d[1], g, d[0], d[2] || {}); return x; }) : [];
  return { wall:w, heart, name, more };
}
// ---- drawn by rule, for Twelve Bells, Endless and Daily ----
const S = Math.sin, C = Math.cos, A = Math.abs;
export const MOTIF = {
  arches:(x, y) => { const u = ((x + 1.5) % 3) - 1.5; return A(u) < 1.1 && y < 3.2 - u*u*1.2 && !(A(u) < .5 && y > 1) || y < .6 ? 'o' : (y < 4.2 && A(u) > 1 ? 'O' : '.'); },
  weave:(x, y, q, r) => (q + r) % 4 < 2 ? 'o' : (q - r + 80) % 4 < 1 ? 'O' : (q*3 + r) % 11 === 0 ? 'c' : '.',
  flame:(x, y) => A(x - 6) < 1.2 + 2.6 * S(Math.min(3.1, y * .8)) ? (A(x - 6) < .9 ? 'O' : 'o') : A(A(x - 6) - 4.8) < .6 ? 'o' : '.',
  ladder:(x, y, q, r) => r % 2 === 0 ? 'o' : q % 4 < 2 ? 'o' : '.',
  bricks2:(x, y, q, r) => A(x - 6) < 5.2 - (r % 2) * .8 ? ((q + r) % 5 === 0 ? 'O' : 'o') : '.',
  diamond:(x, y) => { const u = A(((x + 2) % 4) - 2) + A(y - 2.2); return u < 1.9 ? (u < .7 ? 'O' : 'o') : u > 2.7 ? 'o' : '.'; },
  steps:(x, y) => y < .7 + Math.floor(x / 1.5) % 4 * .95 || y > 3.9 ? 'o' : '.',
  moon:(x, y) => { const d = Math.hypot(x - 6, (y - 2.3) * 1.3), e = Math.hypot(x - 7.6, (y - 2) * 1.3); return d < 3.6 && e > 2.1 ? 'o' : A(x - 7.6) < .5 && A(y - 2) < .3 ? 'p' : (x < 1.4 || x > 10.6) && y < 3 ? 'o' : '.'; },
  wings:(x, y) => { const u = A(x - 6); return u > .5 && y > 2.4 - u * .5 && y < 5.2 - A(u - 2.4) * 1.1 ? (y < 2.8 - u * .35 ? 'O' : 'o') : '.'; },
  butterfly:(x, y) => { const u = A(x - 6), d = Math.hypot(u - 2.7, (y - 1.5) * 1.3), e = Math.hypot(u - 2.1, (y - 3.9) * 1.3); return d < 2.2 ? (d < .7 ? 'c' : 'o') : e < 1.3 ? 'O' : u < .4 ? 'O' : '.'; },
  comb:(x, y, q) => y < 1 ? 'O' : y < 4.4 - (q % 2) * 1.6 && q % 4 !== 3 ? 'o' : '.',
  zig:(x, y) => { const v = y - A((x % 3) - 1.5) * .9; return v > .1 && v < 1.3 || v > 2 && v < 3.3 ? 'o' : '.'; },
  hex:(x, y) => { const u = (x + (Math.floor(y / 1.3) % 2) * .9) % 1.8; return u > .35 ? 'o' : '.'; },
  crown:(x, y) => { const u = A(((x + 1.2) % 2.4) - 1.2); return y > u * 1.7 && y < 3.6 ? 'o' : y >= 3.6 && y < 4.6 ? 'O' : '.'; },
  pend:(x, y) => { const d = Math.hypot(x - 6, y + .5); return d > 3.2 && d < 4.7 ? 'o' : A(x - 6) < .5 && y < 2 ? 'O' : d > 5.3 && y < 3.4 ? 'o' : '.'; },
  waves:(x, y) => { const v = y - S(x * 1.05) * .7; return (v > .5 && v < 1.6) || (v > 2.3 && v < 3.4) || (v > 4 && v < 4.7) ? 'o' : '.'; },
  midband:(x, y) => y > 1.2 && y < 4 && A(x - 6) < 5.2 ? (y > 2.2 && y < 3 ? 'O' : 'o') : '.',
  eye:(x, y) => { const u = (x - 6) / 5.2, v = (y - 2.6) / 2.2, d = u*u + A(v); return d < 1 ? (Math.hypot(x - 6, y - 2.6) < 1.1 ? 'p' : Math.hypot(x - 6, y - 2.6) < 1.7 ? '.' : 'o') : '.'; },
  chimes:(x, y, q, r) => q % 4 === 1 && r % 3 === 1 ? 'c' : y < 4.4 && (q + r) % 6 ? 'o' : '.',
  fans:(x, y) => { const u = A(((x + 2) % 4) - 2), d = Math.hypot(u, y); return d < 1.1 ? 'c' : d < 2.1 ? 'o' : d > 2.5 && d < 3.4 ? 'o' : '.'; },
  quarters:(x, y, q, r) => A(x - 6) < 5.4 && !(q % 5 === 2 && r % 3 === 1) ? 'o' : '.',
  mosaic:(x, y, q, r) => (q * 7 + r * 5) % 9 < 6 ? 'o' : (q + r) % 7 === 0 ? 'O' : '.',
  cloud:(x, y) => { let m = 0; for (const [a, b, c] of [[2.6,2.6,1.5],[5,1.7,1.9],[7.6,2,1.8],[9.7,2.8,1.4]]) if (Math.hypot(x - a, (y - b) * 1.15) < c) m = 1; return m || (y > 2.6 && y < 3.7 && x > 1.4 && x < 10.8) ? 'o' : '.'; },
  bolt:(x, y) => { const c = 6 + (y < 2.4 ? 1.6 - y : y - 3.2) * 1.4; return A(x - c) < 1.1 ? 'O' : A(x - c) > 2.3 && y < 3.4 ? 'o' : '.'; },
};
const MK = Object.keys(MOTIF);
export function motifWall(k, seed = 1, o = {}) {
  const cols = 15, w = 12 / cols, h = .54, top = o.top || 10.1, rows = o.rows || 9, out = [], rnd = rng(seed * 77 + k.length), sc = ['row','col','dia','rad','chk'][Math.floor(rnd() * 5)];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const ch = MOTIF[k]((q + .5) * w, (r + .5) * h, q, r); let t = CH[ch]; if (!t) continue; if (o.flip && r > rows - 2) continue;
    if (o.lv) { const z = rnd(); if (t === 'glass') { if (z < .02 + o.lv * .012) t = 'lead'; else if (z > .985) t = 'prism'; else if (z > .965) t = 'chime'; else if (z > .95 && o.lv > 2) t = 'ember'; } }
    if (o.plain && t === 'prism') t = 'glass';
    if (o.thick && t === 'glass' && (r < o.thick || (o.thick > 8))) t = 'lead';
    out.push({ x:(q + .5) * w, y:top - (r + .5) * h, w:w - .07, h:h - .07, r, q, t, c:o.four ? (r + q) % 4 : color(sc, r, q, cols, rows) });
  }
  if (o.lv > 3 && o.lv % 3 === 0) { const g = out.filter(b => b.t === 'glass'); g[Math.floor(rnd() * g.length)].t = 'key'; }
  return { name:k, bricks:out, top };
}
export function bellConfig(i, diff, extra = {}) {
  const v = BELLS[i], mid = v.gallery === false, o = { four:v.rules.choir, plain:v.rules.twin, top:mid ? 9.0 : 10.1, thick:v.id === 'storm' ? 9 : v.id === 'candle' ? 0 : v.id === 'mirror' ? 2 : 6 };
  return Object.assign({ mode:'bell', bell:i, place:v.place, diff, seed:100 + i, rules:v.rules, walls:v.walls.map((k, j) => motifWall(k, i * 3 + j + 1, o)), open:v.open, gallery:v.gallery, hazard:v.hazard || null, lives:v.id === 'storm' ? 3 : v.id === 'mirror' ? 9 : 5, extraMul:3, speedMul:v.id === 'mirror' ? .74 : .82, tokenP:.035, needMul:2, hwMul:v.id === 'mirror' ? 1.35 : 1 }, extra);
}
export function windowConfig(pi, si, diff, extra = {}) {
  const { wall, heart, name, more } = buildStage(pi, si), p = PLACES[pi];
  return Object.assign({ mode:'window', place:pi, stage:si, name, diff, seed:pi * 1000 + si * 7 + 3, walls:[wall, ...more], heart, floors:p.floors, hazard:p.hazard === 'thorns' || p.hazard === 'swing' ? null : (si > 2 ? p.hazard : null), speedMul:.9 + si * .011, swingW:1.1 + si * .03, final:si === 19 }, extra);
}
const endlessWall = (seed, n) => { const r = rng(seed + n * 31), k = MK[Math.floor(r() * MK.length)]; return motifWall(k, seed + n, { lv:n + 1 }); };
export function endlessConfig(diff, seed, extra = {}) { const gen = n => endlessWall(seed, n); return Object.assign({ mode:'endless', place:0, diff, seed, walls:[gen(0)], gen, endless:true, speedMul:.9, speedMul0:.9, hazard:'embers', lives:4 }, extra); }
export function dailyConfig(date, extra = {}) { const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate(), r = rng(seed), p = Math.floor(r() * 5), a = Math.floor(r() * MK.length), b = (a + 1 + Math.floor(r() * (MK.length - 1))) % MK.length; return Object.assign({ mode:'daily', place:p, diff:'normal', seed, day:seed, walls:[motifWall(MK[a], seed, { lv:3 }), motifWall(MK[b], seed + 1, { lv:5 })], hazard:PLACES[p].hazard === 'thorns' || PLACES[p].hazard === 'swing' ? null : PLACES[p].hazard, lives:4 }, extra); }
export function duelConfig(diff, extra = {}) { return Object.assign({ mode:'duel', place:2, diff, players:2, duel:true, seed:9, open:{ b:1, t:1 }, gallery:false, noExtra:true, wizard:false, tokenP:.05, walls:[motifWall('midband', 3, { top:9.0 }), motifWall('eye', 4, { top:9.0 })], lives:7 }, extra); }
export function windsConfig(diff, players, extra = {}) {
  const b = ringWall([[1.0,7,.5,'oOo'],[1.65,12,-.4,'oo'],[2.3,16,.3,'ooc'],[2.95,20,-.2,'oooo']], [6, 6]), c = ringWall([[1.0,7,-.8,'pOO'],[1.65,12,.6,'oO'],[2.3,16,-.45,'oo'],[2.95,20,.3,'ooo.']], [6, 6]);
  return Object.assign({ mode:'winds', place:4, diff, players, winds:true, H:12, seed:21, open:{ b:1, t:1, l:1, r:1 }, gallery:false, wizard:false, walls:[{ bricks:b, inner:{ x:6, y:6, r:.75 } }, { bricks:c, inner:{ x:6, y:6, r:.75 } }], heart:null, lives:8, hwMul:1.15 }, extra);
}
export function customConfig(map, place, diff, extra = {}) { const g = [14, 12/14, .5, 10.1]; return Object.assign({ mode:'custom', place, diff, seed:5, walls:[{ bricks:gridWall(map, g, 'rad'), top:10.1 }], lives:5 }, extra); }
