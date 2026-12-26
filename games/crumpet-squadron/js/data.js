// Crumpet Squadron. Produced by Jack Orville Rose Jr. Words and numbers: pilots, planes, rivals, maps, the 96 missions.

export const PILOTS = [
  { id: 'barnaby', name: 'Barnaby Biscuit', line: 'A bear of very steady nerves. Grins through everything, including hedges.' },
  { id: 'dot', name: 'Dot Dashwood', line: 'A spotty dog. Navigates by smell. Has never been lost near a bakery.' },
  { id: 'pemberton', name: 'Professor Pemberton', line: 'An owl. Has flown since before it was invented.' },
  { id: 'sparks', name: 'Sparks Okoro', line: 'A hedgehog. Built the engine, so knows which bits to ignore.' },
];

// spd: cruise, turn: rad/s, hp, bombs, dmg: per bullet
export const PLANES = [
  { id: 'teacake', name: 'Teacake', price: 0, line: 'Honest little biplane. Does everything quite well.', spd: 37, turn: 2.35, hp: 100, bombs: 8, dmg: 5 },
  { id: 'meringue', name: 'Meringue', price: 900, line: 'Three wings and no weight. Turns inside its own scarf.', spd: 34, turn: 3.05, hp: 80, bombs: 6, dmg: 5 },
  { id: 'shortbread', name: 'Shortbread', price: 1600, line: 'Baked hard. Slow to turn, slower to fall apart.', spd: 35, turn: 1.95, hp: 175, bombs: 12, dmg: 6 },
  { id: 'gingersnap', name: 'Gingersnap', price: 2600, line: 'One wing, one gear, no manners. The fastest thing in the shed.', spd: 47, turn: 2.45, hp: 90, bombs: 6, dmg: 6 },
  { id: 'macaroon', name: 'Macaroon', price: 3400, line: 'One round wing with a gap for the pilot. Three guns, spread like jam.', spd: 39, turn: 2.75, hp: 105, bombs: 8, dmg: 3.4, spread: 1 },
  { id: 'battenberg', name: 'Battenberg', price: 4200, line: 'Two engines, chequered all over, and a gunner called Nigel in the back.', spd: 36, turn: 1.85, hp: 165, bombs: 18, dmg: 7, tail: 1 },
  { id: 'trifle', name: 'Trifle', price: 5200, line: 'Four wings, piled up. Turns so tightly it can read its own tail.', spd: 36, turn: 3.6, hp: 95, bombs: 8, dmg: 6 },
  { id: 'eclair', name: 'Eclair', price: 6400, line: 'Long, thin and glazed. Arrives before the noise does.', spd: 55, turn: 2.35, hp: 100, bombs: 6, dmg: 7.5 },
  { id: 'whirl', name: 'Viennese Whirl', price: 8000, line: 'Built back to front. Fires a rocket every second, on purpose.', spd: 43, turn: 2.7, hp: 125, bombs: 10, dmg: 6, rocket: 1 },
  { id: 'croquembouche', name: 'Croquembouche', price: 11000, line: 'Three engines, two gunners and bombs the size of a sofa.', spd: 40, turn: 2.05, hp: 250, bombs: 24, dmg: 8, tail: 1, big: 1 },
];
export const UPGRADES = [
  { id: 'engine', name: 'Engine', line: 'More speed and better climbing', cost: [250, 600, 1200] },
  { id: 'guns', name: 'Guns', line: 'Each bullet hits harder', cost: [300, 700, 1400] },
  { id: 'cooling', name: 'Cooling', line: 'Guns stay cool for longer', cost: [200, 450, 900] },
  { id: 'padding', name: 'Padding', line: 'Takes more knocks', cost: [250, 600, 1200] },
  { id: 'rack', name: 'Bomb rack', line: 'Two more bombs each time', cost: [250, 500, 1000] },
];
export const PAINTS = [
  { id: 'marrow', name: 'Marrow', a: 0x4f6b35, b: 0xe6d9b0, c: 0xb33a2c }, { id: 'custard', name: 'Custard', a: 0xe5ad2f, b: 0xf3e7c4, c: 0x2a4f7a },
  { id: 'bluebell', name: 'Bluebell', a: 0x34599a, b: 0xe9e2cc, c: 0xe0a02a }, { id: 'beetroot', name: 'Beetroot', a: 0x8d2543, b: 0xecdcc4, c: 0x2c3136 },
  { id: 'mint', name: 'Mint', a: 0x68b093, b: 0xf4eedc, c: 0x8a4a2a }, { id: 'liquorice', name: 'Liquorice', a: 0x2a2c30, b: 0xd9cfb8, c: 0xe2b23a },
  { id: 'plum', name: 'Plum', a: 0x5c3a72, b: 0xeee0cc, c: 0xe9c23f }, { id: 'marmalade', name: 'Marmalade', a: 0xd9692a, b: 0xf2e4c8, c: 0x23424e },
];

export const RIVALS = [
  { id: 'pip', map: 'meadow', name: 'Pip Squeaker', short: 'Pip Squeaker', title: 'The Nervous Wreck', plane: 'dart', a: 0x9b3a42, b: 0xe8d5b0, c: 0x7ac070, hp: 190, turn: 1.75, spd: 36, trick: 'smoke',
    line: 'A mouse. Learned to fly by accident and has been too frightened to land since.', boast: 'P-please go away. I have a t-terrible cold.', beaten: 'Oh, thank goodness. Can I go home?' },
  { id: 'hilda', map: 'mudlark', name: 'Dame Hilda Thunderclap', short: 'Dame Hilda', title: 'The Weather Witch', plane: 'storm', a: 0x54408c, b: 0xd8d4e6, c: 0xe8c23a, hp: 260, turn: 1.8, spd: 37, trick: 'lightning',
    line: 'A sheep who makes her own weather. It is never nice weather.', boast: 'Forecast for today: me.', beaten: 'Outlook gloomy. Very gloomy.' },
  { id: 'ditto', map: 'coast', name: 'The Ditto Twins', short: 'The Ditto Twins', title: 'Ditto and Same', plane: 'twin', a: 0x2f6a4c, b: 0xe4e0c8, c: 0xe07a2a, hp: 175, turn: 1.95, spd: 38, trick: 'twins', pair: 1,
    line: 'Two ferrets. One is the clever one. Neither will say which.', boast: 'Two against one! Two against one!', beaten: 'That was his fault. His fault!' },
  { id: 'mallow', map: 'fen', name: 'Major Marsh Mallow', short: 'Major Mallow', title: 'The Soft Option', plane: 'puff', a: 0x7f9a52, b: 0xf6e6ea, c: 0xe88aa8, hp: 380, turn: 1.6, spd: 34, trick: 'mallow',
    line: 'A frog who grows his own fog. Sticks to everything.', boast: 'Come in, come in! You will never get out again.', beaten: 'I appear to be... floating. Face down. How restful.' },
  { id: 'bruno', map: 'pass', name: 'Chef Bruno Souffle', short: 'Chef Bruno', title: 'The Flying Kitchen', plane: 'oven', a: 0xe9e4d6, b: 0xd8302c, c: 0x3a3a3c, hp: 420, turn: 1.6, spd: 34, trick: 'pies',
    line: 'A pig who cooks. His pies are light as air. He throws them anyway.', boast: 'You are late for dinner. You ARE dinner!', beaten: 'My souffle! It has fallen!' },
  { id: 'loopita', map: 'dunes', name: 'Madame Loopita Twirl', short: 'Madame Loopita', title: 'Queen of the Loop', plane: 'fan', a: 0xc02a5c, b: 0xf6e6da, c: 0xf0b93a, hp: 330, turn: 2.6, spd: 41, trick: 'spiral',
    line: 'A poodle. Has not flown in a straight line since 1909.', boast: 'Do try to keep up, darling.', beaten: 'Dizzy. For the first time. How novel.' },
  { id: 'coco', map: 'isles', name: 'Captain Coco Nutt', short: 'Captain Nutt', title: 'The Broadside', plane: 'galleon', a: 0x6a4326, b: 0xf0e2c0, c: 0x1f6a70, hp: 430, turn: 1.75, spd: 37, trick: 'cannon',
    line: 'A parrot who put wings on a pirate ship. Already had some, but never mind.', boast: 'Hand over your biscuits and nobody gets a coconut!', beaten: 'Abandon ship! Abandon... plane! Abandon the coconuts!' },
  { id: 'dusty', map: 'canyon', name: 'Dusty Rhubarb', short: 'Dusty Rhubarb', title: 'The Slow Draw', plane: 'mustang', a: 0xb06a34, b: 0xf0dcb4, c: 0x2f5f7a, hp: 440, turn: 2.05, spd: 40, trick: 'lasso',
    line: 'A mule. Fastest rope in the west. Slowest sentence, too.', boast: 'Reckon... this sky... ain\'t big enough...', beaten: 'Well... I\'ll be... right down.' },
  { id: 'frost', map: 'berg', name: 'Doctor Brr', short: 'Doctor Brr', title: 'The Cold Snap', plane: 'sleigh', a: 0x4a7ab0, b: 0xf4f8fc, c: 0x7ad0e8, hp: 460, turn: 1.95, spd: 39, trick: 'snow',
    line: 'A polar bear who invented a colder sort of cold. Keeps it in her handbag.', boast: 'You look warm. Let me see to that.', beaten: 'Oh. So that is what melting feels like.' },
  { id: 'mabel', map: 'works', name: 'Mabel Sprocket', short: 'Mabel Sprocket', title: 'The Works', plane: 'clock', a: 0x7a4a9a, b: 0xe8c890, c: 0xd87a2a, hp: 480, turn: 2.0, spd: 40, trick: 'rockets',
    line: 'A red squirrel. If it ticks, she built it. If it stops ticking, run.', boast: 'I made these this morning! Mind, they do follow you.', beaten: 'Who wound me up? WHO WOUND ME... down?' },
  { id: 'otto', map: 'capital', name: 'Baron Otto von Rumpelstrudel', short: 'Baron Otto', title: 'The Upper Crust', plane: 'baron', a: 0x25242b, b: 0x8f1e28, c: 0xe6b648, hp: 560, turn: 2.05, spd: 40, trick: 'all',
    line: 'A wolf who started a war because someone called his strudel "a bit dry".', boast: 'Say it again. Say it is dry. I DARE you.', beaten: 'Very well. It was... slightly dry.' },
  { id: 'granny', map: 'sky', name: 'Dowager Baroness Ottilie', short: 'Grandmother', title: 'The Recipe', plane: 'parlour', a: 0x5a2448, b: 0xf6ecd8, c: 0xe6b648, hp: 720, turn: 2.05, spd: 41, trick: 'parlour',
    line: 'Otto\'s grandmother, big teeth and all. It was her strudel from the start.', boast: 'Dry? DRY? Sit up straight and say that again, young crumb.', beaten: 'Hmph. A little butter, then. ONE spoonful. Tell nobody.' },
];

// h: ground along the flight line as [x, height]. line: the two front lines. rear: where enemy buildings stand
export const MAPS = {
  meadow: { name: 'Buttermere Meadows', line: 'Hedges, windmills and suspicious cows', seed: 11, h: [[0, 2], [420, 2], [560, 5], [760, 3], [980, 7], [1180, 3], [1300, 4], [1520, 3], [2700, 3]], ours: 720, theirs: 1290, rear: [1420, 2480] },
  mudlark: { name: 'Mudlark Front', line: 'Two trenches, one puddle, nobody winning', seed: 23, h: [[0, 2], [430, 2], [600, 3], [740, 2], [900, 1], [1100, 2], [1290, 2], [1500, 4], [2700, 3]], ours: 740, theirs: 1290, rear: [1420, 2480] },
  coast: { name: 'Saltwick Sound', line: 'Cliffs, gulls and gunboats', seed: 37, sea: 1, h: [[0, 6], [430, 6], [610, 12], [700, 14], [742, 3], [780, -5], [1000, -14], [1110, -4], [1150, 5], [1210, 6], [1250, -4], [1400, -14], [1640, -7], [1690, 3], [1760, 4], [2700, 4]], ours: 640, theirs: 1180, rear: [1770, 2490], water: [790, 1640] },
  pass: { name: 'Pinefrost Pass', line: 'Mind the mountain. No, the other one', seed: 53, h: [[0, 5], [430, 5], [620, 12], [800, 26], [900, 24], [1010, 4], [1060, 0], [1210, 0], [1270, 6], [1390, 24], [1500, 26], [1620, 25], [2150, 25], [2320, 22], [2700, 22]], ours: 690, theirs: 1330, rear: [1500, 2480], gorge: [1010, 1260] },
  dunes: { name: 'Amber Dunes', line: 'Sand in the tea, sand in the engine', seed: 71, h: [[0, 2], [430, 2], [600, 7], [720, 4], [880, 12], [1030, 5], [1180, 10], [1290, 4], [1430, 3], [2700, 3]], ours: 720, theirs: 1290, rear: [1440, 2480] },
  capital: { name: 'Strudelberg', line: 'The baron\'s own city. Wipe your feet', seed: 97, h: [[0, 2], [430, 2], [620, 7], [820, 9], [1060, 6], [1112, -4], [1168, -4], [1215, 4], [1360, 4], [2700, 4]], gorge: [1080, 1200], ours: 700, theirs: 1250, rear: [1400, 2490] },
  fen: { name: 'Soggybottom Fens', line: 'Tulips above, mud below, frogs throughout', seed: 131, wet: 1, h: [[0, 2.4], [430, 2.4], [600, 2.8], [840, 2.6], [884, -3], [986, -3], [1030, 2.6], [1290, 2.6], [1500, 3], [2700, 3]], gorge: [870, 1000], ours: 720, theirs: 1290, rear: [1420, 2480], stray: 1180, posts: [620, 1190], vill: [560, 1130, 1640], dam: 1010, blaze: [600, 1100, 1240, 1560] },
  isles: { name: 'The Coconut Isles', line: 'Blue water, white sand, one cross volcano', seed: 151, sea: 1, h: [[0, 3], [430, 3], [560, 6], [640, 3], [690, -3], [800, -10], [920, -3], [950, 3.4], [1062, 3.6], [1092, -3], [1200, -12], [1326, -3], [1352, 3.4], [1476, 3.6], [1508, -3], [1600, -9], [1690, -2], [1724, 3], [1800, 4], [2700, 4]], ours: 600, theirs: 1400, rear: [1770, 2490], water: [710, 1650], blaze: [570, 1005, 1412, 1840], vill: [560, 1005, 1412] },
  canyon: { name: 'Rattlebone Canyon', line: 'Red rock, dry rivers and a hole to fly through', seed: 173, h: [[0, 3], [430, 3], [560, 9], [700, 15], [930, 15], [1010, 13], [1050, 0], [1066, -3], [1160, -3], [1180, 0], [1222, 13], [1340, 14], [1480, 12], [2700, 12]], gorge: [1044, 1186], ours: 660, theirs: 1290, rear: [1440, 2480], stray: 1380, posts: [600, 1400], vill: [600, 900, 1700], dam: 1206, arch: { x0: 772, x1: 812, y0: 34, y1: 45, k: 'arch' } },
  berg: { name: 'Frostbite Sound', line: 'Icebergs, penguins and very short tea breaks', seed: 191, sea: 1, ice: 1, h: [[0, 4], [430, 4], [560, 6], [650, 8], [688, -3], [800, -14], [1480, -14], [1610, -6], [1658, 3.4], [1740, 4.4], [2700, 4.4]], ours: 610, theirs: 1250, rear: [1790, 2490], water: [720, 1620], stray: 1704, vill: [540, 1720, 2100], arch: { x0: 1128, x1: 1176, y0: 18, y1: 29, k: 'ice' } },
  works: { name: 'Smogworth', line: 'It is not fog. Do not breathe the fog', seed: 211, h: [[0, 2], [430, 2], [620, 4], [800, 3], [1010, 3], [1050, -4], [1136, -4], [1176, 3], [2700, 3]], gorge: [1040, 1146], ours: 700, theirs: 1270, rear: [1400, 2490], stray: 900, posts: [600, 900], vill: [600, 900, 1500], blaze: [620, 900, 1330, 1600] },
  sky: { name: 'The Upper Shelf', line: 'Mind the edge. The edge is most of it', seed: 233, sea: 1, cloud: 1, h: [[0, 6], [430, 6], [505, 8], [548, -6], [690, -30], [880, -30], [930, -4], [952, 9], [1040, 10], [1064, -4], [1120, -30], [1290, -30], [1330, -4], [1352, 8], [1452, 9], [1478, -6], [1540, -26], [1650, -10], [1702, 6], [1780, 8], [2700, 8]], ours: 500, theirs: 1360, rear: [1790, 2490], water: [560, 1660], vill: [470, 996, 1402] },
};

/* Objectives are written kind:count. Fighters come in waves: [where you are when they turn up, how many, how good 0-3].
   aa: flak guns, mg: machine-gun nests. x: the optional extra star. */
const M = (n, b, t, w, o, f, aa, mg, x, e = {}) => ({ n, b, t, w, o, f, aa, mg, x, ...e });
export const TOUR = {
  pip: [
    M('First Flutter', 'Fly through the bunting. If you can still find the airfield afterwards, you are hired.', 'morning', 'clear', ['gates:7'], [], 0, 0, 'time:75', { tut: 1, near: 1 }),
    M('Pop Goes the Balloon', 'The enemy has put a mole in a basket so he can read our menus. Pop him.', 'day', 'fair', ['balloon:2'], [[1250, 1, 0]], 1, 0, 'hits:45'),
    M('Bombs Away, Mostly', 'Bakery supplies are going up the road by lorry. Deliver some of your own.', 'day', 'fair', ['truck:4'], [[1300, 1, 0]], 1, 1, 'bombs:6'),
    M('Snap Happy', 'Photograph three enemy buildings. Fly low, hold steady and do ask them to smile.', 'golden', 'clear', ['photo:3'], [[1500, 2, 0]], 1, 1, 'safe:70'),
    M('Through the Barn Door', 'Farmer Tuppence says it cannot be done. Farmer Tuppence has bet us five shillings.', 'day', 'fair', ['stunt:barn:1', 'fighter:2'], [[700, 1, 0], [1000, 1, 0]], 0, 0, 'time:110', { near: 1 }),
    M('Stop That Train', 'Four wagons of stolen butter are leaving the station. The engine is the important bit.', 'golden', 'fair', ['train:1'], [[1350, 2, 0]], 2, 1, 'all:wagon'),
    M('Whose Runway Is It Anyway', 'Their airfield is tidier than ours. Do something about that.', 'morning', 'fair', ['hangar:2', 'parked:3'], [[1300, 2, 1]], 2, 1, 'safe:50'),
    M('The Nervous Wreck', 'Pip Squeaker is up there, shaking like a jelly. Shake back.', 'golden', 'fair', ['ace'], [[900, 1, 0]], 0, 0, 'time:150'),
  ],
  hilda: [
    M('Mud in Your Eye', 'Their big guns have been landing shells in the soup. The soup was bad enough.', 'grey', 'overcast', ['gun:3'], [[1000, 2, 0]], 1, 2, 'bombs:6'),
    M('Special Delivery', 'The bears in the trench have run out of tea. This is not a drill. Drop three crates on their crosses.', 'grey', 'rain', ['drop:3'], [[700, 2, 1]], 0, 1, 'hurry:90', { near: 1 }),
    M('Up She Goes', 'Our own balloon is up, and so is every enemy with a grudge. Keep it that way.', 'grey', 'overcast', ['defend:balloon'], [[0, 2, 0], [0, 2, 0], [0, 3, 1]], 0, 0, 'hold:60', { near: 1 }),
    M('Tin Turtles', 'They have invented a sort of iron pie that drives itself. Squash four.', 'dusk', 'rain', ['tank:4'], [[1000, 2, 1]], 2, 2, 'safe:50'),
    M('Barnaby Is in a Puddle', 'One of ours has come down in no man\'s land. Land beside him, let him climb on, bring him home.', 'grey', 'overcast', ['rescue:1'], [[1000, 2, 1], [600, 2, 1]], 0, 2, 'time:130', { flat: 1 }),
    M('The Large Sausage', 'A zeppelin is on its way to bomb the officers\' lunch. Protect the lunch.', 'dusk', 'overcast', ['zep:1'], [[800, 2, 1]], 0, 1, 'safe:55'),
    M('Lights Out', 'Three searchlights are keeping the bears awake. Turn them off, firmly.', 'night', 'fair', ['light:3', 'dump:1'], [[1150, 2, 1]], 2, 2, 'bombs:8'),
    M('Outlook Stormy', 'Dame Hilda has booked the whole sky. Bring a coat.', 'storm', 'storm', ['ace'], [[900, 2, 0]], 0, 0, 'safe:40'),
  ],
  ditto: [
    M('Oh I Do Like to Be Beside', 'Two gunboats have been frightening the donkeys. Sink them.', 'day', 'fair', ['ship:2'], [[750, 2, 1]], 0, 0, 'bombs:7'),
    M('Mail Call', 'Walk our flying boat across the sound. It carries post, two passengers and a trifle.', 'morning', 'fair', ['escort:bomber'], [[0, 2, 1], [0, 2, 1], [0, 2, 1]], 0, 0, 'hold:65'),
    M('Something Fishy', 'Three submarines are pretending to be whales. The whales are embarrassed.', 'grey', 'rain', ['sub:3'], [[900, 2, 1]], 0, 0, 'time:140'),
    M('The Great Bunting Dash', 'Race a Ditto round the buoys. We are not told which Ditto.', 'golden', 'fair', ['race:9'], [], 0, 0, 'time:55', { near: 1 }),
    M('Sausages at Sea', 'Two zeppelins are crossing the water at teatime, which is simply rude.', 'golden', 'fair', ['zep:2'], [[700, 2, 1]], 0, 0, 'safe:50'),
    M('Harbour Lights', 'Fuel, ships and a very rude flag. Visit all three after dark.', 'night', 'fair', ['ship:1', 'dump:3'], [[1000, 2, 1], [1700, 2, 1]], 3, 2, 'bombs:10'),
    M('Man in the Drink', 'Drop lifebelts to three sailors. Aim beside them, not on them.', 'storm', 'storm', ['buoy:3'], [[850, 2, 1]], 0, 0, 'hurry:95'),
    M('Ditto, Ditto', 'Both twins, one sky. If one starts to sulk, watch the other.', 'golden', 'fair', ['ace'], [], 0, 0, 'safe:45'),
  ],
  mallow: [
    M('Parcels in the Post', 'The post plane sneezed and dropped the lot. Catch five parcels before they reach the mud. Fly into them, gently.', 'morning', 'mist', ['parcel:5'], [[900, 2, 1]], 0, 0, 'time:100', { near: 1 }),
    M('Read All About Us', 'Three villages have not been told how nice we are. Drop leaflets on them. The word "nice" is spelled wrong, but never mind.', 'day', 'fair', ['leaflet:3'], [[750, 2, 1], [1350, 2, 1]], 1, 1, 'hurry:100'),
    M('Pigeon Fanciers', 'The Major sends his secrets by pigeon. Catch five. Do not shoot them, they are only doing their job.', 'golden', 'fair', ['pigeon:5', 'fighter:2'], [[800, 2, 1]], 0, 0, 'time:140'),
    M('Dam and Blast', 'He has dammed the river to make himself a boating lake. Bullets only tickle it. Bombs, please.', 'grey', 'rain', ['dam:1'], [[700, 2, 1], [1000, 2, 1]], 2, 1, 'bombs:9'),
    M('Barrage of Insults', 'Eight barrage balloons, each with something rude painted on. Pop them before the children learn to read.', 'day', 'fair', ['barrage:8'], [[900, 2, 1], [1500, 2, 1]], 2, 0, 'hits:45'),
    M('The Postal Round', 'Two field posts are waiting for their letters. Land by the flag, stop, hand them over, off again.', 'morning', 'mist', ['post:2'], [[750, 2, 1], [1100, 1, 1]], 0, 1, 'safe:60', { flat: 1 }),
    M('Marsh Gas', 'Three silos of bottled bog. It is as bad as it sounds, and very keen to go off.', 'dusk', 'mist', ['silo:3', 'fighter:3'], [[900, 2, 1], [1400, 2, 1]], 3, 2, 'bombs:6'),
    M('The Soft Option', 'Major Mallow is up. He leaves sticky things in the air. Do not touch the sticky things.', 'golden', 'mist', ['ace'], [[900, 2, 1]], 0, 0, 'safe:40'),
  ],
  bruno: [
    M('Cold Snap', 'Their guns are up on the ridge and their gunners are cold. Warm them up.', 'morning', 'snow', ['gun:3', 'dump:1'], [[1100, 2, 1]], 2, 1, 'bombs:7'),
    M('Under the Viaduct', 'Fly under the railway bridge twice. The Commander has told his wife you will.', 'day', 'clear', ['stunt:bridge:2', 'fighter:3'], [[800, 1, 1], [1200, 2, 1]], 0, 0, 'time:120', { near: 1 }),
    M('The Night Express', 'A train is carrying forty tons of icing sugar. That much sugar should not be in one place.', 'night', 'snow', ['train:2'], [[1350, 2, 1]], 2, 2, 'all:wagon'),
    M('Rescue on the Rocks', 'Dot is sitting on a mountain eating her emergency sandwich. There is only one sandwich.', 'golden', 'fair', ['rescue:1', 'fighter:3'], [[900, 2, 1], [500, 2, 1]], 0, 1, 'time:150', { flat: 1 }),
    M('Heavy Traffic', 'Three bombers are coming over the pass. Turn them round, or down.', 'dusk', 'snow', ['bomber:3'], [[750, 2, 1]], 0, 0, 'safe:50'),
    M('High Tea', 'Four crates of tea to the hut on the pass. The altitude ruins it, but they insist.', 'grey', 'snow', ['drop:4'], [[650, 2, 1], [850, 2, 1]], 0, 1, 'hurry:110', { near: 1 }),
    M('The Gingerbread Factory', 'It makes shells, not gingerbread. We were all very disappointed. Flatten it.', 'dusk', 'snow', ['factory:2', 'hangar:1'], [[1300, 3, 1]], 3, 2, 'safe:40'),
    M('Dinner Is Served', 'Chef Bruno has taken off with a hot oven and a cold heart. Duck.', 'night', 'fair', ['ace'], [[900, 2, 1]], 0, 0, 'safe:35'),
  ],
  loopita: [
    M('Sand Dance', 'Five lorries, one road, no shade. Finish them before the ice cream melts.', 'day', 'clear', ['truck:5', 'tank:2'], [[1200, 2, 1]], 2, 2, 'bombs:9'),
    M('Mirage', 'Some of those balloons are real. The rest are the heat. Pop everything to be sure.', 'day', 'haze', ['balloon:4'], [[900, 2, 1], [1600, 2, 1]], 3, 0, 'hits:45'),
    M('Water Run', 'Our lorries are bringing water to the oasis fort. Everyone would like that not to happen.', 'golden', 'haze', ['escort:convoy'], [[0, 2, 1], [0, 2, 1], [0, 3, 1]], 0, 0, 'hold:55'),
    M('Holiday Snaps', 'Four pictures of the ruins. If a gun happens to be in the ruins, get that as well.', 'golden', 'clear', ['photo:4', 'gun:2'], [[1400, 3, 1]], 3, 2, 'safe:55'),
    M('A Touch of Class', 'Madame Loopita has set out a course in the sky. She thinks you will be sick.', 'morning', 'clear', ['race:12'], [], 0, 0, 'time:58', { near: 1 }),
    M('Sandstorm', 'Nobody flies in this. That is why their airfield will be full.', 'dusk', 'sand', ['parked:5', 'hangar:2'], [[1500, 3, 2]], 3, 2, 'time:150'),
    M('The Desert Sausage', 'Two zeppelins, travelling by night, thinking they are clever.', 'night', 'clear', ['zep:2', 'light:2'], [[800, 3, 2]], 2, 0, 'safe:40'),
    M('Last Dance', 'She has filled her card and you are at the bottom of it. Cut in.', 'dusk', 'clear', ['ace'], [[900, 2, 2]], 0, 0, 'time:170'),
  ],
  coco: [
    M('Follow My Leader', 'The Commander will show you how it is done. Stay on his wing for thirty-five seconds. He never looks behind him.', 'morning', 'clear', ['formation:35'], [[1100, 2, 1]], 0, 0, 'time:75', { near: 1 }),
    M('Hot Potato', 'The volcano has set fire to four villages. Take water. Skim the sea for more.', 'golden', 'fair', ['fire:4'], [[850, 2, 1]], 0, 1, 'hurry:120'),
    M('The Tea Clipper', 'Three hundred tons of tea, one ship, and every pirate in the ocean. See her across.', 'day', 'fair', ['escort:clipper'], [[0, 2, 1], [0, 3, 1], [0, 3, 2]], 0, 0, 'hold:55'),
    M('Treasure Map', 'Photograph two forts, and catch the four parcels that fell out of the photographer.', 'day', 'clear', ['photo:2', 'parcel:4'], [[1000, 2, 2], [1700, 2, 1]], 2, 1, 'time:170'),
    M('Go Fly a Kite', 'Six kites with a weasel in each, watching everything we do. Cut the strings.', 'morning', 'fair', ['kite:6', 'balloon:1'], [[900, 2, 2], [1700, 2, 1]], 2, 0, 'hits:40'),
    M('The Carrier Bag', 'She has a ship with a runway on top. It keeps sending up aeroplanes. Sink the shop, not the stock.', 'golden', 'fair', ['carrier:1'], [[700, 2, 1]], 0, 0, 'safe:40'),
    M('Mind the Mines', 'Eight flying mines and two submarines. One of them is bound to be somewhere you are going.', 'dusk', 'rain', ['mine:8', 'sub:2'], [[900, 2, 2]], 0, 0, 'safe:45'),
    M('Coconut Shy', 'Captain Nutt fires sideways. So, whatever you do, do not be beside her.', 'golden', 'clear', ['ace'], [[900, 2, 1]], 0, 0, 'safe:35'),
  ],
  dusty: [
    M('The Eye of the Needle', 'There is a hole in the big red rock. Go through it twice. Once might have been luck.', 'golden', 'clear', ['stunt:arch:2', 'fighter:2'], [[950, 2, 2]], 0, 0, 'time:110', { near: 1 }),
    M('Black Gold', 'Five oil wells, all pumping. Stand well back. No, further than that.', 'day', 'haze', ['derrick:5'], [[1100, 3, 1]], 2, 2, 'bombs:7'),
    M('The Spy Who Left Early', 'Their spy plane has our recipe book. He is quick, he wriggles, and he has read as far as jam.', 'morning', 'clear', ['spy:1'], [[1200, 2, 2]], 1, 0, 'time:120'),
    M('Down the Line', 'That is our train behind their lines, full of cake. Do not ask how. Bring it through.', 'golden', 'haze', ['escort:train'], [[0, 2, 2], [0, 3, 1], [0, 3, 2]], 0, 0, 'hold:55'),
    M('Below the Rim', 'Their listening posts hear anything above the rooftops. Stay low for twenty-five seconds, then remove their ears.', 'dusk', 'clear', ['low:25', 'radio:2'], [[1500, 2, 2]], 2, 1, 'time:150'),
    M('The Big Ones', 'Two railway guns, each as long as a street. They can hit our kettle from here. They have hit our kettle from here.', 'day', 'haze', ['rail:2'], [[1100, 3, 2]], 3, 2, 'bombs:11'),
    M('Cut Off', 'Four wireless masts and two bunkers. Leave them nothing to talk with and nowhere to sulk.', 'night', 'clear', ['radio:4', 'bunker:2'], [[1000, 3, 2], [1700, 2, 2]], 3, 2, 'safe:40'),
    M('High Noon Tea', 'Dusty Rhubarb has a rope and all day. Do not fly in a straight line.', 'golden', 'haze', ['ace'], [[900, 2, 2]], 0, 0, 'time:170'),
  ],
  frost: [
    M('Breaking the Ice', 'Twice under the ice arch, please, and pop five barrage balloons. Wear a vest.', 'morning', 'snow', ['stunt:ice:2', 'barrage:5'], [[800, 2, 2]], 1, 0, 'time:160'),
    M('Slippery Parcels', 'Six parcels of socks are coming down among five flying mines. Everyone wants the socks.', 'day', 'fair', ['parcel:6', 'mine:5'], [[900, 2, 2]], 0, 0, 'safe:55'),
    M('Gliders at Dawn', 'Ten gliders, no engines, so you will not hear them. You will only hear them landing on the breakfast.', 'morning', 'mist', ['glider:10'], [[900, 2, 1]], 0, 0, 'time:130'),
    M('Cold Fleet', 'Three gunboats and the ship with the runway. Sink them all. The penguins have asked us to be quick.', 'golden', 'fair', ['ship:3', 'carrier:1'], [[750, 2, 2]], 0, 0, 'safe:35'),
    M('Showing Off', 'Loop the loop five times right over their headquarters. Then knock down their masts so nobody can complain.', 'day', 'clear', ['loop:5', 'radio:2'], [[1500, 2, 2]], 3, 1, 'safe:45'),
    M('Sparks on Ice', 'Sparks is down on the ice shelf, mending a penguin. Fetch him. A golden plane is circling, so mind that.', 'dusk', 'snow', ['rescue:1', 'vet:1'], [[900, 2, 2]], 0, 1, 'time:170', { flat: 1 }),
    M('Ten, Nine, Eight', 'Two rockets, already ticking. It would be better if they went off there and not here.', 'night', 'clear', ['rocket:2'], [[1100, 3, 2]], 3, 2, 'time:120'),
    M('The Cold Shoulder', 'Doctor Brr freezes guns. Keep moving and keep something to say about the weather.', 'night', 'snow', ['ace'], [[900, 2, 2]], 0, 0, 'safe:35'),
  ],
  mabel: [
    M('Nuts and Bolts', 'Three cranes and three lorries. If it is taller than a house or has wheels, it goes.', 'grey', 'overcast', ['crane:3', 'truck:3'], [[1000, 3, 2]], 2, 2, 'bombs:10'),
    M('Gas Mark Nine', 'Two gasholders. Light the blue touch paper from as far away as your arms will let you.', 'dusk', 'mist', ['gaso:2'], [[1100, 3, 2]], 3, 2, 'bombs:7'),
    M('The Transporter', 'Three times under the gantry, during working hours. The moles have a sweepstake.', 'golden', 'overcast', ['stunt:gantry:3', 'fighter:4'], [[850, 2, 2], [1150, 2, 2]], 1, 1, 'time:170'),
    M('A Custard Protest', 'Three statues of the baron. We are not to break them. We are to improve them.', 'day', 'fair', ['custard:3'], [[1000, 3, 2], [1600, 2, 2]], 2, 1, 'hurry:130'),
    M('The Land Battleship', 'It has nine wheels, four guns and a bathroom. Please stop it before it stops here.', 'dusk', 'rain', ['crawler:1'], [[1000, 3, 2]], 2, 1, 'safe:35'),
    M('Overtime', 'The whole night shift is coming up at once. Nobody expects you to win. Just still be there in ninety seconds.', 'night', 'overcast', ['survive:90'], [[600, 3, 2]], 0, 0, 'safe:30'),
    M('Wound Up', 'Three rockets on a timer and the factory that makes the timers. Funny how nobody there can tell you the time.', 'night', 'mist', ['rocket:3', 'factory:1'], [[1200, 3, 2]], 3, 2, 'time:165'),
    M('The Works', 'Mabel has built something for you. It has your name on it. It is following you.', 'dusk', 'overcast', ['ace'], [[900, 2, 2]], 0, 0, 'safe:30'),
  ],
  otto: [
    M('Knock Knock', 'Three machine-gun nests and two balloons guard the road to Strudelberg. Ring the bell.', 'morning', 'mist', ['mg:3', 'balloon:2'], [[1000, 2, 2]], 3, 3, 'hits:45'),
    M('Home Fires', 'Everything they have is heading for our own airfield. The kettle is on. Defend it.', 'dusk', 'overcast', ['defend:home'], [[0, 3, 1], [0, 3, 1], [0, 3, 2], [0, 2, 2]], 0, 0, 'hold:60', { near: 1 }),
    M('Mind the Steeple', 'Under the river bridge three times, in front of everybody. Wave.', 'golden', 'fair', ['stunt:bridge:3', 'fighter:4'], [[900, 2, 2], [1150, 2, 2]], 2, 1, 'time:170'),
    M('Heavy Baking', 'Four bombers, built like wardrobes, full of stale rolls. They still hurt.', 'grey', 'rain', ['bomber:4'], [[800, 3, 2]], 0, 0, 'safe:45'),
    M('The Royal Mint Sauce', 'Two factories and a train. The Commander says to be thorough. He always says that.', 'dusk', 'mist', ['factory:2', 'train:1'], [[1200, 3, 2], [1800, 2, 2]], 4, 3, 'bombs:12'),
    M('City of Lights', 'Five searchlights over the old town. Go in dark, come out bright.', 'night', 'clear', ['light:5', 'tower:1'], [[1250, 3, 2]], 4, 2, 'safe:35'),
    M('The Upper Crust', 'His whole airfleet is in one place for the first time. So are you.', 'golden', 'overcast', ['zep:2', 'bomber:2', 'fighter:6'], [[700, 3, 2], [1100, 3, 2], [1600, 2, 2]], 2, 1, 'safe:30'),
    M('A Bit Dry', 'Baron Otto von Rumpelstrudel. Black plane, red wings, no sense of humour. Go and tell him the truth about the strudel.', 'storm', 'storm', ['ace'], [[800, 2, 2]], 1, 0, 'safe:30'),
  ],
  granny: [
    M('Above the Weather', 'We thought it was over. Then somebody wrote to the baron\'s grandmother. Clear ten mines and four balloons off her doorstep.', 'morning', 'clear', ['mine:10', 'barrage:4'], [[700, 2, 2], [1300, 2, 2]], 1, 0, 'hits:35'),
    M('Best Behaviour', 'Escort the Commander while he complains in person. Stay close for forty seconds. Two of her golden boys will object.', 'golden', 'fair', ['formation:40', 'vet:2'], [[1000, 2, 2]], 0, 0, 'safe:40'),
    M('The Flying Pantry', 'It has eleven engines, a cellar and a gun for every guest. Bring it down before pudding.', 'day', 'fair', ['fort:1'], [[900, 3, 2]], 0, 0, 'safe:35'),
    M('Golden Boys', 'Four of the best pilots she ever fed. They sit up straight. They shoot straight, too.', 'dusk', 'clear', ['vet:4'], [], 0, 0, 'time:170'),
    M('Off the Mantelpiece', 'Three statues of herself, two bunkers underneath. No custard this time. The real thing.', 'golden', 'overcast', ['statue:3', 'bunker:2'], [[900, 3, 2], [1700, 2, 2]], 3, 2, 'bombs:14'),
    M('Raining Visitors', 'Twelve gliders and two bombers, all invited for tea at our house, none of them by us.', 'grey', 'overcast', ['glider:12', 'bomber:2'], [[700, 2, 2]], 0, 0, 'safe:35'),
    M('The Full Menu', 'A rocket, a zeppelin and the Pantry again. She has been up since four. So have you.', 'dusk', 'fair', ['rocket:1', 'zep:1', 'fort:1'], [[900, 2, 2]], 2, 1, 'safe:25'),
    M('The Recipe', 'She has knitting needles, she has rockets and she has never once been wrong. Be polite. Then be quick.', 'storm', 'storm', ['ace'], [[800, 2, 2]], 0, 0, 'safe:25'),
  ],
};
export const RANKS = ['Crumb', 'Pilot Biscuit', 'Flying Bun', 'Lead Teacake', 'Flight Muffin', 'Squadron Scone', 'Wing Cake', 'Group Gateau', 'Air Commodore Custard', 'Air Vice Pudding', 'Air Chief Trifle', 'Grand Marshal of the Oven'];
const RT = [0, 4, 12, 24, 40, 62, 90, 122, 158, 198, 240, 288]; export const rankOf = stars => { let r = 0; while (r < 11 && stars >= RT[r + 1]) r++; return { i: r, name: RANKS[r], next: RT[r + 1] }; };
export const DIFF = [
  { id: 'gentle', name: 'Gentle', hurt: .55, aim: .6, spares: 5, help: 1 }, { id: 'normal', name: 'Normal', hurt: 1, aim: 1, spares: 3, help: .6 }, { id: 'ace', name: 'Ace', hurt: 1.35, aim: 1.25, spares: 2, help: 0 },
];

const one = (n, a, b) => n === 1 ? a : b;
export const SAY = { // how an order reads on the pinboard and in the air
  gates: n => `Fly through ${n} rings of bunting`, race: n => `Win the race: ${n} rings`, balloon: n => `Pop ${n} observation ${one(n, 'balloon', 'balloons')}`, truck: n => `Wreck ${n} lorries`,
  photo: n => `Photograph ${n} buildings`, 'stunt:barn': () => 'Fly through the red barn', 'stunt:bridge': n => `Fly under the bridge ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'}`,
  train: n => `Stop ${n === 1 ? 'the train' : n + ' trains'}`, hangar: n => `Flatten ${n} ${one(n, 'hangar', 'hangars')}`, parked: n => `Wreck ${n} parked planes`, ace: () => 'Beat the rival ace', gun: n => `Knock out ${n} big guns`,
  drop: n => `Drop ${n} crates of tea on the crosses`, buoy: n => `Drop ${n} lifebelts by the sailors`, 'defend:balloon': () => 'Guard our balloon', 'defend:home': () => 'Guard our airfield', 'escort:bomber': () => 'See the flying boat safely across', 'escort:convoy': () => 'See the water lorries to the fort',
  tank: n => `Squash ${n} tanks`, rescue: () => 'Land by the stranded pilot, then carry them home', zep: n => `Bring down ${n === 1 ? 'the zeppelin' : n + ' zeppelins'}`, bomber: n => `Bring down ${n} bombers`, light: n => `Put out ${n} searchlights`,
  parcel: n => `Catch ${n} falling parcels`, pigeon: n => `Catch ${n} carrier pigeons`, leaflet: n => `Drop leaflets on ${n} villages`, custard: n => `Drop custard on ${n} statues`, fire: n => `Drop water on ${n} fires`, post: n => `Land and deliver post to ${n} field posts`, dam: () => 'Burst the dam', barrage: n => `Pop ${n} barrage balloons`, kite: n => `Cut down ${n} spy kites`, mine: n => `Shoot ${n} flying mines`, glider: n => `Bring down ${n} gliders`, spy: () => 'Catch the spy plane', vet: n => `Bring down ${n} golden ${one(n, 'ace', 'aces')}`, fort: () => 'Bring down the flying fortress',
  loop: n => `Loop ${n} times over their side`, low: n => `Stay low over their side for ${n} seconds`, survive: n => `Stay in the air for ${n} seconds`, formation: n => `Stay beside the Commander for ${n} seconds`, 'stunt:arch': n => `Fly through the rock arch ${n === 1 ? 'once' : 'twice'}`, 'stunt:ice': n => `Fly under the ice arch ${n === 1 ? 'once' : 'twice'}`, 'stunt:gantry': n => `Fly under the gantry ${n} times`, 'escort:train': () => 'See our train safely through', 'escort:clipper': () => 'See the tea clipper across',
  silo: n => `Blow up ${n} gas silos`, derrick: n => `Blow up ${n} oil wells`, radio: n => `Knock down ${n} wireless masts`, rail: n => `Knock out ${n} railway guns`, bunker: n => `Bomb ${n} bunkers`, crane: n => `Topple ${n} cranes`, gaso: n => `Blow up ${n} gasholders`, rocket: n => `Stop ${n === 1 ? 'the rocket' : n + ' rockets'} before launch`, crawler: () => 'Stop the land battleship', carrier: () => 'Sink the aircraft carrier', statue: n => `Topple ${n} statues`,
  dump: n => `Blow up ${n} fuel ${one(n, 'dump', 'dumps')}`, ship: n => `Sink ${n} ${one(n, 'gunboat', 'gunboats')}`, sub: n => `Sink ${n} submarines`, factory: n => `Flatten ${n} ${one(n, 'factory', 'factories')}`, mg: n => `Clear ${n} machine-gun nests`, tower: () => 'Topple the clock tower', fighter: n => `Bring down ${n} ${one(n, 'fighter', 'fighters')}`,
};
export const EXTRA = {
  time: n => `Finish the orders within ${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`, hurry: n => `Finish every drop within ${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`, safe: n => `Never drop below ${n}% health`, hits: n => `Hit with ${n}% of your bullets`,
  bombs: n => `Use no more than ${n} bombs`, all: () => 'Wreck every wagon as well', hold: n => `Keep them above ${n}% health`,
};
export const readOrder = s => { const p = s.split(':'), k2 = p[0] + ':' + p[1]; return SAY[k2] ? SAY[k2](+p[2] || 1) : SAY[p[0]](+p[1] || 1); };
export const readExtra = s => { const [k, n] = s.split(':'); return EXTRA[k](+n); };

// Orders of the Day: an endless supply, dealt the way the old game did it
export function dealOrders(rival, seed, level) {
  let s = seed >>> 0 || 1; const r = () => ((s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296)), pick = a => a[Math.floor(r() * a.length)];
  const map = RIVALS.find(v => v.id === rival).map, m = MAPS[map], g = m.sea ? ['ship:2', 'sub:2', 'dump:2', 'ship:1', 'carrier:1', 'silo:2', 'radio:2', 'rocket:1', 'statue:2'] : ['truck:4', 'gun:3', 'train:1', 'hangar:2', 'dump:2', 'factory:1', 'tank:3', 'mg:3', 'parked:4', 'silo:3', 'derrick:3', 'radio:3', 'rail:1', 'bunker:2', 'gaso:1', 'rocket:2', 'crawler:1', 'statue:2', 'crane:2', ...(m.dam ? ['dam:1'] : [])], a = ['balloon:2', 'balloon:3', 'zep:1', 'bomber:2', 'fighter:4', 'fighter:5', 'barrage:6', 'kite:4', 'mine:6', 'glider:6', 'spy:1', 'vet:1', 'fort:1', 'pigeon:4', 'parcel:4', 'loop:4', 'low:20', ...(m.arch ? [`stunt:${m.arch.k}:1`] : [])], o = [];
  const n = 2 + Math.floor(r() * 3); for (let i = 0; i < 12 && o.length < n; i++) { const c = pick(o.length % 2 ? a : g); if (!o.some(q => q.split(':')[0] === c.split(':')[0])) o.push(c); }
  if (r() < .3) o.push('ace'); const q = Math.min(3, level);
  return { n: 'Orders of the Day', b: pick(['Fresh from the Commander, with a tea ring on it.', 'All of this before supper, if you please.', 'Nobody else volunteered. Nobody was asked.', 'It looks like a lot. It is a lot.', 'The Commander says it will build character.']), t: pick(['morning', 'day', 'golden', 'dusk', 'grey', 'night']), w: map === 'pass' || map === 'berg' ? pick(['snow', 'clear', 'fair']) : map === 'dunes' || map === 'canyon' ? pick(['clear', 'haze', 'sand']) : pick(['clear', 'fair', 'overcast', 'rain', 'mist']), o, f: [[800, 1 + (r() * 2 | 0), q], [1300, 2, q], ...(r() < .5 ? [[1800, 2, q]] : [])], aa: 1 + (r() * 3 | 0), mg: 1 + (r() * 2 | 0), x: pick(['safe:50', 'bombs:10', 'hits:40']), daily: 1 };
}
