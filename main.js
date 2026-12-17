const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 650,
    backgroundColor: "#111318",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });

ipcMain.handle("native:info", async () => {
  const exe = path.join(process.resourcesPath, "grid_native.exe");
  if (process.platform !== "win32") return { ok: false, message: "Native helper is packaged for Windows builds." };
  return await new Promise(resolve => {
    const child = spawn(exe, ["info"], { windowsHide: true });
    let out = "", err = "";
    child.stdout.on("data", d => out += d.toString());
    child.stderr.on("data", d => err += d.toString());
    child.on("error", e => resolve({ ok: false, message: e.message }));
    child.on("close", code => {
      try { resolve(JSON.parse(out)); }
      catch { resolve({ ok: false, message: err || `Native helper exited (${code})` }); }
    });
  });
});
