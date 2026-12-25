// Screenshot helper: node tools/shot.mjs <url> <out.png> <w> <h> "<js to eval>" ...
import puppeteer from 'puppeteer-core';
const [url, out, w, h, ...js] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', `--window-size=${w},${h}`, '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage(); await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
const errs = []; page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 400)); }); page.on('pageerror', e => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 800)));
await page.goto(url, { waitUntil: 'load' }); await page.waitForFunction('window.devReady || window.rr9ready', { timeout: 60000 }).catch(e => errs.push('not ready'));
let n = 0;
for (const code of js) {
  if (code.startsWith('shot:')) { await page.screenshot({ path: code.slice(5), type: code.endsWith('.jpg') ? 'jpeg' : 'png', quality: code.endsWith('.jpg') ? 85 : undefined }); continue; }
  if (code.startsWith('key:')) { await page.keyboard.press(code.slice(4)); continue; }
  if (code.startsWith('wait:')) { await new Promise(r => setTimeout(r, +code.slice(5))); continue; }
  try { const r = await page.evaluate(code); console.log(`[${n++}]`, JSON.stringify(r)); } catch (e) { console.log('EVAL ERROR', code.slice(0, 80), String(e).slice(0, 600)); }
}
if (out !== '-') await page.screenshot({ path: out });
console.log(errs.slice(0, 20).join('\n')); await browser.close();
