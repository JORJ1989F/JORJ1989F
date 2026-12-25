// Volcano Ring 1974. Produced by Jack Orville Rose Jr. The plush cast and how each one drives.
export const DRIVERS = {
  lena:   { name: 'Lena Marsh',    animal: 'hare',     team: 'Privateer',    car: 'special',  color: '#F58A72', bio: 'Built her own car because nobody would sell her one.' },
  viktor: { name: 'Viktor Halden', animal: 'lion',     team: 'Halden Werke', car: 'werke12',  color: '#8E1420', pace: .012, courage: .02, steady: .9, defend: 1.0, push: .5, hill: 0, rain: .0,  bio: 'Champion three times. Signed his name on Lena\'s suspension drawings.' },
  saskia: { name: 'Saskia Rook',   animal: 'raven',    team: 'Halden Werke', car: 'werke12b', color: '#3A3F4C', pace: .010, courage: .0,  steady: 1.0, defend: .5, push: .15, hill: 0, rain: .02, bio: 'Never spins. Never smiles. Lena beat her once, in the rain.' },
  duke:   { name: 'Duke Pomeroy',  animal: 'bulldog',  team: 'Pomeroy Oil',  car: 'oiler',    color: '#1F4D36', pace: -.002, courage: .06, steady: .6, defend: .7, push: 1.0, hill: -.01, rain: -.01, bio: 'Owns the oil, the garage next door and, he hopes, yours.' },
  ivo:    { name: 'Ivo Krantz',    animal: 'goat',     team: 'Pomeroy Oil',  car: 'climber',  color: '#E8C547', pace: -.006, courage: .02, steady: .55, defend: .4, push: .4, hill: .035, rain: .0, bio: 'Mountain goat. Says hares belong in fields.' },
  coco:   { name: 'Coco Bellamy',  animal: 'flamingo', team: 'Azurine',      car: 'arrow',    color: '#F08CA8', pace: -.004, courage: .05, steady: .4, defend: .3, push: .3, hill: 0, rain: .015, bio: 'Drives sideways for the cameras. Lena got the front page anyway.' },
  minnow: { name: 'Minnow Tait',   animal: 'mouse',    team: 'Azurine',      car: 'dart',     color: '#2E7FC1', pace: -.010, courage: -.03, steady: .5, defend: .05, push: 0, hill: 0, rain: -.02, bio: 'Quick alone, nervous in company. Asked Lena for a job twice.' },
  tobias: { name: 'Tobias Crank',  animal: 'tortoise', team: 'Privateer',    car: 'marshal',  color: '#6F8A5B', bio: 'Mechanic. Has never hurried a bolt.' }
};
export const RIVALS = ['viktor', 'saskia', 'duke', 'ivo', 'coco', 'minnow'];
export const CLUB = [['Pip Sorrel', 'hedgehog', 41], ['Aldo Brine', 'otter', 42], ['Mags Tuffet', 'sheep', 43], ['Benno Clod', 'badger', 44], ['Orla Finch', 'duck', 45], ['Gus Marrow', 'pig', 46]].map(([name, animal, no], i) => ({ id: 'club' + i, name, animal, no, team: 'Clubman', car: 'clubman', color: '#C9803A', club: 1, pace: -.03, courage: -.05, steady: .6, defend: 0, push: 0, hill: 0, rain: 0 }));
