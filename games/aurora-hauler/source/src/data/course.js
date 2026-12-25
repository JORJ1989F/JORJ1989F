// Aurora Hauler. Produced by Jack Orville Rose Jr. The whole road, one line per wave.
// ROAD: number = metres of flat. c4 crater, k3 crack, r rock, R boulder, B big boulder, g low bar (duck), G bar that rises and falls,
// s ice spikes, y geyser, f flame vent, m mine, i icicle, P pylon, u2/d2 climb or drop, [ ... ] open drop with p5 slabs (u moves, c crumbles), 
// w+ w- w0 wind, M3 mitten at 3 m, X secret boulder. Groups between | swap places every time you try again, and a/b picks one.
// FOES: distance:kind*count
const W = (n, road, foes, say) => ({ n, road, foes, say });
export const HAUL = [
  // ---------- LANDING BASE: slow waves that teach aim and movement
  { name: 'Roll Out', waves: [
    W('One hole, one rock', '26 c3 18 r 16 c3 | 14 r 15 c3.4 13 r | 13 c3 13 c3.4 12 | M3.6 r 16 c3.5 14', '34:flake*2 80:flake*3 128:flake*3', 'A.0'),
    W('Up and ahead', '12 r 11 c3.5 13 r | 11 c4 15 r 9 | 12 r 10 r 13 c4 | 12 c3 8 c3 13', '8:flake*3 46:flake*4 92:dart*1 124:flake*3') ] },
  { name: 'Low Gantry', waves: [
    W('Heads down', '18 g 18 g | 13 r 13 g 13 c3.5 | 12 g 13 r 13 g M1 | 13 c4 14 g', '22:flake*3 70:dart*2 118:flake*4', 'B.0'),
    W('Duck, then jump', '13 g 11 c4 12 | 12 r 12 g 12 r | g 12 c4 13 g | 12 c3.4 9 r 12 g', '10:flake*4 56:spitter*1 90:dart*2 126:flake*4') ] },
  { name: 'Cargo Lifts', rest: 1, mini: 'nine', waves: [
    W('All aboard', '16 [ 2 p7u 2.4 ] 15 r | 12 [ 2 p6u 2 p6u 2 ] 13 | 12 r 12 [ 2 p5u M4.5 2 p6u 2 ] | 14 g 13 c4', '30:flake*3 78:kettle*1 118:flake*4', 'C.0') ] },
  { name: 'Fuel Lines', waves: [
    W('Hot pipes', '15 f 13 f | 12 f 10 c4 13 r | 12 g 11 f 13 c4 | 12 R M4.6 13 f 10 r', '14:flake*4 54:kettle*1 86:dart*3', 'D.0'),
    W('Shift change', '13 c4 11 f 12 | 12 R 13 g 12 f | 12 f 9 f 13 X | 12 [ 2 p6u 2 p6u 2 ] 13', '10:spitter*1 40:flake*5 84:kettle*2 120:dart*3') ] },
  { name: 'Crane Yard', boss: 'gantry', waves: [
    W('Night shift', '13 c4.5 11 g 11 c4 | 12 r 9 r 11 f | 13 R 11 c4.5 M3.8 12 g | 12 f 10 g 11 c4', '8:flake*5 44:dart*3 78:kettle*2 112:spitter*2', 'E.0') ] },

  // ---------- CRATER FIELD: two enemies that cover for each other
  { name: 'Soft Ground', waves: [
    W('Holes on holes', '18 c4 8 c4 13 | 11 c5 12 c3.5 8 c3.5 | 12 u2 10 c5 12 d2 | 12 c3 7 c3 7 c3 M3.4 12', '16:flake*4 60:hopper*2 100:dart*3', 'F.0'),
    W('Things that hop', '12 c5 13 R | 12 r 9 c5 13 | 12 c4 8 r 12 | 13 c5.5 14', '8:hopper*2 40:flake*5 78:hopper*3 116:kettle*2') ] },
  { name: 'Steam', waves: [
    W('Up you go', '20 y 4 c9 16 | 14 r 12 y M7.4 4 c9 15 | 13 c5 12 y 4 c10 14', '26:flake*3 70:flake*5 112:kettle*1', 'G.0'),
    W('Steam and stone', '12 R 12 y 4 c9 14 | 13 c5 11 R 12 | 13 y 4 c10 13 r 12', '10:hopper*2 46:flake*5 88:dart*4 128:hopper*2') ] },
  { name: 'Parasols', rest: 1, mini: 'crab', waves: [
    W('Cover for each other', '14 c5 13 r | 12 r 10 c5 13 | 13 c4 8 c4 M3.6 13 | 12 R 13 c5', '14:parasol*1 18:flake*4 62:parasol*2 66:kettle*2 110:parasol*1 112:flake*5', 'H.0') ] },
  { name: 'Boulder Roll', waves: [
    W('Snowballs', '14 r 13 c5 | 13 u2 12 r 11 d2 | 13 c5 13 c4 | 12 c5 M4 13 r', '10:roller*1 34:roller*2 70:roller*2 90:flake*4 116:roller*2', 'I.0'),
    W('Under cover', '12 c5 12 X 12 | 13 y 4 c10 14 | 12 R 11 c5 12 | 13 c4 8 c4 13', '8:parasol*2 12:spitter*2 54:roller*2 82:flake*6 118:parasol*1 121:kettle*2') ] },
  { name: 'Deep Hole', boss: 'auger', waves: [
    W('The ground hums', '13 c5.5 11 c5 | 12 y 4 c11 14 | 13 R 10 c5.5 M4 12 | 12 c4 7 c4 7 c4 12', '8:hopper*3 40:flake*6 74:roller*2 104:parasol*2 108:dart*4', 'J.0') ] },

  // ---------- ICE BRIDGE: narrow space and moving hazards
  { name: 'First Span', waves: [
    W('Mind the gap', '18 k4 13 k4 | 12 [ 3 p8 3 p8 3 ] 13 | 12 k5 13 i 12 | 12 [ 3 p7 M3.6 3 p7 3 ] 13', '22:flake*4 62:dart*3 100:flake*5', 'K.0'),
    W('Thin ice', '12 [ 3 p8c 3 p8c 3 ] 13 | 12 k5 11 i 12 | 13 [ 3 p7c 3 p7c 3 p7c 3 ] 13', '12:flake*5 52:kettle*1 88:dart*3') ] },
  { name: 'Icicle Row', waves: [
    W('Shoot the ceiling', '14 i 8 i 13 | 12 k4 10 i 7 i 12 | 11 i 9 k5 M4 12 i | 13 i 6 i 6 i 13', '18:tether*1 58:flake*5 98:tether*1', 'L.0'),
    W('Trip wire', '13 k5 12 i 11 | 12 [ 3 p8 3 p8 3 ] 12 | 13 i 10 k5 13 | 12 s 13 i 12', '8:tether*1 38:tether*1 66:flake*6 104:tether*2') ] },
  { name: 'Loose Slabs', rest: 1, mini: 'hook', waves: [
    W('They swing', '14 [ 3 p7u 3 p7u 3 ] 13 | 12 [ 3 p6u 3 p6u M4.6 3 p6u 3 ] 13 | 12 k5 11 i 9 i 12', '16:flake*5 56:tether*1 92:dart*4', 'M.0') ] },
  { name: 'Breaking Up', waves: [
    W('Keep moving', '12 [ 3 p6c 3 p6c 3 p6c 3 ] 12 | 12 i 8 k5 12 | 11 [ 3 p5c 3 p5c 3 p5c 3 p5c 3 ] 12 | 13 k5 M4.2 9 k4 12', '10:flake*5 48:moth*4 84:tether*1 112:flake*6', 'N.0'),
    W('Nothing under us', '12 [ 3 p6u 3 p6c 3 p6u 3 ] 12 | 12 X 11 i 8 i 12 | 12 [ 3.5 p6c 3.5 p6c 3.5 ] 13', '8:tether*1 40:moth*5 74:dart*4 108:tether*2') ] },
  { name: 'The Long Cut', boss: 'shear', waves: [
    W('Last of the bridge', '12 k5 9 k5 12 | 12 [ 3.5 p6u 3 p6c 3.5 ] 12 | 12 i 7 s 9 i M3.6 12 | 12 [ 3 p5c 3 p5c 3 p5c 3 ] 13', '8:tether*2 42:flake*6 76:moth*5 104:kettle*2', 'O.0') ] },

  // ---------- DRONE RIDGE: heavy fire, and one power that turns it
  { name: 'Thin Air', waves: [
    W('They found us', '16 c5 12 r 11 | 12 u2 11 R 12 | 12 c5 9 r M3.4 12 | 12 d2 12 c5 11 r', '14:lancer*1 48:flake*6 84:lancer*1 90:dart*4 122:flake*6', 'P.0'),
    W('Red lines', '12 r 11 c5 12 | 12 R 12 c5 11 | 13 g 11 c5 12 | 12 c4 8 c4 12', '8:lancer*1 34:moth*5 62:lancer*2 100:flake*7 124:spitter*2') ] },
  { name: 'Pylons', waves: [
    W('Light it up', '20 P 14 r 12 | 12 c5 13 P 13 | 12 r 12 P 12 c5 M4 11', '10:flake*6 16:spitter*2 50:lancer*1 54:moth*6 92:kettle*3 96:dart*5', 'Q.0'),
    W('Save it', '12 c5 11 r 12 P 11 | 12 R 11 c5 12 | 12 P 12 c5 9 r 12 | 12 u2 12 d2 11 c5', '8:lancer*2 34:flake*7 66:moth*6 88:spitter*2 104:lancer*2') ] },
  { name: 'Crossfire', rest: 1, mini: 'twins', waves: [
    W('Above and ahead', '13 c5 10 P 12 | 12 r 9 r 11 c5 | 12 R 11 c5 M4 12 | 12 P 11 c5 9 r 11', '8:parasol*2 10:lancer*1 44:flake*7 48:spitter*2 86:kettle*3 90:lancer*2 122:moth*6', 'R.0') ] },
  { name: 'Radio Silence', waves: [
    W('No voice', '14 c5 11 r 12 | 12 c4 7 c4 12 P 11 | 12 X 12 c5.5 12 | 12 g 10 c5 11 r 11', '12:moth*6 42:lancer*2 80:flake*8 112:roller*2', 'S.0'),
    W('Only the guns', '12 R 10 c5.5 11 | 12 P 9 r 9 c5 12 | 12 c5 8 c4 M3.6 12 | 12 r 7 r 11 c5.5 12', '6:lancer*2 38:parasol*2 41:kettle*3 74:dart*6 104:spitter*3 108:moth*6') ] },
  { name: 'The Nest', boss: 'rookery', waves: [
    W('Under the nest', '12 c5.5 10 P 11 | 12 r 8 c5 12 | 12 R 9 c5.5 M4 11 | 12 P 9 c5 8 c4 12', '6:flake*8 34:lancer*2 62:dart*6 90:moth*8 112:lancer*2', 'T.0') ] },

  // ---------- POLAR DOME: everything at once
  { name: 'Whiteout', waves: [
    W('Follow the lamps', '18 w+ 4 c5 13 c5 | 12 r 12 k6 13 | 12 c5 11 s 12 | 12 k6 M4.4 13 r w0', '16:flake*6 54:hopper*3 90:roller*2 118:kettle*2', 'U.0') ] },
  { name: 'Headwind', waves: [
    W('It pushes back', '14 w- 5 c4 13 c4.4 12 | 12 i 10 c4.4 12 | 12 y 4 c8 14 | 12 c4 9 r M3.2 12 w0', '14:dart*4 48:tether*1 78:flake*7 110:lancer*1', 'V.0') ] },
  { name: 'Old Tracks', rest: 1, mini: 'four', waves: [
    W('Somebody was here', '13 w+ 3 c6 13 R | 12 [ 3.5 p6c 3.5 p6u 3.5 ] 13 | 12 g 11 k6 M4.4 12 | 12 s 11 c6 12 w0', '10:hopper*3 44:parasol*2 47:spitter*2 82:roller*2 112:moth*6', 'W.0') ] },
  { name: 'All Together', waves: [
    W('Everybody', '12 c5.5 10 f 11 | 12 y 4 c10 13 | 12 X 11 i 9 k5 12 | 12 P 11 g 11 c5', '6:lancer*1 10:flake*6 44:tether*1 70:parasol*2 73:kettle*3 104:moth*6', 'X.0'),
    W('And again', '12 w- 3 c4.4 10 r 11 | 12 [ 3 p6u 3 p6c 3 ] 12 | 12 i 7 i 9 k4.4 M3.4 12 | 12 P 10 c4.4 9 s 12 w0', '6:hopper*3 36:lancer*2 68:dart*6 98:flake*8') ] },
  { name: 'Inner Ring', waves: [
    W('The wall opens', '12 g 9 g 11 c5.5 | 12 f 8 f 10 k5.5 12 | 12 [ 3.5 p5u 3.5 p5u 3.5 p5u 3.5 ] 12 | 12 G 12 P 11 c5.5 M4 12', '6:parasol*2 9:lancer*2 46:moth*8 80:roller*3 108:flake*8', 'Y.0'),
    W('Closer', '12 c5.5 7 c4 11 | 12 G 11 f 10 c5.5 | 12 y 4 c11 13 | 12 R 9 k5.5 11 g', '6:spitter*3 36:dart*6 66:tether*2 96:lancer*2 100:kettle*3') ] },
  { name: 'The Dome', boss: 'warden', waves: [
    W('Last mile', '12 c5.5 9 r 10 k5 12 | 12 P 11 c5.5 11 | 12 [ 3.5 p6c 3.5 p6c M4 3.5 ] 12', '6:flake*8 36:lancer*2 40:moth*6 78:dart*6', 'Z.0') ] }
];
// The harder run: Black Ice. New waves, new pairs, the same five places at night.
export const BLACK = [
  { name: 'Lights Out', waves: [ W('Cold start', '18 c5 9 g 12 | 11 f 8 c5 11 | 11 r 8 r 8 r M3.4 11 | 11 G 12 c5', '10:dart*4 44:hopper*3 84:flake*8 112:tether*1'), W('Loaders', '11 [ 3 p6u 3 p6u 3 ] 12 | 11 R 9 f 10 c5 | 11 g 8 c5 11 | 12 f 7 f 7 f 11', '6:spitter*3 40:kettle*3 78:parasol*2 80:flake*6') ] },
  { name: 'Bar Room', waves: [ W('Up, down, up', '11 g 8 c5 9 g | 11 G 10 G 11 | 11 c5 8 g M1 9 c4 11 | 11 g 7 r 8 g', '6:flake*7 42:moth*6 82:dart*6'), W('Loose freight', '11 R 8 c5 11 | 11 G 9 c5.5 11 | 11 f 8 g 9 f | 12 r 7 c5 8 r 11', '6:roller*3 38:roller*3 74:lancer*1 104:flake*8') ] },
  { name: 'Night Lifts', rest: 1, mini: 'nine', waves: [ W('Moving floor', '11 [ 3 p5u 3 p5u 3 p5u 3 ] 12 | 11 [ 3.5 p5c M4 3.5 p6u 3.5 ] 12 | 11 f 8 [ 3 p5u 3 p5u 3 ] 12', '8:dart*5 46:tether*2 84:kettle*3') ] },
  { name: 'Hot and Cold', waves: [ W('Vents', '11 f 7 c5 8 f 11 | 11 y 4 c10 12 f 11 | 11 X 9 f 8 c5 11 | 11 f 6 f 9 g M1 11', '6:hopper*4 40:flake*8 76:spitter*3 104:dart*6'), W('Red lines', '11 c5.5 9 G 11 | 11 r 7 f 9 c5 | 11 R 8 c5.5 11 | 11 g 8 f 8 g', '6:lancer*2 40:parasol*2 42:kettle*3 80:lancer*2') ] },
  { name: 'Crane Yard, Again', boss: 'gantry', waves: [ W('Everything moves', '11 G 9 c5.5 11 | 11 [ 3.5 p5u 3.5 p5c 3.5 ] 11 | 11 f 7 g 8 c5.5 M4 11', '6:flake*8 36:moth*8 74:dart*6') ] },
  { name: 'Hollow Ground', waves: [ W('More hole than road', '11 c5 6.5 c5 11 | 11 c4 6 c4 6 c4 M3.6 11 | 11 c6 10 c6 11 | 11 u2 9 c5.5 9 d2', '6:hopper*4 40:flake*8 76:tether*1 96:hopper*4'), W('Hop to it', '11 R 8 c6 11 | 11 k5 7 c5 11 | 11 c5.5 9 s 11 | 11 r 6 r 8 c5.5', '6:hopper*4 38:lancer*1 72:roller*3 100:hopper*4') ] },
  { name: 'Double Steam', waves: [ W('Twice up', '13 y 4 c10 10 y 4 c10 13 | 11 c5.5 9 y M7.6 4 c11 12 | 11 s 10 y 4 c11 12', '8:flake*8 50:moth*8 92:flake*8'), W('Aim from up there', '11 y 4 c11 12 R 10 | 11 c5.5 8 r 11 | 11 y 4 c10 11 c5 11', '6:parasol*3 9:kettle*3 52:dart*7 90:parasol*2 92:flake*8') ] },
  { name: 'Closed Umbrellas', rest: 1, mini: 'crab', waves: [ W('Three deep', '11 c5.5 9 r 10 | 11 c5 6.5 c4 11 | 11 R 8 c5.5 M4 11 | 11 s 8 c5.5 11', '6:parasol*3 8:spitter*3 48:parasol*2 50:lancer*2 90:parasol*3 92:kettle*4') ] },
  { name: 'Avalanche', waves: [ W('Downhill', '11 d2 9 c5 11 | 11 c5.5 9 c5 11 | 11 d2 9 r 8 c5 | 11 u2 u2 9 c5.5 M4 11', '4:roller*3 26:roller*3 56:roller*3 86:roller*4 108:dart*5'), W('Under it', '11 X 8 c5.5 11 | 11 y 4 c11 12 | 11 B 11 c5 11 | 11 c5 7 r 7 c4', '6:roller*3 36:parasol*2 38:flake*8 74:roller*3 100:lancer*2') ] },
  { name: 'Deeper Hole', boss: 'auger', waves: [ W('It heard us', '11 c6 8 c5 11 | 11 y 4 c11 9 c5 11 | 11 c4 5.5 c4 5.5 c4 M3.6 11', '6:hopper*4 34:tether*2 74:flake*9') ] },
  { name: 'Black Span', waves: [ W('No rail', '11 [ 3.5 p6 3.5 p5 3.5 p6 3.5 ] 11 | 11 k6 8 k5 11 | 11 [ 3.5 p5c 3.5 p5c 3.5 p5c M4 3.5 ] 11', '6:tether*1 38:dart*6 78:moth*8'), W('Thin as paper', '11 [ 3.5 p5c 3.5 p5u 3.5 p5c 3.5 ] 11 | 11 i 6 k5.5 9 i 11 | 11 k5.5 7 k5 11', '6:flake*8 40:tether*2 78:lancer*1') ] },
  { name: 'Teeth', waves: [ W('Up and under', '11 i 5 i 5 i 5 i 11 | 11 s 7 i 7 s 11 | 11 k5.5 7 i 6 k5 M4 11 | 11 g 8 i 7 k5 11', '6:tether*2 44:moth*8 84:tether*2'), W('Wire and glass', '11 k6 8 i 6 i 11 | 11 [ 3.5 p6u 3.5 p6c 3.5 ] 11 | 11 s 7 s 8 k5.5 11', '6:tether*2 36:tether*2 70:dart*7 98:tether*2') ] },
  { name: 'Pendulums', rest: 1, mini: 'hook', waves: [ W('Swing time', '11 [ 3.5 p5u 3.5 p5u 3.5 p5u 3.5 ] 11 | 11 [ 4 p6u 4 p6u M4.8 4 ] 11 | 11 i 6 k6 9 i 11', '6:flake*9 44:lancer*2 80:tether*2') ] },
  { name: 'Freefall', waves: [ W('Do not stop', '11 [ 3.5 p4.5c 3.5 p4.5c 3.5 p4.5c 3.5 p4.5c 3.5 ] 11 | 11 k6 7 k5.5 11 | 11 [ 3.5 p5c 3.5 p5u 3.5 p5c M4 3.5 ] 11', '6:moth*8 44:flake*9 84:moth*8'), W('Glass road', '11 X 8 k6 11 | 11 [ 4 p5c 4 p5c 4 ] 11 | 11 i 5 i 7 k5.5 11 | 11 [ 3.5 p5u 3.5 p5c 3.5 ] 11', '6:tether*2 38:dart*7 72:lancer*2 100:kettle*3') ] },
  { name: 'The Longer Cut', boss: 'shear', waves: [ W('End of the line', '11 k6 7 k6 11 | 11 [ 4 p5c 3.5 p5u 4 ] 11 | 11 s 7 i 6 k5.5 M4 11', '6:tether*2 34:moth*8 70:flake*9') ] },
  { name: 'Thinner Air', waves: [ W('Red room', '11 c5.5 8 r 10 | 11 g 8 c5.5 11 | 11 R 8 c6 11 | 11 P 9 c5 8 r M3.2 11', '4:lancer*3 40:lancer*2 44:moth*8 86:lancer*3'), W('Both hands', '11 c6 8 g 10 | 11 r 6 c5 11 | 11 P 9 c6 11 | 11 u2 9 c5.5 10 d2', '4:spitter*3 6:flake*9 44:dart*7 80:parasol*3 82:lancer*2') ] },
  { name: 'Dead Pylons', waves: [ W('One of three works', '11 P 10 c6 11 | 11 r 7 c5.5 11 | 11 c5.5 8 P 9 r M3.2 11 | 11 R 8 c6 11', '4:moth*9 34:lancer*3 68:kettle*4 70:flake*9'), W('Use it well', '11 c6 7 c4 11 | 11 P 9 g 9 c5.5 | 11 r 6 r 8 c6 11', '4:dart*8 36:lancer*3 40:moth*8 82:spitter*3 84:flake*9') ] },
  { name: 'Shooting Gallery', rest: 1, mini: 'twins', waves: [ W('Every side', '11 c6 8 P 10 | 11 g 7 c5.5 11 | 11 r 6 c5 7 r 10 | 11 P 9 c6 M4.2 11', '4:lancer*3 8:parasol*3 40:roller*3 44:moth*9 86:dart*8 90:lancer*2') ] },
  { name: 'Static', waves: [ W('Nobody listening', '11 c6 7 r 10 | 11 X 9 c5.5 11 | 11 P 8 c5.5 7 r | 11 g 7 g 8 c6 11', '4:hopper*4 32:lancer*3 66:flake*9 70:tether*2 100:moth*9'), W('Louder', '11 R 7 c6 11 | 11 c5 6.5 c5 M3.8 11 | 11 P 8 r 7 c6 11', '4:lancer*3 36:parasol*3 38:kettle*4 78:dart*8') ] },
  { name: 'The Second Nest', boss: 'rookery', waves: [ W('Egg season', '11 c6 8 P 10 | 11 r 6 c6 11 | 11 c5 6.5 c5 M3.8 9 P 11', '4:moth*9 34:flake*9 38:lancer*3 80:dart*8') ] },
  { name: 'Black Wind', waves: [ W('Pushed', '13 w+ 3 c6.5 11 k6 11 | 11 r 9 c6 12 | 11 [ 4 p6c 4 p6u M4.8 4 ] 12 | 11 k6 9 s 12 w0', '6:roller*3 40:lancer*2 76:hopper*4 80:flake*9') ] },
  { name: 'Dead Ahead', waves: [ W('Pulled', '13 w- 3 c4.4 8 c4 11 | 11 i 6 i 7 k4.4 11 | 11 y 4 c8.6 9 r 11 | 11 G 10 c4.4 M3.2 11 w0', '6:dart*7 40:tether*2 78:lancer*3') ] },
  { name: 'Older Tracks', rest: 1, mini: 'four', waves: [ W('They never left', '12 w+ 3 c6.5 9 R 11 | 11 [ 4 p5u 4 p5c 4 p5u 4 ] 12 | 11 f 8 k6 M4.6 11 g 11 w0', '4:hopper*4 38:parasol*3 41:spitter*3 78:moth*9') ] },
  { name: 'All At Once', waves: [ W('The lot', '11 c6 7 f 9 g 10 | 11 y 4 c11 9 i 11 | 11 X 8 k6 8 s 11 | 11 P 9 G 9 c5.5', '4:lancer*2 6:flake*9 40:tether*2 72:parasol*3 74:kettle*4 104:moth*9'), W('Second helping', '12 w- 3 c4.4 7 r 10 | 11 [ 3 p5u 3 p5c 3 ] 11 | 11 P 8 c4.4 8 i M3 11 | 11 s 7 k4.4 9 g 11 w0', '4:roller*3 34:lancer*3 66:dart*8 94:hopper*4') ] },
  { name: 'Innermost Ring', waves: [ W('Machine room', '11 G 8 G 9 c6 | 11 f 6 f 7 f 9 k5.5 11 | 11 [ 4 p5u 4 p5u 4 p5u 4 ] 11', '4:parasol*3 6:lancer*2 44:moth*9 80:roller*4'), W('One door left', '11 P 8 c6 7 c4 M3.6 10 | 11 g 6 g 8 k6 11 | 11 y 4 c11 9 R 11', '4:spitter*3 34:dart*8 38:tether*2 78:lancer*3 80:flake*9') ] },
  { name: 'The Dome at Night', boss: 'warden', waves: [ W('Again, then', '11 c6 7 r 8 k6 11 | 11 P 8 c6 8 g 10 | 11 [ 4 p5c 4 p5u M4.6 4 p5c 4 ] 12', '4:flake*9 34:lancer*3 38:moth*9 78:dart*8') ] }
];
// Road under each boss, by phase. It repeats in a new order until the boss breaks.
export const BOSSROAD = {
  gantry: ['16 c3.6 | 15 r | 17', '15 r | 18 | 17 r', '13 c4.4 | 14 r | 15 c4'],
  auger: ['17 c4 | 16 r | 18', '15 c5 | 15 | 16 c4', '15 r | 14 c4.5 | 16'],
  shear: ['17 r | 20 | 18 i', '15 [ 3 p8c 3 p8c 3 ] | 16 k4 | 18', '17 r | 20 | 18 s'],
  rookery: ['16 P | 15 c4.4 | 16 r', '15 P 8 | 14 c5 | 15 r', '15 c4.4 | 15 P | 15 r'],
  warden: ['16 c4.6 | 17 r | 18', '15 k5 | 16 | 16 P', '15 c4.6 | 15 s | 16 P'],
  nine: ['14 c4 | 15 r | 14 c4.4'], crab: ['16 c4.4 | 15 | 16 r'], hook: ['16 r | 17 | 16 i'], twins: ['16 P | 15 c4.4 | 15 r'], four: ['14 c5 | 15 r | 14 k5']
};
