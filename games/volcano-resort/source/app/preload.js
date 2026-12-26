// Volcano Resort. Produced by Jack Orville Rose Jr. The one small bridge between the game and the PC.
const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('desk', { load: (n) => r.sendSync('load', n), save: (n, d) => r.sendSync('save', n, d), erase: (n) => r.sendSync('erase', n), mode: (m) => r.send('mode', m), mods: () => r.sendSync('mods'), quit: () => r.send('quit') });
