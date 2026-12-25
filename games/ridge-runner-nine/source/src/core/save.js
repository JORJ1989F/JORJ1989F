// Saves: three pilot files, an autosave, settings and score tables. On Windows they live in
// %APPDATA%\RidgeRunnerNine (written by the app shell with a backup copy). In a browser they use local storage.
// Produced by Jack Orville Rose Jr
import { SAVE_VERSION } from '../data/tuning.js';
const native = typeof window !== 'undefined' ? window.rr9native : null, mem = {};
export const isApp = !!native;
export async function loadFile(name) {
  try { if (native) return migrate(await native.load(name)); const s = localStorage.getItem('rr9_' + name); return s ? migrate(JSON.parse(s)) : null; } catch (e) { return mem[name] || null; }
}
export async function saveFile(name, data) {
  data.v = SAVE_VERSION; data.saved = Date.now(); mem[name] = data;
  try { if (native) return await native.save(name, data); localStorage.setItem('rr9_' + name, JSON.stringify(data)); return true; } catch (e) { return false; }
}
export async function eraseFile(name) { delete mem[name]; try { if (native) return await native.erase(name); localStorage.removeItem('rr9_' + name); } catch (e) { } }
function migrate(d) { if (!d) return null; if (!d.v) d.v = 1; /* future versions update old saves here */ return d; }
export const appApi = native;
