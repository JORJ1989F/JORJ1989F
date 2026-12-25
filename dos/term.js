// JORJ-DOS 4K: the text on the screen. A scrolling page of letters with colors, links and "more".
// Produced by Jack Orville Rose Jr
const HIGH = 'ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ';
const LOW = ' ☺☻♥♦♣♠•◘○◙♂♀♪♫☼►◄↕‼¶§▬↨↑↓→←∟↔▲▼';
const MAP = new Map(); [...HIGH].forEach((c, i) => MAP.set(c, 128 + i)); [...LOW].forEach((c, i) => { if (i) MAP.set(c, i); });
const SAME = { '‘': "'", '’': "'", '“': '"', '”': '"', '–': '-', '—': '-', '…': '.', '×': 'x', '\u00a0': ' ', 'ʻ': "'", '·': '·', '★': '*', '☆': '*', '©': 'c', 'À': 'A', 'Á': 'A', 'Â': 'A', 'È': 'E', 'Ê': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
export const code = c => { const n = c.codePointAt(0); if (n >= 32 && n < 127) return n; const m = MAP.get(c); if (m) return m; const s = SAME[c]; return s ? code(s) : 63; };
const BACK = [...Array(256)].map((_, i) => i < 32 ? [...LOW][i] : i < 127 ? String.fromCharCode(i) : i == 127 ? '⌂' : [...HIGH][i - 128]);
export const from437 = a => { let s = ''; for (const b of a) s += b == 9 || b == 10 || b == 13 ? String.fromCharCode(b) : b == 26 ? '' : BACK[b]; return s; };
// Colors inside a string: \x0e and a letter 0-f sets the ink, \x0f puts it back. \x1c words \x1d command \x1e makes a link.
export const ink = (n, s) => `\x0e${n.toString(16)}${s}\x0f`, link = (s, cmd) => `\x1c${cmd}\x1d${s}\x1e`;
export const plain = s => s.replace(/\x0e[0-9a-f]|\x0f|\x1c[^\x1d]*\x1d|\x1e/g, '');
export class Term {
  constructor(sc) { this.sc = sc; this.attr = 7; this.lines = []; this.x = this.y = 0; this.view = 0; this.count = 0; this.paging = false; this.links = []; this.cap = null; this.hot = -1; this.reset(); }
  get cols() { return this.sc.cols; } get rows() { return this.sc.rows; }
  blank() { const n = this.cols, a = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = 32; a[i * 4 + 1] = this.attr; } return { a, l: null }; }
  reset() { this.lines = [this.blank()]; this.x = 0; this.y = 0; this.top = 0; this.view = 0; this.links = []; this.count = 0; this.paint(); }
  resize() { const old = this.lines.map(l => l), n = this.cols; this.lines = old.map(o => { const b = this.blank(); b.a.set(o.a.subarray(0, Math.min(o.a.length, n * 4))); b.l = o.l ? o.l.filter(k => k.x0 < n).map(k => ({ ...k, x1: Math.min(k.x1, n) })) : null; return b; }); this.x = Math.min(this.x, n - 1); this.top = Math.max(0, this.lines.length - this.rows); this.view = 0; this.paint(); }
  put(c, attr) { if (this.x >= this.cols) this.nl(); const i = this.x * 4, a = this.lines[this.y].a; a[i] = c; a[i + 1] = attr ?? this.attr; a[i + 2] = 0; this.x++; }
  nl() { this.x = 0; this.y++; if (this.y >= this.lines.length) this.lines.push(this.blank()); if (this.lines.length > 1200) { const k = this.lines.length - 1000; this.lines.splice(0, k); this.y -= k; } this.top = Math.max(0, Math.max(this.y + 1, this.lines.length) - this.rows); this.count++; }
  // write a string as it is, following color marks
  raw(s) {
    if (this.cap) { this.cap.push(plain(s)); return; } let at = this.attr, lk = null; const cs = [...s];
    for (let i = 0; i < cs.length; i++) { const c = cs[i]; if (c == '\n') this.nl(); else if (c == '\r') this.x = 0; else if (c == '\x0e') at = (this.attr & 240) | parseInt(cs[++i], 16); else if (c == '\x0f') at = this.attr; else if (c == '\t') do this.put(32, at); while (this.x % 8); else if (c == '\x07') this.onBell?.();
      else if (c == '\x1c') { let k = ''; while (cs[++i] != '\x1d') k += cs[i]; if (this.x >= this.cols) this.nl(); lk = { cmd: k, x0: this.x, y: this.y }; } else if (c == '\x1e') { if (lk) { const L = this.lines[lk.y]; (L.l ||= []).push({ cmd: lk.cmd, x0: lk.x0, x1: lk.y == this.y ? this.x : this.cols }); } lk = null; } else this.put(code(c), at); }
    this.log?.(plain(s)); this.view = 0; this.paint();
  }
  // write a line, folded at words so nothing is cut in half on a narrow screen
  async line(s = '', hang = 0) { for (const l of this.fold(s, hang)) { await this.more(); this.raw(l + '\n'); if (this.stop) return; } }
  fold(s, hang = 0) {
    const W = this.cap ? 78 : this.cols, out = []; for (const para of s.split('\n')) { if ([...plain(para)].length < W) { out.push(para); continue; } let cur = '', n = 0; const words = para.match(/\s*(?:\x1c[^\x1d]*\x1d[^\x1e]*\x1e|(?:\x0e[0-9a-f]|[^\s\x1c])+)|\s+$/g) || [para]; let col = '';
      for (const w of words) { const len = [...plain(w)].length; if (n + len >= W && n > 0) { out.push(cur); const t = w.replace(/^((?:\x0e[0-9a-f]|\x0f)*)\s+/, '$1'); cur = ' '.repeat(hang) + col + t; n = hang + [...plain(t)].length; } else { cur += w; n += len; } const m = w.match(/\x0e[0-9a-f]|\x0f/g); if (m) col = m[m.length - 1] == '\x0f' ? '' : m[m.length - 1]; } out.push(cur); } return out; }
  // stop at each full screen until a key is pressed
  async more() { if (!this.paging || this.cap || this.stop || this.count < this.rows - 2) return; this.raw(ink(14, '-- More -- ') + ink(8, 'any key, Esc to stop')); const k = await this.key(); this.x = 0; const a = this.lines[this.y].a; for (let i = 0; i < this.cols; i++) { a[i * 4] = 32; a[i * 4 + 1] = this.attr; } this.count = 0; if (k == 'Escape' || k == 'Break') this.stop = true; this.paint(); }
  key() { return new Promise(r => { this.waiting = r; }); }
  give(k) { if (this.waiting) { const r = this.waiting; this.waiting = null; r(k); return true; } return false; }
  scroll(d) { const m = this.top; this.view = Math.max(0, Math.min(m, this.view + d)); this.paint(); }
  hover(p) { let h = null; if (p?.in) { const L = this.lines[this.top - this.view + p.y]; h = L?.l?.find(k => p.x >= k.x0 && p.x < k.x1) || null; } if (h != this.hot) { this.hot = h; this.paint(); } return h; }
  paint() {
    const { cols, rows, cells } = this.sc, t = this.top - this.view; if (this.sc.over) return;
    for (let r = 0; r < rows; r++) { const L = this.lines[t + r], o = r * cols * 4; if (L) { cells.set(L.a.subarray(0, cols * 4), o); if (this.hot && L.l?.includes(this.hot)) for (let x = this.hot.x0; x < this.hot.x1; x++) cells[o + x * 4 + 2] = 1; } else for (let i = 0; i < cols; i++) { cells[o + i * 4] = 32; cells[o + i * 4 + 1] = this.attr; cells[o + i * 4 + 2] = 0; } }
    this.sc.cur.x = Math.min(this.x, cols - 1); this.sc.cur.y = this.y - t; this.sc.dirty = true;
  }
}
// The line you type on, with history, the way fingers remember it.
export class Line {
  constructor(term, hist, complete) { this.t = term; this.h = hist; this.complete = complete; }
  read(prompt) { const t = this.t; t.count = 0; t.stop = false; t.raw(prompt); this.s = []; this.p = 0; this.hi = this.h.length; this.ox = t.x; this.oy = t.y; this.drawn = 0; this.on = true; return new Promise(r => { this.done = r; }); }
  render() { const t = this.t, n = this.s.length, W = t.cols; t.x = this.ox; t.y = this.oy; const a = t.attr; for (let i = 0; i < Math.max(n, this.drawn); i++) t.put(i < n ? code(this.s[i]) : 32, a); this.drawn = n; if (t.x >= W && this.p == n) t.nl(); const lost = this.oy - (t.lines.length - 1); if (lost > 0) this.oy -= lost; const k = this.ox + this.p; t.x = k % W; t.y = this.oy + Math.floor(k / W); while (t.y >= t.lines.length) t.lines.push(t.blank()); t.top = Math.max(0, t.lines.length - t.rows); t.view = 0; t.paint(); }
  set(s) { this.s = [...s]; this.p = this.s.length; this.render(); }
  type(s) { for (const c of s) { if (c == '\n' || c == '\r') { this.enter(); return; } if (this.s.length < 500) this.s.splice(this.p++, 0, c); } this.render(); }
  enter() { this.p = this.s.length; this.render(); const s = this.s.join(''); this.on = false; this.t.raw('\n'); if (s.trim() && this.h[this.h.length - 1] != s) { this.h.push(s); if (this.h.length > 80) this.h.shift(); } this.done(s); }
  press(k, e = {}) {
    const n = this.s.length; switch (k) {
      case 'Enter': this.enter(); break; case 'Backspace': if (this.p) { this.s.splice(--this.p, 1); this.render(); } break; case 'Delete': if (this.p < n) { this.s.splice(this.p, 1); this.render(); } break;
      case 'ArrowLeft': if (e.ctrl) { while (this.p && this.s[this.p - 1] == ' ') this.p--; while (this.p && this.s[this.p - 1] != ' ') this.p--; } else this.p = Math.max(0, this.p - 1); this.render(); break;
      case 'ArrowRight': if (e.ctrl) { while (this.p < n && this.s[this.p] != ' ') this.p++; while (this.p < n && this.s[this.p] == ' ') this.p++; } else this.p = Math.min(n, this.p + 1); this.render(); break;
      case 'Home': this.p = 0; this.render(); break; case 'End': this.p = n; this.render(); break; case 'Escape': this.set(''); break;
      case 'ArrowUp': if (this.hi > 0) { this.hi--; this.set(this.h[this.hi]); } break; case 'ArrowDown': if (this.hi < this.h.length) { this.hi++; this.set(this.h[this.hi] || ''); } break; case 'F3': if (this.h.length) this.set(this.h[this.h.length - 1]); break;
      case 'Tab': { const r = this.complete(this.s.slice(0, this.p).join(''), e.shift); if (r != null) { const tail = this.s.slice(this.p); this.s = [...r, ...tail]; this.p = [...r].length; this.render(); } break; }
      default: return false; } if (k != 'Tab') this.complete.reset?.(); return true; }
}
