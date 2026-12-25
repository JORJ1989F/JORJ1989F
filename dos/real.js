// JORJ-DOS 4K: real DOS programs. A whole 386 PC (the DOSBox core from js-dos) runs them, and its screen goes on our tube.
// Produced by Jack Orville Rose Jr
const K = { Escape: 256, Enter: 257, Tab: 258, Backspace: 259, Insert: 260, Delete: 261, ArrowRight: 262, ArrowLeft: 263, ArrowDown: 264, ArrowUp: 265, PageUp: 266, PageDown: 267, Home: 268, End: 269, CapsLock: 280, ScrollLock: 281, NumLock: 282, PrintScreen: 283, Pause: 284, ShiftLeft: 340, ControlLeft: 341, AltLeft: 342, ShiftRight: 344, ControlRight: 345, AltRight: 346, Space: 32, Quote: 39, Comma: 44, Minus: 45, Period: 46, Slash: 47, Semicolon: 59, Equal: 61, BracketLeft: 91, Backslash: 92, BracketRight: 93, Backquote: 96, NumpadDecimal: 330, NumpadDivide: 331, NumpadMultiply: 332, NumpadSubtract: 333, NumpadAdd: 334, NumpadEnter: 335 };
for (let i = 0; i < 10; i++) { K['Digit' + i] = 48 + i; K['Numpad' + i] = 320 + i; } for (let i = 0; i < 26; i++) K['Key' + String.fromCharCode(65 + i)] = 65 + i; for (let i = 1; i < 13; i++) K['F' + i] = 289 + i;
export const keyOf = c => K[c];
let ready; const load = () => ready ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('core/emulators.js', import.meta.url).href; s.onload = () => { window.emulators.pathPrefix = new URL('core/', import.meta.url).href; ok(window.emulators); }; s.onerror = () => { ready = null; no(new Error('The DOS core did not load')); }; document.head.append(s); });
const END = 'JORJ.END';
export class Real {
  constructor(sc, snd) { this.sc = sc; this.snd = snd; }
  // files: [{path, data}], line: what to type at the prompt, or '' for a prompt of its own. Gives back the files as they were left.
  async run(files, cd, line, speed = 'auto') {
    const em = await load(); const cfg = `[sdl]\nautolock=false\n[dosbox]\nmachine=svga_s3\nmemsize=32\n[render]\nframeskip=0\naspect=false\n[cpu]\ncore=auto\ncputype=auto\ncycles=${speed}\n[mixer]\nrate=44100\nblocksize=1024\nprebuffer=20\n[sblaster]\nsbtype=sb16\n[speaker]\npcspeaker=true\n[dos]\nxms=true\nems=true\numb=true\n[autoexec]\n@echo off\nmount c . > nul\nc:\n${cd ? 'cd \\' + cd + '\n' : ''}echo JORJ.GO\ncls\n${line || 'echo This is the real DOS core. Type EXIT to go back to JORJ-DOS.\necho.\ncommand'}\necho ${END}\n`;
    const dirs = new Set(files.map(f => f.path.split('/').slice(0, -1).join('/')).filter(Boolean));
    const ci = this.ci = await em.dosboxWorker([{ dosboxConf: cfg, jsdosConf: { version: '8' } }, ...files.map(f => ({ path: f.path, contents: f.data.slice() }))]); const ev = ci.events(); let seen = '', text = '';
    const rate = ci.soundFrequency(); ev.onSoundPush(a => this.snd.push(a, rate)); this.sc.cur.on = false;
    ev.onFrame((rgb, rgba) => { if (this.ci) this.sc.picture(ci.width(), ci.height(), rgb, rgba); });
    const left = await new Promise(done => { this.stop = () => done('stop'); ev.onStdout(m => { seen = (seen + m).slice(-400); if (seen.includes(END)) done('end'); else text += m; }); ev.onExit(() => done('exit')); });
    let out = []; if (left != 'exit') { out = await this.files(ci).catch(() => []); const was = new Map(files.map(f => [f.path.toUpperCase(), f.data])); out = out.filter(f => { const o = was.get(f.path.toUpperCase()); return !o || o.length != f.data.length || o.some((b, i) => b != f.data[i]); }); this.ci = null; await Promise.race([ci.exit().catch(() => { }), new Promise(r => setTimeout(r, 1500))]); }
    this.ci = null; this.stop = null; this.sc.text(); this.sc.cur.on = true; void dirs; text = line ? text.replace(/^[^]*JORJ\.GO\s*/, '').replace(/JORJ\.\w*\s*$/, '') : ''; return { left, files: out, text };
  }
  async files(ci) { const out = [], walk = async (n, at) => { for (const f of n.nodes || []) { const p = at ? at + '/' + f.name : f.name; if (p == '.jsdos') continue; if (f.nodes) await walk(f, p); else if (f.size < 32e6) out.push({ path: p, data: await ci.fsReadFile(p) }); } }; await walk(await ci.fsTree(), ''); return out; }
  key(code, down) { const k = K[code]; if (!k || !this.ci) return false; this.ci.sendKeyEvent(k, down); return true; }
  mouse(u, v) { this.ci?.sendMouseMotion(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v))); }
  button(b, d) { this.ci?.sendMouseButton(b == 2 ? 1 : b == 1 ? 2 : 0, d); }
}
// Unpack a .zip somebody dropped on the screen.
export async function unzip(buf) { const d = new DataView(buf), a = new Uint8Array(buf), out = []; let e = buf.byteLength - 22; while (e >= 0 && d.getUint32(e, true) != 0x06054b50) e--; if (e < 0) throw new Error('not a zip'); let p = d.getUint32(e + 16, true); for (let i = d.getUint16(e + 10, true); i > 0; i--) { if (d.getUint32(p, true) != 0x02014b50) break; const m = d.getUint16(p + 10, true), cs = d.getUint32(p + 20, true), nl = d.getUint16(p + 28, true), xl = d.getUint16(p + 30, true), cl = d.getUint16(p + 32, true), lo = d.getUint32(p + 42, true), name = new TextDecoder().decode(a.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl; if (name.endsWith('/')) continue; const s = lo + 30 + d.getUint16(lo + 26, true) + d.getUint16(lo + 28, true), raw = a.slice(s, s + cs); if (m == 0) out.push({ name, data: raw }); else if (m == 8) out.push({ name, data: new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) }); } return out; }
