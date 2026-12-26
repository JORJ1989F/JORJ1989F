// JORJ-DOS: finds the games. Any folder in this repo with an index.html is a game, so a new one shows up in HELP
// by itself a minute after it is pushed. games.json can add a title and a line about it, but nothing has to be listed there.
// A line with "kind": "app" goes in the APPS list, and one with "page": "full" opens as a page of its own.
// Produced by Jack Orville Rose Jr
const SKIP = /^(dos|library|archive|_[^/]*|\.[^/]*|node_modules)(\/|$)/i, squash = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const HOME = 'JORJ1989F/JORJ1989F', TTL = 6e4;
export const LIBRARY = new URL('../library/', import.meta.url).href;
const store = { get(k) { try { return JSON.parse(localStorage.getItem('jorj-dos.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('jorj-dos.' + k, JSON.stringify(v)); } catch { /* no room */ } } };
// which repo this page came from
export function repo() { const q = new URLSearchParams(location.search).get('repo'); if (q && /^[\w.-]+\/[\w.-]+$/.test(q)) return q; const m = location.hostname.match(/^([\w-]+)\.github\.io$/i); if (m) { const p = location.pathname.split('/')[1]; return m[1].toUpperCase() + '/' + (p && !p.includes('.') ? p : location.hostname); } return null; }
export class Games {
  constructor() { this.c = []; this.olds = []; this.d = null; this.repo = repo(); this.home = this.repo || HOME; }
  // DOS names are eight letters. Two that come out the same get a number.
  short(list) { const used = new Set(); for (const g of list) { let s = squash(g.name || g.id).toUpperCase().slice(0, 8) || 'GAME'; if (used.has(s)) { let i = 1; while (used.has(s.slice(0, 7 - ('' + i).length) + '~' + i)) i++; s = s.slice(0, 7 - ('' + i).length) + '~' + i; } used.add(s); g.short = s; } return list; }
  async load() {
    let listed = []; try { listed = (await (await fetch('games.json', { cache: 'no-cache' })).json()).games || []; } catch { /* the scan still finds them */ } this.listed = listed.flatMap(g => [g, ...(g.parts || [])]).map(g => g.path || '');
    this.tucked = this.short(listed.flatMap(g => (g.parts || []).map(p => ({ id: p.id, title: p.title, line: p.readme || '', path: p.path, size: p.size, name: p.name, app: true, full: p.page == 'full' })))); const inside = new Set(this.tucked.map(p => p.path.replace(/\/?index\.html$/i, ''))); // apps inside a combined entry: not in the list, but their names still work
    const by = new Map(); for (const g of listed) if (g.path) by.set(g.path.replace(/\/?index\.html$/i, ''), { id: g.id || g.path, title: g.title || g.id, line: g.readme || g.tagline || '', path: g.path, size: g.size, date: g.added, name: g.name, app: g.kind == 'app', re: g.remadeAs, full: g.page == 'full' });
    this.found = false; const tree = await this.scan(); if (tree) { this.found = true; for (const g of tree) { if (inside.has(g.root)) continue; const l = by.has(g.root) ? [by.get(g.root)] : [...by].filter(([k, o]) => !o.scan && k.startsWith(g.root + '/')).map(([, o]) => o); /* some start from a page further in */ for (const o of l) { o.size = g.size || o.size; o.real = true; } if (!l.length) by.set(g.root, g); } if (!tree.part) for (const [k, g] of by) if (!g.real && !g.scan) by.delete(k); }
    this.c = this.short([...by.values()].filter(g => !/^https?:/i.test(g.path)).sort((a, b) => a.title.localeCompare(b.title))); this.olds = this.c.filter(g => g.re && this.c.some(x => x.id == g.re)); this.c = this.c.filter(g => !this.olds.includes(g)); for (const o of this.olds) { const n = this.c.find(x => x.id == o.re); n.also = o.short; o.short = o.short.slice(0, 5) + 'OLD'; o.title += ' (original)'; } // a game that has been made again steps back, and its name starts the newer one
    this.named = this.name(); return this.c;
  }
  // ask GitHub what files the repo has right now
  async scan() {
    if (!this.repo) return null; const key = 'tree.' + this.repo, old = store.get(key); let t = old?.t, part = !!old?.part; if (!old || Date.now() - old.at > TTL) try { const r = await fetch(`https://api.github.com/repos/${this.repo}/git/trees/HEAD?recursive=1`, { headers: old?.tag ? { 'If-None-Match': old.tag } : {}, signal: AbortSignal.timeout(6000) }); if (r.status == 304) store.set(key, { ...old, at: Date.now() }); else if (r.ok) { const j = await r.json(); part = !!j.truncated; t = part ? await this.folders() : this.roots(j.tree); store.set(key, { at: Date.now(), tag: r.headers.get('etag'), t, part }); } } catch { /* offline: use what we knew */ } return t ? Object.assign([...t], { part }) : null;
  }
  // GitHub stops listing every file once a repo has too many. Then look at the folder names, and add the ones games.json doesn't have.
  async folders() {
    const known = this.listed || [], j = await (await fetch(`https://api.github.com/repos/${this.repo}/git/trees/HEAD:games`, { signal: AbortSignal.timeout(6000) })).json(), l = (j.tree || []).filter(f => f.type == 'tree' && !known.some(p => p.startsWith(`games/${f.path}/`))).map(f => f.path);
    return (await Promise.all(l.map(async n => { try { const r = await fetch(`games/${n}/index.html`, { method: 'HEAD' }); return r.ok && { id: n, root: 'games/' + n, title: nice(n), line: '', path: `games/${n}/index.html`, size: 0, scan: true }; } catch { return null; } }))).filter(Boolean);
  }
  roots(tree) {
    const blobs = tree.filter(f => f.type == 'blob' && !SKIP.test(f.path)), roots = blobs.filter(f => /\/index\.html$/i.test(f.path)).map(f => f.path.slice(0, -11)).sort((a, b) => a.length - b.length), keep = []; for (const r of roots) if (!keep.some(k => r.startsWith(k + '/'))) keep.push(r);
    const out = keep.map(r => ({ id: r.split('/').pop(), root: r, title: nice(r.split('/').pop()), line: '', path: r + '/index.html', size: 0, scan: true })); for (const f of blobs) { const g = out.find(g => f.path.startsWith(g.root + '/')); if (g) g.size += f.size || 0; else if (/^(games\/)?[^/]+\.html$/i.test(f.path) && !/^(index|404)\.html$/i.test(f.path)) out.push({ id: f.path.split('/').pop().slice(0, -5), root: f.path, title: nice(f.path.split('/').pop().slice(0, -5)), line: '', path: f.path, size: f.size || 0, scan: true }); } return out;
  }
  // games nobody described: read the title off their own page
  async name() { const need = this.c.filter(g => g.scan && !g.line); await Promise.all(need.slice(0, 60).map(async g => { try { const k = 'page.' + g.path, was = store.get(k); let m = was; if (!was || was.size != g.size) { const h = new DOMParser().parseFromString(await (await fetch(g.path)).text(), 'text/html'); m = { size: g.size, title: h.title.trim().slice(0, 60), line: (h.querySelector('meta[name=description]')?.content || h.querySelector('meta[name="claude:search"]')?.content || '').split(/(?<=[.!?])\s/)[0].slice(0, 160) }; store.set(k, m); } if (m.title) g.title = m.title; g.line = m.line; } catch { /* keep the folder name */ } })); this.c.sort((a, b) => a.title.localeCompare(b.title)); this.onName?.(); }
  // drive D: the library, looked up only when somebody wants it
  async library() { if (this.d) return this.d; try { const j = await (await fetch(LIBRARY + 'games.json', { signal: AbortSignal.timeout(12000) })).json(); this.d = this.short(j.games.filter(g => g.path && !/^https?:/i.test(g.path)).map(g => ({ id: g.id, title: g.title, line: g.readme || g.tagline || '', path: LIBRARY + g.path, date: g.added, app: (g.kind || (g.action ? 'app' : 'game')) == 'app', far: true })).sort((a, b) => a.title.localeCompare(b.title))); } catch { return null; } return this.d; }
  // what somebody typed to the game they meant
  find(s, list) { const l = list || this.c, g = this.seek(s, l) || (l == this.c ? this.seek(s, this.olds) : null); if (g || list) return g; const q = squash(s.replace(/\.(exe|com|bat)$/i, '')); return this.tucked?.find(p => squash(p.short) == q || squash(p.id) == q || squash(p.title) == q) || null; }
  seek(s, list) { const q = squash(s.replace(/\.(exe|com|bat)$/i, '')); if (!q || !list) return null; return list.find(g => g.also && g.also.toLowerCase() == s.toLowerCase().replace(/\.exe$/, '')) || list.find(g => g.short.toLowerCase() == s.toLowerCase().replace(/\.exe$/, '') || squash(g.id) == q || squash(g.title) == q) || (q.length > 2 ? (l => l.length == 1 ? l[0] : (l = l.filter(g => !g.app)).length == 1 ? l[0] : null)(list.filter(g => squash(g.id).startsWith(q) || squash(g.title).startsWith(q) || squash(g.title.replace(/^(the|a) /i, '')).startsWith(q))) : null); }
}
const nice = s => s.replace(/[-_]+/g, ' ').replace(/\b[a-z]/g, c => c.toUpperCase());
