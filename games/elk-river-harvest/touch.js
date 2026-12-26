/* Touch controls for Elk River Harvest: a stick to walk or drive, drag anywhere else to look, and four buttons.
   Loaded after game.js, and does nothing on a computer. Produced by Jack Orville Rose Jr */
(function () {
  if (!matchMedia('(pointer: coarse)').matches) return;
  const css = document.createElement('style');
  css.textContent = `
#tch{position:fixed;inset:0;z-index:9;pointer-events:none;display:none;-webkit-user-select:none;user-select:none}#tch.on{display:block}
#tch>*{position:absolute;pointer-events:auto;touch-action:none;background:rgba(43,36,23,.62);border:2px solid rgba(243,234,214,.75);color:#fff;font:700 15px Roboto,system-ui,sans-serif}
#tch .st{left:max(14px,env(safe-area-inset-left));bottom:14px;width:128px;height:128px;border-radius:50%}#tch .st i{position:absolute;left:38px;top:38px;width:48px;height:48px;border-radius:50%;background:#f3ead6}
#tch button{width:64px;height:64px;border-radius:50%;padding:0}#tch .use{right:max(14px,env(safe-area-inset-right));bottom:26px;width:80px;height:80px;background:#d9a562;color:#241a0c}
#tch .jump{right:106px;bottom:20px}#tch .run{right:30px;bottom:116px}#tch .view{right:102px;bottom:94px}#tch .run.on{background:#4f8a4a}
#tch .tool{right:178px;bottom:14px;display:none}#tch.story .tool{display:block}#tch .more{right:184px;bottom:88px;width:52px;height:52px;font-size:13px}
#tch .row{left:152px;bottom:72px;display:none;gap:6px;background:none;border:0}#tch .row.on{display:flex}#tch .row button{width:auto;height:44px;border-radius:8px;padding:0 12px;font-size:14px;background:rgba(43,36,23,.85);border:2px solid rgba(243,234,214,.75);color:#fff}
#hoverTip,#farmBar .tip{display:none!important}
@media (max-height:480px) and (orientation:landscape){#pack3d,#loc,#hudPortrait{display:none!important}#minimap{left:14px!important;top:78px!important;bottom:auto!important;zoom:.6}#modeBar{top:4px!important;left:46%!important}#compass{display:none!important}#hint{left:46%!important;top:44px!important;bottom:auto!important;transform:translateX(-50%)}#pausebtn{min-height:44px}#toasts{right:auto!important;left:276px!important;top:100px!important;align-items:flex-start!important;max-width:300px;max-height:96px;overflow:hidden}#tutPanel,#storyObj{left:14px!important;right:auto!important;top:158px!important;width:236px!important;max-height:86px;overflow:auto!important;box-sizing:border-box}#farmBar{left:152px!important;transform:none!important}#storyCard{max-height:86vh;overflow:auto;padding:12px 20px!important;font-size:15px!important;box-sizing:border-box}#speedo{right:auto!important;left:158px!important;bottom:14px!important;text-align:left!important}#prompt{bottom:26px!important;left:54%!important}}`;
  document.head.appendChild(css);
  document.getElementById('hint').textContent = 'Left stick walks. Drag the picture to look. Use gets you in and out of the car.';
  const box = document.createElement('div'); box.id = 'tch';
  box.innerHTML = '<div class="st" aria-label="Walk or steer"><i></i></div><button class="use" aria-label="Use, talk, or get in and out">Use</button><button class="jump" aria-label="Jump">Jump</button><button class="run" aria-label="Run">Run</button><button class="view" aria-label="Change view">View</button><button class="tool" aria-label="Use the tool in hand">Tool</button><button class="more" aria-label="More actions">More</button><div class="row"></div>';
  document.body.appendChild(box);
  const send = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true, cancelable: true }));
  const st = box.querySelector('.st'), knob = st.firstChild; let id = null;
  const dirs = (x, y) => { keys.KeyA = x < -.35; keys.KeyD = x > .35; keys.KeyW = y < -.35; keys.KeyS = y > .35; };
  const move = (t) => { const r = st.getBoundingClientRect(); let x = (t.clientX - r.x - r.width / 2) / 50, y = (t.clientY - r.y - r.height / 2) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * 40}px,${y * 40}px)`; dirs(x, y); };
  const free = () => { id = null; knob.style.transform = ''; dirs(0, 0); };
  st.addEventListener('pointerdown', (e) => { id = e.pointerId; st.setPointerCapture(id); move(e); e.preventDefault(); });
  st.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  st.addEventListener('pointerup', free); st.addEventListener('pointercancel', free);
  const btn = (cls, code) => { const b = box.querySelector(cls); b.addEventListener('pointerdown', (e) => { e.preventDefault(); send('keydown', code); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => send('keyup', code)); };
  btn('.use', 'KeyE'); btn('.jump', 'Space'); btn('.view', 'KeyV'); btn('.tool', 'KeyF');
  // the less used actions sit behind More, and differ between the farm story and free roam
  const row = box.querySelector('.row'), MORE = { story: [['Seeds', 'KeyR'], ['Calendar', 'KeyK'], ['Sleep', 'KeyY'], ['Forecast', 'KeyQ'], ['Pack', 'KeyB']], roam: [['Fly', 'KeyF'], ['Bring car', 'KeyR'], ['Lights', 'KeyH'], ['Forecast', 'KeyQ'], ['Pack', 'KeyB']] };
  const fill = (list) => { row.textContent = ''; for (const [label, code] of list) { const b = document.createElement('button'); b.textContent = label; b.addEventListener('pointerdown', (e) => { e.preventDefault(); send('keydown', code); send('keyup', code); row.classList.remove('on'); }); row.appendChild(b); } };
  box.querySelector('.more').addEventListener('pointerdown', (e) => { e.preventDefault(); row.classList.toggle('on'); });
  // instructions name the buttons that are on the screen, not keys
  const SAY = [[/^E · /, 'Use · '], [/^E$/, 'Use'], [/E or click to close/, 'Tap to close'], [/\bPress E\b/g, 'Tap Use'], [/\bpress E\b/g, 'tap Use'], [/\bPress F\b(?!1)/g, 'Tap Tool'], [/\bpress F\b(?!1)/g, 'tap Tool'], [/\bwith F\b/g, 'with Tool'], [/\band F on\b/g, 'and Tool on'], [/\bPress ([1-7])\b(?! or)/g, 'Tap slot $1'], [/\(R picks/g, '(More, then Seeds, picks'], [/\bPress B\b/g, 'Tap More, then Pack']];
  const fix = (n) => { if (n.nodeType === 3) { let v = n.data; for (const [a, b] of SAY) v = v.replace(a, b); if (v !== n.data) n.data = v; } else if (n.nodeType === 1) for (const c of n.childNodes) fix(c); };
  const PLACES = '#tutPanel,#storyCard,#storyObj,#toasts,.hud:not(#minimap)';
  new MutationObserver((list) => { for (const m of list) { const el = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (el && el.closest(PLACES)) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(fix); } } }).observe(document.body, { subtree: true, childList: true, characterData: true });
  document.querySelectorAll(PLACES).forEach(fix);
  const run = box.querySelector('.run'); let running = false;
  run.addEventListener('pointerdown', (e) => { e.preventDefault(); running = !running; keys.ShiftLeft = running; run.classList.toggle('on', running); });
  // drag the picture to look round; stopping the touch here keeps it from becoming a mouse click
  let look = null;
  canvas.addEventListener('touchstart', (e) => { if (!started || paused || S.mode !== '3d') return; e.preventDefault(); const t = e.changedTouches[0]; look = { id: t.identifier, x: t.clientX, y: t.clientY }; }, { passive: false });
  canvas.addEventListener('touchmove', (e) => { if (!look) return; for (const t of e.changedTouches) if (t.identifier === look.id) { e.preventDefault(); CAM.yaw += (t.clientX - look.x) * .006; CAM.pitch = Math.max(-1.3, Math.min(.7, CAM.pitch - (t.clientY - look.y) * .005)); CAM.lastLook = performance.now(); look.x = t.clientX; look.y = t.clientY; } }, { passive: false });
  canvas.addEventListener('touchend', () => { look = null; }); canvas.addEventListener('touchcancel', () => { look = null; });
  let story = null;
  setInterval(() => { const bar = document.getElementById('farmBar'), st2 = !!(bar && bar.offsetWidth); if (st2 !== story) { story = st2; box.classList.toggle('story', story); fill(story ? MORE.story : MORE.roam); }
    const ob = document.getElementById('storyObj'), tu = document.getElementById('tutPanel'); if (ob) ob.style.visibility = tu && tu.offsetWidth ? 'hidden' : '';
    const on = started && !paused && S.mode !== 'map'; if (box.classList.contains('on') !== on) { box.classList.toggle('on', on); if (!on) free(); } if (running && on) keys.ShiftLeft = true; }, 150);
})();
