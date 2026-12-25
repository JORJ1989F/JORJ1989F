// Presses the real pause keys, buttons and menu items. node tools/pause.mjs [url]. Produced by Jack Orville Rose Jr
import puppeteer from 'puppeteer-core'; const url = process.argv[2] || 'http://localhost:5199/index.html?keep';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--window-size=960,540'] });
const p = await b.newPage(); await p.setViewport({ width: 960, height: 540 }); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERR', e.message); });
await p.goto(url); await p.waitForFunction('window.gbReady', { timeout: 300000 }); const nap = ms => new Promise(r => setTimeout(r, ms)), st = () => p.evaluate(() => [gb.state, gb.ui.top || '', gb.world?.time]);
const ok = (n, v, s = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, s); }, play = async (o = {}) => { await p.evaluate(o => { gb.set.story = 0; gb.set.count = 0; return gb.begin({ god: 1, seed: 3, ...o }); }, o); await p.waitForFunction('gb.state==="play"', { timeout: 60000 }); await nap(400); };
await play();
for (const k of ['Escape', 'KeyP']) { await p.keyboard.press(k); await nap(400); let s = await st(); ok(k + ' opens the menu', s[0] === 'pause' && s[1] === 'pause', s); const t = s[2]; await nap(500); ok('time stands still', (await st())[2] === t); await p.evaluate(() => gb.state === 'pause' || gb.pause()); await p.keyboard.press(k); await nap(400); s = await st(); ok(k + ' closes it', s[0] === 'play' && !s[1], s); if (s[0] !== 'play') { await p.evaluate(() => gb.go()); } }
export { b, p, ok, st, nap, play }; globalThis.done = () => { console.log(bad ? bad + ' FAILED' : 'PASS'); return b.close(); };
if (!process.argv[1].endsWith("pause2.mjs")) await done();
