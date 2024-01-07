const electron = require("electron");
const app = electron.app;
const BrowserWindow = electron.BrowserWindow;

const path = require("path");
const url = require("url");
const isDev = process.env.NODE_ENV === "development";

let mainWindow;
const domain = "https://aneta24.cloud"; //hardcoded for now...

const protection = () => {
    if (app.commandLine.hasSwitch("remote-debugging-port")) {
        console.log("Application cannot be loaded properly");
        console.log("Shutting down...");
        app.quit();
        process.exit(-1);
    }
};

const determineStartUrl = () => {
    let startUrl;
    if (!app.isPackaged) {
        if (process.env.ELECTRON_START_URL !== null) {
            startUrl = process.env.ELECTRON_START_URL;
        } else {
            startUrl = url.format({
                pathname: path.join(__dirname, "/../front-end/dist/index.html"),
                protocol: "file:",
                slashes: true,
            });
        }
    } else {
        startUrl = domain;
    }
    return startUrl;
};

function createWindow() {
    mainWindow = new BrowserWindow({
        minWidth: 800,
        minHeight: 600,
        title: "Aneta24 - Test Electron App",
        webPreferences: {
            devTools: !app.isPackaged,
            nodeIntegration: !app.isPackaged,
            contextIsolation: !app.isPackaged,
        },
    });
    if (app.isPackaged) mainWindow.removeMenu();
    const startUrl = determineStartUrl();
    mainWindow.loadURL(startUrl).catch(() => {
        console.log("Application cannot be loaded properly");
        console.log("Shutting down...");
        app.quit();
        process.exit(-1);
    });

    if (isDev) mainWindow.webContents.openDevTools();

    mainWindow.on("closed", function () {
        mainWindow = null;
    });
}

app.on("ready", () => {
    protection();
    createWindow();
});

app.on("window-all-closed", function () {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", function () {
    if (mainWindow === null) {
        createWindow();
    }
});
