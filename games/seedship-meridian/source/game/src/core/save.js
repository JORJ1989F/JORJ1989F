// Three save slots, autosave and a backup copy. Produced by Jack Orville Rose Jr
import { GOALS, BOSS } from '../data/tables.js';
const VERSION = 1; const app = globalThis.seedship; const mem = {};
const read = async n => { try { if (app) return await app.load(n); const s = localStorage.getItem('seedshipmeridian.' + n) ?? null; if (s) return JSON.parse(s); const b = localStorage.getItem('seedshipmeridian.' + n + '.bak'); return b ? JSON.parse(b) : null; } catch { try { return JSON.parse(localStorage.getItem('seedshipmeridian.' + n + '.bak')); } catch { return mem[n] || null; } } };
const write = async (n, d) => { mem[n] = d; try { if (app) return await app.save(n, d); const k = 'seedshipmeridian.' + n, old = localStorage.getItem(k); if (old) localStorage.setItem(k + '.bak', old); localStorage.setItem(k, JSON.stringify(d)); return true; } catch { return false; } };
export const freshStats = () => ({ kills: 0, bestMult: 1, pods: 0, blooms: 0, oil: 0, pluck: 0, graze: 0, hits: 0, arkHits: 0, pairs: 0, twofer: 0, pairRow: 0, clean: 0, cut: 0, seen: {}, count: {}, boss: {}, neat: 0, dryZones: 0, oneCredit: 0, finish: {}, rush: 0, attack: 0, pasture: 0, loop: 0, best: 0, time: 0, runs: 0 });
export const freshSlot = () => ({ v: VERSION, made: Date.now(), at: Date.now(), stats: freshStats(), goals: [], zones: ['moss'], check: null, load: { mode: 'story', diff: 'normal', arm: 'pip', charm: 'none', players: 1, zone: 'moss' }, seenIntro: false, done: false });
export const SET0 = { v: VERSION, quality: 'auto', music: .8, effects: .85, voices: 1, menus: .7, shake: 1, flash: 1, safe: 0, core: 1, subs: 1, subSize: 1, auto: 1, hints: 1, marks: 1, speed: 1, bright: 1, dim: 1, sens: 1.25, hold: 0, tapLower: 0, oneHand: 0, display: 'full', uncap: 0, keys: null, pad: null, slot: 0, fps: 0, scores: { story: [], endless: [], rush: [], attack: [], pasture: [] }, name: 'OMA' };
function up(d, base) { if (!d) return base(); const b = base(); for (const k in b) if (d[k] === undefined) d[k] = b[k]; if (d.stats) { const s = freshStats(); for (const k in s) if (d.stats[k] === undefined) d.stats[k] = s[k]; } d.v = VERSION; return d; }
export class Save {
  async load() { this.set = up(await read('settings'), () => structuredClone(SET0)); this.slots = await Promise.all([0, 1, 2].map(i => read('slot' + (i + 1)))); this.slots = this.slots.map(s => s && up(s, freshSlot)); if (!this.slots[this.set.slot]) this.slots[this.set.slot] = null; return this; }
  get slot() { return this.slots[this.set.slot] ||= freshSlot(); }
  async put() { this.slot.at = Date.now(); await write('slot' + (this.set.slot + 1), this.slot); await write('autosave', this.slot); }
  async putSet() { await write('settings', this.set); } async wipe(i) { this.slots[i] = null; await write('slot' + (i + 1), null); }
  // adds what is new since the last time, so it can be called as often as we like
  merge(st, extra = {}) { const S = this.slot.stats, was = st._was ||= {}; for (const k of ['kills', 'pods', 'blooms', 'oil', 'pluck', 'graze', 'hits', 'arkHits', 'pairs', 'twofer', 'clean', 'cut', 'neat', 'dryZones']) { S[k] += (st[k] || 0) - (was[k] || 0); was[k] = st[k] || 0; } for (const m of ['count', 'boss']) { const w = was[m] ||= {}; for (const k in st[m]) { S[m][k] = (S[m][k] || 0) + st[m][k] - (w[k] || 0); w[k] = st[m][k]; } } S.bestMult = Math.max(S.bestMult, st.bestMult || 1); S.pairRow = Math.max(S.pairRow, st.pairRow || 0); Object.assign(S.seen, st.seen); for (const k in extra) S[k] = extra[k](S[k]); const got = []; for (const g of GOALS) if (!this.slot.goals.includes(g[0]) && g[3](S)) { this.slot.goals.push(g[0]); got.push(g); } return got; }
  unlock(z) { if (z && !this.slot.zones.includes(z)) this.slot.zones.push(z); }
  has(z) { return !z || this.slot.stats.boss[BOSS[z]] > 0; }
  rank(mode, s) { const L = this.set.scores[mode] ||= []; return s > 0 ? L.filter(x => (mode === 'rush' ? x.t < s : x.s >= s)).length : 99; }
  score(mode, e) { const L = this.set.scores[mode] ||= []; L.push(e); L.sort((a, b) => mode === 'rush' ? a.t - b.t : b.s - a.s); L.length = Math.min(L.length, 10); this.putSet(); }
}
