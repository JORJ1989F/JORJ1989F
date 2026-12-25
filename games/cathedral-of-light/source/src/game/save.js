// Cathedral of Light - saves and settings. Produced by Jack Orville Rose Jr
const NV = window.cathedral; const KEY = 'cathedral-of-light:';
export const DEF = { v:1, master:.9, music:.7, fx:.9, voice:.8, ui:.7, amb:.6, quality:'auto', win:'full', vsync:true, shake:1, flash:true, hints:true, tips:true, speed:1, sens:1, touch:1.25, invert:false, swingHelp:false, textBig:false, colorHelp:false, rumble:true, gamma:1, slot:0, skin:0, diff:'normal', keys:{ left:'ArrowLeft', right:'ArrowRight', fine:'ShiftLeft', launch:'Space', pause:'Escape', hint:'KeyH', nudgeL:'KeyQ', nudgeR:'KeyE', undo:'KeyR', left2:'KeyA', right2:'KeyD', left3:'KeyJ', right3:'KeyL', left4:'Numpad4', right4:'Numpad6' }, pad:{ launch:0, pause:9, hint:3, nudgeL:4, nudgeR:5, undo:2 } };
export const freshSlot = () => ({ v:1, made:Date.now(), time:0, w:{}, bells:{}, endless:{}, daily:{}, duel:[0,0], goals:{}, seen:{}, last:[0,0], days:0, behind:0, auto:null, custom:[], tips:{}, broke:0 });
export class Save {
  async init() {
    this.set = Object.assign({}, DEF, await this.read('settings') || {}); this.set.keys = Object.assign({}, DEF.keys, this.set.keys); this.set.pad = Object.assign({}, DEF.pad, this.set.pad);
    this.slots = []; for (let i = 0; i < 3; i++) this.slots.push(await this.read('slot' + (i+1))); if (!this.slots[this.set.slot]) this.slots[this.set.slot] = freshSlot(); this.up();
  }
  up() { this.slots = this.slots.map(s => s && s.v ? Object.assign(freshSlot(), s) : s); }   // older saves gain any new fields
  get s() { return this.slots[this.set.slot]; }
  async read(n) { try { if (NV) return await NV.load(n); const t = localStorage.getItem(KEY + n) || localStorage.getItem(KEY + n + ':bak'); return t ? JSON.parse(t) : null; } catch { try { return JSON.parse(localStorage.getItem(KEY + n + ':bak')); } catch { return null; } } }
  write(n, d) { const t = JSON.stringify(d); if (NV) return NV.save(n, t); try { const o = localStorage.getItem(KEY + n); if (o) localStorage.setItem(KEY + n + ':bak', o); localStorage.setItem(KEY + n, t); } catch {} }
  settings() { this.write('settings', this.set); } save() { this.write('slot' + (this.set.slot + 1), this.s); }
  pick(i) { this.set.slot = i; if (!this.slots[i]) this.slots[i] = freshSlot(); this.settings(); this.save(); } wipe(i) { this.slots[i] = i === this.set.slot ? freshSlot() : null; this.write('slot' + (i+1), this.slots[i]); }
  // progress questions
  w(p, i) { return this.s.w[p + '-' + i]; } cleared(p) { let n = 0; for (let i = 0; i < 20; i++) if (this.w(p, i)?.c) n++; return n; }
  placeOpen(p) { return p === 0 || this.cleared(p - 1) >= 12 || !!this.w(p - 1, 19)?.c; } open(p, i) { if (!this.placeOpen(p)) return false; if (this.w(p, i)?.c) return true; let far = -1; for (let k = 0; k < 20; k++) if (this.w(p, k)?.c) far = k; return i <= far + 3 && (i < 19 || this.cleared(p) >= 12); }
  total() { let c = 0, b = 0, r = 0; for (const k in this.s.w) { const w = this.s.w[k]; c += w.c ? 1 : 0; b += w.b ? 1 : 0; r += w.r ? 1 : 0; } return { c, b, r, stars:c + b + r }; }
  next() { for (let p = 0; p < 5; p++) if (this.placeOpen(p)) for (let i = 0; i < 20; i++) if (!this.w(p, i)?.c && this.open(p, i)) { if (p < 4 && this.w(p, 19)?.c) continue; return [p, i]; } return [4, 19]; }
}
