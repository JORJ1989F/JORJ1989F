// Heron Knights. Produced by Jack Orville Rose Jr. The offline window: serves files from inside the app and refuses every other request.
const { app, BrowserWindow, protocol, net, session, ipcMain, Menu, screen } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url'), root = path.join(__dirname, 'web');
app.setPath('userData', process.env.HK_DATA || path.join(app.getPath('appData'), 'HeronKnights')); const dir = app.getPath('userData'); fs.mkdirSync(path.join(dir, 'mods'), { recursive: true });
const ok = n => /^[a-z0-9]{1,20}$/.test(n), file = n => path.join(dir, n + '.json');
const save = (n, v) => { const f = file(n); fs.writeFileSync(f + '.new', JSON.stringify(v)); if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak'); fs.renameSync(f + '.new', f); };
const load = n => { for (const f of [file(n), file(n) + '.bak']) try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch {} return null; };
const set = load('settings') || {}; for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'no-pings']) app.commandLine.appendSwitch(s); app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!app.requestSingleInstanceLock()) app.quit(); let win, blocked = 0; app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null); protocol.handle('app', q => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url).pathname))); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
  const s = session.defaultSession; s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); s.webRequest.onBeforeRequest((d, done) => { const no = !/^(app|file|data|blob|devtools):/.test(d.url); if (no) blocked++; done({ cancel: no }); }); s.setPermissionRequestHandler((w, p, cb) => cb(false));
  ipcMain.on('load', (e, n) => { e.returnValue = ok(n) ? load(n) : null; }); ipcMain.on('save', (e, n, v) => { try { if (ok(n)) save(n, v); e.returnValue = true; } catch { e.returnValue = false; } }); ipcMain.on('quit', () => app.quit());
  ipcMain.on('mode', (e, m) => { if (m === 'full') win.setFullScreen(true); else { win.setFullScreen(false); setTimeout(() => { if (m === 'borderless') win.setBounds(screen.getDisplayMatching(win.getBounds()).bounds); else { win.setSize(1280, 720); win.center(); } }, 200); } });
  const m = set.mode || 'full'; win = new BrowserWindow({ width: 1280, height: 720, fullscreen: m === 'full', frame: m === 'window', autoHideMenuBar: true, backgroundColor: '#1A1512', title: 'Heron Knights', icon: path.join(root, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), spellcheck: false, backgroundThrottling: false } });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault()); win.loadURL('app://game/index.html' + (process.env.HK_QUERY || ''));
  if (process.env.HK_TEST) win.webContents.once('did-finish-load', async () => { try { console.log('TEST', JSON.stringify(await win.webContents.executeJavaScript(`new Promise(r=>{const t=setInterval(()=>{if(window.__ok){clearInterval(t);r(${process.env.HK_TEST})}},200)})`)), 'outside requests', blocked); } catch (e) { console.log('TEST failed', e.message); } app.quit(); });
});
app.on('window-all-closed', () => app.quit());
