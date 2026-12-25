// Eight original vehicles. Numbers only; shapes are in tools/build-models.py
export const CARS={
 postling:{name:'Reke Postling',owner:'tomas',mass:1010,wb:2.36,tw:1.40,cg:.50,len:3.86,wid:1.66,r:.30,power:68,drive:'rwd',grip:1.0,top:.44,voice:'boxer',col:['#8A2F22','#EFE2C4'],note:'Round, honest, one lamp taped over.',unlock:0},
 thistle:{name:'Thistle 600',owner:'pim',mass:720,wb:2.05,tw:1.26,cg:.47,len:3.20,wid:1.48,r:.27,power:56,drive:'fwd',grip:1.03,top:.40,voice:'twin',col:['#7E8F3A','#F3EBD2'],note:'Tiny. Turns before you ask.',unlock:1},
 harrier:{name:'Vell Harrier',owner:'dunya',mass:930,wb:2.40,tw:1.42,cg:.45,len:4.05,wid:1.64,r:.31,power:82,drive:'rwd',grip:1.03,top:.37,voice:'four',col:['#2F6F8F','#E8E0CC'],note:'Long nose, late brakes.',unlock:2},
 drayman:{name:'Okker Drayman',owner:'bram',mass:1290,wb:2.70,tw:1.50,cg:.58,len:4.55,wid:1.78,r:.34,power:92,drive:'rwd',grip:.99,top:.52,voice:'six',col:['#5B4A33','#C9A25A'],note:'Heavy, calm, never in a hurry.',unlock:3},
 cygnet:{name:'Marrow Cygnet',owner:'ilse',mass:1160,wb:2.66,tw:1.46,cg:.49,len:4.62,wid:1.74,r:.32,power:98,drive:'rwd',grip:1.02,top:.38,voice:'six',col:['#E9E6DD','#23282E'],note:'Wide, white and hard to pass.',unlock:4},
 ibex:{name:'Tuft Ibex',owner:'gorran',mass:1120,wb:2.30,tw:1.44,cg:.60,len:3.72,wid:1.68,r:.36,power:84,drive:'awd',grip:1.02,top:.50,voice:'boxer',col:['#A85B22','#2B2621'],note:'Climbs anything. Corners reluctantly.',unlock:5},
 nocturne:{name:'Noll Nocturne',owner:'vesper',mass:980,wb:2.44,tw:1.48,cg:.42,len:4.18,wid:1.70,r:.32,power:112,drive:'rwd',grip:1.06,top:.33,voice:'four',col:['#1E2440','#9FB0D8'],note:'Low, quiet, and usually in front.',unlock:6},
 nightmail:{name:'Night Mail Special',owner:'mags',mass:890,wb:2.36,tw:1.50,cg:.44,len:3.90,wid:1.74,r:.32,power:126,drive:'awd',grip:1.09,top:.36,voice:'boxer',col:['#C98A1E','#1A1512'],note:'Mags built it from everyone else’s spares.',unlock:99}
};
export const PARTS=[
 {id:'engine',name:'Engine',step:.09,cost:[4,8,14],say:'More push up the hill.'},
 {id:'tyres',name:'Tyres',step:.028,cost:[4,8,14],say:'More grip on everything.'},
 {id:'brakes',name:'Brakes',step:.07,cost:[3,6,10],say:'Stop later.'},
 {id:'springs',name:'Springs',step:.1,cost:[3,6,10],say:'Flatter in the bends.'},
 {id:'lamp',name:'Lamp',step:.22,cost:[3,6,10],say:'See the road a little sooner.'}
];
export const PAINTS=['#8A2F22','#C98A1E','#5D6B2F','#2F6F8F','#1E2440','#E9E6DD','#6B3A5A','#3B3B3B','#B5552B','#4F8073'];
