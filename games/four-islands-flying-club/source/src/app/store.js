// Four Islands Flying Club. Produced by Jack Orville Rose Jr. Saves: on the PC through the desktop bridge, or in the browser. Three pilots, each with a backup.
import { MISSIONS } from '../data/missions.js'; import { CRAFT } from '../data/craft.js';
const D = window.desk, K = 'four-islands.';
const get = n => { if (D) return D.load(n); for (const k of [K + n, K + n + '.bak']) try { const v = JSON.parse(localStorage.getItem(k)); if (v) return v; } catch {} return null; };
const put = (n, v) => { if (D) return D.save(n, v); try { const o = localStorage.getItem(K + n); if (o && n !== 'replays' && n !== 'album') localStorage.setItem(K + n + '.bak', o); localStorage.setItem(K + n, JSON.stringify(v)); return true; } catch { return false; } };
export const KEYS = { left: ['ArrowLeft'], right: ['ArrowRight'], down: ['ArrowUp'], up: ['ArrowDown'], rudL: ['KeyA'], rudR: ['KeyD'], thrU: ['KeyW'], thrD: ['KeyS'], boost: ['ShiftLeft'], brake: ['KeyZ'], use: ['KeyR'], view: ['KeyC'], flaps: ['KeyF'], gear: ['KeyG'], trimU: ['BracketRight'], trimD: ['BracketLeft'], map: ['KeyM'], zoom: ['KeyX'], goal: ['KeyH'] };
export const PAD = { boost: 0, use: 2, flaps: 3, trimD: 4, gear: 5, brake: 6, zoom: 7, map: 8, view: 11, rudL: 14, rudR: 15, thrU: 12, thrD: 13 }, STICK = { boost: 0, brake: 1, use: 2, view: 3, flaps: 4, gear: 5, map: 6, zoom: 7 };
const cp = o => JSON.parse(JSON.stringify(o));
const base = () => ({ v: 1, quality: 'auto', autoRes: true, bright: 1, shake: 1, flash: 1, marks: true, master: 0.8, music: 0.65, sfx: 0.9, voice: 1, menu: 0.7, keys: cp(KEYS), pad: cp(PAD), stick: cp(STICK), axT: 2, axR: 3, sens: 1, dead: 0.08, curve: 1.8, invS: false, invM: false, mouse: false, tilt: false, holdB: false, holdZ: false, rumble: true, touch: 1, hud: 'change', units: 'metric', hints: true, subs: 1, scenes: true, speed: 1, cam: 1, mode: 'full', uncap: false, real: false });
export const S = { set: Object.assign(base(), get('settings') || {}), slot: 0, slots: [0, 1, 2].map(i => get('slot' + i)), replays: get('replays') || [], album: get('album') || [] };
for (const k of ['keys', 'pad', 'stick']) S.set[k] = { ...base()[k], ...S.set[k] }; S.slot = Math.min(2, Math.max(0, S.set.slot || 0));
export const fresh = name => ({ v: 1, name: name || 'POPPY', done: {}, time: 0, good: 0, flights: 0, best: 0, dist: 0, seen: {}, stamps: [], diff: 'normal', custom: [], run: null, bill: 0 });
export const me = () => S.slots[S.slot] || (S.slots[S.slot] = fresh());
export const saveSet = () => { S.set.slot = S.slot; put('settings', S.set); }, saveMe = () => put('slot' + S.slot, me()), wipe = i => { S.slots[i] = null; put('slot' + i, null); if (D) D.save('slot' + i, null); };
export const resetSet = () => { S.set = Object.assign(base(), { slot: S.slot }); saveSet(); }, resetKeys = () => { S.set.keys = cp(KEYS); S.set.pad = cp(PAD); S.set.stick = cp(STICK); saveSet(); };
export const saveReplay = r => { S.replays.unshift(r); while (S.replays.length > 3) S.replays.pop(); while (!put('replays', S.replays) && S.replays.length > 1) S.replays.pop(); }, saveAlbum = () => { while (S.album.length > 24) S.album.pop(); while (!put('album', S.album) && S.album.length > 1) S.album.pop(); };
// ---- what is open
export const PLACES = ['ferry', 'mill', 'cont', 'ice', 'rim'], of = p => MISSIONS.filter(m => m.place === p);
export const done = id => !!me().done[id], count = p => of(p).filter(m => done(m.id)).length;
export const placeOpen = p => { const i = PLACES.indexOf(p); return i === 0 || !!me().all || done(of(PLACES[i - 1])[7].id); };
export const open = m => { if (me().all) return true; const L = of(m.place), i = L.indexOf(m); if (!placeOpen(m.place)) return false; if (i === 0 || done(m.id)) return true; if (m.id === 's8') return done('s7'); if (i === 7 || m.id === 's7') return count(m.place) >= 5; return done(L[i - 1].id) || (i > 1 && done(L[i - 2].id)); };
export const owns = c => { const u = CRAFT[c].unlock, m = me(); return !u || !!m.all || (u.m ? done(u.m) : m.time / 3600 >= u.hours && m.good >= u.good); };
export const need = c => { const u = CRAFT[c].unlock, m = me(); if (!u) return ''; if (u.m) return `Fly "${MISSIONS.find(q => q.id === u.m).name}"`; return `${u.hours} hours flown (${(m.time / 3600).toFixed(1)}) and ${u.good} good landings (${m.good})`; };
export const total = () => MISSIONS.filter(m => done(m.id)).length, feathers = () => Object.values(me().done).reduce((a, d) => a + d.f, 0);
