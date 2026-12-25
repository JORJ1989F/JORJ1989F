// Sable's scores come from an honest computer player on Normal, then rounded down.
import { play } from '../test/run.mjs'; import { windowConfig, bellConfig } from '../src/game/levels.js'; import { writeFileSync } from 'fs';
const med = a => a.sort((x, y) => x - y)[a.length >> 1], rd = v => Math.max(3000, Math.floor(v * .62 / 500) * 500);
const w = []; for (let p = 0; p < 5; p++) for (let i = 0; i < 20; i++) w.push(rd(med([1,2,3,4,5].map(s => play(windowConfig(p, i, 'normal'), .74, s * 13, 500).sc[0]))));
const b = []; for (let i = 0; i < 12; i++) b.push(rd(med([1,2,3].map(s => play(bellConfig(i, 'normal'), .8, s * 17, 900).sc[0]))));
writeFileSync('src/data/rivals.json', JSON.stringify({ w, b })); console.log(w.join(' '), '|', b.join(' '));
