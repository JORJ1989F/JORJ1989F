// Menus and HUD. Every screen grows from the rescue radar strip. Produced by Jack Orville Rose Jr
import { S } from '../data/strings.js';
import { T, TITLE, CREDIT, VERSION } from '../data/tuning.js';
import { ZONES, BOSSES } from '../data/zones.js';
import { GOALS, UNLOCKS } from '../data/goals.js';
import { CAST, PEOPLE, INTRO } from '../data/story.js';
import { ACTIONS, ACTION_NAMES, DEFAULT_KEYS, DEFAULT_PAD, PAD_NAMES, KEY_LABEL } from '../data/controls.js';
import { QUALITY, QUALITY_ORDER } from '../data/quality.js';
import { groundAt, dxw } from '../game/sim.js';

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const fmt = n => Math.round(n).toLocaleString('en-US');
const time = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const hours = s => s >= 3600 ? (s / 3600).toFixed(1) + ' h' : Math.round(s / 60) + ' min';
const DIFFS = ['easy', 'normal', 'hard', 'brutal'], WEAPS = ['bolt', 'wide', 'strong', 'homing'], MODES = ['campaign', 'endless', 'score', 'bossrush'];
const cyc = (arr, cur, d) => arr[(arr.indexOf(cur) + d + arr.length) % arr.length];

export function contourURL(seed = 1, lines = 9, dots = 7) {
  let s = seed * 9301 + 49297, r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }, p = '';
  const ph = [r() * 6, r() * 6, r() * 6];
  for (let l = 0; l < lines; l++) { let d = ''; for (let x = 0; x <= 100; x += 2) { const y = 18 + l * 9 + Math.sin(x * 0.09 + ph[0] + l * 0.25) * (7 - l * 0.3) + Math.sin(x * 0.21 + ph[1]) * 2.5 + Math.sin(x * 0.045 + ph[2] + l * 0.1) * 6; d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } p += `<path d="${d}" fill="none" stroke="#F5F5F0" stroke-opacity="${(0.34 - l * 0.025).toFixed(2)}" stroke-width="0.35" vector-effect="non-scaling-stroke"/>`; }
  for (let i = 0; i < dots; i++) p += `<circle cx="${(8 + r() * 84).toFixed(1)}" cy="${(30 + r() * 55).toFixed(1)}" r="0.9" fill="#F0643C"/>`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">${p}</svg>`)}")`;
}

export class UI {
  constructor(root, app) {
    this.root = root; this.app = app; this.stack = []; this.cur = null; this.subQ = []; this.subT = 0;
    document.documentElement.style.setProperty('--contour', contourURL(3));
    this.menuLayer = el('div'); this.menuLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none'; root.appendChild(this.menuLayer);
    this.buildHud(); this.loadEl = el('div', '', `<div class="t" style="font-size:2rem">RIDGE RUNNER <span style="color:var(--ember)">NINE</span></div><div>${S.loading}</div><div class="dots"><i></i><i></i><i></i></div>`); this.loadEl.id = 'load'; root.appendChild(this.loadEl);
  }
  loading(on) { this.loadEl.classList.toggle('hide', !on); }
  applyText() { document.documentElement.style.setProperty('--ts', this.app.settings.textScale || 1); }

  // ---------- menu engine ----------
  open(fn, reset) { if (reset) this.stack.length = 0; this.stack.push({ fn, focus: 0 }); this.render(); }
  back() { if (this.cur && this.cur.back) { this.app.audio.ui('menuBack'); this.cur.back(); } }
  pop() { this.stack.pop(); if (this.stack.length) this.render(); else this.close(); }
  close() { this.stack.length = 0; this.menuLayer.innerHTML = ''; this.menuLayer.style.pointerEvents = 'none'; this.cur = null; }
  get active() { return !!this.cur; }
  render() {
    const top = this.stack[this.stack.length - 1]; if (!top) return this.close(); const sc = top.fn(); this.cur = sc; this.menuLayer.innerHTML = ''; this.menuLayer.style.pointerEvents = 'auto'; this.menuLayer.appendChild(sc.el);
    sc.rows = sc.rows || []; top.focus = Math.min(top.focus, Math.max(0, sc.rows.length - 1)); while (sc.rows[top.focus] && sc.rows[top.focus].off && top.focus < sc.rows.length - 1) top.focus++;
    sc.rows.forEach((r, i) => { if (!r.el) return; r.el.classList.add('ui-click'); r.el.addEventListener('mouseenter', () => { if (this.app.input.device !== 'pad') this.focus(i, true); }); r.el.addEventListener('pointerdown', e => { this.focus(i, true); r.el.classList.add('pressed'); }); r.el.addEventListener('pointerup', e => { r.el.classList.remove('pressed'); if (r.adj && e.target.dataset.d) this.adjust(+e.target.dataset.d); else this.ok(); }); });
    this.focus(top.focus, true);
  }
  focus(i, quiet) { const sc = this.cur, top = this.stack[this.stack.length - 1]; if (!sc || !sc.rows.length) return; top.focus = i; sc.rows.forEach((r, k) => r.el && r.el.classList.toggle('focus', k === i)); const r = sc.rows[i]; if (r.el) r.el.scrollIntoView({ block: 'nearest' }); if (sc.descEl) sc.descEl.textContent = (typeof r.desc === 'function' ? r.desc() : r.desc) || ''; if (!quiet) this.app.audio.ui('menuMove'); }
  move(d) { const sc = this.cur, top = this.stack[this.stack.length - 1]; if (!sc || !sc.rows.length) return; let i = top.focus; for (let k = 0; k < sc.rows.length; k++) { i = (i + d + sc.rows.length) % sc.rows.length; if (!sc.rows[i].off) break; } this.focus(i); }
  ok() { const sc = this.cur, top = this.stack[this.stack.length - 1]; if (!sc) return; if (sc.any) { sc.any(); return; } const r = sc.rows[top.focus]; if (!r || r.off) return; this.app.audio.ui('menuSelect'); if (r.on) r.on(); else if (r.adj) { r.adj(1); this.refresh(); } }
  adjust(d) { const sc = this.cur, top = this.stack[this.stack.length - 1]; if (!sc) return; const r = sc.rows[top.focus]; if (r && r.adj && !r.off) { r.adj(d); this.app.audio.ui('menuMove'); this.refresh(); } else if (sc.tab) sc.tab(d); }
  refresh() { const top = this.stack[this.stack.length - 1]; if (top) { const f = top.focus, sy = this.cur && this.cur.rowsEl ? this.cur.rowsEl.scrollTop : 0; this.render(); this.focus(f, true); if (this.cur.rowsEl) this.cur.rowsEl.scrollTop = sy; } }
  nav(q) { if (!this.cur) return; for (const k of q) { if (!this.cur) return; if (this.cur.any && (k === 'ok' || k === 'back' || k === 'pause')) { this.cur.any(); continue; } const c = this.cur.cols ? this.cur.cols() : 1, f = this.stack[this.stack.length - 1].focus, n = this.cur.rows.length; if (c > 1 && /^(up|down|left|right)$/.test(k)) { const to = f + { up: -c, down: c, left: f % c ? -1 : 0, right: f % c < c - 1 ? 1 : 0 }[k]; if (to >= 0 && to < n && to !== f) this.focus(to); continue; } if (k === 'up') this.move(-1); else if (k === 'down') this.move(1); else if (k === 'left') this.adjust(-1); else if (k === 'right') this.adjust(1); else if (k === 'ok') this.ok(); else if (k === 'back' || k === 'pause') this.back(); } }
  list(title, rows, o = {}) {
    const scr = el('div', 'screen' + (o.cls ? ' ' + o.cls : '')), p = el('div', 'panel' + (o.wide ? ' wide' : '')); scr.appendChild(p);
    if (title) p.appendChild(el('h2', '', title)); if (o.tabs) { const t = el('div', 'tabs'); o.tabs.names.forEach((n, i) => { const b = el('div', 'tab ui-click' + (i === o.tabs.i ? ' on' : ''), n); b.addEventListener('pointerup', () => o.tabs.set(i)); t.appendChild(b); }); p.appendChild(t); }
    if (o.head) p.appendChild(o.head); const box = el('div', 'rows'); p.appendChild(box);
    for (const r of rows) { if (r.node) { box.appendChild(r.node); continue; } const off = typeof r.off === 'function' ? r.off() : r.off; r.off = off; const d = el('div', 'row' + (off ? ' off' : '') + (r.chosen ? ' chosen' : '')); d.appendChild(el('span', '', r.label)); if (r.value) { const v = el('span', 'v'); v.innerHTML = (r.adj ? '<span class="arr" data-d="-1">◀</span>' : '') + r.value() + (r.adj ? '<span class="arr" data-d="1">▶</span>' : ''); d.appendChild(v); } r.el = d; box.appendChild(d); }
    const desc = el('div', 'desc'); if (!o.noDesc) p.appendChild(desc);
    const sc = { el: scr, rows: rows.filter(r => !r.node), descEl: desc, rowsEl: box, back: o.back === undefined ? () => this.pop() : o.back, tab: o.tabs ? d => o.tabs.set((o.tabs.i + d + o.tabs.names.length) % o.tabs.names.length) : null };
    return sc;
  }
  confirm(text, yes) { this.open(() => this.list(text, [{ label: S.no, on: () => this.pop() }, { label: S.yes, on: () => { this.stack.pop(); yes(); } }], { noDesc: true })); }

  // ---------- screens ----------
  title() {
    const a = this.app, scr = el('div', 'screen clear title'), col = el('div', 'col'); scr.appendChild(col);
    col.appendChild(el('div', 'logo', 'RIDGE<br>RUNNER <b>NINE</b>')); col.appendChild(el('div', 'strip')); col.appendChild(el('div', 'tag', S.tagline));
    const cont = a.slot.cont, rows = [
      { label: cont ? `${S.cont} · ${ZONES[cont.zone].name}` : S.start, on: () => cont ? a.resumeRun() : a.startRun({ mode: 'campaign' }) },
      { label: S.modes, on: () => this.open(() => this.modes()) }, { label: S.loadout, on: () => this.open(() => this.loadout()) }, { label: S.scores, on: () => this.open(() => this.scores()) },
      { label: S.logbook, on: () => this.open(() => this.logbook()) }, { label: S.settings, on: () => this.open(() => this.settings()) }, { label: S.pilots, on: () => this.open(() => this.pilots()) }, { label: S.credits, on: () => this.open(() => this.credits()) },
    ]; if (a.isApp) rows.push({ label: S.quit, on: () => a.quit() }); else if (a.from) rows.push({ label: a.from === 'dos' ? S.backDos : S.backLib, on: () => a.leave() });
    for (const r of rows) { r.el = el('div', 'row'); r.el.appendChild(el('span', '', r.label)); col.appendChild(r.el); }
    scr.appendChild(el('div', 'foot', `${CREDIT} · v${VERSION} · ${S.pilot} ${a.settings.slot}${a.slot.stats.oneCredit ? ' · ★' : ''}`));
    return { el: scr, rows, back: null, cols: () => getComputedStyle(col).display === 'grid' ? 2 : 1 };
  }
  modes() {
    const a = this.app, s = a.settings, st = a.sel;
    return this.list(S.modes, [
      { label: S.difficulty, value: () => S.diffNames[s.difficulty], adj: d => { s.difficulty = cyc(DIFFS, s.difficulty, d); a.saveSettings(); }, desc: () => S.diffDesc[s.difficulty] },
      { label: S.newGame, on: () => a.startRun({ mode: 'campaign' }), desc: S.modeDesc.campaign },
      { label: S.endless, on: () => a.startRun({ mode: 'endless' }), desc: S.modeDesc.endless },
      { label: S.score, value: () => ZONES[st.zone].name, adj: d => { st.zone = (st.zone + d + 5) % 5; }, on: () => a.startRun({ mode: 'score', zone: st.zone }), desc: S.modeDesc.score },
      { label: S.bossrush, on: () => a.startRun({ mode: 'bossrush' }), off: !a.unlocked('bossrush'), desc: () => a.unlocked('bossrush') ? S.modeDesc.bossrush : S.lockedBy + a.goalName(UNLOCKS.bossrush), value: () => a.unlocked('bossrush') ? '' : S.locked },
      { label: S.back, on: () => this.pop() },
    ]);
  }
  loadout() {
    const a = this.app, s = a.settings;
    return this.list(S.loadout, [
      { label: S.craft, value: () => S.crafts[s.loadout], adj: d => { s.loadout = s.loadout === 'swift' && a.unlocked('packhorse') ? 'packhorse' : 'swift'; a.saveSettings(); }, desc: () => S.craftDesc[s.loadout] + (a.unlocked('packhorse') ? '' : ' · Packhorse: ' + S.lockedBy + a.goalName(UNLOCKS.packhorse)) },
      { label: S.weapon, value: () => S.weapons[s.weapon], adj: d => { for (let i = 0; i < 4; i++) { s.weapon = cyc(WEAPS, s.weapon, d); if (s.weapon === 'bolt' || a.unlocked(s.weapon)) break; } a.saveSettings(); }, desc: () => S.weaponDesc[s.weapon] + ' ' + WEAPS.filter(w => w !== 'bolt' && !a.unlocked(w)).map(w => `${S.weapons[w]}: ${a.goalName(UNLOCKS[w])}.`).join(' ') },
      { label: S.start, on: () => a.startRun({ mode: 'campaign' }) }, { label: S.back, on: () => this.pop() },
    ]);
  }
  scores() {
    const a = this.app, st = a.sel, keys = [['campaign', S.campaign], ['endless', S.endless], ['bossrush', S.bossrush], ...ZONES.map((z, i) => ['score' + i, S.score + ' · ' + z.name])];
    const key = keys[st.table % keys.length][0] + '_' + st.tdiff, list = (a.scoresData.tables[key] || []);
    const node = el('table', 'score-table'); for (let i = 0; i < 10; i++) { const r = list[i], tr = el('tr', r && r === a.lastEntry ? 'me' : ''); tr.innerHTML = `<td>${i + 1}</td><td>${r ? r.name + (r.p2 ? ' +P2' : '') : '—'}</td><td>${r ? fmt(r.score) : ''}</td><td>${r ? r.note || '' : ''}</td>`; node.appendChild(tr); }
    return this.list(S.scores, [
      { label: 'Table', value: () => keys[st.table % keys.length][1], adj: d => { st.table = (st.table + d + keys.length) % keys.length; } },
      { label: S.difficulty, value: () => S.diffNames[st.tdiff], adj: d => { st.tdiff = cyc(DIFFS, st.tdiff, d); } },
      { node }, { label: S.back, on: () => this.pop() }], { noDesc: true });
  }
  logbook() {
    const a = this.app, st = a.slot.stats, rows = [], done = GOALS.filter(g => a.slot.goals[g[0]]).length;
    const head = el('div', 'grid2'); head.innerHTML = `<span>${S.playtime}</span><span>${hours(st.playtime || 0)}</span><span>Best run</span><span>${fmt(st.bestScore || 0)}</span><span>${S.stats.catches}</span><span>${fmt(st.catches || 0)}</span><span>${S.stats.kills}</span><span>${fmt(st.kills || 0)}</span>`;
    rows.push({ label: S.back, on: () => this.pop() });
    for (const [id, name, d, test, un] of GOALS) { const ok = !!a.slot.goals[id], v = Math.min(test[1], st[test[0]] || 0); rows.push({ node: el('div', 'goal' + (ok ? ' done' : ''), `<span class="dot"></span><span><b>${name}</b> · ${d}${test[1] > 1 ? ` (${fmt(test[0] === 'playtime' ? v / 60 : v)}/${fmt(test[0] === 'playtime' ? test[1] / 60 : test[1])})` : ''}${un ? `<small>${un}</small>` : ''}</span>`) }); }
    rows.push({ node: el('h2', '', S.cast) }); for (const [n, d] of CAST) rows.push({ node: el('div', 'goal done', `<span class="dot"></span><span><b>${n}</b> · ${d}</span>`) });
    rows.push({ node: el('h2', '', S.secrets) }); ZONES.forEach((z, i) => rows.push({ node: el('div', 'goal' + ((st.secretList || []).includes(i) ? ' done' : ''), `<span class="dot"></span><span><b>${z.name}</b> · ${(st.secretList || []).includes(i) ? z.secret : '???'}</span>`) }));
    return this.list(`${S.logbook} · ${done}/${GOALS.length} ${S.goalsDone}`, rows, { wide: true, head, noDesc: true });
  }
  pilots() {
    const a = this.app, rows = [];
    for (let i = 1; i <= 3; i++) { const p = a.slotsInfo[i]; rows.push({ label: `${S.pilot} ${i}${a.settings.slot === i ? ' ◆' : ''}`, chosen: a.settings.slot === i, value: () => p ? `${hours(p.stats.playtime || 0)} · ${GOALS.filter(g => p.goals[g[0]]).length}/${GOALS.length}${p.stats.oneCredit ? ' ★' : ''}` : S.empty, on: () => a.useSlot(i), desc: S.use });
      rows.push({ label: `${S.erase} ${S.pilot.toLowerCase()} ${i}`, off: !p, on: () => this.confirm(S.confirmErase, () => a.eraseSlot(i)) }); }
    rows.push({ label: S.back, on: () => this.pop() }); return this.list(S.pilots, rows);
  }
  credits() { const scr = el('div', 'screen'), c = el('div', 'creds', S.creditsLines.map(l => l ? (l === l.toUpperCase() ? `<div class="big">${l}</div>` : `<div>${l}</div>`) : '<br>').join('')); scr.appendChild(c); scr.appendChild(el('div', 'skip', S.back)); const done = () => this.app.creditsDone(); return { el: scr, rows: [], back: done, any: done }; }
  cards(lines, done) {
    let i = 0; const scr = el('div', 'screen'), c = el('div', 'card'); scr.appendChild(c); scr.appendChild(el('div', 'skip', S.skip)); const show = () => { c.textContent = lines[i]; c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 }); };
    show(); const next = () => { i++; if (i >= lines.length) { clearInterval(tm); done(); } else show(); }, tm = setInterval(next, 3400);
    return { el: scr, rows: [], back: () => { clearInterval(tm); done(); }, any: next };
  }
  settings() {
    const a = this.app, s = a.settings, st = a.sel, names = Object.values(S.tabs), tab = st.tab || 0, save = () => { a.saveSettings(); a.applySettings(); };
    const tog = (k, lbl, def = true) => ({ label: lbl, value: () => (s[k] === undefined ? def : s[k]) ? S.on : S.off, adj: () => { s[k] = !(s[k] === undefined ? def : s[k]); save(); } });
    const slide = (k, lbl) => ({ label: lbl, value: () => Math.round(s.vol[k] * 10) + ' / 10', adj: d => { s.vol[k] = Math.max(0, Math.min(1, Math.round(s.vol[k] * 10 + d) / 10)); save(); if (k !== 'music') a.audio.play(k === 'menu' ? 'menuSelect' : k === 'voice' ? 'radio' : 'shot', { bus: k }); } });
    let rows;
    if (tab === 0) rows = [{ label: S.difficulty, value: () => S.diffNames[s.difficulty], adj: d => { s.difficulty = cyc(DIFFS, s.difficulty, d); save(); }, desc: () => S.diffDesc[s.difficulty] }, tog('hints', S.set.hints), tog('autoTurn', S.set.autoTurn), tog('showHit', S.set.showHit), tog('shake', S.set.shake), tog('vibration', S.set.vibration), { label: S.set.text, value: () => Math.round(s.textScale * 100) + '%', adj: d => { s.textScale = Math.max(0.8, Math.min(1.5, Math.round((s.textScale + d * 0.1) * 10) / 10)); save(); } }];
    else if (tab === 1) rows = [{ label: S.set.quality, value: () => s.quality === 'auto' ? `${S.auto} (${QUALITY[a.view.qName].label})` : QUALITY[s.quality].label, adj: d => { s.quality = cyc(['auto', ...QUALITY_ORDER], s.quality, d); save(); a.requality(); } }, tog('dynamic', S.set.dynamic),
      { label: S.set.display, value: () => S.displays[s.display] + (a.isApp ? '' : ` · ${S.appOnly}`), adj: d => { s.display = cyc(['fullscreen', 'window', 'borderless'], s.display, d); save(); a.setDisplay(); } },
      { label: S.set.uncapped, value: () => (s.uncapped ? S.uncappedV : S.capped), adj: () => { s.uncapped = !s.uncapped; save(); }, desc: 'Uncapped applies the next time the Windows app starts.' }, tog('fps', S.set.fps, false),
      { label: S.set.bright, value: () => Math.round(s.bright * 100) + '%', adj: d => { s.bright = Math.max(0.6, Math.min(1.6, Math.round((s.bright + d * 0.1) * 10) / 10)); save(); } }];
    else if (tab === 2) rows = [slide('music', S.set.music), slide('sfx', S.set.sfx), slide('voice', S.set.voice), slide('menu', S.set.menu)];
    else if (tab === 3) { rows = ACTIONS.map(act => ({ label: ACTION_NAMES[act], value: () => (st.capture === act ? S.pressKey : (s.keys[act] || []).map(KEY_LABEL).join(' / ') + (DEFAULT_PAD[act] !== undefined ? '  ·  ' + S.set.padBtn + ' ' + PAD_NAMES[s.pad[act]] : '')), on: () => { st.capture = act; this.refresh(); a.input.capture = r => { st.capture = null; if (r.key && r.key !== 'Escape') { for (const k in s.keys) s.keys[k] = s.keys[k].filter(c => c !== r.key); s.keys[act] = [r.key, ...(s.keys[act] || [])].slice(0, 2); } else if (r.pad !== undefined && s.pad[act] !== undefined) { for (const k in s.pad) if (s.pad[k] === r.pad) s.pad[k] = s.pad[act]; s.pad[act] = r.pad; } save(); this.refresh(); }; }, desc: 'Select, then press the new key or controller button.' }));
      rows.push({ label: S.set.touchMode, value: () => S.touchModes[s.touchMode], adj: () => { s.touchMode = s.touchMode === 'stick' ? 'drag' : 'stick'; save(); } }, tog('mouseSteer', S.set.mouseSteer, false), { label: S.set.resetKeys, on: () => { s.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS)); s.pad = Object.assign({}, DEFAULT_PAD); save(); this.refresh(); } }); }
    else rows = S.helpText.map(t => ({ node: el('div', 'goal done', `<span class="dot"></span><span>${t}</span>`) }));
    rows.push({ label: S.back, on: () => this.pop() });
    return this.list(S.settings, rows, { tabs: { names, i: tab, set: i => { st.tab = i; this.stack[this.stack.length - 1].focus = 0; this.render(); } }, wide: tab === 3 || tab === 4 });
  }
  pause() {
    const a = this.app;
    return this.list(S.paused, [{ label: S.resume, on: () => a.resume() }, { label: S.settings, on: () => this.open(() => this.settings()) }, { label: S.help, on: () => { a.sel.tab = 4; this.open(() => this.settings()); } },
      { label: S.restart, on: () => this.confirm(S.confirmRestart, () => a.restartZone()) }, { label: S.toTitle, on: () => this.confirm(S.confirmTitle, () => a.toTitle()) }], { back: () => a.resume(), noDesc: true });
  }
  results(r) {
    const a = this.app, head = el('div');
    head.innerHTML = `<div class="big" style="color:var(--ember)">${fmt(r.score)}</div>${r.record ? `<div class="t" style="color:var(--coral)">${S.newRecord}${r.rank ? ' #' + r.rank : ''}</div>` : ''}<div class="grid2"><span>${S.stats.zone}</span><span>${r.reached}</span><span>${S.stats.kills}</span><span>${fmt(r.kills)}</span><span>${S.stats.catches}</span><span>${fmt(r.catches)}</span><span>${S.stats.delivered}</span><span>${fmt(r.delivered)}</span><span>${S.stats.lost}</span><span>${fmt(r.lost)}</span><span>${S.stats.chain}</span><span>${fmt(r.chain)}</span><span>${S.stats.time}</span><span>${time(r.time)}</span></div>` + (r.goals.length ? `<div class="t" style="margin:0.3rem 0">${S.newGoals}</div>` + r.goals.map(g => `<div class="goal done"><span class="dot"></span><span><b>${g[1]}</b>${g[4] ? ' · ' + g[4] : ''}</span></div>`).join('') : '');
    const rows = []; if (r.canContinue) rows.push({ label: `${S.continueRun}${r.contLeft < 50 ? ` (${r.contLeft} ${S.continuesLeft})` : ''}`, on: () => a.continueRun() });
    rows.push({ label: S.retry, on: () => a.retry() }, { label: S.scores, on: () => this.open(() => this.scores()) }, { label: S.toTitle, on: () => a.toTitle() });
    return this.list(r.title, rows, { head, back: () => a.toTitle(), noDesc: true });
  }

  // ---------- HUD ----------
  buildHud() {
    const h = this.hud = el('div', 'gone'); h.id = 'hud'; this.root.insertBefore(h, this.menuLayer);
    this.scan = el('canvas'); this.scan.id = 'scan'; h.appendChild(this.scan);
    this.sc = [0, 1].map(i => { const d = el('div', 'sc' + (i ? ' p2' : '')); d.innerHTML = '<span class="n">0</span><span class="mult"></span><span class="lives"></span><span class="pips"></span>'; h.appendChild(d); return { d, n: d.children[0], m: d.children[1], l: d.children[2], p: d.children[3], last: {} }; });
    this.subEl = el('div', 'sub hide'); h.appendChild(this.subEl); this.banEl = el('div', 'banner hide'); h.appendChild(this.banEl); this.warnEl = el('div', 'warn hide'); h.appendChild(this.warnEl);
    this.hintEl = el('div', 'hint'); h.appendChild(this.hintEl); this.fpsEl = el('div', 'fps'); h.appendChild(this.fpsEl); this.timerEl = el('div', 'timer'); h.appendChild(this.timerEl);
    const t = this.touchEl = el('div', 'touch'); t.innerHTML = '<div class="stick"><i></i></div><div data-touch="fire" class="fire">FIRE</div><div data-touch="rev" class="rev">REVERSE</div><div data-touch="burst" class="bst">BURST</div><div data-touch="pause" class="pse">II</div>'; h.appendChild(t); this.stickEl = t.children[0];
    const T2 = this.app.input.touch; for (const b of t.querySelectorAll('[data-touch]')) { const k = b.dataset.touch; b.addEventListener('touchstart', e => { e.preventDefault(); b.classList.add('act'); if (k === 'fire') T2.fire = true; else if (k === 'rev') T2.rev = true; else if (k === 'burst') T2.burst = true; else this.app.pause(); }, { passive: false }); const up = e => { b.classList.remove('act'); if (k === 'fire') T2.fire = false; }; b.addEventListener('touchend', up); b.addEventListener('touchcancel', up); }
  }
  showHud(on) { this.hud.classList.toggle('gone', !on); }
  say(who, line) { this.subQ.push([who, line]); }
  banner(text, t = 2.2) { this.banEl.textContent = text; this.banEl.classList.remove('hide'); this.banT = t; }
  warn(id, mini) { const b = BOSSES[id]; this.warnEl.innerHTML = `<div class="w1">${S.warning}</div><div class="w2">${b.name.toUpperCase()}</div><div class="w3">${b.crew}</div>`; this.warnEl.classList.remove('hide'); this.warnT = mini ? 2.2 : 3.2; }
  hint(text, t = 6) { if (this.app.settings.hints === false) return; this.hintEl.textContent = text; this.hintT = t; }
  updateHud(sim, view, dt, fps) {
    const a = this.app, dev = a.input.device;
    sim.players.forEach((p, i) => { const s = this.sc[i], L = s.last; s.d.classList.remove('gone'); if (L.score !== p.score) { L.score = p.score; s.n.textContent = fmt(p.score); } const m = Math.min(T.chain.maxMult, 1 + Math.floor(p.chain / T.chain.perStep)); if (L.m !== m) { L.m = m; s.m.textContent = m > 1 ? '×' + m : ''; } const lv = Math.max(0, p.lives); if (L.l !== lv) { L.l = lv; s.l.innerHTML = '<i></i>'.repeat(Math.min(8, lv)); } if (L.b !== p.burst) { L.b = p.burst; s.p.innerHTML = [0, 1, 2].map(k => `<i class="${k < p.burst ? 'on' : ''}"></i>`).join(''); } });
    if (sim.players.length < 2) this.sc[1].d.classList.add('gone');
    // subtitles
    this.subT -= dt; if (this.subT <= 0) { if (this.subQ.length) { const [who, line] = this.subQ.shift(); this.subEl.innerHTML = `<b>${PEOPLE[who] || who}</b>${line}`; this.subEl.classList.remove('hide'); this.subT = 1.5 + line.length * 0.045; a.audio.speak(); if (this.subQ.length > 3) this.subQ.splice(0, this.subQ.length - 2); } else this.subEl.classList.add('hide'); }
    if (this.banT > 0) { this.banT -= dt; if (this.banT <= 0) this.banEl.classList.add('hide'); } if (this.warnT > 0) { this.warnT -= dt; if (this.warnT <= 0) this.warnEl.classList.add('hide'); }
    if (this.hintT > 0) { this.hintT -= dt; if (this.hintT <= 0) this.hintEl.textContent = ''; }
    this.fpsEl.textContent = a.settings.fps ? `${fps} fps · ${QUALITY[view.qName].label} · ${Math.round(view.scale * 100)}%` : '';
    this.timerEl.textContent = sim.mode === 'score' ? time(Math.max(0, sim.timeLeft)) : '';
    this.touchEl.classList.toggle('on', dev === 'touch'); const tt = a.input.touch; if (tt.stick !== null) { this.stickEl.style.display = 'block'; this.stickEl.style.left = tt.sx * 100 + '%'; this.stickEl.style.top = tt.sy * 100 + '%'; this.stickEl.firstChild.style.transform = `translate(${tt.mx * 6}vh, ${-tt.my * 6}vh)`; } else this.stickEl.style.display = 'none';
    this.drawScan(sim, view);
  }
  drawScan(sim, view) {
    const c = this.scan, r = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const g = c.getContext('2d'), W = T.worldW, cam = ((view.camU % W) + W) % W, X = x => (dxw(x, cam) / W + 0.5) * w, Y = y => h - 4 * dpr - (y / 26) * (h - 8 * dpr);
    g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(28,68,55,0.78)'; g.beginPath(); g.roundRect(0, 0, w, h, 5 * dpr); g.fill(); g.save(); g.clip();
    for (let l = 0; l < 4; l++) { g.beginPath(); for (let i = 0; i <= 90; i++) { const wx = cam + (i / 90 - 0.5) * W, y = Y(groundAt(sim.zi, wx) * (1 + l * 0.9) + l * 2.2); i ? g.lineTo(i / 90 * w, y) : g.moveTo(0, y); } g.strokeStyle = `rgba(245,245,240,${0.75 - l * 0.18})`; g.lineWidth = (l ? 1 : 1.6) * dpr; g.stroke(); }
    const vw = view.viewW / W * w; g.strokeStyle = 'rgba(245,245,240,0.9)'; g.lineWidth = 1.5 * dpr; for (const s of [-1, 1]) { const bx = w / 2 + (view.camX - view.camU) / W * w + s * vw / 2; g.beginPath(); g.moveTo(bx - s * 4 * dpr, 2 * dpr); g.lineTo(bx, 2 * dpr); g.lineTo(bx, h - 2 * dpr); g.lineTo(bx - s * 4 * dpr, h - 2 * dpr); g.stroke(); }
    const blink = Math.sin(performance.now() / 90) > 0;
    for (const e of sim.enemies) { if (!e.counts) continue; const x = X(e.x), y = Y(Math.max(0, e.y)); g.fillStyle = e.type === 'gleaner' && e.st === 'lift' ? (blink ? '#fff' : '#F58A72') : '#F5F5F0'; g.beginPath(); g.moveTo(x, y - 3 * dpr); g.lineTo(x + 2.5 * dpr, y + 2 * dpr); g.lineTo(x - 2.5 * dpr, y + 2 * dpr); g.fill(); }
    if (sim.boss) { const x = X(sim.boss.x), y = Y(sim.boss.y), k = 5 * dpr; g.fillStyle = '#F58A72'; g.beginPath(); g.moveTo(x, y - k); g.lineTo(x + k, y); g.lineTo(x, y + k); g.lineTo(x - k, y); g.fill(); const f = Math.max(0, sim.boss.hp / sim.boss.hpMax); g.fillStyle = 'rgba(11,26,22,0.8)'; g.fillRect(0, h - 4 * dpr, w, 4 * dpr); g.fillStyle = '#F58A72'; g.fillRect(0, h - 4 * dpr, w * f, 4 * dpr); }
    for (const s of sim.shepherds) { if (s.st === 'lost') continue; const hot = s.st === 'held' || s.st === 'falling'; g.fillStyle = hot ? (blink ? '#fff' : '#F58A72') : '#F0643C'; g.beginPath(); g.arc(X(s.x), Y(s.y + 0.8), (hot ? 3.2 : 2.3) * dpr, 0, 7); g.fill(); }
    for (const c2 of sim.crates) { g.strokeStyle = '#ffd24a'; g.lineWidth = dpr; g.strokeRect(X(c2.x) - 2 * dpr, Y(c2.y) - 2 * dpr, 4 * dpr, 4 * dpr); }
    for (const p of sim.players) { if (p.out || !p.alive) continue; const x = X(p.x), y = Y(p.y), k = 4 * dpr; g.fillStyle = p.i ? '#7fe0a8' : '#fff'; g.beginPath(); g.moveTo(x + p.face * k * 1.4, y); g.lineTo(x - p.face * k, y - k * 0.8); g.lineTo(x - p.face * k, y + k * 0.8); g.fill(); }
    g.restore();
  }
}
