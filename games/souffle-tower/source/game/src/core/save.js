// Three save slots, autosave and a backup copy. Produced by Jack Orville Rose Jr
import { TROPHIES, DISHES, SCARVES } from '../data/tables.js';
const VERSION = 1, app = globalThis.souffletower, mem = {}, K = 'souffletower.';
const read = async n => { try { if (app) return await app.load(n); const s = localStorage.getItem(K + n); if (s) return JSON.parse(s); const b = localStorage.getItem(K + n + '.bak'); return b ? JSON.parse(b) : null; } catch { try { return JSON.parse(localStorage.getItem(K + n + '.bak')); } catch { return mem[n] || null; } } };
const write = async (n, d) => { mem[n] = d; try { if (app) return await app.save(n, d); const o = localStorage.getItem(K + n); if (o) localStorage.setItem(K + n + '.bak', o); localStorage.setItem(K + n, JSON.stringify(d)); return true; } catch { return false; } };
export const freshStats = () => ({ caught: 0, golden: 0, bestGold: 0, missed: 0, cleanPlaces: 0, best: 0, bounce: 0, oneDish: 0, bells: 0, secret: {}, sugar: 0, gold: 0, dodged: 0, finish: {}, climbs: 0, oneStack: 0, loop: 0, g8: 0, bestG: 1, cups: 0, fierce: 0, ev: {}, shoves: 0, time: 0, runs: 0 });
export const freshSlot = () => ({ v: VERSION, made: Date.now(), at: Date.now(), stats: freshStats(), trophies: [], places: ['yard'], check: null, dish: 'plain', scarf: 'teal', seen: false, load: { mode: 'climb', diff: 'normal', place: 'yard', g: 3 }, cup: { n: 5, skill: 'handy', secs: 34, speed: 1, seats: ['p', 'b', 'b', 'b'] } });
export const SET0 = { v: VERSION, quality: 'auto', music: .75, effects: .85, voices: 1, menus: .7, shake: 1, flash: 1, contrast: 1, subs: 1, subSize: 1, hints: 1, speed: 1, bright: 1, sens: 1.2, stick: 1, invert: 0, bounce: 1, display: 'full', uncap: 0, fps: 0, rumble: 1, keys: null, pad: null, slot: 0, scores: {}, name: 'REM' };
function up(d, base) { if (!d) return base(); const b = base(); for (const k in b) if (d[k] === undefined) d[k] = b[k]; if (d.stats) { const s = freshStats(); for (const k in s) if (d.stats[k] === undefined) d.stats[k] = s[k]; } d.v = VERSION; return d; }
export class Save {
  async load() { this.set = up(await read('settings'), () => structuredClone(SET0)); this.slots = await Promise.all([1, 2, 3].map(i => read('slot' + i))); if (!this.slots[this.set.slot]) { const a = await read('autosave'); if (a && a.slotN === this.set.slot && !a.wiped) this.slots[this.set.slot] = a; } this.slots = this.slots.map(s => s && up(s, freshSlot)); return this; }
  get slot() { return this.slots[this.set.slot] ||= freshSlot(); }
  async put() { const s = this.slot; s.at = Date.now(); s.slotN = this.set.slot; await write('slot' + (this.set.slot + 1), s); await write('autosave', s); } async putSet() { await write('settings', this.set); }
  async wipe(i) { this.slots[i] = null; await write('slot' + (i + 1), null); if (i === this.set.slot) await write('autosave', { wiped: 1 }); }
  // add what this run did since the last time it was banked
  bank(st, extra = {}) { const S = this.slot.stats, o = st._ ||= {}; for (const k of ['caught', 'golden', 'missed', 'cleanPlaces', 'bounce', 'oneDish', 'bells', 'sugar', 'gold', 'dodged', 'g8', 'shoves', 'time']) { S[k] += (st[k] || 0) - (o[k] || 0); o[k] = st[k] || 0; } S.bestGold = Math.max(S.bestGold, st.bestGold || 0); Object.assign(S.secret, st.secret); for (const k in extra) S[k] = extra[k](S[k]); return this.award(); }
  award() { const S = this.slot.stats, got = []; for (const t of TROPHIES) if (!this.slot.trophies.includes(t[0]) && t[3](S)) { this.slot.trophies.push(t[0]); got.push(t); } return got; }
  owns(list, id) { const d = list.find(x => x[0] === id); return !!d && this.slot.trophies.length >= d[2]; }
  board(m) { return this.set.scores[m] ||= []; } rank(m, s) { return s > 0 ? this.board(m).filter(x => x.s >= s).length : 99; }
  score(m, e) { const L = this.board(m); L.push(e); L.sort((a, b) => b.s - a.s); L.length = Math.min(L.length, 8); this.putSet(); }
}
