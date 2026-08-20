const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("xunji", {
  getSettings: () => ipcRenderer.invoke("get-settings"),
  setEngine: (engine) => ipcRenderer.invoke("set-engine", engine),
  setLanguage: (language) => ipcRenderer.invoke("set-language", language),
  saveCustomEngines: (engines) => ipcRenderer.invoke("save-custom-engines", engines),
  setHotkey: (accelerator) => ipcRenderer.invoke("set-hotkey", accelerator),
  setLaunchAtLogin: (enabled) => ipcRenderer.invoke("set-launch-at-login", enabled),
  search: (payload) => ipcRenderer.invoke("search", payload),
  hide: () => ipcRenderer.send("hide-window"),
  quit: () => ipcRenderer.send("quit-app"),
  onWindowShown: (callback) => ipcRenderer.on("window-shown", callback),
});
