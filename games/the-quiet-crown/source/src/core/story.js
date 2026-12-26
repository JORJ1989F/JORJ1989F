// The Quiet Crown. Produced by Jack Orville Rose Jr
// Turns what happens into what it means. No pictures here, so the robots live through the story too.
import { LETTERS } from '../data/story.js'; import { call } from './roam.js';
const crown = (W, o) => Object.assign((W.S.items.crown ||= { id: 'crown', type: 'crown', home: 'm3' }), o);
export function onEmit(W, t, o) {
  const S = W.S, F = S.flags; if (S.mode === 'rush' || S.mode === 'post') return;
  if (t === 'scene') { if (o.id === 'snatch') { const p = W.hero.carry; if (p?.type === 'parcel') { S.script = 'parcel'; W.D8 = null; } else delete F['m2.trig0']; } }
  if (t === 'robbed' && o.crane && S.script === 'parcel') { S.script = 'gone'; }
  if (t === 'taken' && o.type === 'parcel') { const p = S.items.parcel; p.done = 1; p.hid = 1; S.script = null; crown(W, { room: 'm3', x: W.q2 ? 32 - 8.5 : 8.5, y: 12.5, hid: 0 }); S.roam.crane.on = true; W.set('Met'); W.emit('scene', { id: 'split' }); }
  if (t === 'take' && o.type === 'crown' && !F.Found) { W.set('Found'); W.emit('scene', { id: 'found' }); }
  if (t === 'flag') { const n = o.n; if (n === 'Kept') { crown(W, { hid: 1, set: null, room: 'm0' }); W.items = W.items.filter((i) => i.id !== 'crown'); S.buttons += 20; W.emit('scene', { id: 'kept' }); } if (n === 'Withy') S.tide.t = 1; if (n === 'Gullet') { S.tide.m = 0; S.tide.t = 0; crown(W, { hid: 1, set: null }); if (W.hero.carry?.type === 'crown') { W.hero.carry = null; S.held = null; } }
    if (n === 'Hush') W.emit('ending', { id: 'quiet' }); }
  if (t === 'bossend') { W.heal(4); if (o.type === 'fathom') { const x = W.q2 ? W.W - 17.5 : 17.5; crown(W, { room: 's8', x, y: 13.5, z: 2, vz: 0, hid: 0, set: null }); W.items.push(S.items.crown); S.script = 'crown'; W.emit('scene', { id: 'confess' }); } else W.emit('scene', { id: o.type }); if (o.type === 'pilfer') { crown(W, { room: 'n8', x: W.q2 ? W.W - 15.5 : 15.5, y: 6.5, z: 0, hid: 0, set: null, thief: null, done: 0 }); if (!W.items.includes(S.items.crown)) W.items.push(S.items.crown); S.roam.crane.on = false; } }
  if (t === 'taken' && o.type === 'crown' && S.script === 'crown') { S.script = null; crown(W, { room: 'n8', hid: 1 }); W.emit('scene', { id: 'snatched' }); }
  if (t === 'room') { if (F.Gullet && !F.Low && (o.id === 'm6' || o.id === 'm4')) { W.set('Low'); W.emit('vista', { id: 'low' }); W.emit('scene', { id: 'low' }); } if (o.first) { const big = { m2: 1, y8: 1, r5: 1, b8: 1, s8: 1, n3: 1, w2: 1, s2: 1, r3: 1, w8: 1 }; if (big[o.id]) W.emit('vista', { id: o.id }); } const c = S.items.crown; if (c && c.room === 'n8' && F.Pilfer) c.hid = 0; }
  if (t === 'talk') { if (o.id === 'pippa' && W.id === 'r6') { W.set('Pippa'); S.buttons += 25; } const L = S.letters.filter((n) => LETTERS[n][0] === o.id && !S.given.includes(n)); if (L.length) { for (const n of L) { S.given.push(n); S.buttons += 5; } if (Math.floor(S.given.length / 6) > Math.floor((S.given.length - L.length) / 6)) { S.buttons += 30; W.heal(8); } S.dirty = 2; W.emit('deliver', { to: o.id, L }); } if (o.id === 'ondine' && W.hero.carry?.type === 'crown') { W.hero.carry = null; S.held = null; crown(W, { done: 1, hid: 1 }); W.set('Song'); W.emit('ending', { id: 'song' }); } }
  if (t === 'ending') { crown(W, { done: 1 }); if (o.id === 'quiet') W.set('Quiet'); W.set('End'); S.endTime ||= S.time; S.dirty = 2; }
}
export function stepStory(W, dt) { // scripted thefts keep trying until they work
  const S = W.S; if (!S.script || W.crane || S.mode === 'rush') return; if (S.script === 'parcel') { const p = S.items.parcel; if (p && !p.done && (W.hero.carry === p || p.room === W.id) && W.P.R.sky && W.t > 1) { call(W, p, { drop: 'm3', sure: 1 }); } } else if (S.script === 'crown' && W.id === 's8') { const c = S.items.crown; if (c && !c.hid) { W.waitC = (W.waitC || 0) + dt; if (W.waitC > 1.5) { W.waitC = 0; call(W, c, { drop: 'n8', sure: 1 }); } } } }
