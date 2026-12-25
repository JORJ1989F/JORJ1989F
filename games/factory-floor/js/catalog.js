// Every product line, in working order. v1 = the three stations each line opened with (used to carry old scores over).
import { stations as FORK } from './stations.js';
import { L1 } from './lines1.js';
import { L2 } from './lines2.js';
import { L3 } from './lines3.js';
import * as M1 from './more1.js';
import * as M2 from './more2.js';
import * as M3 from './more3.js';
import { HOME } from './home.js';
const MORE = { ...M1, ...M2, ...M3 };
const ORDER = {
  leg: 'mix cast peel smooth scan carve sleeve laminate trim foot', peanut: 'clean roast cool blanch sort grind blend jar cap label', bacon: 'skin brine inject hang smoke press slice cook layout seal',
  projector: 'board mirror facets lamp rotor gap lens converge thread runup', axe: 'saw forge flash straight bevel harden grip shape dip check',
  cutlery: 'wire forge trim taper serrate shells braze cement fit polish', escalator: 'weld rails sprocket drive cast mill paint edges steps run', fiber: 'tubes join deposit collapse tip drop draw coat wind splice',
  wing: 'punch deburr flange peel bend prime ribs tank rivet flap', thermo: 'bore cutglass bulb liquid purge tipoff baths mark scale case',
  cutter: 'turn yoke blades anodize seals piston torque hoses jaws cut', record: 'wash silver plate peel sand center rim labels press check', airship: 'frame cover stripe lift rig patch valves prop helium fly',
};
const BLURB = { leg: 'From a soft mold to a leg that walks', peanut: 'From raw nuts to labeled jars', bacon: 'Cure, smoke, slice, cook and pack', projector: 'Build, align and thread a giant projector', axe: 'From a steel bar to a finished axe', cutlery: 'Forge, serrate, braze and polish', escalator: 'Weld it, cast it, bolt it, ride it', fiber: 'Grow glass and draw it thinner than a hair', wing: 'Punch, bend, prime and rivet a wing', thermo: 'Blow glass, fill it, mark it, case it', cutter: 'Machine and test a rescue tool', record: 'From lacquer to a finished disc', airship: 'Frame, cover, rig and float the giant' };
const HL = HOME.map(([id, name, blurb, o]) => ({ id, name, blurb, home: 1, stations: Object.entries(o).map(([k, s]) => (s.id = k, s)) }));
export const LINES = [...HL, { id: 'fork', name: 'Dinner fork', blurb: 'The full line, from coil to box', stations: FORK }, ...[...L1, ...L2, ...L3].map(l => {
  const by = Object.fromEntries(l.stations.map(s => [s.id, s])), more = MORE[l.id] || {}; for (const k in more) { more[k].id = k; by[k] = more[k]; }
  return { ...l, blurb: BLURB[l.id], v1: l.stations.map(s => s.id), stations: ORDER[l.id].split(' ').map(k => by[k]).filter(Boolean) };
})];

// how the worker holds the job: 'grip' round a handle, 'flat' for pushing, otherwise finger and thumb
const G = (g, f = '') => Object.fromEntries([...g.split(' ').map(k => [k, 'grip']), ...f.split(' ').map(k => [k, 'flat'])]);
export const GRIP = {
  leg: G('peel trim', 'smooth laminate'), axe: G('straight'), projector: G('gap', 'mirror'), cutlery: G('trim taper braze'), escalator: G('weld paint sprocket'), fiber: G('wind'), wing: G('deburr prime tank rivet', 'flap'), thermo: G('purge'), cutter: G('torque hoses'), record: G('', 'wash sand'), airship: G('stripe valves patch cover'),
  granite: G('channel wedge'), brick: G('cube'),
};
