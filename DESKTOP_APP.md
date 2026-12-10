# 🐄 Cattle Family Tree - Desktop Application

Convert your web app into an installable desktop application for Windows, Mac, and Linux!

## What Changed?

✅ Electron wrapper converts the web app to a native desktop application
✅ Local database stored in user's Documents folder (persistent)
✅ No server setup needed - everything bundled together
✅ Create installers (.exe, .dmg, .deb) for easy distribution
✅ Works offline - doesn't require internet connection

## Installation Requirements

Before building, make sure you have:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **Git** (for version control)
   - Download: https://git-scm.com/

## Building the Desktop Application

### For Windows (.exe installer)

```bash
# Install dependencies
npm install

# Build Windows installer
npm run build-win
```

Output files:
- `dist/Cattle Family Tree Setup 1.0.0.exe` - Installer
- `dist/Cattle Family Tree 1.0.0.exe` - Portable (no installation)

### For Mac (.dmg installer)

```bash
# Build Mac application
npm run build-mac
```

Output files:
- `dist/Cattle Family Tree-1.0.0.dmg` - DMG installer
- `dist/Cattle Family Tree-1.0.0.zip` - Zip file

### For Linux (.AppImage / .deb)

```bash
# Build Linux application
npm run build-linux
```

Output files:
- `dist/Cattle Family Tree-1.0.0.AppImage` - AppImage (works on most Linux)
- `dist/Cattle*.deb` - Debian package (Ubuntu, Debian)

### Build All Platforms

```bash
# Build for current platform
npm run build
```

## Development Mode

To test the Electron app without building installers:

```bash
# Run the app in development mode
npm run electron
```

This opens the application with:
- Local SQLite database
- Express backend running on random port
- Full functionality

## Project Structure

```
cattle-family-tree/
├── main.js              # Electron main process
├── preload.js           # Electron security layer
├── server.js            # Express server (kept for reference)
├── public/
│   └── index.html       # Web interface
├── package.json         # Build configuration
└── dist/                # Build output (created after build)
```

## Database Location

When running as desktop app, the SQLite database is stored at:

- **Windows:** `C:\Users\<YourName>\AppData\Roaming\Cattle Family Tree\cattle.db`
- **Mac:** `~/Library/Application Support/Cattle Family Tree/cattle.db`
- **Linux:** `~/.config/Cattle Family Tree/cattle.db`

Data persists between sessions automatically.

## Loading Sample Data

The desktop app starts with an empty database. To load sample cattle:

1. Run the app: `npm run electron`
2. Use the form to add cattle manually, OR
3. Run sample loader (before building):
   ```bash
   npm run sample
   ```
   This loads 15 sample cattle into the database.

## Distributing Your App

### Option 1: Installer Files
- Build using steps above
- Share `.exe`, `.dmg`, or `.AppImage` files
- Recipients can install like any other program
- Database is per-user (isolated installations)

### Option 2: GitHub Releases
1. Push to GitHub
2. Create Release
3. Upload .exe/.dmg/.AppImage files
4. Users download and install

### Option 3: Package Manager
- **Windows:** Publish to Windows Package Manager (winget)
- **Mac:** Create Homebrew cask
- **Linux:** Add to AppImage Hub or Flathub

## Customization

### App Icon
Add your custom icon:
1. Create `assets/icon.png` (256x256 or larger)
2. Rebuild using `npm run build-win` (or build-mac/build-linux)

### App Name
Edit `main.js` and `package.json`:
- Change `"productName": "Cattle Family Tree"` to your name
- Update window title in `main.js`

### Version
Update `"version"` in `package.json` before building:
```json
"version": "1.0.1"
```

## Troubleshooting

### App won't start
1. Check you have Node.js installed: `node --version`
2. Install dependencies: `npm install`
3. Run in dev mode: `npm run electron`
4. Check console for errors

### Database not persisting
- Check app data folder (paths above)
- Ensure write permissions on the folder
- Try `npm run clean` to reset database

### Build fails
1. Install latest Node.js
2. Delete `node_modules/` and `package-lock.json`
3. Run `npm install` again
4. Try `npm run build` again

### Windows: "Windows Defender SmartScreen warning"
This is normal for unsigned apps. Users can:
1. Click "More info"
2. Click "Run anyway"
(To avoid, sign the .exe with a certificate)

## Advanced: Code Signing

For production distribution (Windows/Mac), you should code-sign your app:

**Windows:**
1. Obtain code-signing certificate
2. Add to `package.json`:
   ```json
   "certificateFile": "path/to/certificate.pfx",
   "certificatePassword": "your-password"
   ```
3. Rebuild

**Mac:**
1. Enroll in Apple Developer Program
2. Use Xcode to sign the app
3. See: https://www.electron.build/code-signing

## Next Steps

1. ✅ Install Node.js if not already installed
2. ✅ Run `npm install`
3. ✅ Test with `npm run electron`
4. ✅ Build for your platform (`npm run build-win/mac/linux`)
5. ✅ Share the installer file!

## Questions or Issues?

Refer to:
- **Electron:** https://www.electronjs.org/docs
- **Electron-Builder:** https://www.electron.build/
- **SQLite:** https://www.sqlite.org/

Happy cattle tracking! 🐄🌳
