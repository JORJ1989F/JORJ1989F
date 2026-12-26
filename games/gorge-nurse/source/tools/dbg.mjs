import { solve, all } from './solve.mjs'; import { compile } from '../src/game/level.js';
const [, , id, ...ks] = process.argv; const d = (await all()).find((q) => q.id === id);
const t = (n, f) => { const L = compile(d); f(L); const r = solve({ L }, { limit: 60000 }); console.log(n.padEnd(12), r.ok, r.best.toFixed(0), r.at?.join(',')); };
t('as is', () => { }); for (const k of ks) t('no ' + k, (L) => { for (const q of k.split('+')) q === 'chase' ? delete L.chase : L[q].length = 0; });
