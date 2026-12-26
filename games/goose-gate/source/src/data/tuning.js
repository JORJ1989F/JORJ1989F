// Goose Gate. Produced by Jack Orville Rose Jr. Every number the rules use.
export const T = {
  step: 1 / 120, hop: .12, buffer: .16, cols: 5, body: .30, reach: .30, touch: .5, edge: 6.05,
  knock: .62, dizzy: .42, safeAfter: .45, swept: .95, soak: 1.0, soakBack: 3.0, slide: .10,
  matchTime: 136, rushAt: 30, rushMul: 1.15, tieMax: 40, tieMul: 1.22, roundMul: 1.06,
  nerve: 5, gold: 6.0, goldRamp: .22, bell: 2.6, shoveGuard: 1.1,
  near: { out: .34, in: .20, pts: 50 }, cross: 500, chainMax: 9, bump: [100, 200, 400, 800, 1600], turnip: 200, duck: 1000, item: 250, shove: 25, extraLife: 10000
};
// len along the lane in cells. solid: what it is made to look like on the sound side
export const CARS = {
  quad: { len: 1.25, snd: 'small', name: 'Quad bike' }, tractor: { len: 1.9, snd: 'tractor', name: 'Tractor' }, wagon: { len: 4.3, snd: 'tractor', name: 'Hay wagon' }, float: { len: 2.1, snd: 'hum', name: 'Milk float' },
  hatch: { len: 1.8, snd: 'car', name: 'Hatchback' }, van: { len: 2.3, snd: 'car', name: 'Bakery van' }, bus: { len: 4.6, snd: 'truck', name: 'Country bus' },
  taxi: { len: 1.9, snd: 'car', name: 'Taxi' }, camper: { len: 2.6, snd: 'car', name: 'Camper' }, scooter: { len: 1.1, snd: 'small', name: 'Scooter' },
  lorry: { len: 5.3, snd: 'truck', name: 'Lorry' }, gritter: { len: 3.0, snd: 'truck', name: 'Gritter' }, coupe: { len: 2.0, snd: 'fast', name: 'Night coupe' },
  forklift: { len: 1.5, snd: 'hum', name: 'Forklift' }, veg: { len: 2.8, snd: 'truck', name: 'Vegetable truck' }, tug: { len: 1.5, snd: 'hum', name: 'Market tug' }, cart: { len: 1.4, snd: 'cart', name: 'Market cart' },
  harvester: { len: 4.6, h: 3, snd: 'truck', giant: 1, name: 'Harvester' }, surge: { len: 5.5, h: 3, snd: 'water', giant: 1, name: 'Flood wave' }, house: { len: 7.5, h: 2, snd: 'truck', giant: 1, name: 'Wide load' }, plough: { len: 5.2, h: 3, snd: 'truck', giant: 1, name: 'Snowplough' }, goose: { len: 6.4, h: 3, snd: 'truck', giant: 1, name: 'Parade float' }
};
export const RAFTS = { pallet: { len: 2.1 }, bale: { len: 1.5, soggy: 1 }, barrel: { len: 1.9, roll: 1 }, rowboat: { len: 2.8 }, roof: { len: 2.5 }, door: { len: 1.9 } };
// what each level of difficulty changes. brutal changes how traffic behaves, not only its speed
export const DIFF = {
  easy: { name: 'Easy', speed: .76, back: 'median', think: 1.75, slip: .10, margin: .30, forgive: .10, note: 'Slower roads. The other goose dawdles.' },
  normal: { name: 'Normal', speed: .92, back: 'median', think: .74, slip: .07, margin: .24, forgive: .05, note: 'The race as it was meant to be.' },
  hard: { name: 'Hard', speed: 1.04, back: 'verge', think: .36, slip: .045, margin: .18, forgive: 0, note: 'A knock sends you all the way back.' },
  brutal: { name: 'Brutal', speed: 1.08, back: 'verge', think: .17, slip: .02, margin: .14, forgive: 0, note: 'Lanes turn round, sleepers wake early, and the other goose shoves.' }
};
