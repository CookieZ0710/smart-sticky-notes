const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  send: (channel, data) => {
    const ValidChannels = ["pin-note", "unpin-note", "open-pin", "note-window-closed"];
    
    if(ValidChannels.includes(channel)){
      ipcRenderer.send(channel, data);
    }

  },

  receive: (channel, func) => {
    ipcRenderer.on(channel, (event, ...args) => func(...args));
  }

});