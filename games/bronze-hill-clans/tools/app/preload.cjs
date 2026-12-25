// The one small bridge between the game page and the computer: saves, window, quit, mods.
const { contextBridge, ipcRenderer: r } = require('electron'); contextBridge.exposeInMainWorld('bridge', { load: k => r.invoke('load', k), save: (k, d) => r.invoke('save', k, d), window: m => r.invoke('window', m), quit: () => r.invoke('quit'), mods: () => r.invoke('mods') });
