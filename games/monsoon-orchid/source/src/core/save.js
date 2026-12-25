// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Three save slots, written safely, with the last good copy kept beside each.
const V = 1, KEY = 'monsoon-orchid.', mem = {}; const desk = () => window.desk;
function read(n) { try { if (desk()) return desk().load(n); for (const k of [KEY + n, KEY + n + '.bak']) { const s = localStorage.getItem(k); if (s) try { return JSON.parse(s); } catch { } } } catch { } return mem[n] || null; }
function write(n, d) { mem[n] = d; try { if (desk()) return desk().save(n, d); const k = KEY + n, old = localStorage.getItem(k); if (old) localStorage.setItem(k + '.bak', old); localStorage.setItem(k, JSON.stringify(d)); } catch { } }
export const fresh = () => ({ v: V, diff: 'normal', levels: {}, quests: {}, seen: {}, last: 0, dew: 0, total: 0, played: 0, run: null });
const up = (d) => (d && typeof d === 'object' ? Object.assign(fresh(), d, { v: V }) : null);
export const slots = () => [1, 2, 3].map((i) => up(read('slot' + i))); export const loadSlot = (i) => up(read('slot' + i)) || fresh(); export const saveSlot = (i, d) => write('slot' + i, d); export const eraseSlot = (i) => { if (desk()) desk().erase('slot' + i); else try { localStorage.removeItem(KEY + 'slot' + i); localStorage.removeItem(KEY + 'slot' + i + '.bak'); } catch { } delete mem['slot' + i]; };
export const DEFAULTS = { quality: 'auto', master: 0.9, music: 0.7, sfx: 0.9, ambience: 0.7, shake: 1, hints: true, ghost: true, text: 1, noFlash: false, autoGrab: false, endless: false, speed: 1, gauge: 1, coyote: false, vibrate: true, keys: null, pad: null, window: 'full' };
export const loadSettings = () => Object.assign({}, DEFAULTS, read('settings') || {}); export const saveSettings = (s) => write('settings', s);
