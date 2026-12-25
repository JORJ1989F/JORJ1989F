/* The arithmetic: health, strength, gear, who learns what and when. Produced by Jack Orville Rose Jr. */
import { HERO, GEAR, ITEMS, MOVES, START, FOES, BOSSES, LOCS, TEAM } from './data.js';
import { G } from './core.js';
import { CHESTN, RM } from './map.js';
export const gear = Object.fromEntries(GEAR.map(g => [g.id, g]));
export const worn = id => { const e = G.S.eq[id] || {}; return ['w', 'a', 'c'].map(k => gear[e[k]]).filter(Boolean); };
export const has = (id, x) => { const a = gear[(G.S.eq[id] || {}).c]; return a && a.x === x; };
export function stat(id, k, eq) {
  const S = G.S, H = HERO[id], L = S.lv - 1, W = eq ? ['w', 'a', 'c'].map(q => gear[eq[q]]).filter(Boolean) : worn(id), a = W.find(g => g.k === 'c'), x = a && a.x, all = x === 'all' ? 8 : x === 'max' ? 20 : 0; let v = H[k][0] === undefined ? H[k] : H[k][0] + H[k][1] * L; const w = W.find(g => g.k === 'w'), r = W.find(g => g.k === 'a');
  if (k === 'hp') v += S.up.hp * 6 + (S.xhp[id] || 0) + (x === 'hp' ? 25 : 0) + all * 2; if (k === 'atk') v += (w ? w.atk : 0) + S.up.st * 2 + (x === 'atk' ? 6 : 0) + all; if (k === 'mag') v += (w ? w.atk * .72 : 0) + S.up.st * 2 + (x === 'mag' ? 6 : 0) + all; if (k === 'def') v += (r ? r.def : 0) + (x === 'def' ? 6 : 0) + all; if (k === 'res') v += (r ? r.res : 0) + (x === 'res' ? 14 : 0) + all; if (k === 'spd') v += (x === 'spd' ? 15 : 0) + all; return Math.round(v); }
export const maxfp = () => Math.min(99, Math.round(10 + 1.55 * (G.S.lv - 1) + G.S.up.fp * 3 + G.S.xfp));
export const movesOf = id => Object.keys(MOVES).filter(k => MOVES[k][1] === id && MOVES[k][3] <= G.S.lv);
export const healAll = () => { for (const h of G.S.crew) G.S.hp[h] = stat(h, 'hp'); G.S.fp = maxfp(); };
export const joinCrew = id => { const S = G.S; if (S.crew.includes(id)) return; S.crew.push(id); const [w, a] = START[id]; S.eq[id] = { w, a }; S.hp[id] = stat(id, 'hp'); if (S.act.length < 3) S.act.push(id); };
/* foes grow with the road */
const KIND = { x: ['Express', '#ffd0a0', 'Goes first, and twice.'], i: ['Insured', '#a0ffb0', 'Gets up once.'], f: ['Fragile', '#ffb0d0', 'Breaks easily, and with a bang.'], r: ['Registered', '#a0c0ff', 'Only a perfect press gets through its cover.'] };
export const KINDS = KIND;
export function foe(id, lv, kind) { const f = FOES[id], [n, look, o] = f, hp = Math.round(8 + 3.6 * lv + .16 * lv * lv), K = kind && KIND[kind]; return { id, n: K ? K[0] + ' ' + n : n, look: K ? { ...look, tint: K[1], dye: look.o && !/memo|inkwisp/.test(look.o) ? undefined : look.dye } : look, lv, max: kind === 'f' ? Math.round(hp * .6) : hp, atk: 4 + 2.1 * lv, def: 1 + 1.1 * lv, res: 1 + 1.0 * lv, spd: (kind === 'x' ? 40 : 10) + (id.length * 7 + lv) % 13, w: o.w, r: o.r, a: o.a.split('|'), s: o.s, kind, fly: look.fly || /moth|crow|fly|bee|bat|owl|gull|hawk|parrot|pelican/.test(look.m || '') }; }
export function boss(id) { const B = BOSSES[id], lv = B.lv, hp0 = 8 + 3.6 * lv + .16 * lv * lv; return B.f.map((look, i) => ({ id, i, n: B.n[i], look, lv, max: Math.round(hp0 * B.hp * (B.re ? .55 : 1) * (B.f.length > 1 && i && B.rule === 'parts' ? .7 : 1)), atk: (4 + 2.1 * lv) * 1.18, def: 1 + 1.1 * lv, res: 1 + lv, spd: 14 + i * 3, w: B.w, r: B.r, el: B.el, a: B.a.split('|'), boss: 1, big: B.big })); }
export const need = 100;
export const xpOf = f => { const d = f.lv - G.S.lv; return (f.boss ? 70 / (f.party || 1) : 10) * Math.min(3.2, Math.max(.12, 1 + .3 * d)) * (f.kind ? 1.4 : 1); };
export const coinsOf = f => Math.round((f.boss ? 14 : 1) * (2.2 + f.lv * .85) * (f.kind ? 1.6 : 1));
/* parcels in crates: a steady mix of coins, food and gear, never dull twice */
const stock = GEAR.filter((g, i) => g.p > 0 && !Object.values(START).flat().includes(g.id)).sort((a, b) => a.t - b.t || a.id.localeCompare(b.id)), hid = stock.filter((g, i) => i % 2 || g.t >= 30); export const forSale = lv => stock.filter(g => !hid.includes(g) && g.t <= lv + 1 && g.t > lv - 9);
const CH = []; { const q = hid.slice(); for (const L of LOCS) for (const r of RM[L.id]) for (const i of r.C) { const lv = L.lv, up = lv < 5 ? ['bun', 'tea', 'toffee', 'salts'] : lv < 12 ? ['pasty', 'cocoa', 'jam', 'broth', 'salts', 'sard'] : lv < 20 ? ['gob', 'cocoa', 'ice', 'lamp', 'hamper', 'tonic', 'starch'] : ['pie', 'urn', 'storm', 'chowder', 'marm', 'brick', 'whistle', 'stampx']; if (q.length && q[0].t <= lv + 2 && (i % 2 || q.filter(g => g.t <= lv).length > 3)) CH[i] = { g: q.shift().id }; else if (i % 17 === 9) CH[i] = { it: i % 2 ? 'royal' : 'quillf', n: 1 }; else if (i % 4 === 0) CH[i] = { coins: Math.round(8 + lv * 5.5) }; else CH[i] = { it: up[i % up.length], n: lv < 8 && i % 3 ? 2 : 1 }; } const left = RM.sorting.flatMap(r => r.C).concat(RM.office.flatMap(r => r.C)).reverse(); let k = 0; while (q.length && k < left.length) { if (!CH[left[k]].g) CH[left[k]] = { g: q.shift().id }; k++; if (k === left.length && q.length) { const i = CH.findIndex((c, j) => j > 60 && c && !c.g); CH[i] = { g: q.shift().id }; } } if (q.length) console.warn('gear left over', q.map(g => g.n)); }
export const chest = i => CH[i];
export const goods = lv => Object.keys(ITEMS).filter(k => { const p = ITEMS[k][3]; return p > 0 && p < 14 + lv * lv * 1.1 && p >= Math.min(40, lv * .8 - 4) && !/royal|quillf|wishb|cheesei|marrowi/.test(k); }).slice(-18);
export const teamKey = a => TEAM[[...a].sort().join('+')];
export const give = (it, n = 1) => { G.S.items[it] = Math.min(99, (G.S.items[it] || 0) + n); }; export const giveGear = (id, n = 1) => { G.S.gear[id] = (G.S.gear[id] || 0) + n; };
