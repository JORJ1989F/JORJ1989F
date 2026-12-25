/* Tidelost: its battle rules. A tide gauge from -3 to +3 replaces the chords, and skills grow with use. */
const RANKS = [0, 5, 14, 28, 48];                        // uses needed for ranks 1 to 5
const rankOf = (h, id) => { const n = (h.prac || {})[id] || 0; let r = 1; while (r < 5 && n >= RANKS[r]) r++; return r; };

class TideBattle extends Battle {
  constructor(...a) { super(...a); this.tide = 0; }
  act(u, id, picks, timed) {
    const sk = SKILLS[id], hero = u.side === 'hero'; let boost = 1;
    if (hero) { const h = u.ref; h.prac = h.prac || {}; const was = rankOf(h, id); boost = 1 + .08 * (was - 1); h.prac[id] = (h.prac[id] || 0) + 1; if (rankOf(h, id) > was) this.grew = { u, id, rank: was + 1 }; }
    if (sk.kind === 'hush' && !this.tide) return [{ type: 'hush', had: 0 }];
    const atk = u.atk, mag = u.mag; u.atk *= boost; u.mag *= boost; const use = sk.use; if (use === 'both') sk.use = u.atk > u.mag ? 'atk' : 'mag';
    this.notes = { size: 1, clear: () => { this.tide = 0; }, has: () => false, add() { } };
    const ev = super.act(u, id, picks, timed); u.atk = atk; u.mag = mag; sk.use = use;
    if (!hero && sk.pull && this.alive('hero').length) this.push(sk.pull, ev, false);
    if (this.grew) { ev.push({ type: 'rank', t: this.grew.u, id: this.grew.id, rank: this.grew.rank }); this.grew = null; }
    return ev;
  }
  plan(f) { this.notes = { size: Math.abs(this.tide) > 1 ? 1 : 0, clear: () => { this.tide = 0; }, has: () => false }; return super.plan(f); }
  ring(tone, ev) { this.push(tone === 'flow' ? 1 : -1, ev, true); }
  push(n, ev, hero) {
    this.tide = Math.max(hero ? -3 : -2, Math.min(hero ? 3 : 2, this.tide + n)); ev.push({ type: 'tide', v: this.tide, n, hero });
    if (Math.abs(this.tide) < 3 || !this.alive('foe').length) return;
    const high = this.tide > 0, hs = this.alive('hero'), loud = 1 + Math.max(0, ...hs.map(h => (CHARMS[h.ref.charm] || {}).chord || 0)); this.tide = 0; ev.push({ type: high ? 'breaker' : 'drawback' });
    if (high) {
      const pow = hs.reduce((s, h) => s + Math.max(h.atk, h.mag), 0) / hs.length * (1.25 + this.bells * .14) * loud * 1.25 * this.diff.out;
      for (const f of this.alive('foe')) { if (f.charging) { f.charging = null; ev.push({ type: 'status', t: f, k: 'broken' }); } this.hurt(f, pow * (.95 + this.rand() * .1) * 55 / (55 + f.def * .5), ev, { el: 'breaker' }); if (f.hp > 0) { f.t += this.span(f) * (f.boss ? .3 : .7); ev.push({ type: 'status', t: f, k: 'delay' }); } }
    } else for (const h of hs) { for (const k of ['poison', 'slow', 'down']) delete h.st[k]; this.heal(h, h.maxhp * .2 * loud, ev); h.oil = Math.min(h.maxoil, h.oil + 5); }
  }
}
if (typeof module !== 'undefined') module.exports = { TideBattle, rankOf, RANKS };
