// Input: keys, mouse, touch and controllers all become the same actions.
// Produced by Jack Orville Rose Jr
import { DEFAULT_KEYS, P2_KEYS, P2_JOIN, DEFAULT_PAD, PAD, TOUCH } from '../data/controls.js';

export class Input {
  constructor(settings) {
    this.s = settings; this.down = new Set(); this.pressed = new Set(); this.device = 'keys'; this.onDevice = () => { }; this.capture = null;
    this.mouse = { x: 0.5, y: 0.5, down: false, moved: 0 }; this.touch = { stick: null, sx: 0, sy: 0, mx: 0, my: 0, fire: false, rev: false, burst: false, drag: null };
    this.padPrev = [{}, {}]; this.padEdge = [{}, {}]; this.padAxis = [[0, 0], [0, 0]]; this.p2 = null; this.menuQ = []; this.rep = { dir: null, t: 0 }; this.anyPress = false; this.joinReq = null;
    addEventListener('keydown', e => {
      if (this.capture) { e.preventDefault(); const c = this.capture; this.capture = null; c({ key: e.code }); return; }
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat) { this.pressed.add(e.code); this.anyPress = true; if (P2_JOIN.includes(e.code)) this.joinReq = 'keys'; } this.down.add(e.code); this.setDevice('keys');
      const m = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', Space: 'ok', NumpadEnter: 'ok', Escape: 'back', Backspace: 'back' }[e.code]; if (m) this.menuQ.push(m);
    });
    addEventListener('keyup', e => this.down.delete(e.code)); addEventListener('blur', () => { this.down.clear(); this.mouse.down = false; this.blurred = true; });
    addEventListener('mousemove', e => { this.mouse.x = e.clientX / innerWidth; this.mouse.y = e.clientY / innerHeight; this.mouse.moved = performance.now(); });
    addEventListener('mousedown', e => { if (e.button === 0) { this.mouse.down = true; this.anyPress = true; this.setDevice(this.s.mouseSteer ? 'mouse' : this.device === 'touch' ? 'keys' : this.device); } });
    addEventListener('mouseup', e => { if (e.button === 0) this.mouse.down = false; }); addEventListener('contextmenu', e => e.preventDefault());
    const T = this.touch, opt = { passive: false };
    addEventListener('touchstart', e => { this.setDevice('touch'); this.anyPress = true; for (const t of e.changedTouches) { if (t.target.closest && t.target.closest('[data-touch],button,.row,.ui-click')) continue; const nx = t.clientX / innerWidth, ny = t.clientY / innerHeight; if (this.s.touchMode === 'drag') { T.drag = { id: t.identifier, x: nx, y: ny }; } else if (nx < 0.5 && !T.stick) { T.stick = t.identifier; T.sx = nx; T.sy = ny; T.mx = T.my = 0; } } if (this.playing) e.preventDefault(); }, opt);
    addEventListener('touchmove', e => { for (const t of e.changedTouches) { const nx = t.clientX / innerWidth, ny = t.clientY / innerHeight; if (T.drag && t.identifier === T.drag.id) { T.drag.x = nx; T.drag.y = ny; } if (t.identifier === T.stick) { const r = TOUCH.stickRadius, a = innerWidth / innerHeight; let dx = (nx - T.sx) / r, dy = (ny - T.sy) / (r * a); const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; T.sx = nx - dx * r; T.sy = ny - dy * r * a; } T.mx = dx; T.my = -dy; } } if (this.playing) e.preventDefault(); }, opt);
    const end = e => { for (const t of e.changedTouches) { if (t.identifier === T.stick) { T.stick = null; T.mx = T.my = 0; } if (T.drag && t.identifier === T.drag.id) T.drag = null; } };
    addEventListener('touchend', end); addEventListener('touchcancel', end);
  }
  setDevice(d) { if (d !== this.device) { this.device = d; this.onDevice(d); } }
  keys(a, set) { const k = (set || this.s.keys || DEFAULT_KEYS)[a] || []; for (const c of k) if (this.down.has(c)) return true; return false; }
  keyPressed(a, set) { const k = (set || this.s.keys || DEFAULT_KEYS)[a] || []; for (const c of k) if (this.pressed.has(c)) return true; return false; }
  poll(dt) {
    const pads = (navigator.getGamepads ? Array.from(navigator.getGamepads()) : []).filter(p => p && p.connected); this.pads = pads; const map = this.s.pad || DEFAULT_PAD;
    for (let i = 0; i < 2; i++) {
      const p = pads[i], prev = this.padPrev[i], edge = this.padEdge[i] = {}; if (!p) { this.padAxis[i] = [0, 0]; this.padPrev[i] = {}; continue; }
      let ax = p.axes[0] || 0, ay = p.axes[1] || 0; if (Math.hypot(ax, ay) < PAD.deadzone) ax = ay = 0; if (p.buttons[12] && p.buttons[12].pressed) ay = -1; if (p.buttons[13] && p.buttons[13].pressed) ay = 1; if (p.buttons[14] && p.buttons[14].pressed) ax = -1; if (p.buttons[15] && p.buttons[15].pressed) ax = 1;
      this.padAxis[i] = [ax, -ay]; const now = {};
      p.buttons.forEach((b, k) => { now[k] = b.pressed || b.value > 0.5; if (now[k] && !prev[k]) { edge[k] = true; this.anyPress = true; if (this.capture) { const c = this.capture; this.capture = null; c({ pad: k }); edge[k] = false; } } });
      this.padPrev[i] = now; if (ax || ay || Object.keys(edge).length) this.setDevice('pad');
      // menu navigation from the pad
      const dir = ay < -0.5 ? 'up' : ay > 0.5 ? 'down' : ax < -0.5 ? 'left' : ax > 0.5 ? 'right' : null;
      if (i === 0 || (this.p2 && this.p2.pad === i)) { if (dir !== this.rep.dir) { this.rep.dir = dir; this.rep.t = PAD.menuFirst; if (dir) this.menuQ.push(dir); } else if (dir) { this.rep.t -= dt; if (this.rep.t <= 0) { this.rep.t = PAD.menuRepeat; this.menuQ.push(dir); } } if (edge[0]) this.menuQ.push('ok'); if (edge[1]) this.menuQ.push('back'); if (edge[map.pause]) this.menuQ.push('pause'); }
      if (i === 1 && edge[PAD.join]) this.joinReq = 'pad1'; if (i === 0 && edge[PAD.handOver]) this.joinReq = 'pad0';
    }
  }
  // returns the play input for each player; edges (reverse, burst) are true for one call only
  frame(nPlayers, aim) {
    const map = this.s.pad || DEFAULT_PAD, out = [];
    for (let i = 0; i < nPlayers; i++) {
      const o = { mx: 0, my: 0, fire: false, rev: false, burst: false, autoTurn: this.s.autoTurn !== false, pause: false };
      const useKeys = i === 0 || (this.p2 && this.p2.dev === 'keys'), set = i === 0 ? (this.p2 && this.p2.dev === 'keys' ? this.strip() : null) : P2_KEYS, padI = i === 0 ? (this.p2 && this.p2.pad === 0 ? -1 : 0) : (this.p2 ? this.p2.pad : -1);
      if (useKeys) { o.mx = (this.keys('right', set) ? 1 : 0) - (this.keys('left', set) ? 1 : 0); o.my = (this.keys('up', set) ? 1 : 0) - (this.keys('down', set) ? 1 : 0); o.fire = this.keys('fire', set); o.rev = this.keyPressed('reverse', set); o.burst = this.keyPressed('burst', set); o.pause = this.keyPressed('pause', set); }
      if (padI >= 0 && this.pads && this.pads[padI]) { const a = this.padAxis[padI], e = this.padEdge[padI], h = this.padPrev[padI]; if (a[0] || a[1]) { o.mx = a[0]; o.my = a[1]; } o.fire = o.fire || !!h[map.fire] || !!h[7]; o.rev = o.rev || !!e[map.reverse]; o.burst = o.burst || !!e[map.burst]; o.pause = o.pause || !!e[map.pause]; }
      if (i === 0) {
        const T = this.touch;
        if (this.device === 'touch') { if (T.drag && aim) { const d = aim(T.drag.x, T.drag.y); o.mx = d[0]; o.my = d[1]; o.fire = true; } else { o.mx = T.mx; o.my = T.my; } o.fire = o.fire || T.fire; o.rev = o.rev || T.rev; o.burst = o.burst || T.burst; T.rev = T.burst = false; }
        if (this.s.mouseSteer && this.device === 'mouse' && aim && !o.mx && !o.my) { const d = aim(this.mouse.x, this.mouse.y); o.mx = d[0]; o.my = d[1]; }
        if (this.mouse.down && this.device !== 'touch') o.fire = true;
      }
      out.push(o);
    }
    return out;
  }
  strip() { const k = this.s.keys || DEFAULT_KEYS, o = {}; for (const a in k) o[a] = k[a].filter(c => !c.startsWith('Arrow')); return o; }
  endFrame() { this.pressed.clear(); this.anyPress = false; this.joinReq = null; }
  menu() { const q = this.menuQ; this.menuQ = []; return q; }
  rumble(i, strong = 0.5, ms = 120) { if (this.s.vibration === false) return; const padI = i === 0 ? 0 : (this.p2 ? this.p2.pad : -1), p = this.pads && this.pads[padI]; try { if (p && p.vibrationActuator) p.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: strong * 0.6 }); else if (i === 0 && this.device === 'touch' && navigator.vibrate) navigator.vibrate(Math.min(40, ms / 3)); } catch (e) { } }
}
