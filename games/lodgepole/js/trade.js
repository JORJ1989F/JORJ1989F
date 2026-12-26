// What you get better at, what wears out, what goes bad, and what four walls do to you.
import { clamp, lerp } from './util.js';
import { U } from './gfx.js';
const R = Math.random;
export const SKILLS = {
  fire: ['Fire', 'A coal by hand takes less time and goes out less often.'], cook: ['Cooking', 'More comes out of the same meat.'], trap: ['Trapping', 'Snares and deadfalls catch more.'], shoot: ['Shooting', 'Steadier with a gun or a bow.'],
  wood: ['Woodcraft', 'Tools stay sharp longer and a log splits into more.'], heal: ['Doctoring', 'You mend faster.'], fish: ['Fishing', 'The line holds against bigger fish.'], forage: ['Foraging', 'You find a little extra.']
};
export const LEVEL = ['New to it', 'Learning', 'Handy', 'Good', 'Very good', 'Second nature'];
export const TOOLS = { axe: ['edge', .50], knife: ['edge', .55], spear: ['wood', 2.2], spearI: ['wood', 1.2], gig: ['wood', 1.6], bow: ['wood', 1.1], rod: ['wood', .8], rifle: ['gun', 2.4], shotgun: ['gun', 2.8] };
const KEEP = { venison: 42, bearmeat: 42, hare: 40, game: 40, duck: 40, goose: 42, frog: 34, trout: 34, venisonC: 96, bearC: 96, hareC: 90, gameC: 90, duckC: 90, gooseC: 92, frogC: 80, troutC: 78, stew: 80, chowder: 70, greens: 110, greensC: 80, berries: 120, rosehip: 260, mush: 90, mushC: 80, morel: 90, morelC: 80, onion: 320, camas: 340, camasC: 140, root: 280, nettle: 90, nettleC: 80, ogrape: 150, fat: 420, cake: 170, bread: 150 };
const MEATY = ['venison', 'bearmeat', 'hare', 'game', 'duck', 'goose', 'frog', 'trout', 'venisonC', 'bearC', 'hareC', 'gameC', 'duckC', 'gooseC', 'frogC', 'troutC', 'stew', 'chowder'];
export const fresh = v => v > .75 ? '' : v > .5 ? 'A day or two old' : v > .25 ? 'On the turn' : 'Nearly gone. Cook it or leave it';
export const Trade = {
  freshTrade() { return { sk: {}, tw: {}, fr: {}, frc: {}, cf: 0, cfv: false }; },
  tradeFix() { const s = this.s, f = this.freshTrade(); for (const k in f) s[k] ??= f[k]; },
  // ------------------------------------------------ getting better
  sk(k) { return this.free ? 2 : Math.min(5, Math.floor((this.s.sk?.[k] || 0) / 20)); },
  train(k, n) { if (this.free || !this.s.sk) return; const a = this.sk(k); this.s.sk[k] = Math.min(100, (this.s.sk[k] || 0) + n * (1 - a * .13)); const b = this.sk(k); if (b > a) { this.note(`${SKILLS[k][0]}: ${LEVEL[b].toLowerCase()}. ${SKILLS[k][1]}`, 'good'); this.snd.page?.(); } },
  // ------------------------------------------------ edges and barrels
  wearOf(k) { return clamp(this.s.tw?.[k] ?? 100, 0, 100); },
  useTool(k, n = 1) { if (this.free || !TOOLS[k] || !this.has(k)) return; const w = this.s.tw, a = this.wearOf(k), b = w[k] = Math.max(0, a - TOOLS[k][1] * n * (1 - .1 * this.sk('wood')) * (this.diff || 1)); const nm = this.nameOf(k).toLowerCase(), t = TOOLS[k][0]; if (a >= 30 && b < 30) this.note(t === 'edge' ? `The ${nm} is getting dull.` : t === 'gun' ? `The ${nm} is fouled. It wants cleaning.` : `The ${nm} has a crack in it.`, 'bad'); if (b <= 0 && t === 'wood') { this.take(k); delete w[k]; this.snd.split(); this.note(`The ${nm} snaps.`, 'bad'); if (this.pl.tool === k) this.pl.equip('none'); if (k === 'rod' && this.line) this.line = null; } },
  edge(k) { return TOOLS[k] && !this.free ? .50 + .50 * clamp(this.wearOf(k) / 45) : 1; },
  misfire(k) { const w = this.wearOf(k); return !this.free && w < 25 && R() < .28 * (1 - w / 25) + .06; },
  tendNeeds(k) { const t = TOOLS[k][0]; return t === 'edge' ? this.has('file') ? [{}, 100, 'File it'] : [{ stone: 1 }, this.works.benchOn ? 85 : 70, 'Hone it on a stone'] : t === 'gun' ? [{ fat: 1, cloth: 1 }, 100, 'Clean and oil it'] : [{ stick: 1, rope: 1 }, 100, 'Splint and bind it']; },
  tend(k) { const [need, to] = this.tendNeeds(k); if (!this.afford(need) || this.wearOf(k) >= to) return; this.pay(need); this.s.tw[k] = to; this.snd.nz(.5, 'bandpass', 3400, 2600, 3, .18); setTimeout(() => this.snd.nz(.5, 'bandpass', 3600, 2700, 3, .18), 480); this.pass(this.works.benchOn ? .12 : .25); this.train('wood', 1.5); this.ui.refresh(); },
  // ------------------------------------------------ food going bad
  gotFood(k, n, fr = 1, box = 'fr') { if (!KEEP[k] || n <= 0 || !this.s[box]) return; const c = Math.max(0, (box === 'fr' ? this.count(k) : (this.chest[k] || 0)) - n), o = this.s[box][k] ?? 1; this.s[box][k] = (o * c + fr * n) / (c + n); },
  age(k, box = 'fr') { return KEEP[k] ? this.s[box]?.[k] ?? 1 : 1; },
  spoil(h) {
    if (this.free) return; const go = (inv, fr, t, box) => { const q = t < -1 ? .02 : t < 5 ? .28 : lerp(.28, 1.55, clamp((t - 5) / 22)); for (const k in inv) { const L = KEEP[k]; if (!L || !(inv[k] > 0)) continue; const v = fr[k] = (fr[k] ?? 1) - h / L * q; if (v <= 0) { const n = inv[k], nm = this.nameOf(k).toLowerCase(); delete inv[k]; delete fr[k]; if (MEATY.includes(k)) { inv.rotten = (inv.rotten || 0) + n; if (box) this.note(`The ${nm} has gone bad. It will do for bait.`, 'bad'); } else if (box) this.note(`The ${nm} went to slime. You leave it behind.`, 'bad'); } } for (const k in fr) if (!inv[k]) delete fr[k]; };
    const c = this.cl, P = this.pl, in_ = lerp(c.temp, 12, .35) + (this.stove.lit ? 9 : 0); go(this.inv, this.s.fr, P.inside ? in_ : c.temp, true); go(this.chest, this.s.frc, in_ - 4);
  },
  badFood(k) { const v = this.age(k); if (v < .25 && MEATY.includes(k) && R() < .45 * (1 - v * 2) * (this.diff || 1)) setTimeout(() => { if (this.mode === 'play' && !this.hurt('sick')) { this.s.inj.push({ k: 'sick', p: 'body', sev: 1.1, h: 0 }); this.note('That had turned. You knew it had turned.', 'bad'); } }, 5000); return v; },
  // ------------------------------------------------ four walls
  tickTrade(h, asleep) {
    this.spoil(h); this.works.tick(h, asleep); if (this.free) return; const s = this.s, in_ = this.pl.inside || this.cave.on, a = s.cf || 0; s.cf = clamp(a + h * (in_ ? 1 / 36 : asleep ? -1 / 20 : -1 / 8), 0, 1.15); if (a < .7 && s.cf >= .7) this.note('You have counted the knots in the ceiling. You should get outside.', 'bad'); if (s.cf >= 1 && !s.cfv) { s.cfv = true; this.note('Cabin fever. The room is the size of a coat. Spend some hours outside, and sleep out there if you have to.', 'bad'); } if (s.cfv && s.cf < .35) { s.cfv = false; this.note('The sky is the right height again.', 'good'); } if (s.cfv && in_) s.mood = clamp(s.mood - h * 2.6, 0, 100);
  }
};
