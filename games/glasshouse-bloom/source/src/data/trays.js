// One hundred seed trays: short tests with their own rules. Produced by Jack Orville Rose Jr
// goal: clear (finish the waves), bloom (N blooms), survive (seconds), boss. gold/silver are the marks to beat.
const S = [
  ['Quick Shoots', 'Clear the tray before the shade reaches it.', { goal: 'clear', by: 'time' }, ['Doorstep', 'Windowsill', 'Two at Once', 'Cold Frame', 'Pinch Out', 'Hardening Off', 'Leggy', 'Side Shoots', 'Bolted', 'Runaway']],
  ['Dry Spell', 'The tank is small. Every drop counts.', { goal: 'clear', by: 'water', ammo: 1 }, ['Drip', 'Half a Can', 'Hosepipe Ban', 'Cracked Clay', 'Dew Point', 'Low Butt', 'Thirsty Work', 'Sip', 'Dust Bowl', 'Last Cupful']],
  ['Full Bloom', 'Only blooms count. Make them burst.', { goal: 'bloom', by: 'time', pods: 22 }, ['First Petals', 'Bouquet', 'Hedge Fund', 'Buttonhole', 'Chain of Daisies', 'Overcrowded', 'Potpourri', 'Flower Show', 'Domino Border', 'The Big Bouquet']],
  ['By Moonlight', 'The lamps are out. Listen as well as look.', { goal: 'clear', by: 'time', dark: 1 }, ['Dusk', 'Owl Hour', 'Glow Worm', 'New Moon', 'Candle End', 'Blackout Blind', 'Night Scented', 'Star Cluster', 'Eclipse', 'Three in the Morning']],
  ['Heatwave', 'Everything grows half as fast again.', { goal: 'clear', by: 'time', fast: 1.45 }, ['Warm Front', 'Shimmer', 'Greenhouse Effect', 'Sunstroke', 'Rocket', 'Scorch', 'Tropic', 'Fever Few', 'Red Line', 'Boiling Point']],
  ['Prize Pot', 'One mushroom. One bite and it is over.', { goal: 'clear', by: 'time', guard: 1 }, ['Bodyguard', 'Velvet Rope', 'Escort', 'Glass Case', 'Close Call', 'Royal Visit', 'White Gloves', 'Night Watch', 'Safe Hands', 'Crown Jewel']],
  ['Hands Off', 'No water at all. Fly and stay alive.', { goal: 'survive', by: 'time', nofire: 1 }, ['Tiptoe', 'Sidestep', 'Pollen Count', 'Wasp Picnic', 'Rush Hour', 'Needlework', 'Thread the Trellis', 'Cloudburst', 'Hailstorm', 'Untouchable']],
  ['Giant Veg', 'Everything is huge, and so are you.', { goal: 'clear', by: 'time', big: 1.5 }, ['Marrow', 'Pumpkin Class', 'Two-Man Leek', 'Forklift', 'Beanstalk', 'Heavy Cropper', 'Record Turnip', 'Wide Load', 'Triffling Matter', 'Best in Show']],
  ['One Hit', 'Any touch ends it. So does any miss of nerve.', { goal: 'clear', by: 'score', onehit: 1 }, ['Eggshell', 'Porcelain', 'Dandelion Clock', 'Soap Bubble', 'House of Cards', 'Thin Ice', 'Spun Sugar', 'Fuse Wire', 'Hair Trigger', 'Glass Slipper']],
  ['Show Bench', 'The big ones, with a twist each.', { goal: 'boss', by: 'time' }, ['Bindweed in a Hurry', 'Grafter Twice Over', 'Lid, No Lid', 'Fiddlehead by Night', 'Sisters, One Heart', 'Ghost in the Dark', 'Boiler on Full', 'Rot King, One Hit', 'Pruner Unhinged', 'Old Tangle, Thirsty']],
];
const BOSS = ['bindweed', 'grafter', 'oldlid', 'fiddlehead', 'slippers', 'ghost', 'boilerroot', 'rotking', 'pruner', 'tangle'];
const POOL = [['thistle', 'burr'], ['beetle', 'lantern', 'moth'], ['moth', 'snap', 'weevil'], ['puff', 'drill', 'pitcher'], ['lantern', 'puff', 'snap', 'moth', 'drill']];
export const TRAYS = S.flatMap(([set, rule, r, names], si) => names.map((n, i) => {
  const zone = si === 9 ? [0, 0, 1, 1, 2, 2, 3, 3, 4, 4][i] : (i + si) % 5, lv = i + 1, types = [null, 'runner', 'twin', 'bramble'], pool = POOL[zone], s = [];
  if (r.goal !== 'boss' && r.goal !== 'survive') for (let w = 0; w < 1 + Math.floor(i / (r.guard ? 4 : 3)); w++) { const t = w * 7; s.push([t, 'vine', { n: 6 + lv + w * 2, side: w % 2 ? 1 : -1, type: types[(i + w + si) % (1 + Math.min(3, i >> 1))] || undefined }], [t + 3, pool[(i + w) % pool.length], { n: 2 + (lv >> 2) + (pool[(i + w) % pool.length] === 'thistle' ? 6 : 0), form: ['wave', 'vee', 'line', 'snake'][(i + w) % 4], x: ((i * 5 + w * 3) % 9) - 4 }]); }
  const o = { id: si * 10 + i, set, si, n, rule, ...r, zone, s, pods: r.pods || 6 + (i * 3) % 9, seed: 100 + si * 10 + i, lens: zone === 0 && i > 3, wind: zone === 4 && i > 2, basket: zone === 2 ? 1 + (i >> 2) : 0, valve: zone === 3 && i > 3, frond: zone === 1 && i > 3 };
  const len = s.length ? Math.max(...s.map(a => a[0])) : 0;
  if (r.goal === 'boss') { o.boss = BOSS[i]; o.dark = [3, 5].includes(i); o.onehit = i === 7; o.fast = [0, 6, 8].includes(i) ? 1.35 : 1; o.twist = i; o.gold = [34, 18, 18, 36, 28, 56, 32, 42, 52, 64][i]; o.silver = Math.round(o.gold * 1.7); }
  else if (r.goal === 'bloom') { o.need = 10 + i * 4; o.gold = 18 + i * 4; o.silver = 32 + i * 6; }
  else if (r.goal === 'survive') { o.need = 25 + i * 4; o.gold = 0; o.silver = 1; }           // hits taken
  else if (r.by === 'water') { o.ammo = 90 + lv * 24; o.gold = Math.round(o.ammo * .4); o.silver = Math.round(o.ammo * .18); } // water left
  else if (r.by === 'score') { o.gold = 3500 + i * 1100; o.silver = 2000 + i * 650; }
  else { o.gold = len + 11 + i * .9; o.silver = len + 22 + i * 1.3; }
  return o;
}));
export const trayMark = (t, r) => !r ? 0 : t.by === 'water' || t.by === 'score' ? (r.v >= t.gold ? 3 : r.v >= t.silver ? 2 : 1) : (r.v <= t.gold ? 3 : r.v <= t.silver ? 2 : 1);
