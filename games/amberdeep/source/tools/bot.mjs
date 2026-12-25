// Amberdeep. Produced by Jack Orville Rose Jr. A robot that plays by the same controls as a person: it sees moles, steers to beads, turns and pumps when cornered.
import { W, SOILS } from '../src/data/rules.js';
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export class Bot {
  constructor(skill = 1, rand = Math.random) { this.skill = skill; this.rand = rand; this.d = null; this.t = 0; }
  // a person needs time to react: lag is in steps of 1/120 s
  think(s, dt) { const o = this.plan(s, dt); if (!this.lag) return o; (this.q ||= []).push(o); return this.q.length > this.lag ? this.q.shift() : { x: 0, y: 0, hit: false, hold: false }; }
  // returns { x, y, hit, hold }
  plan(s, dt) {
    const P = s.P, out = { x: 0, y: 0, hit: false, hold: false }; this.t -= dt;
    const foe = m => (m.st === 'hunt' || m.st === 'puff' || m.st === 'daze') && !m.friend; let near = null, nd = 1e9; for (const m of s.moles) if (foe(m)) { const d = Math.abs(m.x - P.x) + Math.abs(m.y - P.y); if (d < nd) { nd = d; near = m; } }
    const t = s.pumpTarget(); if (t && t.st !== 'flee' && Math.hypot(t.x - P.x, t.y - P.y) < 4 && s.moles.filter(m => foe(m) && m.st === 'hunt' && m !== t && Math.abs(m.x - P.x) + Math.abs(m.y - P.y) < 2.6).length === 0) { out.hit = this.rand() < .25 * this.skill; out.hold = true; return out; }
    const mid = P.tx !== P.cx || P.ty !== P.cy, prog = Math.abs(P.x - P.cx) + Math.abs(P.y - P.cy), key = P.tx + ',' + P.ty + ',' + mid; if (this.d && nd > 2.6 && ((mid && prog < .45) || (key === this.key && this.t > 0))) { out.x = this.d[0]; out.y = this.d[1]; return out; } this.key = key; this.t = mid ? .4 : .1;
    const N = s.N, D = new Float32Array(N).fill(1e9), danger = new Float32Array(N); for (const m of s.moles) if (foe(m)) for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const c = s.idx(m.cx + x, m.cy + y); if (c >= 0) { const d = Math.abs(x) + Math.abs(y); if (d < 6) danger[c] += (6 - d) ** 2 * 1.1 * this.skill; } }
    for (const r of s.rocks) if (r.st === 'wobble' || r.st === 'fall') for (let y = 1; y < 6; y++) { const c = s.idx(r.cx, r.cy + y); if (c >= 0) danger[c] += 60; }
    for (const r of s.rocks) if (r.st === 'rest') { const c = s.idx(r.cx, r.cy + 1); if (c >= 0) danger[c] += 5; } for (const v of s.vents) if (v.on) for (const c of v.cells) danger[c] += 200; for (const v of s.vents) { const k = v.t % v.every; if (k > v.every - 3) for (let i = 1; i <= v.len; i++) { const c = s.idx(v.x + v.dx * i, v.y + v.dy * i); if (c >= 0) danger[c] += 25; } }
    for (const p of s.pools) if (p.vol > 0) for (const c of p.cells) for (const [dx, dy] of DIRS) { const n = s.idx(c % W + dx, (c / W | 0) + dy); if (n >= 0) danger[n] += 80; }
    for (const [c] of s.lava) for (const [dx, dy] of DIRS) { const n = s.idx(c % W + dx, (c / W | 0) + dy); if (n >= 0) danger[n] += 80; }
    const q = [], goals = s.power > .8 ? s.moles.filter(m => m.st === 'flee').map(m => m.cx + m.cy * W) : []; for (const c of [...s.beads, ...s.suns, ...goals]) { D[c] = goals.includes(c) ? -6 : 0; q.push(c); } if (s.keep) { D[s.keep.c] = -3; q.push(s.keep.c); }
    const step = c => { const so = s.soil[c]; return 1 + (so ? 6.6 / Math.max(.1, SOILS[so].dig) - .3 : 0) + danger[c]; }; const heap = q.map(c => [D[c], c]).sort((a, b) => a[0] - b[0]);
    const push = (v, c) => { let i = heap.length; heap.push([v, c]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const a = heap[0], b = heap.pop(); if (heap.length) { heap[0] = b; let i = 0; for (;;) { let l = i * 2 + 1; if (l >= heap.length) break; if (l + 1 < heap.length && heap[l + 1][0] < heap[l][0]) l++; if (heap[i][0] <= heap[l][0]) break; [heap[l], heap[i]] = [heap[i], heap[l]]; i = l; } } return a; };
    while (heap.length) { const [v, c] = pop(); if (v > D[c]) continue; const cc = step(c); for (const [dx, dy] of DIRS) { const n = s.idx(c % W + dx, (c / W | 0) + dy); if (n < 0 || !s.canDig(n)) continue; if (v + cc < D[n]) { D[n] = v + cc; push(D[n], n); } } }
    let b = 1e9, bd = null; const bx = P.tx, by = P.ty; for (const d of DIRS) { const n = s.idx(bx + d[0], by + d[1]); if (n < 0 || !s.canDig(n)) continue; const v = D[n] + step(n) + (mid && s.beads.has(P.tx + P.ty * W) && nd > 1.6 && d[0] === -P.dx && d[1] === -P.dy ? 30 : 0) + (this.d && d[0] === -this.d[0] && d[1] === -this.d[1] ? .6 : 0); if (v < b) { b = v; bd = d; } } if (bd) { out.x = bd[0]; out.y = bd[1]; this.d = bd; } return out;
  }
}
