import { harbour, blossom, ember } from './sun.js';
import { market, nave, moonpool } from './tide.js';
import { pinefall, glasshouse, peak } from './winter.js';
export const GAMES = [
  { id: 'sun', no: 'One', name: 'The Sleeping Sun', line: 'It has been night for a very long time. Open the sun-lamps and bring the morning back.', goal: 'sun-lamps', one: 'sun-lamp', maps: [harbour, blossom, ember], hue: '#ffb648' },
  { id: 'tide', no: 'Two', name: 'The Bell Tide', line: 'The sea came up and stayed. Ring the drowned bells and watch it drain away.', goal: 'bells', one: 'bell', maps: [market, nave, moonpool], hue: '#46c9c1' },
  { id: 'winter', no: 'Three', name: 'The Long Winter', line: 'Someone overwound the year. Let down the great springs and let spring in.', goal: 'springs', one: 'spring', maps: [pinefall, glasshouse, peak], hue: '#8db4ff' }];
export const MAPS = GAMES.flatMap(g => g.maps);
