// Cathedral of Light - the story. Every line under 12 words. Produced by Jack Orville Rose Jr
// shot: [camera, [ [who, x, z, turn, mood] ... ], speaker, line, extra]
const W = 'wren', B = 'bellwether', S = 'sable', G = 'grumble', M = 'mouse';
export const NAMES = { wren:'Wren', bellwether:'Mr. Bellwether', sable:'Sable', grumble:'Grumble', mouse:'Choir mouse' };
export const STORY = {
  crypt0:{ place:'crypt', shots:[
    ['wide', [[W,-.4,0,.3,'idle']], W, 'Every window in here is sealed shut.', { ball:[.7,0] }],
    ['two', [[W,-.7,.1,.5,'point'],[B,.8,-.1,-.5,'idle']], B, 'My cathedral has been dark since I was a lamb.', {}],
    ['close', [[W,0,.1,.1,'wave']], W, 'I have a steel ball. I can fix dark.', { ball:[.62,.3] }],
    ['two', [[B,-.75,0,.45,'shy'],[S,.8,0,-.4,'point']], S, 'I will open more windows than the bird.', {}],
    ['close', [[W,0,.1,-.2,'cheer']], W, 'All I want is to see the sun in here.', {}] ] },
  crypt10:{ place:'crypt', shots:[
    ['wide', [[W,-1,.2,.6,'idle'],[B,-2,-.2,.5,'idle']], B, 'The glass is growing back.', { key:[1.2,.2] }],
    ['close', [[W,0,0,.4,'shy']], W, 'Walls are not supposed to heal.', {}],
    ['two', [[W,-.6,.1,.5,'point'],[S,.9,-.1,-.5,'idle']], S, 'Break the gold one. It feeds the rest.', { key:[.15,.7] }] ] },
  nave0:{ place:'nave', shots:[
    ['wide', [[W,-.7,.1,.4,'cheer'],[B,.8,0,-.4,'idle'],[M,-2,-.6,.4,'idle'],[M,2.1,-.7,-.4,'idle']], B, 'Mind the tall panes. My mother chose those colors.', {}],
    ['close', [[W,0,0,.1,'idle']], W, 'I will be very careful with my wrecking ball.', { ball:[.62,.35] }] ] },
  nave10:{ place:'nave', shots:[
    ['wide', [[W,-1.1,.1,.6,'shy'],[B,1.0,0,-.5,'sad']], B, 'That one had her name on it.', { shards:[0,.3] }],
    ['close', [[W,0,0,.35,'sad']], W, 'I am so sorry. I only saw a wall.', {}],
    ['close', [[B,0,0,-.2,'idle']], B, 'Save me one blue piece, please.', {}],
    ['two', [[W,-.55,.15,.5,'hug'],[B,.6,0,-.5,'hug']], W, 'I will save every piece.', { shards:[0,.9] }] ] },
  rose0:{ place:'rose', shots:[
    ['wide', [[W,-.8,.1,.5,'cheer'],[S,.9,0,-.5,'idle']], S, 'Look, clouds. We climbed above the weather.', {}],
    ['close', [[W,0,0,.2,'idle']], W, 'Do you hear tiny snoring?', {}] ] },
  rose10:{ place:'rose', shots:[
    ['wide', [[W,-1.4,.3,.6,'shy'],[G,.6,-.1,-.3,'sleep'],[G,1.35,.1,-.2,'sleep','#e8c0d0',.62],[G,-.05,.25,.2,'sleep','#c8e0c0',.58]], W, 'There are babies asleep behind the glass.', {}],
    ['close', [[G,0,0,.1,'idle']], G, 'Shh. The wall keeps them warm.', {}],
    ['two', [[W,-.7,.1,.5,'idle'],[G,.7,0,-.4,'talk']], W, 'So it is not a lock. It is a blanket.', {}],
    ['close', [[G,0,0,-.2,'shy']], G, 'I only blocked the ramps to stop the noise.', {}] ] },
  loft0:{ place:'loft', shots:[
    ['wide', [[S,-.8,.1,.4,'cheer'],[W,.8,.1,-.4,'idle']], S, 'Last one to the top bell is stuffing.', {}],
    ['close', [[W,0,0,.2,'idle']], W, 'Sable, wait. The babies need this wall.', {}] ] },
  loft10:{ place:'loft', shots:[
    ['wide', [[W,-1,.1,.5,'sad'],[G,.9,0,-.4,'sad'],[G,1.6,.2,-.4,'shy','#e8c0d0',.6]], G, 'It is snowing on them now.', { shards:[0,.5] }],
    ['close', [[W,0,0,-.1,'sad']], W, 'I broke their blanket. I should just stop.', {}],
    ['two', [[S,-.6,.1,.5,'idle'],[W,.65,.05,-.5,'sad']], S, 'I went ahead. It got lonely up there.', {}],
    ['close', [[S,0,0,.2,'hug']], S, 'Here. Take my scarf. Then we finish together.', {}] ] },
  dome0:{ place:'dome', shots:[
    ['wide', [[W,-.9,.15,.4,'idle'],[S,.1,0,0,'idle'],[B,1.2,-.1,-.4,'idle']], B, 'The storm is the only warm thing up here.', {}],
    ['close', [[W,0,0,.1,'point']], W, 'No. The sun is. It is right outside.', {}] ] },
  dome19:{ place:'dome', shots:[
    ['wide', [[W,-1.0,.2,.5,'idle'],[G,.9,.0,-.4,'shy'],[G,1.6,.2,-.4,'shy','#e8c0d0',.6]], G, 'If you open this one, they lose the last wall.', { key:[0,-.5] }],
    ['close', [[W,0,0,.2,'idle']], W, 'Sun is warmer than glass. I promise.', {}],
    ['two', [[W,-.55,.1,.4,'point'],[G,.6,0,-.3,'cheer']], G, 'Then swing it gently, bird.', { ball:[0,.7] }] ] },
  ending:{ place:'dome', lit:1, shots:[
    ['wide', [[W,-.5,.3,.2,'cheer'],[B,-1.6,-.2,.3,'cheer'],[S,.7,.1,-.2,'cheer'],[G,1.7,-.1,-.3,'cheer'],[G,1.15,.6,-.2,'cheer','#e8c0d0',.6],[G,2.2,.5,-.4,'cheer','#c8e0c0',.58]], '', 'Sunlight floods the hall.', { sun:1 }],
    ['close', [[G,-.45,0,.2,'cheer','#e8c0d0',.7],[G,.45,.05,-.2,'cheer','#c8e0c0',.68]], G, 'They woke up. They are smiling.', { sun:1 }],
    ['two', [[B,-.65,0,.4,'talk'],[W,.65,.1,-.4,'shy']], B, 'I kept the blue piece. Look how it shines.', { shards:[0,.8], sun:1 }],
    ['two', [[S,-.6,.1,.4,'talk'],[W,.6,.1,-.4,'cheer']], S, 'You win, bird. Same time tomorrow?', { sun:1 }],
    ['close', [[W,0,.1,0,'wave']], W, 'I just wanted to see the sun in here.', { sun:1 }] ] },
};
export const CREDITS = [
  ['Cathedral of Light'], ['Produced by Jack Orville Rose Jr'], ['Plush cast','Wren Oster, Mr. Bellwether, Sable Quill, Grumble, the choir mice'],
  ['Made for this game','Windows, rules, story, characters, places, music, sounds, menus and icon'],
  ['Stone, wood and floor photographs','Poly Haven, public domain (CC0)'], ['Letters','Bungee by The Bungee Project Authors. Rubik by The Rubik Project Authors. SIL Open Font License 1.1'],
  ['3D library','Three.js by the three.js authors, MIT License'], ['Windows app','Electron and Chromium. Their licenses are in the program folder'], ['Thank you','For letting the light in.'] ];
