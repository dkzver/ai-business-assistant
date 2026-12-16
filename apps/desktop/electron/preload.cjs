const { contextBridge } = require("electron");

// Keep the renderer bridge intentionally empty until explicit, validated IPC
// contracts are introduced. Never expose Node.js or unrestricted filesystem APIs.
contextBridge.exposeInMainWorld("desktop", Object.freeze({
  platform: process.platform,
  version: "0.1.0"
}));
