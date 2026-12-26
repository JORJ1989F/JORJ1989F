// Shardfolk: keyboard, controllers and touch. Produced by Jack Orville Rose Jr.
import { clamp } from './engine.js';
const K = {}; const tapped = new Set();
const typing = e => /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
addEventListener('keydown', e => { if (typing(e)) return; if (/^(Arrow|Space|Tab)/.test(e.code) || e.code === 'Slash') e.preventDefault(); if (!e.repeat) { K[e.code] = 1; tapped.add(e.code); } });
addEventListener('keyup', e => { K[e.code] = 0; }); addEventListener('blur', () => { for (const k in K) K[k] = 0; });
export const key = c => !!K[c];
// layouts: x, y, a attack or item, b special or flip, c brace or drift, j jump, s shine, back look back, st pause
const L1 = { l: ['KeyA'], r: ['KeyD'], u: ['KeyW'], d: ['KeyS'], a: ['KeyJ'], b: ['KeyK'], c: ['KeyL', 'ShiftLeft'], j: ['Space'], s: ['KeyI'], back: ['KeyQ'], e: ['KeyE'], f: ['KeyF'], st: ['Escape', 'KeyP'] };
const L2 = { l: ['ArrowLeft'], r: ['ArrowRight'], u: ['ArrowUp'], d: ['ArrowDown'], a: ['Comma', 'Numpad1'], b: ['Period', 'Numpad2'], c: ['Slash', 'Numpad3'], j: ['ShiftRight', 'Numpad0'], s: ['KeyM', 'Numpad5'], back: ['Numpad7'], e: ['Enter'], f: ['Numpad4'], st: [] };
export const touch = { x: 0, y: 0, a: 0, b: 0, c: 0, j: 0, s: 0, on: false };
const any = (a) => a.some(k => K[k]) ? 1 : 0;
const kb = L => ({ x: any(L.r) - any(L.l), y: any(L.u) - any(L.d), a: any(L.a), b: any(L.b), c: any(L.c), j: any(L.j), s: any(L.s), back: any(L.back), e: any(L.e), f: any(L.f), st: any(L.st), gas: any(L.u), brake: any(L.d), drift: any(L.c) || any(L.j), item: any(L.a) || any(L.e), flip: any(L.b) || any(L.f), look: any(L.back) });
const dz = v => Math.abs(v) < .22 ? 0 : clamp((Math.abs(v) - .22) / .7) * Math.sign(v);
const pad = g => { const b = i => g.buttons[i]?.pressed ? 1 : 0; return { x: clamp(dz(g.axes[0] || 0) + b(15) - b(14), -1, 1), y: clamp(-dz(g.axes[1] || 0) + b(12) - b(13), -1, 1), a: b(2), b: b(1), c: b(5) || b(4), j: b(0) || b(3), s: b(6) || b(7), back: b(3), e: b(4) || b(2), f: b(1), st: b(9), gas: b(0) || b(7), brake: b(6), drift: b(5) || b(4), item: b(2), flip: b(1), look: b(3) }; };
export const pads = () => [...(navigator.getGamepads?.() || [])].filter(g => g && g.connected && g.buttons.length > 7);
const merge = (a, b) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] || 0, y = b[k] || 0; o[k] = Math.abs(x) > Math.abs(y) ? x : y; } return o; };
const prev = [{}, {}, {}, {}];
// players share the devices: the first controller goes to player 1 when alone, or to player 2 when two people share a keyboard
export let solo = true, people = 1; export const setPeople = v => { people = v; solo = v === 1; };
export function read(n = 4) { const P = pads(), out = []; for (let i = 0; i < n; i++) { let s; if (solo && i === 0) { s = merge(kb(L1), kb(L2)); if (touch.on) s = merge(s, touch); if (P[0]) s = merge(s, pad(P[0])); } else if (solo) s = blank(); else { s = i === 0 ? kb(L1) : i === 1 ? kb(L2) : kb({ ...L1, l: [], r: [], u: [], d: [], a: [], b: [], c: [], j: [], s: [], back: [], e: [], f: [], st: [] }); const g = P.length >= people ? P[i] : i > 0 ? P[i - 1] : null; if (g) s = merge(s, pad(g)); if (i === 0 && touch.on) s = merge(s, touch); }
    const p = prev[i], h = {}; for (const k of ['a', 'b', 'c', 'j', 's', 'st', 'e', 'f', 'back', 'gas', 'drift', 'item', 'flip']) h[k] = s[k] && !p[k] ? 1 : 0; h.up = s.y > .55 && !(p.y > .55) ? 1 : 0; h.dn = s.y < -.55 && !(p.y < -.55) ? 1 : 0; s.hit = h; prev[i] = s; out.push(s); } tapped.clear(); return out; }
export function blank() { return { x: 0, y: 0, a: 0, b: 0, c: 0, j: 0, s: 0, hit: {} }; }
// menu movement from any device
let rep = 0, last = ''; export function menu(t) { const s = pads().map(pad).reduce(merge, {}); const d = s.y > .5 ? 'up' : s.y < -.5 ? 'down' : s.x < -.5 ? 'left' : s.x > .5 ? 'right' : ''; let out = ''; if (d && (d !== last || t > rep)) { out = d; rep = t + (d !== last ? .38 : .11); } last = d; return out; }
let mp = {}; export function menuPad() { const s = pads().map(pad).reduce(merge, {}); const g = pads()[0]; const o = { ok: s.j && !mp.j, back: s.b && !mp.b, st: s.st && !mp.st }; mp = s; return g ? o : {}; }
