// Aurora Hauler. Produced by Jack Orville Rose Jr. Everyone is a plush animal. Road lines stay under ten words, scene lines under twelve.
export const CAST = {
  nell: { name: 'Nell', role: 'Driver, Rover Six', want: 'Get Gran warm.' }, dov: { name: 'Dov', role: 'Gunner', want: 'See his name on something.' }, oona: { name: 'Oona', role: 'Engineer', want: 'Keep the core lit.' }, moss: { name: 'Moss', role: 'Dispatch', want: 'Bring every rover home.' },
  cass: { name: 'Cass', role: 'Rover Nine', want: 'Get there first.' }, gran: { name: 'Gran', role: 'Farhold', want: 'Finish the blanket.' }, burl: { name: 'Burl', role: 'Yard boss', want: 'Nobody leaves his yard.' }, madge: { name: 'Madge', role: 'Driller', want: 'Dig until it stops being fun.' },
  lune: { name: 'Lune', role: 'Bridge keeper', want: 'Keep weight off the ice.' }, quill: { name: 'Marshal Quill', role: 'Drone command', want: 'Follow orders to the letter.' }, osk: { name: 'Warden Osk', role: 'Polar Dome', want: 'Never lose another rover.' }
};
const L = (...a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
export const RADIO = {
  'A.0': L('moss', 'Rover Six, road is yours.', 'nell', 'Rolling.'), 'B.0': L('dov', 'Low bars. Everybody duck!'), 'C.0': L('moss', 'Those lifts still work. Mostly.'), 'D.0': L('oona', 'Hot pipes. Mind my paint.'), 'E.0': L('moss', 'Yard ahead. Burl is on shift.'),
  'F.0': L('moss', 'Craters now. Lots of them.'), 'G.0': L('oona', 'Steam vents. Drive onto one!', 'nell', 'Onto one?'), 'H.0': L('dov', 'Umbrellas? Gold shots go through.'), 'I.0': L('moss', 'Snowballs. Big ones. Jump.'), 'J.0': L('oona', 'The ground is humming.'),
  'K.0': L('moss', 'Bridge ahead. Go gently. Actually, go fast.'), 'L.0': L('dov', 'Icicles! Shoot them first!'), 'M.0': L('nell', 'The road is swinging.'), 'N.0': L('oona', 'Cracks are following us, Nell.'), 'O.0': L('moss', 'Last span. Do not stop.'),
  'P.0': L('moss', 'Red line means duck or jump.'), 'Q.0': L('oona', 'Shoot the green crystals!'), 'R.0': L('dov', 'Above us. And in front. Great.'), 'S.0': L('nell', 'Moss? Moss, come in.', 'dov', 'Nothing. Just static.'), 'T.0': L('dov', 'That is a lot of eggs.'),
  'U.0': L('nell', 'Follow the lamps.'), 'V.0': L('oona', 'Wind is shoving us back. Push!'), 'W.0': L('dov', 'Tracks. Somebody was here before us.'), 'X.0': L('nell', 'Everything at once, then.'), 'Y.0': L('oona', 'Inner ring. The core is singing.'), 'Z.0': L('nell', 'Hold on, Gran.'),
  'xA.0': L('moss', 'Night run, Six. No lights, no mercy.'), 'xF.0': L('dov', 'I miss the lamps already.'), 'xK.0': L('oona', 'Thinner ice. Same us.'), 'xP.0': L('moss', 'They remember you up there.'), 'xU.0': L('nell', 'One more time. For the blankets.'),
  'rest.0': L('oona', 'Core is steady. So am I.'), 'rest.1': L('oona', 'I gave the core our cabin heat.', 'dov', 'That explains my feet.'), 'rest.2': L('oona', 'Our heat makes the cracks, Nell.', 'nell', 'Then we never stop.'), 'rest.3': L('dov', 'It is quiet. I hate it.', 'nell', 'So talk to me.'), 'rest.4': L('nell', 'Hear that? Somebody is knitting.'),
  'warn.nine': L('cass', 'Move over, bunny. My delivery.'), 'boss.nine': L('cass', 'Eat snow!'), 'down.nine': L('cass', 'Fine! You take the bumpy road.'),
  'warn.gantry': L('moss', 'Nell, the crane is walking.'), 'boss.gantry': L('burl', 'Nobody leaves my yard!'), 'phase.gantry': L('burl', 'I just painted that!'), 'down.gantry': L('burl', 'My yard! My beautiful yard!'),
  'warn.crab': L('dov', 'Is that a crab?'), 'boss.crab': L('madge', 'Say hello to my crab!'), 'down.crab': L('madge', 'Aw. He was nearly friendly.'),
  'warn.auger': L('oona', 'Something is under us.'), 'boss.auger': L('madge', 'Mind your feet! Drilling!'), 'phase.auger': L('madge', 'Ha! She likes you!'), 'down.auger': L('madge', 'Worth it. Best hole ever.'),
  'warn.hook': L('nell', 'Do not jump. Trust me.'), 'boss.hook': L('lune', 'Turn around. Please.'), 'down.hook': L('lune', 'You are very stubborn toys.'),
  'warn.shear': L('moss', 'I hear a saw.'), 'boss.shear': L('lune', 'I will cut the road first.'), 'phase.shear': L('lune', 'You will sink us all!'), 'down.shear': L('lune', 'Then go. Go quickly.'),
  'warn.twins': L('dov', 'Two of them. Very rude.'), 'boss.twins': L('quill', 'Regulation crossfire. Begin.'), 'down.twins': L('quill', 'That is not in the manual.'),
  'warn.rookery': L('oona', 'It has a shield. Find a crystal!'), 'boss.rookery': L('quill', 'You are out of bounds, rover.'), 'phase.rookery': L('quill', 'This is highly irregular!'), 'down.rookery': L('quill', 'I shall write a stern report.'),
  'warn.four': L('nell', 'Rover Four? They vanished years ago.'), 'boss.four': L('osk', 'Old wheels still turn, little ones.'), 'down.four': L('dov', 'Nobody inside. Just a kettle, warm.'),
  'warn.warden': L('nell', 'That is not a lighthouse.'), 'boss.warden': L('osk', 'No more rovers. No more losses.'), 'phase.warden': L('osk', 'Heat breaks ice! Ice breaks hearts!'), 'down.warden': L('osk', 'You are still standing. How?'),
  'choice': L('oona', 'Old vent, right here. Drop it?', 'nell', 'Or we drive it home.')
};
// Scenes: each shot is [camera, lines]. Hold to skip.
export const SCENES = {
  z0: { at: 'base', shots: [['wide', L('moss', 'Farhold lost its heat last night.')], ['nell', L('nell', 'My gran lives in Farhold.')], ['oona', L('oona', 'One reactor core. One rover. Lots of ice.')], ['trio', L('dov', 'Do I get my name on the side?', 'nell', 'Get in, Dov.')]] },
  z1: { at: 'road', shots: [['wide', L('moss', 'You broke a crane, Six.')], ['nell', L('nell', 'It started it.')], ['cass', L('cass', 'I know a shorter road. You will not.')]] },
  z2: { at: 'road', shots: [['oona', L('oona', 'I turned off our heater to feed the core.')], ['trio', L('dov', 'I cannot feel my beak.', 'nell', 'Share my scarf.')], ['wide', L('moss', 'Bridge next. It is older than I am.')]] },
  z3: { at: 'road', shots: [['oona', L('oona', 'The core is melting the road behind us.')], ['nell', L('nell', 'Then the road only works once.')], ['wide', L('moss', 'Storm on the ridge. I may lose you.', 'nell', 'You never lose anybody.')]] },
  z4: { at: 'road', shots: [['wide', L('cass', 'Six, go! I will keep them busy.')], ['nell', L('nell', 'Cass! Cass, answer me.')], ['trio', L('dov', 'She called us Six. Not bunny.', 'oona', 'Then we get there. For both of them.')]] },
  give: { at: 'end', shots: [['osk', L('osk', 'I lost Rover Four out there. I locked the door.')], ['oona', L('oona', 'Core is in the vent. Feel that?')], ['wide', L('moss', 'Six! Farhold is lighting up! All of it!')], ['cass', L('cass', 'Took you long enough, bunny.')], ['gran', L('gran', 'You are late, and your ears are cold.', 'nell', 'Hi, Gran.')]] },
  drive: { at: 'end', shots: [['osk', L('osk', 'The last mile will not hold you.')], ['nell', L('nell', 'It only has to hold once.')], ['wide', L('moss', 'Six! I can see your light from here!')], ['cass', L('cass', 'I drove behind you the whole way.')], ['gran', L('gran', 'I knitted three scarves. Sit down.', 'nell', 'Make it four, Gran.')]] }
};
