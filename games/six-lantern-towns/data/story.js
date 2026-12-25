// who, line, mood. Voice files are assets/voice/<key>.mp3. Lines stay under twelve words.
export const PEOPLE = { tove:{name:'Tove Lind',role:'Observer'}, iver:{name:'Iver Dahl',role:'Chart keeper'}, rask:{name:'Captain Rask',role:'Harbour Battery'} };
export const LINES = {
  open1:['tove','Six lamps. Then I go home for supper.'], open2:['iver','Tove. The chart just moved on its own.'], open3:['tove','Stars do not move, Iver.'], open4:['iver','These ones do. And they are coming down.'],
  z0a:['iver','Aim ahead of them. Let them fall into it.'], z0b:['tove','Smedvik is burning breakfast again. Good.'],
  ferry:['iver','The ferry has our powder. Keep it dry.'], burr:['iver','That one will split. Catch it high.'],
  mini0:['tove','That is not a pebble.'], boss0:['iver','Something is herding them. Break the herd first.'], end0:['tove','It chose who to hit. Rocks do not choose.'],
  z1a:['rask','Rask, Harbour Battery. You are in my sky, Lind.'], z1b:['tove','Then you take the left half.'],
  skip:['iver','They are skipping off the water!'], pair:['iver','See the thread? Break both ends together.'], warden:['iver','Your burst must open inside that ring.'],
  mini1:['rask','That one ate my whole battery.'], boss1:['iver','Two of them. Only the loud one bleeds.'], end1:['rask','Klokkenes was my home. I was too slow.'],
  z2a:['iver','Ice in the water. Mind your line of fire.'], shard:['iver','Red line first. Then it falls.'], kite:['tove','Shoot the kite, not the string.'],
  mini2:['iver','The wall is coming down!'], boss2:['tove','Peel it, then crack it.'], end2a:['iver','I matched the charts. They follow the lamps.'], end2b:['tove','Our light is what they want.'],
  z3a:['rask','Then we put the lamps out. All six.'], z3b:['tove','Dark towns are not safe. They are just dark.'], lamp:['iver','The Great Lamp is ready. Sweep it across.'],
  snuff:['iver','They are drinking the light! Get them off!'], lode:['iver','It bends your shells. Aim past it.'], brood:['tove','It is laying eggs. Lovely.'],
  mini3:['rask','Lind, I have three shells left. Yours now.'], boss3:['iver','A crown. Hit the jewels while they flare.'], end3a:['rask','One more night like this and we lose them.'], end3b:['tove','What if there were a brighter lamp?'],
  z4a:['iver','The stars will show you where. Watch them.'], z4b:['rask','Harbour Battery is with you. Go.'],
  mini4:['tove','It wants to pull me off this rock.'], boss4:['iver','The Loom. It wove the whole storm.'], loom2:['iver','Cut the threads before they touch a roof!'],
  choice1:['tove','Iver. Light the dome.'], choice2:['iver','It will all come at you.'], choice3:['tove','That is the idea.'],
  win1:['iver','It is gone. Tove, look down.'], win2:['tove','One, two, three. Four, five.'], win3:['rask','Six.'], win4:['tove','Tell them I am late for supper.'],
  lost_forge:['iver','Smedvik is dark! Reloads will drag.'], lost_bell:['iver','Klokkenes is dark! Less warning now.'], lost_ferry:['iver','Fergesund is dark! No more balloons.'],
  lost_nets:['iver','Garnholm is dark! Chains will break sooner.'], lost_oil:['iver','Oljehavn is dark! Smaller bursts.'], lost_star:['iver','Stjernvik is dark! Slower shells.'],
  last:['iver','One lamp left, Tove. One.'], over:['iver','All dark. Say the word and we relight.'], good1:['iver','Oh, well shot.'], good2:['rask','Not bad, for an astronomer.'], rest:['iver','Breathe. Pick something useful.'],
  secret:['tove','Did you see that? No? Never mind.'],
};
// cues: played at the start of a wave or stage. "scene" cues move the camera and can be skipped.
export const CUES = {
  open:{scene:true,lines:['open1','open2','open3','open4']},
  zone:[ ['z0a','z0b'], ['z1a','z1b'], ['z2a'], ['z3a','z3b'], ['z4a','z4b'] ],
  wave:{ '0-2':['ferry'],'0-3':['burr'],'1-0':['skip'],'1-1':['pair'],'1-2':['warden'],'2-1':['shard'],'2-2':['kite'],'3-0':['lamp'],'3-1':['snuff'],'3-2':['lode'],'3-3':['brood'] },
  mini:['mini0','mini1','mini2','mini3','mini4'], boss:['boss0','boss1','boss2','boss3','boss4'],
  end:[['end0'],['end1'],['end2a','end2b'],['end3a','end3b'],['win1','win2','win3','win4']],
};
export const BOSS_NAMES = ['The Drover','Hark and Hush','The White Calf','The Ember Crown','The Loom'];
export const CREWS = ['with the Stone Herd','with the Whisper Pair','with the Six Ice Plates','with the Eight Jewels','with the Six Spindles'];
