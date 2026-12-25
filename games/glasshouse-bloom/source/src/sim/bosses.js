// Five mini bosses and five bosses. Each runs a small script: "yield 1.2" waits 1.2 seconds. Produced by Jack Orville Rose Jr
import { T } from '../data/tuning.js';
const TAU = Math.PI * 2, DOWN = -Math.PI / 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
class Boss {
  constructor(w, k, big, hp) { Object.assign(this, { w, k, big, x: 0, y: 19, a: 0, t: 0, phase: 0, parts: [], fl: 0, dead: false, dying: 0, entered: 0, speed: 1, haste: 1, wait: 0, open: 0, arms: [], homeY: 13.4, homeX: 0, vx: 0 }); this.max = this.hp = hp * [1, 1.15, 1.3, 1.4][Math.min(3, w.loop)] * (w.players.length > 1 ? 1.4 : 1) * ({ easy: .75, normal: 1, hard: 1.1, brutal: 1.15 })[w.diffName]; }
  part(o) { const p = { x: 0, y: 0, r: .8, hp: 1, max: o.hp || 1, vuln: true, fl: 0, share: true, ...o }; this.parts.push(p); return p; }
  run(gen) { this.gen = gen; this.wait = .5; }
  setPhase(n) { this.phase = n; this.w.emit('bossphase', this.x, this.y, n); this.w.clearShots(0, 7, 30); this.w.lances.length = 0; this.gen = null; this.wait = 1.1; this.w.freeze = .12; this.w.pull = null; this.onPhase?.(n); }
  hurtPart(p, d) { p.fl = 1; this.fl = Math.max(this.fl, .5); this.w.hitChain(false); this.w.emit('bosshit', p.x, p.y, p.hp); if (p.own) { p.hp -= d; if (p.hp <= 0) { p.hp = 0; this.w.addScore(300, p.x, p.y); this.w.emit('partpop', p.x, p.y); this.onPart?.(p); } if (!p.share) return; } this.hp -= d * (this.guard ? this.guard() : 1); this.check(); }
  check() { if (this.dead || this.dying) return; const f = this.hp / this.max; if (this.cuts && this.phase < this.cuts.length && f <= this.cuts[this.phase]) { this.hp = this.max * this.cuts[this.phase]; return this.setPhase(this.phase + 1); } if (this.hp <= 0) this.die(); }
  die() { this.dying = this.big ? 2.6 : 1.5; this.w.clearShots(0, 7, 40); this.w.lances.length = 0; this.w.pull = null; this.w.emit('bossdie', this.x, this.y, this.big ? 1 : 0, this.k); for (let i = this.w.vines.length - 1; i >= 0; i--) this.w.dropVine(i); this.w.pests.forEach(p => { p.dead = 2; this.w.emit('pop', p.x, p.y, 0, p.k); }); this.w.freeze = this.big ? .22 : .12; }
  step(dt) { this.t += dt; if (this.fl > 0) this.fl -= dt * 5; for (const p of this.parts) if (p.fl > 0) p.fl -= dt * 6; if (this.dying) { this.dying -= dt; if (this.dying <= 0) { this.dead = true; } return; } this.entered = Math.min(1, this.entered + dt / 1.4); const ox = this.x; this.move(dt); this.vx = (this.x - ox) / dt; if (this.entered < 1) return; this.tick?.(dt); this.wait -= dt * this.w.fire * this.haste; let g = 0; while (this.wait <= 0 && g++ < 20) { if (!this.gen) { if (!this.script) { this.wait = 1; break; } this.gen = this.script(this.phase); } const r = this.gen.next(); if (r.done) { this.gen = null; this.wait += .1; } else this.wait += r.value; } }
  move(dt) { this.y = lerp(this.y, this.homeY + Math.sin(this.t * 1.1) * .2, Math.min(1, dt * 2.4)); this.x = lerp(this.x, this.homeX, Math.min(1, dt * 2)); }
  hit(x, y, r, d) { if (this.dying || this.entered < 1) return false; for (const p of this.parts) if (p.hp > 0 && !p.off && d.last !== p && (x - p.x) ** 2 + (y - p.y) ** 2 < (p.r + r) ** 2) { if (p.vuln) { this.hurtPart(p, d.d); return p; } p.fl = Math.max(p.fl, .3); this.w.emit('tink', x, y); return true; } return false; }
  area(x, y, R, d) { if (this.dying || this.entered < 1) return; for (const p of this.parts) if (p.hp > 0 && !p.off && p.vuln && (x - p.x) ** 2 + (y - p.y) ** 2 < (p.r + R) ** 2) { this.hurtPart(p, d); if (p.share) return; } }
  touch(p, R) { if (this.dying || this.entered < 1) return; for (const q of this.parts) if (q.hp > 0 && !q.off && !q.soft && (p.x - q.x) ** 2 + (p.y - q.y) ** 2 < (q.r * .8 + R) ** 2) return this.w.hurt(p, NAMES[this.k]); }
}
export const NAMES = { grafter: 'The Grafter', oldlid: 'The Old Lid', slippers: 'The Slipper Sisters', boilerroot: 'The Boiler Root', pruner: "Quill's Pruner", bindweed: 'Big Bindweed', fiddlehead: 'The Fiddlehead', ghost: 'The Ghost Orchid', rotking: 'The Rot King', tangle: 'Old Tangle' };
const MAKE = {
  // ---- mini bosses
  grafter(w) { // two taped vines that join themselves together again
    const b = new Boss(w, 'grafter', false, 1); b.entered = 1; b.x = 0; b.y = 12; const n = 13 + w.loop * 3; w.vine(n, { side: -1, tape: 1, y: 13.4 }); w.vine(n, { side: 1, tape: 1, y: 11.6 }); b.max = n * 2; b.hp = b.max;
    b.move = () => { }; b.tick = () => { b.hp = w.vines.reduce((s, v) => s + (v.tape ? v.n : 0), 0); if (b.hp > 0) { const v = w.vines.find(v => v.tape); b.x = v.x; b.y = v.y; } else if (!b.dead) { b.dead = true; w.emit('bossdie', b.x, b.y, 0, 'grafter'); } };
    b.script = function* () { while (true) { yield 3.2; const v = w.vines.filter(v => v.tape && v.y > 5)[0]; if (v) { w.emit('charge', v.x, v.y); yield .5; w.fan(v.x, v.y, w.aim(v.x, v.y), 5, 1, 5.4, 0); w.emit('shoot', v.x, v.y); } } }; return b;
  },
  oldlid(w) {
    const b = new Boss(w, 'oldlid', false, 74); const body = b.part({ r: 1.5, hp: 1 }); b.lid = b.lidMax = 46; b.homeY = 11.4; b.mode = 0; b.lift = 0;
    b.hit = (x, y, r, d) => { if (b.entered < 1 || b.dying) return false; if (b.lid > 0 && b.lift < .5 && d.vy > 0 && Math.abs(x - b.x) < 2.2 && y > b.y - 2 && y < b.y) { b.lid -= d.d; b.fl = 1; w.hitChain(false); w.emit('lid', x, y, b.lid); if (b.lid <= 0) { w.emit('lidbreak', b.x, b.y - 1); w.addScore(500, b.x, b.y); w.freeze = .08; } return true; } return Boss.prototype.hit.call(b, x, y, r, d); };
    b.move = dt => { b.lift = lerp(b.lift, b.up ? 1 : 0, dt * 7); if (b.mode === 1) { b.y -= 17 * b.speed * dt; if (b.y < 2.4) { b.mode = 2; w.emit('slam', b.x, 1.5); w.ring(b.x, 2.4, 9, 4, 2, .2); } } else if (b.mode === 2) { b.y = Math.min(b.homeY, b.y + 6 * dt); if (b.y >= b.homeY) b.mode = 0; } else { b.y = lerp(b.y, b.homeY, Math.min(1, dt * 2.5)); if (!b.hold) b.x = clamp(b.x + clamp(w.target().x - b.x, -1, 1) * 4.4 * b.speed * dt, -9.5, 9.5); } body.x = b.x; body.y = b.y; };
    b.script = function* () { while (true) { yield 1.4; b.hold = 1; b.up = 1; w.emit('charge', b.x, b.y); yield .7; for (let i = 0; i < 3; i++) { w.fan(b.x, b.y - 1, w.aim(b.x, b.y), 5 + i, 1.1, 6, 0); w.emit('shoot', b.x, b.y); yield .4; } b.up = 0; b.hold = 0; yield 1.1; b.hold = 1; const l = w.lance({ x: b.x, w: 1.7, warn: .75, live: .05, kind: 'charge', name: 'The Old Lid' }); yield l.warn * w.fire * b.haste; b.mode = 1; b.hold = 0; yield 2; if (b.hp < b.max * .55) w.spawnPests('beetle', { n: 2, form: 'line' }); } }; return b;
  },
  slippers(w) { // only the sister with the open pouch can be hurt
    const b = new Boss(w, 'slippers', false, 120); const A = b.part({ r: 1.15, hp: 1, own: 1, share: true, id: 0 }), B = b.part({ r: 1.15, hp: 1, own: 1, share: true, id: 1 }); A.hp = B.hp = A.max = B.max = b.max / 2; b.turn = 0; b.opens = [0, 0];
    b.move = dt => { const f = Math.min(1, dt * 3), k = w.half / 9.4; [A, B].forEach((p, i) => { const s = i ? 1 : -1, u = b.t * .8 * (b.haste || 1) + i * Math.PI, solo = (i ? A : B).hp <= 0; const x = Math.sin(u) * (solo ? 7.4 : 5.6) * k + (solo ? 0 : s * 1.4), y = 11 + Math.cos(u * 2) * 1.4 + Math.abs(Math.sin(b.t * 4 + i)) * .3; p.x = lerp(p.x || s * 8, x, f); p.y = lerp(p.y || 18, y, f); p.vuln = b.shared || b.opens[i] > .4; b.opens[i] = lerp(b.opens[i], (b.turn === i && b.flash !== 1) || solo ? 1 : 0, dt * 6); }); const q = [A, B].find(p => p.hp > 0) || A; b.x = q.x; b.y = q.y; };
    b.onPart = p => { b.hp = Math.min(b.hp, (A.hp + B.hp)); b.turn = p === A ? 1 : 0; b.haste *= 1.3; w.emit('bossphase', p.x, p.y, 1); if (A.hp + B.hp <= 0) b.hp = 0; };
    b.script = function* () { while (true) { const p = b.parts[b.turn]; if (p.hp > 0) { w.emit('charge', p.x, p.y); yield .6; for (let i = 0; i < 4; i++) { const q = b.parts[b.turn]; w.fan(q.x, q.y - .8, w.aim(q.x, q.y), 3 + (i & 1), .7, 6.2, 3); w.emit('shoot', q.x, q.y); yield .34; } } yield 1.3; const o = b.parts[1 - b.turn]; if (o.hp > 0) { b.turn = 1 - b.turn; w.ring(o.x, o.y, 10, 3.6, 1, b.t); w.emit('swap', o.x, o.y); } yield .5; } }; return b;
  },
  boilerroot(w) { // three buds hold the root to the boiler
    const b = new Boss(w, 'boilerroot', false, 170); b.homeY = 13; const xs = [-5, 0, 5]; const mk = () => xs.map((x, i) => { const p = b.part({ r: .8, hp: b.max / 6, own: 1, share: true, id: i }); p.max = p.hp; return p; }); b.set = mk(); b.shell = b.part({ r: 1.9, hp: 1, vuln: false }); b.round = 0;
    b.move = dt => { b.y = lerp(b.y, b.homeY, Math.min(1, dt * 2)); b.set.forEach((p, i) => { p.x = b.x + xs[i] + Math.sin(b.t * .8 + i * 2) * 1.4; p.y = b.y - 1.9 + Math.sin(b.t * 1.3 + i) * .5; }); b.shell.x = b.x; b.shell.y = b.y + .5; };
    b.onPart = () => { if (b.set.every(p => p.hp <= 0) && b.round === 0) { b.round = 1; b.parts.splice(0, 3); b.set = mk(); b.haste *= 1.2; b.hp = Math.min(b.hp, b.max / 2); w.emit('bossphase', b.x, b.y, 1); w.vine(10, { side: -1, y: 12 }); } };
    b.script = function* () { while (true) { yield .9; const n = 2 + b.round; for (let i = 0; i < n; i++) { w.lance({ x: clamp(w.target().x + (i ? (w.r() - .5) * 12 : 0), -11, 11), w: 1, warn: .85, live: .4, name: 'a root' }); yield .35; } yield 1.5; const y = 2 + w.r() * 5; w.lance({ axis: 'y', y, w: .9, warn: 1.05, live: .7, kind: 'steam', name: 'a jet of steam' }); yield 1.7; for (const p of b.set) if (p.hp > 0) { w.ring(p.x, p.y, 8, 3.8, 1, b.t); w.emit('shoot', p.x, p.y); yield .3; } } }; return b;
  },
  pruner(w) {
    const b = new Boss(w, 'pruner', false, 210); const p = b.part({ r: 1.35, hp: 1 }); b.homeY = 11.8; b.snap = 0; b.dash = 0;
    b.move = dt => { b.snap = Math.max(0, b.snap - dt * 3); if (b.dash) { b.x += b.dash * 22 * dt; b.y = lerp(b.y, b.dy, dt * 8); if (Math.abs(b.x) > w.half + 4) { b.x = -Math.sign(b.dash) * (w.half + 3); b.dash = 0; b.back = 1; } } else { const tx = Math.sin(b.t * .9) * 7; b.x = lerp(b.x, tx, Math.min(1, dt * (b.back ? 1.8 : 2.6))); b.y = lerp(b.y, b.homeY + Math.sin(b.t * 1.7) * .8, Math.min(1, dt * 2.4)); } b.a = lerp(b.a, clamp((b.dash || 0) * 1, -1, 1), dt * 8); p.x = b.x; p.y = b.y; };
    b.script = function* () { while (true) { for (let i = 0; i < 3; i++) { w.emit('charge', b.x, b.y); yield .45; b.snap = 1; w.emit('snip', b.x, b.y); w.fan(b.x, b.y - 1.5, DOWN + (w.r() - .5) * .5, 7, 1.7, 6.4, 2); yield .55; } const rage = b.hp < b.max * .5; for (let i = 0; i < (rage ? 4 : 2); i++) { w.lance({ x: clamp(w.target().x + (i % 2 ? 3 : 0), -11, 11), w: .9, warn: .7, live: .25, kind: 'cut', name: 'the shears' }); yield rage ? .4 : .6; } yield .8; const y = clamp(w.target().y, 2.4, 7), l = w.lance({ axis: 'y', y, w: 1.5, warn: .95, live: .75, kind: 'charge', name: "Quill's Pruner" }); b.dy = y; yield l.warn * w.fire * b.haste; b.dash = b.x > 0 ? -1 : 1; w.emit('snip', b.x, b.y); yield 2; } }; return b;
  },
  // ---- bosses
  bindweed(w) {
    const b = new Boss(w, 'bindweed', true, 180); b.cuts = [.66, .33]; b.homeY = 13.6; const core = b.part({ r: 1.9, hp: 1, vuln: false }); const buds = [-1, 1].map(s => b.part({ r: .75, hp: 16, max: 16, own: 1, share: false, s, x: s * 7, y: 11 })); b.want = 0; b.guard = () => buds.some(p => p.hp > 0) ? .5 : 1;
    b.move = dt => { const m = b.phase === 2; b.y = lerp(b.y, m ? 12 + Math.sin(b.t * 1.4) * 1 : b.homeY, Math.min(1, dt * 2)); b.x = lerp(b.x, m ? Math.sin(b.t * .8) * 7 : Math.sin(b.t * .35) * 2, Math.min(1, dt * 2)); b.open = lerp(b.open, b.want, dt * 5); core.x = b.x; core.y = b.y - .6; core.vuln = b.open > .5; for (const p of buds) { p.x = lerp(p.x, b.x * .3 + p.s * (7.2 + Math.sin(b.t * .9 + p.s) * 1.5), dt * 3); p.y = 10.8 + Math.sin(b.t * 1.3 + p.s * 2) * .9; } };
    b.onPhase = n => { buds.forEach(p => { p.hp = p.max; }); if (n === 2) w.emit('tear', b.x, 16); };
    b.script = function* (ph) {
      while (true) {
        b.want = 1; w.emit('charge', b.x, b.y); yield .8;
        if (ph === 0) for (let i = 0; i < 16; i++) { w.ring(b.x, b.y - 1, 3, 5, 0, i * .27); if (i % 3 === 0) w.emit('shoot', b.x, b.y); yield .17; }
        else if (ph === 1) for (let i = 0; i < 22; i++) { w.ring(b.x, b.y - 1, 2, 5.4, 0, i * .31); w.ring(b.x, b.y - 1, 2, 4.2, 3, -i * .23); if (i % 3 === 0) w.emit('shoot', b.x, b.y); yield .15; }
        else for (let i = 0; i < 5; i++) { w.ring(b.x, b.y - 1, 14, 4.6, i % 2 ? 3 : 0, i * .11); w.emit('shoot', b.x, b.y); yield .62; }
        yield .9; b.want = 0; yield .5;
        for (const p of buds) if (p.hp > 0) { for (let i = 0; i < 1 + ph; i++) { w.lance({ x: clamp(w.target().x + (i ? (w.r() - .5) * 10 : 0), -11, 11), w: 1.05, warn: .9, live: .45 }); yield .5; } }
        yield .9; if (ph > 0 && w.vines.length < 2) w.vine(8 + ph * 2, { side: w.r() < .5 ? -1 : 1, y: 11.5 }); if (ph === 2) w.spawnPests('thistle', { n: 8, form: 'wave' }); w.seedPods(8); yield 1;
      }
    }; return b;
  },
  fiddlehead(w) { // a coil you have to shoot through as it turns
    const b = new Boss(w, 'fiddlehead', true, 250); b.cuts = [.68, .36]; b.homeY = 11.6; const eye = b.part({ r: 1.1, hp: 1 }); b.N = 24; b.coil = Array.from({ length: b.N }, (_, i) => b.part({ r: .46, hp: 3, max: 3, own: 1, share: false, i, back: 0 })); b.un = 0; b.sweep = 0; b.spin = .55;
    b.move = dt => {
      b.y = lerp(b.y, b.homeY, Math.min(1, dt * 2)); b.x = lerp(b.x, Math.sin(b.t * .45) * (b.phase ? 4.5 : 2.5), Math.min(1, dt * 1.6)); b.a += b.spin * dt * (1 + b.phase * .35); eye.x = b.x; eye.y = b.y; b.un = lerp(b.un, b.unWant || 0, dt * 3);
      for (const p of b.coil) { const u = p.i / (b.N - 1), r = 2.15 + u * 2.1, a = b.a + u * TAU * 1.18, cx = b.x + Math.cos(a) * r, cy = b.y + Math.sin(a) * r * .82, wa = DOWN + b.sweep + Math.sin(u * 3 + b.t * 3) * .12, wx = b.x + Math.cos(wa) * (1.4 + u * 10), wy = b.y + Math.sin(wa) * (1.4 + u * 10); p.x = lerp(cx, wx, b.un); p.y = lerp(cy, wy, b.un); if (p.hp <= 0 && (p.back -= dt) <= 0) { p.hp = p.max; p.fl = 1; } }
    }; b.onPart = p => { p.back = 6; }; b.onPhase = () => { b.unWant = 0; b.coil.forEach(p => { p.hp = p.max; }); };
    b.script = function* (ph) {
      while (true) {
        for (let i = 0; i < 4 + ph; i++) { w.fan(b.x, b.y, w.aim(b.x, b.y), 3 + ph, .8, 6.2, 0); w.emit('shoot', b.x, b.y); yield .55; }
        yield .5; w.ring(b.x, b.y, 16 + ph * 3, 3.7, 1, b.t); w.emit('shoot', b.x, b.y); yield 1;
        if (ph > 0) { const s = w.r() < .5 ? -1 : 1; b.sweep = s * 1.25; w.emit('uncoil', b.x, b.y); w.lance({ x: clamp(b.x + s * 9, -11, 11), w: 2.2, warn: 1, live: .02, kind: 'sweepwarn' }); yield .9; b.unWant = 1; yield .7; const n = 46; for (let i = 0; i < n; i++) { b.sweep = s * (1.25 - 2.5 * i / n); yield .05; } b.unWant = 0; yield 1; }
        if (ph === 2) { w.vine(9, { side: w.r() < .5 ? -1 : 1, type: 'runner', y: 7 }); w.spawnPests('moth', { n: 2 }); yield 1; } w.seedPods(8); yield .6;
      }
    }; return b;
  },
  ghost(w) { // the real one has a heart that beats pink
    const b = new Boss(w, 'ghost', true, 300); b.cuts = [.68, .34]; const spots = [[-6, 11.6], [0, 13], [6, 11.6], [-3, 9.6], [3.2, 9.8]]; b.ghosts = [0, 1, 2].map(i => ({ part: b.part({ r: 1.5, hp: 1, off: true, i }), a: 0, want: 0, x: 0, y: 12, real: i === 0 })); b.homeY = 12;
    b.ghosts.forEach((g, i) => { if (i) g.part.own = 1; });
    b.move = dt => { for (const g of b.ghosts) { g.a = lerp(g.a, g.want, dt * 4); g.part.x = g.x + Math.sin(b.t * 1.2 + g.part.i * 2) * .5; g.part.y = g.y + Math.sin(b.t * 1.7 + g.part.i) * .35; g.part.off = g.a < .55; } const r = b.ghosts[0]; b.x = r.part.x; b.y = r.part.y; }; b.onPart = p => { const g = b.ghosts[p.i]; g.want = 0; w.ring(p.x, p.y, 9, 4.4, 3, b.t); };
    b.onPhase = n => { b.ghosts.forEach(g => { g.want = 0; }); w.dark = n === 2 ? 1 : w.S.dark || 0; };
    b.script = function* (ph) {
      while (true) {
        const s = [...spots].sort(() => w.r() - .5), n = 1 + Math.min(2, ph + 1); for (let i = 0; i < n; i++) { const g = b.ghosts[i]; g.x = s[i][0] * w.half / 9.4; g.y = s[i][1]; g.want = 1; g.part.hp = i ? 7 : 1; g.part.max = g.part.hp; } w.emit('appear', b.ghosts[0].x, b.ghosts[0].y); yield 1;
        for (let k = 0; k < 3; k++) { for (let i = 0; i < n; i++) { const g = b.ghosts[i]; if (g.want && g.part.hp > 0) { const a = w.aim(g.x, g.y, 5); for (let q = -2 - (ph > 1 ? 1 : 0); q <= 2 + (ph > 1 ? 1 : 0); q++) { const t = w.shot(g.part.x, g.part.y - .5, a + q * .28, 5.2, 3); if (t) { t.ax = Math.cos(a + Math.PI / 2) * q * -.8; t.ay = Math.sin(a + Math.PI / 2) * q * -.8; } } w.emit('shoot', g.x, g.y); } } yield .85; }
        yield .5; b.ghosts.forEach(g => { g.want = 0; }); w.emit('vanish', b.x, b.y); yield .8;
        if (ph > 0) { for (let i = 0; i < 3 + ph; i++) { w.lance({ x: clamp(w.target().x + (i % 2 ? 1 : -1) * i * 1.6, -w.half + 1, w.half - 1), w: .8, warn: .8, live: .35, kind: 'petal', name: 'a falling petal' }); yield .28; } yield .8; } if (ph === 2) { w.spawnPests('weevil', { n: 2 }); } w.seedPods(6); yield .3;
      }
    }; return b;
  },
  rotking(w) {
    const b = new Boss(w, 'rotking', true, 460); b.cuts = [.66, .33]; b.homeY = 13.2; const eyes = [-1, 1].map(s => b.part({ r: .95, hp: 1, s })), mouth = b.part({ r: 1.5, hp: 1, vuln: false, mouth: 1 }); b.kids = [-7.6, -3.8, 3.8, 7.6].map((x, i) => b.part({ r: .85, hp: 9, max: 9, own: 1, share: false, i, x, y: 9.6, back: 0, kid: 1 })); b.jaw = 0;
    b.move = dt => { b.y = lerp(b.y, b.homeY + Math.sin(b.t) * .15, Math.min(1, dt * 1.6)); b.x = lerp(b.x, Math.sin(b.t * .4) * (b.phase === 2 ? 5 : 1.5), Math.min(1, dt)); b.jaw = lerp(b.jaw, b.want || 0, dt * 6); eyes.forEach(p => { p.x = b.x + p.s * 1.7; p.y = b.y - 1.1; }); mouth.x = b.x; mouth.y = b.y - 2.5; mouth.vuln = b.jaw > .5; mouth.off = b.jaw < .3; for (const k of b.kids) { if (k.hp <= 0 && (k.back -= dt) <= 0) { k.hp = k.max; k.fl = 1; w.emit('sprout', k.x, k.y); } k.y = 9.6 + Math.sin(b.t * 1.4 + k.i) * .2; } };
    b.onPart = k => { k.back = 11; w.addPod(k.x, k.y, 2); }; b.onPhase = n => { b.want = 0; if (n === 2) w.emit('tear', b.x, 16); };
    b.script = function* (ph) {
      while (true) {
        for (let i = 0; i < 8 + ph * 4; i++) { const x = (w.r() - .5) * 22; w.shot(x, 15, DOWN + (w.r() - .5) * .3, 3.6 + w.r() * 1.6, 1); if (i % 4 === 0) w.emit('plop', x, 15); yield .16; } yield .4;
        for (let i = 0; i < 3; i++) { eyes.forEach(p => w.fan(p.x, p.y, w.aim(p.x, p.y), 3 + ph, .55, 6.6, 0)); w.emit('shoot', b.x, b.y); yield .55; } yield .6;
        b.want = 1; w.emit('inhale', b.x, b.y); yield .5; w.pull = { get x() { return b.x; }, get y() { return b.y - 2; }, f: 4 + ph * 1.1 }; for (let i = 0; i < 10; i++) { w.ring(b.x, b.y - 2.2, 4, 4.6, 2, i * .37); yield .26; } w.pull = null; b.want = 0; yield .5; w.ring(b.x, b.y - 2, 18 + ph * 4, 4.4, 1, b.t); w.emit('burp', b.x, b.y - 2); yield 1;
        if (ph > 0) { w.spawnPests(w.r() < .5 ? 'puff' : 'drill', { n: 2 + (ph > 1 ? 1 : 0) }); yield 1.2; } w.seedPods(6);
      }
    }; return b;
  },
  tangle(w) { // the last phase: the heart is only thirsty
    const b = new Boss(w, 'tangle', true, 760); b.cuts = [.7, .4]; b.homeY = 13.3; const eyes = [-1, 1].map(s => b.part({ r: .95, hp: 1, s })), shell = b.part({ r: 2.1, hp: 1, vuln: false }), heart = b.part({ r: 1.7, hp: 1, off: true, heart: 1 }); b.buds = [-9, -4.6, 4.6, 9].map((x, i) => b.part({ r: .72, hp: 13, max: 13, own: 1, share: false, i, bx: x, x, y: 10.4, back: 0 })); b.split = 0; b.bloom = 0; b.jaw = 0; b.guard = () => b.phase === 0 ? 1 - .15 * b.buds.filter(p => p.hp > 0).length : 1;
    b.move = dt => { b.y = lerp(b.y, b.homeY + Math.sin(b.t * .8) * .2, Math.min(1, dt * 1.6)); b.x = lerp(b.x, b.phase === 1 ? Math.sin(b.t * .55) * 6 : Math.sin(b.t * .3) * 1.4, Math.min(1, dt)); b.jaw = lerp(b.jaw, b.want || 0, dt * 7); b.split = lerp(b.split, b.phase === 2 ? 1 : 0, dt * 1.6); eyes.forEach(p => { p.x = b.x + p.s * 1.35; p.y = b.y - 1.2; p.off = b.phase === 2; }); shell.x = b.x; shell.y = b.y + 1; shell.off = b.phase === 2; heart.x = b.x; heart.y = b.y - .5; heart.off = b.split < .6; if (b.phase === 2) b.bloom = 1 - b.hp / (b.max * .4); for (const p of b.buds) { if (p.hp <= 0 && b.phase < 2 && (p.back -= dt) <= 0) { p.hp = p.max; } p.x = clamp(p.bx + b.x * .3 + Math.sin(b.t * .9 + p.i * 1.7) * 1.1, -11, 11); p.y = 10.4 + Math.sin(b.t * 1.2 + p.i * 2.2) * 1; } };
    b.onPart = p => { p.back = 13; w.addPod(p.x, p.y, 1); }; b.onPhase = n => { b.want = 0; w.emit('tear', b.x, 16); if (n === 2) { b.buds.forEach(p => { p.hp = 0; p.back = 99; }); w.emit('heart', b.x, b.y); } };
    const slam = function* (n, gap) { for (let i = 0; i < n; i++) { w.lance({ x: clamp(w.target().x + (i ? (w.r() - .5) * 13 : 0), -11.2, 11.2), w: 1.05, warn: .9, live: .42 }); yield gap; } };
    b.script = function* (ph) {
      while (true) {
        if (ph === 0) { yield* slam(4, .42); yield .8; b.want = 1; w.emit('charge', b.x, b.y); yield .6; for (let i = 0; i < 14; i++) { w.fan(b.x, b.y - 1.5, DOWN + Math.sin(i * .55) * .9, 3, .35, 6.2, 0); if (i % 2) w.emit('shoot', b.x, b.y); yield .17; } b.want = 0; yield .7; if (w.vines.length < 2) w.vine(12, { side: w.r() < .5 ? -1 : 1, y: 11.8 }); w.seedPods(9); yield 1.4; for (const p of b.buds) if (p.hp > 0) { w.ring(p.x, p.y, 7, 4, 1, b.t); yield .22; } yield 1; }
        else if (ph === 1) { for (let i = 0; i < 24; i++) { w.ring(b.x, b.y - 1, 3, 4.6, i % 2 ? 0 : 3, i * .29 * (i % 2 ? 1 : -1)); if (i % 3 === 0) w.emit('shoot', b.x, b.y); yield .14; } yield .8; w.lance({ axis: 'y', y: 2.2 + w.r() * 2, w: 1.1, warn: 1.1, live: .5, name: 'a sweeping root' }); yield .5; yield* slam(3, .4); yield 1; if (w.vines.length < 3) { w.vine(10, { side: -1, type: 'twin', y: 12 }); w.vine(8, { side: 1, type: 'runner', y: 10.6 }); } w.seedPods(9); yield 1.8; b.want = 1; yield .5; for (let i = 0; i < 3; i++) { w.ring(b.x, b.y - 1.4, 18, 4.3, 2, i * .17); w.emit('shoot', b.x, b.y); yield .6; } b.want = 0; yield .6; }
        else { yield* slam(3, .55); yield .6; for (let i = 0; i < 3; i++) { w.ring(b.x, b.y - .5, 14, 3.5, 3, i * .22); w.emit('beat', b.x, b.y); yield .8; } w.lance({ axis: 'y', y: 2 + w.r() * 4, w: 1, warn: 1.1, live: .45, name: 'a sweeping root' }); yield 1.4; w.seedPods(7); for (let i = 0; i < 10; i++) { w.shot((w.r() - .5) * 22, 15.4, DOWN, 4, 1); yield .15; } yield .6; }
      }
    }; return b;
  },
};
export const makeBoss = (w, k, big) => { const b = MAKE[k](w); b.name = NAMES[k]; b.big = ['bindweed', 'fiddlehead', 'ghost', 'rotking', 'tangle'].includes(k); return b; };
