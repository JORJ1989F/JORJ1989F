// Foundry Nine, offline Windows app. Produced by Jack Orville Rose Jr.
const { app, BrowserWindow, protocol, net, session, ipcMain, screen, Menu, dialog } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const root = path.join(__dirname, 'web'), home = process.env.FOUNDRY_HOME || path.join(app.getPath('appData'), 'FoundryNine'), mods = path.join(home, 'mods');
fs.mkdirSync(mods, { recursive: true }); app.setPath('userData', path.join(home, 'engine'));
// saves: write a new file first, then swap it in and keep the last good copy
const file = n => path.join(home, n + '.json');
function save(n, data) { const f = file(n); if (data === null) { for (const x of [f, f + '.bak']) fs.rmSync(x, { force: true }); return true; } fs.writeFileSync(f + '.new', JSON.stringify(data)); const h = fs.openSync(f + '.new', 'r+'); fs.fsyncSync(h); fs.closeSync(h); if (fs.existsSync(f)) try { JSON.parse(fs.readFileSync(f)); fs.copyFileSync(f, f + '.bak'); } catch { } fs.renameSync(f + '.new', f); return true; }
function load(n) { for (const x of [file(n), file(n) + '.bak']) try { return JSON.parse(fs.readFileSync(x)); } catch { } return null; }
const flags = load('flags') || {}; const sw = (k, v) => app.commandLine.appendSwitch(k, v);
for (const k of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'disable-sync', 'no-pings', 'disable-breakpad', 'force_high_performance_gpu', 'ignore-gpu-blocklist']) sw(k); sw('host-resolver-rules', 'MAP * ~NOTFOUND'); sw('autoplay-policy', 'no-user-gesture-required'); sw('disable-features', 'OptimizationHints,MediaRouter,AutofillServerCommunication,CalculateNativeWinOcclusion');
if (flags.free) { sw('disable-frame-rate-limit'); sw('disable-gpu-vsync'); }
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
let win; const names = /^(system|slot[123])$/;
function open(mode) {
  const b = screen.getPrimaryDisplay().bounds, a = screen.getPrimaryDisplay().workAreaSize, framed = mode === 'window'; const old = win;
  win = new BrowserWindow({ ...(framed ? { width: Math.min(1600, a.width - 80), height: Math.min(900, a.height - 80), center: true } : { ...b }), minWidth: 800, minHeight: 500, frame: framed, fullscreen: mode === 'full', title: 'Foundry Nine', icon: path.join(__dirname, 'icon.ico'), backgroundColor: '#2B2F36', autoHideMenuBar: true, show: false, webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, backgroundThrottling: true, devTools: !app.isPackaged } });
  win.mode = mode; win.framed = framed; win.once('ready-to-show', () => { win.show(); old?.destroy(); }); win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', (e, u) => { if (!u.startsWith('app://game/')) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); } });
  win.webContents.on('render-process-gone', (e, d) => { if (d.reason !== 'clean-exit') { dialog.showMessageBoxSync({ type: 'warning', title: 'Foundry Nine', message: 'The graphics stopped. Your card was saved at the last door. The game will start again.' }); win.reload(); } }); win.loadURL('app://game/index.html');
}
if (!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle('app', q => { const f = path.join(root, decodeURIComponent(new URL(q.url).pathname)); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
    const s = session.defaultSession; s.setSpellCheckerLanguages([]); s.setSpellCheckerEnabled(false); // stops a hidden dictionary download
    s.webRequest.onBeforeRequest((d, done) => done({ cancel: !/^(app|file|data|blob|devtools):/.test(d.url) })); s.setPermissionRequestHandler((w, p, cb) => cb(p === 'fullscreen' || p === 'pointerLock')); s.on('will-download', e => e.preventDefault());
    ipcMain.handle('load', (e, n) => names.test(n) ? load(n) : null); ipcMain.handle('save', (e, n, d) => names.test(n) ? save(n, d) : false); ipcMain.handle('flags', (e, f) => save('flags', { free: !!f?.free }));
    ipcMain.handle('mods', () => { const out = []; for (const f of fs.readdirSync(mods).filter(f => f.toLowerCase().endsWith('.json')).sort()) try { out.push(JSON.parse(fs.readFileSync(path.join(mods, f)))); } catch { } return out; });
    ipcMain.on('window', (e, m) => { if (!['full', 'border', 'window'].includes(m) || m === win.mode) return; if ((m === 'window') !== win.framed) { open(m); return; } win.mode = m; if (m === 'full') win.setFullScreen(true); else { win.setFullScreen(false); win.setBounds(screen.getDisplayMatching(win.getBounds()).bounds); } }); ipcMain.on('quit', () => app.quit());
    const rm = path.join(mods, 'HOW-TO-MOD.txt'); if (!fs.existsSync(rm)) fs.writeFileSync(rm, 'Put .json files in this folder. They change numbers, rooms, machines or lines when the game starts.\r\n\r\nExample, saved as fast-feet.json:\r\n{ "balance": { "player": { "speed": 6 } }, "enemies": { "skip": { "hp": 1 } } }\r\n\r\nTop-level names: balance, enemies, zones, bosses, story, looks, goals.\r\nThe full lists are in resources\\app\\data-for-modders inside the game folder.\r\nDelete the file to undo it.\r\n');
    open(load('system')?.set?.win || 'full');
  }); app.on('window-all-closed', () => app.quit());
}
