// Heron Knights. Produced by Jack Orville Rose Jr. The five places: rings of rock you can fly all the way around.
// solids: [left x, top y, width, thickness]. vents: [x, y, height, period, offset]. swings: [x, pivot y, length, reach, period, size]. rafts: [x, width]
export const ZONES = [
  { id: 'perch', name: 'Basalt Perch', W: 112, H: 21, nest: 9, drake: 1, music: 'perch',
    idea: 'The drake hunts whoever flies low',
    solids: [[0, 3.2, 18, 6], [25, 5.4, 6, 1.6], [34, 8.2, 5, 1.4], [42, 11, 5, 1.4], [50, 14, 9, 1.7], [57, 3, 14, 5], [74, 8.6, 7, 1.6], [84, 12.2, 5, 1.4], [90, 5.2, 8, 2], [101, 9.8, 6, 1.5]],
    secret: { x: 54.5, y: 1.9, name: 'Salt crystal', how: 'Under the high shelf, close to the lava' } },
  { id: 'steam', name: 'Steam Vents', W: 124, H: 25, nest: 60, drake: 1, music: 'steam',
    idea: 'Ride the steam to win the height',
    solids: [[4, 4, 11, 6], [21, 7, 4, 1.6], [28, 15.5, 7, 1.7], [38, 2.8, 9, 5], [52, 5.5, 16, 7], [56, 14, 8, 1.6], [73, 2.6, 8, 5], [78, 17, 6, 1.6], [87, 8, 5, 1.6], [96, 3.4, 12, 6], [99, 13.4, 5, 1.5], [113, 9.6, 6, 1.7]],
    vents: [[9.5, 4, 13, 6.5, 0], [42.5, 2.8, 15, 7, 2.2], [77, 2.6, 16, 6, 4], [102, 3.4, 9.6, 6.5, 1.4], [18, 0, 12, 8, 5.2], [92, 0, 13, 8, 3]],
    secret: { x: 81, y: 19.6, name: 'Smoked onion', how: 'Above the highest shelf, on the steam' } },
  { id: 'arch', name: 'Broken Arch', W: 118, H: 19, nest: 8, drake: 1, music: 'arch',
    idea: 'Low ceilings and swinging stones',
    solids: [[0, 3.6, 16, 6], [24, 21, 40, 7.6], [24, 13.4, 4, 3], [26, 3.2, 9, 5], [40, 6.4, 6, 1.7], [51, 3, 11, 5], [60, 13.4, 4, 3.4], [68, 9, 6, 1.7], [77, 4.4, 9, 6], [82, 21, 20, 8.4], [91, 7.2, 5, 1.6], [101, 3, 8, 5], [106, 12, 5, 1.6]],
    swings: [[37.5, 13.6, 5.2, 0.9, 4.4, 1.05], [49, 13.6, 6.2, 1.0, 5.2, 1.15], [88.5, 12.8, 5, 0.95, 4.2, 1.0], [99, 12.8, 6, 0.85, 4.8, 1.05]],
    secret: { x: 62, y: 9.2, name: 'Old thyme', how: 'Tucked behind the hanging tooth of the arch' } },
  { id: 'sea', name: 'Lava Sea', W: 130, H: 22, nest: 64, drake: 1.4, music: 'sea',
    idea: 'The tide rises and the rafts sink',
    solids: [[58, 6.4, 12, 9], [20, 10.5, 4, 14], [97, 11, 4, 14], [41, 15.2, 6, 1.6], [84, 16, 6, 1.6], [122, 13.4, 5, 1.6], [4, 14.6, 5, 1.6]],
    rafts: [[8, 7], [28, 8], [44, 6], [76, 7], [88, 6], [106, 8], [118, 6]],
    secret: { x: 22, y: 12.8, name: 'Fire pepper', how: 'On the lone spire, when the tide is high' } },
  { id: 'crown', name: 'Crown Rock', W: 104, H: 37, nest: 50, drake: 1.4, music: 'crown',
    idea: 'A tall tower in a thunderstorm',
    solids: [[38, 4.6, 26, 8], [28, 9.6, 6, 1.7], [68, 9.8, 6, 1.7], [44, 13.6, 14, 2.2], [34, 18.2, 6, 1.7], [62, 18.6, 6, 1.7], [46, 23.4, 10, 2], [36, 27.6, 5, 1.6], [61, 28, 5, 1.6], [47, 32, 8, 2], [6, 5.4, 10, 7], [12, 14.6, 6, 1.7], [3, 22, 6, 1.7], [86, 6, 9, 7], [84, 15.4, 6, 1.7], [93, 23.6, 6, 1.7], [98, 11, 5, 1.6]],
    rods: [16, 31, 71, 90], wind: 1,
    secret: { x: 51, y: 35.4, name: 'Crown mushroom', how: 'On the very top of the crown' } }
];
// Each wave: n name, w what it is for, s spawns [second, type, count, entry], ev events [second, name], par seconds
// Entries: L and R come from the sides, B swoops out of the distance, T drops from above, S spirals in
export const WAVES = [
  [
    { n: 'First Wingbeat', w: 'Teach the flap', s: [[0.4, 'drifter', 1, 'R'], [4, 'drifter', 1, 'L']], par: 18 },
    { n: 'Higher Wins', w: 'Teach the clash', s: [[0, 'drifter', 2, 'B'], [5, 'drifter', 1, 'R']], par: 20 },
    { n: 'The Skim', w: 'New foe that holds one height', s: [[0, 'skimmer', 2, 'L'], [5, 'skimmer', 1, 'R']], par: 20 },
    { n: 'Stone Stairs', w: 'Climb from ledge to ledge', s: [[0, 'drifter', 3, 'S'], [6, 'drifter', 1, 'T']], ev: [[1, 'updrop']], par: 24 },
    { n: 'Skim and Drift', w: 'Mix both', s: [[0, 'drifter', 2, 'B'], [2, 'skimmer', 2, 'R'], [7, 'skimmer', 1, 'L']], par: 26 },
    { rest: 1, n: 'The Nest', t: 7 }, { boss: 'nettle', n: 'Sergeant Nettle' },
    { n: 'Gull Road', w: 'Surprise: a flock lifts everyone', s: [[1, 'drifter', 2, 'L'], [3, 'skimmer', 2, 'R']], ev: [[0.5, 'gulls'], [9, 'gulls']], par: 24 },
    { n: 'Two Storeys', w: 'Fight low and high at once', s: [[0, 'skimmer', 3, 'L'], [2, 'drifter', 3, 'T']], par: 28 },
    { n: 'Full Morning', w: 'First plunger, then all three', s: [[0, 'plunger', 1, 'T'], [4, 'drifter', 2, 'B'], [6, 'skimmer', 2, 'R'], [9, 'plunger', 1, 'T']], par: 32 },
    { boss: 'ironbeak', n: 'Old Ironbeak', big: 1 }
  ], [
    { n: 'Kettle Song', w: 'Teach the steam', s: [[0.5, 'drifter', 3, 'B'], [5, 'skimmer', 1, 'R']], par: 24 },
    { n: 'Ride the Steam', w: 'Foes sit above you: take the vent', s: [[0, 'skimmer', 3, 'T'], [5, 'drifter', 1, 'L']], hi: 1, par: 24 },
    { n: 'The Slinger', w: 'New foe that shoots', s: [[0, 'slinger', 1, 'R'], [4, 'slinger', 1, 'L'], [5, 'drifter', 1, 'B']], par: 24 },
    { n: 'Shield Over Sling', w: 'Two foes that cover each other', s: [[0, 'slinger', 1, 'B'], [0.2, 'bulwark', 1, 'B']], ev: [[1, 'updrop']], par: 24 },
    { n: 'Two Pairs', w: 'Twice the cover', s: [[0, 'slinger', 1, 'L'], [0.2, 'bulwark', 1, 'L'], [3, 'slinger', 1, 'R'], [3.2, 'bulwark', 1, 'R']], par: 32 },
    { rest: 1, n: 'Warm Pools', t: 7 }, { boss: 'maud', n: 'Dame Maud Larke' },
    { n: 'All Vents Open', w: 'Surprise: every vent at once', s: [[1, 'drifter', 3, 'S'], [4, 'plunger', 1, 'T'], [6, 'skimmer', 2, 'L']], ev: [[0.5, 'vents'], [8, 'vents'], [15, 'vents']], par: 28 },
    { n: 'Plunge and Guard', w: 'Threats from above and from the side', s: [[0, 'plunger', 2, 'T'], [2, 'slinger', 1, 'B'], [2.2, 'bulwark', 1, 'B']], par: 32 },
    { n: 'Boiling Point', w: 'All of it', s: [[0, 'slinger', 2, 'B'], [1, 'bulwark', 1, 'B'], [4, 'skimmer', 2, 'R'], [7, 'plunger', 1, 'T']], ev: [[6, 'vents']], par: 36 },
    { boss: 'kettle', n: 'The Kettle Twins', big: 1 }
  ], [
    { n: 'Under the Arch', w: 'Duel with a roof over you', s: [[0, 'drifter', 3, 'B'], [4, 'skimmer', 1, 'L']], par: 24 },
    { n: 'Swinging Stones', w: 'Teach the moving hazard', s: [[0, 'skimmer', 2, 'R'], [4, 'drifter', 2, 'B'], [6, 'slinger', 1, 'L']], par: 28 },
    { n: 'Hunter Above', w: 'New foe that always climbs over you', s: [[0, 'hunter', 1, 'T'], [6, 'hunter', 1, 'T']], ev: [[1, 'updrop']], par: 26 },
    { n: 'Bellows', w: 'New foe that blows you down', s: [[0, 'bellows', 1, 'R'], [3, 'drifter', 2, 'B'], [6, 'bellows', 1, 'L']], par: 28 },
    { n: 'Needle and Thread', w: 'Gusts between the stones', s: [[0, 'bellows', 1, 'B'], [1, 'hunter', 1, 'T'], [4, 'skimmer', 2, 'R'], [7, 'hunter', 1, 'T']], par: 32 },
    { rest: 1, n: 'The Keystone', t: 7 }, { boss: 'gate', n: 'The Gatekeeper' },
    { n: 'The Arch Gives Way', w: 'Surprise: the roof falls in', s: [[2.5, 'drifter', 2, 'B'], [4, 'hunter', 2, 'T'], [7, 'skimmer', 1, 'L']], ev: [[0.6, 'archfall']], par: 30 },
    { n: 'Moth Lantern', w: 'A swarm to scatter', s: [[0, 'moth', 7, 'S'], [5, 'bellows', 1, 'R'], [7, 'moth', 5, 'B']], par: 28 },
    { n: 'Last Stones', w: 'All of it', s: [[0, 'bellows', 1, 'L'], [1, 'slinger', 1, 'R'], [1.2, 'bulwark', 1, 'R'], [5, 'hunter', 2, 'T'], [8, 'moth', 4, 'B']], par: 38 },
    { boss: 'scissor', n: 'Scissorwing', big: 1 }
  ], [
    { n: 'Rafts', w: 'Footing that sinks', s: [[0, 'drifter', 2, 'B'], [2, 'slinger', 1, 'R'], [5, 'skimmer', 2, 'L']], par: 28 },
    { n: 'High Tide', w: 'Teach the tide', s: [[1, 'skimmer', 2, 'R'], [3, 'plunger', 2, 'T'], [7, 'drifter', 2, 'L']], ev: [[0.5, 'tide']], par: 30 },
    { n: 'Broadside', w: 'Heavy fire from the side', s: [[0, 'slinger', 3, 'R'], [6, 'slinger', 2, 'L']], par: 32 },
    { n: 'Sound the Horn', w: 'One power to turn the fight', s: [[0, 'slinger', 2, 'L'], [0.2, 'bulwark', 1, 'L'], [2, 'moth', 5, 'B'], [5, 'hunter', 1, 'T'], [6, 'skimmer', 2, 'R']], ev: [[3, 'horn']], par: 34 },
    { n: 'Crossfire', w: 'Shots from both sides', s: [[0, 'slinger', 2, 'L'], [0, 'slinger', 2, 'R'], [5, 'plunger', 2, 'T']], ev: [[2, 'updrop'], [8, 'horn']], par: 36 },
    { rest: 1, n: 'The Quiet Spire', t: 7 }, { boss: 'rises', n: 'The Drake Rises' },
    { n: 'Tide Surge', w: 'Surprise: the sea takes the rafts', s: [[1, 'hunter', 2, 'T'], [3, 'skimmer', 3, 'L'], [7, 'bellows', 1, 'R']], ev: [[0.4, 'surge']], par: 34 },
    { n: 'Thief Weather', w: 'New foe that steals your catch', s: [[0, 'drifter', 4, 'B'], [1, 'thief', 2, 'T'], [7, 'thief', 1, 'R']], par: 32 },
    { n: 'Hundred Darts', w: 'All of it', s: [[0, 'slinger', 3, 'B'], [0.4, 'bulwark', 1, 'B'], [4, 'moth', 5, 'S'], [6, 'slinger', 2, 'R'], [8, 'hunter', 1, 'T']], ev: [[7, 'horn']], par: 42 },
    { boss: 'barge', n: 'The Gale Barge', big: 1 }
  ], [
    { n: 'The Long Climb', w: 'Teach the tall tower', s: [[0, 'drifter', 2, 'T'], [2, 'hunter', 1, 'T'], [5, 'skimmer', 2, 'R']], hi: 1, par: 32 },
    { n: 'Lightning Rods', w: 'Teach the lightning', s: [[0, 'slinger', 2, 'B'], [3, 'plunger', 2, 'T']], ev: [[1, 'bolts'], [6, 'bolts'], [11, 'bolts']], par: 32 },
    { n: 'Stormlancers', w: 'New elite that charges', s: [[0, 'lancer', 1, 'L'], [6, 'lancer', 1, 'R']], ev: [[1, 'updrop']], par: 34 },
    { n: 'Old Friends', w: 'Everyone you have met', s: [[0, 'drifter', 1, 'L'], [0.5, 'skimmer', 1, 'R'], [1, 'plunger', 1, 'T'], [3, 'slinger', 1, 'B'], [3.2, 'bulwark', 1, 'B'], [6, 'hunter', 1, 'T'], [7, 'bellows', 1, 'L'], [8, 'thief', 1, 'R']], par: 44 },
    { n: 'Crown Guard', w: 'Elites with cover', s: [[0, 'lancer', 1, 'R'], [0.5, 'slinger', 2, 'L'], [0.7, 'bulwark', 1, 'L'], [6, 'lancer', 1, 'L']], ev: [[5, 'bolts'], [9, 'horn']], par: 42 },
    { rest: 1, n: 'The High Nest', t: 7 }, { boss: 'lances', n: 'The Four Lances' },
    { n: 'Moon Goes Out', w: 'Surprise: the light goes', s: [[1, 'moth', 6, 'S'], [3, 'hunter', 2, 'T'], [6, 'skimmer', 3, 'L']], ev: [[0.3, 'dark']], par: 34 },
    { n: 'Storm of Wings', w: 'The biggest crowd', s: [[0, 'drifter', 3, 'S'], [1, 'skimmer', 3, 'R'], [4, 'plunger', 2, 'T'], [6, 'slinger', 2, 'L'], [9, 'thief', 1, 'T']], ev: [[4, 'bolts'], [8, 'horn'], [12, 'bolts']], par: 46 },
    { n: 'Last Rung', w: 'All of it, at the top', s: [[0, 'lancer', 1, 'L'], [1, 'hunter', 1, 'T'], [3, 'slinger', 2, 'B'], [3.2, 'bulwark', 1, 'B'], [7, 'lancer', 1, 'R'], [8, 'moth', 4, 'S']], ev: [[5, 'bolts'], [10, 'horn']], hi: 1, par: 48 },
    { boss: 'hail', n: 'Marshal Hail', big: 1 }
  ]
];
export const LAPS = ['', 'Night', 'Storm', 'Night Storm'];
