// Drives the real app (menus, input, saves, HUD) by stepping its own frame function.
import puppeteer from 'puppeteer-core';
const url = process.argv[2]; const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files'] });
const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720 }); const errs = [], reqs = [];
page.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 700))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); }); page.on('request', r => { if (!/^(http:\/\/localhost|file:|data:|blob:)/.test(r.url())) reqs.push(r.url()); });
await page.goto(url, { waitUntil: 'load' }); await page.waitForFunction('window.rr9ready', { timeout: 90000 });
const step = (n = 1) => page.evaluate(n => { const a = window.rr9; for (let i = 0; i < n; i++) { if (i < n - 1) { const r = a.view.render; a.view.render = () => { }; a.frame(a.last + 16.7); a.view.render = r; } else a.frame(a.last + 16.7); } return { st: a.state, menu: a.ui.active, t: a.sim.time, score: a.sim.totalScore(), phase: a.sim.dir.phase, zi: a.sim.zi }; }, n);
const shot = p => page.screenshot({ path: p }); const key = async k => { await page.keyboard.press(k); return step(2); };
console.log('title', await step(60)); await shot('/tmp/a_title.png');
for (const [i, nm] of [[1, 'modes'], [2, 'loadout'], [4, 'logbook'], [5, 'settings']]) { for (let k = 0; k < i; k++) await key('ArrowDown'); await key('Enter'); await shot(`/tmp/a_${nm}.png`); console.log(nm, await step(1)); await key('Escape'); for (let k = 0; k < i; k++) await key('ArrowUp'); }
await key('Enter'); console.log('intro', await step(2)); for (let i = 0; i < 4; i++) await key('Enter'); await new Promise(r => setTimeout(r, 6000)); console.log('play', await step(5));
await page.keyboard.down('Space'); await page.keyboard.down('KeyD'); console.log(await step(120)); const f0 = await page.evaluate('rr9.sim.players[0].face'); await page.keyboard.press('KeyK'); await step(3); console.log('reverse flips', f0, await page.evaluate('rr9.sim.players[0].face'), 'shots', await page.evaluate('rr9.sim.pshots.length')); await shot('/tmp/a_play.png');
const b0 = await page.evaluate('rr9.sim.players[0].burst'); await page.keyboard.press('KeyL'); await step(8); console.log('burst', b0, await page.evaluate('rr9.sim.players[0].burst')); await shot('/tmp/a_burst.png');
await page.keyboard.up('KeyD'); await page.keyboard.up('Space'); console.log('pause', await key('Escape')); await shot('/tmp/a_pause.png'); console.log('resume', await key('Escape'));
await page.keyboard.press('Enter'); await step(3); console.log('players', await page.evaluate('rr9.sim.players.length'));
await page.evaluate(() => { for (const p of rr9.sim.players) { p.lives = 0; p.inv = 0; p.shield = 0; rr9.sim.killPlayer(p, 'test'); } }); console.log('over', await step(300)); await shot('/tmp/a_over.png');
console.log('saved', await page.evaluate(() => Object.keys(localStorage).join())); console.log('errors', errs, 'outside requests', reqs); await browser.close();
