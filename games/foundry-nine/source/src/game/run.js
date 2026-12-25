// What comes next: shift, overtime, boss rush and rush order. Produced by Jack Orville Rose Jr.
import { hash, Rng } from '../core/rng.js';
export const MODES = ['shift', 'endless', 'bossrush', 'rush'];
export function newRun(D, o) {
  const df = D.balance.difficulty[o.diff];
  const mk = (tool, boots = 0) => ({ tool, lvl: 0, boots, seams: df.seams });
  return { v: 1, mode: o.mode, diff: o.diff, seed: o.seed >>> 0, seedText: o.seedText || '', zi: o.zone || 0, startZone: o.zone || 0, step: 0, n: 0, lives: df.lives, score: 0, nextLife: 0, continues: 0, dropT: 20, time: 0, holes: [], players: Array.from({ length: o.players || 1 }, (_, i) => mk(i ? (o.tool2 || 'rivet') : o.tool || 'rivet')), stats: {}, zoneHits: 0, entry: 'S', mod: '', seen: {}, over: false, won: false };
}
const OPP = { N: 'S', S: 'N', E: 'W', W: 'E' };
export function roomSpec(D, run) {
  const seed = hash(run.seed, run.mode, run.zi, run.step, run.n); const rng = new Rng(seed);
  if (run.mode === 'shift') {
    const z = D.zones[run.zi], r = z.rooms[run.step]; const sec = hash(run.seed, 'secret', run.zi) % 4 + 1;
    const hz = [...z.hz, ...(r.hz || [])]; return { seed, zi: run.zi, kind: r.kind || 'wave', name: r.name, waves: r.waves, boss: r.boss, entry: r.boss ? 'S' : run.entry, mod: r.kind ? '' : run.mod, hz, secret: run.step === sec, tier: r.kind || run.step < 7 ? 0 : 1, only: r.kind || nextKind(z, run.step) ? 'plain' : null, final: r.boss === 'b_auditor' };
  }
  if (run.mode === 'bossrush') { const L = bossList(D), b = L[run.n]; if (b.rest) return { seed, zi: b.zi, kind: 'rest', name: 'Breather', entry: 'S', hz: D.zones[b.zi].hz }; return { seed, zi: b.zi, kind: b.mini ? 'mini' : 'boss', name: D.bosses[b.boss].name, boss: b.boss, entry: 'S', hz: D.zones[b.zi].hz }; }
  // endless and rush order: rooms from the whole foundry, one place every five rooms
  const n = run.n, zi = Math.floor(n / 5) % 5, lap = Math.floor(n / 25), tier = Math.floor(n / 4) * (run.mode === 'rush' ? 1.2 : .8);
  if (run.mode === 'endless' && n % 10 === 9) { const bi = ['m_tallow', 'b_tare', 'm_gauge', 'b_double', 'm_stoker', 'b_ladle', 'm_clerk', 'b_switch', 'm_watch', 'b_auditor'][(Math.floor(n / 10)) % 10]; const bz = Math.floor(((Math.floor(n / 10)) % 10) / 2); return { seed, zi: bz, kind: bi[0] === 'm' ? 'mini' : 'boss', name: D.bosses[bi].name, boss: bi, entry: 'S', hz: D.zones[bz].hz, tier: lap * 3 }; }
  const pool = D.zones[zi].rooms.filter(r => r.waves), base = pool[Math.min(pool.length - 1, Math.max(0, rng.i(0, 3) + Math.floor(n / 6)))];
  const waves = JSON.parse(JSON.stringify(base.waves)).slice(0, run.mode === 'rush' ? 2 : 3); if (n > 20) waves.push([[rng.pick(['courier', 'bellows', 'welder', 'bulwark']), 2]]);
  const extra = n > 12 ? [rng.pick(['belt', 'press', 'slag', 'gate', 'rock'])] : []; return { seed, zi, kind: 'wave', name: `Room ${n + 1}`, waves, entry: run.entry, mod: run.mod, hz: [...new Set([...D.zones[zi].hz, ...extra])], tier: Math.min(9, tier), secret: false };
}
const nextKind = (z, s) => z.rooms[s + 1] && z.rooms[s + 1].kind;
export function bossList(D) { const L = []; D.zones.forEach((z, zi) => { const b = z.rooms.filter(r => r.boss); L.push({ zi, boss: b[0].boss, mini: true }, { zi, boss: b[1].boss }); if (zi < 4) L.push({ zi, rest: true }); }); return L; }
// returns 'room', 'zone' or 'end'
export function advance(D, run, exit, cleared) {
  run.entry = OPP[exit.side] || 'S'; run.mod = exit.mod || ''; run.n++;
  if (run.mode === 'shift') { run.holes.push(cleared ? 1 : 0); run.step++; if (run.step >= D.zones[run.zi].rooms.length) { run.zi++; run.step = 0; run.holes = []; run.zoneHits = 0; run.entry = 'S'; run.mod = ''; if (run.zi >= D.zones.length) { run.won = true; return 'end'; } return 'zone'; } return 'room'; }
  run.holes.push(cleared ? 1 : 0); if (run.holes.length > 11) run.holes = [run.holes.at(-1)];
  if (run.mode === 'bossrush') { if (run.n >= bossList(D).length) { run.won = true; return 'end'; } run.zi = bossList(D)[run.n].zi; run.entry = 'S'; return 'room'; }
  run.zi = Math.floor(run.n / 5) % 5; return 'room';
}
