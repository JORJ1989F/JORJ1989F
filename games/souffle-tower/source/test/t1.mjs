import { open, frames, grab } from './shot.mjs'; const o = await open({ w: 1280, h: 720, q: process.argv[2] || 'medium' }); console.log(o.errs.slice(0, 6).join('\n'));
await o.page.evaluate(async () => { const g = __st; g.save.set.bounce = 1; await g.start({ mode: 'climb', diff: 'normal', place: 'yard', seed: 5 }); g.bot = 1.2; });
const ff = (n) => o.page.evaluate(n => { const g = __st; g.noDraw = true; for (let i = 0; i < n * 30; i++) g.tick(1 / 30); g.noDraw = false; return [g.state, g.w?.phase, g.w?.score]; }, n);
console.log(await ff(9)); await grab(o.page, 'a1'); console.log(o.errs.slice(0, 6).join('\n')); await o.close();
