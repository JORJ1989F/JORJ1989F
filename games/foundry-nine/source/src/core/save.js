// Saves. In the Windows app they are files in %APPDATA%\FoundryNine; in a browser they stay in that browser.
// Produced by Jack Orville Rose Jr.
const B = globalThis.foundry; const mem = {};
const K = n => 'foundrynine.' + n;
export const store = {
  app: !!B,
  async load(n) { if (B) return B.load(n); for (const k of [K(n), K(n) + '.bak']) try { const v = JSON.parse(localStorage.getItem(k)); if (v) return v; } catch { } return mem[n] || null; },
  async save(n, d) { mem[n] = d; if (B) return B.save(n, d); try { const old = localStorage.getItem(K(n)); if (old) localStorage.setItem(K(n) + '.bak', old); localStorage.setItem(K(n), JSON.stringify(d)); return true; } catch { return false; } },
  async clear(n) { delete mem[n]; if (B) return B.save(n, null); try { localStorage.removeItem(K(n)); localStorage.removeItem(K(n) + '.bak'); } catch { } },
  async mods() { return B ? B.mods() : []; }, window(m) { B?.window(m); }, quit() { B?.quit(); }, flags(f) { B?.flags(f); }
};
export const DEF = { v: 1, quality: 'auto', scale: 100, win: 'full', fps: 'screen', bright: 100, shake: 100, flash: true, shadows: true, master: 80, music: 70, sfx: 85, voice: 85, menu: 70, speech: true, subs: 'medium', hints: true, markers: true, hit: false, aim: 'auto', fire: 'hold', lock: true, assist: 'normal', oneHand: false, deadzone: 18, sens: 100, invertAim: false, rumble: true, touchSize: 100, leftHanded: false, tapWalk: false, keys: null, pad: null };
export function merge(a, b) { if (b && typeof b === 'object' && !Array.isArray(b)) { for (const k in b) { if (k === '__proto__') continue; if (a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) && typeof b[k] === 'object') merge(a[k], b[k]); else a[k] = b[k]; } } return a; }
