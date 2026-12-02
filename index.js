const { app, BrowserWindow, shell } = require("electron");

// The packaged app loads the production site; in development it loads the
// front-end dev server. Both can be overridden with ELECTRON_START_URL.
const PRODUCTION_URL = "https://aneta24.cloud";
const DEVELOPMENT_URL = "http://127.0.0.1:3000";

const getStartUrl = () =>
    process.env.ELECTRON_START_URL ||
    (app.isPackaged ? PRODUCTION_URL : DEVELOPMENT_URL);

let mainWindow = null;

const quitWithError = (message) => {
    console.error(message);
    app.quit();
};

function createWindow() {
    const startUrl = getStartUrl();
    const startOrigin = new URL(startUrl).origin;

    mainWindow = new BrowserWindow({
        minWidth: 800,
        minHeight: 600,
        title: "Aneta24",
        webPreferences: {
            // The page is remote content: never give it Node.js access.
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            devTools: !app.isPackaged,
        },
    });
    if (app.isPackaged) mainWindow.removeMenu();

    // Keep the window on the casino's own origin; open everything else in the
    // user's browser instead of inside the app.
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: "deny" };
    });
    mainWindow.webContents.on("will-navigate", (event, url) => {
        if (new URL(url).origin !== startOrigin) {
            event.preventDefault();
            shell.openExternal(url);
        }
    });

    mainWindow
        .loadURL(startUrl)
        .catch((error) =>
            quitWithError(`Application cannot be loaded: ${error.message}`),
        );

    if (!app.isPackaged) mainWindow.webContents.openDevTools();

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
