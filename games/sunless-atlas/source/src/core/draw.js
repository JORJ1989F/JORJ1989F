// Sunless Atlas. Produced by Jack Orville Rose Jr. Turns drawing notes into a chart.
//   c x0,r0,x1,r1  open a box      k x0,r0,x1,r1  open a cave with a rough roof      s x0,r0,x1,r1  solid box      x,r text  write marks (a*5 repeats)
export function draw(text, w, h, seed) {
  const G = Array.from({ length: h }, () => Array(w).fill('#')); let n = seed * 7919 + 13; const rnd = () => (n = (n * 48271) % 2147483647) / 2147483647;
  const put = (x, r, ch) => { if (x >= 0 && r >= 0 && x < w && r < h) G[r][x] = ch; };
  for (const line of text.trim().split(/\n|;/)) { const q = line.trim(); if (!q || q[0] == '!') continue; const m = q.match(/^([cks])\s+(-?\d+),(-?\d+),(-?\d+),(-?\d+)$/);
    if (m) { const [x0, r0, x1, r1] = m.slice(2).map(Number); if (m[1] != 'k') { for (let r = r0; r <= r1; r++) for (let x = x0; x <= x1; x++) if (m[1] == 's' || G[r]?.[x] == '#') put(x, r, m[1] == 's' ? '#' : '.'); continue; }
      let top = 1; const hh = r1 - r0; for (let x = x0; x <= x1; x++) { if (rnd() < .45) top += rnd() < .5 ? -1 : 1; top = Math.max(0, Math.min(hh > 7 ? 3 : 1, top)); const e = Math.min(x - x0, x1 - x), round = hh > 5 ? Math.max(0, 3 - e) : Math.max(0, 1 - e); for (let r = r0 + Math.max(top, round); r <= r1; r++) if (G[r]?.[x] == '#') put(x, r, '.'); } continue; }
    const t = q.match(/^(-?\d+),(-?\d+)\s+(.+)$/); if (!t) { console.warn('cannot read', q); continue; } const s = t[3].replace(/(.)\*(\d+)/g, (_, c, k) => c.repeat(+k)); for (let i = 0; i < s.length; i++) if (s[i] != ' ' && s[i] != '_') put(+t[1] + i, +t[2], s[i]); }
  return G.map(r => r.join(''));
}
