// The only bridge between the page and the PC. Produced by Jack Orville Rose Jr.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('foundry', { load: n => ipcRenderer.invoke('load', n), save: (n, d) => ipcRenderer.invoke('save', n, d), mods: () => ipcRenderer.invoke('mods'), flags: f => ipcRenderer.invoke('flags', f), window: m => ipcRenderer.send('window', m), quit: () => ipcRenderer.send('quit') });
