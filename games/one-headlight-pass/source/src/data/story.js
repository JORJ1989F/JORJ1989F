// Every scene and radio line. who, line, mood. Lines stay under twelve words.
// w = where the camera looks: a both, t Tomas, m Mags, c the car, r the guest
export const SCENES={
 intro:{title:'The night shift',set:['tomas','mags'],lines:[
  ['mags','Tomas. Your right lamp is dead again.','worried','a'],['tomas','I have one left.','calm','t'],['mags','For the whole pass? In this fog?','worried','m'],
  ['tomas','There is a little owl at Hospital Lane. Button fever.','sad','t'],['tomas','I promised the medicine before sunrise.','calm','t'],
  ['mags','Then win the Night Post. Winners get the pass.','proud','m'],['tomas','I only want to deliver one box.','calm','c'],['mags','Same road. Trust the posts. Amber left, white right.','happy','a']]},
 cup1:{title:'The first cost',set:['tomas','mags','dunya'],lines:[
  ['dunya','That was my route, badger.','angry','r'],['tomas','It can be yours again. After tonight.','calm','t'],['dunya','After tonight there are six of us asking.','proud','r'],
  ['mags','Pine Bends next. Lorries, wet needles, no manners.','worried','m'],['tomas','How long until sunrise?','worried','t'],['mags','Long enough. If you stop chatting.','happy','a']]},
 cup2:{title:'Sap on the bonnet',set:['tomas','mags','bram'],lines:[
  ['bram','Your engine sounds like my knees.','calm','r'],['tomas','It has done four hundred thousand.','proud','t'],['bram','So have my knees. Still want my jack back.','calm','r'],
  ['mags','The box, Tomas. Is it still cold?','worried','m'],['tomas','Cold enough. Not for ever.','sad','c']]},
 cup3:{title:'What Vesper said',set:['tomas','mags','vesper'],lines:[
  ['vesper','You are going to Hospital Lane.','sad','r'],['tomas','You know the place?','calm','t'],['vesper','The little owl is mine. Her name is Pip-Noll.','sad','r'],
  ['tomas','Then why race me?','worried','t'],['vesper','I did not know it was you carrying it.','sad','r'],['mags','The ice in that box melts at sunrise.','worried','m'],
  ['tomas','Then I do not stop at the top.','proud','t'],['vesper','I still cannot let you win. Rules are rules.','proud','r']]},
 cup4:{title:'The low point',set:['tomas','mags'],lines:[
  ['mags','I heard that engine from down here.','worried','m'],['tomas','It coughs when it climbs.','sad','t'],['mags','It is dying, Tomas. One more pass. Maybe.','sad','c'],
  ['tomas','One more is all I need.','calm','t'],['mags','Then I will be on the radio.','calm','a']]},
 final:{title:'One box, one lamp',set:['tomas','mags'],lines:[
  ['mags','Nobody is racing tonight. They all pulled out.','worried','m'],['tomas','All six?','worried','t'],['mags','Fog, they said. Ice, they said. Go.','sad','m'],
  ['tomas','Whole pass. One go.','calm','c'],['mags','Before sunrise.','calm','a']]},
 ending:{title:'Before sunrise',set:['tomas','vesper','owlet','lamb'],place:'hospital',lines:[
  ['lamb','You are the badger with the box.','happy','r'],['tomas','Is it still cold?','worried','t'],['lamb','It is perfect.','happy','r'],
  ['owlet','Did you see my lamp in the window?','happy','r'],['tomas','I saw all of them.','happy','t'],['vesper','You had one headlight.','calm','r'],['tomas','I had seven.','happy','a']]}
};
// radio: said on the road, only on a straight. at = share of the whole race
export const RADIO={
 millrace:[[.10,'mags','Wide road. Learn how she slides.'],[.55,'pim','Is that you? You are quite loud.']],
 market:[[.12,'mags','Mind the fountain. It does not move.'],[.60,'bram','No rush. Rush is how paint happens.']],
 bell:[[.10,'mags','Village lamps are flickering. Keep to the posts.'],[.70,'dunya','See? You do not need lamps to lose.']],
 ladder:[[.10,'mags','Three hairpins. Brake straight, then turn.'],[.55,'gorran','There is a shorter way. Just saying.']],
 kettle:[[.12,'mags','Humpback bridge ahead. You will not see over.'],[.62,'ilse','Behind me is a lovely place. Stay there.']],
 owlwood:[[.10,'mags','Wind is up. Old pines do not like it.'],[.86,'mags','Tree down! Go round it!']],
 ledge:[[.10,'mags','Wall on one side. Nothing on the other.'],[.56,'gorran','My shortcut is legal. I drew the map.']],
 bore:[[.12,'mags','Half a kilometre of tunnel. It bends inside.'],[.60,'ilse','One lamp each, one winner. Me.']],
 slate:[[.10,'mags','Loose slate up there. Watch for red lamps.'],[.86,'mags','Rocks! Red lamps! Move over!']],
 cairn:[[.10,'mags','Snow lets go early. So brake early.'],[.58,'vesper','You drive like someone waiting for daylight.']],
 saddle:[[.10,'mags','The wind will push. Lean back at it.'],[.60,'dunya','I nearly hit that. You nearly did not.']],
 observatory:[[.10,'mags','One corner up there goes on for ever.'],[.88,'vesper','Look up, badger. Just once.']],
 thaw:[[.10,'mags','Shiny is wet. Dull is ice.'],[.60,'pim','I can smell breakfast. Can you?']],
 sanatorium:[[.12,'mags','Long avenue. Then all the brakes you own.'],[.62,'vesper','The sky is changing. Hurry. Please.']],
 delivery:[[.05,'mags','Box is cold. Road is clear. Go.'],[.16,'tomas','Passing the mill. All dark.'],[.33,'mags','Tunnel. Take your time. Not too much.'],[.50,'mags','That cough. Keep the revs up!'],[.60,'tomas','Mags. She is losing power.'],[.665,'vesper','Tomas. Look down the hill.'],[.76,'bram','Follow my lamp. Then the next one.'],[.82,'pim','Me! That one is me!'],[.88,'dunya','Your route tonight. Go on.'],[.93,'vesper','She is awake. She is at the window.']]
};
export const CREDITS=[['One Headlight Pass',''],['Produced by','Jack Orville Rose Jr'],['Built with','Claude'],['','Every animal, car, road, texture, sound and song\nwas made for this game.'],['Type','Racing Sans One\nBarlow Semi Condensed\n(SIL Open Font License)'],['Drawn with','Three.js (MIT License)'],['Starring','Tomas Reke\nMags Oriel\nPim Sorrel\nDunya Vell\nBram Okker\nIlse Marrow\nGorran Tuft\nVesper Noll\nand Pip-Noll'],['','One lamp is enough\nif someone lights the next one.']];
