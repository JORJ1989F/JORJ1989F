// All sound is synthesised: machine beds that run continuously plus one-shot impacts.
let ctx, out, noise, loops = {}, muted = false;
export function startAudio() {
  if (ctx) { ctx.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { ctx = new A(); } catch { return; }
  const cmp = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = muted ? 0 : .8; out.connect(cmp); cmp.connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const mk = (name, type, freq, q, src = 'noise') => { const g = ctx.createGain(); g.gain.value = 0; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; let s; if (src === 'noise') { s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; } else { s = ctx.createOscillator(); s.type = 'sawtooth'; s.frequency.value = src; } s.connect(f); f.connect(g); g.connect(out); s.start(0, src === 'noise' ? Math.random() * 2 : undefined); loops[name] = { g, f, s }; };
  mk('room', 'lowpass', 240, .4); mk('motor', 'lowpass', 190, 2, 49); mk('motor2', 'lowpass', 420, 1, 98.6); mk('grind', 'bandpass', 3100, 1.1); mk('grindLow', 'bandpass', 720, 1.6); mk('belt', 'bandpass', 1700, .7); mk('water', 'highpass', 1900, .4); mk('roll', 'bandpass', 330, 2.2);
  loops.room.g.gain.value = .16;
}
export function mute(m) { muted = m; if (ctx) out.gain.setTargetAtTime(m ? 0 : .8, ctx.currentTime, .05); }
export function loop(name, vol, freq) { const l = loops[name]; if (!l) return; l.g.gain.setTargetAtTime(vol, ctx.currentTime, .06); if (freq) (l.s.frequency || l.f.frequency).setTargetAtTime(freq, ctx.currentTime, .06); }
export function quiet() { for (const k in loops) if (k !== 'room') loop(k, 0); }
const env = (v, a, d) => { const g = ctx.createGain(), t = ctx.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0004, t + a + d); g.connect(out); return g; };
export function thump(v = 1, f = 70) { if (!ctx) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.frequency.setValueAtTime(f * 2.2, t); o.frequency.exponentialRampToValueAtTime(f * .5, t + .22); o.connect(env(v, .002, .32)); o.start(); o.stop(t + .5); hit(v * .5, 900, .09); }
export function hit(v = .4, f = 2200, d = .08) { if (!ctx) return; const s = ctx.createBufferSource(); s.buffer = noise; const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = .8; s.connect(b); b.connect(env(v, .001, d)); s.start(0, Math.random() * 2, d + .1); }
export function clank(v = .2, f = 1900) { if (!ctx) return; const t = ctx.currentTime; [1, 2.76, 5.4, 8.9].forEach((m, i) => { const o = ctx.createOscillator(); o.frequency.value = f * m * (1 + (Math.random() - .5) * .03); o.connect(env(v / (i + 1.4), .001, .5 / (i + 1))); o.start(); o.stop(t + .8); }); hit(v * .6, 5200, .03); }
export function hiss(v = .3, d = .4) { hit(v, 5200, d); }
export function chime(ok = true) { if (!ctx) return; (ok ? [660, 990] : [240, 190]).forEach((f, i) => { const o = ctx.createOscillator(); o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f; const g = ctx.createGain(), t = ctx.currentTime + i * .09; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.0004, t + .35); o.connect(g); g.connect(out); o.start(t); o.stop(t + .4); }); }
