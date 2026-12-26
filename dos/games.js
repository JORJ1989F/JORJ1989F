// JORJ-DOS: finds the games. They live in the repos named under "shelves" in games.json (JORJ1989F01 and up), so that no
// repo is over 1 GB. Any folder in a shelf's games/ with an index.html is a game, so a new one shows up in HELP by itself
// a few minutes after it is pushed. games.json can add a title and a line about it, but nothing has to be listed there.
// A line with "kind": "app" goes in the APPS list, and one with "page": "full" opens as a page of its own.
// Produced by Jack Orville Rose Jr
const HELPERS = /^(shared|.*-shared|twirl-engine|practice-deck|[_.].*)$/i, squash = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const HOME = 'JORJ1989F/JORJ1989F', TTL = 9e5;
export const LIBRARY = new URL('library/', document.baseURI).href; // drive D reads the library's own list
try { for (const k of Object.keys(localStorage)) if (k.startsWith('jorj-dos.tree.')) localStorage.removeItem(k); } catch { /* storage is off */ }
const store = { get(k) { try { return JSON.parse(localStorage.getItem('jorj-dos.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('jorj-dos.' + k, JSON.stringify(v)); } catch { /* no room */ } } };
// which repo this page came from
export function repo() { const q = new URLSearchParams(location.search).get('repo'); if (q && /^[\w.-]+\/[\w.-]+$/.test(q)) return q; const m = location.hostname.match(/^([\w-]+)\.github\.io$/i); if (m) { const p = location.pathname.split('/')[1]; return m[1].toUpperCase() + '/' + (p && !p.includes('.') ? p : location.hostname); } return null; }
export class Games {
  constructor() { this.c = []; this.d = null; this.repo = repo(); this.home = this.repo || HOME; }
  // DOS names are eight letters. Two that come out the same get a number.
  short(list) { const used = new Set(); for (const g of list) { let s = squash(g.name || g.id).toUpperCase().slice(0, 8) || 'GAME'; if (used.has(s)) { let i = 1; while (used.has(s.slice(0, 7 - ('' + i).length) + '~' + i)) i++; s = s.slice(0, 7 - ('' + i).length) + '~' + i; } used.add(s); g.short = s; } return list; }
  async load() {
    let listed = [], shelves = []; try { const j = await (await fetch('games.json', { cache: 'no-cache' })).json(); listed = j.games || []; shelves = j.shelves || []; } catch { /* the scan still finds them */ }
    const by = new Map(); for (const g of listed) if (g.path) by.set(g.path.replace(/\/?index\.html$/i, ''), { id: g.id || g.path, title: g.title || g.id, line: g.readme || g.tagline || '', path: g.path, size: g.size, date: g.added, name: g.name, app: g.kind == 'app', full: g.page == 'full' });
    this.found = false; await Promise.all(shelves.map(async s => {
      const names = await this.scan(s); if (!names) return; this.found = true; const at = `../${s}/games/`, known = new Set([...by.keys()].filter(k => k.startsWith(at)).map(k => k.slice(at.length).split('/')[0]));
      for (const k of [...by.keys()]) if (k.startsWith(at) && !names.includes(k.slice(at.length).split('/')[0])) by.delete(k); // taken out of its repo
      await Promise.all(names.filter(n => !known.has(n) && !HELPERS.test(n)).map(async n => { try { if ((await fetch(`${at}${n}/index.html`, { method: 'HEAD' })).ok) by.set(at + n, { id: n, root: at + n, title: nice(n), line: '', path: `${at}${n}/index.html`, size: 0, scan: true }); } catch { /* not up yet */ } }));
    }));
    this.c = this.short([...by.values()].filter(g => !/^https?:/i.test(g.path)).sort((a, b) => a.title.localeCompare(b.title))); this.named = this.name(); return this.c;
  }
  // ask GitHub which folders a shelf has right now. It answers 60 questions an hour, so each answer is kept for a while.
  async scan(shelf) {
    if (!this.repo) return null; const key = 'shelf.' + shelf, old = store.get(key); if (old && Date.now() - old.at < TTL) return old.t;
    try { const r = await fetch(`https://api.github.com/repos/${this.repo.split('/')[0]}/${shelf}/git/trees/HEAD:games`, { signal: AbortSignal.timeout(6000) }); if (r.ok) { const t = (await r.json()).tree.filter(f => f.type == 'tree').map(f => f.path); store.set(key, { at: Date.now(), t }); return t; } } catch { /* offline: use what we knew */ } return old?.t || null;
  }
  // games nobody described: read the title off their own page
  async name() { const need = this.c.filter(g => g.scan && !g.line); await Promise.all(need.slice(0, 60).map(async g => { try { const k = 'page.' + g.path, was = store.get(k); let m = was; if (!was || was.size != g.size) { const h = new DOMParser().parseFromString(await (await fetch(g.path)).text(), 'text/html'); m = { size: g.size, title: h.title.trim().slice(0, 60), line: (h.querySelector('meta[name=description]')?.content || h.querySelector('meta[name="claude:search"]')?.content || '').split(/(?<=[.!?])\s/)[0].slice(0, 160) }; store.set(k, m); } if (m.title) g.title = m.title; g.line = m.line; } catch { /* keep the folder name */ } })); this.c.sort((a, b) => a.title.localeCompare(b.title)); this.onName?.(); }
  // drive D: the library, looked up only when somebody wants it
  async library() { if (this.d) return this.d; try { const j = await (await fetch(LIBRARY + 'games.json', { signal: AbortSignal.timeout(12000) })).json(); this.d = this.short(j.games.filter(g => g.path && !/^https?:/i.test(g.path)).map(g => ({ id: g.id, title: g.title, line: g.readme || g.tagline || '', path: new URL(g.path, LIBRARY).href, date: g.added, app: (g.kind || (g.action ? 'app' : 'game')) == 'app', far: true })).sort((a, b) => a.title.localeCompare(b.title))); } catch { return null; } return this.d; }
  // what somebody typed to the game they meant
  find(s, list = this.c) { const q = squash(s.replace(/\.(exe|com|bat)$/i, '')); if (!q || !list) return null; return list.find(g => g.short.toLowerCase() == s.toLowerCase().replace(/\.exe$/, '') || squash(g.id) == q || squash(g.title) == q) || (q.length > 2 ? (l => l.length == 1 ? l[0] : (l = l.filter(g => !g.app)).length == 1 ? l[0] : null)(list.filter(g => squash(g.id).startsWith(q) || squash(g.title).startsWith(q) || squash(g.title.replace(/^(the|a) /i, '')).startsWith(q))) : null); }
}
const nice = s => s.replace(/[-_]+/g, ' ').replace(/\b[a-z]/g, c => c.toUpperCase());
