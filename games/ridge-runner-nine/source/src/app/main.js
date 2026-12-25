// Ridge Runner Nine: app shell, game states and the fixed-step loop.
// Produced by Jack Orville Rose Jr
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/exo-2/400.css';
import '@fontsource/exo-2/700.css';
import '../ui/ui.css';
import { T, ENEMY, SHOT, CREDIT, TITLE, VERSION, ENEMY_TYPES } from '../data/tuning.js';
import { ZONES, BOSSES } from '../data/zones.js';
import { GOALS, UNLOCKS } from '../data/goals.js';
import { INTRO, ENDING } from '../data/story.js';
import { S } from '../data/strings.js';
import { DEFAULT_KEYS, DEFAULT_PAD } from '../data/controls.js';
import { THEMES, ZONE_THEME } from '../data/music.js';
import { Sim, dxw } from '../game/sim.js';
import { View } from '../game/view.js';
import { botInput } from '../game/bot.js';
import { Input } from '../core/input.js';
import { AudioEngine } from '../core/audio.js';
import { loadFile, saveFile, eraseFile, isApp, appApi } from '../core/save.js';
import { UI } from '../ui/ui.js';

const DEF = { slot: 1, difficulty: 'normal', loadout: 'swift', weapon: 'bolt', quality: 'auto', dynamic: true, display: 'fullscreen', uncapped: false, fps: false, bright: 1, textScale: 1, hints: true, autoTurn: true, showHit: true, shake: true, vibration: true, mouseSteer: false, touchMode: 'stick', vol: { music: 0.7, sfx: 0.8, voice: 0.8, menu: 0.7 }, keys: JSON.parse(JSON.stringify(DEFAULT_KEYS)), pad: Object.assign({}, DEFAULT_PAD) };
const newSlot = () => ({ stats: { playtime: 0 }, goals: {}, cont: null, created: Date.now() });
const merge = (a, b) => { for (const k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') merge(a[k], b[k]); else a[k] = b[k]; } return a; };
const TEST = new URLSearchParams(location.search).has('test');
// opened inside JORJ-DOS or the game library: the title menu gets a way back
const FROM = parent !== self ? new URLSearchParams(location.search).get('library') : null;

class App {
  async boot() {
    this.isApp = isApp; this.from = FROM; document.body.classList.toggle('in-lib', FROM !== null); this.settings = merge(JSON.parse(JSON.stringify(DEF)), (await loadFile('settings')) || {});
    this.scoresData = (await loadFile('scores')) || { tables: {} }; this.slotsInfo = {}; for (let i = 1; i <= 3; i++) this.slotsInfo[i] = await loadFile('slot' + i);
    this.slot = this.slotsInfo[this.settings.slot] || (this.slotsInfo[this.settings.slot] = newSlot());
    if (appApi && appApi.mods) { try { for (const m of await appApi.mods()) { if (m.T) merge(T, m.T); if (m.ENEMY) merge(ENEMY, m.ENEMY); if (m.SHOT) merge(SHOT, m.SHOT); if (m.BOSSES) merge(BOSSES, m.BOSSES); } } catch (e) { } }
    this.sel = { zone: 0, table: 0, tdiff: this.settings.difficulty, tab: 0 };
    this.audio = new AudioEngine(); this.input = new Input(this.settings); this.ui = new UI(document.getElementById('ui'), this);
    this.view = new View(document.getElementById('game'), { quality: this.settings.quality, shake: true, showHit: true, dynamic: true });
    this.applySettings(); this.state = 'title'; this.acc = 0; this.last = performance.now(); this.fps = 60; this.fpsAcc = 0; this.fpsN = 0; this.endT = 0;
    addEventListener('resize', () => this.view.resize());
    const wake = () => { this.audio.init(); this.audio.setVol(this.settings.vol); if (this.state === 'title' && !this.audio.cur) this.audio.music('menu', 0); };
    addEventListener('keydown', wake); addEventListener('pointerdown', wake); addEventListener('touchstart', wake); addEventListener('gamepadconnected', wake);
    this.input.onDevice = d => { if (this.state === 'play') this.showControlHint(); };
    await new Promise(r => requestAnimationFrame(r));
    this.startAttract(); this.ui.open(() => this.ui.title(), true); this.ui.loading(false);
    if (TEST) window.rr9bot = botInput; window.rr9ready = true; if (!TEST) requestAnimationFrame(t => this.loop(t));
  }
  applySettings() { const s = this.settings, v = this.view; this.audio.setVol(s.vol); if (v) { v.opts.shake = s.shake !== false; v.opts.showHit = s.showHit !== false; v.opts.dynamic = s.dynamic !== false; v.opts.exposure = s.bright || 1; } this.ui.applyText(); }
  saveSettings() { saveFile('settings', this.settings); }
  saveSlot() { saveFile('slot' + this.settings.slot, this.slot); }
  requality() { this.view.setQuality(this.settings.quality); this.view.zoneKey = null; if (this.sim) this.view.loadZone(this.sim.zi, this.sim.variant()); }
  setDisplay() { if (appApi) appApi.display(this.settings.display); }
  leave() { if (this.sim && !this.attract) this.mergeStats(); this.saveSlot(); this.saveSettings(); parent.postMessage({ type: 'library:exit' }, location.origin); }
  quit() { if (appApi) appApi.quit(); }
  unlocked(k) { return !!this.slot.goals[UNLOCKS[k]]; }
  goalName(id) { const g = GOALS.find(g => g[0] === id); return g ? g[1] : ''; }
  useSlot(i) { this.settings.slot = i; this.slot = this.slotsInfo[i] || (this.slotsInfo[i] = newSlot()); if (!this.unlocked(this.settings.weapon)) this.settings.weapon = 'bolt'; if (!this.unlocked('packhorse')) this.settings.loadout = 'swift'; this.saveSettings(); this.saveSlot(); this.ui.open(() => this.ui.title(), true); }
  async eraseSlot(i) { await eraseFile('slot' + i); this.slotsInfo[i] = null; if (this.settings.slot === i) { this.slot = this.slotsInfo[i] = newSlot(); } this.ui.render(); }

  // ---------- runs ----------
  startAttract() { this.sim = new Sim({ mode: 'endless', difficulty: 'easy', zone: 0, seed: (Date.now() % 9973) + 1 }); this.attract = true; this.view.clearPools(); this.view.loadZone(0, 'day'); this.ui.showHud(false); }
  startRun(o) {
    const s = this.settings; this.runOpts = Object.assign({ mode: 'campaign', zone: 0, loop: 0, difficulty: s.difficulty, continues: 0, players: [{ loadout: s.loadout, weapon: s.weapon }] }, o);
    if (this.runOpts.mode === 'campaign' && !o.resume && !o.noIntro) { this.slot.cont = null; if (!this.introSeen) { this.introSeen = true; this.ui.open(() => this.ui.cards(INTRO, () => this.beginRun()), true); return; } }
    this.beginRun();
  }
  resumeRun() { const c = this.slot.cont; this.startRun({ mode: 'campaign', zone: c.zone, difficulty: c.difficulty, continues: c.continues, resume: c, players: [{ loadout: c.loadout, weapon: c.weapon }] }); }
  retry() { this.startRun(Object.assign({}, this.runOpts, { noIntro: true, continues: 0, resume: null, zone: this.runOpts.mode === 'score' ? this.runOpts.zone : 0 })); }
  continueRun() { this.startRun(Object.assign({}, this.runOpts, { noIntro: true, resume: null, zone: this.sim.zi, loop: this.sim.loop, continues: this.sim.stats.continues + 1 })); }
  restartZone() { this.startRun(Object.assign({}, this.runOpts, { noIntro: true, resume: null, zone: this.sim.zi, loop: this.sim.loop, continues: this.sim.stats.continues })); }
  async beginRun() {
    this.ui.close(); this.ui.loading(true); this.state = 'loading'; this.audio.init(); await new Promise(r => setTimeout(r, 60));
    const o = this.runOpts; o.seed = (Date.now() % 100000) + 7; this.sim = new Sim(o); this.attract = false; this.input.p2 = null;
    if (o.resume) { const p = this.sim.players[0], c = o.resume; p.score = c.score; p.lives = c.lives; p.power = c.power; p.weapon = c.weapon; p.burst = c.burst; p.nextLife = Math.ceil((c.score + 1) / T.player.extraLifeEvery) * T.player.extraLifeEvery; this.sim.totalLost = c.totalLost || 0; }
    this.snap = { bosses: 0, time: 0, zones: 0 }; this.newGoals = []; this.view.clearPools(); this.view.loadZone(this.sim.zi, this.sim.variant()); this.view.camU = 0;
    this.ui.subQ.length = 0; this.ui.showHud(true); this.ui.loading(false); this.state = 'play'; this.acc = 0; this.endT = 0; this.input.playing = true; this.last = performance.now();
    this.zoneAudio(); this.audio.warm(['shot', 'hit', 'boom', 'eshot', 'warn', 'catch', 'deliver', 'playerDie', 'burst', 'collect', 'bigBoom', 'bossWarn', 'phase']); this.showControlHint();
    for (const e of this.sim.ev) if (e.t === 'radio') this.ui.say(e.who, e.line); this.sim.ev = this.sim.ev.filter(e => e.t !== 'radio' && e.t !== 'zone');
    this.ui.banner(ZONES[this.sim.zi].name.toUpperCase(), 3);
  }
  zoneAudio() { const th = ZONE_THEME[this.sim.zi]; this.audio.music(th, 0); this.audio.setEcho(THEMES[th].echo); }
  showControlHint() { const d = this.input.device; this.ui.hint(d === 'pad' ? S.hintPad : d === 'touch' ? S.hintTouch : d === 'mouse' ? S.hintMouse : S.hintKeys, 9); }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.input.playing = false; this.audio.hum(-1); this.audio.ui('menuSelect'); this.ui.open(() => this.ui.pause(), true); }
  resume() { this.ui.close(); this.state = 'play'; this.input.playing = true; this.last = performance.now(); this.acc = 0; }
  toTitle() { this.mergeStats(); this.saveSlot(); this.state = 'title'; this.input.playing = false; this.audio.hum(-1); this.audio.music('menu', 0); this.startAttract(); this.ui.open(() => this.ui.title(), true); }
  creditsDone() { if (this.afterCredits) { const f = this.afterCredits; this.afterCredits = null; f(); } else this.ui.pop(); }

  // ---------- progress ----------
  mergeStats() {
    const sim = this.sim; if (!sim || this.attract || !this.snap) return; const st = this.slot.stats, s = sim.stats, sn = this.snap;
    for (const k of ['kills', 'catches', 'delivered', 'bursts', 'crates', 'cancelled', 'deflects', 'zonesNoLoss', 'zonesNoDeath']) { st[k] = (st[k] || 0) + s[k] - (sn[k] || 0); sn[k] = s[k]; }
    for (let i = sn.bosses; i < s.bosses.length; i++) st['boss_' + s.bosses[i]] = (st['boss_' + s.bosses[i]] || 0) + 1; sn.bosses = s.bosses.length;
    st.playtime = (st.playtime || 0) + s.time - sn.time; sn.time = s.time; if (sim.players.length > 1) st.coopZones = (st.coopZones || 0) + s.zonesCleared - sn.zones; sn.zones = s.zonesCleared;
    st.bestChain = Math.max(st.bestChain || 0, s.maxChain); st.bestScore = Math.max(st.bestScore || 0, sim.totalScore()); if (sim.mode === 'endless') st.bestLoop = Math.max(st.bestLoop || 0, sim.loop);
    st.secrets = (st.secretList || []).length;
    for (const g of GOALS) if (!this.slot.goals[g[0]] && (st[g[3][0]] || 0) >= g[3][1]) { this.slot.goals[g[0]] = true; this.newGoals.push(g); if (this.state === 'play') this.ui.banner('LOGBOOK · ' + g[1].toUpperCase(), 3); }
  }
  endRun() {
    const sim = this.sim, st = this.slot.stats, won = sim.state === 'won', mode = sim.mode, diff = sim.diffName; this.state = 'result'; this.input.playing = false; this.audio.hum(-1); this.ui.showHud(false);
    if (won && mode === 'campaign') { st.clears = (st.clears || 0) + 1; st['clear_' + diff] = (st['clear_' + diff] || 0) + 1; if (diff === 'brutal') st.clear_hard = (st.clear_hard || 0) + 1; if (sim.stats.continues === 0) st.oneCredit = 1; this.slot.cont = null; }
    if (won && mode === 'bossrush') st.rushClears = (st.rushClears || 0) + 1;
    const key = (mode === 'score' ? 'score' + sim.zi : mode) + '_' + diff, tbl = this.scoresData.tables[key] = this.scoresData.tables[key] || [], score = sim.totalScore();
    const reached = mode === 'bossrush' ? `${sim.bossIdx}/10` : ZONES[sim.zi].name + (sim.loop ? ` · loop ${sim.loop + 1}` : '');
    const entry = { name: `${S.pilot} ${this.settings.slot}`, score, note: reached, date: Date.now(), p2: sim.players.length > 1 }; let rank = 0;
    if (score > 0) { tbl.push(entry); tbl.sort((a, b) => b.score - a.score); rank = tbl.indexOf(entry) + 1; if (tbl.length > 10) tbl.length = 10; if (rank > 10) rank = 0; this.lastEntry = entry; saveFile('scores', this.scoresData); }
    if (mode === 'score' && rank === 1) { st.attackList = Array.from(new Set([...(st.attackList || []), sim.zi])); st.attackZones = st.attackList.length; }
    this.mergeStats(); this.saveSlot(); this.sel.table = ['campaign', 'endless', 'bossrush'].indexOf(mode); if (this.sel.table < 0) this.sel.table = 3 + sim.zi; this.sel.tdiff = diff;
    const left = sim.diff.continues - sim.stats.continues, res = { title: won ? (mode === 'score' ? S.timeUp : mode === 'bossrush' ? S.rushWon : S.won) : S.gameOver, score, record: rank > 0 && rank <= 3, rank, reached, kills: sim.stats.kills, catches: sim.stats.catches, delivered: sim.stats.delivered, lost: sim.stats.lost, chain: sim.stats.maxChain, time: sim.stats.time, goals: this.newGoals.slice(), canContinue: !won && mode === 'campaign' && left > 0, contLeft: left };
    const show = () => { this.audio.music(won ? 'victory' : 'menu', 0); this.ui.open(() => this.ui.results(res), true); };
    if (won && mode === 'campaign') { this.audio.music('victory', 0); this.ui.open(() => this.ui.cards(ENDING, () => { this.afterCredits = show; this.ui.open(() => this.ui.credits(), true); }), true); } else show();
  }

  // ---------- events to sound, text and saves ----------
  handle(evs) {
    const sim = this.sim, a = this.audio, v = this.view, pan = e => e.x === undefined ? 0 : (v.toScreen(e.x, e.y || 0)[0] - 0.5) * 1.6;
    for (const e of evs) switch (e.t) {
      case 'shot': a.play(e.k === 'wide' ? 'shotWide' : e.k === 'strong' ? 'shotStrong' : e.k === 'homing' ? 'shotHoming' : 'shot', { pan: pan(e), gap: 0.07 }); break;
      case 'hit': a.play('hit', { pan: pan(e), vol: 0.7 }); break; case 'hitWeak': a.play('hit', { pan: pan(e), pitch: 1.35 }); break; case 'deflect': a.play('deflect', { pan: pan(e), gap: 0.08 }); if (!this.saidShield && sim.stats.deflects > 12) { this.saidShield = true; this.ui.hint(S.hintShield); } break;
      case 'kill': a.play(e.r > 1.2 ? 'bigBoom' : 'boom', { pan: pan(e), vol: 0.5 + e.r * 0.3 }); this.input.rumble(0, 0.25, 70); break; case 'boom': a.play('boom', { pan: pan(e) }); break;
      case 'eshot': a.play('eshot', { pan: pan(e), gap: 0.06 }); break; case 'warn': case 'bossTell': case 'columnsTell': a.play('warn', { pan: pan(e), gap: 0.2 }); break;
      case 'entry': a.play('entry' + ENEMY_TYPES.indexOf(e.type), { vol: 0.8 }); break;
      case 'taken': a.play('taken'); if (!this.saidCatch) { this.saidCatch = true; this.ui.hint(S.hintCatch, 7); } break; case 'grab': a.play('grab', { pan: pan(e) }); break;
      case 'dropped': a.play('dropped', { pan: pan(e) }); break; case 'catch': a.play('catch'); this.input.rumble(e.i, 0.3, 80); if (!this.saidDeliver) { this.saidDeliver = true; this.ui.hint(S.hintDeliver, 6); } break;
      case 'deliver': a.play('deliver'); break; case 'lost': a.play('lost'); break; case 'landed': a.play('hit', { pitch: 0.6, vol: 0.5 }); break;
      case 'collect': a.play('collect'); break; case 'crateDrop': if (!this.saidCrate) { this.saidCrate = true; this.ui.hint(S.hintCrate, 6); } break;
      case 'burst': a.play('burst'); this.input.rumble(e.i, 0.9, 300); break; case 'burstGain': a.play('collect', { pitch: 1.4 }); break; case 'extraLife': a.play('extraLife'); break;
      case 'playerDie': a.play('playerDie'); this.input.rumble(e.i, 1, 350); break; case 'shieldPop': a.play('deflect', { pitch: 0.6 }); this.input.rumble(e.i, 0.6, 150); break;
      case 'bossWarn': a.play('bossWarn', { bus: 'sfx' }); this.ui.warn(e.id, e.mini); if (!e.mini) a.music('danger', 0); else a.intensity(2); break;
      case 'bossIn': if (!sim.boss.def.mini) a.music('danger', 0); break;
      case 'phase': a.play('phase'); a.intensity(e.phase); this.input.rumble(0, 0.8, 300); break;
      case 'bossDie': a.play('bigBoom', { vol: 1.2 }); a.play('phase'); this.input.rumble(0, 1, 500); this.zoneAudio(); break; case 'flee': a.play('swap'); this.zoneAudio(); break;
      case 'column': a.play('column', { pan: pan(e), gap: 0.1 }); break; case 'dash': a.play('dash', { pan: pan(e) }); break; case 'dig': case 'burst_up': a.play('dig', { pan: pan(e) }); break; case 'swap': a.play('swap'); break;
      case 'secret': a.play('secret'); { const st = this.slot.stats; st.secretList = Array.from(new Set([...(st.secretList || []), e.zi])); this.ui.banner('SECRET FOUND · +5,000', 3); } break;
      case 'wave': if (sim.mode !== 'bossrush') { this.ui.banner(`${S.waveN.toUpperCase()} ${e.n}`, 1.6); a.play('wave'); } a.intensity(1); break;
      case 'chainBreak': a.play('chainBreak'); break; case 'respawn': a.play('collect', { pitch: 0.7 }); break; case 'mine': a.play('eshot', { pitch: 0.5 }); break; case 'roller': a.play('dig', { pitch: 0.7 }); break;
      case 'radio': this.ui.say(e.who, e.line); break;
      case 'zoneClear': this.ui.banner(`${ZONES[e.zi].name.toUpperCase()} ${S.zoneClear.toUpperCase()} · ${e.safe}/${e.total} ${S.safe.toUpperCase()}`, 4); a.play('extraLife'); a.intensity(0); this.mergeStats(); this.saveSlot(); break;
      case 'zone': this.pendingZone = true; break;
      case 'autosave': if (sim.mode === 'campaign') { const p = sim.players[0]; this.slot.cont = { zone: sim.zi, difficulty: sim.diffName, score: p.score, lives: Math.max(0, p.lives), power: p.power, weapon: p.weapon, burst: p.burst, continues: sim.stats.continues, loadout: p.loadout, totalLost: sim.totalLost }; this.saveSlot(); } break;
      case 'join': this.ui.banner(S.joined, 2); a.play('extraLife'); break;
      case 'captives': this.ui.banner('CATCH THEM ALL', 4); break;
    }
  }

  // ---------- the loop: fixed steps of 1/120 s, drawn in between ----------
  loop(now) { this.frame(now); requestAnimationFrame(t => this.loop(t)); }
  frame(now) {
    const ms = now - this.last, real = Math.min(0.1, ms / 1000); this.last = now; const inp = this.input, sim = this.sim, v = this.view, dt = T.dt;
    this.fpsAcc += ms; this.fpsN++; if (this.fpsAcc > 500) { this.fps = Math.round(1000 * this.fpsN / this.fpsAcc); this.fpsAcc = 0; this.fpsN = 0; }
    inp.poll(real); const q = inp.menu();
    if (this.state === 'play') {
      if (inp.blurred) { inp.blurred = false; this.pause(); }
      const aim = (nx, ny) => { const p = sim.players[0], w = v.toWorld(nx, ny), dx = dxw(w[0], p.x), dy = w[1] - p.y, m = Math.hypot(dx, dy); return m < 0.4 ? [0, 0] : [Math.max(-1, Math.min(1, dx / 2.5)), Math.max(-1, Math.min(1, dy / 2.5))]; };
      if (inp.joinReq && sim.players.length < 2 && sim.mode !== 'score') { inp.p2 = inp.joinReq === 'keys' ? { dev: 'keys', pad: -1 } : { dev: 'pad', pad: inp.joinReq === 'pad1' ? 1 : 0 }; sim.addPlayer({ loadout: 'swift' }); }
      const inputs = inp.frame(sim.players.length, aim);
      if (inputs.some(i => i.pause) || q.includes('pause') || (q.includes('back') && inp.keyPressed('pause'))) { this.pause(); }
      else {
        let scale = 1; if (sim.hitstop > 0) { sim.hitstop -= real; scale = 0; } else if (sim.slow > 0) { sim.slow -= real; scale = 0.3; }
        this.acc += real * scale; let first = true;
        while (this.acc >= dt) { sim.step(dt, inputs); this.acc -= dt; if (first) { first = false; for (const i of inputs) i.rev = i.burst = false; } }
        const p0 = sim.players[0]; this.audio.hum(p0 && p0.alive ? Math.hypot(p0.vx, p0.vy) / T.player.speed : -1);
        // music follows the action
        if (!sim.boss && sim.dir.phase === 'wave') { const hot = sim.shepherds.some(s => s.st === 'held' || s.st === 'falling') || sim.enemies.length > 9 || p0.lives === 0; if ((hot ? 2 : 1) !== this.audio.level) this.audio.intensity(hot ? 2 : 1); }
        const evs = sim.ev; this.handle(evs);
        if (this.pendingZone) { this.pendingZone = false; v.clearPools(); v.loadZone(sim.zi, sim.variant()); this.zoneAudio(); this.ui.banner(ZONES[sim.zi].name.toUpperCase() + (sim.loop ? ` · ${sim.variant().toUpperCase()}` : ''), 3); this.last = performance.now(); }
        v.sync(sim, real * (scale || 0.0001), evs); sim.ev = [];
        this.ui.updateHud(sim, v, real, this.fps);
        if (sim.state !== 'play') { this.endT += real; if (this.endT > (sim.state === 'won' ? 2.5 : 1.8)) this.endRun(); }
      }
    } else {
      this.ui.nav(q);
      if (this.state === 'title' && this.attract && sim) { this.acc += real; let n = 0; while (this.acc >= dt && n++ < 12) { for (const p of sim.players) { p.inv = 1; p.lives = 3; } sim.step(dt, sim.players.map(p => botInput(sim, p))); this.acc -= dt; } if (sim.ev.some(e => e.t === 'zone')) { v.clearPools(); v.loadZone(sim.zi, sim.variant()); } v.sync(sim, real, sim.ev.filter(e => e.t !== 'radio')); sim.ev = []; }
    }
    v.render(); if (this.state === 'play') v.tune(ms); inp.endFrame();
  }
}
const app = new App(); window.rr9 = app; app.boot();
console.info(`${TITLE} ${VERSION}. ${CREDIT}`);
