import { open, start, ff, frames, grab } from './h.mjs';
const g = await open(); const { page, errs } = g; const ids = ['reels','marrow','glazier','longarm','pump','clinker','gulp','ladder','gulp2','haul']; const want = process.argv.slice(2);
await start(page, { mode: 'rush', diff: 'easy' }, .55);
for (const id of ids) { const r = await ff(page, `w.boss&&w.boss.id==='${id}'&&w.boss.t>5.5`, 200); if (r[1] !== 'play') { console.log(id, r); if (r[1] !== 'play') break; } if (want.length && !want.includes(id)) continue; await page.evaluate(() => { __dc.fadeV = __dc.fadeG = 0; }); await frames(page, 14); await grab(page, 'b_' + id); console.log(id, r); }
console.log(errs.filter(e => !/port_|404/.test(e)).slice(0, 6)); await g.close();
