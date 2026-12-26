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
@media (max-height:480px) and (orientation:landscape){#pack3d,#loc,#hudPortrait{display:none!important}#minimap{left:14px!important;top:78px!important;bottom:auto!important;zoom:.6}#modeBar{top:4px!important;left:46%!important}#compass{display:none!important}#hint{left:46%!important;top:44px!important;bottom:auto!important;transform:translateX(-50%)}#pausebtn{min-height:44px}#toasts{right:auto!important;left:14px!important;top:150px!important;align-items:flex-start!important;max-width:300px;max-height:84px;overflow:hidden}#speedo{right:auto!important;left:158px!important;bottom:14px!important;text-align:left!important}#prompt{bottom:26px!important;left:54%!important}}`;
  document.head.appendChild(css);
  document.getElementById('hint').textContent = 'Left stick walks. Drag the picture to look. Use gets you in and out of the car.';
  const box = document.createElement('div'); box.id = 'tch';
  box.innerHTML = '<div class="st" aria-label="Walk or steer"><i></i></div><button class="use" aria-label="Use, talk, or get in and out">Use</button><button class="jump" aria-label="Jump">Jump</button><button class="run" aria-label="Run">Run</button><button class="view" aria-label="Change view">View</button>';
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
  btn('.use', 'KeyE'); btn('.jump', 'Space'); btn('.view', 'KeyV');
  const run = box.querySelector('.run'); let running = false;
  run.addEventListener('pointerdown', (e) => { e.preventDefault(); running = !running; keys.ShiftLeft = running; run.classList.toggle('on', running); });
  // drag the picture to look round; stopping the touch here keeps it from becoming a mouse click
  let look = null;
  canvas.addEventListener('touchstart', (e) => { if (!started || paused || S.mode !== '3d') return; e.preventDefault(); const t = e.changedTouches[0]; look = { id: t.identifier, x: t.clientX, y: t.clientY }; }, { passive: false });
  canvas.addEventListener('touchmove', (e) => { if (!look) return; for (const t of e.changedTouches) if (t.identifier === look.id) { e.preventDefault(); CAM.yaw += (t.clientX - look.x) * .006; CAM.pitch = Math.max(-1.3, Math.min(.7, CAM.pitch - (t.clientY - look.y) * .005)); CAM.lastLook = performance.now(); look.x = t.clientX; look.y = t.clientY; } }, { passive: false });
  canvas.addEventListener('touchend', () => { look = null; }); canvas.addEventListener('touchcancel', () => { look = null; });
  setInterval(() => { const on = started && !paused && S.mode !== 'map'; if (box.classList.contains('on') !== on) { box.classList.toggle('on', on); if (!on) free(); } if (running && on) keys.ShiftLeft = true; }, 150);
})();
