const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("darkroomClipboard", {
  readText: () => ipcRenderer.invoke("darkroom-clipboard-read"),
  writeText: (text) => ipcRenderer.invoke("darkroom-clipboard-write", String(text || "")),
});

contextBridge.exposeInMainWorld("darkroomAI", {
  edit: (payload) => ipcRenderer.invoke("darkroom-ai-edit", payload),
  testKey: (payload) => ipcRenderer.invoke("darkroom-ai-test", payload),
});

contextBridge.exposeInMainWorld("darkroomRaw", {
  convert: (filePath) => ipcRenderer.invoke("darkroom-convert-raw", filePath),
  convertThumb: (filePath) => ipcRenderer.invoke("darkroom-convert-raw-thumb", filePath),
});
