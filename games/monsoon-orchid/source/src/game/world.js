// Monsoon Orchid. Produced by Jack Orville Rose Jr
// The whole game world as plain numbers: no graphics, no clock, no chance. Same input gives the same run.
import { T, DIFF, POINTS } from '../data/tuning.js';
import { FOES, foeInit } from './foes.js';
import { bossInit, bossStep } from './bosses.js';

export const DT = 1 / 120;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const topOf = (s, x) => s.yl === s.yr ? s.yl : s.yl + (s.yr - s.yl) * clamp((x - s.x0) / (s.x1 - s.x0), 0, 1);
export const NOINPUT = { x: 0, y: 0, jump: false, grab: false };

export class World {
  constructor(L, opt = {}) {
    this.L = L; this.opt = opt; this.diffName = opt.diff || 'normal'; this.D = DIFF[this.diffName];
    this.assist = Object.assign({ autoGrab: false, endless: false, gauge: 1, coyote: 0 }, opt.assist);
    this.t = 0; this.events = []; this.state = 'play'; this.seed = 7;
    this.limit = opt.limit ?? L.par * 3.2 * this.D.gauge / (this.assist.gauge || 1);
    this.used = 0; // seconds on the rain gauge
    this.score = 0; this.dew = opt.dew || 0; this.hits = 0; this.downs = 0; this.combo = 0;
    this.got = { orchids: [0, 0, 0], quest: 0, foes: 0, dew: 0 };
    // spatial index for ground
    this.bin = new Map();
    L.solids.forEach((s) => { s.gone = 0; for (let k = Math.floor(s.x0 / 6); k <= Math.floor(s.x1 / 6); k++) { if (!this.bin.has(k)) this.bin.set(k, []); this.bin.get(k).push(s); } });
    this.movers = L.movers.map((m) => ({ ...m, dx: 0, dy: 0, on: 1, tm: 0, st: 0, x0: m.x, y0: m.y }));
    this.vines = L.vines.map((v) => ({ ...v, th: 0, om: 0, held: 0, phase: v.x * 0.7 }));
    this.items = L.items.map((i) => ({ ...i, on: 1 }));
    this.drops = L.drops.map((d) => ({ ...d, st: 0, tm: 0, cy: d.y, vy: 0 }));
    this.bolts = L.bolts.map((b) => ({ ...b, st: 0 }));
    this.foes = L.foes.map((f) => foeInit(f, this));
    this.springs = L.springs.map((s) => ({ ...s, sq: 0 }));
    this.glow = L.glows.map((g) => ({ ...g, lit: 0 }));
    this.shots = [];
    this.check = 0; this.boss = null; this.chase = null; this.chaseOn = 0;
    this.water = -30; this.wind = 0; this.slow = 0;
    const a = opt.at ?? 0;
    this.p = { x: L.start.x, y: L.start.y, vx: 0, vy: 0, f: 1, st: 'move', g: null, on: 1, coy: 0, jb: 0, gb: 0, duck: 0, sl: 0, jumping: 0, vine: -1, s: 0, lock: -1, lockT: 0, inv: 0, ticks: opt.ticks ?? this.D.ticks, down: 0, run: 0, land: 0, air: 0, pinned: 0, sticky: 0, pushX: 0, look: 0 };
    this.maxTicks = Math.max(this.p.ticks, this.D.ticks);
    if (a) { this.check = Math.floor(a / this.D.check) * this.D.check; const c = L.checks[Math.min(a, L.checks.length - 1)]; this.p.x = c.x; this.p.y = c.y; this.p.inv = T.inv; }
    this.safe = { x: this.p.x, y: this.p.y };
    this.prev = { jump: false, grab: false };
    this.cam = { x: this.p.x + 2, y: this.p.y + T.camUp, d: T.camDist, gy: this.p.y };
    this.aspect = opt.aspect || 16 / 9;
    if (L.boss) bossInit(this);
  }
  ev(t, d) { this.events.push(Object.assign({ t, x: this.p.x, y: this.p.y }, d)); }
  rnd() { this.seed = (this.seed * 1103515245 + 12345) & 0x7fffffff; return this.seed / 0x7fffffff; }
  near(x0, x1) { const out = []; for (let k = Math.floor(x0 / 6); k <= Math.floor(x1 / 6); k++) { const b = this.bin.get(k); if (b) for (const s of b) if (s.x1 >= x0 && s.x0 <= x1 && !out.includes(s)) out.push(s); } return out; }
  groundAt(x, y, reach = 30) { let r = -99; for (const s of this.near(x - 0.1, x + 0.1)) { if (s.gone) continue; const t = topOf(s, x); if (t <= y + 0.4 && t > r && t > y - reach) r = t; } return r; }
  wallAt(x, y, h = 0.6) { for (const s of this.near(x - 0.05, x + 0.05)) if (!s.one && !s.gone && x > s.x0 && x < s.x1 && topOf(s, x) > y + 0.3 && s.b < y + h) return true; return false; }

  step(inp = NOINPUT) {
    const dt = DT, p = this.p, L = this.L;
    this.t += dt;
    if (this.state !== 'play') { this.stepWorld(dt, false); this.stepCam(dt); return; }
    const hitJump = inp.jump && !this.prev.jump, hitGrab = inp.grab && !this.prev.grab;
    this.prev.jump = inp.jump; this.prev.grab = inp.grab;
    p.jb = hitJump ? T.buffer : Math.max(0, p.jb - dt);
    p.gb = hitGrab ? T.grabBuffer : Math.max(0, p.gb - dt);
    p.inv = Math.max(0, p.inv - dt); p.lockT = Math.max(0, p.lockT - dt); p.land = Math.max(0, p.land - dt);
    p.pinned = Math.max(0, p.pinned - dt); p.sticky = Math.max(0, p.sticky - dt);
    this.used += dt;
    this.stepWorld(dt, true);
    if (p.down > 0) { p.down -= dt; if (p.down <= 0) this.back(); }
    else if (p.st === 'vine') this.stepVine(inp, dt, hitGrab);
    else this.stepMove(inp, dt);
    if (p.down <= 0) this.touch(inp, dt);
    this.stepCam(dt);
    // goal
    if (L.goal && p.x > L.goal.x - 0.5 && p.on && p.down <= 0) this.finish();
  }

  finish() {
    this.state = 'clear'; const left = Math.max(0, this.limit - this.used);
    this.timeBonus = Math.round(left) * POINTS.second; this.score += POINTS.clear + this.timeBonus; this.ev('clear');
  }

  // ---- hero on foot and in the air
  stepMove(inp, dt) {
    const p = this.p, D = this.D, w = T.w / 2;
    let ix = p.pinned > 0 ? 0 : clamp(inp.x, -1, 1); if (Math.abs(ix) < 0.25) ix = 0; else ix = Math.sign(ix) * Math.min(1, 0.35 + 0.65 * Math.abs(ix));
    const wantDuck = inp.y < -0.5 && p.on && p.pinned <= 0;
    const head = this.headroom();
    const duck = wantDuck || (p.duck && !head);
    if (duck && !p.duck) { p.sl = Math.abs(p.vx) > 4 ? T.slide : 0; this.ev('duck', { slide: p.sl > 0 }); }
    p.duck = duck ? 1 : 0; p.sl = duck ? Math.max(0, p.sl - dt) : 0;
    const h = p.duck ? T.duckH : T.h;
    // speed
    let max = T.run * (p.sticky > 0 ? 0.5 : 1), flow = 0, up = 0;
    if (p.duck) max = p.sl > 0 ? T.run * (0.55 + p.sl) : T.duckSpeed;
    this.wind = 0;
    for (const z of this.L.zones) if (p.x > z.x0 && p.x < z.x1 && p.y > z.y0 - 0.1 && p.y < z.y1) {
      if (z.t === 'flow' && p.on) flow = z.f;
      if (z.t === 'wind') this.wind += this.gust(z);
      if (z.t === 'up' && !p.on && (inp.jump || p.vy < -5)) { up = 1; p.vy += ((inp.jump ? 8 : -5) - p.vy) * Math.min(1, dt * 7); p.jumping = 0; if (!p.lift) this.ev('lift'); p.lift = 1; }
    }
    if (this.pushWind) this.wind += this.pushWind;
    const target = ix * max + (p.on ? flow : 0) + this.wind * (p.on ? 0.12 : 0.22);
    let rate;
    if (p.on) rate = (ix && Math.sign(ix) === Math.sign(p.vx || ix)) ? T.run / T.runUp : T.run / T.stop;
    else rate = ix ? T.run / T.airTurn : T.run / T.airDrag;
    if (p.duck && p.sl > 0) rate = 26;
    // keep swing and spring speed in the air instead of clipping it
    if (!p.on && Math.abs(p.vx) > Math.abs(target) && Math.sign(p.vx) === Math.sign(target || p.vx) && ix) rate = 5;
    p.vx += clamp(target - p.vx, -rate * dt, rate * dt);
    if (ix) p.f = Math.sign(ix);
    // jump
    p.coy = p.on ? (D.coyote + this.assist.coyote) : Math.max(0, p.coy - dt);
    if (p.jb > 0 && p.coy > 0 && p.pinned <= 0 && (!p.duck || head)) {
      p.vy = T.v0 * (p.sticky > 0 ? 0.8 : 1); if (p.g && p.g.dy > 0) p.vy += Math.min(4, p.g.dy / dt); p.on = 0; p.g = null; p.jb = 0; p.coy = 0; p.jumping = 1; p.duck = 0; this.ev('jump');
    }
    // gravity
    if (!p.on && up) p.air += dt;
    else if (!p.on) {
      let g = p.vy > 0 ? T.g : T.fallG; if (p.jumping && p.vy > 0 && !inp.jump) g *= T.cut;
      p.vy = Math.max(-T.maxFall, p.vy - g * dt); p.air += dt;
    } else p.air = 0;
    if (p.vy <= 0) p.jumping = 0;
    // sideways
    let nx = p.x + p.vx * dt; const dir = Math.sign(p.vx);
    if (dir) for (const s of this.near(Math.min(p.x, nx) - w, Math.max(p.x, nx) + w)) {
      if (s.one || s.gone) continue;
      const edge = nx + dir * w; if (edge <= s.x0 || edge >= s.x1 + (dir < 0 ? 0 : 99) || nx - w >= s.x1 || nx + w <= s.x0) continue;
      const top = topOf(s, clamp(edge, s.x0, s.x1)); if (top <= p.y + (p.on ? T.step : 0.02) || s.b >= p.y + h) continue;
      const wasOut = dir > 0 ? p.x + w <= s.x0 + 0.02 : p.x - w >= s.x1 - 0.02; if (!wasOut) continue;
      if (!p.on && ix && top - p.y < T.lip && p.vy < 6 && this.clearAt(edge, top)) { p.y = top; p.vy = 0; p.on = 1; p.g = s; continue; } // catch the lip
      nx = dir > 0 ? s.x0 - w : s.x1 + w; p.vx = 0;
    }
    p.x = nx; p.run = Math.abs(p.vx);
    // up and down
    const was = p.on, oy = p.y; let ny = p.y + p.vy * dt;
    if (p.vy > 0) {
      for (const s of this.near(p.x - w, p.x + w)) {
        if (s.one || s.gone || p.x + w - 0.03 <= s.x0 || p.x - w + 0.03 >= s.x1) continue;
        if (s.b >= oy + h - 0.05 && s.b < ny + h) {
          const l = s.x0 - (p.x - w), r = (p.x + w) - s.x1; // slide round a corner instead of bumping it
          if (p.x + w - s.x0 < T.nudge && l > 0) { p.x = s.x0 - w - 0.01; continue; }
          if (s.x1 - (p.x - w) < T.nudge && r > 0) { p.x = s.x1 + w + 0.01; continue; }
          ny = s.b - h; p.vy = 0; p.jumping = 0; this.ev('bonk');
        }
      }
      p.y = ny; p.on = 0; p.g = null;
    } else {
      let best = -99, g = null;
      const reachDown = was ? 0.4 : 0;
      for (const s of this.near(p.x - w, p.x + w)) {
        if (s.gone || p.x + w - 0.02 <= s.x0 || p.x - w + 0.02 >= s.x1) continue;
        if (s.one && inp.y < -0.5 && inp.jump) continue;
        const t = topOf(s, clamp(p.x, s.x0, s.x1));
        if (t > best && t <= oy + (was ? T.step : 0.03) && t >= ny - reachDown) { best = t; g = s; }
      }
      for (const m of this.movers) {
        if (!m.on || p.x + w - 0.02 <= m.x || p.x - w + 0.02 >= m.x + m.w) continue;
        const t = m.y; if (t > best && t <= oy + (was ? T.step : 0.03) + Math.max(0, m.dy) + 0.02 && t >= ny - reachDown - Math.max(0, -m.dy)) { best = t; g = m; }
      }
      if (g) {
        if (!was) { const f = -p.vy; if (f > 3) { p.land = 0.14; this.ev('land', { hard: f > 17, mat: g.t || g.kind }); } this.combo = 0; }
        p.y = best; p.vy = 0; p.on = 1; p.g = g; p.lift = 0;
        if (g.t === 'crumble' && !g.st) { g.st = 1; g.tm = 0; this.ev('crack', { x: g.x + g.w / 2, y: g.y }); }
      } else { p.y = ny; p.on = 0; p.g = null; if (was) p.vy = Math.min(p.vy, -0.5); }
    }
    // remember firm ground
    if (p.on && p.g && !p.g.t && (p.g.kind === 'ground' || p.g.kind === 'block') && p.x > p.g.x0 + 0.8 && p.x < p.g.x1 - 0.8 && !this.danger(p.x, p.y)) this.safe = { x: p.x, y: p.y };
    // grab
    const want = p.gb > 0 || inp.grab || (this.assist.autoGrab && !p.on);
    if (want && p.pinned <= 0) this.tryGrab(inp);
  }
  headroom() { const p = this.p, w = T.w / 2; for (const s of this.near(p.x - w, p.x + w)) if (!s.one && !s.gone && s.x0 < p.x + w - 0.02 && s.x1 > p.x - w + 0.02 && s.b > p.y + 0.5 && s.b < p.y + T.h) return false; return true; }
  clearAt(x, y) { for (const s of this.near(x - 0.2, x + 0.2)) if (!s.one && !s.gone && x > s.x0 && x < s.x1 && s.b < y + T.h && topOf(s, x) > y + 0.05) return false; return true; }
  danger(x, y) {
    if (y < this.water + 0.6) return true;
    for (const t of this.L.thorns) if (Math.abs(t.y - y) < 1 && x > t.x0 - 0.8 && x < t.x1 + 0.8) return true;
    for (const z of this.L.zones) if (z.t === 'tide' && x > z.x0 - 0.5 && x < z.x1 + 0.5 && y < z.y1 && y > z.y0 - 2) return true;
    for (const b of this.bolts) if (Math.abs(b.x - x) < 1.4) return true;
    return false;
  }
  gust(z) { const u = ((this.t + (z.x0 * 0.05)) % z.per) / z.per; const k = u < z.duty ? Math.sin(Math.PI * u / z.duty) : 0; z.now = k; z.pre = u > 0.86 ? (u - 0.86) / 0.14 : 0; return z.f * k * (this.L.wind === 'both' && Math.floor((this.t + z.x0 * 0.05) / z.per) % 2 ? -1 : 1); }

  // ---- vines and roots
  hand(v, s) { return { x: v.x + Math.sin(v.th) * s, y: v.y - Math.cos(v.th) * s }; }
  tryGrab(inp) {
    const p = this.p, hx = p.x, hy = p.y + 1.45; let bi = -1, bd = T.grabReach + (this.assist.autoGrab ? 0.25 : 0), bs = 0;
    for (let i = 0; i < this.vines.length; i++) {
      const v = this.vines[i]; if (Math.abs(v.x - p.x) > v.len + 1 || (p.lock === i && p.lockT > 0)) continue;
      const dx = Math.sin(v.th), dy = -Math.cos(v.th); let s = clamp((hx - v.x) * dx + (hy - v.y) * dy, 1.1, v.len);
      const d = Math.hypot(hx - (v.x + dx * s), hy - (v.y + dy * s)); if (d < bd) { bd = d; bi = i; bs = s; }
    }
    if (bi < 0) return;
    const v = this.vines[bi]; p.st = 'vine'; p.vine = bi; p.s = bs; p.gb = 0; p.on = 0; p.g = null; p.duck = 0; p.jumping = 0; v.held = 1;
    if (!v.rigid) { const tv = p.vx * Math.cos(v.th) + p.vy * Math.sin(v.th) * 0.5; v.om = clamp(tv / bs * 1.05, -3.2, 3.2); }
    p.sT = v.rigid ? 0 : Math.max(bs, v.len * 0.78); p.hx = p.x - (v.x + Math.sin(v.th) * bs); p.hy = p.y + 1.45 - (v.y - Math.cos(v.th) * bs); p.vx = p.vy = 0;
    this.ev('grab', { root: !!v.root });
  }
  stepVine(inp, dt, hitGrab) {
    const p = this.p, v = this.vines[p.vine];
    if (Math.abs(inp.x) > 0.25) p.f = Math.sign(inp.x);
    if (!v.rigid && Math.abs(inp.x) > 0.25) v.om += Math.sign(inp.x) * T.vinePump * Math.cos(v.th) * dt * (Math.sign(inp.x) === Math.sign(v.om) || Math.abs(v.om) < 0.25 ? 1 : 0.55);
    if (p.sT && Math.abs(inp.y) <= 0.4) { const ns = Math.min(p.sT, p.s + dt * 7); v.om *= p.s / ns; p.s = ns; if (ns >= p.sT) p.sT = 0; } // slide to a good length
    if (Math.abs(inp.y) > 0.4) { p.sT = 0; const sp = v.rigid ? T.rootClimb : T.vineClimb; const ns = clamp(p.s - Math.sign(inp.y) * sp * dt, v.rigid ? 1.6 : 1.3, v.len); if (ns !== p.s) p.climb = (p.climb || 0) + dt * sp; p.s = ns; }
    const k = Math.exp(-dt * 14); p.hx *= k; p.hy *= k;
    const h = this.hand(v, p.s), ox = p.x, oy = p.y; p.x = h.x + p.hx; p.y = h.y - 1.45 + p.hy;
    // keep the body out of walls and floors while hanging
    for (const s of this.near(p.x - 0.3, p.x + 0.3)) if (!s.one && !s.gone && p.x + 0.28 > s.x0 && p.x - 0.28 < s.x1 && topOf(s, clamp(p.x, s.x0, s.x1)) > p.y + 0.02 && s.b < p.y + 1.5) {
      if (oy >= topOf(s, clamp(ox, s.x0, s.x1)) - 0.05) { p.y = topOf(s, clamp(p.x, s.x0, s.x1)); if (v.rigid) p.s = Math.max(1.6, v.y - p.y - 1.45); }
      else { p.x = ox; v.om *= -0.25; }
    }
    p.vx = Math.cos(v.th) * v.om * p.s; p.vy = Math.sin(v.th) * v.om * p.s;
    if (p.jb > 0) {
      p.jb = 0; const ix = Math.abs(inp.x) > 0.25 ? Math.sign(inp.x) : 0;
      if (v.rigid) { p.vx = ix * T.run; p.vy = inp.y < -0.5 ? 0 : T.vineJump; } else { p.vx = p.vx * 1.05 + ix * T.vineJumpX; if (ix && Math.abs(p.vx) < 5) p.vx = ix * 5; p.vy = Math.max(0, p.vy) * 0.6 + T.vineJump; }
      this.letGo(v); this.ev('leap');
    } else if (hitGrab) { this.letGo(v); this.ev('drop'); }
  }
  letGo(v) { const p = this.p; v.held = 0; p.st = 'move'; p.lock = p.vine; p.lockT = 0.4; p.vine = -1; p.on = 0; p.jumping = 0; p.coy = 0; p.gb = 0; }

  // ---- everything that is not the hero
  stepWorld(dt, live) {
    const p = this.p, t = this.t;
    for (const m of this.movers) {
      const ox = m.x, oy = m.y;
      if (m.t === 'raft') { const u = 0.5 - 0.5 * Math.cos((t / m.per + m.ph) * Math.PI * 2); m.x = m.ax + (m.bx - m.ax) * u; m.y = m.y0 + Math.sin(t * 1.3 + m.ax) * 0.05; }
      else if (m.t === 'lift') { const u = 0.5 - 0.5 * Math.cos((t / m.per + m.ph) * Math.PI * 2); m.y = m.ay + (m.by - m.ay) * u; }
      else if (m.t === 'bubble') { const u = ((t / m.per + m.ph) % 1 + 1) % 1; m.u = u; const was = m.on; m.on = u > 0.1 && u < 0.86 ? 1 : 0; m.y = m.lo + (m.top - m.lo) * clamp((u - 0.08) / 0.22, 0, 1); if (was && !m.on && Math.abs(m.x - p.x) < 14) this.ev('pop', { x: m.x + m.w / 2, y: m.y }); }
      else if (m.t === 'crumble') {
        if (m.st === 1) { m.tm += dt; if (m.tm > 0.5 * this.D.tell) { m.st = 2; m.on = 0; m.tm = 0; m.vy = 0; this.ev('break', { x: m.x + m.w / 2, y: m.y }); } }
        else if (m.st === 2) { m.tm += dt; m.vy += 40 * dt; m.y -= m.vy * dt; if (m.tm > 2.6) { m.st = 0; m.on = 1; m.y = m.y0; m.tm = 0; } }
      }
      m.dx = m.x - ox; m.dy = m.y - oy;
      if (live && p.on && p.g === m && m.on) { p.x += m.dx; p.y += m.dy; } else if (p.g === m && !m.on) { p.on = 0; p.g = null; }
    }
    for (let i = 0; i < this.vines.length; i++) {
      const v = this.vines[i]; if (v.rigid || Math.abs(v.x - p.x) > 26) continue;
      const held = p.st === 'vine' && p.vine === i, len = held ? p.s : v.len * 0.8;
      let a = -T.vineG / len * Math.sin(v.th) - T.vineDamp * v.om * (held ? 1 : 1.6);
      if (!held) a += Math.cos(t * Math.sqrt(T.vineG / len) + v.phase) * v.sway * 1.1;
      let wind = 0; for (const z of this.L.zones) if (z.t === 'wind' && v.x > z.x0 && v.x < z.x1) wind += this.gust(z);
      a += (wind + (this.pushWind || 0)) * 0.12 * Math.cos(v.th);
      v.om += a * dt; v.th += v.om * dt; if (Math.abs(v.th) > 1.25) { v.th = Math.sign(v.th) * 1.25; v.om *= -0.1; }
    }
    for (const s of this.springs) s.sq = Math.max(0, s.sq - dt * 2.4);
    for (const d of this.drops) {
      if (Math.abs(d.x - p.x) > 24) { if (!d.per) { d.st = 0; d.cy = d.y; d.vy = 0; } continue; }
      if (d.st === 0) { const go = d.per ? ((t + d.ph) % d.per) < dt * 1.5 : (live && Math.abs(d.x - p.x - Math.sign(p.vx) * 1.6) < 1.5 && p.y < d.y && p.y > d.floor - 2); if (go) { d.st = 1; d.tm = 0; this.ev('creak', { x: d.x, y: d.y }); } }
      else if (d.st === 1) { d.tm += dt; if (d.tm > 0.45 * this.D.tell) { d.st = 2; d.vy = 0; } }
      else if (d.st === 2) { d.vy += 46 * dt; d.cy -= d.vy * dt; if (d.cy <= d.floor + 0.2) { d.st = 3; d.tm = 0; this.ev('shatter', { x: d.x, y: d.floor }); } }
      else if (d.st === 3) { d.tm += dt; if (d.tm > (d.per ? 0.5 : 4)) { d.st = 0; d.cy = d.y; d.vy = 0; } }
    }
    for (const b of this.bolts) { const u = ((t + b.ph) % b.per); const tell = 0.85 * this.D.tell; const was = b.st; b.st = u > b.per - 0.18 ? 2 : u > b.per - 0.18 - tell ? 1 : 0; b.u = b.st === 1 ? 1 - (b.per - 0.18 - u) / tell : 0; if (b.st === 2 && was !== 2 && Math.abs(b.x - p.x) < 22) this.ev('bolt', { x: b.x, y: b.y }); }
    for (const z of this.L.zones) if (z.t === 'tide') { z.now = z.y0 + (z.y1 - z.y0) * clamp(0.5 - 0.75 * Math.cos((t / z.per) * Math.PI * 2 + z.x0 * 0.02), 0, 1); }
    for (const f of this.foes) if (f.on && Math.abs(f.x - p.x) < 22) FOES[f.t].step(f, this, dt * this.D.speed);
      else if (!f.on) { f.dead += dt; }
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i]; s.life -= dt; s.vy -= (s.g ?? 18) * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const gy = this.groundAt(s.x, s.y + 0.4); if (s.life <= 0 || (!s.ghost && s.y < gy + 0.05)) { this.ev('splat', { x: s.x, y: Math.max(s.y, gy), k: s.k }); if (s.k === 'tar') this.puddle = { x: s.x, t: this.t }; this.shots.splice(i, 1); }
    }
    // flood
    const g = this.used / this.limit; this.gauge = g;
    const wasW = this.water; this.water = this.L.boss ? -30 : g < 0.45 ? -11 + 2 * g / 0.45 : g < 1 ? -9 + 7 * (g - 0.45) / 0.55 : -2 + (this.used - this.limit) * 0.55;
    if (this.opt.noFlood) this.water = Math.min(this.water, -2.2);
    if (live && this.L.unders.length && wasW < T.floorUnder && this.water >= T.floorUnder) this.ev('floodUnder');
    if (live && g >= 1 && !this.surge && !this.L.boss) { this.surge = 1; this.ev('surge'); }
    if (this.L.chase) this.stepChase(dt, live);
    if (this.L.boss) bossStep(this, dt, live);
  }

  stepChase(dt, live) {
    const c = this.L.chase, p = this.p; if (!this.chaseOn) { if (live && p.x > c.from) { this.chaseOn = 1; this.chase = { x: c.from - 13, v: 0 }; this.ev('chase'); } return; }
    if (!live) return;
    const sp = (c.v || 5.5) * (this.diffName === 'easy' ? 0.88 : this.D.speed); this.chase.v += (sp - this.chase.v) * Math.min(1, dt * 1.2);
    this.chase.x += this.chase.v * dt; if (this.chase.x < p.x - 13) this.chase.x = p.x - 13;
    const front = this.chase.x + 2.5;
    for (const s of this.near(front - 8, front)) if (!s.gone && s.road === 'over' && s.x1 < front && s.x0 > c.from && s.kind !== 'edge' && s.kind !== 'basin') { s.gone = this.t; this.goneList = (this.goneList || []); this.goneList.push(s); this.ev('collapse', { x: (s.x0 + s.x1) / 2, y: s.yl }); }
    if (p.x < this.chase.x + 0.6 && p.down <= 0 && p.inv <= 0) this.hurt('chase', true);
  }

  // ---- contacts
  touch(inp, dt) {
    const p = this.p, L = this.L, h = p.duck ? T.duckH : T.h, cx = p.x, w = 0.32;
    for (const i of this.items) {
      if (!i.on) continue; const dx = i.x - cx; if (dx > 1.2 || dx < -1.2) continue; const dy = i.y - (p.y + h * 0.5); const r = i.t === 'dew' ? 0.95 : 1.15; if (Math.abs(dy) > r + 0.4 || dx * dx + dy * dy * 0.6 > r * r) continue;
      i.on = 0;
      if (i.t === 'dew') { this.dew++; this.got.dew++; this.score += POINTS.dew; this.ev('dew', { x: i.x, y: i.y, n: this.dew }); if (this.dew >= T.dewPerLife) { this.dew -= T.dewPerLife; if (p.ticks < T.maxTicks) p.ticks++; this.maxTicks = Math.max(this.maxTicks, p.ticks); this.ev('life'); } }
      else if (i.t === 'orchid') { this.got.orchids[i.n] = 1; this.score += POINTS.orchid; this.ev('orchid', { x: i.x, y: i.y, n: i.n }); }
      else if (i.t === 'quest') { this.got.quest = 1; this.score += POINTS.secret; this.ev('quest', { x: i.x, y: i.y }); }
      else if (i.t === 'heart') { if (p.ticks < T.maxTicks) p.ticks++; this.maxTicks = Math.max(this.maxTicks, p.ticks); this.ev('life'); }
    }
    for (const s of this.springs) if (p.vy <= 0 && Math.abs(s.x - cx) < 0.85 && p.y <= s.y + 0.75 && p.y > s.y - 0.3 && p.st === 'move') { p.y = Math.max(p.y, s.y + 0.4); p.vy = T.spring * Math.sqrt(s.pow); if (s.dir) p.vx = s.dir * 9; p.on = 0; p.g = null; p.coy = 0; p.jumping = 0; s.sq = 1; this.ev('spring', { x: s.x, y: s.y }); }
    for (const g of this.glow) { const d = Math.abs(g.x - cx); if (d < 2.4 && Math.abs(g.y - p.y) < 3) { if (!g.lit) this.ev('glow', { x: g.x, y: g.y }); g.lit = 1; } }
    // checkpoints
    const si = Math.floor(p.x / 18); if (si > this.check && si % this.D.check === 0 && p.on && !L.boss && p.y > -5 && p.x > L.checks[si].x - 0.5) { this.check = si; this.ev('check', { i: si, x: L.checks[si].x, y: L.checks[si].y }); }
    if (p.st === 'move' && p.on) { let k = -1; for (let i = 0; i < L.wells.length; i++) if (Math.abs(L.wells[i].x - p.x) < 8) k = i; p.well = k; }
    // hazards that carry you off
    if (p.y < this.water - 0.35 && !L.boss) return this.water > -1.8 && this.gauge >= 1 ? this.wash() : this.hurt('flood', true);
    for (const q of L.pits) if (p.x > q.x0 - 0.1 && p.x < q.x1 + 0.1 && p.y < q.y - 0.15 && p.y > q.b - 3) return this.hurt('pit', true);
    if (p.y < -22) return this.hurt('pit', true);
    for (const z of L.zones) if (z.t === 'tide' && p.x > z.x0 && p.x < z.x1 && p.y < z.now - 0.25 && p.y > z.y0 - 2) return this.hurt('pit', true);
    if (this.puddle && this.t - this.puddle.t < 5 && Math.abs(this.puddle.x - p.x) < 0.8 && p.on) p.sticky = 0.25;
    if (p.inv > 0) return;
    for (const t of L.thorns) if (cx + w > t.x0 + 0.1 && cx - w < t.x1 - 0.1 && p.y < t.y + t.h - 0.1 && p.y > t.y - 1) return this.hurt('thorn');
    for (const d of this.drops) if (d.st === 2 && Math.abs(d.x - cx) < 0.6 && d.cy < p.y + h && d.cy > p.y - 0.3) return this.hurt('rock');
    for (const b of this.bolts) if (b.st === 2 && Math.abs(b.x - cx) < 1.0 && p.y > b.y - 2) return this.hurt('bolt');
    for (const s of this.shots) if (Math.abs(s.x - cx) < 0.35 + s.r && s.y > p.y - s.r && s.y < p.y + h + s.r * 0.5) { s.life = 0; if (s.k === 'net') { p.pinned = 0.8; p.vx = 0; this.ev('net'); return; } return this.hurt('shot'); }
    for (const f of this.foes) {
      if (!f.on) continue; const F = FOES[f.t]; const fw = f.w || F.w, fh = f.h || F.h;
      if (Math.abs(f.x - cx) > fw / 2 + w || p.y > f.y + fh || p.y + h < f.y + 0.05) continue;
      const above = p.vy <= 0.5 && p.y > f.y + fh * 0.42 && p.st === 'move' && !p.on;
      if (above) { const r = F.stomp(f, this); if (r) { this.bounce(inp, r); if (r === 'kill') { f.on = 0; f.dead = 0; this.combo++; this.got.foes++; this.score += POINTS.foe * Math.min(8, this.combo); this.ev('stomp', { x: f.x, y: f.y + fh, k: f.t, n: this.combo }); } else this.ev('clang', { x: f.x, y: f.y + fh, k: f.t }); return; } }
      if (F.harm(f)) return this.hurt('foe');
    }
  }
  bounce(inp, r) { const p = this.p; p.vy = inp.jump ? T.stompHold : T.stomp; p.on = 0; p.g = null; p.coy = 0; p.jumping = 0; }
  hurt(why, carry) {
    const p = this.p; if (p.down > 0 || this.state !== 'play') return; if (!carry && p.inv > 0) return;
    if (p.st === 'vine') this.letGo(this.vines[p.vine]);
    this.hits++; this.combo = 0; this.why = why; if (!this.assist.endless) p.ticks--;
    this.ev('hurt', { why, left: p.ticks });
    if (p.ticks <= 0 && !this.assist.endless) { this.downs++; p.down = T.respawn; p.full = 1; this.ev('down', { why }); return; }
    if (carry) { p.down = T.respawn; p.full = 0; p.vx = 0; }
    else { p.inv = T.inv; p.vy = 9; p.vx = -p.f * 5; p.on = 0; p.g = null; p.jumping = 0; }
  }
  wash() { if (this.state !== 'play') return; this.state = 'washed'; this.ev('washed'); }
  back() { // no waiting: back on firm ground at once
    const p = this.p, L = this.L; let to = this.safe;
    const lost = p.full || to.y < this.water + 1 || (this.chaseOn);
    if (lost) { const c = L.checks[this.check]; to = { x: c.x + 0.6, y: c.y }; }
    if (this.chaseOn) { (this.goneList || []).forEach((s) => { s.gone = 0; }); this.goneList = []; if (to.x < L.chase.from) { this.chaseOn = 0; this.chase = null; } else this.chase = { x: to.x - 13, v: 0 }; this.ev('rebuild'); }
    if (p.full) { p.ticks = Math.max(1, this.D.ticks); if (this.boss) bossInit(this, true); this.foes.forEach((f, i) => { if (Math.abs(f.x - to.x) < 60) { Object.assign(f, foeInit(L.foes[i], this)); } }); if (this.opt.penalty) this.used += this.opt.penalty; else this.used = Math.min(this.used, this.limit * 0.86); }
    if (this.boss && !p.full) to = this.bossSafe || { x: L.start.x, y: L.start.y };
    Object.assign(p, { x: to.x, y: to.y, vx: 0, vy: 0, st: 'move', on: 1, g: null, down: 0, inv: T.inv, duck: 0, full: 0, vine: -1, jumping: 0, pinned: 0, sticky: 0 });
    this.shots.length = 0; this.safe = { x: to.x, y: to.y }; this.ev('back');
  }

  // ---- camera: always shows the landing before the jump
  stepCam(dt) {
    const p = this.p, c = this.cam, L = this.L;
    if (p.on || p.st === 'vine') c.gy += (p.y - c.gy) * Math.min(1, dt * 5);
    if (p.y < c.gy - 1.2) c.gy += (p.y - c.gy) * Math.min(1, dt * (p.vy < -9 ? 13 : 6));
    if (p.y > c.gy + 3.4) c.gy += (p.y - 3.4 - c.gy) * Math.min(1, dt * 7);
    let d = T.camDist, up = 0; const underNow = p.y < -4.5;
    if (this.boss) { d = 20; up = 1.2; }
    else for (const z of L.cams) if (p.x > z.x0 && p.x < z.x1) { d = Math.max(d, underNow ? Math.min(z.d, 16.5) : z.d); if (!underNow) up = Math.min(up, z.up < 0 ? z.up : up) || Math.max(up, z.up > 0 && up >= 0 ? z.up : up); }
    if (!this.boss) { // look down over a drop and up at a spring before the jump
      if (p.on || p.st === 'vine') { let low = p.y, hi = 0; for (const o of [0.8, 1.8, 3, 4.5]) { const q = this.groundAt(p.x + p.f * o, p.y, 9); if (q > -50 && q < low) low = q; } for (const q of L.springs) if (Math.abs(q.x - p.x) < 4.5 && Math.abs(q.y - p.y) < 2) hi = 1; c.drop = p.y - low; c.hi = hi; }
      if (c.drop > 1.4) { d = Math.max(d, Math.min(20, 14 + c.drop * 1.15)); up -= Math.min(4.2, c.drop * 0.72); } else if (c.hi) { d = Math.max(d, 18); up += 2.6; }
    }
    if (this.chaseOn) d = Math.max(d, 17);
    const minD = 14 * Math.max(1, (16 / 9) / this.aspect * 0.86); d = Math.max(d, minD);
    p.look += ((p.f * T.camLead + clamp(p.vx, -7, 7) * 0.22) * (this.boss ? 0 : 1) - p.look) * Math.min(1, dt * 2.6);
    const half = Math.tan(T.fov * Math.PI / 360) * c.d * this.aspect;
    let tx = p.x + p.look; if (this.boss) tx = 9 + (p.x - 9) * 0.35;
    if (p.st === 'vine') tx = this.vines[p.vine].x + p.look * 0.8;
    tx = clamp(tx, Math.min(half - 2.5, L.w / 2), Math.max(L.w - half + 2.5, L.w / 2));
    c.x += (tx - c.x) * Math.min(1, dt * 7); c.y += (c.gy + T.camUp + up - c.y) * Math.min(1, dt * 7); c.d += (d - c.d) * Math.min(1, dt * (d > c.d ? 3.4 : 1.5));
  }
  viewHalf() { const h = Math.tan(T.fov * Math.PI / 360) * this.cam.d; return { x: h * this.aspect, y: h }; }

  // ---- copies for the robot player
  snap() {
    const p = this.p, win = (a) => a.map((o) => (Math.abs((o.x ?? o.x0) - p.x) < 34 ? { ...o } : null));
    const g = p.g; return { p: { ...p }, gi: g && g.t ? this.movers.indexOf(g) : -2, gs: g, v: { t: this.t, used: this.used, score: this.score, dew: this.dew, hits: this.hits, downs: this.downs, combo: this.combo, state: this.state, check: this.check, water: this.water, gauge: this.gauge, surge: this.surge, seed: this.seed, chaseOn: this.chaseOn, puddle: this.puddle, pushWind: this.pushWind }, got: JSON.stringify(this.got), chase: this.chase && { ...this.chase }, gone: (this.goneList || []).slice(), safe: { ...this.safe }, cam: { ...this.cam }, prev: { ...this.prev }, m: win(this.movers), vi: win(this.vines), it: this.items.map((i) => i.on), dr: win(this.drops), f: win(this.foes), sh: this.shots.map((s) => ({ ...s })), boss: this.boss && structuredClone(this.boss) };
  }
  restore(s) {
    const put = (a, b) => b.forEach((o, i) => { if (o) Object.assign(a[i], o); });
    Object.assign(this.p, s.p); Object.assign(this, s.v); this.got = JSON.parse(s.got); this.chase = s.chase && { ...s.chase };
    (this.goneList || []).forEach((q) => { q.gone = 0; }); this.goneList = s.gone.slice(); this.goneList.forEach((q) => { q.gone = 1; });
    this.safe = { ...s.safe }; this.cam = { ...s.cam }; this.prev = { ...s.prev }; put(this.movers, s.m); put(this.vines, s.vi); s.it.forEach((o, i) => { this.items[i].on = o; }); put(this.drops, s.dr); put(this.foes, s.f); this.shots = s.sh.map((q) => ({ ...q })); this.boss = s.boss && structuredClone(s.boss);
    this.p.g = s.gi >= 0 ? this.movers[s.gi] : s.gs; this.events.length = 0;
  }
}
