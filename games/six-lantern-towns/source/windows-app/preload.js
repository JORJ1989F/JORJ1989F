// The only bridge between the game and the computer: saves, window mode, mods and quit.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('six', { load: k => ipcRenderer.sendSync('load', k), save: (k, d) => ipcRenderer.sendSync('save', k, d), mods: () => ipcRenderer.sendSync('mods'), openMods: () => ipcRenderer.send('openMods'), quit: () => ipcRenderer.send('quit'), window: (m, boot) => { if (!boot) ipcRenderer.send('window', m); } });
