// Sound and music, all made in code so the game needs no audio files and nothing from the web.
// Produced by Jack Orville Rose Jr
import { THEMES, MIX } from '../data/music.js';

const SR = 44100, TAU = Math.PI * 2;
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function seeded(s) { let a = s >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296 * 2 - 1; }; }
function render(dur, fn) { const n = Math.floor(dur * SR), a = new Float32Array(n); fn(a, n); return a; }
const env = (t, a, d) => t < a ? t / a : Math.exp(-(t - a) / d);
function lowpass(a, hz) { const k = 1 - Math.exp(-TAU * hz / SR); let y = 0; for (let i = 0; i < a.length; i++) { y += (a[i] - y) * k; a[i] = y; } return a; }
function lowpassSweep(a, f0, f1) { let y = 0; for (let i = 0; i < a.length; i++) { const k = 1 - Math.exp(-TAU * (f0 + (f1 - f0) * i / a.length) / SR); y += (a[i] - y) * k; a[i] = y; } return a; }
function norm(a, peak = 0.9) { let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i])); if (m > 0) for (let i = 0; i < a.length; i++) a[i] *= peak / m; const f = Math.min(a.length, 200); for (let i = 0; i < f; i++) a[a.length - 1 - i] *= i / f; return a; }
const tone = (f0, f1, dur, dec, shape = 0) => render(dur, (a, n) => { let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR, f = f0 * Math.pow(f1 / f0, t / dur); ph += f / SR; const s = shape === 0 ? Math.sin(ph * TAU) : shape === 1 ? (ph % 1) * 2 - 1 : ((ph % 1) < 0.5 ? 1 : -1); a[i] = s * env(t, 0.004, dec); } });
const noise = (dur, dec, seed) => render(dur, (a, n) => { const r = seeded(seed); for (let i = 0; i < n; i++) a[i] = r() * env(i / SR, 0.002, dec); });
function mix(...parts) { const n = Math.max(...parts.map(p => p[0].length + Math.floor((p[2] || 0) * SR))), o = new Float32Array(n); for (const [a, g, at] of parts) { const off = Math.floor((at || 0) * SR); for (let i = 0; i < a.length; i++) o[i + off] += a[i] * g; } return o; }
const notes = (list, dur, dec, shape, gap) => mix(...list.map((m, i) => [tone(mtof(m), mtof(m), dur, dec, shape), 1, i * gap]));

const SFX = {
  shot: v => mix([tone(170 - v * 8, 55, 0.16, 0.05), 1], [lowpass(tone(900 + v * 60, 240, 0.09, 0.03, 2), 3000), 0.25], [noise(0.03, 0.006, 11 + v), 0.5]),
  shotStrong: v => mix([tone(120 - v * 5, 40, 0.24, 0.08), 1], [lowpass(tone(500 + v * 40, 120, 0.14, 0.05, 1), 2200), 0.4], [noise(0.05, 0.012, 21 + v), 0.5]),
  shotWide: v => mix([tone(210 - v * 8, 70, 0.13, 0.04), 0.8], [lowpass(noise(0.1, 0.03, 31 + v), 5000), 0.5]),
  shotHoming: v => mix([tone(300 + v * 20, 520 + v * 30, 0.16, 0.06), 0.7], [tone(140, 60, 0.12, 0.04), 0.7]),
  hit: v => mix([lowpass(noise(0.07, 0.015, 41 + v), 6000), 0.8], [tone(1300 + v * 150, 900, 0.09, 0.025), 0.5]),
  deflect: v => mix([tone(2300 + v * 200, 2100, 0.2, 0.05), 0.6], [tone(3350 + v * 150, 3300, 0.16, 0.04), 0.35]),
  boom: v => mix([lowpassSweep(noise(0.7, 0.16, 51 + v), 5000, 300), 1], [tone(110 - v * 8, 34, 0.5, 0.14), 0.9]),
  bigBoom: v => mix([lowpassSweep(noise(1.8, 0.45, 61 + v), 4000, 150), 1], [tone(80, 24, 1.3, 0.4), 1], [lowpassSweep(noise(0.6, 0.2, 71 + v), 6000, 800), 0.6, 0.25]),
  eshot: v => mix([tone(620 - v * 40, 300, 0.12, 0.04, 2), 0.3], [tone(310, 160, 0.12, 0.05), 0.6]),
  warn: () => mix([tone(620, 640, 0.16, 0.2, 2), 0.4], [tone(780, 800, 0.16, 0.2, 2), 0.4, 0.2], [tone(960, 1000, 0.22, 0.25, 2), 0.45, 0.4]),
  taken: () => mix([tone(880, 700, 0.14, 0.1, 2), 0.4], [tone(880, 700, 0.14, 0.1, 2), 0.4, 0.18], [tone(880, 600, 0.2, 0.12, 2), 0.4, 0.36]),
  catch: () => notes([72, 76, 79, 84], 0.25, 0.1, 0, 0.055),
  deliver: () => notes([67, 72, 76], 0.4, 0.16, 0, 0.09),
  lost: () => notes([67, 63, 60, 55], 0.5, 0.2, 0, 0.14),
  dropped: () => tone(1200, 500, 0.3, 0.12),
  collect: () => mix([tone(600, 1800, 0.25, 0.12), 0.7], [notes([84, 88, 91], 0.2, 0.08, 0, 0.05), 0.5, 0.05]),
  burst: () => mix([lowpassSweep(noise(1.6, 0.4, 81), 9000, 200), 1], [tone(200, 30, 1.2, 0.35), 1], [lowpass(noise(0.08, 0.02, 82), 9000), 1]),
  extraLife: () => notes([72, 76, 79, 84, 88], 0.35, 0.14, 0, 0.1),
  playerDie: () => mix([lowpassSweep(noise(1.0, 0.25, 91), 6000, 200), 1], [tone(700, 60, 0.9, 0.3, 1), 0.35], [tone(120, 30, 0.7, 0.2), 0.9]),
  menuMove: () => tone(520, 500, 0.06, 0.02), menuSelect: () => notes([72, 79], 0.14, 0.06, 0, 0.06), menuBack: () => notes([67, 60], 0.14, 0.06, 0, 0.06),
  radio: () => mix([lowpass(noise(0.09, 0.04, 101), 3500), 0.5], [tone(1500, 1400, 0.05, 0.03, 2), 0.2]),
  bossWarn: () => mix([lowpass(tone(110, 150, 0.5, 0.6, 1), 900), 0.8], [lowpass(tone(110, 150, 0.5, 0.6, 1), 900), 0.8, 0.6], [lowpass(tone(110, 165, 0.7, 0.8, 1), 900), 0.8, 1.2]),
  phase: () => mix([lowpassSweep(noise(1.4, 0.4, 111), 3000, 200), 1], [tone(60, 180, 1.0, 0.5, 1), 0.3], [tone(90, 28, 1.0, 0.3), 1]),
  column: v => mix([lowpassSweep(noise(0.9, 0.3, 121 + v), 800, 2500), 1], [tone(70, 40, 0.6, 0.2), 0.7]),
  dash: () => render(0.5, (a, n) => { const r = seeded(131); let y = 0; for (let i = 0; i < n; i++) { const t = i / n, k = 1 - Math.exp(-TAU * (400 + 5000 * Math.sin(t * Math.PI)) / SR); y += (r() - y) * k; a[i] = y * Math.sin(t * Math.PI); } }),
  grab: () => mix([tone(200, 420, 0.3, 0.3, 1), 0.3], [tone(205, 430, 0.3, 0.3, 1), 0.3]),
  dig: () => lowpassSweep(noise(0.6, 0.2, 141), 500, 1800),
  swap: () => mix([tone(400, 1200, 0.25, 0.15), 0.5], [tone(1200, 400, 0.25, 0.15), 0.5, 0.1]),
  secret: () => notes([76, 79, 83, 86, 91], 0.5, 0.2, 0, 0.09),
  wave: () => notes([62, 69], 0.2, 0.09, 0, 0.08),
  chainBreak: () => tone(500, 200, 0.2, 0.08, 2),
  hum: () => render(1, (a, n) => { for (let i = 0; i < n; i++) { const t = i / SR; a[i] = (Math.sin(t * 80 * TAU) * 0.6 + Math.sin(t * 160 * TAU) * 0.3 + Math.sin(t * 241 * TAU) * 0.15 + Math.sin(t * 400 * TAU) * 0.06) * (0.8 + 0.2 * Math.sin(t * 7 * TAU)); } }),
};
for (let i = 0; i < 10; i++) { // a distinct entry call for each drone type
  const base = [57, 64, 52, 60, 50, 69, 72, 66, 45, 48][i], iv = [[0, 7], [0, 3, 7], [0, -5], [0, 5, 0], [0, 1, 0], [7, 0, 7, 0], [12, 0], [0, 6], [0, 0, -7], [0, 3, 6, 9]][i];
  SFX['entry' + i] = () => notes(iv.map(d => base + d), 0.2, 0.09, i % 3, 0.09);
}
const VARIED = ['shot', 'shotStrong', 'shotWide', 'shotHoming', 'hit', 'deflect', 'boom', 'bigBoom', 'eshot', 'column'];
const GAIN = { shot: 0.32, shotStrong: 0.4, shotWide: 0.3, shotHoming: 0.28, hit: 0.3, deflect: 0.25, boom: 0.7, bigBoom: 1, eshot: 0.3, warn: 0.5, hum: 0.12, menuMove: 0.4, menuSelect: 0.5, menuBack: 0.5, radio: 0.35 };

// ---- music rendering: three layers at one tempo ----
function renderTheme(T) {
  const beat = 60 / T.bpm, bar = beat * 4, bars = 8, len = Math.floor(bars * bar * SR), sixteenth = beat / 4;
  const L = [new Float32Array(len), new Float32Array(len), new Float32Array(len)];
  const deg = (d, oct = 0) => T.root + T.scale[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + oct);
  const put = (buf, at, a, g) => { let o = Math.floor(at * SR); for (let i = 0; i < a.length; i++) { buf[(o + i) % len] += a[i] * g; } };
  const saw = (m, dur, att, rel, vib, cut, det = 0.004) => lowpass(render(dur + rel, (a, n) => { const f = mtof(m); let p1 = 0, p2 = 0.3; for (let i = 0; i < n; i++) { const t = i / SR, v = 1 + vib * Math.sin(t * 5.6 * TAU) * Math.min(1, t * 3); p1 += f * v / SR; p2 += f * v * (1 + det) / SR; const e = t < att ? t / att : t > dur ? Math.max(0, 1 - (t - dur) / rel) : 1; a[i] = (((p1 % 1) * 2 - 1) + ((p2 % 1) * 2 - 1)) * 0.5 * e; } }), cut);
  const dum = mix([tone(105, 58, 0.3, 0.11), 1], [lowpass(noise(0.03, 0.008, 3), 1500), 0.6]), tek = mix([lowpass(noise(0.06, 0.016, 4), 7000), 0.7], [tone(980, 900, 0.07, 0.02), 0.5]), ka = lowpass(noise(0.04, 0.012, 5), 5000), shaker = noise(0.03, 0.01, 6);
  const cache = new Map(), voice = (key, fn) => { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); };
  for (let b = 0; b < bars; b++) {
    const ch = T.chords[b], t0 = b * bar, tri = [ch, ch + 2, ch + 4];
    // calm: slow string pad and a soft pulse
    for (const d of tri) put(L[0], t0, voice('pad' + d, () => saw(deg(d, 0), bar * 0.92, 0.35, 0.5, 0.004, 1400)), 0.2);
    put(L[0], t0, voice('bass' + ch, () => saw(deg(ch, -2), bar * 0.9, 0.1, 0.4, 0, 500)), 0.3);
    for (let s = 0; s < 16; s += 8) put(L[0], t0 + s * sixteenth, dum, 0.45);
    if ((T.layers || 3) === 1) { const dp = T.drums[b % 2]; for (let s = 0; s < 16; s++) { const c = dp[s]; if (c === 'k') put(L[0], t0 + s * sixteenth, ka, 0.25); } }
    // tense: full hand drums and a staccato string figure
    const dp = T.drums[b % 2]; for (let s = 0; s < 16; s++) { const c = dp[s], at = t0 + s * sixteenth + (s % 2 ? 0.006 : 0); if (c === 'D') put(L[1], at, dum, 0.75); else if (c === 't' || c === 'K') put(L[1], at, tek, 0.5); else if (c === 'k') put(L[1], at, ka, 0.4); }
    const ost = T.ost, steps = ost.length === 4 ? 8 : 8; for (let s = 0; s < steps; s++) { const c = ost[s % ost.length]; if (c === '.') continue; const d = ch + (+c); put(L[1], t0 + s * beat / 2, voice('piz' + d, () => saw(deg(d, 0), 0.09, 0.005, 0.12, 0, 2400)), 0.3); }
    // danger: the lead line, low string stabs and a shaker
    for (let s = 0; s < 16; s++) put(L[2], t0 + s * sixteenth, shaker, s % 4 === 2 ? 0.3 : 0.14);
    for (let s = 0; s < 4; s++) put(L[2], t0 + s * beat, voice('stab' + ch, () => saw(deg(ch, -1), 0.16, 0.01, 0.1, 0, 900)), 0.35);
    const m = T.mel[b]; for (let s = 0; s < 8; s++) { const c = m[s]; if (c === '.' || c === '-') continue; let hold = 1; while (s + hold < 8 && m[s + hold] === '-') hold++; const key = 'ld' + c + '_' + hold; put((T.layers || 3) === 1 ? L[0] : L[2], t0 + s * beat / 2, voice(key, () => saw(deg(+c, 1), hold * beat / 2 * 0.9, 0.03, 0.15, 0.006, 3200)), (T.layers || 3) === 1 ? 0.22 : 0.3); }
  }
  // a light echo so each place has its own space
  const d = Math.floor(beat * 0.75 * SR); for (const buf of L) { for (let pass = 0; pass < 2; pass++) for (let i = 0; i < len; i++) buf[(i + d) % len] += buf[i] * T.echo * 0.35; let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(buf[i])); if (m > 0.95) for (let i = 0; i < len; i++) buf[i] *= 0.95 / m; }
  return { L, bar, len: bars * bar };
}

export class AudioEngine {
  constructor() { this.ctx = null; this.vol = { music: 0.7, sfx: 0.8, voice: 0.8, menu: 0.7 }; this.buf = {}; this.themes = {}; this.cur = null; this.level = 0; this.last = {}; this.echoT = 0.15; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.ctx = new C({ sampleRate: SR });
    this.master = c.createGain(); this.master.gain.value = MIX.master; const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2; this.master.connect(lim); lim.connect(c.destination);
    this.bus = {}; for (const k of ['music', 'sfx', 'voice', 'menu']) { this.bus[k] = c.createGain(); this.bus[k].connect(this.master); }
    this.echo = c.createDelay(1); this.echo.delayTime.value = this.echoT; const fb = c.createGain(); fb.gain.value = 0.28; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; this.echoIn = c.createGain(); this.echoIn.gain.value = 0.22;
    this.echoIn.connect(this.echo); this.echo.connect(lp); lp.connect(fb); fb.connect(this.echo); lp.connect(this.bus.sfx);
    this.applyVol(); if (this.pending) { const p = this.pending; this.pending = null; this.music(p); }
  }
  applyVol() { if (!this.ctx) return; for (const k in this.bus) this.bus[k].gain.value = this.vol[k] * (k === 'music' && this.duck ? MIX.musicDuck : 1); }
  setVol(v) { Object.assign(this.vol, v); this.applyVol(); }
  setEcho(t) { this.echoT = t; if (this.echo) this.echo.delayTime.value = Math.max(0.03, t); }
  get(name) {
    if (!this.buf[name]) { const fn = SFX[name]; if (!fn) return null; const n = VARIED.includes(name) ? MIX.variants : 1; this.buf[name] = []; for (let v = 0; v < n; v++) { const a = norm(fn(v)), b = this.ctx.createBuffer(1, a.length, SR); b.copyToChannel(a, 0); this.buf[name].push(b); } }
    const l = this.buf[name]; return l[Math.floor(Math.random() * l.length)];
  }
  warm(names) { if (this.ctx) for (const n of names) this.get(n); }
  play(name, o = {}) {
    if (!this.ctx) return; const now = this.ctx.currentTime, gap = o.gap === undefined ? 0.035 : o.gap; if (this.last[name] && now - this.last[name] < gap) return; this.last[name] = now;
    const b = this.get(name); if (!b) return; const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = (o.pitch || 1) * (1 + (Math.random() * 2 - 1) * MIX.sfxPitchVar);
    const g = this.ctx.createGain(); g.gain.value = (GAIN[name] || 0.55) * (o.vol || 1); s.connect(g);
    const bus = this.bus[o.bus || 'sfx']; if (o.pan !== undefined && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); p.connect(bus); if (!o.bus) p.connect(this.echoIn); } else { g.connect(bus); if (!o.bus) g.connect(this.echoIn); }
    s.start();
  }
  hum(speed) {
    if (!this.ctx) return; if (!this.humSrc) { const s = this.humSrc = this.ctx.createBufferSource(); s.buffer = this.get('hum'); s.loop = true; this.humGain = this.ctx.createGain(); this.humGain.gain.value = 0; s.connect(this.humGain); this.humGain.connect(this.bus.sfx); s.start(); }
    const t = this.ctx.currentTime; this.humSrc.playbackRate.setTargetAtTime(0.7 + speed * 0.9, t, 0.1); this.humGain.gain.setTargetAtTime(speed < 0 ? 0 : 0.05 + speed * 0.1, t, 0.1);
  }
  music(id, level) {
    if (!this.ctx) { this.pending = id; return; } if (level !== undefined) this.level = level;
    if (this.cur && this.cur.id === id) { this.intensity(this.level); return; }
    const now = this.ctx.currentTime; if (this.cur) { const old = this.cur; for (const g of old.g) g.gain.setTargetAtTime(0, now, 0.25); setTimeout(() => old.src.forEach(s => { try { s.stop(); } catch (e) { } }), 1500); }
    if (!id) { this.cur = null; return; }
    if (!this.themes[id]) { const r = renderTheme(THEMES[id]); r.b = r.L.map(a => { const b = this.ctx.createBuffer(1, a.length, SR); b.copyToChannel(a, 0); return b; }); this.themes[id] = r; }
    const th = this.themes[id], src = [], g = [], t0 = now + 0.08;
    for (let i = 0; i < 3; i++) { const s = this.ctx.createBufferSource(); s.buffer = th.b[i]; s.loop = true; const gn = this.ctx.createGain(); gn.gain.value = 0; s.connect(gn); gn.connect(this.bus.music); s.start(t0); src.push(s); g.push(gn); }
    this.cur = { id, src, g, t0, bar: th.bar }; this.intensity(this.level, true);
  }
  // 0 calm, 1 tense, 2 danger. Layers fade in on the bar.
  intensity(level, now) {
    this.level = level; if (!this.cur) return; const c = this.cur, t = this.ctx.currentTime, el = Math.max(0, t - c.t0), at = now ? t : c.t0 + Math.ceil(el / c.bar) * c.bar;
    const want = [0.9, level >= 1 ? 0.85 : 0, level >= 2 ? 0.8 : 0]; for (let i = 0; i < 3; i++) c.g[i].gain.setTargetAtTime(want[i], at, 0.12);
  }
  speak() { this.play('radio', { bus: 'voice', gap: 0.2 }); if (this.ctx) { this.duck = true; this.applyVol(); clearTimeout(this.duckT); this.duckT = setTimeout(() => { this.duck = false; this.applyVol(); }, 1800); } }
  ui(name) { this.play(name, { bus: 'menu', gap: 0.02 }); }
  suspend(on) { if (this.ctx) on ? this.ctx.suspend() : this.ctx.resume(); }
}
