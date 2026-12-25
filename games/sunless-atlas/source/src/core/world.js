// Sunless Atlas. Produced by Jack Orville Rose Jr. Turns the chart drawings into one connected cavern.
import { COLS, ROWS, PLACES } from '../data/tuning.js';
import { CHARTS } from '../data/charts.js';
import { draw } from './draw.js';
export const TILE = { '#': 1, '=': 2, '%': 3, A: 4, B: 5, '^': 6, v: 7, '/': 8, '\\': 9, M: 10, H: 11, q: 12, X: 13, G: 14 };
const FOES = { p: 'pillbug', c: 'cricket', g: 'crab', r: 'packrat', i: 'fish', u: 'puffer', t: 'bat', y: 'owl', m: 'moth', x: 'scorpion', n: 'viper', h: 'thorn' };
const flipCh = { '/': '\\', '\\': '/' };
export function parse(def) {
  const w = def.w || 64, h = def.h || 18, rows = def.map ? def.map.replace(/^\n/, '').split('\n') : draw(def.draw, w, h, def.id);
  return { rows: rows.map(r => r.slice(0, w).padEnd(w, '#')).concat(Array(Math.max(0, h - rows.length)).fill('#'.repeat(w))).slice(0, h), w, h, raw: rows };
}
// mirror = the Second Survey: the same cavern the other way round
export function buildWorld({ mirror = false, only = null } = {}) {
  const W = { cols: COLS, rows: ROWS, mirror, tile: new Uint8Array(COLS * ROWS).fill(1), wet: new Uint8Array(COLS * ROWS), chartAt: new Uint8Array(COLS * ROWS), charts: [], bodies: [null],
    stakes: [], ends: [], rings: [], seeds: [], glints: [], fossils: [], lamps: [], bells: [], tides: [], levers: [], folk: [], wishes: [], camps: [], plats: [], zones: [], foes: [], hints: [] };
  for (const def of CHARTS) {
    if (only && !only.includes(def.id)) continue;
    const P = parse(def), mir = mirror != !!def.flip, ox = mirror ? COLS - def.at[0] - P.w : def.at[0], or = PLACES[def.place].top + def.at[1], c = { mir, id: def.id, name: def.name, place: def.place, n: def.n, ox, or, w: P.w, h: P.h, par: def.par, boss: def.boss, def, body: 0 };
    const X = x => mir ? ox + P.w - x : ox + x, cell = (x, r) => ({ x: X(x + .5), y: -(or + r + 1), chart: def.id });
    let hi = -1, lo = -1, wat = []; const num = {};
    for (let r = 0; r < P.h; r++) for (let x = 0; x < P.w; x++) {
      let ch = P.rows[r][x]; const i = (or + r) * COLS + (mir ? ox + P.w - 1 - x : ox + x); W.chartAt[i] = def.id; if (mir && flipCh[ch]) ch = flipCh[ch];
      const t = TILE[ch]; W.tile[i] = t || 0; if (t) continue; const e = cell(x, r);
      if (ch == '.' || ch == ' ') continue;
      if (ch == 'W') { hi = r; wat.push([x, r]); } else if (ch == 'w') lo = r;
      else if (ch == 'S') { e.i = W.stakes.length; e.first = !W.stakes.some(s => s.chart == def.id); W.stakes.push(e); } else if (ch == 'E') W.ends.push(e);
      else if (ch == 'o') { e.y += .5; W.rings.push(e); } else if (ch == 'd') { e.y += .5; W.seeds.push(e); } else if (ch == '*') { e.y += .45; W.glints.push(e); } else if (ch == 'f') { e.y += .4; W.fossils.push(e); }
      else if (ch == 'l') W.lamps.push(e); else if (ch == 'T') W.tides.push(e); else if (ch == 'b') W.bells.push(e); else if (ch == 'L') W.levers.push(e); else if (ch == 'F') W.folk.push(e); else if (ch == 'Q') W.wishes.push(e); else if (ch == 'D') W.camps.push(e);
      else if (/[1-9]/.test(ch)) (num[ch] ||= []).push([x, r]); else if (FOES[ch]) W.foes.push({ ...e, kind: FOES[ch] }); else console.warn('chart', def.id, 'unknown mark', ch, x, r);
    }
    if (wat.length) { // water fills every open cell it can reach at or below its line
      const b = { id: W.bodies.length, chart: def.id, hi: -(or + hi), lo: lo >= 0 ? -(or + lo) : null }; W.bodies.push(b); c.body = b.id; const q = wat.map(([x, r]) => [mir ? ox + P.w - 1 - x : ox + x, or + r]);
      while (q.length) { const [x, r] = q.pop(); if (x < ox || x >= ox + P.w || r < or + hi || r >= or + P.h) continue; const i = r * COLS + x; if (W.wet[i] || [1, 10].includes(W.tile[i])) continue; W.wet[i] = b.id; q.push([x + 1, r], [x - 1, r], [x, r + 1], [x, r - 1]); }
    }
    const s = mir ? -1 : 1;
    for (const [k, o] of Object.entries(def.obj || {})) for (const [x, r] of num[k] || [[o.x ?? 0, o.r ?? 0]]) { // moving things
      const y = -(or + r), p = { ...o, i: W.plats.length, chart: def.id, x: X(x + .5), y, w: o.w || 3, dx: (o.dx || 0) * s, dy: o.dy || 0, T: o.T || 5, ph: (o.ph || 0), body: c.body };
      if (o.k == 'swing') p.dirs = s; W.plats.push(p);
    }
    for (const z of def.zones || []) { const [x0, r0, x1, r1] = z.at; W.zones.push({ ...z, chart: def.id, x0: Math.min(X(x0), X(x1 + 1)), x1: Math.max(X(x0), X(x1 + 1)), y1: -(or + r0), y0: -(or + r1 + 1), vx: (z.vx || 0) * s }); }
    for (const [x, id, r] of def.hints || []) W.hints.push({ x: X(x + .5), chart: def.id, id, r });
    if (def.chase) { const q = def.chase, up = q.dir == 'U'; c.chase = up ? { ...q, from: -(or + q.from), to: -(or + q.to) } : { ...q, dir: (q.dir == 'R') != mir ? 'R' : 'L', from: X(q.from), to: X(q.to), start: X(q.start) }; }
    if (def.arena) { const a = def.arena; c.arena = { x0: Math.min(X(a.x0), X(a.x1 + 1)), x1: Math.max(X(a.x0), X(a.x1 + 1)), y: -(or + a.floor), top: -or, marks: (a.marks || []).map(([x, r]) => ({ x: X(x + .5), y: -(or + r) })) }; }
    c.x0 = ox; c.x1 = ox + P.w; c.y1 = -or; c.y0 = -(or + P.h); W.charts[def.id] = c;
  }
  // the first knot of a chart is the one nearest the way in
  for (const c of W.charts) if (c) { const S = W.stakes.filter(s => s.chart == c.id), q0 = c.def.start, e = q0 ? { x: c.mir ? c.x1 - q0[0] : c.x0 + q0[0], y: -(c.or + q0[1]) } : W.ends.find(e => e.chart == c.id - 1); S.forEach(s => s.first = false); const b = S.reduce((a, s) => { const d = q => e ? Math.hypot(q.x - e.x, q.y - e.y) : -q.y; return !a || d(s) < d(a) ? s : a; }, null); if (b) b.first = true; }
  W.at = (cx, r) => cx < 0 || cx >= COLS || r >= ROWS ? 1 : r < 0 ? 0 : W.tile[r * COLS + cx];
  W.chart = (x, y) => { const cx = Math.floor(x), r = Math.floor(-y); return cx < 0 || cx >= COLS || r < 0 || r >= ROWS ? 0 : W.chartAt[r * COLS + cx]; };
  // small lookup grid so the player only checks what is close
  const near = new Map(), key = (x, y) => Math.floor(x / 16) * 1000 + Math.floor(-y / 16);
  for (const n of ['rings', 'seeds', 'tides', 'bells', 'levers', 'zones', 'plats']) W[n].forEach((o, i) => { o.id = i; const bx0 = (o.x0 ?? o.x) - 16 - Math.abs(o.dx || 0), bx1 = (o.x1 ?? o.x) + 16 + Math.abs(o.dx || 0), by0 = (o.y0 ?? o.y) - 16 - Math.abs(o.dy || 0) - (o.L || 0) - (o.k == 'raft' ? 18 : 0), by1 = (o.y1 ?? o.y) + 16 + Math.abs(o.dy || 0);
    for (let x = bx0; x <= bx1 + 15; x += 16) for (let y = by0; y <= by1 + 15; y += 16) { const k = key(Math.min(x, bx1), Math.min(y, by1)); let g = near.get(k); if (!g) near.set(k, g = {}); (g[n] ||= new Set()).add(o); } });
  for (const g of near.values()) for (const n in g) g[n] = [...g[n]]; const none = {};
  W.near = (x, y) => near.get(key(x, y)) || none;
  // anything that should stand on the ground does, even where a map row was drawn one line high
  const rest = new Set([1, 2, 3, 4, 5, 10, 11, 13]); for (const [L, n] of [[W.stakes, 4], [W.folk, 4], [W.camps, 4], [W.lamps, 5]]) for (const s of L) { const wet = W.wet[Math.round(-s.y - 1) * COLS + Math.floor(s.x)]; if (L == W.lamps && wet) continue; const y0 = s.y; for (let i = 0; i < n && !rest.has(W.at(Math.floor(s.x), Math.round(-s.y))); i++) s.y -= 1; if (!rest.has(W.at(Math.floor(s.x), Math.round(-s.y)))) s.y = y0; }
  return W;
}
const TAU = Math.PI * 2;
// where a moving thing is at time t. Everything is a plain function of time, so it never drifts.
export function platPos(W, o, t, tide, out, sunk = 0) {
  if (o.k == 'swing') { const a = (o.A || .6) * Math.sin(TAU * (t / o.T + o.ph)) * (o.dirs || 1); out.x = o.x + Math.sin(a) * o.L; out.y = o.y - Math.cos(a) * o.L; out.a = a; return out; }
  if (o.k == 'wheel') { const a = TAU * (t / o.T + o.ph); out.x = o.x + Math.cos(a) * o.L; out.y = o.y + Math.sin(a) * o.L; out.a = a; return out; }
  const s = .5 - .5 * Math.cos(TAU * (t / o.T + o.ph)); out.a = 0; out.x = o.x + o.dx * s; out.y = o.y - o.dy * s;
  if (o.k == 'raft') out.y = levelOf(W, o.body, tide) + .22 + Math.sin(t * 1.7 + o.i) * .05;
  if (o.k == 'sink') { out.x = o.x; out.y = o.y - sunk; } return out;
}
export const levelOf = (W, b, tide) => { const B = W.bodies[b]; return !B ? -1e9 : B.now !== undefined ? B.now : B.lo !== null && (tide >> (b - 1) & 1) ? B.lo : B.hi; };
export const geyserOn = (z, t) => ((t / z.T + (z.ph || 0)) % 1 + 1) % 1 < (z.on || .45);
