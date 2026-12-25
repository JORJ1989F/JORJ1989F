// Glasshouse Bloom, Windows shell. Produced by Jack Orville Rose Jr
const { app, BrowserWindow, protocol, net, session, ipcMain, screen } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url'), root = path.join(__dirname, 'web');
app.setName('GlasshouseBloom');
const dir = path.join(app.getPath('appData'), 'GlasshouseBloom'); fs.mkdirSync(path.join(dir, 'mods'), { recursive: true });
app.setPath('userData', path.join(dir, 'engine'));
const file = n => path.join(dir, String(n).replace(/[^a-z0-9]/gi, '') + '.json');
function save(f, data) { fs.writeFileSync(f + '.new', JSON.stringify(data)); if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak'); fs.renameSync(f + '.new', f); return true; }
function load(f) { for (const g of [f, f + '.bak']) try { return JSON.parse(fs.readFileSync(g, 'utf8')); } catch { } return null; }
const set = load(file('settings')) || {};
if (set.uncapped) { app.commandLine.appendSwitch('disable-frame-rate-limit'); app.commandLine.appendSwitch('disable-gpu-vsync'); }
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); app.commandLine.appendSwitch('disable-background-networking'); app.commandLine.appendSwitch('disable-component-update'); app.commandLine.appendSwitch('force_high_performance_gpu');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win = null;
function open(mode) {
  const a = screen.getPrimaryDisplay().bounds, o = { backgroundColor: '#0c1f18', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.ico'), title: 'Glasshouse Bloom', show: false, webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, backgroundThrottling: false } };
  if (mode === 'window') Object.assign(o, { width: 1280, height: 720 }); else if (mode === 'borderless') Object.assign(o, { frame: false, x: a.x, y: a.y, width: a.width, height: a.height }); else o.fullscreen = true;
  const old = win; win = new BrowserWindow(o); win.removeMenu(); win.once('ready-to-show', () => { win.show(); if (old && !old.isDestroyed()) old.destroy(); });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', (e, u) => { if (!u.startsWith('app://game/')) e.preventDefault(); });
  win.loadURL('app://game/index.html');
}
app.whenReady().then(() => {
  protocol.handle('app', q => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url).pathname))); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
  session.defaultSession.setSpellCheckerLanguages([]);
  session.defaultSession.webRequest.onBeforeRequest((d, done) => done({ cancel: !/^(app|file|data|blob|devtools):/.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(p === 'fullscreen'));
  ipcMain.handle('load', (e, n) => load(file(n))); ipcMain.handle('save', (e, n, d) => save(file(n), d));
  ipcMain.handle('erase', (e, n) => { for (const x of ['', '.bak']) try { fs.unlinkSync(file(n) + x); } catch { } });
  ipcMain.handle('mods', () => fs.readdirSync(path.join(dir, 'mods')).filter(f => f.endsWith('.json')).map(f => load(path.join(dir, 'mods', f))).filter(Boolean));
  ipcMain.on('display', (e, m) => open(m)); ipcMain.on('quit', () => app.quit());
  open(set.display || 'fullscreen');
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
