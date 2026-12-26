import { open, start, ff, frames, grab } from './h.mjs';
const g = await open(); const { page, errs } = g; await frames(page, 6); await grab(page, 'title'); console.log(errs.slice(0, 6));
await start(page, { zone: 'kelp' }); await ff(page, 'w.wave===3&&w.wt>4'); await frames(page, 8); await grab(page, 'kelp'); 
await start(page, { zone: 'garden' }); await ff(page, 'w.wave===3&&w.wt>5'); await frames(page, 8); await grab(page, 'garden'); console.log(errs.slice(0, 6)); await g.close();
