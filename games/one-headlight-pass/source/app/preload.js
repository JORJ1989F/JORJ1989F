// The only door between the game and the PC: saves, photos, mods and the window. Produced by Jack Orville Rose Jr
const {contextBridge,ipcRenderer}=require('electron');const s=(...a)=>ipcRenderer.sendSync(...a);
contextBridge.exposeInMainWorld('ohp',{save:(k,d)=>s('save',k,d),load:k=>s('load',k),win:m=>s('win',m),photo:u=>s('photo',u),mods:()=>s('mods'),quit:()=>s('quit'),blocked:()=>s('blocked')});
