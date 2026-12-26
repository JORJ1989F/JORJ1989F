// Three save slots, autosave and a backup copy. Produced by Jack Orville Rose Jr
import { GOALS, BOSS } from '../data/tables.js';
const VERSION = 1; const app = globalThis.domesofcoral; const mem = {};
const read = async n => { try { if (app) return await app.load(n); const s = localStorage.getItem('domesofcoral.' + n) ?? null; if (s) return JSON.parse(s); const b = localStorage.getItem('domesofcoral.' + n + '.bak'); return b ? JSON.parse(b) : null; } catch { try { return JSON.parse(localStorage.getItem('domesofcoral.' + n + '.bak')); } catch { return mem[n] || null; } } };
const write = async (n, d) => { mem[n] = d; try { if (app) return await app.save(n, d); const k = 'domesofcoral.' + n, old = localStorage.getItem(k); if (old) localStorage.setItem(k + '.bak', old); localStorage.setItem(k, JSON.stringify(d)); return true; } catch { return false; } };
export const freshStats = () => ({ kills: 0, high: 0, cross: 0, bestMult: 1, shotDown: 0, relit: 0, ropes: 0, barges: 0, mines: 0, lens: 0, pulse: 0, shelf: 0, bolt: 0, whales: 0, whole: 0, last: 0, by: {}, secret: {}, boss: {}, finish: {}, oneCredit: 0, rush: 0, attack: 0, loop: 0, best: 0, time: 0, runs: 0 });
export const freshSlot = () => ({ v: VERSION, made: Date.now(), at: Date.now(), stats: freshStats(), goals: [], zones: ['kelp'], check: null, load: { mode: 'story', diff: 'normal', shell: 'pearl', charm: 'none', players: 1, zone: 'kelp' }, seenIntro: false, done: false });
export const SET0 = { v: VERSION, quality: 'auto', music: .8, effects: .85, voices: 1, menus: .7, city: 1, shake: 1, flash: 1, safe: 0, core: 1, subs: 1, subSize: 1, hints: 1, help: 1, speed: 1, bright: 1, dim: 1, sens: 1, hold: 1, oneHand: 0, touch: 'auto', leanInv: 0, display: 'full', uncap: 0, keys: null, pad: null, slot: 0, fps: 0, scores: { story: [], endless: [], rush: [], attack: [] }, name: 'PEL' };
function up(d, base) { if (!d) return base(); const b = base(); for (const k in b) if (d[k] === undefined) d[k] = b[k]; if (d.stats) { const s = freshStats(); for (const k in s) if (d.stats[k] === undefined) d.stats[k] = s[k]; } d.v = VERSION; return d; }
export class Save {
  async load() { this.set = up(await read('settings'), () => structuredClone(SET0)); this.slots = await Promise.all([0, 1, 2].map(i => read('slot' + (i + 1)))); this.slots = this.slots.map(s => s && up(s, freshSlot)); if (!this.slots[this.set.slot]) this.slots[this.set.slot] = null; return this; }
  get slot() { return this.slots[this.set.slot] ||= freshSlot(); }
  async put() { this.slot.at = Date.now(); await write('slot' + (this.set.slot + 1), this.slot); await write('autosave', this.slot); }
  async putSet() { await write('settings', this.set); } async wipe(i) { this.slots[i] = null; await write('slot' + (i + 1), null); }
  merge(st, extra = {}) { const S = this.slot.stats, P = st._ ||= { by: {}, boss: {} }; for (const k of ['kills', 'high', 'cross', 'shotDown', 'relit', 'ropes', 'barges', 'mines', 'lens', 'pulse', 'shelf', 'bolt', 'whales', 'whole', 'last']) { S[k] += (st[k] || 0) - (P[k] || 0); P[k] = st[k] || 0; } for (const g of ['by', 'boss']) for (const k in st[g]) { S[g][k] = (S[g][k] || 0) + st[g][k] - (P[g][k] || 0); P[g][k] = st[g][k]; } S.bestMult = Math.max(S.bestMult, st.bestMult || 1); Object.assign(S.secret, st.secret); for (const k in extra) S[k] = extra[k](S[k]); const got = []; for (const g of GOALS) if (!this.slot.goals.includes(g[0]) && g[3](S)) { this.slot.goals.push(g[0]); got.push(g); } return got; }
  unlock(z) { if (z && !this.slot.zones.includes(z)) this.slot.zones.push(z); }
  has(z) { return !z || this.slot.stats.boss[BOSS[z][1]] > 0; }
  rank(mode, s) { const L = this.set.scores[mode] ||= []; return s > 0 ? L.filter(x => (mode === 'rush' ? x.t < s : x.s >= s)).length : 99; }
  score(mode, e) { const L = this.set.scores[mode] ||= []; L.push(e); L.sort((a, b) => mode === 'rush' ? a.t - b.t : b.s - a.s); L.length = Math.min(L.length, 10); this.putSet(); }
}
