const electron = require('electron'); 
const { app, BrowserWindow, ipcMain } = electron;
//Desctructuring will strip that property out
//of an object and create a separate item for it
app.on('ready', () => {
const mainWindow = new BrowserWindow({});
mainWindow.loadURL(`file://${__dirname}/index.html`); //global that says look at current dir and find index.html
});
ipcMain.on('video:submit', ()=>{

});