// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Turns the short text of each screen into ground, pits, roots, vines and creatures.
import { SCREEN, T } from '../data/tuning.js';

const FOE = { L: 'leafback', M: 'mantis', P: 'puffcap', N: 'newt', W: 'wasp', C: 'crab', H: 'hornbill', S: 'scaleback', B: 'ragbat', K: 'cricket', V: 'moth', T: 'netman' };
const num = (s, d) => (s === undefined || s === '' ? d : parseFloat(s));

function split(str) { // tokens split on spaces outside brackets
  const out = []; let d = 0, c = '';
  for (const ch of str) {
    if (ch === '[') d++; if (ch === ']') d--;
    if (ch === ' ' && !d) { if (c) out.push(c); c = ''; } else c += ch;
  }
  if (c) out.push(c); return out;
}

export function compile(def, place) {
  const L = {
    id: def.id, name: def.name, place, kind: def.kind || 'level', screens: def.s.length, w: def.s.length * SCREEN,
    solids: [], pits: [], movers: [], vines: [], springs: [], thorns: [], foes: [], items: [], drops: [], bolts: [], zones: [],
    glows: [], checks: [], cams: [], wells: [], unders: [], decor: [], errors: [], features: [],
    wind: def.wind || null, tide: def.tide || null, dark: !!def.dark, chase: def.chase || null, boss: def.boss || null, par: def.par || 60, tune: def.tune || null
  };
  let oid = 0;
  const seg = (screen, x0, len, y, road) => ({ screen, x0, x1: x0 + len, y, road });

  function place_(list, s, inPit) {
    if (!list) return;
    const parts = list.split(' ').filter(Boolean);
    const spread = parts.filter(p => !/^[*^]/.test(p) && !/@/.test(p)).length; let k = 0;
    const len = s.x1 - s.x0;
    for (const raw of parts) {
      let [body, at] = raw.split('@');
      let x;
      if (at !== undefined) x = s.x0 + parseFloat(at);
      else if (/^[*^]/.test(body)) x = (s.x0 + s.x1) / 2;
      else { k++; x = s.x0 + len * k / (spread + 1); }
      const c = body[0], a = body.slice(1).split(':');
      const roof = s.road === 'under' ? T.roofUnder : null;
      if (c === '*') { const n = num(a[0], 5), h = num(a[1], 0.8), gap = Math.min(1, (len - 0.6) / Math.max(1, n)); for (let i = 0; i < n; i++) L.items.push({ t: 'dew', x: x + (i - (n - 1) / 2) * gap, y: s.y + h }); }
      else if (c === '^') { const n = num(a[0], 5), h = num(a[1], 2.6), w = num(a[2], len * 0.8); for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0; L.items.push({ t: 'dew', x: x + u * w / 2, y: s.y + 0.9 + h * (1 - u * u) }); } }
      else if (c === 'o') { oid++; L.items.push({ t: 'orchid', n: oid - 1, x, y: s.y + num(a[0], 0.9) }); }
      else if (c === 'Q') L.items.push({ t: 'quest', x, y: s.y + num(a[0], 0.7) });
      else if (c === 'h') L.items.push({ t: 'heart', x, y: s.y + num(a[0], 0.9) });
      else if (c === 'F') L.springs.push({ x, y: s.y, pow: num(a[0], 1), dir: num(a[1], 0) });
      else if (c === 't') L.thorns.push({ x0: x - num(a[0], 1.4) / 2, x1: x + num(a[0], 1.4) / 2, y: s.y, h: 0.65 });
      else if (c === 'i') L.drops.push({ x, y: roof ?? s.y + num(a[1], 6.2), floor: s.y, per: num(a[0], 0), ph: num(a[2], 0) });
      else if (c === 'z') L.bolts.push({ x, y: s.y, per: num(a[0], 3.2), ph: num(a[1], 0) });
      else if (c === 'g') L.glows.push({ x, y: s.y });
      else if (c === '_') { const w = num(a[0], 3), h = num(a[1], 2.5); L.solids.push({ x0: x - w / 2, x1: x + w / 2, yl: s.y + h, yr: s.y + h, b: s.y + h - 0.35, one: 1, kind: 'ledge', road: s.road }); }
      else if (c === 'c') { const w = num(a[0], 2), h = num(a[1], 0); L.movers.push({ t: 'crumble', x: x - w / 2, y: s.y + h, w, h: 0.35 }); }
      else if (c === 'D') { const w = num(a[0], len), cl = num(a[1], 1.2); const top = roof ?? s.y + num(a[2], 4.2); L.solids.push({ x0: x - w / 2, x1: x + w / 2, yl: top, yr: top, b: s.y + cl, kind: 'hang', road: s.road }); }
      else if (c === 'q') { const w = num(a[0], 1.6), h = num(a[1], 1.2); L.solids.push({ x0: x - w / 2, x1: x + w / 2, yl: s.y + h, yr: s.y + h, b: s.y - 0.5, kind: 'block', road: s.road }); }
      else if (c === 'k') { const w = num(a[0], len * 0.7), h = num(a[1], 6); L.zones.push({ t: 'up', x0: x - w / 2, x1: x + w / 2, y0: s.y - 3, y1: s.y + h }); }
      else if (c === 'v') L.vines.push({ x, y: s.y + num(a[1], 6.6), len: num(a[0], 5.4), sway: num(a[2], 0.14), rigid: 0 });
      else if (c === 'y') L.vines.push({ x, y: s.y + num(a[1], 5), len: num(a[0], 4.4), sway: 0, rigid: 1 });
      else if (c === 's') { const w = num(a[0], 1.6), h = num(a[1], 0); L.solids.push({ x0: x - w / 2, x1: x + w / 2, yl: s.y + h, yr: s.y + h, b: Math.max(s.y - 4, s.deep ?? -20), kind: 'stone', road: s.road }); }
      else if (c === 'r') { const w = num(a[0], 2.6), per = num(a[1], 4.5), ph = num(a[2], 0); L.movers.push({ t: 'raft', x: x - w / 2, y: s.y - 0.55, w, h: 0.45, ax: s.x0 + 0.15, bx: s.x1 - w - 0.15, per, ph }); }
      else if (c === 'l') { const w = num(a[0], 2.2), h0 = num(a[1], -0.4), h1 = num(a[2], 3), per = num(a[3], 4), ph = num(a[4], 0); L.movers.push({ t: 'lift', x: x - w / 2, y: s.y + h0, w, h: 0.4, ay: s.y + h0, by: s.y + h1, per, ph }); }
      else if (c === 'b') { const w = num(a[0], 2), per = num(a[1], 3.6), ph = num(a[2], 0); L.movers.push({ t: 'bubble', x: x - w / 2, y: s.y - 1.2, w, h: 0.5, top: s.y - 0.1, lo: s.y - 1.7, per, ph }); }
      else if (FOE[c]) L.foes.push({ t: FOE[c], x, y: s.y + (inPit ? num(a[0], 1.5) : num(a[0], 0)), road: s.road, lo: s.x0, hi: s.x1 });
      else L.errors.push(`unknown "${raw}"`);
    }
  }

  function road(kind) {
    const under = kind === 'under', base = under ? T.floorUnder : 0;
    let y = base;
    def.s.forEach((scr, si) => {
      const str = under ? scr.u : (typeof scr === 'string' ? scr : scr.o), X = si * SCREEN, hasU = typeof scr !== 'string' && scr.u;
      let x = X;
      const bottom = under ? base - 6 : (hasU ? T.roofUnder : T.pitDeep - 4);
      const solid = (len, yl, yr) => { L.solids.push({ x0: x, x1: x + len, yl, yr, b: bottom, kind: 'ground', road: kind, screen: si }); };
      if (!str) return; // solid rock below the over road
      if (under) L.unders.push({ x0: X, x1: X + SCREEN, si });
      for (const tk of split(str)) {
        const m = tk.match(/^([a-z\/]+|>)(-?[\d.]*)(?::(-?[\d.]+))?(?:\[(.*)\])?$/);
        if (!m) { L.errors.push(`${def.id} s${si + 1}: cannot read "${tk}"`); continue; }
        const [, c, n1, n2, deco] = m, len = num(n1, 0);
        const s = seg(si, x, len, y, kind);
        if (c === 'g') { solid(len, y, y); place_(deco, s); x += len; }
        else if (c === 'u') y += len;
        else if (c === 'd') y -= len;
        else if (c === '/') { const r = num(n2, 0); solid(len, y, y + r); s.y = y + r / 2; place_(deco, s); y += r; x += len; }
        else if (c === '>') { solid(len, y, y); L.zones.push({ t: 'flow', x0: x, x1: x + len, y0: y - 0.2, y1: y + 1.2, f: 3.4 }); place_(deco, s); x += len; }
        else if (c === 'x') { L.solids.push({ x0: x, x1: x + len, yl: T.roofUnder, yr: T.roofUnder, b: bottom, kind: 'fill', road: kind, screen: si }); x += len; }
        else if (c === 'p') {
          const deep = under ? base - 6 : hasU ? T.roofUnder + 0.5 : T.pitDeep;
          const fl = under ? y - 1.4 : hasU ? Math.min(T.fluid, y - 1.1) : (place === 'gorge' || place === 'ridge' ? T.pitDeep + 3 : Math.min(T.fluid - 0.3, y - 1.4));
          s.deep = deep;
          L.pits.push({ x0: x, x1: x + len, y: fl, top: y, b: deep, road: kind, seen: hasU });
          if (deep > bottom) L.solids.push({ x0: x, x1: x + len, yl: deep, yr: deep, b: bottom, kind: 'basin', road: kind, screen: si });
          place_(deco, s, true);
          L.features.push({ t: 'pit', x0: x, x1: x + len, y, road: kind, deco: deco || '' });
          if (len > 4.4 || deco) L.cams.push({ x0: x - 7, x1: x + len + 1, d: Math.min(T.camFar, 14 + len * 0.42), up: 0.4 });
          x += len;
        }
        else if (c === 'w') { // a well: an open shaft with a hanging root between the two roads
          L.wells.push({ x: x + len / 2, x0: x, x1: x + len, y });
          L.vines.push({ x: x + len / 2, y: y + 4.6, len: y + 4.6 - (T.floorUnder + 0.9), sway: 0, rigid: 1, root: 1 });
          place_(deco, s, true);
          L.features.push({ t: 'well', x0: x, x1: x + len, y, road: kind });
          L.cams.push({ x0: x - 8, x1: x + len + 5, d: T.camFar, up: -2.2 });
          x += len;
        }
        else if (c === 'tide') { solid(len, y - 1.2, y - 1.2); s.y = y - 1.2; L.zones.push({ t: 'tide', x0: x, x1: x + len, y0: y - 1.7, y1: y - 0.15, per: num(n2, 5) }); place_(deco, s); L.features.push({ t: 'tide', x0: x, x1: x + len, y, road: kind }); x += len; }
        else if (c === 'gust') { L.zones.push({ t: 'wind', x0: x, x1: x + (len || SCREEN), y0: y - 6, y1: y + 12, f: num(n2, 9), per: 3.6, duty: 0.45 }); }
        else L.errors.push(`${def.id} s${si + 1}: unknown "${tk}"`);
      }
      const used = x - X;
      if (used > SCREEN + 0.01) L.errors.push(`${def.id} s${si + 1} ${kind}: ${used.toFixed(1)} m is longer than ${SCREEN}`);
      else if (used < SCREEN - 0.01) { const len = SCREEN - used; if (under) L.solids.push({ x0: x, x1: x + len, yl: y, yr: y, b: bottom, kind: 'ground', road: kind, screen: si }); else solid(len, y, y); }
    });
    return y;
  }
  L.endY = road('over'); road('under');
  // close the under road at both ends of every run
  const U = L.unders.sort((a, b) => a.x0 - b.x0);
  U.forEach((u, i) => {
    if (i === 0 || U[i - 1].x1 < u.x0 - 0.01) L.solids.push({ x0: u.x0 - 1, x1: u.x0, yl: T.roofUnder + 0.2, yr: T.roofUnder + 0.2, b: T.floorUnder - 6, kind: 'wall', road: 'under' });
    if (i === U.length - 1 || U[i + 1].x0 > u.x1 + 0.01) L.solids.push({ x0: u.x1, x1: u.x1 + 1, yl: T.roofUnder + 0.2, yr: T.roofUnder + 0.2, b: T.floorUnder - 6, kind: 'wall', road: 'under' });
  });
  // world edges
  L.solids.push({ x0: -3, x1: 0, yl: 14, yr: 14, b: -20, kind: 'edge', road: 'over' }, { x0: L.w, x1: L.w + 3, yl: 14, yr: 14, b: -20, kind: 'edge', road: 'over' });
  L.solids.sort((a, b) => a.x0 - b.x0);
  const topAt = (x) => { let r = -99; for (const s of L.solids) if ((s.kind === 'ground') && s.road === 'over' && x >= s.x0 && x <= s.x1) r = Math.max(r, s.yl + (s.yr - s.yl) * (x - s.x0) / Math.max(0.01, s.x1 - s.x0)); return r; };
  for (let i = 0; i < def.s.length; i++) { let x = i * SCREEN + 1.4; while (topAt(x) < -50 && x < (i + 1) * SCREEN - 1) x += 0.5; L.checks.push({ i, x, y: topAt(x) }); }
  L.start = { x: L.checks[0].x + (L.boss ? 1.5 : 1), y: L.checks[0].y };
  L.goal = L.boss ? null : { x: L.w - 2.6, y: topAt(L.w - 2.6) };
  if (oid !== 3 && !L.boss) L.errors.push(`${def.id}: ${oid} secrets, needs 3`);
  return L;
}
