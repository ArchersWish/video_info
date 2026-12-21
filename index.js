const electron = require('electron'); 
const ffmpeg = require('fluent-ffmpeg');
const { app, BrowserWindow, ipcMain } = electron;
const remote = require('@electron/remote/main');
remote.initialize();
//Desctructuring will strip that property out
//of an object and create a separate item for it
app.on('ready', () => {
const mainWindow = new BrowserWindow({
        heiht: 800,
        width: 1000,
        webPreferences:{
            nodeIntegration: true,
            contextIsolation: false
        }
    });
    remote.enable(mainWindow.webContents);
    mainWindow.loadURL(`file://${__dirname}/index.html`); //global that says look at current dir and find index.html
});
ipcMain.on('video:submit', (event, path)=>{
    ffmpeg.ffprobe(path,(err, metadata)=>{
        if (err) {
            console.log(err);
            return;
        } 
            const duration = metadata.format.duration;
            console.log('Angelo Salvo\'s Video duration is:', duration);
            event.reply('video:durationAnalyzed', duration);
    });
});