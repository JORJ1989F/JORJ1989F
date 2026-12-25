export const POINTS=[10,8,6,5,4,3,2];
export const CUPS=[
 {name:'Lantern Cup',place:0,rivals:['pim','bram','dunya'],prize:'thistle'},
 {name:'Resin Cup',place:1,rivals:['pim','bram','dunya','ilse'],prize:'drayman'},
 {name:'Drip Cup',place:2,rivals:['pim','bram','dunya','ilse','gorran'],prize:'harrier'},
 {name:'Whiteout Cup',place:3,rivals:['pim','bram','dunya','ilse','gorran','vesper'],prize:'ibex'},
 {name:'Daybreak Cup',place:4,rivals:['bram','dunya','ilse','gorran','vesper','pim'],prize:'cygnet'}];
// stamps come from driving only; nothing is ever sold
export const payout=(pos,r)=>[8,7,6,5,4,3,3][pos-1]+(r.care>.9?2:0)+(r.drift>400?2:0);
export const NIGHTFALL={easy:1.6,normal:1.36,hard:1.17,brutal:1.06};
// Stamp book: things worth doing, none of them busywork
export const BOOK=[
 ['first','First Post','Finish any race.'],['win','Front Page','Win a race.'],['clean','Not a Scratch','Finish a race with the medicine box unshaken.'],
 ['noposts','Leave the Posts Alone','Finish a race without knocking one down.'],['cut','Not on the Map','Take a shortcut and still win.'],['drift3','Long Way Round','Hold one slide for three seconds.'],
 ['nobrake','Brakes Are Optional','Finish a race without the brake.'],['cup1','Lantern Bearer','Pass the Lantern Cup.'],['cup2','Resin on the Paws','Pass the Resin Cup.'],['cup3','Drip Dry','Pass the Drip Cup.'],['cup4','No Horizon','Pass the Whiteout Cup.'],
 ['cup5','Before Sunrise','Deliver the medicine.'],['sweep','Clean Sweep','Win all three races of a cup.'],['ghost','Beat Yourself','Beat your own ghost.'],['gold1','Good as Gold','Earn a gold medal.'],['gold15','Fifteen Golds','Gold on every road.'],
 ['mags1','Faster Than Mags','Beat one of Mags’ own times.'],['mirror','The Other Left','Win a race on a mirrored road.'],['shift5','Night Shift','Drive 5 km in one Night Shift.'],['shift12','Double Shift','Drive 12 km in one Night Shift.'],
 ['hood','Trust the Posts','Win a race in Bare Road view.'],['split','Bring a Friend','Finish a split screen race.'],['photo','Say Cheese','Take a photo.'],['brutal','Lamps Out','Win a race on Brutal.'],['maxed','Everything Bolted On','Fully upgrade a car.'],['fleet','Full Garage','Own all eight cars.']];
