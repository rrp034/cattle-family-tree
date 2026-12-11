# 🐄 Cattle Family Tree - Windows Installation Guide

## For End Users (Installing the App)

### System Requirements
- **Windows:** Windows 7 or later (Windows 10/11 recommended)
- **Storage:** ~200 MB free space
- **Internet:** Only needed for initial download

### Quick Installation

1. **Download the installer**
   - Download `Cattle Family Tree Setup 1.0.0.exe` from the releases page
   - Save to your Downloads folder

2. **Run the installer**
   - Double-click `Cattle Family Tree Setup 1.0.0.exe`
   - Windows Defender SmartScreen may appear (this is normal for unsigned apps)
   - Click **"More info"** → **"Run anyway"** to proceed

3. **Follow the wizard**
   - Click **"Next"** through the setup screens
   - Choose installation location (default: `C:\Program Files\Cattle Family Tree`)
   - Click **"Install"**
   - Wait for installation to complete
   - Click **"Finish"**

4. **Launch the app**
   - Desktop shortcut is created automatically
   - Or find in Start Menu: Search for "Cattle Family Tree"
   - App opens with empty database on first run

5. **Start using**
   - Click **"Add New Cattle"** to begin
   - Fill in details (ear tag, name, birth date, etc.)
   - Build your family tree!

### Where Data is Stored
```
C:\Users\<YourUsername>\AppData\Roaming\Cattle Family Tree\
```
- Database file: `cattle.db`
- Backups are created automatically
- Safe to backup this folder for data protection

### Uninstalling
- Go to: **Settings** → **Apps** → **Apps & features**
- Find "Cattle Family Tree"
- Click **"Uninstall"**
- Data folder remains (you can delete manually if desired)

---

## For Developers (Building/Developing the App)

### Prerequisites

**1. Install Node.js**
   - Download from https://nodejs.org/ (LTS version recommended)
   - Version 14 or higher required
   - Run installer and follow prompts
   - Accept default settings
   - Restart your computer after installation

**2. Install Git** (optional, only if cloning from GitHub)
   - Download from https://git-scm.com/download/win
   - Run installer with default settings
   - Restart your computer

**3. Verify Installation**
   - Open Command Prompt (Win + R, type `cmd`, press Enter)
   - Run: `node --version` (should show v14 or higher)
   - Run: `npm --version` (should show 6 or higher)

### Setup for Development

**1. Navigate to project folder**
```cmd
cd C:\path\to\cattle-family-tree
```

**2. Install dependencies**
```cmd
npm install
```
This downloads all required packages (~500 MB). Takes 1-5 minutes.

**3. For native module support (required for database)**
```cmd
npm install --save-dev electron-rebuild
npx electron-rebuild
```

**4. Run in development mode**
```cmd
npm run electron
```
App launches with auto-reload on code changes.

### Build Windows Installer

**1. Build the executable**
```cmd
npm run build-win
```

**2. Find the installer**
   - Look in: `dist/` folder
   - Files created:
     - `Cattle Family Tree Setup 1.0.0.exe` (installer)
     - `Cattle Family Tree 1.0.0.exe` (portable version)

**3. Test the installer**
   - Double-click the .exe file
   - Install to test location
   - Verify app runs correctly
   - Uninstall to clean up

### Add Sample Data (Optional)

Before building, load test data:
```cmd
npm run sample
```

This adds 15 sample cattle to the database, so the app starts with demo data.

Then build:
```cmd
npm run build-win
```

### Common Windows Development Tasks

**Run the app:**
```cmd
npm run electron
```

**Run tests:**
```cmd
npm test
```

**Clean build (start fresh):**
```cmd
rmdir /s /q node_modules
npm install
npm run build-win
```

**Update a single dependency:**
```cmd
npm install package-name@latest
```

---

## Troubleshooting

### "Windows Defender SmartScreen" Warning

**What it is:** Security warning for unsigned applications

**How to bypass:**
1. Click **"More info"**
2. Click **"Run anyway"**
3. App launches normally

**To avoid permanently:** Purchase a code-signing certificate (~$300-500/year)

### "npm: command not found"

**Problem:** Node.js not installed or not in PATH

**Solution:**
1. Download and install Node.js from https://nodejs.org/
2. Restart Command Prompt
3. Try again: `npm --version`

### App won't start

**Solution 1:** Reinstall dependencies
```cmd
rmdir /s /q node_modules
npm install
npx electron-rebuild
npm run electron
```

**Solution 2:** Check Node version
```cmd
node --version
```
Must be v14 or higher. Update if needed.

### Build fails with errors

**Solution 1:** Ensure you have build tools
```cmd
npm install --global windows-build-tools
```

**Solution 2:** Clean and rebuild
```cmd
rmdir /s /q dist node_modules
npm install
npx electron-rebuild
npm run build-win
```

**Solution 3:** Check disk space
- Build requires ~1 GB free space
- Delete `dist/` folder to free space: `rmdir /s /q dist`

### "cannot find module" error

**Solution:** Reinstall packages
```cmd
npm install
npx electron-rebuild
```

### Data not persisting

**Check database location:**
```
C:\Users\<YourUsername>\AppData\Roaming\Cattle Family Tree\cattle.db
```

**Solution:** 
1. Close the app
2. Navigate to folder above
3. Verify `cattle.db` file exists
4. Try running app again

---

## Project Structure

```
cattle-family-tree/
├── main.js                 # Electron main process
├── preload.js             # Electron security layer
├── server.js              # Express API server
├── package.json           # Dependencies & scripts
├── public/                # Frontend HTML/CSS/JS
│   └── index.html
├── dist/                  # Built installers (after npm run build-win)
└── node_modules/          # Dependencies (auto-created)
```

---

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run electron` | Run app in dev mode |
| `npm run build-win` | Build Windows installer |
| `npm run sample` | Load 15 sample cattle |
| `npm test` | Run tests |
| `npm run build` | Build for current OS |

---

## Need Help?

- **Features:** See `FEATURES.md`
- **Getting Started:** See `GETTING_STARTED.md`
- **Desktop Development:** See `DESKTOP_APP.md`
- **Installation Issues:** See troubleshooting section above

Happy cattle tracking! 🐄🌳

---

## Code Signing (Optional - For Distribution)

To remove the SmartScreen warning when distributing to others:

1. Purchase a code-signing certificate
2. Set `certificateFile` in `electron-builder` config
3. Rebuild: `npm run build-win`
4. Signed exe won't show warnings

(Not required for personal/internal use)
