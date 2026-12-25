// Factory hall, lighting, camera, interface and game flow.
import { handPose, THREE, renderer, scene, camera, canvas, focus, setSize, setTaps, draw, size, M, Kit, rbox, mergeG, lerp, clamp, sstep, damp, rr, workSteel, label } from './engine.js';
import { SPACING, link, putAway, H } from './stations.js';
import { linkMech } from './mech.js';
import { LINES, GRIP } from './catalog.js';
import { keep, axeMesh, jarMesh, recordMesh, thermMesh } from './props.js';
import { makeFork, forkParams } from './fork.js';
import * as A from './audio.js';
import { pilot, rest, look as aimCam, PACE } from './auto.js';
const $ = id => document.getElementById(id), V = (x, y, z) => new THREE.Vector3(x, y, z), reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- reflections: a small light-box version of the hall ---------- */
{
  const e = new THREE.Scene(), bx = (c, i, w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); e.add(m); };
  bx(0x6a6d6a, .42, 60, .1, 60, 0, -9, 0); bx(0x5a6062, .42, 60, .1, 60, 0, 22, 0); bx(0x6e7678, .55, 60, 34, .1, 0, 6, -26); bx(0x8a8a86, .62, 60, 34, .1, 0, 6, 26); bx(0x3f7476, .5, .1, 34, 60, 28, 6, 0); bx(0x747474, .5, .1, 34, 60, -28, 6, 0);
  for (let i = 0; i < 4; i++) bx(0xdcebff, 5.2, 9, 9, .1, -20 + i * 13.4, 11, -25.5); for (let i = 0; i < 3; i++) bx(0xe8f0ff, 4, .1, 9, 9, -27.5, 10, -16 + i * 14);
  for (let i = 0; i < 4; i++) bx(0xfff6e4, 7.5, 16, .2, 1.6, (i % 2) * 14 - 7, 20, -15 + i * 10); bx(0xffffff, 3.4, 9, 9, .1, 13, 9, 25); bx(0xffffff, 2.6, 5, 16, .1, -9, 7, 25); bx(0x0a0a0a, .2, 7, 10, 3, -9, -4, -12); bx(0x147076, .8, 8, 14, 4, 13, 0, -14); bx(0xc9861a, 1, 4, 3, 3, -16, -6, 8); bx(0x080808, .2, 6, 12, 3, 1, -2, 21); bx(0x080808, .2, 1, 30, 2, -4, 6, 23); bx(0x0a0a0a, .2, 40, 1, 1, 0, 3, 24);
  const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(e, .012, .1, 200).texture; scene.environmentIntensity = 1;
}
scene.background = new THREE.Color(0x59625f).multiplyScalar(.3); scene.fog = new THREE.Fog(new THREE.Color(0x8c979b).multiplyScalar(.42), 45, 300);
const key = new THREE.DirectionalLight(0xfff1dc, 2.5); key.castShadow = true; key.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches ? 2048 : 4096); { const c = key.shadow.camera; c.left = c.bottom = -9.5; c.right = c.top = 9.5; c.near = 5; c.far = 60; } key.shadow.normalBias = .012; key.shadow.bias = -.0003; key.shadow.radius = 3; scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xbfd8ff, 1.1); scene.add(rim, rim.target);

/* ---------- hall ---------- */
{
  const g = new THREE.Group(), x0 = -90, x1 = SPACING * 10 + 20, len = x1 - x0, mid = (x0 + x1) / 2, k = new Kit(); scene.add(g);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(len, 150), M.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(mid, 0, 0); fl.receiveShadow = true; g.add(fl);
  k.box(M.wall, len, 22, 1, mid, 11, -46, .1).box(M.wall, len, 14, 1, mid, 58, -46, .1).box(M.line, len, .02, .5, mid, .02, 13, .005).box(M.line, len, .02, .5, mid, .02, -14, .005).box(M.wall, 1, 70, 150, x0, 35, 0).box(M.wall, 1, 70, 150, x1, 35, 0);
  for (let x = x0 + 10; x < x1; x += 23) { k.box(M.wall, 3.4, 30, 1.6, x, 36, -46, .1).box(M.glow, 18.6, 28, .2, x + 11.5, 36.5, -46.6, .01); for (let i = 0; i < 4; i++) k.box(M.dark, .4, 29, .5, x + 4.4 + i * 4.7, 36.5, -46.2, .04); for (const y of [29.5, 37, 44]) k.box(M.dark, 19, .4, .5, x + 11.5, y, -46.2, .04); }
  for (let x = x0 + 20; x < x1; x += 46) { k.box(M.grey, 1.6, 64, 1.6, x, 32, -30, .1).box(M.grey, 2.6, .6, 2.6, x, .3, -30, .05).box(M.yellow, 1.7, 6, 1.7, x, 4, -30, .1); k.box(M.dark, 1.2, 1.8, 110, x, 62, 5, .1); k.box(M.tube, 1.1, .3, 14, x + 14, 52, -8, .04).box(M.tube, 1.1, .3, 14, x + 34, 52, -8, .04).box(M.dark, 1.6, .5, 14.6, x + 14, 52.5, -8, .05).box(M.dark, 1.6, .5, 14.6, x + 34, 52.5, -8, .05); }
  k.box(M.yellow, len, 2.4, 1.2, mid, 47, -27, .1); k.cyl(M.greyHose, .8, len, mid, 27, -44, 'x').cyl(M.brass, .35, len, mid, 25, -44.4, 'x').cyl(M.dark, .5, len, mid, 24, -44, 'x');
  for (let x = x0 + 6; x < x1 - 10; x += 11.5) { const t = Math.floor(Math.abs(x * 7.3)) % 4, z = -38; if (t === 0) { for (let s = 0; s < 4; s++) k.cyl(M.steel, rr(2.6, 3.6), 2.2, x + 2, 3.6 + (s % 2) * 6.6, z + (s > 1 ? 3 : 0), 'x', .1, 40); } else if (t === 1) { for (let s = 0; s < 7; s++) k.box([M.binG, M.binO, M.binG, M.hose][s % 4], 4.2, 2, 5, x + (s % 2) * 4.6, 1.1 + Math.floor(s / 2) * 2.1, z, .12); } else if (t === 2) { k.box(M.dark, .4, 17, 4, x - 1, 8.5, z).box(M.dark, .4, 17, 4, x + 8, 8.5, z); for (let s = 0; s < 4; s++) { k.box(M.grey, 9.4, .3, 4, x + 3.5, 2 + s * 4.6, z); for (let q = 0; q < 4; q++) k.box([M.kraft, M.black, M.kraft, M.hose][(q + s) % 4], 1.9, rr(1.6, 3), 3, x + .4 + q * 2.1, 3.4 + s * 4.6, z, .06); } } else k.box(M.teal, 6, 11, 5, x + 3, 5.5, z, .3).box(M.grey, 1.6, 3, .4, x + 4, 8, z + 2.7, .06).box(M.dark, 5, 1.2, 4, x + 3, 11.6, z, .1); }
  for (let i = 0; i < 9; i++) { const x = i * SPACING + 23; k.box(M.wood, 6, .5, 5, x, .5, -4).box(M.binG, 5, 2.2, 4, x, 2, -4, .15).box(i % 2 ? M.binO : M.binG, 5, 2.2, 4, x, 4.3, -4, .15).box(i % 3 ? M.binG : M.kraft, 5, 2.2, 4, x, 6.6, -4, .15); }
  const G0 = k.into(g); G0.children.forEach(m => { m.castShadow = false; });
}
/* ---------- title still life: a few of the finished products ---------- */
const fan = new THREE.Group(); fan.position.set(-3.4, 14.2, 17); scene.add(fan);
{
  const k = new Kit(); k.box(M.steel, 12, .2, 7, 0, -.12, -.6, .05).box(M.grey, 11.6, .5, 6.6, 0, -.5, -.6, .05); k.into(fan);
  const mk = (r, add) => { const m = workSteel({ rough: r }); m.userData.u.uAdd.value = add; m.userData.u.uPol.value = .08; return m; };
  const rec = recordMesh(fan, 1.18); rec.position.set(.72, 1.02, -1.05); rec.rotation.set(1.22, 0, -.12); const ax = axeMesh(fan); ax.scale.setScalar(.56); ax.position.set(1.22, .16, .62); ax.rotation.set(-Math.PI / 2, 0, .16); const j = jarMesh(fan); j.scale.setScalar(.82); j.position.set(-.55, 0, -.55); const th = thermMesh(fan, .5); th.scale.setScalar(.31); th.position.set(-1.28, .38, -.9); th.rotation.set(-.12, .22, 0);
  [[.42, .06, .55, .32], [.42, .06, 1.0, .25]].forEach(([x, y, z, a]) => { const m = new THREE.Mesh(makeFork(forkParams(4, { bev: .85 })), mk(.2, 1)); m.castShadow = m.receiveShadow = true; m.scale.setScalar(.8); m.position.set(x - 1.7, y + .02, z); m.rotation.y = a; fan.add(m); });
}

/* ---------- product lines ---------- */
let line = LINES[0], stations = line.stations, ready = 0, linked = 0;
const pool = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 0, 10, 1.6); scene.add(l); return l; });
function park(l) { for (const q of l.stations) if (q.g) { scene.remove(q.g); if (l.id !== 'fork') { q.g.traverse(o => { o.geometry?.dispose(); o.isInstancedMesh && o.dispose(); for (const m of [].concat(o.material || [])) if (!keep(m)) { m.map?.dispose(); m.alphaMap?.dispose(); m.dispose(); } }); q.g = null; } } }
export async function loadLine(l, on = () => { }) {
  if (!linked) { linked = 1; link({ ...ui }, G); linkMech(ui, G); } ready = 0; if (l !== line) park(line); line = l; stations = l.stations; scores = all[l.id];
  for (let i = 0; i < stations.length; i++) { const q = stations[i]; if (!q.g) { const g = q.g = new THREE.Group(); g.position.x = i * SPACING; handPose.v = GRIP[l.id]?.[q.id] || 'hold'; q.build(g); handPose.v = 'hold'; if (i) { const n = label([String(i + 1)], 1.6, 1.6, { bg: '#e9e6da', fg: '#14363a', fs: 330 }); n.position.set(-8.5, .05, 7); n.rotation.x = -Math.PI / 2; g.add(n); } q.glow = []; g.traverse(o => o.isGlow && q.glow.push(o)); } q.g.visible = true; scene.add(q.g); on((i + 1) / stations.length); await new Promise(r => setTimeout(r)); }
  ready = 1;
}

/* ---------- interface ---------- */
const mini = $('mini').getContext('2d'); let miniFn = null, toastT = 0;
const ui = {
  meter(o) { const e = $('meter'); e.hidden = !o; if (!o) return; const mn = o.min || 0, mx = o.max, f = v => { const k = clamp((v - mn) / (mx - mn)); return (o.rev ? 1 - k : k) * 100; }, a = f(o.lo), b = f(o.hi); $('mL').textContent = o.label; $('mV').textContent = o.v.toFixed(o.d) + ' ' + o.unit; const bd = $('mB').style; bd.left = Math.min(a, b) + '%'; bd.width = Math.max(.8, Math.abs(b - a)) + '%'; $('mN').style.left = f(o.v) + '%'; const ok = o.v >= Math.min(o.lo, o.hi) && o.v <= Math.max(o.lo, o.hi); e.classList.toggle('ok', ok); $('sub').hidden = !o.sub; if (o.sub) { $('sL').textContent = o.sub[0]; $('sF').style.width = o.sub[1] * 100 + '%'; $('sF').classList.toggle('low', o.sub[1] < o.sub[2]); } },
  count(t) { if ($('count').textContent !== t) $('count').textContent = t; },
  toast(t, good) { if (watching && !good && cur >= 0) return; const e = $('toast'); e.textContent = t; e.className = good ? 'good' : 'bad'; toastT = 1.9; if (good) A.chime(true); },
  action(t) { $('act').hidden = !t; $('act').textContent = t || ''; }, judge(b) { $('judge').hidden = !b; },
  mini(f) { miniFn = f; $('mini').hidden = !f; },
};
const G = { finish(score, msg) { if (mode !== 'play') return; if (watching) { mode = 'done'; holdT = 0; A.quiet(); $('toast').textContent = ''; ui.mini(null); return; } score = Math.round(clamp(score, 0, 100)); mode = 'done'; A.quiet(); A.chime(true); scores[cur] = Math.max(scores[cur] ?? 0, score); save(); hud(false); card('done', score, msg); }, shake(k) { shake = reduce ? 0 : k; }, recam() { camT = 0; from = snap(); } };
link(ui, G);

const all = Object.fromEntries(LINES.map(l => [l.id, Array(l.stations.length).fill(null)])); const keyOf = l => 'factory-floor.line-' + l.id;
let watching = true, paused = false, holdT = 0, capT = 0; const VI = { ndc: new THREE.Vector2(), dx: 0, dy: 0 }, at = {};
try { watching = localStorage.getItem('factory-floor.mode') !== 'play'; } catch { }
let scores = all.fork, mode = 'title', cur = -1, camT = 1, from = null, shake = 0, orbit = { a: 0, b: 0, z: 1 };
const save = () => { try { localStorage.setItem(keyOf(line), JSON.stringify(scores)); localStorage.setItem('factory-floor.last-line', line.id); } catch { } };
const look = V(0, 0, 0), snap = () => ({ p: camera.position.clone(), l: look.clone(), f: camera.fov });
function view() { // where the camera wants to be
  if (cur < 0) { const nar = camera.aspect < 1; const p = fan.position; return { p: V(p.x - (nar ? .3 : 1.5), p.y + (nar ? 4.6 : 3.4), p.z + (nar ? 9.8 : 7.6)), l: V(p.x + (nar ? -.05 : -1.35), p.y + (nar ? -.35 : .72), p.z - .35), f: 27 }; }
  const c = stations[cur].cam, x = cur * SPACING; return { p: V(c[0][0] + x, c[0][1], c[0][2]), l: V(c[1][0] + x, c[1][1], c[1][2]), f: c[2] };
}
function go(i) { putAway(); A.quiet(); ui.mini(null); ui.judge(false); from = snap(); camT = 0; cur = i; orbit = { a: 0, b: 0, z: 1 }; $('title').hidden = i >= 0; $('report').hidden = true; $('menu').hidden = true; $('pick').hidden = true; if (i < 0) { mode = 'title'; $('card').hidden = true; hud(false); $('top').hidden = true; return; } $('top').hidden = false; mode = 'brief'; if (watching) { $('card').hidden = true; at[line.id] = i; setPause(false); capT = holdT = 0; ui.meter(null); ui.count(''); hud(true); $('cap').textContent = stations[i].fact; } else { hud(false); card('brief'); } ticks(); }
function play() { mode = 'play'; $('card').hidden = true; hud(true); const s = stations[cur]; I.act = I.down = I.pressed = I.actDown = false; I.ndc.set(0, .12); if (watching) { rest(s); VI.ndc.set(0, .12); } s.start(); howT = 14; $('how').style.opacity = 1; $('how').textContent = matchMedia('(pointer:coarse)').matches ? s.how : s.how + ' ' + s.keys; canvas.focus?.(); }
function hud(b) { $('hud').hidden = !b; if (!b) { $('toast').textContent = ''; ui.mini(null); ui.judge(false); } }
const grade = s => s >= 92 ? 'Master maker' : s >= 80 ? 'Skilled hand' : s >= 62 ? 'Steady hand' : 'Apprentice', last = () => cur >= stations.length - 1;
function card(kind, score, msg) {
  const s = stations[cur], d = kind === 'done'; $('card').hidden = false; $('cWatch').hidden = d; $('cT').textContent = d ? `${score}%` : s.name; $('cS').textContent = d ? msg : s.fact; $('cH').textContent = d ? (!last() ? `Next: ${stations[cur + 1].name.toLowerCase()}` : `That finishes the ${line.name.toLowerCase()}.`) : s.how; $('cGo').textContent = d ? (!last() ? 'Next station' : 'See the report') : 'Start'; $('cRe').hidden = !d; $('cRe').textContent = 'Run it again'; $('card').classList.toggle('done', d);
  $('cGo').onclick = () => d ? (!last() ? go(cur + 1) : report()) : play(); $('cRe').onclick = play; if (d || cur > 0) $('cGo').focus({ preventScroll: true }); ticks();
}
function ticks() { $('stN').textContent = `${line.name}, ${cur + 1} of ${stations.length}`; $('stT').textContent = stations[cur].name; $('ticks').innerHTML = stations.map((s, i) => `<i class="${i === cur ? 'on' : (watching ? i < cur : scores[i] != null) ? 'did' : ''}"></i>`).join(''); }
/* ---------- watch mode: the line runs itself ---------- */
function setPause(b) { paused = b; $('wPause').textContent = b ? 'Resume' : 'Pause'; if (b) A.quiet(); }
function setWatch(b) { watching = b; try { localStorage.setItem('factory-floor.mode', b ? 'watch' : 'play'); } catch { } document.body.classList.toggle('watch', b); $('mWatch').setAttribute('aria-pressed', b); $('mPlay').setAttribute('aria-pressed', !b); label2(); }
function onward() { if (!last()) return go(cur + 1); mode = 'end'; hud(false); A.quiet(); const nx = LINES[(LINES.indexOf(line) + 1) % LINES.length]; $('card').hidden = false; $('card').classList.remove('done'); $('cWatch').hidden = true; $('cT').textContent = `${line.name}: finished`; $('cS').textContent = 'That was all ten steps, start to finish.'; $('cH').textContent = `Up next: ${nx.name.toLowerCase()}.`; $('cGo').textContent = 'Watch the next one'; $('cGo').onclick = () => open(nx); $('cRe').hidden = false; $('cRe').textContent = 'Make it myself'; $('cRe').onclick = () => { setWatch(false); go(0); }; $('cGo').focus({ preventScroll: true }); }
$('wBack').onclick = () => go(Math.max(0, cur - 1)); $('wNext').onclick = onward; $('wPause').onclick = () => setPause(!paused); $('wPlay').onclick = () => { setWatch(false); go(cur); }; $('cWatch').onclick = () => { setWatch(true); go(cur); };
$('mWatch').onclick = () => { setWatch(true); pick(true); }; $('mPlay').onclick = () => { setWatch(false); pick(true); };
function report() {
  go(-1); mode = 'report'; $('title').hidden = true; $('report').hidden = false; const d = scores.filter(v => v != null), a = d.reduce((x, y) => x + y, 0) / d.length; $('rG').textContent = grade(a); $('rS').textContent = `${Math.round(a)}% average across ${d.length} of ${stations.length} ${line.name.toLowerCase()} stations.`; const at = LINES.indexOf(line), nx = [...LINES.slice(at + 1), ...LINES.slice(0, at)].find(l => all[l.id].includes(null)); $('rNew').hidden = !nx; if (nx) { $('rNew').textContent = `Make the ${nx.name.toLowerCase()}`; $('rNew').onclick = () => open(nx); };
  $('rows').innerHTML = stations.map((s, i) => `<li><span>${s.name}</span><b style="--v:${scores[i] ?? 0}%"></b><em>${scores[i] ?? 'Skipped'}</em></li>`).join('');
}
function menu(b = $('menu').hidden) { $('menu').hidden = !b; if (b) { $('list').innerHTML = stations.map((s, i) => `<li><button data-i="${i}"><span>${i + 1}</span>${s.name}<em>${!watching && scores[i] != null ? scores[i] + '%' : ''}</em></button></li>`).join(''); $('list').querySelector('button').focus({ preventScroll: true }); } }
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { A.startAudio(); go(+b.dataset.i); } };
$('bMenu').onclick = () => menu(); $('mX').onclick = () => menu(false); $('rMenu').onclick = () => menu(true); $('rAll').onclick = () => pick(true); $('home').onclick = () => go(-1); $('mAll').onclick = () => { menu(false); pick(true); }; $('pX').onclick = () => { pick(false); if (paused) setPause(false); };
$('begin').onclick = () => { A.startAudio(); setWatch(true); pick(true); }; $('beginP').onclick = () => { A.startAudio(); setWatch(false); pick(true); }; $('tCont').onclick = () => { A.startAudio(); setWatch(false); resume(line); };
const prog = l => { const d = all[l.id].filter(v => v != null); return { n: d.length, a: d.length ? Math.round(d.reduce((x, y) => x + y, 0) / d.length) : 0 }; }, resume = l => { if (watching) return go(at[l.id] > 0 && at[l.id] < l.stations.length - 1 ? at[l.id] : 0); const n = all[l.id].findIndex(v => v == null); go(n > 0 ? n : 0); };
function pick(b) {
  $('pick').hidden = !b; if (!b) return; if (watching && mode === 'play') setPause(true); const it = (l, i) => { const p = prog(l), N = l.stations.length; return `<li><button data-i="${i}"><img src="img/${l.id}.jpg" alt="" width="640" height="360" loading="lazy"><b>${l.name}</b><span>${l.blurb}</span><em>${watching ? `${N} steps` : p.n === N ? `Done, ${p.a}% average` : p.n ? `${p.n} of ${N} stations done` : `${N} stations`}</em></button></li>`; };
  $('grid').innerHTML = [['Building a home', l => l.home], ['Everyday things', l => !l.home]].map(([h, f]) => `<h3>${h}</h3><ul>${LINES.map((l, i) => f(l) ? it(l, i) : '').join('')}</ul>`).join(''); const e = LINES.filter(l => prog(l).n === l.stations.length).length; $('pH').textContent = watching ? 'What do you want to see made?' : 'What will you make?'; $('pS').textContent = watching ? 'Pick anything and sit back. The machines run themselves.' : e ? `${e} of ${LINES.length} products finished` : 'Pick anything. Each one is its own production line.'; $('pick').scrollTop = 0;
}
let busy = 0; async function open(l) { if (busy) return; busy = 1; A.quiet(); $('pick').hidden = true; if (l !== line || !ready) { go(-1); $('title').hidden = true; mode = 'load'; $('veil').hidden = false; $('vT').textContent = l.name; await new Promise(r => setTimeout(r, 60)); try { await loadLine(l, k => { $('vB').style.width = k * 100 + '%'; }); } finally { $('veil').hidden = true; busy = 0; } } busy = 0; save(); resume(l); label2(); }
const label2 = () => { const p = prog(line); $('tCont').hidden = !p.n || p.n === line.stations.length; $('tCont').textContent = `Continue: ${line.name.toLowerCase()}`; };
$('grid').onclick = e => { const b = e.target.closest('button'); if (b) { A.startAudio(); open(LINES[+b.dataset.i]); } };
let snd = true; $('bSnd').onclick = () => { snd = !snd; A.startAudio(); A.mute(!snd); $('bSnd').textContent = snd ? 'Sound on' : 'Sound off'; };
$('bFull').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => ui.toast('Full screen is blocked here', 0)); };
$('pass').onclick = () => stations[cur]?.judge?.(true); $('rej').onclick = () => stations[cur]?.judge?.(false);

/* ---------- resolution ---------- */
const RES = [['Auto', 0], ['4K', 8294400], ['1440p', 3686400], ['1080p', 2073600], ['720p', 921600]]; let res = 0, level = matchMedia('(pointer:coarse)').matches ? 3 : 1, slow = 0, seen = 0;
const testPx = +new URLSearchParams(location.search).get('px') || 0;
function fit() { const w = innerWidth, h = innerHeight, l = res || level; setSize(w, h, testPx || RES[l][1], testPx ? { samples: 4 } : {}); $('bRes').textContent = `${RES[res][0]}: ${size.w} × ${size.h}`; }
function taps() { setTaps([44, 40, 40, 36, 24][res || level]); }
$('bRes').onclick = () => { res = (res + 1) % RES.length; if (!res) { level = 1; } seen = slow = 0; taps(); fit(); ui.toast(res === 1 ? 'Locked to 4K. Switch back to Auto if it stutters.' : res ? `Rendering at ${RES[res][0]}` : 'Auto starts at 4K and steps down only if needed', 1); toastT = 3; if ($('hud').hidden) flash($('bRes')); };
const flash = e => e.animate?.([{ opacity: .4 }, { opacity: 1 }], 250);
addEventListener('resize', fit);
function pace(ms) { if (res || document.hidden || ++seen < 25) return; slow = slow * .94 + ms * .06; if (seen > 70 && slow > 30 && level < 4) { level++; seen = 0; slow = 16; taps(); fit(); } }

/* ---------- input ---------- */
const I = { ndc: new THREE.Vector2(), dx: 0, dy: 0, down: false, pressed: false, act: false, actDown: false, up: 0, dn: 0, lf: 0, rt: 0 }; let lp = null, orb = null;
const ndc = e => { I.ndc.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); };
canvas.addEventListener('pointerdown', e => { A.startAudio(); if (e.button === 2 || e.shiftKey || mode !== 'play' || watching) { orb = [e.clientX, e.clientY]; } else { ndc(e); I.down = I.pressed = true; lp = [e.clientX, e.clientY]; if (stations[cur].hold === undefined && !stations[cur].drag && stations[cur].id !== 'tines') { I.actDown = true; } } try { canvas.setPointerCapture(e.pointerId); } catch { } });
canvas.addEventListener('pointermove', e => { ndc(e); if (orb) { orbit.a = clamp(orbit.a - (e.clientX - orb[0]) * .004, -.75, .75); orbit.b = clamp(orbit.b + (e.clientY - orb[1]) * .003, -.28, .4); orb = [e.clientX, e.clientY]; } else if (I.down && lp) { I.dx += (e.clientX - lp[0]) / innerHeight * 2; I.dy += (e.clientY - lp[1]) / innerHeight * 2; lp = [e.clientX, e.clientY]; } });
const upP = () => { I.down = false; orb = lp = null; }; canvas.addEventListener('pointerup', upP); canvas.addEventListener('pointercancel', upP); canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('wheel', e => { e.preventDefault(); orbit.z = clamp(orbit.z * (1 + e.deltaY * .0008), .62, 1.35); }, { passive: false });
const actB = $('act'); actB.addEventListener('pointerdown', e => { e.preventDefault(); I.act = I.actDown = true; try { actB.setPointerCapture(e.pointerId); } catch { } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) actB.addEventListener(n, () => I.act = false); actB.addEventListener('contextmenu', e => e.preventDefault());
const KEY = { ArrowUp: 'up', ArrowDown: 'dn', ArrowLeft: 'lf', ArrowRight: 'rt', w: 'up', s: 'dn', a: 'lf', d: 'rt' };
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('menu').hidden) return menu(false); if (!$('pick').hidden) return pick(false); } if (watching && cur >= 0 && $('menu').hidden && $('pick').hidden && mode !== 'end') { if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); setPause(!paused); } if (e.key === 'ArrowRight') onward(); if (e.key === 'ArrowLeft') go(Math.max(0, cur - 1)); return; } if (mode !== 'play' || !$('menu').hidden) return; if (e.key === ' ') { e.preventDefault(); if (!e.repeat) I.act = I.actDown = true; } const k = KEY[e.key]; if (k) { I[k] = 1; e.preventDefault(); } if (stations[cur].judge && (stations[cur].id === 'packing' || stations[cur].kind === 'inspect')) { if (e.key === 'p') stations[cur].judge(true); if (e.key === 'r') stations[cur].judge(false); } });
addEventListener('keyup', e => { if (e.key === ' ') I.act = false; const k = KEY[e.key]; if (k) I[k] = 0; }); addEventListener('blur', () => { I.act = I.down = false; I.up = I.dn = I.lf = I.rt = 0; });

/* ---------- frame ---------- */
let T = 0, lift = 0, howT = 0; const tmp = V(), off = V(), sph = new THREE.Spherical();
export function step(dt, render = true) {
  T += dt; const w = view(); w.l.y -= lift * Math.tan(w.f * Math.PI / 360) * w.p.distanceTo(w.l) * (cur >= 0 && stations[cur].kind ? .11 : .17); camT = Math.min(1, camT + dt / (reduce ? .01 : from && from.p.distanceTo(w.p) > 120 ? 2.6 : 1.7)); const k = camT * camT * camT * (camT * (camT * 6 - 15) + 10);
  if (from && camT < 1) { camera.position.lerpVectors(from.p, w.p, k); look.lerpVectors(from.l, w.l, k); const lift = Math.sin(k * Math.PI) * Math.min(6, from.p.distanceTo(w.p) * .1); camera.position.y += lift; camera.position.z += lift * 1.6; camera.fov = lerp(from.f, w.f, k); } else { camera.position.copy(w.p); look.copy(w.l); camera.fov = w.f; }
  // tall screens: widen the lens first, then step back until the whole job fits across
  let back = 1; { const need = 1.5; if (camera.aspect < need) { const k = need / camera.aspect, f = cur < 0 ? 1 : Math.min(k, 1.55); back = cur < 0 ? 1 : k / f; const h = Math.tan(camera.fov * Math.PI / 360); camera.fov = Math.min(cur < 0 ? 40 : 66, 2 * Math.atan(h * f) * 180 / Math.PI); if (cur >= 0) back *= Math.max(1, h * f / Math.tan(camera.fov * Math.PI / 360)); } }
  off.subVectors(camera.position, look); sph.setFromVector3(off); const sway = reduce ? 0 : 1; sph.theta += orbit.a + sway * (Math.sin(T * .31) * .008 + (mode !== 'play' && !watching ? I.ndc.x * -.025 : 0)); sph.phi = clamp(sph.phi - orbit.b + sway * Math.sin(T * .23) * .005, .15, 1.62); sph.radius *= orbit.z * back; off.setFromSpherical(sph); camera.position.addVectors(look, off); if (shake > .001) { camera.position.y += (Math.random() - .5) * shake; camera.position.x += (Math.random() - .5) * shake; shake *= Math.exp(-14 * dt); }
  camera.lookAt(look);
  const s = cur >= 0 ? stations[cur] : null; if (s && watching && !paused && $('menu').hidden) {
    capT += dt; if (mode === 'brief' && camT > .82) play();
    else if (mode === 'play') { aimCam(s); const n = Math.max(1, Math.ceil(dt * 60 - .01)), h = dt / n * (PACE[s.kind] || 1); for (let q = 0; q < n && mode === 'play'; q++) { pilot(s, cur, VI, h); s.tick(h, VI, T); VI.dx = VI.dy = 0; } if (miniFn) miniFn(mini); if (capT > 60) G.finish(0, ''); }
    else if (mode === 'done' && (holdT += dt) > 1.1 && capT > s.fact.length / 17 + 1.5) onward();
  }
  if (s && mode === 'play' && !watching) { if (s.cursor) { I.ndc.x = clamp(I.ndc.x + (I.rt - I.lf) * dt * .55 / Math.max(.6, camera.aspect * .6), -1, 1); I.ndc.y = clamp(I.ndc.y + (I.up - I.dn) * dt * .6, -1, 1); } s.tick(dt, I, T); if (miniFn) miniFn(mini); }
  if (ready) stations.forEach((q, i) => { const near = Math.abs(i * SPACING - look.x) < SPACING * 1.4; q.g.visible = near || camT < 1 && Math.abs(i * SPACING - look.x) < SPACING * 2.5; if (near) q.spin(paused ? 0 : dt, T + i * 1.7, i === cur && mode === 'play'); });
  fan.visible = cur < 0; fan.rotation.y = Math.sin(T * .3) * .07 + (mode === 'title' ? I.ndc.x * .12 : 0);
  { const L = s && ready ? s.glow.filter(l => l.intensity > .5).sort((a, b) => b.intensity - a.intensity) : []; pool.forEach((p, i) => { const l = L[i]; p.intensity = l ? l.intensity : 0; if (l) { l.getWorldPosition(p.position); p.color.copy(l.color); p.distance = l.distance; } }); }
  if (howT > 0 && mode === 'play' && (howT -= dt) <= 0) $('how').style.opacity = 0; I.dx = I.dy = 0; I.pressed = I.actDown = false; if (toastT > 0 && (toastT -= dt) <= 0) $('toast').textContent = '';
  // focus and light follow the job
  if (s) { tmp.copy(s.focus()); tmp.x += cur * SPACING; } else tmp.copy(fan.position).add(off.set(0, .5, 0)); const fd = tmp.sub(camera.position).dot(camera.getWorldDirection(off)); focus.dist = damp(focus.dist, fd, camT < 1 ? 5 : 9, dt); focus.aperture = damp(focus.aperture, s ? (s.ap ?? .55) * (15 / Math.max(5, fd)) * .85 : 2.1, 4, dt); const L = s?.light ?? .95; focus.exposure = damp(focus.exposure, L * 1.1, 3, dt); focus.max = damp(focus.max ?? .0125, s ? .0125 : .021, 3, dt); lift = damp(lift, s && watching && mode !== 'end' ? 1.45 : mode === 'play' ? 1 : 0, 3, dt);
  const cx = s ? cur * SPACING + look.x - cur * SPACING : fan.position.x, cy = s ? 9.5 : 14.5, cz = s ? 0 : 17; key.target.position.set(cx, cy, cz); key.position.set(cx - 9, cy + 22, cz + 11); rim.target.position.copy(key.target.position); rim.position.set(cx + 14, cy + 12, cz - 20);
  if (render) draw(T);
}
let last0 = 0, stopped = false; function frame(n) { if (stopped) return; requestAnimationFrame(frame); const ms = n - last0; last0 = n; if (ms > 0 && ms < 500) pace(ms); step(clamp(ms / 1000, 0, .05)); }
export const dbg = { step, go, play, I, G, ui, LINES, loadLine, report, menu, pick, get stations() { return stations; }, get scores() { return scores; }, get T() { return T; }, stop() { stopped = true; }, get mode() { return mode; }, setWatch, onward, get watching() { return watching; }, get paused() { return paused; }, get capT() { return capT; }, camera, H, setCam(i) { camT = 1; } };

/* ---------- start ---------- */
export async function boot(state) {
  for (const l of LINES) try { const s = JSON.parse(localStorage.getItem(keyOf(l)) || 'null'); if (!Array.isArray(s)) continue; const at = s.length === l.stations.length ? s.map((v, i) => i) : s.length === 3 && l.v1 ? l.v1.map(id => l.stations.findIndex(q => q.id === id)) : []; at.forEach((to, i) => { if (to >= 0) all[l.id][to] = typeof s[i] === 'number' ? clamp(s[i], 0, 100) : null; }); } catch { }
  let first = LINES[0]; try { first = LINES.find(l => l.id === (state?.line || localStorage.getItem('factory-floor.last-line'))) || first; } catch { }
  fit(); await loadLine(first, k => { $('begin').textContent = `Setting up machines ${Math.round(k * 100)}%`; });
  const v = view(); camera.position.copy(v.p); look.copy(v.l); camera.fov = v.f; step(.016);
  $('begin').disabled = false; $('begin').textContent = 'Watch how things are made'; $('beginP').hidden = false; setWatch(watching); document.body.classList.add('live');
  if (state && state.cur >= 0 && state.cur < stations.length) go(state.cur);
  window.claude?.hot?.snapshot?.(() => ({ cur, line: line.id })); last0 = performance.now(); requestAnimationFrame(frame);
}
