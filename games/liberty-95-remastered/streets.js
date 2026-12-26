// The living street of Liberty '95 Remastered: weight, crashes, drivers, walkers and police, on Charleston's own map.
// Produced by Jack Orville Rose Jr.
import { liven, sound } from '../shared/streetlife/remaster.js';
import { patch } from '../shared/city/js/core.js';
import { carInfo } from '../shared/city/js/cars.js';
import { state, hooks, route, trafficSignal, targets, street, ROWS, BRIDGES, ELK, W, H } from './rules.js';
import { BLOCKS } from './land.js';
const S = .25, xs = Array.from({ length: 11 }, (_, i) => 8 + i * 48), zs = ROWS.map(j => 8 + j * 48), X1 = W * S, Z1 = H * S, near = v => 8 + 48 * Math.round((v - 8) / 48), blocks = new Set(BLOCKS.map(q => q.join())), half = { '8,2': [14.8, 10.6], '4,5': [15.6, 8.4], '9,1': [15.6, 8.4], '2,1': [10.4, 10.4], '5,2': [10.2, 10.9] };
/** buildings, water and the edge of the map */
function block(x, z, p) {
  if (x < .7 + p || z < .7 + p || x > X1 - .7 - p || z > Z1 - .7 - p) return true; if (z > 168 - p && z < 232 + p) return !(BRIDGES.includes(Math.round((x - 8) / 48)) && Math.abs(x - near(x)) < 8.3 - p); if (z >= 160 && z <= 240) return false;
  if (z < 160 && x > 304 && x < 336) { const j = Math.round((z - 8) / 48); if (z < 16) return x > 304.2 - p && x < 335.8 + p; if (x < 310 - p || x > 330 + p) return false; return !(j > 0 && Math.abs(z - near(z)) < 8.3 - p); }
  const i = Math.floor((x - 8) / 48), j = Math.floor((z - 8) / 48), k = i + ',' + j; if (!blocks.has(k)) return false; const [a, b] = half[k] || [8.6, 8.6]; return Math.abs(x - 32 - i * 48) < a + p && Math.abs(z - 32 - j * 48) < b + p;
}
const ground = (x, z) => { const u = Math.abs(x - near(x)) <= 8, j = Math.round((z - 8) / 48), v = Math.abs(z - near(z)) <= 8 && j !== 4; return u && (z < 160 || z > 240 || BRIDGES.includes(Math.round((x - 8) / 48))) || v ? 0 : .15; };
export async function streets({ E, spill, fx, traffic, city, dark, low, each, soundOn }) {
  const st = await liven({ E, S, state, hooks, rules: street, spill, fx, traffic, city, dark, patch, spec: carInfo, small: low, xs, zs, light: (i, j) => trafficSignal(i, ROWS[j]), solid: (x, z) => block(x, z, 0), solidP: (x, z) => block(x, z, .25), ground, pass: (x, z) => !block(x, z, 0), route: (a, b) => route(a, b, true), line: (p, t) => route(p, t), me: 'vin', post: 'f08', each, tough: () => state.taxi || state.demo ? 0 : .4, kinds: ['saloon', 'hatch', 'estate', 'saloon', 'van', 'pickup', 'kei', 'saloon', 'pickup', 'estate'], colors: ['#bd6150', '#d4ae59', '#537f88', '#7d5c78', '#d2d0b4', '#2f4a5a', '#7a2a24', '#e4e2da', '#30332f'] });
  sound.on = soundOn(); return st;
}
/** who is waiting for you at the kerb */
export const waiting = () => !state.started ? null : state.taxi ? (state.taxi.phase === 'pickup' ? state.taxi.from : null) : targets()[0];
export { sound };
