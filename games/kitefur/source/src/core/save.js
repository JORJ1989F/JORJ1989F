const KEY = 'kitefur-1'; let mem = {};
export const load = () => { try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { } mem.maps ??= {}; mem.set ??= {}; mem.kite ??= 0; return mem; };
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { } };
