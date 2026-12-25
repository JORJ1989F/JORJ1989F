// Robot test: plays any part of the course. node tools/bot.mjs mode diff seeds [seg]
import { Sim } from '../src/core/sim.js'; import { Bot } from '../src/core/bot.js'; import { LETTERS } from '../src/data/config.js';
const [,, mode = 'haul', diff = 'normal', seeds = '3', seg = ''] = process.argv; const dt = 1 / 120, tot = {}, why = {}; let T0 = Date.now();
for (let sd = 1; sd <= +seeds; sd++) {
  const list = seg === 'full' ? [0] : seg !== '' ? [LETTERS.indexOf(seg)] : mode === 'haul' || mode === 'black' ? [...Array(26).keys()] : [0];
  for (const s of list) {
    const S = new Sim({ mode, diff, seed: sd * 77 + s, start: s }), B = new Bot(); if (sd > 1) { S.first = false; S.begin(s, false, false); } S.lives = 99; let t = 0, d = 0, done = false, zones = []; const stop = seg === 'full' ? 3000 : mode === 'endless' ? 600 : 420;
    while (t < stop && !S.over) { S.step(dt, [B.input(S, S.players[0], dt)]); if ((S.frame | 0) % 4 === 0) Bot.track(S, dt * 4); t += dt; for (const e of S.events) { if (e.e === 'crash') { d++; const k = (e.d.why || '?') + (S.boss ? '@' + S.boss.type + S.boss.phase : ''); why[k] = (why[k] || 0) + 1; } if (e.e === 'checkpoint' && seg !== 'full') done = true; if (e.e === 'zoneclear') { zones.push(Math.round(e.d.t)); } } S.events.length = 0; if (done) break; if (S.state === 'zone' && S.stateT > 0.5) S.enterZone(); }
    const k = seg === 'full' || mode === 'endless' || mode === 'rush' ? mode : LETTERS[s]; (tot[k] ||= []).push([Math.round(t), d, done || S.done ? 1 : 0, S.level, Math.round(S.score / 1000), S.best]); if (seg === 'full') console.log('zones', zones, 'deaths', d, 'time', Math.round(S.time), 'score', S.score, 'done', S.done);
  }
}
for (const k in tot) console.log(k, tot[k].map(a => `${a[0]}s/${a[1]}x${a[2] ? '' : ' STUCK'} L${a[3]} ch${a[5]}`).join('  ')); console.log(why, ((Date.now() - T0) / 1000).toFixed(1) + 's');
