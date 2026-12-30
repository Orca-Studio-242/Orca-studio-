const { app, BrowserWindow, dialog } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

const URL = "http://127.0.0.1:3123";
let server;

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(URL);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error("The app server did not start.");
}

app.whenReady().then(async () => {
  const dir = path.join(process.resourcesPath, "server");
  server = spawn(process.execPath, ["server.js"], {
    cwd: dir,
    env: { ...process.env, ELECTRON_RUN_AS_NODE: "1", PORT: "3123", HOSTNAME: "127.0.0.1" },
  });
  try {
    await waitForServer();
    const win = new BrowserWindow({ width: 1200, height: 800, autoHideMenuBar: true, backgroundColor: "#0b0d12" });
    await win.loadURL(URL);
  } catch (e) {
    dialog.showErrorBox("Quanta", String(e));
    app.quit();
  }
});

app.on("window-all-closed", () => app.quit());
app.on("quit", () => server?.kill());
