// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Everyone aboard is a plush animal. Each line is [who, words]. Radio lines stay under ten words.
export const CAST = {
  oren:  { name: 'Oren Pell', kind: 'otter', want: "Bring his sister's ship home." },
  tull:  { name: 'Tull', kind: 'walrus', want: 'Get Oren back in one piece.' },
  krell: { name: 'Dessa Krell', kind: 'raccoon', want: 'Own the ring, then get out alive.' },
  wren:  { name: 'Wren Pell', kind: 'wren', want: 'Land before the heaters quit.' },
  toll:  { name: 'Gatekeeper Brisk', kind: 'hedgehog', want: 'Collect the toll.' },
  choir: { name: 'Sister Vesper', kind: 'bat', want: 'Keep the crystals singing.' },
  haul:  { name: 'Conductor Motts', kind: 'mole', want: 'Run on time.' },
  lamp:  { name: 'Keeper Umber', kind: 'bear', want: 'Never let the lamp go out.' },
  heart: { name: 'Foreman Ramsey', kind: 'ram', want: 'Finish the drill, whatever it costs.' }
};
export const RADIO = {
  'outer.intro': [['tull', 'Morning, Oren. Ring is thick today.'], ['oren', "Then let's thin it out."]],
  'outer.w1': [['tull', 'Ride the current. It does half the work.']],
  'outer.w3': [['tull', "Small ones. Krell's scouts."]],
  'outer.rest': [['tull', 'Breathe. Something shiny is drifting out there.']],
  'outer.mini': [['krell', 'This ring is mine, otter. I have papers.'], ['oren', 'I have a cutter.']],
  'outer.minidown': [['krell', 'Lucky shot. Keep the change.']],
  'outer.w7': [['tull', 'Haulers. Watch what they drop.']],
  'outer.warn': [['tull', "That's a toll gate. A big one."]],
  'outer.boss': [['toll', 'Exact change only! No exceptions!']],
  'outer.bossdown': [['toll', 'You broke my gate!'], ['oren', 'Bill me.']],
  'outer.clear': [['tull', 'Lane is open. One down.']],
  'shards.intro': [['tull', 'Shoot the crystals. See what happens.']],
  'shards.w2': [['tull', 'The big one shields the little one.'], ['oren', 'Then I go around.']],
  'shards.rest': [['oren', 'It rings when you cut it.']],
  'shards.mini': [['krell', 'Which one is me? Guess.']],
  'shards.minidown': [['krell', 'Rude. That was a good trick.']],
  'shards.warn': [['tull', 'The whole field is humming, Oren.']],
  'shards.boss': [['choir', 'Hush. You are out of tune.']],
  'shards.bossdown': [['choir', 'Oh. That was a lovely note.']],
  'shards.clear': [['tull', "My engine's cracked. You go on ahead."]],
  'wreck.intro': [['oren', 'Whose ships are these?'], ['tull', "Don't stop to read the names."]],
  'wreck.w1': [['tull', 'If one grabs you, spin!']],
  'wreck.w2': [['tull', 'Live cables. Count the beats.']],
  'wreck.rest': [['oren', 'These are all Krell crews.']],
  'wreck.mini': [['krell', "I didn't leave them. My bosses did."]],
  'wreck.minidown': [['krell', 'Go on, then. See the core yourself.']],
  'wreck.warn': [['tull', 'Tracks are shaking. There are no tracks.']],
  'wreck.boss': [['haul', 'All aboard! Next stop, you!']],
  'wreck.bossdown': [['haul', 'We regret to announce a delay.']],
  'wreck.clear': [['oren', 'They drilled the moon. It will blow.']],
  'veil.intro': [['tull', 'Gas burns, Oren. Make it burn them.']],
  'veil.w2': [['tull', 'Too much fire? Light a cloud.']],
  'veil.rest': [['wren', 'Oren? Heaters are low. Hurry.'], ['oren', 'Wren! Hold on.']],
  'veil.mini': [['krell', 'Turn back. I mean it kindly.']],
  'veil.minidown': [['krell', 'Stubborn stuffing, you Pells.']],
  'veil.warn': [['tull', 'Something big just turned its lamp on.']],
  'veil.boss': [['lamp', 'No one puts out my light.']],
  'veil.hint': [['tull', "Cutter won't scratch it. Light the gas!"]],
  'veil.bossdown': [['lamp', 'It is so dark. Is that a star?']],
  'veil.clear': [['tull', "I've lost Wren's signal. I'm sorry."]],
  'core.intro': [['oren', "It's beating."], ['tull', 'Ride the pull. Fire on the push.']],
  'core.w1': [['tull', 'Bugs in the rocks. They steer!']],
  'core.rest': [['tull', 'Let go of the throttle. Listen.']],
  'core.mini': [['tull', 'That hill is walking.']],
  'core.minidown': [['oren', 'Good night, hill.']],
  'core.w7': [['krell', "Pell, the drill won't stop. Help me."]],
  'core.warn': [['oren', 'There it is. The heart.']],
  'core.boss': [['heart', 'One more metre and we are rich!']],
  'core.bossdown': [['heart', 'We dug too deep. Run!']],
  'escape.start': [['tull', 'Moon is coming down. Fly, Oren! Fly!']],
  'escape.krell': [['krell', "Engine's dead. Don't stop for me."]],
  'escape.tow': [['oren', 'Grab the line, Krell.'], ['krell', 'You soft-hearted fool. Thank you.']],
  'escape.left': [['tull', 'Keep going. Keep going.']]
};
// Story scenes. cam: which shot. Every scene can be skipped.
export const SCENES = {
  opening: { shots: [
    { cam: 'moon', set: 0, lines: [['tull', 'Last winter, the moon Vesk broke in half.'], ['tull', 'The pieces shut the only road home.']] },
    { cam: 'pilot', set: 0, lines: [['wren', "Oren? We're stuck outside. Forty of us."], ['oren', 'Keep the kettle on, Wren. I am coming.']] }
  ] },
  s1: { shots: [{ cam: 'fly', set: 1, lines: [['tull', 'Blue Shards ahead. My tug took a hit.'], ['oren', 'How bad?'], ['tull', 'I can still talk. Unfortunately for you.']] }] },
  s2: { shots: [{ cam: 'pilot', set: 2, lines: [['oren', 'Tull, these wrecks have bunks. And tiny boots.'], ['tull', 'The company cut them loose. Saved fuel.'], ['oren', 'Then the lane is for them, too.']] }] },
  s3: { shots: [{ cam: 'fly', set: 3, lines: [['krell', 'Pell. The drill is still running down there.'], ['krell', 'When the core goes, the ring goes.'], ['oren', 'Then I will be quick.']] }] },
  s4: { shots: [{ cam: 'pilot', set: 4, lines: [['tull', 'No signal from Wren. Nothing at all.'], ['oren', "She's out there. She hates being late."], ['tull', 'One heart left to cut, then.']] }] },
  endTow: { shots: [
    { cam: 'lane', set: 5, lines: [['wren', 'Oren! We can see lights! We can see home!'], ['oren', 'Go straight in. The road is clear.']] },
    { cam: 'crew', set: 5, lines: [['krell', 'I suppose I owe you a cutter.'], ['tull', 'She owes us a tug as well.'], ['wren', 'You came. And you brought a friend.'], ['oren', 'Kettle still on?']] }
  ] },
  endAlone: { shots: [
    { cam: 'lane', set: 5, lines: [['wren', 'Oren! We can see lights! We can see home!'], ['oren', 'Go straight in. The road is clear.']] },
    { cam: 'crew', set: 5, lines: [['wren', 'You came.'], ['tull', 'A pod just called in. It was Krell.'], ['oren', 'Good. Save her a cup.'], ['wren', 'Kettle is still on.']] }
  ] }
};
export const LOGS = [
  'Company log 1. Toll income is up. Nobody has asked why the moon hums.',
  'Company log 2. The crystals repeat what they hear. They have learned the word "stop".',
  'Company log 3. Crew nine asked for a tow. Reply: buy one.',
  'Company log 4. The lamp keeper has not slept since we started the drill.',
  'Company log 5. The heart is not ore. It is older than the moon. Drilling continues.'
];
