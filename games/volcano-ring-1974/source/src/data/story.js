// Volcano Ring 1974. Produced by Jack Orville Rose Jr. The story: garage talk before and after cups, and short radio lines on the straights.
export const SCENES = {
  intro: { who: ['lena', 'tobias'], car: 'special', lines: [
    ['tobias', 'She starts. That is more than I expected.'], ['lena', 'She does more than start, Tobias.'], ['tobias', 'You built a racing car from a fence, Lena.'], ['lena', 'And a tractor. Do not forget the tractor.'], ['tobias', 'The factories will laugh.'], ['lena', 'Let them. I only want to win once, in my own car.'] ] },
  pit: { who: ['lena', 'viktor', 'tobias'], car: 'special', lines: [
    ['viktor', 'Miss Marsh. You drew very nice springs for me.'], ['lena', 'You signed your name on them, Viktor.'], ['viktor', 'A champion\'s name sells better. Good luck out there.'], ['tobias', 'Breathe. Then beat him by the bell tower.'] ] },
  pitEnd: { who: ['lena', 'minnow', 'tobias'], car: 'special', lines: [
    ['minnow', 'That was brilliant! Do you need a teammate?'], ['lena', 'I need a second car first, Minnow.'], ['tobias', 'We need a second everything.'] ] },
  lava: { who: ['lena', 'duke', 'tobias'], car: 'special', lines: [
    ['duke', 'Nice shed. I am buying it on Friday.'], ['lena', 'It is not for sale, Duke.'], ['duke', 'Your landlord disagrees. Win the purse or pack.'], ['tobias', 'So. No pressure at all.'] ] },
  lavaEnd: { who: ['lena', 'ivo', 'tobias'], car: 'special', lines: [
    ['ivo', 'Hares belong in fields. Not on mountains.'], ['lena', 'Then why was I looking at you in my mirrors?'], ['tobias', 'The rent is paid. The gearbox is not.'] ] },
  palm: { who: ['lena', 'coco', 'tobias'], car: 'special', lines: [
    ['coco', 'You took my front page, darling.'], ['lena', 'I took third place. They took the photograph.'], ['coco', 'It will rain on Sunday. Rain is very photogenic.'], ['tobias', 'Soft hands in the wet, Lena. Soft feet too.'] ] },
  palmEnd: { who: ['lena', 'saskia'], car: 'special', lines: [
    ['saskia', 'I read the old drawings. They are in your handwriting.'], ['lena', 'Why tell me now?'], ['saskia', 'I like to beat the right person.'] ] },
  sea: { who: ['lena', 'tobias', 'viktor'], car: 'special', lines: [
    ['viktor', 'Come back to Halden Werke. A real car. A real wage.'], ['lena', 'And my name on it?'], ['viktor', 'Do not be difficult.'], ['tobias', 'Nobody would blame you for saying yes.'] ] },
  seaEnd: { who: ['lena', 'tobias'], car: 'special', lines: [
    ['tobias', 'The frame is cracked right through.'], ['lena', 'Can you mend it?'], ['tobias', 'I never hurry a bolt.'], ['tobias', 'Tonight I will hurry one.'] ] },
  crater: { who: ['lena', 'minnow', 'tobias'], car: 'special', lines: [
    ['minnow', 'I brought you our spare steel. Do not tell my boss.'], ['tobias', 'And Saskia left a wheel. Someone left coffee.'], ['lena', 'The car is made of everyone now.'], ['tobias', 'Then drive it like that.'] ] },
  ring: { who: ['lena', 'tobias'], car: 'special', lines: [
    ['tobias', 'The mountain is awake. They will still race.'], ['lena', 'It let us build a road on it. We should say thank you.'], ['tobias', 'One race, Lena. In your own car.'] ] },
  win: { who: ['lena', 'tobias', 'viktor', 'saskia', 'minnow', 'duke', 'coco', 'ivo'], car: 'special', cheer: 1, lines: [
    ['minnow', 'She did it! The fence did it!'], ['viktor', 'The springs, Miss Marsh. I will correct the drawings.'], ['duke', 'Keep your shed. I would only have painted it.'], ['ivo', 'Hares can climb. I will say it once.'], ['saskia', 'Next year, I beat you.'], ['coco', 'Smile, darling. This one is your front page.'], ['tobias', 'So. You won one, in your own car. What now?'], ['lena', 'Now we build a second one.'] ] },
  lose: { who: ['lena', 'tobias'], car: 'special', lines: [ ['tobias', 'Not today.'], ['lena', 'The car was good enough. I was early on the brakes.'], ['tobias', 'Then we go again. The mountain is not leaving.'] ] }
};
export const RADIO = { // said on straights only, by Tobias unless named
  go: ['Clean start. Let them trip over each other.', 'Easy on the first corner. It never moves.'],
  up: ['Good. Next one is already nervous.', 'That is a place. Take another.', 'He did not see you. Lovely.'],
  down: ['Do not chase. Wait for the corner.', 'You lost one. You know where to find him.'],
  lead: ['You are leading. Do not look back.', 'Nobody in front but the mountain.'],
  last: ['Last lap, Lena. Watch the road ahead.', 'One lap. Drive the one you dreamed.'],
  best: ['Best lap of the race. I wrote it down twice.', 'That was quick. Do it again.'],
  hit: ['I built that once already, you know.', 'The car has corners now. Mind them.'],
  spin: ['The road is behind you, dear.'], draft: ['Sit in his air, then step out.'], cut: ['Risky road. Quick, if you are neat.'], wet: ['It is like glass. Soft hands.'],
  rockfall: ['Rocks on the road! Take the market!'], lavaflow: ['Lava across the mile! Use the mine road!'], flood: ['The river is over the road! Take the causeway!'], wave: ['The sea is over the wall! Up to the promenade!'], eruption: ['The mountain is open! Cross the crater floor!'],
  part: ['Was that one of mine? Bring it home.'], qual: ['One lap against the watch. Make it tidy.'], p1: ['You won. I am sitting down.'], p3: ['On the podium. Good work.'], p7: ['We finished. That counts for something.']
};
export const TAUNT = { viktor: ['Factory car coming through.', 'You are in the photograph. Behind me.'], duke: ['Mind your paint, sweetheart.', 'Big car. Small road.'], coco: ['Did they get that on film?', 'Sideways is prettier.'], ivo: ['Up here is mine, hare.'], saskia: ['Clean pass. As usual.', 'You are braking early.'], minnow: ['Sorry! Sorry! Coming past!', 'Oh! Hello, Lena!'] };
