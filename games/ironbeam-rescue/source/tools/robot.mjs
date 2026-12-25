// Ironbeam Rescue robot player - Produced by Jack Orville Rose Jr
// Maps every ledge with the real controller, then plays the real level with real hazards using only the player's buttons.
import { makeWorld, clone, step, setTime, prep, surf, IN } from '../src/core/sim.js';
import { DT, T } from '../src/data/tuning.js';
const { L, R, U, D, J } = IN;
class Heap { constructor() { this.a = []; } push(f, v) { const a = this.a; a.push([f, v]); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } } pop() { const a = this.a, r = a[0], x = a.pop(); if (a.length) { a[0] = x; let i = 0; for (;;) { let l = 2 * i + 1; if (l >= a.length) break; if (l + 1 < a.length && a[l + 1][0] < a[l][0]) l++; if (a[i][0] <= a[l][0]) break; [a[l], a[i]] = [a[i], a[l]]; i = l; } } return r; } get size() { return this.a.length; } }
const BX = 0.6;
function key(w) {
  const p = w.p; if (p.lad >= 0) { const l = w.s.lad[p.lad]; return `l${p.lad}:${Math.round((p.y - l.y0) / 1.2)}`; }
  if (p.pl >= 0) { const m = w.s.M[p.pl]; return m.k === 'pair' ? `q${p.pl}:${Math.round(w.pair[p.pl - m.side] / 0.5)}` : m.k === 'drop' ? `p${p.pl}:${Math.floor(p.x / BX)}` : m.k === 'beat' ? `p${p.pl}:${Math.floor(p.x / 1.2)}:${Math.floor(((w.t + (m.p || 0)) % m.T) / 0.5)}` : m.k === 'loop' ? `p${p.pl}:${Math.round(p.y)}:${Math.round(p.x)}` : `p${p.pl}:${Math.floor((((w.t + (m.p || 0)) % m.T) / m.T) * 10)}:${Math.floor((p.x - w.P[p.pl].x0) / 0.8)}`; }
  return p.g >= 0 ? `g${p.g}:${Math.floor(p.x / BX)}` : null;
}
const near = (w) => { const p = w.p; for (const q of w.P) if (q.x0 < p.x + 8 && q.x1 > p.x - 8 && Math.abs(q.y - p.y) < 14) return true; for (const e of w.E) if (Math.abs(e.hx - p.x) < 10 && Math.abs(e.hy - p.y) < 8) return true; return false; };
// every macro is a list of [buttons, ticks]; it ends when Nell is standing or climbing again
export function macros(w, rich) {
  const p = w.p, out = [], ladUp = w.s.lad.some((l) => Math.abs(p.x - l.x) < T.ladderReach && p.y >= l.y0 - 0.3 && p.y < l.y1 - 0.2), ladDn = p.lad < 0 && w.s.lad.some((l) => Math.abs(p.x - l.x) < T.ladderReach && Math.abs(p.y - l.y1) < 0.25);
  if (p.lad >= 0) { out.push([[U, 30]], [[D, 26]], [[0, 24]]); for (const d of [L, R]) out.push([[d | J, 4], [d, 0]], [[d | J, 30], [d, 0]], [[d | J, 30], [0, 0]]); return out; }
  for (const l of w.s.lad) { const dx = l.x - p.x, a = Math.abs(dx); if (a > 0.25 && a < 1.5 && (Math.abs(p.y - l.y0) < 0.5 || Math.abs(p.y - l.y1) < 0.5)) { const al = [[dx > 0 ? R : L, Math.max(2, Math.round(a / 0.0583) - 3)], [0, 10]]; out.push(al, [...al, [Math.abs(p.y - l.y0) < 0.5 ? U : D, 30]]); } }
  for (const d of [L, R]) {
    out.push([[d, 12]], [[d, 30]], [[d | J, 45], [d, 0]], [[d | J, 5], [d, 0]], [[d, 10], [d | J, 45], [d, 0]], [[d | J, 26], [0, 0]], [[d, 10], [d | J, 5], [d, 0]], [[J, 14], [d | J, 30], [d, 0]], [[d | J, 40], [d ^ 3, 0]]);
    if (rich) out.push([[d | J, 14], [d, 0]], [[d, 6]], [[d, 10], [d | J, 24], [0, 0]], [[d, 10], [d | J, 45], [0, 0]]);
  }
  out.push([[0, 30]], [[J, 45], [0, 0]]); out.push([[D, 10], [D | J, 8], [0, 0]]); if (rich) out.push([[D, 36]], [[J, 5], [0, 0]]); if (ladUp) out.push([[U, 30]]); if (ladDn) out.push([[D, 30]]); return out;
}
export function run(w, mac, cap = 260) { // returns ticks list actually used, or null if hurt
  const used = [], h0 = w.hits; let n = 0;
  for (let k = 0; k < mac.length; k++) {
    const [b, t] = mac[k]; let c = 0;
    for (;;) { if (t && c >= t) break; step(w, b); c++; n++; if (w.hits > h0 || w.state === 'over') return null; if (w.state === 'clear') break; const p = w.p, st = p.g >= 0 || p.pl >= 0 || p.lad >= 0; if (!t && st) break; if (t && st && p.air === 0 && (b & J) && c > 8) break; if (n > cap) return null; }
    used.push([b, c]); if (w.state === 'clear') return used; const p = w.p; if ((mac[k][0] & J) && (p.g >= 0 || p.pl >= 0) && c > 8) break;
  }
  let p = w.p, c = 0; const last = used.length ? used[used.length - 1][0] & 3 : 0; while (p.g < 0 && p.pl < 0 && p.lad < 0 && w.state === 'play') { step(w, last); c++; n++; if (w.hits > h0 || n > cap) return null; } if (c) used.push([last, c]); return used;
}
const ticks = (u) => u.reduce((a, b) => a + b[1], 0);
export function mapLevel(Lv, o = {}) {
  const base = makeWorld(Lv, { ...o, empty: true, assist: { noClock: 1 } }), s = base.s; base.quiet = true;
  const nodes = new Map(), rev = new Map(), q = []; const settle = clone(base); for (let i = 0; i < 60; i++) step(settle, 0); if (settle.p.g < 0 && settle.p.pl < 0) throw new Error(Lv.id + ': start is in the air');
  const add = (k, st) => { if (!nodes.has(k)) { nodes.set(k, st); q.push(k); } }; const k0 = key(settle); add(k0, settle); const span = !s.timed && !base.E.length ? 0 : 12;
  while (q.length) {
    const k = q.shift(), st = nodes.get(k); const phases = span && (Lv.wind || near(st)) && st.p.pl < 0 ? [0, 0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25, 6, 7.5, 9, 10.5] : [0];
    for (const ph of phases) for (const m of macros(st, ph === 0)) {
      if (ph && !m.some((a) => a[0] & J) ) continue; const w = clone(st); if (ph) { setTime(w, st.t + ph); } const h = run(w, m); if (!h) continue; const kk = w.state === 'clear' ? 'GOAL' : key(w); if (!kk || kk === k) continue;
      if (w.gone.some((v) => v >= 0)) w.gone.fill(-1); w.dropT.fill(0); w.state = 'play'; w.score = 0; w.p.inv = 1; w.p.glide = 0; w.freeze = 0; w.p.mag = 0; w.joints.fill(0); const cost = ph * 0.6 + ticks(h) * DT; if (kk !== 'GOAL') add(kk, w); if (!rev.has(kk)) rev.set(kk, new Map()); const e = rev.get(kk); if (!e.has(k) || e.get(k) > cost) e.set(k, cost);
    }
    if (nodes.size > 30000) break;
  }
  return { nodes, rev, start: k0, base };
}
export function costTo(map, targets) { const V = new Map(), h = new Heap(); for (const t of targets) { V.set(t, 0); h.push(0, t); } while (h.size) { const [f, k] = h.pop(); if (f > V.get(k)) continue; const e = map.rev.get(k); if (e) for (const [a, c] of e) { const n = f + c; if (!(V.get(a) <= n)) { V.set(a, n); h.push(n, a); } } } return V; }
const at = (map, x, y, r = 1.0, up = 1.7) => [...map.nodes].filter(([, w]) => Math.abs(w.p.x - x) < r && w.p.y > y - up && w.p.y < y + 0.9).map(([k]) => k);
export function reach(Lv, map) { // can every thing in the level be touched?
  const V0 = map.nodes, miss = []; const jumpable = (x, y) => [...V0.values()].some((w) => Math.abs(w.p.x - x) < 1.2 && y - w.p.y < 3.9 && y - w.p.y > -1.2); const chk = (n, x, y) => { if (!jumpable(x, y)) miss.push(`${n}@${x},${y}`); };
  (Lv.x || []).forEach((q, i) => chk('secret' + i, q[0], q[1])); if (Lv.f) chk('favour', ...Lv.f); (Lv.c || []).forEach((q, i) => chk('check' + i, q[0], q[1])); (Lv.p || []).forEach((q) => chk('power-' + q[0], q[1], q[2])); (Lv.j || []).forEach((q, i) => chk('joint' + i, q[0], q[1])); let r = 0; prep(Lv).R.forEach((q) => { if (!jumpable(q[0], q[1])) r++; }); if (r) miss.push(r + ' rivets'); return miss;
}
export function solve(Lv, o = {}) {
  const map = o.map || mapLevel(Lv, o); let goalV; const goalNodes = Lv.goal ? at(map, Lv.goal[0], Lv.goal[1], 1.4) : []; if (Lv.boss) goalNodes.push(...[...map.nodes].filter(([, w]) => w.p.x > Lv.boss.x0 && w.p.x < Lv.boss.x1 && Math.abs(w.p.y - Lv.boss.y) < 1).map(([k]) => k)); if (map.rev.has('GOAL')) goalNodes.push('GOAL');
  goalV = costTo(map, goalNodes); if (!goalV.has(map.start)) return { ok: false, why: 'no path to goal', map };
  // joints: visit nearest first
  let tour = [], Vs = []; if (Lv.j?.length) { const Vj = Lv.j.map((q) => costTo(map, at(map, q[0], q[1], 0.9, 2.6))); let cur = map.start, left = Lv.j.map((_, i) => i); while (left.length) { left.sort((a, b) => (Vj[a].get(cur) ?? 1e9) - (Vj[b].get(cur) ?? 1e9)); const n = left.shift(); tour.push(n); Vs.push(Vj[n]); cur = at(map, Lv.j[n][0], Lv.j[n][1], 0.9, 2.6)[0] || cur; } }
  const rest = []; { let acc = 0; rest[tour.length] = 0; for (let i = tour.length - 1; i >= 0; i--) { const from = at(map, Lv.j[tour[i]][0], Lv.j[tour[i]][1], 0.9, 2.6)[0]; const nv = i + 1 < tour.length ? Vs[i + 1].get(from) : goalV.get(from); acc += nv ?? 50; rest[i] = acc; } }
  const heur = (w) => { const k = key(w); if (!k) return 1e3; let i = 0; while (i < tour.length && w.joints[tour[i]]) i++; const V = i < tour.length ? Vs[i] : goalV; let v = V.get(k); if (v === undefined) { v = 40; } return v + (i < tour.length ? rest[i] : 0); };
  const w0 = makeWorld(Lv, { ...o, map: undefined }); w0.quiet = true; const cls = (w) => (Lv.boss ? w.boss.st !== 'wait' && w.boss.st !== 'intro' : w.state === 'clear');
  const open = new Heap(), seen = new Map(); let n0 = { w: w0, par: null, mac: null }; open.push(0, n0); let exp = 0, best = 1e9, end = null; const t0 = Date.now(), lim = o.limit || 60000; for (let i = 0; i < 30; i++) step(w0, 0); n0.mac = [[0, 30]]; const wt = o.weight || 1.3;
  while (open.size) {
    const [, n] = open.pop(); if (cls(n.w)) { end = n; break; } exp++; const h = heur(n.w); if (h < best) best = h; if (Date.now() - t0 > lim) return { ok: false, why: `time limit, best ${best.toFixed(1)}s from goal at ${n.w.p.x.toFixed(1)},${n.w.p.y.toFixed(1)} after ${exp}`, map };
    for (const m of macros(n.w, true)) { const w = clone(n.w); const used = run(w, m); if (!used) continue; const f = w.state === 'clear' ? 0 : heur(w); const k = (key(w) || '') + '|' + Math.floor(w.t / 0.35) + '|' + w.joints.join('') + (Lv.boss ? w.boss.st : ''); if (w.state !== 'clear' && seen.has(k)) continue; seen.set(k, 1); open.push(w.t + wt * f - (w.state === 'clear' ? 1e6 : 0), { w, par: n, mac: used }); }
  }
  if (!end) return { ok: false, why: `search ran dry, best ${best.toFixed(1)}s from goal`, map };
  let boss = null; if (Lv.boss) { boss = fight(end, Lv, o); if (!boss) return { ok: false, why: 'boss not beaten', map }; end = boss; }
  const inputs = []; for (let n = end; n; n = n.par) if (n.mac) inputs.unshift(...n.mac); return { ok: true, inputs, time: end.w.t, exp, map, secs: (Date.now() - t0) / 1000, w: end.w };
}
function fight(n0, Lv, o) { // beam search: stay alive, get onto the red valve when it opens, then walk to the exit
  let beam = [n0]; const t0 = Date.now(), B = Lv.boss, W = o.beam || 26; const val = (w) => { const b = w.boss, p = w.p; if (b.hp <= 0) return 1e6 - w.t * 10; let v = -b.hp * 1000 - w.t * 2; const c = (B.x0 + B.x1) / 2; v -= Math.abs(p.x - c) * 1.2; if (b.st === 'open') v += 200 - Math.abs(p.x - b.wx) * 14 - b.t * 20; for (const h of w.H) if (Math.abs(h.x - p.x) < 1.6 && Math.abs(h.y - p.y) < 1.5) v -= 5; if (p.y > B.y + 1) v -= 2; return v; };
  for (let it = 0; it < 900; it++) {
    if (Date.now() - t0 > (o.fightLimit || 150000)) return null; const next = [], seen = new Set();
    for (const n of beam) { for (const m of macros(n.w, true)) { const w = clone(n.w), used = run(w, m); if (!used) continue; if (w.state === 'clear') return { w, par: n, mac: used }; if (w.p.y < B.y - 1.5) continue; const k = `${Math.round(w.p.x / 0.6)}|${Math.round(w.p.y / 0.8)}|${Math.round(w.t / 0.12)}|${w.boss.hp}`; if (seen.has(k)) continue; seen.add(k); next.push([val(w), { w, par: n, mac: used }]); } }
    if (process.env.DBG && it % 20 === 0) console.log(it, 'hp', beam[0].w.boss.hp, beam[0].w.boss.pat, beam[0].w.boss.st, beam[0].w.t.toFixed(1), beam.length, next.length); if (!next.length) return null; next.sort((a, b) => b[0] - a[0]); beam = next.slice(0, W).map((a) => a[1]); if (beam[0].w.boss.hp <= 0 && beam[0].w.state === 'play' && !Lv.goal) { const n = beam[0]; const w = clone(n.w); let c = 0; while (w.state === 'play' && c < 600) { step(w, 0); c++; } if (w.state === 'clear') return { w, par: n, mac: [[0, c]] }; }
    if (beam[0].w.boss.hp <= 0 && Lv.goal) { const w = beam[0].w; /* walk to goal */ let cur = beam[0]; for (let k = 0; k < 60; k++) { const ww = clone(cur.w), d = Lv.goal[0] > ww.p.x ? R : L; const u = run(ww, [[d, 12]]); if (!u) break; cur = { w: ww, par: cur, mac: u }; if (ww.state === 'clear') return cur; } }
  }
  return null;
}
export function verify(Lv, inputs, o = {}) { const w = makeWorld(Lv, o); w.quiet = true; for (const [b, n] of inputs) for (let i = 0; i < n; i++) step(w, b); return w; }
