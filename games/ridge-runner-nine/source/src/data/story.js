// Story as data: who, line. Every line during play is under ten words. Produced by Jack Orville Rose Jr
export const PEOPLE = {
  suri: 'Suri', lantern: 'Lantern', keel: 'Keel', loom: 'The Loom',
};
export const CAST = [
  ['Captain Suri Vale', 'A plush snow leopard and pilot of rescue jet Runner Nine. She wants every shepherd home.'],
  ['Tamsin "Lantern" Okoro', 'A plush owl on the radio at Ridge Station. The voice in your ear.'],
  ['Brandt Keel', 'A plush badger and salvage pilot. He wants the drone cores, not the flock.'],
  ['The plush shepherds', 'Bears, bunnies, foxes, pups and cats who tend the wool flocks of the high valleys.'],
  ['The boss crews', 'Saltgrinder, the Twin Augers, the Baler, Whiteout and the Loom.'],
];
// Everyone in this world is a stitched plush animal. There are no humans.
export const SHEPHERD_KINDS = ['bear', 'bunny', 'fox', 'pup', 'cat'];
// Intro and ending cards. Each card is one short screen; every one can be skipped.
export const INTRO = [
  'Plush shepherds have kept wool flocks here for a thousand years.',
  'This spring the harvest drones came down for the shepherds instead.',
  'Ridge Station has one rescue jet left. Runner Nine.',
  'Captain Suri Vale wants one simple thing: everyone home.',
];
export const ENDING = [
  'The Loom falls silent. The hive lets go.',
  'They fall like seeds. Suri catches every one she can.',
  'By evening the flocks are moving on the salt again.',
  'Every shepherd is back in the valley.',
];
export const ENDING_LOST = 'Some did not come back. The valley remembers them.';

// Radio lines by zone index and moment.
export const RADIO = [
  { // Salt Flats: a want and a problem
    start: [['lantern', 'Nine, drones over the salt. Shepherds below.'], ['suri', 'Then nobody gets taken today.']],
    first: [['lantern', 'Shoot the Gleaner, then catch who falls.']],
    rest: [['lantern', 'Breathe. Crate coming down to you.']],
    mini: [['lantern', 'Big one inbound. A Foreman.']],
    boss: [['lantern', 'Something is driving across the flats.'], ['suri', 'It is eating the ground.']],
    clear: [['suri', 'Flats are clear. Count them, Lantern.']],
  },
  { // Red Canyons: the first cost
    start: [['lantern', 'Canyons next. Shields in front, guns behind.'], ['suri', 'So I come from behind.']],
    first: [['lantern', 'Shieldwings only block one side. Reverse!']],
    rest: [['lantern', 'Station took a hit. I lost the east mast.']],
    mini: [['keel', 'Vale. Those cores are mine. Back off.'], ['suri', 'Shepherds first, Keel.']],
    miniEnd: [['keel', 'Fine. Keep your sheep.']],
    boss: [['lantern', 'Two drill ships. One guards, one fires.']],
    clear: [['suri', 'We paid for that one.']],
  },
  { // Grass Valley: a truth that changes the plan
    start: [['lantern', 'They strung a net over the valley.'], ['suri', 'Low and careful, then.']],
    first: [['lantern', 'Watch the ground. Burrowers.']],
    rest: [['lantern', 'Suri. The drone serials. They are Keel Agri.'], ['suri', 'His own harvesters. Runaways.']],
    mini: [['lantern', 'Another Foreman. Mines with it.']],
    boss: [['lantern', 'The Baler. It is rolling up the valley.']],
    clear: [['suri', 'Keel knows how to stop them. Find him.']],
  },
  { // Snow Pass: the low point
    start: [['lantern', 'Storm on the pass. Heavy fire ahead.'], ['suri', 'Save the burst for the worst.']],
    first: [['lantern', 'Rings have a gap. Fly the gap.']],
    rest: [['lantern', 'Power is failing. You may lose me.']],
    mini: [['keel', 'I cannot shut them down, Vale!'], ['suri', 'Then stop shooting at me!']],
    miniEnd: [['keel', 'The hive. The Loom runs them all.']],
    boss: [['suri', 'Lantern? Lantern, answer.'], ['suri', 'Alone, then.']],
    clear: [['lantern', 'Still here. Barely. Go end it.']],
  },
  { // Drone Hive: the choice and the ending
    start: [['lantern', 'Inside the hive. I can hear them.'], ['suri', 'So can I. They are alive.']],
    first: [['lantern', 'Do not cross the Kite beams.']],
    rest: [['keel', 'Vale. Let me help. Please.'], ['suri', 'Then fly on my wing.']],
    mini: [['lantern', 'Two Foremen. Together.']],
    boss: [['loom', 'RETURN THE HARVEST.'], ['suri', 'They were never yours.']],
    phase3: [['keel', 'On your wing, Vale. Firing.']],
    clear: [['suri', 'Catch them. Catch them all.']],
  },
];
export const BARKS = {
  taken: [['lantern', 'Gleaner has one! Above you!'], ['lantern', 'They are lifting someone!']],
  lost: [['lantern', 'We lost one. The boss grows stronger.']],
  caught: [['suri', 'Got you. Hold on.'], ['suri', 'I have you.']],
  delivered: [['lantern', 'Safe on the ground. Good.']],
  lowLives: [['lantern', 'Last jet, Suri. Fly clean.']],
  burst: [['suri', 'Storm burst!']],
  loop: [['lantern', 'They are coming back faster. Night flying.']],
};
