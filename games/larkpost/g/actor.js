import { THREE } from '../eng/base.js';
/* give the graphics card its memory back; anything shared is simply sent again when next needed */
export const purge = o => o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.skeleton) m.skeleton.dispose(); if (m.isInstancedMesh) m.dispose(); });
/* ---- shared behaviour: one interface for everything that acts */
export class Actor {
  constructor() { this.g = new THREE.Group(); this.h = 1.6; this.r = .4; this.v = 0; this.t = Math.random() * 9; this.st = 'idle'; this.at = 0; this.lift = 0; }
  async load() { return this; } play(s) { this.st = s; this.at = 0; } talk(b) { this.tk = b; } face(a) { this.g.rotation.y = a; } tick(dt) { this.t += dt; this.at += dt; } flash(k) { } dispose() { purge(this.g); this.g.removeFromParent(); }
}
