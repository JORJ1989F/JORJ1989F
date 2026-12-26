/* Thumb controls for games that only read the keyboard. Shows on touch screens only.
   Set window.TOUCHKEYS before loading this file:
   { stick: ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'], show: () => 'play' (with the stick), the name of another button list, or '', play: [[label, code, size, right, bottom]], anyOther: [...] }
   Leave out the last two stick keys for steering only. Produced by Jack Orville Rose Jr */
(function () {
  const o = window.TOUCHKEYS;
  if (!o || !matchMedia('(pointer: coarse)').matches) return;
  const css = document.createElement('style');
  css.textContent = `#tk{position:fixed;inset:0;z-index:50;pointer-events:none;-webkit-user-select:none;user-select:none}#tk>div{display:none}#tk>div.on{display:block}
#tk .st,#tk button{position:absolute;pointer-events:auto;touch-action:none;box-sizing:border-box;background:rgba(20,20,20,.55);border:2px solid rgba(255,255,255,.7);color:#fff;font:700 14px system-ui,sans-serif;border-radius:50%;padding:0}
#tk .st{left:max(10px,env(safe-area-inset-left));bottom:14px;width:124px;height:124px}#tk .st i{position:absolute;left:36px;top:36px;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.85)}#tk button.on{background:rgba(255,255,255,.45)}`;
  document.head.appendChild(css);
  const box = document.createElement('div'); box.id = 'tk'; document.body.appendChild(box);
  const KEY = { Space: ' ' }, down = new Set();
  const send = (type, code) => dispatchEvent(new KeyboardEvent(type, { code, key: KEY[code] || (code.startsWith('Key') ? code.slice(3).toLowerCase() : code), bubbles: true, cancelable: true }));
  const set = (code, on) => { if (!code || on === down.has(code)) return; on ? down.add(code) : down.delete(code); send(on ? 'keydown' : 'keyup', code); };
  const page = (name) => {
    const d = document.createElement('div'); box.appendChild(d);
    for (const [label, code, size, right, bottom] of o[name] || []) {
      const b = document.createElement('button'); b.textContent = label;
      b.style.cssText = `width:${size}px;height:${size}px;font-size:${Math.min(14, Math.floor((size - 8) / label.length * 1.75))}px;right:calc(${right}px + env(safe-area-inset-right));bottom:${bottom}px`;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('on'); set(code, true); });
      for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { b.classList.remove('on'); setTimeout(() => set(code, false), 60); });
      d.appendChild(b);
    }
    return d;
  };
  const pages = {}; for (const n of Object.keys(o)) if (Array.isArray(o[n]) && n !== 'stick') pages[n] = page(n);
  const st = document.createElement('div'); st.className = 'st'; st.innerHTML = '<i></i>'; pages.play.appendChild(st);
  const nub = st.firstChild; let id = null;
  const tilt = (x, y) => { const [l, r, u, d] = o.stick; set(l, x < -.3); set(r, x > .3); set(u, y < -.35); set(d, y > .35); };
  const move = (e) => { const q = st.getBoundingClientRect(); let x = (e.clientX - q.x - q.width / 2) / 46, y = o.stick.length > 2 ? (e.clientY - q.y - q.height / 2) / 46 : 0; const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; } nub.style.transform = `translate(${x * 38}px,${y * 38}px)`; tilt(x, y); };
  const free = () => { id = null; nub.style.transform = ''; tilt(0, 0); };
  st.addEventListener('pointerdown', (e) => { e.preventDefault(); id = e.pointerId; try { st.setPointerCapture(id); } catch (_) { /* old browser */ } move(e); });
  st.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  st.addEventListener('pointerup', free); st.addEventListener('pointercancel', free);
  let now = '';
  setInterval(() => { const s = o.show() || ''; if (s === now) return; now = s; for (const k in pages) pages[k].classList.toggle('on', k === s); free(); for (const c of [...down]) set(c, false); }, 120);
})();
