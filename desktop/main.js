// StudioLog desktop app (Mac + Windows). Opens the live StudioLog in its own window.
// After the first open it also works offline, like the installed web app, and your data syncs as usual.
const { app, BrowserWindow, shell, session, Menu } = require('electron');

const HOME = 'https://sampatwardhan100-lab.github.io/StudioLog/';
const ORIGIN = 'https://sampatwardhan100-lab.github.io';
// sign-in pages that must open inside the app
const SIGN_IN = [/^https:\/\/accounts\.google\.com\//, /^https:\/\/[a-z0-9-]+\.firebaseapp\.com\/__\/auth\//, /^https:\/\/www\.googleapis\.com\//];
const inside = (url) => url.startsWith(ORIGIN + '/StudioLog/') || url.startsWith('blob:') || url === 'about:blank';

if (!app.requestSingleInstanceLock()) app.quit();
app.userAgentFallback = app.userAgentFallback.replace(/\s?(Electron|studiolog)\/\S+/gi, '');

let win = null;
function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 380, minHeight: 600,
    backgroundColor: '#f7f5f0', title: 'StudioLog', show: false, autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: true }
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (inside(url) || SIGN_IN.some((r) => r.test(url))) return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 700, autoHideMenuBar: true } };
    shell.openExternal(url); return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => { if (!inside(url) && !SIGN_IN.some((r) => r.test(url))) { e.preventDefault(); shell.openExternal(url); } });
  win.loadURL(HOME);
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

app.whenReady().then(() => {
  const allowed = ['clipboard-sanitized-write', 'clipboard-read', 'notifications', 'media'];
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(allowed.includes(perm)));
  if (process.platform === 'darwin') {
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { role: 'appMenu' }, { role: 'editMenu' },
      { label: 'View', submenu: [{ role: 'reload' }, { role: 'togglefullscreen' }, { type: 'separator' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }] },
      { role: 'windowMenu' }
    ]));
  }
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
