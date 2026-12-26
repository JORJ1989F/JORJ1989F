// Goose Gate. Produced by Jack Orville Rose Jr. Turns a written stage into rows and lanes, and changes the traffic for harder play, later rounds and mirrored roads.
import { makeLane } from './traffic.js'; import { PLACES } from '../data/stages.js'; import { rng, hash } from './util.js';
export function buildStage(st, o = {}) { // o: { diff, round, seed }
  const P = PLACES[st.place], brutal = o.diff === 'brutal', round = o.round || 0, mir = round % 2 === 1 ? -1 : 1, R = rng(hash(st.id) + round * 97 + (o.seed || 0)), rows = [{ t: 'safe', surf: P.verge[0], verge: 1 }, ...st.rows.map(r => ({ ...r })), { t: 'safe', surf: P.verge[1], verge: 1 }], lanes = [], m = c => c * mir;
  rows.forEach((r, i) => { r.i = i; r.surf ??= r.t === 'road' ? P.surf : 'water'; r.wallS = new Set((r.wall || []).map(m)); if (r.gate) r.gate = { off: 0, ...r.gate, cols: r.gate.cols.map(m) }; if (r.t === 'safe' || r.shared) return; const d = { ...r, water: r.t === 'water', dir: r.dir * mir }; delete d.t; delete d.surf;
    if (d.habit !== 'diver') d.off = (d.off || 0) + R() * (round || o.seed ? 20 : 0); if (brutal) { if (!d.habit && !d.water && i % 2) Object.assign(d, { habit: 'flip', go: 6.5, stop: 1.5, off: i * .9 }); if (d.habit === 'diver') { d.wait = Math.max(1.1, d.wait * .6); } if (d.habit === 'stopgo') { d.stop *= .7; } if (r.gate) r.gate.open *= .85; }
    const L = makeLane(i, d); L.ice = !!r.ice; r.lane = L; L.id = lanes.length; lanes.push(L); });
  for (const g of st.giants || []) { const L = makeLane(g.row, { ...g, dir: g.dir * mir, every: g.every * (brutal ? .8 : 1) }); L.id = lanes.length; lanes.push(L); }
  for (const L of lanes) for (let z = L.z0; z <= L.z1; z++) if (rows[z]) (rows[z].lanes ??= []).push(L); rows.forEach(r => { r.lanes ??= []; });
  return { st, rows, lanes, n: rows.length, P, ducks: (st.ducks || []).map(([r, c, on]) => ({ row: r, col: m(c), on: !!on })), shop: (st.shop || []).map(([r, c]) => ({ row: r, col: m(c) })), loot: (st.loot || []).map(([r, c, k]) => ({ row: r, col: m(c), k })), fog: st.fog || 0 };
}
export const gateOpen = (g, col, t) => !g || !g.cols.includes(col) || ((t + g.off) % g.T + g.T) % g.T < g.open;
