// JORJ-DOS: puts it together. Keys, mouse, touch, controllers, and the games themselves.
// Produced by Jack Orville Rose Jr
import { Screen } from './screen.js';
import { Shell } from './shell.js';
import { Disk } from './disk.js';
import { Games } from './games.js';
import { Sound } from './sound.js';
import { code } from './term.js';
const $ = q => document.querySelector(q), store = { get(k) { try { return JSON.parse(localStorage.getItem('jorj-dos.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('jorj-dos.' + k, JSON.stringify(v)); } catch { /* nothing is kept */ } } };
const kb = $('#kb'), touch = matchMedia('(pointer:coarse)').matches; let sc, sh, real, mode = 'boot', last = 0, held = {};
const snd = new Sound(); snd.on = store.get('sound') ?? true;
document.body.classList.toggle('touch', touch);
function fit() { const v = window.visualViewport, bar = touch ? $('#keys').offsetHeight : 0; sc.vh = Math.max(120, Math.round((v ? v.height : innerHeight) - bar)); const [c, r] = sc.layout(); if (c != sc.cols || r != sc.rows) { sc.resizeGrid(c, r); sh?.t.resize(); if (editing) editing.draw(); } sc.need = true; }
const focus = () => { if (mode != 'game') kb.focus({ preventScroll: true }); };
// ---------- a game from the repo ----------
let leave = null, own = false;
// true while the library is playing something of its own, so Select and Start close that first
const inner = () => { try { return own && !!$('#play iframe').contentWindow.libraryPlaying?.(); } catch { return false; } };
function play(g) {
  if (g.full && !g.far) { const u = new URL(g.path, document.baseURI); u.searchParams.set('library', 'dos'); location.href = u.href; return new Promise(() => { }); } // needs a page of its own
  return new Promise(done => {
    const box = $('#play'), f = document.createElement('iframe'); f.title = g.title; f.allow = 'autoplay; fullscreen; gamepad; clipboard-write; accelerometer; gyroscope; xr-spatial-tracking'; f.allowFullscreen = true; const u = new URL(g.path, document.baseURI); u.searchParams.set('library', 'dos'); f.src = u.href; mode = 'game'; document.body.classList.add('game'); kb.blur(); box.hidden = false; box.classList.remove('in'); box.append(f); $('#out').textContent = 'Back to DOS'; requestAnimationFrame(() => box.classList.add('in')); own = !!g.own; $('#out').classList.remove('on');
    const esc = e => { if (e.key == 'Escape' && e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); leave?.(); } };
    const corner = e => { let x = e.clientX, y = e.clientY; for (let w = e.view; w && w != f.contentWindow && w.frameElement; w = w.parent) { const r = w.frameElement.getBoundingClientRect(); x += r.left; y += r.top; } if (x < 190 && y < 90) peek(); };
    const listen = (w = f.contentWindow) => { try { w.addEventListener('keydown', esc, true); w.addEventListener('pointermove', corner, true); for (let i = 0; i < w.length; i++) listen(w[i]); return true; } catch { return false; } }; f.addEventListener('load', () => { f.focus(); if (!listen()) peek(); });
    const again = setInterval(() => listen(), 1000); // reaches pages inside the page, and ones that write themselves over as they open; adding twice does nothing
    leave = why => { leave = null; clearInterval(again); f.remove(); box.hidden = true; mode = 'shell'; document.body.classList.remove('game'); if (!touch) focus(); fit(); done(why || 'back'); }; if (!own) peek(4200);
  });
}
let pk; function peek(ms = 1800) { if (mode == 'game' && own) return; const o = $('#out'); o.classList.add('on'); clearTimeout(pk); pk = setTimeout(() => o.classList.remove('on'), touch ? 1e9 : ms); }
$('#out').addEventListener('click', () => { if (mode == 'game') leave?.(); else if (mode == 'real') real.stop?.(); });
addEventListener('message', e => { if (e.data?.type == 'library:exit' && mode == 'game' && e.source == $('#play iframe')?.contentWindow) leave?.(); });
// ---------- a real DOS program ----------
async function machineRun(files, line, speed) {
  if (!real) { const { Real } = await import('./real.js'); real = new Real(sc, snd); } mode = 'real'; document.body.classList.add('real'); $('#play').hidden = false; $('#play').classList.add('bare'); $('#out').textContent = 'Stop program'; peek(3200); const m = document.pointerLockElement; void m;
  try { return await real.run(files, '', line, speed); } finally { mode = 'shell'; document.body.classList.remove('real'); $('#play').hidden = true; $('#play').classList.remove('bare'); held = {}; fit(); focus(); }
}
// ---------- the writing program ----------
let editing = null;
function edit(name, text) {
  return new Promise(done => {
    const L = text.split('\n').map(l => [...l.replace(/\t/g, '    ')]); let x = 0, y = 0, tx = 0, ty = 0, dirty = false, ask = false; const put = (r, s, at) => { const n = sc.cols, o = r * n * 4, a = [...s]; for (let i = 0; i < n; i++) { sc.cells[o + i * 4] = code(a[i] || ' '); sc.cells[o + i * 4 + 1] = at; sc.cells[o + i * 4 + 2] = 0; } };
    const draw = () => { const n = sc.cols, h = sc.rows - 2; if (y < ty) ty = y; if (y >= ty + h) ty = y - h + 1; if (x < tx) tx = x; if (x >= tx + n) tx = x - n + 1; put(0, ` ${name}${dirty ? ' *' : ''}`, 0x30); for (let r = 0; r < h; r++) put(r + 1, (L[ty + r] || []).slice(tx, tx + n).join(''), 0x17); put(sc.rows - 1, ask ? ' Save it?  Y yes  N no   Esc keep writing' : n > 60 ? ` F2 save and close   Esc close${' '.repeat(Math.max(1, n - 48))}line ${y + 1}, ${x + 1}` : ' F2 save   Esc close', ask ? 0x4f : 0x30); sc.cur.x = x - tx; sc.cur.y = y - ty + 1; sc.dirty = true; };
    const end = s => { editing = null; sc.over = false; mode = 'shell'; sh.t.paint(); done(s); }, all = () => L.map(l => l.join('')).join('\n');
    const type = s => { if (ask) { if (/y/i.test(s)) end(all()); else if (/n/i.test(s)) end(null); return; } for (const c of s) { if (c == '\r') continue; if (c == '\n') { L.splice(y + 1, 0, L[y].splice(x)); y++; x = 0; } else L[y].splice(x++, 0, c); } dirty = true; draw(); };
    const press = k => { if (ask) { if (k == 'Escape') { ask = false; draw(); } else if (k == 'Enter') end(all()); return k == 'Escape' || k == 'Enter'; } const l = () => L[y].length; switch (k) { case 'Enter': type('\n'); return true; case 'Tab': type('    '); return true; case 'F2': end(all()); return true; case 'Escape': if (dirty) { ask = true; draw(); } else end(null); return true; case 'ArrowLeft': if (x) x--; else if (y) { y--; x = l(); } break; case 'ArrowRight': if (x < l()) x++; else if (y < L.length - 1) { y++; x = 0; } break; case 'ArrowUp': if (y) y--; x = Math.min(x, l()); break; case 'ArrowDown': if (y < L.length - 1) y++; x = Math.min(x, l()); break; case 'Home': x = 0; break; case 'End': x = l(); break; case 'PageUp': y = Math.max(0, y - sc.rows + 3); x = Math.min(x, l()); break; case 'PageDown': y = Math.min(L.length - 1, y + sc.rows - 3); x = Math.min(x, l()); break; case 'Backspace': if (x) { L[y].splice(--x, 1); dirty = true; } else if (y) { x = L[y - 1].length; L[y - 1].push(...L[y]); L.splice(y--, 1); dirty = true; } break; case 'Delete': if (x < l()) { L[y].splice(x, 1); dirty = true; } else if (y < L.length - 1) { L[y].push(...L[y + 1]); L.splice(y + 1, 1); dirty = true; } break; default: return false; } draw(); return true; };
    sc.over = true; mode = 'edit'; editing = { press, type, draw }; draw();
  });
}
// ---------- keys ----------
function key(k, o = {}) {
  snd.wake(); if (mode == 'boot') { sh.hurry?.(); return true; } if (mode == 'edit') return editing.press(k); if (mode != 'shell') return false; const t = sh.t;
  if (k == 'PageUp') { t.scroll(t.rows - 2); return true; } if (k == 'PageDown') { t.scroll(-(t.rows - 2)); return true; } if (t.waiting) { if (!/^(Shift|Control|Alt|Meta|CapsLock|Unidentified|Process)$/.test(k)) return t.give(k); return false; } if (sh.line.on) return sh.line.press(k, o); if (k == 'Escape') { t.stop = true; return true; } return false;
}
kb.addEventListener('keydown', e => {
  if (e.isComposing) return; if (mode == 'real') { if (e.key == 'Escape' && e.shiftKey) { real.stop?.(); e.preventDefault(); return; } if (e.metaKey) return; if (!e.repeat || true) real.key(e.code, true); held[e.code] = 1; e.preventDefault(); return; }
  if (e.altKey && e.key == 'Enter') { full(); e.preventDefault(); return; } if ((e.ctrlKey || e.metaKey) && /^c$/i.test(e.key)) { if (mode == 'shell' && sh.line.on) { sh.line.set(''); } else if (!sh.t.give('Break')) sh.t.stop = true; e.preventDefault(); return; } if (e.ctrlKey && /^l$/i.test(e.key) && sh.line.on) { sh.enter('CLS'); e.preventDefault(); return; } if (e.ctrlKey || e.metaKey) { if (!/^Arrow/.test(e.key)) return; }
  if (e.key.length > 1 ? key(e.key, { ctrl: e.ctrlKey, shift: e.shiftKey }) : (mode == 'boot' || sh.t.waiting) && key(e.key)) e.preventDefault();
});
kb.addEventListener('keyup', e => { if (mode == 'real') { real.key(e.code, false); delete held[e.code]; e.preventDefault(); } });
// letters come from here, so accents, paste and phone keyboards all work
kb.addEventListener('beforeinput', e => { if (mode == 'real') { e.preventDefault(); return; } const t = e.inputType; if (t == 'insertText' || t == 'insertFromPaste' || t == 'insertReplacementText' || t == 'insertCompositionText') return; if (t == 'deleteContentBackward') { key('Backspace'); e.preventDefault(); } else if (t == 'insertLineBreak' || t == 'insertParagraph') { key('Enter'); e.preventDefault(); } });
const take = () => { const s = kb.value.replace(/\u200b/g, ''); kb.value = '\u200b'; kb.setSelectionRange(1, 1); if (!s) return; snd.wake(); if (mode == 'boot') sh.hurry?.(); else if (mode == 'edit') editing.type(s); else if (mode == 'shell') { if (sh.t.waiting) sh.t.give(s[0]); else if (sh.line.on) sh.line.type(s.replace(/[\r\n]+$/, m => (sh.line.s.length || s.trim()) && m ? '\n' : '')); } };
kb.addEventListener('input', e => { if (!e.isComposing) take(); }); kb.addEventListener('compositionend', take); kb.addEventListener('blur', () => { if (mode == 'real') { for (const c in held) real.key(c, false); held = {}; } });
addEventListener('blur', () => { if (mode == 'real') for (const c in held) real.key(c, false); held = {}; });
// ---------- mouse and touch ----------
const cv = $('#view'); cv.addEventListener('pointermove', e => { if (mode == 'real') { const p = sc.at(e.clientX, e.clientY); real.mouse(p.u, p.v); if (e.clientX < 190 && e.clientY < 90) peek(); return; } if (mode == 'shell' && e.pointerType == 'mouse') cv.style.cursor = sh.t.hover(sc.at(e.clientX, e.clientY)) ? 'pointer' : 'default'; });
cv.addEventListener('pointerdown', e => { snd.wake(); if (mode == 'real') { const p = sc.at(e.clientX, e.clientY); real.mouse(p.u, p.v); real.button(e.button, true); if (!touch) { e.preventDefault(); focus(); } return; } cv._y = e.clientY; cv._d = 0; if (e.pointerType != 'mouse') sh.t.hover(sc.at(e.clientX, e.clientY)); });
cv.addEventListener('pointerup', e => { if (mode == 'real') { real.button(e.button, false); return; } if (mode == 'boot') { sh.hurry?.(); focus(); return; } if (cv._d > 12) return; const l = mode == 'shell' && e.button == 0 && sh.t.hover(sc.at(e.clientX, e.clientY)); if (l) { if (sh.t.waiting) { sh.t.give('Escape'); setTimeout(() => sh.enter(l.cmd), 60); } else sh.enter(l.cmd); if (!touch) focus(); } else if (mode == 'shell' && sh.t.waiting) sh.t.give(' '); else focus(); });
cv.addEventListener('contextmenu', e => { if (mode == 'real') e.preventDefault(); }); cv.addEventListener('wheel', e => { if (mode == 'shell') { sh.t.scroll(e.deltaY < 0 ? 3 : -3); e.preventDefault(); } }, { passive: false });
cv.addEventListener('touchmove', e => { if (mode != 'shell') { e.preventDefault(); return; } const y = e.touches[0].clientY, d = y - cv._y, h = sc.vh / sc.rows; cv._d = Math.max(cv._d || 0, Math.abs(d)); if (Math.abs(d) > h) { sh.t.scroll(Math.trunc(d / h)); cv._y = y; } e.preventDefault(); }, { passive: false });
for (const b of document.querySelectorAll('#keys button')) { const k = b.dataset.k, c = b.dataset.c; b.addEventListener('pointerdown', e => { e.preventDefault(); snd.wake(); if (k == 'kb') { if (document.activeElement == kb) kb.blur(); else focus(); return; } if (mode == 'real') { real.key(c || k, true); return; } if (b.dataset.cmd) { if (mode == 'shell') sh.enter(b.dataset.cmd); return; } key(k); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { if (mode == 'real' && k != 'kb') real.key(c || k, false); }); }
// drop a DOS program on the screen
addEventListener('dragover', e => { e.preventDefault(); }); addEventListener('drop', async e => { e.preventDefault(); const l = [...(e.dataTransfer?.files || [])]; if (!l.length || mode != 'shell' || !sh.line.on) return; const keep = sh.line.s.join(''); sh.line.on = false; sh.t.raw('\n'); await sh.took(l); sh.line.done(''); void keep; });
const pick = () => new Promise(r => { const i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.accept = '.zip,.exe,.com,.bat'; i.onchange = () => r([...i.files]); i.oncancel = () => r([]); i.click(); });
const full = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => { }); };
// ---------- controllers ----------
let was = {}, gi = -1, sel = 0; function pads(now) {
  const g = [...(navigator.getGamepads?.() || [])].find(Boolean); if (!g) return; const on = i => !!g.buttons[i]?.pressed, y = g.axes[1] || 0, x = g.axes[0] || 0, n = { up: on(12) || y < -.5, down: on(13) || y > .5, left: on(14) || x < -.5, right: on(15) || x > .5, a: on(0), b: on(1), x: on(2), y: on(3), start: on(9), back: on(8) && on(9) };
  if (n.back) { if (!sel || mode == 'game' && inner()) sel = now; else if (now - sel > 900) { sel = now + 1e6; if (mode == 'game') leave?.(); else if (mode == 'real') real.stop?.(); } } else sel = 0; const hit = k => n[k] && !was[k];
  if (mode == 'boot') { if (Object.values(n).some(Boolean)) sh.hurry?.(); } else if (mode == 'real') for (const [k, c] of [['up', 'ArrowUp'], ['down', 'ArrowDown'], ['left', 'ArrowLeft'], ['right', 'ArrowRight'], ['a', 'Space'], ['b', 'Escape'], ['x', 'ControlLeft'], ['y', 'AltLeft'], ['start', 'Enter']]) { if (n[k] != !!was[k]) real.key(c, n[k]); }
  else if (mode == 'shell') { if (sh.t.waiting) { if (hit('a')) sh.t.give(' '); if (hit('b')) sh.t.give('Escape'); } else if (sh.line.on) { const l = ['LIBRARY', 'HELP', ...sh.games.c.map(g => g.short), 'DIR D:']; if (hit('down') || hit('up')) { gi = gi < 0 ? (hit('down') ? 0 : l.length - 1) : (gi + (hit('down') ? 1 : -1) + l.length) % l.length; sh.line.set(l[gi]); } if ((hit('a') || hit('start')) && !n.back) { if (sh.line.s.length) sh.line.enter(); else sh.enter('HELP'); gi = -1; } if (hit('b')) { sh.line.set(''); gi = -1; } } } was = n;
}
// ---------- start ----------
function tick(now) { requestAnimationFrame(tick); const dt = now - last; last = now; pads(now); if (mode == 'game' || document.hidden) return; if (sc.draw(now) && dt < 200) { sc.pace(dt); if (sc.need) sc.draw(now); } }
async function start(fast) { mode = 'boot'; sc.on = 0; sc.power = true; sc.dirty = true; await sh.boot(fast); mode = 'shell'; focus(); await sh.loop(); }
(async () => {
  sc = new Screen(cv, 0); Object.assign(sc.set, store.get('screen') || {}); if (!['auto', 'max', '1080'].includes(sc.set.mode)) sc.set.mode = 'auto'; await sc.load(new URL('.', import.meta.url).href); if (touch) sc.scale = .85; fit();
  const disk = new Disk(), games = new Games(), gamesReady = games.load().catch(e => console.warn(e)); sh = new Shell({ sc, snd, disk, games, gamesReady, store, play, machineRun, edit, pick, fit, reboot: () => location.reload() }); if (sc.set.attr) sh.t.attr = sc.set.attr; games.onName = () => { if (mode != 'boot') sh.shelf(); }; const log = $('#log'); sh.t.log = s => { if (!s.trim()) return; const p = document.createElement('p'); p.textContent = s; log.append(p); while (log.childElementCount > 60) log.firstChild.remove(); };
  sh.demos = {}; const demos = Promise.all(['PLASMA.COM', 'PLASMA.ASM'].map(async n => { const r = await fetch(new URL('demos/' + n, import.meta.url)); if (r.ok) sh.demos[n] = new Uint8Array(await r.arrayBuffer()); })).catch(() => { }); await demos; sh.stock(); await disk.load(); addEventListener('resize', fit); window.visualViewport?.addEventListener('resize', fit); addEventListener('focus', focus); requestAnimationFrame(tick); window.DOS = { sc, sh, disk, games, snd, get mode() { return mode; }, get real() { return real; }, key, leave: () => leave?.() }; start(new URLSearchParams(location.search).has('fast')); const q = new URLSearchParams(location.search).get('run'); if (q) { const w = setInterval(() => { if (mode == 'shell' && sh.line.on) { clearInterval(w); sh.enter(q.slice(0, 200)); } }, 100); }
})().catch(e => { console.error(e); document.body.classList.add('sad'); $('#sad').hidden = false; });
