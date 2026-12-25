// Cathedral of Light - the one small bridge between the game and the PC. Produced by Jack Orville Rose Jr
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('cathedral', { load:n => ipcRenderer.invoke('load', n), save:(n, t) => ipcRenderer.send('save', n, t), window:m => ipcRenderer.send('window', m), quit:() => ipcRenderer.send('quit'), mods:o => ipcRenderer.invoke('mods', !!o) });
