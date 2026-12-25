/* Duskbell: every sound is synthesised here, and every tune is written for this game. */
const A = { on: false, vol: { music: .6, sfx: .8 }, song: null };
A.start = () => {
  if (A.on) { if (A.cx.state === 'suspended') A.cx.resume(); return; }
  try { A.cx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const c = A.cx; A.on = true; A.out = c.createDynamicsCompressor(); A.out.threshold.value = -14; A.out.ratio.value = 5; A.out.connect(c.destination);
  A.music = c.createGain(); A.sfx = c.createGain(); A.mix = c.createGain(); A.mix.connect(A.music); A.music.connect(A.out); A.sfx.connect(A.out);
  const len = c.sampleRate * 2.6, ir = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  A.verb = c.createConvolver(); A.verb.buffer = ir; const vg = c.createGain(); vg.gain.value = .32; A.verb.connect(vg); vg.connect(A.music);
  const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; A.noise = n;
  A.level(); if (A.want) A.play(A.want); setInterval(A.tick, 40);
};
A.level = () => { if (!A.on) return; A.music.gain.setTargetAtTime(A.vol.music * .55, A.cx.currentTime, .1); A.sfx.gain.setTargetAtTime(A.vol.sfx * .8, A.cx.currentTime, .05); };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

/* one voice */
function tone(f, t, dur, { type = 'triangle', g = .2, a = .005, r = .12, cut = 0, cutTo = 0, to = 0, det = 0, bus, wet = 0, vib = 0 } = {}) {
  const c = A.cx, o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); o.detune.value = det;
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.setTargetAtTime(0, t + Math.max(a, dur - r), r / 2.5); let n = o; if (cut) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(cut, t); if (cutTo) q.frequency.exponentialRampToValueAtTime(cutTo, t + dur); o.connect(q); n = q; }
  if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.2; lg.gain.value = vib; l.connect(lg); lg.connect(o.detune); l.start(t + .15); l.stop(t + dur + r * 2); }
  n.connect(v); v.connect(bus || A.sfx); if (wet) { const w = c.createGain(); w.gain.value = wet; v.connect(w); w.connect(A.verb); } o.start(t); o.stop(t + dur + r * 2.2);
}
function hiss(t, dur, { g = .2, f = 2000, to = 0, q = 1, type = 'bandpass', bus } = {}) { const c = A.cx, s = c.createBufferSource(), b = c.createBiquadFilter(), v = c.createGain(); s.buffer = A.noise; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(b); b.connect(v); v.connect(bus || A.sfx); s.start(t, Math.random()); s.stop(t + dur + .02); }
function bell(f, t, g = .2, dur = 1.8, bus) { [[1, 1], [2.01, .5], [2.98, .32], [4.17, .2], [5.43, .12]].forEach(([k, a], i) => tone(f * k, t, dur / (1 + i * .55), { type: 'sine', g: g * a, a: .002, r: dur / (1 + i * .5), bus, wet: .5 })); }

/* tunes. Notes are scale steps with a length in eighths: "4:2" ; "-" rests. Octaves by adding 7. */
const SCALE = { major: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], minor: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], lydian: [0, 2, 4, 6, 7, 9, 11], phryg: [0, 1, 3, 5, 7, 8, 10] };
const SONGS = {
  title: { bpm: 72, key: 50, sc: 'dorian', bar: 8, ch: [0, 5, 3, 4, 0, 2, 3, 0], pad: 1, arp: 'slow', lead: ['bell', '0:2 4:2 8:4 | 7:3 5:1 4:4 | 5:2 7:2 9:3 8:1 | 8:4 -:4 | 0:2 4:2 8:4 | 9:2 8:2 6:4 | 5:3 4:1 3:2 1:2 | 0:6 -:2'] },
  town: { bpm: 104, key: 53, sc: 'major', bar: 6, ch: [0, 5, 1, 4, 0, 3, 4, 0], waltz: 1, lead: ['pluck', '4:2 7:1 6:1 4:2 | 5:3 4:1 2:2 | 3:2 5:1 4:1 3:2 | 1:4 -:2 | 4:2 7:1 8:1 9:2 | 7:3 5:1 3:2 | 4:1 3:1 1:2 -1:2 | 0:4 -:2'], second: ['flute', '-:6 | 9:4 7:2 | -:6 | 8:2 6:2 4:2 | -:6 | 7:2 9:2 10:2 | 8:4 6:2 | 7:6'] },
  field: { bpm: 126, key: 50, sc: 'dorian', bar: 8, ch: [0, 6, 3, 0, 2, 6, 3, 4], drive: 1, lead: ['flute', '0:1 2:1 4:3 3:1 2:2 | 1:2 3:2 6:3 5:1 | 5:1 4:1 3:3 2:1 3:2 | 4:6 -:2 | 6:2 4:1 6:1 9:4 | 8:2 6:2 5:1 6:1 3:2 | 5:2 7:2 9:3 8:1 | 8:6 -:2'] },
  battle: { bpm: 152, key: 45, sc: 'harm', bar: 8, ch: [0, 0, 5, 4, 0, 3, 5, 4], drums: 1, bass: 'run', lead: ['brass', '7:1 -:1 7:1 8:1 9:2 8:2 | 7:1 6:1 4:4 -:2 | 5:1 -:1 5:1 7:1 9:2 7:2 | 8:3 6:1 4:4 | 11:2 9:1 8:1 7:2 9:2 | 10:3 9:1 7:2 5:2 | 7:1 5:1 7:1 9:1 12:2 11:2 | 11:4 8:2 6:2'] },
  boss: { bpm: 164, key: 43, sc: 'phryg', bar: 8, ch: [0, 1, 0, 5, 3, 1, 5, 4], drums: 2, bass: 'run', pad: 1, lead: ['brass', '0:1 -:1 0:1 1:1 4:4 | 5:2 4:1 3:1 1:4 | 7:3 8:1 7:2 4:2 | 5:2 7:2 9:4 | 10:1 9:1 7:2 10:2 11:2 | 8:3 5:1 3:4 | 9:2 7:1 5:1 7:2 9:2 | 8:4 11:4'] },
  final: { bpm: 172, key: 46, sc: 'harm', bar: 8, ch: [0, 5, 3, 4, 0, 5, 1, 4], drums: 2, bass: 'run', pad: 1, lead: ['brass', '0:2 4:2 8:4 | 9:2 7:2 5:4 | 7:1 8:1 10:2 9:2 7:2 | 8:4 6:2 4:2 | 0:1 4:1 8:1 11:1 14:4 | 12:2 11:2 9:4 | 8:2 9:1 8:1 5:2 3:2 | 4:4 6:2 8:2'], second: ['bell', '0:8 | 4:8 | 8:8 | -:8 | 0:8 | 4:8 | 8:8 | -:8'] },
  belfry: { bpm: 80, key: 48, sc: 'dorian', bar: 8, ch: [0, 0, 5, 3], pad: 1, drip: 1, lead: ['bell', '4:3 -:5 | 2:2 1:2 -:4 | 5:3 -:3 4:2 | 0:4 -:4'] },
  icehouse: { bpm: 88, key: 52, sc: 'lydian', bar: 8, ch: [0, 4, 0, 6], pad: 1, arp: 'glass', lead: ['bell', '9:2 -:2 6:2 -:2 | 7:3 8:1 -:4 | 3:2 4:2 9:4 | 8:4 -:4'] },
  kiln: { bpm: 108, key: 45, sc: 'phryg', bar: 8, ch: [0, 1, 0, 3], pad: 1, drums: .5, bass: 'pulse', lead: ['pluck', '4:1 4:1 5:1 4:1 -:4 | 1:2 3:2 1:4 | 7:1 5:1 4:2 -:4 | 3:2 2:2 1:2 0:2'] },
  tower: { bpm: 92, key: 47, sc: 'harm', bar: 8, ch: [0, 5, 3, 4], pad: 1, tick: 1, lead: ['bell', '0:2 4:2 8:4 | 7:2 5:2 4:4 | 3:2 5:2 7:4 | 6:4 4:4'] },
  dawn: { bpm: 84, key: 50, sc: 'major', bar: 8, ch: [0, 4, 5, 3, 0, 3, 4, 0], pad: 1, arp: 'slow', lead: ['flute', '0:2 4:2 8:4 | 8:2 9:1 8:1 6:4 | 5:2 7:2 9:4 | 10:2 9:2 7:4 | 0:2 4:2 8:4 | 12:3 11:1 9:4 | 8:2 6:2 8:2 10:2 | 11:2 9:2 7:4'], second: ['bell', '-:8 | 4:4 -:4 | -:8 | 7:4 -:4 | -:8 | 5:4 -:4 | -:8 | 0:4 4:2 8:2'] }
};
const deg = (s, d) => { const S = SCALE[s.sc], o = Math.floor(d / 7); return s.key + S[d - o * 7] + o * 12; };
const parse = str => { let t = 0; const out = []; for (const k of str.split(/[\s|]+/)) { if (!k) continue; const [n, l] = k.split(':'); if (n !== '-') out.push([t, +n, +l]); t += +l; } return out; };
A.play = id => { A.want = id; if (!A.on || (A.song && A.song.id === id)) return; const c = A.cx, t = c.currentTime; if (A.song) { const old = A.mix; old.gain.setTargetAtTime(0, t, .22); setTimeout(() => old.disconnect(), 1800); A.mix = c.createGain(); A.mix.connect(A.music); }
  const s = SONGS[id]; if (!s) { A.song = null; return; } A.song = { id, s, step: 0, at: t + .12, len: s.bar * s.ch.length, lead: parse(s.lead[1]), second: s.second && parse(s.second[1]) }; };
const VOICE = {
  squeeze: (f, t, d, b) => { for (const [k, x, g] of [[1, -5, .07], [1, 6, .06], [2, 0, .025]]) tone(f * k, t, d * .94, { type: 'square', g, a: .03, r: .07, det: x, bus: b, wet: .25, cut: 1500 + f, vib: 5 }); },
  box: (f, t, d, b) => { for (const [k, g, r] of [[1, .15, 1.1], [3.01, .05, .5], [6.1, .02, .22]]) tone(f * k * 2, t, .05, { type: 'sine', g, a: .002, r, bus: b, wet: .6 }); tone(f * 9, t, .012, { type: 'square', g: .012, bus: b }); },
  pluck: (f, t, d, b) => { tone(f, t, Math.min(d, .5), { type: 'triangle', g: .2, r: .3, bus: b, wet: .4, cut: 3400, cutTo: 700 }); tone(f * 2, t, .1, { type: 'sine', g: .06, bus: b }); },
  flute: (f, t, d, b) => { tone(f, t, d, { type: 'triangle', g: .17, a: .05, r: .16, bus: b, wet: .5, vib: 9, cut: 2600 }); tone(f * 2, t, d, { type: 'sine', g: .035, a: .07, r: .16, bus: b }); },
  bell: (f, t, d, b) => bell(f, t, .13, 2.2, b),
  brass: (f, t, d, b) => { for (const x of [-7, 6]) tone(f, t, d * .92, { type: 'sawtooth', g: .075, a: .02, r: .09, det: x, bus: b, wet: .3, cut: 900 + f * 2.2, vib: 6 }); }
};
A.tick = () => {
  const S = A.song; if (!S || A.cx.state !== 'running') return; const s = S.s, e = 30 / s.bpm, b = A.mix; if (S.at < A.cx.currentTime - .5) S.at = A.cx.currentTime + .05;
  while (S.at < A.cx.currentTime + .22) {
    const n = S.step % S.len, t = S.at, i = n % s.bar, c = s.ch[n / s.bar | 0], loop = S.step / S.len | 0;
    for (const [k, d, l] of S.lead) if (k === n) VOICE[s.lead[0]](hz(deg(s, d) + 12), t, l * e, b); if (S.second && loop % 2) for (const [k, d, l] of S.second) if (k === n) VOICE[s.second[0]](hz(deg(s, d) + 12), t, l * e, b);
    if (s.pad && i === 0) for (const d of [0, 2, 4]) tone(hz(deg(s, c + d)), t, s.bar * e, { type: 'sawtooth', g: .028, a: .5, r: .7, cut: 620, bus: b, wet: .5, det: (d - 2) * 5 });
    if (s.arp === 'slow') tone(hz(deg(s, c + [0, 4, 7, 9, 11, 9, 7, 4][i % 8])), t, .4, { g: .07, r: .4, bus: b, wet: .5 }); if (s.arp === 'glass' && i % 2 === 0) bell(hz(deg(s, c + [7, 11, 9, 14][i / 2 % 4]) + 12), t, .03, 1, b);
    if (s.waltz) { if (i === 0) tone(hz(deg(s, c) - 12), t, e * 2, { type: 'triangle', g: .22, r: .2, bus: b, cut: 700 }); else if (i % 2 === 0) for (const d of [2, 4]) tone(hz(deg(s, c + d)), t, e * .8, { g: .06, r: .12, bus: b, wet: .3 }); }
    if (s.drive) { if (i % 2 === 0) tone(hz(deg(s, c) - 12), t, e * 1.5, { g: .2, r: .12, bus: b, cut: 600 }); if (i % 4 === 3 || i % 4 === 1) for (const d of [2, 4]) tone(hz(deg(s, c + d)), t, e * .6, { g: .045, r: .1, bus: b, wet: .3 }); if (i === 0 || i === 5) drum('kick', t, b, .5); if (i === 4) drum('snare', t, b, .22); hiss(t, .04, { g: i % 2 ? .02 : .035, f: 8000, type: 'highpass', bus: b }); }
    if (s.bass === 'run') tone(hz(deg(s, c + [0, 0, 7, 0, 4, 0, 7, 4][i]) - 12), t, e * .85, { type: 'sawtooth', g: .15, r: .06, cut: 520, bus: b }); if (s.bass === 'pulse' && i % 4 !== 2) tone(hz(deg(s, c) - 12), t, e * .7, { type: 'sawtooth', g: .13, r: .08, cut: 380, bus: b });
    if (s.drums) { const k = s.drums; if (i === 0 || i === 4 || (k > 1 && (i === 3 || i === 6))) drum('kick', t, b, Math.min(1, k)); if (k >= 1 && (i === 2 || i === 6)) drum('snare', t, b, .5); if (k >= 1) hiss(t, .05, { g: .05, f: 9000, type: 'highpass', bus: b }); if (k > 1 && i % 2) hiss(t + e / 2, .03, { g: .03, f: 9000, type: 'highpass', bus: b }); }
    if (s.tick) hiss(t, .025, { g: i % 2 ? .05 : .09, f: i % 2 ? 2600 : 3400, q: 9, bus: b }); if (s.drip && hash2(S.step, 3) > .82) tone(1400 + hash2(S.step, 5) * 900, t, .09, { type: 'sine', g: .05, to: 700, bus: b, wet: .9 });
    S.step++; S.at += e;
  }
};
function drum(k, t, b, g) { if (k === 'kick') tone(130, t, .16, { type: 'sine', g: .5 * g, to: 42, bus: b, r: .05 }); else { hiss(t, .14, { g: .3 * g, f: 1800, q: .6, bus: b }); tone(190, t, .07, { g: .18 * g, to: 120, bus: b }); } }

const NOTE = { low: 57, mid: 64, high: 71 };
A.sound = (id, o = 0) => {
  if (!A.on || A.cx.state !== 'running') return; const t = A.cx.currentTime + .005 + o;
  ({
    move: () => tone(720, t, .04, { g: .05, type: 'sine' }), ok: () => { tone(hz(76), t, .06, { g: .09 }); tone(hz(83), t + .05, .1, { g: .09 }); }, back: () => tone(hz(71), t, .1, { g: .08, to: hz(64) }), no: () => tone(150, t, .16, { type: 'square', g: .05 }), talk: () => tone(420 + Math.random() * 160, t, .03, { g: .03 }),
    steel: () => { hiss(t, .16, { g: .5, f: 3200, to: 700, q: .8 }); tone(170, t, .12, { g: .4, to: 60 }); }, ember: () => { hiss(t, .5, { g: .5, f: 500, to: 2600, q: .6 }); tone(110, t, .3, { type: 'sawtooth', g: .16, to: 45, cut: 700 }); }, rime: () => { for (let i = 0; i < 6; i++) bell(hz(86 + [0, 4, 7, 11, 14, 16][i]), t + i * .028, .05, .7, A.sfx); hiss(t, .2, { g: .22, f: 6500, q: 2 }); }, spark: () => { for (let i = 0; i < 5; i++) tone(900 + Math.random() * 1600, t + i * .045, .05, { type: 'square', g: .08, to: 200 }); hiss(t, .3, { g: .35, f: 5200, to: 1400, q: .5 }); }, poison: () => tone(240, t, .2, { type: 'sawtooth', g: .08, to: 120, cut: 600 }), chord: () => {},
    bedbell: () => { for (let i = 0; i < 5; i++) bell(hz(88), t + i * .07, .11, .5, A.sfx); }, boing: () => { tone(110, t, .5, { type: 'triangle', g: .3, to: 420, vib: 60 }); tone(220, t + .03, .35, { type: 'sine', g: .12, to: 700 }); }, pillow: () => { for (let i = 0; i < 9; i++) { hiss(t + .1 + i * .085, .16, { g: .5, f: 700 + (i % 3) * 200, to: 180, q: .7 }); tone(120 - i * 4, t + .1 + i * .085, .1, { type: 'sine', g: .3, to: 50 }); } [0, 4, 7, 12, 16, 19].forEach((n, i) => bell(hz(72 + n), t + i * .07, .07, .9, A.sfx)); },
    horn: () => { for (const n of [43, 50, 55]) tone(hz(n), t, .75, { type: 'sawtooth', g: .15, a: .05, r: .25, cut: 700, wet: .5 }); }, flow: () => { hiss(t, .3, { g: .2, f: 500, to: 2200, q: .8 }); tone(hz(67), t, .22, { type: 'sine', g: .12, to: hz(74) }); }, ebb: () => { hiss(t, .3, { g: .18, f: 2000, to: 400, q: .8 }); tone(hz(67), t, .22, { type: 'sine', g: .12, to: hz(60) }); },
    breaker: () => { hiss(t, 1.5, { g: .7, f: 260, to: 3200, q: .4 }); hiss(t + .55, 1.3, { g: .6, f: 3800, to: 300, q: .4 }); tone(70, t + .45, .9, { type: 'sine', g: .6, to: 32, r: .5 }); for (const n of [52, 59, 64, 71]) bell(hz(n), t + .5, .09, 2.4, A.sfx); }, drawback: () => { hiss(t, 1.2, { g: .3, f: 2600, to: 300, q: .5 }); [0, 4, 7, 11, 14].forEach((n, i) => tone(hz(65 + n), t + .15 + i * .09, .5, { type: 'sine', g: .09, r: .4, wet: .5 })); },
    crit: () => { tone(90, t, .25, { type: 'sine', g: .6, to: 34 }); hiss(t, .28, { g: .5, f: 5000, to: 500, q: .5 }); }, miss: () => hiss(t, .18, { g: .16, f: 1400, to: 4200, q: 1.4 }), perfect: () => bell(hz(88), t, .13, .6, A.sfx), block: () => { tone(260, t, .1, { type: 'square', g: .1, to: 180, cut: 1200 }); hiss(t, .08, { g: .3, f: 1200 }); },
    heal: () => [0, 4, 7, 12].forEach((n, i) => tone(hz(72 + n), t + i * .07, .3, { type: 'sine', g: .1, r: .25, wet: .5 })), buff: () => [0, 7, 12].forEach((n, i) => tone(hz(64 + n), t + i * .06, .22, { g: .09, wet: .3 })), debuff: () => [12, 7, 3].forEach((n, i) => tone(hz(58 + n), t + i * .07, .2, { g: .09 })), low: () => bell(hz(NOTE.low), t, .22, 2, A.sfx), mid: () => bell(hz(NOTE.mid), t, .2, 1.8, A.sfx), high: () => bell(hz(NOTE.high), t, .18, 1.6, A.sfx),
    toll: () => { for (const n of [45, 57, 64, 71, 76]) bell(hz(n), t, .2, 3.4, A.sfx); tone(55, t, 1.2, { type: 'sine', g: .5, to: 36, r: .6 }); }, hush: () => { hiss(t, .9, { g: .3, f: 3000, to: 120, q: .7 }); tone(220, t, .8, { type: 'sine', g: .2, to: 55 }); }, chest: () => [0, 4, 7, 11, 14].forEach((n, i) => bell(hz(74 + n), t + i * .08, .08, .8, A.sfx)), lamp: () => { hiss(t, .35, { g: .25, f: 700, to: 3200, q: .7 }); bell(hz(76), t + .1, .15, 1.6, A.sfx); bell(hz(83), t + .25, .12, 1.6, A.sfx); }, lever: () => { hiss(t, .1, { g: .4, f: 900 }); tone(80, t + .12, .5, { type: 'sawtooth', g: .14, to: 50, cut: 300 }); }, coin: () => { tone(hz(88), t, .05, { type: 'square', g: .04 }); tone(hz(93), t + .05, .14, { type: 'square', g: .04 }); }, shine: () => { hiss(t, .4, { g: .16, f: 1200, to: 7000 }); bell(hz(81), t, .1, .9, A.sfx); }, alert: () => { tone(hz(74), t, .07, { type: 'square', g: .06 }); tone(hz(80), t + .07, .12, { type: 'square', g: .06 }); }, enter: () => { for (let i = 0; i < 4; i++) tone(hz(50 + i * 6), t + i * .055, .16, { type: 'sawtooth', g: .09, cut: 1600 }); hiss(t, .5, { g: .3, f: 400, to: 5000, q: .5 }); }, level: () => [0, 4, 7, 12, 16].forEach((n, i) => { tone(hz(69 + n), t + i * .09, .3, { g: .12, wet: .4 }); }), win: () => [[0, 0], [4, .12], [8, .24], [7, .48], [8, .6], [11, .74]].forEach(([d, x]) => bell(hz(deg({ key: 62, sc: 'major' }, d)), t + x, .18, 1.6, A.sfx)), lose: () => [7, 5, 3, 0].forEach((n, i) => bell(hz(50 + n), t + i * .34, .16, 2, A.sfx)), step: () => hiss(t, .04, { g: .035, f: 500 + Math.random() * 300 }), vent: () => hiss(t, .6, { g: .1, f: 700, to: 300, q: .5 })
  }[id] || (() => {}))();
};
