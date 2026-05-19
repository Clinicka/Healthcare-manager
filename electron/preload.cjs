const { contextBridge } = require('electron');

// Safe bridge between the web app and Electron (optional helpers)
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  isDesktop: true,
});
