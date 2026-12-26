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
  { id: 'blind', n: 'Duck blind', shore: 2.72, clr: 7, gr: 2.4, r: 12 }];
export const site = id => SITES.find(s => s.id === id);
