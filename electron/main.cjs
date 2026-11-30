// Electron ana süreci. CommonJS (.cjs) çünkü kökteki package.json "type": "module".
const { app, BrowserWindow, dialog, shell } = require("electron");
const path = require("node:path");

let win = null;
let server = null;

// Uygulamanın iki kopyası aynı veritabanına/ayar dosyasına dokunmasın.
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(boot);
  app.on("window-all-closed", () => app.quit());
  app.on("will-quit", () => {
    if (server) server.close();
  });
}

async function boot() {
  const userData = app.getPath("userData"); // Windows: %APPDATA%\Veresiye App

  try {
    // esbuild'in ürettiği tek dosyalık backend paketi (npm run build:backend)
    const { startServer } = require("../dist-server/server.cjs");

    server = await startServer({
      host: "127.0.0.1", // sadece bu bilgisayar
      port: 0, // boş bir port seç (çakışma olmaz)
      dataDir: userData, // settings.json burada tutulur
      envFile: path.join(userData, ".env"), // MariaDB bağlantı bilgileri (Aşama A)
      staticDir: path.join(__dirname, "..", "frontend", "dist"),
    });
  } catch (err) {
    dialog.showErrorBox(
      "Veresiye başlatılamadı",
      `${err.message}\n\nAyar klasörü:\n${userData}`,
    );
    app.quit();
    return;
  }

  openWindow(`http://127.0.0.1:${server.port}`);
}

function openWindow(origin) {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 480,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    title: "Veresiye",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once("ready-to-show", () => win.show());
  win.on("closed", () => {
    win = null;
  });

  // Dış bağlantıları uygulamanın içinde değil, varsayılan tarayıcıda aç
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  // Pencerenin başka bir siteye gitmesini engelle
  win.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(origin)) event.preventDefault();
  });

  win.loadURL(origin);
}
