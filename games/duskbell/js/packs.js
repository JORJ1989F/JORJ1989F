/* Three games, one engine. usePack(1) is Duskbell, usePack(2) is Tidelost, usePack(3) is Quiltwake. */
const LIVE = { SKILLS, HEROES, ITEMS, CHARMS, FOES, GROUPS, COATS, TIPS, CAST, TALK, GOALS, GOAL_AT, SKIES, CAVES, THEME, DEEP, LAND, ROCK, SPOT, REGION, ROADS, SONGS }, BASE = {};
for (const k in LIVE) BASE[k] = Array.isArray(LIVE[k]) ? [...LIVE[k]] : { ...LIVE[k] };
const Pack = {};
const PACKS = {
  1: {
    n: 1, name: 'Duskbell', save: 'duskbell-save', blurb: 'The sun stopped a hundred days ago. Four lamplighters are going to do something about it.', team: ['bram', 'isk', 'pell', 'odalys'], battle: Battle, last: 'keeper', final: 'hushbell', finalAt: 'tower', roles: {},
    outdoors: ['meadow', 'fen', 'snow', 'glass'], land: buildLand, town: buildTown, townArena: 'meadow', collect: on => PROP.lamppost(on), savePoint: () => PROP.save(), arrive: 'The first two stand in front.',
    t: { oil: 'oil', lit: (a, b) => `${a} of ${b} lamps lit`, light: 'Light the lamp', found: (a, b) => `Lamp lit. ${a} of ${b}. You find 15 gold at its foot.`, vent: 'Ouch! Time your steps between the vents.', dazzle: ['Dazzled! Touch it to strike first.', 'Dazzled them! Touch one to strike first.'], grocer: 'Mrs. Pim\u2019s', smith: 'Brannagh\u2019s forge', later: 'Better metal after the next bell', win: 'The lamps burn bright', lose: 'The lamps go out', home: 'Go back to Lanternrest', rung: ['', 'The dusk bell has rung', 'The midnight bell has rung', 'The dawn bell has rung'], gear: 'New gear is waiting at the forge', pick: 'Who\u2019s on shift?', go: 'Start the shift', shine: 'Shine', keys: 'Shine: Q', hint: 'WASD or arrows to walk. E to talk. Q to shine your lantern.', still: 'Your tones fade away' }
  },
  2: {
    n: 2, name: 'Tidelost', save: 'duskbell2-save', blurb: 'The tide went out seven months ago and never came back. The four o\u2019clock ferry is going to go and get it.', team: ['maud', 'corin', 'june', 'linnet'], battle: TideBattle, bossSound: 'breaker', call: 'horn', collectSound: 'chest', last: 'rusk', final: 'undertow', finalAt: 'moonhook', roles: { pike: 'mayor', gantry: 'smith', sprat: 'grocer', barnaby: 'innkeep', tobit: 'lampwife', minnow: 'child' },
    outdoors: ['shore', 'coral', 'wrecks', 'deep', 'edge'], townArena: 'shore', arrive: 'The first two stand in front.',
    t: { oil: 'pluck', lit: (a, b) => `${a} of ${b} letters found`, light: 'Pick up the bottle', found: (a, b) => `A letter in a bottle. ${a} of ${b}. There are 15 gold in with it.`, vent: 'Ouch! Time your steps between the hot vents.', dazzle: ['Startled! Touch it to strike first.', 'Startled them! Touch one to strike first.'], grocer: 'Sprat and Sons', smith: 'Gantry\u2019s yard', later: 'Better scrap after the next mooring', win: 'All hands accounted for', lose: 'Man overboard', home: 'Go back to Harrow Quay', rung: ['', 'The first mooring is cut', 'The second mooring is cut', 'The last mooring is cut'], gear: 'Gantry has better gear in', pick: 'Who\u2019s crewing today?', go: 'Cast off', shine: 'Horn', keys: 'Ship\u2019s horn: Q', hint: 'WASD or arrows to move. E to talk. Q to sound the horn.', still: 'The tide goes slack' }
  }
};
function usePack(n) {
  const src = n === 3 ? QUILT : n === 2 ? TIDE : BASE; for (const k in LIVE) { const o = LIVE[k]; if (Array.isArray(o)) { o.length = 0; o.push(...src[k]); } else { for (const q in o) delete o[q]; Object.assign(o, src[k]); } }
  for (const q in Pack) delete Pack[q]; Object.assign(Pack, PACKS[n]); Hook.skills = Pack.skills || null; document.body.dataset.game = n; for (const [m, c] of [[MAT.ground, ['#b98d5c', '#e9d3a2'][n - 1]], [MAT.paved, ['#c3a988', '#c9b797'][n - 1]]]) if (c) { m.userData.want = c; if (m.userData.road) m.userData.road.value.set(c); } document.title = Pack.name; try { localStorage.setItem('duskbell-last', n); } catch { }
}
