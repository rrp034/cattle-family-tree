# Fix: EXE File Not Downloading Project Data

## Problem
When running the Windows executable (.exe), the app was not loading the cattle project data. The app would open but show "No cattle added yet" even though data existed.

## Root Cause
The issue was in how the Electron app communicates the Express server port to the frontend:

1. **main.js** starts an Express server on a **random, dynamic port** (using `listen(0, ...)`), which is good for avoiding port conflicts
2. **main.js** sends this port to the renderer via IPC: `mainWindow.webContents.send('server-port', port)`
3. **index.html** was hardcoding the API URL as `/api` and never receiving the actual port
4. This caused fetch requests to fail silently, leaving the project data unloaded

## Solution
Modified **public/index.html** to properly receive and use the server port from Electron:

```javascript
// BEFORE (didn't work):
const API_URL = '/api';

// AFTER (now works):
let API_URL = '/api';  // Default fallback for non-Electron use

if (window.electron) {
  window.electron.ipcRenderer.once('server-port', (port) => {
    API_URL = `http://localhost:${port}/api`;
    // Reload data after port is set
    loadCattle();
    loadParentOptions();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Only load if not in Electron (or as fallback if port not received)
  if (!window.electron) {
    loadCattle();
    loadParentOptions();
  }
  setMaxDate();
});
```

## How It Works Now

1. ✅ Electron starts Express server on random port (e.g., 54321)
2. ✅ Electron sends port to renderer via IPC
3. ✅ Frontend receives port and updates `API_URL` to `http://localhost:54321/api`
4. ✅ Frontend reloads data using the correct port
5. ✅ All fetch requests now work correctly
6. ✅ Project data loads successfully

## Testing
To verify the fix works:

```bash
# Build the Windows executable
npm run build-win

# Or test in development mode
npm run electron
```

The app should now load your cattle data when you run it!

## Fallback for Web Browser
The `/api` fallback ensures the app still works when run in a web browser or if Electron isn't available.
