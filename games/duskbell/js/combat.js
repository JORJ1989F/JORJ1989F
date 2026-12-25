/* Duskbell: battle rules only. The screen plays back the events this returns. */
if (typeof module !== 'undefined') Object.assign(globalThis, require('./data.js'));

const DIFF = { story: { out: 1.2, in: .65 }, normal: { out: 1, in: 1 }, hard: { out: .95, in: 1.3 } };

function heroStats(h) {
  const d = HEROES[h.id], L = h.level, c = CHARMS[h.charm] || {}, s = {};
  STATS.forEach((k, i) => s[k] = d.base[i] + d.gain[i] * (L - 1));
  const p = ARM_POWER[h.arm];
  if (d.use === 'atk') s.atk += p, s.mag += p * .4;
  else if (d.use === 'mag') s.mag += p, s.atk += p * .3;
  else s.atk += p * .85, s.mag += p * .85;
  s.def += COAT_DEF[h.coat]; s.hp += COAT_HP[h.coat];
  s.hp *= 1 + (c.hp || 0); s.spd *= 1 + (c.spd || 0); s.def *= 1 + (c.def || 0);
  s.atk *= 1 + (c.pow || 0); s.mag *= 1 + (c.pow || 0);
  s.crit = d.crit + (c.crit || 0);
  for (const k of ['hp', 'oil']) s[k] = Math.round(s[k]);
  return s;
}
const Hook = { skills: null };                          // a game can decide for itself what a hero knows
const knownSkills = h => Hook.skills ? Hook.skills(h) : HEROES[h.id].learn.filter(([l]) => l <= h.level).map(([, s]) => s);
const skillCost = (h, id) => Math.ceil((SKILLS[id].cost || 0) * (1 - ((CHARMS[h.charm] || {}).cost || 0)));

class Battle {
  constructor(party, foeIds, opt = {}) {
    this.rand = opt.rand || Math.random;
    this.diff = DIFF[opt.difficulty || 'normal'];
    this.bells = opt.bells || 0;
    this.notes = new Set();
    this.gold = 0;
    this.heroes = party.map((h, i) => {
      const s = heroStats(h);
      return { side: 'hero', key: h.id, ref: h, i, name: h.name, level: h.level, maxhp: s.hp, hp: Math.min(h.hp, s.hp), maxoil: s.oil, oil: Math.min(h.oil, s.oil),
        atk: s.atk, mag: s.mag, def: s.def, spd: s.spd, crit: s.crit, st: {}, shield: 0, weak: [], resist: [] };
    });
    const seen = {};
    this.foes = foeIds.map((id, i) => {
      const f = FOES[id], n = foeIds.filter(x => x === id).length;
      seen[id] = (seen[id] || 0) + 1;
      return { side: 'foe', key: id, i, name: f.name + (n > 1 ? ' ' + 'ABCD'[seen[id] - 1] : ''), maxhp: f.hp, hp: f.hp, oil: 0, maxoil: 0,
        atk: f.atk, mag: f.atk, def: f.def, spd: f.spd, crit: .04, st: {}, shield: 0, weak: f.weak, resist: f.resist, boss: f.boss, moves: f.moves };
    });
    for (const u of this.units) u.t = this.span(u) * (.35 + this.rand() * .5);
    if (opt.edge === 'party') this.foes.forEach(f => f.t += 9);
    if (opt.edge === 'foe') this.heroes.forEach(h => h.t += 5);
  }
  get units() { return [...this.heroes, ...this.foes]; }
  alive(side) { return this[side === 'hero' ? 'heroes' : 'foes'].filter(u => u.hp > 0); }
  span(u) { return 100 / (u.spd * (u.st.haste ? 1.4 : 1) * (u.st.slow ? .65 : 1)); }
  get over() { return !this.alive('foe').length ? 'win' : !this.alive('hero').length ? 'lose' : null; }

  order(n = 8) {                                        // who acts next, for the timeline
    const q = this.units.filter(u => u.hp > 0).map(u => ({ u, t: u.t })), out = [];
    while (out.length < n && q.length) { q.sort((a, b) => a.t - b.t); out.push(q[0].u); q[0].t += this.span(q[0].u); }
    return out;
  }
  next() {                                              // start the next unit's turn
    const u = this.units.filter(x => x.hp > 0).sort((a, b) => a.t - b.t)[0], ev = [];
    const now = u.t; for (const x of this.units) x.t -= now;
    if (u.st.poison) { const d = Math.max(1, Math.round(u.maxhp * (u.boss ? .02 : .08))); this.hurt(u, d, ev, { el: 'poison' }); }
    if (u.hp > 0 && u.st.regen) this.heal(u, Math.round(u.maxhp * .08), ev);
    u.stunned = !!u.st.stun;
    for (const k in u.st) if (--u.st[k] <= 0) delete u.st[k];
    return { unit: u, events: ev };
  }
  finish(u) { u.t += this.span(u); }

  targets(u, sk) {                                      // legal targets for a skill or item
    const mine = u.side, other = mine === 'hero' ? 'foe' : 'hero';
    switch (sk.to) {
      case 'foe': case 'foes': return this.alive(other);
      case 'ally': case 'allies': return this.alive(mine);
      case 'self': return [u];
      case 'fallen': return this[mine === 'hero' ? 'heroes' : 'foes'].filter(x => x.hp <= 0);
    }
    return [];
  }
  hurt(t, dmg, ev, more = {}) {
    if (t.shield > 0) { const s = Math.min(t.shield, dmg); t.shield -= s; dmg -= s; more.blocked = Math.round(s); }
    dmg = Math.round(dmg); t.hp = Math.max(0, t.hp - dmg);
    ev.push({ type: 'hit', t, dmg, ...more });
    if (t.hp <= 0) { t.st = {}; t.shield = 0; t.charging = null; ev.push({ type: 'ko', t }); }
  }
  heal(t, n, ev) { if (t.hp <= 0) return; n = Math.min(Math.round(n), t.maxhp - t.hp); t.hp += n; ev.push({ type: 'heal', t, n }); }
  give(t, add, ev) { for (const k in add) { if (t.boss && (k === 'stun')) continue; t.st[k] = Math.max(t.st[k] || 0, add[k] + (t.side === 'hero' && k !== 'slow' && k !== 'down' && k !== 'poison' ? 1 : 0)); ev.push({ type: 'status', t, k }); } }

  strike(u, t, sk, timed, ev) {
    if (t.st.evade && this.rand() < .5) return ev.push({ type: 'miss', t });
    let d = sk.pow * u[sk.use || 'atk'] * (.93 + this.rand() * .14) * 55 / (55 + t.def * (t.st.down ? .5 : 1));
    d *= u.side === 'hero' ? 1.25 * this.diff.out : 1.15 * this.diff.in;
    const weak = t.weak.includes(sk.el), resist = t.resist.includes(sk.el), crit = this.rand() < u.crit + (sk.crit || 0);
    if (weak) d *= 1.5; if (resist) d *= .55; if (crit) d *= 1.6;
    if (u.st.up) d *= 1.3; if (t.st.guard) d *= .5; if (t.stunned || t.st.stun) d *= 1.25;
    if (timed) d *= u.side === 'hero' ? 1.25 : .6;
    if (sk.drain && t.oil) { const o = Math.min(t.oil, sk.drain); t.oil -= o; ev.push({ type: 'oil', t, n: -o }); }
    this.hurt(t, Math.max(1, d), ev, { el: sk.el, weak, resist, crit, timed, by: u });
    if (t.hp > 0) {
      if (sk.give) this.give(t, sk.give, ev);
      if (sk.delay) { t.t += this.span(t) * sk.delay * (t.boss ? .5 : 1); ev.push({ type: 'status', t, k: 'delay' }); }
    }
  }

  /* Perform a skill. timed = the player's button press was on time. */
  act(u, id, picks, timed = false) {
    const sk = SKILLS[id], ev = [];
    if (u.side === 'hero') { u.oil = Math.max(0, u.oil - skillCost(u.ref, id)); if (sk.gain) { const g = Math.min(sk.gain, u.maxoil - u.oil); u.oil += g; } }
    const ts = sk.to === 'foes' || sk.to === 'allies' ? this.targets(u, sk) : sk.to === 'self' ? [u] : picks;
    if (sk.kind === 'hit') for (const t of ts) for (let i = 0; i < (sk.hits || 1); i++) if (t.hp > 0) this.strike(u, t, sk, timed, ev);
    if (sk.kind === 'heal') for (const t of ts) {
      const amt = sk.frac ? t.maxhp * sk.frac : sk.pow * u.mag * (timed ? 1.25 : 1) + 6;
      if (sk.cleanse) for (const k of ['poison', 'slow', 'down']) delete t.st[k];
      this.heal(t, amt, ev); if (sk.add) this.give(t, sk.add, ev);
      if (sk.oil && t !== u) { const o = Math.min(sk.oil, t.maxoil - t.oil); t.oil += o; if (o) ev.push({ type: 'oil', t, n: o }); }
    }
    if (sk.kind === 'buff') for (const t of ts) { if (sk.add) this.give(t, sk.add, ev); if (sk.shield) { t.shield = Math.round(t.maxhp * sk.shield); ev.push({ type: 'status', t, k: 'shield' }); } }
    if (sk.kind === 'revive') for (const t of ts) this.revive(t, sk.frac, ev);
    if (sk.kind === 'hush') { const had = this.notes.size; this.notes.clear(); ev.push({ type: 'hush', had }); }
    if (sk.steal) { const g = 6 + Math.round(u.level * 3 * (.7 + this.rand() * .6)); this.gold += g; ev.push({ type: 'coins', t: ts[0], n: g }); }
    if (u.side === 'hero' && sk.tone) this.ring(sk.tone, ev);
    return ev;
  }
  revive(t, frac, ev) { if (t.hp > 0) return; t.hp = Math.max(1, Math.round(t.maxhp * frac)); t.st = {}; t.t = this.span(t) * .8; ev.push({ type: 'revive', t }); }

  ring(tone, ev) {
    this.notes.add(tone); ev.push({ type: 'note', tone });
    if (this.notes.size < 3 || !this.alive('foe').length) return;
    this.notes.clear(); ev.push({ type: 'chord' });
    const hs = this.alive('hero'), loud = 1 + Math.max(0, ...hs.map(h => (CHARMS[h.ref.charm] || {}).chord || 0));
    const pow = hs.reduce((s, h) => s + Math.max(h.atk, h.mag), 0) / hs.length * (.95 + this.bells * .12) * loud * 1.25 * this.diff.out;
    for (const f of this.alive('foe')) {
      if (f.charging) { f.charging = null; ev.push({ type: 'status', t: f, k: 'broken' }); }
      this.hurt(f, pow * (.95 + this.rand() * .1) * 55 / (55 + f.def * .5), ev, { el: 'chord' });
      if (f.hp > 0) { f.t += this.span(f) * (f.boss ? .3 : .7); ev.push({ type: 'status', t: f, k: 'delay' }); }
    }
    for (const h of hs) { this.heal(h, h.maxhp * .1 * loud, ev); h.oil = Math.min(h.maxoil, h.oil + 3); }
  }

  useItem(u, id, picks) {
    const it = ITEMS[id], ev = [];
    const ts = it.to === 'allies' ? this.alive('hero') : it.to === 'foes' ? this.alive('foe') : picks;
    for (const t of ts) {
      if (it.heal) this.heal(t, t.maxhp * it.heal, ev);
      if (it.oil) { const o = Math.min(Math.round(t.maxoil * it.oil), t.maxoil - t.oil); t.oil += o; ev.push({ type: 'oil', t, n: o }); }
      if (it.revive) this.revive(t, it.revive, ev);
      if (it.dmg) this.hurt(t, (18 + u.level * 9) * (t.weak.includes('ember') ? 1.5 : t.resist.includes('ember') ? .55 : 1), ev, { el: 'ember', weak: t.weak.includes('ember') });
    }
    return ev;
  }

  /* What a foe does on its turn. */
  plan(f) {
    if (f.charging) { const id = f.charging; f.charging = null; return { id, picks: this.aim(f, SKILLS[id]) }; }
    let moves = f.moves.filter(([id]) => {
      if (id === 'hush') return this.notes.size > 0;
      if (id === 'rewind' || id === 'mend') return f.hp < f.maxhp * .6;
      if (id === 'shellup' || id === 'harden') return !f.st.guard;
      if (id === 'howl') return !f.st.up;
      return id !== f.last || f.moves.length < 3;
    });
    if (!moves.length) moves = f.moves.slice(0, 1);
    let r = this.rand() * moves.reduce((s, m) => s + m[1], 0), id = moves[0][0];
    for (const [m, w] of moves) if ((r -= w) <= 0) { id = m; break; }
    f.last = id;
    if (SKILLS[id].charge) { f.charging = id; return { charge: SKILLS[id].charge }; }
    return { id, picks: this.aim(f, SKILLS[id]) };
  }
  aim(f, sk) {
    const ts = this.targets(f, sk); if (sk.to !== 'foe') return ts;
    const taunt = ts.find(t => t.st.taunt); if (taunt) return [taunt];
    const w = ts.map(t => t.i === 0 ? 3.2 : t.i === 1 ? 2.4 : 1.6); let r = this.rand() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < ts.length; i++) if ((r -= w[i]) <= 0) return [ts[i]];
    return [ts[0]];
  }

  spoils() {
    const xp = this.foes.reduce((s, f) => s + FOES[f.key].xp, 0), gold = this.foes.reduce((s, f) => s + FOES[f.key].gold, 0) + this.gold;
    for (const h of this.heroes) { h.ref.hp = Math.max(1, h.hp); h.ref.oil = h.oil; }
    return { xp, gold };
  }
}

function gainXP(h, xp) {                                // returns a list of { level, learned }
  const ups = []; h.xp += xp;
  while (h.level < MAX_LEVEL && h.xp >= need(h.level)) {
    h.xp -= need(h.level); const a = heroStats(h); h.level++; const b = heroStats(h);
    h.hp = Math.min(b.hp, h.hp + (b.hp - a.hp) + Math.round(b.hp * .25)); h.oil = Math.min(b.oil, h.oil + (b.oil - a.oil) + Math.round(b.oil * .25));
    ups.push({ level: h.level, learned: HEROES[h.id].learn.filter(([l]) => l === h.level).map(([, s]) => s) });
  }
  return ups;
}
const newHero = (id, name) => { const h = { id, name: name || HEROES[id].name, level: 1, xp: 0, arm: 0, coat: 0, charm: null }; if (HEROES[id].wear) h.wear = HEROES[id].wear, h.prac = {}; const s = heroStats(h); h.hp = s.hp; h.oil = s.oil; return h; };

if (typeof module !== 'undefined') module.exports = { Hook, Battle, heroStats, knownSkills, skillCost, gainXP, newHero, DIFF };
