// Volcano Resort. Produced by Jack Orville Rose Jr
// Three save slots, written safely, with the last good copy kept beside each.
const V = 1, KEY = 'volcano-resort.', mem = {}; const desk = () => window.desk;
function read(n) { try { if (desk()) return desk().load(n); for (const k of [KEY + n, KEY + n + '.bak']) { const s = localStorage.getItem(k); if (s) try { return JSON.parse(s); } catch { } } } catch { } return mem[n] || null; }
// Returns false when the save could not be kept, so the game can say so.
const lite = (s) => { try { const d = JSON.parse(s); for (const k in d.levels || {}) delete d.levels[k].track; return JSON.stringify(d); } catch { return s; } };
function write(n, d) { mem[n] = d; try { if (desk()) return desk().save(n, d) !== false; const k = KEY + n, old = localStorage.getItem(k), now = JSON.stringify(d); try { if (old) localStorage.setItem(k + '.bak', lite(old)); localStorage.setItem(k, now); } catch { localStorage.removeItem(k + '.bak'); try { localStorage.setItem(k, now); } catch { localStorage.setItem(k, lite(now)); } } return true; } catch { return false; } }
// A ghost run is kept as small steps, one letter each, so a whole save stays small.
export const packRun = (a) => { let s = ''; const q = [0, 0, 0, 0]; for (let i = 0; i < a.length; i++) { const d = Math.max(-20000, Math.min(20000, a[i] - q[i & 3])); q[i & 3] += d; s += String.fromCharCode(d + 20480); } return s; };
export const openRun = (s) => { if (typeof s !== 'string') return []; const q = [0, 0, 0, 0], a = []; for (let i = 0; i < s.length; i++) a.push(q[i & 3] += s.charCodeAt(i) - 20480); return a; };
export const fresh = () => ({ v: V, diff: 'normal', levels: {}, seen: {}, last: 0, played: 0, time: 0, end: null, who: 0 });
const up = (d) => (d && typeof d === 'object' ? Object.assign(fresh(), d, { v: V }) : null);
export const slots = () => [1, 2, 3].map((i) => up(read('slot' + i))); export const loadSlot = (i) => up(read('slot' + i)) || fresh(); export const saveSlot = (i, d) => write('slot' + i, d); export const eraseSlot = (i) => { if (desk()) desk().erase('slot' + i); else try { localStorage.removeItem(KEY + 'slot' + i); localStorage.removeItem(KEY + 'slot' + i + '.bak'); } catch { } delete mem['slot' + i]; };
export const DEFAULTS = { quality: 'auto', fps: 0, master: 0.9, music: 0.7, sfx: 0.9, ambience: 0.7, menu: 0.8, shake: 1, text: 1, noFlash: false, sens: 1, invert: false, autocam: true, fov: 0, togAim: false, togCrouch: false, one: false, vibrate: true, hints: true, marks: true, ghost: true, kind: false, half: false, safe: false, speed: 1, keys: null, pad: null, window: 'full' };
export const loadSettings = () => Object.assign({}, DEFAULTS, read('settings') || {}); export const saveSettings = (s) => write('settings', s);
