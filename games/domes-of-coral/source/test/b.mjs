import { open, start, ff, frames, grab } from './h.mjs';
const [,, ...a] = process.argv; const g = await open(); const { page, errs } = g; const clr = () => page.evaluate(() => { const g = __dc; g.fadeV = g.fadeG = 0; });
for (const j of a) { const [z, u, n] = j.split('|'); await clr(); if (z === 'title') { await frames(page, 6); } else { await start(page, { zone: z }); await ff(page, u); await clr(); await frames(page, 10); } await grab(page, n || z); } console.log(errs.filter(e => !/port_|404/.test(e)).slice(0, 6)); await g.close();
