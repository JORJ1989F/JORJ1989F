// JORJ-DOS 4K: the disks. C: is this repo plus whatever you save. Your own files stay in this browser.
// Produced by Jack Orville Rose Jr
const enc = new TextEncoder();
export const base = p => p.slice(p.lastIndexOf('\\') + 1), parent = p => { const i = p.lastIndexOf('\\'); return i <= 2 ? p.slice(0, 3) : p.slice(0, i); };
const open = () => new Promise((ok, no) => { const r = indexedDB.open('jorj-dos', 1); r.onupgradeneeded = () => r.result.createObjectStore('files', { keyPath: 'path' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
export class Disk {
  constructor() { this.n = new Map(); this.cwd = { C: 'C:\\', D: 'D:\\' }; this.drive = 'C'; for (const d of ['C:\\', 'D:\\']) this.n.set(d, { path: d, dir: true, date: new Date(2026, 11, 25) }); }
  async load() { try { this.db = await open(); const all = await new Promise((ok, no) => { const r = this.db.transaction('files').objectStore('files').getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); for (const f of all) { const o = this.n.get(f.path); if (f.gone) { if (o && !o.ro) this.n.delete(f.path); } else this.n.set(f.path, { path: f.path, dir: f.dir, date: new Date(f.date), data: f.data, mine: true }); } } catch { this.db = null; } }
  save(f, gone) { if (!this.db) return; try { this.db.transaction('files', 'readwrite').objectStore('files').put({ path: f.path, dir: !!f.dir, date: +(f.date || Date.now()), data: f.data || null, gone: !!gone }); } catch { /* storage is full or closed: the file lasts until the page is closed */ } }
  // put in something that comes with the system; the user's own version of it wins
  stock(path, o = {}) { if (!this.n.has(path) || this.n.get(path).ro) this.n.set(path, { path, date: new Date(2026, 11, 25, 12), ...o }); return this; }
  get here() { return this.cwd[this.drive]; }
  // any way of writing a path to the full one
  full(p) { p = p.trim().replace(/^"|"$/g, '').replace(/\//g, '\\').toUpperCase(); let d = this.drive; const m = p.match(/^([A-Z]):(.*)$/); if (m) { d = m[1]; p = m[2]; } if (!this.cwd[d]) return null; const parts = (p.startsWith('\\') ? [] : this.cwd[d].slice(3).split('\\')).filter(Boolean); for (const s of p.split('\\')) { if (!s || s == '.') continue; if (/^\.+$/.test(s)) { for (let i = 1; i < s.length; i++) parts.pop(); } else parts.push(s); } return d + ':\\' + parts.join('\\'); }
  get(p) { const f = this.full(p); return f && this.n.get(f); }
  list(dir) { return [...this.n.values()].filter(f => f.path != dir && parent(f.path) == dir).sort((a, b) => (b.dir ? 1 : 0) - (a.dir ? 1 : 0) || a.path.localeCompare(b.path)); }
  // names with * and ? in them
  match(p) { const f = this.full(p); if (!f) return []; if (!/[*?]/.test(f)) { const o = this.n.get(f); return o ? [o] : []; } let pat = base(f); if (pat == '*.*') pat = '*'; const re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'); return this.list(parent(f)).filter(o => re.test(base(o.path))); }
  write(p, data) { const f = this.full(p); if (!f || f[0] != 'C') return 'Drive ' + (f ? f[0] : p[0]?.toUpperCase()) + ': cannot be written to'; const o = this.n.get(f); if (o?.dir) return 'That is a directory'; if (o?.ro) return 'Access denied'; if (!this.n.get(parent(f))?.dir) return 'Path not found'; if (!base(f) || /[*?<>|":]/.test(base(f))) return 'Bad file name'; const n = { path: f, date: new Date(), data: typeof data == 'string' ? enc.encode(data) : data, mine: true }; this.n.set(f, n); this.save(n); return null; }
  mkdir(p) { const f = this.full(p); if (!f || f[0] != 'C') return 'Unable to create directory'; if (this.n.has(f)) return 'Directory already exists'; if (!this.n.get(parent(f))?.dir) return 'Path not found'; const n = { path: f, dir: true, date: new Date(), mine: true }; this.n.set(f, n); this.save(n); return null; }
  drop(o) { if (o.ro) return 'Access denied'; this.n.delete(o.path); this.save(o, true); return null; }
  size(o) { return o.size ?? o.data?.length ?? (o.text ? enc.encode(o.text).length : 0); }
  bytes(o) { return o.data || enc.encode(o.text || ''); }
}
