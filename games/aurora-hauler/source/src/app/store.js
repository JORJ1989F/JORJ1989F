// Aurora Hauler. Produced by Jack Orville Rose Jr. Saves: on the PC through the desktop bridge, in a browser in its own storage. Always keeps one good spare.
const D = window.desk, K = 'aurora-hauler.', mem = {};
export const load = n => { if (D) return D.load(n); for (const s of ['', '.bak']) try { const v = JSON.parse(localStorage.getItem(K + n + s)); if (v) return v; } catch { } return mem[n] || null; };
export const save = (n, v) => { mem[n] = v; if (D) return D.save(n, v); try { const o = localStorage.getItem(K + n); if (o) localStorage.setItem(K + n + '.bak', o); localStorage.setItem(K + n, JSON.stringify(v)); return true; } catch { return false; } };
export const SET0 = { v: 1, music: 0.7, fx: 0.8, voice: 0.9, menu: 0.6, quality: 'auto', shake: 1, flash: 1, hints: 1, subs: 1, big: 0, speed: 1, hull: 0, never: 0, auto: 0, mode: 'full', uncap: 0, haptic: 1, side: 0, slot: 0, diff: 'normal', keys: null, pad: null };
export const SLOT0 = () => ({ v: 1, far: 0, farX: 0, stars: {}, mittens: [], secrets: [], goals: {}, done: 0, doneX: 0, bosses: [], best: {}, time: 0, hauls: 0, rover: 'six', tool: 'twin', paint: 0, run: null, tally: { kills: 0, gold: 0, craters: 0, crashes: 0, chain: 0 } });
export const fix = (o, base) => ({ ...base, ...(o || {}) });
