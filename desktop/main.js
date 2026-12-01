const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
Menu.setApplicationMenu(null);
let win;
function create() {
  win = new BrowserWindow({
    width: 1600, height: 900, minWidth: 960, minHeight: 540, show: false, backgroundColor: '#0d0f12', title: 'Signal Lost',
    icon: path.join(__dirname, 'app', 'icon.png'),
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, 'preload.js') }
  });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}
function setupUpdates() {
  // portable и mac не обновляются сами
  if (!autoUpdater || !app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE || process.platform === 'darwin') return;
  autoUpdater.autoDownload = true;
  autoUpdater.on('update-downloaded', async i => {
    const r = await dialog.showMessageBox(win, {
      type: 'info', buttons: ['Обновить сейчас / Update now', 'Позже / Later'], defaultId: 0, cancelId: 1,
      title: 'Signal Lost', message: 'Обновление ' + i.version + ' готово / Update ' + i.version + ' is ready',
      detail: 'Прогресс сохранится. / Your progress is kept.'
    });
    if (r.response === 0) autoUpdater.quitAndInstall(true, true);
  });
  autoUpdater.on('error', () => {});
  setTimeout(() => autoUpdater.checkForUpdates().catch(() => {}), 5000);
}
// Miron Hub читает этот файл и показывает достижения в оверлее
let hubT = null, hubData = null;
ipcMain.on('hub-report', (_, d) => {
  hubData = d; clearTimeout(hubT);
  hubT = setTimeout(() => {
    try {
      const dir = path.join(app.getPath('appData'), 'MironHub', 'games');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'signallost.json'), JSON.stringify(hubData));
    } catch (e) {}
  }, 500);
});
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => { create(); setupUpdates(); });
}
app.on('window-all-closed', () => app.quit());
