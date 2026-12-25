// Original music as data. Fast hand drums and strings. Produced by Jack Orville Rose Jr
// scale: semitone steps of the mode. chords: one scale degree per bar (8 bars).
// drums: 16 steps per bar: D = low dum, t = tek, k = soft ka, . = rest. mel: 8 notes per bar, digit = scale degree, . rest, - hold.
const MODES = { dorian: [0, 2, 3, 5, 7, 9, 10], hijaz: [0, 1, 4, 5, 7, 8, 10], mixo: [0, 2, 4, 5, 7, 9, 10], aeolian: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], major: [0, 2, 4, 5, 7, 9, 11] };
export const THEMES = {
  menu:   { bpm: 92, root: 50, scale: MODES.dorian, chords: [0, 0, 3, 3, 5, 5, 4, 0], drums: ['D.....k.D...k...', 'D.....k.D..kk...'], ost: '0.2.4.2.', mel: ['4---2-..', '3---0-..', '5---4-2-', '4-------', '7---5-..', '4---2-..', '3-4-2-0-', '0-------'], layers: 1, echo: 0.3 },
  zone0:  { bpm: 120, root: 50, scale: MODES.dorian, chords: [0, 0, 6, 6, 3, 3, 4, 4], drums: ['D..tk.D.tk..D.t.', 'D..tk.D.tk.tD.tk'], ost: '0242', mel: ['4-5-7-5-', '4-2-0---', '6-7-9-7-', '6-4-2---', '3-5-7-9-', '8-7-5---', '4-5-4-2-', '1-2-0---'], echo: 0.12 },
  zone1:  { bpm: 126, root: 52, scale: MODES.hijaz, chords: [0, 0, 1, 0, 3, 3, 1, 0], drums: ['D.kt..D.Dkt.k.t.', 'D.kt.kD.Dkt.t.tk'], ost: '0120', mel: ['0-1-2-1-', '0---4-2-', '1-2-4-5-', '4-2-1-0-', '4-5-6-5-', '4-2-4---', '2-1-0-1-', '0-------'], echo: 0.32 },
  zone2:  { bpm: 132, root: 55, scale: MODES.mixo, chords: [0, 3, 0, 4, 5, 3, 6, 0], drums: ['D.t.k.t.D.tkk.t.', 'D.t.k.tkD.tkt.tk'], ost: '0402', mel: ['2-4-7-4-', '5-4-2---', '2-4-7-9-', '8-7-4---', '9-7-5-4-', '5-7-5-2-', '6-5-4-2-', '0---0---'], echo: 0.08 },
  zone3:  { bpm: 124, root: 47, scale: MODES.aeolian, chords: [0, 5, 3, 4, 0, 5, 6, 4], drums: ['D...k.D...t.k...', 'D..tk.D...t.k.tk'], ost: '0.4.2.4.', mel: ['4---7---', '5-4-2---', '3---5---', '4-2-1---', '4---7-9-', '8-7-5---', '6-5-4-2-', '4-------'], echo: 0.22 },
  zone4:  { bpm: 138, root: 49, scale: MODES.phrygian, chords: [0, 1, 0, 6, 0, 1, 3, 4], drums: ['D.tkD.t.kDt.D.tk', 'D.tkD.tkkDt.DttK'], ost: '0101', mel: ['0-1-0-4-', '3-1-0---', '0-1-3-4-', '6-4-3-1-', '7-6-4-3-', '4-3-1-0-', '1-3-1-0-', '0-.-0-.-'], echo: 0.45 },
  danger: { bpm: 146, root: 45, scale: MODES.harmonic, chords: [0, 0, 5, 4, 0, 3, 5, 4], drums: ['D.tkD.tkD.tkDktk', 'DktkD.tkDktkDttk'], ost: '0404', mel: ['7-6-4-6-', '7-9-8-7-', '5-4-2-4-', '6-4-6-8-', '7-6-4-2-', '3-4-5-7-', '5-6-8-9-', '8-6-4---'], echo: 0.25 },
  victory: { bpm: 108, root: 50, scale: MODES.major, chords: [0, 3, 4, 0, 5, 3, 4, 0], drums: ['D..k..t.D..k.tk.', 'D..k..t.D.tk.tk.'], ost: '0242', mel: ['0-2-4-7-', '5-4-2---', '4-5-7-9-', '7-------', '9-7-5-4-', '5-4-2-0-', '1-2-4-1-', '0-------'], layers: 1, echo: 0.2 },
};
export const ZONE_THEME = ['zone0', 'zone1', 'zone2', 'zone3', 'zone4'];
export const MIX = { master: 0.8, musicDuck: 0.63, sfxPitchVar: 0.06, variants: 4 };
