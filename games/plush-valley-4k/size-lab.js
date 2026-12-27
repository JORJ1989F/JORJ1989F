/* Screen size test, opened with index.html?sizetest: switch sizes while playing, and time how long a frame really takes at each one. */
(() => {
  'use strict';
  const game = window.PlushGame; if (!game) return;
  const G3 = window.PV3D && window.PV3D.started ? window.PV3D : null, SIZES = [[1, 'Full'], [.7071, 'Half the pixels'], [.5, 'A quarter']];
  const css = document.createElement('style'); css.textContent = `
  #lab{position:fixed;z-index:8;right:10px;top:50%;transform:translateY(-50%);width:214px;box-sizing:border-box;padding:12px;border-radius:12px;background:#fff4dcf2;color:#4a3346;font:700 14px/1.35 "PV Nunito",system-ui,sans-serif;box-shadow:0 4px 18px #0008;max-height:calc(100vh - 16px);overflow-y:auto}
  #lab.shut{width:auto;padding:0}#lab.shut>:not(#lab-tog){display:none}#lab button{font:inherit;color:inherit;display:block;width:100%;min-height:38px;margin:6px 0 0;padding:6px 10px;text-align:left;background:#fff;border:2px solid #4a334633;border-radius:8px;cursor:pointer}
  #lab button[aria-pressed=true]{background:#4a3346;color:#fff;border-color:#4a3346}#lab button:focus-visible{outline:3px solid #cf3f36;outline-offset:1px}#lab button:disabled{opacity:.5;cursor:default}#lab #lab-go,#lab #lab-heavy{background:#cf3f36;border-color:#cf3f36;color:#fff;text-align:center}
  #lab #lab-tog{margin:0;text-align:center}#lab p{margin:8px 0 0}#lab-now{font-variant-numeric:tabular-nums}#lab table{width:100%;border-collapse:collapse;margin-top:8px;font-size:13px;font-variant-numeric:tabular-nums}#lab td{padding:2px 0}#lab td+td{text-align:right}`;
  document.head.append(css);
  const lab = document.createElement('div'); lab.id = 'lab'; lab.setAttribute('role', 'group'); lab.setAttribute('aria-label', 'Screen size test');
  lab.innerHTML = `<button id="lab-tog" aria-expanded="true">Hide size test</button><p id="lab-now"></p>${SIZES.map((s, i) => `<button data-i="${i}">${s[1]}</button>`).join('')}<button id="lab-edge"></button><button id="lab-go">Time all three</button><button id="lab-heavy">Heavy game test, 2 min</button><div id="lab-out" aria-live="polite"></div>`;
  document.body.append(lab); const $ = id => document.getElementById(id), set = game.settings; let busy = false;
  if (G3) G3.hold = 1; // the game normally blurs itself to keep up; that would hide the difference
  for (const t of ['pointerdown', 'mousedown', 'touchstart', 'pointerup', 'mouseup', 'touchend', 'click']) lab.addEventListener(t, e => e.stopPropagation());
  const pixels = () => { const c = $('gl'), g = $('game'); return G3 ? c.width * c.height : g.width * g.height; };
  const show = () => { const c = G3 ? $('gl') : $('game'); $('lab-now').textContent = `${c.width} × ${c.height}, ${Math.round(game.fps)} FPS`; lab.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', SIZES[b.dataset.i][0] === set.screenK)); $('lab-edge').textContent = set.screenFill ? 'Edges: stretched to fill' : 'Edges: black border'; };
  const use = k => { set.screenK = k; game.resize(); };
  const wait = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  /* draw the same moment over and over, waiting for the graphics chip each time, so the monitor's 60 a second is no limit */
  const px = new Uint8Array(4), gl = G3 && ($('gl').getContext('webgl2')), draw = () => { game.render(1); if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
  const time = async k => { use(k); await wait(); draw(); draw(); const t0 = performance.now(); let n = 0, t; do { draw(); n++; t = performance.now() - t0; } while (n < 60 && (t < 300 || n < 3)); return { p: pixels(), ms: t / n }; };
  const mid = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
  async function run() {
    if (game.sceneName !== 'world') { $('lab-out').innerHTML = '<p>Start a farm first, then time it there.</p>'; return; }
    const was = set.screenK, res = SIZES.map(() => []), out = $('lab-out'); busy = true; lab.querySelectorAll('button').forEach(b => { b.disabled = true; });
    try {
      for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { out.textContent = `Timing ${r * 3 + i + 1} of 9`; res[i].push(await time(SIZES[i][0])); }
      const R = res.map(a => ({ p: a[0].p, ms: mid(a.map(x => x.ms)) })), mp = R.reduce((a, x) => a + x.p, 0) / 3, mt = R.reduce((a, x) => a + x.ms, 0) / 3;
      const b = R.reduce((a, x) => a + (x.p - mp) * (x.ms - mt), 0) / R.reduce((a, x) => a + (x.p - mp) ** 2, 0), a = mt - b * mp, need = b > 0 ? (R[0].ms / 2 - a) / b / R[0].p : -1; // time = a + b x pixels
      out.innerHTML = `<table>${R.map((x, i) => `<tr><td>${SIZES[i][1]}</td><td>${x.ms.toFixed(1)} ms</td><td>${(R[0].ms / x.ms).toFixed(2)}×</td></tr>`).join('')}</table><p>${need > .01 && need < 1 ? `To run twice as fast here, draw about ${Math.round(Math.sqrt(need) * 100)}% of the width and height.` : 'No screen size would double the speed here: most of the time goes on work other than pixels.'}</p>`;
      window.LabResult = R;
    } catch (e) { console.warn(e); out.textContent = 'The timing stopped. Try it again while standing on the farm.'; }
    busy = false; lab.querySelectorAll('button').forEach(b => { b.disabled = false; }); use(was); show();
  }
  /* ---------- the heavy test: a planted farm in a night storm, played by itself ---------- */
  const STEP = 1 / 60, FAST = window.LAB_FAST || 1, sleep = ms => new Promise(r => setTimeout(r, ms)), W = () => game.world;
  let home = null, beat = 0, dim = '', testFarm = null;
  /* the test farm is never saved, so it cannot take the place of a real one */
  const keep = game.saveSlotAuto; game.saveSlotAuto = function () { if (testFarm === 'starting' || (testFarm && this.world === testFarm)) return; return keep.call(this); };
  const drive = () => { const w = W(), f = game.fx, K = game.input.keysDown; if (!home || !w || game.sceneName !== 'world') return; const p = w.players[0]; beat++; if (w.ui.stack) w.ui.stack.length = 0; w.frozen = false; w.weather = 'storm'; w.time = 21 * 60; p.energy = p.maxEnergy || 100;
    for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) K[k] = false; K[['KeyD', 'KeyA', 'KeyA', 'KeyD'][Math.floor(beat / 40) % 4]] = true; K.ShiftLeft = true;
    for (let i = 0; i < 60 && f.count < f.cap - 30; i++) f.spawn({ x: p.x + (Math.random() - .5) * 700, y: p.y + (Math.random() - .5) * 400, vz: 80, g: 120, life: .6 + Math.random(), size: 3, type: ['dot', 'heart', 'star'][beat % 3], col: '#ffd060', map: w.curMap }); };
  const back = () => { const p = W().players[0]; p.x = p.px = home.x; p.y = p.py = home.y; beat = 0; };
  function plant() { const w = W(), m = w.map, p = w.players[0], cx = p.tx, cy = p.ty, ids = Object.keys(G3.debug().C.CROPS), A = w.pet.constructor; let crops = 0;
    for (let y = cy - 9; y <= cy + 9; y++) for (let x = cx - 16; x <= cx + 16; x++) { if (y === cy || !m.inb(x, y) || !m.free(x, y)) continue; if (x % 6 === 0 && y % 5 === 0) { m.add({ type: 'lantern', x, y }); continue; } m.soil[m.idx(x, y)] = { water: true, fert: 0, crop: { id: ids[(x * 7 + y * 3) % ids.length], days: 9, stage: 4, regrow: false, quality: 2 } }; crops++; }
    for (let i = 0; i < 14; i++) { const a = new A(['cow', 'sheep', 'chicken'][i % 3], 'T' + i, null, w.curMap, p.x + (i % 7 - 3) * 60, p.y + (i < 7 ? -70 : 80)); a.center = { x: cx, y: cy }; w.animals.push(a); }
    w.villagers.slice(0, 10).forEach((v, i) => { v.map = w.curMap; v.x = v.px = p.x + (i - 4.5) * 48; v.y = v.py = p.y + (i % 2 ? 45 : -40); v.state = 'wander'; v.dummy = 1; v.goal = { map: w.curMap, x: v.tx, y: v.ty }; }); home = { x: p.x, y: p.y }; return crops; }
  const check = () => { if (document.hidden) throw new Error('the page was hidden. Keep it in front and run it again'); if (dim && dim !== innerWidth + 'x' + innerHeight) throw new Error('the window changed size. Leave it alone and run it again'); };
  const live = async sec => { const d = []; let last = 0; const end = performance.now() + sec * 1000; await new Promise((ok, no) => { const f = t => { try { check(); } catch (e) { return no(e); } if (last) d.push(t - last); last = t; if (performance.now() < end || d.length < 3) requestAnimationFrame(f); else ok(); }; requestAnimationFrame(f); }); const sum = d.reduce((a, b) => a + b, 0), s = d.slice().sort((a, b) => a - b); return { fps: +(1000 * d.length / sum).toFixed(1), slow: +(1000 / s[Math.floor(s.length * .95)]).toFixed(1) }; };
  const frame = () => { game.input.poll(); game.tick(STEP); game.input.endTick(); draw(); };
  const sizes = async (say, tag) => { const R = SIZES.map(() => []), P = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { check(); say(`${tag}: timing ${r * 3 + i + 1} of 12`); use(SIZES[i][0]); back(); await wait(); frame(); frame(); const t0 = performance.now(); let n = 0, t; do { frame(); n++; t = performance.now() - t0; } while (n < 80 && (t < 400 / FAST || n < 3)); R[i].push(t / n); P[i] = pixels(); }
    const ms = R.map(mid), mp = P.reduce((a, b) => a + b, 0) / 3, mt = ms.reduce((a, b) => a + b, 0) / 3, b = P.reduce((a, x, i) => a + (x - mp) * (ms[i] - mt), 0) / P.reduce((a, x) => a + (x - mp) ** 2, 0), a = mt - b * mp, need = b > 0 ? (ms[0] / 2 - a) / b / P[0] : -1; return { ms: ms.map(x => +x.toFixed(2)), side: need > .01 && need < 1 ? Math.round(Math.sqrt(need) * 100) : 0 }; };
  async function heavy() {
    const out = $('lab-out'), say = t => { out.textContent = t; }, was = set.screenK, mute = set.mute, tick = game.tick; if (!G3) { say('The 3D picture did not start here: ' + (window.PV3D && window.PV3D.failed && window.PV3D.failed.message || 'no reason given') + '.'); return; }
    busy = true; lab.querySelectorAll('button').forEach(b => { b.disabled = true; }); $('lab-now').textContent = 'Hands off for about 2 minutes';
    try {
      dim = ''; try { if (!document.fullscreenElement) await Promise.race([document.documentElement.requestFullscreen(), sleep(1500)]); } catch (e) { /* the window it has, then */ }
      set.mute = true; game.audio.applyVolumes(); say('Starting a farm'); home = null; testFarm = 'starting'; game.quickStart(); testFarm = game.world;
      for (let i = 0; i < 300 && !(game.sceneName === 'world' && LoadPage.state === 'idle'); i++) await sleep(400); if (game.sceneName !== 'world') throw new Error('the farm did not open'); await sleep(1200);
      dim = innerWidth + 'x' + innerHeight; const crops = plant(); game.tick = function (dt) { drive(); return tick.call(this, dt); };
      const rec = { when: new Date().toISOString(), gpu: G3.gpu, detail: G3.tier, window: dim, dpr: devicePixelRatio, cores: navigator.hardwareConcurrency || 0, full: !!document.fullscreenElement, crops, live: [], px: [] };
      for (let i = 0; i < 3; i++) { use(SIZES[i][0]); back(); say(`Playing: ${SIZES[i][1].toLowerCase()}`); await sleep(1200 / FAST); rec.px.push($('gl').width + 'x' + $('gl').height); rec.live.push(await live(7 / FAST)); }
      rec.before = await sizes(say, 'Before'); use(1); back(); say('One minute of heavy play'); rec.minute = await live(60 / FAST); rec.after = await sizes(say, 'After');
      report(rec); window.HeavyResult = rec; const note = document.createElement('p'); note.textContent = 'Saving'; out.append(note); const cp = document.createElement('button'); cp.textContent = 'Copy results'; cp.onclick = () => navigator.clipboard.writeText(JSON.stringify(rec)).then(() => { cp.textContent = 'Copied'; }, () => { cp.textContent = 'Copying was refused'; }); out.append(cp);
      try { if (!(window.claude && window.claude.use)) throw 0; const db = window.claude && window.claude.use ? await Promise.race([window.claude.use('db'), sleep(20000)]) : null; if (!db) throw 0; await db.doc('results/' + Date.now()).set(rec); note.textContent = 'Saved. Tell Claude the test is done.'; } catch (e) { note.textContent = 'Press Copy results, then paste them to Claude.'; }
    } catch (e) { console.warn(e); say('The test stopped: ' + (e && e.message || e) + '.'); }
    if (Object.prototype.hasOwnProperty.call(game, 'tick')) delete game.tick; game.input.clearAll(); for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft']) game.input.keysDown[k] = false; set.mute = mute; game.audio.applyVolumes(); home = null; dim = '';
    if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); busy = false; lab.querySelectorAll('button').forEach(b => { b.disabled = false; }); use(was); show();
  }
  function report(r) { const out = $('lab-out'), a = r.after.ms, L = r.live, same = L[0].fps >= .93 * Math.max(...L.map(x => x.fps));
    out.innerHTML = `<table><tr><td></td><td>FPS</td><td>Speed</td></tr>${SIZES.map((s, i) => `<tr><td>${s[1]}</td><td>${Math.round(L[i].fps)}</td><td>${(a[0] / a[i]).toFixed(2)}×</td></tr>`).join('')}</table><p>${same ? 'Full screen already runs as fast as the others, so a border would not look any faster.' : `Half the pixels played ${(L[1].fps / L[0].fps).toFixed(2)}× as fast.`} ${r.after.side ? `Twice the speed needs about ${r.after.side}% of the width and height.` : ''}</p>`; }
  lab.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || busy) return; if (e.detail) b.blur();
    if (b.id === 'lab-tog') { const s = lab.classList.toggle('shut'); b.textContent = s ? 'Size test' : 'Hide size test'; b.setAttribute('aria-expanded', !s); }
    else if (b.id === 'lab-edge') { set.screenFill = !set.screenFill; game.resize(); game.saveProfile(); } else if (b.id === 'lab-go') { run(); return; } else if (b.id === 'lab-heavy') { heavy(); return; } else { use(SIZES[b.dataset.i][0]); game.saveProfile(); } show(); });
  setInterval(() => { if (!busy) show(); }, 500); show(); if (innerWidth < 700) $('lab-tog').click();
})();
