// Cathedral of Light - the rules. Produced by Jack Orville Rose Jr
// No drawing, no sound, no clock: feed it steps of 1/480 s and it plays the same everywhere.
import { PLACES, DIFFS, TUNE, TOKENS } from '../data/places.js';
const T = TUNE, R = T.R, TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot;
export const BR = { glass:1, lead:2, key:2, chime:1, prism:1, ember:1, iron:99 };

export function furniture(cfg) {
  const p = PLACES[cfg.place], W = T.W, H = cfg.H || T.H;
  const open = cfg.open || { b:1 };                       // edges a ball can be lost through
  const gal = cfg.gallery !== false;
  const F = { W, H, open, gal, Rc: gal ? 2.2 : 0, Ri: 1.28, arcs: [], bells: [], font: null, ramps: [], pipes: [], posts: [], floors: [] };
  if (gal) {
    const cy = H - 2.2;
    F.arcs = [{ x:2.2, y:cy, r:1.28, a0:Math.PI/2+.12, a1:Math.PI-.1, c:0 }, { x:W-2.2, y:cy, r:1.28, a0:.1, a1:Math.PI/2-.12, c:1 }];
    F.bells = p.bells.map(([x, y]) => ({ x, y, r:.42 }));
    F.font = { x: p.font === 'L' ? 2.35 : W - 2.35, y: cy + .12, r:.3, side:p.font };
    F.ramps = [0, 1].map(s => {
      const m = s ? 1 : -1, ex = s ? W : 0, my = cfg.rampY || 4.4, pts = [];
      pts.push([ex, my]); pts.push([ex + m*.45, my + .25]); pts.push([ex + m*.62, my + 1]);
      for (let y = my + 2; y < H - .6; y += 1) pts.push([ex + m*.62, y]);
      pts.push([ex + m*.5, H + .15]); pts.push([ex - m*.5, H + .5]); pts.push([ex - m*3, H + .55]);
      const dx = s ? 6.75 : 5.25; pts.push([dx + m*.5, H + .5]); pts.push([dx, H - .1]);
      let L = 0; const cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(L += hyp(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1]));
      return { side:s, y:my, h:.72, pts, cum, L };
    });
    if (p.pipes) for (let i = 0; i < 5; i++) F.pipes.push({ x0:3.5 + i*1.0, x1:4.5 + i*1.0 });
  } else if (open.l) F.posts = [[0,0],[W,0],[0,H],[W,H]].map(([x,y]) => ({ x, y, r:1.35 }));
  if (cfg.floors) F.floors = [{ x0:0, x1:2.9, y:7.25 }, { x0:W-2.9, x1:W, y:7.25 }];
  return F;
}

export class Sim {
  constructor(cfg, saved) {
    this.cfg = cfg; this.F = furniture(cfg); this.p = PLACES[cfg.place]; this.d = DIFFS[cfg.diff || 'normal'];
    this.ev = []; this.rules = cfg.rules || {};
    this.input = [0,1,2,3].map(() => ({ x:null, v:0 }));
    this.s = saved || this.fresh();
    this.index();
  }
  emit(k, o) { this.ev.push(Object.assign({ k }, o)); }
  rnd() { let a = this.s.rng = (this.s.rng + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

  fresh() {
    const c = this.cfg, d = this.d, n = c.players || 1, r = this.rules;
    const s = { v:1, t:0, rng:(c.seed || 1) | 0, balls:[], bricks:[], tokens:[], embers:[], paddles:[], turn:0, wall:0, phase:'serve', phaseT:0,
      pl:[], hits:0, combo:0, best:0, broke:0, lastHit:0, net:0, honey:0, slow:0, heavyT:0, press:-9, pressUsed:true, heavyN:0,
      goals:{ bells:0, ramps:0, font:0, loops:0, hidden:0 }, lit:{ bells:[0,0,0], ramps:[0,0], loops:[0,0,0], pipes:[0,0,0,0,0], hid:0 },
      day:0, dayN:0, open:0, guard:{ side:1, hits:0, nap:0, shake:0 }, haz:{ t:6, on:0, x:0, dir:0, warn:0, n:0 },
      bell:{ a:0, w:0 }, save:T.SAVE, saveOn:false, behind:0, behindN:0, risky:0, hid:0, btn:0, timer:r.timer || 0, last:0, fall:0, clearT:0, tide:0, chord:0, tone:0, extraI:0, nudges:[], tilt:0, elapsed:0, best5:0, spd:0, swing:0 };
    if (c.goals) Object.assign(s.goals, c.goals);
    const hw = d.hw * (c.hwMul || 1) * (r.thin ? 1.35 : 1);
    if (c.open && c.open.l) ['b','t','l','r'].slice(0, Math.max(n, 4)).forEach((e, i) => s.paddles.push(this.mkPad(i, e, hw, Math.min(i, n-1))));
    else if (c.open && c.open.t) { s.paddles.push(this.mkPad(0, 'b', hw, 0)); s.paddles.push(this.mkPad(1, 't', hw, r.mirror ? 0 : 1)); if (r.mirror) s.paddles[1].mirror = 1; }
    else {
      s.paddles.push(this.mkPad(0, 'b', hw, 0));
      if (c.coop) { s.paddles[0].x = s.paddles[0].tx = 3; s.paddles.push(this.mkPad(1, 'b', hw, 1)); s.paddles[1].x = s.paddles[1].tx = 9; }
      if (c.floors) { const q = this.mkPad(s.paddles.length, 'u', hw * .92, 0); q.y = 7.25; q.mirror = 1; s.paddles.push(q); }
    }
    for (let i = 0; i < n; i++) s.pl.push({ score:0, lives:c.lives || d.lives, bricks:0 });
    this.s = s; this.setWall(0);
    return s;
  }
  mkPad(id, edge, hw, owner) {
    const { W, H } = this.F, v = edge === 'l' || edge === 'r';
    return { id, edge, owner, hw, base:hw, x:v ? H/2 : W/2, tx:v ? H/2 : W/2, y:edge === 't' ? H - T.PY : edge === 'l' ? T.PY : edge === 'r' ? W - T.PY : T.PY, vx:0, singe:0, wide:0, stun:0, hit:-9 };
  }
  setWall(i) {
    const s = this.s, def = this.cfg.walls[i % this.cfg.walls.length];
    let id = 0; s.wall = i;
    s.bricks = def.bricks.map(b => ({ id:id++, x:b.x, y:b.y, w:b.w, h:b.h, a:b.a || 0, x0:b.x, y0:b.y, a0:b.a || 0, t:b.t || 'glass', hp:BR[b.t || 'glass'], c:b.c || 0, on:1, mv:b.mv || null, r:b.r ?? -1, q:b.q ?? -1, grow:0, gn:0, hitT:-9, btn:b.btn ? 1 : 0, br:0 }));
    s.inner = def.inner || null; s.outer = def.outer || null; s.top = def.top || 0;
    s.last = s.fall = 0; s.tide = 0; s.lastHit = s.t; s.total = s.bricks.filter(b => b.t !== 'iron').length; s.left = s.total;
    this.index();
  }
  index() { this.grid = new Map(); for (const b of this.s.bricks) if (b.r >= 0) this.grid.set(b.r * 99 + b.q, b); }
  solidAt(r, q) { const b = this.grid.get(r * 99 + q); return b && b.on; }
  get speed() {
    const s = this.s, c = this.cfg;
    let v = T.BASE * this.d.speed * this.p.speed * (c.speedMul || 1) * Math.min(T.MAXMUL, 1 + s.hits * .012);
    if (s.slow > 0) v *= .72; if (s.day > 0) v *= .92; return Math.min(v, 21);
  }

  // ---- things the player does ----
  press() {
    const s = this.s;
    if (s.phase === 'serve' && s.phaseT > .25) return this.serve();
    let used = false;
    for (const b of s.balls) {
      if (b.m === 'hold') { b.m = 'free'; const p = s.paddles[b.p]; this.aim(b, p, b.off / p.hw); used = true; this.emit('launch', { x:b.x, y:b.y }); }
      else if (b.m === 'font' && b.t > .35) { b.t = 99; used = true; }
    }
    if (used || s.phase !== 'play') return;
    if (s.t - s.press < T.HEAVY_CD) return;
    s.press = s.t; s.swing = s.t;
    for (const p of s.paddles) if (s.t - p.hit < T.HEAVY_AFTER && p.lb != null) { const b = s.balls.find(q => q.id === p.lb); if (b) { this.heavy(b, p); s.press = -9; return; } }
    this.emit('swing', { x:s.paddles[0].x, y:s.paddles[0].y });
  }
  nudge(dir) {
    const s = this.s; if (s.phase !== 'play') return;
    s.nudges = s.nudges.filter(t => s.t - t < 5); s.nudges.push(s.t);
    if (s.nudges.length > 3) { s.nudges = []; s.tilt = 3; s.saveOn = false; s.save = 0; s.net = 0; this.emit('tilt', {}); return; }
    for (const b of s.balls) if (b.m === 'free') { const v = hyp(b.vx, b.vy), a = Math.atan2(b.vy, b.vx) - dir * .07 * Math.sign(b.vy || 1); b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.x = clamp(b.x + dir * .06, R, this.F.W - R); }
    this.emit('nudge', { dir });
  }
  serve() {
    const s = this.s, r = this.rules, held = s.balls.filter(b => b.m === 'serve');
    held.forEach((b, i) => { b.m = 'free'; const p = s.paddles[b.p]; this.aim(b, p, held.length > 1 ? (i / (held.length - 1) - .5) * 1.1 : clamp(b.off / p.hw, -.5, .5)); });
    s.phase = 'play'; s.saveOn = s.save > 0; s.lastHit = s.t; this.emit('launch', { x:s.paddles[0].x, y:s.paddles[0].y });
    if (r.balls && r.balls > held.length) for (let i = held.length; i < r.balls; i++) this.split(s.balls[0], (i - r.balls/2) * .22);
  }
  newBall(p, m, off = .18) {
    const s = this.s; s.bid = (s.bid || 0) + 1;
    const b = { id:s.bid, x:p.x, y:p.y, vx:0, vy:0, m, p:p.id, off, t:0, sp:1, hv:0, use:s.t, path:0, side:0, lane:-1, la:0, lm:0, own:p.owner, sx:0, sy:0, sz:0, bh:0, cx:-9, cy:-9 };
    s.balls.push(b); return b;
  }
  aim(b, p, f) {
    const v = this.speed, a = clamp(f, -1, 1) * T.ANGLE, sn = Math.sin(a), cs = Math.cos(a);
    if (p.edge === 't') { b.vx = sn*v; b.vy = -cs*v; } else if (p.edge === 'l') { b.vx = cs*v; b.vy = sn*v; } else if (p.edge === 'r') { b.vx = -cs*v; b.vy = sn*v; } else { b.vx = sn*v; b.vy = cs*v; }
    b.use = this.s.t;
  }
  split(src, da) {
    const s = this.s; if (s.balls.length >= 6) return null;
    const p = s.paddles[0], b = this.newBall(p, 'free'); b.x = src.x; b.y = src.y; b.own = src.own;
    const a = Math.atan2(src.vy, src.vx) + da, v = hyp(src.vx, src.vy) || this.speed; b.vx = Math.cos(a)*v; b.vy = Math.sin(a)*v; return b;
  }
  heavy(b, p) { b.hv = this.rules.heavy ? 5 : 3; this.s.heavyN++; this.emit('heavy', { x:b.x, y:b.y, p:p.id }); }

  score(n, x, y, own, big) {
    const s = this.s, pl = s.pl[own ?? s.turn] || s.pl[0], m = s.day > 0 ? 2 : 1, v = Math.round(n * m / 10) * 10; pl.score += v;
    if (big) this.emit('points', { n:v, x, y, big });
    if (!this.cfg.noExtra && s.extraI < T.EXTRA.length && pl.score >= T.EXTRA[s.extraI] * (this.cfg.extraMul || 1)) { s.extraI++; pl.lives++; this.emit('extra', { x:6, y:3 }); }
  }

  // ---- one step ----
  step(dt = T.STEP) {
    const s = this.s; s.t += dt; s.phaseT += dt;
    if (s.phase === 'over' || s.phase === 'won') return;
    this.movePaddles(dt); this.moveBricks(dt);
    if (s.phase === 'play' || s.phase === 'clear') {
      if (s.phase === 'play') { s.elapsed += dt; this.clock(dt); }
      for (const b of s.balls) this.moveBall(b, dt);
      this.loseBalls();
    } else for (const b of s.balls) if (b.m === 'serve') this.stick(b);
    this.fallers(dt);
    if (s.phase === 'serve' && !s.balls.length) { const p = s.paddles[this.cfg.open && this.cfg.open.t && !this.rules.mirror ? s.turn % s.paddles.length : 0]; this.newBall(p, 'serve'); if (this.rules.twin) this.newBall(p, 'serve', -.3); }
    if (s.phase === 'clear' && s.phaseT > 1.6) this.nextWall();
  }
  stick(b) { const p = this.s.paddles[b.p], o = b.off, g = R + .17; if (p.edge === 'l') { b.x = p.y + g; b.y = p.x + o; } else if (p.edge === 'r') { b.x = p.y - g; b.y = p.x + o; } else { b.x = p.x + o; b.y = p.y + (p.edge === 't' ? -g : g); } }
  movePaddles(dt) {
    const s = this.s, { W, H } = this.F;
    for (const p of s.paddles) {
      const inp = this.input[p.owner] || this.input[0], L = p.edge === 'l' || p.edge === 'r' ? H : W;
      let lo = p.hw, hi = L - p.hw;
      if (p.edge === 'u') { lo = 2.9 + p.hw; hi = W - 2.9 - p.hw; }
      if (this.cfg.open && this.cfg.open.l) { lo += 1.0; hi -= 1.0; }
      if (this.cfg.coop && p.edge === 'b') { if (p.id === 0) hi = Math.min(hi, s.paddles[1].x - s.paddles[1].hw - p.hw - .05); else lo = Math.max(lo, s.paddles[0].x + s.paddles[0].hw + p.hw + .05); }
      if (p.stun > 0) p.stun -= dt;
      const I = this.input['p' + p.id] || (p.mirror && this.input.p0) || inp;
      if (I.x != null) p.tx = p.edge === 'u' ? lo + (hi - lo) * clamp((p.mirror ? W - I.x : I.x) / W, 0, 1) : (p.mirror ? L - I.x : I.x);
      if (I.v) { p.tx = p.x + (p.mirror ? -1 : 1) * I.v * T.KEYSPEED * dt * (p.edge === 'u' ? .5 : 1); if (I.x != null) I.x = null; }
      p.tx = clamp(p.tx, lo, hi);
      const mx = (p.stun > 0 ? 3 : T.PADMAX) * dt, dx = clamp(p.tx - p.x, -mx, mx); p.x += dx; p.vx += ((dx / dt) - p.vx) * .02;
      if (p.x < lo) p.x = lo; if (p.x > hi) p.x = hi;
      let want = p.base; if (p.wide > 0) { p.wide -= dt; want *= 1.45; } if (p.singe > 0) { p.singe -= dt; want *= .68; }
      if (this.rules.thin) want *= clamp(1 - s.thin * .045 || 1, .45, 1);
      p.hw += (want - p.hw) * Math.min(1, dt * 10);
    }
    for (const k of ['slow','heavyT','honeyT','tilt']) if (s[k] > 0) s[k] -= dt;
  }
  moveBricks(dt) {
    const s = this.s, t = s.t;
    if (this.rules.tide && s.phase === 'play') { s.tide += dt * this.rules.tide; }
    for (const b of s.bricks) {
      const m = b.mv;
      if (m) {
        if (m.k === 'slide') { b.x = b.x0 + m.a * Math.sin(t * TAU / m.p + (m.f || 0)); }
        else if (m.k === 'bob') { b.y = b.y0 + m.a * Math.sin(t * TAU / m.p + (m.f || 0)); }
        else if (m.k === 'spin') { const an = m.a + t * m.w; b.x = m.x + Math.cos(an) * m.r; b.y = m.y + Math.sin(an) * m.r; b.a = an - Math.PI/2 + (m.t || 0); }
        else if (m.k === 'sway') { const an = m.a + Math.sin(t * TAU / m.p + (m.f || 0)) * m.w; b.x = m.x + Math.cos(an) * m.r; b.y = m.y + Math.sin(an) * m.r; b.a = an - Math.PI/2 + (m.t || 0); }
      }
      if (s.tide || b.td) { b.td = s.tide; if (!m || m.k === 'slide') b.y = b.y0 - s.tide; }
      if (!b.on && b.grow > 0) {
        const keys = s.keys > 0 || this.rules.regrow;
        if (!keys || s.last || s.phase !== 'play') { b.grow = 0; continue; }
        b.grow -= dt;
        if (b.grow <= 0) {
          let clear = true; for (const q of s.balls) if (hyp(q.x - b.x, q.y - b.y) < R + hyp(b.w, b.h) / 2 + .1) clear = false;
          if (!clear) b.grow = .2; else { b.on = 1; b.hp = 1; b.gn++; b.t = 'glass'; s.left++; this.emit('regrow', { b:b.id, x:b.x, y:b.y }); }
        }
      }
    }
    let k = 0; for (const b of s.bricks) if (b.on && b.t === 'key') k++;
    if (s.keys > 0 && !k) this.emit('keysgone', {}); s.keys = k;
    if (this.cfg.floors) { s.bell.a += dt * (this.cfg.swingW || 1.5); }
  }
  bellPos() { const a = Math.sin(this.s.bell.a) * .78; return { x:6 + Math.sin(a) * 2.6, y:11.0 - Math.cos(a) * 2.6 + .1, r:.5, a }; }

  clock(dt) {
    const s = this.s, r = this.rules;
    if (s.saveOn && s.save > 0) { s.save -= dt; if (s.save <= 0) { s.saveOn = false; this.emit('saveoff', {}); } }
    if (r.timer) { const o = s.timer; s.timer -= dt; if (o > 10 && s.timer <= 10) this.emit('hurry', {}); if (s.timer <= 0) { s.timer = 0; return this.over('time'); } }
    if (s.day > 0) { s.day -= dt; if (s.day <= 0) { s.day = 0; this.emit('dayend', {}); } }
    if (s.guard.nap > 0) { s.guard.nap -= dt; if (s.guard.nap <= 0) { s.guard.hits = 0; this.emit('wake', {}); } }
    if (s.guard.shake > 0) s.guard.shake -= dt;
    if (r.tide) { let low = 99; for (const b of s.bricks) if (b.on) low = Math.min(low, b.y - b.h/2); if (low < 2.7) { s.tide = Math.max(0, s.tide - 3); this.emit('tide', {}); if (!this.cfg.zen) this.dropAll(); } }
    this.hazard(dt); this.lastLight(dt);
  }
  dropAll() { for (const b of this.s.balls) { b.m = 'free'; b.y = -9; } }

  hazard(dt) {
    const s = this.s, h = s.haz, kind = this.cfg.hazard, d = this.d; if (!kind || s.last) { h.warn = 0; h.on = 0; return; }
    if (h.on > 0) {
      h.on -= dt;
      if (kind === 'draught' || kind === 'storm') for (const b of s.balls) if (b.m === 'free') { b.vx += h.dir * 9 * dt; }
      if (h.on <= 0) { h.on = 0; h.t = (kind === 'storm' ? 6 : 11) + this.rnd() * 5; this.emit('hazend', { kind }); } return;
    }
    if (h.warn > 0) {
      h.warn -= dt; if (h.warn > 0) return; h.warn = 0; h.n++;
      if (kind === 'embers') { s.embers.push({ x:h.x, y:this.F.H - .3, vy:-3.4, vx:0, r:.17, ph:this.rnd() * 6 }); h.t = (6 + this.rnd() * 5) / d.ember; this.emit('hazard', { kind, x:h.x }); }
      else if (kind === 'draught') { h.on = 2.6; this.emit('hazard', { kind, dir:h.dir }); }
      else if (kind === 'lightning' || (kind === 'storm' && h.n % 2)) {
        this.emit('hazard', { kind:'lightning', x:h.x }); h.t = (9 + this.rnd() * 5) / d.ember; s.oc = 4;
        let k = 0; const mx = d.regrow + 1;
        for (const b of s.bricks) if (!b.on && k < mx && b.t !== 'iron' && b.gn < Math.max(1, d.regrow) && Math.abs(b.x - h.x) < .8 && !s.balls.some(q => hyp(q.x-b.x, q.y-b.y) < 1)) { b.on = 1; b.hp = 1; b.gn++; b.t = 'glass'; b.grow = 0; s.left++; k++; this.emit('regrow', { b:b.id, x:b.x, y:b.y }); }
        for (const p of s.paddles) if (p.edge === 'b' && Math.abs(p.x - h.x) < p.hw + .2) { p.singe = 4; this.emit('singe', { x:p.x, y:p.y }); }
      } else { h.on = 2.2; this.emit('hazard', { kind:'draught', dir:h.dir }); }
      return;
    }
    if (s.oc > 0) s.oc -= dt;
    h.t -= dt; if (h.t > 0) return;
    h.warn = d.warn; const aim = d.guard === 'hunter';
    h.x = kind === 'lightning' || kind === 'storm' ? (aim ? clamp(s.paddles[0].x, 1, 11) : 1 + this.rnd() * 10) : (aim ? clamp(s.paddles[0].x + (this.rnd() - .5) * 1.5, .5, 11.5) : .7 + this.rnd() * 10.6);
    h.dir = this.rnd() < .5 ? -1 : 1;
    this.emit('warn', { kind:kind === 'storm' ? (h.n % 2 ? 'draught' : 'lightning') : kind, x:h.x, dir:h.dir, t:h.warn });
  }

  // The old complaint, gone: the last few bricks never keep you waiting.
  lastLight(dt) {
    const s = this.s; if (this.cfg.noLast) return;
    if (!s.last && s.left > 0 && s.left <= this.d.last && s.total > 8) { s.last = .0001; this.emit('lastlight', {}); for (const b of s.bricks) b.grow = 0; }
    if (!s.last) return; s.last += dt;
    if (s.last > T.LAST_FALL) { s.fall -= dt; if (s.fall <= 0) { s.fall = T.LAST_GAP; const b = s.bricks.find(q => q.on && q.t !== 'iron'); if (b) { b.hp = 1; this.breakBrick(b, null, 'light'); } } }
  }

  moveBall(b, dt) {
    const s = this.s, F = this.F; b.t += dt;
    if (b.m === 'serve') return this.stick(b);
    if (b.m === 'hold') { this.stick(b); if (b.t > 4) { b.m = 'free'; const p = s.paddles[b.p]; this.aim(b, p, b.off / p.hw); this.emit('launch', { x:b.x, y:b.y }); } return; }
    if (b.m === 'font') { b.x = F.font.x; b.y = F.font.y; if (b.t > 3.2) { const v = this.speed, a = -Math.PI/2 + (F.font.side === 'L' ? 1 : -1) * (.35 + this.rnd() * .3); b.m = 'free'; b.vx = Math.cos(a)*v; b.vy = Math.sin(a)*v; b.x += Math.cos(a) * .5; b.y += Math.sin(a) * .5; b.t = 0; b.cd = s.t + 1.2; b.use = s.t; this.emit('eject', { x:b.x, y:b.y }); } return; }
    if (b.m === 'rail') {
      const rp = F.ramps[b.side]; b.path += dt * 15; let i = 1; while (i < rp.cum.length - 1 && rp.cum[i] < b.path) i++;
      const k = clamp((b.path - rp.cum[i-1]) / (rp.cum[i] - rp.cum[i-1]), 0, 1); b.x = rp.pts[i-1][0] + (rp.pts[i][0]-rp.pts[i-1][0])*k; b.y = rp.pts[i-1][1] + (rp.pts[i][1]-rp.pts[i-1][1])*k;
      if (b.path >= rp.L) { b.m = 'free'; const v = this.speed; const a = -Math.PI/2 + (b.side ? -1 : 1) * .3; b.vx = Math.cos(a)*v; b.vy = Math.sin(a)*v; b.y = F.H - R - .02; b.use = s.t; this.emit('rampout', { x:b.x, y:b.y }); }
      return;
    }
    // speed settles back to the target, so a fast bell kick never becomes unfair
    const v0 = hyp(b.vx, b.vy) || 1, tv = this.speed; const nv = v0 + (tv - v0) * Math.min(1, dt * 2.2); b.vx *= nv / v0; b.vy *= nv / v0;
    if (this.rules.pend) { const ax = Math.sin(s.t * 1.7) * 7.5; b.vx += ax * dt; }
    if (s.last > T.LAST_SEEK && b.vy > 0) this.seek(b, dt);
    b.x += b.vx * dt; b.y += b.vy * dt;
    b.sx += b.vy * dt / R; b.sy += b.vx * dt / R;
    this.walls(b); if (b.m !== 'free') return;
    for (let i = 0; i < 3; i++) if (!this.hitBricks(b)) break;
    this.hitFurniture(b); this.hitPaddles(b, dt);
    this.behindCheck(b, dt);
    // never stuck: after a while with nothing useful, bend the path a little, then guide it home
    const idle = s.t - b.use;
    if (idle > T.STUCK) { const v = hyp(b.vx, b.vy), a = Math.atan2(b.vy, b.vx), w = (idle > T.STUCK + 4 ? 1.6 : .25) * dt; let da = angDiff(-Math.PI/2 + (b.x > 6 ? -.25 : .25), a); const na = a + clamp(da, -w, w); b.vx = Math.cos(na)*v; b.vy = Math.sin(na)*v; if (idle > T.STUCK + 9) { b.x += (6 - b.x) * dt; b.ghost = .6; } }
    if (b.ghost > 0) b.ghost -= dt;
  }
  seek(b, dt) {
    let bd = 1e9, t = null; for (const q of this.s.bricks) if (q.on && q.t !== 'iron') { const d = hyp(q.x - b.x, q.y - b.y); if (d < bd) { bd = d; t = q; } }
    if (!t) return; const v = hyp(b.vx, b.vy), a = Math.atan2(b.vy, b.vx), w = (this.s.last > 5 ? 3 : 1.3) * dt, na = a + clamp(angDiff(Math.atan2(t.y - b.y, t.x - b.x), a), -w, w); b.vx = Math.cos(na)*v; b.vy = Math.sin(na)*v;
  }
  bounce(b, nx, ny, e = 1) {
    const vn = b.vx*nx + b.vy*ny; if (vn >= 0) return 0;
    b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny;
    const v = hyp(b.vx, b.vy), O = this.F.open;
    if (this.lane(b)) { let tx = -ny, ty = nx, vt = b.vx*tx + b.vy*ty; if (Math.abs(vt) < .6 * v) { const sg = Math.abs(vt) > .05 * v ? Math.sign(vt) : (ty < 0 ? 1 : -1), vr = Math.sqrt(1 - .36) * v; b.vx = tx*sg*.6*v + nx*vr; b.vy = ty*sg*.6*v + ny*vr; } }   // the lanes carry the ball round
    else if (!O.l && Math.abs(b.vy) < T.MINV * v) { const sg = b.vy < 0 || (b.vy === 0) ? -1 : 1; b.vy = sg * T.MINV * v; b.vx = Math.sign(b.vx || 1) * Math.sqrt(Math.max(0, v*v - b.vy*b.vy)); }
    return -vn;
  }
  lane(b) { const F = this.F; return F.gal && b.y > F.H - F.Rc - .15 && (b.x < F.Rc || b.x > F.W - F.Rc) && b.y < F.H - R * .5; }
  walls(b) {
    const F = this.F, s = this.s, { W, H } = F, O = F.open;
    // ramp mouths
    if (F.ramps.length) for (const r of F.ramps) {
      const at = r.side ? b.x > W - R - .02 : b.x < R + .02;
      if (at && Math.abs(b.y - r.y) < r.h && (r.side ? b.vx > 0 : b.vx < 0)) {
        const g = s.guard;
        if (this.cfg.guard !== false && g.side === r.side && g.nap <= 0) { g.hits++; g.shake = .4; this.bounce(b, r.side ? -1 : 1, 0); b.use = s.t; this.score(100, b.x, b.y, b.own); this.emit('guard', { x:r.side ? W : 0, y:r.y, hits:g.hits }); if (g.hits >= 3) { g.nap = 16; this.emit('nap', {}); this.score(500, b.x, b.y, b.own, 1); } return; }
        b.m = 'rail'; b.side = r.side; b.path = 0; b.t = 0; s.lit.ramps[r.side] = 1; this.score(T.PTS.ramp, b.x, b.y, b.own, 1); this.emit('ramp', { side:r.side, x:b.x, y:b.y });
        if (g.nap <= 0 && this.cfg.guard !== false) { g.side = this.d.guard === 'sleepy' ? g.side : r.side; this.emit('guardmove', { side:g.side }); }
        if (s.lit.ramps[0] && s.lit.ramps[1]) { s.lit.ramps = [0, 0]; this.goal('ramps', b); } return;
      }
    }
    if (this.d.guard === 'hunter' && s.guard.nap <= 0 && F.ramps.length) { const want = b.vx > 0 ? 1 : 0; if (b.y < 7 && s.guard.side !== want && s.t - (s.guard.mt || 0) > 1.6) { s.guard.side = want; s.guard.mt = s.t; this.emit('guardmove', { side:want }); } }
    if (!O.l && b.x < R) { b.x = R; if (this.bounce(b, 1, 0)) { this.tap(b, 'stone'); this.alcove(b, 0); } }
    if (!O.r && b.x > W - R) { b.x = W - R; if (this.bounce(b, -1, 0)) { this.tap(b, 'stone'); this.alcove(b, 1); } }
    if (!O.t && b.y > H - R) { b.y = H - R; if (this.bounce(b, 0, -1)) { this.tap(b, 'stone'); this.ceil(b); } }
    if (F.gal && b.y > H - F.Rc && (b.x < F.Rc || b.x > W - F.Rc)) {
      const c = b.x < F.Rc ? 0 : 1, cx = c ? W - F.Rc : F.Rc, cy = H - F.Rc, dx = b.x - cx, dy = b.y - cy, d = hyp(dx, dy) || 1e-6;
      if (d > F.Rc - R) { const nx = -dx/d, ny = -dy/d; b.x = cx - nx * (F.Rc - R); b.y = cy - ny * (F.Rc - R); if (this.bounce(b, nx, ny) > 3) this.tap(b, 'rail'); }
      if (d > F.Ri && d < F.Rc) { const a = Math.atan2(dy, dx); if (b.lane !== c) { b.lane = c; b.la = a; b.lm = 0; } b.lm = Math.max(b.lm, Math.abs(angDiff(a, b.la))); }
    } else if (b.lane >= 0) { if (b.lm > 1.05) this.loop(b, b.lane); b.lane = -1; }
  }
  loop(b, c) {
    const s = this.s, L = s.lit.loops; L[c] = 1; b.use = s.t; if (b.ll === 1 - c && s.t - b.lt < 1.6) L[2] = 1; b.ll = c; b.lt = s.t;
    this.score(T.PTS.loop, b.x, b.y, b.own, 1); this.emit('loop', { c, crown:L[2], x:b.x, y:b.y });
    if (L[0] && L[1] && (L[2] || s.goals.loops > 0 || s.lcount > 3)) { s.lit.loops = [0,0,0]; this.goal('loops', b); } s.lcount = (s.lcount || 0) + 1;
  }
  alcove(b, side) {
    const s = this.s; if (this.p.hidden !== 'alcove' || side || !this.F.gal || Math.abs(b.y - 8.2) > .75 || s.goals.hidden) return;
    s.lit.hid++; this.emit('knock', { n:s.lit.hid, x:0, y:8.2 }); if (s.lit.hid >= 3) this.hidden(b, 0, 8.2);
  }
  ceil(b) {
    const s = this.s, F = this.F; b.use = Math.max(b.use, s.t - 4);
    F.pipes.forEach((p, i) => { if (b.x >= p.x0 && b.x < p.x1) { this.emit('pipe', { i, x:b.x, y:F.H }); if (!s.lit.pipes[i]) { s.lit.pipes[i] = 1; this.score(100, b.x, b.y, b.own); if (s.lit.pipes.every(x => x)) { s.lit.pipes = [0,0,0,0,0]; this.hidden(b, 6, 12.6); } } } });
    if (this.p.hidden === 'oculus' && s.oc > 0 && Math.abs(b.x - 6) < 1.3) { s.oc = 0; this.hidden(b, 6, 12.6); }
  }
  hidden(b, x, y) { const s = this.s; s.hid++; this.score(T.PTS.hidden, x, y, b.own, 1); this.emit('hidden', { x, y }); this.goal('hidden', b); if (s.hid === 1) { this.token(x < 1 ? 1 : x, Math.min(y, 10.4), 'twin'); } }
  goal(k, b) {
    const s = this.s, g = s.goals; const first = !g[k]; g[k]++; this.emit('goal', { g:k, first, x:b.x, y:b.y }); if (first || k !== 'hidden') this.score(T.PTS.goal, b.x, b.y, b.own, 1);
    if (this.cfg.wizard === false) return;
    if (s.day <= 0 && this.p.goals.every(q => g[q] >= (this.cfg.needMul || 1))) this.daybreak(b);
  }
  daybreak(b) {
    const s = this.s; for (const k in s.goals) s.goals[k] = 0; s.day = 22; s.dayN++; s.save = Math.max(s.save, 15); s.saveOn = true; this.score(T.PTS.day, 6, 8, b.own, 1); this.emit('day', { x:b.x, y:b.y });
    const src = b.m === 'free' ? b : s.balls.find(q => q.m === 'free') || b, n = 6 - s.balls.length;
    for (let i = 0; i < n; i++) { const q = this.split({ x:src.x, y:src.y, vx:src.vx || 1, vy:src.vy || 5, own:src.own }, (i + 1) * .7); if (q) { q.x = clamp(q.x, .5, 11.5); q.y = clamp(q.y, 2, 12.5); } }
  }
  tap(b, m) { if (this.s.t - (b.tt || 0) > .05) { b.tt = this.s.t; this.emit('tap', { m, x:b.x, y:b.y, v:hyp(b.vx, b.vy) }); } }

  brickNormal(b, q) {
    const c = Math.cos(q.a), sn = Math.sin(q.a), dx = b.x - q.x, dy = b.y - q.y, lx = dx*c + dy*sn, ly = -dx*sn + dy*c, hw = q.w/2, hh = q.h/2;
    let nx, ny, pen; const cx = clamp(lx, -hw, hw), cy = clamp(ly, -hh, hh); let ex = lx - cx, ey = ly - cy; const d2 = ex*ex + ey*ey;
    if (d2 >= R*R) return null;
    if (d2 > 1e-12) {
      if (q.r >= 0 && ex && ey) { // corner: if a neighbour covers one side, treat it as a flat wall
        const nu = this.solidAt(q.r, q.q + (ex > 0 ? 1 : -1)), nv = this.solidAt(q.r + (ey > 0 ? -1 : 1), q.q);
        if (nu && !nv) ex = 0; else if (nv && !nu) ey = 0;
      }
      const d = hyp(ex, ey) || 1e-6; nx = ex/d; ny = ey/d; pen = R - d;
    } else { const px = hw - Math.abs(lx), py = hh - Math.abs(ly); if (px < py) { nx = Math.sign(lx) || 1; ny = 0; pen = px + R; } else { nx = 0; ny = Math.sign(ly) || 1; pen = py + R; } }
    return { nx:nx*c - ny*sn, ny:nx*sn + ny*c, pen };
  }
  hitBricks(b) {
    const s = this.s; let best = null, bq = null;
    for (const q of s.bricks) {
      if (!q.on) continue; const dx = b.x - q.x, dy = b.y - q.y, m = (q.w + q.h) * .5 + R; if (dx > m || dx < -m || dy > m || dy < -m) continue;
      const n = this.brickNormal(b, q); if (n && (!best || n.pen > best.pen)) { best = n; bq = q; }
    }
    if (!best) return false;
    if (b.ghost > 0 && bq.t === 'iron') return false;
    const pierce = (b.hv > 0 || s.heavyT > 0) && bq.t !== 'iron';
    if (pierce) { if (b.hv > 0) b.hv--; bq.hp = 1; this.hitBrick(bq, b, true); return true; }
    b.x += best.nx * (best.pen + 1e-4); b.y += best.ny * (best.pen + 1e-4);
    if (bq.mv && b.vx*best.nx + b.vy*best.ny >= 0) { const v = hyp(b.vx, b.vy); b.vx += best.nx * v * .3; b.vy += best.ny * v * .3; }
    this.bounce(b, best.nx, best.ny); this.hitBrick(bq, b); return true;
  }
  hitBrick(q, b, heavy) {
    const s = this.s; if (s.t - q.hitT < .02 && !heavy) return; q.hitT = s.t;
    if (q.t === 'iron') { this.emit('iron', { x:b.x, y:b.y, b:q.id }); return; }
    b.use = s.t; q.hp--; if (q.hp > 0) { this.emit('crack', { b:q.id, x:q.x, y:q.y, t:q.t }); this.score(20, q.x, q.y, b.own); return; }
    this.breakBrick(q, b, heavy ? 'heavy' : '');
  }
  breakBrick(q, b, how) {
    const s = this.s, own = b ? b.own : s.turn; if (!q.on) return;
    q.on = 0; q.hp = 0; q.br++; s.left--; s.broke++; s.lastHit = s.t; if (s.pl[own]) s.pl[own].bricks++;
    const beh = b && b.bh > 0; if (b) { s.hits += .5; s.combo++; if (s.combo > s.best) s.best = s.combo; }
    const base = T.PTS[q.t] || 50, mul = (1 + Math.min(s.combo, 20) * .1) * (beh ? 2 : 1); this.score(how === 'light' ? T.PTS.sweep : base * mul, q.x, q.y, own);
    this.emit('break', { b:q.id, x:q.x, y:q.y, t:q.t, c:q.c, w:q.w, h:q.h, a:q.a, how, combo:s.combo, beh, vx:b ? b.vx : 0, vy:b ? b.vy : -2, r:q.r });
    if (q.btn) { q.btn = 0; this.token(q.x, q.y, 'button'); }
    else if (how !== 'light' && s.phase === 'play' && !this.cfg.noTokens && this.rnd() < (this.cfg.tokenP ?? .075) && s.tokens.length < 3) this.token(q.x, q.y);
    if (q.t === 'ember') { s.embers.push({ x:q.x, y:q.y, vy:-3.2, vx:0, r:.17, ph:this.rnd() * 6 }); }
    if (q.t === 'prism' && b) { if (s.balls.length < 3 || s.day > 0) { this.split(b, .5); this.split(b, -.5); } this.emit('prism', { x:q.x, y:q.y }); }
    if (q.t === 'chime') { this.emit('chime', { x:q.x, y:q.y }); for (const o of s.bricks) if (o.on && o.t !== 'iron' && o !== q && hyp(o.x - q.x, o.y - q.y) < 1.45) { o.hp = 1; s.chain = (s.chain || 0) + 1; this.breakBrick(o, b, 'chime'); } if (this.rules.thin) { s.thin = Math.max(0, (s.thin || 0) - 6); this.emit('restore', {}); } }
    if (q.t === 'key') { this.emit('key', { x:q.x, y:q.y }); this.score(0, q.x, q.y, own); }
    if (this.rules.timer) s.timer = Math.min(99, s.timer + (this.rules.wax || 1));
    if (this.rules.choir) this.choir(q, b);
    const rg = this.rules.regrow || ((s.keys > 0 || this.cfg.heal) ? this.d.regrow : 0);
    if (rg && q.t !== 'key' && q.gn < rg && !s.last && !q.mv) q.grow = (this.rules.regrowT || this.d.regrowT) + this.rnd() * 4;
    if (s.left <= 0) this.cleared();
  }
  choir(q, b) {
    const s = this.s; if (q.c % 4 === s.tone) { s.tone = (s.tone + 1) % 4; s.chord++; this.score(150, q.x, q.y, b ? b.own : 0, 1); this.emit('tone', { i:q.c % 4, n:s.chord, x:q.x, y:q.y });
      if (s.chord % 4 === 0) { this.emit('chord', { x:q.x, y:q.y }); this.score(1000, q.x, q.y, b ? b.own : 0, 1); let k = 0; for (const o of s.bricks) if (o.on && o.t !== 'iron' && k < 4 && o !== q) { k++; o.hp = 1; this.breakBrickQuiet(o); } } }
  }
  breakBrickQuiet(o) { const s = this.s; o.on = 0; s.left--; s.broke++; this.emit('break', { b:o.id, x:o.x, y:o.y, t:o.t, c:o.c, w:o.w, h:o.h, a:o.a, how:'chime', combo:0, vx:0, vy:0, r:o.r }); }
  cleared() {
    const s = this.s; if (s.phase === 'clear' || s.phase === 'won') return; s.phase = 'clear'; s.phaseT = 0; s.embers = []; s.haz.warn = s.haz.on = 0;
    const own = s.turn, pl = s.pl[own] || s.pl[0]; this.score(T.PTS.clear + pl.lives * T.PTS.ball + Math.max(0, 180 - Math.floor(s.elapsed)) * 10, 6, 7, own, 1); this.emit('clear', { wall:s.wall });
  }
  nextWall() {
    const s = this.s, c = this.cfg; if (!c.endless && s.wall + 1 >= c.walls.length) { s.phase = 'won'; s.phaseT = 0; this.emit('won', {}); return; }
    if (c.endless) { c.speedMul = (c.speedMul0 || .9) * (1 + Math.min(.6, (s.wall + 1) * .035)); if (c.gen) c.walls[s.wall + 1] = c.gen(s.wall + 1); }
    for (const p of s.paddles) p.wide = p.singe = 0; s.balls = []; s.tokens = []; s.hits = 0; this.setWall(s.wall + 1); s.phase = 'serve'; s.phaseT = 0; s.save = 5; this.emit('wall', { n:s.wall });
  }

  hitFurniture(b) {
    const s = this.s, F = this.F;
    F.bells.forEach((c, i) => { if (this.circle(b, c.x, c.y, c.r)) { const v = hyp(b.vx, b.vy), k = Math.min(1.35, 24 / v); b.vx *= k; b.vy *= k; s.lit.bells[i] = 1; if (s.t - b.use > 3) b.use = s.t - 3; this.score(T.PTS.bell, c.x, c.y, b.own); this.emit('bell', { i, x:c.x, y:c.y }); if (s.lit.bells.every(x => x)) { s.lit.bells = [0,0,0]; this.goal('bells', b); } } });
    for (const a of F.arcs) this.arc(b, a);
    for (const p of F.posts) if (this.circle(b, p.x, p.y, p.r)) this.tap(b, 'stone');
    for (const f of F.floors) {
      const cx = clamp(b.x, f.x0, f.x1), cy = clamp(b.y, f.y - .1, f.y + .1), dx = b.x - cx, dy = b.y - cy, d = hyp(dx, dy);
      if (d < R) { let nx = dx/(d||1), ny = dy/(d||1); if (!d) { nx = 0; ny = b.vy > 0 ? -1 : 1; } b.x += nx*(R-d); b.y += ny*(R-d); if (this.bounce(b, nx, ny)) this.tap(b, 'wood'); }
    }
    if (this.cfg.floors && F.gal) { const g = this.bellPos(); const up = b.y > g.y + .1; if (this.circle(b, g.x, g.y, g.r)) { s.lit.hid = s.lit.hid || 0; this.score(60, g.x, g.y, b.own); this.emit('great', { x:g.x, y:g.y, up }); if (up && !s.goals.hidden && s.t - (s.gbT || -9) > 1) { s.gbT = s.t; this.hidden(b, g.x, g.y); } } }
    const ht = this.cfg.heart; if (ht && this.circle(b, ht.x, ht.y, ht.r)) { if (s.t - (s.htT || -9) > .15) { s.htT = s.t; if (!s.goals.hidden) s.lit.hid++; b.use = s.t; this.score(100, ht.x, ht.y, b.own); this.emit('heart', { n:s.lit.hid, x:ht.x, y:ht.y }); if (s.lit.hid >= 3 && !s.goals.hidden) { s.lit.hid = 0; this.hidden(b, ht.x, ht.y); } } }
    const f = F.font; if (f && s.t > (b.cd || 0) && hyp(b.x - f.x, b.y - f.y) < f.r && !s.balls.some(q => q.m === 'font')) { b.m = 'font'; b.t = 0; b.use = s.t; this.score(T.PTS.font, f.x, f.y, b.own, 1); this.emit('font', { x:f.x, y:f.y }); this.goal('font', b); }
  }
  circle(b, x, y, r) { const dx = b.x - x, dy = b.y - y, d = hyp(dx, dy); if (d >= r + R) return false; const nx = d ? dx/d : 0, ny = d ? dy/d : 1; b.x = x + nx*(r + R + 1e-4); b.y = y + ny*(r + R + 1e-4); return this.bounce(b, nx, ny) > 0; }
  arc(b, a) {
    const dx = b.x - a.x, dy = b.y - a.y, d = hyp(dx, dy); if (d > a.r + .5 || d < a.r - .5) return; const an = Math.atan2(dy, dx), th = .06;
    if (an > a.a0 && an < a.a1) { const e = d - a.r; if (Math.abs(e) < R + th) { const sg = e >= 0 ? 1 : -1, nx = sg*dx/d, ny = sg*dy/d, k = R + th - Math.abs(e); b.x += nx*k; b.y += ny*k; if (this.bounce(b, nx, ny) > 2) this.tap(b, 'rail'); } }
    else for (const e of [a.a0, a.a1]) if (this.circle(b, a.x + Math.cos(e)*a.r, a.y + Math.sin(e)*a.r, th)) this.tap(b, 'rail');
  }
  hitPaddles(b, dt) {
    const s = this.s;
    for (const p of s.paddles) {
      const v = p.edge === 'l' || p.edge === 'r', u = v ? b.y : b.x, w = v ? b.x : b.y, sg = p.edge === 't' || p.edge === 'r' ? -1 : 1, vw = (v ? b.vx : b.vy) * sg, h = (w - p.y) * sg;
      if (vw >= 0 || h > R + .16 || h < -.32) continue; if (s.tilt > 0) continue;
      const off = u - p.x; if (Math.abs(off) > p.hw + R * .75) continue;           // slightly generous: a ball you reached is yours
      const f = clamp(off / (p.hw + .08), -1, 1); if (v) b.x = p.y + sg*(R + .165); else b.y = p.y + sg*(R + .165);
      if (p.edge !== 'u' && s.combo >= 8) this.emit('combo', { n:s.combo, x:b.x, y:b.y }); if (p.edge !== 'u') s.combo = 0;
      s.hits++; b.hv = 0; b.own = p.owner; p.hit = s.t; p.lb = b.id; if (this.rules.thin && p.edge === 'b') s.thin = (s.thin || 0) + 1;
      this.aim(b, p, f); b.bh = 0;
      if (p.edge !== 'u' && !this.cfg.noLast && (s.last || s.t - s.lastHit > 9)) this.lastAim(b);   // a dry spell gently finds the glass
      if (s.honey > 0 && p.edge === 'b') { s.honey--; b.m = 'hold'; b.p = p.id; b.off = off; b.t = 0; this.emit('catch', { x:b.x, y:b.y }); return; }
      const hv = s.t - s.press < T.HEAVY_BEFORE || (this.rules.heavy && s.hits % 5 < 1); if (hv) { this.heavy(b, p); s.press = -9; }
      this.emit('paddle', { p:p.id, f, x:b.x, y:b.y, hv, n:s.hits });
      return;
    }
  }
  lastAim(b) { // pick the closest clear line to a remaining brick within 14 degrees
    const s = this.s, v = hyp(b.vx, b.vy), a = Math.atan2(b.vy, b.vx); let bd = Math.min(.7, .25 + Math.max(s.last, s.t - s.lastHit - 9) * .04), na = a;
    for (const q of s.bricks) if (q.on && q.t !== 'iron') { const d = angDiff(Math.atan2(q.y - b.y, q.x - b.x), a); if (Math.abs(d) < bd) { bd = Math.abs(d); na = a + d; } } b.vx = Math.cos(na)*v; b.vy = Math.sin(na)*v;
  }
  isBehind(b) { const s = this.s; if (s.last || s.left < Math.max(5, s.total * .12)) return false; if (s.inner) return hyp(b.x - s.inner.x, b.y - s.inner.y) < s.inner.r; if (s.outer) return b.y > s.outer.y && hyp(b.x - s.outer.x, b.y - s.outer.y) > s.outer.r; return this.F.gal && b.y > s.top + R - s.tide; }
  behindCheck(b, dt) {
    const s = this.s, now = this.isBehind(b);
    if (now) { b.bi = (b.bi || 0) + dt; if (b.bi > .12 && b.bh <= 0) { b.bh = 9; s.behindN++; const wasLast = s.t - (s.bhT || -99); s.bhT = s.t; if (wasLast > 2) { this.score(T.PTS.behind, b.x, b.y, b.own, 1); this.emit('behind', { x:b.x, y:b.y, n:s.behindN, left:s.left / s.total }); if (s.left / s.total > .6) s.risky = 1; } } }
    else { b.bi = 0; if (b.bh > 0) b.bh -= dt * 3; }
    s.behind = s.balls.some(q => q.m === 'free' && q.bh > 0) ? 1 : 0;
  }
  loseBalls() {
    const s = this.s, { W, H } = this.F, O = this.F.open; let lost = 0;
    for (let i = s.balls.length - 1; i >= 0; i--) {
      const b = s.balls[i]; if (b.m !== 'free') continue; let side = null;
      if (b.y < -.35) side = 'b'; else if (O.t && b.y > H + .35) side = 't'; else if (O.l && b.x < -.35) side = 'l'; else if (O.r && b.x > W + .35) side = 'r'; if (!side) continue;
      if (side === 'b' && s.net > 0 && b.y > -8) { s.net--; b.y = .1; b.vy = Math.abs(b.vy); this.emit('net', { x:b.x }); continue; }
      if (s.phase === 'clear') { s.balls.splice(i, 1); continue; }
      if (s.saveOn && s.save > 0 && b.y > -8) { const p = s.paddles.find(q => q.edge === side) || s.paddles[0]; b.x = 6; b.y = H / 2; b.m = 'hold'; b.p = p.id; b.off = .15; b.t = 2.4; if (s.day <= 0 && !this.rules.balls) { s.save = 0; s.saveOn = false; } this.emit('saved', { x:p.x, y:p.y }); continue; }
      s.balls.splice(i, 1); lost++; this.emit('drain', { x:clamp(b.x, 0, W), y:clamp(b.y, 0, H), side, left:s.balls.length }); s.lastSide = side;
      if (this.cfg.duel) { const p = s.paddles.find(q => q.edge === side), foe = s.pl.findIndex((_, k) => k !== p.owner); if (foe >= 0) { s.pl[foe].score += 1000; } s.turn = p.owner; }
    }
    if (lost && !s.balls.length && s.phase === 'play') this.lostAll();
  }
  lostAll() {
    const s = this.s, c = this.cfg, pl = s.pl[s.turn] || s.pl[0], shared = c.coop || c.winds ? s.pl[0] : pl; s.combo = 0; s.hits = Math.max(0, Math.floor(s.hits * .4)); s.tokens = []; s.embers = []; s.day = 0; s.honey = 0; s.heavyT = 0; s.behind = 0; for (const p of s.paddles) { p.singe = 0; p.wide = 0; }
    if (!c.zen) shared.lives--; this.emit('lost', { lives:shared.lives });
    if (shared.lives <= 0) { if (c.duel || c.turns) { if (s.pl.every(p => p.lives <= 0) || c.duel) return this.over('balls'); } else return this.over('balls'); }
    if (c.turns && s.pl.length > 1) { let n = 0; do { s.turn = (s.turn + 1) % s.pl.length; } while (s.pl[s.turn].lives <= 0 && ++n < 9); this.swapWall(); for (const b of s.paddles) if (b.edge === 'b') b.owner = 0; this.emit('turn', { p:s.turn }); }
    s.phase = 'serve'; s.phaseT = 0; s.save = 0; s.saveOn = false;
  }
  swapWall() { // each player keeps their own wall
    const s = this.s; s.store = s.store || {}; const prev = s.prevTurn ?? 0; s.store[prev] = { bricks:s.bricks, left:s.left, total:s.total, wall:s.wall, inner:s.inner, outer:s.outer, top:s.top, last:0 }; s.prevTurn = s.turn;
    const o = s.store[s.turn]; if (o) Object.assign(s, o); else this.setWall(0); this.index();
  }
  over(why) { const s = this.s; if (s.phase === 'over') return; s.phase = 'over'; s.phaseT = 0; s.why = why; this.emit('over', { why }); }

  token(x, y, k) {
    if (!k) { let t = 0; for (const q in TOKENS) t += TOKENS[q]; let r = this.rnd() * t; for (const q in TOKENS) { r -= TOKENS[q]; if (r <= 0) { k = q; break; } } if (this.rules.noTwin && k === 'twin') k = 'wide'; }
    this.s.tokens.push({ k, x:clamp(x, .5, 11.5), y, vy:0, a:0 }); this.emit('token', { t:k, x, y });
  }
  fallers(dt) {
    const s = this.s;
    for (let i = s.tokens.length - 1; i >= 0; i--) {
      const q = s.tokens[i]; q.vy = Math.max(-2.7, q.vy - 6*dt); q.y += q.vy*dt; q.a += dt*2;
      const p = s.paddles.find(p => (p.edge === 'b') && Math.abs(q.x - p.x) < p.hw + .3 && Math.abs(q.y - p.y) < .4);
      if (p) { s.tokens.splice(i, 1); this.take(q, p); } else if (q.y < -.6) s.tokens.splice(i, 1);
    }
    for (let i = s.embers.length - 1; i >= 0; i--) {
      const q = s.embers[i]; q.y += q.vy*dt; q.x += Math.cos(s.t*3 + q.ph)*.4*dt;
      const p = s.paddles.find(p => p.edge === 'b' && Math.abs(q.x - p.x) < p.hw && Math.abs(q.y - p.y) < .3);
      if (p) { s.embers.splice(i, 1); p.singe = 5; this.emit('singe', { x:q.x, y:q.y }); } else if (q.y < -.4) { s.embers.splice(i, 1); this.score(40, q.x, .4); this.emit('emberout', { x:q.x }); }
    }
  }
  take(q, p) {
    const s = this.s; this.emit('take', { t:q.k, x:q.x, y:q.y }); this.score(q.k === 'button' ? T.PTS.button : 100, q.x, q.y + .5, p.owner, q.k === 'button');
    if (q.k === 'wide') { p.wide = 14; p.singe = 0; } else if (q.k === 'honey') s.honey += 3; else if (q.k === 'heavy') s.heavyT = 6; else if (q.k === 'slow') s.slow = 10; else if (q.k === 'net') s.net = 1; else if (q.k === 'button') s.btn = 1;
    else if (q.k === 'twin') { const b = s.balls.find(b => b.m === 'free'); if (b) { this.split(b, .45); } else s.net = 1; }
  }

  // A line of light for hints: where a ball leaving the beam at offset f would go.
  trace(x, y, vx, vy, len = 14) {
    const F = this.F, pts = [[x, y]], b = { x, y }; const v = hyp(vx, vy); vx /= v; vy /= v; let hit = null, n = 0;
    for (let d = 0; d < len; d += .05) {
      b.x += vx*.05; b.y += vy*.05;
      if (b.x < R || b.x > F.W - R) { vx = -vx; pts.push([b.x, b.y]); n++; } if (b.y > F.H - R) { vy = -vy; pts.push([b.x, b.y]); n++; }
      for (const q of this.s.bricks) if (q.on && Math.abs(q.x - b.x) < 1.2 && Math.abs(q.y - b.y) < 1.2) { if (this.brickNormal(b, q)) { hit = q; break; } }
      if (hit || n > 2 || b.y < 1) break;
    }
    pts.push([b.x, b.y]); return { pts, hit };
  }
  hint() {
    const p = this.s.paddles[0], best = { sc:-1 };
    for (let i = -10; i <= 10; i++) { const f = i / 10, a = f * T.ANGLE, r = this.trace(p.x, p.y + .4, Math.sin(a), Math.cos(a)); if (!r.hit) continue; const q = r.hit, sc = (q.t === 'key' ? 9 : q.t === 'prism' ? 7 : q.t === 'chime' ? 6 : q.btn ? 5 : 1) + q.y * .15 + (q.t === 'iron' ? -9 : 0) - Math.abs(f) * .3; if (sc > best.sc) Object.assign(best, r, { sc, f }); }
    return best.sc > -1 ? best : null;
  }
  snap() { return JSON.parse(JSON.stringify(this.s)); }
  restore(s) { this.s = s; this.index(); }
}
export const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
// A plush-honest player: sees only what you see, with a human pause and small mistakes.
export class Bot {
  constructor(sim, pid = 0, skill = .8, seed = 7) { this.sim = sim; this.pid = pid; this.k = skill; this.r = seed; this.tx = 6; this.t = 0; this.err = 0; this.go = 0; }
  rnd() { this.r = (this.r * 16807) % 2147483647; return this.r / 2147483647; }
  think(dt) {
    const S = this.sim, s = S.s, p = s.paddles[this.pid]; if (!p) return; this.t -= dt; this.go -= dt;
    if (s.phase === 'serve' && s.phaseT > .8 && this.go <= 0) { this.go = .5; if (s.balls.some(b => b.p === this.pid) || !S.cfg.duel) S.press(); }
    const mp = s.paddles.find(q => q.mirror); const v = p.edge === 'l' || p.edge === 'r', sg = p.edge === 't' || p.edge === 'r' ? -1 : 1, L = v ? S.F.H : S.F.W;
    if (this.t <= 0) {
      this.t = .05 + (1 - this.k) * .16; let bt = 1e9, bx = null;
      for (const b of s.balls) if (b.m === 'free') { const vw = (v ? b.vx : b.vy) * sg, h = ((v ? b.x : b.y) - p.y) * sg, vu = v ? b.vy : b.vx; if (vw > -.3) continue; const t = h / -vw; if (t < bt) { bt = t; let u = (v ? b.y : b.x) + vu * t; const m = L - 2*R; u -= R; u = ((u % (2*m)) + 2*m) % (2*m); if (u > m) u = 2*m - u; bx = u + R; } }
      if (mp) for (const b of s.balls) if (b.m === 'free') { const up = mp.edge === 'u' ? -1 : 1, h = (mp.y - b.y) * up, vw = b.vy * up; if (h < 0 || vw < .3) continue; const t = h / vw; if (t < bt) { bt = t; const m = 11.6; let u = ((b.x + b.vx * t - .2) % (2*m) + 2*m) % (2*m); if (u > m) u = 2*m - u; bx = clamp(12 - u - .2, .3, 11.7); } }
      if (bx != null) { if (this.ln !== s.hits) { this.ln = s.hits; this.err = (this.rnd() - .5) * 2 * p.hw * (1.35 - this.k * .72); }
        // aim at something useful
        this.tx = bx + this.err; } else if (s.balls.length) { const b = s.balls[0]; this.tx += ((v ? b.y : b.x) - this.tx) * .12; }
    }
    const I = this.sim.input['p' + this.pid] = this.sim.input['p' + this.pid] || { x:p.x, v:0 }; const mx = (5 + this.k * 9) * dt; let cur = I.x ?? p.x; I.x = cur + clamp(this.tx - cur, -mx, mx);
    for (const b of s.balls) if ((b.m === 'hold' && b.t > .5) || (b.m === 'font' && b.t > .8)) S.press();
  }
}
