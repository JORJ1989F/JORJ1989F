// Six Lantern Towns for Windows. 100% offline. Produced by Jack Orville Rose Jr
const { app, BrowserWindow, protocol, net, session, ipcMain, shell, Menu } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url'), root = path.join(__dirname, 'web');
const home = path.join(app.getPath('appData'), 'SixLanternTowns'), saves = path.join(home, 'saves'), mods = path.join(home, 'mods');
fs.mkdirSync(saves, { recursive: true }); fs.mkdirSync(mods, { recursive: true }); app.setPath('userData', path.join(home, 'cache'));
const file = k => path.join(saves, String(k).replace(/[^a-z0-9]/gi, '') + '.json');
function save(f, data) { fs.writeFileSync(f + '.new', JSON.stringify(data)); if (fs.existsSync(f)) try { JSON.parse(fs.readFileSync(f)); fs.copyFileSync(f, f + '.bak'); } catch {} fs.renameSync(f + '.new', f); }
function load(f) { for (const p of [f, f + '.bak']) try { return JSON.parse(fs.readFileSync(p)); } catch {} return null; }
const opt = load(file('settings')) || {};
for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'disable-sync', 'no-pings', 'force_high_performance_gpu']) app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('disable-features', 'OptimizationHints,MediaRouter,Translate,AutofillServerCommunication'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (opt.uncapped) { app.commandLine.appendSwitch('disable-frame-rate-limit'); app.commandLine.appendSwitch('disable-gpu-vsync'); }
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
let win;
if (!app.requestSingleInstanceLock()) app.quit(); else {
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  protocol.handle('app', q => { const f = path.join(root, decodeURIComponent(new URL(q.url).pathname)); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
  const s = session.defaultSession; s.setSpellCheckerLanguages([]); s.setSpellCheckerEnabled(false);
  s.webRequest.onBeforeRequest((d, done) => done({ cancel: !/^(app|file|data|blob|devtools):/.test(d.url) }));
  s.setPermissionRequestHandler((w, p, done) => done(p === 'fullscreen' || p === 'pointerLock'));
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({ title: 'Six Lantern Towns', width: 1280, height: 720, minWidth: 800, minHeight: 450, backgroundColor: '#14284B', autoHideMenuBar: true, frame: opt.win !== 'borderless', fullscreen: (opt.win || 'full') === 'full', icon: path.join(__dirname, 'icon.ico'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, spellcheck: false, backgroundThrottling: true } });
  if (opt.win === 'borderless') win.setBounds(require('electron').screen.getPrimaryDisplay().bounds);
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadURL('app://game/index.html');
  if (process.env.SIX_TEST) require(path.resolve(process.env.SIX_TEST))(win, app);
});
app.on('window-all-closed', () => app.quit()); }
ipcMain.on('load', (e, k) => { e.returnValue = load(file(k)); });
ipcMain.on('save', (e, k, d) => { try { save(file(k), d); e.returnValue = true; } catch { e.returnValue = false; } });
ipcMain.on('mods', e => { const out = []; for (const f of fs.readdirSync(mods)) if (f.endsWith('.json')) try { out.push(JSON.parse(fs.readFileSync(path.join(mods, f)))); } catch {} e.returnValue = out; });
ipcMain.on('openMods', () => shell.openPath(mods)); ipcMain.on('quit', () => app.quit());
ipcMain.on('window', (e, m) => { if (!win) return; const b = require('electron').screen.getDisplayMatching(win.getBounds()).bounds; if (m === 'full') win.setFullScreen(true); else { win.setFullScreen(false); if (m === 'borderless') win.setBounds(b); else { win.setSize(1280, 720); win.center(); } } });
