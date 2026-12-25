// Cathedral of Light - Windows program. Produced by Jack Orville Rose Jr
const { app, BrowserWindow, protocol, net, session, ipcMain, shell, Menu } = require('electron');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), root = path.join(__dirname, 'web');
app.setName('Cathedral of Light');
const dir = process.env.CATHEDRAL_SAVES || path.join(app.getPath('appData'), 'CathedralOfLight'), saves = path.join(dir, 'saves'), mods = path.join(dir, 'mods');
app.setPath('userData', path.join(dir, 'system')); fs.mkdirSync(saves, { recursive:true }); fs.mkdirSync(mods, { recursive:true });
const file = n => { if (!/^(settings|slot[123])$/.test(n)) throw new Error('bad name'); return path.join(saves, n + '.json'); };
// Write a new file first, keep the last good one, then swap.
function save(n, text) { const f = file(n); JSON.parse(text); const h = fs.openSync(f + '.new', 'w'); fs.writeSync(h, text); fs.fsyncSync(h); fs.closeSync(h); if (fs.existsSync(f)) { try { JSON.parse(fs.readFileSync(f, 'utf8')); fs.copyFileSync(f, f + '.bak'); } catch {} } fs.renameSync(f + '.new', f); }
function load(n) { const f = file(n); for (const q of [f, f + '.bak', f + '.new']) try { return JSON.parse(fs.readFileSync(q, 'utf8')); } catch {} return null; }
const set = load('settings') || {};
if (set.vsync === false) { app.commandLine.appendSwitch('disable-gpu-vsync'); app.commandLine.appendSwitch('disable-frame-rate-limit'); }
for (const s of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability', 'no-pings', 'disable-breakpad', 'disable-sync']) app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('disable-features', 'Translate,MediaRouter,OptimizationHints,AutofillServerCommunication,CertificateTransparencyComponentUpdater,SpareRendererForSitePerProcess'); app.commandLine.appendSwitch('force_high_performance_gpu'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([{ scheme:'app', privileges:{ standard:true, secure:true, supportFetchAPI:true, stream:true, codeCache:true } }]);
let win; if (!app.requestSingleInstanceLock()) app.quit(); else app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
function mode(m) { if (!win) return; if (m === 'full') { win.setFullScreen(true); return; } win.setFullScreen(false); const { screen } = require('electron'), d = screen.getDisplayMatching(win.getBounds()); if (m === 'borderless') win.setBounds(d.bounds); else { const w = Math.min(1600, Math.round(d.workArea.width * .85)), h = Math.min(900, Math.round(d.workArea.height * .85)); win.setBounds({ x:d.workArea.x + ((d.workArea.width - w) >> 1), y:d.workArea.y + ((d.workArea.height - h) >> 1), width:w, height:h }); } }
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  protocol.handle('app', q => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url).pathname))); return f.startsWith(root + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).href) : new Response('', { status:404 }); });
  const s = session.defaultSession; s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); // stops a hidden dictionary download
  s.webRequest.onBeforeRequest((d, done) => done({ cancel:!/^(app|file|data|blob|devtools):/.test(d.url) })); s.setProxy({ mode:'fixed_servers', proxyRules:'http=127.0.0.1:9;https=127.0.0.1:9', proxyBypassRules:'<-loopback>' });
  s.setPermissionRequestHandler((w, p, cb) => cb(p === 'fullscreen' || p === 'pointerLock'));
  win = new BrowserWindow({ width:1600, height:900, minWidth:640, minHeight:420, fullscreen:(set.win || 'full') === 'full', frame:set.win === 'window', backgroundColor:'#0A0F1E', show:false, autoHideMenuBar:true, title:'Cathedral of Light', icon:path.join(__dirname, 'icon.ico'), webPreferences:{ preload:path.join(__dirname, 'preload.js'), contextIsolation:true, nodeIntegration:false, sandbox:true, spellcheck:false, backgroundThrottling:false } });
  win.once('ready-to-show', () => { win.show(); if (set.win && set.win !== 'full') mode(set.win); }); win.webContents.setWindowOpenHandler(() => ({ action:'deny' })); win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  win.loadURL('app://game/index.html');
});
ipcMain.handle('load', (e, n) => load(n)); ipcMain.on('save', (e, n, t) => { try { save(n, t); } catch (x) { console.error(x); } }); ipcMain.on('window', (e, m) => mode(m)); ipcMain.on('quit', () => app.quit());
ipcMain.handle('mods', (e, open) => { if (open) { shell.openPath(mods); return []; } const out = []; for (const f of fs.readdirSync(mods).filter(f => f.endsWith('.json')).slice(0, 60)) try { const w = JSON.parse(fs.readFileSync(path.join(mods, f), 'utf8')); if (Array.isArray(w.map) && w.map.length <= 9 && w.map.every(r => typeof r === 'string' && /^[.oOKcpe#]{14}$/.test(r))) { while (w.map.length < 9) w.map.push('..............'); out.push({ name:String(w.name || f).slice(0, 40), map:w.map, place:Math.max(0, Math.min(4, w.place | 0)) }); } } catch {} return out; });
app.on('window-all-closed', () => app.quit());
