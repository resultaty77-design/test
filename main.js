const path = require('path');
const fs = require('fs');
const util = require('util');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Create a write stream for logs with date-based filename
const getLogFile = () => {
    const date = new Date().toISOString().split('T')[0];
    return path.join(logsDir, `app-${date}.log`);
};

// Store original console methods
const originalConsoleLog = console.log;
const originalConsoleError = console.error;

// Override console.log
console.log = function() {
    const log_file = fs.createWriteStream(getLogFile(), {flags: 'a'});
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${util.format.apply(null, arguments)}`;
    log_file.write(logMessage + '\n');
    originalConsoleLog.apply(console, arguments);
    log_file.end();
};

// Override console.error
console.error = function() {
    const log_file = fs.createWriteStream(getLogFile(), {flags: 'a'});
    const timestamp = new Date().toISOString();
    const logMessage = `[ERROR ${timestamp}] ${util.format.apply(null, arguments)}`;
    log_file.write(logMessage + '\n');
    originalConsoleError.apply(console, arguments);
    log_file.end();
};

const { app, BrowserWindow } = require('electron');
const startServer = require('./server');
const checkUpdate = require("./checkUpdate");
let win;
startServer();

let versionInfo = new checkUpdate; // for checking updates and shutdown bots


async function createWindow() {
  win = new BrowserWindow({
    title: "okecbot",
    width: 1024,
    height: 768,
    icon: __dirname + '/website/images/okecbot.png',
    webPreferences: {
      nodeIntegration: true,
      zoomFactor: 0.8
    }
  });

  /*
    The okecbot project will be constantly updated. The logic below will prompt a user to download latest
    version should theres be outdated
  */

  let currentOkecbotVersion = await versionInfo.checkNow();


  if (currentOkecbotVersion == "active") {
    // Load your dashboard
    win.loadURL("http://localhost:3000/onboard/page1.html");
  }

  else if(currentOkecbotVersion == "outdated"){
    // prompt user to download our latest version since this one is out of date
    win.loadURL("https://okecbot.com/download/newVersion.php");
  }

  else{
    //Throw an error screen stating that the bot is not connected to the internet or reach okecbot.com
    win.loadURL("http://localhost:3000/onboard/remoteNetwork-issues.html");
  }

  // Optionally open DevTools.
  //win.webContents.openDevTools()
}

app.whenReady().then(createWindow);

app.on('window-all-closed', async () => {
  console.log(" all window closed ")
  await versionInfo.exitBots();
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.on('before-quit', async () => {
  console.log("I am about to quit")
  await versionInfo.exitBots();
});