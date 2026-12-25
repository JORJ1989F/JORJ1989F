// Sunless Atlas. Produced by Jack Orville Rose Jr. Gathers every chart.
import p1 from './p1.js'; import p2 from './p2.js'; import p3 from './p3.js'; import p4 from './p4.js'; import p5 from './p5.js'; import p6 from './p6.js';
export const CHARTS = [p1, p2, p3, p4, p5, p6].flatMap((p, i) => p.map((c, j) => ({ ...c, place: i, n: j })));
