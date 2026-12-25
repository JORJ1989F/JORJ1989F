// One Headlight Pass, offline Windows app. Produced by Jack Orville Rose Jr
const {app,BrowserWindow,protocol,net,session,ipcMain,Menu,screen}=require('electron');
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');const root=path.join(__dirname,'web');
const DIR=path.join(app.getPath('appData'),'OneHeadlightPass');fs.mkdirSync(path.join(DIR,'mods'),{recursive:true});app.setPath('userData',path.join(DIR,'system'));app.setName('One Headlight Pass');
if(!app.requestSingleInstanceLock())app.quit();
const NAMES=new Set(['settings','slot1','slot2','slot3','autosave']);const file=k=>{if(!NAMES.has(k))throw new Error('bad name');return path.join(DIR,k+'.json')};
// write a new file first, keep the last good copy, then swap
const save=(k,d)=>{const f=file(k);const h=fs.openSync(f+'.new','w');fs.writeSync(h,JSON.stringify(d));fs.fsyncSync(h);fs.closeSync(h);if(fs.existsSync(f)){try{JSON.parse(fs.readFileSync(f));fs.copyFileSync(f,f+'.bak')}catch{}}fs.renameSync(f+'.new',f);return true};
const load=k=>{const f=file(k);for(const p of[f,f+'.bak'])try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch{}return null};
let S={};try{S=load('settings')||{}}catch{}
if(S.uncap){app.commandLine.appendSwitch('disable-frame-rate-limit');app.commandLine.appendSwitch('disable-gpu-vsync')}
for(const s of['force_high_performance_gpu','disable-background-networking','disable-component-update','disable-domain-reliability','disable-sync','no-pings','disable-renderer-backgrounding'])app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('host-resolver-rules','MAP * ~NOTFOUND');app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');app.commandLine.appendSwitch('disable-features','AutofillServerCommunication,MediaRouter,OptimizationHints,Translate,SpareRendererForSitePerProcess');
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true}}]);
let win;const setWin=m=>{if(!win)return;const d=screen.getDisplayMatching(win.getBounds());if(m==='window'){win.setFullScreen(false);const w=Math.min(1600,d.workArea.width-80),h=Math.round(w*9/16);win.setBounds({x:d.workArea.x+((d.workArea.width-w)>>1),y:d.workArea.y+((d.workArea.height-h)>>1),width:w,height:h})}else if(m==='borderless'){win.setFullScreen(false);win.setBounds(d.bounds)}else win.setFullScreen(true)};
const make=()=>{const mode=S.win||'full';win=new BrowserWindow({width:1600,height:900,minWidth:800,minHeight:450,show:false,frame:mode!=='borderless',fullscreen:mode==='full',autoHideMenuBar:true,backgroundColor:'#0b0908',title:'One Headlight Pass',icon:path.join(__dirname,'icon.ico'),webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,spellcheck:false,backgroundThrottling:false}});if(mode==='borderless')setWin('borderless');
  win.once('ready-to-show',()=>win.show());win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('app://'))e.preventDefault()});win.loadURL('app://game/index.html');win.webContents.on('render-process-gone',()=>{if(!make.once){make.once=1;win.reload()}});
  if(process.env.OHP_TEST){const f=process.env.OHP_TEST;setTimeout(async()=>{try{const r=await win.webContents.executeJavaScript(fs.readFileSync(f,'utf8'));fs.writeFileSync(f+'.out',String(r))}catch(e){fs.writeFileSync(f+'.out','ERR '+e)}app.quit()},4000)}};
app.whenReady().then(()=>{Menu.setApplicationMenu(null);const blocked=[];
  protocol.handle('app',q=>{const f=path.normalize(path.join(root,decodeURIComponent(new URL(q.url).pathname)));return f.startsWith(root+path.sep)?net.fetch(pathToFileURL(f).href):new Response('',{status:404})});
  session.defaultSession.setSpellCheckerLanguages([]);
  session.defaultSession.webRequest.onBeforeRequest((d,done)=>{const bad=!/^(app|file|data|blob|devtools):/.test(d.url);if(bad)blocked.push(d.url);done({cancel:bad})});
  session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(p==='fullscreen'||p==='pointerLock'));
  const on=(n,f)=>ipcMain.on(n,(e,...a)=>{try{e.returnValue=f(...a)}catch(x){e.returnValue=n==='save'?false:null}});
  on('save',save);on('load',load);on('blocked',()=>blocked);on('win',m=>{const was=S.win||'full';S.win=m;if((m==='borderless')!==(was==='borderless')){const o=win;setTimeout(()=>{make();o.destroy()},50)}else setWin(m);return true});on('quit',()=>{app.quit();return true});
  on('photo',u=>{const d=path.join(app.getPath('pictures'),'One Headlight Pass');fs.mkdirSync(d,{recursive:true});const f=path.join(d,'photo-'+new Date().toISOString().replace(/[:.]/g,'-').slice(0,19)+'.jpg');fs.writeFileSync(f,Buffer.from(String(u).split(',')[1],'base64'));return f});
  on('mods',()=>{const d=path.join(DIR,'mods');return fs.readdirSync(d).filter(f=>f.endsWith('.json')).slice(0,40).map(f=>{try{return JSON.parse(fs.readFileSync(path.join(d,f),'utf8'))}catch{return null}}).filter(Boolean)});
  make()});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});app.on('window-all-closed',()=>{if(BrowserWindow.getAllWindows().length===0)app.quit()});
