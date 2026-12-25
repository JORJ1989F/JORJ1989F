// Cathedral of Light - Produced by Jack Orville Rose Jr
// Every number that describes a place lives here.
export const PLACES = [
  { id:'crypt', name:'Crypt', speed:1.00, need:3, goals:['bells','ramps','font'],
    font:'R', bells:[[4.5,11.65],[6,12.05],[7.5,11.65]], pipes:false, hazard:'embers', floors:false,
    pal:['#c8412b','#e07b28','#e9b44a','#7e9a4c','#2f6f73','#3c4f8f'], hidden:'alcove',
    hiddenText:'Three knocks on the loose stone.', danger:'Falling embers. Dodge them or your beam burns short.' },
  { id:'nave', name:'Nave', speed:1.06, need:5, goals:['bells','ramps','font','loops','hidden'],
    font:'L', bells:[[4.6,11.3],[6,11.3],[7.4,11.3]], pipes:true, hazard:'draught', floors:false,
    pal:['#f0b429','#e8803a','#c43d4b','#7d3f8c','#2f7fa8','#4fa07a'], hidden:'pipes',
    hiddenText:'Touch all five organ pipes.', danger:'Door draughts. Leaves blow first, then the ball bends.' },
  { id:'rose', name:'Rose Window', speed:1.10, need:5, goals:['bells','ramps','font','loops','hidden'],
    font:'R', bells:[[4.5,12.0],[6,11.75],[7.5,12.0]], pipes:false, hazard:'thorns', floors:false,
    pal:['#e8637f','#f2a0b5','#f6c667','#7ec4cf','#5a6fc0','#a65bb0'], hidden:'heart',
    hiddenText:'Touch the heart of the rose three times.', danger:'Turning iron thorns. They cannot break.' },
  { id:'loft', name:'Bell Loft', speed:1.18, need:5, goals:['bells','ramps','font','loops','hidden'],
    font:'L', bells:[[4.5,11.7],[6,12.0],[7.5,11.7]], pipes:false, hazard:'swing', floors:true,
    pal:['#3f7fd0','#5fc3e4','#9fd8e8','#f2c14e','#e2703a','#6a5acd'], hidden:'greatbell',
    hiddenText:'Ring the great bell from above.', danger:'The great bell swings. Mind its path.' },
  { id:'dome', name:'Sky Dome', speed:1.18, need:5, goals:['bells','ramps','font','loops','hidden'],
    font:'R', bells:[[4.5,11.9],[6,12.2],[7.5,11.9]], pipes:false, hazard:'lightning', floors:false,
    pal:['#ffd166','#f78c6b','#ef476f','#9b5de5','#3a86ff','#06d6a0'], hidden:'oculus',
    hiddenText:'Hit the top centre while it glows after a flash.', danger:'Lightning. A bright column means the glass is about to heal.' },
];
export const DIFFS = {
  easy:  { name:'Easy',   speed:.84, lives:5, regrow:0, regrowT:22, hw:1.25, ember:.5, warn:1.8, guard:'sleepy', last:3,  desc:'Slow ball, wide beam, five balls.' },
  normal:{ name:'Normal', speed:1.0, lives:4, regrow:1, regrowT:16, hw:1.05, ember:1,  warn:1.4, guard:'awake',  last:4,  desc:'The way it was meant to be.' },
  hard:  { name:'Hard',   speed:1.16,lives:3, regrow:1, regrowT:12, hw:.92,  ember:1.4,warn:1.1, guard:'awake',  last:4,  desc:'Faster ball, shorter beam, three balls.' },
  brutal:{ name:'Brutal', speed:1.2, lives:3, regrow:2, regrowT:9,  hw:.88,  ember:1.6,warn:.9,  guard:'hunter', last:5,  desc:'Grumble follows the ball. Embers aim. The wall heals behind you.' },
};
export const TUNE = {
  STEP:1/480, R:.2, W:12, H:13, PY:1.15, BASE:9.2, MAXMUL:1.55, KEYSPEED:14, PADMAX:130,
  ANGLE:60*Math.PI/180, MINV:.24, SAVE:10, HEAVY_BEFORE:.13, HEAVY_AFTER:.05, HEAVY_CD:.34,
  LAST_SEEK:3, LAST_FALL:9, LAST_GAP:.35, STUCK:7, EXTRA:[12000,40000,100000],
  PTS:{glass:50,lead:80,key:400,chime:120,prism:200,ember:60,bell:30,loop:250,ramp:500,font:600,goal:1000,hidden:2500,day:5000,clear:1000,ball:500,button:300,sweep:20,behind:750},
};
export const TOKENS = { wide:14, twin:12, honey:10, heavy:9, slow:8, net:9 };
