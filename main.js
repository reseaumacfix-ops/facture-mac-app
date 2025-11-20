const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 900,
    title: 'Facture - RESEAU MAC FIX',
    autoHideMenuBar: false,
    titleBarStyle: 'default',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });
  win.loadFile('facture_reparation.html');
}

app.whenReady().then(createWindow);

ipcMain.handle('print-pdf', async (event) => {
  try{
    const win = BrowserWindow.fromWebContents(event.sender);
    const pdfOptions = { marginsType: 1, printBackground: true, landscape: false, pageSize: 'A4' };
    const data = await win.webContents.printToPDF(pdfOptions);
    const desktop = app.getPath('desktop');
    const filename = `facture-${Date.now()}.pdf`;
    const filePath = path.join(desktop, filename);
    fs.writeFileSync(filePath, data);
    return filePath;
  }catch(err){
    throw err.toString();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
