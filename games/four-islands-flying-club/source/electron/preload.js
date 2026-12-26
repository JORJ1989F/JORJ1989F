// Four Islands Flying Club. Produced by Jack Orville Rose Jr. The only bridge between the game and the PC: saves, mods, window, quit.
const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('desk', { load: n => r.sendSync('load', n), save: (n, v) => r.sendSync('save', n, v), mods: () => r.sendSync('mods'), mode: m => r.send('mode', m), photo: d => r.sendSync('photo', d), quit: () => r.send('quit') });
