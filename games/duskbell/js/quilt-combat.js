/* Quiltwake: its battle rules. Heroes change costume in mid-fight; five different costumes start a pillow fight. */
const WEAR_NEED = [0, 5, 14, 28], PILLOWS = 5;           // times worn, by anyone, before each move is learned
const wearRank = (h, id) => { const n = (h.prac || {})[id] || 0; let r = 1; while (r < 4 && n >= WEAR_NEED[r]) r++; return r; };
const quiltSkills = h => [...HEROES[h.id].learn.filter(([l]) => l <= h.level).map(([, s]) => s), ...DRESS[h.wear].moves.slice(0, wearRank(h, h.wear))];

class QuiltBattle extends Battle {
  constructor(...a) { super(...a); for (const u of this.heroes) { u.plain = [u.atk, u.mag, u.def, u.spd]; this.fit(u); } this.notes = new Set(a[0][0].puff || []); }
  spoils() { for (const h of this.heroes) h.ref.puff = [...this.notes]; return super.spoils(); }  // feathers carry over
  fit(u) { const d = DRESS[u.ref.wear];['atk', 'mag', 'def', 'spd'].forEach((k, i) => u[k] = u.plain[i] * d.mult[i]); u.resist = d.resist; }
  change(u, id) { u.ref.wear = id; this.fit(u); }
  act(u, id, picks, timed) {
    const sk = SKILLS[id], use = sk.use; if (use === 'both') sk.use = u.atk > u.mag ? 'atk' : 'mag';
    const ev = super.act(u, id, picks, timed); sk.use = use; if (u.side === 'hero') { this.wore(u, ev); this.feather(u.ref.wear, ev); if (sk.feather) { const spare = Object.keys(DRESS).find(k => !this.notes.has(k)); if (this.notes.size && spare) this.feather(spare, ev, true); } } return ev;
  }
  wore(u, ev) { const c = u.ref.wear, was = wearRank(u.ref, c); for (const h of this.heroes) { h.ref.prac = h.ref.prac || {}; h.ref.prac[c] = (h.ref.prac[c] || 0) + 1; } const now = wearRank(u.ref, c); if (now > was) ev.push({ type: 'learn', t: u, id: DRESS[c].moves[now - 1], dress: c }); }
  feather(c, ev, extra) {
    if (this.notes.has(c)) return; this.notes.add(c); ev.push({ type: 'feather', c, n: this.notes.size, extra });
    if (this.notes.size < PILLOWS || !this.alive('foe').length) return;
    this.notes.clear(); ev.push({ type: 'pillow' }); const hs = this.alive('hero'), loud = 1 + Math.max(0, ...hs.map(h => (CHARMS[h.ref.charm] || {}).chord || 0)), pow = hs.reduce((s, h) => s + Math.max(h.atk, h.mag), 0) / hs.length * (1.45 + this.bells * .16) * loud * 1.25 * this.diff.out;
    for (const f of this.alive('foe')) { if (f.charging) { f.charging = null; ev.push({ type: 'status', t: f, k: 'broken' }); } this.hurt(f, pow * (.95 + this.rand() * .1) * 55 / (55 + f.def * .5), ev, { el: 'pillow' }); if (f.hp > 0) { f.t += this.span(f) * (f.boss ? .35 : .8); ev.push({ type: 'status', t: f, k: 'delay' }); } }
    for (const h of hs) { this.heal(h, h.maxhp * .1 * loud, ev); h.oil = Math.min(h.maxoil, h.oil + 4); }
  }
}
if (typeof module !== 'undefined') module.exports = { QuiltBattle, wearRank, quiltSkills, WEAR_NEED, PILLOWS };
