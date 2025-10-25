// Preload script for dialog windows
// Used for About, Preferences, and Update dialogs

const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods for dialogs
contextBridge.exposeInMainWorld('electronAPI', {
  closeDialog: () => ipcRenderer.send('dialog-close'),
  savePreferences: (settings) => ipcRenderer.send('preferences-save', settings),
  updateResponse: (response) => ipcRenderer.send('update-dialog-response', response)
});
