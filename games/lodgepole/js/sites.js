// Where things are in the valley. Data only: the ground, the woods and the map all read this.
// clr: no trees inside; gr: no grass inside; flat: ground levelled inside; r: how close counts as finding it
export const SITES = [
  { id: 'dam', n: 'Beaver dam', creek: 300, clr: 13, gr: 0, r: 20 },
  { id: 'canoe', n: 'Old canoe', shore: 1.72, clr: 5, gr: 2.2, r: 11 },
  { id: 'hut', n: 'Trapper’s cabin', x: -262, z: 150, rot: .6, clr: 8, gr: 4.2, flat: 5.5, r: 15 },
  { id: 'camp', n: 'Elk camp', x: -8, z: -300, rot: 2.2, clr: 9, gr: 4.5, flat: 6, r: 16 },
  { id: 'plane', n: 'Lost plane', x: 296, z: 268, rot: -.7, clr: 12, gr: 3, flat: 7, r: 24 },
  { id: 'lookout', n: 'Fire lookout', x: 436, z: 118, rot: .5, clr: 24, gr: 4.5, flat: 6, r: 20 },
  { id: 'spring', n: 'Hot spring', x: 300, z: -70, rot: 0, clr: 9, gr: 5.2, flat: 6, r: 15, pool: 3.1 },
  { id: 'falls', n: 'The falls', creek: 64, clr: 10, gr: 0, r: 26 },
  { id: 'mine', n: 'Old mine', x: -372, z: -322, rot: 0, clr: 8, gr: 5, flat: 5, r: 16 },
  { id: 'snag', n: 'Lightning tree', x: -64, z: -172, rot: 1, clr: 6, gr: 1.8, r: 15 },
  { id: 'den', n: 'Bear den', x: -404, z: -214, rot: 0, clr: 7, gr: 4, flat: 4, r: 14 },
  { id: 'antlers', n: 'Antler ground', x: 72, z: -236, rot: 0, clr: 9, gr: 6, r: 13 },
  { id: 'grave', n: 'A good dog', x: 122, z: 152, rot: 2.6, clr: 7, gr: 1.4, r: 10 },
  { id: 'cairn', n: 'Survey cairn', x: 150, z: 262, rot: 0, clr: 8, gr: 1.6, r: 12 },
  { id: 'truck', n: 'The truck', x: 462, z: 26, rot: 1.9, clr: 8, gr: 3.4, flat: 5, r: 18 },
  { id: 'donkey', n: 'Steam donkey', x: -176, z: 300, rot: .4, clr: 9, gr: 4, flat: 5, r: 17 },
  { id: 'glass', n: 'Black glass hill', x: -430, z: 72, rot: 0, clr: 9, gr: 3, r: 14 },
  { id: 'blind', n: 'Duck blind', shore: 2.72, clr: 7, gr: 2.4, r: 12 },
  // the bigger country: a dead town, a drowned wood, a burn, a gorge with somebody living behind it, and a radio on the north ridge
  { id: 'harrow', n: 'Harrow', x: 238, z: 46, rot: .5, clr: 40, gr: 0, flat: 32, blend: 24, r: 36, ext: 42, far: 260 },
  { id: 'bog', n: 'The drowned wood', x: -206, z: -190, rot: 0, clr: 38, gr: 0, r: 34, ext: 40, far: 230 },
  { id: 'burn', n: 'The burn', x: 372, z: -176, rot: .3, clr: 56, gr: 0, r: 46, ext: 58, far: 260 },
  { id: 'bridge', n: 'The rope bridge', x: -152, z: 377, rot: 0, clr: 15, gr: 0, r: 26, ext: 30, far: 260 },
  { id: 'tube', n: 'Lava tube', x: -304, z: 351, rot: 0, clr: 4, gr: 0, r: 15 },
  { id: 'back', n: 'The back door', x: -318, z: 452, rot: 2.4, clr: 8, gr: 4, flat: 4, r: 13 },
  { id: 'hollow', n: 'The Hollow', x: -214, z: 452, rot: 2.9, clr: 27, gr: 15, flat: 17, blend: 10, r: 30, ext: 30, far: 220 },
  { id: 'radio', n: 'Station 9', x: -398, z: -468, rot: .7, clr: 26, gr: 7, flat: 13, blend: 12, r: 28, ext: 24, far: 700 }];
// the gorge: a crack in the south country, cut after everything else
export const GORGE = [[-540, 296], [-470, 306], [-400, 326], [-340, 344], [-300, 350], [-240, 358], [-190, 366], [-152, 377], [-110, 396], [-74, 422], [-44, 464], [-26, 540]];
export function gorge(x, z) { // [distance to the middle, how far along]
  if (z < 270 || x > 30) return null; let b = 1e9, bt = 0; for (let i = 0; i < GORGE.length - 1; i++) { const [ax, az] = GORGE[i], [bx, bz] = GORGE[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < b) { b = d; bt = i + t; } } return b < 40 ? [b, bt] : null; }
// buildings in Harrow: x, z, width across the street, length along it, wall height, which side the door is on, kind
export const TOWN = [[-11, -11, 8, 8, 3.1, 1, 'store'], [-10.4, 0, 6.4, 6, 2.8, 1, 'assay'], [-11, 13, 7, 8, 2.7, 1, 'fallen'], [11.2, -9.5, 8, 11, 5.4, -1, 'hotel'], [10.4, 4, 6.5, 7, 2.9, -1, 'smithy'], [10.8, 15, 6.5, 6.5, 2.7, -1, 'house'], [0, -29, 7, 12, 3.8, 0, 'church']];
export const site = id => SITES.find(s => s.id === id);
