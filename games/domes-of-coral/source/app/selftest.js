// Runs only with --selftest: starts the game, plays two places with a robot, saves, and writes a report. Produced by Jack Orville Rose Jr
const fs = require('fs'), path = require('path');
module.exports = async (win, app, DATA) => {
  const R = { requests: [], blocked: [], errors: [] }; const S = win.webContents.session; S.webRequest.onBeforeRequest((d, done) => { const ok = /^(app|data|blob):/.test(d.url); (ok ? R.requests : R.blocked).push(d.url.slice(0, 120)); done({ cancel: !ok }); });
  win.webContents.on('console-message', e => { if (e.level === 'error' || e.level === 3) R.errors.push(String(e.message).slice(0, 300)); }); const js = c => win.webContents.executeJavaScript(c), wait = ms => new Promise(r => setTimeout(r, ms)), t0 = Date.now();
  try {
    for (let i = 0; i < 240; i++) { if (await js('!!(window.__dc && __dc.state==="menu")')) break; await wait(500); } R.menuAfter = Date.now() - t0; R.bridge = await js('Object.keys(window.domesofcoral||{}).join()'); R.node = await js('typeof require+typeof process');
    R.outside = await js('fetch("https://example.com/").then(()=>"REACHED",e=>"blocked")'); R.resumed = await js('JSON.stringify({check:__dc.save.slot.check&&[__dc.save.slot.check.zone,__dc.save.slot.check.score],kills:__dc.save.slot.stats.kills,cool:window.__cool})');
    await js('(async()=>{const g=__dc;g.manual=true;g.fade=v=>{g.fadeV=g.fadeG=v;return Promise.resolve()};if(g.save.slot.check){g.do("play");for(let i=0;i<200&&g.state!=="play";i++)await new Promise(r=>setTimeout(r,50));}else await g.start({mode:"story",zone:"kelp",diff:"easy",players:1,shell:"pearl",charm:"none",quick:1,seed:5});const z0=g.w.zone;g.bots=[new Robot(.9,3)];g.noDraw=true;const e=g.view.event;g.view.event=()=>{};let t=0;while(t<500&&g.w.zone===z0&&!["result","over"].includes(g.state)){g.tick(1/60);t+=1/60;if(g.state!=="play")await new Promise(r=>setTimeout(r,10));}while(g.state!=="play")await new Promise(r=>setTimeout(r,50));g.view.event=e;g.noDraw=false;for(let i=0;i<8;i++)g.tick(1/60);return 1})()');
    R.zone = await js('__dc.w.zone'); R.score = await js('__dc.w.score'); await wait(1500); R.check = await js('JSON.stringify([__dc.save.slot.check.zone,__dc.save.slot.check.score])'); R.files = fs.readdirSync(DATA); if (process.argv.includes('--cap')) fs.writeFileSync(path.join(DATA, 'selftest.png'), (await win.webContents.capturePage()).toPNG());
  } catch (e) { R.fail = String(e.stack || e); }
  R.requests = R.requests.length; fs.writeFileSync(path.join(DATA, 'selftest.json'), JSON.stringify(R, null, 1)); app.quit();
};
