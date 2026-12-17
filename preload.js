const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("grid", {
  nativeInfo: () => ipcRenderer.invoke("native:info")
});
