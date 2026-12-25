/* Joins the 250 screens into places, and places into a world. Produced by Jack Orville Rose Jr. */
import { LOCS, PARCELS } from './data.js';
import { TH } from './themes.js';
export const LI = {}, RM = {}, OPT = new Set(['snail', 'lost', 'auction', 'fell']);
let pn = 0, cn = 0; const OPP = { A: 'C', B: 'D', C: 'A', D: 'B' };
LOCS.forEach((L, li) => {
  L.i = li; LI[L.id] = L; const list = RM[L.id] = L.rooms.map((s, i) => { const w = s.split(' '), r = { id: L.id + ':' + i, i, k: w[0], t: L.t, seed: li * 100 + i + 3, e: 0, c: 0, p: 0, ex: {}, doors: [], n: [], set: [], loc: L };
    for (const q of w.slice(1)) { const m = q.match(/^([a-z]+):(.+)$/); if (m) { const [, k, v] = m; if (k === 'n') r.n = v.split(','); else if (k === 'set') r.set = v.split(','); else if (k === 'w') r.size = v.split('x').map(Number); else r[k] = v; } else if (/^[ecp]\d+$/.test(q)) r[q[0]] = +q.slice(1); else r[q] = 1; }
    r.arena = r.k === 'arena'; if (!TH[r.t].land && r.k === 'field') r.k = 'hall'; if (r.k === 'quiet' && !TH[r.t].land) r.k = 'hall'; if (TH[r.t].land && r.k === 'house') r.t = 'inn'; r.P = Array.from({ length: r.p }, () => pn++); r.C = Array.from({ length: r.c }, () => cn++); if (!r.set.length) delete r.set; return r; });
  /* the main way through turns left, then right, then left */
  let prev = null, town = null, turn = li % 2, house = null; for (const r of list) {
    if (r.in) { r.ex.D = town.id; r.home = town; town.doors.push({ to: r.id, sign: r.sign }); house = r; continue; }
    if (r.sp) { const h = house && r.k === 'house' ? house : prev; const s = ['A', 'B', 'C'].find(q => h.ex[q] === undefined && (h.k !== 'house' || q !== 'C')) || 'C'; h.ex[s] = r.id; r.ex[OPP[s]] = h.id; if (r.k === 'house') house = r; continue; }
    if (!prev) { r.ex.D = 'map'; } else { const s = (turn++ % 2) ? 'A' : 'B'; const q = prev.ex[s] === undefined ? s : s === 'A' ? 'B' : 'A'; prev.ex[q] = r.id; prev.fwd = q; r.ex[OPP[q]] = prev.id; } prev = r; if (r.k === 'town') town = r; }
  prev.last = 1; const q = ['B', 'A'].find(q => prev.ex[q] === undefined); prev.ex[q] = 'map+'; prev.fwd = q; });
RM.loft[0].ex = { D: 'loft:1' }; RM.loft[0].fwd = 'D'; RM.loft[1].ex = { C: 'map+' }; RM.loft[1].doors = [{ to: 'loft:0' }]; delete RM.loft[1].fwd; RM.loft[1].fwd = 'C';
export const room = id => { const [l, i] = id.split(':'); return RM[l] && RM[l][+i]; };
export const PARCELN = pn, CHESTN = cn; if (pn !== PARCELS.length) console.warn('parcels', pn);
/* which places are open */
export const NEED = { drybay: S => S.f.salt6, ship: S => S.done.drybay, cliffs: S => S.boss.weigh, lost: S => S.done.cliffs, marrows: S => S.done.cliffs, auction: S => S.done.marrows, aero: S => S.done.marrows };
export const open = (S, id) => { const L = LI[id]; if (!L.i) return true; if (NEED[id]) return !!NEED[id](S); for (let i = L.i - 1; i >= 0; i--) { const p = LOCS[i]; if (OPT.has(p.id)) continue; return !!S.done[p.id]; } return true; };
export const nextGoal = S => { if (S.f.salt6 && S.boss.absent && !S.boss.weigh) return 'salt'; for (const L of LOCS) if (!OPT.has(L.id) && !S.done[L.id] && open(S, L.id) && !(L.id === 'salt' && S.f.salt6 && !S.boss.absent)) return L.id; return 'sorting'; };
