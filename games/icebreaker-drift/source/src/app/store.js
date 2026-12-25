// Icebreaker Drift. Produced by Jack Orville Rose Jr. Saves: on the PC through the desktop bridge, or in the browser.
import { GOALS } from '../data/goals.js';
const D = window.desk, K = 'icebreaker-drift.';
const get = n => { if (D) return D.load(n); for (const k of [K + n, K + n + '.bak']) try { const v = JSON.parse(localStorage.getItem(k)); if (v) return v; } catch {} return null; };
const put = (n, v) => { if (D) return D.save(n, v); try { const o = localStorage.getItem(K + n); if (o) localStorage.setItem(K + n + '.bak', o); localStorage.setItem(K + n, JSON.stringify(v)); } catch {} };
export const KEYS = { p1: { left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], thrust: ['KeyW', 'ArrowUp'], fire: ['Space'], jump: ['KeyK'] }, p2: { left: ['ArrowLeft'], right: ['ArrowRight'], thrust: ['ArrowUp'], fire: ['Enter'], jump: ['ShiftRight'] } };
const base = () => ({ v: 1, quality: 'auto', autoRes: true, bright: 1, shake: 1, flash: 1, hitDot: true, marks: true, master: 0.8, music: 0.7, sfx: 0.9, voice: 1, menu: 0.7, keys: JSON.parse(JSON.stringify(KEYS)), turn: 1, hold: false, mouse: false, rumble: true, touch: 1, speed: 1, smallHit: false, autoFire: false, driftHelp: 0, brink: true, hints: true, subs: 1, scenes: true, mode: 'full', uncap: false });
export const S = { set: Object.assign(base(), get('settings') || {}), slot: 0, slots: [0, 1, 2].map(i => get('slot' + i)), scores: get('scores') || {} };
S.slot = Math.min(2, Math.max(0, S.set.slot || 0));
export const fresh = name => ({ v: 1, name: name || 'OREN', tot: {}, done: [], paint: 'mercy', cutter: 'cut', diff: 'normal', open: 1, logs: [], run: null, seen: {}, badge: 0 });
export const me = () => S.slots[S.slot] || (S.slots[S.slot] = fresh());
export const saveSet = () => { S.set.slot = S.slot; put('settings', S.set); }; export const saveMe = () => put('slot' + S.slot, me()); export const wipe = i => { S.slots[i] = null; put('slot' + i, null); if (D) D.save('slot' + i, null); };
export const resetSet = () => { S.set = Object.assign(base(), { slot: S.slot }); saveSet(); };
export function record(mode, e) { const L = S.scores[mode] || (S.scores[mode] = []); L.push(e); L.sort((a, b) => b.score - a.score); L.length = Math.min(L.length, 8); put('scores', S.scores); return L.indexOf(e); }
export function progress(run, live) { // run: this run's numbers. live: numbers not yet added to the totals
  const m = me(), got = []; for (const k in live) m.tot[k] = (m.tot[k] || 0) + live[k]; GOALS.forEach((g, i) => { if (m.done.includes(i)) return; if ((g.scope === 'run' ? run[g.stat] || 0 : m.tot[g.stat] || 0) >= g.n) { m.done.push(i); got.push(g); } }); return got;
}
export const owns = w => w === 'paint:mercy' || w === 'cutter:cut' || GOALS.some((g, i) => g.win === w && me().done.includes(i));
