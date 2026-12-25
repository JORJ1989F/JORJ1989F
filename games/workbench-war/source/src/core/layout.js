// Workbench War. Produced by Jack Orville Rose Jr
// Turns a battle's list of pieces into solid shapes and a list of things to draw.
import { PIECES, WALLS } from '../data/pieces.js';
const D2 = Math.PI / 180;
export function layout(w) {
  const b = w.b, so = w.solids, H = b.hx, Z = b.hz; so.base = b.open ? (x, z) => (Math.abs(x) <= H && Math.abs(z) <= Z ? 0 : -Infinity) : (x, z) => 0; if (b.holes) { const f = so.base; so.base = (x, z) => { for (const h of b.holes) if (Math.abs(x - h[0]) < h[2] && Math.abs(z - h[1]) < h[3]) return -Infinity; return f(x, z); }; }
  if (b.deck) { so.base = () => -Infinity; } // only what is placed can be driven on
  const lip = b.lip || 'batten'; if (!b.open && !b.deck) { const L = WALLS[lip]; for (const [x, z, hx, hz] of [[0, Z + L.t, H + L.t * 2, L.t], [0, -Z - L.t, H + L.t * 2, L.t], [H + L.t, 0, L.t, Z], [-H - L.t, 0, L.t, Z]]) so.add({ k: 'b', x, z, hx, hz, y0: -1, y1: L.h, mat: L.mat, edge: 1 }); }
  for (const it of b.items) layout.item(w, it);
}
layout.item = (w, it, fresh) => {
  const [name, x, z, rot = 0, o = {}] = it, so = w.solids; if (name === 'pad') { w.pads.push({ x, z, y: o.y || 0, r: 2.6 }); w.nodes.push({ piece: 'pad', x, y: o.y || 0, z, rot: 0, s: 1 }); return; } if (name === 'tape' || name === 'nut') { w.pickups.push({ id: w.pickups.length + 1, kind: name, x, z, y: o.y ?? so.ground(x, z, 40, 0), on: true, t: 0 }); return; } if (name === 'button') { w.pickups.push({ id: w.pickups.length + 1, kind: name, x, z, y: o.y ?? so.ground(x, z, o.under ? .5 : 40, 0), on: true, once: true, t: 0 }); return; } if (name === 'slick') { w.slicks.push({ x, z, y: o.y || 0, r: o.r || 4, t: 1e9, kind: o.kind || 'oil', id: 'L' + w.slicks.length }); return; }
  const P = PIECES[name]; if (!P) throw new Error('no piece ' + name); const y = o.y || 0, r = rot * D2, c = Math.cos(r), s = Math.sin(r), k = o.s || 1; let pr = P.col; if (typeof pr === 'function') pr = pr(o, w.r); const node = { piece: name, x, y, z, rot: r, s: k, o, shapes: [], tag: o.tag, fresh }; if (!P.hidden) w.nodes.push(node); if (fresh) w.emit('node', { node });
  for (const q of pr) { const lx = (q.x || 0) * k, lz = (q.z || 0) * k; const sh = so.add({ mat: P.mat || 'wood', hp: P.hp ? P.hp * (o.hp || 1) : Infinity, ...q, x: x + lx * c + lz * s, z: z - lx * s + lz * c, rot: r + (q.rot || 0) * D2, hx: (q.hx || 1) * k, hz: (q.hz || 1) * k, r: (q.r || 1) * k, y0: y + (q.y0 || 0) * k, y1: y + q.y1 * k, h0: y + (q.h0 || 0) * k, thick: (q.thick || 0) * k, tag: o.tag, node, piece: name, stack: q.stack ? node : null, button: o.button && !node.shapes.length ? 1 : 0, drop: o.drop && !node.shapes.length ? o.drop : null, pair: P.hp && !q.stack ? node : null, fresh }); node.shapes.push(sh); if (q.piston) { sh.y0 = -7; w.movers.push({ f: (t) => { const k = w.pump ?? 1, a = (o.ph || 0) + t * 6.2832 / (o.per || 9) * k; sh.y1 = .05 + (o.hi ?? 3.2) * (.5 - .5 * Math.cos(a)); node.y = sh.y1; } }); } }
};
