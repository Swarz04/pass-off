import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'node:path'

// The built directory structure
//
// ├─┬ dist-electron
// │ ├─┬ main
// │ │ └── index.js    > Electron-Main
// │ └─┬ preload
// │   └── index.js    > Preload-Scripts
// ├─┬ dist
// │ └── index.html    > Electron-Renderer
//
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = process.env.VITE_DEV_SERVER_URL
  ? path.join(process.env.DIST, '../public')
  : path.join(process.env.DIST, './')

console.log('[Main] Environment at startup:')
console.log('[Main] DIST:', process.env.DIST)
console.log('[Main] VITE_DEV_SERVER_URL:', process.env.VITE_DEV_SERVER_URL)
console.log('[Main] __dirname:', __dirname)
console.log('[Main] All env keys:', Object.keys(process.env).filter(k => k.includes('VITE')))

let win: BrowserWindow | null
let VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']

// If VITE_DEV_SERVER_URL is not set, it's likely dev mode with a fallback
if (!VITE_DEV_SERVER_URL && process.env.NODE_ENV !== 'production') {
  // Try common dev server ports
  const possiblePorts = [5173, 5174, 5175, 5176]
  VITE_DEV_SERVER_URL = `http://localhost:${possiblePorts[0]}`
  console.log('[Main] Using fallback dev server URL:', VITE_DEV_SERVER_URL)
}

function createWindow() {
  console.log('[Main] Creating window')
  console.log('[Main] VITE_DEV_SERVER_URL:', VITE_DEV_SERVER_URL)

  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC!, 'electron-vite.svg'),
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  // Open DevTools in development
  if (VITE_DEV_SERVER_URL) {
    win.webContents.openDevTools()
  }

  console.log('[Main] Window created, loading content...')

  if (VITE_DEV_SERVER_URL) {
    console.log('[Main] Loading dev URL:', VITE_DEV_SERVER_URL)
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    const htmlPath = path.join(process.env.DIST!, 'index.html')
    console.log('[Main] Loading HTML file:', htmlPath)
    win.loadFile(htmlPath)
  }

  console.log('[Main] Window setup complete')
}

app.on('window-all-closed', () => {
  console.log('[Main] window-all-closed event')
  win = null
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  console.log('[Main] activate event')
  if (!win) createWindow()
})

console.log('[Main] Setting up app.whenReady()')

app.whenReady().then(async () => {
  console.log('[Main] App ready!')
  const { registerVaultHandlers } = await import('./ipc/vault.handlers')
  registerVaultHandlers(ipcMain)
  console.log('[Main] IPC handlers registered')
  createWindow()
  console.log('[Main] Window creation requested')
}).catch((err) => {
  console.error('[Main] ERROR:', err)
  process.exit(1)
})
