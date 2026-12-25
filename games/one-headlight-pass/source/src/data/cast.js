// The plush cast. skill = share of the grip they dare to use.
export const CAST={
 tomas:{name:'Tomas Reke',kind:'badger',job:'courier',car:'postling',voice:150,want:'Keep one promise.'},
 mags:{name:'Mags Oriel',kind:'hedgehog',job:'mechanic',car:'nightmail',voice:260,want:'Get everyone home with all four wheels.'},
 pim:{name:'Pim Sorrel',kind:'mouse',job:'rival',car:'thistle',voice:420,skill:.875,brake:.86,line:.55,miss:.30,agg:.35,want:'To be noticed.',grudge:'You once called my car a shoe.'},
 dunya:{name:'Dunya Vell',kind:'hare',job:'rival',car:'harrier',voice:300,skill:.905,brake:1.04,line:.2,miss:.18,agg:.6,want:'The route you were given.',grudge:'That was my route.'},
 bram:{name:'Bram Okker',kind:'tortoise',job:'rival',car:'drayman',voice:95,skill:.885,brake:.82,line:.05,miss:.015,agg:.15,want:'A quiet life and a full tank.',grudge:'You owe me a jack. Since spring.'},
 ilse:{name:'Ilse Marrow',kind:'swan',job:'rival',car:'cygnet',voice:240,skill:.905,brake:.93,line:.15,miss:.07,agg:.95,want:'Nobody in front. Ever.',grudge:'You passed me once. Once.'},
 gorran:{name:'Gorran Tuft',kind:'goat',job:'rival',car:'ibex',voice:125,skill:.90,brake:.92,line:.35,miss:.12,agg:.7,cut:1,want:'To prove roads are optional.',grudge:'You reported my shortcut.'},
 vesper:{name:'Vesper Noll',kind:'owl',job:'rival',car:'nocturne',voice:190,skill:.945,brake:1.0,line:.08,miss:.04,agg:.5,want:'To be alone out there.',grudge:'The night was mine.'}
};
export const RIVALS=['pim','dunya','bram','ilse','gorran','vesper'];
export const LEVELS={
 easy:{name:'Easy',skill:.70,foot:.45,note:'Rivals brake early and leave room.',assist:1,posts:1},
 normal:{name:'Normal',skill:.82,foot:.60,note:'A fair night.',assist:.6,posts:1},
 hard:{name:'Hard',skill:.92,foot:.78,note:'Rivals use the whole road and all their grip.',assist:.35,posts:1},
 brutal:{name:'Brutal',skill:1.0,foot:1,note:'Rivals block, take shortcuts and switch their tail lamps off in fog.',assist:.2,posts:1,brutal:1}
};
