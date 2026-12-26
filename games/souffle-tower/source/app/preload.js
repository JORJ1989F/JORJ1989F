// The one small bridge between the game and the PC. Produced by Jack Orville Rose Jr
const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('souffletower', { load: n => r.invoke('load', n), save: (n, d) => r.invoke('save', n, d), mods: () => r.invoke('mods'), display: m => r.send('display', m), quit: () => r.send('quit') });
