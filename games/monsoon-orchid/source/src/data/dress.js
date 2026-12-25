// Monsoon Orchid. Produced by Jack Orville Rose Jr
// What grows, hangs, glows and stands in each place, and the one or two things every level is remembered by.
// marks: [what, how far along]. light: sun colour, sun direction, brightness, air colour and thickness for that level's hour.
const h = (sun, dir, k, fog, thick) => ({ sun, dir, k, fog, thick });
export const DRESS = {
  fern: { leaf: '#c4e08a', leafFar: '#a9c98a', bark: '#a59478', barkMoss: 0.95, root: '#7d6a50', grass: ['#1d3d10', '#5f9a26', '#b4d44e'], flowers: [['#f4f0ff', '#f2c33c', 3.4], ['#e77fb0', '#ffe28a', 6]], caps: ['#d9532f', '#e9a23c'], litter: ['#8a5a26', '#a8742c', '#6b4a22', '#94842f'], fungus: '#dcb27a',
    trees: { every: 5.2, spread: 0.95, r: 0.13, hang: 0.25 }, palms: 6.5, deep: 1, frame: 3.6, drape: 0.75, rootsEvery: 1.5, stones: ['rock_07', 'rock_09', 'stone_01', 'rock_moss_set_02'], water: '#e6f2e2',
    levels: [
      { marks: [['camp', 0.09], ['log', 0.62]], light: h('#ffe2a4', [6, 9, 6], 1, '#a9c088', 1) },
      { marks: [['fig', 0.3], ['log', 0.75]], light: h('#fff0c4', [3, 10, 6], 1.05, '#9dbb86', 1) },
      { marks: [['fall', 0.24], ['fig', 0.7]], light: h('#e9f4d2', [-4, 9, 6], 0.95, '#a4c4a0', 1.1) },
      { marks: [['ruin', 0.26], ['fall', 0.72]], light: h('#ffd58a', [8, 6, 6], 1.1, '#c0b980', 1.05) },
      { marks: [['log', 0.2], ['ruin', 0.55], ['fig', 0.85]], light: h('#ffc37a', [9, 5, 6], 1.1, '#c4ac7c', 1.2) },
      { marks: [['ruin', 0.5]], light: h('#fff0b8', [2, 10, 6], 1.1, '#a2bd84', 1) }] },
  tar: { lowCap: '#ffb65a', leaf: '#d8b45a', leafFar: '#b08a48', bark: '#8a6e50', barkMoss: 0.3, root: '#5a4028', grass: ['#3a2608', '#a67a24', '#f0cf6a'], flowers: [['#ffb53c', '#7a2e10', 5]], litter: ['#7a4a1c', '#a86a24', '#5a3414'], fungus: '#c9854a',
    trees: { every: 9, spread: 0.8, r: 0.15, dense: 0.62, hang: 0.9, lean: 0.12 }, palms: 11, deep: 1, frame: 5.5, drape: 1.6, rootsEvery: 1.3, stones: ['rock_07', 'rock_09', 'stone_01'], water: '#d8b070',
    levels: [
      { marks: [['flares', 0], ['ribs', 0.4]], light: h('#ffc070', [-7, 6, 6], 1, '#c9914c', 0.9) },
      { marks: [['ribs', 0.2], ['fig', 0.65]], light: h('#ffd08a', [-4, 8, 6], 1.05, '#c79a5a', 0.85) },
      { marks: [['flares', 0], ['camp', 0.35]], light: h('#ffa658', [-9, 4, 6], 1.1, '#c07a44', 1) },
      { marks: [['ribs', 0.3], ['ribs', 0.75], ['flares', 0]], light: h('#ffb274', [-9, 4, 6], 1.15, '#c98c56', 0.95) },
      { marks: [['flares', 0], ['ruin', 0.5]], light: h('#ff9c66', [8, 3.6, 6], 1.15, '#b8745a', 1) },
      { marks: [['flares', 0], ['ribs', 0.5]], light: h('#ffb060', [-6, 5, 6], 1.1, '#b87a40', 0.9) }] },
  gorge: { leaf: '#a8cc74', leafFar: '#9cc08a', bark: '#9a8468', barkMoss: 0.5, root: '#8a7050', grass: ['#2a4a14', '#7fae34', '#dbe678'], flowers: [['#ffffff', '#f5c21c', 2.4], ['#7a8cf0', '#fff2b0', 3.2], ['#f0594a', '#3a1a10', 5]], litter: null,
    trees: { every: 8.5, spread: 0.9, r: 0.11, dense: 0.9, lean: 0.35 }, drape: 0.95, rootsEvery: 1.4, stones: ['rock_07', 'stone_01', 'rock_09'], water: '#f0f8ff',
    levels: [
      { falls: 1, marks: [], light: h('#fff3da', [6, 8, 7], 1, '#b4cce0', 1) },
      { marks: [['bridge', 0.3]], light: h('#fff6e6', [2, 10, 7], 1.05, '#b0d0ea', 0.9) },
      { falls: 1, marks: [['bridge', 0.6]], light: h('#ffe6bc', [8, 6, 7], 1.05, '#c6cfd6', 1.05) },
      { falls: 1, marks: [['bridge', 0.35]], light: h('#ffd09a', [9, 4.5, 7], 1.15, '#d8bfae', 1.1) },
      { falls: 1, marks: [['bridge', 0.25], ['bridge', 0.75]], light: h('#ffb882', [-9, 4, 7], 1.15, '#d9ab9c', 1.1) },
      { falls: 1, marks: [['bridge', 0.5]], light: h('#fff0d0', [5, 8, 7], 1.05, '#b8cfe2', 1) }] },
  caves: { leaf: '#6aa89a', bark: '#7a8894', barkMoss: 0.2, root: '#566068', caps: ['#58d8c0', '#7aa8ff'], drape: 0, stones: ['rock_07', 'rock_09', 'stone_01'], water: '#a8e6f0',
    levels: [
      { crystal: ['#2fc4ae', '#4f86ff'], worm: '#58e6ff', marks: [], light: h('#8fb0ea', [3, 7, 9], 1.5, '#12303c', 0.6) },
      { crystal: ['#8a5cff', '#e05cc8'], worm: '#b79aff', marks: [], light: h('#a59af0', [3, 7, 9], 1.5, '#241a44', 0.6) },
      { crystal: ['#ffa53c', '#ff6a3c'], worm: '#ffd98a', marks: [], light: h('#e8b890', [3, 7, 9], 1.4, '#3a2416', 0.6) },
      { crystal: ['#3cb4ff', '#6affd8'], worm: '#8affea', marks: [['ruin', 0.5]], light: h('#8cc4f0', [-3, 7, 9], 1.5, '#123048', 0.6) },
      { crystal: ['#ff5c8a', '#7a5cff'], worm: '#ff9ac8', marks: [], light: h('#d8a0d0', [3, 7, 9], 1.45, '#34183a', 0.6) },
      { crystal: ['#d8fff4', '#4fe0c0'], worm: '#c8fff0', marks: [], light: h('#a8dcd8', [3, 7, 9], 1.6, '#15383c', 0.6) }] },
  ridge: { leaf: '#93b48c', leafFar: '#88a294', bark: '#7e8478', barkMoss: 0.75, root: '#6a6258', grass: ['#16301c', '#5a8a4a', '#b8cf98'], flowers: [['#d8d0ff', '#fff0a0', 3.6], ['#f4f4f4', '#e8c03a', 4.5]], caps: ['#c94a34', '#d8c0a0'], litter: ['#6a5a3a', '#7e6a3c', '#54502e'], fungus: '#c0b8a0',
    trees: { every: 5.4, spread: 1, r: 0.14, lean: 0.3 }, deep: 1, frame: 4.6, drape: 0.8, rootsEvery: 1.4, stones: ['rock_07', 'rock_09', 'stone_01', 'rock_moss_set_02'], water: '#e4eef4',
    levels: [
      { marks: [['ruin', 0.2], ['storm', 0]], light: h('#e6eef6', [-5, 8, 7], 1, '#a6b4c0', 1) },
      { lean: 0.15, marks: [['fall', 0.4], ['storm', 0]], light: h('#d6e2f0', [-6, 7, 7], 0.95, '#94a6b6', 1.1) },
      { lean: 0.2, marks: [['fig', 0.3], ['ruin', 0.7], ['storm', 0]], light: h('#cfd8ea', [5, 8, 7], 0.9, '#8696aa', 1.15) },
      { lean: 0.25, marks: [['fall', 0.25], ['log', 0.65], ['storm', 0]], light: h('#c4d0e8', [-6, 7, 7], 0.85, '#76889e', 1.15) },
      { lean: 0.3, marks: [['ruin', 0.3], ['ruin', 0.72], ['storm', 0]], light: h('#ffd6a8', [8, 4, 7], 1.05, '#9a94a4', 1.1) },
      { lean: 0.2, marks: [['ruin', 0.5], ['storm', 0]], light: h('#dfe8f4', [-5, 8, 7], 1, '#8a9aac', 1) }] },
};
