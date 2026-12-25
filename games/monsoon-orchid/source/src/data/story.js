// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Short scenes: who, line, and where to look. Every line is under twelve words.
export const NAMES = { ilse: 'Ilse', vash: 'Cornelius Vash', teo: 'Teo Blunt', tortoise: 'Nan Obi', otter: 'Old Bram', monkey: 'Suri', mole: 'Pod', goat: 'Edda' };
export const SCENES = {
  fern: [['tortoise', 'The big rain is early. Every orchid here will drown.', 'point'], ['ilse', 'Not if I reach them first.'], ['vash', 'My dear, they will look splendid on my shelf.', 'point']],
  tar: [['otter', 'Tar breathes, see. Up, then down. Mind when it does.', 'point'], ['ilse', 'And the rare ones?'], ['otter', 'A gent in a tall hat dug them all up.']],
  gorge: [['monkey', 'Wait for the gust, then jump with it.', 'point'], ['ilse', 'Vash is selling them, isn\u2019t he?'], ['monkey', 'Worse. He dries them. They never bloom again.']],
  caves: [['mole', 'Lost my spectacles. Lost the way, too.'], ['ilse', 'My lamp is low, Pod.'], ['mole', 'The mushrooms remember feet. Walk near and they wake.', 'point']],
  ridge: [['goat', 'Above the clouds there is soil no flood can touch.', 'point'], ['ilse', 'Then that is where they\u2019ll grow.'], ['vash', 'Not one step further! Boys, your nets!', 'point']]
};
export const BOSSLINE = { fernB: ['Horn-Father', 'He guards the gate'], tarB: ['The Seep Mother', 'She was here before the tar'], gorgeB: ['The Gale Hornbill', 'It thinks the wind is its own'], cavesB: ['The Pale Listener', 'She cannot see. She can hear you run'], ridgeB: ['Vash\u2019s Harvester', 'Everything he ever took, on wheels'] };
export const TEO = { fern: 'I\u2019m not stuck. I\u2019m studying this log.', tar: 'I\u2019m well ahead of you. Slightly lower, too.', gorge: 'Admiring the view. Upside down is better.', caves: 'Is that you, Ilse? I meant to be here.', ridge: 'I found the top! Then I found the bottom.' };
export const THANKS = { tortoise: 'My kettle! Tea first, flood later.', otter: 'My watch! Still ticking, like me.', monkey: 'My bucket! You\u2019re a friend for life.', mole: 'My spectacles! Oh. You\u2019re a red panda.', goat: 'My compass! Now I\u2019ll stop walking in circles.' }; export const ASK = { tortoise: 'Seen my kettle? I dropped it on the low road.', otter: 'Lost my watch on the low road, I did.', monkey: 'My good bucket fell down the low road.', mole: 'My spectacles are on the low road. Somewhere.', goat: 'I left my compass on the low road.' };
export const ENDING = [['ilse', 'Deep soil. High ground. This is the place.', 'hold'], ['vash', 'You could have been rich!', 'stuck'], ['teo', 'I helped. Everyone saw me help.', 'cheer'], ['goat', 'Hush, both of you. Look.', 'point'], [null, 'The last orchid blooms in safe soil.']];
