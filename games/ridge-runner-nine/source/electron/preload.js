// The only bridge between the game and the PC: saves, mods, display mode, quit. Produced by Jack Orville Rose Jr
const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('rr9native', { load: n => r.invoke('load', n), save: (n, d) => r.invoke('save', n, d), erase: n => r.invoke('erase', n), mods: () => r.invoke('mods'), display: m => r.send('display', m), quit: () => r.send('quit') });
