// Light, sky and weather for each place, plus night and storm versions for later loops.
export const LOOKS=[
 {sun:[-.62,.50,.42],sunC:[1,.91,.76],sunI:3.4,zen:[.10,.27,.60],mid:[.36,.58,.84],hor:[.80,.88,.93],fogC:[.60,.74,.88],fogD:.00019,cloud:.46,amb:[.40,.55,.78],ambI:.95,water:[.012,.055,.075],snow:[330,520],trees:9000,stars:0,aurora:0,wet:.2,exp:.82,amb1:'amb_water',grass:[.62,.78,.42]},
 {sun:[.55,.52,-.30],sunC:[1,.97,.90],sunI:3.6,zen:[.12,.34,.62],mid:[.44,.64,.80],hor:[.96,.97,.95],fogC:[.80,.87,.90],fogD:.00034,cloud:.62,amb:[.60,.70,.80],ambI:1.05,water:[.02,.09,.10],snow:[520,900],trees:9500,stars:0,aurora:0,wet:.5,exp:.72,amb1:'amb_water',grass:[.58,.74,.46]},
 {sun:[.86,.30,.22],sunC:[1,.76,.52],sunI:3.5,zen:[.05,.17,.46],mid:[.28,.46,.76],hor:[.98,.80,.68],fogC:[.56,.68,.88],fogD:.00022,cloud:.40,amb:[.34,.50,.86],ambI:1.0,water:[.01,.07,.10],snow:[-40,120],trees:1500,stars:0,aurora:0,wet:.1,exp:.80,amb1:'amb_wind',grass:[.52,.58,.44]},
 {sun:[-.27,.13,-.80],sunC:[1,.48,.20],sunI:3.6,zen:[.07,.12,.32],mid:[.46,.34,.46],hor:[1.0,.54,.26],fogC:[.86,.50,.36],fogD:.00026,cloud:.55,amb:[.46,.38,.54],ambI:.9,water:[.02,.03,.05],snow:[900,1200],trees:5200,stars:.15,aurora:0,wet:.3,exp:.85,amb1:'amb_water',grass:[.62,.62,.34]},
 {sun:[.66,.20,-.50],sunC:[1,.66,.44],sunI:2.7,zen:[.015,.045,.17],mid:[.12,.20,.46],hor:[.92,.58,.48],fogC:[.42,.44,.68],fogD:.00026,cloud:.26,amb:[.30,.38,.72],ambI:.95,water:[.02,.03,.06],snow:[-80,40],trees:0,stars:.75,aurora:.55,wet:0,exp:.92,amb1:'amb_wind',grass:[.5,.5,.45],cloudSea:true},
];
export function look(zone,loop){ const L=structuredClone(LOOKS[zone]); L.kind=loop%3; if(L.kind===1){ // night
    L.sunC=[.62,.74,1];L.sunI=.95;L.zen=[.006,.012,.045];L.mid=[.02,.045,.12];L.hor=[.07,.12,.22];L.fogC=[.05,.09,.18];L.amb=[.14,.22,.42];L.ambI=.7;L.stars=1;L.aurora=.9;L.cloud*=.6;L.exp=1.15;L.water=[.004,.012,.024]; }
  if(L.kind===2){ L.sunC=[.7,.78,.9];L.sunI=1.0;L.zen=[.07,.09,.13];L.mid=[.15,.18,.23];L.hor=[.30,.34,.38];L.fogC=[.20,.24,.29];L.fogD*=2.1;L.amb=[.36,.42,.50];L.ambI=.85;L.cloud=.95;L.stars=0;L.aurora=0;L.rain=1;L.exp=1.02;L.water=[.01,.03,.04];L.amb1='amb_storm'; }
  return L; }
