// Domes of Coral for Windows: one window, no network, saves kept safe.
// Produced by Jack Orville Rose Jr
const { app, BrowserWindow, protocol, session, ipcMain, Menu, screen } = require('electron');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, 'web'), DATA = path.join(app.getPath('appData'), 'DomesOfCoral');
app.setPath('userData', path.join(DATA, 'cache')); fs.mkdirSync(path.join(DATA, 'mods'), { recursive: true });
process.on('uncaughtException', e => { try { fs.appendFileSync(path.join(DATA, 'error.txt'), new Date().toISOString() + ' ' + (e.stack || e) + '\n'); } catch {} }); // write it down instead of stopping the game with a message box
if (!app.requestSingleInstanceLock()) app.quit();
const NAMES = /^(settings|autosave|slot[1-3])$/, file = n => path.join(DATA, n + '.json');
// write a new file first, keep the last good copy, then swap
function save(f, data) { fs.writeFileSync(f + '.new', JSON.stringify(data)); if (fs.existsSync(f)) { try { JSON.parse(fs.readFileSync(f, 'utf8')); fs.copyFileSync(f, f + '.bak'); } catch {} } fs.renameSync(f + '.new', f); return true; }
function load(f) { for (const q of [f, f + '.bak']) try { return JSON.parse(fs.readFileSync(q, 'utf8')); } catch {} return null; }
const set = load(file('settings')) || {};
if (set.uncap) { app.commandLine.appendSwitch('disable-frame-rate-limit'); app.commandLine.appendSwitch('disable-gpu-vsync'); }
for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'disable-sync', 'no-first-run', 'no-pings', 'force_high_performance_gpu']) app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('disable-features', 'OptimizationHints,MediaRouter,Translate,CalculateNativeWinOcclusion'); app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', mp3: 'audio/mpeg', glb: 'model/gltf-binary', woff2: 'font/woff2' };
let win; Menu.setApplicationMenu(null);
function display(mode) { if (!win) return; const b = screen.getDisplayMatching(win.getBounds()).bounds; if (mode === 'full') win.setFullScreen(true); else { win.setFullScreen(false); if (mode === 'border') win.setBounds(b); else { const w = Math.min(1600, Math.round(b.width * .8)), h = Math.round(w * 9 / 16); win.setBounds({ x: b.x + ((b.width - w) >> 1), y: b.y + ((b.height - h) >> 1), width: w, height: h }); } } }
app.whenReady().then(() => {
  // the only address the game can reach is this private one, and it only reads the game's own folder
  protocol.handle('app', q => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url).pathname))); if (!f.startsWith(root + path.sep) || !fs.existsSync(f)) return new Response('', { status: 404 }); return new Response(fs.readFileSync(f), { headers: { 'content-type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' } }); });
  const S = session.defaultSession; S.setSpellCheckerEnabled(false); S.setSpellCheckerLanguages([]); // stops a hidden dictionary download
  S.webRequest.onBeforeRequest((d, done) => done({ cancel: !/^(app|data|blob):/.test(d.url) })); S.setPermissionRequestHandler((_, p, ok) => ok(p === 'fullscreen' || p === 'pointerLock'));
  const mode = set.display || 'full'; win = new BrowserWindow({ width: 1600, height: 900, minWidth: 640, minHeight: 400, backgroundColor: '#052b38', title: 'Domes of Coral', show: false, frame: mode === 'win', fullscreen: mode === 'full', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, backgroundThrottling: false } });
  if (mode === 'border') display('border'); win.once('ready-to-show', () => win.show()); win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } }); win.loadURL('app://game/index.html' + (process.argv.includes('--test') ? '?test=1&q=low' : ''));
  if (process.argv.includes('--selftest')) require('./selftest.js')(win, app, DATA);
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } }); app.on('window-all-closed', () => { app.quit(); setTimeout(() => app.exit(0), 900); }); // never leave a hidden process behind
ipcMain.handle('load', (_, n) => NAMES.test(n) ? load(file(n)) : null); ipcMain.handle('save', (_, n, d) => NAMES.test(n) ? (d === null ? (fs.rmSync(file(n), { force: true }), fs.rmSync(file(n) + '.bak', { force: true }), true) : save(file(n), d)) : false);
ipcMain.handle('mods', () => { const d = path.join(DATA, 'mods'), out = []; for (const f of fs.readdirSync(d).filter(f => /\.json$/i.test(f)).sort()) try { out.push(JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'))); } catch (e) { console.warn('mod', f, e.message); } return out; });
ipcMain.on('display', (_, m) => display(m)); ipcMain.on('quit', () => { app.quit(); setTimeout(() => app.exit(0), 1500); });
