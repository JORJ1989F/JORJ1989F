// Lock and Barrel. Produced by Jack Orville Rose Jr. The offline window: serves files from inside the app and refuses every other request.
const { app, BrowserWindow, protocol, net, session, ipcMain, Menu, screen } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url'), root = path.join(__dirname, 'web');
app.setPath('userData', process.env.LAB_DATA || path.join(app.getPath('appData'), 'LockAndBarrel')); const dir = app.getPath('userData'), mods = path.join(dir, 'mods'); fs.mkdirSync(mods, { recursive: true });
const ok = n => /^[a-z0-9]{1,20}$/.test(n), file = n => path.join(dir, n + '.json');
const save = (n, v) => { const f = file(n); fs.writeFileSync(f + '.new', JSON.stringify(v)); if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak'); fs.renameSync(f + '.new', f); };
const load = n => { for (const f of [file(n), file(n) + '.bak']) try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch {} return null; };
const set = load('settings') || {}; if (set.uncap) { app.commandLine.appendSwitch('disable-frame-rate-limit'); app.commandLine.appendSwitch('disable-gpu-vsync'); }
for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'no-pings']) app.commandLine.appendSwitch(s); app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); app.commandLine.appendSwitch('force_high_performance_gpu');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!app.requestSingleInstanceLock()) app.quit(); let win; app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null); protocol.handle('app', q => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url).pathname))); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
  const s = session.defaultSession, blocked = []; s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); s.webRequest.onBeforeRequest((d, done) => { const no = !/^(app|file|data|blob|devtools):/.test(d.url); if (no) blocked.push(d.url); done({ cancel: no }); }); s.setPermissionRequestHandler((w, p, cb) => cb(false));
  ipcMain.on('load', (e, n) => { e.returnValue = ok(n) ? load(n) : null; }); ipcMain.on('save', (e, n, v) => { try { if (ok(n)) save(n, v); e.returnValue = true; } catch { e.returnValue = false; } });
  ipcMain.on('mods', e => { const L = []; for (const f of fs.readdirSync(mods).sort()) if (f.endsWith('.json')) try { L.push(JSON.parse(fs.readFileSync(path.join(mods, f), 'utf8'))); } catch {} e.returnValue = L; }); ipcMain.on('quit', () => app.quit());
  ipcMain.on('mode', (e, m) => { if (m === 'full') win.setFullScreen(true); else { win.setFullScreen(false); setTimeout(() => { if (m === 'borderless') win.setBounds(screen.getDisplayMatching(win.getBounds()).bounds); else { win.setSize(1280, 720); win.center(); } }, 200); } });
  const m = set.mode || 'full'; win = new BrowserWindow({ width: 1280, height: 720, fullscreen: m === 'full', frame: m === 'window', show: true, autoHideMenuBar: true, backgroundColor: '#04151b', title: 'Lock and Barrel', icon: path.join(__dirname, 'icon.ico'), webPreferences: { preload: path.join(__dirname, 'preload.cjs'), spellcheck: false, backgroundThrottling: false } }); if (m === 'borderless') win.setBounds(screen.getPrimaryDisplay().bounds);
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault()); win.loadURL('app://game/index.html' + (process.env.LAB_QUERY || ''));
  if (process.env.LAB_TEST) win.webContents.once('did-finish-load', async () => { try { const js = c => win.webContents.executeJavaScript(c); await js('new Promise(r=>{const t=setInterval(()=>{if(window.__ready){clearInterval(t);r()}},200)})'); console.log('TEST', JSON.stringify(await js(process.env.LAB_TEST)), 'outside requests', blocked.length); } catch (e) { console.log('TEST failed', e.message); } app.quit(); });
});
app.on('window-all-closed', () => app.quit());
