import { open, play, ff, frames, grab } from './shot.mjs';
const [,, zone='grove', secs='14', name='g1', cfg='{}', q='low'] = process.argv;
const s = await open({ q, w: +(process.env.W||1280), h: +(process.env.H||720) }); console.log('state', await s.page.evaluate(() => globalThis.__ao?.state), s.errs.slice(0,8).join('\n'));
if (zone==='title') { await frames(s.page, 3); await s.page.screenshot({ path: '/home/claude/ao/out/s_title.png' }); await s.close(); process.exit(); }
console.log(await play(s.page, { cfg: { zone, ...JSON.parse(cfg) }, god: true })); 
let i=0; for (const u of secs.split(',')) { console.log(await ff(s.page, isNaN(u) ? u : 'false', isNaN(u) ? 400 : +u)); await frames(s.page, 20, 1/30); await s.page.screenshot({ path: `/home/claude/ao/out/s_${name}_${i++}.png` }); }
console.log(s.errs.slice(0,10).join('\n')); await s.close();
