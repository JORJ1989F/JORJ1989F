// Keys, mouse, controllers and touch all become the same few actions. Produced by Jack Orville Rose Jr.
export const KEYS = { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], fire: ['KeyJ', 'Mouse0'], dodge: ['Space', 'KeyK'], map: ['Tab', 'KeyM'], pause: ['Escape', 'KeyP'] };
export const KEYS2 = { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], fire: ['Period', 'Numpad0'], dodge: ['Slash', 'NumpadDecimal'] };
export const PAD = { fire: [0, 7], dodge: [1, 5], map: [8], pause: [9] };
export const ACT = { up: 'Walk up', down: 'Walk down', left: 'Walk left', right: 'Walk right', fire: 'Fire', dodge: 'Dodge roll', map: 'Map and bag', pause: 'Pause' };
const NICE = { Mouse0: 'Left click', Mouse2: 'Right click', Mouse1: 'Middle click', Space: 'Space', Escape: 'Esc', ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', Period: '.', Slash: '/', Comma: ',', Tab: 'Tab', Enter: 'Enter', ShiftLeft: 'Shift', ControlLeft: 'Ctrl' };
export const keyName = c => NICE[c] || c.replace(/^Key|^Digit/, '').replace('Numpad', 'Num ');
export const padName = b => ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'L3', 'R3', 'Up', 'Down', 'Left', 'Right'][b] || 'Button ' + b;
export class Input {
  constructor(cv, set) {
    this.cv = cv; this.set = set; this.down = new Set(); this.hit = new Set(); this.device = matchMedia('(pointer:coarse)').matches ? 'touch' : 'keys'; this.mouse = { x: 0, y: 0, t: -9 }; this.padPrev = {}; this.onDevice = () => { }; this.toggle = [false, false]; this.rebind = null; this.touch = { sx: 0, sy: 0, id: null, x: 0, y: 0, fire: false, dodge: false, tap: null };
    addEventListener('keydown', e => { if (this.rebind) { e.preventDefault(); e.stopPropagation(); const f = this.rebind; this.rebind = null; f({ key: e.code }); return; } if (e.target.tagName === 'INPUT') return; if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); this.dev('keys'); if (!e.repeat) { this.down.add(e.code); this.hit.add(e.code); } this.onKey?.(e); });
    addEventListener('keyup', e => this.down.delete(e.code)); addEventListener('blur', () => { this.down.clear(); this.toggle = [false, false]; this.onBlur?.(); });
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 0) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.t = performance.now(); this.dev('keys'); } } });
    addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { if (this.rebind) { const f = this.rebind; this.rebind = null; e.preventDefault(); e.stopPropagation(); f({ key: 'Mouse' + e.button }); return; } this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.t = performance.now(); if (e.target === cv) { this.down.add('Mouse' + e.button); this.hit.add('Mouse' + e.button); } } else this.dev('touch'); }, true);
    addEventListener('pointerup', e => { if (e.pointerType === 'mouse') this.down.delete('Mouse' + e.button); }); addEventListener('contextmenu', e => e.preventDefault());
  }
  dev(d) { if (d !== this.device) { this.device = d; this.onDevice(d); } }
  keys(i = 0, coop = false) { return i ? KEYS2 : { ...(coop ? { ...KEYS, up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'] } : KEYS), ...(this.set.keys || {}) }; }
  pads() { return [...(navigator.getGamepads?.() || [])].filter(p => p && p.connected && p.mapping !== undefined && p.axes.length >= 2); }
  btn(p, b) { const q = p.buttons[b]; return q ? q.pressed || q.value > .4 : false; }
  padEdge(p, b) { const k = p.index + ':' + b, on = this.btn(p, b), was = this.padPrev[k]; this.padNow ||= {}; this.padNow[k] = on; return on && !was; }
  endFrame() { const s = {}; for (const p of this.pads()) for (let b = 0; b < p.buttons.length; b++) s[p.index + ':' + b] = this.btn(p, b); this.padPrev = s; this.hit.clear(); this.touch.dodge = false; }
  // one player's controls. project turns a screen point into a floor point
  read(i, n, pl, project) {
    const S = this.set, coop = n > 1, K = this.keys(i, coop), on = a => (K[a] || []).some(k => this.down.has(k)), hit = a => (K[a] || []).some(k => this.hit.has(k)); let mx = (on('right') ? 1 : 0) - (on('left') ? 1 : 0), mz = (on('down') ? 1 : 0) - (on('up') ? 1 : 0), fire = on('fire'), dodge = hit('dodge'), aim = null; if (i === 0 && this.hit.has('Mouse2')) dodge = true;
    const pads = this.pads(), pad = coop ? (pads.length > 1 ? pads[i] : i === 1 ? pads[0] : null) : pads[0]; if (pad) { const P = { ...PAD, ...(S.pad || {}) }, dz = S.deadzone / 100; let ax = pad.axes[0], ay = pad.axes[1], l = Math.hypot(ax, ay); if (l > dz) { const k = Math.min(1, (l - dz) / (1 - dz) * 1.15) / l; mx = ax * k; mz = ay * k; if (!coop) this.dev('pad'); } const d = b => pad.buttons[b]?.pressed; if (d(12)) mz = -1; if (d(13)) mz = 1; if (d(14)) mx = -1; if (d(15)) mx = 1; if (pad.buttons.some(b => b.pressed) && !coop) this.dev('pad'); if (P.fire.some(b => this.btn(pad, b))) fire = true; if (P.dodge.some(b => this.padEdge(pad, b))) dodge = true; const rx = pad.axes[2] || 0, ry = (pad.axes[3] || 0) * (S.invertAim ? -1 : 1); if (Math.hypot(rx, ry) > Math.max(.3, dz) && S.aim !== 'facing') { aim = Math.atan2(ry, rx); if (S.aim === 'twin') fire = true; } }
    if (i === 0 && !coop || i === 0 && this.device === 'touch') { const t = this.touch; if (t.id !== null) { const l = Math.hypot(t.x, t.y); if (l > .16) { const a = Math.round(Math.atan2(t.y, t.x) / .7854) * .7854, k = Math.min(1, l * 1.3); mx = Math.cos(a) * k; mz = Math.sin(a) * k; } t.tap = null; } if (t.fire) fire = true; if (t.dodge) dodge = true; }
    if (i === 0 && this.device === 'keys' && S.aim !== 'facing' && pl) { const mb = this.down.has('Mouse0'), recent = performance.now() - this.mouse.t < 1600; if (mb || (S.aim === 'twin') || (recent && this.mouseAim)) { const p = project(this.mouse.x, this.mouse.y); if (p) aim = Math.atan2(p.z - pl.z, p.x - pl.x); } if (this.hit.has('Mouse0')) this.mouseAim = true; if (this.hit.has('KeyJ')) this.mouseAim = false; }
    if (S.fire === 'toggle') { const now = fire; if (now && !this['fw' + i]) this.toggle[i] = !this.toggle[i]; this['fw' + i] = now; fire = this.toggle[i]; } if (S.fire === 'auto' || S.oneHand) fire = true;
    return { mx, mz, fire, dodge, aim, lock: S.lock && S.fire === 'hold' && !S.oneHand };
  }
  pressed(a) { const K = this.keys(0), P = { ...PAD, ...(this.set.pad || {}) }; return (K[a] || []).some(k => this.hit.has(k)) || this.pads().some(p => (P[a] || []).some(b => this.padEdge(p, b))); }
  rumble(s, w, ms) { if (!this.set.rumble) return; for (const p of this.pads()) p.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: s, weakMagnitude: w }).catch?.(() => { }); if (this.device === 'touch') navigator.vibrate?.(Math.min(60, ms * .5)); }
}
